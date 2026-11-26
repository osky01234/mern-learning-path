# 04 · Forms

Handle a sign-up form with JavaScript: validate it yourself and show helpful error messages, without the page reloading.

The form has `novalidate` on it, which turns off the browser's built-in validation so you can practice writing your own. (In real projects, use both!)

## ✅ Checklist

- [ ] Submitting the form does **not** reload the page (`event.preventDefault()`)
- [ ] Each rule shows its error message in the `<small class="error">` under that field:
  - Name: required → "Please enter your name"
  - Email: must contain `@` and `.` → "Please enter a valid email"
  - Password: at least 8 characters → "Password must be at least 8 characters"
  - Confirm password: must match → "Passwords do not match"
- [ ] Fields with errors get the `invalid` class (red border); fixed fields lose it
- [ ] Errors are cleared each time the form is submitted again
- [ ] If everything is valid: hide the form, and show the success message with the person's name: "Welcome aboard, Sam! 🎉"
- [ ] **Bonus:** show the password error live as the user types (the `input` event)
- [ ] **Bonus:** a "Show password" checkbox that toggles the password field's `type` between `password` and `text`
