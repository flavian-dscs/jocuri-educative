// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Reflectează și Comunică: prezentăm proiectul.
// Ce am putea face mai bine? Prezentarea proiectului realizat (ce spunem, cum vorbim); reflecția asupra
// proiectului (ce a mers bine, ce a fost greu, ce am putea face mai bine); feedbackul dat și primit. Profesor: Bufi.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-prezentare-reflectie', titlu: 'Reflectează și Comunică: prezentăm proiectul. Ce am putea face mai bine?', icon: '📣', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-prezentarea-si-reflectia'] };
export const CAPITOLE = ['Pornim', 'Ce prezentăm', 'Cum vorbim', 'Reflectăm', 'Feedbackul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PREZ = coloanaCuv([['p1', '1. 🔍 problema observată'], ['p2', '2. 💡 ideea noastră'], ['p3', '3. 🛠️ ce am făcut'], ['p4', '4. 🌟 ce s-a schimbat'], ['p5', '5. 🙏 mulțumiri']], 50, { m: 22, bg: '#bfdbfe' }, 64);
const VORBIM = coloanaCuv([['v1', '🔊 tare, clar și rar'], ['v2', '👀 privim publicul'], ['v3', '🤝 fiecare spune o parte'], ['v4', '🔁 exersăm dinainte']], 80, { m: 24, bg: '#bbf7d0' }, 70);
const REFL = coloanaCuv([['r1', '✅ Ce a mers bine?'], ['r2', '🧗 Ce a fost greu?'], ['r3', '🎓 Ce am învățat?'], ['r4', '🔧 Ce am putea face mai bine?']], 80, { m: 24, bg: '#fde68a' }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Proiectul clasei e gata: colțul de lectură pentru cei mici. Azi facem ultimii doi pași: Reflectează și Comunică.', s: { obiecte: [{ k: 'carti', e: '📚', x: 200, y: 150, m: 120 }, { k: 'mega', e: '📣', x: 430, y: 150, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am terminat! Acum putem să ne odihnim, nu?' },
  { c: 'B', poza: 'bucuros', t: 'Puțin! Dar mai întâi le povestim și altora ce am făcut. Poate îi inspirăm. Și ne gândim ce putem face și mai bine data viitoare.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Comunică înseamnă să prezentăm proiectul. O prezentare bună are cinci părți: problema observată, ideea noastră, ce am făcut, ce s-a schimbat și mulțumiri pentru cei care ne-au ajutat.', s: { obiecte: PREZ } },
  { c: 'B', poza: 'arata', t: 'De exemplu: Am observat că cei mici nu aveau cărți în clasă. Ne-am gândit la un colț de lectură. Am strâns, am reparat și am aranjat cărțile. Acum cei mici citesc în fiecare pauză mare. Le mulțumim părinților pentru cărți!', s: { obiecte: cu(PREZ, ['p1', 'p2', 'p3', 'p4', 'p5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ca să înțeleagă toți, arătăm și imagini: un afiș, desene, macheta sau fotografii. Fotografiem oameni doar dacă ei sunt de acord.', s: { obiecte: [{ k: 'afis', e: '🖼️', x: 156, y: 150, m: 100 }, { k: 'desen', e: '🖍️', x: 312, y: 150, m: 100 }, { k: 'foto', e: '📷', x: 468, y: 150, m: 100 }, et('acord', 'fotografii doar cu acordul lor', 312, 300, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Ce trebuie să cuprindă o prezentare bună a proiectului?', var: ['problema și ce s-a schimbat', 'gluma despre un coleg', 'numai lista cu greșelile altora'], corect: 'problema și ce s-a schimbat', bine: 'Corect! Arătăm de la ce problemă am pornit și ce s-a schimbat datorită proiectului.', rau: 'Nu glumim pe seama colegilor și nu căutăm greșelile altora. Arătăm problema, ideea, ce am făcut și ce s-a schimbat.' }, s: { obiecte: PREZ } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Mie mi-e cam frică să vorbesc în fața altor clase.' },
  { c: 'B', poza: 'arata', t: 'Este normal la început. Te ajută câteva lucruri. Vorbești tare, clar și rar. Privești oamenii din public. Fiecare membru al echipei spune o parte. Și exersați de câteva ori înainte.', s: { obiecte: VORBIM } },
  { c: 'B', poza: 'arata', t: 'Respiră adânc înainte să începi. Și amintește-ți: nu e un examen. Povestești despre un lucru frumos, pe care l-ați făcut chiar voi.', s: { obiecte: cu(VORBIM, 'v4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, întrebați publicul: Aveți întrebări? Răspundeți pe scurt. Iar dacă nu știți un răspuns, spuneți cinstit: Nu știm încă, dar aflăm.', s: { obiecte: [{ k: 'intreb', e: '🙋', x: 312, y: 130, m: 120 }, et('aveti', 'Aveți întrebări?', 312, 290, '#bfdbfe', 30)] } },
  { c: 'B', q: { text: 'Cum vorbim când prezentăm?', var: ['tare, clar și rar, privind publicul', 'foarte repede, cu ochii în foaie', 'în șoaptă, cu spatele la public'], corect: 'tare, clar și rar, privind publicul', bine: 'Bravo! Așa te aud și te înțeleg toți.', rau: 'Dacă vorbim repede, în șoaptă sau cu ochii în foaie, publicul nu ne înțelege. Vorbim tare, clar și rar, privind oamenii.' }, s: { obiecte: VORBIM } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, pasul Reflectează. Echipa se adună și își pune patru întrebări: Ce a mers bine? Ce a fost greu? Ce am învățat? Ce am putea face mai bine data viitoare?', s: { obiecte: REFL } },
  { c: 'B', poza: 'arata', t: 'Clasa a răspuns așa. A mers bine: cei mici vin cu drag la colțul de lectură. A fost greu: la început am strâns prea puține cărți. Data viitoare: punem afișul mai devreme și la intrarea în școală.', s: { obiecte: [et('b1', '✅ cei mici citesc cu drag', 312, 100, '#bbf7d0', 24), et('b2', '🧗 la început, prea puține cărți', 312, 190, '#fecdd3', 24), et('b3', '🔧 afișul, mai devreme și la intrare', 312, 280, '#fde68a', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar dacă recunoaștem ce a fost greu, nu înseamnă că am greșit?' },
  { c: 'B', poza: 'arata', t: 'Greșelile ne învață cel mai mult! Când reflectăm, nu căutăm vinovați. Căutăm cum să facem data viitoare un proiect și mai bun.', s: { obiecte: cu(REFL, 'r4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întrebare ne punem când reflectăm asupra proiectului?', var: ['Ce am putea face mai bine?', 'Cine e de vină?', 'Când e vacanța?'], corect: 'Ce am putea face mai bine?', bine: 'Perfect! Așa, fiecare proiect îl face pe următorul mai bun.', rau: 'Nu căutăm vinovați. Ne întrebăm ce a mers bine și ce am putea face mai bine.' }, s: { obiecte: REFL } },
  { cap: 4, c: 'B', poza: 'arata', t: 'La final, cei din public ne pot da feedback, adică părerea lor. Un feedback bun e blând și folositor. Începe cu: Mi-a plăcut... și continuă cu: Aș propune...', s: { obiecte: [et('f1', '💚 Mi-a plăcut...', 312, 110, '#bbf7d0', 30), et('f2', '💡 Aș propune...', 312, 230, '#fde68a', 30)] } },
  { c: 'B', poza: 'arata', t: 'Când primim feedback, ascultăm până la capăt, mulțumim și notăm ideile. Nu ne certăm cu cel care ne-a dat o idee. Apoi ne gândim, în echipă, ce folosim din ea.' },
  { c: 'C', poza: 'gandeste', t: 'Un coleg a spus că scrisul de pe afișul nostru e prea mic. Nu mi-a plăcut să aud asta.' },
  { c: 'B', poza: 'arata', t: 'Te înțeleg. Dar uite, ideea lui chiar ne ajută: data viitoare scriem mai mare, ca să poată citi toți afișul.' },
  { c: 'B', q: { text: 'Care este un feedback blând și folositor?', var: ['Mi-a plăcut afișul. Aș propune un scris mai mare.', 'E urât tot.', 'Nu mă interesează.'], corect: 'Mi-a plăcut afișul. Aș propune un scris mai mare.', bine: 'Bravo! Ai spus ce ți-a plăcut și ai dat o idee bună.', rau: 'Vorbele care jignesc nu ajută pe nimeni. Spunem ce ne-a plăcut și propunem ceva.' } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: prezintă familiei, în vreo două minute, un proiect al tău sau planul făcut în lecția trecută. La final, întreabă: Ce ți-a plăcut? Ce aș putea face mai bine? Notează răspunsurile.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧', x: 200, y: 150, m: 110 }, { k: 'carnet', e: '📒', x: 430, y: 150, m: 100 }, et('tema', 'prezint • întreb • notez', 312, 300, '#fde68a', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Diseară le prezint alor mei planul surprizei pentru bunici! Și îi rog să-mi dea feedback.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: comunicăm ca să-i inspirăm pe alții și reflectăm ca să creștem.', s: { obiecte: [], card: { titlu: '⭐ Reflectează și Comunică', randuri: ['Prezint: problema, ideea, ce am făcut, ce s-a schimbat', 'Vorbesc tare, clar și rar, privind publicul', 'Reflectez: ce a mers bine? ce am putea face mai bine?', 'Feedback: Mi-a plăcut... Aș propune...'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Prezentăm problema, ideea, ce am făcut și ce s-a schimbat. Reflectăm: ce a mers bine și ce am putea face mai bine.' });
  return [
    e('Cu ce începe prezentarea unui proiect?', 'cu problema observată', ['cu mulțumirile', 'cu o ceartă']),
    e('Cum vorbim în fața publicului?', 'tare, clar și rar', ['în șoaptă', 'foarte repede']),
    e('Unde privim când prezentăm?', 'spre public', ['în podea', 'pe geam']),
    e('Înainte de prezentare...', 'exersăm', ['ne certăm', 'fugim']),
    e('Pe cine fotografiem pentru afiș?', 'doar pe cei care sunt de acord', ['pe oricine', 'pe ascuns']),
    e('Când reflectăm, căutăm...', 'ce putem face mai bine', ['un vinovat', 'o scuză']),
    e('Greșelile dintr-un proiect...', 'ne învață', ['trebuie ascunse', 'nu contează']),
    e('Un feedback bun începe cu...', 'Mi-a plăcut...', ['E urât...', 'Nu merge...']),
    e('Când primești feedback...', 'asculți și mulțumești', ['te superi', 'te cerți']),
  ];
}
