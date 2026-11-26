import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand">
            💼 Job Tracker
          </Link>
          {user && (
            <nav className="nav-links">
              <NavLink to="/" end>
                Dashboard
              </NavLink>
              <NavLink to="/applications/new" className="button button-small">
                + New
              </NavLink>
              <span className="muted hide-mobile">Hi, {user.name}</span>
              <button className="button-link" onClick={handleLogout}>
                Log out
              </button>
            </nav>
          )}
        </div>
      </header>

      <main className="container main">
        <Outlet />
      </main>

      <footer className="footer muted">Built with MongoDB, Express, React &amp; Node</footer>
    </div>
  );
}
