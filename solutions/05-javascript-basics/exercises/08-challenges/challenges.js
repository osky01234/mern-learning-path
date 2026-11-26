export function isPalindrome(text) {
  let letters = '';
  for (const char of text.toLowerCase()) {
    if (char.toLowerCase() !== char.toUpperCase()) letters += char; // keep letters only
  }
  return letters === letters.split('').reverse().join('');
}

export function capitalizeWords(sentence) {
  const words = sentence.split(' ');
  const capitalized = [];
  for (const word of words) {
    capitalized.push(word[0].toUpperCase() + word.slice(1));
  }
  return capitalized.join(' ');
}

export function mostFrequentChar(text) {
  const counts = {};
  let best = '';
  let bestCount = 0;

  for (const char of text) {
    if (char === ' ') continue;
    counts[char] = (counts[char] || 0) + 1;
    // Using ">" (not ">=") means an earlier character keeps the lead in a tie.
    if (counts[char] > bestCount) {
      best = char;
      bestCount = counts[char];
    }
  }
  return best;
}

export function isAnagram(a, b) {
  const normalize = (text) => text.toLowerCase().replaceAll(' ', '').split('').sort().join('');
  return normalize(a) === normalize(b);
}

export function chunk(arr, size) {
  const result = [];
  for (let i = 0; i < arr.length; i += size) {
    result.push(arr.slice(i, i + size));
  }
  return result;
}

export function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) result.push('FizzBuzz');
    else if (i % 3 === 0) result.push('Fizz');
    else if (i % 5 === 0) result.push('Buzz');
    else result.push(i);
  }
  return result;
}

export function flatten(arrays) {
  const result = [];
  for (const inner of arrays) {
    for (const item of inner) {
      result.push(item);
    }
  }
  return result;
}

export function unique(arr) {
  const result = [];
  for (const item of arr) {
    if (!result.includes(item)) result.push(item);
  }
  return result;
  // In module 06 you'll meet a one-liner: [...new Set(arr)]
}

export function missingNumber(numbers) {
  const n = numbers.length + 1;
  const expectedSum = (n * (n + 1)) / 2; // the sum of 1..n (a famous formula)
  let actualSum = 0;
  for (const num of numbers) actualSum += num;
  return expectedSum - actualSum;
}

export function secondLargest(numbers) {
  let first = -Infinity;
  let second = -Infinity;
  for (const n of numbers) {
    if (n > first) {
      second = first;
      first = n;
    } else if (n > second && n < first) {
      second = n;
    }
  }
  return second === -Infinity ? null : second;
}

export function toRoman(num) {
  const numerals = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'],
    [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'],
    [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I'],
  ];
  let result = '';
  let remaining = num;
  for (const [value, symbol] of numerals) {
    while (remaining >= value) {
      result += symbol;
      remaining -= value;
    }
  }
  return result;
}
