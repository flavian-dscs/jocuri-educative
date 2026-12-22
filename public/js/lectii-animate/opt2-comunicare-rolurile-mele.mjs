// Opțional „Comunicare relațională”, clasa a II-a: Universul relațional (vizualizare și desen); ecusoanele;
// rolurile mele în familie, la școală, între prieteni; jocul în cerc „eu sunt, eu nu sunt”; relațiile familiale
// prin desen și figurine. Profesor: Inimi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-rolurile-mele', titlu: 'Universul meu relațional și rolurile mele', icon: '🪪', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-rolurile-mele'] };
export const CAPITOLE = ['Pornim', 'Universul meu', 'Ecusoanele', 'Eu sunt', 'Familia', 'Regula'];

const UNIVERS = [
  { k: 'cerc', w: '◯', x: 312, y: 175, m: 300, c: '#e2e8f0' },
  { k: 'eu', e: '🧒', l: 'eu', x: 312, y: 150, m: 80 },
  { k: 'fam', e: '🏠', l: 'familia', x: 150, y: 90, m: 64 },
  { k: 'scoala', e: '🏫', l: 'școala', x: 474, y: 90, m: 64 },
  { k: 'prieteni', e: '⚽', l: 'prietenii', x: 312, y: 280, m: 64 },
];
const ecuson = (k, w, bg, x, y = 160) => ({ k, w, box: true, bg, m: 26, x, y });
const ECUSOANE = [ecuson('e1', '🏠 copil', '#fde68a', 120), ecuson('e2', '🏫 elev', '#bfdbfe', 312), ecuson('e3', '⚽ prieten', '#bbf7d0', 504)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi pornim într-o călătorie prin universul tău. Nu cel cu stele, ci cel cu oameni!', s: { obiecte: [{ k: 'stea', e: '🌟', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Universul meu? Eu am doar o cameră și o bancă la școală.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Universul tău relațional îl formează toți oamenii cu care ai o legătură. Tu ești în mijloc, ca Soarele, iar în jurul tău sunt familia, școala și prietenii.', s: { obiecte: UNIVERS } },
  { c: 'B', poza: 'arata', t: 'Închide ochii o clipă și imaginează-ți oamenii dragi din jurul tău. Cine e cel mai aproape? Cine e mai departe?', s: { obiecte: cu(UNIVERS, 'eu', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum poți desena universul tău. Te desenezi în mijlocul foii. În jur desenezi familia, colegii, prietenii, vecinii.', s: { obiecte: rand([['foaie', '📄', 'foaie'], ['creion', '✏️', 'creioane'], ['eu', '🧒', 'eu, în mijloc']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cine stă în mijlocul universului tău relațional?', var: ['eu', 'un actor de la televizor', 'o mașină'], corect: 'eu', bine: 'Corect! Tu ești în centru, iar în jur sunt oamenii cu care ai legături.', rau: 'În mijloc ești tu. În jur sunt familia, școala și prietenii tăi.' }, s: { obiecte: UNIVERS } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În fiecare loc avem un rol. Acasă am rolul de copil în familie. La școală am rolul de elev. Cu prietenii, am rolul de prieten.', s: { obiecte: ECUSOANE } },
  { c: 'B', poza: 'arata', t: 'Ca să ne amintim rolurile, facem ecusoane. Un ecuson este un cartonaș pe care scrii un rol și pe care îl prinzi în piept.', s: { obiecte: [{ k: 'ecuson', e: '🪪', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș avea multe ecusoane! Am un rol acasă, altul la școală, altul la bunici și altul la antrenament.' },
  { c: 'B', poza: 'arata', t: 'Așa e! Avem mai multe roluri deodată. Și în fiecare rol ne purtăm puțin altfel: acasă ajut la masă, la școală îmi ascult colegii.', s: { obiecte: cu(ECUSOANE, ['e1', 'e2', 'e3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este un ecuson?', var: ['un cartonaș cu un rol', 'o pălărie', 'un fel de mâncare'], corect: 'un cartonaș cu un rol', bine: 'Bravo! Pe ecuson scriem un rol și îl prindem în piept.', rau: 'Ecusonul este un cartonaș pe care scriem un rol, de exemplu elev sau prieten.' }, s: { obiecte: [{ k: 'ecuson', e: '🪪', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Ce rol ai la școală?', var: ['elev', 'director', 'bucătar'], corect: 'elev', bine: 'Corect! La școală ai rolul de elev și de coleg.', rau: 'La școală, copiii au rolul de elev și de coleg.' }, s: { obiecte: ECUSOANE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un joc în cerc, cu clasa sau cu familia. Fiecare spune pe rând: eu sunt, apoi eu nu sunt.', s: { obiecte: rand([['a', '🧒'], ['b', '👧'], ['c', '👦'], ['d', '👩']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu sunt în clasa a doua. Eu nu sunt un pește! Eu sunt în echipa de fotbal a clasei. Eu nu sunt un dinozaur!', s: { obiecte: [{ k: 'da', w: '✅ eu sunt: în clasa a II-a', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 120 }, { k: 'nu', w: '❌ eu nu sunt: un pește', box: true, bg: '#fecdd3', m: 26, x: 312, y: 230 }] } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Jocul ne ajută să știm cine suntem și ce rol avem în fiecare loc.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Familia o putem arăta printr-un desen sau prin figurine: din plastilină, din hârtie sau din jucării. Fiecare figurină este cineva drag.', s: { obiecte: rand([['p1', '👩'], ['p2', '👨'], ['p3', '🧒'], ['p4', '👵']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Fiecare familie este altfel. Unele sunt mari, altele sunt mici. Toate sunt la fel de importante.', s: { obiecte: [{ k: 'casa', e: '🏡', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Cum putem arăta familia noastră?', var: ['prin desen sau figurine', 'doar prin numere', 'nu se poate arăta'], corect: 'prin desen sau figurine', bine: 'Perfect! Desenul și figurinele ne ajută să arătăm cine e în familie.', rau: 'Familia o putem arăta printr-un desen sau prin figurine făcute de noi.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: fă trei ecusoane din hârtie, cu rolurile tale. Prinde-le pe rând și spune ce faci în fiecare rol.', s: { obiecte: ECUSOANE } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: universul tău e plin de oameni, iar tu ai mai multe roluri.', s: { obiecte: [], card: { titlu: '⭐ Rolurile mele', randuri: ['🌟 Eu sunt în centrul universului meu', '🪪 Am roluri: acasă, la școală, cu prietenii', '🏡 Fiecare familie e importantă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Universul relațional sunt oamenii cu care am legături. Am roluri diferite acasă, la școală și cu prietenii.' });
  return [
    e('Universul relațional înseamnă...', 'oamenii cu care am legături', ['stelele de pe cer', 'jucăriile mele']),
    e('Pe un ecuson scriem...', 'un rol', ['o rețetă', 'o adunare']),
    e('La școală am rolul de...', 'elev', ['șofer', 'medic']),
    e('Cu prietenii am rolul de...', 'prieten', ['profesor', 'vânzător']),
    e('Avem un singur rol?', 'nu, avem mai multe', ['da, doar unul']),
    e('În jocul în cerc spunem: eu sunt și eu...', 'nu sunt', ['nu vreau', 'nu pot']),
    e('Familia o putem arăta prin...', 'desen sau figurine', ['zgomote', 'ghicitori']),
    e('Familiile sunt...', 'diferite și toate importante', ['toate la fel', 'neimportante']),
    e('În desenul universului meu, eu sunt...', 'în mijloc', ['afară din foaie', 'nicăieri']),
  ];
}
