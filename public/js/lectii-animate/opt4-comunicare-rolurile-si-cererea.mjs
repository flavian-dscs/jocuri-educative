// Opțional „Comunicare relațională”, clasa a IV-a: Tehnica identificării rolurilor protagoniștilor;
// tehnica formulării unei cereri în dialog (invit, propun, solicit). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-rolurile-si-cererea', titlu: 'Cine e cine în dialog? Cum formulez o cerere', icon: '🎭', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-rolurile-si-cererea'] };
export const CAPITOLE = ['Pornim', 'Cine e cine?', 'Invit și propun', 'Solicit', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const INTREBARI = coloanaCuv([['r1', '🗣️ Cine vorbește?'], ['r2', '👂 Cui îi vorbește?'], ['r3', '🔗 Ce relație au?'], ['r4', '✅ Cine poate decide?']], 70, { m: 24, bg: '#bfdbfe' }, 70);
const SCENA = [
  { k: 'mara', e: '👧', l: 'Mara, eleva', x: 150, y: 120, m: 90 },
  { k: 'inv', e: '👩‍🏫', l: 'învățătoarea', x: 474, y: 120, m: 90 },
  et('replica', 'Putem face ora de lectură în curte?', 312, 270, '#fde68a', 22),
];
const CERERI = rand([['inv', '💌', 'invit'], ['prop', '💡', 'propun'], ['sol', '🙏', 'solicit']], 150, { m: 100 });
const SOLICIT = coloanaCuv([['p1', '🙏 politețe: Vă rog'], ['p2', '📌 ce cer: să-mi împrumutați cartea până vineri,'], ['p3', '💡 de ce: pentru că pregătesc o prezentare.']], 80, { m: 19, bg: '#bfdbfe' }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Într-un dialog, fiecare are un rol. Dacă știu cine e cine, știu și cum să vorbesc și cum să cer ce am nevoie.' },
  { c: 'C', poza: 'gandeste', t: 'Rol, ca la teatru?' },
  { c: 'B', poza: 'arata', t: 'Un pic, da. Protagoniștii sunt cei care iau parte la dialog. Ca într-o piesă de teatru, fiecare are rolul lui. Azi învățăm să recunoaștem rolurile și să facem o cerere potrivită.', s: { obiecte: [{ k: 'masti', e: '🎭', x: 312, y: 150, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să identific rolurile, îmi pun patru întrebări. Cine vorbește? Cui îi vorbește? Ce relație au cei doi? Cine poate decide?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Uite o scenă. Mara îi spune învățătoarei: Doamna învățătoare, putem face ora de lectură în curte? Mara vorbește, iar învățătoarea ascultă. Ele sunt elevă și învățătoare.', s: { obiecte: SCENA } },
  { c: 'B', poza: 'arata', t: 'Și cine poate decide? Învățătoarea. Ea răspunde de clasă și de ora de lectură. De aceea, Mara îi adresează cererea ei, cu politețe.', s: { obiecte: cu(SCENA, 'inv', { lumina: true }) } },
  { c: 'B', q: { text: 'Tudor îi cere fratelui mai mare să-l ajute la o problemă de matematică. Cine decide dacă îl ajută?', var: ['fratele mai mare', 'Tudor', 'nimeni'], corect: 'fratele mai mare', bine: 'Corect! Cererea o face Tudor, dar decizia îi aparține fratelui.', rau: 'Tudor cere, dar cel care hotărăște dacă ajută este fratele mai mare.' }, s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Rolurile se schimbă după loc. Acasă ești copil. În echipa de fotbal poți fi căpitan. La bibliotecă ești cititor. Când îmi schimb rolul, îmi schimb și felul în care vorbesc.', s: { obiecte: rand([['casa', '🏠', 'copil'], ['fot', '⚽', 'căpitan'], ['bib', '📚', 'cititor']], 150, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci și cererea mea depinde de cine are rolul de a decide.' },
  { c: 'B', poza: 'arata', t: 'Exact! Cererea o adresez celui care poate decide. Iar felul în care cer poate fi de trei feluri: invit, propun sau solicit.', s: { obiecte: CERERI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A invita înseamnă să chem pe cineva să facă ceva împreună cu mine, pentru că mă bucur de el. Vrei să vii sâmbătă la mine să construim o machetă?', s: { obiecte: cu(CERERI, 'inv', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O invitație bună spune clar ce facem, când și unde. Și îl lasă pe celălalt liber să spună da sau nu.', s: { obiecte: coloanaCuv([['c1', '❓ Ce? Construim o machetă.'], ['c2', '📅 Când? Sâmbătă, la zece.'], ['c3', '📍 Unde? La mine acasă.']], 90, { m: 24, bg: '#fde68a' }, 80) } },
  { c: 'B', poza: 'arata', t: 'A propune înseamnă să aduc o idee și s-o pun pe masă, ca să ne gândim împreună. Propun să împărțim proiectul: eu fac desenele, tu scrii textul. Ce zici?', s: { obiecte: cu(CERERI, 'prop', { lumina: true }) } },
  { c: 'B', q: { text: 'Care propoziție este o propunere?', var: ['Propun să citim pe rând. Ce zici?', 'Citește acum!', 'Vino la ziua mea!'], corect: 'Propun să citim pe rând. Ce zici?', bine: 'Bravo! Propunerea aduce o idee și întreabă ce crede celălalt.', rau: 'Citește acum! este un ordin, iar Vino la ziua mea! este o invitație. Propunerea aduce o idee și întreabă: Ce zici?' }, s: { obiecte: CERERI } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A solicita înseamnă să cer ceva de care am nevoie. Solicit de la cei care pot decide sau pot ajuta: părinți, învățătoare, bibliotecară.', s: { obiecte: cu(CERERI, 'sol', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O solicitare bună are trei părți: formula de politețe, ce cer și de ce. Vă rog să-mi împrumutați cartea până vineri, pentru că pregătesc o prezentare.', s: { obiecte: SOLICIT } },
  { c: 'B', q: { text: 'Andrei îi spune bibliotecarei: Vă rog să-mi dați cartea. Ce lipsește din solicitare?', var: ['motivul: de ce are nevoie', 'formula de politețe', 'nimic, e completă'], corect: 'motivul: de ce are nevoie', bine: 'Corect! Motivul o ajută pe bibliotecară să înțeleagă și să decidă.', rau: 'Andrei a spus vă rog, dar n-a spus de ce are nevoie. Motivul face cererea completă.' }, s: { obiecte: SOLICIT } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă celălalt îmi spune nu?' },
  { c: 'B', poza: 'arata', t: 'E dreptul lui, mai ales dacă el are rolul de a decide. Poți întreba politicos de ce sau poți veni cu o altă propunere. Dar nu insiști cu supărare și nu-l faci să se simtă vinovat.' },
  { c: 'B', q: { text: 'Vrei să-l chemi pe un coleg nou să se joace cu voi. Ce fel de cerere faci?', var: ['o invitație', 'o solicitare', 'un ordin'], corect: 'o invitație', bine: 'Minunat! Îl chemi alături de voi: asta e o invitație.', rau: 'Când chemăm pe cineva să facă ceva împreună cu noi, îl invităm.' } },
  { c: 'B', q: { text: 'Vrei să schimbi locul în bancă. Cui îi adresezi cererea?', var: ['învățătoarei, care decide locurile', 'colegului de bancă', 'nimănui, mă mut singur'], corect: 'învățătoarei, care decide locurile', bine: 'Perfect! Ai găsit cine are rolul de a decide.', rau: 'Locurile din clasă le hotărăște învățătoarea. Ei îi adresăm cererea.' }, s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Activitate: azi, acasă, fă câte o cerere din fiecare fel. O invitație la un joc, o propunere pentru o plimbare și o solicitare politicoasă, cu motiv. Observă și cine decide de fiecare dată.', s: { obiecte: CERERI } },
  { c: 'C', poza: 'bucuros', t: 'Îi propun tatei o plimbare cu bicicletele și îl invit pe bunicul la o partidă de șah!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: întâi văd cine e cine, apoi aleg cum cer.', s: { obiecte: [], card: { titlu: '⭐ Rolurile și cererea', randuri: ['🎭 Cine vorbește, cui, ce relație au, cine decide?', '💌 Invit: te chem alături de mine', '💡 Propun: aduc o idee și întreb ce crezi', '🙏 Solicit: vă rog, ce cer și de ce'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Văd cine vorbește, cui, ce relație au și cine decide. Apoi aleg: invit, propun sau solicit.' });
  return [
    e('Protagoniștii unui dialog sunt...', 'cei care iau parte la el', ['doar cei care tac', 'cei care trec pe stradă']),
    e('Cererea o adresez celui care...', 'poate decide', ['strigă mai tare', 'e cel mai mic']),
    e('Vrei să vii la mine sâmbătă? Este...', 'o invitație', ['un ordin', 'o solicitare']),
    e('Propun să facem afișul împreună. Ce zici? Este...', 'o propunere', ['o invitație', 'un refuz']),
    e('Vă rog să-mi dați voie să beau apă, pentru că mi-e sete. Este...', 'o solicitare', ['o propunere', 'o invitație']),
    e('O solicitare bună are politețe, ce cer și...', 'de ce cer', ['cât de tare strig', 'o amenințare']),
    e('O invitație bună spune...', 'ce, când și unde', ['doar cine vine', 'nimic precis']),
    e('Celălalt refuză cererea mea. Ce fac?', 'accept sau fac altă propunere', ['insist cu supărare', 'îl fac vinovat']),
    e('Vrei o carte de la bibliotecă. Cine decide dacă ți-o împrumută?', 'bibliotecara', ['colegul de bancă', 'fratele mai mic']),
  ];
}
