export function greetWithDefault(name = 'friend') {
  return `Hello, ${name}!`;
}

export const square = (n) => n * n;

export function applyTwice(fn, value) {
  return fn(fn(value));
}

export function forEachItem(arr, fn) {
  for (let i = 0; i < arr.length; i++) {
    fn(arr[i], i);
  }
}

export function transform(arr, fn) {
  const result = [];
  for (const item of arr) {
    result.push(fn(item));
  }
  return result;
}

export function keepIf(arr, test) {
  const result = [];
  for (const item of arr) {
    if (test(item)) result.push(item);
  }
  return result;
}

export function makeMultiplier(factor) {
  return (n) => n * factor; // this arrow function "closes over" factor
}

export function makeCounter() {
  let count = 0; // private: only the three methods below can see it

  return {
    increment() {
      count++;
      return count;
    },
    decrement() {
      count--;
      return count;
    },
    getCount() {
      return count;
    },
  };
}

export function sumAll(...numbers) {
  let total = 0;
  for (const n of numbers) total += n;
  return total;
}

export function once(fn) {
  let hasRun = false;
  let result;

  return () => {
    if (!hasRun) {
      result = fn();
      hasRun = true;
    }
    return result;
  };
}
