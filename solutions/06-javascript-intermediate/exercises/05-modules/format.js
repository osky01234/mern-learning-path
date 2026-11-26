export function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export function pluralize(count, word) {
  return count === 1 ? `${count} ${word}` : `${count} ${word}s`;
}
