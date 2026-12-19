// Limba și literatura română, clasa a III-a: Descriem un obiect după un plan simplu (oral) – ce obiect este și unde
// se află; cum arată (întâi întregul, apoi părțile); la ce folosește; ce simțim pentru el. Ordinea contează;
// comparațiile și cuvintele care arată însușiri fac descrierea vie. Model: ceasul cu cuc al bunicilor.
// Continuă cl1-descrierea și cl2-descriem. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-descrierea-obiectului', titlu: 'Descriem un obiect după un plan', icon: '🕰️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-descrierea-obiectului'] };
export const CAPITOLE = ['Pornim', 'Planul descrierii', 'Descriem împreună', 'Încearcă tu', 'Regula'];

const PLAN = coloanaCuv([
  ['p1', '1. Ce obiect este și unde se află?'],
  ['p2', '2. Cum arată? Întregul, apoi părțile.'],
  ['p3', '3. La ce folosește?'],
  ['p4', '4. Ce simt pentru el?'],
], 90, { bg: '#e0f2fe', m: 22 }, 72);
const PLANMIC = coloanaCuv([['p1', '1. Ce este?'], ['p2', '2. Cum arată?'], ['p3', '3. La ce folosește?'], ['p4', '4. Ce simt?']], 80, { bg: '#e0f2fe', m: 18 }, 75, 470);
const CEAS = [{ k: 'ceas', e: '🕰️', x: 160, y: 190, m: 150 }, ...PLANMIC];
const LAMPA = [
  { k: 'lam', e: '💡', x: 312, y: 70, m: 70 },
  { k: 'l1', w: 'Pe biroul meu stă o lampă.', box: true, m: 20, x: 312, y: 170 },
  { k: 'l2', w: 'E verde și are un picior subțire.', box: true, m: 20, x: 312, y: 225 },
  { k: 'l3', w: 'Abajurul ei seamănă cu o ciupercă.', box: true, m: 20, x: 312, y: 280 },
  { k: 'l4', w: 'Este lampa mea preferată.', box: true, m: 20, x: 312, y: 335 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să spui ce formă și ce culoare are un obiect. Azi învățăm să descriem un obiect după un plan, ca descrierea să fie completă și ordonată.' },
  { c: 'C', poza: 'gandeste', t: 'Un plan? Ca un drum pe care îl urmăm pas cu pas?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Planul are patru pași. Unu: ce obiect este și unde se află. Doi: cum arată, întâi întreg, apoi părțile lui. Trei: la ce folosește. Patru: ce simțim pentru el.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Ordinea contează. Dacă sărim de la culoare la ce simțim, apoi înapoi la mărime, cel care ascultă se încurcă și nu-și mai poate închipui obiectul.' },
  { c: 'B', q: { text: 'Cu ce începe descrierea unui obiect?', rostit: null, var: ['ce obiect este', 'ce simțim pentru el', 'la ce folosește'], corect: 'ce obiect este', bine: 'Bravo! Întâi spunem ce descriem și unde se află.', rau: 'Primul pas din plan: spunem ce obiect este și unde se află.' }, s: { obiecte: cu(PLAN, 'p1', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să descriem împreună ceasul cu cuc al bunicilor mei. Pasul unu: În casa bunicilor, pe peretele din bucătărie, stă un ceas cu cuc.', s: { obiecte: cu(CEAS, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pasul doi, întâi întregul: Este din lemn închis la culoare și are forma unei căsuțe. Apoi părțile: acoperișul are frunze sculptate, iar sub cadran atârnă două greutăți ca niște conuri de brad.', s: { obiecte: cu(CEAS, 'p2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce parte a ceasului seamănă cu un con de brad?', rostit: null, var: ['greutățile', 'acoperișul', 'cadranul'], corect: 'greutățile', bine: 'Corect! Greutățile atârnă sub cadran, ca niște conuri de brad.', rau: 'Am spus: sub cadran atârnă două greutăți ca niște conuri de brad.' } },
  { c: 'B', poza: 'arata', t: 'Ai observat comparația? Greutăți ca niște conuri de brad. Comparațiile și cuvintele care arată cum sunt lucrurile fac descrierea vie: lemn închis la culoare, frunze sculptate.' },
  { c: 'B', poza: 'arata', t: 'Pasul trei: Ceasul ne arată ora. La fiecare oră, o ușiță se deschide și un cuc mic de lemn cântă. Pasul patru: Îmi place mult ceasul acesta, pentru că mă face să mă simt acasă la bunici.', s: { obiecte: cu(CEAS, ['p3', 'p4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție arată ce simțim?', rostit: null, var: ['Îmi place mult.', 'Este din lemn.', 'Arată ora.'], corect: 'Îmi place mult.', bine: 'Bravo! Acesta este pasul patru: ce simțim pentru obiect.', rau: 'Este din lemn spune cum arată, Arată ora spune la ce folosește. Îmi place mult arată ce simțim.' } },
  { c: 'B', q: { text: 'Ce pas din plan lipsește din descrierea lămpii?', rostit: null, var: ['la ce folosește', 'ce obiect este', 'cum arată'], corect: 'la ce folosește', bine: 'Corect! Nu aflăm la ce folosește lampa: ne luminează când citim sau scriem seara.', rau: 'Aflăm ce este, cum arată și ce simte copilul. Lipsește la ce folosește lampa.' }, s: { obiecte: LAMPA } },
  { cap: 3, c: 'C', poza: 'bucuros', t: 'Pot să descriu ghiozdanul meu după plan?', s: { obiecte: [{ k: 'gh', e: '🎒', x: 160, y: 190, m: 150 }, ...PLANMIC] } },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Urmează cei patru pași. Te ascult cu drag.' },
  { c: 'C', poza: 'arata', t: 'Ghiozdanul meu stă lângă bancă. E albastru și dreptunghiular, cu două bretele moi. Pe buzunarul din față are o rachetă desenată. În el îmi port cărțile și caietele. Îl iubesc, pentru că l-am ales eu.' },
  { c: 'B', q: { text: 'A urmat copilul toți pașii planului?', rostit: null, var: ['da, pe toți patru', 'nu, lipsesc părțile', 'nu, lipsește folosirea'], corect: 'da, pe toți patru', bine: 'Bravo! Ce este, cum arată, la ce folosește și ce simte: toți pașii, în ordine.', rau: 'Să verificăm: ce este, cum arată cu părțile lui, la ce folosește și ce simte. Toți patru pașii sunt acolo.' } },
  { c: 'B', poza: 'bucuros', t: 'Ai mers de la întreg la părți, ai spus la ce folosește și ce simți. Data viitoare poți adăuga și o comparație: bretele moi ca o pernă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte planul descrierii unui obiect.', s: { obiecte: [], card: { titlu: '⭐ Descrierea unui obiect', randuri: ['Ce obiect este și unde se află.', 'Cum arată: întâi întregul, apoi părțile.', 'La ce folosește.', 'Ce simțim pentru el; folosim și comparații.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Planul: ce obiect este, cum arată, la ce folosește, ce simțim pentru el.' });
  return [
    e('Ce spunem după ce am spus ce obiect este?', null, 'cum arată', ['ce simțim', 'la ce folosește']),
    e('Când spunem cum arată, cu ce începem?', null, 'cu întregul', ['cu cel mai mic detaliu', 'cu ce simțim']),
    e('Care propoziție spune la ce folosește un obiect?', null, 'Cu el măsor liniile.', ['Este roșu.', 'Îl iubesc.']),
    e('Care e o comparație?', null, 'moale ca un nor', ['foarte moale', 'o pernă moale']),
    e('Care e ultimul pas din plan?', null, 'ce simțim pentru el', ['ce culoare are', 'unde se află']),
    e('De ce descriem după un plan?', null, 'să fie în ordine', ['să fie mai lungă', 'să nu se înțeleagă']),
  ];
}
