import { useEffect, useState } from 'react';

function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return <p>🕐 {now.toLocaleTimeString()}</p>;
}

function ClickTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Clicked ${count} times`;
  }, [count]);

  return <button onClick={() => setCount((c) => c + 1)}>Clicked {count} times</button>;
}

function UserDirectory() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/users', {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
        setUsers(await res.json());
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return; // we cancelled it ourselves; ignore
        setError(err.message);
        setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [reloadKey]);

  const reload = () => setReloadKey((k) => k + 1);

  if (loading) return <p>Loading users...</p>;

  if (error) {
    return (
      <div>
        <p className="error">{error}</p>
        <button onClick={reload}>Try again</button>
      </div>
    );
  }

  return (
    <div>
      <button onClick={reload}>Reload</button>
      <div className="grid" style={{ marginTop: '1rem' }}>
        {users.map((user) => (
          <article key={user.id} className="card">
            <strong>{user.name}</strong>
            <p className="muted">{user.email}</p>
            <p>🏢 {user.company.name}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function EffectsExercise() {
  const [showClock, setShowClock] = useState(true);

  return (
    <div>
      <h2>01 · Effects & fetching</h2>

      <section className="card">
        <h3>A. Clock</h3>
        <button onClick={() => setShowClock(!showClock)}>{showClock ? 'Hide clock' : 'Show clock'}</button>
        {showClock && <Clock />}
      </section>

      <section className="card">
        <h3>B. Document title</h3>
        <ClickTitle />
      </section>

      <section className="card">
        <h3>C. User directory</h3>
        <UserDirectory />
      </section>
    </div>
  );
}
