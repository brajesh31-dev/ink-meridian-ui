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
