# 03 · Create Elements

Build a "movies to watch" list from an array, using the **state → render** pattern from section 9 of the lesson.

## ✅ Checklist

- [ ] On page load, every movie in the `movies` array appears as an `<li>` with its title and year, e.g. "Spirited Away (2001)"
- [ ] Each `<li>` has a **Remove** button. Clicking it removes that movie (from the array AND the page)
- [ ] Removal uses **one** click listener on the `<ul>` (event delegation) and the movie's `data-id`
- [ ] The **Sort A–Z** button sorts the list by title
- [ ] The **Sort by year** button sorts oldest first
- [ ] The count at the top always shows the right number, like "4 movies" (and "1 movie" for one!)
- [ ] When the list is empty, show the "Nothing left to watch! 🍿" message instead of an empty list
- [ ] Every change goes through: update the `movies` array → call `render()`
