const form = document.querySelector('#signup-form');
const success = document.querySelector('#success');
const passwordInput = document.querySelector('#password');

function showError(fieldId, message) {
  document.querySelector(`#${fieldId}-error`).textContent = message;
  document.querySelector(`#${fieldId}`).classList.toggle('invalid', message !== '');
}

function passwordMessage(password) {
  return password.length >= 8 ? '' : 'Password must be at least 8 characters';
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const password = form.elements.password.value;
  const confirm = form.elements.confirm.value;

  let isValid = true;

  if (name === '') {
    showError('name', 'Please enter your name');
    isValid = false;
  } else {
    showError('name', '');
  }

  if (!email.includes('@') || !email.includes('.')) {
    showError('email', 'Please enter a valid email');
    isValid = false;
  } else {
    showError('email', '');
  }

  const pwError = passwordMessage(password);
  showError('password', pwError);
  if (pwError) isValid = false;

  if (confirm !== password || confirm === '') {
    showError('confirm', 'Passwords do not match');
    isValid = false;
  } else {
    showError('confirm', '');
  }

  if (isValid) {
    form.classList.add('hidden');
    success.textContent = `Welcome aboard, ${name}! 🎉`;
    success.classList.remove('hidden');
  }
});

// Bonus: live password feedback
passwordInput.addEventListener('input', () => {
  showError('password', passwordMessage(passwordInput.value));
});

// Bonus: show/hide password
document.querySelector('#show-password').addEventListener('change', (event) => {
  passwordInput.type = event.target.checked ? 'text' : 'password';
});
