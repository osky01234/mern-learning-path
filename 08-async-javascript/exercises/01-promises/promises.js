/**
 * Returns a promise that resolves (with no value) after `ms` milliseconds.
 * wait(500).then(() => console.log('half a second later'))
 */
export function wait(ms) {
  // TODO
}

/**
 * Returns a promise that resolves with `value` after `ms` milliseconds.
 * delayedValue('hi', 100).then((v) => console.log(v)) → logs 'hi' after 100ms
 */
export function delayedValue(value, ms) {
  // TODO
}

/**
 * Returns a promise that:
 * - resolves with 'Access granted' if age is 18 or more
 * - rejects with an Error whose message is 'Too young' otherwise
 */
export function checkAge(age) {
  // TODO
}

/**
 * Using .then() chaining (not async/await!), take the number n and:
 * double it, then add 10, then turn it into a string like 'Result: 16'.
 * Start with Promise.resolve(n).
 * processNumber(3) → resolves with 'Result: 16'
 */
export function processNumber(n) {
  // TODO
}

/**
 * Returns a promise that resolves with 'Recovered' if the given promise rejects,
 * or with the promise's own value if it succeeds. (Use .catch)
 */
export function recover(promise) {
  // TODO
}

/**
 * Takes an array of promises and resolves with an array of all their values (in order).
 * If any of them rejects, the returned promise rejects. (Hint: there's a built-in for this!)
 */
export function getAllValues(promises) {
  // TODO
}

/**
 * Resolves (or rejects) with whichever promise settles FIRST.
 */
export function firstToFinish(promises) {
  // TODO
}

/**
 * Returns a promise that resolves with the given promise's value if it settles within `ms`.
 * If it takes longer, reject with an Error whose message is 'Timed out'.
 * Hint: race the promise against a promise that rejects after ms.
 */
export function withTimeout(promise, ms) {
  // TODO
}
