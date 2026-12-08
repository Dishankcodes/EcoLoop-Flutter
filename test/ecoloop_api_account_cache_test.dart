import 'dart:convert';

import 'package:ecoloop/services/ecoloop_api.dart';
import 'package:ecoloop/shared_preferences_util.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

Map<String, dynamic> _entry(String path, dynamic value) => <String, dynamic>{
  'path': path,
  'query': <String, dynamic>{},
  'savedAt': DateTime.now()
      .subtract(const Duration(minutes: 5))
      .toIso8601String(),
  'value': value,
};

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('account pages open instantly after restart, only for that account', () async {
    final saved = <String, dynamic>{
      '/orders?{}#user:tok-me': _entry('/orders', <dynamic>[
        <String, dynamic>{'orderId': 7},
      ]),
      '/addresses?{}#user:tok-other': _entry('/addresses', <dynamic>[
        <String, dynamic>{'addressId': 99},
      ]),
      '/categories?{}': _entry('/categories', <dynamic>[
        <String, dynamic>{'categoryId': 1},
      ]),
    };
    SharedPreferences.setMockInitialValues(<String, Object>{
      'isLoggedIn': true,
      'userRole': 'user',
      'authToken': 'tok-me',
      'ecoloopApiPublicCacheV1': jsonEncode(saved),
    });
    await Prefs.init();

    final api = EcoLoopApi.instance;
    api.restorePersistedCache();

    final stopwatch = Stopwatch()..start();
    final orders = await api.get('/orders');
    stopwatch.stop();
    expect((orders as List).first['orderId'], 7);
    expect(stopwatch.elapsedMilliseconds, lessThan(200));

    // Another account's saved data is never shown.
    expect(api.peekCached('/addresses'), isNull);

    // A write clears account data from memory and from the saved copy,
    // while the public catalogue stays saved.
    api.invalidateCache();
    expect(api.peekCached('/orders'), isNull);
    final disk = jsonDecode(Prefs.getString('ecoloopApiPublicCacheV1')) as Map;
    expect(disk.keys.any((k) => k.toString().startsWith('/orders')), isFalse);
    expect(disk.keys.any((k) => k.toString().contains('tok-other')), isFalse);
    expect(disk.containsKey('/categories?{}'), isTrue);

    // A screen's own fresh result is shared with the rest of the app.
    api.primeCache('/addresses', <dynamic>[
      <String, dynamic>{'addressId': 1},
    ]);
    expect((api.peekCached('/addresses') as List).first['addressId'], 1);
  });
}
