const pad = (n) => String(n).padStart(2, '0');

// Helyi dátum: a toISOString() UTC-t adna, ami éjfél körül rossz napot mutat.
function todayIso(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function collections(schedule) {
  const byDate = {};
  for (const [type, months] of Object.entries(schedule.types)) {
    months.forEach((days, month) => {
      for (const day of days) {
        const date = `${schedule.year}-${pad(month + 1)}-${pad(day)}`;
        (byDate[date] ||= []).push(type);
      }
    });
  }
  return Object.keys(byDate).sort().map((date) => ({ date, types: byDate[date] }));
}

function viewState(schedule, today) {
  const year = Number(today.slice(0, 4));
  let month = Number(today.slice(5, 7));
  if (year < schedule.year) month = 1;
  if (year > schedule.year) month = 12;
  const next = collections(schedule).find((c) => c.date >= today);
  return { month, expired: year > schedule.year, next: next ? next.date : null };
}

// A felül már látható és az elmúlt hónapok nem kerülnek az alsó listába.
function laterMonths({ month, expired }) {
  if (expired) return [];
  return Array.from({ length: 12 - month }, (_, i) => month + 1 + i);
}

if (typeof module !== 'undefined') module.exports = { todayIso, collections, viewState, laterMonths };
