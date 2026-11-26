# 06 · Forms

Build a **controlled** sign-up form. Edit `SignupForm.jsx`.

## Requirements

`SignupForm({ onSubmit })`:

1. A `<form>` with three **controlled** inputs (their `value` comes from state, and `onChange` updates state):
   - `<label htmlFor="name">Name</label>` + text input with `id="name"`
   - `<label htmlFor="email">Email</label>` + email input with `id="email"`
   - a checkbox with `id="terms"` and `<label htmlFor="terms">I agree to the terms</label>` (use `checked`, not `value`)
2. A submit button `Sign up`, **disabled** until the form is valid:
   - name isn't blank (after trimming)
   - email contains `@`
   - the terms box is checked
3. When submitted:
   - prevent the page from reloading
   - call `onSubmit({ name, email })` with the **trimmed** name and the email
   - clear all three fields
   - show `<p className="success">Thanks for signing up, NAME!</p>` (with their name)

```bash
cd 12-react-basics/app
npm test -- 06-forms
```

## Tips

- One state variable per field is perfectly fine. (Or one object: `{ name: '', email: '', terms: false }`. Try both!)
- `isValid` can be **calculated** from the state on each render. It doesn't need its own state.
- Put the submit handler on the `<form onSubmit={...}>`, not on the button's onClick, so pressing Enter works too.
