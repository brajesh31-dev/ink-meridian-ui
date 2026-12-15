# Authoring callbacks

Import the independent module in a browser context. Wait for element registration in framework wrappers before applying properties. Use native labels and semantic events to update your own store. CSS transitions are not a source of application state.

~~~js
import '@brajesh31-dev/ink-meridian-ui-waypoint-thread';
await customElements.whenDefined('ink-meridian-waypoint-thread');
const tool = document.querySelector('ink-meridian-waypoint-thread');
const life = new AbortController();
tool.waypoints = ['harbour'];
tool.addEventListener('meridian-change', ({detail}) => {
  console.log('Recorded waypoints:', detail.waypoints);
}, {signal: life.signal});
// On route teardown call life.abort().
~~~

The same name can originate from any child, so delegate by tag or attach listeners on a confirmed instance. Avoid overwriting your store while the compass is merely previewing a drag. The survey data does not establish a true heading, geographic route or tide time.

## Combine instruments without combining internals

The [survey ticket](../examples/survey-ticket/index.html) imports the compass and thread leaves only. Wait until the modules define the elements, then listen locally for each accepted change. The compass and thread share the event name but not its detail shape. The ticket reads each own property and constructs one accessible summary. It does not query drawing positions, restart animations or interpret a rendered SVG path as real survey data.

Resetting the view is a host action: choose the desired default, assign both properties silently, then update the summary. A reset should not pretend the user changed the controls twice. Do not apply this pattern across unrelated UI if a host intentionally needs separate persistence events; issue the host's own application event instead of synthesizing authoring events on the components.
