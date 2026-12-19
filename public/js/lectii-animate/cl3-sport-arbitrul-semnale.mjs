// Educație fizică, clasa a III-a: Arbitrul și semnalele lui: imparțialitatea, fluierul, semnalele de la fotbal (lovitura liberă directă și indirectă, avantajul, penaltiul, cartonașele, arbitrul asistent) și de la baschet (fault, pași, minutul de întrerupere); elevul arbitru la ora de sport. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-arbitrul-semnale', titlu: 'Arbitrul și semnalele lui', icon: '🟨', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-semnalele-arbitrului'] };
export const CAPITOLE = ['Pornim', 'Arbitrul și fluierul', 'Semnale la fotbal', 'Semnale la baschet', 'Regula'];

const FOTBAL = coloanaCuv([['s1', 'Brațul spre poartă: lovitură directă'], ['s2', 'Brațul drept în sus: lovitură indirectă'], ['s3', 'Ambele brațe înainte: avantaj'], ['s4', 'Arată punctul din careu: penalti']], 80, { m: 22 }, 62);
const BASCHET = coloanaCuv([['b1', 'Pumnul strâns, ridicat: fault'], ['b2', 'Pumnii se rotesc: pași'], ['b3', 'Mâinile fac un T: întrerupere']], 110, { m: 24 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi că atunci când fluieră arbitrul ne oprim și că îi respectăm decizia. Azi învățăm să-i înțelegem semnalele, ca să știm imediat ce s-a întâmplat. Poate vei fi chiar tu arbitru la ora de sport!', s: { obiecte: [{ k: 'd', e: '🧑‍⚖️', x: 312, y: 150, m: 120, l: 'arbitrul' }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Arbitrul conduce jocul și are grijă ca toți să respecte regulile. El este imparțial: nu ține cu nicio echipă. Vorbește prin fluier și prin semne făcute cu brațele.' },
  { c: 'B', poza: 'arata', t: 'Un fluier scurt oprește jocul: s-a făcut o greșeală sau mingea a ieșit din teren. Un fluier lung, sau trei fluiere la rând, anunță sfârșitul reprizei sau al meciului.', s: { obiecte: [], creta: ['fluier scurt = oprim jocul', 'fluier lung = sfârșitul'], cretaY: 170 } },
  { c: 'B', q: { text: 'Ce înseamnă că arbitrul este imparțial?', var: ['nu ține cu nimeni', 'ține cu gazdele', 'fluieră des'], corect: 'nu ține cu nimeni', bine: 'Corect! Arbitrul imparțial judecă la fel ambele echipe.', rau: 'Imparțial înseamnă că nu ține cu nicio echipă și le judecă la fel pe amândouă.' }, s: { creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă arbitrul greșește?' },
  { c: 'B', poza: 'arata', t: 'Și arbitrii pot greși. Dar nu ne certăm cu ei. Căpitanul poate întreba politicos ce s-a întâmplat, iar jocul continuă. Fără un arbitru respectat nu există joc.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'La fotbal, brațul întins spre o poartă arată lovitura liberă directă: din ea se poate marca direct. Brațul ridicat drept în sus arată lovitura liberă indirectă: mingea trebuie atinsă și de alt jucător înainte de gol.', s: { obiecte: cu(FOTBAL, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ambele brațe întinse înainte înseamnă avantaj: s-a făcut o greșeală, dar arbitrul lasă jocul să continue, pentru că echipa faultată are o ocazie bună. Când arbitrul arată spre punctul din careu, a dat penalti.', s: { obiecte: cu(FOTBAL, ['s3', 's4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul întinde ambele brațe înainte. Ce înseamnă?', var: ['avantaj', 'penalti', 'pauză'], corect: 'avantaj', bine: 'Corect! Jocul continuă, pentru că echipa faultată are o ocazie bună.', rau: 'Ambele brațe întinse înainte înseamnă avantaj: jocul continuă.' } },
  { c: 'B', poza: 'arata', t: 'Cartonașul galben este un avertisment pentru un joc periculos sau nesportiv. Cartonașul roșu înseamnă eliminare: jucătorul iese din joc. Arbitrul asistent, de pe margine, ridică un steguleț când mingea iese din teren.', s: { obiecte: rand([['gal', '🟨', 'avertisment'], ['ros', '🟥', 'eliminare'], ['stg', '🚩', 'arbitrul asistent']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce înseamnă cartonașul roșu?', var: ['eliminare', 'avertisment', 'gol valabil'], corect: 'eliminare', bine: 'Corect! Jucătorul eliminat iese din joc.', rau: 'Cartonașul roșu înseamnă eliminare. Cel galben e doar un avertisment.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La baschet, arbitrul ridică pumnul strâns când s-a făcut un fault. Când rotește pumnii unul în jurul celuilalt, arată greșeala numită pași.', s: { obiecte: cu(BASCHET, ['b1', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când arbitrul face cu mâinile litera T, se acordă un minut de întrerupere, cerut de antrenor. Echipa se adună lângă antrenor și își face planul.', s: { obiecte: cu(BASCHET, 'b3', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Pumnii care se rotesc arată pași. Așa țin minte ușor!' },
  { c: 'B', q: { text: 'La baschet, arbitrul rotește pumnii. Ce greșeală s-a făcut?', var: ['pași', 'fault', 'coș'], corect: 'pași', bine: 'Bravo! Jucătorul a făcut prea mulți pași cu mingea în mâini.', rau: 'Pumnii rotiți arată greșeala numită pași. Faultul se arată cu pumnul ridicat.' } },
  { c: 'B', poza: 'arata', t: 'La ora de sport, fiecare poate fi pe rând arbitru. Arbitrul bun stă aproape de joc, fluieră clar, arată semnul și explică scurt. Nu ține cu prietenii lui.', s: { obiecte: [{ k: 'd', e: '🧑‍⚖️', x: 312, y: 150, m: 120, l: 'arbitrul de azi' }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: arbitrul e imparțial, fluierul scurt oprește jocul, iar semnele ne spun ce s-a întâmplat. Îl respectăm chiar și când nu ne place decizia.', s: { obiecte: [], card: { titlu: '⭐ Arbitrul și semnalele', randuri: ['Fluier scurt: oprire; fluier lung: final', 'Ambele brațe înainte: avantaj', 'Galben: avertisment; roșu: eliminare', 'Baschet: pumnul sus e fault, pumnii rotiți sunt pași', 'Respectăm arbitrul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Arbitrul e imparțial. Fluierul scurt oprește jocul. La fotbal, brațele întinse înainte arată avantaj, iar cartonașul galben e avertisment. La baschet, pumnul ridicat arată fault, iar pumnii rotiți arată pași.' });
  return [
    e('Un arbitru care nu ține cu nicio echipă este...', null, 'imparțial', ['supărat', 'grăbit']),
    e('Un fluier scurt...', null, 'oprește jocul', ['încheie meciul', 'anunță pauza mare']),
    e('🟨 Cartonașul galben înseamnă...', 'Ce înseamnă cartonașul galben?', 'avertisment', ['eliminare', 'gol']),
    e('La fotbal, brațul ridicat drept în sus arată lovitura liberă...', null, 'indirectă', ['directă', 'de colț']),
    e('La baschet, pumnul strâns ridicat înseamnă...', null, 'fault', ['coș', 'pauză']),
    e('Mâinile în formă de T arată...', null, 'minut de întrerupere', ['eliminare', 'penalti']),
  ];
}
