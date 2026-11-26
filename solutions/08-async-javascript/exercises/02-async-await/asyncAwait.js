import { getUser, getPostsByUser, getComments } from './fakeApi.js';

export async function getUserName(id) {
  const user = await getUser(id);
  return user.name;
}

export async function getUserWithPosts(id) {
  const user = await getUser(id);
  const posts = await getPostsByUser(id);
  return { ...user, posts };
  // These two requests don't depend on each other, so this would be faster:
  // const [user, posts] = await Promise.all([getUser(id), getPostsByUser(id)]);
}

export async function getUserNames(ids) {
  const users = await Promise.all(ids.map((id) => getUser(id)));
  return users.map((user) => user.name);
}

export async function safeGetUser(id) {
  try {
    return await getUser(id);
  } catch {
    return null;
  }
}

export async function getFirstPostTitle(userId) {
  const posts = await getPostsByUser(userId);
  return posts[0]?.title ?? 'No posts yet';
}

export async function countAllComments(userId) {
  const posts = await getPostsByUser(userId);
  const commentLists = await Promise.all(posts.map((post) => getComments(post.id)));
  return commentLists.reduce((total, list) => total + list.length, 0);
}

export async function retry(fn, attempts) {
  let lastError;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}
