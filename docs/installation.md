# Installation

Use browser-only imports. For local development serve this checkout over HTTP; do not open the module via file://. Example:

~~~html
<script type="module" src="https://brajesh31-dev.github.io/ink-meridian-ui/paper-compass/paper-compass.js"></script>
<ink-meridian-paper-compass></ink-meridian-paper-compass>
~~~

After building the archives, verify the checksum file and install a selected leaf locally:

~~~sh
npm run pack
(cd artifacts && sha256sum --check SHA256SUMS)
npm install ./artifacts/brajesh31-dev-ink-meridian-ui-paper-compass-1.0.0.tgz
~~~

GitHub Packages uses an authorized scoped package read credential in your local environment or CI. Don't commit a credential. Once names and exact versions are verified in the chosen registry, select any one independent command:

~~~sh
npm install @brajesh31-dev/ink-meridian-ui-paper-compass@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-longitude-resolver@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-atlas-hinge@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-terrain-rating@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-waypoint-thread@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-contour-scale@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-tide-gate@1.0.0
npm install @brajesh31-dev/ink-meridian-ui-legend-lens@1.0.0
~~~

The umbrella @brajesh31-dev/ink-meridian-ui registers all eight. The Pages preview, GitHub Packages and npmjs.com are independent; see [distribution](distribution.md).
