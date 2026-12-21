// Educație fizică, clasa a IV-a (varianta Aprofundată): Arbitrajul. De ce are arbitrul o echipă; semnalele auditive și
// vizuale; scorerul (foaia de joc, numărul arătat cu degetele, valoarea coșului, anunțul celui de-al cincilea fault);
// cronometrorul (la baschet oprește ceasul la fluier; la alergare pornește când vede semnalul, pentru că lumina ajunge
// mai repede decât sunetul, și oprește când trunchiul trece linia); tușierul (tușa, stegulețul ridicat și înclinat,
// stegulețul fluturat); starterul (Pe locuri, Gata, semnalul, startul greșit); stegulețul alb și roșu la sărituri și
// aruncări; exersăm semnalele; capcane; aplicăm: un meci de minibaschet arbitrat de elevi. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-arbitrajul-complet', baza: 'cl4-sport-arbitrajul', titlu: 'Arbitrul, scorerul, cronometrorul, tușierul', icon: '🚩', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-arbitrajul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ob = (k, e, l, x, y, m = 70) => ({ k, e, l, x, y, m, cls: 'ingust' });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ECHIPA = [ob('arb', '🧑‍⚖️', 'arbitrul', 156, 90), ob('sc', '📋', 'scorerul', 312, 90), ob('cr', '⏱️', 'cronometrorul', 468, 90), ob('tu', '🚩', 'tușierul', 208, 240), ob('st', '🏁', 'starterul', 416, 240)];
const FELURI = [ob('aud', '🔊', 'auditive: le auzim', 190, 110, 90), ob('viz', '👀', 'vizuale: le vedem', 434, 110, 90), et('a1', 'fluierul · semnalul sonor', 190, 250, '#e0f2fe', 18), et('v1', 'brațele · cartonașele · stegulețele', 434, 250, '#dcfce7', 18)];
const FOAIA = coloanaCuv([['f1', '📋 Foaia de joc'], ['f2', 'Roșii: nr. 4, 5, 7, 8, 9'], ['f3', 'Albaștri: nr. 3, 6, 10, 11, 12'], ['f4', 'puncte · faulturi · întreruperi']], 70, { m: 21, bg: '#fef9c3' }, 66);
const DEGETE = [et('d1', '☝️ 1 punct', 120, 140, '#e0f2fe', 22), et('d2', '✌️ 2 puncte', 312, 140, '#e0f2fe', 22), et('d3', '3 degete: 3 puncte', 504, 140, '#e0f2fe', 20), et('d4', 'aruncare liberă · coș obișnuit · de departe', 312, 250, '#f8fafc', 16)];
const PISTA = [ob('st', '🏁', 'starterul coboară brațul', 130, 130, 80), et('dr', '→ → → → →', 312, 130, '#f8fafc', 24), ob('cr', '⏱️', 'cronometrorul, la sosire', 494, 130, 80)];
const TUSA = coloanaCuv([['t1', '🚩 ridicat: mingea a ieșit'], ['t2', '🚩 înclinat: cine repune mingea'], ['t3', '🚩 fluturat: a văzut un fault']], 100, { m: 22, bg: '#dcfce7' }, 72);
const START = coloanaCuv([['s1', 'Pe locuri!'], ['s2', 'Gata!'], ['s3', 'semnalul: fluier și brațul coboară']], 90, { m: 22, bg: '#fde68a' }, 72);
const STEAGURI = [ob('alb', '🏳️', 'alb: încercare bună', 190, 130, 100), ob('ros', '🚩', 'roșu: încercare greșită', 434, 130, 100)];
const GRESELI = coloanaCuv([['x1', '❌ pornesc ceasul când aud'], ['x2', '❌ notez la echipa greșită'], ['x3', '❌ dau startul când nu toți sunt gata'], ['x4', '❌ fluier fără să arăt semnul'], ['x5', '❌ țin cu prietenii']], 60, { m: 20, bg: '#fee2e2' }, 62);
const ROLURI = coloanaCuv([['r1', '🧑‍⚖️ Ana: arbitru'], ['r2', '📋 Matei: scorer'], ['r3', '⏱️ Ioana: cronometror'], ['r4', '🚩 Radu și Elena: tușieri']], 80, { m: 21, bg: '#e0f2fe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Cunoști deja semnele arbitrului de la fotbal și de la baschet. Azi aflăm cine îl ajută pe arbitru: scorerul, cronometrorul, tușierul și starterul. Află ce face fiecare și cum îți îndeplinești tu acest rol la ora de sport.', s: { obiecte: ECHIPA } },
  { c: 'C', poza: 'gandeste', t: 'De ce are arbitrul nevoie de ajutoare? Nu vede singur tot?' },
  { c: 'B', poza: 'arata', t: 'Terenul e mare și se întâmplă multe deodată. Un singur om nu poate urmări mingea, ține scorul și măsura timpul în același timp. De aceea, într-o competiție lucrează o echipă de arbitraj.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Arbitrul conduce jocul și ia decizia finală. Scorerul ține scorul. Cronometrorul măsoară timpul. Tușierul urmărește linia de margine, iar starterul dă startul la alergări.', s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Toți vorbesc prin semnale. Pe cele auditive le auzim: fluierul și semnalul sonor de la baschet, la sfârșitul unei perioade. Pe cele vizuale le vedem: brațele, cartonașele, stegulețele.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Semnalul sonor de la sfârșitul unei perioade, la baschet, este un semnal...', var: ['auditiv', 'vizual'], corect: 'auditiv', bine: 'Corect! Îl auzim, deci este auditiv.', rau: 'Un semnal sonor se aude, deci este auditiv. Vizuale sunt semnalele pe care le vedem.' } },
  { c: 'B', poza: 'arata', t: 'Scorerul stă la masa oficială și completează foaia de joc. Acolo sunt scrise echipele și numerele jucătorilor. În timpul jocului notează punctele, faulturile fiecărui jucător și minutele de întrerupere.', s: { obiecte: FOAIA } },
  { c: 'B', poza: 'arata', t: 'La baschet, după un fault, arbitrul se întoarce spre masă și arată cu degetele numărul de pe tricoul jucătorului. Când un jucător ajunge la cinci faulturi, scorerul îl anunță pe arbitru, iar jucătorul iese din joc.', s: { obiecte: cu(FOAIA, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot cu degetele, arbitrul arată cât valorează un coș. Un deget: un punct, de la aruncarea liberă. Două degete: două puncte, coșul obișnuit. Trei degete: aruncarea de trei puncte, de departe.', s: { obiecte: DEGETE } },
  { c: 'B', q: { text: 'Arbitrul ridică două degete după un coș. Ce notează scorerul?', var: ['două puncte', 'un punct', 'două faulturi'], corect: 'două puncte', bine: 'Bravo! Două degete după coș înseamnă două puncte.', rau: 'După un coș, degetele arată valoarea lui. Două degete înseamnă două puncte.' } },
  { c: 'B', poza: 'arata', t: 'Cronometrorul, la baschet, oprește ceasul la fiecare fluier al arbitrului și îl pornește din nou când jocul reîncepe. Așa se joacă exact timpul stabilit.', s: { obiecte: [ob('ceas', '⏱️', 'fluier: ceasul se oprește', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'La alergare, cronometrorul stă la sosire. Pornește cronometrul când vede semnalul starterului, nu când îl aude. Îl oprește când trunchiul alergătorului trece linia de sosire. Capul sau brațul întins nu contează.', s: { obiecte: PISTA } },
  { c: 'C', poza: 'gandeste', t: 'De ce nu pornește ceasul când aude fluierul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunetul vine mai încet decât lumina. Brațul care coboară îl vezi imediat, dar fluierul se aude puțin mai târziu. Dacă ar porni ceasul la sunet, timpul măsurat ar ieși mai mic decât cel adevărat.' },
  { c: 'B', q: { text: 'Cronometrorul oprește ceasul când trece linia de sosire...', var: ['trunchiul alergătorului', 'brațul întins', 'vârful pantofului'], corect: 'trunchiul alergătorului', bine: 'Corect! Contează trunchiul, adică pieptul și spatele, nu capul sau brațele.', rau: 'La sosire contează trunchiul alergătorului. Brațul întins sau capul nu se iau în seamă.' } },
  { c: 'B', poza: 'arata', t: 'Tușierul stă lângă tușă, linia de margine. Ridică stegulețul când mingea a ieșit, apoi îl înclină în direcția în care atacă echipa care repune mingea. Dacă a văzut un fault, flutură stegulețul.', s: { obiecte: TUSA } },
  { c: 'B', poza: 'arata', t: 'Starterul spune Pe locuri, iar alergătorii vin la linie. La Gata, stau nemișcați. Apoi dă semnalul: fluieră și coboară brațul în același timp. Dacă cineva pornește înainte de semnal, e start greșit: starterul oprește cursa și o reia.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'La sărituri și la aruncări, arbitrii au două stegulețe. Stegulețul alb arată o încercare bună. Stegulețul roșu arată o încercare greșită, de exemplu când săritorul a călcat peste linia de bătaie.', s: { obiecte: STEAGURI } },
  { c: 'B', q: { text: 'La săritura în lungime, arbitrul ridică stegulețul roșu. Ce înseamnă?', var: ['încercarea e greșită', 'încercarea e bună', 'concursul s-a terminat'], corect: 'încercarea e greșită', bine: 'Corect! Roșu: încercarea nu se măsoară. Alb: încercarea e bună.', rau: 'Stegulețul roșu arată o încercare greșită, de exemplu pentru că s-a călcat linia. Cel alb arată o încercare bună.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să exersăm. Ridică-te și fă semnul pentru două puncte: o mână sus, cu două degete întinse. Acum arată trei degete: o aruncare de trei puncte.', s: { obiecte: DEGETE } },
  { c: 'B', poza: 'arata', t: 'Ești tușier. Mingea iese pe margine. Ultimul a atins-o un jucător roșu, iar echipa albastră atacă spre dreapta ta.', s: { obiecte: [ob('tu', '🚩', 'ești tușier', 312, 150, 110)] } },
  { c: 'B', q: { text: 'Ce faci cu stegulețul?', var: ['îl ridic, apoi îl înclin spre dreapta', 'îl înclin spre stânga', 'îl flutur'], corect: 'îl ridic, apoi îl înclin spre dreapta', bine: 'Bravo! Mingea o repun albaștrii, iar ei atacă spre dreapta.', rau: 'Ultimul a atins-o un roșu, deci repun albaștrii. Ridici stegulețul și îl înclini spre direcția lor de atac, adică spre dreapta.' } },
  { c: 'B', poza: 'arata', t: 'Acum ești starter. Doi colegi vin la linie. Unul încă își leagă șiretul.', s: { obiecte: START } },
  { c: 'C', poza: 'bucuros', t: 'Atunci aștept! Nu spun Gata până nu stau amândoi nemișcați la linie.' },
  { c: 'B', q: { text: 'Ești cronometror la sosire. Ce privești la start?', var: ['brațul starterului', 'publicul', 'ceasul de perete'], corect: 'brațul starterului', bine: 'Corect! Pornești cronometrul când vezi brațul coborând.', rau: 'Cronometrorul privește brațul starterului și pornește ceasul exact când îl vede coborând.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele. Cronometrorul care pornește ceasul la sunet greșește timpul. Scorerul care nu e atent poate nota coșul la echipa greșită.', s: { obiecte: cu(GRESELI, ['x1', 'x2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Starterul nu dă semnalul cât timp un alergător nu e gata. Arbitrul care fluieră fără să arate semnul îi lasă pe toți să ghicească. Și nimeni din echipa de arbitraj nu ține cu prietenii.', s: { obiecte: cu(GRESELI, ['x3', 'x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Arbitrul fluieră, dar nu face niciun semn. Ce problemă apare?', var: ['jucătorii nu știu ce s-a întâmplat', 'jocul devine mai rapid', 'nicio problemă'], corect: 'jucătorii nu știu ce s-a întâmplat', bine: 'Corect! Fluierul oprește jocul, iar semnul explică de ce.', rau: 'Fluierul doar oprește jocul. Semnul le spune tuturor ce s-a întâmplat, de aceea arbitrul îl face mereu.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scorerul greșește scorul?' },
  { c: 'B', poza: 'arata', t: 'Îl anunță imediat pe arbitru, iar arbitrul îl corectează, la prima oprire a jocului. Recunoaștem greșeala cinstit. Un scor corect e mai important decât să nu pară că am greșit.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Să organizăm un meci de minibaschet la ora de sport. Profesorul împarte rolurile: arbitru, scorer, cronometror și doi tușieri. Data viitoare, rolurile se schimbă.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Matei, scorerul, are pe foaie: Roșii, șase puncte, Albaștri, patru puncte. Albaștrii înscriu un coș obișnuit, apoi Roșii reușesc o aruncare liberă.', s: { obiecte: [], creta: ['Roșii 6 – Albaștri 4', 'Albaștri: un coș ✌️', 'Roșii: o aruncare liberă ☝️'], cretaY: 140 } },
  { c: 'B', q: { text: 'Care este acum scorul?', rostit: 'Care este acum scorul?', var: ['Roșii 7 – Albaștri 6', 'Roșii 8 – Albaștri 5', 'Roșii 6 – Albaștri 6'], corect: 'Roșii 7 – Albaștri 6', bine: 'Bravo! Albaștrii primesc două puncte, iar Roșii unul: șapte la șase.', rau: 'Coșul obișnuit valorează două puncte: Albaștri patru plus doi fac șase. Aruncarea liberă valorează un punct: Roșii șase plus unu fac șapte.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, scorerul și cronometrorul îi spun profesorului scorul și timpul jucat. Apoi arbitrul anunță rezultatul, iar echipele își strâng mâna.', s: { creta: [], obiecte: [ob('fin', '🤝', 'echipele își strâng mâna', 312, 160, 110)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce face fiecare om din echipa de arbitraj și semnalele lor.', s: { obiecte: [], card: { titlu: '⭐ Echipa de arbitraj', randuri: ['Arbitrul conduce și ia decizia finală', 'Scorerul: foaia de joc, puncte, faulturi', 'Cronometrorul pornește când vede semnalul', 'Tușierul: stegulețul ridicat, înclinat, fluturat', 'Starterul: Pe locuri, Gata, semnalul', 'Steguleț alb: bun; steguleț roșu: greșit'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Scorerul notează punctele și faulturile, cronometrorul măsoară timpul și pornește când vede semnalul, tușierul semnalizează cu stegulețul, starterul dă startul, iar arbitrul ia decizia finală.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine completează foaia de joc?', null, 'scorerul', ['starterul', 'tușierul']),
    b('Cine spune „Pe locuri! Gata!”?', 'Cine spune Pe locuri, Gata?', 'starterul', ['cronometrorul', 'scorerul']),
    b('Cartonașele și stegulețele sunt semnale...', null, 'vizuale', ['auditive'], 'Le vedem, deci sunt semnale vizuale.'),
    // mediu
    e('La baschet, un deget ridicat după un coș înseamnă...', null, 'un punct', ['trei puncte', 'un fault'], 'Un deget: un punct, de la aruncarea liberă. Două degete: două puncte.'),
    e('Stegulețul alb, la săritura în lungime, arată că încercarea este...', null, 'bună', ['greșită', 'ultima'], 'Alb: încercarea e bună. Roșu: încercarea e greșită.'),
    e('Tușierul flutură stegulețul. Ce a văzut?', null, 'un fault', ['un gol', 'o schimbare de vreme'], 'Ridicat: mingea a ieșit. Fluturat: a văzut un fault.'),
    e('La baschet, la fluierul arbitrului, cronometrorul...', null, 'oprește ceasul', ['lasă ceasul să meargă', 'începe o repriză nouă']),
    // de gândire
    e('De ce pornește cronometrorul ceasul când vede semnalul, nu când îl aude?', null, 'lumina ajunge mai repede decât sunetul', ['fluierul e prea tare', 'așa e mai frumos'], 'Brațul care coboară se vede imediat, sunetul ajunge puțin mai târziu. Timpul ar ieși mai mic decât cel adevărat.'),
    e('Scor: 10 – 8. Echipa a doua înscrie un coș de trei puncte. Scorul devine...', 'Scorul este zece la opt. Echipa a doua înscrie un coș de trei puncte. Cât devine scorul?', '10 – 11', ['13 – 8', '10 – 10'], 'Cele trei puncte se adaugă echipei care a înscris: opt plus trei fac unsprezece.'),
    e('Un alergător pornește înainte de semnal. Ce face starterul?', null, 'oprește cursa și o reia', ['îl lasă să alerge', 'îl declară câștigător'], 'Pornirea înainte de semnal este start greșit. Starterul oprește cursa și o reia.'),
  ];
}
