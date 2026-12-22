// Opțional „Educație audiovizuală”, clasa a III-a: Dezinformarea audiovizuală: definiție, tipuri (imagini trucate,
// generate, scoase din context, știri inventate), medii; responsabilitatea; strategii de identificare și de apărare
// (indicii, verificarea sursei, întrebăm un adult). Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-dezinformarea', titlu: 'Adevărat sau fals? Imagini trucate și dezinformare', icon: '🔍', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-dezinformarea'] };
export const CAPITOLE = ['Pornim', 'Ce este dezinformarea', 'Feluri de fals', 'Indicii', 'Ne apărăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const TIPURI = coloanaCuv([['t1', '✂️ imagini trucate, modificate'], ['t2', '🤖 imagini generate de IA'], ['t3', '🕰️ imagini scoase din context'], ['t4', '📰 știri inventate, titluri care sperie']], 70, { m: 24, bg: '#fecdd3' }, 72);
const INDICII = coloanaCuv([['i1', '🙀 lucruri imposibile'], ['i2', '✋ mâini cu prea multe degete'], ['i3', '🔤 litere amestecate'], ['i4', '🌗 umbre ciudate'], ['i5', '⏩ Trimite repede la toți!']], 50, { m: 24, bg: '#fde68a' }, 64);
const PASII = coloanaCuv([['p1', '1. 🛑 Mă opresc'], ['p2', '2. 👤 Verific sursa'], ['p3', '3. 🔎 Caut în alte surse sigure'], ['p4', '4. 🧑‍🏫 Întreb un adult']], 70, { m: 26, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Azi ne antrenăm ochii de detectiv: învățăm să deosebim adevărul de fals în imagini și știri.', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri am văzut o poză cu o pisică mare cât o casă! Era adevărată?' },
  { c: 'B', poza: 'arata', t: 'Bună întrebare! Pisicile nu cresc cât casele. Imaginea a fost, cel mai probabil, modificată sau creată pe calculator. Hai să aflăm cum ne dăm seama.', s: { obiecte: [{ k: 'pisica', e: '🐈', x: 230, y: 130, m: 150 }, { k: 'casa', e: '🏠', x: 440, y: 200, m: 60 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Dezinformarea înseamnă informații false sau înșelătoare, răspândite intenționat, ca să păcălească oamenii.', s: { obiecte: [et('def', '🎭 fals + răspândit intenționat = dezinformare', 312, 150, '#fecdd3', 24)] } },
  { c: 'B', poza: 'arata', t: 'Uneori, cineva greșește fără să vrea și răspândește o informație greșită. Asta este o greșeală. Dezinformarea, însă, este făcută cu intenție.', s: { obiecte: [et('gr', '😕 greșeală: fără să vrea', 312, 110, '#e5e7eb', 26), et('dz', '🎭 dezinformare: cu intenție', 312, 220, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Ce este dezinformarea?', var: ['informații false, răspândite intenționat', 'o știre verificată', 'o poveste din manual'], corect: 'informații false, răspândite intenționat', bine: 'Corect! Dezinformarea vrea să păcălească.', rau: 'O știre verificată spune adevărul. Dezinformarea înseamnă informații false, răspândite intenționat.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Falsul are mai multe feluri. Unele imagini sunt trucate: o fotografie adevărată este modificată cu un program.', s: { obiecte: cu(TIPURI, 't1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alte imagini sunt generate de inteligența artificială. Arată ca niște fotografii, dar nu au fost făcute cu un aparat. Ce vedem în ele poate să nu fi existat niciodată.', s: { obiecte: cu(TIPURI, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori, imaginea este adevărată, dar scoasă din context. De exemplu, o fotografie veche, dintr-o altă țară, este prezentată ca fiind de azi, din orașul nostru.', s: { obiecte: cu(TIPURI, 't3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mai există știri inventate și titluri care sperie sau înfurie, ca să dăm repede clic și să le trimitem mai departe.', s: { obiecte: cu(TIPURI, 't4', { lumina: true }) } },
  { c: 'B', q: { text: 'O fotografie adevărată, dar veche, prezentată ca fiind de azi, este...', var: ['scoasă din context', 'o știre corectă', 'un desen'], corect: 'scoasă din context', bine: 'Bravo! Imaginea e reală, dar povestea spusă despre ea e falsă.', rau: 'Fotografia este reală, dar este pusă în alt loc și alt timp. Spunem că este scoasă din context.' }, s: { obiecte: TIPURI } },
  { c: 'B', poza: 'arata', t: 'Dezinformarea circulă prin multe medii: pe rețelele de socializare, în clipuri video, pe site-uri și în mesaje trimise de la unul la altul.', s: { obiecte: rand([['ret', '📱', 'rețele'], ['vid', '🎬', 'clipuri'], ['site', '🌐', 'site-uri'], ['msg', '💬', 'mesaje']], 150, { m: 80 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cum recunoaștem o imagine trucată sau generată? Căutăm indicii: lucruri imposibile, mâini cu prea multe degete, litere amestecate, umbre ciudate.', s: { obiecte: cu(INDICII, ['i1', 'i2', 'i3', 'i4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Încă un indiciu: mesajul ne grăbește. Trimite repede la toți! Ne face să ne temem sau să ne înfuriem. Când simți asta, oprește-te.', s: { obiecte: cu(INDICII, 'i5', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este un indiciu că o imagine poate fi falsă?', var: ['un om cu șase degete la o mână', 'o fotografie clară cu un copac', 'un desen semnat de autor'], corect: 'un om cu șase degete la o mână', bine: 'Bravo, ochi de detectiv! Detaliile imposibile sunt un indiciu de fals.', rau: 'Oamenii au cinci degete la o mână. Un detaliu imposibil ne arată că imaginea poate fi falsă.' }, s: { obiecte: INDICII } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Strategia detectivului are patru pași. Unu: mă opresc și nu trimit nimic mai departe imediat.', s: { obiecte: cu(PASII, 'p1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Doi: verific sursa. Cine a publicat? O instituție sau un site de știri cunoscut, ori un cont necunoscut? Trei: caut aceeași informație în alte surse de încredere.', s: { obiecte: cu(PASII, ['p2', 'p3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Patru: întreb un adult de încredere, un părinte sau învățătoarea. Împreună e mai ușor să aflăm adevărul.', s: { obiecte: cu(PASII, 'p4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu reușesc să aflu dacă e adevărat?' },
  { c: 'B', poza: 'arata', t: 'Atunci nu trimiți mai departe. Aceasta este responsabilitatea noastră: cine răspândește un fals ajută, chiar fără să vrea, la păcălirea altora.', s: { obiecte: [et('resp', '🛑 Nu trimit ce nu am verificat', 312, 150, '#bbf7d0', 30)] } },
  { c: 'B', q: { text: 'Primești un clip uimitor și nu știi cine l-a făcut. Ce faci?', var: ['verific sursa și întreb un adult', 'îl trimit imediat tuturor', 'cred tot ce văd'], corect: 'verific sursa și întreb un adult', bine: 'Perfect! Te-ai oprit, ai verificat și ai cerut ajutor.', rau: 'Un clip fără sursă poate fi fals. Întâi verificăm sursa și întrebăm un adult.' }, s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Joc la clasă: învățătoarea arată câteva imagini, unele reale, altele modificate. Voi căutați indiciile și spuneți: adevărat sau fals, și de ce.', s: { obiecte: [et('adev', '✅ adevărat', 190, 150, '#bbf7d0', 30), et('fals', '❌ fals', 434, 150, '#fecdd3', 30)] } },
  { c: 'C', poza: 'bucuros', t: 'Abia aștept! Am ochi de vultur!' },
  { c: 'B', q: { text: 'Ce înseamnă să fii responsabil cu informațiile?', var: ['nu trimit mai departe ce nu am verificat', 'trimit tot ce primesc', 'inventez știri amuzante'], corect: 'nu trimit mai departe ce nu am verificat', bine: 'Corect! Așa oprești falsul să ajungă la alții.', rau: 'Dacă trimitem tot, falsul se răspândește. Responsabil înseamnă să nu trimiți ce nu ai verificat.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte strategia detectivului de imagini.', s: { obiecte: [], card: { titlu: '⭐ Adevărat sau fals?', randuri: ['🎭 Dezinformarea: informații false, răspândite intenționat', '🖼️ Imagini trucate, generate sau scoase din context', '🔍 Caut indicii și verific sursa', '🛑 Nu trimit mai departe ce nu am verificat'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Mă opresc, verific sursa, caut în alte surse sigure și întreb un adult. Nu trimit ce nu am verificat.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Dezinformarea este...', 'informație falsă răspândită intenționat', ['o greșeală de scriere', 'o știre verificată']),
    e('O imagine modificată cu un program este...', 'trucată', ['originală', 'statică']),
    e('O imagine creată de inteligența artificială...', 'poate arăta ca o fotografie reală', ['are mereu un semn', 'nu poate păcăli pe nimeni']),
    e('Primul pas când vezi o știre uimitoare:', 'mă opresc', ['o trimit', 'mă sperii']),
    e('Sursa unei informații înseamnă...', 'cine a publicat-o', ['cât e de lungă', 'ce culoare are']),
    e('Un mesaj care spune Trimite repede la toți! este...', 'un semn de alarmă', ['mereu adevărat', 'o regulă bună']),
    e('Cu cine verifici o informație îndoielnică?', 'cu un adult de încredere', ['cu un necunoscut online', 'cu nimeni']),
    e('Responsabil înseamnă să...', 'nu răspândesc ce nu am verificat', ['trimit tot', 'râd de alții']),
    e('O fotografie veche prezentată ca nouă este...', 'scoasă din context', ['generată de IA', 'un desen animat']),
  ];
}
