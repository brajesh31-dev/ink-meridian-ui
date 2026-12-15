# Ink Meridian UI

![Hand-drawn chart, brass compass and wind lines on a parchment field plate](docs/visuals/ink-meridian-hero.svg)

[![Live demo](https://img.shields.io/badge/Pages-live-566849)](https://brajesh31-dev.github.io/ink-meridian-ui/)
[![GitHub release v1.0.0](https://img.shields.io/badge/Release-v1.0.0-594054)](https://github.com/brajesh31-dev/ink-meridian-ui/releases/tag/v1.0.0)
[![Download the npm-format archive](https://img.shields.io/badge/Package-tarball-94612f)](https://github.com/brajesh31-dev/ink-meridian-ui/releases/download/v1.0.0/brajesh31-dev-ink-meridian-ui-1.0.0.tgz)
[![MIT License](https://img.shields.io/badge/License-MIT-2c645e)](https://github.com/brajesh31-dev/ink-meridian-ui/blob/c01f8b3b89cf827ebc7acf66f218ac8e1fb60169/LICENSE)

**Eight instruments from a fictional surveyor's desk.** Pull a bearing around a compass rose, flip an atlas plate, or connect harbours with a length of red thread. Native Web Components with warm ink, paper grain and brass, authored by [Brajesh Kumar](https://github.com/brajesh31-dev).

[Live survey desk](https://brajesh31-dev.github.io/ink-meridian-ui/) · [Quickstart](#quickstart) · [Documentation](docs/README.md) · [Distribution](docs/distribution.md) · [Custom elements manifest](custom-elements.json) · [GitHub releases](https://github.com/brajesh31-dev/ink-meridian-ui/releases)

| **8 instruments** | **8 standalone demos** | **9 package manifests** | **MIT** |
| --- | --- | --- | --- |
| Actual native inputs | Inspect every tool independently | Eight leaves and one umbrella | Original code and vector art |

## Contents

1. [Instrument collection](#instrument-collection)
2. [Motion studies](#motion-studies)
3. [Quickstart](#quickstart)
4. [Build a survey ticket](#build-a-survey-ticket)
5. [Documentation](#documentation)
6. [Release channels and limits](#release-channels-and-limits)

## Instrument collection

| Instrument | Study | Live | Separate package |
| --- | --- | --- | --- |
| [Paper Compass](paper-compass/README.md) | Drag a brass compass through a bearing, or set it with a native range. The needle takes the short arc. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/paper-compass/) | `@brajesh31-dev/ink-meridian-ui-paper-compass` |
| [Longitude Resolver](longitude-resolver/README.md) | Slide a brass vernier west or east across a marked meridian. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/longitude-resolver/) | `@brajesh31-dev/ink-meridian-ui-longitude-resolver` |
| [Atlas Hinge](atlas-hinge/README.md) | Advance through four atlas plates. Thin paper folds around a fixed brass hinge. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/atlas-hinge/) | `@brajesh31-dev/ink-meridian-ui-atlas-hinge` |
| [Terrain Rating](terrain-rating/README.md) | Choose one of five challenge levels. Relief marks step into position as ink stamps. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/terrain-rating/) | `@brajesh31-dev/ink-meridian-ui-terrain-rating` |
| [Waypoint Thread](waypoint-thread/README.md) | Join up to three named places in the order chosen. A red trace follows the anchors. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/waypoint-thread/) | `@brajesh31-dev/ink-meridian-ui-waypoint-thread` |
| [Contour Scale](contour-scale/README.md) | Increase the count of mapped contours; the graphite rings settle in ordered levels. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/contour-scale/) | `@brajesh31-dev/ink-meridian-ui-contour-scale` |
| [Tide Gate](tide-gate/README.md) | Lift a harbour lock and let water climb the quay after the gate moves. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/tide-gate/) | `@brajesh31-dev/ink-meridian-ui-tide-gate` |
| [Legend Lens](legend-lens/README.md) | Glide a brass-rimmed lens over a selected map symbol. | [Try](https://brajesh31-dev.github.io/ink-meridian-ui/legend-lens/) | `@brajesh31-dev/ink-meridian-ui-legend-lens` |

## Motion studies

![Three handmade storyboards: heading spring, atlas hinge and lock reveal](docs/visuals/choreography.svg)

*Original vector studies, not screenshots.* The compass follows the shortest angular arc, the atlas folds around a fixed hinge, and a lock arm rises before the waterline follows. The logical state stays usable without motion. See the [motion field notes](docs/choreography.md) and [accessibility guide](docs/accessibility.md).

## Quickstart

Serve over HTTP. Pages previews follow the deployed source; use a reviewed commit or a checksum-verified archive for production.

~~~html
<script type="module" src="https://brajesh31-dev.github.io/ink-meridian-ui/paper-compass/paper-compass.js"></script>
<ink-meridian-paper-compass></ink-meridian-paper-compass>
~~~

~~~js
import '@brajesh31-dev/ink-meridian-ui-paper-compass';
const compass = document.querySelector('ink-meridian-paper-compass');
compass.addEventListener('meridian-change', ({detail}) => console.log(detail.heading));
~~~

After `npm run pack`, install the selected verified archive from the checkout. Use [installation](docs/installation.md) for the eight names, authenticated registry setup, and all-controls import. Check [distribution](docs/distribution.md) before using a remote version.

## Build a survey ticket

🧭 [Open the survey ticket](https://brajesh31-dev.github.io/ink-meridian-ui/examples/survey-ticket/) to combine the existing Paper Compass and Waypoint Thread into one printable field note. The heading and stop order update independently. A canceled compass gesture does not change the accepted note, and clearing the note restores both controls silently before refreshing one readout. The [example source](examples/survey-ticket/index.html) uses the public element APIs only.

The instruments share the `meridian-change` event name, not the same payload. Listen on each intended element and use its accepted state. See the [API catalog](docs/components.md) for the precise shape and the [architecture flowchart](docs/architecture.md) for the route from input to output.

## Documentation

| Start | Integrate | Maintain |
| --- | --- | --- |
| [Documentation index](docs/README.md) | [API & event payloads](docs/components.md) | [Verification](docs/verification.md) |
| [Motion field notes](docs/choreography.md) | [Authoring callbacks](docs/authoring.md) | [Release checklist](docs/release.md) |
| [Accessibility](docs/accessibility.md) | [Architecture](docs/architecture.md) | [Contributing](CONTRIBUTING.md) · [Support](SUPPORT.md) · [Security](SECURITY.md) |

Node 22+ for tools, Playwright and Chromium for browser verification. Local checks and package creation are not release, Pages or public registry proof. All geographic marks are fictional, not a source of accurate navigation.

## Release channels and limits

- [GitHub Pages](https://brajesh31-dev.github.io/ink-meridian-ui/) is a hands-on gallery and carries a source revision marker. It is independent of the package registry.
- The [existing v1.0.0 release](https://github.com/brajesh31-dev/ink-meridian-ui/releases/tag/v1.0.0) contains the umbrella and eight leaf archives plus a checksum manifest. Preserve the tag and validate the actual downloads before use.
- [GitHub Packages](https://github.com/brajesh31-dev/ink-meridian-ui/packages) uses the scoped GitHub registry. A tarball compatible with npm is not evidence of a public npmjs.com publication.
- [Compatibility](COMPATIBILITY.md), [privacy](PRIVACY.md), and [limits of use](DISCLAIMER.md) cover browser and fictional-data boundaries. The [maintainer guide](MAINTAINERS.md) and [code of conduct](CODE_OF_CONDUCT.md) cover collaboration.

Original artwork and code © 2026 Brajesh Kumar. [MIT](LICENSE) · [Asset provenance](NOTICE).
