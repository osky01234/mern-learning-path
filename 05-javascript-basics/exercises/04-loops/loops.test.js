import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  sumTo,
  factorial,
  countdown,
  repeatString,
  countVowels,
  reverseString,
  sumOfEvens,
  fizzBuzzUpTo,
  firstMultipleOf,
  timesTable,
} from './loops.js';

describe('sumTo(n)', () => {
  it('adds the numbers from 1 to n', () => {
    assert.equal(sumTo(4), 10);
    assert.equal(sumTo(1), 1);
    assert.equal(sumTo(100), 5050);
  });
  it('returns 0 for 0', () => {
    assert.equal(sumTo(0), 0);
  });
});

describe('factorial(n)', () => {
  it('multiplies the numbers from n down to 1', () => {
    assert.equal(factorial(5), 120);
    assert.equal(factorial(1), 1);
    assert.equal(factorial(10), 3628800);
  });
  it('returns 1 for 0', () => {
    assert.equal(factorial(0), 1);
  });
});

describe('countdown(n)', () => {
  it('counts down and lifts off', () => {
    assert.equal(countdown(3), '3 2 1 Liftoff!');
    assert.equal(countdown(1), '1 Liftoff!');
  });
  it('lifts off straight away for 0', () => {
    assert.equal(countdown(0), 'Liftoff!');
  });
});

describe('repeatString(text, times)', () => {
  it('repeats the text', () => {
    assert.equal(repeatString('ha', 3), 'hahaha');
    assert.equal(repeatString('abc', 1), 'abc');
  });
  it('returns an empty string for 0 times', () => {
    assert.equal(repeatString('ha', 0), '');
  });
});

describe('countVowels(text)', () => {
  it('counts vowels', () => {
    assert.equal(countVowels('Hello World'), 3);
    assert.equal(countVowels('rhythm'), 0);
  });
  it('counts uppercase vowels too', () => {
    assert.equal(countVowels('AEIOU aeiou'), 10);
  });
});

describe('reverseString(text)', () => {
  it('reverses the text', () => {
    assert.equal(reverseString('hello'), 'olleh');
    assert.equal(reverseString('racecar'), 'racecar');
    assert.equal(reverseString(''), '');
  });
});

describe('sumOfEvens(n)', () => {
  it('adds only the even numbers', () => {
    assert.equal(sumOfEvens(10), 30);
    assert.equal(sumOfEvens(5), 6);
    assert.equal(sumOfEvens(1), 0);
  });
});

describe('fizzBuzzUpTo(n)', () => {
  it('builds the FizzBuzz string', () => {
    assert.equal(fizzBuzzUpTo(5), '1, 2, Fizz, 4, Buzz');
    assert.equal(
      fizzBuzzUpTo(15),
      '1, 2, Fizz, 4, Buzz, Fizz, 7, 8, Fizz, Buzz, 11, Fizz, 13, 14, FizzBuzz',
    );
  });
  it('has no trailing comma', () => {
    assert.equal(fizzBuzzUpTo(1), '1');
  });
});

describe('firstMultipleOf(start, divisor)', () => {
  it('finds the next multiple', () => {
    assert.equal(firstMultipleOf(10, 7), 14);
    assert.equal(firstMultipleOf(1, 5), 5);
  });
  it('returns start if it already is a multiple', () => {
    assert.equal(firstMultipleOf(21, 7), 21);
  });
});

describe('timesTable(n)', () => {
  it('lists n×1 to n×5', () => {
    assert.equal(timesTable(3), '3 6 9 12 15');
    assert.equal(timesTable(10), '10 20 30 40 50');
  });
});
