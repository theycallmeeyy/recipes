export const sensitiveKeywords = [
  'nude',
  'nudity',
  'porn',
  'sexy',
  'explicit',
  'erotic',
  'adult',
  'nsfw',
  'lingerie',
  'underwear',
  'thong',
  'bikini',
  'breast',
  'genitals',
  'xxx',
  'sensual'
];

export function isSensitiveImageCandidate(value = '') {
  if (!value || typeof value !== 'string') return false;

  const normalized = value.toLowerCase();
  if (normalized.startsWith('data:image/')) return false;

  return sensitiveKeywords.some(keyword => normalized.includes(keyword));
}

export function mergeCustomIngredients(existing = [], incoming = []) {
  const merged = [...existing]
    .map(item => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean);

  incoming
    .map(item => (typeof item === 'string' ? item.trim() : ''))
    .filter(Boolean)
    .forEach(item => {
      const match = merged.some(existingItem => existingItem.toLowerCase() === item.toLowerCase());
      if (!match) merged.push(item);
    });

  return merged;
}
