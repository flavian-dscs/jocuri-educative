// Opțional „Comunicare relațională”, clasa a II-a: Canale de comunicare – online, offline;
// joc de rol pentru exersarea regulilor comunicării prin diferite canale. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-online-offline', titlu: 'Comunicăm online și offline', icon: '📱', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-online-offline'] };
export const CAPITOLE = ['Pornim', 'Offline', 'Online', 'Joc de rol', 'Regula'];

const OFFLINE = rand([['fata', '🧑‍🤝‍🧑', 'față în față'], ['bilet', '✉️', 'bilețel'], ['scris', '📮', 'scrisoare']], 150, { m: 90 });
const ONLINE = rand([['msg', '💬', 'mesaj scris'], ['video', '📹', 'apel video'], ['mail', '📧', 'e-mail']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Știai că un mesaj poate ajunge la cineva pe mai multe drumuri?', s: { obiecte: rand([['a', '🗣️'], ['b', '✉️'], ['c', '💻']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică, pe mai multe drumuri?' },
  { c: 'B', poza: 'arata', t: 'Drumul pe care merge un mesaj se numește canal de comunicare. Azi aflăm despre două feluri de canale: offline și online.', s: { obiecte: [{ k: 'w1', w: 'offline', box: true, bg: '#fde68a', m: 34, x: 180, y: 160 }, { k: 'w2', w: 'online', box: true, bg: '#bfdbfe', m: 34, x: 444, y: 160 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Offline înseamnă fără internet. Vorbim față în față, scriem un bilețel sau o scrisoare pe hârtie.', s: { obiecte: OFFLINE } },
  { c: 'B', poza: 'arata', t: 'Față în față îl vedem pe celălalt. Îi vedem zâmbetul, privirea, gesturile. Așa înțelegem mai ușor ce simte.', s: { obiecte: [{ k: 'fata', e: '🧑‍🤝‍🧑', x: 312, y: 130, m: 120 }, { k: 'w', w: 'vedem și fața, și gesturile', box: true, m: 26, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Care este un canal offline?', var: ['vorbim față în față', 'apelul video', 'e-mailul'], corect: 'vorbim față în față', bine: 'Corect! Față în față vorbim fără internet.', rau: 'Offline înseamnă fără internet. Apelul video și e-mailul au nevoie de internet.' }, s: { obiecte: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Online înseamnă prin internet: un mesaj scris pe telefon sau pe calculator, un apel video, un e-mail.', s: { obiecte: ONLINE } },
  { c: 'C', poza: 'gandeste', t: 'Dar când scriu un mesaj, prietenul nu-mi vede fața. Cum știe dacă glumesc?' },
  { c: 'B', poza: 'arata', t: 'Bună observație! De aceea, online scriem mai atent și mai clar. Uneori adăugăm un emoji, ca să arătăm ce simțim.', s: { obiecte: [{ k: 'msg', w: 'Mulțumesc pentru carte! 😊', box: true, bg: '#bfdbfe', m: 28, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Un text scris numai cu litere mari pare un strigăt. Online scriem politicos, la fel ca față în față.', s: { obiecte: coloanaCuv([['tare', '😠 VINO ACUM!'], ['bland', '😊 Poți veni, te rog?']], 130, {}, 110) } },
  { c: 'B', poza: 'arata', t: 'Și foarte important: online nu spunem nimănui adresa, parola sau școala noastră. Vorbim doar cu oameni cunoscuți și cu știrea unui adult.', s: { obiecte: rand([['adresa', '🏠', 'adresa'], ['parola', '🔑', 'parola'], ['scoala', '🏫', 'școala']], 150, { m: 90, tai: true }) } },
  { c: 'B', q: { text: 'Un necunoscut îți scrie online și îți cere adresa. Ce faci?', var: ['nu răspund și îi spun unui adult', 'îi scriu adresa', 'îi trimit o poză cu casa'], corect: 'nu răspund și îi spun unui adult', bine: 'Bravo! Datele noastre rămân secrete, iar un adult de încredere ne ajută.', rau: 'Adresa nu o dăm niciodată online. Nu răspunzi și îi spui imediat unui adult de încredere.' }, s: { obiecte: [] } },
  { c: 'B', q: { text: 'De ce adăugăm uneori un emoji într-un mesaj scris?', var: ['ca să arătăm ce simțim', 'ca să ne certăm', 'ca să fie mai lung'], corect: 'ca să arătăm ce simțim', bine: 'Corect! Online nu ne vedem fețele, iar emojiul ne ajută să arătăm emoția.', rau: 'Online celălalt nu ne vede fața. Emojiul arată ce simțim.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum un joc de rol cu cineva din familie. Mai întâi, spune-i față în față: mulțumesc pentru ajutor. Privește persoana în ochi și zâmbește.', s: { obiecte: [{ k: 'fata', e: '🧑‍🤝‍🧑', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Apoi scrie același mesaj pe un bilețel, ca pe un ecran de telefon. Gândește-te cum arăți bucuria fără să-ți vadă cineva fața.', s: { obiecte: [{ k: 'bilet', e: '📝', x: 200, y: 150, m: 110 }, { k: 'tel', e: '📱', x: 424, y: 150, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am desenat un zâmbet lângă mesaj! Și am citit mesajul de două ori înainte să-l dau.' },
  { c: 'B', poza: 'arata', t: 'Perfect! Înainte să trimiți un mesaj online, îl citești încă o dată. Te întrebi: e politicos? L-aș spune și față în față?', s: { obiecte: [{ k: 'ochi', e: '👀', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce faci înainte să trimiți un mesaj online?', var: ['îl citesc încă o dată', 'îl trimit repede, fără să-l citesc', 'scriu doar cu litere mari'], corect: 'îl citesc încă o dată', bine: 'Bravo! Recitim mesajul ca să fie clar și politicos.', rau: 'Înainte să trimitem, recitim mesajul. Un mesaj trimis nu se mai poate lua înapoi ușor.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: politețea e aceeași, offline și online!', s: { obiecte: [], card: { titlu: '⭐ Online și offline', randuri: ['🧑‍🤝‍🧑 Offline: față în față, pe hârtie', '💻 Online: scriu clar, politicos, recitesc', '🔑 Nu dau adresa sau parola; întreb un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Offline: fără internet, față în față sau pe hârtie. Online: prin internet; scriem politicos și ne păstrăm datele secrete.' });
  return [
    e('Offline înseamnă...', 'fără internet', ['prin internet', 'doar cu emoji']),
    e('Online înseamnă...', 'prin internet', ['față în față', 'pe hârtie']),
    e('✉️ O scrisoare pe hârtie este un canal...', 'offline', ['online'], 'O scrisoare pe hârtie este un canal...'),
    e('📹 Un apel video este un canal...', 'online', ['offline'], 'Un apel video este un canal...'),
    e('Un mesaj scris numai cu litere mari pare...', 'un strigăt', ['o șoaptă', 'un cântec']),
    e('Online nu spunem nimănui...', 'parola', ['bună ziua', 'mulțumesc']),
    e('Un necunoscut îți scrie online. Ce faci?', 'îi spun unui adult', ['îi dau adresa', 'mă întâlnesc cu el']),
    e('Înainte să trimiți un mesaj, îl...', 'recitești', ['ștergi', 'uiți']),
    e('Unde vedem fața și gesturile celuilalt?', 'față în față', ['într-un e-mail', 'pe un bilețel']),
  ];
}
