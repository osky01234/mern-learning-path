// This page uses your hooks. You don't need to change it (but read it!).
import { useState } from 'react';
import { useFetch } from './useFetch.js';
import { useLocalStorage } from './useLocalStorage.js';

function PostsByUser() {
  const [userId, setUserId] = useState(1);
  const { data: posts, loading, error, refetch } = useFetch(
    `https://jsonplaceholder.typicode.com/posts?userId=${userId}`,
  );

  return (
    <section className="card">
      <h3>Posts (useFetch)</h3>
      <div className="row">
        <label htmlFor="user">User</label>
        <select id="user" value={userId} onChange={(e) => setUserId(Number(e.target.value))}>
          {[1, 2, 3, 4, 5].map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
        <button onClick={refetch}>Refresh</button>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}
      {posts && !loading && (
        <ol>
          {posts.map((post) => (
            <li key={post.id}>{post.title}</li>
          ))}
        </ol>
      )}
    </section>
  );
}

function NotePad() {
  const [note, setNote] = useLocalStorage('notepad', '');
  const [color, setColor] = useLocalStorage('favorite-color', '#6366f1');

  return (
    <section className="card">
      <h3>Notepad (useLocalStorage)</h3>
      <textarea
        rows={5}
        style={{ width: '100%', borderColor: color }}
        value={note}
        onChange={(e) => setNote(e.target.value)}
        placeholder="Type something, then refresh the page..."
      />
      <div className="row">
        <label htmlFor="color">Favorite color</label>
        <input id="color" type="color" value={color} onChange={(e) => setColor(e.target.value)} />
        <span className="muted">{note.length} characters</span>
      </div>
    </section>
  );
}

export default function CustomHooksExercise() {
  return (
    <div>
      <h2>02 · Custom hooks</h2>
      <PostsByUser />
      <NotePad />
    </div>
  );
}
