import 'dart:async';

import 'package:flutter/material.dart';

import '../app_theme/artist/artist_colors.dart';
import '../app_theme/artist/artist_text_styles.dart';
import '../screens/artist/buy_products/cart.dart';
import '../screens/artist/buy_products/checkout.dart';
import '../services/ecoloop_api.dart';

class CartPopup {
  CartPopup._();

  static OverlayEntry? _currentEntry;
  static NavigatorState? _navigatorState;
  static bool _navigationInProgress = false;
  static final Set<String> _addingProductIds = <String>{};
  static final List<Map<String, dynamic>> _cartItems = [];

  // Invalidates cart refreshes that started before a newer cart mutation.
  static int _cartMutationVersion = 0;

  // Add-to-cart saves still on their way to the server.
  static final Set<Future<void>> _pendingSaves = <Future<void>>{};

  /// True while an added item has not reached the server yet.
  static bool get hasPendingSaves => _pendingSaves.isNotEmpty;

  /// Completes once every add-to-cart save in progress has finished
  /// (successfully or not), so the cart page never reads an older cart.
  static Future<void> waitForPendingSaves() async {
    while (_pendingSaves.isNotEmpty) {
      await Future.wait(_pendingSaves.toList());
    }
  }
  static final EcoLoopApi _api = EcoLoopApi.instance;

  static List<Map<String, dynamic>> get items {
    return _cartItems.map((item) => Map<String, dynamic>.from(item)).toList();
  }

  static bool get isEmpty => _cartItems.isEmpty;

  static int get totalItems {
    var total = 0;

    for (final item in _cartItems) {
      total += _toInt(item['quantity'], fallback: 1);
    }

    return total;
  }

  static double get totalAmount {
    var total = 0.0;

    for (final item in _cartItems) {
      final price = _toDouble(item['price']);
      final quantity = _toInt(item['quantity'], fallback: 1);

      total += price * quantity;
    }

    return total;
  }

  /// Optimistically displays the item, then persists it to the server.
  /// The backend still validates login, stock, publication status and ownership;
  /// failed writes restore the previous local cart state.
  static Future<void> addItem(
    BuildContext context, {
    required Map<String, dynamic> item,
  }) async {
    final normalized = _normalizeItem(item);
    final productId = (normalized['productId'] ?? '').toString().trim();
    final numericId = int.tryParse(productId);

    if (numericId == null || numericId <= 0) {
      _showMessage(
        context,
        'This product has an invalid ID. Please refresh and try again.',
      );
      return;
    }

    if (_addingProductIds.contains(productId)) return;
    _addingProductIds.add(productId);
    _cartMutationVersion++;

    final previousIndex = _cartItems.indexWhere(
      (cartItem) => cartItem['productId'].toString() == productId,
    );
    final previousItem = previousIndex >= 0
        ? Map<String, dynamic>.from(_cartItems[previousIndex])
        : null;

    // Render the confirmation immediately; never wait for the network round trip.
    _addWithoutShowing(normalized);
    _showOrUpdate(context);

    final save = _api.post('/cart', <String, dynamic>{
      'productId': numericId,
      'quantity': _toInt(normalized['quantity'], fallback: 1),
    });
    final tracked = save.then<void>((_) {}, onError: (Object _) {});
    _pendingSaves.add(tracked);
    unawaited(tracked.whenComplete(() => _pendingSaves.remove(tracked)));

    try {
      await save;
      // Refresh the authoritative cart without blocking the visible UI.
      unawaited(_refreshCartInBackground());
    } catch (error) {
      // Roll back only this optimistic change if the backend rejects it.
      final currentIndex = _cartItems.indexWhere(
        (cartItem) => cartItem['productId'].toString() == productId,
      );
      if (previousItem == null) {
        if (currentIndex >= 0) _cartItems.removeAt(currentIndex);
      } else if (currentIndex >= 0) {
        _cartItems[currentIndex] = previousItem;
      } else {
        _cartItems.insert(
          previousIndex.clamp(0, _cartItems.length),
          previousItem,
        );
      }
      _currentEntry?.markNeedsBuild();
      _showMessage(context, _friendlyError(error));
    } finally {
      _addingProductIds.remove(productId);
    }
  }

  /// Refreshes saved cart data without delaying the popup.
  static Future<void> _refreshCartInBackground() async {
    final refreshVersion = _cartMutationVersion;
    try {
      final response = await _api.get('/cart');
      // Do not let an older GET overwrite items added/removed while it was running.
      if (refreshVersion != _cartMutationVersion) return;
      final rows = _extractRows(response);

      final refreshedItems = rows
          .map(_normalizeItem)
          .where((row) => (row['productId'] ?? '').toString().isNotEmpty)
          .toList();

      _cartItems
        ..clear()
        ..addAll(refreshedItems);

      // Update the visible popup if it is still present.
      _currentEntry?.markNeedsBuild();
    } catch (_) {
      // The POST succeeded. Keep the locally displayed cart if refresh fails.
    }
  }

  static List<Map<String, dynamic>> _extractRows(dynamic response) {
    if (response is List) return response.whereType<Map>().map(_asMap).toList();
    final root = _asMap(response);
    final data = root['data'];
    if (data is List) return data.whereType<Map>().map(_asMap).toList();
    if (data is Map) {
      for (final key in ['items', 'cart', 'products', 'results']) {
        if (data[key] is List)
          return (data[key] as List).whereType<Map>().map(_asMap).toList();
      }
    }
    for (final key in ['items', 'cart', 'products', 'results']) {
      if (root[key] is List)
        return (root[key] as List).whereType<Map>().map(_asMap).toList();
    }
    return <Map<String, dynamic>>[];
  }

  static Map<String, dynamic> _asMap(dynamic value) {
    if (value is Map<String, dynamic>) return Map<String, dynamic>.from(value);
    if (value is Map)
      return value.map((key, value) => MapEntry(key.toString(), value));
    return <String, dynamic>{};
  }

  static void _showMessage(BuildContext context, String message) {
    if (!context.mounted) return;
    ScaffoldMessenger.of(context)
      ..hideCurrentSnackBar()
      ..showSnackBar(
        SnackBar(
          content: Text(message),
          behavior: SnackBarBehavior.floating,
          duration: const Duration(seconds: 3),
        ),
      );
  }

  static String _friendlyError(Object error) {
    final message = error.toString().replaceFirst('Exception: ', '').trim();
    return message.isEmpty
        ? 'Could not add this item to your cart. Please try again.'
        : message;
  }

  static void show(
    BuildContext context, {
    required List<Map<String, dynamic>> items,
  }) {
    if (items.isEmpty) {
      return;
    }

    for (final item in items) {
      _addWithoutShowing(item);
    }

    _showOrUpdate(context);
  }

  static void _addWithoutShowing(Map<String, dynamic> item) {
    final normalized = _normalizeItem(item);
    final productId = normalized['productId'].toString();

    final existingIndex = _cartItems.indexWhere(
      (cartItem) => cartItem['productId'].toString() == productId,
    );

    if (existingIndex == -1) {
      _cartItems.add(normalized);
      return;
    }

    final existing = _cartItems[existingIndex];

    final currentQuantity = _toInt(existing['quantity'], fallback: 1);

    final incomingQuantity = _toInt(normalized['quantity'], fallback: 1);

    final availableQuantity = _toInt(
      existing['availableQuantity'],
      fallback: 10,
    );

    existing['quantity'] = _safeQuantity(
      currentQuantity + incomingQuantity,
      availableQuantity,
    );
  }

  static void _showOrUpdate(BuildContext context) {
    if (_cartItems.isEmpty) {
      return;
    }

    final navigator = Navigator.maybeOf(context, rootNavigator: true);

    if (navigator == null || !navigator.mounted) {
      return;
    }

    _showOrUpdateWithNavigator(navigator);
  }

  static void _showOrUpdateWithNavigator(NavigatorState navigator) {
    if (_cartItems.isEmpty) {
      return;
    }

    if (!navigator.mounted) {
      return;
    }

    final overlay = navigator.overlay;

    if (overlay == null) {
      return;
    }

    _navigatorState = navigator;

    if (_currentEntry != null) {
      _currentEntry!.markNeedsBuild();
      return;
    }

    _navigationInProgress = false;

    final entry = OverlayEntry(
      builder: (_) {
        return _CartPopupOverlay(
          key: _popupKey,
          items: items,
          onClose: dismiss,
          onViewCart: _openCart,
          onCheckout: _openCheckout,
        );
      },
    );

    _currentEntry = entry;

    overlay.insert(entry);
  }

  static final GlobalKey<_CartPopupOverlayState> _popupKey =
      GlobalKey<_CartPopupOverlayState>();

  static void _openCart() {
    if (_navigationInProgress) {
      return;
    }

    final navigator = _navigatorState;

    if (navigator == null || !navigator.mounted) {
      return;
    }

    final cartItems = items;

    if (cartItems.isEmpty) {
      return;
    }

    _navigationInProgress = true;

    dismiss();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!navigator.mounted) {
        _navigationInProgress = false;
        return;
      }

      navigator
          .push(
            MaterialPageRoute(builder: (_) => Cart(initialItems: cartItems)),
          )
          .whenComplete(() {
            _navigationInProgress = false;
          });
    });
  }

  static void _openCheckout() {
    if (_navigationInProgress) {
      return;
    }

    final navigator = _navigatorState;

    if (navigator == null || !navigator.mounted) {
      return;
    }

    final cartItems = items;

    if (cartItems.isEmpty) {
      return;
    }

    _navigationInProgress = true;

    dismiss();

    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (!navigator.mounted) {
        _navigationInProgress = false;
        return;
      }

      navigator
          .push(MaterialPageRoute(builder: (_) => Checkout(items: cartItems)))
          .whenComplete(() {
            _navigationInProgress = false;
          });
    });
  }

  static void dismiss() {
    final entry = _currentEntry;

    _currentEntry = null;

    if (entry != null) {
      entry.remove();
    }
  }

  static void replaceItems(List<Map<String, dynamic>> items) {
    _cartMutationVersion++;
    _cartItems
      ..clear()
      ..addAll(items.map(_normalizeItem));
    if (_cartItems.isEmpty) {
      dismiss();
    } else {
      _currentEntry?.markNeedsBuild();
    }
  }

  static void clear() {
    _cartMutationVersion++;
    _cartItems.clear();
    dismiss();

    _navigatorState = null;
    _navigationInProgress = false;
  }

  static void removeItem(String productId) {
    _cartMutationVersion++;
    _cartItems.removeWhere(
      (item) => item['productId'].toString() == productId.toString(),
    );

    if (_cartItems.isEmpty) {
      dismiss();
    } else {
      _currentEntry?.markNeedsBuild();
    }
  }

  static void updateQuantity(String productId, int quantity) {
    _cartMutationVersion++;
    final index = _cartItems.indexWhere(
      (item) => item['productId'].toString() == productId.toString(),
    );

    if (index == -1) {
      return;
    }

    final item = _cartItems[index];

    final availableQuantity = _toInt(item['availableQuantity'], fallback: 10);

    item['quantity'] = _safeQuantity(quantity, availableQuantity);

    _currentEntry?.markNeedsBuild();
  }

  static Map<String, dynamic> _normalizeItem(Map<String, dynamic> item) {
    final copy = Map<String, dynamic>.from(item);

    final productId =
        copy['productId'] ?? copy['product_id'] ?? copy['id'] ?? '';
    final title =
        copy['title'] ??
        copy['productName'] ??
        copy['product_name'] ??
        copy['name'] ??
        'EcoLoop Product';
    final price = _toDouble(
      copy['price'] ?? copy['unitPrice'] ?? copy['unit_price'],
    );
    final availableQuantity = _toInt(
      copy['availableQuantity'] ??
          copy['available_quantity'] ??
          copy['stock'] ??
          copy['quantityAvailable'] ??
          0,
      fallback: 0,
    );

    final quantity = _safeQuantity(
      _toInt(copy['quantity'], fallback: 1),
      availableQuantity <= 0
          ? _toInt(copy['quantity'], fallback: 1)
          : availableQuantity,
    );

    copy['productId'] = productId.toString();
    copy['id'] = copy['id'] ?? productId;
    copy['image'] ??=
        copy['imageUrl'] ??
        copy['image_url'] ??
        copy['thumbnail'] ??
        ((copy['imageUrls'] is List && (copy['imageUrls'] as List).isNotEmpty)
            ? (copy['imageUrls'] as List).first
            : null) ??
        ((copy['images'] is List && (copy['images'] as List).isNotEmpty)
            ? (copy['images'] as List).first
            : null);
    copy['seller'] ??=
        copy['sellerName'] ??
        copy['sellerUsername'] ??
        copy['userName'] ??
        'EcoLoop Seller';
    copy['title'] = title;
    copy['price'] = price;
    copy['quantity'] = quantity;
    copy['availableQuantity'] = availableQuantity;

    return copy;
  }

  static int _toInt(dynamic value, {int fallback = 0}) {
    if (value is int) {
      return value;
    }

    if (value is num) {
      return value.toInt();
    }

    if (value is String) {
      final cleaned = value.replaceAll('₹', '').replaceAll(',', '').trim();

      return int.tryParse(cleaned) ?? fallback;
    }

    return fallback;
  }

  static double _toDouble(dynamic value) {
    if (value is double) {
      return value;
    }

    if (value is num) {
      return value.toDouble();
    }

    if (value is String) {
      final cleaned = value.replaceAll('₹', '').replaceAll(',', '').trim();

      return double.tryParse(cleaned) ?? 0;
    }

    return 0;
  }

  static int _safeQuantity(int quantity, int maximum) {
    if (quantity < 1) {
      return 1;
    }

    if (maximum > 0 && quantity > maximum) {
      return maximum;
    }

    return quantity;
  }
}

class _CartPopupOverlay extends StatefulWidget {
  final List<Map<String, dynamic>> items;
  final VoidCallback onClose;
  final VoidCallback onViewCart;
  final VoidCallback onCheckout;

  const _CartPopupOverlay({
    super.key,
    required this.items,
    required this.onClose,
    required this.onViewCart,
    required this.onCheckout,
  });

  @override
  State<_CartPopupOverlay> createState() => _CartPopupOverlayState();
}

class _CartPopupOverlayState extends State<_CartPopupOverlay>
    with SingleTickerProviderStateMixin {
  late final AnimationController _entranceController;

  late final Animation<double> _fadeAnimation;

  late final Animation<Offset> _entranceSlideAnimation;

  Timer? _moveTimer;

  bool _isAtBottom = false;

  String _lastProductKey = '';

  @override
  void initState() {
    super.initState();

    _entranceController = AnimationController(
      vsync: this,
      duration: const Duration(milliseconds: 320),
    );

    _fadeAnimation = CurvedAnimation(
      parent: _entranceController,
      curve: Curves.easeOutCubic,
    );

    _entranceSlideAnimation =
        Tween<Offset>(begin: const Offset(0, -0.12), end: Offset.zero).animate(
          CurvedAnimation(
            parent: _entranceController,
            curve: Curves.easeOutCubic,
          ),
        );

    _lastProductKey = _productKey(widget.items);

    _entranceController.forward();

    _startMoveTimer();
  }

  @override
  void didUpdateWidget(covariant _CartPopupOverlay oldWidget) {
    super.didUpdateWidget(oldWidget);

    final newProductKey = _productKey(widget.items);

    if (newProductKey != _lastProductKey) {
      _lastProductKey = newProductKey;

      _resetPopupPosition();
    }
  }

  void _startMoveTimer() {
    _moveTimer?.cancel();

    _moveTimer = Timer(const Duration(seconds: 3), _moveToBottom);
  }

  void _resetPopupPosition() {
    if (!mounted) {
      return;
    }

    setState(() {
      _isAtBottom = false;
    });

    _entranceController
      ..reset()
      ..forward();

    _startMoveTimer();
  }

  void _moveToBottom() {
    if (!mounted) {
      return;
    }

    setState(() {
      _isAtBottom = true;
    });
  }

  String _productKey(List<Map<String, dynamic>> items) {
    if (items.isEmpty) {
      return '';
    }

    final last = items.last;

    return [
      last['productId']?.toString() ?? '',
      last['quantity']?.toString() ?? '',
      items.length.toString(),
    ].join('|');
  }

  @override
  void dispose() {
    _moveTimer?.cancel();
    _entranceController.dispose();
    super.dispose();
  }

  Map<String, dynamic> get product {
    if (widget.items.isEmpty) {
      return {};
    }

    return widget.items.last;
  }

  String get title {
    return product['title']?.toString() ?? 'Product';
  }

  int get quantity {
    return _toInt(product['quantity'], fallback: 1);
  }

  int get price {
    return _toInt(product['price'], fallback: 0);
  }

  int get total {
    return price * quantity;
  }

  String get image {
    final singleImage = product['image']?.toString();

    if (singleImage != null && singleImage.isNotEmpty) {
      return singleImage;
    }

    final imageUrl = product['imageUrl']?.toString();

    if (imageUrl != null && imageUrl.isNotEmpty) {
      return imageUrl;
    }

    final images = product['images'];

    if (images is List && images.isNotEmpty) {
      return images.first.toString();
    }

    return '';
  }

  int get itemCount {
    var total = 0;

    for (final item in widget.items) {
      total += _toInt(item['quantity'], fallback: 1);
    }

    return total;
  }

  @override
  Widget build(BuildContext context) {
    final bottomInset = MediaQuery.of(context).padding.bottom;

    return Positioned.fill(
      child: SafeArea(
        child: AnimatedAlign(
          duration: const Duration(milliseconds: 700),
          curve: Curves.easeInOutCubic,
          alignment: _isAtBottom ? Alignment.bottomCenter : Alignment.topCenter,
          child: AnimatedPadding(
            duration: const Duration(milliseconds: 700),
            curve: Curves.easeInOutCubic,
            padding: EdgeInsets.fromLTRB(
              12,
              8,
              12,
              _isAtBottom ? bottomInset + 82 : 12,
            ),
            child: FadeTransition(
              opacity: _fadeAnimation,
              child: SlideTransition(
                position: _entranceSlideAnimation,
                child: Material(color: Colors.transparent, child: _buildCard()),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildCard() {
    return Container(
      width: double.infinity,
      decoration: BoxDecoration(
        color: ArtistColors.surface,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: ArtistColors.accent.withValues(alpha: 0.55)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.14),
            blurRadius: 22,
            offset: const Offset(0, 8),
          ),
        ],
      ),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            _buildTopRow(),
            const SizedBox(height: 10),
            _buildProductRow(),
            const SizedBox(height: 12),
            _buildBottomRow(),
          ],
        ),
      ),
    );
  }

  Widget _buildTopRow() {
    return Row(
      children: [
        Container(
          width: 28,
          height: 28,
          decoration: const BoxDecoration(
            color: ArtistColors.light,
            shape: BoxShape.circle,
          ),
          child: const Icon(
            Icons.check_rounded,
            size: 17,
            color: ArtistColors.success,
          ),
        ),
        const SizedBox(width: 9),
        Expanded(
          child: Text(
            'Added to Cart',
            style: ArtistTextStyles.body.copyWith(
              color: ArtistColors.textPrimary,
              fontSize: 13,
              fontWeight: FontWeight.w700,
            ),
          ),
        ),
        GestureDetector(
          behavior: HitTestBehavior.opaque,
          onTap: widget.onClose,
          child: Container(
            width: 30,
            height: 30,
            decoration: const BoxDecoration(
              color: ArtistColors.background,
              shape: BoxShape.circle,
            ),
            child: const Icon(
              Icons.close_rounded,
              size: 17,
              color: ArtistColors.textSecondary,
            ),
          ),
        ),
      ],
    );
  }

  Widget _buildProductRow() {
    return Row(
      children: [
        _buildProductImage(),
        const SizedBox(width: 11),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                title,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: ArtistTextStyles.body.copyWith(
                  color: ArtistColors.textPrimary,
                  fontSize: 12,
                  fontWeight: FontWeight.w700,
                  height: 1.3,
                ),
              ),
              const SizedBox(height: 5),
              Row(
                children: [
                  Text('Qty $quantity', style: ArtistTextStyles.caption),
                  const SizedBox(width: 8),
                  Container(
                    width: 3,
                    height: 3,
                    decoration: const BoxDecoration(
                      color: ArtistColors.textSecondary,
                      shape: BoxShape.circle,
                    ),
                  ),
                  const SizedBox(width: 8),
                  Text(
                    '₹${_formatPrice(price)}',
                    style: ArtistTextStyles.caption.copyWith(
                      color: ArtistColors.textPrimary,
                      fontWeight: FontWeight.w700,
                    ),
                  ),
                ],
              ),
            ],
          ),
        ),
        const SizedBox(width: 8),
        Text(
          '₹${_formatPrice(total)}',
          style: ArtistTextStyles.body.copyWith(
            color: ArtistColors.primary,
            fontSize: 13,
            fontWeight: FontWeight.w800,
          ),
        ),
      ],
    );
  }

  Widget _buildProductImage() {
    return ClipRRect(
      borderRadius: BorderRadius.circular(12),
      child: Container(
        width: 55,
        height: 55,
        color: ArtistColors.light,
        child: image.isNotEmpty
            ? Image.network(
                image,
                fit: BoxFit.cover,
                errorBuilder: (context, error, stackTrace) {
                  return const Icon(
                    Icons.image_outlined,
                    color: ArtistColors.primary,
                    size: 23,
                  );
                },
              )
            : const Icon(
                Icons.image_outlined,
                color: ArtistColors.primary,
                size: 23,
              ),
      ),
    );
  }

  Widget _buildBottomRow() {
    return Row(
      children: [
        Expanded(
          child: Text(
            itemCount == 1 ? '1 item in cart' : '$itemCount items in cart',
            style: ArtistTextStyles.caption.copyWith(
              fontSize: 10.5,
              fontWeight: FontWeight.w500,
            ),
          ),
        ),
        const SizedBox(width: 8),
        OutlinedButton(
          onPressed: widget.onViewCart,
          style: OutlinedButton.styleFrom(
            foregroundColor: ArtistColors.primary,
            side: const BorderSide(color: ArtistColors.primary),
            padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 9),
            minimumSize: Size.zero,
            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(10),
            ),
          ),
          child: const Text(
            'View Cart',
            style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w700),
          ),
        ),
        const SizedBox(width: 7),
        ElevatedButton(
          onPressed: widget.onCheckout,
          style: ElevatedButton.styleFrom(
            backgroundColor: ArtistColors.primary,
            foregroundColor: Colors.white,
            elevation: 0,
            padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 9),
            minimumSize: Size.zero,
            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(10),
            ),
          ),
          child: const Text(
            'Checkout',
            style: TextStyle(fontSize: 10.5, fontWeight: FontWeight.w700),
          ),
        ),
      ],
    );
  }

  int _toInt(dynamic value, {int fallback = 0}) {
    if (value is int) {
      return value;
    }

    if (value is num) {
      return value.toInt();
    }

    if (value is String) {
      final cleaned = value.replaceAll('₹', '').replaceAll(',', '').trim();

      return int.tryParse(cleaned) ?? fallback;
    }

    return fallback;
  }

  String _formatPrice(int value) {
    final valueString = value.toString();

    if (valueString.length <= 3) {
      return valueString;
    }

    final chars = valueString.split('');
    final buffer = StringBuffer();

    for (int i = 0; i < chars.length; i++) {
      buffer.write(chars[i]);

      final position = chars.length - i;
      if (position > 1 && position % 3 == 1) {
        buffer.write(',');
      }
    }
    return buffer.toString();
  }
}
