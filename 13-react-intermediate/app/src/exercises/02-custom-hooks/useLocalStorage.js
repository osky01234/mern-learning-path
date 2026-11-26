import { useEffect, useState } from 'react';

/**
 * Like useState, but the value is saved in localStorage under `key`.
 * Returns [value, setValue].
 */
export function useLocalStorage(key, initialValue) {
  // TODO: useState with a FUNCTION as the initial value, so localStorage is only read once:
  //   useState(() => { ...read and JSON.parse localStorage.getItem(key), or return initialValue })
  // TODO: an effect that saves the value (JSON.stringify) whenever key or value changes

  const [value, setValue] = useState(initialValue); // ← replace this
  return [value, setValue];
}
