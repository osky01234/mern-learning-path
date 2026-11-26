import { createContext, useContext, useState } from 'react';

// TODO: const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // TODO: user state (null or { name }), login(name), logout()
  // TODO: provide { user, login, logout }
  return children;
}

export function useAuth() {
  // TODO: read the context with useContext. If it's null, throw a helpful Error.
  return {
    user: null,
    login: () => alert('TODO: write AuthContext.jsx'),
    logout: () => {},
  };
}
