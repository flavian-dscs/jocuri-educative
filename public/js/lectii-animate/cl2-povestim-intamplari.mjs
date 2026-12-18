// Comunicare în limba română, clasa a II-a: povestim întâmplări trăite (eu am…) sau observate (el a…, ea a…),
// cu început, mijloc (deodată…) și sfârșit, cu un titlu potrivit și detalii vii, fără lucruri fără legătură. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-povestim-intamplari', titlu: 'Povestim întâmplări trăite sau observate', icon: '🧢', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-povestim-intamplari'] };
export const CAPITOLE = ['Pornim', 'Trăită sau observată', 'Început, mijloc, sfârșit', 'Titlu și detalii', 'Regula'];

const TRAIT = [
  { k: 'tr', w: 'TRĂITĂ', box: true, bg: '#bbf7d0', m: 28, x: 170, y: 70 },
  { k: 'ob', w: 'OBSERVATĂ', box: true, bg: '#bfdbfe', m: 28, x: 454, y: 70 },
  { k: 'tre', e: '🙋', x: 170, y: 170, m: 90 },
  { k: 'obe', e: '👀', x: 454, y: 170, m: 90 },
  { k: 'trw', w: 'Eu am…', box: true, m: 26, x: 170, y: 290 },
  { k: 'obw', w: 'El a… Ea a… Ei au…', box: true, m: 22, x: 454, y: 290 },
];
const PARTI = coloanaCuv([['p1', 'Început: când, unde, cine?'], ['p2', 'Mijloc: ce s-a întâmplat?'], ['p3', 'Sfârșit: cum s-a terminat?']], 130, { m: 24, bg: '#fde68a' }, 85);
const TEXT = coloanaCuv([
  ['t1', 'Sâmbătă dimineață, în parc, un băiețel hrănea rățuștele.'],
  ['t2', 'Deodată, vântul i-a luat șapca și a dus-o pe lac.'],
  ['t3', 'Un domn cu o undiță a prins șapca și i-a dat-o înapoi.'],
  ['t4', 'Băiețelul i-a mulțumit și a zâmbit fericit.'],
], 90, { m: 17 }, 75);
const TITLURI = coloanaCuv([['n1', 'Șapca zburătoare'], ['n2', 'Ziua mea de naștere'], ['n3', 'Pisica din copac']], 110, { m: 28 }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să povestești ce ți s-a întâmplat ție. Azi povestim și ce am văzut că li se întâmplă altora și facem povestirea mai frumoasă.' },
  { c: 'C', poza: 'gandeste', t: 'Pot povesti și ce am văzut în parc, chiar dacă nu mi s-a întâmplat mie?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sigur! O întâmplare trăită ne are pe noi în ea: eu am căzut, eu am râs. O întâmplare observată am văzut-o la alții: el a căzut, ea a râs, ei au alergat.', s: { obiecte: TRAIT } },
  { c: 'B', q: { text: 'Ce propoziție povestește ceva observat?', var: ['Ana a cules mere.', 'Eu am cules mere.', 'Am mâncat o pară.'], corect: 'Ana a cules mere.', bine: 'Bravo! Ai văzut ce a făcut Ana, deci e o întâmplare observată.', rau: 'Când spunem eu am, e trăită. Ana a cules mere e ceva observat la altcineva.' }, s: { obiecte: cu(TRAIT, ['ob', 'obw'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'O povestire are trei părți. Începutul spune când, unde și cine. Mijlocul spune ce s-a întâmplat. Sfârșitul spune cum s-a terminat.', s: { obiecte: PARTI } },
  { c: 'B', poza: 'arata', t: 'Ascultă o întâmplare observată. Sâmbătă dimineață, în parc, un băiețel hrănea rățuștele. Deodată, vântul i-a luat șapca și a dus-o pe lac. Un domn cu o undiță a prins șapca și i-a dat-o înapoi. Băiețelul i-a mulțumit și a zâmbit fericit.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'Ce cuvânt anunță ceva neașteptat?', var: ['deodată', 'sâmbătă', 'în parc'], corect: 'deodată', bine: 'Bravo! Deodată ne arată că începe mijlocul, partea cea mai interesantă.', rau: 'Deodată anunță ceva neașteptat. Sâmbătă spune când, iar în parc spune unde.' }, s: { obiecte: cu(TEXT, 't2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum s-a terminat întâmplarea?', var: ['A primit șapca înapoi.', 'Șapca s-a pierdut.', 'A început să plouă.'], corect: 'A primit șapca înapoi.', bine: 'Corect! Sfârșitul e fericit: băiețelul și-a primit șapca.', rau: 'La sfârșit, domnul i-a dat șapca înapoi, iar băiețelul a zâmbit.' }, s: { obiecte: cu(TEXT, ['t3', 't4'], { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Orice povestire primește un titlu scurt, care spune despre ce e vorba. Ce titlu ai alege pentru întâmplarea din parc?', s: { obiecte: TITLURI } },
  { c: 'B', q: { text: 'Ce titlu se potrivește întâmplării din parc?', var: ['Șapca zburătoare', 'Ziua mea de naștere', 'Pisica din copac'], corect: 'Șapca zburătoare', bine: 'Bravo! Titlul spune chiar despre ce e vorba.', rau: 'Întâmplarea e despre șapca dusă de vânt, deci: Șapca zburătoare.' }, s: { obiecte: cu(TITLURI, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Detaliile fac povestirea vie: culori, sunete, ce au spus oamenii. În loc de: Vântul i-a luat șapca, putem spune: Vântul i-a smuls șapca roșie, iar ea a plutit pe lac ca o bărcuță.', s: { obiecte: [{ k: 'r1', w: 'Vântul i-a luat șapca.', box: true, m: 24, x: 312, y: 120 }, { k: 'r2', w: 'Vântul i-a smuls șapca roșie, iar ea a plutit ca o bărcuță.', box: true, bg: '#bbf7d0', m: 17, x: 312, y: 260 }] } },
  { c: 'B', poza: 'arata', t: 'Dar nu adăugăm lucruri fără legătură: ce am mâncat la micul dejun nu ajută povestea din parc. Și când povestim ceva adevărat, nu inventăm.', s: { obiecte: [{ k: 'r1', w: 'La micul dejun am mâncat ouă.', box: true, tai: true, m: 24, x: 312, y: 190 }] } },
  { c: 'B', q: { text: 'Ce NU are legătură cu povestea din parc?', rostit: 'Ce nu are legătură cu povestea din parc?', var: ['ce am mâncat', 'șapca roșie', 'apa lacului'], corect: 'ce am mâncat', bine: 'Corect! Micul dejun nu are legătură cu întâmplarea.', rau: 'Șapca și lacul fac parte din întâmplare. Ce am mâncat nu are legătură.' } },
  { c: 'C', poza: 'bucuros', t: 'Ieri, în pauză, o vrăbiuță a intrat pe geam în clasă. Deodată, s-a așezat pe globul pământesc! La sfârșit, doamna a deschis larg fereastra și vrăbiuța a zburat afară.', s: { obiecte: [{ k: 'em', e: '🐦🌍', x: 312, y: 160, m: 110 }] } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Ai spus când și unde, ai folosit deodată și ai încheiat frumos. Ce titlu i-ai da? Poate: Musafirul cu aripi.', s: { obiecte: [{ k: 'em', e: '🐦🌍', x: 312, y: 130, m: 100 }, { k: 'tt', w: 'Musafirul cu aripi', box: true, bg: '#fde68a', m: 30, x: 312, y: 280 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestim o întâmplare.', s: { obiecte: [], card: { titlu: '⭐ Povestim întâmplări', randuri: ['Trăită: eu am… Observată: el a…, ea a…', 'Început, mijloc (deodată…), sfârșit.', 'Un titlu potrivit și detalii vii, fără nimic în plus.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O povestire are început, mijloc și sfârșit, un titlu potrivit și detalii legate de întâmplare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce propoziție e dintr-o întâmplare trăită?', null, 'Eu am prins mingea.', ['Dan a prins mingea.', 'Ei au prins mingea.']),
    e('Ce spune începutul unei povestiri?', null, 'când, unde, cine', ['cum s-a terminat', 'titlul cărții']),
    e('Ce cuvânt aduce ceva neașteptat?', null, 'deodată', ['ieri', 'acasă']),
    e('Ce spune sfârșitul povestirii?', null, 'cum s-a terminat', ['unde a fost', 'cine a venit']),
    e('Ce propoziție are mai multe detalii?', null, 'Șapca roșie a plutit.', ['Șapca a zburat.', 'A fost vânt.']),
    e('Ce facem când povestim ceva adevărat?', null, 'nu inventăm', ['adăugăm dragoni', 'schimbăm finalul']),
  ];
}
