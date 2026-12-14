# Accessible interaction

The compass rose handles a direct gesture, while its visible heading range offers a keyboard, mouse and touch alternative. Vertical page scrolling still works outside the operational rose. Range sliders use Arrow/Home/End, buttons use Space/Enter, and the native Legend Lens select follows the browser's options keyboard. Pressed controls and visible text report state without requiring hue recognition.

The SVG artwork is decorative and marked hidden from assistive technologies. Reduced motion disables decorative CSS transitions and immediately settles the compass to its labeled value. The atlas layout and waypoint selections remain available when animation is absent. Preserve visible focus and descriptive labels when embedding; provide additional native alternatives where your application needs them.

Local verification covers Chromium desktop, 390px emulation, keyboard, touch, pointer cancellation, and reduced motion. Screen-reader certification, real-device coverage and formal WCAG conformance are not claimed.

## Recheck before embedding

| Instrument | Check without relying on motion |
| --- | --- |
| Paper Compass and Longitude Resolver | Compare the exposed native range value with the visible bearing or longitude. Try Arrow, Home, and End; on Paper Compass, an abandoned drag should restore the starting heading. |
| Atlas Hinge and Contour Scale | Move through the available states using their buttons. Check the page or contour count after returning in the opposite direction. |
| Terrain Rating and Waypoint Thread | Confirm the current rating or selected places is legible and that focus remains visible after the selection changes. |
| Tide Gate and Legend Lens | Change the gate or map symbol, then repeat with reduced motion. The final logical state should not depend on when the water or lens stops moving. |

At a phone width, check scrolling outside direct-manipulation regions and repeat with enlarged text and forced colors. Record the browser, viewport, and assistive technology if you try it. The [live desk](https://brajesh31-dev.github.io/ink-meridian-ui/) links to all independent demos.
