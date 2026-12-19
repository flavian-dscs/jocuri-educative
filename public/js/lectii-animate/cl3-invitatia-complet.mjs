// Limba și literatura română, clasa a III-a: Invitația, pe larg – textul funcțional (invitația față de felicitare și
// anunț); gazda, invitatul, destinatarul; așezarea în pagină: titlul, adresarea cu virgulă (Dragă Maia, Dragi colegi),
// miezul invitației (Ce? Când? Unde?), scrierea datei (luna cu literă mică) și a orei exacte, adresa completă;
// detaliile utile, rugămintea de confirmare cu termen, încheierea și semnătura; verificăm o invitație cu greșeli;
// capcane: invitația confundată cu anunțul, amestecul tu – dumneavoastră în invitația oficială, invitația trimisă
// prea târziu; răspunsul scris la o invitație; aplicăm: invitația clasei pentru părinți la o expoziție.
// Invitațiile sunt originale; Ursul păcălit de vulpe este povestea lui Ion Creangă. Profesor: Bipo.
import { FINAL, coloanaCuv, randCuv, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-invitatia-complet', baza: 'cl3-invitatia', titlu: 'Invitația: totul ca invitatul să vină pregătit', icon: '💌', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-invitatia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const rd = (k, w, y, x = 312, m = 16, extra = {}) => ({ k, w, box: true, m, x, y, bg: '#f8fafc', ...extra });
const TEXTE = coloanaCuv([
  ['t1', '🎉 Felicitarea: transmite urări.'],
  ['t2', '📢 Anunțul: dă o veste tuturor.'],
  ['t3', '💌 Invitația: cheamă pe cineva la un eveniment.'],
], 100, { m: 21, bg: '#e0f2fe' }, 95);
const ROLURI = rand([['g', '🧒', 'gazda: Tudor'], ['ic', '💌', 'invitația'], ['iv', '👧', 'invitatul: Maia']], 170, { m: 90 });
const INV = [
  { k: 'ie', e: '🎭', x: 45, y: 32, m: 40 },
  { k: 'i0', w: 'INVITAȚIE', m: 24, c: '#fde68a', x: 312, y: 28 },
  rd('i1', 'Dragă Maia,', 68, 140, 18),
  rd('i2', 'Te invit la spectacolul de păpuși pregătit de mine și de sora mea!', 108, 312, 15),
  rd('i3', 'Când: duminică, 9 martie, la ora 17', 148),
  rd('i4', 'Unde: la mine acasă, pe strada Teilor, numărul 4', 188),
  rd('i5', 'Vei vedea povestea Ursul păcălit de vulpe, cu păpuși făcute de noi.', 228, 312, 15),
  rd('i6', 'Adu-ți perna preferată: vom sta pe covor.', 268),
  rd('i7', 'Te rog să-mi spui până vineri dacă poți veni.', 308),
  rd('i8', 'Te aștept cu drag,', 348, 480),
  rd('i9', 'Tudor', 385, 480),
];
const lum = (chei) => cu(INV, chei, { lumina: true, bg: '#fde68a' });
const DRAGA = [
  ...randCuv([['dr1', 'Dragă Radu,'], ['dr2', 'Dragă Maia,']], 110, { m: 26, bg: '#bfdbfe' }),
  ...randCuv([['dr3', 'Dragi colegi,'], ['dr4', 'Dragi părinți,']], 250, { m: 26, bg: '#bbf7d0' }),
];
const LIPSA = [
  { k: 'le', e: '🎂', x: 50, y: 50, m: 50 },
  rd('l1', 'Dragă Ana,', 80, 200, 20),
  rd('l2', 'Te invit la ziua mea!', 140, 312, 20),
  rd('l3', 'Când: sâmbătă, ora 5', 200, 312, 20),
  rd('l4', 'Vom avea tort și jocuri.', 260, 312, 20),
  rd('l5', 'Te aștept!', 320, 450, 20),
];
const INDREPTATA = [
  { k: 'le', e: '🎂', x: 50, y: 40, m: 50 },
  rd('l1', 'Dragă Ana,', 45, 200, 18),
  rd('l2', 'Te invit la ziua mea, sâmbătă, 17 mai, la ora 17,', 95, 312, 16, { bg: '#bbf7d0' }),
  rd('l3', 'la locul de joacă din parcul de lângă școală.', 140, 312, 16, { bg: '#bbf7d0' }),
  rd('l4', 'Vom avea tort și jocuri.', 190, 312, 18),
  rd('l6', 'Spune-mi până joi dacă poți veni.', 240, 312, 18, { bg: '#bbf7d0' }),
  rd('l5', 'Te aștept cu drag,', 295, 450, 18),
  rd('l7', 'Matei', 340, 450, 18, { bg: '#bbf7d0' }),
];
const ANUNT = [
  { k: 'an1', w: '📢 Sâmbătă are loc târgul de jucării. Intrarea este liberă.', box: true, bg: '#fde68a', m: 17, x: 312, y: 110 },
  { k: 'an2', w: '💌 Dragă Ana, te invit sâmbătă la târg, cu mine!', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 260 },
];
const OFICIALA = [
  { k: 'oe', e: '🎄', x: 50, y: 50, m: 50 },
  rd('o1', 'Stimată doamnă directoare,', 60, 260, 19),
  rd('o2', 'Vă invităm la serbarea de Crăciun a clasei noastre.', 125, 312, 17),
  rd('o3', 'Vă rugăm să ne spuneți până luni dacă veniți.', 185, 312, 17),
  rd('o4', 'Vă așteptăm cu drag!', 260, 170, 19, { bg: '#bbf7d0' }),
  rd('o5', 'Te așteptăm!', 260, 460, 19, { bg: '#fecaca', tai: true }),
  rd('o6', 'Elevii clasei a III-a B', 335, 440, 18),
];
const BILET = [
  { k: 'be', e: '📝', x: 312, y: 50, m: 60 },
  rd('b1', 'Dragă Tudor,', 115, 200, 19),
  rd('b2', 'Mulțumesc pentru invitație!', 170, 312, 19),
  rd('b3', 'Vin cu mare drag și aduc perna cu stele.', 225, 312, 19),
  rd('b4', 'Maia', 300, 450, 19),
];
const EXPO = [
  { k: 'xe', e: '🌷', x: 45, y: 32, m: 40 },
  { k: 'x0', w: 'INVITAȚIE', m: 24, c: '#fde68a', x: 312, y: 28 },
  rd('x1', 'Dragi părinți,', 72, 150, 18),
  rd('x2', 'Vă invităm la expoziția de desene „Primăvara în culori”,', 117, 312, 15),
  rd('x3', 'vineri, 4 aprilie, la ora 16, în holul școlii.', 160, 312, 15),
  rd('x4', 'Vă vom prezenta desenele și vă vom servi cu limonadă.', 203, 312, 15),
  rd('x5', 'Vă rugăm să ne anunțați până miercuri dacă veniți.', 246, 312, 15),
  rd('x6', 'Vă așteptăm cu drag!', 300, 440, 17),
  rd('x7', 'Elevii clasei a III-a A', 345, 440, 17),
];
const lumExpo = (chei) => cu(EXPO, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să scriem o invitație. Invitația este un text funcțional, adică un text care ne ajută într-o situație din viața de zi cu zi.', s: { obiecte: [{ k: 'ic', e: '💌', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și felicitarea și anunțul sunt texte funcționale?' },
  { c: 'B', poza: 'arata', t: 'Da! Dar fiecare are rolul lui. Felicitarea transmite urări. Anunțul dă o veste tuturor. Invitația cheamă o persoană anume la un eveniment.', s: { obiecte: TEXTE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Câteva cuvinte noi. Gazda este cel care organizează evenimentul și invită. Invitatul este cel chemat. El este și destinatarul invitației, adică persoana care o primește.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Iată invitația lui Tudor pentru colega lui, Maia. Sus, la mijloc, scrie titlul: Invitație. Dedesubt, în stânga, adresarea: Dragă Maia, urmată de virgulă.', s: { obiecte: lum(['i0', 'i1']) } },
  { c: 'B', poza: 'arata', t: 'Observă: spunem dragă și unui băiat, și unei fete: Dragă Radu, Dragă Maia. Când invităm mai multe persoane, scriem: Dragi colegi sau Dragi părinți.', s: { obiecte: DRAGA } },
  { c: 'B', q: { text: 'Cum începe o invitație pentru toți colegii de clasă?', rostit: null, var: ['Dragi colegi,', 'Dragă coleg,', 'Hei, toată lumea!'], corect: 'Dragi colegi,', bine: 'Corect! Pentru mai multe persoane spunem dragi, apoi punem virgulă.', rau: 'Dragă coleg e pentru o singură persoană. Pentru toată clasa scriem: Dragi colegi, cu virgulă.' } },
  { c: 'B', poza: 'arata', t: 'Urmează miezul invitației, care răspunde la trei întrebări. Ce? Un spectacol de păpuși. Când? Duminică, nouă martie, la ora șaptesprezece. Unde? La Tudor acasă, pe strada Teilor, numărul patru.', s: { obiecte: lum(['i2', 'i3', 'i4']) } },
  { c: 'B', poza: 'arata', t: 'Atenție la dată: scriem ziua, apoi luna, cu literă mică: nouă martie. Ora o scriem exact. Și pentru că Maia nu a mai fost la Tudor, el scrie adresa completă.', s: { obiecte: lum(['i3', 'i4']) } },
  { c: 'B', q: { text: 'Cum se scrie numele lunii în dată?', rostit: null, var: ['cu literă mică', 'cu literă mare', 'numai cu majuscule'], corect: 'cu literă mică', bine: 'Bravo! Scriem nouă martie, cu m mic. Lunile anului se scriu cu literă mică.', rau: 'Lunile anului se scriu cu literă mică: nouă martie, doisprezece aprilie.' } },
  { c: 'B', poza: 'arata', t: 'Apoi Tudor adaugă detalii utile. Ce va fi acolo: povestea Ursul păcălit de vulpe, cu păpuși făcute de ei. Și ce să aducă Maia: perna preferată, pentru că vor sta pe covor.', s: { obiecte: lum(['i5', 'i6']) } },
  { c: 'B', poza: 'arata', t: 'Spre final vine rugămintea de confirmare, cu un termen: Te rog să-mi spui până vineri dacă poți veni. Termenul este ziua până la care gazda așteaptă răspunsul.', s: { obiecte: lum('i7') } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, în dreapta jos, stau formula de încheiere, Te aștept cu drag, și semnătura: Tudor. Fără semnătură, Maia nu ar ști cine o invită!', s: { obiecte: lum(['i8', 'i9']) } },
  { c: 'B', q: { text: 'Până când trebuie să-i răspundă Maia lui Tudor?', rostit: null, var: ['până vineri', 'până duminică', 'nu trebuie'], corect: 'până vineri', bine: 'Bravo! Vineri este termenul. Spectacolul e duminică, așa că Tudor are timp să pregătească locuri pentru toți.', rau: 'Rândul de confirmare spune: până vineri. Acesta este termenul. Spectacolul e abia duminică.' }, s: { obiecte: INV } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum verificăm împreună invitația scrisă de Matei pentru Ana. Citește-o cu atenție și caută ce lipsește.', s: { obiecte: LIPSA } },
  { c: 'C', poza: 'gandeste', t: 'Lipsește locul! Ana nu știe unde să vină.' },
  { c: 'B', poza: 'arata', t: 'Bravo, asta e prima problemă! Dar mai sunt. Care sâmbătă? Lipsește data. Și ora cinci poate fi dimineața sau după-amiaza: scriem ora șaptesprezece.', s: { obiecte: cu(LIPSA, 'l3', { lumina: true, bg: '#fecaca' }) } },
  { c: 'B', q: { text: 'Ce mai lipsește la sfârșitul invitației lui Matei?', rostit: null, var: ['semnătura', 'adresarea', 'evenimentul'], corect: 'semnătura', bine: 'Corect! Invitația se oprește la Te aștept, fără nume. Ana nu știe cine o invită.', rau: 'Adresarea și evenimentul există. Lipsește semnătura: Ana nu știe cine o invită.' }, s: { obiecte: cu(LIPSA, 'l5', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Iată invitația îndreptată: data, ora exactă, locul, rugămintea de confirmare și semnătura. Acum Ana are tot ce îi trebuie.', s: { obiecte: INDREPTATA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: confundăm invitația cu anunțul. Anunțul se adresează tuturor și nu are adresare. Invitația se adresează cuiva anume: Dragă Ana, te invit.', s: { obiecte: ANUNT } },
  { c: 'B', q: { text: '„Joi, la ora 12, are loc serbarea școlii. Intrarea este liberă.” Ce fel de text este?', rostit: 'Joi, la ora douăsprezece, are loc serbarea școlii. Intrarea este liberă. Ce fel de text este?', var: ['anunț', 'invitație', 'felicitare'], corect: 'anunț', bine: 'Bravo! Nu se adresează cuiva anume și nu cere confirmare. Este un anunț pentru toți.', rau: 'Textul nu are adresare și nu cheamă pe cineva anume. Dă o veste tuturor, deci este un anunț.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană apare la invitația oficială. Dacă am început cu dumneavoastră, rămânem așa până la sfârșit: Vă invităm, Vă rugăm, Vă așteptăm. Nu amestecăm cu Te așteptăm!', s: { obiecte: OFICIALA } },
  { c: 'B', q: { text: 'Ce încheiere se potrivește invitației către doamna directoare?', rostit: null, var: ['Vă așteptăm cu drag!', 'Te așteptăm!', 'Pa, pa!'], corect: 'Vă așteptăm cu drag!', bine: 'Corect! Am început cu forma de politețe și o păstrăm până la semnătură.', rau: 'Doamnei directoare îi scriem cu dumneavoastră până la capăt: Vă așteptăm cu drag!' }, s: { obiecte: cu(OFICIALA, 'o4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: invitația trimisă prea târziu. Dacă o primești cu o zi înainte, poate ai deja alt program. Invitația se trimite din timp, de obicei cu o săptămână înainte.', s: { obiecte: [{ k: 'ce', e: '📅', x: 312, y: 150, m: 130 }, { k: 'cw', w: 'cu o săptămână înainte', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 310 }] } },
  { c: 'B', poza: 'arata', t: 'Iar când primim noi o invitație, răspundem până la termen. Răspunsul poate fi scris, pe un bilet. Uite ce i-a scris Maia lui Tudor.', s: { obiecte: BILET } },
  { c: 'B', q: { text: 'Un alt prieten al lui Tudor nu poate veni la spectacol. Care răspuns e politicos?', rostit: null, var: ['Mulțumesc, dar plec la bunici.', 'Nu vin.', 'Nu răspund deloc.'], corect: 'Mulțumesc, dar plec la bunici.', bine: 'Bravo! Mulțumești, spui de ce nu poți și, dacă vrei, adaugi o urare.', rau: 'Un refuz politicos începe cu o mulțumire și spune motivul: Mulțumesc, dar plec la bunici.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scriem împreună o invitație adevărată. Clasa a treia A pregătește o expoziție de desene și îi invită pe părinți. Ce adresare alegem pentru toți părinții?', s: { obiecte: lumExpo(['x0', 'x1']).filter((o) => ['xe', 'x0', 'x1'].includes(o.k)) } },
  { c: 'C', poza: 'bucuros', t: 'Dragi părinți, urmat de virgulă!' },
  { c: 'B', poza: 'arata', t: 'Perfect! Părinții sunt adulți, deci le scriem cu forma de politețe: Vă invităm. Apoi răspundem la Ce? Când? Unde?, adăugăm un detaliu frumos și rugămintea de confirmare.', s: { obiecte: lumExpo(['x2', 'x3', 'x4', 'x5']).filter((o) => !['x6', 'x7'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'La final, Vă așteptăm cu drag! Semnează toți elevii clasei, pentru că toți invită. Apoi împodobim invitația cu flori desenate.', s: { obiecte: lumExpo(['x6', 'x7']) } },
  { c: 'B', q: { text: 'Până când trebuie să răspundă părinții?', rostit: null, var: ['până miercuri', 'până vineri', 'până în aprilie'], corect: 'până miercuri', bine: 'Corect! Termenul e miercuri, iar expoziția e vineri. Așa elevii știu câtă limonadă să pregătească.', rau: 'Rândul de confirmare spune: până miercuri. Vineri este ziua expoziției.' }, s: { obiecte: cu(EXPO, 'x5', { lumina: true, bg: '#fde68a' }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o invitație.', s: { obiecte: [], card: { titlu: '⭐ Invitația', randuri: ['Este un text funcțional: gazda cheamă un invitat la un eveniment.', 'Titlul și adresarea cu virgulă: Dragă Maia, Dragi părinți, Stimată doamnă.', 'Ce? Când? Unde? Data, ora exactă și locul.', 'Detaliile utile și rugămintea de confirmare, cu un termen.', 'Încheierea și semnătura. O trimitem din timp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Invitația are titlu, adresare, Ce? Când? Unde?, confirmare cu termen, încheiere și semnătură.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește cel care organizează evenimentul și invită?', null, 'gazda', ['invitatul', 'poștașul']),
    b('Ce semn punem după adresare?', null, 'virgula', ['punctul', 'semnul întrebării'], 'Scriem: Dragă Radu, cu virgulă.'),
    b('Cum începe o invitație pentru Radu?', null, 'Dragă Radu,', ['Stimată doamnă,', 'Dragi colegi,']),
    // mediu
    e('Sâmbătă are loc târgul cărții. Intrarea e liberă. Ce fel de text este?', null, 'anunț', ['invitație', 'felicitare'], 'Anunțul dă o veste tuturor și nu are adresare.'),
    e('Ce încheiere se potrivește unei invitații oficiale?', null, 'Vă așteptăm cu drag!', ['Te aștept!', 'Pa!'], 'În invitația oficială folosim forma de politețe până la capăt.'),
    e('Te rog să-mi spui până joi dacă vii. Ce este ziua de joi aici?', null, 'termenul', ['ziua petrecerii', 'semnătura'], 'Termenul e ziua până la care gazda așteaptă răspunsul.'),
    // de gândire
    e('Dragă Ana, te invit la ziua mea, sâmbătă, 3 mai, la ora 11. Spune-mi până joi dacă vii. Mara. Ce lipsește?', 'Dragă Ana, te invit la ziua mea, sâmbătă, trei mai, la ora unsprezece. Spune-mi până joi dacă vii. Mara. Ce lipsește?', 'locul', ['data', 'semnătura'], 'Caută răspunsul la întrebarea Unde?'),
    e('Cu cât timp înainte trimitem, de obicei, o invitație?', null, 'cu o săptămână', ['cu o oră', 'după eveniment'], 'Invitatul are nevoie de timp ca să se pregătească.'),
  ];
}
