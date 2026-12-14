# Component API

A leaf module registers exactly one browser element; the umbrella registers all eight. Property assignments are silent. `meridian-change` is a user event that bubbles and crosses shadow boundaries.

| Element | Public state | Event detail |
| --- | --- | --- |
| `ink-meridian-paper-compass` | `heading: 0–359` | `{heading}` |
| `ink-meridian-longitude-resolver` | `longitude: −180 to 180` | `{longitude}` |
| `ink-meridian-atlas-hinge` | `page: 1–4` | `{page}` |
| `ink-meridian-terrain-rating` | `rating: 1–5` | `{rating}` |
| `ink-meridian-waypoint-thread` | `waypoints: array of harbour, ridge, copse` | `{waypoints}` |
| `ink-meridian-contour-scale` | `detail: 1–5` | `{detail}` |
| `ink-meridian-tide-gate` | `raised: boolean` | `{raised}` |
| `ink-meridian-legend-lens` | `category: city, water, relief` | `{category}` |

Native range movements preview continuously and emit on commitment. The compass emits once after a completed pointer gesture; cancellation restores the prior heading without publishing a change. Heading wraps, longitude clamps, and atlas boundaries disable their corresponding button. Waypoint arrays are copied, validated and preserve the selection order. Listen on the instance whose payload you expect.
