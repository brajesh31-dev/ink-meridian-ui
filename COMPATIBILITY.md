# Compatibility 🧭

The controls run as native browser modules and use custom elements, Shadow DOM, inline SVG and modern CSS. Use an HTTP server to load examples. Import one leaf when a page needs one instrument, or the umbrella when it needs all eight. Node 22+ runs the repository tools; those tools do not replace a browser DOM at runtime. In a server-rendered application, load the components on the client and wait for their definition before setting properties.

| Environment | Evidence or limit |
| --- | --- |
| Chromium | Automated desktop, narrow viewport, native keys, companion pointer gestures, package exports and reduced-motion checks. |
| Other browsers and assistive technology | Test the intended combinations directly. No formal compatibility or conformance certificate is claimed. |
| GitHub Pages | Shows the exact deployed source revision; it is not pinned to an npm package version. |
| Released source and packages | Use verified GitHub release archives or the documented scoped GitHub Packages registry. No public npm status is implied. |

Reduced motion preserves native settings and accepted events. Never make usability depend on one SVG state or on full animation. See [verification](docs/verification.md) for the test boundary and [installation](docs/installation.md) for paths.
