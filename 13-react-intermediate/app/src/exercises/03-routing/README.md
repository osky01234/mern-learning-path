# 03 · Routing

Build a small "Team" section with several pages, all inside the exercise at http://localhost:5173/03-routing. Edit `RoutingExercise.jsx`.

First, read `src/App.jsx` and `src/main.jsx`. They show how the whole app's routing is set up. Notice the route for this exercise is `/03-routing/*`: the `/*` means "this component handles everything under `/03-routing/` with its own routes". Those **nested** routes use **relative** paths (no leading `/`).

This exercise reuses your `useFetch` hook from exercise 02, so finish that first.

## Pages to build

| URL | Component | Shows |
| --- | --------- | ----- |
| `/03-routing` | `TeamHome` | A welcome message and a link to the team list |
| `/03-routing/users` | `TeamList` | The users from `https://jsonplaceholder.typicode.com/users`, each a `<Link>` to their page |
| `/03-routing/users/:id` | `TeamMember` | One user's details from `https://jsonplaceholder.typicode.com/users/{id}` |
| `/03-routing/about` | `About` | A short paragraph |
| anything else under `/03-routing/` | `TeamNotFound` | "Page not found" with a link back to the team home |

## Requirements

- [ ] A sub-navigation with `<NavLink>`s to Home, Team, and About. The current one is highlighted (the `.subnav a.active` style is already in `index.css`). Give the Home link the `end` prop so it isn't "active" on every page.
- [ ] `TeamList` has a **search box** that filters by name, and stores the search in the URL with `useSearchParams` (`/03-routing/users?q=le`). Refresh the page: the search survives!
- [ ] `TeamMember` uses `useParams()` to get the `id`, and shows the name, email, phone, website, and city
- [ ] `TeamMember` has a `← Back` button using `useNavigate()` (`navigate(-1)`)
- [ ] `TeamMember` has "Previous" / "Next" links to the neighbouring ids (1 to 10). Clicking them loads the new user (your `useFetch` refetches because the URL changed!)
- [ ] Visiting `/03-routing/users/999` shows "Member not found" (the API responds 404, so `useFetch` gives you an error)
- [ ] Visiting `/03-routing/nope` shows `TeamNotFound`
- [ ] The browser's back and forward buttons work everywhere
- [ ] You never used `<a href>` for links inside the app
