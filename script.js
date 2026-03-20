const DURATIONS = {
  focus: 25 * 60,
  break: 5 * 60,
};

const body = document.body;
const modeButtons = document.querySelectorAll(".mode-button");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const sessionLabelEl = document.getElementById("session-label");
const statusPillEl = document.getElementById("status-pill");
const startPauseButton = document.getElementById("start-pause");
const resetButton = document.getElementById("reset");

let mode = "focus";
let timeLeft = DURATIONS[mode];
let timerId = null;
let running = false;

function formatTime(value) {
  return String(value).padStart(2, "0");
}

function renderTime() {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  minutesEl.textContent = formatTime(minutes);
  secondsEl.textContent = formatTime(seconds);
  document.title = `${formatTime(minutes)}:${formatTime(seconds)} • Calm Pomodoro`;
}

function updateModeUI() {
  modeButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === mode);
  });

  const isBreak = mode === "break";
  body.classList.toggle("break-mode", isBreak);
  sessionLabelEl.textContent = isBreak ? "Break session" : "Focus session";
}

function updateStatus() {
  if (running) {
    statusPillEl.textContent = mode === "focus" ? "In focus" : "On break";
    startPauseButton.textContent = "Pause";
    body.classList.add("running");
    return;
  }

  statusPillEl.textContent = timeLeft === DURATIONS[mode] ? "Ready" : "Paused";
  startPauseButton.textContent = "Start";
  body.classList.remove("running");
}

function stopTimer() {
  if (timerId) {
    clearInterval(timerId);
    timerId = null;
  }
  running = false;
  updateStatus();
}

function switchMode(nextMode) {
  mode = nextMode;
  timeLeft = DURATIONS[mode];
  stopTimer();
  updateModeUI();
  renderTime();
}

function completeSession() {
  const nextMode = mode === "focus" ? "break" : "focus";
  switchMode(nextMode);
  statusPillEl.textContent = nextMode === "focus" ? "Focus again" : "Time to rest";
}

function startTimer() {
  if (running) {
    return;
  }

  running = true;
  updateStatus();

  timerId = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft -= 1;
      renderTime();
      return;
    }

    stopTimer();
    completeSession();
  }, 1000);
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    switchMode(button.dataset.mode);
  });
});

startPauseButton.addEventListener("click", () => {
  if (running) {
    stopTimer();
    return;
  }

  startTimer();
});

resetButton.addEventListener("click", () => {
  timeLeft = DURATIONS[mode];
  stopTimer();
  renderTime();
});

updateModeUI();
updateStatus();
renderTime();
