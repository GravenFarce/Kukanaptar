# Kukanaptár Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Statikus oldal, amely a 2027-es pénteki hulladékgyűjtéseket mutatja Szigetszentmiklóson, GitHub Pagesen.

**Architecture:** Build lépés nélkül: egy HTML oldal klasszikus scriptekkel. Az adat (`data.js`), a dátumlogika (`logic.js`, tesztelhető) és a megjelenítés (`app.js`) külön fájlban.

**Tech Stack:** HTML, CSS, JavaScript, `node --test` (függőség nélkül), GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-31-hulladeknaptar-design.md`

## Global Constraints

- Magyar nyelvű, `lang="hu"`, telefonon is jól olvasható (360 px szélességen nincs vízszintes görgetés).
- Csak péntekek; gyűjtés nélküli péntek nem jelenik meg.
- Típusnevek pontosan: `Műanyag`, `Papír`, `Zöld`, `Fenyő`. Vegyes és fém nem szerepel.
- Nincs függőség, nincs build, nincs külső script vagy betűtípus.
- Utca és házszám sehol nem szerepel. A linkekben nincs `fbclid`.

## Review Focus

1. Éjfél körüli megnyitás: a „ma” a helyi dátum, nem az UTC.
2. Gyűjtés napján: a mai gyűjtés még „következő”.
3. A hónap utolsó gyűjtése után (pl. 2027-01-30): a felső blokk kiírja a következő dátumot (`Következő: febr. 12.`), nem marad kiemelés nélkül.
4. Nyitva hagyott fül napokkal később: visszatéréskor az oldal újrarajzol.
5. Elírt dátum az adatban: teszt ellenőrzi, hogy mind péntek, és a darabszámok egyeznek.

---

### Task 1: Adat és dátumlogika

**Files:**
- Create: `data.js`, `logic.js`, `tests/logic.test.js`

**Interfaces:**
- Produces (`data.js`): globális `SCHEDULE = { year: 2027, sourceUrl: string, types: { muanyag: number[][], papir: number[][], zold: number[][], fenyo: number[][] } }`. Minden típus 12 elemű tömb (hónaponként a napok, üres hónap `[]`). Az értékek a spec táblázatából, a `sourceUrl` a spec „Forrás” linkje.
- Produces (`logic.js`):
  - `todayIso(date: Date): string` – helyi `YYYY-MM-DD`.
  - `collections(schedule): {date: string, types: string[]}[]` – dátum szerint rendezve, a `types` sorrendje: muanyag, papir, zold, fenyo.
  - `viewState(schedule, today: string): {month: number, expired: boolean, next: string | null}` – `month` 1–12.
- Mindkét fájl végén: `if (typeof module !== 'undefined') module.exports = …`.

- [ ] **Step 1: Teszt megírása** (`tests/logic.test.js`)

```js
const test = require('node:test');
const assert = require('node:assert');
const SCHEDULE = require('../data.js');
const { todayIso, collections, viewState } = require('../logic.js');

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
```

- [ ] **Step 2:** `node --test` → FAIL (`Cannot find module '../data.js'`).
- [ ] **Step 3:** `data.js` és `logic.js` megírása a fenti interfész szerint.
- [ ] **Step 4:** `node --test` → 5 teszt PASS.
- [ ] **Step 5:** Commit: `feat: add 2027 Friday schedule and date logic` (data.js, logic.js, tests).

### Task 2: Az oldal

**Files:**
- Create: `index.html`, `styles.css`, `app.js`, `.nojekyll`

**Interfaces:**
- Consumes: `SCHEDULE`, `todayIso`, `collections`, `viewState` (Task 1). Script sorrend: `data.js`, `logic.js`, `app.js`.

- [ ] **Step 1:** `index.html` + `app.js`. Fentről lefelé:
  - Aktuális hónap (`JANUÁR 2027`): kártya péntekenként, az elmúltak halványítva, a `next` kiemelve `következő` felirattal. Ha a `next` más hónapban van: `Következő: <dátum>` sor. Ha `expired`: `Ez a naptár 2027-re szólt, már lejárt.`
  - `Egész év`: 12 hónap, ugyanazokkal a sorokkal.
  - Forrás: `A naptár a DTKH 2027. évi szigetszentmiklósi hulladéknaptára alapján készült.` és gomb `Eredeti naptár (PDF)` → `SCHEDULE.sourceUrl`.
  - A dátum `?ma=YYYY-MM-DD` paraméterrel felülírható (ellenőrzéshez). `visibilitychange` eseményre újrarajzol.
- [ ] **Step 2:** `styles.css`: mobil első, típusonként külön szín, a típus neve mindig kiírva (nem csak szín), világos és sötét mód.
- [ ] **Step 3:** Ellenőrzés: headless Edge képernyőkép (`msedge --headless --screenshot=<scratchpad>/x.png --window-size=500,2400 file:///e:/VSCODE/Kukanaptar/index.html?ma=2027-01-30`). Elvárt: január, minden kártya halvány, `Következő: febr. 12.`, alul a gomb. Ugyanez `?ma=2028-01-01`: lejárati üzenet. A 360 px-es elrendezést a böngésző mobilnézetében kell megnézni.
- [ ] **Step 4:** `node --test` → PASS. Commit: `feat: add calendar page`.

### Task 3: Közzététel GitHub Pagesen

- [ ] **Step 1:** `gh repo create GravenFarce/Kukanaptar --public --source . --push`
- [ ] **Step 2:** `gh api repos/GravenFarce/Kukanaptar/pages -X POST -f "source[branch]=main" -f "source[path]=/"`
- [ ] **Step 3:** Várni a buildre (`gh api repos/GravenFarce/Kukanaptar/pages/builds/latest` → `status: built`), majd `curl -s https://gravenfarce.github.io/Kukanaptar/` → 200, tartalmazza az oldal címét.
