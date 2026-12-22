// Opțional „Comunicare relațională”, clasa a IV-a: Personalitatea – fereastra Johari (eul din cele 4 perspective:
// zona deschisă, ascunsă, oarbă, necunoscută; cum se mărește zona deschisă). Profesor: Inimi.
import { cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-fereastra-johari', titlu: 'Fereastra Johari: eu din patru perspective', icon: '🪟', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-fereastra-johari'] };
export const CAPITOLE = ['Pornim', 'Cele patru ochiuri', 'Fereastra se mărește', 'Exersăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const FEREASTRA = [
  et('deschis', '🌞 DESCHIS', 170, 85, '#fde68a', 26), et('deschis2', 'știu eu, știu și alții', 170, 140, '#ffffff', 17),
  et('orb', '🙈 ORB', 454, 85, '#fecdd3', 26), et('orb2', 'nu știu eu, știu alții', 454, 140, '#ffffff', 17),
  et('ascuns', '🔒 ASCUNS', 170, 235, '#bfdbfe', 26), et('ascuns2', 'știu eu, nu știu alții', 170, 290, '#ffffff', 17),
  et('necun', '❓ NECUNOSCUT', 454, 235, '#e5e7eb', 26), et('necun2', 'nu știm nici eu, nici alții', 454, 290, '#ffffff', 17),
];
const zona = (k) => cu(FEREASTRA, [k, `${k}2`], { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Cine te cunoaște cel mai bine? Tu sau ceilalți? Azi aflăm că fiecare vede o parte. Ne uităm la noi printr-o fereastră cu patru ochiuri.', s: { obiecte: [{ k: 'f', e: '🪟', x: 312, y: 150, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'O fereastră? Ce fel de fereastră?' },
  { c: 'B', poza: 'arata', t: 'Se numește fereastra Johari. Numele vine de la cei doi psihologi care au creat-o, Joe și Harry. Fereastra arată ce știu eu despre mine și ce știu alții despre mine.' },
  { c: 'B', poza: 'arata', t: 'Fereastra are patru ochiuri, adică patru zone: deschisă, oarbă, ascunsă și necunoscută. Le luăm pe rând.', s: { obiecte: FEREASTRA } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul ochi este zona deschisă: ce știu eu despre mine și știu și ceilalți. De exemplu, că îmi place fotbalul sau că am părul creț.', s: { obiecte: zona('deschis') } },
  { c: 'B', poza: 'arata', t: 'Al doilea este zona ascunsă: ce știu eu, dar ceilalți nu știu. Poate că mi-e teamă de întuneric sau că scriu poezii pe ascuns. Eu aleg cu cine împart aceste lucruri.', s: { obiecte: zona('ascuns') } },
  { c: 'B', q: { text: 'Mihai scrie poezii, dar nu a spus nimănui. În ce zonă este acest lucru?', var: ['zona ascunsă', 'zona deschisă', 'zona oarbă'], corect: 'zona ascunsă', bine: 'Corect! Știe doar Mihai, deci e în zona ascunsă.', rau: 'Mihai știe, dar ceilalți nu. Asta e zona ascunsă.' }, s: { obiecte: FEREASTRA } },
  { c: 'B', poza: 'arata', t: 'Al treilea este zona oarbă: ce văd ceilalți la mine, dar eu nu observ. De exemplu, că vorbesc foarte repede când am emoții sau că îi fac pe alții să râdă.', s: { obiecte: zona('orb') } },
  { c: 'C', poza: 'gandeste', t: 'Cum pot afla ce e în zona mea oarbă, dacă eu nu văd?' },
  { c: 'B', poza: 'arata', t: 'Prin feedback! Îi întrebi pe cei în care ai încredere: Ce ai observat la mine? Ei îți pot spune lucruri pe care nu le știai.', s: { obiecte: zona('orb') } },
  { c: 'B', poza: 'arata', t: 'Al patrulea este zona necunoscută: ce nu știu nici eu, nici ceilalți. Poate un talent pe care nu l-ai descoperit încă, pentru că n-ai încercat niciodată șahul, olăritul sau teatrul.', s: { obiecte: zona('necun') } },
  { c: 'B', q: { text: 'Colegii au observat că explici foarte bine, dar tu nu știai. În ce zonă era acest lucru?', var: ['zona oarbă', 'zona ascunsă', 'zona necunoscută'], corect: 'zona oarbă', bine: 'Bravo! Alții vedeau, tu nu. Asta e zona oarbă.', rau: 'Ceilalți știau, iar tu nu. Asta înseamnă zona oarbă.' }, s: { obiecte: FEREASTRA } },
  { c: 'B', q: { text: 'Ce poate fi în zona necunoscută?', var: ['un talent pe care încă nu l-am descoperit', 'numele meu', 'culoarea mea preferată'], corect: 'un talent pe care încă nu l-am descoperit', bine: 'Perfect! Zona necunoscută ascunde surprize, pe care le descoperim încercând lucruri noi.', rau: 'Numele și culoarea preferată le știm. În zona necunoscută sunt lucruri pe care nu le știe nimeni încă.' }, s: { obiecte: FEREASTRA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ochiurile ferestrei nu au mereu aceeași mărime. Zona deschisă poate crește. Când împărtășesc ceva despre mine, zona ascunsă se micșorează, iar cea deschisă se mărește.', s: { obiecte: cu(FEREASTRA, ['deschis', 'ascuns'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când primesc feedback, zona oarbă se micșorează. Iar când încerc lucruri noi, descopăr bucăți din zona necunoscută. Așa ajung să mă cunosc mai bine.', s: { obiecte: cu(FEREASTRA, ['orb', 'necun'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Atenție: nu trebuie să spunem totul, oricui. Lucrurile foarte personale le împărtășim doar cu oamenii în care avem încredere: familia, un prieten bun, învățătoarea. Iar pe internet nu spunem lucruri personale străinilor.', s: { obiecte: [et('i1', '💛 familia, un prieten bun, învățătoarea', 312, 120, '#bbf7d0', 22), et('i2', '🚫 străinii de pe internet', 312, 230, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Cum se mărește zona deschisă?', var: ['împărtășesc cu cei de încredere și cer feedback', 'nu vorbesc cu nimeni', 'spun totul oricui'], corect: 'împărtășesc cu cei de încredere și cer feedback', bine: 'Minunat! Împărtășirea și feedbackul fac zona deschisă mai mare.', rau: 'Dacă tac, zona deschisă rămâne mică. Dacă spun totul oricui, nu am grijă de mine. Împărtășesc cu cei de încredere și cer feedback.' }, s: { obiecte: FEREASTRA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și când dăm noi feedback cuiva, îl spunem cu blândețe, ca pe un dar. De exemplu: Am observat că ești foarte răbdător cu cei mici. Nu jignim și nu râdem de nimeni.', s: { obiecte: [{ k: 'dar', e: '🎁', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Care este un feedback spus cu grijă?', var: ['Am observat că ești foarte răbdător cu cei mici.', 'Ești ciudat.', 'Toți râd de tine.'], corect: 'Am observat că ești foarte răbdător cu cei mici.', bine: 'Bravo! Un feedback bun spune ce ai observat, cu blândețe.', rau: 'Vorbele care jignesc nu sunt feedback. Feedbackul bun spune cu grijă ce ai observat.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează o fereastră cu patru ochiuri. În zona deschisă scrie trei lucruri pe care le știe toată lumea despre tine. Apoi roagă pe cineva din familie să-ți spună un lucru bun pe care l-a observat la tine.', s: { obiecte: FEREASTRA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă bunica îmi spune ceva bun ce nu știam, înseamnă că era în zona mea oarbă!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Atunci îl muți în zona deschisă. Și poate încerci și ceva nou săptămâna aceasta, ca să descoperi o bucată din zona necunoscută.' },
  { c: 'C', poza: 'bucuros', t: 'Eu încerc să desenez benzi desenate. Poate am un talent ascuns!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele patru ochiuri ale ferestrei Johari.', s: { obiecte: [], card: { titlu: '⭐ Fereastra Johari', randuri: ['🌞 Deschis: știu eu, știu și alții', '🔒 Ascuns: știu doar eu', '🙈 Orb: știu alții, eu nu', '❓ Necunoscut: nu știm nici eu, nici alții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Deschis: știu eu și alții. Ascuns: știu doar eu. Orb: știu alții, eu nu. Necunoscut: nu știe nimeni încă.' });
  return [
    e('Câte zone are fereastra Johari?', 'patru', ['două', 'trei']),
    e('Ce știu eu și știu și alții este zona...', 'deschisă', ['ascunsă', 'oarbă']),
    e('Ce știu doar eu este zona...', 'ascunsă', ['deschisă', 'necunoscută']),
    e('Ce văd alții la mine, dar eu nu, este zona...', 'oarbă', ['ascunsă', 'deschisă']),
    e('Un talent pe care nu-l știe nimeni încă e în zona...', 'necunoscută', ['deschisă', 'ascunsă']),
    e('Cum aflu ce e în zona mea oarbă?', 'cer feedback', ['tac', 'mă ascund']),
    e('Cum descopăr zona necunoscută?', 'încerc lucruri noi', ['stau acasă', 'nu fac nimic']),
    e('Lucrurile foarte personale le spun...', 'celor în care am încredere', ['oricui', 'străinilor de pe internet']),
    e('Un feedback bun este spus...', 'cu blândețe', ['cu batjocură', 'strigând']),
  ];
}
