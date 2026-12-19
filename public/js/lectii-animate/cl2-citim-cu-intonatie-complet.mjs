// Comunicare în limba română, clasa a II-a (varianta Completă): citim cu intonație, pe larg – ce este intonația
// (melodia vocii); punctul (vocea coboară), semnul întrebării (vocea urcă; întrebările cu da sau nu și cele cu
// unde, cine, ce), semnul exclamării cu emoții diferite (bucurie, durere, teamă, chemare); pauzele: virgula (pauză
// mică, la înșiruire și la chemare), punctul, sfârșitul alineatului; două puncte (urmează ceva); citirea pe roluri:
// povestitorul și personajele, verbele care ne spun cum citim (a strigat, s-a mirat, a șoptit), viteza potrivită;
// capcane: nu ne oprim la capăt de rând, semnul exclamării nu înseamnă țipăt, semnele nu se citesc.
// Varianta De bază: cl2-citim-cu-intonatie. Text original: „Melcul grăbit”, de Bipo. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-citim-cu-intonatie-complet', baza: 'cl2-citim-cu-intonatie', titlu: 'Citim cu intonație', icon: '🎭', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-citim-cu-intonatie'] };
export const CAPITOLE = ['Pornim', 'Vocea urcă, vocea coboară', 'Pauzele', 'Citim pe roluri', 'Capcane', 'Regula'];

const GALBEN = '#fde68a', ALBASTRU = '#bfdbfe', ROZ = '#fecdd3', VERDE = '#bbf7d0';
const prop = (k, w, y, bg, l) => ({ k, w, box: true, m: 28, x: 312, y, bg, l });
const des = (e) => ({ k: 'des', e, x: 312, y: 60, m: 70 });

const INTONATIE = [
  { k: 'des', e: '🎵', x: 312, y: 70, m: 80 },
  { k: 'i1', w: '↗ vocea urcă', box: true, bg: GALBEN, m: 24, x: 170, y: 190 },
  { k: 'i2', w: '↘ vocea coboară', box: true, bg: ALBASTRU, m: 24, x: 454, y: 190 },
  { k: 'i3', w: '🔊 mai tare', box: true, bg: ROZ, m: 24, x: 170, y: 300 },
  { k: 'i4', w: '🔈 mai încet', box: true, bg: VERDE, m: 24, x: 454, y: 300 },
];
const SEMNE = [['.', 'punctul'], ['?', 'întrebarea'], ['!', 'exclamarea'], [',', 'virgula'], [':', 'două puncte']].map(([w, l], i) => ({ k: `s${i}`, w, l, box: true, m: 54, x: Math.round((624 * (i + 1)) / 6), y: 190 }));
const TREI = [des('❄️'), prop('a', 'Afară ninge.', 150, ALBASTRU, 'vocea coboară'), prop('b', 'Afară ninge?', 245, GALBEN, 'vocea urcă'), prop('c', 'Afară ninge!', 340, ROZ, 'cu emoție')];
const EMOTII = [
  { k: 'e1', w: 'Ura, e vacanță!', l: 'bucurie', box: true, bg: GALBEN, m: 22, x: 170, y: 110 },
  { k: 'e2', w: 'Au, m-am lovit!', l: 'durere', box: true, bg: ROZ, m: 22, x: 454, y: 110 },
  { k: 'e3', w: 'Ajutor, un păianjen!', l: 'teamă', box: true, bg: ALBASTRU, m: 22, x: 170, y: 270 },
  { k: 'e4', w: 'Vino, Azorel!', l: 'chemare', box: true, bg: VERDE, m: 22, x: 454, y: 270 },
];
const INTREBARI = [des('⚽'), prop('a', 'Vii la joacă?', 170, GALBEN, 'da sau nu: vocea urcă la sfârșit'), prop('b', 'Unde e mingea?', 310, ALBASTRU, 'putere pe cuvântul unde')];
const PAUZE = [
  { k: 'u1', w: ',  pauză mică  ▮', box: true, bg: VERDE, m: 26, x: 312, y: 90 },
  { k: 'u2', w: '.  pauză mai mare  ▮▮', box: true, bg: ALBASTRU, m: 26, x: 312, y: 190 },
  { k: 'u3', w: 'sfârșit de alineat  ▮▮▮', box: true, bg: GALBEN, m: 26, x: 312, y: 290 },
];
// textul citit pe roluri: personajele în stânga, rândurile în dreapta
const rd = (k, w, y, bg) => ({ k, w, box: true, m: 20, x: 360, y, bg });
const DIALOG = [
  { k: 'tit', w: 'Melcul grăbit', x: 360, y: 26, m: 24, c: GALBEN },
  { k: 'mel', e: '🐌', x: 70, y: 120, m: 60 },
  { k: 'fur', e: '🐜', x: 70, y: 270, m: 60 },
  rd('d1', 'Melcul a ieșit din căsuță și a strigat:', 70),
  rd('d2', '— Azi alerg până la fântână!', 118, ROZ),
  rd('d3', 'Furnica s-a mirat:', 175),
  rd('d4', '— Până la fântână? Dar e departe!', 223, GALBEN),
  rd('d5', 'Melcul s-a gândit puțin și a șoptit:', 280),
  rd('d6', '— Bine… alerg doar până la floare.', 328, ALBASTRU),
];
const lum = (chei) => cu(DIALOG, chei, { lumina: true });
const RAND = [
  { k: 'r1', w: 'Bunica a făcut o plăcintă', box: true, m: 26, x: 312, y: 150 },
  { k: 'r2', w: 'cu mere și scorțișoară.', box: true, m: 26, x: 312, y: 210 },
  { k: 'r3', e: '🥧', x: 312, y: 320, m: 70 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim cu intonație, pe larg. Aflăm cum urcă și cum coboară vocea, unde facem pauze și cum citim pe roluri, ca la teatru.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă intonație?' },
  { c: 'B', poza: 'arata', t: 'Intonația este melodia vocii. Când citim, vocea urcă sau coboară, se face mai tare sau mai încet. Așa, cine ne ascultă înțelege și ce simțim.', s: { obiecte: INTONATIE } },
  { c: 'B', poza: 'arata', t: 'Semnele de punctuație ne spun cum să citim. Ele sunt ca semnele de circulație, dar pentru voce.', s: { obiecte: SEMNE } },

  // Vocea urcă, vocea coboară
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă aceleași cuvinte, cu trei semne. Afară ninge. Afară ninge? Afară ninge! La punct, vocea coboară. La semnul întrebării, urcă. La semnul exclamării, e plină de emoție.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Dar semnul exclamării nu are o singură voce. Poate arăta bucurie, durere, teamă sau o chemare. Aflăm care este din înțelesul cuvintelor.', s: { obiecte: EMOTII } },
  { c: 'B', q: { text: 'Cum citim: Au, m-am înțepat la deget!', rostit: null, var: ['cu durere', 'cu bucurie', 'întrebând'], corect: 'cu durere', bine: 'Bravo! Cuvântul au și înțepătura ne spun că doare. Citim cu durere în glas.', rau: 'Cine se înțeapă nu se bucură. Cuvântul au arată durerea, deci citim cu durere.' }, s: { obiecte: cu(EMOTII, 'e2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și întrebările au melodii diferite. Ascultă: Vii la joacă? Aici răspundem cu da sau nu, iar vocea urcă mult la sfârșit. Acum: Unde e mingea? Aici vocea pune putere pe cuvântul unde.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'La care întrebare răspundem cu da sau nu?', rostit: null, var: ['Ai terminat tema?', 'Unde e mingea?', 'Cine a sunat?'], corect: 'Ai terminat tema?', bine: 'Corect! La ea răspundem da sau nu, iar vocea urcă la sfârșit.', rau: 'La unde și la cine nu putem răspunde cu da sau nu. Doar la: Ai terminat tema?' } },

  // Pauzele
  { cap: 2, c: 'B', poza: 'arata', t: 'Când citim, facem și pauze. Așa respirăm, iar cine ascultă înțelege mai ușor. La virgulă, o pauză mică. La punct, una mai mare. La sfârșitul alineatului, cea mai lungă.', s: { obiecte: PAUZE } },
  { c: 'B', poza: 'arata', t: 'Virgula desparte cuvintele dintr-o înșiruire. Ascultă: În coș am pus mere, pere, prune și nuci. După fiecare fruct, o pauză mică.', s: { obiecte: [des('🍎🍐🫐🌰'), prop('p1', 'În coș am pus mere, pere, prune și nuci.', 220, VERDE)] } },
  { c: 'B', poza: 'arata', t: 'Virgula apare și când chemăm pe cineva pe nume. Ana, vino la masă! Pauza mică desparte numele de restul propoziției.', s: { obiecte: [des('🍲'), prop('p1', 'Ana, vino la masă!', 220, ROZ)] } },
  { c: 'B', q: { text: 'Unde facem pauza mică? Mihai, adu-mi cartea!', rostit: null, var: ['după Mihai', 'după adu-mi', 'după cartea'], corect: 'după Mihai', bine: 'Bravo! Virgula stă după nume. Îl chemăm pe Mihai, ne oprim puțin, apoi spunem ce vrem.', rau: 'Virgula stă după numele celui chemat. Facem pauza mică după Mihai.' }, s: { obiecte: [des('📕'), prop('p1', 'Mihai, adu-mi cartea!', 220, ROZ)] } },
  { c: 'B', poza: 'arata', t: 'Două puncte ne anunță că urmează ceva: vorbele cuiva sau o înșiruire. Ne oprim puțin, ca și cum am spune: atenție, acum vine! Mama a spus: Mergem în parc.', s: { obiecte: [des('🌳'), prop('p1', 'Mama a spus: Mergem în parc.', 220, GALBEN)] } },
  { c: 'C', poza: 'bucuros', t: 'Deci semnele îmi arată și unde să mă opresc, și cât!' },

  // Citim pe roluri
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim pe roluri. Povestitorul spune ce se întâmplă, cu vocea obișnuită. Fiecare personaj are vocea lui. Ascultă textul Melcul grăbit.', s: { obiecte: DIALOG } },
  { c: 'B', poza: 'arata', t: 'Melcul a ieșit din căsuță și a strigat: Azi alerg până la fântână! Furnica s-a mirat: Până la fântână? Dar e departe! Melcul s-a gândit puțin și a șoptit: Bine, alerg doar până la floare.', s: { obiecte: lum(['d2', 'd4', 'd6']) } },
  { c: 'B', poza: 'arata', t: 'Verbele povestitorului sunt indicațiile noastre de actori. A strigat: citim tare. S-a mirat: citim cu mirare. A șoptit: citim încet.', s: { obiecte: lum(['d1', 'd3', 'd5']) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să încerc? Citesc replica melcului încet și trist: Azi alerg până la fântână.', s: { obiecte: lum('d2') } },
  { c: 'B', poza: 'arata', t: 'Hm, aici melcul a strigat, iar replica are semnul exclamării. Melcul e plin de curaj! O citim tare și vesel. Abia la sfârșit, el vorbește încet.', s: { obiecte: lum(['d1', 'd2']) } },
  { c: 'B', q: { text: 'Replica furnicii are două semne. Cum o citim?', rostit: null, var: ['întreb, apoi mă mir', 'totul în șoaptă', 'fără emoție'], corect: 'întreb, apoi mă mir', bine: 'Bravo! La semnul întrebării vocea urcă, iar la semnul exclamării arătăm mirarea.', rau: 'Întâi e semnul întrebării, deci vocea urcă. Apoi e semnul exclamării: furnica se miră.' }, s: { obiecte: lum('d4') } },
  { c: 'B', q: { text: 'Cum citim ultima replică a melcului?', rostit: null, var: ['încet, în șoaptă', 'tare, strigând', 'cântând'], corect: 'încet, în șoaptă', bine: 'Corect! Povestitorul ne spune că melcul a șoptit. Deci citim încet.', rau: 'Uită-te la verb: melcul a șoptit. Citim replica încet, în șoaptă.' }, s: { obiecte: lum(['d5', 'd6']) } },
  { c: 'B', poza: 'arata', t: 'Și viteza contează. Nu citim nici prea repede, nici prea rar. Fiecare cuvânt trebuie să se audă clar, ca toți să înțeleagă.' },

  // Capcane
  { cap: 4, c: 'B', poza: 'arata', t: 'Prima capcană: rândul se termină, dar propoziția nu! Nu ne oprim la capătul rândului. Ne oprim doar acolo unde este un semn.', s: { obiecte: RAND } },
  { c: 'B', q: { text: 'Unde se oprește vocea, coborând?', rostit: null, var: ['după scorțișoară', 'după plăcintă', 'după bunica'], corect: 'după scorțișoară', bine: 'Bravo! Punctul e abia după scorțișoară. Propoziția continuă pe rândul al doilea.', rau: 'După plăcintă nu e niciun semn, doar se termină rândul. Punctul e după scorțișoară.' }, s: { obiecte: cu(RAND, 'r2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: semnul exclamării nu înseamnă mereu țipăt. Ce liniște e în pădure! O spunem cu uimire, dar încet, ca să nu stricăm liniștea.', s: { obiecte: [des('🌲🦌🌲'), prop('p1', 'Ce liniște e în pădure!', 220, VERDE)] } },
  { c: 'B', q: { text: 'Cum citim: Ce dulce doarme bebelușul!', rostit: null, var: ['cu drag, încet', 'țipând', 'întrebând'], corect: 'cu drag, încet', bine: 'Corect! Ne bucurăm, dar vorbim încet, ca să nu-l trezim.', rau: 'E un semn al exclamării, dar bebelușul doarme. Citim cu drag și încet.' }, s: { obiecte: [des('👶💤'), prop('p1', 'Ce dulce doarme bebelușul!', 220, VERDE)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: semnele nu se citesc cu voce tare. Nu spunem punct sau virgulă. Le arătăm doar prin voce și prin pauze.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim cu intonație.', s: { obiecte: [], card: { titlu: '⭐ Citim cu intonație', randuri: ['Punctul: vocea coboară. Semnul întrebării: vocea urcă.', 'Semnul exclamării: emoție. Aflăm din înțeles care.', 'Virgula: pauză mică. Punctul: pauză mai mare.', 'Verbele a strigat, a șoptit ne spun cum citim replica.', 'Ne oprim la semne, nu la capătul rândului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Semnul de la sfârșit și înțelesul cuvintelor ne spun cum citim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce semn punem? Ce frumos e curcubeul_', 'Ce semn punem la sfârșitul propoziției: Ce frumos e curcubeul', '!', ['?', '.'], 'Ne mirăm și ne bucurăm: semnul exclamării.'),
    b('La ce semn vocea urcă la sfârșit?', null, 'semnul întrebării', ['punctul', 'virgula'], 'Când întrebăm, vocea urcă.'),
    b('Ce facem la virgulă, când citim?', null, 'o pauză mică', ['o pauză foarte lungă', 'strigăm'], 'Virgula cere doar o pauză mică.'),
    // mediu
    e('Cum citim o replică după verbul a șoptit?', null, 'încet', ['foarte tare', 'cântând'], 'Verbul ne spune cum vorbește personajul.'),
    e('Au, m-am înțepat! Ce simte cel care vorbește?', null, 'durere', ['bucurie', 'mirare'], 'Cuvântul au arată durerea.'),
    e('Unde facem pauza mică? Dana, ai uitat ghiozdanul!', null, 'după Dana', ['după uitat', 'după ghiozdanul'], 'Virgula stă după numele celui chemat.'),
    // de gândire
    e('Rândul se termină cu cuvântul pisica, fără niciun semn. Ce facem?', null, 'citim mai departe', ['ne oprim mult', 'coborâm vocea'], 'Ne oprim doar la semn, nu la capătul rândului.'),
    e('Câte pauze mici facem? Am adus caiete, creioane, cărți și o riglă.', null, 'două', ['trei', 'una'], 'Numără virgulele din propoziție.'),
  ];
}
