import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  myName,
  favoriteNumber,
  likesPizza,
  add,
  subtract,
  multiply,
  areaOfRectangle,
  celsiusToFahrenheit,
  remainder,
  isEven,
  averageOfThree,
  minutesToSeconds,
  isBetween,
} from './operators.js';

describe('Part 1: variables', () => {
  it('myName is a string that is not empty', () => {
    assert.equal(typeof myName, 'string', 'myName should be a string, in quotes');
    assert.ok(myName.length > 0, 'myName should not be an empty string');
  });

  it('favoriteNumber is a number', () => {
    assert.equal(typeof favoriteNumber, 'number', 'favoriteNumber should be a number, without quotes');
  });

  it('likesPizza is a boolean', () => {
    assert.equal(typeof likesPizza, 'boolean', 'likesPizza should be true or false, without quotes');
  });
});

describe('add(a, b)', () => {
  it('adds two numbers', () => {
    assert.equal(add(2, 3), 5);
    assert.equal(add(-1, 1), 0);
    assert.equal(add(0.5, 0.25), 0.75);
  });
});

describe('subtract(a, b)', () => {
  it('subtracts b from a', () => {
    assert.equal(subtract(10, 4), 6);
    assert.equal(subtract(4, 10), -6);
  });
});

describe('multiply(a, b)', () => {
  it('multiplies two numbers', () => {
    assert.equal(multiply(3, 4), 12);
    assert.equal(multiply(7, 0), 0);
  });
});

describe('areaOfRectangle(width, height)', () => {
  it('returns width times height', () => {
    assert.equal(areaOfRectangle(5, 3), 15);
    assert.equal(areaOfRectangle(10, 10), 100);
  });
});

describe('celsiusToFahrenheit(celsius)', () => {
  it('converts 100°C to 212°F', () => {
    assert.equal(celsiusToFahrenheit(100), 212);
  });
  it('converts 0°C to 32°F', () => {
    assert.equal(celsiusToFahrenheit(0), 32);
  });
  it('converts -40°C to -40°F', () => {
    assert.equal(celsiusToFahrenheit(-40), -40);
  });
});

describe('remainder(a, b)', () => {
  it('returns the remainder of a divided by b', () => {
    assert.equal(remainder(10, 3), 1);
    assert.equal(remainder(9, 3), 0);
    assert.equal(remainder(17, 5), 2);
  });
});

describe('isEven(n)', () => {
  it('returns true for even numbers', () => {
    assert.equal(isEven(4), true);
    assert.equal(isEven(0), true);
  });
  it('returns false for odd numbers', () => {
    assert.equal(isEven(7), false);
    assert.equal(isEven(1), false);
  });
});

describe('averageOfThree(a, b, c)', () => {
  it('returns the average', () => {
    assert.equal(averageOfThree(2, 4, 9), 5);
    assert.equal(averageOfThree(1, 2, 3), 2);
  });
});

describe('minutesToSeconds(minutes)', () => {
  it('converts minutes to seconds', () => {
    assert.equal(minutesToSeconds(3), 180);
    assert.equal(minutesToSeconds(0), 0);
  });
});

describe('isBetween(n, min, max)', () => {
  it('returns true when n is inside the range', () => {
    assert.equal(isBetween(5, 1, 10), true);
  });
  it('includes the edges', () => {
    assert.equal(isBetween(1, 1, 10), true);
    assert.equal(isBetween(10, 1, 10), true);
  });
  it('returns false when n is outside the range', () => {
    assert.equal(isBetween(11, 1, 10), false);
    assert.equal(isBetween(0, 1, 10), false);
  });
});
