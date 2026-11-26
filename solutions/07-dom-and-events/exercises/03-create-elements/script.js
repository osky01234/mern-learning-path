let movies = [
  { id: 1, title: 'Spirited Away', year: 2001 },
  { id: 2, title: 'The Matrix', year: 1999 },
  { id: 3, title: 'Coco', year: 2017 },
  { id: 4, title: 'Back to the Future', year: 1985 },
];

const list = document.querySelector('#movie-list');
const count = document.querySelector('#count');
const emptyMessage = document.querySelector('#empty-message');

function render() {
  list.replaceChildren();

  for (const movie of movies) {
    const li = document.createElement('li');
    li.dataset.id = movie.id;

    const title = document.createElement('span');
    title.textContent = `${movie.title} (${movie.year})`;

    const removeButton = document.createElement('button');
    removeButton.classList.add('remove-btn');
    removeButton.textContent = 'Remove';

    li.append(title, removeButton);
    list.append(li);
  }

  count.textContent = `${movies.length} ${movies.length === 1 ? 'movie' : 'movies'}`;
  emptyMessage.classList.toggle('hidden', movies.length > 0);
}

list.addEventListener('click', (event) => {
  if (!event.target.matches('.remove-btn')) return;

  const id = Number(event.target.closest('li').dataset.id);
  movies = movies.filter((movie) => movie.id !== id);
  render();
});

document.querySelector('#sort-title').addEventListener('click', () => {
  movies = movies.toSorted((a, b) => a.title.localeCompare(b.title));
  render();
});

document.querySelector('#sort-year').addEventListener('click', () => {
  movies = movies.toSorted((a, b) => a.year - b.year);
  render();
});

render();
