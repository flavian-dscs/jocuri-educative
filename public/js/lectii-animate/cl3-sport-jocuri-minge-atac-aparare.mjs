// Educație fizică, clasa a III-a: Minibaschet, minifotbal, minihandbal: atacul (demarcajul, dau și plec) și apărarea (marcajul), pașii și dublul dribling la baschet, lovitura de colț și lovitura de la poartă la fotbal, zona portarului și aruncarea de la șapte metri la handbal. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-jocuri-minge-atac-aparare', titlu: 'Jocuri cu mingea: atac, apărare și reguli', icon: '⚽', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-jocuri-sportive-minge'] };
export const CAPITOLE = ['Pornim', 'Atac și apărare', 'Minibaschet', 'Fotbal și handbal', 'Regula'];

const ROLURI = rand([['dem', '🏃', 'demarcaj'], ['mar', '🛡️', 'marcaj']], 150, { m: 100 });
const POARTA = coloanaCuv([['f1', 'A atins-o un apărător: lovitură de colț'], ['f2', 'A atins-o un atacant: lovitură de la poartă']], 140, { m: 22 }, 70);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi driblingul, regula celor trei pași la handbal, repunerea din aut și cât valorează un coș. Azi învățăm să gândim ca o echipă, în atac și în apărare, și câteva reguli noi.', s: { obiecte: [{ k: 'd', e: '⚽', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Jocurile le facem pe teren sau la sală, cu arbitru. Acasă exersăm driblingul pe loc, cu mâna dreaptă și cu stânga, pe o podea fără obiecte, și învățăm regulile.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Echipa care are mingea atacă. Toată echipa, nu doar cel cu mingea! Colegii fără minge se demarcă: aleargă într-un loc liber, departe de adversari, ca să poată primi pasa.', s: { obiecte: cu(ROLURI, 'dem', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Echipa care a pierdut mingea apără. Fiecare jucător marchează un adversar: stă între el și poarta proprie, cu brațele pregătite, fără să-l împingă sau să-l țină.', s: { obiecte: cu(ROLURI, 'mar', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește alergarea într-un loc liber, ca să primești pasa?', var: ['demarcaj', 'marcaj', 'dribling'], corect: 'demarcaj', bine: 'Corect! Te demarci și devii o țintă ușoară pentru pasă.', rau: 'Alergarea într-un loc liber, ca să primești pasa, se numește demarcaj.' } },
  { c: 'B', poza: 'arata', t: 'O combinație simplă: dau și plec. Pasez unui coleg, apoi alerg imediat într-un loc liber, mai aproape de poartă, ca el să-mi poată pasa înapoi.', s: { obiecte: [], creta: ['dau și plec: pasez, apoi mă demarc'], cretaY: 200 } },
  { c: 'C', poza: 'bucuros', t: 'Deci după pasă nu rămân pe loc să mă uit!' },
  { c: 'B', q: { text: 'Unde stai când marchezi un adversar?', var: ['între el și poartă', 'în spatele lui', 'lângă poarta lui'], corect: 'între el și poartă', bine: 'Corect! Așa îi închizi drumul spre poarta ta.', rau: 'Stai între adversar și poarta ta, ca să-i închizi drumul.' }, s: { creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La minibaschet, cu mingea în mâini poți face cel mult doi pași. Dacă faci mai mulți fără să driblezi, e greșeala numită pași, iar mingea trece la adversari.', s: { obiecte: [{ k: 'bas', e: '🏀', x: 312, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Dublul dribling înseamnă să driblezi cu ambele mâini deodată sau să pornești din nou driblingul după ce l-ai oprit. Și asta e greșeală. Iar dacă lovești, împingi sau ții un adversar, faci fault.' },
  { c: 'B', q: { text: 'Ții mingea în mâini și nu driblezi. Câți pași poți face?', var: ['cel mult doi', 'cât vreau', 'cel mult cinci'], corect: 'cel mult doi', bine: 'Bravo! Cel mult doi pași, apoi pasezi sau arunci la coș.', rau: 'Cu mingea în mâini faci cel mult doi pași. Altfel arbitrul fluieră pași.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La minifotbal, dacă mingea trece de linia porții pe lângă poartă, contează cine a atins-o ultimul. Dacă a fost un apărător, atacanții primesc lovitură de colț. Dacă a fost un atacant, se dă lovitură de la poartă.', s: { obiecte: POARTA } },
  { c: 'B', q: { text: 'Un apărător a trimis mingea peste linia propriei porți, pe lângă poartă. Ce urmează?', var: ['lovitură de colț', 'lovitură de la poartă', 'aut'], corect: 'lovitură de colț', bine: 'Corect! Ultimul a atins-o un apărător, deci atacanții primesc corner.', rau: 'Ultimul a atins mingea un apărător, așa că atacanții primesc lovitură de colț.' }, s: { obiecte: cu(POARTA, 'f1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La minihandbal, în semicercul din fața porții intră doar portarul. Dacă un jucător este oprit prin greșeală când avea o ocazie clară de gol, echipa lui primește aruncarea de la șapte metri.', s: { obiecte: [{ k: 'zona', e: '🥅', x: 312, y: 150, m: 110, l: 'zona portarului' }] } },
  { c: 'C', poza: 'gandeste', t: 'E ca penaltiul de la fotbal!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Un singur jucător aruncă, iar portarul încearcă să apere. Ceilalți jucători așteaptă mai departe, până pleacă mingea.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: în atac ne demarcăm, în apărare marcăm adversarul, la baschet facem cel mult doi pași fără dribling, la fotbal contează cine a atins ultimul mingea, iar la handbal zona e a portarului.', s: { obiecte: [], card: { titlu: '⭐ Atac, apărare, reguli', randuri: ['Atac: mă demarc, dau și plec', 'Apărare: între adversar și poarta mea', 'Baschet: cel mult 2 pași fără dribling', 'Fotbal: corner sau lovitură de la poartă', 'Handbal: zona e doar a portarului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În atac ne demarcăm, în apărare stăm între adversar și poarta noastră. La baschet nu facem mai mult de doi pași fără dribling. La fotbal contează cine a atins ultimul mingea, iar la handbal zona e doar a portarului.' });
  return [
    e('Alerg într-un loc liber ca să primesc pasa. Mă...', null, 'demarc', ['ascund', 'opresc']),
    e('Stau între adversar și poarta mea. Îl...', null, 'marchez', ['driblez', 'împing']),
    e('Pasez și alerg imediat într-un loc liber. Combinația se numește...', null, 'dau și plec', ['dribling', 'fault']),
    e('🏀 Driblez cu ambele mâini deodată. Este...', 'Ce greșeală fac dacă driblez cu ambele mâini deodată?', 'dublu dribling', ['coș', 'pasă']),
    e('Un atacant a trimis mingea pe lângă poarta adversă. Urmează...', null, 'lovitura de la poartă', ['corner', 'penalti']),
    e('În semicercul din fața porții, la handbal, intră doar...', null, 'portarul', ['arbitrul', 'atacanții']),
  ];
}
