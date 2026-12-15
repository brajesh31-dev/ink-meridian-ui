# Motion field notes

![Three cartography motion studies, needle follow, atlas hinge and tide follow](visuals/choreography.svg)

| Instrument | Choreography |
| --- | --- |
| Paper Compass | The brass body stays grounded. Input sets the heading, then the needle takes the shortest angular path on a damped spring. A canceled gesture restores the pre-drag direction. |
| Longitude Resolver | A warm cursor moves on the vernier. Its two triangular marks frame the scale without chasing the numeric readout. |
| Atlas Hinge | The turned leaf compresses near the fixed spine, reverses a small skew, and opens onto its paper plane. The crease fades at the end. |
| Terrain Rating | The lower relief marks stamp first and higher levels follow in increasing delays. A text label says whether the fictional terrain is gentle or rugged. |
| Waypoint Thread | The precise sequence of pressed labels creates an ordered polyline. The red ink draws in a single pass, not an ambient loop. |
| Contour Scale | Graphite rings strengthen from outside in. The underlying outlines remain discernible without movement. |
| Tide Gate | The weighted arm leads; the painted waterline and highlights follow after a short offset. |
| Legend Lens | A glass and brass marker moves over the selected index; the handle settles at a slight angle. |

The survey drawings were created for this repository. They are illustrations, not source data or measurements. System reduced motion removes decorative transition travel without blocking or changing semantic outputs.

## Needle and ticket timing

~~~mermaid
sequenceDiagram
  participant User
  participant Compass
  participant Needle
  participant Ticket
  User->>Compass: Press and drag artwork
  Compass->>Needle: Preview shortest-angle motion
  alt Accepted gesture
    User->>Compass: Release
    Compass->>Ticket: meridian-change with accepted heading
  else Cancelled gesture
    User->>Compass: Cancel
    Compass->>Needle: Restore previous heading
    Note over Ticket: Accepted route note remains unchanged
  end
~~~

The draw order matters: the needle is free to move before the host state changes. Never use a rendered angle to decide when the accepted value is ready. The host listens for the event and reads the property; no layout frame needs to be observed. For the thread, change selection order and verify the red stroke is still consistent with the final ordered array. For the atlas, capture the same settled plate with normal and reduced motion and check that both paths preserve keyboard access and boundary-disabled navigation.
