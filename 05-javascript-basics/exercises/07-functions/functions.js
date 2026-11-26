/**
 * Returns a greeting. If no name is given, greet 'friend'. Use a DEFAULT PARAMETER.
 * greetWithDefault('Sam') → 'Hello, Sam!'
 * greetWithDefault() → 'Hello, friend!'
 */
export function greetWithDefault(name) {
  // TODO
}

/**
 * Rewrite this as an ARROW FUNCTION that returns n squared.
 * square(4) → 16
 */
export const square = undefined; // TODO: replace undefined with an arrow function

/**
 * Calls fn on value, then calls fn again on the result.
 * applyTwice((x) => x + 3, 10) → 16
 */
export function applyTwice(fn, value) {
  // TODO
}

/**
 * Calls fn once for every item in the array, passing the item and its index.
 * Returns nothing. (This is what the built-in arr.forEach does!)
 * Example: forEachItem(['a', 'b'], (item, i) => console.log(i, item)) logs "0 a" then "1 b"
 */
export function forEachItem(arr, fn) {
  // TODO
}

/**
 * Returns a NEW array with fn applied to each item. (This is what arr.map does!)
 * transform([1, 2, 3], (n) => n * 10) → [10, 20, 30]
 */
export function transform(arr, fn) {
  // TODO
}

/**
 * Returns a NEW array with only the items for which test(item) returns true. (This is arr.filter!)
 * keepIf([1, 2, 3, 4], (n) => n > 2) → [3, 4]
 */
export function keepIf(arr, test) {
  // TODO
}

/**
 * Returns a FUNCTION that multiplies its input by factor.
 * const triple = makeMultiplier(3);
 * triple(5) → 15
 */
export function makeMultiplier(factor) {
  // TODO
}

/**
 * Returns a counter object with three methods that share a private count, starting at 0:
 *   increment() → adds 1 and returns the new count
 *   decrement() → subtracts 1 and returns the new count
 *   getCount()  → returns the current count
 * const counter = makeCounter();
 * counter.increment(); counter.increment(); counter.getCount() → 2
 */
export function makeCounter() {
  // TODO
}

/**
 * Takes any number of arguments (REST PARAMETERS) and returns their sum.
 * sumAll(1, 2, 3, 4) → 10
 * sumAll() → 0
 */
export function sumAll() {
  // TODO: change the parameters, then write the body
}

/**
 * Returns a new function that runs fn only the FIRST time it's called.
 * Every later call returns the result from that first call, without running fn again.
 * const init = once(() => { console.log('setting up'); return 42; });
 * init() → logs 'setting up', returns 42
 * init() → returns 42, logs nothing
 */
export function once(fn) {
  // TODO
}
