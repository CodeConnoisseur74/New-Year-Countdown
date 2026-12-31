
const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const countdown = document.getElementById("countdown");
const year = document.getElementById("year");
const loading = document.getElementById("loading");

// Fireworks.js (loaded via CDN in index.html)
// Note: GitHub Pages / static hosting friendly, no build step needed.
const container = document.querySelector(".fireworks");

const fireworks = new Fireworks.default(container, {
  background: "transparent",
  autoresize: true,
  opacity: 0.8,
  acceleration: 1.05,
  particles: 80,
  traceLength: 3,
});

// Track fireworks state
let fireworksActive = false;

// Start fireworks on January 1 and stop on January 2
function updateFireworks(currentTime) {
  const isNewYearsDay =
    currentTime.getMonth() === 0 &&
    currentTime.getDate() === 1;

  if (isNewYearsDay && !fireworksActive) {
    fireworks.start();
    fireworksActive = true;
  } else if (!isNewYearsDay && fireworksActive) {
    fireworks.stop();
    fireworksActive = false;
  }
}

// Update countdown time
function updateCountdown() {
  const currentTime = new Date();
  const currentYear = currentTime.getFullYear();

  // Automatically calculate the next New Year
  const newYearTime = new Date(
    currentYear + 1, 0, 1, 0, 0, 0
  );

  const diff = newYearTime - currentTime;

  const d = Math.floor(diff / 1000 / 60 / 60 / 24);
  const h = Math.floor(diff / 1000 / 60 / 60) % 24;
  const m = Math.floor(diff / 1000 / 60) % 60;
  const s = Math.floor(diff / 1000) % 60;

  // Set background year
  year.innerText = currentYear + 1;

  // Add values to DOM
  days.innerHTML = d;
  hours.innerHTML = h < 10 ? "0" + h : h;
  minutes.innerHTML = m < 10 ? "0" + m : m;
  seconds.innerHTML = s < 10 ? "0" + s : s;

  // Update fireworks status
  updateFireworks(currentTime);
}

// Show spinner before countdown
setTimeout(() => {
  loading.remove();
  countdown.style.display = "flex";
}, 1000);

// Run immediately on page load
updateCountdown();

// Run every second
setInterval(updateCountdown, 1000);
