import 'dart:async';
import 'dart:convert';

import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';

import '../api/api_manager.dart';
import '../shared_preferences_util.dart';

class EcoLoopApiException implements Exception {
  final String message;

  const EcoLoopApiException(this.message);

  @override
  String toString() => message;
}

class _CachedGet {
  const _CachedGet({
    required this.value,
    required this.expiresAt,
    required this.path,
    required this.query,
    required this.lastRefreshAt,
    required this.lastAccessedAt,
  });

  final dynamic value;
  final DateTime expiresAt;
  final String path;
  final Map<String, dynamic> query;
  final DateTime lastRefreshAt;
  final DateTime lastAccessedAt;
}

class EcoLoopApi {
  static const String baseUrl =
      'https://script.google.com/macros/s/AKfycbzvHq06GwL_I8qH2IPyQP36dRlESN62PYF4Ak5WkRE2VjHL5a-tr0Yk_KEtSvU_ZL6IbQ/exec';

  EcoLoopApi._();

  static final EcoLoopApi instance = EcoLoopApi._();

  // Cache expiration policies.
  static const Duration _categoriesTtl = Duration(minutes: 10);
  static const Duration _locationsTtl = Duration(hours: 6);
  static const Duration _publicDiscoveryTtl = Duration(minutes: 5);
  static const Duration _privateSnapshotTtl = Duration(minutes: 5);

  // Do not repeatedly refresh a cached response on every screen rebuild.
  static const Duration _backgroundRefreshInterval = Duration(seconds: 30);

  static const int _maxCacheEntries = 160;

  final Map<String, _CachedGet> _getCache = <String, _CachedGet>{};

  final Map<String, Future<dynamic>> _inFlightGets =
      <String, Future<dynamic>>{};

  final Set<String> _refreshingCacheKeys = <String>{};

  int _cacheGeneration = 0;

  String get _token {
    final role = Prefs.getString('userRole').toLowerCase();

    return (role == 'artist'
            ? Prefs.getString('artistToken')
            : Prefs.getString('authToken'))
        .trim();
  }

  /// Clear cached responses after a successful write.
  ///
  /// A generation counter prevents an older request from repopulating
  /// the cache after invalidation.
  void invalidateCache() {
    // Remember which account pages were in use, so they can be loaded again
    // in the background right after this write (see _rewarmAfterWrite).
    final cutoff = DateTime.now().subtract(const Duration(minutes: 10));
    for (final entry in _getCache.values) {
      if (entry.query.isEmpty &&
          !_isReferencePath(entry.path) &&
          entry.lastAccessedAt.isAfter(cutoff)) {
        _rewarmPaths.add(entry.path);
      }
    }
    _cacheGeneration++;
    // Categories and states/cities are reference data that no app write can
    // change, so they are kept. Everything else is cleared exactly as before.
    _getCache.removeWhere((_, entry) => !_isReferencePath(entry.path));
    _refreshingCacheKeys.clear();
    _inFlightGets.clear();
    // Keep the saved copy in step, so data changed by this write is never
    // shown from disk after a restart.
    _persistTimer?.cancel();
    _persistNow(allowEmpty: true);
    _scheduleRewarm();
  }

  final Set<String> _rewarmPaths = <String>{};
  Timer? _rewarmTimer;

  /// After a save, every cached page is dropped (so nothing stale is shown).
  /// The pages the user was using are then fetched again in the background,
  /// a moment later, so going back to them does not wait on the server.
  void _scheduleRewarm() {
    if (_rewarmPaths.isEmpty) return;
    _rewarmTimer?.cancel();
    _rewarmTimer = Timer(const Duration(milliseconds: 1500), () {
      unawaited(_rewarmAfterWrite());
    });
  }

  Future<void> _rewarmAfterWrite() async {
    if (_token.isEmpty) {
      _rewarmPaths.clear();
      return;
    }
    // Most recently relevant first; at most 8, three at a time.
    final paths = _rewarmPaths.take(8).toList(growable: false);
    _rewarmPaths.clear();
    for (var i = 0; i < paths.length; i += 3) {
      await Future.wait<void>(
        paths.skip(i).take(3).map((path) async {
          if (_getCache.containsKey(_cacheKey(path, const <String, dynamic>{}))) {
            return; // A screen already reloaded it.
          }
          try {
            await get(path);
          } catch (_) {
            // Background only; the page handles errors when opened.
          }
        }),
      );
    }
  }

  // ---------------------------------------------------------------------------
  // Startup speed: on-disk copy of public catalogue data + request warm-up.
  // ---------------------------------------------------------------------------

  /// Increments when a background refresh returns a changed product list,
  /// so listing screens can redraw from the new data without user action.
  final ValueNotifier<int> catalogueChanges = ValueNotifier<int>(0);

  static const String _persistedCacheKey = 'ecoloopApiPublicCacheV1';
  static const Duration _persistedCacheMaxAge = Duration(days: 7);
  Timer? _persistTimer;
  bool _restoredPersistedCache = false;

  bool _isReferencePath(String path) =>
      path == '/categories' ||
      path == '/locations/states' ||
      path == '/locations/cities';

  /// Account pages saved on this device, so they open instantly after a
  /// restart. They are saved only for the signed-in account (the cache key
  /// contains the account token) and refreshed in the background on use.
  static const Set<String> _persistableAccountPaths = <String>{
    '/orders',
    '/payments',
    '/my/reviews',
    '/my/products',
    '/addresses',
    '/my/following',
    '/artists',
    '/wishlist',
    '/rewards',
    '/eco-impact',
    '/auth/me',
    '/profile',
    '/selling/orders',
    '/selling/earnings',
    '/donations',
    '/custom-services/mine',
    '/custom-services/artists',
    '/artist/analytics',
    '/artist/analytics/earnings',
    '/artist/analytics/products',
    '/artist/orders',
    '/artist/custom-services',
    '/artist/portfolio',
    '/artist/product-reviews',
  };

  bool _isPersistablePath(String path) =>
      _isReferencePath(path) ||
      path == '/products' ||
      _persistableAccountPaths.contains(path) ||
      RegExp(r'^/artists/\d+/(portfolio|reviews|followers)$').hasMatch(path);

  /// Private entries are saved and restored only for the current account.
  bool _belongsToCurrentAccount(String cacheKey, String path) {
    if (!_isPrivateSnapshotPath(path)) return true;
    final token = _token;
    if (token.isEmpty) return false;
    final role = Prefs.getString('userRole').toLowerCase();
    return cacheKey.endsWith('#$role:$token');
  }

  /// Restores the last public catalogue responses saved on this device.
  ///
  /// Restored entries are treated as stale, so the first screen that reads
  /// them gets an instant answer while a background request refreshes them.
  void restorePersistedCache() {
    if (_restoredPersistedCache) return;
    _restoredPersistedCache = true;

    try {
      final raw = Prefs.getString(_persistedCacheKey);
      if (raw.isEmpty) return;

      final decoded = jsonDecode(raw);
      if (decoded is! Map) return;

      final now = DateTime.now();

      decoded.forEach((key, item) {
        if (item is! Map) return;
        final path = item['path']?.toString() ?? '';
        final savedAt = DateTime.tryParse(item['savedAt']?.toString() ?? '');
        final query = item['query'];
        if (!_isPersistablePath(path) ||
            savedAt == null ||
            now.difference(savedAt) > _persistedCacheMaxAge ||
            query is! Map ||
            !item.containsKey('value')) {
          return;
        }

        final cacheKey = key.toString();
        if (_getCache.containsKey(cacheKey)) return;
        if (!_belongsToCurrentAccount(cacheKey, path)) return;

        _getCache[cacheKey] = _CachedGet(
          value: _copyJsonValue(item['value']),
          expiresAt: savedAt,
          path: path,
          query: Map<String, dynamic>.unmodifiable(
            Map<String, dynamic>.from(query),
          ),
          lastRefreshAt: savedAt,
          lastAccessedAt: savedAt,
        );
      });
    } catch (error) {
      debugPrint('[EcoLoop API] Saved catalogue could not be restored.');
      unawaited(Prefs.remove(_persistedCacheKey));
    }
  }

  void _schedulePersist(String path) {
    if (!_isPersistablePath(path)) return;
    _persistTimer?.cancel();
    _persistTimer = Timer(const Duration(seconds: 1), _persistNow);
  }

  void _persistNow({bool allowEmpty = false}) {
    try {
      final payload = <String, dynamic>{};
      _getCache.forEach((key, entry) {
        if (!_isPersistablePath(entry.path)) return;
        if (!_belongsToCurrentAccount(key, entry.path)) return;
        payload[key] = <String, dynamic>{
          'path': entry.path,
          'query': entry.query,
          'savedAt': entry.lastRefreshAt.toIso8601String(),
          'value': entry.value,
        };
      });
      // Public catalogue data no write can make wrong (it is refreshed on use)
      // stays saved even when it is not in memory right now.
      try {
        final raw = Prefs.getString(_persistedCacheKey);
        final saved = raw.isEmpty ? null : jsonDecode(raw);
        if (saved is Map) {
          saved.forEach((key, item) {
            if (item is! Map || payload.containsKey(key)) return;
            final path = item['path']?.toString() ?? '';
            if (_isPersistablePath(path) && !_isPrivateSnapshotPath(path)) {
              payload[key.toString()] = item;
            }
          });
        }
      } catch (_) {}
      if (payload.isEmpty && !allowEmpty) return;
      unawaited(Prefs.setString(_persistedCacheKey, jsonEncode(payload)));
    } catch (_) {
      // Saving is only a speed optimisation; never affect the request.
    }
  }

  /// Starts the requests the first screens need while the splash is showing.
  ///
  /// Screens that ask for the same data join these requests (or read their
  /// cached result) instead of starting new ones. Errors are ignored here;
  /// each screen still handles its own request errors as before.
  void warmUp() {
    final paths = <String>['/products', '/categories'];

    final isLoggedIn = Prefs.getBool('isLoggedIn');
    if (isLoggedIn && _token.isNotEmpty) {
      final role = Prefs.getString('userRole').toLowerCase();
      if (role == 'artist') {
        paths.addAll(const <String>[
          '/profile',
          '/auth/me',
          '/artist/analytics',
          '/artist/analytics/earnings',
          '/artist/analytics/products',
          '/artist/orders',
          '/my/products',
          '/my/following',
        ]);
      } else {
        paths.addAll(const <String>[
          '/auth/me',
          '/eco-impact',
          '/rewards',
          '/orders',
          '/my/products',
          '/wishlist',
        ]);
      }
    }

    for (final path in paths) {
      unawaited(get(path).then<void>((_) {}, onError: (Object _) {}));
    }
  }

  bool _prefetchingAccountPages = false;

  /// Loads the data behind the profile/settings pages (My Orders, Reviews,
  /// My Listings, Addresses, ReMakers, Following) while the profile screen is
  /// open, so tapping any of them shows content at once. At most three
  /// requests run together; data refreshed in the last two minutes is skipped.
  Future<void> prefetchAccountPages() async {
    if (_prefetchingAccountPages || _token.isEmpty) return;
    if (!Prefs.getBool('isLoggedIn')) return;
    final isArtist = Prefs.getString('userRole').toLowerCase() == 'artist';
    _prefetchingAccountPages = true;
    try {
      const artistPaths = <String>[
        '/artist/analytics',
        '/my/products',
        '/artist/orders',
        '/profile',
        '/artist/portfolio',
        '/artist/custom-services',
        '/notifications',
        '/artist/analytics/earnings',
        '/artist/analytics/products',
        '/artist/product-reviews',
        '/my/following',
        '/orders',
        '/my/reviews',
        '/addresses',
        '/wishlist',
        '/cart',
        '/categories',
      ];
      const userPaths = <String>[
        '/orders',
        '/payments',
        '/my/reviews',
        '/my/products',
        '/addresses',
        '/my/following',
        '/artists',
        '/wishlist',
        '/notifications',
        '/custom-services/artists',
        '/categories',
      ];
      final paths = <String>[
        ...(isArtist ? artistPaths : userPaths),
        // The artist's Followers page needs the artist ID from /profile.
        if (isArtist) ..._artistFollowersPath(),
      ];
      final now = DateTime.now();
      final due = paths.where((path) {
        final cached = _getCache[_cacheKey(path, const <String, dynamic>{})];
        return cached == null ||
            now.difference(cached.lastRefreshAt) > const Duration(minutes: 2);
      }).toList();

      for (var i = 0; i < due.length; i += 3) {
        await Future.wait<void>(
          due.skip(i).take(3).map((path) async {
            final key = _cacheKey(path, const <String, dynamic>{});
            final cached = _getCache[key];
            try {
              if (cached != null) {
                await _refreshCachedEntry(key, cached, force: true);
              } else {
                await get(path);
              }
            } catch (_) {
              // Prefetch only; the page itself handles errors when opened.
            }
          }),
        );
      }
    } finally {
      _prefetchingAccountPages = false;
    }
  }

  List<String> _artistFollowersPath() {
    final profile = peekCached('/profile');
    if (profile is! Map) return const <String>[];
    final data = profile['data'] is Map ? profile['data'] as Map : profile;
    final id = int.tryParse('${data['artistId'] ?? data['id'] ?? ''}') ?? 0;
    return id > 0 ? <String>['/artists/$id/followers'] : const <String>[];
  }

  /// The cached response for [path] without any network request, or null.
  dynamic peekCached(String path) {
    final cached = _getCache[_cacheKey(path, const <String, dynamic>{})];
    return cached == null ? null : _copyJsonValue(cached.value);
  }

  /// Stores a response a screen fetched itself, so other screens (and the
  /// next app start) see the same fresh data.
  void primeCache(String path, dynamic value) {
    final ttl = _cacheTtlFor(path, const <String, dynamic>{});
    if (ttl == null) return;
    final now = DateTime.now();
    _getCache[_cacheKey(path, const <String, dynamic>{})] = _CachedGet(
      value: _copyJsonValue(value),
      expiresAt: now.add(ttl),
      path: path,
      query: const <String, dynamic>{},
      lastRefreshAt: now,
      lastAccessedAt: now,
    );
    _schedulePersist(path);
  }

  /// Drops the cached copies of one path (for every account), for screens
  /// that change data without going through post/put/delete here.
  void invalidatePath(String path) {
    final normalized = path.split('?').first.trim();
    _getCache.removeWhere((_, entry) => entry.path == normalized);
    _inFlightGets.removeWhere(
      (key, _) =>
          key.startsWith('cached:$normalized?') ||
          key.startsWith('fresh:$normalized?'),
    );
    _refreshingCacheKeys.removeWhere((key) => key.startsWith('$normalized?'));
    _persistTimer?.cancel();
    _persistNow(allowEmpty: true);
  }

  /// Always asks the server (never answers from cache), then shares the
  /// result with the cache. For steps that must see the latest state, such
  /// as reusing an unpaid payment.
  Future<dynamic> getFresh(String path) async {
    final normalized = path.split('?').first.trim();
    final value = await _send('GET', normalized);
    primeCache(normalized, value);
    return value;
  }

  /// GET wrapper.
  ///
  /// Cached endpoints return their last response immediately, even when
  /// it has expired. A background request refreshes the cache silently.
  ///
  /// Endpoints not explicitly allowed by _cacheTtlFor remain uncached.
  Future<dynamic> get(
    String path, {
    Map<String, dynamic> query = const {},
  }) async {
    final normalizedPath = path.split('?').first.trim();
    final ttl = _cacheTtlFor(normalizedPath, query);
    final cacheKey = _cacheKey(normalizedPath, query);

    if (ttl != null) {
      final cached = _getCache[cacheKey];

      if (cached != null) {
        final now = DateTime.now();

        _getCache[cacheKey] = _CachedGet(
          value: cached.value,
          expiresAt: cached.expiresAt,
          path: cached.path,
          query: cached.query,
          lastRefreshAt: cached.lastRefreshAt,
          lastAccessedAt: now,
        );

        if (now.difference(cached.lastRefreshAt) >=
            _backgroundRefreshInterval) {
          unawaited(_refreshCachedEntry(cacheKey, cached, force: false));
        }

        return _copyJsonValue(cached.value);
      }
    }

    final sortedKeys = query.keys.toList()..sort();

    final normalizedQuery = <String, dynamic>{
      for (final key in sortedKeys) key: query[key],
    };

    final requestKey = ttl != null
        ? 'cached:$cacheKey'
        : 'fresh:$normalizedPath?${jsonEncode(normalizedQuery)}'
              '#${Prefs.getString('userRole').toLowerCase()}:$_token';

    final existingRequest = _inFlightGets[requestKey];

    if (existingRequest != null) {
      return _copyFutureValue(existingRequest);
    }

    final generationAtStart = _cacheGeneration;

    late final Future<dynamic> request;

    request = _send('GET', normalizedPath, query: query)
        .then((value) {
          if (ttl != null && generationAtStart == _cacheGeneration) {
            _pruneCache();

            final now = DateTime.now();

            _getCache[cacheKey] = _CachedGet(
              value: _copyJsonValue(value),
              expiresAt: now.add(ttl),
              path: normalizedPath,
              query: Map<String, dynamic>.unmodifiable(
                Map<String, dynamic>.from(query),
              ),
              lastRefreshAt: now,
              lastAccessedAt: now,
            );
            _schedulePersist(normalizedPath);
          }

          return value;
        })
        .whenComplete(() {
          if (identical(_inFlightGets[requestKey], request)) {
            _inFlightGets.remove(requestKey);
          }
        });

    _inFlightGets[requestKey] = request;

    return _copyFutureValue(request);
  }

  /// Refresh recently accessed cached data when the app resumes.
  ///
  /// This method never blocks the current screen. It refreshes at most
  /// eight entries per call, with at most three concurrent requests.
  Future<void> refreshCachedData({bool force = true}) async {
    final cutoff = DateTime.now().subtract(const Duration(minutes: 10));

    final entries =
        _getCache.entries
            .where((entry) => entry.value.lastAccessedAt.isAfter(cutoff))
            .toList()
          ..sort(
            (a, b) => b.value.lastAccessedAt.compareTo(a.value.lastAccessedAt),
          );

    final selected = entries.take(8).toList(growable: false);

    for (var i = 0; i < selected.length; i += 3) {
      final batch = selected.skip(i).take(3);

      await Future.wait<void>(
        batch.map((entry) async {
          await _refreshCachedEntry(entry.key, entry.value, force: force);
        }),
      );
    }
  }

  Future<void> _refreshCachedEntry(
    String cacheKey,
    _CachedGet cached, {
    required bool force,
  }) async {
    if (_refreshingCacheKeys.contains(cacheKey)) {
      return;
    }

    // Never refresh private data under a different account's cache key.
    if (_isPrivateSnapshotPath(cached.path) &&
        _cacheKey(cached.path, cached.query) != cacheKey) {
      return;
    }

    final now = DateTime.now();

    if (!force &&
        now.difference(cached.lastRefreshAt) < _backgroundRefreshInterval) {
      return;
    }

    _refreshingCacheKeys.add(cacheKey);
    final generationAtStart = _cacheGeneration;

    try {
      final value = await _send('GET', cached.path, query: cached.query);

      final current = _getCache[cacheKey];

      if (generationAtStart != _cacheGeneration || current == null) {
        return;
      }

      final ttl = _cacheTtlFor(cached.path, cached.query);

      if (ttl == null) {
        return;
      }

      final refreshedAt = DateTime.now();

      var catalogueChanged = false;
      if (cached.path == '/products') {
        try {
          catalogueChanged =
              jsonEncode(current.value) != jsonEncode(value);
        } catch (_) {
          catalogueChanged = true;
        }
      }

      _getCache[cacheKey] = _CachedGet(
        value: _copyJsonValue(value),
        expiresAt: refreshedAt.add(ttl),
        path: cached.path,
        query: cached.query,
        lastRefreshAt: refreshedAt,
        lastAccessedAt: refreshedAt,
      );
      _schedulePersist(cached.path);
      if (catalogueChanged) catalogueChanges.value++;
    } catch (_) {
      // Keep the last good response when a background request fails.
      // The next visit or resume can try again.
    } finally {
      _refreshingCacheKeys.remove(cacheKey);
    }
  }

  /// Send a message to the AI support endpoint without invalidating
  /// unrelated marketplace caches.
  Future<Map<String, dynamic>> chatWithAi({
    required String message,
    List<Map<String, String>> history = const <Map<String, String>>[],
  }) async {
    debugPrint('[EcoLoop AI] Sending chat request.');

    try {
      final result = await _send(
        'POST',
        '/ai/chat',
        body: <String, dynamic>{'message': message, 'history': history},
      );

      if (result is Map) {
        return Map<String, dynamic>.from(result);
      }

      throw const EcoLoopApiException(
        'The AI response format was not recognised.',
      );
    } catch (error) {
      debugPrint('[EcoLoop AI] Chat request failed: $error');
      rethrow;
    }
  }

  /// Read the current account's saved AI conversation.
  Future<List<Map<String, dynamic>>> getAiChatHistory() async {
    final result = await get('/ai/history');

    dynamic messages;

    if (result is List) {
      messages = result;
    } else if (result is Map) {
      messages = result['messages'];
    }

    if (messages is List) {
      return messages
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList();
    }

    throw const EcoLoopApiException(
      'The saved chat history response was not recognised.',
    );
  }

  /// Clear the current account's saved AI conversation.
  Future<void> clearAiChatHistory() async {
    final result = await delete('/ai/history');

    if (result == null) return;

    if (result is Map) {
      final response = Map<String, dynamic>.from(result);

      if (response['cleared'] == true ||
          response['success'] == true ||
          response['deletedCount'] != null) {
        return;
      }
    }

    throw const EcoLoopApiException('The chat history could not be cleared.');
  }

  Future<dynamic> post(String path, Map<String, dynamic> body) async {
    final result = await _send('POST', path, body: body);

    invalidateCache();
    return result;
  }

  Future<dynamic> put(String path, Map<String, dynamic> body) async {
    final result = await _send('PUT', path, body: body);

    invalidateCache();
    return result;
  }

  Future<dynamic> delete(String path) async {
    final result = await _send('DELETE', path);

    invalidateCache();
    return result;
  }

  /// Explicit allowlist of read-only endpoints eligible for caching.
  ///
  /// Payment, checkout validation, tracking, and product-detail endpoints
  /// are intentionally not included.
  Duration? _cacheTtlFor(String path, Map<String, dynamic> query) {
    final normalized = path.split('?').first.trim();

    if (normalized == '/categories') {
      return _categoriesTtl;
    }

    if (normalized == '/locations/states') {
      return _locationsTtl;
    }

    if (normalized == '/locations/cities' &&
        (query['stateCode']?.toString().trim().isNotEmpty ?? false)) {
      return _locationsTtl;
    }

    if (normalized == '/products') {
      return _publicDiscoveryTtl;
    }

    const privateSnapshotPaths = <String>{
      '/artist/analytics',
      '/artist/analytics/earnings',
      '/artist/analytics/products',
      '/artist/orders',
      '/artist/custom-services',
      '/artist/portfolio',
      '/artist/product-reviews',
      '/selling/orders',
      '/orders',
      '/payments',
      '/profile',
      '/auth/me',
      '/addresses',
      '/wishlist',
      '/cart',
      '/my/products',
      '/my/reviews',
      '/rewards',
      '/rewards/history',
      '/rewards/claims',
      '/eco-impact',
      '/notifications',
      '/settings',
      '/my/following',
      '/custom-services/mine',
      '/custom-services/artists',
      '/selling/earnings',
      '/donations',
    };

    if (privateSnapshotPaths.contains(normalized)) {
      return _privateSnapshotTtl;
    }

    // Public discovery endpoints.
    if (normalized == '/artists' ||
        RegExp(r'^/artists/\d+/followers$').hasMatch(normalized) ||
        RegExp(r'^/custom-services/[^/]+$').hasMatch(normalized)) {
      return _publicDiscoveryTtl;
    }

    if (RegExp(
          r'^/public/seller/(user|artist|remaker|re_maker)/\d+/profile$',
        ).hasMatch(normalized) ||
        RegExp(r'^/artists/\d+/reviews$').hasMatch(normalized) ||
        RegExp(r'^/sellers/user/\d+/reviews$').hasMatch(normalized) ||
        RegExp(r'^/products/\d+/reviews$').hasMatch(normalized)) {
      return _publicDiscoveryTtl;
    }

    // Cache portfolio LISTS, not portfolio detail requests.
    if (RegExp(r'^/artists/\d+/portfolio$').hasMatch(normalized) ||
        RegExp(r'^/products/\d+/portfolio$').hasMatch(normalized)) {
      return _publicDiscoveryTtl;
    }

    return null;
  }

  String _cacheKey(String path, Map<String, dynamic> query) {
    final normalizedPath = path.split('?').first.trim();
    final sortedKeys = query.keys.toList()..sort();

    final normalizedQuery = <String, dynamic>{
      for (final key in sortedKeys) key: query[key],
    };

    final queryString = jsonEncode(normalizedQuery);

    if (_isPrivateSnapshotPath(normalizedPath)) {
      final role = Prefs.getString('userRole').toLowerCase();

      return '$normalizedPath?$queryString#$role:$_token';
    }

    return '$normalizedPath?$queryString';
  }

  /// Must contain every private path allowed by _cacheTtlFor.
  /// This ensures cache entries are isolated by account and role.
  bool _isPrivateSnapshotPath(String path) {
    const paths = <String>{
      '/artist/analytics',
      '/artist/analytics/earnings',
      '/artist/analytics/products',
      '/artist/orders',
      '/artist/custom-services',
      '/artist/portfolio',
      '/artist/product-reviews',
      '/selling/orders',
      '/orders',
      '/payments',
      '/profile',
      '/auth/me',
      '/addresses',
      '/wishlist',
      '/cart',
      '/my/products',
      '/my/reviews',
      '/rewards',
      '/rewards/history',
      '/rewards/claims',
      '/eco-impact',
      '/notifications',
      '/settings',
      '/my/following',
      '/custom-services/mine',
      '/custom-services/artists',
      '/selling/earnings',
      '/donations',
    };

    // These responses include the signed-in viewer's own state (follow
    // status, request access), so they must be cached per account too.
    return paths.contains(path) ||
        path == '/artists' ||
        RegExp(r'^/artists/\d+/followers$').hasMatch(path) ||
        RegExp(r'^/custom-services/[^/]+$').hasMatch(path);
  }

  void _pruneCache() {
    if (_getCache.length < _maxCacheEntries) {
      return;
    }

    // Keep expired entries available for stale-while-revalidate.
    // Evict the least recently accessed entries to bound memory usage.
    final entries = _getCache.entries.toList()
      ..sort(
        (a, b) => a.value.lastAccessedAt.compareTo(b.value.lastAccessedAt),
      );

    final removeCount = _getCache.length - _maxCacheEntries + 1;

    for (final entry in entries.take(removeCount)) {
      _getCache.remove(entry.key);
    }
  }

  /// Copy JSON-compatible data without serializing it to JSON again.
  dynamic _copyJsonValue(dynamic value) {
    if (value == null || value is String || value is num || value is bool) {
      return value;
    }

    if (value is List) {
      return value.map<dynamic>(_copyJsonValue).toList(growable: true);
    }

    if (value is Map) {
      return value.map<String, dynamic>(
        (key, item) =>
            MapEntry<String, dynamic>(key.toString(), _copyJsonValue(item)),
      );
    }

    return value;
  }

  Future<dynamic> _copyFutureValue(Future<dynamic> future) async {
    return _copyJsonValue(await future);
  }

  Future<dynamic> _send(
    String method,
    String path, {
    Map<String, dynamic> body = const {},
    Map<String, dynamic> query = const {},
  }) async {
    final normalizedMethod = method.trim().toUpperCase();

    const supportedMethods = <String>{'GET', 'POST', 'PUT', 'DELETE'};

    if (!supportedMethods.contains(normalizedMethod)) {
      throw EcoLoopApiException('Unsupported API method: $normalizedMethod');
    }

    final normalizedPath = path.trim();

    if (normalizedPath.isEmpty || !normalizedPath.startsWith('/')) {
      throw const EcoLoopApiException(
        'Invalid API path. Paths must start with "/".',
      );
    }

    final isGet = normalizedMethod == 'GET';
    final payload = <String, dynamic>{...body};

    // Google Apps Script uses doGet/doPost. PUT and DELETE are
    // tunneled through POST using the _method override.
    if (!isGet) {
      final token = _token;

      if (token.isNotEmpty) {
        payload['token'] = token;
      }

      payload['_method'] = normalizedMethod;
    }

    final queryParameters = <String, dynamic>{
      ...query,
      'path': normalizedPath,
      if (isGet && _token.isNotEmpty) 'token': _token,
    };

    late final Response<dynamic> response;

    try {
      response = await ApiManager().dio.request<dynamic>(
        baseUrl,
        queryParameters: queryParameters,
        data: isGet ? null : payload,
        options: Options(
          method: isGet ? 'GET' : 'POST',
          contentType: Headers.jsonContentType,
          responseType: ResponseType.json,
        ),
      );
    } on DioException catch (error) {
      throw EcoLoopApiException(_dioErrorMessage(error));
    }

    dynamic raw = response.data;

    if (raw is String) {
      try {
        raw = jsonDecode(raw);
      } on FormatException {
        throw const EcoLoopApiException(
          'The backend returned a non-JSON response. Check the Apps Script deployment URL, permissions, and redirect handling.',
        );
      }
    }

    if (raw is! Map) {
      throw const EcoLoopApiException(
        'The backend returned an unexpected response. Check the Apps Script deployment URL and access permissions.',
      );
    }

    final successValue = raw['success'];

    final ok =
        successValue == true ||
        successValue?.toString().toLowerCase() == 'true';

    if (!ok) {
      final err = raw['error'];

      final message = err is Map ? err['message']?.toString() : err?.toString();

      throw EcoLoopApiException(
        (message == null || message.trim().isEmpty)
            ? 'The request failed. Please try again.'
            : message.trim(),
      );
    }

    return raw['data'];
  }

  String _dioErrorMessage(DioException error) {
    final statusCode = error.response?.statusCode;
    final responseData = error.response?.data;

    if (responseData is Map) {
      final err = responseData['error'];

      final message = err is Map ? err['message']?.toString() : err?.toString();

      if (message != null && message.trim().isNotEmpty) {
        return message.trim();
      }
    }

    switch (error.type) {
      case DioExceptionType.connectionTimeout:
        return 'Connection timed out. Check your internet connection and try again.';

      case DioExceptionType.sendTimeout:
        return 'The request took too long to send. Please try again.';

      case DioExceptionType.receiveTimeout:
        return 'The server took too long to respond. Please try again.';

      case DioExceptionType.transformTimeout:
        return 'The response took too long to process. Please try again.';

      case DioExceptionType.connectionError:
        return 'Unable to connect to EcoLoop. Check your internet connection.';

      case DioExceptionType.cancel:
        return 'The request was cancelled.';

      case DioExceptionType.badCertificate:
        return 'A secure connection to EcoLoop could not be established.';

      case DioExceptionType.badResponse:
        if (statusCode == 401 || statusCode == 403) {
          return 'Your session may have expired. Please log in again.';
        }

        if (statusCode == 404) {
          return 'The requested API endpoint was not found.';
        }

        if (statusCode != null && statusCode >= 500) {
          return 'EcoLoop server error. Please try again later.';
        }

        return statusCode == null
            ? 'The server returned an invalid response.'
            : 'Request failed (HTTP $statusCode).';

      case DioExceptionType.unknown:
        return 'A network error occurred. Please try again.';
    }
  }

  static int categoryId(String? label) {
    final value = (label ?? '').trim().toLowerCase();

    if (value.contains('furniture')) return 1;

    if (value.contains('decor') || value.contains('home')) {
      return 2;
    }

    if (value.contains('wood')) return 3;
    if (value.contains('glass')) return 4;

    if (value.contains('paper') ||
        value.contains('craft') ||
        value.contains('book')) {
      return 5;
    }

    if (value.contains('fashion') || value.contains('cloth')) {
      return 6;
    }

    if (value.contains('plant') || value.contains('garden')) {
      return 7;
    }

    return 8;
  }
}
