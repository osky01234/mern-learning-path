// ---------- Counter ----------
const countEl = document.querySelector('#count');
let count = 0;

function updateCount() {
  countEl.textContent = count;
  countEl.classList.toggle('positive', count > 0); // second argument: add if true, remove if false
}

document.querySelector('#increment').addEventListener('click', () => {
  count++;
  updateCount();
});

document.querySelector('#decrement').addEventListener('click', () => {
  if (count > 0) count--;
  updateCount();
});

document.querySelector('#reset').addEventListener('click', () => {
  count = 0;
  updateCount();
});

// ---------- Live preview ----------
const greeting = document.querySelector('#greeting');

document.querySelector('#name-input').addEventListener('input', (event) => {
  const name = event.target.value.trim();
  greeting.textContent = name ? `Hello, ${name}!` : 'Hello, stranger!';
});

// ---------- Color picker ----------
const colorBox = document.querySelector('#color-box');

document.querySelector('.colors').addEventListener('click', (event) => {
  const color = event.target.dataset.color;
  if (color) {
    colorBox.style.background = color;
  }
});

// ---------- Key logger ----------
const keyOutput = document.querySelector('#key-output');

document.addEventListener('keydown', (event) => {
  keyOutput.textContent = `You pressed: ${event.key}`;
});

// ---------- Hover box ----------
const hoverBox = document.querySelector('#hover-box');

hoverBox.addEventListener('mouseover', () => {
  hoverBox.textContent = 'Hi! 👋';
});

hoverBox.addEventListener('mouseout', () => {
  hoverBox.textContent = 'Hover over me';
});
