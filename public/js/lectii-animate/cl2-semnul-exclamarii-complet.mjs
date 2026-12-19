// Comunicare în limba română, clasa a II-a (varianta Completă): semnul exclamării – unul dintre cele trei semne de
// punctuație de la sfârșitul propoziției (Plouă. Plouă? Plouă!); când îl punem: bucurie, mirare, admirație, teamă,
// durere, un îndemn, urări (La mulți ani! Poftă bună!), cuvinte ca Bravo! Au! Ura!; cum îl scriem: lipit de ultimul
// cuvânt, unul singur, apoi literă mare (Au! M-a înțepat o albină.); capcane: ce și cât în întrebări, îndemn sau
// întrebare (Vino! / Vii?), nu îl punem peste tot; aplicăm: o felicitare pentru bunica.
// Varianta De bază: cl2-semnul-exclamarii. Texte originale. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-semnul-exclamarii-complet', baza: 'cl2-semnul-exclamarii', titlu: 'Semnul exclamării', icon: '❗', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-semnul-exclamarii'] };
export const CAPITOLE = ['Pornim', 'Când îl punem', 'Cum îl scriem', 'Capcane', 'Aplicăm', 'Regula'];

const GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca', ALBASTRU = '#bfdbfe';
const card = (k, w, x, y, m = 28, alt = {}) => ({ k, w, box: true, m, x, y, ...alt });
const emo = (k, e, x = 312, y = 80, m = 70) => ({ k, e, x, y, m });
const SEMNE = [
  card('sp', '.', 160, 110, 70, { bg: ALBASTRU, l: 'punctul' }),
  card('si', '?', 312, 110, 70, { bg: GALBEN, l: 'semnul întrebării' }),
  card('semn', '!', 464, 110, 70, { bg: ROSU, l: 'semnul exclamării' }),
];
const prop = (e, w, alt = {}) => [emo('pe', e, 312, 100, 90), card('pw', w, 312, 260, 30, alt)];
const doua = (e, a, b, alta = {}, altb = {}) => [emo('pe', e, 312, 75, 70), card('pw', a, 312, 195, 28, alta), card('pw2', b, 312, 290, 28, altb)];
// felicitarea Ioanei, întâi fără semnele de la sfârșit
const rand = (k, w, y, alt = {}) => ({ k, w, m: 22, c: '#fff', x: 312, y, ...alt });
const FELICITARE = [
  { k: 'fe', e: '🎂💐', x: 312, y: 38, m: 40 },
  rand('f0', 'Dragă bunico,', 95),
  rand('f1', 'La mulți ani _', 145),
  rand('f2', 'Să fii sănătoasă și veselă _', 195),
  rand('f3', 'Când vii la noi _', 245),
  rand('f4', 'Abia aștept să ne vedem _', 295),
  rand('f5', 'Ioana', 350, { c: GALBEN }),
];
const COMPLETA = cu(cu(cu(cu(FELICITARE, 'f1', { w: 'La mulți ani!' }), 'f2', { w: 'Să fii sănătoasă și veselă!' }), 'f3', { w: 'Când vii la noi?' }), 'f4', { w: 'Abia aștept să ne vedem!' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi ne împrietenim pe larg cu semnul exclamării. Aflăm când îl punem, cum îl scriem și cum citim propoziția care îl are.', s: { obiecte: [card('semn', '!', 312, 150, 110, { bg: ROSU })] } },
  { c: 'C', poza: 'gandeste', t: 'Îl știu! E o liniuță în picioare, cu un punct dedesubt.' },
  { c: 'B', poza: 'arata', t: 'Așa e! Punctul, semnul întrebării și semnul exclamării sunt semne de punctuație. Ele stau la sfârșitul propoziției și ne arată cum s-o citim.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Ascultă aceeași propoziție de trei ori. Plouă. Plouă? Plouă! Prima spune ceva liniștit. A doua întreabă. A treia arată că ne mirăm.', s: { obiecte: [...SEMNE, card('p1', 'Plouă.', 160, 270, 32), card('p2', 'Plouă?', 312, 270, 32), card('p3', 'Plouă!', 464, 270, 32, { lumina: true })] } },

  // Când îl punem
  { cap: 1, c: 'B', poza: 'arata', t: 'Punem semnul exclamării când spunem ceva cu emoție. De bucurie: Ura, a venit vacanța! De mirare: Ce munte înalt!', s: { obiecte: doua('🎉⛰️', 'Ura, a venit vacanța!', 'Ce munte înalt!') } },
  { c: 'B', poza: 'arata', t: 'Îl punem și când ne place foarte mult ceva. Asta se numește admirație: Ce desen frumos ai făcut! Și când ne e frică sau ne doare: Vai, un șarpe! Au, m-am lovit!', s: { obiecte: [emo('pe', '🖼️🐍', 312, 65, 60), card('pw', 'Ce desen frumos ai făcut!', 312, 165, 28), card('pw2', 'Vai, un șarpe!', 312, 245, 28), card('pw3', 'Au, m-am lovit!', 312, 325, 28)] } },
  { c: 'B', q: { text: 'Ce arată propoziția? Ce flori frumoase are bunica!', rostit: 'Ascultă: Ce flori frumoase are bunica! Ce arată această propoziție?', var: ['admirație', 'teamă', 'o întrebare'], corect: 'admirație', bine: 'Bravo! Ne plac mult florile bunicii. Admirația se scrie cu semnul exclamării.', rau: 'Nu întrebăm nimic și nu ne e frică. Ne plac mult florile, deci este admirație.' }, s: { obiecte: prop('👵🌷', 'Ce flori frumoase are bunica!') } },
  { c: 'B', poza: 'arata', t: 'Îl punem și când îi cerem cuiva să facă ceva. Asta este un îndemn: Vino repede! Închide fereastra! Hai la joacă!', s: { obiecte: [emo('pe', '🏃', 312, 80, 70), card('i1', 'Vino repede!', 170, 200, 28), card('i2', 'Închide fereastra!', 440, 200, 28), card('i3', 'Hai la joacă!', 312, 300, 28)] } },
  { c: 'B', poza: 'bucuros', t: 'Și la urări: La mulți ani! Poftă bună! Drum bun! Sărbători fericite! Iar uneori, un singur cuvânt arată ce simțim: Bravo! Ura! Ajutor!', s: { obiecte: [card('u1', 'La mulți ani!', 170, 80, 26, { bg: GALBEN }), card('u2', 'Poftă bună!', 454, 80, 26, { bg: GALBEN }), card('u3', 'Drum bun!', 170, 165, 26, { bg: GALBEN }), card('u4', 'Sărbători fericite!', 454, 165, 26, { bg: GALBEN }), card('b1', 'Bravo!', 150, 290, 30), card('b2', 'Ura!', 312, 290, 30), card('b3', 'Ajutor!', 474, 290, 30)] } },
  { c: 'B', q: { text: 'Ce semn punem? Poftă bună_', rostit: 'Ce semn punem la sfârșit: poftă bună', var: ['punct', 'semnul exclamării', 'semnul întrebării'], corect: 'semnul exclamării', bine: 'Corect! Este o urare, iar urările le scriem cu semnul exclamării.', rau: 'Poftă bună este o urare. După urări punem semnul exclamării.' }, s: { obiecte: prop('🍝', 'Poftă bună _') } },

  // Cum îl scriem
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, cum îl scriem. Semnul exclamării se lipește de ultimul cuvânt, fără spațiu înainte, la fel ca punctul.', s: { obiecte: prop('🐝', 'Au! M-a înțepat o albină.') } },
  { c: 'B', poza: 'arata', t: 'Uite: Au! M-a înțepat o albină. Cuvântul au stă singur, cu semnul exclamării după el. Apoi începe o propoziție nouă, cu literă mare.', s: { obiecte: [emo('pe', '🐝', 312, 100, 90), card('a1', 'Au!', 170, 260, 30, { bg: ROSU }), card('a2', 'M-a înțepat o albină.', 410, 260, 30, { bg: GALBEN, lumina: true })] } },
  { c: 'C', poza: 'gandeste', t: 'Încerc și eu. Ce zăpadă mare. Am pus punct la sfârșit.', s: { obiecte: [emo('pe', '☃️', 312, 100, 90), card('pw', 'Ce zăpadă mare.', 312, 260, 30)] } },
  { c: 'B', poza: 'arata', t: 'Aproape! Aici ne mirăm cât de mare e zăpada, deci punem semnul exclamării: Ce zăpadă mare! Punctul este pentru ce spunem liniștit: A nins azi-noapte.', s: { obiecte: doua('☃️', 'Ce zăpadă mare.', 'Ce zăpadă mare!', { bg: ROSU, tai: true }, { bg: VERDE }).concat([card('pw3', 'A nins azi-noapte.', 312, 370, 22, { bg: ALBASTRU })]) } },
  { c: 'B', poza: 'arata', t: 'Când citim, vocea e mai puternică și plină de emoție. Dar nu țipăm! Și scriem un singur semn al exclamării, nu trei.', s: { obiecte: doua('📢', 'Ura!!!', 'Ura!', { bg: ROSU, tai: true }, { bg: VERDE }) } },
  { c: 'B', q: { text: 'Care propoziție este scrisă corect?', rostit: null, var: ['Vai! am pierdut cheia.', 'Vai! Am pierdut cheia.', 'Vai!!! Am pierdut cheia.'], corect: 'Vai! Am pierdut cheia.', bine: 'Bravo! Un singur semn al exclamării, iar după el, literă mare.', rau: 'Punem un singur semn al exclamării. După el, propoziția nouă începe cu literă mare: Vai! Am pierdut cheia.' }, s: { obiecte: [emo('pe', '🔑', 312, 160, 120)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o propoziție care începe cu ce sau cât poate fi și o întrebare. Cât costă mingea? Aici aștept un răspuns. Cât de frumos cânți! Aici mă minunez.', s: { obiecte: doua('⚽🎤', 'Cât costă mingea?', 'Cât de frumos cânți!', { bg: GALBEN }, { bg: ROSU }) } },
  { c: 'B', q: { text: 'Ce semn punem? Cât este ceasul_', rostit: 'Ce semn punem la sfârșitul propoziției: cât este ceasul', var: ['semnul exclamării', 'semnul întrebării', 'punct'], corect: 'semnul întrebării', bine: 'Corect! Vrem să aflăm ora și așteptăm un răspuns. Este o întrebare, deci punem semnul întrebării.', rau: 'Aici nu ne minunăm, ci vrem să aflăm ora. Punem semnul întrebării.' }, s: { obiecte: prop('⏰', 'Cât este ceasul _') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: îndemn sau întrebare? Vino la masă! Aici îi cerem cuiva să vină. Vii la masă? Aici îl întrebăm dacă vine.', s: { obiecte: doua('🍲', 'Vino la masă!', 'Vii la masă?', { bg: ROSU }, { bg: GALBEN }) } },
  { c: 'B', q: { text: 'Ce semn punem? Spală-te pe mâini înainte de masă_', rostit: 'Ce semn punem la sfârșitul propoziției: spală-te pe mâini înainte de masă', var: ['semnul întrebării', 'semnul exclamării'], corect: 'semnul exclamării', bine: 'Bravo! Îi cerem cuiva să facă ceva. Este un îndemn, deci punem semnul exclamării.', rau: 'Nu întrebăm nimic. Îi cerem cuiva să se spele pe mâini: este un îndemn, cu semnul exclamării.' }, s: { obiecte: prop('🧼', 'Spală-te pe mâini înainte de masă _', { m: 24 }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu punem semnul exclamării peste tot. Când povestim liniștit, fără emoție, punem punct. Pisica doarme pe pernă.', s: { obiecte: doua('🐈', 'Pisica doarme pe pernă!', 'Pisica doarme pe pernă.', { bg: ROSU, tai: true }, { bg: VERDE }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ioana scrie o felicitare pentru bunica ei. Încă nu a pus semnele de la sfârșitul rândurilor. Citește-o cu mine.', s: { obiecte: FELICITARE } },
  { c: 'B', q: { text: 'Ce semn punem după La mulți ani?', rostit: null, var: ['punct', 'semnul întrebării', 'semnul exclamării'], corect: 'semnul exclamării', bine: 'Bravo! Este o urare, iar urările se scriu cu semnul exclamării.', rau: 'La mulți ani este o urare. După urări punem semnul exclamării.' }, s: { obiecte: cu(FELICITARE, 'f1', { lumina: true, c: GALBEN }) } },
  { c: 'B', q: { text: 'Ce semn punem după Când vii la noi?', rostit: 'Ce semn punem după rândul: când vii la noi', var: ['semnul exclamării', 'semnul întrebării'], corect: 'semnul întrebării', bine: 'Corect! Ioana o întreabă pe bunica ceva și așteaptă un răspuns.', rau: 'Ioana vrea să afle când vine bunica. Este o întrebare, deci punem semnul întrebării.' }, s: { obiecte: cu(FELICITARE, 'f3', { lumina: true, c: GALBEN }) } },
  { c: 'B', poza: 'bucuros', t: 'Iată felicitarea gata! Urările și bucuria au semnul exclamării, iar întrebarea are semnul întrebării.', s: { obiecte: cu(COMPLETA, ['f1', 'f2', 'f4'], { c: '#fca5a5' }).map((o) => (o.k === 'f3' ? { ...o, c: GALBEN } : o)) } },
  { c: 'C', poza: 'bucuros', t: 'Bunica o să citească felicitarea cu mare bucurie!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre semnul exclamării.', s: { obiecte: [], card: { titlu: '⭐ Semnul exclamării', randuri: ['Stă la sfârșitul propoziției, ca punctul și semnul întrebării.', 'Arată emoție: bucurie, mirare, admirație, teamă, durere.', 'Îl punem la îndemnuri și la urări: Vino repede! La mulți ani!', 'Și după cuvinte ca Bravo! Ura! Au!', 'Scriem un singur semn, iar după el începem cu literă mare.'] } } },
  FINAL,
];

export function exercitii() {
  const VAR = ['semnul exclamării', 'semnul întrebării', 'punct'];
  const e = (p, corect, ajutor, rostit) => ({ q: `Ce semn punem? ${p}_`, rostit: rostit || `Ce semn punem la sfârșitul propoziției: ${p}`, var: [corect, ...VAR.filter((v) => v !== corect)], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce curcubeu frumos', 'semnul exclamării', 'Ne minunăm de curcubeu, deci punem semnul exclamării.'),
    b('Unde este mingea mea', 'semnul întrebării', 'Vrem să aflăm unde este mingea. Este o întrebare.'),
    b('Bravo', 'semnul exclamării', 'După cuvinte ca Bravo, Ura, Au punem semnul exclamării.', 'Ce semn punem după cuvântul bravo?'),
    // mediu
    e('Mâine mergem la școală', 'punct', 'Spunem ceva liniștit, fără emoție și fără să întrebăm. Punem punct.'),
    e('Crăciun fericit', 'semnul exclamării', 'Este o urare, iar urările se scriu cu semnul exclamării.'),
    { q: 'Care propoziție este scrisă corect?', rostit: null, var: ['Au! Mă doare.', 'Au! mă doare.', 'Au!!! Mă doare.'], corect: 'Au! Mă doare.', ajutor: 'Un singur semn al exclamării, iar după el, literă mare.' },
    // de gândire
    { q: 'Care propoziție este un îndemn?', rostit: null, var: ['Închide ușa!', 'Închizi ușa?', 'Ușa e închisă.'], corect: 'Închide ușa!', ajutor: 'Prin îndemn îi cerem cuiva să facă ceva. Punem semnul exclamării.' },
    e('Ce înalt ai crescut', 'semnul exclamării', 'Ne mirăm cât de mult a crescut cineva. Nu cerem un răspuns.'),
  ];
}
