# Contributing

Start with the affected instrument’s standalone demo, not the gallery. Use [architecture](docs/architecture.md) to locate the instrument and [authoring callbacks](docs/authoring.md) to check how applications consume its state.

1. Record the tag, input route, exact value or selection, and expected behavior. For Paper Compass, try a bearing on both sides of north and a cancelled drag. For Waypoint Thread, record the order in which the places were selected.
2. Preserve the native keyboard and touch alternative, accessible names, event payload and reduced-motion endpoint. Treat changes to an event, tag or property as integration changes and update the component README and tests.
3. Follow [verification](docs/verification.md). Check the standalone route, gallery and isolated archive, not just the working copy. In the PR, identify which checks ran and which did not.
4. Keep one file per commit. Do not edit generated dist or archives by hand. Keep original work and document explicitly permitted material in [NOTICE](NOTICE).

The instruments illustrate fictional geography; do not introduce claims about real locations, headings, tide tables or navigation accuracy.
