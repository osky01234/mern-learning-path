const form = document.querySelector('#signup-form');
const success = document.querySelector('#success');

// A helper is written for you: it shows (or clears) an error for one field.
// showError('email', 'Please enter a valid email') → shows the message and adds the red border
// showError('email', '') → clears it
function showError(fieldId, message) {
  document.querySelector(`#${fieldId}-error`).textContent = message;
  document.querySelector(`#${fieldId}`).classList.toggle('invalid', message !== '');
}

form.addEventListener('submit', (event) => {
  // TODO 1: stop the page from reloading

  // TODO 2: read and trim the values of name, email, password, and confirm
  //   (hint: form.name.value... careful: use form.elements.name.value for "name",
  //    because form.name is the form's own name attribute!)

  // TODO 3: keep track of whether everything is valid (let isValid = true)

  // TODO 4: check each rule. For each one, call showError with the message or with ''.
  //   If any rule fails, set isValid = false.

  // TODO 5: if valid, hide the form, and show #success with `Welcome aboard, ${name}! 🎉`
});

// BONUS TODO: live password check on the "input" event
// BONUS TODO: "Show password" checkbox toggles the password input's type
