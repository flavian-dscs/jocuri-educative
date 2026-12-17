// Limba modernă 1 (engleză), clasa I: Instrucțiuni și pantomimă (Let's jump! Let's dance! Let's sing! Let's run! Let's swim! Let's sleep! Stop!). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-engleza-instructiuni', titlu: "Let's dance! Instrucțiuni și pantomimă", icon: '💃', clasa: 1, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/statuile/', programa: ['1-limba-moderna-instructiuni-pantomima'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ["Let's dance", "Let's sleep", "Let's jump", "Let's sing", "Let's swim", 'Dance, dance', "Let's run", 'Very good', 'Well done', "Let's", 'Hello', 'dance', 'sleep', 'jump', 'sing', 'swim', 'Stop', 'run', 'Yes'];
export const CAPITOLE = ['Pornim', "Let's…", 'Pantomima', 'Stop!', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Azi ne mișcăm! Învățăm să spunem în engleză: hai să sărim, hai să dansăm.' },
  { cap: 1, c: 'B', poza: 'arata', t: "Let's înseamnă hai să. Let's jump! Hai să sărim! Let's dance! Hai să dansăm!", s: { obiecte: rand([['sari', '🐇', 'jump'], ['dans', '💃', 'dance']], 120, { m: 100 }), creta: ["Let's jump!  Let's dance!"], cretaY: 280 } },
  { c: 'B', poza: 'arata', t: "Mai spunem: Let's sing! Hai să cântăm! Let's run! Hai să alergăm!", s: { obiecte: rand([['canta', '🎤', 'sing'], ['alerga', '🏃', 'run']], 120, { m: 100 }), creta: ["Let's sing!  Let's run!"], cretaY: 280 } },
  { c: 'B', q: { text: "Feni spune: Let's dance! Ce facem?", var: ['dansăm', 'alergăm', 'cântăm'], corect: 'dansăm', bine: "Very good! Let's dance! Hai să dansăm!", rau: "Let's dance înseamnă hai să dansăm." }, s: { obiecte: [{ k: 'dans', e: '💃', x: 312, y: 150, m: 120 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: "Let's jump! Unu, doi, trei, hop!" },
  { c: 'B', q: { text: '🏃 Cum spui în engleză: hai să alergăm?', rostit: 'Cum spui în engleză: hai să alergăm?', var: ["Let's run!", "Let's sing!", "Let's jump!"], corect: "Let's run!", bine: "Yes! Let's run!", rau: "Hai să alergăm se spune Let's run." }, s: { obiecte: [{ k: 'alerga', e: '🏃', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pantomima înseamnă că arătăm ceva fără cuvinte, doar prin mișcări. Eu spun în engleză, tu mimezi!', s: { obiecte: [{ k: 'mim', e: '🤫', x: 312, y: 130, m: 110 }] } },
  { c: 'B', poza: 'arata', t: "Let's swim! Facem cu mâinile ca la înot. Let's sleep! Punem mâinile sub obraz și închidem ochii.", s: { obiecte: rand([['inot', '🏊', 'swim'], ['somn', '😴', 'sleep']], 120, { m: 100 }), creta: ["Let's swim!  Let's sleep!"], cretaY: 280 } },
  { c: 'B', q: { text: '😴 Prietenul pune mâinile sub obraz și închide ochii. Ce mimează?', rostit: 'Prietenul pune mâinile sub obraz și închide ochii. Ce mimează?', var: ["Let's sleep!", "Let's swim!", "Let's run!"], corect: "Let's sleep!", bine: "Well done! Let's sleep! Hai să dormim!", rau: "Mâinile sub obraz și ochii închiși înseamnă somn: Let's sleep!" }, s: { obiecte: [{ k: 'somn', e: '😴', x: 312, y: 150, m: 120 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La jocul statuilor dansăm pe muzică. Când auzi Stop!, nu te mai miști deloc, ca o statuie.', s: { obiecte: rand([['dans', '💃', 'dance'], ['statuie', '🗿', 'Stop!']], 120, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Dance, dance... Stop! Ca o statuie!' },
  { c: 'B', q: { text: 'Feni spune: Stop! Ce faci?', var: ['stau ca o statuie', 'dansez', 'sar'], corect: 'stau ca o statuie', bine: 'Very good! La Stop nu ne mai mișcăm.', rau: 'Stop înseamnă oprește-te: stai ca o statuie.' }, s: { obiecte: [{ k: 'statuie', e: '🗿', x: 312, y: 150, m: 120 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: "Ține minte: Let's înseamnă hai să. Joacă-te acasă: cineva spune, ceilalți mimează!", s: { obiecte: [], card: { titlu: "⭐ Let's…", randuri: ["Let's jump! Let's dance!", "Let's sing! Let's run!", "Let's swim! Let's sleep! Stop!"] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: "Let's înseamnă hai să. jump: a sări, dance: a dansa, sing: a cânta, run: a alerga, swim: a înota, sleep: a dormi. Stop: oprește-te." });
  return [
    e("Let's jump!", "Let's jump! Ce facem?", 'sărim', ['dormim', 'cântăm']),
    e("Let's sing!", "Let's sing! Ce facem?", 'cântăm', ['înotăm', 'alergăm']),
    e('💃 Cum spui: hai să dansăm?', 'Cum spui în engleză: hai să dansăm?', "Let's dance!", ["Let's sleep!", "Let's run!"]),
    e('🏊 Cum spui: hai să înotăm?', 'Cum spui în engleză: hai să înotăm?', "Let's swim!", ["Let's jump!", "Let's sing!"]),
    e("Let's înseamnă...", "Ce înseamnă Let's?", 'hai să', ['nu pot', 'te rog']),
    e('Stop! înseamnă...', 'Ce înseamnă Stop?', 'oprește-te', ['sari', 'dansează']),
  ];
}
