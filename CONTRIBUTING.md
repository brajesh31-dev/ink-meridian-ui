# Contributing to Ink Meridian 🧭

## Reproduce first

Compare the original gallery and the standalone route before editing. A heading may look like it overshot while the needle settles, even though the accepted value is correct. Atlas, tide and relief effects have different timelines for a reason. State whether a report is about a value, a frame, focus, pointer cancellation, package registration or a host's event handler.

Use Node 22+ and follow [Verification](docs/verification.md) to install Chromium tooling outside the package. Run the unit contracts, Pages build, pack, checksum check and browser suite. The runtime has no third-party libraries. Use the sample art for demonstrations and check both desktop and a 390px viewport when modifying layout. For accessibility, capture the actual input path tenable without a pointer.

## Preserve the instrument

| Change | Before sending a PR |
| --- | --- |
| Compass pointer behavior | Test press/drag/release, touch cancel, heading around the wrap seam, native keyboard, and reduced motion. A canceled drag must not update the host ticket. |
| Atlas, gate or lens choreography | Check semantic state before judging the visual effect. In reduced motion the same state should remain reachable. |
| Waypoint sequence | Check that selected order and removals are correct, and that direct property restoration remains silent. |
| Packaging | Test the intended role of every affected leaf and make sure the umbrella still registers eight tags. |
| Documentation | Check example commands, links, distribution claims, and screenshots. Preserve the original attribution and fictional-data distinction. |

## Review and ship

Make small, focused changes with one file per meaningful commit. Add an issue or PR with the affected route, current and expected behavior, evidence and known limitations. Include the version and distinguish browser failures from environment setup. Add tests for accepted state, not just timing in one demonstration. If a public API changes, update the component manifest, [API](docs/components.md), supporting guide and changelog together. Do not add an outside resource just for decoration.

Use the accessibility or documentation form for those cases. Never add credentials, actual coordinates or unnecessary private content to an issue. Report vulnerabilities under [Security](SECURITY.md). Release and registry workflows are not testing commands and must not be invoked to verify an unapproved change. See [Release](docs/release.md) for exact-source evidence.
