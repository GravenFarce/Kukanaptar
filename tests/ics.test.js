const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const SCHEDULE = require('../data.js');
const buildIcs = require('../ics.js');

const ics = buildIcs(SCHEDULE);
const events = ics.split('BEGIN:VEVENT').slice(1);

test('minden gyűjtési nap egy egész napos esemény, emlékeztetővel', () => {
  assert.strictEqual(events.length, 49);
  for (const event of events) {
    assert.match(event, /DTSTART;VALUE=DATE:2027\d{4}\r\n/);
    // Az egész napos esemény 00:00-kor kezdődik: -6 óra = előző nap 18:00.
    assert.match(event, /BEGIN:VALARM\r\nACTION:DISPLAY\r\n[^]*TRIGGER:-PT6H\r\n/);
  }
});

test('az esemény a típusokat nevezi meg, a vége a következő nap', () => {
  const last = events.at(-1);
  assert.match(last, /UID:2027-12-31@kukanaptar\r\n/);
  assert.match(last, /SUMMARY:🗑️ Műanyag \+ Papír\r\n/);
  assert.match(last, /DTEND;VALUE=DATE:20280101\r\n/);
});

test('szabályos sorvégek és sorhosszak', () => {
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  for (const line of ics.split('\r\n')) {
    assert.ok(!line.includes('\n') && Buffer.byteLength(line) <= 75, line);
  }
});

test('a közzétett naptar.ics egyezik az adatokkal', () => {
  assert.strictEqual(fs.readFileSync(path.join(__dirname, '..', 'naptar.ics'), 'utf8'), ics);
});
