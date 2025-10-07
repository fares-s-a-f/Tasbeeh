const COUNT_KEY = "tasbeeh_count";
const TOTAL_KEY = "tasbeeh_total";
const countEl = document.getElementById("count");
const totalEl = document.getElementById("total");
const tapButton = document.getElementById("tapButton");
const resetBtn = document.getElementById("resetBtn");
let count = 0;
let total = 0;

function load() {
  try {
    count = parseInt(localStorage.getItem(COUNT_KEY)) || 0;
    total = parseInt(localStorage.getItem(TOTAL_KEY)) || 0;
  } catch (e) {
    count = 0;
    total = 0;
  }
  render();
}

function save() {
  try {
    localStorage.setItem(COUNT_KEY, String(count));
    localStorage.setItem(TOTAL_KEY, String(total));
  } catch (e) {}
}

function render() {
  countEl.textContent = count;
  totalEl.textContent = total;
}

function pulseButton() {
  tapButton.classList.add("pulse");
  setTimeout(() => tapButton.classList.remove("pulse"), 180);
}

function vibrateShort() {
  if (navigator.vibrate) navigator.vibrate(40);
}

function increment(by = 1) {
  count += by;
  total += by;
  render();
  save();
  pulseButton();
  vibrateShort();
}

tapButton.addEventListener("click", () => increment(1));
tapButton.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    increment(1);
  }
});

let pressTimer = null;
tapButton.addEventListener("pointerdown", (e) => {
  pressTimer = setTimeout(() => increment(10), 600);
});
function clearPressTimer() {
  if (pressTimer) {
    clearTimeout(pressTimer);
    pressTimer = null;
  }
}
tapButton.addEventListener("pointerup", clearPressTimer);
tapButton.addEventListener("pointerleave", clearPressTimer);
tapButton.addEventListener("pointercancel", clearPressTimer);

resetBtn.addEventListener("click", () => {
  if (!confirm("هل تريد إعادة ضبط العداد؟")) return;
  count = 0;
  save();
  render();
});

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", load);
} else load();
