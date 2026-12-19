// Educație fizică, clasa a III-a: Călirea organismului pas cu pas (băi de aer, spălarea cu apă răcoroasă și frecția,
// soarele dimineața), semnalele corpului când ne oprim și echiparea în straturi după vreme. Profesor: Iepu.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-calirea-organismului', titlu: 'Călirea organismului și echiparea după vreme', icon: '🌦️', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-calirea-organismului'] };
export const CAPITOLE = ['Pornim', 'Călirea pas cu pas', 'Semnalele corpului', 'Îmbrăcați după vreme', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PRIETENI = rand([['aer', '🌬️', 'aerul'], ['apa', '💧', 'apa'], ['soare', '☀️', 'soarele']], 110, { m: 80 });
const pasi = (n) => coloanaCuv([['p1', 'puțin la început'], ['p2', 'în fiecare zi'], ['p3', 'tot mai mult, treptat']].slice(0, n), 240, { m: 22, bg: '#bbf7d0' }, 56);
const SEMNE = rand([['s1', '🥶', 'tremurăm'], ['s2', '👄', 'buze vinete'], ['s3', '🤒', 'febră, tuse']], 130, { m: 80 });
const STRATURI = [
  et('st3', 'deasupra: oprește vântul și ploaia', 312, 110, '#bfdbfe', 22),
  et('st2', 'mijloc: ține de cald', 312, 200, '#fde68a', 22),
  et('st1', 'lângă piele: ia transpirația', 312, 290, '#bbf7d0', 22),
];
const VREMEA = [
  ...rand([['v1', '❄️', 'iarna'], ['v2', '☀️', 'vara'], ['v3', '🌧️', 'ploaie']], 90, { m: 70 }),
  et('v1t', 'căciulă, mănuși', 156, 220, '#ffffff', 20),
  et('v2t', 'haine deschise, șapcă', 312, 290, '#ffffff', 20),
  et('v3t', 'geacă impermeabilă', 468, 220, '#ffffff', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut i-ai cunoscut pe cei trei prieteni ai călirii: aerul, apa și soarele. Azi aflăm cum ne călim pas cu pas și cum ne îmbrăcăm după vreme, ca să facem sport afară în orice anotimp.', s: { obiecte: PRIETENI } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Călirea înseamnă să obișnuim corpul, încet, cu frigul și cu căldura. Începem cu puțin, o facem în fiecare zi și apoi creștem treptat. Un corp călit se apără mai bine de răceli.', s: { obiecte: [...PRIETENI, ...pasi(3)] } },
  { c: 'B', poza: 'arata', t: 'Cu aerul: ne jucăm afară în fiecare zi, și toamna, și iarna. Vara facem băi de aer: stăm în tricou și pantaloni scurți, la umbră, câteva minute, apoi tot mai mult.', s: { obiecte: [{ ...PRIETENI[0], lumina: true }, PRIETENI[1], PRIETENI[2], ...pasi(3)] } },
  { c: 'B', poza: 'arata', t: 'Cu apa: dimineața ne spălăm pe față, pe gât și pe brațe cu apă răcoroasă. Apoi ne frecăm cu prosopul până când pielea se înroșește ușor. Asta se numește frecție.', s: { obiecte: [PRIETENI[0], { ...PRIETENI[1], lumina: true }, PRIETENI[2], ...pasi(3)] } },
  { c: 'B', poza: 'arata', t: 'Cu soarele: vara ieșim dimineața sau după-amiaza târziu, câteva minute în plus în fiecare zi. La prânz stăm la umbră, cu pălărie și cremă de protecție.', s: { obiecte: [PRIETENI[0], PRIETENI[1], { ...PRIETENI[2], lumina: true }, ...pasi(3)] } },
  { c: 'C', poza: 'gandeste', t: 'Și vara pot să merg desculț pe iarbă?' },
  { c: 'B', poza: 'bucuros', t: 'Da, pe iarba curată din curte sau din parc, când e cald. E și un exercițiu bun pentru tălpi. Doar privește atent pe unde calci, să nu fie cioburi sau țepi.' },
  { c: 'B', q: { text: 'Cum se face corect călirea?', var: ['treptat, în fiecare zi', 'tot deodată', 'doar vara'], corect: 'treptat, în fiecare zi', bine: 'Corect! Puțin câte puțin, dar în fiecare zi.', rau: 'Călirea se face treptat și în fiecare zi, nu tot deodată și nu doar vara.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În timpul călirii ascultăm corpul. Dacă începem să tremurăm sau buzele se învinețesc, ne oprim imediat, ne îmbrăcăm și ne încălzim.', s: { obiecte: SEMNE.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Iar dacă avem febră, tuse sau nasul înfundat, facem pauză de la călire. Ne vindecăm întâi, apoi o luăm de la capăt, ușor.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Ai început să tremuri la o baie de aer. Ce faci?', var: ['mă îmbrac și mă încălzesc', 'mai stau o oră', 'fac un duș rece'], corect: 'mă îmbrac și mă încălzesc', bine: 'Bravo! Tremuratul e semnalul că ajunge pentru azi.', rau: 'Când tremurăm, corpul ne spune să ne oprim. Ne îmbrăcăm și ne încălzim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru sport afară, pe vreme rece, ne îmbrăcăm în straturi, ca o ceapă. Stratul de lângă piele ia transpirația, cel din mijloc ține de cald, iar cel de deasupra oprește vântul și ploaia.', s: { obiecte: [{ k: 'ceapa', e: '🧅', m: 50, x: 560, y: 360 }, ...STRATURI] } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu pun direct o geacă foarte groasă?' },
  { c: 'B', poza: 'arata', t: 'Pentru că alergând ne încălzim repede și transpirăm. Cu straturi, scoatem unul când ne e cald și îl punem la loc când ne oprim. Cu o singură geacă groasă, ori ne e prea cald, ori ne e frig fără ea.' },
  { c: 'B', q: { text: 'Ce strat oprește vântul și ploaia?', var: ['stratul de deasupra', 'stratul de lângă piele', 'stratul din mijloc'], corect: 'stratul de deasupra', bine: 'Corect! Stratul de deasupra ne apără de vânt și de ploaie.', rau: 'Vântul și ploaia sunt oprite de stratul de deasupra. Cel de lângă piele ia transpirația.' }, s: { obiecte: STRATURI } },
  { c: 'B', poza: 'arata', t: 'Iarna nu uităm căciula și mănușile, pentru că pe cap și pe mâini pierdem repede căldura. Vara alegem haine subțiri, de culori deschise, și o șapcă. Pe ploaie, o geacă impermeabilă.', s: { obiecte: VREMEA } },
  { c: 'B', poza: 'arata', t: 'Și un secret de sportiv: după efortul de afară, pe frig, nu stăm transpirați în vânt. Punem la loc stratul scos și intrăm repede la căldură.' },
  { c: 'B', q: { text: 'E iarnă și ieșim la săniuș. Ce nu uităm?', var: ['căciula și mănușile', 'șapca de soare', 'sandalele'], corect: 'căciula și mănușile', bine: 'Bravo! Capul și mâinile trebuie ținute la cald.', rau: 'Iarna pierdem repede căldura prin cap și mâini. Luăm căciula și mănușile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: ne călim treptat, ascultăm semnalele corpului și ne îmbrăcăm în straturi, după vreme.', s: { obiecte: [], card: { titlu: '⭐ Călirea și echiparea', randuri: ['Călirea: cu aer, apă și soare, treptat și în fiecare zi', 'Ne oprim când tremurăm; pauză când suntem bolnavi', 'Pe frig: îmbrăcați în straturi, ca o ceapă', 'Iarna: căciulă și mănuși. Vara: haine deschise și șapcă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne călim treptat, în fiecare zi, cu aer, apă și soare. Ne oprim când tremurăm și facem pauză când suntem bolnavi. Pe frig ne îmbrăcăm în straturi, iar vara purtăm haine deschise la culoare.' });
  return [
    e('Cum se numește frecarea pielii cu prosopul după spălare?', null, 'frecție', ['baie de aer', 'încălzire']),
    e('Ai febră. Ce faci cu călirea?', null, 'fac pauză', ['continui', 'fac duș rece']),
    e('Stratul de lângă piele...', null, 'ia transpirația', ['oprește ploaia', 'e cel mai gros']),
    e('☀️ Vara, la soare, purtăm haine de culori...', 'Vara, la soare, purtăm haine de ce culori?', 'deschise', ['închise', 'negre']),
    e('Ai alergat afară, pe frig, și ai transpirat. Ce faci?', null, 'mă îmbrac și intru', ['stau în vânt', 'mă descalț']),
    e('Pentru băile de aer, la început stăm...', null, 'câteva minute', ['toată ziua', 'o oră']),
  ];
}
