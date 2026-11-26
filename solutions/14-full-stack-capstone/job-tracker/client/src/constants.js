export const STATUSES = [
  { value: 'wishlist', label: 'Wishlist', emoji: '💭' },
  { value: 'applied', label: 'Applied', emoji: '📨' },
  { value: 'interview', label: 'Interview', emoji: '🗣️' },
  { value: 'offer', label: 'Offer', emoji: '🎉' },
  { value: 'rejected', label: 'Rejected', emoji: '❌' },
];

export const statusInfo = (value) => STATUSES.find((s) => s.value === value) ?? STATUSES[0];

// Dates are saved as midnight UTC, so format them in UTC to avoid showing the day before.
export function formatDate(isoString) {
  if (!isoString) return '';
  return new Date(isoString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
