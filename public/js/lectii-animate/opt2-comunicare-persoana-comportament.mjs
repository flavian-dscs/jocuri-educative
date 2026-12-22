// Opțional „Comunicare relațională”, clasa a II-a: Construcția identității – afirmarea; celălalt și comportamentele lui;
// diferențierea persoanei de comportament. Profesor: Inimi.
import { rand, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-persoana-comportament', titlu: 'Eu și celălalt: persoana nu este comportamentul ei', icon: '🪞', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-persoana-si-comportamentul'] };
export const CAPITOLE = ['Pornim', 'Mă afirm', 'Celălalt', 'Persoana și fapta', 'Regula'];

const AFIRM = coloanaCuv([['a1', '🙂 Eu sunt …'], ['a2', '💛 Îmi place …'], ['a3', '💪 Pot să …']], 110, {}, 80);
const DOUA = [
  { k: 'pers', e: '🧒', l: 'persoana', x: 180, y: 140, m: 110 },
  { k: 'fapta', e: '🎨', l: 'fapta', x: 444, y: 140, m: 110 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre tine, despre ceilalți și despre un secret important: o persoană nu este doar fapta ei.', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Cum adică? Nu e același lucru?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Hai să începem cu tine. A te afirma înseamnă să spui cu voce tare cine ești, ce îți place și ce poți.', s: { obiecte: AFIRM } },
  { c: 'C', poza: 'bucuros', t: 'Eu sunt un copil curajos. Îmi plac poveștile. Pot să fac o roată!', s: { obiecte: coloanaCuv([['a1', '🙂 Eu sunt un copil curajos.'], ['a2', '💛 Îmi plac poveștile.'], ['a3', '💪 Pot să fac o roată.']], 110, {}, 80) } },
  { c: 'B', poza: 'arata', t: 'Minunat! Când te afirmi, vorbești calm, cu capul sus, privind în ochi. Nu te lauzi și nu-i pui pe alții mai jos. Doar spui cine ești.', s: { obiecte: [{ k: 'sus', e: '🙂', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Care propoziție este o afirmare a ta?', var: ['Îmi place să desenez.', 'Tu nu știi să desenezi.', 'Nimeni nu e ca mine, toți sunt slabi.'], corect: 'Îmi place să desenez.', bine: 'Corect! Spui ce îți place, fără să-i pui pe alții mai jos.', rau: 'Afirmarea spune ceva despre mine, fără să-i rănească pe ceilalți: îmi place să desenez.' }, s: { obiecte: AFIRM } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și ceilalți au felul lor de a fi. Unii sunt vorbăreți, alții sunt liniștiți. Unii aleargă repede, alții desenează frumos.', s: { obiecte: rand([['v', '🗣️', 'vorbăreț'], ['l', '🤫', 'liniștit'], ['a', '🏃', 'rapid'], ['d', '🎨', 'pictor']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Ce face cineva se numește comportament. De exemplu: ajută, împarte, strigă sau împinge.', s: { obiecte: rand([['aj', '🤝', 'ajută'], ['imp', '🍪', 'împarte'], ['str', '📢', 'strigă']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Ieri Matei mi-a dărâmat castelul din cuburi. Atunci e un băiat rău?', s: { obiecte: [{ k: 'cuburi', e: '🧱', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu. Matei a făcut ceva care nu ți-a plăcut. Fapta a fost greșită, dar Matei nu este rău. Persoana este mai mult decât o faptă.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Gândește-te la un copac. Dacă o creangă s-a îndoit, nu spunem că tot copacul e stricat. Și Matei poate face data viitoare altă alegere.', s: { obiecte: [{ k: 'copac', e: '🌳', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'De aceea vorbim despre faptă, nu despre persoană. În loc de ești rău, spunem: nu-mi place că mi-ai dărâmat castelul.', s: { obiecte: [{ k: 'n', w: '❌ Ești rău!', box: true, bg: '#fecdd3', m: 28, x: 312, y: 110 }, { k: 'p', w: '✅ Nu-mi place ce ai făcut.', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 230 }] } },
  { c: 'B', q: { text: 'Un coleg ți-a luat creionul fără să întrebe. Ce spui?', var: ['Te rog, întreabă-mă data viitoare.', 'Ești un hoț!', 'Nu mai vorbesc cu tine niciodată!'], corect: 'Te rog, întreabă-mă data viitoare.', bine: 'Bravo! Ai vorbit despre faptă, nu ai jignit persoana.', rau: 'Vorbim despre ce a făcut, nu îi punem o etichetă: te rog, întreabă-mă data viitoare.' }, s: { obiecte: [{ k: 'creion', e: '✏️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Același lucru e valabil și pentru tine. Dacă greșești, nu ești un copil rău. Ai făcut o greșeală pe care o poți repara.', s: { obiecte: rand([['gres', '😕', 'greșeala'], ['rep', '🩹', 'repar'], ['bine', '😊', 'merg mai departe']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ai vărsat apa pe masă. Ce este adevărat?', var: ['am greșit și pot repara', 'sunt un copil rău', 'nu mai pot face nimic bine'], corect: 'am greșit și pot repara', bine: 'Exact! Iei un șervețel, ștergi și gata. Ai reparat.', rau: 'O greșeală nu ne face răi. Spunem: am greșit și pot repara.' }, s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Care propoziție vorbește despre faptă, nu despre persoană?', var: ['Nu-mi place că ai strigat.', 'Ești urât!', 'Ești cel mai rău coleg!'], corect: 'Nu-mi place că ai strigat.', bine: 'Perfect! Ai spus ce nu-ți place, fără să jignești persoana.', rau: 'Când vorbim despre faptă, spunem ce s-a întâmplat: nu-mi place că ai strigat.' }, s: { obiecte: DOUA } },
  { c: 'C', poza: 'bucuros', t: 'Atunci mâine îi spun lui Matei ce nu mi-a plăcut. Și îl rog să construim împreună un castel nou!' },
  { c: 'B', poza: 'arata', t: 'Încearcă și acasă: în fața oglinzii, spune trei propoziții despre tine. Eu sunt, îmi place, pot să. Zâmbește când le spui!', s: { obiecte: [{ k: 'oglinda', e: '🪞', x: 312, y: 110, m: 110 }, { k: 'w', w: 'Eu sunt … Îmi place … Pot să …', box: true, m: 24, x: 312, y: 280 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: oamenii sunt mai mult decât faptele lor.', s: { obiecte: [], card: { titlu: '⭐ Persoana și fapta', randuri: ['🙂 Mă afirm: eu sunt, îmi place, pot', '🧒 Persoana nu este doar fapta ei', '🗣️ Spun: nu-mi place ce ai făcut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Vorbim despre faptă, nu despre persoană. O greșeală se poate repara.' });
  return [
    e('A te afirma înseamnă să spui...', 'cine ești și ce poți', ['că alții sunt slabi', 'nimic despre tine']),
    e('Ce face cineva se numește...', 'comportament', ['nume', 'vârstă']),
    e('Un coleg a greșit. El este...', 'un copil care a greșit', ['un copil rău pentru totdeauna', 'un copil fără prieteni']),
    e('În loc de „Ești rău!” spunem...', 'Nu-mi place ce ai făcut.', ['Ești și mai rău!', 'Pleacă!'], 'În loc de Ești rău, spunem...'),
    e('Dacă greșesc, eu...', 'pot repara', ['sunt rău', 'renunț']),
    e('Care este o afirmare?', 'Pot să cânt.', ['Tu nu poți nimic.', 'Toți sunt slabi.']),
    e('Persoana este...', 'mai mult decât o faptă', ['doar o faptă', 'o greșeală']),
    e('Când te afirmi, vorbești...', 'calm, cu capul sus', ['strigând', 'cu spatele']),
    e('Cineva ți-a dărâmat jocul. Ce spui?', 'Nu mi-a plăcut asta.', ['Ești cel mai urât!', 'Nu te mai vreau!']),
  ];
}
