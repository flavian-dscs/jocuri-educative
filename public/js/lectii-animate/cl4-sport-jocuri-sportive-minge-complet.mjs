// Educație fizică, clasa a IV-a (varianta Aprofundată): minibaschet, minifotbal, minihandbal — jocuri dinamice
// pregătitoare pentru fiecare joc; abaterile de la regulament (greșelile cu mingea și faulturile) și consecințele lor,
// pe trepte: mingea trece la adversari, lovitură sau aruncare liberă, aruncări libere, penalti, aruncarea de la șapte
// metri, avertisment, eliminare; purtarea mingii și mingea ieșită afară la baschet, cele cinci faulturi, faultul tehnic;
// cartonașele și avantajul la fotbal; atingerea mingii cu piciorul, zona și sancțiunile pe trepte la handbal; situații
// de arbitrat; capcane (regulile care se încurcă între sporturi); aplicăm: turneul clasei. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-jocuri-sportive-minge-complet', baza: 'cl4-sport-jocuri-sportive-minge', titlu: 'Minibaschet, minifotbal, minihandbal: regulile și abaterile de la regulament', icon: '🏀', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-jocuri-sportive-minge'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, l, x, y, m, ...(l && l.length > 12 ? { cls: 'ingust' } : {}) });

const SPORTURI = rand([['b', '🏀', 'minibaschet'], ['f', '⚽', 'minifotbal'], ['h', '🤾', 'minihandbal']], 150, { m: 90 });
const ABATERI = [
  et('a1', 'GREȘEALĂ CU MINGEA', 160, 70, '#fde68a', 21),
  et('a2', 'pași, dublu dribling, henț', 160, 140, '#fef9c3', 18),
  et('a3', '→ mingea trece la adversari', 160, 210, '#fef9c3', 18),
  et('b1', 'FAULT: contact interzis', 464, 70, '#fecdd3', 21),
  et('b2', 'împing, țin, lovesc, piedică', 464, 140, '#fee2e2', 18),
  et('b3', '→ pedeapsă mai mare', 464, 210, '#fee2e2', 18),
];
const TREPTE = coloanaCuv([['t1', '1. mingea trece la adversari'], ['t2', '2. lovitură sau aruncare liberă'], ['t3', '3. aruncare spre poartă sau coș, nestingherit'], ['t4', '4. avertisment'], ['t5', '5. eliminare']], 60, { m: 20, bg: '#fef9c3' }, 62);
const PREG = [
  ob('p1', '⛹️', 'baschet: ștafetă cu dribling', 110, 130), ob('p2', '⚽', 'fotbal: Mingea la mijloc', 312, 130), ob('p3', '🤾', 'handbal: Zece pase și aruncare', 514, 130),
  et('p4', 'exersăm o parte a jocului, cu reguli simple', 312, 290, '#e0f2fe', 20),
];
const BASCHET = coloanaCuv([['b1', 'pași, dublu dribling, purtarea mingii'], ['b2', 'mingea afară: o repune adversarul'], ['b3', 'fault: repunere pentru cel faultat'], ['b4', 'fault la aruncare: aruncări libere'], ['b5', 'al 5-lea fault: ies din joc'], ['b6', 'fault tehnic: o aruncare liberă']], 50, { m: 19, bg: '#fde68a' }, 56);
const FOTBAL = coloanaCuv([['f1', 'fault sau henț: lovitură liberă'], ['f2', 'în suprafața proprie: penalti'], ['f3', '🟨 galben: avertisment'], ['f4', '🟥 roșu: eliminare'], ['f5', 'avantaj: jocul continuă']], 60, { m: 20, bg: '#bbf7d0' }, 62);
const HANDBAL = coloanaCuv([['h1', '3 pași, 3 secunde, dublu dribling'], ['h2', 'mingea atinsă cu piciorul, intrarea în zonă'], ['h3', '→ aruncare liberă pentru adversari'], ['h4', 'ocazie clară stricată: 7 metri'], ['h5', 'avertisment, 2 minute, descalificare']], 60, { m: 19, bg: '#fecdd3' }, 62);
const CAPC = coloanaCuv([['x1', '✖ aruncarea liberă: la baschet e un punct, la handbal nu'], ['x2', '✖ pașii: la baschet 2, la handbal 3'], ['x3', '✖ piciorul: la handbal e greșeală'], ['x4', '✖ protestez la arbitru']], 80, { m: 18, bg: '#fee2e2' }, 66);
const TURNEU = coloanaCuv([['u1', 'regulile, citite înainte de meci'], ['u2', 'arbitrul: un coleg, prin rotație'], ['u3', 'după meci: strângem mâna'], ['u4', 'acasă: urmăresc un meci și explic']], 90, { m: 20, bg: '#e0f2fe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja atacul și apărarea, pașii, dublul dribling, hențul și zona portarului. Azi învățăm ce se întâmplă după fiecare abatere de la regulament, la minibaschet, minifotbal și minihandbal, și cum aplicăm regulile în întreceri.', s: { obiecte: SPORTURI } },
  { c: 'C', poza: 'gandeste', t: 'Dacă știu regulile, de ce mai trebuie să știu și pedepsele?' },
  { c: 'B', poza: 'arata', t: 'Pentru că fiecare abatere costă ceva: mingea, un punct sau chiar un jucător. Cine știe consecințele joacă atent și nu-și pune echipa în pericol. Și înțelege de ce a fluierat arbitrul.' },
  { c: 'B', poza: 'arata', t: 'Înainte de joc ne încălzim, venim în echipament sport și ne scoatem brățările și ceasurile. Pe teren jucăm cu mingea, nu cu adversarul.', s: { obiecte: [ob('inc', '🤸', 'încălzire', 200, 160, 90), ob('mana', '🤝', 'joc curat', 430, 160, 90)] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Abaterile sunt de două feluri. Greșelile cu mingea, ca pașii, dublul dribling sau hențul: mingea trece la adversari. Faulturile, adică un contact interzis: împingem, ținem, lovim sau punem piedică. Faultul are o pedeapsă mai mare.', s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Consecințele cresc pe trepte, după cât de gravă e abaterea: mingea trece la adversari, apoi lovitură sau aruncare liberă, apoi o aruncare spre poartă sau spre coș, fără apărători. Pentru abateri repetate sau grave: avertisment și eliminare.', s: { obiecte: TREPTE } },
  { c: 'B', q: { text: 'Un jucător face dublu dribling. Ce fel de abatere este?', var: ['greșeală cu mingea', 'fault', 'nu e abatere'], corect: 'greșeală cu mingea', bine: 'Corect! Nu a atins adversarul, a greșit cu mingea. Mingea trece la adversari.', rau: 'Dublul dribling e o greșeală cu mingea, fără contact cu adversarul. Faultul înseamnă contact interzis.' }, s: { obiecte: lum(ABATERI, ['a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Fiecare joc are jocuri dinamice pregătitoare. Pentru baschet, ștafeta cu dribling printre jaloane. Pentru fotbal, Mingea la mijloc: pasăm în cerc, iar colegul din mijloc încearcă să prindă mingea. Pentru handbal, zece pase la rând, apoi aruncare la poartă.', s: { obiecte: PREG } },
  { c: 'B', poza: 'arata', t: 'La minibaschet, greșeli cu mingea sunt pașii, dublul dribling și purtarea mingii, când palma ajunge sub minge și o ține. Dacă mingea iese din teren, o repune echipa care nu a atins-o ultima.', s: { obiecte: lum(BASCHET, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'După un fault, echipa faultată primește mingea. Dacă jucătorul arunca la coș și mingea nu a intrat, primește două aruncări libere. Dacă a intrat, coșul se punctează și mai primește o aruncare liberă.', s: { obiecte: lum(BASCHET, ['b3', 'b4']) } },
  { c: 'B', q: { text: 'Ești faultat la aruncare, dar mingea intră în coș. Ce urmează?', var: ['coșul contează și primesc o aruncare liberă', 'coșul nu contează', 'primesc trei aruncări libere'], corect: 'coșul contează și primesc o aruncare liberă', bine: 'Bravo! Coșul rămâne, iar faultul îți mai aduce o aruncare liberă.', rau: 'Coșul reușit se punctează, iar pentru fault mai primești o aruncare liberă.' }, s: { obiecte: lum(BASCHET, 'b4') } },
  { c: 'B', poza: 'arata', t: 'Un jucător care a adunat cinci faulturi iese din joc, iar în locul lui intră un coleg. Pentru comportament nesportiv, ca protestele sau vorbele urâte, arbitrul dă fault tehnic, iar adversarii primesc o aruncare liberă.', s: { obiecte: lum(BASCHET, ['b5', 'b6']) } },
  { c: 'B', poza: 'arata', t: 'La minifotbal, faultul sau hențul aduc lovitură liberă pentru adversari, din locul abaterii. Dacă abaterea are loc în propria suprafață de pedeapsă, adversarii primesc penalti.', s: { obiecte: lum(FOTBAL, ['f1', 'f2']) } },
  { c: 'B', poza: 'arata', t: 'Pentru un fault mai grav sau pentru proteste, arbitrul arată cartonașul galben, un avertisment. Cartonașul roșu înseamnă eliminare, iar două galbene fac un roșu. Iar dacă echipa faultată are o ocazie bună, arbitrul aplică avantajul și lasă jocul să continue.', s: { obiecte: lum(FOTBAL, ['f3', 'f4', 'f5']) } },
  { c: 'B', q: { text: 'Ai fost faultat, dar colegul tău a preluat mingea și pleacă spre poartă. Ce face arbitrul?', var: ['aplică avantajul', 'oprește imediat jocul', 'dă aut'], corect: 'aplică avantajul', bine: 'Corect! Oprirea jocului ar strica ocazia echipei tale.', rau: 'Când echipa faultată are o ocazie bună, arbitrul aplică avantajul și lasă jocul să continue.' }, s: { obiecte: lum(FOTBAL, 'f5') } },
  { c: 'B', poza: 'arata', t: 'La minihandbal, greșeli sunt: mai mult de trei pași sau de trei secunde cu mingea în mână, dublul dribling, atingerea mingii cu piciorul și intrarea în zonă. Doar portarul poate apăra cu piciorul, în zona lui. Pentru fiecare greșeală, adversarii primesc o aruncare liberă.', s: { obiecte: lum(HANDBAL, ['h1', 'h2', 'h3']) } },
  { c: 'B', poza: 'arata', t: 'Un fault care strică o ocazie clară de gol aduce aruncarea de la șapte metri. Faulturile se pedepsesc pe trepte: avertisment, apoi eliminare pentru două minute, cu echipa în inferioritate, iar pentru abateri grave, descalificare.', s: { obiecte: lum(HANDBAL, ['h4', 'h5']) } },
  { c: 'B', q: { text: 'La handbal, cum joacă echipa unui jucător eliminat pentru două minute?', var: ['cu un jucător mai puțin', 'cu un jucător în plus', 'nu mai joacă'], corect: 'cu un jucător mai puțin', bine: 'Bravo! Echipa e în inferioritate cât timp jucătorul stă pe bancă.', rau: 'Cât timp jucătorul e eliminat, echipa lui joacă cu un jucător mai puțin.' }, s: { obiecte: lum(HANDBAL, 'h5') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ești tu arbitrul. La minibaschet, un jucător driblează, se oprește, ține mingea cu ambele mâini, apoi pornește din nou în dribling. Ce fluieri?', s: { obiecte: [ob('j', '⛹️', 'driblează, se oprește, driblează', 312, 160, 100)], creta: ['ești arbitru: minibaschet'], cretaY: 40 } },
  { c: 'C', poza: 'bucuros', t: 'Dublu dribling! Mingea trece la cealaltă echipă.' },
  { c: 'B', poza: 'arata', t: 'Exact. Altă situație, la minifotbal: un apărător îl împinge din spate pe atacant, la mijlocul terenului. Atacantul cade și pierde mingea.', s: { obiecte: [ob('a', '🛡️', 'apărătorul', 220, 160, 90), ob('t', '⚽', 'atacantul', 420, 160, 90)], creta: ['ești arbitru: minifotbal'] } },
  { c: 'B', q: { text: 'Ce decizie iei?', var: ['lovitură liberă pentru atacanți', 'penalti', 'aut'], corect: 'lovitură liberă pentru atacanți', bine: 'Corect! Faultul e la mijlocul terenului, deci lovitură liberă. Pentru o împingere dură poți da și cartonaș galben.', rau: 'Faultul a fost la mijlocul terenului, nu în suprafața de pedeapsă, deci se dă lovitură liberă.' } },
  { c: 'B', poza: 'arata', t: 'Ultima situație, la minihandbal: un atacant aleargă singur spre poartă, iar un apărător îl ține de braț ca să-l oprească.', s: { obiecte: [ob('t', '🤾', 'atacant singur', 220, 160, 90), ob('p', '🥅', 'poarta', 430, 160, 90)], creta: ['ești arbitru: minihandbal'] } },
  { c: 'B', q: { text: 'Ce primește echipa atacantului?', var: ['aruncarea de la șapte metri', 'un corner', 'nimic'], corect: 'aruncarea de la șapte metri', bine: 'Bravo! Faultul a stricat o ocazie clară de gol.', rau: 'Ținerea a stricat o ocazie clară de gol, așa că se dă aruncarea de la șapte metri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele vin din faptul că jocurile seamănă. La baschet, aruncarea liberă e o aruncare la coș care valorează un punct. La handbal, aruncarea liberă doar repune mingea în joc, din locul greșelii.', s: { obiecte: lum(CAPC, 'x1'), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cu mingea în mână: la baschet, cel mult doi pași, iar la handbal cel mult trei. Piciorul: la fotbal e unealta jocului, la handbal atingerea cu piciorul e greșeală. Hențul există doar la fotbal.', s: { obiecte: lum(CAPC, ['x2', 'x3']) } },
  { c: 'B', q: { text: 'La handbal, ai primit o aruncare liberă. Ce înseamnă?', var: ['repun mingea din locul greșelii', 'am primit un punct', 'arunc singur la poartă'], corect: 'repun mingea din locul greșelii', bine: 'Corect! La handbal, aruncarea liberă doar repune mingea în joc.', rau: 'La handbal, aruncarea liberă repune mingea în joc. Aruncarea care valorează un punct e la baschet.' }, s: { obiecte: lum(CAPC, 'x1') } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană: protestul. Cine se ceartă cu arbitrul poate primi avertisment sau fault tehnic. Așa o greșeală mică devine o pedeapsă mare pentru toată echipa.', s: { obiecte: lum(CAPC, 'x4') } },
  { c: 'B', q: { text: 'Arbitrul a fluierat pași, dar tu crezi că nu ai greșit. Ce faci?', var: ['accept decizia și joc mai departe', 'protestez tare', 'arunc mingea departe'], corect: 'accept decizia și joc mai departe', bine: 'Bravo! Asta înseamnă fair-play, și îți ferești echipa de pedepse.', rau: 'Decizia arbitrului se acceptă. Protestul poate aduce avertisment sau fault tehnic.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Clasa organizează un turneu de minihandbal. Înainte de meci citim regulile împreună. Arbitrul e un coleg, iar rolul trece pe rând la fiecare.', s: { obiecte: TURNEU } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă echipa mea pierde?' },
  { c: 'B', poza: 'arata', t: 'Felicităm adversarii și strângem mâna. Apoi ne gândim ce abateri ne-au costat mingea sau goluri și le evităm data viitoare.', s: { obiecte: lum(TURNEU, 'u3') } },
  { c: 'B', q: { text: 'În turneu, un coleg care a primit deja avertisment la handbal face din nou un fault. Ce poate urma?', var: ['eliminare pentru două minute', 'un punct pentru echipă', 'nimic'], corect: 'eliminare pentru două minute', bine: 'Corect! Pedepsele cresc pe trepte, iar echipa rămâne cu un jucător mai puțin.', rau: 'La handbal, după avertisment urmează eliminarea pentru două minute.' } },
  { c: 'B', poza: 'bucuros', t: 'Acasă, urmărește un meci împreună cu familia. De fiecare dată când arbitrul fluieră, spune ce abatere a văzut și ce consecință urmează.', s: { obiecte: lum(TURNEU, 'u4') } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte abaterile și consecințele lor.', s: { obiecte: [], card: { titlu: '⭐ Reguli și abateri', randuri: ['Greșeala cu mingea: mingea trece la adversari', 'Faultul: contact interzis, pedeapsă mai mare', 'Baschet: aruncări libere; după 5 faulturi ies', 'Fotbal: penalti în suprafața proprie; galben, roșu', 'Handbal: aruncare liberă, 7 metri, 2 minute', 'Accept decizia arbitrului'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Greșeala cu mingea dă mingea adversarilor. Faultul aduce aruncări libere la baschet, lovitură liberă sau penalti la fotbal, aruncare liberă sau de la șapte metri la handbal. Pedepsele pentru abateri repetate cresc pe trepte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ținerea adversarului de tricou este...', null, 'fault', ['greșeală cu mingea', 'pasă'], 'Ținerea e contact interzis, deci fault.'),
    b('Cartonașul galben înseamnă...', null, 'avertisment', ['eliminare', 'gol'], 'Galbenul avertizează, roșul elimină.'),
    b('Mingea iese din teren la baschet. O repune...', null, 'echipa care nu a atins-o ultima', ['echipa care a atins-o ultima', 'arbitrul'], 'Mingea trece la cei care nu au atins-o ultimii.'),
    // mediu
    e('🏀 Faultat la aruncare, mingea nu intră. Primești...', 'La baschet, ești faultat la aruncare, iar mingea nu intră. Ce primești?', 'două aruncări libere', ['o aruncare liberă', 'un corner'], 'Dacă mingea nu a intrat, primești două aruncări libere.'),
    e('Palma ajunge sub minge și o ține în timpul driblingului. Este...', null, 'purtarea mingii', ['pasă', 'fault'], 'Purtarea mingii e o greșeală cu mingea.'),
    e('Faultul în propria suprafață de pedeapsă, la fotbal, aduce...', null, 'penalti', ['aut', 'corner'], 'În suprafața proprie, faultul înseamnă penalti.'),
    e('La handbal, cine poate apăra cu piciorul, în zona lui?', null, 'portarul', ['orice jucător', 'căpitanul'], 'Doar portarul, în zona lui.'),
    e('Două cartonașe galbene, la fotbal, fac...', null, 'un cartonaș roșu', ['un gol', 'un penalti'], 'Al doilea galben aduce eliminarea.'),
    // de gândire
    e('La handbal, aruncarea liberă înseamnă...', null, 'repunerea mingii în joc', ['un punct', 'o aruncare de la șapte metri'], 'La handbal, aruncarea liberă doar repune mingea. La baschet e o aruncare la coș.'),
    e('Atacantul e singur spre poartă, la handbal, și e ținut de braț. Urmează...', null, 'aruncarea de la șapte metri', ['aut', 'nimic'], 'Faultul a stricat o ocazie clară de gol.'),
    e('Faultat, dar colegul pleacă singur spre poartă. Arbitrul...', null, 'aplică avantajul', ['oprește jocul', 'dă penalti'], 'Avantajul lasă jocul să continue în favoarea echipei faultate.'),
  ];
}
