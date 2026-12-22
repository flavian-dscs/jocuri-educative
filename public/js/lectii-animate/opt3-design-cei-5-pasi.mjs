// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Cei 5 pași ai metodei Design Thinking:
// Empatizează, Imaginează, Acționează, Reflectează, Comunică — urmăriți pe un exemplu din viața școlii
// (pauza plictisitoare a colegilor mai mici). Profesor: Bufi.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-cei-5-pasi', titlu: 'Cei 5 pași: Empatizează, Imaginează, Acționează, Reflectează, Comunică', icon: '🧭', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-cei-5-pasi'] };
export const CAPITOLE = ['Pornim', 'Empatizează', 'Imaginează', 'Acționează', 'Reflectează și Comunică', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PASII = rand([['emp', '💗', '1. Empatizează'], ['img', '💡', '2. Imaginează'], ['act', '🛠️', '3. Acționează'], ['ref', '🤔', '4. Reflectează'], ['com', '📣', '5. Comunică']], 150, { m: 70 });
const pas = (k) => cu(PASII, k, { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Azi îți arăt o hartă cu cinci pași. Cu ea, orice copil poate face o schimbare bună în jurul lui.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Metoda se numește Design Thinking, adică gândim ca niște inventatori care vor să-i ajute pe oameni. Cei cinci pași sunt: Empatizează, Imaginează, Acționează, Reflectează și Comunică.', s: { obiecte: PASII } },
  { c: 'C', poza: 'gandeste', t: 'Cinci pași? Pare mult. Cum îi țin minte?' },
  { c: 'B', poza: 'arata', t: 'Îi urmărim pe o poveste adevărată de școală. Copiii din clasa a treia au observat că, în pauză, colegii mai mici din clasa întâi stau pe margine și se plictisesc.', s: { obiecte: [{ k: 'curte', e: '🏫', x: 200, y: 140, m: 120 }, { k: 'mic', e: '🧒', x: 430, y: 160, m: 90 }, et('pl', 'pauza e plictisitoare', 430, 290, '#fecdd3', 24)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pas este Empatizează. Înseamnă să încerci să simți și să înțelegi ce simte celălalt. Observi, întrebi și asculți cu atenție.', s: { obiecte: pas('emp') } },
  { c: 'B', poza: 'arata', t: 'Copiii din clasa a treia au mers la cei mici și i-au întrebat: Ce vă place să faceți în pauză? Ce vă lipsește? Cei mici au spus că nu au jocuri și nu cunosc jocuri de curte.', s: { obiecte: [et('i1', '❓ Ce vă place în pauză?', 312, 90, '#bfdbfe', 24), et('i2', '❓ Ce vă lipsește?', 312, 170, '#bfdbfe', 24), et('r1', '💬 Nu avem jocuri. Nu știm jocuri de curte.', 312, 270, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Ce faci la pasul Empatizează?', var: ['observ, întreb și ascult', 'construiesc repede ceva', 'aleg singur ce e mai bine pentru alții'], corect: 'observ, întreb și ascult', bine: 'Corect! Întâi înțelegem oamenii pe care vrem să-i ajutăm.', rau: 'La început nu construim nimic. Întâi observăm, întrebăm și ascultăm, ca să înțelegem ce simt ceilalți.' }, s: { obiecte: pas('emp') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea pas este Imaginează. Acum căutăm cât mai multe idei. Nu râdem de nicio idee. Apoi o alegem pe cea mai potrivită.', s: { obiecte: pas('img') } },
  { c: 'B', poza: 'arata', t: 'Copiii au avut multe idei: desene de șotron pe asfalt, o cutie cu jocuri, un concurs de alergări, un colț de povești. Au ales cutia cu jocuri, pentru că o puteau face chiar ei.', s: { obiecte: [et('d1', '🟨 șotron pe asfalt', 170, 90, '#fde68a'), et('d2', '📦 cutia cu jocuri', 454, 90, '#bbf7d0', 26), et('d3', '🏃 concurs de alergări', 170, 220, '#fde68a'), et('d4', '📚 colț de povești', 454, 220, '#fde68a')] } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu au ales toate ideile odată?' },
  { c: 'B', poza: 'arata', t: 'Pentru că timpul și materialele sunt puține. E mai bine să duci la capăt o idee bună decât să începi cinci și să nu termini niciuna.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Al treilea pas este Acționează. Facem un plan: ce ne trebuie, cine ce face și până când. Apoi trecem la treabă.', s: { obiecte: pas('act') } },
  { c: 'B', poza: 'arata', t: 'Copiii au adus de acasă, cu acordul părinților, coarde, mingi și cretă. Au decorat o cutie mare și au învățat jocuri de curte. Apoi le-au arătat celor mici cum se joacă.', s: { obiecte: rand([['c1', '🪢', 'coarde'], ['c2', '⚽', 'mingi'], ['c3', '🖍️', 'cretă'], ['c4', '📦', 'cutia']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce faci la pasul Acționează?', var: ['punem ideea în practică, după un plan', 'doar ne gândim la idei', 'povestim altora ce am făcut'], corect: 'punem ideea în practică, după un plan', bine: 'Bravo! La Acționează trecem la fapte, după un plan.', rau: 'Ideile le căutăm la Imaginează, iar povestim la Comunică. La Acționează punem ideea în practică, după un plan.' }, s: { obiecte: pas('act') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Al patrulea pas este Reflectează. Ne oprim și ne gândim: ce a mers bine? Ce a fost greu? Ce am putea face mai bine?', s: { obiecte: pas('ref') } },
  { c: 'B', poza: 'arata', t: 'Copiii au văzut că cei mici se joacă bucuroși. Dar unele mingi se pierdeau. Așa că au hotărât ca un elev să fie responsabil cu cutia în fiecare pauză.', s: { obiecte: [et('m1', '✅ cei mici se joacă bucuroși', 312, 110, '#bbf7d0', 24), et('m2', '⚠️ unele mingi se pierd', 312, 190, '#fecdd3', 24), et('m3', '💡 un responsabil cu cutia', 312, 270, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Al cincilea pas este Comunică. Povestim altora ce am făcut, ca să-i inspirăm. Copiii au făcut un afiș și au prezentat proiectul la celelalte clase.', s: { obiecte: pas('com') } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă alte clase vor să facă și ele o cutie cu jocuri?' },
  { c: 'B', poza: 'bucuros', t: 'Asta este partea cea mai frumoasă a pasului Comunică. O idee bună, povestită altora, îi inspiră și pe ei.' },
  { c: 'B', poza: 'arata', t: 'Și încă ceva: uneori, după Reflectează, ne întoarcem la un pas de mai înainte, ca să îmbunătățim ideea. E normal! Așa lucrează și inventatorii.', s: { obiecte: cu(PASII, ['ref', 'img'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întrebare ne punem la pasul Reflectează?', var: ['Ce am putea face mai bine?', 'Cine a câștigat?', 'Unde e pauza?'], corect: 'Ce am putea face mai bine?', bine: 'Perfect! La Reflectează căutăm ce a mers bine și ce putem îmbunătăți.', rau: 'Nu căutăm un câștigător. La Reflectează ne întrebăm ce a mers bine și ce am putea face mai bine.' }, s: { obiecte: pas('ref') } },
  { c: 'B', q: { text: 'Copiii prezintă proiectul lor celorlalte clase. Ce pas fac?', var: ['Comunică', 'Empatizează', 'Imaginează'], corect: 'Comunică', bine: 'Corect! Când arătăm altora ce am făcut, comunicăm.', rau: 'Prezentarea proiectului pentru alții este pasul Comunică.' }, s: { obiecte: PASII } },
  { c: 'C', poza: 'bucuros', t: 'Acum îi țin minte! Întâi simt și înțeleg, apoi îmi imaginez, fac, mă gândesc și povestesc.' },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: îndoaie o foaie în cinci fâșii. În fiecare desenează un pas, cu semnul lui: inima, becul, uneltele, bula de gând și megafonul. Lipește harta deasupra biroului.', s: { obiecte: [{ k: 'foaie', e: '📄', x: 312, y: 90, m: 90 }, ...rand([['f1', '💗'], ['f2', '💡'], ['f3', '🛠️'], ['f4', '🤔'], ['f5', '📣']], 260, { m: 60 })] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cei cinci pași. Îi vom folosi tot anul, în proiectul nostru.', s: { obiecte: [], card: { titlu: '⭐ Cei 5 pași', randuri: ['💗 Empatizează: observ, întreb, ascult', '💡 Imaginează: caut multe idei, aleg una', '🛠️ Acționează: fac un plan și îl pun în practică', '🤔 Reflectează: ce am putea face mai bine?', '📣 Comunică: povestesc altora ce am făcut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pașii sunt: Empatizează, Imaginează, Acționează, Reflectează, Comunică.' });
  return [
    e('Care este primul pas?', 'Empatizează', ['Comunică', 'Acționează']),
    e('Care este ultimul pas?', 'Comunică', ['Imaginează', 'Empatizează']),
    e('Câți pași are metoda?', 'cinci', ['trei', 'zece']),
    e('Să înțelegi ce simte celălalt înseamnă să...', 'empatizezi', ['comunici', 'acționezi']),
    e('Căutăm cât mai multe idei la pasul...', 'Imaginează', ['Reflectează', 'Comunică']),
    e('Facem un plan și trecem la treabă la pasul...', 'Acționează', ['Empatizează', 'Imaginează']),
    e('Ne întrebăm ce am putea face mai bine la pasul...', 'Reflectează', ['Acționează', 'Empatizează']),
    e('Ce pas vine după Imaginează?', 'Acționează', ['Empatizează', 'Comunică']),
    e('La pasul Imaginează, ideile colegilor...', 'le ascultăm pe toate', ['râdem de ele', 'le oprim']),
  ];
}
