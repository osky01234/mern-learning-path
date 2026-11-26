// A fake, slow "server". Don't edit this file.
// Every function waits ~100ms and returns a copy of the data, like a real API would.

const users = [
  { id: 1, name: 'Ana', email: 'ana@example.com' },
  { id: 2, name: 'Ben', email: 'ben@example.com' },
  { id: 3, name: 'Chloe', email: 'chloe@example.com' },
  { id: 4, name: 'Dev', email: 'dev@example.com' },
];

const posts = [
  { id: 101, userId: 1, title: 'My first week learning to code' },
  { id: 102, userId: 1, title: 'Why I love CSS Grid' },
  { id: 103, userId: 2, title: 'Async/await finally clicked' },
  { id: 104, userId: 3, title: 'Building my portfolio' },
];

const comments = [
  { id: 1, postId: 101, text: 'Keep going!' },
  { id: 2, postId: 101, text: 'Great post.' },
  { id: 3, postId: 102, text: 'Grid is the best.' },
  { id: 4, postId: 103, text: 'Same here!' },
  { id: 5, postId: 101, text: 'Inspiring.' },
];

export const DELAY_MS = 100;
const delay = () => new Promise((resolve) => setTimeout(resolve, DELAY_MS));
const copy = (data) => structuredClone(data);

export async function getUser(id) {
  await delay();
  const user = users.find((u) => u.id === id);
  if (!user) throw new Error(`User ${id} not found`);
  return copy(user);
}

export async function getPostsByUser(userId) {
  await delay();
  return copy(posts.filter((p) => p.userId === userId));
}

export async function getComments(postId) {
  await delay();
  return copy(comments.filter((c) => c.postId === postId));
}
