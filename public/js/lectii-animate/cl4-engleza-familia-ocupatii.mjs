// Limba modernă 1 (engleză), clasa a IV-a: Familia și ocupațiile (a doctor, a nurse, a teacher, a driver, a cook, a farmer,
// a police officer; What does your mum do? She’s a doctor. What does your dad do? He’s a driver.; mimăm meseriile:
// Show me a cook!; prezentarea familiei: meseria, vârsta, hobby-ul). Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-familia-ocupatii', titlu: 'What does your mum do? Familia și meseriile', icon: '👩‍⚕️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-familia-ocupatii'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['This is my family. My mum is a nurse. My dad is a police officer. My grandpa is a farmer. He’s sixty and he likes fishing', 'This is my family. My mum is a teacher. My dad is a cook. And I’m a pupil!', 'My grandpa is a farmer. He likes fishing', 'What does your mum do? She’s a doctor', 'What does your dad do? He’s a driver', 'What does your grandpa do?', 'What does your aunt do?', 'What does your dad do?', 'What does your mum do?', 'How old is your dad?', 'My dad is a driver', 'Show me a teacher!', 'Where is your dad?', 'My mum is a nurse', 'Show me a driver!', 'a police officer', 'My dad is a cook', 'My mum is a cook', 'Show me a cook!', 'She’s a doctor', 'She’s a farmer', 'He’s a driver', 'He’s a farmer', 'She’s a nurse', 'He’s a nurse', 'She’s a cook', 'He’s a cook', 'He’s sixty', 'a teacher', 'Very good', 'Well done', 'a doctor', 'a driver', 'a farmer', 'a nurse', 'a pupil', 'a cook', 'Hello', 'She’s', 'sixty', 'He’s', 'job', 'Yes'];
export const CAPITOLE = ['Pornim', 'Meseriile', 'What does he do?', 'Familia mea', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });
const MESERII = [
  ob('doctor', '👨‍⚕️', 'a doctor', 90, 100, 64), ob('nurse', '👩‍⚕️', 'a nurse', 237, 100, 64), ob('teacher', '👩‍🏫', 'a teacher', 386, 100, 64), ob('driver', '🚌', 'a driver', 534, 100, 64),
  ob('cook', '🧑‍🍳', 'a cook', 150, 250, 64), ob('farmer', '🧑‍🌾', 'a farmer', 312, 250, 64), ob('police', '👮', 'a police officer', 474, 250, 64),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre familie și despre meseriile oamenilor: ce lucrează mama, tata și bunicii.', s: { obiecte: [ob('familie', '👨‍👩‍👧‍👦', '', 312, 150, 140)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Mama mea lucrează la spital, iar tata conduce un autobuz!' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Meseria se spune job. Medicul este a doctor, iar asistenta medicală este a nurse. Amândoi lucrează la spital.', s: { obiecte: MESERII.slice(0, 2), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Învățătoarea sau profesorul este a teacher. Șoferul este a driver, iar bucătarul este a cook.', s: { obiecte: MESERII.slice(0, 5) } },
  { c: 'B', poza: 'arata', t: 'Cel care lucrează la fermă, cu animalele și cu pământul, este a farmer. Polițistul este a police officer.', s: { obiecte: MESERII } },
  { c: 'B', q: { text: '🧑‍🍳 A cook înseamnă...', rostit: 'Ce înseamnă a cook?', var: ['bucătar', 'șofer', 'fermier'], corect: 'bucătar', bine: 'Very good! a cook gătește: este bucătar.', rau: 'a cook înseamnă bucătar. Șoferul este a driver, iar fermierul, a farmer.' }, s: { obiecte: [ob('cook', '🧑‍🍳', '', 312, 150, 130)] } },
  { c: 'B', q: { text: '👩‍🏫 Doamna învățătoare este...', rostit: 'Ce meserie are doamna învățătoare, în engleză?', var: ['a teacher', 'a nurse', 'a farmer'], corect: 'a teacher', bine: 'Well done! Învățătoarea este a teacher.', rau: 'Învățătoarea și profesorul sunt a teacher. a nurse este asistenta medicală.' }, s: { obiecte: [ob('teacher', '👩‍🏫', '', 312, 150, 130)] } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să afli meseria cuiva, întrebi: What does your mum do? Ce meserie are mama ta? Răspunsul: She’s a doctor. Este medic.', s: { obiecte: [ob('mama', '👩‍⚕️', 'mum', 312, 100, 100)], creta: ['What does your mum do?', 'She’s a doctor.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Despre tata întrebi la fel: What does your dad do? He’s a driver. Pentru o femeie spunem She’s, iar pentru un bărbat, He’s.', s: { obiecte: [ob('tata', '🚌', 'dad', 312, 100, 100)], creta: ['What does your dad do?', 'He’s a driver.'], cretaY: 230 } },
  { c: 'B', q: { text: '🧑‍🌾 What does your grandpa do?', rostit: 'Bunicul lucrează la fermă. What does your grandpa do?', var: ['He’s a farmer.', 'She’s a farmer.', 'He’s a cook.'], corect: 'He’s a farmer.', bine: 'Very good! Bunicul este bărbat, deci He’s, și lucrează la fermă: a farmer.', rau: 'Pentru bunic spunem He’s, iar cine lucrează la fermă este a farmer: He’s a farmer.' }, s: { obiecte: [ob('farmer', '🧑‍🌾', 'grandpa', 312, 150, 130)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Hai să mimăm! Eu spun o meserie, tu faci gestul. Show me a driver! Ții volanul cu mâinile. Show me a cook! Amesteci într-o oală mare. Show me a teacher! Scrii pe tablă.', s: { obiecte: [ob('volan', '🛞', 'a driver', 130, 140, 80), ob('oala', '🍲', 'a cook', 312, 140, 80), ob('tabla', '🧑‍🏫', 'a teacher', 494, 140, 80)], creta: [] } },
  { c: 'B', q: { text: 'Colegul mimează: ascultă cu atenție inima cuiva. Cine este?', rostit: 'Colegul mimează: ascultă cu atenție inima cuiva. Cine este?', var: ['a doctor', 'a driver', 'a farmer'], corect: 'a doctor', bine: 'Well done! Medicul ascultă inima: a doctor.', rau: 'Cel care ascultă inima pacienților este medicul: a doctor.' }, s: { obiecte: [ob('inima', '🩺', '', 312, 150, 120)] } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Ascultă cum își prezintă Ana familia: This is my family. My mum is a nurse. My dad is a police officer. My grandpa is a farmer. He’s sixty and he likes fishing.', s: { obiecte: [ob('ana', '👧', 'Ana', 575, 40, 44)], creta: ['This is my family.', 'My mum is a nurse.', 'My dad is a police officer.', 'My grandpa is a farmer.', 'He’s 60 and he likes fishing.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Ce meserie are mama Anei?', var: ['asistentă medicală', 'medic', 'învățătoare'], corect: 'asistentă medicală', bine: 'Very good! My mum is a nurse: asistentă medicală.', rau: 'Ana spune: My mum is a nurse. a nurse este asistenta medicală.' } },
  { c: 'B', q: { text: 'Câți ani are bunicul Anei?', var: ['șaizeci', 'șaisprezece', 'șase'], corect: 'șaizeci', bine: 'Yes! He’s sixty: are șaizeci de ani.', rau: 'Ana spune: He’s sixty. sixty înseamnă șaizeci.' } },
  { c: 'C', poza: 'bucuros', t: 'This is my family. My mum is a teacher. My dad is a cook. And I’m a pupil!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! a pupil înseamnă elev. Acasă, întreabă-ți bunicii ce meserie au avut și spune-o în engleză.' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte meseriile și întrebarea despre meserie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ What does your mum do?', randuri: ['a doctor, a nurse, a teacher, a driver, a cook, a farmer, a police officer', 'What does your mum do? She’s a doctor.', 'What does your dad do? He’s a driver.', 'My grandpa is a farmer. He likes fishing.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'A doctor: medic. A nurse: asistentă. A teacher: profesor, învățătoare. A driver: șofer. A cook: bucătar. A farmer: fermier. What does your mum do? She’s a… What does your dad do? He’s a…' });
  return [
    e('A driver înseamnă...', 'Ce înseamnă a driver?', 'șofer', ['bucătar', 'medic']),
    e('Polițistul se spune...', 'Cum spui în engleză: polițistul?', 'a police officer', ['a farmer', 'a nurse']),
    e('Cum întrebi ce meserie are tatăl cuiva?', null, 'What does your dad do?', ['Where is your dad?', 'How old is your dad?']),
    e('👩‍⚕️ What does your aunt do? Lucrează la spital, lângă medic.', 'What does your aunt do? Mătușa lucrează la spital, ca asistentă.', 'She’s a nurse.', ['He’s a nurse.', 'She’s a cook.']),
    e('Cum spui: Tata este bucătar.', 'Cum spui în engleză: Tata este bucătar.', 'My dad is a cook.', ['My dad is a driver.', 'My mum is a cook.']),
    e('A pupil înseamnă...', 'Ce înseamnă a pupil?', 'elev', ['profesor', 'părinte']),
  ];
}
