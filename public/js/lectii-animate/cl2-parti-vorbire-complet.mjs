// Limba română, introducere în părțile de vorbire (varianta Completă): cuvinte care denumesc ființe, lucruri și
// fenomene (cine este? pentru oameni, ce este? pentru animale, plante, lucruri), numele scrise cu literă mare;
// însușiri (culoare, formă, mărime, gust, fire), întrebarea ce fel de?, însușirea potrivită cu cuvântul
// (o minge roșie, două mingi roșii); acțiuni (ce face? ce fac?), acum, ieri sau mâine; capcane: cuvintele rude din
// familii diferite (cântec, cântă; dulce, dulceață), cuvintele mici care leagă (și, pe, la); aplicăm: propoziția
// care crește. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-parti-vorbire-complet', baza: 'cl2-parti-vorbire', titlu: 'Obiecte, însușiri și acțiuni', icon: '🏷️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/' };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const CUL = { obiect: '#bfdbfe', insusire: '#fde68a', actiune: '#bbf7d0' };
const familii = (lumina) => [['obiect', 'Ce este?'], ['insusire', 'Cum este?'], ['actiune', 'Ce face?']].map(([k, w], i) => ({ k: `f${k}`, w, box: true, bg: CUL[k], m: 26, x: 130 + i * 182, y: 50, lumina: lumina === k }));
// propoziția, cu fiecare cuvânt colorat după familia lui (fără culoare: cuvintele mici care leagă)
const prop = (p, cuvinte, y = 260, m = 28) => {
  const l = cuvinte.map(([w]) => w.length * m * 0.6 + 30), tot = l.reduce((a, b) => a + b, 0) + 14 * (cuvinte.length - 1);
  let x = 312 - tot / 2;
  return cuvinte.map(([w, f], i) => { const o = { k: `${p}${i}`, w, box: true, m, bg: f ? CUL[f] : '#ffffff', x: Math.round(x + l[i] / 2), y }; x += l[i] + 14; return o; });
};
// aceeași propoziție, încă necolorată
const alb = (cuvinte) => cuvinte.map(([w]) => [w, null]);
const FETITA = [['Fetița', 'obiect'], ['harnică', 'insusire'], ['udă', 'actiune'], ['florile.', 'obiect']];
const rand3 = (items, y, alt = {}) => items.map(([k, e, l], i) => ({ k, e, l, x: 130 + i * 182, y, m: 70, ...alt }));

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne întâlnim din nou cu cele trei familii de cuvinte. Le cunoaștem mai bine și învățăm să le găsim în orice propoziție.' },
  { c: 'C', poza: 'gandeste', t: 'Țin minte întrebările: ce este, cum este, ce face. Ce mai e nou?', s: { obiecte: familii() } },
  { c: 'B', poza: 'arata', t: 'Destule lucruri! Uite o propoziție: Fetița harnică udă florile. Fiecare cuvânt are rolul lui, ca jucătorii dintr-o echipă.', s: { obiecte: [...familii(), ...prop('p', alb(FETITA))] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima familie denumește ființe și lucruri. Pentru oameni întrebăm: cine este? Mama, bunicul. Pentru animale, plante și lucruri întrebăm: ce este? Pisica, floarea, scaunul.', s: { obiecte: [...familii('obiect'), ...rand3([['o1', '👩', 'mama'], ['o2', '🐈', 'pisica'], ['o3', '🌷', 'floarea']], 150), ...rand3([['o4', '👴', 'bunicul'], ['o5', '🌳', 'copacul'], ['o6', '🪑', 'scaunul']], 290)] } },
  { c: 'B', poza: 'arata', t: 'Tot aici intră fenomenele naturii: ploaia, vântul, zăpada. Și ele răspund la întrebarea ce este?', s: { obiecte: [...familii('obiect'), ...rand3([['o1', '🌧️', 'ploaia'], ['o2', '🌬️', 'vântul'], ['o3', '❄️', 'zăpada']], 200)] } },
  { c: 'B', poza: 'arata', t: 'Numele de persoane, de animale și de orașe fac și ele parte din prima familie. Le scriem mereu cu literă mare: Ana, Grivei, Iași.', s: { obiecte: [...familii('obiect'), ...rand3([['o1', '👧', 'o fetiță'], ['o2', '🐕', 'un câine'], ['o3', '🏙️', 'un oraș']], 150), ...prop('n', [['Ana', 'obiect'], ['Grivei', 'obiect'], ['Iași', 'obiect']], 300, 32)] } },
  { c: 'B', q: { text: 'Care cuvânt denumește o ființă?', rostit: null, var: ['bunicul', 'verde', 'citește'], corect: 'bunicul', bine: 'Bravo! Cine este? Bunicul. Verde este o însușire, iar citește este o acțiune.', rau: 'Întrebăm: cine este? Bunicul. Verde arată cum este ceva, iar citește arată ce face cineva.' } },
  { c: 'B', poza: 'arata', t: 'A doua familie arată însușiri, adică cum este ceva. Însușirea poate fi culoarea, forma, mărimea sau gustul: o minge roșie, rotundă și mare. O cireașă dulce.', s: { obiecte: [...familii('insusire'), { k: 'o1', e: '🔴', x: 160, y: 160, m: 80 }, { k: 'o2', e: '🍒', x: 464, y: 160, m: 80 }, ...prop('i', [['roșie', 'insusire'], ['rotundă', 'insusire'], ['mare', 'insusire'], ['dulce', 'insusire']], 300)] } },
  { c: 'B', poza: 'arata', t: 'Pentru însușiri mai putem întreba: ce fel de? Ce fel de copil? Un copil vesel, bun, harnic. Și oamenii au însușiri, nu doar lucrurile!', s: { obiecte: [...familii('insusire'), { k: 'o1', e: '🧒', x: 312, y: 150, m: 90 }, ...prop('i', [['vesel', 'insusire'], ['bun', 'insusire'], ['harnic', 'insusire']], 300)] } },
  { c: 'B', poza: 'arata', t: 'Însușirea se potrivește cu cuvântul pe care îl însoțește. O minge roșie. Două mingi roșii. Un balon roșu.', s: { obiecte: [...familii('insusire'), { k: 'o1', w: 'o minge roșie', box: true, bg: CUL.insusire, m: 26, x: 312, y: 150 }, { k: 'o2', w: 'două mingi roșii', box: true, bg: CUL.insusire, m: 26, x: 312, y: 230 }, { k: 'o3', w: 'un balon roșu', box: true, bg: CUL.insusire, m: 26, x: 312, y: 310 }] } },
  { c: 'B', q: { text: 'Ce fel de ceai? Alege însușirea.', rostit: null, var: ['fierbinte', 'cana', 'bea'], corect: 'fierbinte', bine: 'Corect! Ce fel de ceai? Un ceai fierbinte. Cana este un lucru, iar bea este o acțiune.', rau: 'Întrebăm: ce fel de ceai? Un ceai fierbinte. Aceasta este însușirea.' }, s: { obiecte: [...familii('insusire'), { k: 'o1', e: '🍵', x: 312, y: 200, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'A treia familie arată acțiuni, adică ce face cineva. Pentru unul întrebăm: ce face? Copilul citește. Pentru mai mulți întrebăm: ce fac? Copiii citesc.', s: { obiecte: [...familii('actiune'), { k: 'o1', e: '📖', x: 312, y: 140, m: 80 }, ...prop('a', [['Copilul', 'obiect'], ['citește.', 'actiune']], 240), ...prop('b', [['Copiii', 'obiect'], ['citesc.', 'actiune']], 320)] } },
  { c: 'B', poza: 'arata', t: 'Acțiunea se poate petrece acum, ieri sau mâine. Azi cânt. Ieri am cântat. Mâine voi cânta. Toate sunt acțiuni!', s: { obiecte: [...familii('actiune'), { k: 'o1', w: 'ieri: am cântat', box: true, bg: CUL.actiune, m: 26, x: 312, y: 150 }, { k: 'o2', w: 'azi: cânt', box: true, bg: CUL.actiune, m: 26, x: 312, y: 230 }, { k: 'o3', w: 'mâine: voi cânta', box: true, bg: CUL.actiune, m: 26, x: 312, y: 310 }] } },
  { c: 'B', q: { text: '„Ieri am desenat o casă.” Ce arată acțiunea?', rostit: 'Ieri am desenat o casă. Ce cuvinte arată acțiunea?', var: ['am desenat', 'ieri', 'casă'], corect: 'am desenat', bine: 'Bravo! Ce am făcut ieri? Am desenat. Acțiunea s-a petrecut în trecut.', rau: 'Întrebăm: ce am făcut? Am desenat. Ieri ne spune doar când, iar casa este un lucru.' }, s: { obiecte: [...familii('actiune'), ...prop('d', alb([['Ieri'], ['am'], ['desenat'], ['o'], ['casă.']]), 220)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Ne întoarcem la propoziția de la început: Fetița harnică udă florile. Spune tu ce arată fiecare cuvânt.', s: { obiecte: [...familii(), ...prop('p', alb(FETITA))] } },
  { c: 'C', poza: 'gandeste', t: 'Fetița: cine este? O ființă. Udă: ce face? O acțiune. Iar harnică tot o acțiune, pentru că fetița muncește!' },
  { c: 'B', poza: 'arata', t: 'Bine pentru fetița și udă! Dar harnică nu spune ce face fetița, ci cum este. Ce fel de fetiță? O fetiță harnică. Deci harnică este o însușire.', s: { obiecte: [...familii('insusire'), ...prop('p', FETITA).map((o, i) => (i === 1 ? { ...o, lumina: true } : o))] } },
  { c: 'B', q: { text: 'Ce arată cuvântul „florile”?', rostit: 'Ce arată cuvântul florile?', var: ['ființe sau lucruri', 'o însușire', 'o acțiune'], corect: 'ființe sau lucruri', bine: 'Corect! Ce udă fetița? Florile. Plantele fac parte din prima familie.', rau: 'Întrebăm: ce sunt? Florile. Plantele fac parte din prima familie, ca ființele și lucrurile.' } },
  { c: 'C', poza: 'bucuros', t: 'Acum fac și eu una: Vântul rece suflă. Vântul: ce este? Rece: cum este? Suflă: ce face?', s: { obiecte: [...familii(), ...prop('c', [['Vântul', 'obiect'], ['rece', 'insusire'], ['suflă.', 'actiune']])] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cuvintele rude din familii diferite. Cântecul este un lucru, răspunde la întrebarea ce este? Cântă este o acțiune, răspunde la întrebarea ce face? Seamănă, dar nu sunt în aceeași familie.', s: { obiecte: [...familii(), { k: 'r1', e: '🎵', x: 312, y: 150, m: 80 }, { k: 'r2', w: 'cântecul', box: true, bg: CUL.obiect, m: 30, x: 180, y: 280 }, { k: 'r3', w: 'cântă', box: true, bg: CUL.actiune, m: 30, x: 444, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'La fel la dulce și dulceață. Dulce arată cum este ceva: un măr dulce. Dulceața este un lucru, pe care îl punem pe pâine.', s: { obiecte: [...familii(), { k: 'r1', e: '🍯', x: 312, y: 150, m: 80 }, { k: 'r2', w: 'dulce', box: true, bg: CUL.insusire, m: 30, x: 180, y: 280 }, { k: 'r3', w: 'dulceața', box: true, bg: CUL.obiect, m: 30, x: 444, y: 280 }] } },
  { c: 'B', q: { text: 'Ce arată cuvântul „desen”?', rostit: 'Ce arată cuvântul desen?', var: ['ființă sau lucru', 'o însușire', 'o acțiune'], corect: 'ființă sau lucru', bine: 'Corect! Ce este? Un desen. Este un lucru. Acțiunea ar fi: desenează.', rau: 'Întrebăm: ce este? Un desen. Este un lucru, chiar dacă seamănă cu acțiunea desenează.' }, s: { obiecte: [...familii(), { k: 'r1', e: '🖼️', x: 312, y: 190, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvintele mici, ca și, pe, la, un, o. Ele leagă celelalte cuvinte, dar nu fac parte din cele trei familii. Nu le colorăm.', s: { obiecte: [...familii(), ...prop('m', [['Mama', 'obiect'], ['și', null], ['Ana', 'obiect'], ['merg', 'actiune'], ['la', null], ['piață.', 'obiect']], 230, 24)] } },
  { c: 'B', q: { text: '„Cartea stă pe masa rotundă.” Care cuvânt nu este din cele trei familii?', rostit: 'Cartea stă pe masa rotundă. Care cuvânt nu este din cele trei familii?', var: ['pe', 'masa', 'rotundă', 'stă'], corect: 'pe', bine: 'Bravo! Pe este un cuvânt mic, care leagă. Masa este un lucru, rotundă o însușire, iar stă o acțiune.', rau: 'Cuvântul mic pe doar leagă cuvintele. Masa este un lucru, rotundă este o însușire, iar stă este o acțiune.' }, s: { obiecte: [...familii(), ...prop('m', alb([['Cartea'], ['stă'], ['pe'], ['masa'], ['rotundă.']]), 230, 26)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem o propoziție să crească. Începem cu două cuvinte: Iepurașul fuge. Aflăm cine face ceva și ce face.', s: { obiecte: [...familii(), { k: 'ie', e: '🐇', x: 312, y: 140, m: 90 }, ...prop('g', [['Iepurașul', 'obiect'], ['fuge.', 'actiune']], 290)] } },
  { c: 'B', poza: 'arata', t: 'Adăugăm însușiri: Iepurașul alb și pufos fuge. Apoi spunem și pe unde: Iepurașul alb și pufos fuge prin iarbă. Acum vedem totul ca într-un desen!', s: { obiecte: [...familii(), { k: 'ie', e: '🐇', x: 312, y: 140, m: 90 }, ...prop('g', [['Iepurașul', 'obiect'], ['alb', 'insusire'], ['și', null], ['pufos', 'insusire']], 260, 26), ...prop('h', [['fuge', 'actiune'], ['prin', null], ['iarbă.', 'obiect']], 335, 26)] } },
  { c: 'B', q: { text: 'Ce însușire se potrivește? Soarele … strălucește.', rostit: 'Ce însușire se potrivește? Soarele, ceva, strălucește.', var: ['cald', 'aleargă', 'norul'], corect: 'cald', bine: 'Corect! Soarele cald strălucește. Cald ne spune cum este soarele.', rau: 'Căutăm o însușire: cum este soarele? Cald. Aleargă este o acțiune, iar norul este un lucru.' }, s: { obiecte: [...familii('insusire'), { k: 'ie', e: '☀️', x: 312, y: 140, m: 90 }, ...prop('g', [['Soarele', 'obiect'], ['…', 'insusire'], ['strălucește.', 'actiune']], 290)] } },
  { c: 'B', q: { text: '„Bunica coace plăcinte gustoase.” Câte acțiuni sunt?', rostit: 'Bunica coace plăcinte gustoase. Câte acțiuni sunt?', var: ['una', 'două', 'trei'], corect: 'una', bine: 'Bravo! O singură acțiune: coace. Bunica este o ființă, plăcinte sunt lucruri, iar gustoase este o însușire.', rau: 'Ce face bunica? Coace. Este singura acțiune. Gustoase arată cum sunt plăcintele.' }, s: { obiecte: [...familii('actiune'), { k: 'ie', e: '🥧', x: 312, y: 140, m: 90 }, ...prop('g', alb([['Bunica'], ['coace'], ['plăcinte'], ['gustoase.']]), 290, 24)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele trei familii de cuvinte și întrebările lor.', s: { obiecte: [], card: { titlu: '⭐ Trei familii de cuvinte', randuri: ['Cine este? Ce este? Ființe, lucruri, fenomene: mama, masa, ploaia.', 'Numele le scriem cu literă mare: Ana, Grivei, Iași.', 'Cum este? Ce fel de? Însușiri: roșie, dulce, harnic.', 'Ce face? Ce fac? Acțiuni, acum, ieri sau mâine: cântă, a cântat.', 'Cuvintele mici, ca și, pe, la, doar leagă celelalte cuvinte.'] } } },
  FINAL,
];

export function exercitii() {
  const V = ['ființă sau lucru', 'însușire', 'acțiune'];
  const a = (cuv, corect) => ({ q: `„${cuv}” arată…`, rostit: `Ce arată cuvântul ${cuv}?`, var: [corect, ...V.filter((v) => v !== corect)], corect, ajutor: 'Întreabă: ce este? cum este? ce face?', nivel: 'baza' });
  const e = (q, rostit, corect, alte, ajutor) => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    a('pădure', 'ființă sau lucru'),
    a('zboară', 'acțiune'),
    a('acru', 'însușire'),
    // mediu
    e('Alege însușirea potrivită: o rochie …', 'Alege însușirea potrivită: o rochie, ceva.', 'albastră', ['albastru', 'albastre'], 'Însușirea se potrivește cu cuvântul: o rochie, deci albastră.'),
    e('„cântec” arată…', 'Ce arată cuvântul cântec?', 'ființă sau lucru', ['însușire', 'acțiune'], 'Ce este? Un cântec. Acțiunea ar fi cântă.'),
    e('„Copiii veseli au plantat un pom.” Ce arată acțiunea?', 'Copiii veseli au plantat un pom. Ce cuvinte arată acțiunea?', 'au plantat', ['veseli', 'pom'], 'Întreabă: ce au făcut copiii?'),
    // de gândire
    e('„Ursul doarme în peșteră.” Care cuvânt nu e din cele trei familii?', 'Ursul doarme în peșteră. Care cuvânt nu este din cele trei familii?', 'în', ['ursul', 'doarme', 'peșteră'], 'Cuvintele mici doar leagă celelalte cuvinte.'),
    e('„Pisica mică și pufoasă bea lapte cald.” Câte însușiri sunt?', 'Pisica mică și pufoasă bea lapte cald. Câte însușiri sunt?', 'trei', ['două', 'una'], 'Caută cuvintele care spun cum este ceva: cum este pisica, cum este laptele.'),
  ];
}
