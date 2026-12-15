# Ink Meridian architecture 🗺️

Each instrument ships as a native browser module with its own custom-element definition, Shadow DOM, original inline SVG, standalone demo, README and license. Top-level folders are the source of truth. The root import registers all eight; a leaf import registers only its instrument. The workbench gallery hosts the same eight elements without a framework or backend.

~~~mermaid
flowchart LR
  Native["Native key / range / button"] --> Commit["Validate accepted state"]
  Artwork["Pointer over original artwork"] --> Draft["Transient visual sample"]
  Draft -->|Release| Commit
  Draft -->|Cancel| Restore["Restore previous accepted state"]
  Commit --> Reflect["Render the SVG and native state"]
  Commit --> Event["meridian-change with instrument-specific detail"]
  Event --> Host["Optional host ticket"]
  Motion["Reduced motion"] --> Reflect
~~~

## Registration and state

Each leaf owns its named public property and input rules. A host listens to the intended element because the event name is shared but its payload is not. Property assignments re-render silently. The compass separates public heading from rendered angle and velocity and uses the shortest arc across 0°/360°. It releases frame work when disconnected or settled. The native range mirrors human input, while a canceled drag restores the earlier heading. Atlas boundaries, waypoint ordering, and the other instrument-specific constraints are described in [the API reference](components.md).

## Delivery and extension

The Pages build copies the original gallery, eight standalone routes, the project guides and the [survey ticket](../examples/survey-ticket/index.html). It emits an exact source marker. Packaging validates an allowlist and writes one umbrella plus eight leaf tarballs; the host example is not automatically bundled in an instrument package.

The gallery is not a separate implementation and the example does not reach into component internals. A new host can keep the accepted state, add its own storage or dispatch its own application events without modifying the illustration or choreography. Keep real geographic data and navigation decisions outside this demo. See [choreography](choreography.md), [authoring](authoring.md), and [verification](verification.md).
