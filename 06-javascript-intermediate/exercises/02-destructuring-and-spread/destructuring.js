/**
 * Uses ARRAY destructuring with a rest element to split an array.
 * firstAndRest([1, 2, 3]) → { first: 1, rest: [2, 3] }
 */
export function firstAndRest(arr) {
  // TODO
}

/**
 * Swaps two values using array destructuring.
 * swap([1, 2]) → [2, 1]
 */
export function swap(pair) {
  // TODO
}

/**
 * Uses OBJECT destructuring in the parameter list to build a sentence.
 * describe({ name: 'Sam', age: 20 }) → 'Sam is 20 years old'
 * Tip: change the parameter to ({ name, age })
 */
export function describe(person) {
  // TODO
}

/**
 * Returns a point object from an [x, y] array, using shorthand property names.
 * toPoint([3, 4]) → { x: 3, y: 4 }
 */
export function toPoint(coords) {
  // TODO
}

/**
 * Merges two settings objects. Values in overrides win. Don't change either input.
 * mergeSettings({ theme: 'light', fontSize: 14 }, { theme: 'dark' }) → { theme: 'dark', fontSize: 14 }
 */
export function mergeSettings(defaults, overrides) {
  // TODO
}

/**
 * Returns a NEW cart array with the item added at the end. Don't change the original!
 */
export function addItem(cart, item) {
  // TODO
}

/**
 * Returns a NEW object without the given key. Don't change the original!
 * removeKey({ a: 1, b: 2, c: 3 }, 'b') → { a: 1, c: 3 }
 * Hint: const { [key]: removed, ...rest } = obj;
 */
export function removeKey(obj, key) {
  // TODO
}

/**
 * Takes any number of arrays and combines them into one.
 * combine([1, 2], [3], [4, 5]) → [1, 2, 3, 4, 5]
 */
export function combine(...arrays) {
  // TODO
}

/**
 * Returns user.profile.displayName if it exists (even if it's an empty string ''),
 * otherwise user.username. The profile might not exist at all!
 * getDisplayName({ username: 'sam99', profile: { displayName: 'Sam' } }) → 'Sam'
 * getDisplayName({ username: 'sam99' }) → 'sam99'
 * getDisplayName({ username: 'sam99', profile: { displayName: '' } }) → ''
 * Hint: optional chaining (?.) and nullish coalescing (??)
 */
export function getDisplayName(user) {
  // TODO
}

/**
 * Returns a NEW user with address.city changed. Neither the original user
 * nor the original address object may change.
 * updateCity({ name: 'Sam', address: { city: 'Chicago', zip: '60608' } }, 'Austin')
 *   → { name: 'Sam', address: { city: 'Austin', zip: '60608' } }
 */
export function updateCity(user, newCity) {
  // TODO
}
