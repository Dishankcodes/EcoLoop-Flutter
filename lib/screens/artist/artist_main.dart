import 'dart:async';

import 'package:flutter/material.dart';

import '../../services/ecoloop_api.dart';
import '../../widgets/artist_bottom_navigation.dart';
import 'artist_dashboard.dart';
import 'buy_products/marketplace.dart';
import 'my_products/add_product.dart';
import 'my_products/selling_orders.dart';
import 'profile/profile.dart';

class ArtistMain extends StatefulWidget {
  /// Tab to show when opening the main artist area.
  /// 0 = Home, 1 = Marketplace, 2 = Selling Orders, 3 = Profile.
  final int initialIndex;

  const ArtistMain({super.key, this.initialIndex = 0});

  @override
  State<ArtistMain> createState() => _ArtistMainState();
}

class _ArtistMainState extends State<ArtistMain> {
  late int _currentIndex;
  late final List<Widget> _pages;
  // A tab is built the first time it is opened, then kept (with its state),
  // so the starting tab does not compete with three others for the server.
  final Set<int> _visited = <int>{};
  Timer? _prefetchTimer;

  @override
  void initState() {
    super.initState();

    final requestedIndex = widget.initialIndex;
    _currentIndex = requestedIndex < 0
        ? 0
        : (requestedIndex > 3 ? 3 : requestedIndex);

    _pages = [
      const ArtistHome(),
      const Marketplace(),
      const SellingOrders(),
      const Profile(),
    ];
    _visited.add(_currentIndex);
    // Load the other artist pages quietly once the first screen is up.
    _prefetchTimer = Timer(const Duration(seconds: 4), () {
      unawaited(EcoLoopApi.instance.prefetchAccountPages());
    });
  }

  @override
  void dispose() {
    _prefetchTimer?.cancel();
    super.dispose();
  }

  void _onNavigationSelected(int index) {
    if (index < 0 || index > 3) return;
    setState(() {
      _currentIndex = index;
      _visited.add(index);
    });
  }

  void _onAddProduct() {
    Navigator.of(
      context,
    ).push(MaterialPageRoute<void>(builder: (_) => const AddProduct()));
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: IndexedStack(
        index: _currentIndex,
        children: [
          for (var i = 0; i < _pages.length; i++)
            _visited.contains(i) ? _pages[i] : const SizedBox.shrink(),
        ],
      ),
      bottomNavigationBar: ArtistBottomNavigation(
        currentIndex: _currentIndex,
        onItemSelected: _onNavigationSelected,
        onAddProduct: _onAddProduct,
      ),
    );
  }
}
