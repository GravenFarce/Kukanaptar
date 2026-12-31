const test = require('node:test');
const assert = require('node:assert');
const remaining = require('../countdown.js');

const midnight = new Date(2027, 0, 1);

test('hátralévő idő óra:perc:másodperc alakban', () => {
  assert.deepStrictEqual(remaining(new Date(2026, 11, 31, 15, 30, 0), midnight), { seconds: 30600, text: '08:30:00' });
});

test('a megkezdett másodperc még egésznek számít', () => {
  assert.strictEqual(remaining(new Date(2026, 11, 31, 23, 59, 59, 400), midnight).seconds, 1);
});

test('éjfélkor és utána nulla', () => {
  for (const now of [midnight, new Date(2027, 0, 1, 0, 5)]) {
    assert.deepStrictEqual(remaining(now, midnight), { seconds: 0, text: '00:00:00' });
  }
});
