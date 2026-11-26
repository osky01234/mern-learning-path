/**
 * A custom error for invalid user input.
 * - It must extend the built-in Error class
 * - Its constructor takes (message, field)
 * - It sets this.name = 'ValidationError' and this.field = field
 *
 * new ValidationError('Email is invalid', 'email')
 */
export class ValidationError {
  // TODO: make this class extend Error, and write the constructor
}

/**
 * Returns a / b, but throws an Error with the message 'Cannot divide by zero' if b is 0.
 */
export function divide(a, b) {
  // TODO
}

/**
 * Parses a JSON string. Returns the parsed value, or null if the text isn't valid JSON.
 * parseJSONSafe('{"a":1}') → { a: 1 }
 * parseJSONSafe('not json') → null
 */
export function parseJSONSafe(text) {
  // TODO
}

/**
 * Converts input to a number and checks it's a sensible age.
 * - If Number(input) is NaN, throw a TypeError: 'Age must be a number'
 * - If it's below 0 or above 150, throw a RangeError: 'Age must be between 0 and 150'
 * - Otherwise return the number
 * parseAge('42') → 42
 */
export function parseAge(input) {
  // TODO
}

/**
 * Validates a user object. Throws a ValidationError for the FIRST problem found, in this order:
 * 1. name missing or empty   → message 'Name is required',         field 'name'
 * 2. email doesn't contain @ → message 'Email is invalid',         field 'email'
 * 3. age is under 13         → message 'You must be at least 13',  field 'age'
 * If everything is fine, returns true.
 */
export function validateUser(user) {
  // TODO
}

/**
 * Calls validateUser inside a try/catch and returns a result object instead of throwing:
 * - valid user → { ok: true }
 * - ValidationError → { ok: false, field: error.field, message: error.message }
 * - any OTHER kind of error → re-throw it
 */
export function tryValidate(user) {
  // TODO
}

/**
 * Calls fn() and returns its result. If fn throws, returns fallback instead.
 * withFallback(() => 42, 0) → 42
 * withFallback(() => { throw new Error('boom'); }, 0) → 0
 */
export function withFallback(fn, fallback) {
  // TODO
}
