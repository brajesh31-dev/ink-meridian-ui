import '../../paper-compass/paper-compass.js';
import '../../waypoint-thread/waypoint-thread.js';

const compass = document.querySelector('ink-meridian-paper-compass');
const thread = document.querySelector('ink-meridian-waypoint-thread');
const route = document.querySelector('#route');
const names = {harbour: 'Harbour', ridge: 'Ridge', copse: 'Copse'};
function renderTicket() {
  const stops = thread.waypoints.map(pin => names[pin]);
  const bearing = String(compass.heading).padStart(3,'0');
  const label = `Bearing ${bearing}° · ${stops.length ? stops.join(' → ') : 'No stops selected'}`;
  if (route.value !== label) route.value = label;
}
compass.addEventListener('meridian-change',renderTicket);
thread.addEventListener('meridian-change',renderTicket);
document.querySelector('#reset').addEventListener('click', () => {
  compass.heading = 0;
  thread.waypoints = [];
  renderTicket();
});
document.querySelector('#print').addEventListener('click', () => window.print());
renderTicket();
