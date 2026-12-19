// Limba și literatura română, clasa a IV-a: observăm și corectăm dezacordul dintre subiect și predicat – acordul
// (potrivirea) în număr: unul singur, predicatul la singular; mai mulți, la plural (copiii au plecat); proba cu
// el, ea, ei, ele; cuvintele dintre subiect și predicat (cățeii vecinului au lătrat); subiectul cu mai multe nume
// legate prin „și” (Ana și Mihai merg), cu „eu” (eu și Ana am mers: noi) și cu „tu” (tu și Ana ați mers: voi);
// subiectul așezat după predicat (au sosit musafirii); corectăm un bilet. Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl4-acordul', titlu: 'Se potrivesc? Observăm și corectăm dezacordul dintre subiect și predicat', icon: '🤝', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-acordul'] };
export const CAPITOLE = ['Pornim', 'Se potrivesc', 'Mai multe nume', 'Corectăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 26, x: 312, y, ...alt });
const eticheta = (k, w, y) => ({ k, w, m: 22, c: GALBEN, x: 312, y });
// o propoziție greșită (tăiată) și, dedesubt, cea corectă
const gresitCorect = (gresit, corect, sus = 150) => [
  prop('gr', gresit, sus, { bg: ROSU, tai: true }),
  prop('co', corect, sus + 90, { bg: VERDE }),
];

const MESAJ = [{ k: 'msg', e: '✉️', x: 312, y: 90, m: 80 }];
const SCHEMA = [
  { k: 'su', w: 'Copiii', l: 'cine? · subiectul', box: true, bg: ALB, m: 40, x: 200, y: 140 },
  { k: 'pr', w: 'au plecat', l: 'ce fac? · predicatul', box: true, bg: GALBEN, m: 40, x: 430, y: 140 },
  eticheta('sl', 'Cine a plecat? Copiii.', 290),
];
const ACORD = [
  { k: 'h1', w: 'unul singur', m: 22, c: GALBEN, x: 170, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: GALBEN, x: 454, y: 50 },
  { k: 'a1', w: 'Copilul a plecat.', box: true, m: 24, x: 170, y: 130 },
  { k: 'b1', w: 'Copiii au plecat.', box: true, bg: ALB, m: 24, x: 454, y: 130 },
  { k: 'a2', w: 'Fata citește.', box: true, m: 24, x: 170, y: 220 },
  { k: 'b2', w: 'Fetele citesc.', box: true, bg: ALB, m: 24, x: 454, y: 220 },
  eticheta('ac', 'acord = potrivire', 330),
];
const PROBA = [
  prop('pb', 'el  ·  ea  ·  ei  ·  ele', 70, { bg: GALBEN, m: 30 }),
  prop('r1', 'Copiii → ei', 160),
  prop('r2', 'Ei a plecat?', 245, { bg: ROSU, tai: true }),
  prop('r3', 'Ei au plecat. ✔', 330, { bg: VERDE }),
];
const PERSOANE = [
  ...coloanaCuv([
    ['n1', 'eu și Ana → noi → am mers'],
    ['n2', 'tu și Ana → voi → ați mers'],
    ['n3', 'el și Ana → ei → au mers'],
  ], 110, { m: 26, bg: ALB }, 90),
];
const titluB = { k: 'tb', w: 'Biletul Irinei', x: 312, y: 40, m: 26, c: GALBEN };
const BILET = [titluB, ...coloanaCuv([
  ['l1', 'Mamă, eu și Ioana a plecat la bibliotecă.'],
  ['l2', 'Cărțile noastre sunt pe masă.'],
  ['l3', 'Acolo vine și doi colegi de clasă.'],
], 120, { m: 21 }, 90)];
const BILET_BUN = [titluB, ...coloanaCuv([
  ['l1', 'Mamă, eu și Ioana am plecat la bibliotecă.'],
  ['l2', 'Cărțile noastre sunt pe masă.'],
  ['l3', 'Acolo vin și doi colegi de clasă.'],
], 120, { m: 21, bg: VERDE }, 90)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne facem detectivi de greșeli. Căutăm propozițiile în care două cuvinte importante nu se potrivesc între ele și le corectăm.' },
  { c: 'B', poza: 'arata', t: 'Radu i-a scris un mesaj bunicii: Copiii a plecat în excursie. Ascultă cu atenție. Sună bine?', s: { obiecte: [...MESAJ, prop('p1', 'Copiii a plecat în excursie.', 240, { bg: ROSU })] } },
  { c: 'C', poza: 'gandeste', t: 'Ceva nu sună bine. Copiii sunt mai mulți, dar a plecat parcă vorbește despre un copil.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Corect este: Copiii au plecat în excursie. Azi învățăm de ce sună greșit și cum găsim astfel de greșeli de fiecare dată.', s: { obiecte: [...MESAJ, prop('p1', 'Copiii a plecat în excursie.', 200, { bg: ROSU, tai: true }), prop('p2', 'Copiii au plecat în excursie.', 290, { bg: VERDE })] } },

  // Se potrivesc
  { cap: 1, c: 'B', poza: 'arata', t: 'Să ne amintim. Predicatul spune ce face cineva: au plecat. Subiectul spune cine face acțiunea: copiii. Îl găsim cu întrebarea: cine a plecat?', s: { obiecte: SCHEMA } },
  { c: 'B', poza: 'arata', t: 'Subiectul și predicatul trebuie să se potrivească. Când subiectul este unul singur, predicatul este la singular. Când sunt mai mulți, predicatul este la plural. Această potrivire se numește acord.', s: { obiecte: ACORD } },
  { c: 'B', q: { text: 'Care propoziție are acord?', rostit: null, var: ['Elevii scriu o compunere.', 'Elevii scrie o compunere.'], corect: 'Elevii scriu o compunere.', bine: 'Bravo! Elevii sunt mai mulți, deci predicatul este la plural: scriu.', rau: 'Elevii sunt mai mulți, deci spunem scriu, la plural. Scrie se potrivește cu un singur elev.' }, s: { obiecte: [{ k: 'sc', e: '✍️', x: 312, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Când subiectul și predicatul nu se potrivesc, avem un dezacord. Ca să-l prindem, facem proba: înlocuim subiectul cu el, ea, ei sau ele. Copiii înseamnă ei. Ei a plecat? Nu sună bine. Ei au plecat!', s: { obiecte: PROBA } },
  { c: 'B', q: { text: 'Cățeii vecinului … toată noaptea.', rostit: 'Cățeii vecinului, ceva, toată noaptea. Ce formă se potrivește?', var: ['au lătrat', 'a lătrat'], corect: 'au lătrat', bine: 'Corect! Cine a lătrat? Cățeii, nu vecinul. Cățeii sunt mai mulți, deci au lătrat.', rau: 'Întrebăm: cine a lătrat? Cățeii, nu vecinul. Sunt mai mulți, deci spunem au lătrat.' }, s: { obiecte: [{ k: 'cat', e: '🐕 🐕', x: 312, y: 120, m: 90 }, prop('p1', 'Cățeii vecinului … toată noaptea.', 280)] } },

  // Mai multe nume
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori subiectul are două nume, legate prin și. Ana și Mihai sunt doi copii, deci predicatul este la plural. Proba: Ana și Mihai înseamnă ei. Ei merg la bibliotecă.', s: { obiecte: [...gresitCorect('Ana și Mihai merge la bibliotecă.', 'Ana și Mihai merg la bibliotecă.', 120), eticheta('et', 'Ana și Mihai → ei', 320)] } },
  { c: 'B', q: { text: 'Mama și bunica … o plăcintă cu mere.', rostit: 'Mama și bunica, ceva, o plăcintă cu mere. Ce formă se potrivește?', var: ['au copt', 'a copt'], corect: 'au copt', bine: 'Bravo! Mama și bunica înseamnă ele. Ele au copt plăcinta.', rau: 'Facem proba: mama și bunica înseamnă ele. Spunem ele au copt, deci mama și bunica au copt.' }, s: { obiecte: [{ k: 'mb', e: '👩 👵 🥧', x: 312, y: 120, m: 80 }, prop('p1', 'Mama și bunica … o plăcintă cu mere.', 280, { m: 24 })] } },
  { c: 'B', poza: 'arata', t: 'Și dacă printre nume sunt și eu? Eu împreună cu altcineva înseamnă noi. Deci spunem: Eu și Ana am mers la teatru. Proba: noi am mers.', s: { obiecte: [...gresitCorect('Eu și Ana au mers la teatru.', 'Eu și Ana am mers la teatru.', 120), eticheta('et', 'eu și Ana → noi', 320)] } },
  { c: 'B', poza: 'arata', t: 'La fel cu tu. Tu împreună cu altcineva înseamnă voi: Tu și Ana ați mers la teatru. Iar el și Ana înseamnă ei: El și Ana au mers la teatru.', s: { obiecte: PERSOANE } },
  { c: 'B', q: { text: 'Eu și fratele meu … la bunici în vacanță.', rostit: 'Eu și fratele meu, ceva, la bunici în vacanță. Ce formă se potrivește?', var: ['am fost', 'au fost', 'a fost'], corect: 'am fost', bine: 'Corect! Eu și fratele meu înseamnă noi. Noi am fost la bunici.', rau: 'Când în subiect sunt eu și altcineva, înseamnă noi. Noi am fost, deci: eu și fratele meu am fost.' }, s: { obiecte: [{ k: 'bn', e: '🏡', x: 312, y: 120, m: 90 }, prop('p1', 'Eu și fratele meu … la bunici.', 280)] } },
  { c: 'B', q: { text: 'Tu și Dan … cel mai repede.', rostit: 'Tu și Dan, ceva, cel mai repede. Ce formă se potrivește?', var: ['ați alergat', 'au alergat'], corect: 'ați alergat', bine: 'Bravo! Tu și Dan înseamnă voi. Voi ați alergat cel mai repede.', rau: 'Tu împreună cu altcineva înseamnă voi. Voi ați alergat, deci: tu și Dan ați alergat.' }, s: { obiecte: [{ k: 'al', e: '🏃 🏃', x: 312, y: 120, m: 90 }, prop('p1', 'Tu și Dan … cel mai repede.', 280)] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Eu cu altcineva înseamnă noi, iar tu cu altcineva înseamnă voi.' },

  // Corectăm
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori subiectul stă după predicat. Ascultă: A sosit musafirii. Întrebăm: cine a sosit? Musafirii, adică mai mulți. Corect este: Au sosit musafirii.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 70, m: 70 }, ...gresitCorect('A sosit musafirii.', 'Au sosit musafirii.', 180)] } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', rostit: null, var: ['Pe gard stau două vrăbii.', 'Pe gard stă două vrăbii.'], corect: 'Pe gard stau două vrăbii.', bine: 'Corect! Cine stă pe gard? Două vrăbii. Sunt două, deci stau.', rau: 'Întrebăm: cine stă pe gard? Două vrăbii. Sunt mai multe, deci spunem stau.' }, s: { obiecte: [{ k: 'vr', e: '🐦 🐦', x: 312, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Iată biletul lăsat de Irina pentru mama ei. Are două greșeli de acord. Citește fiecare rând și caută-le.', s: { obiecte: BILET } },
  { c: 'C', poza: 'gandeste', t: 'Primul rând: eu și Ioana înseamnă noi, deci am plecat. Al treilea: doi colegi sunt mai mulți, deci vin.' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Rândul din mijloc era corect de la început: cărțile sunt pe masă. Iată biletul corectat.', s: { obiecte: BILET_BUN } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se potrivesc subiectul și predicatul.', s: { obiecte: [], card: { titlu: '⭐ Subiectul și predicatul se potrivesc', randuri: ['Găsesc subiectul cu întrebarea cine.', 'Unul singur: singular. Mai mulți: plural.', 'Eu și altcineva: noi. Tu și altcineva: voi.', 'Subiectul poate sta și după predicat.', 'Proba: înlocuiesc subiectul cu el, ei, noi sau voi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreabă cine face acțiunea și vezi dacă este unul singur sau sunt mai mulți.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Copiii … la școală.', 'Copiii, ceva, la școală. Ce formă se potrivește?', 'merg', ['merge']),
    e('Care propoziție are acord?', null, 'Ana și Ioana citesc.', ['Ana și Ioana citește.'], 'Ana și Ioana înseamnă ele: ele citesc.'),
    e('Eu și Vlad … un castel de nisip.', 'Eu și Vlad, ceva, un castel de nisip. Ce formă se potrivește?', 'am construit', ['au construit', 'a construit'], 'Eu și altcineva înseamnă noi: noi am construit.'),
    e('… colegii mei de bancă.', 'Ceva, colegii mei de bancă. Ce formă se potrivește?', 'Au venit', ['A venit'], 'Cine a venit? Colegii, adică mai mulți.'),
    e('Tu și Maria … la timp.', 'Tu și Maria, ceva, la timp. Ce formă se potrivește?', 'ați ajuns', ['au ajuns', 'a ajuns'], 'Tu și altcineva înseamnă voi: voi ați ajuns.'),
    e('Puii pisicii … în coș.', 'Puii pisicii, ceva, în coș. Ce formă se potrivește?', 'dorm', ['doarme'], 'Cine doarme? Puii, nu pisica.'),
  ];
}
