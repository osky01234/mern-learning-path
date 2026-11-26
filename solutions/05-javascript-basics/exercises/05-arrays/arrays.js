export function getFirst(arr) {
  return arr[0];
}

export function getLast(arr) {
  return arr[arr.length - 1];
}

export function sumArray(numbers) {
  let total = 0;
  for (const n of numbers) {
    total += n;
  }
  return total;
}

export function average(numbers) {
  if (numbers.length === 0) return 0;
  return sumArray(numbers) / numbers.length; // reusing a function we already wrote!
}

export function largest(numbers) {
  let max = numbers[0];
  for (const n of numbers) {
    if (n > max) max = n;
  }
  return max;
}

export function countOccurrences(arr, value) {
  let count = 0;
  for (const item of arr) {
    if (item === value) count++;
  }
  return count;
}

export function doubleAll(numbers) {
  const result = [];
  for (const n of numbers) {
    result.push(n * 2);
  }
  return result;
}

export function onlyEvens(numbers) {
  const result = [];
  for (const n of numbers) {
    if (n % 2 === 0) result.push(n);
  }
  return result;
}

export function removeItem(arr, item) {
  const result = [];
  for (const current of arr) {
    if (current !== item) result.push(current);
  }
  return result;
}

export function range(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}

export function reverseArray(arr) {
  const result = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    result.push(arr[i]);
  }
  return result;
}

export function indexOfFirstLongWord(words) {
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > 5) return i;
  }
  return -1;
}
