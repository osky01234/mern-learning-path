import { getUser, getPostsByUser, getComments } from './fakeApi.js';

/**
 * Returns the name of the user with the given id.
 * await getUserName(1) → 'Ana'
 */
export async function getUserName(id) {
  // TODO
}

/**
 * Returns the user object with an extra `posts` property containing their posts.
 * await getUserWithPosts(2) → { id: 2, name: 'Ben', email: '...', posts: [ ... ] }
 */
export async function getUserWithPosts(id) {
  // TODO
}

/**
 * Returns an array of names for the given ids, fetching all users IN PARALLEL.
 * await getUserNames([1, 2, 3]) → ['Ana', 'Ben', 'Chloe']
 */
export async function getUserNames(ids) {
  // TODO
}

/**
 * Returns the user, or null if getUser fails (use try/catch).
 * await safeGetUser(99) → null
 */
export async function safeGetUser(id) {
  // TODO
}

/**
 * Returns the title of the user's first post, or 'No posts yet' if they have none.
 */
export async function getFirstPostTitle(userId) {
  // TODO
}

/**
 * Returns the total number of comments across ALL of the user's posts.
 * Fetch the comments for every post in parallel.
 * await countAllComments(1) → 4
 */
export async function countAllComments(userId) {
  // TODO
}

/**
 * Calls the async function `fn` until it succeeds, up to `attempts` times in total.
 * Returns fn's result on the first success. If every attempt fails, throws the LAST error.
 */
export async function retry(fn, attempts) {
  // TODO
}
