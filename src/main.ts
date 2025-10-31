// CMPM 121 S05 Assignment
// Yahir R

const INCREMENT_ID = "increment";
const DECREMENT_ID = "dec";
const RESET_ID = "reset";
const COUNTER_ID = "counter";
const EVEN_COLOR = "lightblue";
const ODD_COLOR = "pink";
const TITLE_TEXT = "CMPM 121 Project";

let c = 0;

function updateUI(counterEl: HTMLElement) {
  counterEl.innerHTML = `${c}`;
  document.title = `Clicked ${c}`;
  document.body.style.backgroundColor = c % 2 ? ODD_COLOR : EVEN_COLOR;
}

function createUI() {
  document.body.innerHTML = `
    <h1>${TITLE_TEXT}</h1>
    <p>Counter: <span id="${COUNTER_ID}">0</span></p>
    <button id="${INCREMENT_ID}">Click Me!</button>
    <button id="${DECREMENT_ID}">Decrement</button>
    <button id="${RESET_ID}">Reset</button>
  `;
}

function attachEventListeners() {
  const bI = document.getElementById(INCREMENT_ID);
  const bD = document.getElementById(DECREMENT_ID);
  const bR = document.getElementById(RESET_ID);
  const ctr = document.getElementById(COUNTER_ID);

  if (!bI || !bD || !bR || !ctr) return;

  bI.addEventListener("click", () => {
    c++;
    updateUI(ctr);
  });

  bD.addEventListener("click", () => {
    c--;
    updateUI(ctr);
  });

  bR.addEventListener("click", () => {
    c = 0;
    updateUI(ctr);
  });
}

function setup() {
  createUI();
  attachEventListeners();
}

setup();