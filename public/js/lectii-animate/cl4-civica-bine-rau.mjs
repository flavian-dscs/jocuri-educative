// Educație civică, clasa a IV-a: Valori morale – binele și răul. Valorile morale ne arată cum e bine să ne purtăm;
// binele (ce ajută, e drept, nu rănește) și răul (ce rănește, strică, nedreptățește); o alegere grea în fața colegilor
// (banca proaspăt vopsită din parc); cele trei întrebări care ne ajută să alegem binele (rănește pe cineva? mi-ar plăcea
// să mi se facă mie? aș face-o și dacă m-ar vedea toată lumea?); conștiința; regula de aur „Ce ție nu-ți place, altuia nu-i
// face”. Întâmplare originală: „Banca verde”, de Bali. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-bine-rau', titlu: 'Binele și răul', icon: '⚖️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-bine-rau'] };
export const CAPITOLE = ['Pornim', 'Ce este binele, ce este răul', 'O alegere grea', 'Cum alegem binele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const DOUA = [
  et('tb', 'BINELE', 160, 45, '#bbf7d0', 24), et('tr', 'RĂUL', 464, 45, '#fecaca', 24),
  et('b1', 'ajută', 160, 115, '#dcfce7', 20), et('b2', 'e drept', 160, 175, '#dcfce7', 20), et('b3', 'nu rănește pe nimeni', 160, 235, '#dcfce7', 20),
  et('r1', 'rănește', 464, 115, '#fee2e2', 20), et('r2', 'strică', 464, 175, '#fee2e2', 20), et('r3', 'e nedrept', 464, 235, '#fee2e2', 20),
];
const BANCA = [ob('bc', '🪑', 'banca proaspăt vopsită', 150, 140, 110), ob('gr', '🧒', 'colegii', 350, 140, 90), ob('ch', '🔑', 'Hai să ne scriem numele!', 520, 140, 70)];
const INTREBARI = [
  et('q1', '1. Rănește sau strică ceva?', 312, 70, '#fde68a', 23),
  et('q2', '2. Mi-ar plăcea să mi se facă mie?', 312, 150, '#fde68a', 23),
  et('q3', '3. Aș face-o dacă m-ar vedea toți?', 312, 230, '#fde68a', 23),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre bine și rău. În fiecare zi alegem între ele, chiar și în lucruri mici.', s: { obiecte: [ob('bal', '⚖️', '', 312, 160, 150)] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori e greu de știut ce e bine și ce e rău.' },

  // Ce este binele, ce este răul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai dreptate, de aceea învățăm. Binele și răul sunt valori morale. Valorile morale ne arată cum e bine să ne purtăm cu ceilalți și cu lumea din jur.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Binele este ceea ce ajută, ce e drept și nu rănește pe nimeni. Răul este ceea ce rănește, strică sau nedreptățește pe cineva. Le vedem în fapte, dar și în vorbe.', s: { obiecte: cu(DOUA, ['tb', 'tr'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă este un bine?', var: ['îi duc vecinei bătrâne sacoșa', 'rup florile din grădina școlii', 'iau mingea unui copil mai mic'], corect: 'îi duc vecinei bătrâne sacoșa', bine: 'Corect! O ajuți și nu rănești pe nimeni.', rau: 'Să rupi flori sau să iei mingea altuia strică sau nedreptățește. Să ajuți vecina este un bine.' } },
  { c: 'B', q: { text: 'De ce este rău să râzi de cineva care a căzut?', var: ['pentru că îl rănești', 'pentru că râsul e interzis', 'nu e rău deloc'], corect: 'pentru că îl rănești', bine: 'Exact! Răul nu înseamnă doar să lovești. Și vorbele, și râsul pot răni.', rau: 'Râsul nu e interzis, dar cel căzut se simte umilit. Îl rănești, deci e un rău.' } },

  // O alegere grea
  { cap: 2, c: 'B', poza: 'arata', t: 'Ascultă o întâmplare. În parcul de lângă școală, primăria vopsise băncile cu verde. Câțiva colegi de-ai lui Sergiu au scos o cheie și au zis: Hai să ne scriem numele pe bancă, să rămână amintire!', s: { obiecte: BANCA } },
  { c: 'C', poza: 'gandeste', t: 'Dacă Sergiu nu scrie, colegii o să râdă de el. Dacă scrie, strică banca.' },
  { c: 'B', poza: 'arata', t: 'Așa e, alegerea nu era ușoară. Sergiu a spus: Eu nu scriu, banca e a tuturor. Hai mai bine să ne facem o poză pe ea! Doi colegi s-au oprit și au ales poza. Unul a scris, dar a doua zi a trebuit să șlefuiască și să revopsească banca, împreună cu tatăl lui.', s: { obiecte: cu(BANCA, 'bc', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce a ales Sergiu?', var: ['binele: n-a stricat banca', 'răul: a scris pe bancă', 'a fugit acasă'], corect: 'binele: n-a stricat banca', bine: 'Bravo! A ales binele, deși îi era teamă de râsul colegilor. Și a mai propus și altceva.', rau: 'Sergiu n-a scris pe bancă și nici n-a fugit. A ales binele și le-a propus colegilor o poză.' } },
  { c: 'B', q: { text: 'Dacă toți colegii fac un lucru rău, acel lucru devine bine?', var: ['nu, rămâne rău', 'da, dacă fac toți'], corect: 'nu, rămâne rău', bine: 'Corect! Un lucru rău nu devine bun pentru că îl fac mai mulți.', rau: 'Numărul celor care fac ceva nu schimbă răul în bine. Ce e rău rămâne rău, chiar dacă îl fac toți.' } },

  // Cum alegem binele
  { cap: 3, c: 'B', poza: 'arata', t: 'Când nu știi sigur ce să alegi, pune-ți trei întrebări. Rănește sau strică ceva? Mi-ar plăcea să mi se facă mie? Aș face-o și dacă m-ar vedea toată lumea?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'A doua întrebare e o regulă veche, numită regula de aur. Bunicii o spun așa: Ce ție nu-ți place, altuia nu-i face. Iar vocea dinăuntrul nostru care ne spune dacă facem bine sau rău se numește conștiință.', s: { obiecte: cu(INTREBARI, 'q2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce spune regula de aur?', var: ['ce ție nu-ți place, altuia nu-i face', 'fă ce vrei tu', 'câștigă mereu'], corect: 'ce ție nu-ți place, altuia nu-i face', bine: 'Corect! Dacă nu ți-ar plăcea să ți se întâmple ție, nu-i faci nici altuia.', rau: 'Regula de aur nu e despre câștig. Ea spune: ce ție nu-ți place, altuia nu-i face.' }, s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Un coleg vrea să ascundă ghiozdanul altui copil, în glumă. Ce îi spui?', var: ['nu, i-ar fi rău, nouă nu ne-ar plăcea', 'hai, ajut și eu', 'ascunde-l mai bine'], corect: 'nu, i-ar fi rău, nouă nu ne-ar plăcea', bine: 'Bravo! Ai folosit regula de aur.', rau: 'Copilul ar căuta speriat ghiozdanul. Nouă nu ne-ar plăcea, deci nu-i facem nici lui.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare când nu știu ce să fac, îmi pun cele trei întrebări!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre bine și rău.', s: { obiecte: [], card: { titlu: '⭐ Binele și răul', randuri: ['Binele: ce ajută, e drept și nu rănește.', 'Răul: ce rănește, strică sau nedreptățește.', 'Un lucru rău nu devine bun dacă îl fac toți.', 'Mă întreb: rănește? Mi-ar plăcea mie? Aș face-o la vedere?', 'Ce ție nu-ți place, altuia nu-i face.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Binele ajută și nu rănește. Răul rănește, strică sau nedreptățește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Binele este ceea ce...', null, 'ajută și nu rănește', ['strică', 'nedreptățește']),
    e('Care faptă este un rău?', null, 'scriu pe banca din parc', ['ud florile', 'ajut un coleg']),
    e('Toți colegii aruncă hârtii pe jos. E bine?', null, 'nu, rămâne rău', ['da, dacă fac toți'], 'Un lucru rău nu devine bun pentru că îl fac mai mulți.'),
    e('Vocea dinăuntru care ne spune dacă facem bine se numește...', null, 'conștiință', ['curaj', 'noroc'], 'Conștiința ne spune dacă facem bine sau rău.'),
    e('Completează: Ce ție nu-ți place...', null, 'altuia nu-i face', ['fă-le altora', 'nu contează'], 'Este regula de aur.'),
    e('Și vorbele pot face rău?', null, 'da, pot răni', ['nu, doar faptele'], 'Răul se vede în fapte, dar și în vorbe.'),
  ];
}
