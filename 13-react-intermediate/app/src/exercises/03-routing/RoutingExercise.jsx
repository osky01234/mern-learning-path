// See README.md in this folder.
import { Routes, Route, Link, NavLink, useParams, useNavigate, useSearchParams } from 'react-router';
import { useFetch } from '../02-custom-hooks/useFetch.js';

const API = 'https://jsonplaceholder.typicode.com';

function TeamHome() {
  // TODO: a welcome message and a <Link> to /03-routing/users
  return <p>TODO: TeamHome</p>;
}

function TeamList() {
  // TODO: useFetch the users
  // TODO: const [searchParams, setSearchParams] = useSearchParams(); and filter by ?q=
  // TODO: render a search input and a list of <Link>s to /03-routing/users/:id
  return <p>TODO: TeamList</p>;
}

function TeamMember() {
  // TODO: const { id } = useParams();
  // TODO: useFetch the user, handle loading and "Member not found"
  // TODO: ← Back button (useNavigate), and Previous / Next links
  return <p>TODO: TeamMember</p>;
}

function About() {
  return <p>TODO: About</p>;
}

function TeamNotFound() {
  // TODO: "Page not found" + a link back to /03-routing
  return <p>TODO: TeamNotFound</p>;
}

export default function RoutingExercise() {
  return (
    <div>
      <h2>03 · Routing</h2>

      {/* TODO: a <nav className="subnav"> with NavLinks to /03-routing (with `end`), /03-routing/users, /03-routing/about */}

      <Routes>
        <Route index element={<TeamHome />} />
        {/* TODO: routes for users, users/:id, about, and * (not found) */}
      </Routes>
    </div>
  );
}
