import 'dart:convert';

import 'package:ecoloop/services/ecoloop_api.dart';
import 'package:ecoloop/shared_preferences_util.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('artist pages open instantly after restart', () async {
    final savedAt = DateTime.now()
        .subtract(const Duration(minutes: 5))
        .toIso8601String();
    SharedPreferences.setMockInitialValues(<String, Object>{
      'isLoggedIn': true,
      'userRole': 'artist',
      'artistToken': 'art-tok',
      'ecoloopApiPublicCacheV1': jsonEncode(<String, dynamic>{
        '/artist/orders?{}#artist:art-tok': <String, dynamic>{
          'path': '/artist/orders',
          'query': <String, dynamic>{},
          'savedAt': savedAt,
          'value': <dynamic>[
            <String, dynamic>{'orderId': 41},
          ],
        },
        '/artist/analytics?{}#artist:someone-else': <String, dynamic>{
          'path': '/artist/analytics',
          'query': <String, dynamic>{},
          'savedAt': savedAt,
          'value': <String, dynamic>{'totalSales': 9},
        },
      }),
    });
    await Prefs.init();
    final api = EcoLoopApi.instance;
    api.restorePersistedCache();

    final stopwatch = Stopwatch()..start();
    final orders = await api.get('/artist/orders');
    stopwatch.stop();
    expect((orders as List).single['orderId'], 41);
    expect(stopwatch.elapsedMilliseconds, lessThan(200));
    // Another artist's saved dashboard is never shown.
    expect(api.peekCached('/artist/analytics'), isNull);
  });
}
