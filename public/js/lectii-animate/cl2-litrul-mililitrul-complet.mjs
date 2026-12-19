// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Capacitatea, pe larg: ce este capacitatea unui vas,
// litrul și mililitrul (1 l = 1000 ml), repere din viața de zi cu zi (lingurița, paharul, sticla, găleata, cada),
// cana gradată cu liniuțe din sută în sută (liniuțele fără număr, citirea cu ochii la nivelul apei), jumătatea și sfertul
// de litru, capcanele (forma vasului, 900 ml față de 1 l, litri și mililitri adunați ca numere simple),
// aplicații: siropul măsurat de un adult, limonada împărțită în pahare. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-litrul-mililitrul-complet', baza: 'cl2-litrul-mililitrul', titlu: 'Litrul și mililitrul', icon: '🧪', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-litrul-mililitrul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svgUrl = (s) => `data:image/svg+xml,${encodeURIComponent(s)}`;
// o cană gradată de un litru: o liniuță la fiecare 100 ml, cu număr doar la 200, 400, 600, 800 și 1000; apa ajunge la `ml`
const cana = (ml) => {
  const jos = 186, sus = 36, nivel = (v) => jos - (v / 1000) * (jos - sus);
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200">';
  s += '<defs><clipPath id="c"><rect x="34" y="20" width="90" height="170" rx="10"/></clipPath></defs>';
  s += '<path d="M34,50 C4,50 4,140 34,140" fill="none" stroke="#334155" stroke-width="7"/><rect x="34" y="20" width="90" height="170" rx="10" fill="#f8fafc"/>';
  if (ml) s += `<rect clip-path="url(#c)" x="34" y="${nivel(ml)}" width="90" height="${200 - nivel(ml)}" fill="#60a5fa"/>`;
  for (let v = 100; v <= 1000; v += 100) {
    const cuNumar = v % 200 === 0;
    s += `<line x1="${cuNumar ? 86 : 100}" y1="${nivel(v)}" x2="124" y2="${nivel(v)}" stroke="#1e293b" stroke-width="${cuNumar ? 2.5 : 2}"/>`;
    if (cuNumar) s += `<text x="130" y="${nivel(v) + 6}" font-size="17" font-family="Arial" font-weight="700" fill="#fde68a">${v}</text>`;
  }
  s += '<rect x="34" y="20" width="90" height="170" rx="10" fill="none" stroke="#334155" stroke-width="4"/>';
  return svgUrl(s + '</svg>');
};
const vas = (ml, x = 440, y = 180, m = 220) => ({ k: 'cana', img: cana(ml), x, y, m, h: Math.round((m * 200) / 180) });
// o sticlă desenată, cu eticheta ei (de exemplu „1 l” sau „500 ml”), plină în proporția `plin`
const sticla = (eticheta, plin = 1) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 160"><defs><clipPath id="c"><rect x="15" y="40" width="70" height="110" rx="12"/></clipPath></defs>';
  s += '<rect x="38" y="6" width="24" height="36" rx="4" fill="#e0f2fe" stroke="#334155" stroke-width="4"/><rect x="34" y="2" width="32" height="10" rx="3" fill="#2563eb"/>';
  s += `<rect x="15" y="40" width="70" height="110" rx="12" fill="#f8fafc"/><rect clip-path="url(#c)" x="15" y="${40 + 110 * (1 - plin)}" width="70" height="${110 * plin}" fill="#60a5fa"/>`;
  s += `<rect x="15" y="40" width="70" height="110" rx="12" fill="none" stroke="#334155" stroke-width="4"/><rect x="20" y="80" width="60" height="30" rx="4" fill="#fff" stroke="#334155" stroke-width="2"/><text x="50" y="101" font-size="${eticheta.length > 4 ? 13 : 20}" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${eticheta}</text></svg>`;
  return svgUrl(s);
};
const st = (k, eticheta, x, y = 150, m = 110, plin = 1) => ({ k, img: sticla(eticheta, plin), x, y, m, h: m * 1.6 });
// un vas fără gât, lat de `w` și înalt de `h` (așezat jos), cu eticheta lui
const borcan = (w, h, eticheta) => svgUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect x="${100 - w / 2}" y="${192 - h}" width="${w}" height="${h}" rx="8" fill="#60a5fa" stroke="#334155" stroke-width="4"/><rect x="${100 - Math.min(34, w / 2 - 4)}" y="${192 - h / 2 - 14}" width="${Math.min(68, w - 8)}" height="28" rx="4" fill="#fff" stroke="#334155" stroke-width="2"/><text x="100" y="${192 - h / 2 + 7}" font-size="${eticheta.length > 4 ? 13 : 20}" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${eticheta}</text></svg>`);
const VASE = [
  { k: 'v1', img: borcan(62, 180, '500 ml'), l: 'vasul înalt', x: 190, y: 170, m: 220, h: 220 },
  { k: 'v2', img: borcan(176, 70, '1 l'), l: 'vasul lat', x: 440, y: 170, m: 220, h: 220 },
];
const pahare = (n, x0 = 70, dx = 80, y = 150, l = '200 ml') => Array.from({ length: n }, (_, i) => ({ k: `p${i}`, e: '🥛', l, m: 60, x: x0 + i * dx, y }));
const scris = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, bg, m: 26, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm lichidele pe larg, cu litrul și cu mililitrul. Citim cana gradată, alegem unitatea potrivită și rezolvăm probleme din bucătărie.' },
  { c: 'C', poza: 'gandeste', t: 'Știu litrul de la sticla de lapte. Dar pe sticluța de sirop scrie o sută de mililitri. Ce înseamnă?', s: { obiecte: [st('s1', '1 l', 200, 140, 120), st('s2', '100 ml', 430, 160, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Înseamnă că în sticluță încape puțin sirop. Cât lichid încape într-un vas se numește capacitatea vasului. Capacitățile mari le măsurăm în litri, iar pe cele mici, în mililitri.', s: { creta: ['capacitatea = cât lichid încape într-un vas', 'litrul: l      mililitrul: ml'], cretaY: 290 } },
  { c: 'B', q: { text: 'Câți mililitri are 1 l?', rostit: 'Câți mililitri are un litru?', var: ['1000 ml', '100 ml', '10 ml'], corect: '1000 ml', bine: 'Corect! Un litru are o mie de mililitri. Mililitrul este o unitate foarte mică.', rau: 'Într-un litru încap o mie de mililitri. Mililitrul este foarte mic.' }, s: { creta: ['1 l = ? ml'], cretaY: 300 } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cât de mic este un mililitru? O linguriță de ceai are cam cinci mililitri. Un pahar obișnuit are cam două sute de mililitri. O sticlă mare de apă are doi litri.', s: { obiecte: [{ k: 'lg', e: '🥄', l: '5 ml', m: 80, x: 120, y: 150 }, { k: 'ph', e: '🥛', l: '200 ml', m: 80, x: 300, y: 150 }, st('sm', '2 l', 480, 150, 120)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'O găleată plină are cam zece litri, iar o cadă plină, cam o sută cincizeci de litri. Pentru ele folosim litri. Pentru sirop, picături de nas sau o cutiuță de suc, folosim mililitri.', s: { obiecte: [{ k: 'a1', e: '🪣', l: 'litri', m: 80, x: 120, y: 110 }, { k: 'a2', e: '🛁', l: 'litri', m: 80, x: 312, y: 110 }, { k: 'b1', e: '💧', l: 'mililitri', m: 80, x: 120, y: 270 }, { k: 'b2', e: '🧃', l: 'mililitri', m: 80, x: 312, y: 270 }, { k: 'b3', e: '🧴', l: 'mililitri', m: 80, x: 504, y: 270 }] } },
  { c: 'B', poza: 'arata', t: 'Aceasta este o cană gradată de un litru. Lângă unele liniuțe scrie un număr. Între două sute și patru sute mai este o liniuță fără număr: ea arată trei sute. Fiecare liniuță adaugă o sută de mililitri.', s: { obiecte: [vas(300), scris('cit', 'apa: 300 ml', 190, 190)] } },
  { c: 'B', poza: 'arata', t: 'Cum citim corect? Punem cana pe masă și ne aplecăm, ca ochii să fie la nivelul apei. Citim liniuța la care ajunge apa. Dacă ne uităm de sus, putem greși.', s: { obiecte: [vas(300), { k: 'ochi', e: '👀', m: 60, x: 190, y: 190 }] } },
  { c: 'B', q: { text: 'Câți mililitri de apă sunt în cană?', rostit: 'Citește pe cană: câți mililitri de apă sunt?', var: ['700 ml', '600 ml', '800 ml'], corect: '700 ml', bine: 'Bravo! Apa ajunge la liniuța fără număr dintre șase sute și opt sute. Ea arată șapte sute de mililitri.', rau: 'Apa trece de șase sute și ajunge la liniuța următoare. Fiecare liniuță adaugă o sută: șapte sute de mililitri.' }, s: { obiecte: [vas(700, 312)] } },
  { c: 'B', poza: 'arata', t: 'Jumătate de litru înseamnă cinci sute de mililitri. Un sfert de litru înseamnă două sute cincizeci de mililitri. Patru sferturi fac un litru întreg.', s: { obiecte: [st('q1', '250 ml', 100, 110, 70), st('q2', '250 ml', 180, 110, 70), st('q3', '250 ml', 260, 110, 70), st('q4', '250 ml', 340, 110, 70), st('s1', '1 l', 500, 110, 90)], creta: ['jumătate de litru = 500 ml', 'un sfert de litru = 250 ml', '250 + 250 + 250 + 250 = 1000 ml'], cretaY: 225 } },
  { c: 'B', q: { text: 'Două sticluțe de câte 250 ml. Câți mililitri au împreună?', rostit: 'Două sticluțe au câte două sute cincizeci de mililitri. Câți mililitri au împreună?', var: ['500 ml', '250 ml', '1000 ml'], corect: '500 ml', bine: 'Corect! Două sute cincizeci plus două sute cincizeci egal cinci sute. Două sferturi de litru fac jumătate de litru.', rau: 'Adunăm: două sute cincizeci plus două sute cincizeci egal cinci sute de mililitri, adică jumătate de litru.' }, s: { obiecte: [st('q1', '250 ml', 220, 150, 100), st('q2', '250 ml', 400, 150, 100)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Turnăm într-o cană goală patru pahare de câte două sute de mililitri. Tu spui, eu scriu. Câtă apă este în cană?', s: { obiecte: [...pahare(4), vas(0, 480)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Două sute, patru sute, șase sute, opt sute. În cană sunt opt sute de mililitri!', s: { obiecte: [...pahare(4), vas(800, 480)], creta: ['200 + 200 + 200 + 200 = 800 ml'], cretaY: 330 } },
  { c: 'B', q: { text: 'Câți mililitri mai încap până la 1 l?', rostit: 'În cană sunt opt sute de mililitri. Câți mililitri mai încap până la un litru?', var: ['200 ml', '100 ml', '800 ml'], corect: '200 ml', bine: 'Bravo! Opt sute plus două sute egal o mie de mililitri, adică un litru. Încă un pahar umple cana.', rau: 'Un litru are o mie de mililitri. O mie minus opt sute egal două sute. Mai încape un pahar.' }, s: { creta: ['1000 ml − 800 ml = ?'], cretaY: 330 } },
  { c: 'B', poza: 'arata', t: 'Siropul de tuse îl măsurăm cu lingurița sau cu un păhărel gradat. Îl dă mereu un adult, cum a spus medicul. De exemplu: câte cinci mililitri, de trei ori pe zi.', s: { obiecte: [{ k: 'l1', e: '🥄', l: '5 ml', m: 70, x: 180, y: 140 }, { k: 'l2', e: '🥄', l: '5 ml', m: 70, x: 312, y: 140 }, { k: 'l3', e: '🥄', l: '5 ml', m: 70, x: 444, y: 140 }], creta: ['5 ml + 5 ml + 5 ml = ?'], cretaY: 280 } },
  { c: 'B', q: { text: '3 × 5 ml = ?', rostit: 'Câte cinci mililitri, de trei ori pe zi. Câți mililitri de sirop ia copilul într-o zi?', var: ['15 ml', '8 ml', '53 ml'], corect: '15 ml', bine: 'Corect! Trei ori cinci egal cincisprezece mililitri pe zi.', rau: 'Adunăm de trei ori câte cinci: cinci, zece, cincisprezece mililitri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: forma vasului ne poate păcăli. Vasul înalt și subțire pare că are mai mult. Dar uite etichetele: cel înalt are cinci sute de mililitri, iar cel lat are un litru.', s: { obiecte: VASE, creta: [] } },
  { c: 'B', q: { text: 'Care vas are capacitatea mai mare?', var: ['vasul lat', 'vasul înalt'], corect: 'vasul lat', bine: 'Bravo! Vasul lat are un litru, adică o mie de mililitri. Vasul înalt are doar cinci sute. Nu ne luăm după înălțime!', rau: 'Citim etichetele: vasul lat are un litru, adică o mie de mililitri, iar cel înalt cinci sute. Vasul lat are capacitatea mai mare.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nouă sute de mililitri sau un litru? Nouă sute pare un număr mare. Dar un litru are o mie de mililitri, deci un litru este mai mult.', s: { obiecte: [], creta: ['900 ml sau 1 l?', '1 l = 1000 ml', '!900 ml < 1000 ml'], cretaY: 130 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: adunăm doar cantități în aceeași unitate. Un litru plus trei sute de mililitri nu fac trei sute unu. Scriem așa: un litru și trei sute de mililitri.', s: { creta: ['1 l + 300 ml = 301 ml ✗', '1 l + 300 ml = 1 l și 300 ml ✓'], cretaY: 150 } },
  { c: 'B', q: { text: 'Ai 1 l de lapte și încă 200 ml. Cât lapte ai?', rostit: 'Ai un litru de lapte și încă două sute de mililitri. Cât lapte ai?', var: ['1 l și 200 ml', '201 ml', '3 l'], corect: '1 l și 200 ml', bine: 'Corect! Nu adunăm litrii cu mililitrii ca pe niște numere simple. Ai un litru și două sute de mililitri.', rau: 'Un litru nu înseamnă un mililitru! Litrul are o mie de mililitri. Ai un litru și două sute de mililitri.' }, s: { obiecte: [st('s1', '1 l', 220, 150, 110), { k: 'ph', e: '🥛', l: '200 ml', m: 80, x: 420, y: 150 }], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Facem limonadă pentru prieteni! Rețeta are cinci sute de mililitri de apă, două sute de mililitri de suc de lămâie și o sută de mililitri de sirop de mentă.', s: { obiecte: [{ k: 'lam', e: '🍋', m: 80, x: 312, y: 60 }, scris('r1', 'apă: 500 ml', 312, 150), scris('r2', 'suc de lămâie: 200 ml', 312, 215), scris('r3', 'sirop de mentă: 100 ml', 312, 280)], creta: [] } },
  { c: 'B', q: { text: '500 ml + 200 ml + 100 ml = ?', rostit: 'Cinci sute de mililitri plus două sute plus o sută. Câtă limonadă iese?', var: ['800 ml', '700 ml', '1 l'], corect: '800 ml', bine: 'Bravo! Cinci sute plus două sute egal șapte sute, plus o sută egal opt sute de mililitri.', rau: 'Adunăm pe rând: cinci sute plus două sute egal șapte sute. Șapte sute plus o sută egal opt sute de mililitri.' } },
  { c: 'B', poza: 'arata', t: 'Turnăm limonada în pahare de câte două sute de mililitri. Numărăm din două sute în două sute: două sute, patru sute, șase sute, opt sute. Umplem patru pahare, câte unul pentru fiecare prieten.', s: { obiecte: pahare(4, 120, 128, 130), creta: ['200 + 200 + 200 + 200 = 800 ml'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Cantitățile mari le măsor în litri, iar pe cele mici, în mililitri. Iar cana o citesc cu ochii la nivelul apei!', s: { obiecte: [vas(500, 312)], creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre litru și mililitru.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Litrul și mililitrul', randuri: ['Capacitatea: cât lichid încape într-un vas.', 'Un litru are 1000 de mililitri.', 'Jumătate de litru: 500 de mililitri. Un sfert de litru: 250 de mililitri.', 'Pe cana gradată citim liniuța la care ajunge apa.', 'Adunăm doar cantități în aceeași unitate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Un litru are o mie de mililitri. Adună sau scade doar cantități în aceeași unitate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('2 l + 3 l = ?', 'Doi litri plus trei litri. Câți litri fac?', '5 l', ['6 l', '1 l']),
    b('Câți mililitri are un sfert de litru?', null, '250 ml', ['25 ml', '400 ml'], 'Patru sferturi fac un litru, adică o mie de mililitri.'),
    b('În ce măsurăm apa dintr-o găleată?', null, 'în litri', ['în mililitri', 'în metri'], 'Cantitățile mari le măsurăm în litri.'),
    // mediu
    e('600 ml + 400 ml = ?', 'Șase sute de mililitri plus patru sute de mililitri. Cât fac?', '1 l', ['100 ml', '10 l']),
    e('Ce este mai mult: 1 l sau 800 ml?', 'Ce este mai mult: un litru sau opt sute de mililitri?', '1 l', ['800 ml']),
    e('🧃 Cutia are 250 ml. Bei 100 ml. Cât rămâne?', 'Cutia de suc are două sute cincizeci de mililitri. Bei o sută de mililitri. Câți mililitri rămân?', '150 ml', ['350 ml', '100 ml']),
    // de gândire
    e('O sticlă de 1 l. Torni 3 pahare de câte 200 ml. Cât rămâne în sticlă?', 'Dintr-o sticlă de un litru torni trei pahare de câte două sute de mililitri. Câți mililitri rămân în sticlă?', '400 ml', ['600 ml', '800 ml']),
    e('🥄 Câte lingurițe de 5 ml umplu o sticluță de 20 ml?', 'Câte lingurițe de câte cinci mililitri umplu o sticluță de douăzeci de mililitri?', 4, [5, 15], 'Numără din cinci în cinci până la douăzeci.'),
  ];
}
