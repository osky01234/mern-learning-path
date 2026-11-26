# 05 · Forms

Build a sign-up form for a (pretend) coding bootcamp.

## Tasks

Create `index.html` with the boilerplate, an `h1` of `Join CodeCamp`, and a `<form>` containing:

1. **Full name**: text input, required.
2. **Email**: email input, required, with a placeholder.
3. **Password**: password input, required, at least 8 characters (`minlength`).
4. **Age**: number input with `min="13"` and `max="120"`.
5. **Start date**: date input.
6. **Track**: a `<select>` with options `Front-end`, `Back-end`, `Full-stack` (make Full-stack selected by default).
7. **Experience level**: three radio buttons (`None`, `Some`, `Lots`) inside a `<fieldset>` with a `<legend>`. They must share the same `name` so only one can be selected.
8. **Interests**: three checkboxes (`React`, `Node`, `Databases`) in another `fieldset`.
9. **Tell us about yourself**: a `textarea` with 5 rows.
10. **I agree to the code of conduct**: a required checkbox.
11. A submit button: `Create account`.

**Every input must have a `<label>`** whose `for` matches the input's `id`, and every input must have a `name`.

## Test it

- Click **Create account** with everything empty. The browser stops you! That's built-in validation from `required`.
- Type `notanemail` in the email field and submit. Blocked again.
- Click on a label's text. The matching input should get focus (or toggle, for checkboxes).
- Fill it in correctly and submit. The page reloads and the URL changes to include your data (look at the address bar!). That's what `name` is for. In module 07 you'll handle submission with JavaScript instead.

## ✅ Checklist

- [ ] All 11 fields are present with correct input types
- [ ] Clicking any label focuses or toggles its input
- [ ] Empty required fields block submission
- [ ] Only one radio button can be selected at a time
- [ ] Validator shows no errors
