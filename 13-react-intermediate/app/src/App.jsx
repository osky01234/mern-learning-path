// The app shell: a sidebar of links and the routes for each exercise.
// Read this file! It's a real example of React Router (section 4 of the lesson).
import { NavLink, Routes, Route, Link } from 'react-router';
import EffectsExercise from './exercises/01-effects-and-fetching/EffectsExercise.jsx';
import CustomHooksExercise from './exercises/02-custom-hooks/CustomHooksExercise.jsx';
import RoutingExercise from './exercises/03-routing/RoutingExercise.jsx';
import ContextExercise from './exercises/04-context/ContextExercise.jsx';
import ReducerExercise from './exercises/05-reducer/ReducerExercise.jsx';
import BooksExercise from './exercises/06-own-api/BooksExercise.jsx';

const exercises = [
  { path: '/01-effects', title: '01 · Effects & fetching' },
  { path: '/02-custom-hooks', title: '02 · Custom hooks' },
  { path: '/03-routing', title: '03 · Routing' },
  { path: '/04-context', title: '04 · Context' },
  { path: '/05-reducer', title: '05 · useReducer' },
  { path: '/06-own-api', title: '06 · Your own API' },
];

function Welcome() {
  return (
    <div>
      <h2>Welcome! 👋</h2>
      <p>Pick an exercise from the sidebar. Each one has a README with instructions.</p>
      <p>Notice how the URL changes when you click a link, and how the back button works. That&apos;s React Router.</p>
    </div>
  );
}

function NotFound() {
  return (
    <div>
      <h2>404: Page not found</h2>
      <Link to="/">Go home</Link>
    </div>
  );
}

export default function App() {
  return (
    <div className="layout">
      <nav className="sidebar">
        <h1>
          <Link to="/">⚛️ React Intermediate</Link>
        </h1>
        {exercises.map((exercise) => (
          // NavLink automatically adds class="active" to the link for the current page
          <NavLink key={exercise.path} to={exercise.path}>
            {exercise.title}
          </NavLink>
        ))}
      </nav>

      <main className="stage">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/01-effects" element={<EffectsExercise />} />
          <Route path="/02-custom-hooks" element={<CustomHooksExercise />} />
          {/* The "/*" lets RoutingExercise define its own nested routes */}
          <Route path="/03-routing/*" element={<RoutingExercise />} />
          <Route path="/04-context" element={<ContextExercise />} />
          <Route path="/05-reducer" element={<ReducerExercise />} />
          <Route path="/06-own-api" element={<BooksExercise />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
}
