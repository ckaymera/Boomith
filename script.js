const form = document.getElementById("viralForm");
const timerEl = document.getElementById("timer");
let countdown;

form.addEventListener("submit", (e) => {
  e.preventDefault();
  startCountdown(180); // 3 minutes
});

function startCountdown(seconds) {
  clearInterval(countdown);
  updateTimer(seconds);
  countdown = setInterval(() => {
    seconds--;
    updateTimer(seconds);
    if (seconds <= 0) {
      clearInterval(countdown);
      alert("🔥 You’re now viral on all platforms!");
    }
  }, 1000);
}

function updateTimer(seconds) {
  let min = Math.floor(seconds / 60);
  let sec = seconds % 60;
  timerEl.textContent = `${min.toString().padStart(2, '0')}:${sec
    .toString()
    .padStart(2, '0')}`;
}

function share(platform) {
  alert(`✅ Shared to ${platform}! Keep spreading!`);
}
