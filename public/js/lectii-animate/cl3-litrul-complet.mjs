// Matematică, clasa a III-a (varianta Completă): Volumul lichidelor – unități nestandard (cana, paharul) și de ce avem
// nevoie de litru, volumul lichidului și capacitatea vasului, litrul și prescurtarea lui, submultiplii (dl, cl, ml) și
// multiplii (dal, hl, kl), de zece în zece, exemple pentru fiecare unitate, vasele gradate și citirea gradației,
// operații în aceeași unitate, alegerea unității potrivite, capcanele (decalitru și decilitru, numere în unități
// diferite, capacitatea vasului și lichidul din el), aplicații (acvariul umplut cu găleata, siropul). Fără
// transformări, ca în programă. Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-litrul-complet', baza: 'cl3-litrul', titlu: 'Litrul, multiplii și submultiplii lui', icon: '🥛', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-volum-litrul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

// o cană gradată de un litru, cu 10 liniuțe (decilitri), plină cu apă până la `dl` decilitri
const cana = (dl) => {
  const y0 = 200, pas = 17;
  let s = `<rect x="40" y="22" width="110" height="183" fill="#f8fafc" fill-opacity=".9"/><rect x="40" y="${y0 - dl * pas}" width="110" height="${dl * pas}" fill="#60a5fa" fill-opacity=".85"/>`;
  s += '<path d="M40 22 V200 Q40 210 50 210 H140 Q150 210 150 200 V22" fill="none" stroke="#fff" stroke-width="5"/><path d="M150 50 Q190 60 186 110 Q182 150 150 160" fill="none" stroke="#fff" stroke-width="5"/>';
  for (let i = 1; i <= 10; i++) s += `<line x1="40" y1="${y0 - i * pas}" x2="${i % 5 ? 60 : 72}" y2="${y0 - i * pas}" stroke="#1e293b" stroke-width="${i % 5 ? 2 : 3.5}"/>` + (i % 5 ? '' : `<text x="${i === 10 ? 100 : 98}" y="${y0 - i * pas + 6}" font-size="15" font-family="Arial" font-weight="700" fill="#1e293b" text-anchor="middle">${i === 10 ? '1 l' : '5 dl'}</text>`);
  return `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 220">${s}</svg>`)}`;
};
const C = (dl, x = 312, y = 175, m = 240) => ({ k: 'cana', img: cana(dl), x, y, m, h: Math.round((m * 220) / 200) });
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
const UNITATI = ['kl', 'hl', 'dal', 'l', 'dl', 'cl', 'ml'];
const scara = (y = 200, lum = '') => UNITATI.map((u, i) => ({ k: `u${u}`, w: u, box: true, m: 26, x: 60 + i * 84, y, bg: i < 3 ? '#bbf7d0' : i > 3 ? '#bfdbfe' : '#fde68a', lumina: lum.split(' ').includes(u) }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi învățăm pe larg cum măsurăm lichidele: litrul și toată familia lui, vasele gradate și cum socotim cu litri și mililitri.' },
  { c: 'C', poza: 'gandeste', t: 'Bunica a măsurat laptele cu cana și i-au ieșit cinci căni. Eu am măsurat același lapte cu paharul și mi-au ieșit opt pahare!', s: { obiecte: [{ k: 'cn', e: '☕', m: 90, x: 200, y: 150, l: '5 căni' }, { k: 'ph', e: '🥛', m: 70, x: 424, y: 155, l: '8 pahare' }] } },
  { c: 'B', q: { text: 'De ce au ieșit mai multe pahare decât căni?', var: ['paharul e mai mic', 'cana e mai mică', 's-a vărsat laptele'], corect: 'paharul e mai mic', bine: 'Bravo! Paharul e mai mic decât cana, așa că încape de mai multe ori în același lapte.', rau: 'Laptele e același. Dacă îl împarți în mai multe bucăți, fiecare bucată e mai mică: paharul e mai mic decât cana.' } },
  { c: 'B', poza: 'arata', t: 'Cana și paharul sunt unități nestandard: diferă de la o casă la alta. Ca să ne înțelegem toți, folosim aceeași unitate de măsură: litrul. Îl scriem prescurtat cu litera l mică.', s: { obiecte: [{ k: 'sticla', e: '🧃', m: 100, x: 312, y: 150, l: '1 l' }] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Două cuvinte noi. Cât loc ocupă un lichid se numește volumul lui. Cât lichid încape într-un vas se numește capacitatea vasului. Pe amândouă le măsurăm în litri.', s: { obiecte: [C(6, 200), et('e1', 'volumul apei', 470, 140, '#bfdbfe'), et('e2', 'capacitatea cănii: 1 l', 470, 220, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Această cană are capacitatea de un litru. Are zece liniuțe, iar fiecare înseamnă un decilitru. Un litru are zece decilitri. Prescurtarea lui se scrie cu literele d și l.', s: { obiecte: [C(10, 200), et('e1', '1 l = 10 dl', 470, 170, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai mici decât litrul se numesc submultiplii litrului: decilitrul, centilitrul și mililitrul. Fiecare este de zece ori mai mic decât cel dinaintea lui.', s: { obiecte: [], creta: ['1 l = 10 dl', '1 dl = 10 cl', '1 cl = 10 ml', '1 l = 1000 ml'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Unitățile mai mari decât litrul se numesc multiplii litrului: decalitrul, cu zece litri, hectolitrul, cu o sută de litri, și kilolitrul, cu o mie de litri.', s: { creta: ['1 dal = 10 l', '1 hl = 100 l', '1 kl = 1000 l'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Pune-i pe toți pe o scară, ca la metru. Începutul cuvântului te ajută: deci, centi și mili arată unități mai mici decât litrul. Deca, hecto și kilo arată unități mai mari.', s: { obiecte: [...scara(200), et('mari', 'multipli', 144, 120, '#bbf7d0'), et('mici', 'submultipli', 480, 120, '#bfdbfe')], creta: [] } },
  { c: 'B', q: { text: 'Care unitate este un multiplu al litrului?', var: ['hectolitrul', 'centilitrul', 'mililitrul'], corect: 'hectolitrul', bine: 'Corect! Hecto arată o unitate mai mare: un hectolitru are o sută de litri.', rau: 'Centi și mili arată unități mai mici decât litrul, adică submultipli. Hectolitrul are o sută de litri: el e multiplul.' }, s: { obiecte: scara(200, 'hl') } },
  { c: 'B', poza: 'arata', t: 'Cât de mare e fiecare? O linguriță de sirop are cinci mililitri. Un pahar are cam doi decilitri. O găleată are cam un decalitru. Un butoi mare, un hectolitru. O cisternă, câțiva kilolitri.', s: { obiecte: [{ k: 'a', e: '🥄', m: 60, x: 70, y: 150, l: '5 ml' }, { k: 'b', e: '🥛', m: 60, x: 190, y: 150, l: 'cam 2 dl' }, { k: 'c', e: '🪣', m: 60, x: 312, y: 150, l: 'cam 1 dal' }, { k: 'd', e: '🛢️', m: 60, x: 434, y: 150, l: '1 hl' }, { k: 'f', e: '🚛', m: 60, x: 554, y: 150, l: 'câțiva kl' }] } },
  { c: 'B', poza: 'arata', t: 'Lichidele le măsurăm cu vase gradate: cana gradată din bucătărie, cilindrul gradat din laborator, lingurița dozatoare pentru sirop. Citim liniuța până la care ajunge lichidul, cu ochii la aceeași înălțime cu ea.', s: { obiecte: [C(3, 170), { k: 'cil', e: '🧪', m: 80, x: 400, y: 130, l: 'cilindrul gradat' }, { k: 'lg', e: '🥄', m: 80, x: 540, y: 130, l: 'lingurița dozatoare' }, et('e1', 'aici: 3 dl', 470, 280, '#fde68a')] } },
  { c: 'B', q: { text: 'Câtă apă este în cană?', var: ['patru decilitri', 'cinci decilitri', 'șase decilitri'], corect: 'patru decilitri', bine: 'Bravo! Apa se oprește cu o liniuță sub liniuța lungă a lui cinci: patru decilitri.', rau: 'Liniuța lungă din mijloc înseamnă cinci decilitri. Apa e cu o liniuță mai jos: patru decilitri.' }, s: { obiecte: [C(4)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum tu. Umplem o oală cu o cană de un litru. După patru căni pline, oala e plină. Ce capacitate are oala?', s: { obiecte: [{ k: 'oala', e: '🍲', m: 100, x: 200, y: 150 }, C(10, 440, 175, 200)] } },
  { c: 'C', poza: 'gandeste', t: 'Patru căni, de câte un litru fiecare. Oala are capacitatea de patru litri!' },
  { c: 'B', poza: 'arata', t: 'Corect! Cu volumele socotim ca și cu lungimile: adunăm și scădem doar cantități scrise în aceeași unitate de măsură, iar la rezultat scriem tot acea unitate.', s: { obiecte: [], creta: ['25 l + 17 l = 42 l', '50 ml − 15 ml = 35 ml'], cretaY: 150 } },
  { c: 'B', poza: 'arata', t: 'O problemă. În butoiul din grădină sunt optzeci și cinci de litri de apă de ploaie. Bunica udă roșiile cu treizeci și opt de litri.', s: { obiecte: [{ k: 'butoi', e: '🛢️', m: 90, x: 200, y: 140, l: '85 l' }, { k: 'rosii', e: '🍅', m: 90, x: 424, y: 140, l: '38 l' }], creta: [] } },
  { c: 'B', q: { text: 'Câți litri de apă rămân în butoi?', rostit: 'Optzeci și cinci de litri minus treizeci și opt de litri. Câți litri rămân în butoi?', var: ['47 l', '57 l', '123 l'], corect: '47 l', bine: 'Bravo! Optzeci și cinci minus treizeci și opt egal patruzeci și șapte de litri.', rau: 'Scădem: optzeci și cinci minus treizeci egal cincizeci și cinci, apoi minus opt egal patruzeci și șapte de litri.' }, s: { creta: ['85 l − 38 l = ?'], cretaY: 280 } },
  { c: 'C', poza: 'gandeste', t: 'Eu cred că piscina școlii are cam cinci litri de apă.', s: { obiecte: [{ k: 'pisc', e: '🏊', m: 110, x: 312, y: 150 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cinci litri încap într-o găleată mică! Pentru cantități foarte mari, ca o piscină, folosim unități mari: hectolitri sau kilolitri. Pentru cantități mici, ca un medicament, folosim mililitri.', s: { obiecte: [{ k: 'pisc', e: '🏊', m: 90, x: 170, y: 140, l: 'kilolitri' }, { k: 'pic', e: '💧', m: 90, x: 454, y: 140, l: 'mililitri' }] } },
  { c: 'B', q: { text: 'O ceașcă de ceai are cam…', rostit: 'Cât ceai încape, cam, într-o ceașcă?', var: ['doi decilitri', 'doi decalitri', 'doi hectolitri'], corect: 'doi decilitri', bine: 'Corect! O ceașcă e mai mică decât un litru, deci folosim decilitri.', rau: 'Doi decalitri înseamnă douăzeci de litri: cât două găleți! O ceașcă are cam doi decilitri.' }, s: { obiecte: [{ k: 'ceai', e: '🍵', m: 110, x: 312, y: 150 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: decalitrul și decilitrul au nume aproape la fel. Un truc: decalitrul are litera a, ca în mare. Decilitrul are litera i, ca în mic.', s: { obiecte: [et('a1', 'decAlitru: mAre, 10 l', 312, 130, '#bbf7d0', 30), et('a2', 'decIlitru: mIc, 1 l = 10 dl', 312, 230, '#bfdbfe', 30)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: numărul mai mare nu înseamnă mereu mai mult lichid. Opt decilitri nici nu umplu cana de un litru, care are zece decilitri. Comparăm numerele doar când unitatea de măsură e aceeași.', s: { obiecte: [C(8, 200), et('e1', '8 dl: nu e plină', 470, 170, '#fecaca')] } },
  { c: 'B', q: { text: 'Ce este mai mult: 8 dl sau 2 l?', rostit: 'Ce este mai mult: opt decilitri sau doi litri?', var: ['doi litri', 'opt decilitri'], corect: 'doi litri', bine: 'Bravo! Opt decilitri sunt mai puțin decât un litru, iar doi litri înseamnă două căni pline.', rau: 'Opt decilitri nu umplu nici măcar o cană de un litru. Doi litri umplu două căni. Doi litri e mai mult.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: capacitatea vasului nu e totuna cu lichidul din el. Cana noastră are capacitatea de un litru, chiar și când e plină doar pe jumătate. Acum în ea sunt doar cinci decilitri de apă.', s: { obiecte: [C(5, 200), et('e1', 'capacitatea: 1 l', 470, 140, '#fde68a'), et('e2', 'apa din ea: 5 dl', 470, 220, '#bfdbfe')] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ana are un acvariu cu capacitatea de șaizeci de litri. Îl umple cu o găleată de zece litri, adică de un decalitru.', s: { obiecte: [{ k: 'acv', e: '🐠', m: 100, x: 200, y: 140, l: '60 l' }, { k: 'gal', e: '🪣', m: 90, x: 440, y: 140, l: '10 l = 1 dal' }] } },
  { c: 'B', q: { text: 'Câte găleți pline toarnă Ana în acvariu?', rostit: 'Câte găleți de zece litri toarnă Ana ca să umple acvariul de șaizeci de litri?', var: [6, 50, 70], corect: 6, bine: 'Corect! Șaizeci împărțit la zece egal șase găleți. Sau: zece, douăzeci, treizeci, patruzeci, cincizeci, șaizeci.', rau: 'Ne întrebăm de câte ori încap zece litri în șaizeci de litri. Șaizeci împărțit la zece egal șase.' }, s: { creta: ['60 l : 10 l = ?'], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: 'Medicul i-a spus lui Matei să ia câte cinci mililitri de sirop, de trei ori pe zi. Într-o zi ia cincisprezece mililitri.', s: { obiecte: [{ k: 'sirop', e: '🧴', m: 90, x: 200, y: 140, l: 'sirop: 60 ml' }, { k: 'lg', e: '🥄', m: 80, x: 440, y: 140, l: '5 ml' }], creta: ['3 × 5 ml = 15 ml pe zi'], cretaY: 280 } },
  { c: 'B', q: { text: 'Sticla are 60 ml. Pentru câte zile ajunge siropul?', rostit: 'Sticla are șaizeci de mililitri, iar Matei ia cincisprezece mililitri pe zi. Pentru câte zile ajunge siropul?', var: [4, 6, 45], corect: 4, bine: 'Bravo! Cincisprezece, treizeci, patruzeci și cinci, șaizeci: patru zile.', rau: 'Adunăm câte cincisprezece mililitri, zi cu zi: cincisprezece, treizeci, patruzeci și cinci, șaizeci. Sunt patru zile.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum aleg unitatea potrivită, citesc corect gradația și scriu mereu unitatea de măsură la rezultat!', s: { creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte familia litrului și regulile de calcul.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Litrul și familia lui', randuri: ['Litrul este unitatea principală pentru volumul lichidelor.', 'Mai mici: decilitrul, centilitrul, mililitrul.', 'Mai mari: decalitrul, hectolitrul, kilolitrul.', 'Capacitatea vasului înseamnă cât lichid încape în el.', 'Socotim în aceeași unitate: 25 de litri plus 17 litri fac 42 de litri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Socotește doar cu volume în aceeași unitate de măsură și scrie unitatea la rezultat.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câți decilitri are un litru?', null, 10, [100, 1000], 'Cana de un litru are zece liniuțe.'),
    b('Care unitate este cea mai mare?', null, 'kilolitrul', ['decalitrul', 'hectolitrul'], 'Kilo înseamnă o mie.'),
    b('Cât lichid încape într-un vas se numește…', 'Cum se numește cât lichid încape într-un vas?', 'capacitatea vasului', ['lungimea vasului', 'masa vasului'], 'Gândește-te la cuvântul care spune cât cuprinde vasul.'),
    // mediu
    e('35 l + 48 l = ?', 'Treizeci și cinci de litri plus patruzeci și opt de litri. Cât fac?', '83 l', ['73 l', '13 l']),
    e('Într-o cană sunt 9 dl de lapte. Bem 4 dl. Câți decilitri rămân?', 'Într-o cană sunt nouă decilitri de lapte. Bem patru decilitri. Câți decilitri rămân?', 5, [13, 6]),
    e('Ce este mai puțin: 3 dl sau 1 l?', 'Ce este mai puțin: trei decilitri sau un litru?', 'trei decilitri', ['un litru'], 'Un litru înseamnă zece decilitri.'),
    // de gândire
    e('Un acvariu are 80 l. Am turnat 5 găleți de câte 10 l. Câți litri mai încap?', 'Un acvariu are capacitatea de optzeci de litri. Am turnat în el cinci găleți de câte zece litri. Câți litri mai încap?', '30 l', ['75 l', '50 l'], 'Află întâi câți litri ai turnat, apoi scade din capacitatea acvariului.'),
    e('O vacă dă 12 l de lapte pe zi. Câți litri dă într-o săptămână?', 'O vacă dă doisprezece litri de lapte pe zi. Câți litri dă într-o săptămână?', '84 l', ['19 l', '72 l'], 'O săptămână are șapte zile: înmulțește.'),
  ];
}
