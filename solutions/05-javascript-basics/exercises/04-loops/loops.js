export function sumTo(n) {
  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }
  return total;
}

export function factorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}

export function countdown(n) {
  let result = '';
  for (let i = n; i >= 1; i--) {
    result += `${i} `;
  }
  return `${result}Liftoff!`;
}

export function repeatString(text, times) {
  let result = '';
  for (let i = 0; i < times; i++) {
    result += text;
  }
  return result;
}

export function countVowels(text) {
  let count = 0;
  for (const char of text.toLowerCase()) {
    if ('aeiou'.includes(char)) {
      count++;
    }
  }
  return count;
}

export function reverseString(text) {
  let reversed = '';
  for (const char of text) {
    reversed = char + reversed; // put each character in FRONT of what we have so far
  }
  return reversed;
}

export function sumOfEvens(n) {
  let total = 0;
  for (let i = 2; i <= n; i += 2) {
    total += i;
  }
  return total;
}

export function fizzBuzzUpTo(n) {
  let result = '';
  for (let i = 1; i <= n; i++) {
    let word;
    if (i % 15 === 0) word = 'FizzBuzz';
    else if (i % 3 === 0) word = 'Fizz';
    else if (i % 5 === 0) word = 'Buzz';
    else word = String(i);

    result += i === 1 ? word : `, ${word}`; // no comma before the first one
  }
  return result;
}

export function firstMultipleOf(start, divisor) {
  let n = start;
  while (n % divisor !== 0) {
    n++;
  }
  return n;
}

export function timesTable(n) {
  let result = '';
  for (let i = 1; i <= 5; i++) {
    result += i === 1 ? `${n * i}` : ` ${n * i}`;
  }
  return result;
}
