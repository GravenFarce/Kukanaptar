// A naptar.ics fájlt állítja elő. Adatváltozás után: node ics.js
const { collections } = require('./logic.js');

const NAMES = { muanyag: 'Műanyag', papir: 'Papír', zold: 'Zöld', fenyo: 'Fenyő' };

const compact = (date) => date.replaceAll('-', '');
const nextDay = (date) => new Date(Date.parse(date) + 86400000).toISOString().slice(0, 10);

function buildIcs(schedule) {
  const events = collections(schedule).flatMap(({ date, types }) => {
    const summary = `🗑️ ${types.map((t) => NAMES[t]).join(' + ')}`;
    return [
      'BEGIN:VEVENT',
      `UID:${date}@kukanaptar`,
      `DTSTAMP:${schedule.year - 1}1231T000000Z`,
      `DTSTART;VALUE=DATE:${compact(date)}`,
      `DTEND;VALUE=DATE:${compact(nextDay(date))}`,
      `SUMMARY:${summary}`,
      'DESCRIPTION:Reggel 5 óráig kell kitenni.',
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:Tedd ki ma este: ${summary}`,
      'TRIGGER:-PT6H',
      'END:VALARM',
      'END:VEVENT',
    ];
  });
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Kukanaptar//HU',
    'CALSCALE:GREGORIAN',
    `X-WR-CALNAME:Kukanaptár ${schedule.year}`,
    ...events,
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

module.exports = buildIcs;

if (require.main === module) {
  require('node:fs').writeFileSync(require('node:path').join(__dirname, 'naptar.ics'), buildIcs(require('./data.js')));
}
