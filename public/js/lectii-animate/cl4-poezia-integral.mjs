// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre poezie – ce știm deja
// (textul în versuri și textul în proză; titlul, autorul, poetul; versul și strofa); rima (cuvintele de la sfârșitul
// versurilor sună la fel; rima împerecheată, încrucișată, îmbrățișată); cum citim o poezie (titlul ca prim indiciu;
// planul de citire; citirea expresivă: pauzele, tonul, semnele de punctuație); tablourile (ce văd, ce aud) și
// sentimentele transmise; sensul propriu și sensul figurat; comparația, personificarea și repetiția; cine vorbește
// în poezie și cui; tema și mesajul; fișa poeziei; capcane (citim totul la propriu, confundăm tema cu mesajul,
// judecăm după o strofă, credem că există un singur răspuns bun); aplicăm pe o poezie nouă; poezia populară și
// poeții români de citit (Vasile Alecsandri, George Coșbuc, Mihai Eminescu).
// Programa: „poezii scurte adecvate nivelului de vârstă”. Poezii originale: „Ploaia de vară” (trei strofe) și
// „Melcul”, de Bipo. Variantele De bază și Completă: cl4-poezia(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-poezia-integral', baza: 'cl4-poezia', titlu: 'Poezii scurte: citim și înțelegem o poezie', icon: '🍂', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-poezia'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Rima', 'Cum citim o poezie', 'Tablouri și sentimente', 'Comparația și personificarea', 'Tema și mesajul', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const C_A = '#bfdbfe', C_V = '#bbf7d0', C_G = '#fde68a', C_R = '#fecdd3', C_C = '#e0f2fe';
const cutie = (k, w, x, y, bg = C_G, m = 20, l) => ({ k, w, box: true, bg, m, x, y, ...(l ? { l } : {}) });
const emoji = (e, x = 312, y = 100, m = 90, k = 'em') => ({ k, e, x, y, m });
const ob = (k, e, l, x, y = 140, m = 60) => ({ k, e, l, x, y, m, ...(l.length > 12 ? { cls: 'ingust' } : {}) });

const VERSURI = [
  'Bate ploaia la fereastră',
  'Cu degețele ușoare,',
  'Udă mușcata din glastră',
  'Și pornește, cântătoare.',
  'Norii, ca niște oi sure,',
  'Pasc încet peste pădure,',
  'Iar grădina, însetată,',
  'Bea din ploaie dintr-odată.',
  'Ploaie lină, ploaie bună,',
  'Ai trecut, dar ai lăsat',
  'Peste sat, ca o cunună,',
  'Curcubeul colorat.',
];
// strofa întâi în stânga, a doua în dreapta, a treia jos, la mijloc
const POZ = (i) => (i < 4 ? [165, 100 + i * 32] : i < 8 ? [460, 100 + (i - 4) * 32] : [312, 255 + (i - 8) * 32]);
const POEZIA = [
  { k: 'titlu', w: 'Ploaia de vară', x: 312, y: 26, m: 26, c: C_G },
  { k: 'autor', w: 'de Bipo', x: 312, y: 56, m: 15, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: POZ(i)[0], y: POZ(i)[1], m: 18, c: '#fff' })),
];
const S1 = ['v0', 'v1', 'v2', 'v3'], S2 = ['v4', 'v5', 'v6', 'v7'], S3 = ['v8', 'v9', 'v10', 'v11'];
const lumina = (chei) => cu(POEZIA, chei, { lumina: true, c: C_G });

const VERS_PROZA = [
  cutie('vp1', 'text în versuri', 160, 60, C_V, 22, 'poezia'), cutie('vp2', 'text în proză', 464, 60, C_A, 22, 'povestea'),
  { k: 'vp3', w: 'Bate ploaia la fereastră', x: 160, y: 170, m: 17, c: '#fff' }, { k: 'vp4', w: 'Cu degețele ușoare,', x: 160, y: 205, m: 17, c: '#fff' },
  { k: 'vp5', w: 'Ploaia bătea în geam. Mama', x: 464, y: 170, m: 17, c: '#fff' }, { k: 'vp6', w: 'a închis fereastra și a…', x: 464, y: 205, m: 17, c: '#fff' },
  cutie('vp7', 'versul = un rând · strofa = un grup de versuri', 312, 320, C_G, 18),
];
const RIMA = (schema, rime, titluR) => [
  cutie('rt', titluR, 312, 44, C_G, 24),
  ...rime.map(([w, lit], i) => ({ k: `rr${i}`, w: `… ${w}`, box: true, bg: lit === 'A' ? C_A : C_V, m: 20, x: 230, y: 120 + i * 56 })),
  ...rime.map(([, lit], i) => ({ k: `rl${i}`, w: lit, box: true, bg: lit === 'A' ? C_A : C_V, m: 24, x: 440, y: 120 + i * 56 })),
  cutie('rs', schema, 312, 350, '#fff', 18),
];
const R_INCR = RIMA('rima încrucișată: primul cu al treilea, al doilea cu al patrulea', [['fereastră', 'A'], ['ușoare', 'B'], ['glastră', 'A'], ['cântătoare', 'B']], 'Strofa întâi');
const R_IMP = RIMA('rima împerecheată: versurile rimează două câte două', [['sure', 'A'], ['pădure', 'A'], ['însetată', 'B'], ['dintr-odată', 'B']], 'Strofa a doua');
const R_IMB = RIMA('rima îmbrățișată: primul cu ultimul, cele din mijloc între ele', [['soare', 'A'], ['mic', 'B'], ['nimic', 'B'], ['floare', 'A']], 'Un alt exemplu');
const PLAN = coloanaCuv([
  ['p1', '1. Citesc titlul și ghicesc.'],
  ['p2', '2. Ascult sau citesc poezia.'],
  ['p3', '3. O recitesc rar.'],
  ['p4', '4. Ce văd? Ce aud? Ce simt?'],
  ['p5', '5. Ce vrea să-mi spună?'],
], 70, { m: 21, bg: C_C }, 64);
const CITIRE = [
  emoji('🎙️', 312, 70, 70),
  ...coloanaCuv([
    ['ce1', 'o pauză scurtă la sfârșitul versului'],
    ['ce2', 'o pauză mai lungă între strofe'],
    ['ce3', 'tonul: vesel, liniștit sau trist, ca poezia'],
    ['ce4', 'respect semnele de punctuație'],
  ], 160, { m: 18, bg: C_V }, 56),
];
const TABLOURI = [
  ob('tb1', '🪟', 'ploaia la fereastră', 110, 110, 70), ob('tb2', '☁️', 'norii și grădina', 312, 110, 70), ob('tb3', '🌈', 'curcubeul', 514, 110, 70),
  cutie('tb4', 'tabloul = imaginea pe care o vedem în minte', 312, 270, C_G, 19),
];
const SIMTURI = [
  cutie('si1', 'ce văd', 160, 60, C_A, 24), cutie('si2', 'ce aud', 464, 60, C_V, 24),
  emoji('👀', 160, 150, 60, 'si3'), emoji('👂', 464, 150, 60, 'si4'),
  cutie('si5', 'norii, mușcata, curcubeul', 160, 250, '#fff', 17), cutie('si6', 'ploaia bate, e cântătoare', 464, 250, '#fff', 17),
];
const SENS = [
  emoji('🖐️', 160, 90, 70, 'sn0'), emoji('💧', 464, 90, 70, 'sn1'),
  cutie('sn2', 'sensul propriu', 160, 220, '#e2e8f0', 22, 'degetele mâinii'),
  cutie('sn3', 'sensul figurat', 464, 220, C_G, 22, 'picăturile de ploaie'),
  cutie('sn4', 'cu degețele ușoare', 312, 340, C_A, 22),
];
const COMPAR = [
  cutie('k1', 'norii', 120, 90, C_A, 26, 'ce comparăm'), cutie('k2', 'ca', 312, 90, C_G, 26), cutie('k3', 'niște oi sure', 490, 90, C_V, 24, 'cu ce comparăm'),
  emoji('🐑', 312, 230, 70, 'k4'), cutie('k5', 'gri, pufoși, se mișcă încet', 312, 320, '#fff', 19),
];
const PERS = [
  cutie('pe0', 'Personificarea', 312, 44, C_G, 26),
  cutie('pe1', 'ploaia bate la fereastră', 312, 130, C_V, 20), cutie('pe2', 'ploaia e cântătoare', 312, 200, C_V, 20), cutie('pe3', 'grădina însetată bea', 312, 270, C_V, 20),
  cutie('pe4', 'lucruri care fac fapte de om', 312, 345, '#fff', 18),
];
const TEMA = [
  cutie('tm1', 'tema', 160, 110, C_A, 28, 'despre ce este poezia'),
  cutie('tm2', 'mesajul', 464, 110, C_V, 28, 'ce gând ne transmite'),
  cutie('tm3', 'ploaia de vară', 160, 260, '#fff', 22),
  cutie('tm4', 'natura ne face daruri', 464, 260, '#fff', 20),
];
const FISA_P = [
  { k: 'fq0', w: 'Fișa poeziei', m: 24, c: C_G, x: 312, y: 36 },
  ...coloanaCuv([['fq1', 'Tema'], ['fq2', 'Tablouri'], ['fq3', 'Sentimentul'], ['fq4', 'Mesajul']], 100, { m: 20, bg: C_A }, 72, 120),
  ...coloanaCuv([['fa1', 'ploaia de vară'], ['fa2', 'fereastra, norii, curcubeul'], ['fa3', 'bucurie, admirație'], ['fa4', 'natura ne face daruri']], 100, { m: 18, bg: C_V }, 72, 400),
];
const capcana = (e, w, bg = C_R) => [emoji(e, 312, 110, 90, 'cpe'), cutie('cpw', w, 312, 260, bg, 19)];
const MELC = [
  { k: 'mt', w: 'Melcul', x: 312, y: 50, m: 26, c: C_G },
  { k: 'ma', w: 'de Bipo', x: 312, y: 82, m: 15, c: '#e2e8f0' },
  ...['Melcul, cu căsuța-n spate,', 'Pleacă-ncet, ca un bunic,', 'Și-abia seara, pe-nserate,', 'A ajuns în vârf de spic.'].map((w, i) => ({ k: `m${i}`, w, x: 312, y: 140 + i * 44, m: 22, c: '#fff' })),
  emoji('🐌', 312, 345, 50, 'mp'),
];
const melc = (chei) => cu(MELC, chei, { lumina: true, c: C_G });
const CARTI = [
  emoji('📚', 312, 90, 80, 'c0'),
  ...coloanaCuv([['c1', 'poezii populare: colinde, doine, cântece de leagăn'], ['c2', 'Vasile Alecsandri, George Coșbuc, Mihai Eminescu']], 210, { m: 19, bg: C_C }, 80),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre poezie: cum e construită, cum o citim frumos și cum aflăm ce ascunde și ce vrea să ne spună.', s: { obiecte: [emoji('🍂', 312, 170, 120)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu știu să recit poezii. Dar ce ascunde o poezie?' },
  { c: 'B', poza: 'arata', t: 'Imagini, sentimente și un gând pentru tine. Le descoperim împreună, pas cu pas, pe o poezie scrisă de mine.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Poezia este un text scris în versuri. Povestea este scrisă în proză, cu rânduri întregi. Un vers este un rând al poeziei. O strofă este un grup de versuri. Cine scrie poezii se numește poet.', s: { obiecte: VERS_PROZA } },
  { c: 'B', poza: 'arata', t: 'Ascultă poezia Ploaia de vară. Bate ploaia la fereastră cu degețele ușoare, udă mușcata din glastră și pornește, cântătoare. Norii, ca niște oi sure, pasc încet peste pădure, iar grădina, însetată, bea din ploaie dintr-odată.', s: { obiecte: lumina([...S1, ...S2]) } },
  { c: 'B', poza: 'arata', t: 'Ploaie lină, ploaie bună, ai trecut, dar ai lăsat peste sat, ca o cunună, curcubeul colorat.', s: { obiecte: lumina(S3) } },
  { c: 'B', q: { text: 'Câte strofe are poezia Ploaia de vară?', var: ['trei', 'patru', 'douăsprezece'], corect: 'trei', bine: 'Corect! Trei strofe, fiecare cu câte patru versuri.', rau: 'Douăsprezece sunt versurile. Grupurile de versuri, adică strofele, sunt trei.' }, s: { obiecte: POEZIA } },
  { c: 'B', q: { text: 'Ce este un vers?', var: ['un rând al poeziei', 'un grup de rânduri', 'titlul poeziei'], corect: 'un rând al poeziei', bine: 'Bravo! Un rând al poeziei este un vers. Mai multe versuri formează o strofă.', rau: 'Grupul de rânduri este strofa. Un singur rând al poeziei este un vers.' }, s: { obiecte: lumina(['v0']) } },

  // Rima
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă sfârșitul versurilor: fereastră și glastră, ușoare și cântătoare. Sună la fel! Potrivirea sunetelor de la sfârșitul versurilor se numește rimă.', s: { obiecte: lumina(S1) } },
  { c: 'B', poza: 'arata', t: 'În prima strofă rimează primul vers cu al treilea și al doilea cu al patrulea. Rimele se încrucișează, de aceea se numește rimă încrucișată.', s: { obiecte: R_INCR } },
  { c: 'B', poza: 'arata', t: 'În a doua strofă, versurile rimează două câte două: sure cu pădure, însetată cu dintr-odată. Aceasta este rima împerecheată.', s: { obiecte: R_IMP } },
  { c: 'B', poza: 'arata', t: 'Mai există un fel: primul vers rimează cu ultimul, iar cele două din mijloc între ele. Ca și cum versurile din margine le-ar îmbrățișa pe cele din mijloc. Este rima îmbrățișată.', s: { obiecte: R_IMB } },
  { c: 'B', q: { text: 'Cu ce cuvânt rimează „bună”, în ultima strofă?', rostit: 'Cu ce cuvânt rimează bună, în ultima strofă?', var: ['cunună', 'lăsat', 'colorat'], corect: 'cunună', bine: 'Corect! Bună și cunună se termină la fel. Lăsat rimează cu colorat.', rau: 'Ascultă sfârșitul: bună, cunună. Ele rimează. Lăsat și colorat formează cealaltă pereche.' }, s: { obiecte: lumina(S3) } },
  { c: 'B', q: { text: 'Ce fel de rimă are ultima strofă: bună, lăsat, cunună, colorat?', rostit: 'Ce fel de rimă are ultima strofă: bună, lăsat, cunună, colorat?', var: ['încrucișată', 'împerecheată', 'îmbrățișată'], corect: 'încrucișată', bine: 'Bravo! Primul vers rimează cu al treilea, iar al doilea cu al patrulea.', rau: 'Bună rimează cu cunună, adică primul cu al treilea. Lăsat cu colorat: al doilea cu al patrulea. Rima e încrucișată.' }, s: { obiecte: lumina(S3) } },

  // Cum citim o poezie
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să înțelegem o poezie, avem un plan de citire. Citim titlul și ghicim. Ascultăm poezia. O recitim rar. Ne întrebăm ce vedem, ce auzim și ce simțim. La final, ce vrea să ne spună.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Titlul este primul indiciu. Ploaia de vară ne pregătește pentru o ploaie caldă, scurtă, poate cu soare după ea. Și chiar așa se termină poezia, cu un curcubeu.', s: { obiecte: lumina(['titlu', 'v11']) } },
  { c: 'B', poza: 'arata', t: 'Poezia se citește frumos, adică expresiv. Facem o pauză scurtă la sfârșitul versului și una mai lungă între strofe. Alegem tonul potrivit cu poezia și respectăm semnele de punctuație.', s: { obiecte: CITIRE } },
  { c: 'B', q: { text: 'Unde facem o pauză mai lungă când recităm?', var: ['între strofe', 'după fiecare cuvânt', 'nicăieri'], corect: 'între strofe', bine: 'Corect! Între strofe ne oprim puțin mai mult, ca între două tablouri.', rau: 'După fiecare cuvânt am vorbi sacadat. Pauza mai lungă o facem între strofe.' }, s: { obiecte: CITIRE } },
  { c: 'B', q: { text: 'Cu ce ton citim Ploaia de vară?', var: ['vesel și luminos', 'speriat', 'supărat'], corect: 'vesel și luminos', bine: 'Bravo! Ploaia e bună, iar la final apare curcubeul. Tonul e vesel.', rau: 'Poezia vorbește despre o ploaie bună și un curcubeu. Nimic nu sperie: tonul e vesel și luminos.' } },

  // Tablouri și sentimente
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare strofă ne arată un tablou, adică o imagine pe care o vedem în minte. Ploaia la fereastră. Norii și grădina. Curcubeul peste sat.', s: { obiecte: TABLOURI } },
  { c: 'B', poza: 'arata', t: 'În tablouri, poetul ne face să vedem și să auzim. Vedem norii, mușcata, curcubeul. Auzim ploaia care bate și pornește cântătoare.', s: { obiecte: SIMTURI } },
  { c: 'B', q: { text: 'Care vers ne face să auzim ceva?', var: ['Bate ploaia la fereastră', 'Norii, ca niște oi sure', 'Curcubeul colorat'], corect: 'Bate ploaia la fereastră', bine: 'Corect! Parcă auzim bătaia picăturilor în geam.', rau: 'Norii și curcubeul se văd. Bătaia ploii în fereastră se aude.' }, s: { obiecte: lumina(['v0']) } },
  { c: 'B', poza: 'arata', t: 'O poezie ne transmite și sentimente. Ploaie lină, ploaie bună: cine vorbește așa se bucură de ploaie, o admiră și îi mulțumește.', s: { obiecte: lumina(['v8']) } },
  { c: 'B', q: { text: 'Ce sentiment transmite poezia?', var: ['bucurie și admirație', 'frică', 'plictiseală'], corect: 'bucurie și admirație', bine: 'Bravo! Ploaia e numită bună, iar curcubeul e ca o cunună. Totul e luminos.', rau: 'Cuvintele bună, lină, cunună și colorat sunt pline de bucurie. Poezia transmite bucurie și admirație.' } },

  // Comparația și personificarea
  { cap: 5, c: 'B', poza: 'arata', t: 'În poezie, cuvintele capătă înțelesuri noi. Ploaia nu are degete adevărate. Degețele ușoare sunt picăturile. Degetele mâinii: acesta e sensul propriu. Picăturile: acesta e sensul figurat, adică un înțeles nou, poetic.', s: { obiecte: SENS } },
  { c: 'B', q: { text: 'Ce sunt, de fapt, norii care „pasc peste pădure”?', rostit: 'Ce sunt, de fapt, norii care pasc peste pădure?', var: ['nori care se mișcă încet', 'oi adevărate', 'copaci'], corect: 'nori care se mișcă încet', bine: 'Corect! Norii nu pasc cu adevărat. Se mișcă încet, ca o turmă care paște.', rau: 'Pe cer nu sunt oi. Norii se mișcă încet, iar poetul îi vede ca pe o turmă care paște.' }, s: { obiecte: lumina(S2.slice(0, 2)) } },
  { c: 'B', poza: 'arata', t: 'Norii, ca niște oi sure. Aceasta este o comparație. Poetul compară norii cu oile, iar cuvântul ca le leagă. Norii seamănă cu oile: sunt gri, pufoși și se mișcă încet.', s: { obiecte: COMPAR } },
  { c: 'B', q: { text: 'Care este cealaltă comparație din poezie?', var: ['ca o cunună', 'ploaie bună', 'udă mușcata'], corect: 'ca o cunună', bine: 'Bravo! Curcubeul este comparat cu o cunună, iar cuvântul ca le leagă.', rau: 'Caută cuvântul ca: peste sat, ca o cunună. Curcubeul este comparat cu o cunună.' }, s: { obiecte: lumina(['v10', 'v11']) } },
  { c: 'B', poza: 'arata', t: 'Ploaia bate la fereastră, ca un musafir. E cântătoare. Grădina e însetată și bea. Când poetul le dă lucrurilor sau naturii fapte și însușiri de om, folosește personificarea.', s: { obiecte: PERS } },
  { c: 'B', q: { text: 'În care vers găsim o personificare?', var: ['Iar grădina, însetată, bea', 'Curcubeul colorat', 'Peste sat'], corect: 'Iar grădina, însetată, bea', bine: 'Corect! Grădina simte sete și bea, ca o ființă.', rau: 'Curcubeul colorat doar arată cum e. Grădina însetată care bea face fapte de ființă: este personificare.' }, s: { obiecte: lumina(['v6', 'v7']) } },
  { c: 'B', poza: 'arata', t: 'Ai auzit ce se repetă? Ploaie lină, ploaie bună. Când poetul repetă un cuvânt, vrea să-l auzim mai bine. Repetiția scoate în lumină cuvântul cel mai important.', s: { obiecte: lumina(['v8']) } },

  // Tema și mesajul
  { cap: 6, c: 'B', poza: 'arata', t: 'Cine vorbește în ultima strofă? Cineva care privește curcubeul și vorbește direct cu ploaia: ai trecut, dar ai lăsat. Prin vocea lui, poetul ne spune ce simte.', s: { obiecte: lumina(S3) } },
  { c: 'B', poza: 'arata', t: 'Acum doi termeni importanți. Tema spune despre ce este poezia: despre ploaia de vară. Mesajul este gândul pe care poezia ni-l transmite: natura ne face daruri, iar ploaia aduce viață și frumusețe.', s: { obiecte: TEMA } },
  { c: 'B', q: { text: 'Care este tema poeziei?', var: ['ploaia de vară', 'iarna la munte', 'o excursie'], corect: 'ploaia de vară', bine: 'Bravo! Tema spune, pe scurt, despre ce este poezia.', rau: 'Poezia vorbește de la început până la sfârșit despre ploaie. Tema: ploaia de vară.' }, s: { obiecte: cu(TEMA, 'tm3', { lumina: true }) } },
  { c: 'B', q: { text: 'De unde aflăm cel mai bine mesajul poeziei?', var: ['din toată poezia, mai ales de la final', 'doar din primul vers', 'din numele autorului'], corect: 'din toată poezia, mai ales de la final', bine: 'Corect! La final, ploaia lasă curcubeul: un dar. Așa înțelegem mesajul.', rau: 'Un singur vers nu ajunge. Citim toată poezia, iar finalul ne ajută cel mai mult.' } },
  { c: 'B', poza: 'bucuros', t: 'Ca să nu uităm nimic, scriem totul în fișa poeziei: tema, tablourile, sentimentul și mesajul.', s: { obiecte: FISA_P } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: citim totul la propriu. Dacă un vers pare ciudat, ca norii care pasc, nu e o greșeală a poetului. E un semn că trebuie să căutăm sensul figurat.', s: { obiecte: capcana('🐑', 'Pasc oile pe cer?') } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: confundăm tema cu mesajul. Tema e scurtă și spune despre ce e poezia. Mesajul e un gând întreg, ce învățăm din ea.', s: { obiecte: TEMA } },
  { c: 'B', q: { text: 'Care este un mesaj, nu o temă?', var: ['Să ne bucurăm de darurile naturii.', 'ploaia', 'vara'], corect: 'Să ne bucurăm de darurile naturii.', bine: 'Bravo! Este un gând întreg, un îndemn. Ploaia și vara sunt teme.', rau: 'Ploaia și vara spun doar despre ce e vorba. Mesajul este un gând întreg: să ne bucurăm de darurile naturii.' } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: judecăm poezia după o singură strofă. Prima strofă, singură, vorbește doar despre ploaia de la fereastră. Mesajul se vede când citim până la capăt.', s: { obiecte: lumina(S1) } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: credem că există un singur răspuns bun. Fiecare cititor simte poezia puțin altfel și o leagă de viața lui. Contează să ne sprijinim pe cuvintele din poezie.' },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum aplici planul pe o poezie nouă, Melcul. Melcul, cu căsuța-n spate, pleacă-ncet, ca un bunic, și-abia seara, pe-nserate, a ajuns în vârf de spic.', s: { obiecte: MELC } },
  { c: 'B', q: { text: 'Cu cine este comparat melcul?', var: ['cu un bunic', 'cu un spic', 'cu o căsuță'], corect: 'cu un bunic', bine: 'Corect! Pleacă-ncet, ca un bunic: amândoi merg agale, fără grabă.', rau: 'Caută cuvântul ca: pleacă-ncet, ca un bunic. Melcul e comparat cu un bunic.' }, s: { obiecte: melc(['m1']) } },
  { c: 'B', q: { text: 'Ce fel de rimă are poezia: spate, bunic, înserate, spic?', rostit: 'Ce fel de rimă are poezia: spate, bunic, înserate, spic?', var: ['încrucișată', 'împerecheată', 'îmbrățișată'], corect: 'încrucișată', bine: 'Bravo! Spate rimează cu înserate, adică primul cu al treilea; bunic cu spic, al doilea cu al patrulea.', rau: 'Spate și înserate sunt versurile unu și trei; bunic și spic, doi și patru. Rima e încrucișată.' }, s: { obiecte: melc(['m0', 'm1', 'm2', 'm3']) } },
  { c: 'C', poza: 'bucuros', t: 'Melcul a mers toată ziua, dar a ajuns în vârf! Cred că mesajul e că, pas cu pas, cu răbdare, ajungi unde vrei.' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Și află că unele poezii vin din folclor: colindele, doinele, cântecele de leagăn. Nu știm cine le-a scris, căci oamenii le-au păstrat din gură în gură. Iar poezii despre natură au scris Vasile Alecsandri, George Coșbuc și Mihai Eminescu.', s: { obiecte: CARTI } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Poezia este scrisă în versuri, grupate în strofe.', 'Rima: versurile se termină la fel. Împerecheată, încrucișată, îmbrățișată.', 'Recităm cu pauze la sfârșit de vers și între strofe.', 'Tabloul: imaginea pe care o vedem în minte.', 'Sensul figurat: un înțeles nou, poetic.', 'Comparația leagă cu ca; personificarea dă lucrurilor fapte de om.', 'Tema: despre ce este. Mesajul: ce gând ne transmite.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Rimă încrucișată, împerecheată, îmbrățișată.', 'Tablou: o imagine din poezie.', 'Sens figurat: un înțeles nou, poetic.', 'Personificare: lucruri care fac fapte de om.', 'Mesaj: gândul transmis de poezie.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Poezia este un text scris în versuri. Un vers este un rând; o strofă este un grup de versuri.',
    'Rima este potrivirea sunetelor de la sfârșitul versurilor: împerecheată (AABB), încrucișată (ABAB), îmbrățișată (ABBA).',
    'Citim expresiv: pauză scurtă la sfârșitul versului, pauză mai lungă între strofe, tonul potrivit poeziei.',
    'Tabloul este imaginea pe care o vedem în minte; poezia ne face să vedem, să auzim și să simțim.',
    'Un cuvânt poate avea sens propriu (obișnuit) și sens figurat (nou, poetic): degețele ușoare = picăturile.',
    'Comparația leagă două lucruri asemănătoare prin „ca”. Personificarea dă lucrurilor fapte și însușiri de om.',
    'Tema spune despre ce este poezia; mesajul este gândul pe care ni-l transmite.',
    'Poeziile populare nu au autor cunoscut. Poeți români: Vasile Alecsandri, George Coșbuc, Mihai Eminescu.',
  ],
  cuvinte: [
    { cuvant: 'strofă', sens: 'grup de versuri dintr-o poezie' },
    { cuvant: 'rimă', sens: 'sfârșitul versurilor care sună la fel' },
    { cuvant: 'tablou', sens: 'imaginea pe care ne-o arată o strofă' },
    { cuvant: 'sens figurat', sens: 'un înțeles nou, poetic, al unui cuvânt' },
    { cuvant: 'personificare', sens: 'lucrurile sau natura primesc fapte și însușiri de om' },
    { cuvant: 'glastră', sens: 'vas, ghiveci de flori' },
  ],
  intrebari: [
    { q: 'Ce fel de rimă au versurile terminate în: soare, mic, nimic, floare?', r: 'rimă îmbrățișată (ABBA)' },
    { q: 'Găsește figura de stil: „Vântul cântă printre ramuri.”', r: 'personificare – vântul cântă, ca un om' },
    { q: 'Care este diferența dintre tema și mesajul unei poezii?', r: 'Tema spune despre ce este; mesajul este gândul pe care ni-l transmite.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți poezia Ploaia de vară.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește un rând al poeziei?', null, 'vers', ['strofă', 'titlu'], 'Mai multe versuri formează o strofă.'),
    e('Cum se numește un grup de versuri?', null, 'strofă', ['rimă', 'alineat']),
    e('Ce cuvânt rimează cu „fereastră”?', 'Ce cuvânt rimează cu fereastră?', 'glastră', ['ploaie', 'ușoare'], 'Rima: sfârșitul versurilor sună la fel.'),
    e('Cum numim ceea ce spune despre ce este o poezie?', null, 'tema', ['rima', 'strofa'], 'Tema spune, pe scurt, despre ce este poezia.'),
    // mediu
    e('Versurile rimează două câte două (AABB). Ce rimă este?', 'Versurile rimează două câte două. Ce rimă este?', 'împerecheată', ['încrucișată', 'îmbrățișată'], 'Împerecheată: perechi de versuri vecine.'),
    e('Ce înseamnă că un cuvânt are sens figurat?', null, 'are un înțeles nou, poetic', ['are înțelesul obișnuit', 'e scris greșit'], 'Degețele ușoare nu sunt degete adevărate.'),
    e('„Luna e ca un bănuț de argint.” Ce figură de stil este?', 'Luna e ca un bănuț de argint. Ce figură de stil este?', 'comparația', ['personificarea', 'rima'], 'Cuvântul ca leagă două lucruri asemănătoare.'),
    e('„Copacii își scutură pletele verzi.” Ce sunt pletele verzi?', 'Copacii își scutură pletele verzi. Ce sunt pletele verzi?', 'frunzele', ['părul', 'iarba'], 'La un copac, părul verde sunt frunzele.'),
    e('Unde facem o pauză mai lungă când recităm?', null, 'între strofe', ['după fiecare cuvânt', 'în mijlocul versului']),
    // de gândire
    e('„Ceasul bătrân tușește la miezul nopții.” Ce figură de stil este?', 'Ceasul bătrân tușește la miezul nopții. Ce figură de stil este?', 'personificarea', ['comparația', 'repetiția'], 'Ceasul primește o faptă de om.'),
    e('Care este un mesaj, nu o temă?', null, 'Să ocrotim natura.', ['pădurea', 'primăvara'], 'Mesajul este un gând întreg, un îndemn.'),
    e('Versul 1 rimează cu 3, iar 2 cu 4. Ce rimă este?', 'Versul unu rimează cu trei, iar doi cu patru. Ce rimă este?', 'încrucișată', ['împerecheată', 'îmbrățișată'], 'ABAB: rimele se încrucișează.'),
    e('Un vers ți se pare ciudat. Ce faci?', null, 'caut sensul figurat', ['sar peste el', 'spun că e greșit'], 'Un vers ciudat e un semn că are un înțeles poetic.'),
    e('Cine a creat colindele și doinele populare?', null, 'poporul, autorii nu se cunosc', ['un singur poet cunoscut', 'copiii de azi'], 'Poeziile populare s-au păstrat din gură în gură.'),
  ];
}
