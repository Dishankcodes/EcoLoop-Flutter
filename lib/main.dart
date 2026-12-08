import 'dart:async';

import 'package:flutter/material.dart';

import 'app_theme/user/app_theme.dart';
import 'screens/splash_screen.dart';
import 'services/ecoloop_api.dart';
import 'shared_preferences_util.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  await Prefs.init();

  // Show the last saved catalogue instantly and start loading fresh data
  // for the first screens while the splash screen is visible.
  EcoLoopApi.instance.restorePersistedCache();
  EcoLoopApi.instance.warmUp();
  // After the first screen has its data, quietly load the account pages too.
  Timer(const Duration(seconds: 6), () {
    unawaited(EcoLoopApi.instance.prefetchAccountPages());
  });

  runApp(const EcoLoopApp());
}

class EcoLoopApp extends StatefulWidget {
  const EcoLoopApp({super.key});

  @override
  State<EcoLoopApp> createState() => _EcoLoopAppState();
}

class _EcoLoopAppState extends State<EcoLoopApp>
    with WidgetsBindingObserver {
  DateTime? _lastResumeRefresh;

  static const Duration _resumeThrottle =
  Duration(seconds: 30);

  @override
  void initState() {
    super.initState();

    WidgetsBinding.instance.addObserver(this);
  }

  @override
  void dispose() {
    WidgetsBinding.instance.removeObserver(this);

    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(
      AppLifecycleState state,
      ) {
    if (state != AppLifecycleState.resumed) {
      return;
    }

    final now = DateTime.now();
    final previous = _lastResumeRefresh;

    if (previous != null &&
        now.difference(previous) < _resumeThrottle) {
      return;
    }

    _lastResumeRefresh = now;

    // Refresh cached data without blocking the current screen.
    unawaited(
      EcoLoopApi.instance.refreshCachedData(
        force: true,
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'EcoLoop',
      debugShowCheckedModeBanner: false,
      theme: AppTheme.lightTheme,
      home: const SplashScreen(),
    );
  }
}