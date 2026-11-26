// Part 1: Variables
export const myName = 'Alex';
export const favoriteNumber = 7;
export const likesPizza = true;

// Part 2: Operators
export function add(a, b) {
  return a + b;
}

export function subtract(a, b) {
  return a - b;
}

export function multiply(a, b) {
  return a * b;
}

export function areaOfRectangle(width, height) {
  return width * height;
}

export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

export function remainder(a, b) {
  return a % b;
}

export function isEven(n) {
  return n % 2 === 0;
}

export function averageOfThree(a, b, c) {
  return (a + b + c) / 3;
}

export function minutesToSeconds(minutes) {
  return minutes * 60;
}

export function isBetween(n, min, max) {
  return n >= min && n <= max;
}
