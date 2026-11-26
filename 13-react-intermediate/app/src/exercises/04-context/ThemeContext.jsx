import { createContext, useContext, useState } from 'react';

// TODO: const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  // TODO: theme state ('light' | 'dark') and a toggleTheme function
  // TODO: return <ThemeContext value={{ theme, toggleTheme }}>{children}</ThemeContext>
  return children;
}

export function useTheme() {
  // TODO: read the context with useContext. If it's null, throw a helpful Error.
  return { theme: 'light', toggleTheme: () => alert('TODO: write ThemeContext.jsx') };
}
