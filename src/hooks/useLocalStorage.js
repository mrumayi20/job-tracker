import { useState, useEffect } from "react";

/**
 * Custom hook that syncs a state value with localStorage.
 * - key: the localStorage key name
 * - initialValue: value to use if localStorage is empty
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : initialValue;
  });

  // Whenever the value changes, save it to localStorage
  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
