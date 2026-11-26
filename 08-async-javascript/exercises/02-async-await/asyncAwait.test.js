import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { DELAY_MS } from './fakeApi.js';
import {
  getUserName,
  getUserWithPosts,
  getUserNames,
  safeGetUser,
  getFirstPostTitle,
  countAllComments,
  retry,
} from './asyncAwait.js';

describe('getUserName(id)', () => {
  it('returns the user name', async () => {
    assert.equal(await getUserName(1), 'Ana');
    assert.equal(await getUserName(4), 'Dev');
  });
});

describe('getUserWithPosts(id)', () => {
  it('adds the posts to the user', async () => {
    const user = await getUserWithPosts(1);
    assert.equal(user.name, 'Ana');
    assert.equal(user.email, 'ana@example.com');
    assert.deepEqual(
      user.posts?.map((p) => p.id),
      [101, 102],
    );
  });
  it('uses an empty array when there are no posts', async () => {
    assert.deepEqual((await getUserWithPosts(4)).posts, []);
  });
});

describe('getUserNames(ids)', () => {
  it('returns names in order', async () => {
    assert.deepEqual(await getUserNames([3, 1, 2]), ['Chloe', 'Ana', 'Ben']);
  });
  it('fetches in parallel (Promise.all), not one after another', async () => {
    const start = Date.now();
    await getUserNames([1, 2, 3, 4]);
    const elapsed = Date.now() - start;
    assert.ok(
      elapsed < DELAY_MS * 3,
      `took ${elapsed}ms. Four requests in parallel should take about ${DELAY_MS}ms.`,
    );
  });
});

describe('safeGetUser(id)', () => {
  it('returns the user when found', async () => {
    assert.equal((await safeGetUser(2))?.name, 'Ben');
  });
  it('returns null instead of throwing', async () => {
    assert.equal(await safeGetUser(99), null);
  });
});

describe('getFirstPostTitle(userId)', () => {
  it('returns the first post title', async () => {
    assert.equal(await getFirstPostTitle(1), 'My first week learning to code');
  });
  it('handles users without posts', async () => {
    assert.equal(await getFirstPostTitle(4), 'No posts yet');
  });
});

describe('countAllComments(userId)', () => {
  it('counts comments across all posts', async () => {
    assert.equal(await countAllComments(1), 4);
    assert.equal(await countAllComments(2), 1);
    assert.equal(await countAllComments(4), 0);
  });
  it('fetches comments in parallel', async () => {
    const start = Date.now();
    await countAllComments(1); // 1 request for posts + 2 for comments
    const elapsed = Date.now() - start;
    // In parallel: ~200ms (posts, then all comments at once). One by one: 300ms or more.
    assert.ok(elapsed < DELAY_MS * 2.9, `took ${elapsed}ms. Use Promise.all for the comments.`);
  });
});

describe('retry(fn, attempts)', () => {
  it('returns as soon as fn succeeds', async () => {
    let calls = 0;
    const flaky = async () => {
      calls++;
      if (calls < 3) throw new Error(`fail ${calls}`);
      return 'success';
    };
    assert.equal(await retry(flaky, 5), 'success');
    assert.equal(calls, 3);
  });
  it('throws the last error if all attempts fail', async () => {
    let calls = 0;
    const alwaysFails = async () => {
      calls++;
      throw new Error(`fail ${calls}`);
    };
    await assert.rejects(retry(alwaysFails, 3), { message: 'fail 3' });
    assert.equal(calls, 3);
  });
});
