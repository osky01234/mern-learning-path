/**
 * Turns command-line arguments into an object.
 * - '--key=value' becomes { key: 'value' }
 * - '--flag' (no "=") becomes { flag: true }
 * - anything else goes into an array called _ (underscore), in order
 *
 * parseArgs(['--name=Sam', '--shout', 'hello', 'world'])
 *   → { name: 'Sam', shout: true, _: ['hello', 'world'] }
 * parseArgs([]) → { _: [] }
 *
 * Bonus: '--message=a=b' should give { message: 'a=b' } (only split on the FIRST "=")
 */
export function parseArgs(argv) {
  // TODO
}

/**
 * Returns the environment variable `name`, or `fallback` if it isn't set.
 * getEnv('PORT', '3000') → '3000' when PORT isn't set
 */
export function getEnv(name, fallback) {
  // TODO
}

/**
 * Returns the environment variable `name`.
 * If it isn't set (or is an empty string), throw an Error: `Missing environment variable: ${name}`
 */
export function requireEnv(name) {
  // TODO
}

/**
 * Builds a greeting from parsed args:
 * - uses args.name, or 'world' if there's no name
 * - uses the GREETING environment variable as the greeting word, or 'Hello' if it isn't set
 * - if args.shout is true, the whole thing is UPPERCASE
 *
 * buildGreeting({ name: 'Sam', _: [] }) → 'Hello, Sam!'
 * buildGreeting({ name: 'Sam', shout: true, _: [] }) → 'HELLO, SAM!'
 * buildGreeting({ _: [] }) → 'Hello, world!'
 */
export function buildGreeting(args) {
  // TODO
}
