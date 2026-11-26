import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { parseArgs, getEnv, requireEnv, buildGreeting } from './args.js';

const TEST_VARS = ['MERN_TEST_VAR', 'GREETING'];
const saved = Object.fromEntries(TEST_VARS.map((name) => [name, process.env[name]]));

afterEach(() => {
  for (const name of TEST_VARS) {
    if (saved[name] === undefined) delete process.env[name];
    else process.env[name] = saved[name];
  }
});

describe('parseArgs(argv)', () => {
  it('parses --key=value', () => {
    assert.deepEqual(parseArgs(['--name=Sam']), { name: 'Sam', _: [] });
  });
  it('parses --flag as true', () => {
    assert.deepEqual(parseArgs(['--shout']), { shout: true, _: [] });
  });
  it('collects other arguments in _', () => {
    assert.deepEqual(parseArgs(['--name=Sam', '--shout', 'hello', 'world']), {
      name: 'Sam',
      shout: true,
      _: ['hello', 'world'],
    });
  });
  it('handles no arguments', () => {
    assert.deepEqual(parseArgs([]), { _: [] });
  });
  it('only splits on the first "="', () => {
    assert.deepEqual(parseArgs(['--message=a=b']), { message: 'a=b', _: [] });
  });
});

describe('getEnv(name, fallback)', () => {
  it('returns the variable when set', () => {
    process.env.MERN_TEST_VAR = 'hello';
    assert.equal(getEnv('MERN_TEST_VAR', 'nope'), 'hello');
  });
  it('returns the fallback when not set', () => {
    delete process.env.MERN_TEST_VAR;
    assert.equal(getEnv('MERN_TEST_VAR', 'fallback'), 'fallback');
  });
});

describe('requireEnv(name)', () => {
  it('returns the variable when set', () => {
    process.env.MERN_TEST_VAR = 'secret';
    assert.equal(requireEnv('MERN_TEST_VAR'), 'secret');
  });
  it('throws when missing', () => {
    delete process.env.MERN_TEST_VAR;
    assert.throws(() => requireEnv('MERN_TEST_VAR'), {
      message: 'Missing environment variable: MERN_TEST_VAR',
    });
  });
  it('throws when empty', () => {
    process.env.MERN_TEST_VAR = '';
    assert.throws(() => requireEnv('MERN_TEST_VAR'), /Missing environment variable/);
  });
});

describe('buildGreeting(args)', () => {
  it('greets by name', () => {
    delete process.env.GREETING;
    assert.equal(buildGreeting({ name: 'Sam', _: [] }), 'Hello, Sam!');
  });
  it('defaults to world', () => {
    delete process.env.GREETING;
    assert.equal(buildGreeting({ _: [] }), 'Hello, world!');
  });
  it('shouts when asked', () => {
    delete process.env.GREETING;
    assert.equal(buildGreeting({ name: 'Sam', shout: true, _: [] }), 'HELLO, SAM!');
  });
  it('uses the GREETING environment variable', () => {
    process.env.GREETING = 'Howdy';
    assert.equal(buildGreeting({ name: 'Sam', _: [] }), 'Howdy, Sam!');
  });
});
