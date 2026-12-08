import 'package:ecoloop/widgets/photo_viewer.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  testWidgets('tapping a photo opens the zoomable viewer', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: Scaffold(
          body: Center(
            child: TapToZoom(
              urls: const <String>[
                'https://example.com/a.jpg',
                'https://example.com/b.jpg',
              ],
              index: 1,
              child: const SizedBox(width: 80, height: 80, key: Key('thumb')),
            ),
          ),
        ),
      ),
    );

    await tester.tap(find.byType(TapToZoom));
    await tester.pumpAndSettle();

    expect(find.byType(PhotoViewerPage), findsOneWidget);
    expect(find.text('2 / 2'), findsOneWidget);
    expect(find.byType(InteractiveViewer), findsWidgets);

    // Swipe to the other photo.
    await tester.drag(find.byType(PageView), const Offset(600, 0));
    await tester.pumpAndSettle();
    expect(find.text('1 / 2'), findsOneWidget);

    await tester.tap(find.byTooltip('Close'));
    await tester.pumpAndSettle();
    expect(find.byType(PhotoViewerPage), findsNothing);
  });

  testWidgets('no viewer when there is no photo', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: TapToZoom(
          urls: const <String>[''],
          child: const SizedBox(width: 80, height: 80, key: Key('empty')),
        ),
      ),
    );
    await tester.tap(find.byKey(const Key('empty')), warnIfMissed: false);
    await tester.pumpAndSettle();
    expect(find.byType(PhotoViewerPage), findsNothing);
  });
}
