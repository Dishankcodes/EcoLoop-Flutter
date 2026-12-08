// App smoke test: the app starts on the splash screen and, for a returning
// visitor who is signed out, moves to the welcome screen after the splash.

import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'package:ecoloop/main.dart';
import 'package:ecoloop/screens/splash_screen.dart';
import 'package:ecoloop/screens/welcome_screen.dart';
import 'package:ecoloop/shared_preferences_util.dart';

void main() {
  testWidgets('App starts on the splash screen, then opens Welcome', (
    WidgetTester tester,
  ) async {
    SharedPreferences.setMockInitialValues(<String, Object>{
      'isFirstTime': false,
      'isLoggedIn': false,
    });
    await Prefs.init();

    await tester.pumpWidget(const EcoLoopApp());
    expect(find.byType(SplashScreen), findsOneWidget);

    // The splash routes after its 1.6 second logo animation.
    await tester.pump(const Duration(seconds: 3));
    await tester.pump(const Duration(seconds: 1));

    expect(find.byType(WelcomeScreen), findsOneWidget);
    expect(find.byType(SplashScreen), findsNothing);
  });
}
