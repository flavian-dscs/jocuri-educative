// Limba modernă 1 (engleză), clasa a III-a: Semne și cuvinte din jurul nostru: indicatoare (Push, Pull, Open, Closed, Entrance, Exit, Danger, No entry, Don't touch!, Toilets) și comenzi de calculator (Open, Close, Save, Print, Delete, Copy, Paste, Play, Pause, Next, Back). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-indicatoare', titlu: 'Push, Pull, Save: indicatoare și comenzi', icon: '🪧', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-indicatoare-comenzi'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Open, Close, Save, Print, Delete', 'Keep off the grass', 'Emergency exit', 'Don’t touch!', 'Don’t touch', 'No entry!', 'Very good', 'Well done', 'Entrance', 'No entry', 'Danger!', 'Toilets', 'Closed', 'Danger', 'Delete', 'Close', 'Hello', 'Paste', 'Pause', 'Print', 'Back', 'Copy', 'Exit', 'Next', 'Open', 'Play', 'Pull', 'Push', 'Save', 'Yes'];
export const CAPITOLE = ['Pornim', 'Pe uși', 'Indicatoare', 'Pe calculator', 'Regula'];

// o tăbliță, ca un indicator adevărat
const semn = (k, w, x, y, bg = '#ffffff', c = '#111827', m = 30) => ({ k, w, box: true, bg, c, m, x, y });
// un buton de pe ecran
const buton = (k, w, x, y, bg = '#e5e7eb') => ({ k, w, box: true, bg, m: 24, x, y });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi căutăm cuvinte englezești în jurul nostru: pe uși, pe indicatoare și pe ecranul calculatorului.' },
  { c: 'C', poza: 'gandeste', t: 'Am văzut la mall o ușă pe care scria Push. Ce înseamnă?', s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 150, m: 140 }, semn('push', 'PUSH', 312, 90)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Push înseamnă: împinge. Iar Pull înseamnă: trage. Le găsești pe ușile magazinelor, ale cinematografelor și chiar ale școlii.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 200, y: 160, m: 120 }, semn('push', 'PUSH', 200, 90), { k: 'usa2', e: '🚪', x: 424, y: 160, m: 120 }, semn('pull', 'PULL', 424, 90)], creta: ['PUSH = împinge   PULL = trage'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Pe ușa unui magazin vezi Open, deschis, sau Closed, închis.', s: { creta: [], obiecte: [semn('open', 'OPEN', 200, 150, '#bbf7d0', '#166534', 40), semn('closed', 'CLOSED', 424, 150, '#fecaca', '#991b1b', 40)] } },
  { c: 'B', poza: 'arata', t: 'Entrance este intrarea, iar Exit este ieșirea. Ieșirea de urgență, Emergency exit, e scrisă cu verde, ca s-o găsim repede.', s: { obiecte: [semn('intrare', 'ENTRANCE', 200, 110, '#dbeafe'), semn('iesire', 'EXIT', 424, 110, '#16a34a', '#ffffff'), semn('urgenta', '🏃 EMERGENCY EXIT', 312, 240, '#16a34a', '#ffffff')] } },
  { c: 'B', q: { text: '🚪 Pe ușă scrie PULL. Ce faci?', rostit: 'Pe ușă scrie Pull. Ce faci?', var: ['trag ușa', 'împing ușa', 'închid ușa'], corect: 'trag ușa', bine: 'Very good! Pull înseamnă trage.', rau: 'Pull înseamnă trage. Push înseamnă împinge.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 170, m: 140 }, semn('pull', 'PULL', 312, 90)], creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele indicatoare ne țin în siguranță. Danger! înseamnă pericol. Când îl vezi, te oprești și stai departe.', s: { obiecte: [semn('pericol', '⚠️ DANGER', 312, 150, '#fde047', '#111827', 44)] } },
  { c: 'B', poza: 'arata', t: 'No entry înseamnă: intrarea interzisă. Iar Don’t touch! înseamnă: nu atinge! Îl vezi la muzeu, lângă obiectele prețioase.', s: { obiecte: [semn('interzis', '⛔ NO ENTRY', 200, 150, '#fecaca', '#991b1b'), semn('atinge', "✋ DON'T TOUCH!", 440, 150, '#fecaca', '#991b1b')] } },
  { c: 'B', poza: 'arata', t: 'Toilets arată unde este toaleta. Iar în parc vezi uneori: Keep off the grass. Adică: nu călca pe iarbă!', s: { obiecte: [semn('wc', '🚻 TOILETS', 200, 150, '#dbeafe'), semn('iarba', '🌱 KEEP OFF THE GRASS', 430, 150, '#bbf7d0', '#166534', 22)] } },
  { c: 'B', q: { text: '🖼️ La muzeu scrie DON’T TOUCH! Ce înseamnă?', rostit: 'La muzeu scrie Don’t touch!. Ce înseamnă?', var: ['Nu atinge!', 'Pericol!', 'Ieșire!'], corect: 'Nu atinge!', bine: 'Well done! Don’t touch, nu atinge.', rau: 'Don’t touch! înseamnă: nu atinge! Pericol se spune Danger.' }, s: { obiecte: [semn('atinge', "✋ DON'T TOUCH!", 312, 150, '#fecaca', '#991b1b', 40)] } },
  { c: 'B', q: { text: 'Cauți ieșirea. Ce scrie pe ușă?', var: ['Exit', 'Entrance', 'Push'], corect: 'Exit', bine: 'Yes! Exit este ieșirea.', rau: 'Ieșirea este Exit. Entrance este intrarea.' }, s: { obiecte: [{ k: 'usa', e: '🚪', x: 312, y: 150, m: 140 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și calculatorul vorbește engleză! Open deschide un fișier, Close îl închide, iar Save îl salvează, ca să nu se piardă.', s: { obiecte: [{ k: 'pc', e: '💻', x: 312, y: 90, m: 90 }, buton('b1', 'Open', 156, 220), buton('b2', 'Close', 312, 220), buton('b3', 'Save', 468, 220, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Print trimite pagina la imprimantă. Delete șterge. Copy copiază, iar Paste lipește ce ai copiat.', s: { obiecte: [{ k: 'pc', e: '💻', x: 312, y: 80, m: 80 }, buton('b1', 'Print', 110, 210), buton('b2', 'Delete', 250, 210, '#fecaca'), buton('b3', 'Copy', 390, 210), buton('b4', 'Paste', 520, 210)] } },
  { c: 'B', poza: 'arata', t: 'În jocuri și la filme vezi: Play, pornește; Pause, pauză; Next, mai departe; Back, înapoi.', s: { obiecte: [{ k: 'pc', e: '🎮', x: 312, y: 80, m: 80 }, buton('b1', '▶ Play', 110, 210), buton('b2', '⏸ Pause', 250, 210), buton('b3', 'Next', 390, 210), buton('b4', 'Back', 520, 210)] } },
  { c: 'C', poza: 'bucuros', t: 'Când termin un desen pe calculator, apăs pe Save, ca să-l păstrez!' },
  { c: 'B', q: { text: '🎨 Vrei să-ți păstrezi desenul. Pe ce apeși?', rostit: 'Vrei să-ți păstrezi desenul. Pe ce apeși?', var: ['Save', 'Delete', 'Close'], corect: 'Save', bine: 'Very good! Save salvează desenul.', rau: 'Save salvează. Delete ar șterge desenul!' }, s: { obiecte: [{ k: 'pc', e: '💻', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Delete înseamnă...', rostit: 'Ce înseamnă Delete?', var: ['șterge', 'salvează', 'tipărește'], corect: 'șterge', bine: 'Yes! Delete șterge. Folosește-l cu grijă!', rau: 'Delete înseamnă șterge. Salvează este Save, tipărește este Print.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: pe uși citim Push, Pull, Open, Closed, Entrance și Exit. Indicatoarele Danger și No entry ne țin în siguranță. Iar pe calculator folosim Save, Print, Delete.', s: { obiecte: [], card: { titlu: '⭐ Indicatoare și comenzi', randuri: ['Push: împinge · Pull: trage', 'Entrance: intrare · Exit: ieșire', 'Danger! No entry! Don’t touch!', 'Open, Close, Save, Print, Delete'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Push: împinge, pull: trage. Open: deschis, closed: închis. Entrance: intrare, exit: ieșire. Danger: pericol. Save: salvează, print: tipărește, delete: șterge, next: mai departe.' });
  return [
    e('PUSH, pe o ușă, înseamnă...', 'Ce înseamnă Push, scris pe o ușă?', 'împinge', ['trage', 'intră']),
    e('ENTRANCE înseamnă...', 'Ce înseamnă Entrance?', 'intrare', ['ieșire', 'închis']),
    e('CLOSED, pe ușa magazinului, înseamnă...', 'Ce înseamnă Closed, pe ușa magazinului?', 'închis', ['deschis', 'împinge']),
    e('⚠️ DANGER! înseamnă...', 'Ce înseamnă Danger?', 'Pericol!', ['Ieșire!', 'Toaleta']),
    e('🖨️ Vrei să tipărești o poză.', 'Vrei să tipărești o poză. Pe ce apeși?', 'Print', ['Save', 'Pause']),
    e('Next înseamnă...', 'Ce înseamnă Next?', 'mai departe', ['înapoi', 'pauză']),
  ];
}
