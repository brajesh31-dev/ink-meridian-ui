# Maintainers and decisions

The project is maintained under [@brajesh31-dev](https://github.com/brajesh31-dev). Maintainers review changes to interaction behavior, decide which compatibility promises can be made, and verify releases against the exact source revision. See [Support](SUPPORT.md) for help, [Contributing](CONTRIBUTING.md) for proposals and [Security](SECURITY.md) for private vulnerability reports.

## What needs a design decision

Preserving the compass cancellation behavior, the atlas turn mechanics, and the waypoint order is more important than applying one animation style to all eight instruments. Document any proposed changes to an existing property, event payload, focus path or export in the relevant issue or PR. Include the user task that motivated the change, the current and proposed behavior, and the checks to run before release. A design sketch can start the discussion; a tested change and an explicit compatibility decision should close it.

Use repository history for accepted changes. Do not publish unverified archives, act on unreviewed version changes, or equate a GitHub Pages deployment with a stable package release.
