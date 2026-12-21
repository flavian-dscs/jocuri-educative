// Educație civică, clasa a IV-a: Apartenența europeană – România, membră a Uniunii Europene. Europa, continentul nostru;
// Uniunea Europeană: țări europene care au hotărât să lucreze împreună, pentru pace și o viață mai bună; 27 de țări
// membre, fiecare cu limba, drapelul și tradițiile ei; România membră din 1 ianuarie 2007 (împreună cu Bulgaria);
// cetățenii români sunt și cetățeni europeni; ce înseamnă pentru noi: călătorim, învățăm și lucrăm mai ușor în alte țări
// ale Uniunii, bani europeni pentru drumuri, școli, spitale; moneda euro (România folosește încă leul). Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-romania-in-ue', titlu: 'România, membră a Uniunii Europene', icon: '🇪🇺', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/tari-orase/', programa: ['4-civica-romania-in-ue'] };
export const CAPITOLE = ['Pornim', 'Uniunea Europeană', 'România în Uniune', 'Ce înseamnă pentru noi', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// drapelul Uniunii Europene: douăsprezece stele aurii în cerc, pe fond albastru
const stea = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.38 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
const UE = svg(`<rect width="150" height="100" fill="#003399"/>${Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; return `<polygon points="${stea(75 + 33 * Math.sin(a), 50 - 33 * Math.cos(a), 6.5)}" fill="#ffcc00"/>`; }).join('')}`, 150, 100);
const RO = svg('<rect width="50" height="100" fill="#002b7f"/><rect x="50" width="50" height="100" fill="#fcd116"/><rect x="100" width="50" height="100" fill="#ce1126"/>', 150, 100);
const steag = (k, img, x, y, m = 150, l) => ({ k, img, x, y, m, h: Math.round((m * 2) / 3), ...(l ? { l } : {}) });

const START = [steag('ue', UE, 200, 150, 180), steag('ro', RO, 440, 150, 150)];
const UNIUNE = [steag('ue', UE, 150, 120, 160), et('u1', 'țări din Europa', 440, 70, '#bfdbfe', 21), et('u2', 'care lucrează împreună', 440, 130, '#bfdbfe', 21), et('u3', 'pentru pace și o viață mai bună', 440, 190, '#bfdbfe', 19),
  et('u4', '27 de țări membre', 312, 290, '#fde68a', 24)];
const TARI = [ob('t1', '🇫🇷', 'Franța', 110, 110, 70), ob('t2', '🇩🇪', 'Germania', 250, 110, 70), ob('t3', '🇮🇹', 'Italia', 390, 110, 70), ob('t4', '🇪🇸', 'Spania', 530, 110, 70),
  ob('t5', '🇧🇬', 'Bulgaria', 180, 240, 70), ob('t6', '🇭🇺', 'Ungaria', 312, 240, 70), ob('t7', '🇬🇷', 'Grecia', 444, 240, 70)];
const INTRARE = [steag('ro', RO, 170, 130, 150), { k: 's', w: '➜', m: 44, x: 312, y: 130 }, steag('ue', UE, 454, 130, 150), et('i1', '1 ianuarie 2007', 312, 270, '#fde68a', 28)];
const NOI = [ob('n1', '🚌', 'călătorim ușor', 110, 120, 80), ob('n2', '🎓', 'învățăm', 250, 120, 80), ob('n3', '🛣️', 'drumuri, școli', 390, 120, 80), ob('n4', '🕊️', 'pace', 530, 120, 80)];
const BANI = [ob('b1', '💶', 'euro: în multe țări din Uniune', 170, 140, 100), ob('b2', '🪙', 'leul: în România', 454, 140, 100)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi aflăm că România face parte dintr-o familie mare de țări: Uniunea Europeană.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Am văzut steagul albastru cu stele lângă tricolor, pe clădirea primăriei. Asta e?' },

  // Uniunea Europeană
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact, acela e drapelul Uniunii Europene. Uniunea Europeană este o uniune de țări din Europa care au hotărât să lucreze împreună, pentru pace, prietenie și o viață mai bună. Acum are douăzeci și șapte de țări membre.', s: { obiecte: UNIUNE } },
  { c: 'B', poza: 'arata', t: 'Câteva țări membre sunt Franța, Germania, Italia, Spania, Grecia, iar dintre vecinii noștri, Bulgaria și Ungaria. Fiecare țară își păstrează limba, drapelul, tradițiile și conducătorii ei.', s: { obiecte: TARI } },
  { c: 'C', poza: 'gandeste', t: 'Și cum se înțeleg între ei, dacă vorbesc atâtea limbi?' },
  { c: 'B', poza: 'arata', t: 'Folosesc traducători, iar mulți oameni învață limbi străine. De aceea e bine să înveți la școală o limbă străină: îți deschide drumul spre alți oameni.' },
  { c: 'B', q: { text: 'Ce este Uniunea Europeană?', var: ['o uniune de țări care lucrează împreună', 'o țară foarte mare', 'un oraș din Europa'], corect: 'o uniune de țări care lucrează împreună', bine: 'Corect! Sunt țări diferite, care au hotărât să colaboreze.', rau: 'Uniunea nu e o singură țară și nici un oraș. Este o uniune de țări europene care lucrează împreună.' } },
  { c: 'B', q: { text: 'Când o țară intră în Uniunea Europeană, ce păstrează?', var: ['limba, drapelul și tradițiile ei', 'nimic, devine altă țară', 'doar numele'], corect: 'limba, drapelul și tradițiile ei', bine: 'Bravo! Țările lucrează împreună, dar fiecare rămâne ea însăși.', rau: 'O țară nu-și pierde nimic din ce are. Își păstrează limba, drapelul și tradițiile.' }, s: { obiecte: TARI } },

  // România în Uniune
  { cap: 2, c: 'B', poza: 'arata', t: 'România a devenit membră a Uniunii Europene pe întâi ianuarie două mii șapte, în aceeași zi cu Bulgaria. De atunci, cetățenii români sunt și cetățeni europeni.', s: { obiecte: INTRARE } },
  { c: 'C', poza: 'bucuros', t: 'Deci noi suntem și cetățeni români, și cetățeni europeni!' },
  { c: 'B', q: { text: 'Din ce an este România membră a Uniunii Europene?', var: [2007, 1918, 1859], corect: 2007, bine: 'Corect! Din două mii șapte, de la întâi ianuarie.', rau: 'O mie nouă sute optsprezece este anul Marii Uniri, iar o mie opt sute cincizeci și nouă, al Unirii Principatelor. România a intrat în Uniune în două mii șapte.' }, s: { obiecte: INTRARE } },

  // Ce înseamnă pentru noi
  { cap: 3, c: 'B', poza: 'arata', t: 'Ce înseamnă asta pentru noi? Oamenii pot călători, învăța și lucra mai ușor în celelalte țări ale Uniunii. Iar Uniunea ajută cu bani la construirea unor drumuri, școli și spitale.', s: { obiecte: NOI } },
  { c: 'B', poza: 'arata', t: 'Multe țări din Uniune folosesc aceeași monedă, euro. România folosește încă moneda ei, leul. Așa că, la noi, la magazin plătim tot în lei.', s: { obiecte: BANI } },
  { c: 'B', q: { text: 'Ce monedă folosim în România?', var: ['leul', 'euro', 'dolarul'], corect: 'leul', bine: 'Corect! Euro se folosește în multe țări din Uniune, dar România folosește încă leul.', rau: 'Euro se folosește în alte țări din Uniune. În România plătim cu lei.' }, s: { obiecte: BANI } },
  { c: 'B', poza: 'arata', t: 'Cel mai important lucru: țările Uniunii rezolvă neînțelegerile prin discuții, nu prin războaie. Oameni care vorbesc limbi diferite lucrează împreună, ca o echipă.', s: { obiecte: cu(NOI, 'n4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este unul dintre scopurile Uniunii Europene?', var: ['pacea între țări', 'să aibă toți aceeași limbă', 'să nu mai existe țări'], corect: 'pacea între țări', bine: 'Bravo! Uniunea a pornit chiar din dorința de a păstra pacea în Europa.', rau: 'Fiecare țară își păstrează limba și rămâne țară. Un scop important al Uniunii este pacea.' } },
  { c: 'C', poza: 'bucuros', t: 'Ca la noi în clasă: suntem diferiți, dar lucrăm împreună la proiecte!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre România și Uniunea Europeană.', s: { obiecte: [], card: { titlu: '⭐ România în Uniunea Europeană', randuri: ['Uniunea Europeană: țări din Europa care lucrează împreună.', 'Fiecare țară își păstrează limba, drapelul și tradițiile.', 'România este membră din 1 ianuarie 2007.', 'Românii sunt și cetățeni europeni.', 'Scopuri: pace, prietenie, o viață mai bună.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Uniunea Europeană este o uniune de țări din Europa. România este membră din două mii șapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În ce an a intrat România în Uniunea Europeană?', null, 2007, [1990, 2020]),
    e('Ce altă țară a intrat în Uniune în aceeași zi cu România?', null, 'Bulgaria', ['Franța', 'Serbia'], 'România și Bulgaria au intrat în Uniune în aceeași zi.'),
    e('Cetățenii români sunt și...', null, 'cetățeni europeni', ['cetățeni ai Americii', 'turiști'], 'Din două mii șapte, românii sunt și cetățeni europeni.'),
    e('Ce monedă folosim în România?', null, 'leul', ['euro', 'lira'], 'Euro se folosește în multe țări din Uniune, dar România folosește leul.'),
    e('Care este un scop al Uniunii Europene?', null, 'pacea', ['războiul', 'certurile'], 'Țările Uniunii rezolvă neînțelegerile prin discuții.'),
    e('Care țară este membră a Uniunii Europene?', null, 'Italia', ['Serbia', 'Ucraina'], 'Italia este membră a Uniunii Europene. Serbia și Ucraina nu sunt membre.'),
  ];
}
