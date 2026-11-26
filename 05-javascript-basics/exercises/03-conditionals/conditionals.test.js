import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  getGrade,
  canVote,
  maxOfThree,
  fizzBuzzOne,
  dayType,
  ticketPrice,
  isLeapYear,
  describeTemperature,
  evenOrOdd,
} from './conditionals.js';

describe('getGrade(score)', () => {
  it('returns A for 90 and above', () => {
    assert.equal(getGrade(95), 'A');
    assert.equal(getGrade(90), 'A');
    assert.equal(getGrade(100), 'A');
  });
  it('returns B, C, D at the right boundaries', () => {
    assert.equal(getGrade(89), 'B');
    assert.equal(getGrade(80), 'B');
    assert.equal(getGrade(75), 'C');
    assert.equal(getGrade(60), 'D');
  });
  it('returns F below 60', () => {
    assert.equal(getGrade(59), 'F');
    assert.equal(getGrade(0), 'F');
  });
});

describe('canVote(age)', () => {
  it('is true at 18 and older', () => {
    assert.equal(canVote(18), true);
    assert.equal(canVote(40), true);
  });
  it('is false under 18', () => {
    assert.equal(canVote(17), false);
  });
});

describe('maxOfThree(a, b, c)', () => {
  it('finds the largest wherever it is', () => {
    assert.equal(maxOfThree(9, 3, 5), 9);
    assert.equal(maxOfThree(3, 9, 5), 9);
    assert.equal(maxOfThree(3, 5, 9), 9);
  });
  it('works with negatives and ties', () => {
    assert.equal(maxOfThree(-1, -5, -3), -1);
    assert.equal(maxOfThree(4, 4, 2), 4);
  });
});

describe('fizzBuzzOne(n)', () => {
  it('returns FizzBuzz for multiples of 3 and 5', () => {
    assert.equal(fizzBuzzOne(15), 'FizzBuzz');
    assert.equal(fizzBuzzOne(30), 'FizzBuzz');
  });
  it('returns Fizz for multiples of 3', () => {
    assert.equal(fizzBuzzOne(9), 'Fizz');
  });
  it('returns Buzz for multiples of 5', () => {
    assert.equal(fizzBuzzOne(10), 'Buzz');
  });
  it('returns the number as a string otherwise', () => {
    assert.equal(fizzBuzzOne(7), '7');
  });
});

describe('dayType(day)', () => {
  it('recognises the weekend', () => {
    assert.equal(dayType('Saturday'), 'weekend');
    assert.equal(dayType('Sunday'), 'weekend');
  });
  it('recognises weekdays', () => {
    for (const day of ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']) {
      assert.equal(dayType(day), 'weekday', `${day} should be a weekday`);
    }
  });
  it('returns invalid for anything else', () => {
    assert.equal(dayType('Funday'), 'invalid');
  });
});

describe('ticketPrice(age, isStudent)', () => {
  it('is free under 5', () => {
    assert.equal(ticketPrice(3, false), 0);
    assert.equal(ticketPrice(4, true), 0);
  });
  it('is 8 for 65 and older, even for students', () => {
    assert.equal(ticketPrice(65, false), 8);
    assert.equal(ticketPrice(70, true), 8);
  });
  it('is 10 for students', () => {
    assert.equal(ticketPrice(20, true), 10);
    assert.equal(ticketPrice(5, true), 10);
  });
  it('is 15 for everyone else', () => {
    assert.equal(ticketPrice(30, false), 15);
    assert.equal(ticketPrice(5, false), 15);
  });
});

describe('isLeapYear(year)', () => {
  it('handles normal leap years', () => {
    assert.equal(isLeapYear(2024), true);
    assert.equal(isLeapYear(2023), false);
  });
  it('handles century years', () => {
    assert.equal(isLeapYear(1900), false);
    assert.equal(isLeapYear(2000), true);
  });
});

describe('describeTemperature(fahrenheit)', () => {
  it('describes each range', () => {
    assert.equal(describeTemperature(10), 'freezing');
    assert.equal(describeTemperature(32), 'cold');
    assert.equal(describeTemperature(59), 'cold');
    assert.equal(describeTemperature(60), 'nice');
    assert.equal(describeTemperature(79), 'nice');
    assert.equal(describeTemperature(80), 'hot');
  });
});

describe('evenOrOdd(n)', () => {
  it('returns even or odd', () => {
    assert.equal(evenOrOdd(4), 'even');
    assert.equal(evenOrOdd(7), 'odd');
  });
});
