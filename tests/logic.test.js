const test = require('node:test');
const assert = require('node:assert');
const SCHEDULE = require('../data.js');
const { todayIso, collections, viewState, laterMonths } = require('../logic.js');

test('minden dátum 2027-es péntek', () => {
  for (const { date } of collections(SCHEDULE)) {
    assert.ok(date.startsWith('2027-'), date);
    assert.strictEqual(new Date(date + 'T12:00:00').getDay(), 5, date);
  }
});

test('darabszámok a forrás szerint', () => {
  const count = (t) => SCHEDULE.types[t].flat().length;
  assert.deepStrictEqual(['muanyag', 'papir', 'zold', 'fenyo'].map(count), [27, 12, 22, 2]);
  assert.strictEqual(collections(SCHEDULE).length, 49);
});

test('egy napon több típus', () => {
  const byDate = Object.fromEntries(collections(SCHEDULE).map((c) => [c.date, c.types]));
  assert.deepStrictEqual(byDate['2027-01-29'], ['muanyag', 'papir']);
  assert.deepStrictEqual(byDate['2027-01-08'], ['zold', 'fenyo']);
});

test('todayIso helyi dátumot ad', () => {
  assert.strictEqual(todayIso(new Date(2027, 0, 1, 0, 30)), '2027-01-01');
  assert.strictEqual(todayIso(new Date(2027, 0, 1, 23, 30)), '2027-01-01');
});

test('viewState határesetek', () => {
  const v = (d) => viewState(SCHEDULE, d);
  assert.deepStrictEqual(v('2026-12-31'), { month: 1, expired: false, next: '2027-01-01' });
  assert.deepStrictEqual(v('2027-01-01'), { month: 1, expired: false, next: '2027-01-01' });
  assert.deepStrictEqual(v('2027-01-30'), { month: 1, expired: false, next: '2027-02-12' });
  assert.deepStrictEqual(v('2027-12-31'), { month: 12, expired: false, next: '2027-12-31' });
  assert.deepStrictEqual(v('2028-01-01'), { month: 12, expired: true, next: null });
});

test('laterMonths: csak az aktuális utáni hónapok', () => {
  const later = (d) => laterMonths(viewState(SCHEDULE, d));
  assert.deepStrictEqual(later('2026-12-31'), [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.deepStrictEqual(later('2027-03-15'), [4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.deepStrictEqual(later('2027-12-01'), []);
  assert.deepStrictEqual(later('2028-01-01'), []);
});
