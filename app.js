const MONTHS = ['Január', 'Február', 'Március', 'Április', 'Május', 'Június', 'Július', 'Augusztus', 'Szeptember', 'Október', 'November', 'December'];
const MONTH_EMOJIS = ['❄️', '🎭', '🌱', '🌷', '🌸', '☀️', '🏖️', '🌻', '🍎', '🎃', '🍂', '🎄'];
const SHORT_MONTHS = ['jan.', 'febr.', 'márc.', 'ápr.', 'máj.', 'jún.', 'júl.', 'aug.', 'szept.', 'okt.', 'nov.', 'dec.'];
const TYPE_NAMES = { muanyag: 'Műanyag', papir: 'Papír', zold: 'Zöld', fenyo: 'Fenyő' };

const monthTitle = (m) => `${MONTHS[m - 1]} ${MONTH_EMOJIS[m - 1]}`;
const monthOf = (date) => Number(date.slice(5, 7));
const shortDate = (date) => `${SHORT_MONTHS[monthOf(date) - 1]} ${Number(date.slice(8))}.`;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function dayItem({ date, types }, today, next) {
  const item = element('li', 'day');
  if (date < today) item.classList.add('past');
  if (date === next) item.classList.add('next');

  const head = element('div', 'date', String(Number(date.slice(8))));
  head.append(element('small', '', SHORT_MONTHS[monthOf(date) - 1]));

  const tags = element('div', 'tags');
  for (const type of types) tags.append(element('span', `tag ${type}`, TYPE_NAMES[type]));

  item.append(head, tags);
  if (date === next) item.append(element('span', 'badge', date === today ? 'ma' : 'következő'));
  return item;
}

// A ?ma=ÉÉÉÉ-HH-NN paraméter ellenőrzéshez felülírja a mai napot.
function currentDay() {
  const override = new URLSearchParams(location.search).get('ma');
  return /^\d{4}-\d{2}-\d{2}$/.test(override) ? override : todayIso(new Date());
}

function render() {
  const today = currentDay();
  const all = collections(SCHEDULE);
  const view = viewState(SCHEDULE, today);
  const { month, expired, next } = view;
  const inMonth = (m) => all.filter((c) => monthOf(c.date) === m).map((c) => dayItem(c, today, next));

  document.getElementById('current-title').textContent = monthTitle(month);
  document.getElementById('current-days').replaceChildren(...(expired ? [] : inMonth(month)));

  const notice = document.getElementById('notice');
  let message = '';
  if (expired) message = 'Ez a naptár már lejárt.';
  else if (next && monthOf(next) !== month) message = `Következő: ${shortDate(next)}`;
  notice.textContent = message;
  notice.hidden = !message;

  const later = laterMonths(view);
  document.getElementById('later').hidden = later.length === 0;
  document.getElementById('year').replaceChildren(...later.map((m) => {
    const block = element('div', 'month');
    const list = element('ul', 'days');
    list.append(...inMonth(m));
    block.append(element('h3', '', monthTitle(m)), list);
    return block;
  }));
}

document.getElementById('source').href = SCHEDULE.sourceUrl;
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) render();
});
render();
