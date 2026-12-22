// Opțional „Comunicare relațională”, clasa a II-a: Ce este comunicarea relațională? Comunicarea verbală și nonverbală;
// relația interpersonală. Profesor: Inimi.
import { rand, randCuv, coloanaCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-verbal-nonverbal', titlu: 'Comunicarea verbală și nonverbală', icon: '💬', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-ce-este-comunicarea-relationala'] };
export const CAPITOLE = ['Pornim', 'Ce este', 'Cu cuvinte', 'Fără cuvinte', 'Relația', 'Regula'];

const DOI = rand([['eu', '🧒', 'eu'], ['mesaj', '💬', 'mesajul'], ['tu', '👧', 'celălalt']], 150, { m: 96 });
const NONVERBAL = rand([['fata', '😊', 'fața'], ['privire', '👀', 'privirea'], ['gest', '👋', 'gesturile'], ['corp', '🧍', 'cum stăm']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm ce este comunicarea relațională și cum ne înțelegem unii cu alții.', s: { obiecte: rand([['bal', '💬'], ['inima', '💛'], ['mana', '🤝']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Comunicare relațională? Sună a cuvânt foarte mare!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'E mai simplu decât pare. A comunica înseamnă a-i transmite cuiva un gând, o idee sau o emoție. Și a-l asculta pe celălalt.', s: { obiecte: DOI } },
  { c: 'B', poza: 'arata', t: 'Relația este legătura dintre doi oameni. Comunicarea relațională înseamnă să vorbim și să ascultăm așa încât legătura noastră să fie mai caldă.', s: { obiecte: [...rand([['eu', '🧒'], ['inima', '💛'], ['tu', '👧']], 140, { m: 96 }), { k: 'w', w: 'relația = legătura dintre noi', box: true, m: 26, x: 312, y: 290 }] } },
  { c: 'B', q: { text: 'Ce înseamnă a comunica?', var: ['a transmite un gând sau o emoție', 'a sta singur, în tăcere', 'a vorbi fără să asculți'], corect: 'a transmite un gând sau o emoție', bine: 'Corect! Comunicăm când îi transmitem cuiva un gând, o idee sau o emoție.', rau: 'A comunica înseamnă a-i transmite cuiva un gând sau o emoție și a-l asculta pe celălalt.' }, s: { obiecte: DOI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Comunicarea verbală folosește cuvintele. Cuvintele le spunem cu voce tare sau le scriem.', s: { obiecte: [...rand([['vorbim', '🗣️', 'vorbim'], ['scriem', '✍️', 'scriem']], 130, { m: 100 }), { k: 'w', w: 'verbal = cu cuvinte', box: true, m: 28, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Contează și cum spunem cuvintele. Vocea poate fi blândă sau răstită, tare sau încet.', s: { obiecte: [...rand([['bland', '😊'], ['rastit', '😠']], 120, { m: 100 }), ...randCuv([['b1', 'bună'], ['b2', 'bună']], 260)] } },
  { c: 'C', poza: 'gandeste', t: 'Deci același cuvânt poate suna prietenos sau supărat?' },
  { c: 'B', poza: 'arata', t: 'Exact! Spune cuvântul bună cu un zâmbet, apoi cu fruntea încruntată. Simți diferența?' },
  { c: 'B', q: { text: 'Care este un exemplu de comunicare verbală?', var: ['îi spun colegului o poveste', 'fac cu mâna', 'zâmbesc'], corect: 'îi spun colegului o poveste', bine: 'Bravo! Povestea are cuvinte, deci este comunicare verbală.', rau: 'Verbal înseamnă cu cuvinte. Povestea spusă colegului are cuvinte, iar zâmbetul și mâna, nu.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Comunicarea nonverbală este fără cuvinte. Vorbim prin expresia feței, prin privire, prin gesturi și prin felul în care stăm.', s: { obiecte: NONVERBAL } },
  { c: 'B', poza: 'arata', t: 'O îmbrățișare spune mi-e drag de tine. Degetul mare ridicat spune bravo. O mână întinsă spune hai să ne împăcăm.', s: { obiecte: rand([['imbr', '🤗', 'mi-e drag'], ['bravo', '👍', 'bravo'], ['impac', '🤝', 'ne împăcăm']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Colegul tău stă cu brațele încrucișate și se încruntă. Ce îți spune, fără cuvinte?', var: ['poate că e supărat', 'e foarte vesel', 'vrea să cânte'], corect: 'poate că e supărat', bine: 'Corect! Fața și corpul ne arată că poate e supărat. Îl poți întreba blând ce s-a întâmplat.', rau: 'Brațele încrucișate și fruntea încruntată arată, de obicei, supărare. Îl poți întreba blând ce s-a întâmplat.' }, s: { obiecte: [{ k: 'sup', e: '😠', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și când fac cu mâna, spun la revedere fără niciun cuvânt!', s: { obiecte: [{ k: 'gest', e: '👋', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Hai să ne jucăm! Fără să vorbești, arată cu fața bucurie, apoi mirare, apoi somn. Roagă pe cineva de acasă să ghicească ce ai arătat.', s: { obiecte: rand([['bucurie', '😄', 'bucurie'], ['mirare', '😮', 'mirare'], ['somn', '😴', 'somn']], 150, { m: 100 }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ne înțelegem cel mai bine când cuvintele și corpul spun același lucru. Dacă spun îmi pare bine, dar mă uit în altă parte, celălalt nu mă crede.', s: { obiecte: [...rand([['cuv', '🗣️', 'cuvintele'], ['corp', '🧍', 'corpul']], 130, { m: 96 }), { k: 'w', w: 'spun același lucru', box: true, m: 28, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Relația dintre doi oameni se numește relație interpersonală. Ea crește ca o plantă, din vorbe bune, priviri prietenoase și ascultare.', s: { obiecte: [{ k: 'planta', e: '🌱', x: 312, y: 110, m: 110 }, ...coloanaCuv([['v1', 'vorbe bune'], ['v2', 'priviri prietenoase']], 240)] } },
  { c: 'B', q: { text: 'Ce face o relație mai bună?', var: ['vorbe bune și ascultare', 'strigătele', 'să nu ne uităm la celălalt'], corect: 'vorbe bune și ascultare', bine: 'Perfect! Vorbele bune și ascultarea apropie oamenii.', rau: 'Strigătele îi îndepărtează pe oameni. Relația crește din vorbe bune și ascultare.' }, s: { obiecte: [{ k: 'planta', e: '🌱', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și cu prietenul meu vorbesc și cu cuvinte, și fără cuvinte.' },
  { c: 'B', poza: 'bucuros', t: 'Da! Comunicăm tot timpul, chiar și când tăcem. Un zâmbet spune mult.', s: { obiecte: [{ k: 'zambet', e: '😊', x: 312, y: 150, m: 140 }] } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cele două feluri în care comunicăm!', s: { obiecte: [], card: { titlu: '⭐ Comunicarea', randuri: ['🗣️ Verbal: cu cuvinte spuse sau scrise', '👋 Nonverbal: fața, privirea, gesturile', '🤝 Vorbe bune și ascultare = relație bună'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Verbal înseamnă cu cuvinte. Nonverbal înseamnă fără cuvinte: fața, privirea, gesturile, cum stăm.' });
  return [
    e('Comunicarea verbală folosește...', 'cuvinte', ['doar gesturi', 'doar priviri']),
    e('Comunicarea nonverbală este...', 'fără cuvinte', ['doar scrisă', 'doar la telefon']),
    e('👍 Ce înseamnă degetul mare ridicat?', 'bravo', ['pleacă', 'mi-e frig'], 'Ce înseamnă degetul mare ridicat?'),
    e('Care este comunicare nonverbală?', 'un zâmbet', ['o scrisoare', 'o poveste spusă']),
    e('Care este comunicare verbală?', 'un bilețel scris', ['o îmbrățișare', 'o privire']),
    e('Relația este...', 'legătura dintre doi oameni', ['o jucărie', 'un fel de mâncare']),
    e('Ce face o relație mai caldă?', 'vorbele bune', ['strigătele', 'ironiile']),
    e('Spui „îmi pare bine” și te uiți în altă parte. Celălalt...', 'nu te crede', ['te crede sigur', 'începe să cânte'], 'Spui îmi pare bine și te uiți în altă parte. Celălalt...'),
    e('😠 Fața încruntată arată, de obicei...', 'supărare', ['bucurie', 'somn'], 'Fața încruntată arată, de obicei...'),
  ];
}
