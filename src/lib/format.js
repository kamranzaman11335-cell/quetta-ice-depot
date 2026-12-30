export function formatPKR(value) {
  return `Rs ${Number(value).toLocaleString('en-US')}`;
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}
