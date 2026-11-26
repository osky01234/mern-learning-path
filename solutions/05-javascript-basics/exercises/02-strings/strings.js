export function greet(name) {
  return `Hello, ${name}!`;
}

export function shout(text) {
  return `${text.toUpperCase()}!`;
}

export function getLength(text) {
  return text.length;
}

export function firstCharacter(text) {
  return text[0];
}

export function lastCharacter(text) {
  return text[text.length - 1]; // or: text.at(-1)
}

export function initials(firstName, lastName) {
  return `${firstName[0].toUpperCase()}.${lastName[0].toUpperCase()}.`;
}

export function contains(text, word) {
  return text.toLowerCase().includes(word.toLowerCase());
}

export function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

export function makeSlug(title) {
  return title.trim().toLowerCase().split(' ').join('-');
  // Also works: title.trim().toLowerCase().replaceAll(' ', '-')
}

export function censor(text, badWord) {
  return text.replaceAll(badWord, '*'.repeat(badWord.length));
}

export function padOrderNumber(orderNumber) {
  return String(orderNumber).padStart(5, '0');
}
