// See README.md in this folder.
import { useEffect, useState } from 'react';

function Clock() {
  // TODO: state for the current time
  // TODO: an effect that starts an interval (every 1000ms) and returns a cleanup that clears it
  return <p>🕐 TODO: show the time</p>;
}

function ClickTitle() {
  // TODO: count clicks, and keep document.title in sync with an effect
  return <button>TODO: Clicked 0 times</button>;
}

function UserDirectory() {
  // TODO: state for users, loading, error, and a reloadKey
  // TODO: an effect that fetches the users (with an AbortController cleanup)
  // TODO: render loading / error / success
  return <p>TODO: UserDirectory</p>;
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
