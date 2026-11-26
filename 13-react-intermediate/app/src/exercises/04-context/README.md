# 04 · Context

Share app-wide state without passing props through every layer. Edit `ThemeContext.jsx` and `AuthContext.jsx`. The page (`ContextExercise.jsx`) uses them, with components nested several levels deep that never receive the theme or user as props. View it at http://localhost:5173/04-context.

## `ThemeContext.jsx`

- `ThemeProvider({ children })` holds `theme` state (`'light'` or `'dark'`) and a `toggleTheme()` function, and provides both through context
- `useTheme()` returns the context value, and **throws an error** if used outside a `ThemeProvider`
- Bonus: remember the theme in localStorage (your `useLocalStorage` hook from exercise 02 makes this one line!)

## `AuthContext.jsx`

A pretend login system (in the capstone you'll make a real one with the same shape!):

- `AuthProvider({ children })` holds `user` state (`null` when logged out, or `{ name }` when logged in)
- Provides `user`, `login(name)`, and `logout()`
- `useAuth()` returns the context value and throws if used outside an `AuthProvider`

## ✅ Checklist
- [ ] The theme toggle in the header switches the whole panel between light and dark
- [ ] The deeply nested `ThemedCard` changes too, without getting any props
- [ ] Logging in with a name shows "Welcome back, NAME" in the header **and** unlocks the members-only section
- [ ] Logging out locks it again
- [ ] Temporarily move `<ThemeStatus />` outside the providers in `ContextExercise.jsx`: you get your helpful error message (then move it back)
