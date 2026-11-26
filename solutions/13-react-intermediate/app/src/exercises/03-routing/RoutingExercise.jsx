import { Routes, Route, Link, NavLink, useParams, useNavigate, useSearchParams } from 'react-router';
import { useFetch } from '../02-custom-hooks/useFetch.js';

const API = 'https://jsonplaceholder.typicode.com';
const BASE = '/03-routing';

function TeamHome() {
  return (
    <div className="card">
      <h3>Welcome to the team page 👋</h3>
      <p>
        Meet the people behind the product. <Link to={`${BASE}/users`}>See the whole team →</Link>
      </p>
    </div>
  );
}

function TeamList() {
  const { data: users, loading, error } = useFetch(`${API}/users`);
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') ?? '';

  function handleSearch(event) {
    const value = event.target.value;
    // Keep the search in the URL (and remove ?q= entirely when it's empty)
    setSearchParams(value ? { q: value } : {}, { replace: true });
  }

  if (loading) return <p>Loading team...</p>;
  if (error) return <p className="error">{error}</p>;

  const visible = users.filter((user) => user.name.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <label htmlFor="team-search">Search </label>
      <input id="team-search" type="search" value={query} onChange={handleSearch} />
      <ul>
        {visible.map((user) => (
          <li key={user.id}>
            <Link to={`${BASE}/users/${user.id}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
      {visible.length === 0 && <p className="muted">Nobody matches "{query}"</p>}
    </div>
  );
}

function TeamMember() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: user, loading, error } = useFetch(`${API}/users/${id}`);
  const numericId = Number(id);

  return (
    <div className="card">
      <button onClick={() => navigate(-1)}>← Back</button>

      {loading && <p>Loading...</p>}
      {error && <p className="error">Member not found</p>}
      {user && !loading && !error && (
        <>
          <h3>{user.name}</h3>
          <p>📧 {user.email}</p>
          <p>📞 {user.phone}</p>
          <p>🌐 {user.website}</p>
          <p>🏙️ {user.address.city}</p>
        </>
      )}

      <div className="row">
        {numericId > 1 && <Link to={`${BASE}/users/${numericId - 1}`}>← Previous</Link>}
        {numericId < 10 && <Link to={`${BASE}/users/${numericId + 1}`}>Next →</Link>}
      </div>
    </div>
  );
}

function About() {
  return (
    <p className="card">
      We&apos;re a small team that loves building things for the web. This page exists so you can
      practise routing!
    </p>
  );
}

function TeamNotFound() {
  return (
    <div className="card">
      <h3>Page not found</h3>
      <Link to={BASE}>Back to the team home</Link>
    </div>
  );
}

export default function RoutingExercise() {
  return (
    <div>
      <h2>03 · Routing</h2>

      <nav className="subnav">
        <NavLink to={BASE} end>
          Home
        </NavLink>
        <NavLink to={`${BASE}/users`}>Team</NavLink>
        <NavLink to={`${BASE}/about`}>About</NavLink>
      </nav>

      <Routes>
        <Route index element={<TeamHome />} />
        <Route path="users" element={<TeamList />} />
        <Route path="users/:id" element={<TeamMember />} />
        <Route path="about" element={<About />} />
        <Route path="*" element={<TeamNotFound />} />
      </Routes>
    </div>
  );
}
