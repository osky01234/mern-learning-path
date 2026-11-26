// This page uses your contexts. You don't need to change it (except for the checklist experiment).
import { useState } from 'react';
import { ThemeProvider, useTheme } from './ThemeContext.jsx';
import { AuthProvider, useAuth } from './AuthContext.jsx';

function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();

  return (
    <header className="row" style={{ justifyContent: 'space-between' }}>
      <strong>{user ? `Welcome back, ${user.name}` : 'Not logged in'}</strong>
      <div className="row">
        <button onClick={toggleTheme}>{theme === 'light' ? '🌙 Dark mode' : '☀️ Light mode'}</button>
        {user && <button onClick={logout}>Log out</button>}
      </div>
    </header>
  );
}

function LoginForm() {
  const { login } = useAuth();
  const [name, setName] = useState('');

  return (
    <form
      className="row"
      onSubmit={(e) => {
        e.preventDefault();
        if (name.trim()) login(name.trim());
        setName('');
      }}
    >
      <label htmlFor="login-name">Your name</label>
      <input id="login-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <button type="submit">Log in</button>
    </form>
  );
}

// Nested 3 levels deep, with no props at all!
function ThemedCard() {
  const { theme } = useTheme();
  return (
    <div className="card">
      This card knows the theme is <strong>{theme}</strong>, without receiving any props.
    </div>
  );
}

function Sidebar() {
  return (
    <aside>
      <Panel />
    </aside>
  );
}

function Panel() {
  return <ThemedCard />;
}

function MembersOnly() {
  const { user } = useAuth();
  if (!user) {
    return (
      <div className="card">
        <p>🔒 Members only. Please log in.</p>
        <LoginForm />
      </div>
    );
  }
  return <div className="card">🎉 Secret members content for {user.name}!</div>;
}

function ThemeStatus() {
  const { theme } = useTheme();
  return <p className="muted">Current theme: {theme}</p>;
}

function Page() {
  const { theme } = useTheme();
  return (
    <div className={`themed theme-${theme}`}>
      <Header />
      <ThemeStatus />
      <Sidebar />
      <MembersOnly />
    </div>
  );
}

export default function ContextExercise() {
  return (
    <div>
      <h2>04 · Context</h2>
      <ThemeProvider>
        <AuthProvider>
          <Page />
        </AuthProvider>
      </ThemeProvider>
    </div>
  );
}
