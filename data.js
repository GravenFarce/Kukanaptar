// Forrás: DTKH 2027. évi hulladéknaptár, Szigetszentmiklós, pénteki körzet.
// Hónaponként (január–december) a gyűjtés napjai.
const SCHEDULE = {
  year: 2027,
  sourceUrl: 'https://www.dtkh.hu/dl/city/2725/2310_Szigetszentmikl%C3%B3s_Hullad%C3%A9knapt%C3%A1r2027.pdf',
  types: {
    muanyag: [[1, 15, 29], [12, 26], [12, 26], [9, 23], [7, 21], [4, 18], [2, 16, 30], [13, 27], [10, 24], [8, 22], [5, 19], [3, 17, 31]],
    papir: [[29], [26], [26], [23], [21], [18], [30], [27], [24], [22], [19], [31]],
    zold: [[8, 22], [], [5, 19], [2, 16, 30], [14, 28], [11, 25], [9, 23], [6, 20], [3, 17], [1, 15, 29], [12, 26], []],
    fenyo: [[8, 22], [], [], [], [], [], [], [], [], [], [], []],
  },
};

if (typeof module !== 'undefined') module.exports = SCHEDULE;
