// Educație civică, clasa a IV-a (varianta Completă): Însemnele Uniunii Europene, pe larg. Ce este un însemn și de ce are
// și Uniunea însemne; drapelul european (douăsprezece stele aurii în cerc, pe fond albastru; cercul: unitate, prietenie;
// douăsprezece: plinătate, nu numărul țărilor); imnul european („Oda bucuriei”, din Simfonia a IX-a de Ludwig van
// Beethoven, fără cuvinte); Ziua Europei (9 mai; propunerea din 9 mai 1950, ca țările să lucreze împreună pentru pace);
// deviza „Unită în diversitate”; exersăm: însemnele României și ale Uniunii, puse fiecare la locul ei; capcane: stelele nu
// numără țările, imnul european nu înlocuiește imnul național, 9 mai nu e 1 Decembrie; aplicăm: serbarea de 9 mai a
// clasei. Întâmplare originală: „Steaua în plus a lui Victor”, de Bali. Varianta De bază: cl4-civica-insemnele-ue.
// Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-insemnele-ue-complet', baza: 'cl4-civica-insemnele-ue', titlu: 'Însemnele Uniunii Europene: drapelul, imnul european, Ziua Europei', icon: '⭐', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-insemnele-ue'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const stea = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.38 : r; return `${(cx + q * Math.cos(a)).toFixed(1)},${(cy + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
const stele = (n) => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return `<polygon points="${stea(75 + 33 * Math.sin(a), 50 - 33 * Math.cos(a), 6.5)}" fill="#ffcc00"/>`; }).join('');
const UE = svg(`<rect width="150" height="100" fill="#003399"/>${stele(12)}`, 150, 100);
const UE13 = svg(`<rect width="150" height="100" fill="#003399"/>${stele(13)}`, 150, 100);
const RO = svg('<rect width="50" height="100" fill="#002b7f"/><rect x="50" width="50" height="100" fill="#fcd116"/><rect x="100" width="50" height="100" fill="#ce1126"/>', 150, 100);
const steag = (k, x, y, m = 150, l, img = UE) => ({ k, img, x, y, m, h: Math.round((m * 2) / 3), ...(l ? { l } : {}) });

const VICTOR = [steag('v13', 200, 150, 220, 'desenul lui Victor', UE13), ob('v2', '🖍️', '', 450, 150, 90)];
const TREI = [ob('i1', '🏳️', 'drapelul', 110, 130, 80), ob('i2', '🎼', 'imnul', 250, 130, 80), ob('i3', '📅', 'Ziua Europei', 390, 130, 80), ob('i4', '💬', 'deviza', 530, 130, 80),
  et('i5', 'Însemnele Uniunii Europene', 312, 270, '#bfdbfe', 22)];
const DRAPEL = [steag('ue', 190, 150, 240), et('d1', '12 stele aurii', 470, 80, '#fde68a', 21), et('d2', 'așezate în cerc', 470, 145, '#fde68a', 21), et('d3', 'pe fond albastru', 470, 210, '#bfdbfe', 21)];
const SENS = [steag('ue', 190, 150, 200), et('s1', 'cercul: unitate, prietenie', 460, 100, '#bbf7d0', 19), et('s2', '12: număr care arată', 460, 170, '#fde68a', 19), et('s3', 'plinătatea, nu țările!', 460, 220, '#fde68a', 19)];
const IMN = [ob('im', '🎼', '', 312, 60, 80), et('im1', '„Oda bucuriei”', 312, 145, '#fde68a', 28), et('im2', 'din Simfonia a IX-a', 312, 205, '#ffffff', 20),
  et('im3', 'muzica: Ludwig van Beethoven', 312, 255, '#ffffff', 20), et('im4', 'fără cuvinte', 312, 310, '#bbf7d0', 20)];
const ZIUA = [ob('z1', '📅', '9 mai: Ziua Europei', 170, 130, 100), ob('z2', '🕊️', '9 mai 1950: o propunere de pace', 454, 130, 100)];
const DEVIZA = [et('dv', 'Unită în diversitate', 312, 90, '#bfdbfe', 32), ob('dv1', '🧑‍🤝‍🧑', 'diferiți, dar împreună', 312, 230, 110)];
const AMESTEC = [
  et('a1', '12 stele aurii', 160, 60, '#e5e7eb', 21), et('a2', 'Deșteaptă-te, române!', 464, 60, '#e5e7eb', 21),
  et('a3', '9 mai', 160, 130, '#e5e7eb', 21), et('a4', '1 Decembrie', 464, 130, '#e5e7eb', 21),
  et('a5', 'Oda bucuriei', 160, 200, '#e5e7eb', 21), et('a6', 'albastru, galben, roșu', 464, 200, '#e5e7eb', 21),
  et('a7', 'Al cui este fiecare însemn?', 312, 300, '#fde68a', 22),
];
const SORTAT = [
  et('h1', 'UNIUNEA EUROPEANĂ', 160, 50, '#bfdbfe', 21), et('h2', 'ROMÂNIA', 464, 50, '#fde68a', 21),
  et('a1', '12 stele aurii', 160, 120, '#dbeafe', 20), et('a5', 'Oda bucuriei', 160, 185, '#dbeafe', 20), et('a3', '9 mai', 160, 250, '#dbeafe', 20),
  et('a6', 'albastru, galben, roșu', 464, 120, '#fef3c7', 20), et('a2', 'Deșteaptă-te, române!', 464, 185, '#fef3c7', 20), et('a4', '1 Decembrie', 464, 250, '#fef3c7', 20),
];
const ALATURI = [steag('ro', 200, 140, 150, 'România', RO), steag('ue', 424, 140, 150, 'Uniunea Europeană'), et('al', 'Unul lângă altul, nu unul în locul altuia.', 312, 290, '#bbf7d0', 20)];
const SERBARE = [steag('sd', 120, 130, 130), ob('s2', '🎼', 'ascultăm Oda bucuriei', 290, 130, 80), ob('s3', '🗺️', 'o țară pentru fiecare grupă', 450, 130, 80), ob('s4', '🍰', 'rețete din Europa', 312, 270, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre însemnele Uniunii Europene. Încep cu un desen pentru Ziua Europei.', s: { obiecte: [steag('ue0', 312, 160, 240)] } },
  { c: 'B', poza: 'arata', t: 'Victor a desenat drapelul Uniunii Europene pentru panoul clasei. A citit că o țară nouă vrea să intre în Uniune, așa că a mai adăugat o stea, ca să fie loc și pentru ea.', s: { obiecte: VICTOR } },
  { c: 'C', poza: 'gandeste', t: 'Sună logic! Fiecare țară are steaua ei, nu?' },
  { c: 'B', poza: 'arata', t: 'Mulți gândesc așa, dar nu e chiar așa. La sfârșitul lecției o să știi ce să-i spui lui Victor.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Așa cum România are însemnele ei, și Uniunea Europeană are însemne care o reprezintă: drapelul european, imnul european, Ziua Europei și deviza.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Drapelul european are douăsprezece stele aurii, așezate în cerc, pe fond albastru. Îl vezi pe clădirile publice, lângă drapelul României.', s: { obiecte: DRAPEL } },
  { c: 'B', poza: 'arata', t: 'Cercul înseamnă unitate și prietenie între popoarele Europei. Numărul douăsprezece arată plinătatea, ceva întreg, ca cele douăsprezece luni ale anului. Stelele nu numără țările.', s: { obiecte: SENS } },
  { c: 'B', q: { text: 'Ce culoare au stelele de pe drapelul european?', var: ['aurii', 'albe', 'roșii'], corect: 'aurii', bine: 'Corect! Stele aurii, în cerc, pe fond albastru.', rau: 'Stelele nu sunt albe sau roșii. Sunt aurii, pe un fond albastru.' }, s: { obiecte: [steag('ue', 312, 150, 240)] } },
  { c: 'B', poza: 'arata', t: 'Imnul european este Oda bucuriei, din Simfonia a noua, compusă de Ludwig van Beethoven. Imnul european nu are cuvinte. E doar muzică, pe care o înțelege oricine, oricare i-ar fi limba.', s: { obiecte: IMN } },
  { c: 'B', q: { text: 'De ce imnul european nu are cuvinte?', var: ['ca să-l înțeleagă toți, în orice limbă', 'pentru că s-au pierdut', 'pentru că e prea scurt'], corect: 'ca să-l înțeleagă toți, în orice limbă', bine: 'Bravo! În Uniune se vorbesc multe limbi, dar muzica o înțelegem toți.', rau: 'Cuvintele nu s-au pierdut. Imnul e doar muzică, pentru că în Uniune se vorbesc multe limbi, iar muzica o înțeleg toți.' }, s: { obiecte: IMN } },
  { c: 'B', poza: 'arata', t: 'Ziua Europei este pe nouă mai. În această zi, în anul o mie nouă sute cincizeci, s-a propus ca țările Europei să lucreze împreună, pentru pace. De aici a pornit drumul Uniunii.', s: { obiecte: ZIUA } },
  { c: 'B', poza: 'arata', t: 'Deviza Uniunii este Unită în diversitate. Diversitate înseamnă că suntem diferiți: alte limbi, alte tradiții, alte mâncăruri. Și totuși lucrăm împreună.', s: { obiecte: DEVIZA } },
  { c: 'B', q: { text: 'Ce înseamnă cuvântul diversitate?', var: ['că suntem diferiți', 'că suntem toți la fel', 'că ne certăm'], corect: 'că suntem diferiți', bine: 'Corect! Unită în diversitate: împreună, deși suntem diferiți.', rau: 'Diversitatea nu înseamnă ceartă și nici să fim la fel. Înseamnă că suntem diferiți.' }, s: { obiecte: DEVIZA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă s-au amestecat însemnele României cu cele ale Uniunii Europene. Al cui este fiecare?', s: { obiecte: AMESTEC } },
  { c: 'C', poza: 'gandeste', t: 'Stelele, Oda bucuriei și nouă mai sunt ale Uniunii. Tricolorul, Deșteaptă-te, române! și întâi decembrie sunt ale României.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Le-ai pus pe toate la locul lor.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Al cui însemn este Oda bucuriei?', var: ['al Uniunii Europene', 'al României', 'al unui oraș'], corect: 'al Uniunii Europene', bine: 'Bravo! Imnul României este Deșteaptă-te, române!', rau: 'Imnul României este Deșteaptă-te, române! Oda bucuriei este imnul Uniunii Europene.' }, s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Ce sărbătorim pe 9 mai?', rostit: 'Ce sărbătorim pe nouă mai?', var: ['Ziua Europei', 'Ziua Națională a României', 'Ziua Copilului'], corect: 'Ziua Europei', bine: 'Corect! Pe nouă mai este Ziua Europei.', rau: 'Ziua Națională este pe întâi decembrie, iar Ziua Copilului, pe întâi iunie. Pe nouă mai este Ziua Europei.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, Victor. Prima capcană: să crezi că stelele numără țările. Uniunea a avut, de-a lungul anilor, când mai puține, când mai multe țări. Stelele au rămas mereu douăsprezece. Victor nu trebuia să adauge o stea.', s: { obiecte: [steag('v', 180, 150, 180, 'Victor: 13 stele', UE13), { k: 's', w: '➜', m: 44, x: 312, y: 140 }, steag('ok', 444, 150, 180, 'corect: 12 stele')] } },
  { c: 'B', q: { text: 'Uniunea are acum 27 de țări. Câte stele are drapelul?', rostit: 'Uniunea are acum douăzeci și șapte de țări. Câte stele are drapelul?', var: [12, 27, 13], corect: 12, bine: 'Corect! Douăsprezece, oricâte țări ar fi.', rau: 'Stelele nu numără țările. Drapelul are mereu douăsprezece stele.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că imnul european sau drapelul european le înlocuiesc pe ale României. Nu. Imnul nostru rămâne tot Deșteaptă-te, române! Iar drapelul României flutură alături de cel european, nu în locul lui.', s: { obiecte: ALATURI } },
  { c: 'B', q: { text: 'Pe clădirea primăriei vezi două drapele. Care sunt?', var: ['al României și al Uniunii Europene', 'doar al Uniunii', 'al unei echipe de fotbal'], corect: 'al României și al Uniunii Europene', bine: 'Bravo! Ele stau unul lângă altul.', rau: 'Drapelul european nu îl înlocuiește pe al nostru. Pe clădirile publice stau amândouă: al României și al Uniunii.' }, s: { obiecte: ALATURI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să încurci zilele. Nouă mai este Ziua Europei. Întâi decembrie este Ziua Națională a României. Le sărbătorim pe amândouă, fiecare cu rostul ei.' },
  { c: 'C', poza: 'gandeste', t: 'Acum știu ce să-i spun lui Victor: să șteargă steaua în plus, pentru că sunt mereu douăsprezece!' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Exact! Victor a refăcut desenul, iar clasa a pregătit serbarea de nouă mai: au ascultat Oda bucuriei, fiecare grupă a prezentat o țară din Uniune și au adus rețete din Europa.', s: { obiecte: SERBARE } },
  { c: 'B', q: { text: 'Clasa ascultă Oda bucuriei la serbare. Cum te porți?', var: ['ascult în liniște', 'vorbesc tare', 'mă joc pe tabletă'], corect: 'ascult în liniște', bine: 'Bravo! Un imn se ascultă cu respect, fie el național sau european.', rau: 'Un imn nu e muzică de fundal. Îl asculți în liniște, cu respect.' } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la clasa ta ca la o mică Uniune: copii diferiți, cu talente diferite, care lucrează împreună. Fiecare e o stea din cerc, dar cercul e frumos doar dacă stăm împreună.', s: { obiecte: [steag('cl', 312, 150, 260)] } },
  { c: 'B', q: { text: 'Cum arată o clasă unită în diversitate?', var: ['copii diferiți care se ajută', 'toți copiii la fel', 'fiecare copil singur'], corect: 'copii diferiți care se ajută', bine: 'Corect! Diferiți, dar împreună.', rau: 'Nu trebuie să fim toți la fel și nici singuri. Unită în diversitate: copii diferiți, care se ajută.' } },
  { c: 'C', poza: 'bucuros', t: 'Pe nouă mai vreau să prezint Grecia: are drapel albastru cu alb!' },
  { c: 'B', poza: 'bucuros', t: 'Bună alegere! La prezentare, poți pune drapelul Greciei lângă cel european, așa cum stă și drapelul României pe clădirile noastre.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte însemnele Uniunii Europene.', s: { obiecte: [], card: { titlu: '⭐ Însemnele Uniunii Europene', randuri: ['Drapelul: douăsprezece stele aurii în cerc, pe fond albastru.', 'Stelele rămân mereu douăsprezece: nu numără țările.', 'Imnul: Oda bucuriei, de Ludwig van Beethoven, fără cuvinte.', 'Ziua Europei: 9 mai. Deviza: Unită în diversitate.', 'Însemnele europene stau alături de cele ale României, nu în locul lor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Drapelul european: douăsprezece stele aurii în cerc, pe albastru. Imnul: Oda bucuriei. Ziua Europei: nouă mai.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte stele are drapelul european?', null, 12, [10, 27]),
    b('Cum se numește imnul european?', null, 'Oda bucuriei', ['Deșteaptă-te, române!', 'Hora Unirii'], 'Imnul european este Oda bucuriei.'),
    b('Ce sărbătorim pe 9 mai?', 'Ce sărbătorim pe nouă mai?', 'Ziua Europei', ['Ziua Națională', 'Ziua Copilului'], 'Pe nouă mai este Ziua Europei.'),
    // mediu
    e('Ce înseamnă cercul de stele?', null, 'unitate și prietenie', ['numărul țărilor', 'drumurile Europei'], 'Cercul arată popoare care stau împreună.'),
    e('În ce limbă se cântă imnul european?', null, 'nu are cuvinte', ['doar în engleză', 'doar în franceză'], 'Imnul european este doar muzică.'),
    e('Deviza Uniunii Europene este...', null, 'Unită în diversitate', ['Toți la fel', 'Fiecare pentru el'], 'Împreună, deși suntem diferiți.'),
    // de gândire
    e('O țară nouă intră în Uniune. Ce se întâmplă cu stelele?', null, 'rămân douăsprezece', ['se adaugă o stea', 'se scoate o stea'], 'Stelele nu numără țările.'),
    e('Drapelul european pe o clădire din România stă...', null, 'lângă drapelul României', ['în locul drapelului României', 'doar în Belgia'], 'Însemnele europene stau alături de cele naționale, nu în locul lor.'),
  ];
}
