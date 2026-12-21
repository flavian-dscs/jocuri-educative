// Educație civică, clasa a IV-a (varianta Completă): Respectul și lipsa de respect – valoarea morală și perechea ei;
// demnitatea (fiecare om are aceeași valoare); definiția respectului (țin seama de sentimentele, părerea, lucrurile,
// munca și timpul celuilalt); semnele respectului (vorbe, ton și gesturi, fapte); fețele lipsei de respect (jignire,
// batjocură, imitare, ignorare, lucruri stricate); discriminarea (tratezi pe cineva mai rău din cauza unei deosebiri);
// exersăm: sortăm fapte, răbdarea cu bunicul, obiceiurile altora; capcane: respect doar pentru cine ne place, respectul
// nu e teamă, „n-am zis nimic urât” (imitarea, ignorarea), vorbele despre cei care nu sunt de față; respectul față de
// mine; aplicăm: săptămâna respectului. Întâmplare originală: „Colega nouă”. Varianta De bază: cl4-civica-respect.
// Profesor: Bali.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-respect-complet', baza: 'cl4-civica-respect', titlu: 'Respectul și lipsa de respect', icon: '🤝', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-respect'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const VALORI = [
  et('vt', 'Valori morale', 312, 50, '#fde68a', 26),
  ...coloanaCuv([['v1', 'respect – lipsă de respect'], ['v2', 'cinste – necinste'], ['v3', 'bine – rău']], 125, { m: 22 }, 62),
  { k: 'vn', w: 'Le vedem în felul în care ne purtăm.', m: 18, x: 312, y: 330 },
];
const CLASA = [ob('amira', '👧', 'Amira, colega nouă', 160, 150, 100), ob('carte', '📖', 'citește cu voce tare', 330, 150, 70), ob('ras', '🤭', 'câțiva chicotesc', 490, 110, 60), ob('petru', '🧒', 'Petru așteaptă', 490, 260, 60)];
const DEF = [
  et('d1', 'Respectul: recunosc că fiecare om are valoare', 312, 50, '#bbf7d0', 21),
  et('d2', 'și mă port cu el ca atare.', 312, 105, '#bbf7d0', 21),
  ...rand([['s', '💗', 'sentimente'], ['p', '💬', 'păreri'], ['l', '🎒', 'lucruri'], ['m', '🧹', 'muncă'], ['t', '⏰', 'timp']], 240, { m: 64 }),
];
const SEMNE = [
  ...[['h1', 'VORBE', 104], ['h2', 'TON ȘI GESTURI', 312], ['h3', 'FAPTE', 520]].map(([k, w, x]) => et(k, w, x, 50, '#bbf7d0', 20)),
  ...coloanaCuv([['a1', 'salut'], ['a2', 'te rog'], ['a3', 'mulțumesc']], 120, { m: 19, bg: '#dcfce7' }, 58, 104),
  ...coloanaCuv([['b1', 'privesc omul'], ['b2', 'vorbesc calm'], ['b3', 'nu strâmb din nas']], 120, { m: 19, bg: '#dcfce7' }, 58, 312),
  ...coloanaCuv([['c1', 'aștept rândul'], ['c2', 'cer voie'], ['c3', 'ajut']], 120, { m: 19, bg: '#dcfce7' }, 58, 520),
];
const LIPSA = coloanaCuv([['l1', '😡 jignire: vorbe care rănesc'], ['l2', '😆 batjocură: râd de cineva'], ['l3', '🦜 imitare: îi strâmb vorbirea'], ['l4', '🙈 ignorare: fac ca și cum n-ar exista'], ['l5', '💥 stric lucrurile altuia']], 50, { m: 20, bg: '#fee2e2' }, 62);
const DISCR = [
  et('dt', 'Discriminare = îl tratez mai rău pentru că e altfel', 312, 50, '#fecaca', 20),
  ...rand([['o1', '🌍', 'altă țară'], ['o2', '🗣️', 'altă limbă'], ['o3', '👓', 'altă înfățișare'], ['o4', '🦽', 'o dizabilitate'], ['o5', '🏠', 'altă familie']], 170, { m: 60 }),
  et('dv', 'Toți avem aceeași valoare.', 312, 300, '#bbf7d0', 24),
];
const FAPTE = coloanaCuv([
  ['f1', 'Îi țin ușa unui om în scaun cu rotile.'],
  ['f2', 'Îi imit felul de a vorbi unui coleg.'],
  ['f3', 'Scriu cu markerul pe banca din parc.'],
  ['f4', 'O ascult pe Irina până termină.'],
], 70, { m: 20 }, 75);
const BUNIC = [ob('bunic', '👴', 'bunicul învață', 190, 150, 110), ob('tab', '📲', 'să trimită o poză', 420, 150, 90), et('r', 'Răbdare, nu râsete.', 312, 300, '#bbf7d0', 24)];
const SAPTAMANA = coloanaCuv([['z1', '🏠 Acasă: ascult până la capăt.'], ['z2', '🏫 La școală: salut pe toată lumea.'], ['z3', '🚌 Pe drum: mulțumesc șoferului.'], ['z4', '🌳 În parc: las locul curat.'], ['z5', '🪞 Pentru mine: nu mă las jignit.']], 50, { m: 20, bg: '#dcfce7' }, 62);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre respect și despre lipsa de respect. Vom vedea cum le recunoaștem în vorbe, în gesturi și în fapte.', s: { obiecte: [ob('mana', '🤝', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Respectul este o valoare morală, adică un lucru bun la care țin oamenii și după care își aleg purtarea. Fiecare valoare are opusul ei: respectul are lipsa de respect, cinstea are necinstea.', s: { obiecte: VALORI } },
  { c: 'B', poza: 'arata', t: 'Ascultă o întâmplare. În clasa lui Petru a venit o colegă nouă, Amira. Familia ei s-a mutat din altă țară, iar ea încă învață limba română. La ora de lectură, a citit cu voce tare și a pronunțat greșit câteva cuvinte.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'Câțiva colegi au chicotit. Un băiat a repetat cuvântul greșit, strâmbându-se. Amira s-a înroșit și s-a oprit. Petru a așteptat liniștit, apoi i-a șoptit cuvântul greu, ca să poată continua.', s: { obiecte: [...CLASA.slice(0, 3), { ...CLASA[3], lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Băiatul care a repetat cuvântul n-a spus nimic urât. Doar l-a repetat. E lipsă de respect și asta?' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Revenim la întrebarea ta. Întâi, definiția. Respectul înseamnă să recunoști că fiecare om are valoare și să te porți cu el ca atare. Ții seama de sentimentele și de părerile lui, de lucrurile, de munca și de timpul lui.', s: { obiecte: DEF } },
  { c: 'B', poza: 'arata', t: 'Valoarea pe care o are fiecare om, doar pentru că este om, se numește demnitate. Nu crește dacă ești bogat sau celebru și nu scade dacă ești nou, mic sau altfel. Toți o avem la fel.', s: { obiecte: [ob('d', '⚖️', 'aceeași valoare pentru toți', 312, 150, 130)] } },
  { c: 'B', q: { text: 'Cine are demnitate?', var: ['fiecare om', 'doar oamenii celebri', 'doar adulții'], corect: 'fiecare om', bine: 'Corect! Demnitatea nu se câștigă și nu se pierde. O are fiecare om, doar pentru că este om.', rau: 'Demnitatea nu depinde de vârstă sau de faimă. O are fiecare om, la fel.' } },
  { c: 'B', poza: 'arata', t: 'Respectul se vede în trei feluri. În vorbe: salutul, te rog, mulțumesc. În ton și gesturi: privești omul, vorbești calm, nu strâmbi din nas. În fapte: aștepți rândul, ceri voie, ajuți.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Spui mulțumesc, dar cu o voce plictisită și te uiți în altă parte. Ce lipsește?', var: ['respectul din ton și gesturi', 'cuvântul potrivit', 'nimic, e bine așa'], corect: 'respectul din ton și gesturi', bine: 'Corect! Cuvântul e bun, dar tonul și privirea spun altceva. Respectul se vede în toate trei.', rau: 'Cuvântul mulțumesc e potrivit, dar tonul plictisit și privirea în altă parte arată că nu-ți pasă. Respectul se vede și în ton și gesturi.' } },
  { c: 'B', poza: 'arata', t: 'Lipsa de respect are multe fețe. Jignirea, cu vorbe care rănesc. Batjocura, când râzi de cineva. Imitarea, când îi strâmbi vorbirea. Ignorarea, când faci ca și cum n-ar exista. Și lucrurile stricate.', s: { obiecte: LIPSA } },
  { c: 'B', poza: 'arata', t: 'Deci da: băiatul care a repetat cuvântul strâmbându-se a arătat lipsă de respect. N-a jignit cu vorbe, dar a batjocorit-o prin imitare.', s: { obiecte: cu(LIPSA, 'l3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cea mai nedreaptă lipsă de respect este discriminarea: să tratezi pe cineva mai rău pentru că vine din altă țară, vorbește altă limbă, arată altfel, are o dizabilitate sau o altă familie. Toți avem aceeași valoare.', s: { obiecte: DISCR } },
  { c: 'B', q: { text: 'Un grup nu o primește pe Amira în echipă pentru că vine din altă țară. Cum se numește asta?', var: ['discriminare', 'competiție', 'o regulă a jocului'], corect: 'discriminare', bine: 'Corect. O tratează mai rău doar pentru că e altfel. Asta este discriminare.', rau: 'Nu e o regulă a jocului și nici competiție. Când cineva e tratat mai rău pentru că e altfel, se numește discriminare.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Care arată respect și care, lipsă de respect?', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Prima și ultima arată respect. A doua și a treia arată lipsă de respect. Banca e a tuturor, iar imitarea rănește.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai văzut că respectul privește și oamenii, și lucrurile tuturor. Să-l asculți pe celălalt până la capăt este și el un semn de respect.', s: { obiecte: [...cu(FAPTE, ['f1', 'f4'], { bg: '#bbf7d0' }).map((o) => (['f2', 'f3'].includes(o.k) ? { ...o, bg: '#fecaca' } : o))] } },
  { c: 'B', poza: 'arata', t: 'Altă situație. Bunicul lui Petru învață să trimită o poză de pe tabletă. Întreabă de trei ori același lucru. Fratele mai mare oftează și îi spune: Iar nu știi? Ce ar arăta respect?', s: { obiecte: BUNIC } },
  { c: 'B', q: { text: 'Bunicul întreabă din nou cum se trimite poza. Ce faci?', var: ['îi arăt încă o dată, cu răbdare', 'oftez și plec', 'râd de el'], corect: 'îi arăt încă o dată, cu răbdare', bine: 'Bravo! Și tu ai avut nevoie de mai multe încercări când ai învățat ceva nou. Răbdarea e respect.', rau: 'Oftatul și râsul îl fac pe bunic să se simtă prost. Îi arăți încă o dată, cu răbdare. Așa îl respecți.' } },
  { c: 'B', poza: 'arata', t: 'Încă o situație. La pauză, Amira scoate o gustare pe care nimeni n-o cunoaște. Cineva strâmbă din nas: Ce e chestia aia? Cum putea să întrebe cu respect?', s: { obiecte: [ob('g', '🥙', 'o gustare necunoscută', 312, 150, 110)] } },
  { c: 'B', q: { text: 'Cum întrebi cu respect despre gustarea Amirei?', var: ['Ce e? Arată interesant!', 'Ce e chestia aia urâtă?', 'Nu mai aduce așa ceva!'], corect: 'Ce e? Arată interesant!', bine: 'Corect! Ești curios fără să jignești. Poate afli o rețetă nouă.', rau: 'Celelalte vorbe jignesc obiceiurile ei. Poți fi curios cu respect: Ce e? Arată interesant!' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că îi respecți doar pe cei care îți plac. Respectul nu e același lucru cu prietenia. Poți să nu fii prieten cu cineva, dar tot îl respecți.', s: { obiecte: [et('p1', 'Prieten: pe cine aleg.', 312, 120, '#bfdbfe', 26), et('p2', 'Respect: pentru toți.', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să confunzi respectul cu frica. Antrenorul te respectă când îți explică răbdător, iar tu îl respecți când îl asculți. Nu din frică, ci pentru că țineți seama unul de altul. Respectul adevărat e reciproc.', s: { obiecte: [ob('ant', '🧑‍🏫', 'antrenorul', 200, 150, 100), ob('cop', '🧒', 'copilul', 420, 150, 100), et('r', '⇄ respect reciproc', 312, 290, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Ce înseamnă că respectul este reciproc?', var: ['ne respectăm unul pe altul', 'doar copiii îi respectă pe adulți', 'respectul se cumpără'], corect: 'ne respectăm unul pe altul', bine: 'Corect! Copiii îi respectă pe adulți, iar adulții îi respectă pe copii.', rau: 'Reciproc înseamnă în ambele sensuri: și adulții îi respectă pe copii, și copiii pe adulți.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să crezi că, dacă n-ai spus nimic urât, ai fost respectuos. Imitarea, oftatul, privirea pe sus sau ignorarea rănesc la fel de tare ca o jignire.', s: { obiecte: [et('n', 'N-am zis nimic urât!', 312, 110, '#fee2e2', 28), et('n2', 'Dar m-am strâmbat? Am ignorat?', 312, 220, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: vorbele despre cineva care nu e de față. Dacă râzi de un coleg pe la spate, el nu află, dar lipsa de respect există. Un test simplu: aș spune asta și dacă el ar fi aici?', s: { obiecte: [ob('ureche', '👂', 'aș spune asta și în fața lui?', 312, 160, 120)] } },
  { c: 'B', q: { text: 'Colegii râd de cineva pe la spate. El nu află. E lipsă de respect?', var: ['da, chiar dacă nu află', 'nu, pentru că nu aude', 'doar dacă se supără'], corect: 'da, chiar dacă nu află', bine: 'Corect! Respectul nu depinde de cine ne aude. Ținem seama de om și când nu e de față.', rau: 'Lipsa de respect există și când omul nu aude. Testul: aș spune asta și în fața lui?' } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă eu sunt cel care nu e respectat? Cum mă apăr fără să fiu și eu nepoliticos?' },
  { c: 'B', poza: 'arata', t: 'Respectul începe și cu tine. Spui calm și clar: Nu-mi place cum îmi vorbești. Te rog să te oprești. Dacă nu se oprește, te îndepărtezi și ceri ajutorul unui adult de încredere. Nu răspunzi cu jigniri.', s: { obiecte: [et('c1', 'Nu-mi place cum îmi vorbești.', 312, 90, '#bfdbfe', 24), et('c2', 'Te rog să te oprești.', 312, 160, '#bfdbfe', 24), ob('ad', '🧑‍🏫', 'altfel, cer ajutorul unui adult', 312, 270, 60)] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, o provocare pentru tine: săptămâna respectului. În fiecare zi alegi un loc și un semn de respect. Acasă, la școală, pe drum, în parc și față de tine.', s: { obiecte: SAPTAMANA } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep cu șoferul autobuzului. Nu i-am spus niciodată mulțumesc!' },
  { c: 'B', q: { text: 'Care este un semn de respect față de tine însuți?', var: ['nu las pe nimeni să mă jignească', 'îi jignesc primul pe alții', 'fac tot ce mi se cere'], corect: 'nu las pe nimeni să mă jignească', bine: 'Bravo! Cine se respectă pe sine spune calm nu jignirilor și cere ajutor la nevoie.', rau: 'Respectul față de tine nu înseamnă să-i jignești pe alții și nici să faci orice ți se cere. Înseamnă să nu lași pe nimeni să te jignească.' } },
  { c: 'B', poza: 'bucuros', t: 'Și Amira? Peste o lună citea aproape fără greșeli. Băiatul care o imitase și-a cerut iertare. Iar clasa a învățat de la ea câteva cuvinte în limba ei. Respectul i-a apropiat pe toți.', s: { obiecte: [ob('a', '👧', 'Amira', 220, 160, 100), ob('p', '🧒', 'Petru', 400, 160, 100), ob('inima', '💛', '', 312, 280, 60)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre respect.', s: { obiecte: [], card: { titlu: '⭐ Respectul și lipsa de respect', randuri: ['Fiecare om are demnitate: aceeași valoare pentru toți.', 'Respectul se vede în vorbe, în ton și gesturi, în fapte.', 'Jignirea, batjocura, imitarea și ignorarea arată lipsă de respect.', 'Discriminarea: îl tratez mai rău pe cineva pentru că e altfel.', 'Respectul e pentru toți, e reciproc și începe cu mine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Respectul înseamnă să recunoști că fiecare om are valoare și să ții seama de el.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este opusul respectului?', null, 'lipsa de respect', ['curajul', 'bunătatea']),
    b('Care vorbă arată respect?', null, 'mulțumesc', ['taci', 'pleacă de aici'], 'Te rog și mulțumesc sunt semne de respect.'),
    b('Banca din parc este:', null, 'a tuturor', ['a nimănui', 'a celui mai rapid'], 'Bunurile comune sunt ale tuturor. Le păstrăm întregi.'),
    // mediu
    e('Valoarea pe care o are fiecare om se numește:', null, 'demnitate', ['avere', 'notă'], 'Demnitatea o avem toți la fel, doar pentru că suntem oameni.'),
    e('Îi strâmbi vorbirea unui coleg. Aceasta este...', null, 'batjocură prin imitare', ['o glumă bună', 'un semn de respect'], 'Imitarea care râde de cineva îl rănește.'),
    e('Cineva e tratat mai rău pentru că vine din altă țară. Aceasta este:', null, 'discriminare', ['toleranță', 'cooperare'], 'Discriminarea înseamnă să tratezi pe cineva mai rău pentru că e altfel.'),
    // de gândire
    e('Nu ești prieten cu un coleg. Trebuie să-l respecți?', null, 'da, respectul e pentru toți', ['nu, doar pe prieteni', 'doar dacă îmi dă ceva'], 'Prietenii ți-i alegi. Respectul îl datorezi tuturor.'),
    e('Un test pentru vorbele despre cineva care nu e de față:', null, 'aș spune asta și în fața lui?', ['mă aude cineva?', 'râd și alții?'], 'Respectul nu depinde de cine ne aude.'),
  ];
}
