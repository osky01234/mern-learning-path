import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  isPalindrome,
  capitalizeWords,
  mostFrequentChar,
  isAnagram,
  chunk,
  fizzBuzz,
  flatten,
  unique,
  missingNumber,
  secondLargest,
  toRoman,
} from './challenges.js';

describe('isPalindrome(text)', () => {
  it('detects simple palindromes', () => {
    assert.equal(isPalindrome('racecar'), true);
    assert.equal(isPalindrome('Level'), true);
  });
  it('ignores spaces and punctuation', () => {
    assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true);
    assert.equal(isPalindrome('Was it a car or a cat I saw?'), true);
  });
  it('rejects non-palindromes', () => {
    assert.equal(isPalindrome('hello'), false);
  });
});

describe('capitalizeWords(sentence)', () => {
  it('capitalizes each word', () => {
    assert.equal(capitalizeWords('the quick brown fox'), 'The Quick Brown Fox');
    assert.equal(capitalizeWords('hello'), 'Hello');
  });
});

describe('mostFrequentChar(text)', () => {
  it('finds the most common character', () => {
    assert.equal(mostFrequentChar('hello world'), 'l');
    assert.equal(mostFrequentChar('aabbbc'), 'b');
  });
  it('ignores spaces', () => {
    assert.equal(mostFrequentChar('a b c d     e e'), 'e');
  });
  it('breaks ties by first appearance', () => {
    assert.equal(mostFrequentChar('abab'), 'a');
  });
});

describe('isAnagram(a, b)', () => {
  it('detects anagrams', () => {
    assert.equal(isAnagram('listen', 'silent'), true);
    assert.equal(isAnagram('Dormitory', 'dirty room'), true);
  });
  it('rejects non-anagrams', () => {
    assert.equal(isAnagram('hello', 'world'), false);
    assert.equal(isAnagram('abc', 'abcc'), false);
  });
});

describe('chunk(arr, size)', () => {
  it('splits into chunks', () => {
    assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
    assert.deepEqual(chunk([1, 2, 3, 4], 2), [[1, 2], [3, 4]]);
    assert.deepEqual(chunk([1, 2, 3], 5), [[1, 2, 3]]);
  });
  it('returns an empty array for an empty input', () => {
    assert.deepEqual(chunk([], 3), []);
  });
});

describe('fizzBuzz(n)', () => {
  it('returns the FizzBuzz array', () => {
    assert.deepEqual(fizzBuzz(5), [1, 2, 'Fizz', 4, 'Buzz']);
    assert.deepEqual(fizzBuzz(15).slice(-1), ['FizzBuzz']);
    assert.equal(fizzBuzz(100).length, 100);
  });
});

describe('flatten(arrays)', () => {
  it('flattens one level', () => {
    assert.deepEqual(flatten([[1, 2], [3], [4, 5]]), [1, 2, 3, 4, 5]);
    assert.deepEqual(flatten([[], ['a']]), ['a']);
  });
});

describe('unique(arr)', () => {
  it('removes duplicates and keeps order', () => {
    assert.deepEqual(unique([1, 2, 2, 3, 1]), [1, 2, 3]);
    assert.deepEqual(unique(['b', 'a', 'b']), ['b', 'a']);
  });
});

describe('missingNumber(numbers)', () => {
  it('finds the missing number', () => {
    assert.equal(missingNumber([3, 1, 5, 4]), 2);
    assert.equal(missingNumber([1, 2, 3, 4]), 5);
    assert.equal(missingNumber([2]), 1);
  });
});

describe('secondLargest(numbers)', () => {
  it('finds the second-largest distinct number', () => {
    assert.equal(secondLargest([4, 9, 2, 9, 7]), 7);
    assert.equal(secondLargest([1, 2]), 1);
  });
  it('returns null when there is no second distinct number', () => {
    assert.equal(secondLargest([5, 5]), null);
    assert.equal(secondLargest([3]), null);
  });
});

describe('⭐ toRoman(num)', () => {
  it('converts simple numbers', () => {
    assert.equal(toRoman(1), 'I');
    assert.equal(toRoman(3), 'III');
    assert.equal(toRoman(14), 'XIV');
  });
  it('handles subtractive notation', () => {
    assert.equal(toRoman(4), 'IV');
    assert.equal(toRoman(9), 'IX');
    assert.equal(toRoman(40), 'XL');
    assert.equal(toRoman(944), 'CMXLIV');
  });
  it('converts big numbers', () => {
    assert.equal(toRoman(2026), 'MMXXVI');
    assert.equal(toRoman(3999), 'MMMCMXCIX');
  });
});
