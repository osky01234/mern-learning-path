import { useState } from 'react';

export function Counter({ step = 1 }) {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => Math.max(0, c - step))} disabled={count === 0}>
        −
      </button>{' '}
      <button onClick={() => setCount((c) => c + step)}>+</button>{' '}
      <button onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

export function LightSwitch() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="card" style={{ background: isOn ? '#fef9c3' : '#1f2937', color: isOn ? '#1f2937' : 'white' }}>
      <p>The light is {isOn ? 'on' : 'off'}</p>
      <button onClick={() => setIsOn(!isOn)}>{isOn ? 'Turn off' : 'Turn on'}</button>
    </div>
  );
}
