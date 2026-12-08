import 'dart:convert';

import 'package:ecoloop/services/ecoloop_api.dart';
import 'package:ecoloop/services/location_data_cache.dart';
import 'package:ecoloop/shared_preferences_util.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

void main() {
  TestWidgetsFlutterBinding.ensureInitialized();

  test('saved states and cities load without the server', () async {
    SharedPreferences.setMockInitialValues(<String, Object>{
      'ecoloopLocationsV1': jsonEncode(<String, dynamic>{
        'savedAt': DateTime.now().toIso8601String(),
        'states': <dynamic>[
          <String, dynamic>{
            'stateId': 1,
            'stateCode': 'GJ',
            'stateName': 'Gujarat',
          },
        ],
        'cities': <String, dynamic>{
          'GJ': <dynamic>[
            <String, dynamic>{
              'cityId': 5,
              'stateCode': 'GJ',
              'cityName': 'Surat',
            },
          ],
        },
      }),
    });
    await Prefs.init();

    final stopwatch = Stopwatch()..start();
    final states = await LocationDataCache.instance.getStates();
    final cities = await LocationDataCache.instance.getCities('GJ');
    stopwatch.stop();

    expect(states.single.stateName, 'Gujarat');
    expect(cities.single.cityName, 'Surat');
    expect(stopwatch.elapsedMilliseconds, lessThan(200));

    // Sign-up forms get the same answer shape as the server call, instantly.
    final statesReply = await LocationDataCache.instance.statesResponse();
    final citiesReply = await LocationDataCache.instance.citiesResponse('GJ');
    expect(statesReply.success, isTrue);
    expect(statesReply.data!.single.stateCode, 'GJ');
    expect(citiesReply.data!.single.cityName, 'Surat');
    // The forms may change their own copy without touching the saved list.
    statesReply.data!.clear();
    expect((await LocationDataCache.instance.statesResponse()).data, isNotEmpty);
  });

  test('saving an address clears only the cached address list', () async {
    SharedPreferences.setMockInitialValues(<String, Object>{
      'isLoggedIn': true,
      'userRole': 'user',
      'authToken': 'tok',
    });
    await Prefs.init();
    final api = EcoLoopApi.instance;

    api.primeCache('/addresses', <dynamic>[
      <String, dynamic>{'addressId': 1},
    ]);
    api.primeCache('/orders', <dynamic>[
      <String, dynamic>{'orderId': 9},
    ]);

    api.invalidatePath('/addresses');

    expect(api.peekCached('/addresses'), isNull);
    expect((api.peekCached('/orders') as List).single['orderId'], 9);
  });
}
