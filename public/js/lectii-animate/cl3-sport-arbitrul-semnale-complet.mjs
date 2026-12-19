// Educație fizică, clasa a III-a (varianta Completă): Arbitrul și semnalele lui – de ce semnalizează arbitrul; semnalele
// auditive (fluierul, semnalul sonor de la baschet) și vizuale (brațele, cartonașele, stegulețul); când fluieră arbitrul
// la fotbal; echipa de arbitri și decizia finală; lovitura liberă directă și indirectă (cu golul din indirectă),
// lovitura de colț, lovitura de poartă, penaltiul; al doilea cartonaș galben; la baschet: fault (pumnul) față de violare
// (palma deschisă), pași, schimbarea, aruncarea de trei puncte, cele cinci faulturi; jocurile Oglinda și Comanda
// inversă; capcane (jocul după fluier, simularea, cearta); recunoaștem singuri greșeala; aplicăm: reguli simplificate
// pentru clasă și două situații de joc. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-arbitrul-semnale-complet', baza: 'cl3-sport-arbitrul-semnale', titlu: 'Arbitrul și semnalele lui', icon: '🟨', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-semnalele-arbitrului'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ARB = { k: 'arb', e: '🧑‍⚖️', x: 312, y: 160, m: 120, l: 'arbitrul' };
const FELURI = rand([['aud', '🔊', 'auditive: le auzim'], ['viz', '👀', 'vizuale: le vedem']], 160, { m: 100 });
const FOTBAL = coloanaCuv([['f1', 'Brațul arată direcția: lovitură directă'], ['f2', 'Brațul drept în sus: lovitură indirectă'], ['f3', 'Spre steagul de colț: lovitură de colț'], ['f4', 'Spre careul mic: lovitură de poartă'], ['f5', 'Spre punctul de pedeapsă: penalti']], 70, { m: 20, bg: '#dcfce7' }, 64);
const CARTONASE = rand([['g1', '🟨', 'avertisment'], ['g2', '🟨', 'al doilea galben'], ['r', '🟥', 'eliminare']], 160, { m: 90 });
const BASCHET = coloanaCuv([['b1', 'Pumnul strâns, ridicat: fault'], ['b2', 'Palma deschisă, ridicată: violare'], ['b3', 'Pumnii se rotesc: pași'], ['b4', 'Antebrațele încrucișate: schimbare'], ['b5', 'Trei degete ridicate: aruncare de 3 puncte']], 70, { m: 20, bg: '#ffedd5' }, 64);
const PERECHE = [{ k: 'p1', e: '🧍', m: 90, x: 200, y: 170, l: 'face semnul' }, { k: 'og', e: '🪞', m: 60, x: 312, y: 170 }, { k: 'p2', e: '🧍', m: 90, x: 424, y: 170, l: 'copiază în oglindă' }];
const INVERS = coloanaCuv([['i1', 'Sus! → ghemuit'], ['i2', 'Un pas înainte! → un pas înapoi'], ['i3', 'Brațele jos! → brațele sus']], 110, { m: 24, bg: '#e0f2fe' }, 80);
const GRESELI = coloanaCuv([['x1', '❌ jucăm și după fluier'], ['x2', '❌ confundăm pumnul cu palma'], ['x3', '❌ ne certăm cu arbitrul'], ['x4', '❌ ne prefacem că am fost faultați']], 80, { m: 22, bg: '#fee2e2' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Cunoști deja câteva semne ale arbitrului: avantajul, cartonașele, faultul și pașii de la baschet. Azi învățăm să deosebim semnalele auditive de cele vizuale, mai multe semne oficiale și cum ne purtăm când arbitrul ne arată o greșeală.', s: { obiecte: [ARB] } },
  { c: 'C', poza: 'gandeste', t: 'De ce face arbitrul semne, dacă poate să strige?' },
  { c: 'B', poza: 'arata', t: 'Pe teren e zgomot, iar jucătorii sunt departe unii de alții. Fluierul se aude peste tot, iar un semn se vede de departe. Semnele oficiale sunt aceleași în toate țările, așa că le înțeleg toți jucătorii și spectatorii.', s: { obiecte: [{ ...ARB, x: 200 }, { k: 'lume', e: '🌍', m: 100, x: 430, y: 160, l: 'aceleași semne peste tot' }] } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Semnalele arbitrului sunt de două feluri. Pe cele auditive le auzim: fluierul și, la baschet, semnalul sonor care anunță sfârșitul unei perioade. Pe cele vizuale le vedem: brațele, cartonașele și stegulețul.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Cartonașul galben este un semnal...', var: ['vizual', 'auditiv'], corect: 'vizual', bine: 'Corect! Cartonașul îl vedem, deci este un semnal vizual.', rau: 'Cartonașul nu se aude, se vede. Este un semnal vizual, ca semnele făcute cu brațele.' } },
  { c: 'B', poza: 'arata', t: 'La fotbal, arbitrul fluieră la începutul fiecărei reprize și după fiecare gol, când jocul pornește din nou. Fluieră scurt și hotărât când oprește jocul pentru o greșeală. La sfârșitul reprizei, fluierul este de obicei lung.', s: { obiecte: [], creta: ['fluier la început și după gol', 'fluier scurt: oprim pentru o greșeală', 'fluier lung: sfârșitul reprizei'], cretaY: 140 } },
  { c: 'B', poza: 'arata', t: 'Un meci de fotbal îl conduce o echipă de arbitri: arbitrul principal, pe teren, și doi arbitri asistenți, pe margine, cu stegulețe. Asistentul ridică stegulețul când mingea iese din teren și îl înclină ca să arate ce echipă execută aruncarea de la margine. Decizia finală o ia arbitrul principal.', s: { obiecte: rand([['pr', '🧑‍⚖️', 'arbitrul principal'], ['as', '🚩', 'arbitrii asistenți']], 160, { m: 100 }), creta: [] } },
  { c: 'B', q: { text: 'Cine ia decizia finală într-un meci de fotbal?', var: ['arbitrul principal', 'arbitrul asistent', 'căpitanul'], corect: 'arbitrul principal', bine: 'Corect! Asistenții îl ajută cu stegulețul, dar decizia o ia arbitrul principal.', rau: 'Arbitrii asistenți semnalizează cu stegulețul, dar decizia finală o ia arbitrul principal.' } },
  { c: 'B', poza: 'arata', t: 'Lovitura liberă directă: brațul întins arată direcția în care se execută lovitura, iar din ea se poate marca direct. Lovitura liberă indirectă: brațul drept în sus, ținut ridicat până când mingea, după lovitură, atinge alt jucător.', s: { obiecte: cu(FOTBAL, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul ține brațul drept în sus. Mingea șutată intră direct în poartă, fără să atingă pe nimeni. Golul este valabil?', var: ['nu este valabil', 'este valabil'], corect: 'nu este valabil', bine: 'Corect! La lovitura liberă indirectă, mingea trebuie să atingă și alt jucător. Dacă intră direct în poarta adversă, se dă lovitură de poartă.', rau: 'Brațul sus arată lovitură indirectă. Golul este valabil doar dacă mingea a atins și alt jucător, deci acum nu este valabil.' } },
  { c: 'B', poza: 'arata', t: 'Lovitura de colț: arbitrul arată cu brațul spre steagul de colț. Lovitura de poartă: arată spre careul mic, adică suprafața porții. Penaltiul: arată spre punctul de pedeapsă din careu.', s: { obiecte: cu(FOTBAL, ['f3', 'f4', 'f5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cartonașul galben este un avertisment. Al doilea cartonaș galben în același meci aduce cartonașul roșu, adică eliminarea. Echipa jucătorului eliminat continuă jocul cu un jucător mai puțin.', s: { obiecte: CARTONASE } },
  { c: 'B', q: { text: 'Un jucător primește al doilea cartonaș galben în același meci. Ce urmează?', var: ['eliminarea', 'un nou avertisment', 'un penalti'], corect: 'eliminarea', bine: 'Corect! Două cartonașe galbene înseamnă cartonaș roșu, iar echipa rămâne cu un jucător mai puțin.', rau: 'Al doilea cartonaș galben aduce cartonașul roșu, adică eliminarea din joc.' } },
  { c: 'B', poza: 'arata', t: 'La baschet, pumnul strâns ridicat arată un fault, adică un contact nepermis cu adversarul. Palma deschisă ridicată oprește jocul pentru o violare: o greșeală fără contact, ca pașii sau mingea ieșită afară.', s: { obiecte: cu(BASCHET, ['b1', 'b2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pumnii rotiți unul în jurul celuilalt arată pași. Antebrațele încrucișate anunță o schimbare de jucători. Trei degete ridicate arată o aruncare de la trei puncte, iar dacă mingea intră, arbitrul ridică ambele brațe, cu câte trei degete.', s: { obiecte: cu(BASCHET, ['b3', 'b4', 'b5'], { lumina: true }) } },
  { c: 'B', q: { text: 'La baschet, arbitrul ridică palma deschisă. Ce fel de greșeală a oprit jocul?', var: ['o violare', 'un fault', 'o schimbare'], corect: 'o violare', bine: 'Bravo! Palma deschisă arată o violare, o greșeală fără contact. Pentru fault, arbitrul ridică pumnul strâns.', rau: 'Pumnul strâns arată fault. Palma deschisă arată o violare, adică o greșeală fără contact, ca pașii.' } },
  { c: 'B', poza: 'arata', t: 'Și la baschet faulturile se numără. Un jucător care a făcut cinci faulturi iese din joc, iar în locul lui intră un coechipier. Așa, regulile îi ocrotesc pe toți jucătorii.', s: { obiecte: [{ k: 'cinci', e: '🖐️', m: 100, x: 312, y: 160, l: 'cinci faulturi: iese din joc' }] } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să urmărim arbitrul, avem nevoie de atenție. Două jocuri ne antrenează: Oglinda și Comanda inversă. La Oglinda stați în perechi, față în față: unul face semne de arbitru, iar celălalt le copiază ca în oglindă.', s: { obiecte: PERECHE } },
  { c: 'B', poza: 'arata', t: 'La Comanda inversă, profesorul spune o comandă, iar voi faceți opusul. La comanda Sus vă ghemuiți, iar la comanda Un pas înainte faceți un pas înapoi. Cine nu ascultă cu atenție greșește repede.', s: { obiecte: INVERS } },
  { c: 'B', poza: 'arata', t: 'Hai să încercăm Comanda inversă. Comanda este: Ghemuit! Ce faci tu?', s: { obiecte: [et('cmd', 'Ghemuit!', 312, 160, '#fde68a', 40)] } },
  { c: 'C', poza: 'bucuros', t: 'Mă ridic în picioare, în poziția stând!' },
  { c: 'B', poza: 'arata', t: 'Exact! Acum jucăm Oglinda. Eu stau în fața ta și ridic brațul drept sus, semnul loviturii libere indirecte.', s: { obiecte: PERECHE } },
  { c: 'B', q: { text: 'Ce braț ridici tu, ca imaginea mea în oglindă?', var: ['brațul stâng', 'brațul drept'], corect: 'brațul stâng', bine: 'Corect! În oglindă, dreapta mea se vede în partea ta stângă. De aceea ridici brațul stâng.', rau: 'Când stăm față în față, dreapta mea e în partea ta stângă. Ca în oglindă, ridici brațul stâng.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Unii continuă să joace după fluier, iar alții confundă pumnul cu palma deschisă de la baschet. Când arbitrul fluieră, ne oprim imediat și lăsăm mingea.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Altă capcană: ne certăm cu arbitrul sau ne prefacem că am fost faultați, ca să-l păcălim. La fotbal, prefăcătoria se numește simulare și se pedepsește cu cartonaș galben. Nu e fair-play.', s: { obiecte: cu(GRESELI, ['x3', 'x4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul fluieră, iar tu ai mingea la picior. Ce faci?', var: ['mă opresc imediat', 'mai șutez o dată', 'fug cu mingea'], corect: 'mă opresc imediat', bine: 'Corect! La fluier jocul s-a oprit, așa că ne oprim și așteptăm semnul arbitrului.', rau: 'Fluierul oprește jocul. Un șut după fluier nu contează și poate aduce un avertisment.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă eu am făcut o greșeală, dar arbitrul n-a văzut?' },
  { c: 'B', poza: 'arata', t: 'Atunci arăți fair-play și recunoști {singur} greșeala: spui profesorului sau dai mingea adversarilor. Iar când vezi greșeala unui coleg, o spui calm, fără să-l jignești.', s: { obiecte: [{ k: 'fp', e: '🤝', m: 110, x: 312, y: 160, l: 'fair-play' }] } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport, fiecare poate fi arbitru. Profesorul stabilește reguli simplificate pentru clasă, de exemplu fără ofsaid la minifotbal. La lovitura liberă, adversarii stau la câțiva pași de minge. În fotbalul mare, distanța este de nouă metri și cincisprezece centimetri.', s: { obiecte: [{ ...ARB, l: 'arbitrul de azi' }] } },
  { c: 'B', poza: 'arata', t: 'Prima situație, la minifotbal. Un jucător e faultat, dar coechipierul lui primește mingea și pornește singur spre poartă. Arbitrul nu oprește jocul.', s: { obiecte: [{ k: 'sit', e: '⚽', m: 110, x: 312, y: 160, l: 'situația unu' }] } },
  { c: 'B', q: { text: 'Ce semnal face arbitrul în această situație?', var: ['avantaj', 'lovitură de colț', 'cartonaș roșu'], corect: 'avantaj', bine: 'Corect! Ambele brațe întinse înainte: avantaj. Dacă ar fi oprit jocul, ar fi pedepsit chiar echipa faultată.', rau: 'Echipa faultată are o ocazie bună, așa că arbitrul lasă jocul să continue și arată avantajul, cu ambele brațe întinse înainte.' } },
  { c: 'B', poza: 'arata', t: 'A doua situație, la minibaschet. Un jucător pornește cu mingea în mâini și face mai mulți pași fără să o dribleze. Arbitrul fluieră scurt.', s: { obiecte: [{ k: 'sit', e: '🏀', m: 110, x: 312, y: 160, l: 'situația doi' }] } },
  { c: 'B', q: { text: 'Ce semn face arbitrul?', var: ['pumnii rotiți', 'pumnul ridicat', 'mâinile în T'], corect: 'pumnii rotiți', bine: 'Corect! Pumnii rotiți arată pași. Este o violare, așa că mingea trece la adversari.', rau: 'Pașii se arată rotind pumnii unul în jurul celuilalt. Este o violare, iar mingea trece la echipa adversă.' } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte felurile de semnale, semnele noi și cum ne purtăm cu arbitrul.', s: { obiecte: [], card: { titlu: '⭐ Arbitrul și semnalele', randuri: ['Auditive: fluierul; vizuale: brațele, cartonașele, stegulețul', 'Brațul drept în sus: lovitură liberă indirectă', 'Două cartonașe galbene aduc cartonașul roșu', 'Baschet: pumnul arată fault, palma deschisă arată violare', 'La fluier ne oprim și recunoaștem greșeala, fără ceartă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fluierul este un semnal auditiv, brațele și cartonașele sunt semnale vizuale. La fotbal, brațul drept în sus arată lovitura indirectă. La baschet, pumnul ridicat arată fault, iar palma deschisă arată violare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Fluierul arbitrului este un semnal...', null, 'auditiv', ['vizual']),
    b('La fotbal, ambele brațe întinse înainte arată...', null, 'avantaj', ['penalti', 'lovitură de colț'], 'Ambele brațe întinse înainte înseamnă avantaj: jocul continuă.'),
    b('Arbitrul arată spre steagul de colț. Se execută...', null, 'lovitura de colț', ['lovitura de poartă', 'penaltiul'], 'Spre steagul de colț: lovitură de colț. Spre careul mic: lovitură de poartă.'),
    // mediu
    e('Al doilea cartonaș galben în același meci aduce...', null, 'cartonașul roșu', ['un gol', 'o pauză'], 'Două cartonașe galbene în același meci înseamnă cartonaș roșu, adică eliminare.'),
    e('La baschet, palma deschisă ridicată oprește jocul pentru o...', null, 'violare', ['schimbare', 'pauză lungă']),
    e('La baschet, antebrațele încrucișate arată...', null, 'o schimbare de jucători', ['un fault', 'un coș de trei'], 'Antebrațele încrucișate anunță o schimbare de jucători.'),
    // de gândire
    e('Lovitură liberă indirectă: mingea intră direct în poartă, fără să atingă pe nimeni. Golul...', null, 'nu este valabil', ['este valabil'], 'La lovitura indirectă, mingea trebuie să atingă și alt jucător înainte să intre în poartă.'),
    e('La jocul Oglinda, colegul din fața ta ridică brațul drept. Tu ridici...', null, 'brațul stâng', ['brațul drept'], 'Față în față, dreapta colegului e în partea ta stângă. Ca în oglindă, ridici brațul stâng.'),
  ];
}
