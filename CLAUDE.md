# Reguli permanente pentru acest proiect (sKOOLplay by sKOOLvers)

## 📘 Manualul aplicației: se actualizează la fiecare schimbare (cerut de Flavian, foarte important)
- Orice modul nou sau orice schimbare vizibilă (pagină, buton, pas, rol, limită) se trece **în același commit** în manual:
  articolele din `public/js/manual/art-*.js` (sursa unică: pagina „📘 Manualul aplicației”, butonul „❔ Cum fac?” și Kooli).
  Sunt trei manuale separate: școala (`art-scoala/clasa/elevi/birou.js`), acasă (`art-familie.js`), grădinița (`art-gradinita.js`);
  articolul se scrie în manualul produsului schimbat
  și planul din `docs/manual-aplicatie.md`. `test/manual.test.js` pică dacă o pagină din meniu nu are articol.
- La fiecare publicare pe live, „Ce e nou” primește versiunea și schimbările: în `docs/manual-aplicatie.md` și în `NOUTATI` din `public/js/manual/index.js`.
  Plus fereastra de la prima intrare: `public/js/noutati-date.mjs` (pe produse + „deTestat” pentru Flavian); `test/noutati.test.js` pică fără ea.
- Un manual neactualizat „nu mai are nicio relevanță”: nu lăsăm nimic pe mai târziu.

## Versiunea
- `public/sw.js` (CACHE `jocuri-vNNN`) și `public/js/versiune.js` (VERSIUNE) se schimbă împreună (testul `test/versiune.test.js`).

## Lista de sarcini
- `SARCINI.md`: ce a cerut Flavian și nu e gata; deciziile se notează acolo.
