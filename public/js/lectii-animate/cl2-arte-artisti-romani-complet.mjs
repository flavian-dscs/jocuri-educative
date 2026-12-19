// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): artiști români și lucrările lor, pe larg – muzeul
// și eticheta lucrării (autor, titlu, an, tehnică: „Atacul de la Smârdan”, Grigorescu, 1885, ulei pe pânză); Nicolae
// Grigorescu (1838–1907: icoane, Franța, satul românesc, bancnota de 10 lei); Ștefan Luchian (1868–1916: „pictorul
// florilor”, natură statică, portretul „Safta florăreasa”, boala și curajul); Ion Andreescu (1850–1882: profesor de desen
// la Buzău, peisaje, „Iarna la Barbizon”); genurile peisaj, portret, natură statică; Constantin Brâncuși (1876–1957:
// Hobița, Gorj; Paris; piatră, lemn, bronz; „Cumințenia pământului”, 1907; ansamblul de la Târgu Jiu, în amintirea eroilor
// din Primul Război Mondial: Masa tăcerii cu 12 scaune, Poarta sărutului, Coloana infinitului, aproape 30 m); arta
// populară (ii, covoare, ouă încondeiate, ceramica de Horezu cu cocoșul) și meșterii locali; capcane (pictor sau sculptor,
// artiștii încurcați); proiect: o cărticică despre un artist (foarfecă cu vârf rotund, cu un adult). Varianta De bază:
// cl2-arte-artisti-romani. Profesor: Penso.
import { FINAL, rand, coloanaCuv, nota } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-artisti-romani-complet', baza: 'cl2-arte-artisti-romani', titlu: 'Artiști români și lucrările lor', icon: '🖼️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-artisti-romani'] };
export const CAPITOLE = ['Pornim', 'Pictorii', 'Brâncuși', 'Arta populară', 'Capcane și proiect', 'Regula'];

const INCHIS = '#1f2937';
const et = (k, w, x, y, bg = '#fef3c7', m = 22) => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
// cartonașul unui artist: numele și anii vieții
const artist = (k, w, ani, x = 312, y = 50) => ({ k, w, l: ani, box: true, bg: '#e0f2fe', c: INCHIS, m: 26, x, y });
const ETICHETA = coloanaCuv([['e1', 'Autor: Nicolae Grigorescu'], ['e2', 'Titlu: Atacul de la Smârdan'], ['e3', 'Anul: 1885'], ['e4', 'Tehnica: ulei pe pânză']], 90, { bg: '#f8fafc', c: INCHIS, m: 24 }, 66);
const GENURI = [
  et('g1', 'Peisaj: natura', 110, 300, '#bbf7d0', 22),
  et('g2', 'Portret: chipul unui om', 312, 300, '#fbcfe8', 22),
  et('g3', 'Natură statică: flori, fructe', 514, 300, '#fde68a', 22),
];
const BRANCUSI = artist('art', 'Constantin Brâncuși', '1876–1957 · Hobița, Gorj');
// Coloana infinitului: același modul (îngust, lat, îngust), repetat unul peste altul
const COLOANA = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 250">${Array.from({ length: 8 }, (_, i) => { const y = 10 + i * 29; return `<polygon points="30,${y} 50,${y} 66,${y + 14.5} 50,${y + 29} 30,${y + 29} 14,${y + 14.5}" fill="#b45309" stroke="#78350f" stroke-width="1.5"/>`; }).join('')}</svg>`)}`;
const TARGU_JIU = coloanaCuv([['tj1', 'Masa tăcerii'], ['tj2', 'Poarta sărutului'], ['tj3', 'Coloana infinitului']], 130, { bg: '#e7e5e4', c: INCHIS, m: 26 }, 70);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi facem o vizită lungă printr-un muzeu de artă românească. Cunoaștem pictori, un mare sculptor și meșteri populari.', s: { obiecte: [{ k: 'muzeu', e: '🏛️', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce face, de fapt, un muzeu de artă?' },
  { c: 'B', poza: 'arata', t: 'Muzeul păstrează cu grijă operele de artă și le arată tuturor. La București, Muzeul Național de Artă al României are tablouri ale pictorilor despre care vorbim azi. La muzeu mergem încet, vorbim în șoaptă și nu atingem lucrările.', s: { obiecte: [{ k: 'muzeu', e: '🏛️', x: 312, y: 110, m: 110 }, et('mz', 'Privim, nu atingem', 312, 270, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Lângă fiecare lucrare stă o etichetă mică. Pe ea scrie autorul, titlul, anul și tehnica, adică din ce și cum e făcută lucrarea. Iată eticheta unui tablou mare de Nicolae Grigorescu.', s: { obiecte: ETICHETA } },
  { c: 'B', q: { text: 'Ce aflăm de pe eticheta unui tablou din muzeu?', var: ['autorul și titlul', 'prețul biletului', 'ora de închidere'], corect: 'autorul și titlul', bine: 'Corect! Eticheta ne spune cine a făcut lucrarea, cum se numește, când și cum a fost făcută.', rau: 'Pe etichetă scriu autorul, titlul, anul și tehnica lucrării.' } },

  // Pictorii
  { cap: 1, c: 'B', poza: 'arata', t: 'Nicolae Grigorescu a trăit acum mai bine de o sută de ani. De copil a pictat icoane. Apoi a învățat pictura în Franța, unde pictorii lucrau afară, direct în natură.', s: { obiecte: [artist('art', 'Nicolae Grigorescu', '1838–1907'), { k: 'pensula', e: '🎨', x: 312, y: 200, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Întors acasă, a pictat satul românesc: care cu boi, țărănci, ciobănași cu oile. Tablourile lui sunt pline de lumină. Chipul lui apare pe bancnota de zece lei.', s: { obiecte: [artist('art', 'Nicolae Grigorescu', '1838–1907'), ...rand([['car', '🐂', 'car cu boi'], ['taranca', '👩‍🌾', 'țărăncuță'], ['cioban', '🐑', 'ciobănaș']], 170, { m: 80 }), nota('n10', 10, 312, 310, 30)] } },
  { c: 'B', q: { text: 'Ce a pictat des Nicolae Grigorescu?', var: ['satul românesc', 'orașe cu zgârie-nori', 'nave spațiale'], corect: 'satul românesc', bine: 'Bravo! Grigorescu a pictat carele cu boi, țărăncile și ciobănașii din satele noastre.', rau: 'Grigorescu a pictat satul românesc: care cu boi, țărănci și ciobănași.' } },
  { c: 'B', poza: 'arata', t: 'Ștefan Luchian a fost numit pictorul florilor. A pictat anemone, maci și garoafe. Un tablou cu flori într-o vază sau cu fructe pe masă se numește natură statică.', s: { obiecte: [artist('art', 'Ștefan Luchian', '1868–1916'), ...rand([['vaza', '💐', 'flori în vază'], ['maci', '🌺', 'maci'], ['fructe', '🍎', 'fructe pe masă']], 180, { m: 80 }), et('g3', 'Natură statică: flori, fructe', 312, 320, '#fde68a', 22)] } },
  { c: 'B', poza: 'arata', t: 'Luchian a pictat și oameni. Tabloul Safta florăreasa arată o femeie care vindea flori. Un tablou care arată chipul unui om se numește portret.', s: { obiecte: [artist('art', 'Ștefan Luchian', '1868–1916'), { k: 'safta', e: '👩', x: 312, y: 180, m: 110, l: 'Safta florăreasa' }, et('g2', 'Portret: chipul unui om', 312, 320, '#fbcfe8', 22)] } },
  { c: 'B', poza: 'arata', t: 'Spre sfârșitul vieții, Luchian a fost foarte bolnav și abia își mai mișca mâinile. A pictat mai departe, cu răbdare și curaj. Florile lui ne arată bucuria vieții.' },
  { c: 'B', poza: 'arata', t: 'Ion Andreescu a fost profesor de desen la Buzău. A pictat peisaje, adică tablouri cu natură: păduri desfrunzite, câmpuri, ierni cu zăpadă. Tabloul lui Iarna la Barbizon arată un sat acoperit de zăpadă, în culori liniștite.', s: { obiecte: [artist('art', 'Ion Andreescu', '1850–1882'), ...rand([['padure', '🌳', 'pădure'], ['zapada', '❄️', 'zăpadă'], ['sat', '🏡', 'sat']], 180, { m: 80 }), et('g1', 'Peisaj: natura', 312, 320, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Un tablou cu păduri, câmpuri și cer se numește...', var: ['peisaj', 'portret', 'natură statică'], corect: 'peisaj', bine: 'Corect! Peisajul arată natura. Andreescu și Grigorescu au pictat multe peisaje.', rau: 'Portretul arată un om, natura statică arată obiecte sau flori. Tabloul cu natură e un peisaj.' }, s: { obiecte: GENURI } },

  // Brâncuși
  { cap: 2, c: 'B', poza: 'arata', t: 'Constantin Brâncuși s-a născut în satul Hobița, în județul Gorj. De copil a învățat să cioplească lemnul. A plecat la Paris, o bună parte din drum pe jos, și a ajuns unul dintre cei mai mari sculptori ai lumii.', s: { obiecte: [BRANCUSI, { k: 'drum', e: '🚶', x: 200, y: 200, m: 90 }, { k: 'paris', e: '🗼', x: 430, y: 200, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Un sculptor face lucrări cu volum, pe care le poți ocoli și privi din toate părțile. Brâncuși a lucrat în piatră, în lemn și în bronz. Îi plăceau formele simple și netede.', s: { obiecte: [BRANCUSI, ...rand([['piatra', '🪨', 'piatră'], ['lemn', '🪵', 'lemn'], ['bronz', '🥉', 'bronz']], 200, { m: 80 })] } },
  { c: 'B', poza: 'arata', t: 'Sculptura Cumințenia pământului arată o fată așezată, cioplită direct în piatră. Este una dintre cele mai prețuite opere de artă ale țării noastre.', s: { obiecte: [BRANCUSI, { k: 'cum', e: '🗿', x: 312, y: 190, m: 110 }, et('cumL', 'Cumințenia pământului, 1907, piatră', 312, 320, '#e7e5e4', 22)] } },
  { c: 'B', poza: 'arata', t: 'La Târgu Jiu, Brâncuși a făcut un ansamblu de sculpturi în amintirea soldaților căzuți în Primul Război Mondial. Masa tăcerii, Poarta sărutului și Coloana infinitului sunt legate de o stradă lungă, numită Calea Eroilor.', s: { obiecte: [{ k: 'oras', w: 'Târgu Jiu', box: true, bg: '#e0f2fe', c: INCHIS, m: 28, x: 312, y: 50 }, ...TARGU_JIU] } },
  { c: 'B', poza: 'arata', t: 'Masa tăcerii este o masă rotundă de piatră. În jurul ei stau scaune de piatră în formă de clepsidră. Numără-le: două grupe de câte cinci și încă două.', s: { obiecte: [{ k: 'masa', w: 'Masa tăcerii', box: true, bg: '#e7e5e4', c: INCHIS, m: 28, x: 312, y: 70 }, { k: 'scaune', w: '🪑🪑🪑🪑🪑 🪑🪑🪑🪑🪑 🪑🪑', m: 44, x: 312, y: 200 }] } },
  { c: 'B', q: { text: 'Câte scaune are Masa tăcerii?', var: [12, 10, 15], corect: 12, bine: 'Bravo! Zece și încă două fac douăsprezece scaune.', rau: 'Două grupe de câte cinci fac zece, iar cu încă două avem douăsprezece scaune.' } },
  { c: 'B', poza: 'arata', t: 'Coloana infinitului are aproape treizeci de metri. E făcută din aceeași formă, repetată una peste alta. Pare că urcă spre cer fără sfârșit.', s: { obiecte: [{ k: 'col', img: COLOANA, m: 80, h: 250, x: 312, y: 160 }, et('colL', 'Coloana infinitului: aproape 30 m', 312, 340, '#fde68a', 22)] } },

  // Arta populară
  { cap: 3, c: 'B', poza: 'arata', t: 'Arta românească nu e doar în muzee. Meșterii populari fac de sute de ani lucruri frumoase pentru casă: ii cusute, covoare țesute, ouă încondeiate, oale de lut.', s: { obiecte: rand([['ie', '👚', 'ie cusută'], ['covor', '🧶', 'covor țesut'], ['ou', '🥚', 'ou încondeiat'], ['oala', '🏺', 'oală de lut']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'La Horezu, în județul Vâlcea, olarii fac farfurii și ulcele pictate cu un cocoș, cu spirale și cu flori. Ceramica de Horezu e cunoscută și în alte țări.', s: { obiecte: [{ k: 'cocos', e: '🐓', x: 200, y: 150, m: 100 }, { k: 'farfurie', e: '🍽️', x: 424, y: 150, m: 100 }, et('hz', 'Ceramica de Horezu', 312, 290, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Cine face iile cusute, ouăle încondeiate și oalele pictate?', var: ['meșterii populari', 'sculptorii de bronz', 'fotografii'], corect: 'meșterii populari', bine: 'Corect! Meșterii populari păstrează frumusețea satului românesc.', rau: 'Iile, ouăle încondeiate și oalele pictate le fac meșterii populari.' } },
  { c: 'B', poza: 'arata', t: 'Poate și lângă tine trăiește un meșter: un olar, o țesătoare, un cioplitor în lemn. Când îl întâlnești, întreabă-l ce unelte folosește și cât durează o lucrare.', s: { obiecte: coloanaCuv([['m1', 'Ce unelte folosiți?'], ['m2', 'Cât durează o lucrare?'], ['m3', 'Cine v-a învățat meșteșugul?']], 110, { bg: '#e0f2fe', c: INCHIS, m: 24 }, 76) } },

  // Capcane și proiect
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: pictorul și sculptorul nu fac același lucru. Pictorul lucrează cu culori, pe o suprafață plată. Sculptorul face forme cu volum, din piatră, lemn sau metal.', s: { obiecte: [{ k: 'pic', e: '🎨', x: 170, y: 130, m: 100 }, et('picL', 'Pictor: culori, suprafață plată', 170, 270, '#fbcfe8', 20), { k: 'scu', e: '🗿', x: 454, y: 130, m: 100 }, et('scuL', 'Sculptor: volum, piatră, lemn', 454, 270, '#e7e5e4', 20)] } },
  { c: 'B', q: { text: 'Constantin Brâncuși a fost pictor sau sculptor?', var: ['sculptor', 'pictor'], corect: 'sculptor', bine: 'Bravo! Brâncuși a făcut sculpturi cu volum, din piatră, lemn și bronz.', rau: 'Brâncuși a fost sculptor: Coloana infinitului și Masa tăcerii au volum.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să încurci pictorii. Ține minte câte un semn. Grigorescu: satul și carele cu boi. Luchian: florile. Andreescu: peisajele de iarnă.', s: { obiecte: [et('s1', 'Grigorescu: satul, carele cu boi', 312, 100, '#e0f2fe', 24), et('s2', 'Luchian: florile', 312, 190, '#fbcfe8', 24), et('s3', 'Andreescu: peisajele de iarnă', 312, 280, '#bbf7d0', 24)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: o cărticică despre artistul tău preferat. Scrie cum se numește, unde s-a născut și ce a făcut. Apoi desenează o lucrare în felul lui. Paginile le tai cu o foarfecă cu vârf rotund, cu un adult lângă tine.', s: { obiecte: [{ k: 'carte', e: '📘', x: 200, y: 150, m: 100 }, { k: 'foarfeca', e: '✂️', x: 424, y: 150, m: 100 }, et('sig', 'Foarfecă cu vârf rotund, cu un adult lângă tine', 312, 290, '#fde68a', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu fac cărticica despre Brâncuși. Desenez Coloana infinitului, cu aceeași formă repetată până sus!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte acești mari artiști. Când îi vezi într-o carte sau la muzeu, îi vei recunoaște!', s: { obiecte: [], card: { titlu: '⭐ Artiști români', randuri: ['Grigorescu: satul, carele cu boi', 'Luchian: flori, portretul Saftei', 'Andreescu: peisaje de iarnă', 'Brâncuși: sculptor, Târgu Jiu', 'Meșterii populari: ii, oale, covoare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Grigorescu a pictat satul, Luchian florile, Andreescu peisajele de iarnă. Brâncuși a fost sculptor, cu operele de la Târgu Jiu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🐂 Care pictor a pictat care cu boi și ciobănași?', 'Care pictor a pictat care cu boi și ciobănași?', 'Nicolae Grigorescu', ['Ștefan Luchian', 'Ion Andreescu']),
    b('Constantin Brâncuși a fost...', null, 'sculptor', ['pictor', 'fotograf']),
    b('Coloana infinitului se află în orașul...', null, 'Târgu Jiu', ['Sibiu', 'Constanța']),
    // mediu
    e('Un tablou cu flori într-o vază se numește...', null, 'natură statică', ['portret', 'peisaj'], 'Natura statică arată obiecte așezate: flori, fructe, vase.'),
    e('Tabloul Safta florăreasa de Ștefan Luchian este un...', null, 'portret', ['peisaj', 'natură statică'], 'Portretul arată chipul unui om.'),
    e('🪑 Câte scaune are Masa tăcerii?', 'Câte scaune are Masa tăcerii?', 12, [10, 15], 'Două grupe de câte cinci și încă două scaune.'),
    // de gândire
    e('Farfuriile pictate cu un cocoș sunt ceramica de la...', null, 'Horezu', ['Târgu Jiu', 'Barbizon'], 'Olarii din Horezu, județul Vâlcea, pictează cocoși, spirale și flori.'),
    e('Ion Andreescu a fost profesor de desen în orașul...', null, 'Buzău', ['Hobița', 'Horezu'], 'Andreescu a predat desenul la Buzău și a pictat peisaje.'),
  ];
}
