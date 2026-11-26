export class ValidationError extends Error {
  constructor(message, field) {
    super(message);
    this.name = 'ValidationError';
    this.field = field;
  }
}

export function divide(a, b) {
  if (b === 0) {
    throw new Error('Cannot divide by zero');
  }
  return a / b;
}

export function parseJSONSafe(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

export function parseAge(input) {
  const age = Number(input);
  if (Number.isNaN(age)) {
    throw new TypeError('Age must be a number');
  }
  if (age < 0 || age > 150) {
    throw new RangeError('Age must be between 0 and 150');
  }
  return age;
}

export function validateUser(user) {
  if (!user.name) {
    throw new ValidationError('Name is required', 'name');
  }
  if (!user.email || !user.email.includes('@')) {
    throw new ValidationError('Email is invalid', 'email');
  }
  if (user.age < 13) {
    throw new ValidationError('You must be at least 13', 'age');
  }
  return true;
}

export function tryValidate(user) {
  try {
    validateUser(user);
    return { ok: true };
  } catch (error) {
    if (error instanceof ValidationError) {
      return { ok: false, field: error.field, message: error.message };
    }
    throw error; // not a validation problem, so it's not ours to handle
  }
}

export function withFallback(fn, fallback) {
  try {
    return fn();
  } catch {
    return fallback;
  }
}
