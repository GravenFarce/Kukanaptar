# Kukanaptár: terv (jóváhagyva 2026-12-31)

## Cél
A saját háztartásunk egy pillantással lássa, melyik pénteken mit kell kitenni (Szigetszentmiklós, 2027).

## Tartalom, fentről lefelé
1. **Aktuális hónap** pénteki gyűjtései, a következő gyűjtés kiemelve.
2. **A többi hónap**: csak az aktuális utáni hónapok, péntekenként (módosítva: az elmúlt hónapok nem jelennek meg).
3. **Forrás:** rövid szöveg és gomb az eredeti DTKH PDF-hez.

## Szabályok
- Típusok: műanyag, papír, zöld, fenyő.
- Vegyes hulladék és fém nem jelenik meg (triviális).
- Gyűjtés nélküli péntek nem kerül a listába (saját döntés).
- A hónap a készülék dátuma szerint vált. 2027 előtt 2027 januárja látszik, 2027 után az oldal jelzi, hogy a naptár lejárt.
- Telefonon is jól olvasható, magyar nyelvű.

## Nem cél
Más gyűjtési napok, más települések, értesítések, a PDF automatikus beolvasása.

## Korlátok
Statikus oldal GitHub Pagesen, nyilvános repó (`GravenFarce/Kukanaptar`), utca és házszám nélkül.

## Megközelítések
- **Sima HTML + CSS + JavaScript, kézzel átírt adatfájl (választott):** nincs build lépés, nincs függőség.
- Weboldal-generátor (pl. Astro): egyetlen oldalhoz fölösleges bonyodalom.
- PDF beolvasása a böngészőben: törékeny, évi egy frissítéshez nem éri meg.

## Forrás és péntekek
https://www.dtkh.hu/dl/city/2725/2310_Szigetszentmikl%C3%B3s_Hullad%C3%A9knapt%C3%A1r2027.pdf

| Hónap | Műanyag | Papír | Zöld | Fenyő |
|---|---|---|---|---|
| Január | 1, 15, 29 | 29 | 8, 22 | 8, 22 |
| Február | 12, 26 | 26 | | |
| Március | 12, 26 | 26 | 5, 19 | |
| Április | 9, 23 | 23 | 2, 16, 30 | |
| Május | 7, 21 | 21 | 14, 28 | |
| Június | 4, 18 | 18 | 11, 25 | |
| Július | 2, 16, 30 | 30 | 9, 23 | |
| Augusztus | 13, 27 | 27 | 6, 20 | |
| Szeptember | 10, 24 | 24 | 3, 17 | |
| Október | 8, 22 | 22 | 1, 15, 29 | |
| November | 5, 19 | 19 | 12, 26 | |
| December | 3, 17, 31 | 31 | | |

## A megvalósítóra bízva
Kinézet, színek, fájlszerkezet.
