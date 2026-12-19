// Științe ale naturii, clasa a III-a: Demersul investigativ – o investigație după un plan dat („Au nevoie semințele de apă ca să încolțească?”): întrebare, presupunere, plan cu un singur lucru schimbat, observare și tabel, concluzie, comunicare. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-micul-cercetator', titlu: 'Micul cercetător: o investigație după plan', icon: '🔬', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-investigatie-plan-dat'] };
export const CAPITOLE = ['Pornim', 'Planul', 'Observăm', 'Concluzia', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const INTREBARE = [{ k: 'sem', e: '🫘', x: 312, y: 90, m: 90 }, et('i1', 'Întrebarea:', 312, 200, '#bfdbfe', 24), et('i2', 'Au nevoie semințele de apă ca să încolțească?', 312, 260, '#f8fafc', 22)];
const PAHARE = [
  { k: 'pa', e: '🥛', x: 180, y: 120, m: 100 }, et('pat', 'A: vată mereu umedă', 180, 230, '#bfdbfe'), et('pan', '10 boabe de fasole', 180, 290, '#f8fafc'),
  { k: 'pb', e: '🥛', x: 444, y: 120, m: 100 }, et('pbt', 'B: vată uscată', 444, 230, '#fde68a'), et('pbn', '10 boabe de fasole', 444, 290, '#f8fafc'),
];
const PLAN = [
  et('s1', 'Schimbăm: doar apa', 312, 90, '#fecaca', 26),
  et('l0', 'Rămân la fel:', 312, 170, '#bbf7d0', 24),
  et('l1', 'aceleași semințe, câte 10', 312, 225, '#f8fafc'),
  et('l2', 'aceleași pahare, aceeași vată', 312, 275, '#f8fafc'),
  et('l3', 'același loc cald și luminos', 312, 325, '#f8fafc'),
];
const XS = [140, 330, 500];
const rnd = (i, a, b, c, bg = '#f8fafc') => [et(`r${i}a`, a, XS[0], 70 + i * 62, bg, 22), et(`r${i}b`, b, XS[1], 70 + i * 62, bg, 22), et(`r${i}c`, c, XS[2], 70 + i * 62, bg, 22)];
const TABEL = [...rnd(0, 'Ziua', 'A: cu apă', 'B: fără apă', '#bfdbfe'), ...rnd(1, 'ziua 2', '0 încolțite', '0 încolțite'), ...rnd(2, 'ziua 4', '6 încolțite', '0 încolțite'), ...rnd(3, 'ziua 6', '9 încolțite', '0 încolțite')];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi lucrăm ca cercetătorii adevărați: răspundem la o întrebare printr-un experiment, urmând un plan dat, pas cu pas.' },
  { c: 'C', poza: 'gandeste', t: 'Ce întrebare cercetăm?' },
  { c: 'B', poza: 'arata', t: 'Întrebarea noastră este: au nevoie semințele de apă ca să încolțească? Orice investigație începe cu o întrebare clară, la care putem răspunde observând.', s: { obiecte: INTREBARE } },
  { c: 'B', poza: 'arata', t: 'Înainte de experiment, spunem ce credem că se va întâmpla. Aceasta este presupunerea. De exemplu: cred că vor încolți doar semințele care au apă.', s: { obiecte: [...INTREBARE.slice(0, 1), et('p1', 'Presupunerea:', 312, 200, '#bfdbfe', 24), et('p2', 'Cred că vor încolți doar semințele cu apă.', 312, 260, '#f8fafc', 22)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată planul dat. Luăm două pahare la fel, cu vată pe fund. În fiecare punem câte zece boabe de fasole. În paharul A ținem vata mereu umedă, iar în paharul B o lăsăm uscată.', s: { obiecte: PAHARE } },
  { c: 'B', poza: 'arata', t: 'Regula cea mai importantă: schimbăm un singur lucru, apa. Restul rămâne la fel: aceleași semințe, aceleași pahare, același loc cald și luminos. Așa știm că diferența vine doar de la apă.', s: { obiecte: PLAN } },
  { c: 'B', q: { text: 'Ce schimbăm între cele două pahare?', var: ['doar apa', 'apa și locul', 'totul'], corect: 'doar apa', bine: 'Bravo! Schimbăm un singur lucru, ca să știm sigur ce a produs diferența.', rau: 'Schimbăm doar apa. Dacă am schimba mai multe lucruri, n-am ști care dintre ele a contat.' } },
  { c: 'B', q: { text: 'Paharul A stă la cald, iar paharul B în frigider. Mai este corect experimentul?', var: ['nu', 'da'], corect: 'nu', bine: 'Corect! Am schimba două lucruri, apa și căldura, și n-am mai ști care a produs diferența.', rau: 'Nu mai e corect: am schimba și apa, și căldura. Trebuie să schimbăm un singur lucru.' } },
  { c: 'C', poza: 'gandeste', t: 'De ce punem zece boabe în fiecare pahar, nu doar una?' },
  { c: 'B', poza: 'arata', t: 'Pentru că o singură sămânță poate fi stricată și n-ar încolți oricum. Cu mai multe semințe, rezultatul e mai sigur. Cercetătorii folosesc mai multe exemplare sau repetă experimentul.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Timp de o săptămână, privim paharele la fiecare două zile. Numărăm câte semințe au încolțit, adică au scos un colț mic și alb, și notăm totul într-un tabel.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Câte semințe au încolțit în paharul A, în ziua a șasea?', var: [9, 6, 0], corect: 9, bine: 'Bravo! Ai citit corect tabelul: nouă semințe încolțite în paharul cu apă.', rau: 'Căutăm rândul ziua șase și coloana paharului A: acolo scrie nouă.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'O sămânță din paharul A n-a încolțit deloc. Se mai întâmplă: nu toate semințele sunt bune. Notăm și asta, cinstit, în caiet. În paharul B, nicio sămânță n-a încolțit.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum tragem concluzia, adică răspunsul la întrebare: semințele au nevoie de apă ca să încolțească. Cele uscate au rămas neschimbate. Presupunerea noastră s-a confirmat.', s: { obiecte: [{ k: 'sem', e: '🌱', x: 312, y: 90, m: 90 }, et('c1', 'Concluzia:', 312, 200, '#bbf7d0', 24), et('c2', 'Semințele au nevoie de apă ca să încolțească.', 312, 260, '#f8fafc', 22)] } },
  { c: 'B', poza: 'arata', t: 'La final comunicăm rezultatele: le prezentăm colegilor, cu tabelul și cu desene. Un cercetător bun spune exact ce a observat, chiar dacă rezultatul e altul decât se aștepta.' },
  { c: 'B', q: { text: 'Cum se numește răspunsul la întrebarea investigației?', var: ['concluzia', 'presupunerea', 'planul'], corect: 'concluzia', bine: 'Corect! Concluzia răspunde la întrebare, pe baza observațiilor.', rau: 'Presupunerea vine înainte de experiment. Răspunsul de la final se numește concluzie.' } },
  { c: 'C', poza: 'bucuros', t: 'Cu același plan pot cerceta și altă întrebare: are nevoie planta de lumină? Atunci schimb doar lumina!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii oricărei investigații.', s: { obiecte: [], card: { titlu: '⭐ Pașii investigației', randuri: ['Punem o întrebare.', 'Spunem ce credem că se va întâmpla.', 'Facem un plan: schimbăm un singur lucru.', 'Observăm, măsurăm și notăm în tabel.', 'Tragem concluzia și o comunicăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Întrebare, presupunere, plan cu un singur lucru schimbat, observare și tabel, concluzie.' });
  return [
    e('Cu ce începe o investigație?', null, 'cu o întrebare', ['cu concluzia', 'cu desenul']),
    e('Într-un experiment corect schimbăm:', null, 'un singur lucru', ['toate lucrurile', 'nimic']),
    e('Unde notăm observațiile?', null, 'într-un tabel', ['nicăieri', 'doar în minte']),
    e('Ce s-a întâmplat cu semințele fără apă?', null, 'nu au încolțit', ['au încolțit repede', 'au înflorit']),
    e('De ce folosim mai multe semințe, nu una?', null, 'rezultatul e mai sigur', ['paharul arată frumos', 'terminăm mai repede']),
    e('Ce facem dacă rezultatul ne surprinde?', null, 'îl spunem sincer', ['îl ascundem', 'îl schimbăm']),
  ];
}
