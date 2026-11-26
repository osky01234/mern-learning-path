import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  greet,
  shout,
  getLength,
  firstCharacter,
  lastCharacter,
  initials,
  contains,
  capitalize,
  makeSlug,
  censor,
  padOrderNumber,
} from './strings.js';

describe('greet(name)', () => {
  it('greets by name', () => {
    assert.equal(greet('Sam'), 'Hello, Sam!');
    assert.equal(greet('Maria'), 'Hello, Maria!');
  });
});

describe('shout(text)', () => {
  it('uppercases and adds an exclamation mark', () => {
    assert.equal(shout('hello'), 'HELLO!');
    assert.equal(shout('I love code'), 'I LOVE CODE!');
  });
});

describe('getLength(text)', () => {
  it('returns the number of characters', () => {
    assert.equal(getLength('code'), 4);
    assert.equal(getLength(''), 0);
    assert.equal(getLength('hi there'), 8);
  });
});

describe('firstCharacter(text)', () => {
  it('returns the first character', () => {
    assert.equal(firstCharacter('JavaScript'), 'J');
    assert.equal(firstCharacter('node'), 'n');
  });
});

describe('lastCharacter(text)', () => {
  it('returns the last character', () => {
    assert.equal(lastCharacter('JavaScript'), 't');
    assert.equal(lastCharacter('React'), 't');
    assert.equal(lastCharacter('a'), 'a');
  });
});

describe('initials(firstName, lastName)', () => {
  it('returns uppercase initials with dots', () => {
    assert.equal(initials('ada', 'lovelace'), 'A.L.');
    assert.equal(initials('Grace', 'Hopper'), 'G.H.');
  });
});

describe('contains(text, word)', () => {
  it('finds a word ignoring case', () => {
    assert.equal(contains('I love JavaScript', 'javascript'), true);
    assert.equal(contains('MERN STACK', 'stack'), true);
  });
  it('returns false when the word is missing', () => {
    assert.equal(contains('I love JavaScript', 'python'), false);
  });
});

describe('capitalize(word)', () => {
  it('uppercases the first letter and lowercases the rest', () => {
    assert.equal(capitalize('hello'), 'Hello');
    assert.equal(capitalize('wORLD'), 'World');
    assert.equal(capitalize('a'), 'A');
  });
});

describe('makeSlug(title)', () => {
  it('lowercases and joins words with dashes', () => {
    assert.equal(makeSlug('Hello World'), 'hello-world');
  });
  it('trims spaces from the ends first', () => {
    assert.equal(makeSlug('  Learn JavaScript Today '), 'learn-javascript-today');
  });
});

describe('censor(text, badWord)', () => {
  it('replaces every occurrence with asterisks', () => {
    assert.equal(censor('this is darn good, darn it', 'darn'), 'this is **** good, **** it');
  });
  it('uses one asterisk per letter', () => {
    assert.equal(censor('oh heck', 'heck'), 'oh ****');
    assert.equal(censor('no bad words here', 'xyz'), 'no bad words here');
  });
});

describe('padOrderNumber(orderNumber)', () => {
  it('pads with zeros to 5 characters', () => {
    assert.equal(padOrderNumber(42), '00042');
    assert.equal(padOrderNumber(7), '00007');
  });
  it('leaves 5-digit numbers alone', () => {
    assert.equal(padOrderNumber(12345), '12345');
  });
});
