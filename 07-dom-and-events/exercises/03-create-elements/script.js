// STATE: all the data lives here
let movies = [
  { id: 1, title: 'Spirited Away', year: 2001 },
  { id: 2, title: 'The Matrix', year: 1999 },
  { id: 3, title: 'Coco', year: 2017 },
  { id: 4, title: 'Back to the Future', year: 1985 },
];

const list = document.querySelector('#movie-list');
const count = document.querySelector('#count');
const emptyMessage = document.querySelector('#empty-message');

// RENDER: draw the whole UI from the state
function render() {
  // TODO 1: clear the list (hint: list.replaceChildren())

  // TODO 2: for each movie, create an <li> containing:
  //   - a <span> with the text `${movie.title} (${movie.year})`
  //   - a <button> with the class "remove-btn" and the text "Remove"
  //   Store the movie's id on the <li> with li.dataset.id = movie.id
  //   Then append the <li> to the list.

  // TODO 3: update the count text: "4 movies" (or "1 movie")

  // TODO 4: show #empty-message only when there are no movies
  //   (hint: emptyMessage.classList.toggle('hidden', movies.length > 0))
}

// EVENTS: update the state, then render

// TODO 5: ONE click listener on the list. If a .remove-btn was clicked,
//   get the id from the closest <li>, remove that movie from the array
//   (hint: filter), then call render(). Remember dataset values are strings!

// TODO 6: #sort-title sorts movies by title A–Z (hint: localeCompare), then render()

// TODO 7: #sort-year sorts movies oldest first, then render()

render(); // draw the initial list
