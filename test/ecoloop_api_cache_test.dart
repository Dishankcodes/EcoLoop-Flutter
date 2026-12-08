import 'dart:convert';

import 'package:ecoloop/services/ecoloop_api.dart';
import 'package:ecoloop/shared_preferences_util.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('saved public catalogue is returned instantly after restart', () async {
    final saved = <String, dynamic>{
      '/categories?{}': <String, dynamic>{
        'path': '/categories',
        'query': <String, dynamic>{},
        'savedAt': DateTime.now()
            .subtract(const Duration(hours: 1))
            .toIso8601String(),
        'value': <dynamic>[
          <String, dynamic>{'categoryId': 1, 'name': 'Furniture'},
        ],
      },
      // Private paths must never be restored from disk.
      '/orders?{}#user:abc': <String, dynamic>{
        'path': '/orders',
        'query': <String, dynamic>{},
        'savedAt': DateTime.now().toIso8601String(),
        'value': <dynamic>[],
      },
    };
    SharedPreferences.setMockInitialValues(<String, Object>{
      'ecoloopApiPublicCacheV1': jsonEncode(saved),
    });
    await Prefs.init();

    EcoLoopApi.instance.restorePersistedCache();

    final stopwatch = Stopwatch()..start();
    final result = await EcoLoopApi.instance.get('/categories');
    stopwatch.stop();

    expect(result, isA<List>());
    expect((result as List).first['name'], 'Furniture');
    expect(stopwatch.elapsedMilliseconds, lessThan(200));

    // Reference data survives a write-triggered invalidation.
    EcoLoopApi.instance.invalidateCache();
    final again = await EcoLoopApi.instance.get('/categories');
    expect((again as List).first['name'], 'Furniture');
  });
}
