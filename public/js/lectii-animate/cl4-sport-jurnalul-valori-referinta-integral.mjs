// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre jurnalul de sănătate. Ce știm deja
// (jurnalul de clasa a III-a: pulsul la încheietură, testul vorbirii, probele făcute mereu la fel). Indicatorii
// morfologici (înălțimea, greutatea, perimetrul toracic în repaus, inspirație și expirație; elasticitatea toracelui) și
// cum se măsoară. Indicatorii funcționali (pulsul la încheietură și la gât, respirația, capacitatea vitală). Pulsul și
// respirația după efort: momentele măsurării, revenirea în câteva minute. Valorile de referință pentru vârstă și gen
// (intervale largi, tabele folosite de medic). Jurnalul: ce notăm, când, în ce condiții; responsabilitatea față de
// propria sănătate. Capcane; aplicăm; fișa. Toate cifrele sunt exemple; fără tabele de norme inventate. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-jurnalul-valori-referinta-integral', baza: 'cl4-sport-jurnalul-valori-referinta', titlu: 'Jurnalul de sănătate: mă compar cu valorile vârstei mele; pulsul după efort', icon: '📈', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-jurnalul-valori-referinta'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Indicatorii morfologici', 'Indicatorii funcționali', 'Pulsul după efort', 'Valorile de referință', 'Jurnalul meu', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 80) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });

const START = [ob('s1', '📓', 'jurnalul meu', 200, 140, 110), ob('s2', '🫀', 'pulsul după efort', 430, 140, 100)];
const STIUTE = [
  ob('s1', '✋', 'pulsul la încheietură', 110, 110, 76), ob('s2', '🗣️', 'testul vorbirii', 312, 110, 76), ob('s3', '🧎', 'probele, mereu la fel', 514, 110, 76),
  et('s4', 'mă compar doar cu mine', 312, 290, '#bbf7d0', 24),
];
const DOUA = [
  et('m0', 'MORFOLOGICI', 160, 50, '#bfdbfe', 24), et('m1', 'cum e construit corpul', 160, 110, '#ffffff', 19),
  et('f0', 'FUNCȚIONALI', 464, 50, '#fecdd3', 24), et('f1', 'cum lucrează organele', 464, 110, '#ffffff', 19),
  ...coloanaCuv([['m2', 'înălțimea'], ['m3', 'greutatea'], ['m4', 'perimetrul toracic']], 180, { m: 21, bg: '#f8fafc' }, 56, 160),
  ...coloanaCuv([['f2', 'pulsul'], ['f3', 'respirația'], ['f4', 'capacitatea vitală']], 180, { m: 21, bg: '#f8fafc' }, 56, 464),
];
const INALTIME = [
  ob('i0', '🧍', null, 110, 180, 140),
  ...coloanaCuv([['i1', 'desculț, lângă perete'], ['i2', 'călcâie, fese, omoplați lipiți'], ['i3', 'privirea înainte'], ['i4', 'o carte pe cap, un semn']], 80, { m: 21, bg: '#bbf7d0' }, 66, 390),
];
const GREUTATE = [
  ob('g0', '⚖️', null, 110, 160, 120),
  ...coloanaCuv([['g1', 'dimineața, același cântar'], ['g2', 'haine ușoare, desculț'], ['g3', 'o notez cu părinții'], ['g4', 'e o informație personală']], 80, { m: 21, bg: '#bfdbfe' }, 66, 390),
];
const TORACE = [
  ob('t0', '🎗️', 'centimetrul de croitorie', 140, 140, 100),
  ...coloanaCuv([['t1', 'în repaus'], ['t2', 'după o inspirație adâncă'], ['t3', 'după o expirație completă']], 90, { m: 22, bg: '#bfdbfe' }, 70, 410),
  et('t4', 'inspirație − expirație = elasticitatea toracelui', 312, 320, '#fef9c3', 19),
];
const PULS = [
  ob('p1', '✋', 'la încheietură', 170, 110, 90),
  ob('p2', '🙂', 'pe o parte a gâtului, ușor', 454, 110, 90),
  et('p3', 'arătătorul și mijlociul, nu degetul mare', 312, 260, '#fecdd3', 21),
  et('p4', '15 secunde × 4  sau  30 de secunde × 2', 312, 320, '#fef9c3', 21),
];
const RESP = [
  ob('r1', '😮‍💨', 'inspirație + expirație = o respirație', 170, 120, 90),
  ob('r2', '🎈', 'capacitatea vitală: la cabinet', 454, 120, 90),
  et('r3', 'respirațiile le numără un adult', 312, 300, '#bfdbfe', 22),
];
const PROTOCOL = coloanaCuv([
  ['q1', '1. repaus: stau liniștit câteva minute'],
  ['q2', '2. efortul: același, de fiecare dată'],
  ['q3', '3. imediat după: număr pulsul'],
  ['q4', '4. după 1, 2 și 3 minute de odihnă'],
], 70, { m: 21, bg: '#fef9c3' }, 66);
const PULS_EX = ['repaus: 22 în 15 s', 'imediat după: 32 în 15 s', 'după 1 minut: 26 în 15 s', 'după 2 minute: 23 în 15 s'];
const REFERINTA = [
  et('r1', 'valori de referință: intervalul în care', 312, 50, '#ffffff', 21),
  et('r2', 'se află cei mai mulți copii', 312, 105, '#ffffff', 21),
  et('r3', 'de aceeași vârstă și de același gen', 312, 160, '#ffffff', 21),
  et('r4', 'puls în repaus: cam 70–110 pe minut', 312, 240, '#bbf7d0', 21),
  et('r5', 'respirații în repaus: cam 18–30 pe minut', 312, 300, '#bbf7d0', 21),
];
const GEN = [ob('g1', '👧', 'fetele: adesea cresc mai repede acum', 170, 130, 100), ob('g2', '👦', 'băieții: adesea mai târziu', 454, 130, 100), et('g3', 'de aceea: tabele separate', 312, 310, '#fef9c3', 22)];
const JURNAL = coloanaCuv([
  ['j1', '📅 data și ora'],
  ['j2', '📏 înălțimea, perimetrul toracic'],
  ['j3', '⚖️ greutatea, cu părinții'],
  ['j4', '🫀 pulsul: repaus, după efort, revenire'],
  ['j5', '🙂 cum m-am simțit'],
], 60, { m: 21, bg: '#e0f2fe' }, 60);
const OBICEIURI = [
  ob('o1', '🏃', 'mișcare zilnică', 90, 120, 70), ob('o2', '🌙', 'somn destul', 240, 120, 70), ob('o3', '💧', 'apă', 390, 120, 70), ob('o4', '🥗', 'hrană variată', 530, 120, 70),
  et('o5', 'controlul la medic, la timp', 312, 290, '#bbf7d0', 22),
];
const CAPCANE = coloanaCuv([
  ['k1', 'mă compar cu colegii, îi tachinez'],
  ['k2', 'măsor de fiecare dată altfel'],
  ['k3', 'iau pulsul târziu sau cu degetul mare'],
  ['k4', 'țin diete singur'],
  ['k5', 'scriu numere inventate'],
], 60, { m: 21, bg: '#fecdd3' }, 60);
const COLX = [70, 190, 312, 434, 556];
const CAPT = ['data', 'înălțimea', 'perim. toracic', 'puls repaus', 'puls după efort'];
const RANDURI = [['sept.', '136 cm', '66 cm', '88', '128'], ['mai', '140 cm', '68 cm', '84', '120']];
const tabel = (lum = []) => [
  ...CAPT.map((w, i) => et(`h${i}`, w, COLX[i], 70, '#bfdbfe', 15)),
  ...RANDURI.flatMap((r, j) => r.map((w, i) => ({ ...et(`r${j}${i}`, w, COLX[i], 150 + j * 80, '#ffffff', 19), ...(lum.includes(i) ? { lumina: true } : {}) }))),
  et('nt', 'exemplu · greutatea o notez cu părinții', 312, 325, '#fef9c3', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre jurnalul de sănătate: ce se măsoară la corp, cum se schimbă pulsul după efort și cum ne comparăm cu valorile vârstei noastre.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce trebuie să știu toate astea?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că de sănătatea ta ai grijă și tu, nu doar medicul și părinții. Cine își cunoaște corpul observă la timp ce-i face bine.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? La clasa a treia ai început jurnalul. Iei pulsul la încheietură, cu arătătorul și mijlociul. Știi testul vorbirii: la efort ușor poți cânta, la efort intens spui doar câteva cuvinte.', s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'Mai știi că probele din jurnal se fac mereu la fel și că te compari doar cu tine. Azi adăugăm măsurătorile corpului și valorile vârstei.', s: { obiecte: cu(STIUTE, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Poți vorbi, dar nu poți cânta. Ce efort faci?', var: ['mediu', 'ușor', 'intens'], corect: 'mediu', bine: 'Corect! La efort ușor ai putea cânta, la cel intens n-ai putea nici vorbi.', rau: 'La efort ușor poți cânta, la efort intens spui doar câteva cuvinte. Vorbești, dar nu cânți: efort mediu.' }, s: { obiecte: STIUTE } },
  { c: 'B', poza: 'arata', t: 'Ce măsurăm se numește indicator. Indicatorii sunt de două feluri: morfologici și funcționali.', s: { obiecte: DOUA } },

  // Indicatorii morfologici
  { cap: 2, c: 'B', poza: 'arata', t: 'Indicatorii morfologici arată cum e construit corpul. Cei mai importanți sunt înălțimea, greutatea și perimetrul toracic.', s: { obiecte: cu(DOUA, ['m0', 'm2', 'm3', 'm4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Înălțimea se măsoară desculț, lângă perete. Călcâiele, fesele și omoplații ating peretele, iar privirea e înainte. Un adult pune o carte pe cap, face un semn și măsoară cu ruleta.', s: { obiecte: INALTIME } },
  { c: 'B', poza: 'arata', t: 'Greutatea se măsoară dimineața, pe același cântar, în haine ușoare. Este o informație personală: o notezi împreună cu părinții și nu o compari cu a colegilor.', s: { obiecte: GREUTATE } },
  { c: 'B', poza: 'arata', t: 'Perimetrul toracic se măsoară cu centimetrul de croitorie, trecut pe sub brațe, de trei ori: în repaus, după o inspirație adâncă și după o expirație completă.', s: { obiecte: TORACE } },
  { c: 'C', poza: 'gandeste', t: 'De ce de trei ori? Nu ajunge o dată?' },
  { c: 'B', poza: 'arata', t: 'Diferența dintre inspirație și expirație arată cât de mult se lărgește pieptul când respirăm adânc. Se numește elasticitatea toracelui și crește cu exercițiile de respirație și cu mișcarea.', s: { obiecte: cu(TORACE, 't4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care sunt indicatori morfologici?', var: ['înălțimea și greutatea', 'pulsul și respirația', 'viteza și forța'], corect: 'înălțimea și greutatea', bine: 'Bravo! Ele arată cum e construit corpul.', rau: 'Pulsul și respirația sunt funcționali. Înălțimea și greutatea arată cum e construit corpul: sunt morfologici.' }, s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Cum stai când îți măsori înălțimea?', var: ['desculț, lipit de perete', 'pe vârfuri', 'cu pantofii în picioare'], corect: 'desculț, lipit de perete', bine: 'Corect! Așa măsurătoarea e corectă și o poți compara cu cea de data viitoare.', rau: 'Pantofii și vârfurile ne fac mai înalți decât suntem. Stăm desculți, lipiți de perete.' }, s: { obiecte: INALTIME } },

  // Indicatorii funcționali
  { cap: 3, c: 'B', poza: 'arata', t: 'Indicatorii funcționali arată cum lucrează organele: pulsul pentru inimă, respirația și capacitatea vitală pentru plămâni.', s: { obiecte: cu(DOUA, ['f0', 'f2', 'f3', 'f4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pulsul îl găsești la încheietură, pe partea degetului mare, sau pe o parte a gâtului, sub falcă, apăsând ușor. Numeri cincisprezece secunde și înmulțești cu patru, sau o jumătate de minut și înmulțești cu doi.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'O inspirație și o expirație fac o respirație. Respirațiile le numără un adult, privindu-ți pieptul, fără să-ți spună când începe. Capacitatea vitală e cât aer poți da afară după o inspirație adâncă; se măsoară cu un aparat, la cabinetul medical.', s: { obiecte: RESP } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu-mi spune adultul când începe să numere?' },
  { c: 'B', poza: 'arata', t: 'Pentru că, dacă știi, începi fără să vrei să respiri altfel, mai rar sau mai des. Atunci numărul n-ar mai fi cel adevărat.' },
  { c: 'B', q: { text: 'Ai numărat 22 de bătăi în 15 secunde. Cât e pulsul pe un minut?', rostit: 'Ai numărat douăzeci și două de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', var: [88, 44, 37], corect: 88, bine: 'Bravo! Douăzeci și două ori patru fac optzeci și opt.', rau: 'Cincisprezece secunde sunt un sfert de minut, deci înmulțim cu patru: optzeci și opt.' }, s: { obiecte: PULS } },
  { c: 'B', q: { text: 'Cu ce degete iei pulsul?', var: ['arătătorul și mijlociul', 'degetul mare', 'degetul mic'], corect: 'arătătorul și mijlociul', bine: 'Corect! Degetul mare are și el puls și ne-ar încurca.', rau: 'Degetul mare are pulsul lui și ne încurcă. Folosim arătătorul și mijlociul.' } },

  // Pulsul după efort
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum pulsul după efort. Întâi stai liniștit câteva minute și iei pulsul în repaus. Apoi faci un efort scurt, de fiecare dată același, de exemplu genuflexiuni timp de o jumătate de minut.', s: { obiecte: cu(PROTOCOL, ['q1', 'q2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Imediat după efort numeri pulsul. Apoi te odihnești și îl mai numeri după un minut, după două și după trei minute.', s: { obiecte: cu(PROTOCOL, ['q3', 'q4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uite un exemplu. La efort pulsul crește mult, iar în odihnă coboară și revine în câteva minute. Cu cât revine mai repede, cu atât inima e mai antrenată.', s: { obiecte: [ob('ex', '🫀', null, 312, 70, 70)], creta: PULS_EX, cretaY: 140 } },
  { c: 'B', q: { text: 'Imediat după efort ai numărat 32 de bătăi în 15 secunde. Cât e pulsul pe un minut?', rostit: 'Imediat după efort ai numărat treizeci și două de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', var: [128, 64, 96], corect: 128, bine: 'Corect! Treizeci și două ori patru fac o sută douăzeci și opt.', rau: 'Treizeci ori patru fac o sută douăzeci, iar doi ori patru fac opt. Împreună: o sută douăzeci și opt.' } },
  { c: 'C', poza: 'gandeste', t: 'Și respirația? Și ea se schimbă?' },
  { c: 'B', poza: 'arata', t: 'Da. După efort respiri mai des și mai adânc, pentru că mușchii au nevoie de mai mult aer. Și respirația se liniștește în câteva minute de odihnă, cu mers ușor.', s: { obiecte: RESP, creta: [] } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul în minutele de după efort?', var: ['coboară treptat', 'crește mereu', 'rămâne la fel'], corect: 'coboară treptat', bine: 'Bravo! În odihnă inima se liniștește și pulsul revine.', rau: 'La efort pulsul crește, iar în odihnă coboară treptat și revine în câteva minute.' } },

  // Valorile de referință
  { cap: 5, c: 'B', poza: 'arata', t: 'Valorile de referință arată intervalul în care se află cei mai mulți copii de aceeași vârstă și de același gen. Medicul le are în tabele speciale.', s: { obiecte: cu(REFERINTA, ['r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De exemplu, în repaus, la vârsta ta, inima bate cam între șaptezeci și o sută zece ori pe minut, iar respirațiile sunt cam între optsprezece și treizeci pe minut. Intervalele sunt largi, pentru că fiecare copil e altfel.', s: { obiecte: cu(REFERINTA, ['r4', 'r5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Fetele și băieții cresc în ritmuri diferite. Pe la vârsta ta, multe fete încep să crească mai repede, iar băieții le ajung din urmă mai târziu. De aceea medicul folosește tabele separate.', s: { obiecte: GEN } },
  { c: 'B', poza: 'arata', t: 'Valorile nu sunt o notă și nici un clasament. Dacă un rezultat iese din interval, doar medicul spune ce înseamnă. Uneori e doar ritmul tău de creștere.' },
  { c: 'B', q: { text: 'Ce arată valorile de referință?', var: ['intervalul celor mai mulți copii de vârsta mea', 'nota pe care o iau la sport', 'cât de bun sunt față de colegi'], corect: 'intervalul celor mai mulți copii de vârsta mea', bine: 'Corect! E un interval larg, pentru vârstă și gen, nu o notă.', rau: 'Valorile de referință nu sunt note și nici clasamente. Ele arată între ce limite se află cei mai mulți copii de aceeași vârstă și gen.' }, s: { obiecte: REFERINTA } },
  { c: 'B', q: { text: 'De ce folosește medicul tabele separate pentru fete și băieți?', var: ['cresc în ritmuri diferite', 'fetele sunt mai bune', 'băieții sunt mai buni'], corect: 'cresc în ritmuri diferite', bine: 'Bravo! Nu e vorba de mai bun sau mai slab, ci de ritmul creșterii.', rau: 'Nimeni nu e mai bun. Fetele și băieții cresc în ritmuri diferite, de aceea valorile se compară separat.' }, s: { obiecte: GEN } },

  // Jurnalul meu
  { cap: 6, c: 'B', poza: 'arata', t: 'În jurnal notezi data și ora, înălțimea, perimetrul toracic, pulsul în repaus, după efort și la revenire, și cum te-ai simțit. Greutatea o notezi împreună cu părinții.', s: { obiecte: JURNAL } },
  { c: 'B', poza: 'arata', t: 'Măsurătorile corpului le faci de câteva ori pe an, de exemplu la început și la sfârșit de an școlar. Pulsul îl poți urmări mai des. Măsori mereu la fel: aceeași oră, aceleași haine, același efort.', s: { obiecte: cu(JURNAL, ['j1', 'j4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Jurnalul îl arăți părinților și medicului. Ei compară valorile tale cu cele de referință. Tu ai grijă de obiceiuri: mișcare în fiecare zi, somn destul, apă și hrană variată.', s: { obiecte: OBICEIURI } },
  { c: 'B', poza: 'arata', t: 'Aceasta e responsabilitatea față de propria sănătate: îți cunoști corpul, ai obiceiuri bune și spui la timp unui adult când ceva nu e în regulă.' },
  { c: 'B', q: { text: 'Ce face un copil responsabil față de sănătatea lui?', var: ['se mișcă zilnic, doarme destul, bea apă', 'sare peste micul dejun', 'stă toată ziua la ecran'], corect: 'se mișcă zilnic, doarme destul, bea apă', bine: 'Bravo! Obiceiurile bune se văd, în timp, și în jurnal.', rau: 'Ecranele și mesele sărite nu ajută corpul. Mișcarea, somnul, apa și hrana variată ne țin sănătoși.' }, s: { obiecte: OBICEIURI } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Prima: ne comparăm cu colegii sau îi tachinăm. Corpul fiecăruia e treaba lui. Nu comentăm înălțimea sau greutatea altora.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: măsurăm de fiecare dată altfel. A treia: luăm pulsul după ce ne-am odihnit deja sau cu degetul mare. După efort numărăm imediat, pentru că pulsul coboară repede.', s: { obiecte: cu(CAPCANE, ['k2', 'k3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: ținem diete singuri. Copiii au nevoie de hrană variată; doar medicul și părinții hotărăsc dacă trebuie schimbat ceva. A cincea: scriem numere inventate. Jurnalul e sincer.', s: { obiecte: cu(CAPCANE, ['k4', 'k5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Când numeri pulsul după efort?', var: ['imediat după efort', 'după ce te-ai odihnit', 'a doua zi'], corect: 'imediat după efort', bine: 'Corect! Pulsul începe să coboare imediat ce te oprești.', rau: 'Pulsul coboară repede în odihnă. Ca să-l prinzi pe cel de după efort, numeri imediat.' }, s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Un coleg râde de înălțimea altui copil. Ce îi spui?', var: ['fiecare crește în ritmul lui', 'are dreptate', 'să-l măsoare și el'], corect: 'fiecare crește în ritmul lui', bine: 'Bravo! Nu comentăm corpul altora.', rau: 'Corpul fiecăruia e treaba lui, iar copiii cresc în ritmuri diferite. Nu râdem de nimeni.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Aplicăm! Iată o pagină de jurnal, cu valori date ca exemplu, măsurate în septembrie și în mai, mereu la fel.', s: { obiecte: tabel() } },
  { c: 'B', q: { text: 'Cu câți centimetri a crescut copilul din septembrie până în mai?', rostit: 'În septembrie avea o sută treizeci și șase de centimetri, în mai o sută patruzeci. Cu câți centimetri a crescut?', var: ['4 cm', '6 cm', '276 cm'], corect: '4 cm', bine: 'Corect! O sută patruzeci minus o sută treizeci și șase fac patru centimetri.', rau: 'Scădem: o sută patruzeci minus o sută treizeci și șase fac patru centimetri.' }, s: { obiecte: tabel([1]) } },
  { c: 'B', q: { text: 'După același efort, pulsul a fost 128 în septembrie și 120 în mai. Ce arată?', rostit: 'După același efort, pulsul a fost o sută douăzeci și opt în septembrie și o sută douăzeci în mai. Ce arată asta?', var: ['inima lucrează mai ușor', 'copilul e mai obosit', 'nimic'], corect: 'inima lucrează mai ușor', bine: 'Bravo! La același efort, inima a avut nevoie de mai puține bătăi: mișcarea de peste an a ajutat.', rau: 'La același efort pulsul a fost mai mic. Înseamnă că inima lucrează mai ușor, mai antrenată.' }, s: { obiecte: tabel([4]) } },
  { c: 'B', poza: 'arata', t: 'Și cea mai importantă regulă: dacă la efort simți amețeală, durere în piept sau inima bate prea tare, te oprești imediat și spui unui adult.' },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Morfologici: înălțimea, greutatea, perimetrul toracic.', 'Funcționali: pulsul, respirația, capacitatea vitală.', 'Pulsul: două degete, cincisprezece secunde, apoi ori patru.', 'După efort: pulsul crește, apoi revine în câteva minute.', 'Valorile de referință: interval pentru vârstă și gen, citit de medic.', 'Măsor mereu la fel și mă compar cu mine.', 'La amețeală sau durere: mă opresc și spun unui adult.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['indicator: ceva ce se poate măsura la corp', 'morfologic: arată cum e construit corpul', 'funcțional: arată cum lucrează organele', 'perimetrul toracic: lărgimea pieptului', 'capacitatea vitală: cât aer dăm afară', 'valori de referință: intervalul vârstei'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Indicatorii morfologici arată cum e construit corpul: înălțimea, greutatea, perimetrul toracic.',
    'Indicatorii funcționali arată cum lucrează organele: pulsul, respirația, capacitatea vitală.',
    'Perimetrul toracic se măsoară în repaus, în inspirație și în expirație; diferența arată elasticitatea toracelui.',
    'Pulsul: arătătorul și mijlociul, la încheietură sau pe o parte a gâtului; numărăm 15 secunde și înmulțim cu 4.',
    'Pulsul crește la efort și revine în câteva minute; cu cât revine mai repede, cu atât inima e mai antrenată.',
    'Valorile de referință arată intervalul celor mai mulți copii de aceeași vârstă și gen; rezultatele le citește medicul.',
    'Măsurăm mereu la fel, ne comparăm cu noi înșine, nu comentăm corpul altora; la amețeală sau durere ne oprim și spunem unui adult.',
  ],
  cuvinte: [
    { cuvant: 'indicator', sens: 'ceva ce se poate măsura la corp' },
    { cuvant: 'morfologic', sens: 'care arată cum e construit corpul' },
    { cuvant: 'funcțional', sens: 'care arată cum lucrează organele' },
    { cuvant: 'perimetru toracic', sens: 'lărgimea pieptului, măsurată de jur împrejur' },
    { cuvant: 'capacitate vitală', sens: 'cât aer dăm afară după o inspirație adâncă' },
    { cuvant: 'valori de referință', sens: 'intervalul în care se află cei mai mulți copii de aceeași vârstă și gen' },
  ],
  intrebari: [
    { q: 'Dă două exemple de indicatori morfologici și două de indicatori funcționali.', r: 'Morfologici: înălțimea, greutatea. Funcționali: pulsul, respirația.' },
    { q: 'Ai numărat 30 de bătăi în 15 secunde. Cât e pulsul pe minut?', r: '30 × 4 = 120 de bătăi pe minut.' },
    { q: 'Ce se întâmplă cu pulsul după efort?', r: 'Crește la efort și revine treptat în câteva minute de odihnă.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Indicatorii morfologici arată cum e construit corpul, cei funcționali cum lucrează organele. Pulsul îl numărăm cincisprezece secunde și înmulțim cu patru. Ne comparăm cu noi înșine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Înălțimea este un indicator...', null, 'morfologic', ['funcțional'], 'Înălțimea arată cum e construit corpul, deci e un indicator morfologic.'),
    e('Respirația este un indicator...', null, 'funcțional', ['morfologic'], 'Respirația arată cum lucrează plămânii, deci e un indicator funcțional.'),
    e('Pulsul arată...', null, 'cât de repede bate inima', ['cât de înalt sunt', 'cât de lat e pieptul'], 'Pulsul e numărul bătăilor inimii într-un minut.'),
    e('Cu ce se măsoară perimetrul toracic?', null, 'centimetrul de croitorie', ['cântarul', 'ceasul'], 'Centimetrul de croitorie se trece pe sub brațe, în jurul pieptului.'),
    // mediu
    e('Ai numărat 25 de bătăi în 15 secunde. Pulsul pe minut este...', 'Ai numărat douăzeci și cinci de bătăi în cincisprezece secunde. Cât e pulsul pe un minut?', 100, [40, 75], 'Cincisprezece secunde sunt un sfert de minut. Înmulțim cu patru.'),
    e('Ai numărat 45 de bătăi într-o jumătate de minut. Pulsul pe minut este...', 'Ai numărat patruzeci și cinci de bătăi într-o jumătate de minut. Cât e pulsul pe un minut?', 90, [180, 75], 'O jumătate de minut ori doi face un minut. Patruzeci și cinci ori doi fac nouăzeci.'),
    e('Capacitatea vitală se măsoară...', null, 'cu un aparat, la cabinetul medical', ['cu centimetrul', 'cu cântarul'], 'Capacitatea vitală arată cât aer dăm afară după o inspirație adâncă.'),
    e('Greutatea o notezi în jurnal...', null, 'împreună cu părinții', ['pe tablă, în clasă', 'comparând-o cu a colegilor'], 'Greutatea e o informație personală. O notăm cu părinții.'),
    e('Valorile de referință se stabilesc după...', null, 'vârstă și gen', ['culoarea ochilor', 'nota la sport'], 'Copiii de aceeași vârstă și gen se compară cu același interval.'),
    // de gândire
    e('Inspirație: 68 cm, expirație: 63 cm. Diferența este...', 'După inspirație, șaizeci și opt de centimetri; după expirație, șaizeci și trei. Cât este diferența?', '5 cm', ['131 cm', '15 cm'], 'Scădem: șaizeci și opt minus șaizeci și trei.'),
    e('De ce nu-ți spune adultul când începe să-ți numere respirațiile?', null, 'ca să respiri normal', ['ca să te păcălească', 'nu contează'], 'Dacă știi, fără să vrei respiri altfel, iar numărul nu mai e cel adevărat.'),
    e('După efort, pulsul tău revine tot mai repede de la o lună la alta. Ce arată asta?', null, 'inima e mai antrenată', ['sunt bolnav', 'n-am făcut efort'], 'O inimă antrenată se liniștește mai repede după efort.'),
    e('Rezultatul tău iese puțin din interval. Cine spune ce înseamnă?', null, 'medicul', ['colegii', 'eu, singur'], 'Doar medicul poate citi corect rezultatele; uneori e doar ritmul tău de creștere.'),
  ];
}
