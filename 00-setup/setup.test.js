// Checks that your computer is ready for the course.
// Run it with:  npm run check -- 00-setup

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { execSync } from 'node:child_process';

function run(command) {
  try {
    return execSync(command, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
  } catch {
    return '';
  }
}

describe('Your computer setup', () => {
  it('has Node.js 22.22 or newer', () => {
    const [major, minor] = process.versions.node.split('.').map(Number);
    const ok = major > 22 || (major === 22 && minor >= 22);
    assert.ok(
      ok,
      `You have Node ${process.versions.node}. Install the current LTS from https://nodejs.org, then reopen your terminal.`,
    );
  });

  it('has Git installed', () => {
    assert.match(
      run('git --version'),
      /git version/,
      'Git was not found. Install it from https://git-scm.com/downloads/win and reopen your terminal.',
    );
  });

  it('has told Git your name', () => {
    assert.notEqual(
      run('git config --global user.name'),
      '',
      'Run: git config --global user.name "Your Name"',
    );
  });

  it('has told Git your email', () => {
    assert.notEqual(
      run('git config --global user.email'),
      '',
      'Run: git config --global user.email "you@example.com"',
    );
  });

  it('has installed this repo\'s packages with "npm install"', async () => {
    try {
      await import('express');
    } catch {
      assert.fail('Packages are missing. In the repo\'s root folder, run: npm install');
    }
  });
});
