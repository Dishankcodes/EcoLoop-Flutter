import 'dart:convert';

import '../api/api_manager.dart';
import '../models/location/city_model.dart';
import '../models/location/state_model.dart';
import '../shared_preferences_util.dart';

/// Shares successful location responses across screens during the app session.
/// Failed requests are not cached.
class LocationDataCache {
  LocationDataCache._();

  static final LocationDataCache instance = LocationDataCache._();

  List<StateModel>? _states;
  Future<List<StateModel>>? _statesRequest;

  final Map<String, List<CityModel>> _cities = {};
  final Map<String, Future<List<CityModel>>> _cityRequests = {};

  // States and cities almost never change, so they are also kept on the
  // device: the address form fills its dropdowns instantly after the first
  // download instead of waiting for the server on every app start.
  static const String _diskKey = 'ecoloopLocationsV1';
  static const Duration _diskMaxAge = Duration(days: 30);

  Map<String, dynamic> _readDisk() {
    try {
      final raw = Prefs.getString(_diskKey);
      if (raw.isEmpty) return <String, dynamic>{};
      final decoded = jsonDecode(raw);
      if (decoded is! Map) return <String, dynamic>{};
      final savedAt = DateTime.tryParse('${decoded['savedAt'] ?? ''}');
      if (savedAt == null || DateTime.now().difference(savedAt) > _diskMaxAge) {
        return <String, dynamic>{};
      }
      return Map<String, dynamic>.from(decoded);
    } catch (_) {
      return <String, dynamic>{};
    }
  }

  void _writeDisk() {
    try {
      final disk = _readDisk();
      final cities = disk['cities'] is Map
          ? Map<String, dynamic>.from(disk['cities'] as Map)
          : <String, dynamic>{};
      _cities.forEach((code, list) {
        cities[code] = list.map((city) => city.toJson()).toList();
      });
      final states = _states ?? <StateModel>[];
      Prefs.setString(
        _diskKey,
        jsonEncode(<String, dynamic>{
          'savedAt': (disk['savedAt'] ?? DateTime.now().toIso8601String()),
          'states': states.isNotEmpty
              ? states.map((state) => state.toJson()).toList()
              : (disk['states'] ?? <dynamic>[]),
          'cities': cities,
        }),
      );
    } catch (_) {
      // Saving is only a speed-up.
    }
  }

  Future<List<StateModel>> getStates() async {
    final cached = _states;
    if (cached != null) return List.unmodifiable(cached);

    final saved = _readDisk()['states'];
    if (saved is List && saved.isNotEmpty) {
      try {
        final states = List<StateModel>.unmodifiable(
          saved.whereType<Map>().map(
            (row) => StateModel.fromJson(Map<String, dynamic>.from(row)),
          ),
        );
        if (states.isNotEmpty) {
          _states = states;
          return List.unmodifiable(states);
        }
      } catch (_) {}
    }

    final pending = _statesRequest;
    if (pending != null) return List.unmodifiable(await pending);

    late final Future<List<StateModel>> request;

    request = _fetchStates().whenComplete(() {
      if (identical(_statesRequest, request)) {
        _statesRequest = null;
      }
    });

    _statesRequest = request;
    return List.unmodifiable(await request);
  }

  Future<List<StateModel>> _fetchStates() async {
    final response = await ApiManager().client.getStates('/locations/states');

    if (response.success != true || response.data == null) {
      throw Exception(response.error ?? 'Unable to load states.');
    }

    final result = List<StateModel>.unmodifiable(response.data!);
    _states = result;
    _writeDisk();
    return result;
  }

  Future<List<CityModel>> getCities(String stateCode) async {
    final code = stateCode.trim();
    if (code.isEmpty) return const <CityModel>[];

    final cached = _cities[code];
    if (cached != null) return List.unmodifiable(cached);

    final savedCities = _readDisk()['cities'];
    final saved = savedCities is Map ? savedCities[code] : null;
    if (saved is List && saved.isNotEmpty) {
      try {
        final cities = List<CityModel>.unmodifiable(
          saved.whereType<Map>().map(
            (row) => CityModel.fromJson(Map<String, dynamic>.from(row)),
          ),
        );
        if (cities.isNotEmpty) {
          _cities[code] = cities;
          return List.unmodifiable(cities);
        }
      } catch (_) {}
    }

    final pending = _cityRequests[code];
    if (pending != null) return List.unmodifiable(await pending);

    late final Future<List<CityModel>> request;

    request = _fetchCities(code).whenComplete(() {
      if (identical(_cityRequests[code], request)) {
        _cityRequests.remove(code);
      }
    });

    _cityRequests[code] = request;
    return List.unmodifiable(await request);
  }

  Future<List<CityModel>> _fetchCities(String stateCode) async {
    final response = await ApiManager().client.getCities(
      '/locations/cities',
      stateCode,
    );

    if (response.success != true || response.data == null) {
      throw Exception(response.error ?? 'Unable to load cities.');
    }

    final result = List<CityModel>.unmodifiable(response.data!);
    _cities[stateCode] = result;
    _writeDisk();
    return result;
  }

  /// Optional: call if the location reference data changes.
  void clear() {
    _states = null;
    _cities.clear();
    Prefs.remove(_diskKey);
  }

  /// Starts loading the states list (and the cities of [stateName], if
  /// given) in the background, so the address form opens ready.
  void prefetch({String? stateName}) {
    getStates()
        .then((states) {
          final wanted = (stateName ?? '').trim().toLowerCase();
          if (wanted.isEmpty) return;
          for (final state in states) {
            if (state.stateName.trim().toLowerCase() == wanted ||
                state.stateCode.trim().toLowerCase() == wanted) {
              getCities(state.stateCode).catchError((_) => const <CityModel>[]);
              return;
            }
          }
        })
        .catchError((_) {});
  }
}
