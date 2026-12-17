// Dezvoltare personală, clasa I: Comunicăm cu și fără cuvinte – vocea, gesturile, privirea, ascultarea cu tot corpul. Profesor: Inimi.
import { rand, randCuv, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-dp-comunicam-fara-cuvinte', titlu: 'Vorbim cu și fără cuvinte', icon: '👋', clasa: 1, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-dezvoltare-comunicam-fara-cuvinte'] };
export const CAPITOLE = ['Pornim', 'Cu cuvinte', 'Fără cuvinte', 'Ascultăm', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi te provoc la un joc: putem spune ceva fără niciun cuvânt?', s: { obiecte: [{ k: 'd', e: '🤔', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Fără cuvinte? Atunci cum mă înțeleg ceilalți?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când vorbim sau scriem, comunicăm cu cuvinte. Dar contează și cum le spunem. Același cuvânt, mulțumesc, poate suna vesel sau supărat.', s: { obiecte: [...rand([['v', '😊'], ['s', '😠']], 120, { m: 100 }), ...randCuv([['w1', 'mulțumesc'], ['w2', 'mulțumesc']], 270)] } },
  { c: 'B', poza: 'arata', t: 'Vocea poate fi blândă sau răstită, tare sau încet. O voce blândă îi face pe ceilalți să ne asculte cu drag.' },
  { c: 'B', q: { text: 'Cum îi cerem ceva unui coleg?', var: ['cu voce blândă', 'strigând', 'luând lucrul pe ascuns'], corect: 'cu voce blândă', bine: 'Bravo! Cu o voce blândă și un te rog.', rau: 'Cerem cu voce blândă și spunem te rog.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fără cuvinte comunicăm prin gesturi, prin privire și prin expresia feței. Uite câteva gesturi pe care le știi.', s: { obiecte: rand([['salut', '👋', 'salut'], ['bine', '👍', 'e bine'], ['liniste', '🤫', 'liniște'], ['mana', '✋', 'vreau să spun']], 160, { m: 80 }) } },
  { c: 'B', q: { text: 'Ce înseamnă degetul arătător pus la buze?', var: ['liniște', 'vino aici', 'la revedere'], corect: 'liniște', bine: 'Corect! Fără niciun cuvânt, toată lumea înțelege: liniște.', rau: 'Degetul la buze înseamnă liniște.' }, s: { obiecte: [{ k: 'liniste', e: '🤫', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Dai din cap de sus în jos. Ce spui fără cuvinte?', var: ['da', 'nu', 'nu știu'], corect: 'da', bine: 'Da! Așa spunem da fără cuvinte.', rau: 'Din cap de sus în jos înseamnă da. Din stânga în dreapta înseamnă nu.' } },
  { c: 'C', poza: 'bucuros', t: 'Când îi fac cu mâna bunicii de la fereastră, ea înțelege că o salut!', s: { obiecte: [{ k: 'salut', e: '👋', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Exact! Unii oameni care nu aud vorbesc cu mâinile, în limbajul semnelor. Și așa se înțeleg foarte bine.', s: { obiecte: [{ k: 'semne', e: '🤟', x: 312, y: 130, m: 130 }, { k: 'w', w: 'limbajul semnelor', box: true, m: 30, x: 312, y: 290 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și când ascultăm, corpul vorbește. Ne uităm la cel care vorbește, stăm liniștiți și dăm din cap. Așa arătăm că suntem atenți.', s: { obiecte: rand([['ochi', '👀', 'mă uit'], ['urechi', '👂', 'ascult'], ['cap', '🙂', 'dau din cap']], 160, { m: 96 }) } },
  { c: 'B', q: { text: 'Un coleg îți povestește ceva. Cum arăți că asculți?', var: ['mă uit la el', 'mă întorc cu spatele', 'mă joc pe tabletă'], corect: 'mă uit la el', bine: 'Perfect! Privirea arată că asculți.', rau: 'Când ascultăm, ne uităm la cel care vorbește.' } },
  { c: 'B', poza: 'arata', t: 'Un gest poate și să rănească, de exemplu să dai ochii peste cap sau să arăți pe cineva cu degetul și să râzi. Noi alegem gesturi prietenoase.', s: { obiecte: rand([['rau', '🙄', 'rănește'], ['bun', '🤗', 'prietenos']], 160, { m: 120 }) } },
  { c: 'B', q: { text: 'Care gest este prietenos?', var: ['un zâmbet', 'ochii dați peste cap', 'un pumn strâns'], corect: 'un zâmbet', bine: 'Da! Un zâmbet spune: îmi pare bine să te văd.', rau: 'Zâmbetul e prietenos. Celelalte gesturi pot răni.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: vorbim cu cuvinte, dar și cu fața, cu mâinile și cu privirea.', s: { obiecte: [], card: { titlu: '⭐ Comunicăm', randuri: ['🗣️ Cu cuvinte și voce blândă', '👋 Fără cuvinte: gesturi, privire', '👀 Ascult cu tot corpul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Comunicăm cu cuvinte și fără cuvinte: prin gesturi, privire și expresia feței. Ascultăm uitându-ne la cel care vorbește.' });
  return [
    e('👋 Ce înseamnă acest gest?', 'Ce înseamnă când cineva îți face cu mâna?', 'salut', ['mi-e foame', 'liniște']),
    e('👍 Ce înseamnă degetul mare ridicat?', 'Ce înseamnă degetul mare ridicat?', 'e bine', ['e rău', 'pleacă']),
    e('Dai din cap de la stânga la dreapta. Spui...', null, 'nu', ['da', 'bună']),
    e('Vrei să răspunzi la oră. Ce faci?', null, 'ridic mâna', ['strig tare', 'bat în bancă']),
    e('Cum arăți că asculți?', null, 'mă uit la cel care vorbește', ['mă uit pe geam', 'vorbesc și eu']),
    e('🤟 Oamenii care nu aud vorbesc cu...', 'Oamenii care nu aud vorbesc cu...', 'limbajul semnelor', ['fluierul', 'tobele']),
  ];
}
