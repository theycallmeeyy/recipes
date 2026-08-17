import assert from 'node:assert/strict';
import { isSensitiveImageCandidate, mergeCustomIngredients } from '../src/utils/moderation.js';

assert.equal(isSensitiveImageCandidate('https://example.com/explicit-nude-photos.jpg'), true);
assert.equal(isSensitiveImageCandidate('https://images.unsplash.com/photo-...'), false);
assert.deepEqual(mergeCustomIngredients(['garlic', 'onion'], ['onion', 'calamansi']), ['garlic', 'onion', 'calamansi']);

console.log('Feature helper tests passed');
