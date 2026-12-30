const clockEl = document.getElementById("clock");
const batteryEl = document.getElementById("batteryValue");
const distanceEl = document.getElementById("distanceValue");
const dispatchBtn = document.getElementById("dispatchBtn");

let battery = 64.83;
let distance = 13.6;

function updateClock() {
  clockEl.textContent = new Date().toLocaleTimeString("en-US");
}

updateClock();
setInterval(updateClock, 1000);

dispatchBtn.addEventListener("click", () => {
  distance = Number((distance + 0.4).toFixed(1));
  battery = Math.max(0, Number((battery - 0.35).toFixed(2)));
  distanceEl.textContent = `${distance.toFixed(1)} km`;
  batteryEl.textContent = `${battery.toFixed(2)} %`;
});