// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Lungimea, pe larg: metrul ca unitate principală,
// centimetrul și milimetrul pe riglă (liniuța de jumătate, cinci milimetri), 1 m = 100 cm, 1 cm = 10 mm, 1 m = 1000 mm
// (numărând din sută în sută), citirea lungimii în centimetri și milimetri, uneltele (metrul de tâmplărie, panglica de
// croitorie, ruleta), transformări simple m → cm și cm → mm, capcanele (10 și 100 încurcate, obiectul care nu pornește
// de la zero, numărul mai mare care nu e lungimea mai mare, unități amestecate), probleme cu panglica și monedele. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-metrul-cm-mm-complet', baza: 'cl2-metrul-cm-mm', titlu: 'Metrul, centimetrul și milimetrul', icon: '📏', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-metrul-cm-mm'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svgUrl = (s) => `data:image/svg+xml,${encodeURIComponent(s)}`;
// o riglă mărită, de la 0 la 5 cm, cu toate liniuțele de milimetru; deasupra, o bandă lungă de `mm` milimetri, care începe la `dela` milimetri
const MM = 10, X0 = 30;
const rigla = (mm = 0, culoare = '#ef4444', dela = 0) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 130">';
  if (mm) s += `<rect x="${X0 + dela * MM}" y="10" width="${mm * MM}" height="26" rx="4" fill="${culoare}" stroke="#1e293b" stroke-width="2"/>`;
  s += '<rect x="5" y="46" width="550" height="78" rx="6" fill="#fde68a" stroke="#b45309" stroke-width="3"/>';
  for (let i = 0; i <= 50; i++) {
    const x = X0 + i * MM, lung = i % 10 === 0 ? 30 : i % 5 === 0 ? 21 : 13;
    s += `<line x1="${x}" y1="46" x2="${x}" y2="${46 + lung}" stroke="#1e293b" stroke-width="${i % 10 ? 1.5 : 2.5}"/>`;
    if (i % 10 === 0) s += `<text x="${x}" y="110" font-size="22" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${i / 10}</text>`;
  }
  s += '<text x="535" y="110" font-size="16" font-family="Arial" text-anchor="end" fill="#1e293b">cm</text></svg>';
  return svgUrl(s);
};
const pe = (mm, culoare, dela = 0, y = 120) => ({ k: 'rigla', img: rigla(mm, culoare, dela), x: 312, y, m: 560, h: 130 });
// un metru făcut din zece bucăți de câte zece centimetri, în două grupe de câte cinci
const METRU_BUCATI = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 40">${Array.from({ length: 10 }, (_, i) => `<rect x="${10 + i * 52 + (i >= 5 ? 20 : 0)}" y="4" width="48" height="32" rx="3" fill="${i % 2 ? '#fde68a' : '#f59e0b'}" stroke="#1e293b" stroke-width="2"/>`).join('')}</svg>`);
// uneltele: metrul de tâmplărie (pliat în zigzag), panglica de croitorie (moale) și ruleta (cu cutiuță)
const zig = Array.from({ length: 6 }, (_, i) => `${16 + i * 34},${i % 2 ? 20 : 70}`).join(' ');
const TAMPLARIE = svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 90"><polyline points="${zig}" fill="none" stroke="#b45309" stroke-width="16" stroke-linejoin="round"/><polyline points="${zig}" fill="none" stroke="#fde68a" stroke-width="11" stroke-linejoin="round"/>${zig.split(' ').map((p) => `<circle cx="${p.split(',')[0]}" cy="${p.split(',')[1]}" r="3" fill="#1e293b"/>`).join('')}</svg>`);
const PANGLICA = svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 90"><path d="M10,60 C40,10 70,10 100,45 S160,80 190,30" fill="none" stroke="#fef3c7" stroke-width="18" stroke-linecap="round"/><path d="M10,60 C40,10 70,10 100,45 S160,80 190,30" fill="none" stroke="#1e293b" stroke-width="10" stroke-dasharray="1.5 6"/></svg>');
const RULETA = svgUrl('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 90"><rect x="60" y="52" width="136" height="16" fill="#fde68a" stroke="#b45309" stroke-width="2"/><line x1="70" y1="52" x2="196" y2="52" stroke="#1e293b" stroke-width="8" stroke-dasharray="1.5 8"/><rect x="190" y="46" width="6" height="26" fill="#475569"/><circle cx="50" cy="50" r="38" fill="#facc15" stroke="#1e293b" stroke-width="4"/><circle cx="50" cy="50" r="12" fill="#1e293b"/></svg>');
const UNELTE = [
  { k: 'u1', img: TAMPLARIE, l: 'metrul de tâmplărie', x: 110, y: 150, m: 180, h: 81 },
  { k: 'u2', img: PANGLICA, l: 'panglica de croitorie', x: 312, y: 150, m: 180, h: 81 },
  { k: 'u3', img: RULETA, l: 'ruleta', x: 514, y: 150, m: 180, h: 81 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm lungimi pe larg: cu metrul, cu centimetrul și cu milimetrul. Cunoaștem și uneltele meșterilor: metrul de tâmplărie, panglica de croitorie și ruleta.' },
  { c: 'C', poza: 'gandeste', t: 'În clasa întâi am învățat că un metru are o sută de centimetri. Ce mai avem de aflat?', s: { obiecte: [{ k: 'r0', e: '📏', m: 110, x: 312, y: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Multe! Lungimea ne spune cât de lung este un lucru, de la un capăt la altul. O măsurăm cu unități de măsură, la fel pentru toată lumea. Unitatea principală este metrul.', s: { obiecte: [], creta: ['lungimea: de la un capăt la altul', 'unitatea principală: metrul (m)'], cretaY: 140 } },
  { c: 'B', q: { text: 'Câți centimetri are 1 m?', rostit: 'Câți centimetri are un metru?', var: ['100 cm', '10 cm', '1000 cm'], corect: '100 cm', bine: 'Corect! Un metru are o sută de centimetri. Acum aflăm ce se ascunde într-un centimetru.', rau: 'Un metru are o sută de centimetri, adică o sută de pași mici pe riglă.' }, s: { creta: ['1 m = ? cm'], cretaY: 160 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne uităm de aproape la riglă. Centimetrul dintre zero și unu este împărțit în zece spații mici. Fiecare spațiu mic este un milimetru. Pe scurt, îl scriem cu literele m și m.', s: { obiecte: [pe(10, '#22c55e')], creta: ['1 cm = 10 mm'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Liniuța puțin mai lungă din mijlocul fiecărui centimetru arată cinci milimetri. Este jumătatea centimetrului și ne ajută să numărăm repede.', s: { obiecte: [pe(5, '#a855f7')], creta: ['5 mm = jumătate de centimetru'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Câți milimetri are un metru? Un metru are zece bucăți de câte zece centimetri. Fiecare bucată are o sută de milimetri. Numărăm din sută în sută, de zece ori: o sută, două sute, și tot așa, până la o mie.', s: { obiecte: [{ k: 'mb', img: METRU_BUCATI, x: 312, y: 80, m: 560, h: 40, l: '1 m = 10 bucăți de câte 10 cm' }], creta: ['10 cm = 100 mm', '1 m = 100 cm', '!1 m = 1000 mm'], cretaY: 170 } },
  { c: 'B', poza: 'arata', t: 'Cum citim o lungime pe riglă? Așezăm un capăt al obiectului exact la zero. Citim întâi centimetrii întregi, apoi numărăm liniuțele mici care mai sunt. Banda aceasta are trei centimetri și patru milimetri.', s: { obiecte: [pe(34, '#3b82f6')], creta: ['3 cm și 4 mm'], cretaY: 260 } },
  { c: 'B', q: { text: 'Cât de lungă este banda?', rostit: 'Citește pe riglă: cât de lungă este banda?', var: ['4 cm și 7 mm', '7 cm și 4 mm', '4 cm și 5 mm'], corect: '4 cm și 7 mm', bine: 'Bravo! Patru centimetri întregi și încă șapte milimetri. Liniuța de la jumătate te ajută: cinci, șase, șapte.', rau: 'Banda trece de patru centimetri. Apoi numărăm liniuțele mici: liniuța de la jumătate înseamnă cinci, iar după ea mai sunt două. Șapte milimetri.' }, s: { obiecte: [pe(47, '#f97316')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pentru lucruri mari avem unelte mai lungi decât rigla. Tâmplarul folosește metrul de tâmplărie, care se pliază. Croitorul măsoară hainele cu panglica de croitorie, moale. Constructorul are ruleta, care se strânge într-o cutiuță.', s: { obiecte: UNELTE, creta: [] } },
  { c: 'B', q: { text: 'Ce unealtă moale putem așeza în jurul taliei?', var: ['panglica de croitorie', 'rigla', 'metrul de tâmplărie'], corect: 'panglica de croitorie', bine: 'Corect! Panglica de croitorie este moale și se așază pe corp. Cu ea, croitorul măsoară talia și mânecile.', rau: 'Rigla și metrul de tâmplărie sunt tari. Panglica de croitorie este moale, de aceea o putem așeza în jurul taliei.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Tu spui, eu scriu. Câți centimetri au patru metri?', s: { obiecte: [], creta: ['4 m = ? cm'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Fiecare metru are o sută de centimetri. O sută, două sute, trei sute, patru sute. Patru metri au patru sute de centimetri!', s: { creta: ['4 m = 400 cm'], cretaY: 150 } },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Acum spune-mi: câți milimetri au opt centimetri?', s: { creta: ['4 m = 400 cm', '8 cm = ? mm'], cretaY: 150 } },
  { c: 'C', poza: 'gandeste', t: 'Opt centimetri au opt sute de milimetri!', s: { creta: ['4 m = 400 cm', '8 cm = 800 mm ?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Atenție, aici e o capcană! Un centimetru are zece milimetri, nu o sută. Numărăm din zece în zece: opt centimetri au optzeci de milimetri. Suta este pentru metri și centimetri.', s: { creta: ['1 cm = 10 mm', '!8 cm = 80 mm', '1 m = 100 cm'], cretaY: 130 } },
  { c: 'B', q: { text: '9 cm = ? mm', rostit: 'Câți milimetri au nouă centimetri?', var: ['90 mm', '900 mm', '9 mm'], corect: '90 mm', bine: 'Corect! Fiecare centimetru are zece milimetri. Nouă ori zece egal nouăzeci.', rau: 'Un centimetru are zece milimetri, nu o sută. Nouă centimetri au nouă ori zece, adică nouăzeci de milimetri.' }, s: { creta: ['9 cm = ? mm'], cretaY: 150 } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Altă capcană: obiectul nu pornește de la zero. Banda aceasta pornește de la unu și ajunge la cinci. Nu citim cinci! Numărăm centimetrii dintre cele două capete.', s: { obiecte: [pe(40, '#ec4899', 10)], creta: [] } },
  { c: 'B', q: { text: 'Cât de lungă este banda?', rostit: 'Banda pornește de la unu și se termină la cinci. Câți centimetri are?', var: ['4 cm', '5 cm', '6 cm'], corect: '4 cm', bine: 'Corect! De la unu la cinci sunt patru centimetri. Putem face și o scădere: cinci minus unu egal patru.', rau: 'Numărăm spațiile mari de la unu la cinci: unu, doi, trei, patru. Banda are patru centimetri. Cinci minus unu egal patru.' } },
  { c: 'B', poza: 'arata', t: 'Încă o capcană: un număr mai mare nu înseamnă mereu o lungime mai mare. Nouăzeci de centimetri sau un metru? Un metru are o sută de centimetri, deci metrul este mai lung.', s: { obiecte: [], creta: ['90 cm sau 1 m?', '1 m = 100 cm', '!90 cm < 100 cm'], cretaY: 130 } },
  { c: 'B', q: { text: 'Care este mai lung: 1 m sau 85 cm?', rostit: 'Care este mai lung: un metru sau optzeci și cinci de centimetri?', var: ['1 m', '85 cm'], corect: '1 m', bine: 'Bravo! Un metru are o sută de centimetri, iar o sută este mai mult decât optzeci și cinci.', rau: 'Ne gândim întâi că un metru are o sută de centimetri. O sută este mai mult decât optzeci și cinci, deci metrul este mai lung.' }, s: { creta: ['1 m sau 85 cm?'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: adunăm doar lungimi în aceeași unitate. Doi metri și treizeci de centimetri nu fac treizeci și doi. Scriem așa: doi metri și treizeci de centimetri.', s: { creta: ['2 m + 30 cm = 32 ✗', '2 m + 30 cm = 2 m și 30 cm ✓'], cretaY: 150 } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'O problemă. Mara are o panglică de un metru. Taie trei bucăți de câte douăzeci de centimetri, pentru trei funde. Câți centimetri de panglică îi rămân?', s: { obiecte: rand([['f1', '🎀', '20 cm'], ['f2', '🎀', '20 cm'], ['f3', '🎀', '20 cm']], 90, { m: 70 }), creta: ['1 m = 100 cm', '3 × 20 cm = 60 cm'], cretaY: 210 } },
  { c: 'B', q: { text: '100 cm − 60 cm = ?', rostit: 'Mara a tăiat șaizeci de centimetri din o sută. Câți centimetri îi rămân?', var: ['40 cm', '60 cm', '80 cm'], corect: '40 cm', bine: 'Perfect! Trei bucăți de câte douăzeci fac șaizeci de centimetri. O sută minus șaizeci egal patruzeci de centimetri.', rau: 'Întâi aflăm cât a tăiat: trei ori douăzeci egal șaizeci. Apoi scădem din o sută: rămân patruzeci de centimetri.' }, s: { creta: ['1 m = 100 cm', '3 × 20 cm = 60 cm', '100 cm − 60 cm = ?'], cretaY: 190 } },
  { c: 'B', poza: 'arata', t: 'Și milimetrii sunt folositori. O monedă are cam doi milimetri grosime. Cinci monede puse una peste alta au zece milimetri, adică exact un centimetru.', s: { obiecte: rand([['m1', '🪙'], ['m2', '🪙'], ['m3', '🪙'], ['m4', '🪙'], ['m5', '🪙']], 100, { m: 60 }), creta: ['2 + 2 + 2 + 2 + 2 = 10 mm', '!10 mm = 1 cm'], cretaY: 200 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Aleg unealta potrivită, pornesc de la zero și scriu mereu unitatea de măsură.', s: { obiecte: UNELTE, creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte unitățile și uneltele pentru lungime.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Metrul, centimetrul, milimetrul', randuri: ['Un metru are 100 de centimetri.', 'Un centimetru are 10 milimetri.', 'Un metru are 1000 de milimetri.', 'Pe riglă pornim de la zero: citim centimetrii, apoi milimetrii.', 'Unelte: rigla, metrul de tâmplărie, panglica de croitorie, ruleta.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un metru are o sută de centimetri, iar un centimetru are zece milimetri. Pe riglă pornim de la zero.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('6 m = ? cm', 'Câți centimetri au șase metri?', '600 cm', ['60 cm', '6 cm']),
    b('3 cm = ? mm', 'Câți milimetri au trei centimetri?', '30 mm', ['300 mm', '3 mm']),
    b('Ce unealtă moale folosește croitorul?', null, 'panglica de croitorie', ['ruleta', 'rigla'], 'Croitorul așază unealta pe corp, deci are nevoie de una moale.'),
    // mediu
    e('Câți milimetri are 1 m?', 'Câți milimetri are un metru?', '1000 mm', ['100 mm', '10 mm'], 'Un metru are zece bucăți de câte o sută de milimetri.'),
    e('Care este mai lung: 1 m sau 95 cm?', 'Care este mai lung: un metru sau nouăzeci și cinci de centimetri?', '1 m', ['95 cm'], 'Un metru are o sută de centimetri.'),
    e('📏 Creionul începe la 2 cm și se termină la 9 cm. Cât este de lung?', 'Pe riglă, creionul începe la doi centimetri și se termină la nouă centimetri. Cât este de lung?', '7 cm', ['9 cm', '11 cm'], 'Creionul nu pornește de la zero: scade cele două numere.'),
    // de gândire
    e('O sfoară are 1 m. Tai 2 bucăți de câte 30 cm. Cât rămâne?', 'O sfoară are un metru. Tai două bucăți de câte treizeci de centimetri. Câți centimetri rămân?', '40 cm', ['70 cm', '60 cm'], 'Un metru are o sută de centimetri. Scade tot ce ai tăiat.'),
    e('🪙 O monedă are 2 mm grosime. Cât de înalt este un teanc de 5 monede?', 'O monedă are doi milimetri grosime. Cât de înalt este un teanc de cinci monede?', '1 cm', ['10 cm', '7 mm'], 'Adună grosimea fiecărei monede, apoi gândește-te câți milimetri are un centimetru.'),
  ];
}
