// Limba și literatura română, clasa a III-a: Cererea simplă și cererea politicoasă, pe larg – cererea simplă familiară
// (celor apropiați, cu tu: te rog, îmi dai, poți) și cererea politicoasă (adulților, necunoscuților, cu dumneavoastră:
// vă rog, îmi dați, ați putea); trei feluri de a cere (poruncă, întrebare, rugăminte cu ai putea / aș dori);
// părțile unei cereri politicoase (adresarea, formula de politețe, ce dorim, motivul); cererea de permisiune;
// tonul, privirea și momentul potrivit; capcane: te rog spus răstit, amestecul tu – dumneavoastră, insistența după
// un refuz, cererea prea ceremonioasă cu cei apropiați, mulțumim oricum; aplicăm într-o zi cu trei cereri.
// Dialogurile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cererea-complet', baza: 'cl3-cererea', titlu: 'Cererea simplă și cererea politicoasă', icon: '🙏', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cererea-politicoasa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const DOUA = [
  { k: 'h1', w: 'Cererea simplă familiară', m: 20, c: '#fde68a', x: 160, y: 45 },
  { k: 'h2', w: 'Cererea politicoasă', m: 20, c: '#fde68a', x: 464, y: 45 },
  { k: 'e1', e: '👨‍👩‍👧', l: 'familia, prietenii, colegii', x: 160, y: 140, m: 70 },
  { k: 'e2', e: '👩‍🏫', l: 'adulți, necunoscuți', x: 464, y: 140, m: 70 },
  { k: 'x1', w: 'Mami, îmi dai apa, te rog?', box: true, bg: '#bfdbfe', m: 17, x: 160, y: 290 },
  { k: 'x2', w: 'Îmi dați voie să ies, vă rog?', box: true, bg: '#bbf7d0', m: 17, x: 464, y: 290 },
];
const TU_DVS = [
  { k: 'th1', w: 'cu tu', m: 24, c: '#bfdbfe', x: 190, y: 50 },
  { k: 'th2', w: 'cu dumneavoastră', m: 24, c: '#bbf7d0', x: 440, y: 50 },
  ...[['te rog', 'vă rog'], ['poți', 'puteți'], ['îmi dai', 'îmi dați'], ['ai putea', 'ați putea']].flatMap(([a, b], i) => [
    { k: `ta${i}`, w: a, box: true, bg: '#e0f2fe', m: 22, x: 190, y: 120 + i * 70 },
    { k: `tb${i}`, w: b, box: true, bg: '#dcfce7', m: 22, x: 440, y: 120 + i * 70 },
  ]),
];
const FORME = coloanaCuv([
  ['f1', 'poruncă: Închide fereastra!'],
  ['f2', 'întrebare: Închizi fereastra?'],
  ['f3', 'rugăminte: Ai putea să închizi fereastra?'],
], 90, { m: 20 }, 100).map((o, i) => ({ ...o, bg: ['#fecaca', '#fde68a', '#bbf7d0'][i] }));
const PARTI = [
  ...coloanaCuv([
    ['p1', 'Adresarea: Doamnă bibliotecară,'],
    ['p2', 'Formula de politețe: ați putea, vă rog'],
    ['p3', 'Ce dorim: să-mi împrumutați atlasul'],
    ['p4', 'Motivul: am un proiect despre râuri'],
  ], 60, { m: 19, bg: '#e0f2fe' }, 72),
  { k: 'pt', w: 'Doamnă bibliotecară, ați putea să-mi împrumutați atlasul, vă rog?', box: true, bg: '#bbf7d0', m: 15, x: 312, y: 360 },
];
const PERMISIUNE = [
  { k: 'pe1', e: '🏠', x: 110, y: 110, m: 70 },
  { k: 'pw1', w: 'Pot să mă joc afară?', box: true, bg: '#bfdbfe', m: 20, x: 380, y: 110 },
  { k: 'pe2', e: '🏫', x: 110, y: 260, m: 70 },
  { k: 'pw2', w: 'Îmi dați voie să răspund, vă rog?', box: true, bg: '#bbf7d0', m: 20, x: 380, y: 260 },
];
const TON = coloanaCuv([['n1', '🙂 Vorbim calm.'], ['n2', '👀 Privim persoana.'], ['n3', '✋ Nu întrerupem.'], ['n4', '⏳ Alegem momentul potrivit.']], 70, { m: 22, bg: '#fef3c7' }, 80);
const FOARFECA = [
  { k: 'fe', e: '✂️', x: 312, y: 80, m: 80 },
  { k: 'fa', w: 'Dă-mi foarfeca!', box: true, bg: '#fecaca', m: 22, x: 312, y: 200 },
];
const FOARFECA2 = [
  { k: 'fe', e: '✂️', x: 312, y: 70, m: 70 },
  { k: 'fa', w: 'Dă-mi foarfeca!', box: true, tai: true, bg: '#fecaca', m: 20, x: 312, y: 170 },
  { k: 'fb', w: 'Îmi dai foarfeca, te rog? Vreau să decupez steaua.', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 260 },
];
const AMESTEC = [
  { k: 'fe', e: '👩‍🏫', x: 312, y: 70, m: 70 },
  { k: 'fa', w: 'Îmi dai foarfeca, vă rog?', box: true, tai: true, bg: '#fecaca', m: 20, x: 312, y: 180 },
  { k: 'fb', w: 'Îmi dați foarfeca, vă rog?', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 270 },
];
const DOI = (k1, w1, k2, w2, e) => [
  ...(e ? [{ k: 'ce', e, x: 312, y: 70, m: 70 }] : []),
  { k: k1, w: w1, box: true, tai: true, bg: '#fecaca', m: 20, x: 312, y: 180 },
  { k: k2, w: w2, box: true, bg: '#bbf7d0', m: 20, x: 312, y: 270 },
];
const ZI = [
  { k: 'zt', w: 'O zi cu Andrei', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['z1', '🏠 Mami, îmi faci un ceai, te rog?'],
    ['z2', '🏫 Vlad, îmi împrumuți lipiciul, te rog?'],
    ['z3', '📚 Bună ziua! Ați putea să-mi prelungiți împrumutul, vă rog?'],
  ], 115, { m: 17, bg: '#f8fafc' }, 95),
];
const lumZi = (chei, bg = '#bfdbfe') => cu(ZI, chei, { lumina: true, bg });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre cerere. Cerem ceva de multe ori pe zi: acasă, la școală, la magazin, la bibliotecă.', s: { obiecte: [{ k: 'ic', e: '🙏', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu spun mereu te rog. Nu e de ajuns?' },
  { c: 'B', poza: 'arata', t: 'Te rog este un început foarte bun. Dar o cerere reușită mai are nevoie de câteva lucruri: cuvinte potrivite persoanei, claritate, un ton blând și o reacție frumoasă când primim da sau nu.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cererea simplă familiară o folosim cu cei apropiați: familia, prietenii, colegii. Lor le spunem tu: Mami, îmi dai apa, te rog?', s: { obiecte: cu(DOUA, ['x1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cererea politicoasă o folosim cu adulții din afara familiei, cu necunoscuții și cu cei pe care îi respectăm. Lor le spunem dumneavoastră: Doamnă învățătoare, îmi dați voie să ies, vă rog?', s: { obiecte: cu(DOUA, ['x2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cui îi adresezi o cerere simplă familiară?', rostit: null, var: ['fratelui tău', 'doamnei directoare', 'unui polițist'], corect: 'fratelui tău', bine: 'Bravo! Fratele e din familie, deci îi spunem tu: Îmi dai mingea, te rog?', rau: 'Doamnei directoare și polițistului le vorbim cu dumneavoastră. Cererea simplă familiară e pentru cei apropiați, ca fratele tău.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă cum se schimbă cuvintele. Cu tu spunem: te rog, poți, îmi dai, ai putea. Cu dumneavoastră spunem: vă rog, puteți, îmi dați, ați putea.', s: { obiecte: TU_DVS } },
  { c: 'B', q: { text: 'Îi ceri un pix doamnei de la ghișeu. Ce spui?', rostit: null, var: ['Puteți să-mi dați un pix?', 'Poți să-mi dai un pix?'], corect: 'Puteți să-mi dați un pix?', bine: 'Corect! Doamnei de la ghișeu îi vorbim cu dumneavoastră, deci spunem puteți și dați.', rau: 'Poți și dai sunt pentru cei apropiați. Unui adult necunoscut îi spunem: Puteți să-mi dați un pix, vă rog?' }, s: { obiecte: cu(TU_DVS, ['tb1', 'tb2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Același lucru se poate cere în trei feluri. Ca o poruncă: Închide fereastra! Ca o întrebare: Închizi fereastra? Sau ca o rugăminte blândă: Ai putea să închizi fereastra?', s: { obiecte: FORME } },
  { c: 'B', q: { text: 'Care cerere sună cel mai blând?', rostit: null, var: ['Ai putea să închizi fereastra?', 'Închide fereastra!', 'Închizi fereastra?'], corect: 'Ai putea să închizi fereastra?', bine: 'Bravo! Cuvintele ai putea transformă cererea într-o rugăminte. Celălalt simte că are de ales.', rau: 'Porunca sună aspru. Cea mai blândă este rugămintea: Ai putea să închizi fereastra?' }, s: { obiecte: cu(FORME, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O cerere politicoasă completă are patru părți. Adresarea: Doamnă bibliotecară. Formula de politețe: ați putea, vă rog. Ce dorim, spus clar. Și motivul, când e nevoie: am un proiect despre râuri.', s: { obiecte: PARTI } },
  { c: 'B', q: { text: '„Ați putea să-mi împrumutați atlasul, vă rog?” Ce parte lipsește?', rostit: 'Ați putea să-mi împrumutați atlasul, vă rog? Ce parte lipsește?', var: ['adresarea', 'formula de politețe', 'ce dorim'], corect: 'adresarea', bine: 'Corect! Nu știm cui îi vorbim. Adăugăm la început: Doamnă bibliotecară.', rau: 'Formula de politețe există: ați putea, vă rog. Știm și ce dorim: atlasul. Lipsește adresarea: Doamnă bibliotecară.' }, s: { obiecte: [{ k: 'ae', e: '📚', x: 312, y: 100, m: 90 }, { k: 'pt', w: 'Ați putea să-mi împrumutați atlasul, vă rog?', box: true, bg: '#fde68a', m: 20, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Un fel aparte de cerere este cererea de permisiune: cerem voie să facem ceva. Acasă spunem: Pot să mă joc afară? La școală: Îmi dați voie să răspund, vă rog?', s: { obiecte: PERMISIUNE } },
  { c: 'B', poza: 'arata', t: 'Cererea se aude și se vede. Vorbim calm, privim persoana și nu întrerupem. Alegem și momentul potrivit: nu o rugăm pe mama ceva chiar când vorbește la telefon.', s: { obiecte: TON } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum transformi tu. Cererea simplă și aspră este: Dă-mi foarfeca! Cum i-o spui politicos colegului de bancă?', s: { obiecte: FOARFECA } },
  { c: 'C', poza: 'gandeste', t: 'Îmi dai foarfeca, te rog?' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Colegului îi spui tu, deci îmi dai și te rog. Dacă adaugi și motivul, e și mai clar: Îmi dai foarfeca, te rog? Vreau să decupez steaua.', s: { obiecte: FOARFECA2 } },
  { c: 'B', poza: 'arata', t: 'Acum ai nevoie de aceeași foarfecă, dar o are doamna învățătoare. Ce îi spui?', s: { obiecte: [{ k: 'fe', e: '👩‍🏫', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Îmi dai foarfeca, vă rog?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Ai amestecat tu cu dumneavoastră. Îmi dai merge cu te rog, iar îmi dați merge cu vă rog. Corect este: Îmi dați foarfeca, vă rog?', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Vrei să ieși din clasă în timpul orei. Ce îi spui doamnei învățătoare?', rostit: null, var: ['Îmi dați voie să ies?', 'Ies afară!', 'Pot să ies, te rog?'], corect: 'Îmi dați voie să ies?', bine: 'Bravo! Este o cerere de permisiune, cu dumneavoastră: Îmi dați voie să ies, vă rog?', rau: 'Ies afară nu cere voie, iar te rog e pentru cei apropiați. Spunem: Îmi dați voie să ies, vă rog?' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: te rog spus ca o poruncă. Dacă strigăm răstit Dă-mi, te rog, odată, cuvintele sunt politicoase, dar tonul nu. Celălalt aude doar supărarea.', s: { obiecte: DOI('ca', 'DĂ-MI, TE ROG, ODATĂ!', 'cb', 'Îmi dai, te rog?', '😠') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: insistența. Uneori primim un refuz. Atunci nu cerem de zece ori și nu ne bosumflăm. Acceptăm sau propunem altceva: Atunci pot s-o iau după oră?', s: { obiecte: DOI('ca', 'Dă-mi-o! Dă-mi-o! Dă-mi-o!', 'cb', 'Atunci pot s-o iau după oră?', '📏') } },
  { c: 'B', q: { text: 'Colegul îți spune: Îmi pare rău, acum am nevoie de riglă. Ce faci?', rostit: null, var: ['O cer mai târziu.', 'O iau oricum.', 'Mă supăr pe el.'], corect: 'O cer mai târziu.', bine: 'Perfect! Ai acceptat refuzul și ai găsit o soluție. Așa rămâneți prieteni.', rau: 'Când primim un refuz politicos, îl acceptăm. Putem cere din nou mai târziu.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cererea prea ceremonioasă acolo unde nu e nevoie. Dacă îi spui fratelui Ați fi amabil să-mi dați mingea, sună ciudat, ca o glumă. Cu cei apropiați folosim cererea simplă familiară, cu te rog.', s: { obiecte: DOI('ca', 'Ați fi amabil să-mi dați mingea?', 'cb', 'Îmi dai mingea, te rog?', '⚽') } },
  { c: 'B', q: { text: 'Care cerere se potrivește pentru prietenul tău?', rostit: null, var: ['Îmi dai mingea, te rog?', 'Ați putea să-mi dați mingea?', 'Mingea, acum!'], corect: 'Îmi dai mingea, te rog?', bine: 'Bravo! Prietenului îi spunem tu, iar te rog face cererea blândă.', rau: 'Mingea, acum! e o poruncă, iar ați putea e pentru adulți. Prietenului îi spunem: Îmi dai mingea, te rog?' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: uităm să mulțumim. O cerere se încheie abia când spunem mulțumesc. Chiar și după un refuz, putem spune: Mulțumesc oricum!', s: { obiecte: [{ k: 'ce', e: '💐', x: 312, y: 110, m: 100 }, { k: 'cb', w: 'Mulțumesc oricum!', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 260 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o zi întreagă cu cereri. Dimineața, Andrei vorbește cu mama. La școală, cu colegul lui, Vlad. După-amiază, cu doamna de la bibliotecă.', s: { obiecte: ZI } },
  { c: 'B', poza: 'arata', t: 'Mama și Vlad îi sunt apropiați, deci Andrei folosește cererea simplă familiară, cu te rog.', s: { obiecte: lumZi(['z1', 'z2']) } },
  { c: 'B', poza: 'arata', t: 'La bibliotecă, Andrei folosește cererea politicoasă: Bună ziua! Ați putea să-mi prelungiți împrumutul cărții, vă rog? Nu am terminat-o încă.', s: { obiecte: lumZi('z3', '#bbf7d0') } },
  { c: 'B', q: { text: 'Bibliotecara spune: Da, încă o săptămână. Ce îi răspunde Andrei?', rostit: null, var: ['Vă mulțumesc frumos!', 'Mersi, pa!', 'Era și timpul!'], corect: 'Vă mulțumesc frumos!', bine: 'Corect! Bibliotecarei îi vorbim cu dumneavoastră până la capăt: Vă mulțumesc frumos!', rau: 'Mersi, pa e pentru prieteni, iar Era și timpul e nepoliticos. Spunem: Vă mulțumesc frumos!' } },
  { c: 'C', poza: 'bucuros', t: 'Și eu am o cerere pentru dumneavoastră: ați putea să-mi mai dați un exercițiu, vă rog?' },
  { c: 'B', poza: 'bucuros', t: 'Cu mare plăcere! Ai folosit forma de politețe, ați putea și vă rog, și ai spus clar ce dorești. Exercițiile te așteaptă la final.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cerem.', s: { obiecte: [], card: { titlu: '⭐ Cererea simplă și cererea politicoasă', randuri: ['Cererea simplă familiară: celor apropiați, cu tu și te rog.', 'Cererea politicoasă: adulților și necunoscuților, cu vă rog și ați putea.', 'Părțile ei: adresarea, formula de politețe, ce dorim, motivul.', 'Vorbim calm, alegem momentul potrivit și nu insistăm.', 'Mulțumim, chiar și atunci când primim un refuz.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Celor apropiați: te rog, îmi dai. Adulților și necunoscuților: vă rog, îmi dați, ați putea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cui îi adresezi o cerere simplă familiară?', null, 'unui prieten', ['unui medic', 'directoarei']),
    b('Care cerere este politicoasă?', null, 'Ați putea să mă ajutați?', ['Ajută-mă!', 'Hai, repede!']),
    b('Ce cuvinte de politețe folosești cu un adult necunoscut?', null, 'vă rog', ['te rog', 'hai']),
    // mediu
    e('Ce se potrivește cu vă rog?', null, 'Îmi dați', ['Îmi dai', 'Dă-mi'], 'Îmi dai merge cu te rog, iar îmi dați merge cu vă rog.'),
    e('Cum ceri voie să ieși din clasă?', null, 'Îmi dați voie să ies?', ['Ies!', 'Plec puțin.'], 'Cererea de permisiune: Îmi dați voie să…?'),
    e('Îmi dați atlasul, vă rog? Ce parte lipsește?', null, 'adresarea', ['formula de politețe', 'ce dorim'], 'Părțile: adresarea, formula de politețe, ce dorim și motivul.'),
    // de gândire
    e('Prietenul refuză să-ți dea mingea. Ce faci?', null, 'accept și mulțumesc', ['insist mereu', 'mă supăr'], 'Acceptăm refuzul și mulțumim oricum.'),
    e('Îi spui fratelui: Ați fi amabil să-mi dați mingea? Cum sună?', null, 'prea ceremonios', ['potrivit', 'nepoliticos'], 'Cu cei apropiați folosim cererea simplă familiară, cu te rog.'),
  ];
}
