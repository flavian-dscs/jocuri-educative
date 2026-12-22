// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: Respect și politețe între călători
// (comportamente politicoase și nepoliticoase; scenete călător – călător, șofer – călător, șofer – polițist rutier). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-politete-calatori', titlu: 'Respect și politețe între călători', icon: '🤝', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-politete-calatori'] };
export const CAPITOLE = ['Pornim', 'Călător și călător', 'Șofer și călător', 'Șofer și polițist', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const replica = (k, w, x, y) => et(k, `💬 ${w}`, x, y, '#bfdbfe', 22);
const MAGICE = [et('m1', 'Vă rog', 170, 110, '#bbf7d0', 30), et('m2', 'Mulțumesc', 454, 110, '#bbf7d0', 30), et('m3', 'Îmi cer scuze', 170, 240, '#bbf7d0', 30), et('m4', 'Poftiți', 454, 240, '#bbf7d0', 30)];
const NEPOLITICOS = [et('n1', '🔊 muzică tare', 170, 90, '#fecdd3', 24), et('n2', '😫 țipete', 454, 90, '#fecdd3', 24), et('n3', '👟 picioare pe scaun', 170, 190, '#fecdd3', 24), et('n4', '🎒 ghiozdan pe scaun', 454, 190, '#fecdd3', 24), et('n5', '🗑️ gunoaie pe jos', 312, 290, '#fecdd3', 24)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi vorbim despre respect și politețe între cei care călătoresc. Vom juca și câteva scenete.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 200, y: 170, m: 130 }, { k: 'mana', e: '🤝', x: 440, y: 170, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Politețea contează și în autobuz? Acolo doar stăm până ajungem.' },
  { c: 'B', poza: 'arata', t: 'Contează foarte mult! Când suntem mulți într-un spațiu mic, politețea face călătoria plăcută și mai sigură pentru toți.', s: { obiecte: [et('pl', '😊 călătorie plăcută', 312, 120, '#bbf7d0', 28), et('sg', '🛡️ călătorie sigură', 312, 230, '#bfdbfe', 28)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvintele magice merg și în autobuz: „Vă rog”, „Mulțumesc”, „Îmi cer scuze” și „Poftiți”.', s: { obiecte: MAGICE } },
  { c: 'B', poza: 'arata', t: 'Prima scenetă, călător cu călător. Urcă un bunic și nu mai sunt locuri libere. Andrei se ridică și spune: „Poftiți, luați loc!” Bunicul răspunde: „Mulțumesc, ești un băiat politicos!”', s: { obiecte: [{ k: 'andrei', e: '🧒', x: 160, y: 200, m: 90 }, replica('r1', 'Poftiți, luați loc!', 200, 70), { k: 'bunic', e: '👴', x: 460, y: 200, m: 100 }, replica('r2', 'Mulțumesc!', 460, 70)] } },
  { c: 'B', poza: 'arata', t: 'Cedăm locul persoanelor în vârstă, persoanelor cu dizabilități, femeilor însărcinate și celor care țin un copil mic în brațe. Ei au mai multă nevoie să stea jos.', s: { obiecte: [{ k: 'p1', e: '🧓', x: 130, y: 170, m: 90 }, { k: 'p2', e: '♿', x: 250, y: 170, m: 90 }, { k: 'p3', e: '🤰', x: 370, y: 170, m: 90 }, { k: 'p4', e: '👶', x: 490, y: 170, m: 90 }, et('ced', '💺 le cedăm locul', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Urcă o doamnă cu un copil mic în brațe. Toate locurile sunt ocupate. Ce faci?', var: ['îi ofer locul meu', 'mă prefac că nu o văd', 'pun ghiozdanul pe scaun'], corect: 'îi ofer locul meu', bine: 'Bravo! Ținând copilul în brațe, doamna are nevoie să stea jos.', rau: 'Doamna ține un copil și se poate dezechilibra. Politicos este să-i oferi locul tău.' } },
  { c: 'B', poza: 'arata', t: 'Lipsa de respect arată altfel: muzică tare, țipete, picioarele pe scaun, ghiozdanul pus pe locul de lângă, gunoaie lăsate pe jos. Asta îi supără pe ceilalți călători.', s: { obiecte: NEPOLITICOS } },
  { c: 'C', poza: 'gandeste', t: 'Odată am râs foarte tare cu prietenii, iar o doamnă s-a uitat la noi supărată.' },
  { c: 'B', poza: 'arata', t: 'Se întâmplă oricui. Data viitoare vorbim și râdem mai încet. Și, dacă am deranjat, putem spune: „Îmi cer scuze.” O scuză sinceră repară multe.', s: { obiecte: [replica('sc', 'Îmi cer scuze!', 312, 170)] } },
  { c: 'B', q: { text: 'Care este un comportament politicos în autobuz?', var: ['vorbesc încet', 'pun picioarele pe scaun', 'ascult muzică tare, fără căști'], corect: 'vorbesc încet', bine: 'Corect! Vorbind încet, nu-i deranjăm pe ceilalți.', rau: 'Picioarele pe scaun și muzica tare îi deranjează pe ceilalți. Politicos este să vorbim încet.' }, s: { obiecte: NEPOLITICOS } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și șoferul merită respect. El are grijă de toți călătorii. În microbuzul școlar, îl salutăm când urcăm și îi mulțumim când coborâm.', s: { obiecte: [{ k: 'sofer', e: '🧑‍✈️', x: 200, y: 180, m: 120 }, replica('b', 'Bună dimineața!', 440, 110), replica('m', 'Mulțumesc!', 440, 240)] } },
  { c: 'B', poza: 'arata', t: 'A doua scenetă, șofer cu călător. Un copil stă pe treaptă, lângă ușă. Șoferul spune: „Te rog, urcă și ține-te de bară, ca să pot închide ușile.” Copilul răspunde: „Da, imediat. Mulțumesc!”', s: { obiecte: [{ k: 'sofer', e: '🧑‍✈️', x: 160, y: 200, m: 100 }, replica('r1', 'Te rog, ține-te de bară!', 200, 70), { k: 'copil', e: '🧒', x: 470, y: 200, m: 90 }, replica('r2', 'Da, mulțumesc!', 470, 300)] } },
  { c: 'B', poza: 'arata', t: 'Când șoferul ne cere ceva, o face pentru siguranța noastră. Îl ascultăm și nu ne supărăm. La rândul lui, un șofer politicos vorbește frumos cu călătorii și are răbdare cu ei.', s: { obiecte: [et('a1', '👂 îl ascultăm', 312, 110, '#bbf7d0', 26), et('a2', '🙂 vorbește frumos', 312, 220, '#bfdbfe', 26)] } },
  { c: 'B', q: { text: 'Șoferul îți cere să nu stai lângă ușă. Cum răspunzi?', var: ['mă mut și spun „Mulțumesc!”', 'mă supăr pe el', 'mă fac că nu aud'], corect: 'mă mut și spun „Mulțumesc!”', bine: 'Perfect! Șoferul se gândește la siguranța ta.', rau: 'Șoferul nu te ceartă, ci te ajută să fii în siguranță. Îl ascultăm și îi mulțumim.' } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Odată, un polițist a oprit autobuzul nostru. M-am speriat puțin.' },
  { c: 'B', poza: 'arata', t: 'Nu ai de ce să te sperii. Polițistul rutier poate opri un autobuz pentru un control obișnuit. El verifică dacă totul este în regulă, ca toți să călătorim în siguranță.', s: { obiecte: [{ k: 'pol', e: '👮', x: 200, y: 170, m: 120 }, { k: 'bus', e: '🚌', x: 440, y: 170, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'A treia scenetă, șofer cu polițist. Polițistul salută: „Bună ziua! Vă rog să-mi arătați actele.” Șoferul răspunde: „Bună ziua! Poftiți.” Amândoi vorbesc calm și politicos.', s: { obiecte: [{ k: 'pol', e: '👮', x: 160, y: 200, m: 100 }, replica('r1', 'Bună ziua! Actele, vă rog.', 210, 70), { k: 'sofer', e: '🧑‍✈️', x: 470, y: 200, m: 100 }, replica('r2', 'Bună ziua! Poftiți.', 450, 300)] } },
  { c: 'B', poza: 'arata', t: 'Noi, călătorii, stăm liniștiți pe locurile noastre și așteptăm. Nu facem gălăgie și nu ne amestecăm în discuție.', s: { obiecte: [et('l1', '🤫 stăm liniștiți', 312, 120, '#bbf7d0', 28), et('l2', '⏳ așteptăm', 312, 230, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Polițistul oprește autobuzul pentru control. Ce fac călătorii?', var: ['așteaptă liniștiți', 'fac gălăgie', 'coboară în fugă'], corect: 'așteaptă liniștiți', bine: 'Corect! Controlul se termină repede când toți sunt calmi.', rau: 'Un control este ceva obișnuit. Călătorii stau liniștiți și așteaptă.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu colegii, jucați cele trei scenete. Apoi jucați-le pe dos, fără politețe, și discutați: cum s-a simțit fiecare personaj? Care variantă e mai plăcută?', s: { obiecte: [{ k: 'masti', e: '🎭', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu polițistul! Și voi spune primul „Bună ziua!”' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: politețea face orice călătorie mai plăcută!', s: { obiecte: [], card: { titlu: '⭐ Politețea în călătorie', randuri: ['Folosesc cuvintele magice', 'Cedez locul celor care au nevoie', 'Vorbesc încet, păstrez curățenia', 'Ascult ce îmi cere șoferul', 'La control stau liniștit și aștept'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Călătorul politicos folosește cuvintele magice, cedează locul, vorbește încet și îl ascultă pe șofer.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care sunt cuvinte magice?', '„Vă rog” și „Mulțumesc”', ['„Mișcă-te!”', '„Lasă-mă!”']),
    e('Cui îi cedăm locul?', 'unei persoane în vârstă', ['unui coleg care se joacă', 'ghiozdanului meu']),
    e('Ce spui când îi oferi cuiva locul?', '„Poftiți, luați loc!”', ['„Nu e locul tău!”', 'nimic, plec']),
    e('Care faptă arată lipsă de respect?', 'picioarele pe scaun', ['vorbitul încet', 'cedarea locului']),
    e('Ai deranjat pe cineva fără să vrei. Ce spui?', '„Îmi cer scuze.”', ['„Nu-mi pasă.”', 'nimic']),
    e('Unde punem gunoaiele din autobuz?', 'le păstrăm până la un coș', ['pe jos', 'pe scaun']),
    e('De ce ne cere șoferul să ne ținem de bară?', 'pentru siguranța noastră', ['ca să ne certe', 'din joacă'], 'Când șoferul ne cere ceva, o face pentru siguranța noastră.'),
    e('În microbuzul școlar, când urcăm, îl...', 'salutăm pe șofer', ['ignorăm pe șofer', 'grăbim pe șofer']),
    e('Ce face polițistul când oprește autobuzul?', 'un control obișnuit', ['o glumă', 'o excursie'], 'Polițistul rutier face controale ca să călătorim în siguranță.'),
    e('Cum vorbesc șoferul și polițistul la control?', 'calm și politicos', ['țipând', 'certându-se']),
  ];
}
