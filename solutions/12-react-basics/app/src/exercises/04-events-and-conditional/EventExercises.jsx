import { useState } from 'react';

export function LikeButton({ initialLikes = 0 }) {
  const [liked, setLiked] = useState(false);
  const likes = liked ? initialLikes + 1 : initialLikes; // derived from state, not stored separately

  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? `❤️ Liked (${likes})` : `🤍 Like (${likes})`}
    </button>
  );
}

export function PasswordField() {
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);

  let message = null;
  if (password.length >= 8) {
    message = <p className="success">Looks good ✓</p>;
  } else if (password.length > 0) {
    message = <p className="error">Too short</p>;
  }

  return (
    <div>
      <label htmlFor="password">Password</label>{' '}
      <input
        id="password"
        type={visible ? 'text' : 'password'}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />{' '}
      <button type="button" onClick={() => setVisible(!visible)}>
        {visible ? 'Hide' : 'Show'}
      </button>
      {message}
    </div>
  );
}

export function Spoiler({ text }) {
  const [shown, setShown] = useState(false);

  return (
    <div>
      <button onClick={() => setShown(!shown)}>{shown ? 'Hide spoiler' : 'Show spoiler'}</button>
      {shown && <p>{text}</p>}
    </div>
  );
}
