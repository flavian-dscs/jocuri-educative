// Opțional „Viitorii olimpioni”, clasa a IV-a: mișcarea olimpică – Comitetul Internațional Olimpic (1894, Lausanne)
// și rolul lui; comitetele olimpice naționale (COSR); Comitetul Paralimpic Internațional și comitetele paralimpice
// naționale; Academia Olimpică Internațională (Olympia, 1961) și Academia Olimpică Română. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-comitete-academii', titlu: 'Comitetele olimpice și academiile olimpice', icon: '🏢', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-comitete-si-academii'] };
export const CAPITOLE = ['Pornim', 'Comitetul Internațional Olimpic', 'Comitetele naționale', 'Academiile olimpice', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const MISCARE = [
  et('cio', 'C.I.O. – Comitetul Internațional Olimpic', 312, 60, '#fde68a', 21),
  et('fed', 'federațiile internaționale (câte una pe sport)', 312, 140, '#bfdbfe', 20),
  et('cno', 'comitetele olimpice naționale', 312, 220, '#bbf7d0', 21),
  et('oam', 'sportivi · antrenori · arbitri · voluntari', 312, 300, '#ffffff', 20),
];
const ROL = [
  et('r1', '🗺️ alege orașele gazdă', 312, 60, '#fde68a', 22),
  et('r2', '📋 stabilește sporturile din program', 312, 125, '#fde68a', 22),
  et('r3', '📘 păzește Carta Olimpică', 312, 190, '#fde68a', 22),
  et('r4', '🚫 luptă împotriva dopajului', 312, 255, '#fde68a', 22),
  et('r5', '🌍 răspândește valorile olimpice', 312, 320, '#fde68a', 22),
];
const NATIONALE = [
  ob('lume', '🌍', 'peste 200 de comitete naționale', 160, 140, 90),
  ob('ro', '🇷🇴', 'Comitetul Olimpic și Sportiv Român', 464, 140, 90),
  et('para', '♿ Comitetul Paralimpic Internațional + comitete naționale', 312, 300, '#bfdbfe', 19),
];
const ACADEMII = [
  ob('aoi', '🏛️', 'Academia Olimpică Internațională: Olympia, 1961', 170, 140, 90),
  ob('aor', '🇷🇴', 'Academia Olimpică Română', 450, 140, 90),
  et('ed', 'educație olimpică: cursuri, concursuri, cercuri', 312, 300, '#bbf7d0', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Cine organizează Jocurile Olimpice? Cine alege orașele și sporturile? Azi aflăm cum este organizată mișcarea olimpică.', s: { obiecte: [ob('cl', '🏢', 'comitetele', 200, 160, 110), ob('carte', '🎓', 'academiile', 430, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Mișcarea olimpică este ca o familie mare. În frunte stă Comitetul Internațional Olimpic. Apoi sunt federațiile internaționale, câte una pentru fiecare sport, și comitetele olimpice naționale. Și, desigur, sportivii, antrenorii, arbitrii și voluntarii.', s: { obiecte: MISCARE } },

  // Comitetul Internațional Olimpic
  { cap: 1, c: 'B', poza: 'arata', t: 'Comitetul Internațional Olimpic, pe scurt C.I.O., s-a înființat pe 23 iunie 1894, la Paris, la îndemnul lui Pierre de Coubertin. Astăzi, sediul lui este la Lausanne, în Elveția. Acolo se află și Muzeul Olimpic.', s: { obiecte: cu(MISCARE, 'cio', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde se află astăzi sediul Comitetului Internațional Olimpic?', var: ['la Lausanne, în Elveția', 'la Atena, în Grecia', 'la București'], corect: 'la Lausanne, în Elveția', bine: 'Corect! C.I.O. are sediul la Lausanne, în Elveția.', rau: 'C.I.O. s-a înființat la Paris, dar azi are sediul la Lausanne, în Elveția.' } },
  { c: 'B', poza: 'arata', t: 'Ce face C.I.O.? Alege orașele gazdă și stabilește sporturile din program. Păzește Carta Olimpică, adică marea carte cu regulile mișcării olimpice. Luptă împotriva dopajului și răspândește în lume valorile olimpice.', s: { obiecte: ROL } },
  { c: 'C', poza: 'gandeste', t: 'Deci C.I.O. e ca un diriginte pentru toate țările olimpice!' },
  { c: 'B', q: { text: 'Cum se numește cartea cu regulile mișcării olimpice?', var: ['Carta Olimpică', 'Cartea Sportului Mondial', 'Jurnalul Olympiei'], corect: 'Carta Olimpică', bine: 'Bravo! Carta Olimpică cuprinde regulile și valorile mișcării.', rau: 'Regulile mișcării olimpice sunt scrise în Carta Olimpică.' }, s: { obiecte: cu(ROL, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este una dintre sarcinile C.I.O.?', var: ['alege orașele care găzduiesc Jocurile', 'arbitrează toate meciurile de fotbal din școli', 'construiește stadioanele din fiecare oraș'], corect: 'alege orașele care găzduiesc Jocurile', bine: 'Corect! C.I.O. alege orașul gazdă pentru fiecare ediție.', rau: 'C.I.O. nu arbitrează meciurile din școli. El alege, printre altele, orașele care găzduiesc Jocurile.' } },

  // Comitetele naționale
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare țară are un comitet olimpic național. În lume sunt peste două sute. Comitetul național pregătește echipa țării și o trimite la Jocuri. În România, el se numește Comitetul Olimpic și Sportiv Român și are sediul la București.', s: { obiecte: cu(NATIONALE, ['lume', 'ro'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Sportul paralimpic are și el o familie: Comitetul Paralimpic Internațional, înființat în 1989, cu sediul în Germania, și comitetele paralimpice naționale. Și România are comitetul ei paralimpic, care trimite sportivii noștri la Jocurile Paralimpice.', s: { obiecte: cu(NATIONALE, 'para', { lumina: true }) } },
  { c: 'B', q: { text: 'Cine trimite sportivii români la Jocurile Olimpice?', var: ['Comitetul Olimpic și Sportiv Român', 'Comitetul Paralimpic Internațional', 'primăria fiecărui oraș'], corect: 'Comitetul Olimpic și Sportiv Român', bine: 'Bravo! Comitetul nostru național formează și trimite echipa României.', rau: 'Fiecare țară își trimite echipa prin comitetul ei național. La noi, acesta e Comitetul Olimpic și Sportiv Român.' } },

  // Academiile olimpice
  { cap: 3, c: 'B', poza: 'arata', t: 'Academiile olimpice se ocupă de educația olimpică, adică învață oamenii despre istoria și valorile olimpismului. Academia Olimpică Internațională s-a deschis în 1961, chiar la Olympia, în Grecia. Acolo vin tineri, profesori și sportivi din toată lumea la cursuri.', s: { obiecte: cu(ACADEMII, 'aoi', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Academia Olimpică Română face același lucru în țara noastră: organizează cursuri, concursuri, expoziții și întâlniri cu sportivi, sprijină cercurile olimpice din școli și publică materiale despre olimpism. Opționalul nostru face și el parte din educația olimpică!', s: { obiecte: cu(ACADEMII, ['aor', 'ed'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Atunci și noi suntem elevii educației olimpice!' },
  { c: 'B', q: { text: 'Unde se află Academia Olimpică Internațională?', var: ['la Olympia, în Grecia', 'la Lausanne, în Elveția', 'la Roma, în Italia'], corect: 'la Olympia, în Grecia', bine: 'Corect! Chiar în locul unde s-au născut Jocurile.', rau: 'La Lausanne este sediul C.I.O. Academia Olimpică Internațională se află la Olympia, în Grecia.' } },
  { c: 'B', q: { text: 'Cu ce se ocupă academiile olimpice?', var: ['cu educația olimpică', 'cu vânzarea biletelor', 'cu construirea stadioanelor'], corect: 'cu educația olimpică', bine: 'Bravo! Ele ne învață istoria și valorile olimpismului.', rau: 'Academiile nu vând bilete și nu construiesc stadioane. Ele se ocupă de educația olimpică.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum este organizată mișcarea olimpică.', s: { obiecte: [], card: { titlu: '⭐ Comitete și academii olimpice', randuri: ['C.I.O.: înființat în 1894, la Paris; sediul la Lausanne', 'C.I.O. alege orașele gazdă și păzește Carta Olimpică', 'Fiecare țară are un comitet olimpic național', 'Există și comitete paralimpice', 'Academiile olimpice: educația olimpică'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'C.I.O. (1894, sediul la Lausanne) conduce mișcarea olimpică. Fiecare țară are un comitet olimpic național; la noi, Comitetul Olimpic și Sportiv Român. Academiile se ocupă de educația olimpică.' });
  return [
    e('C.I.O. s-a înființat în anul...', '1894', ['1960', '2000']),
    e('C.I.O. s-a înființat la îndemnul lui...', 'Pierre de Coubertin', ['Zeus', 'Heracle']),
    e('Muzeul Olimpic se află la...', 'Lausanne', ['Olympia', 'Madrid']),
    e('În lume sunt peste ... comitete olimpice naționale.', '200', ['20', '2000']),
    e('Academia Olimpică Internațională s-a deschis în...', '1961', ['1896', '2024']),
    e('Comitetul Paralimpic Internațional are sediul în...', 'Germania', ['Brazilia', 'Japonia']),
  ];
}
