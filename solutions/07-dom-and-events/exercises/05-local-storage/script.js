// ---------- Theme ----------
const themeButton = document.querySelector('#theme-toggle');

function applyTheme(theme) {
  document.body.classList.toggle('dark', theme === 'dark');
  themeButton.textContent = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
}

applyTheme(localStorage.getItem('theme') ?? 'light');

themeButton.addEventListener('click', () => {
  const newTheme = document.body.classList.contains('dark') ? 'light' : 'dark';
  localStorage.setItem('theme', newTheme);
  applyTheme(newTheme);
});

// ---------- Notes ----------
const notes = document.querySelector('#notes');
notes.value = localStorage.getItem('notes') ?? '';

notes.addEventListener('input', () => {
  localStorage.setItem('notes', notes.value);
});

document.querySelector('#clear-notes').addEventListener('click', () => {
  notes.value = '';
  localStorage.removeItem('notes');
});

// ---------- Visits ----------
const visits = Number(localStorage.getItem('visits') ?? 0) + 1;
localStorage.setItem('visits', visits);
document.querySelector('#visits').textContent =
  `You've visited this page ${visits} ${visits === 1 ? 'time' : 'times'}`;

// ---------- Favorites ----------
let favorites = JSON.parse(localStorage.getItem('favorites')) ?? [];

function renderStars() {
  document.querySelectorAll('.star').forEach((button) => {
    button.textContent = favorites.includes(button.dataset.language) ? '★' : '☆';
  });
}

document.querySelector('#languages').addEventListener('click', (event) => {
  const language = event.target.dataset.language;
  if (!language) return;

  favorites = favorites.includes(language)
    ? favorites.filter((fav) => fav !== language)
    : [...favorites, language];

  localStorage.setItem('favorites', JSON.stringify(favorites));
  renderStars();
});

renderStars();
