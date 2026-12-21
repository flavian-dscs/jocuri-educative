// Educație civică, clasa a IV-a (varianta Completă): Binele și răul, pe larg. Valorile morale; binele (ajută, e drept, nu
// rănește) și răul (rănește, strică, nedreptățește), față de oameni, de animale și de natură; fapta, vorba și gândul din
// spate (intenția); consecințele; conștiința; cele trei întrebări și regula de aur „Ce ție nu-ți place, altuia nu-i face”;
// exersăm: sortăm fapte și judecăm o situație cu cele trei întrebări; capcane: „fac toți”, „nu mă vede nimeni”, „e doar un
// rău mic”, „îi răspund la rău cu rău”, răul făcut fără să vrei (îl repari); aplicăm: dilema săptămânii la clasă.
// Întâmplare originală: „Pisoiul de pe scară”, de Bali. Varianta De bază: cl4-civica-bine-rau. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-bine-rau-complet', baza: 'cl4-civica-bine-rau', titlu: 'Binele și răul', icon: '⚖️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-bine-rau'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const SCARA = [ob('sc', '🏢', 'scara blocului', 130, 140, 100), ob('pis', '🐈', 'un pisoi ud', 312, 150, 90), ob('fr', '👧👦', 'Ana și Vlad', 494, 140, 90)];
const VECIN = [...SCARA, et('v1', 'Vecinul: Alungați-l, că face mizerie!', 312, 290, '#fecaca', 20)];
const DOUA = [
  et('tb', 'BINELE', 160, 45, '#bbf7d0', 24), et('tr', 'RĂUL', 464, 45, '#fecaca', 24),
  et('b1', 'ajută', 160, 115, '#dcfce7', 20), et('b2', 'e drept', 160, 175, '#dcfce7', 20), et('b3', 'nu rănește pe nimeni', 160, 235, '#dcfce7', 20),
  et('r1', 'rănește', 464, 115, '#fee2e2', 20), et('r2', 'strică', 464, 175, '#fee2e2', 20), et('r3', 'e nedrept', 464, 235, '#fee2e2', 20),
  et('cui', 'față de oameni, animale, natură', 312, 310, '#e5e7eb', 19),
];
const INTENTIE = [ob('i1', '💭', 'gândul', 130, 130, 90), ob('i2', '🗣️', 'vorba', 312, 130, 90), ob('i3', '🤲', 'fapta', 494, 130, 90), et('i4', 'Binele și răul încep din gând.', 312, 280, '#fde68a', 22)];
const URMARI = [et('u1', 'fapta', 120, 140, '#e5e7eb', 24), { k: 'u2', w: '➜', m: 44, x: 230, y: 140 }, et('u3', 'urmările ei', 360, 140, '#e5e7eb', 24), { k: 'u4', w: '➜', m: 44, x: 470, y: 140 }, ob('u5', '😊', 'sau 😢', 550, 140, 70),
  et('u6', 'Mă gândesc înainte: ce urmează?', 312, 280, '#fde68a', 22)];
const INTREBARI = [
  et('q1', '1. Rănește sau strică ceva?', 312, 70, '#fde68a', 23),
  et('q2', '2. Mi-ar plăcea să mi se facă mie?', 312, 150, '#fde68a', 23),
  et('q3', '3. Aș face-o dacă m-ar vedea toți?', 312, 230, '#fde68a', 23),
  et('q4', 'Ce ție nu-ți place, altuia nu-i face.', 312, 310, '#bbf7d0', 21),
];
const SORT = [
  et('f1', 'Îi dau apă câinelui legat la soare.', 312, 60, '#e5e7eb', 20), et('f2', 'Calc intenționat florile din parc.', 312, 125, '#e5e7eb', 20),
  et('f3', 'Îi explic colegului nou regulile jocului.', 312, 190, '#e5e7eb', 20), et('f4', 'Spun o minciună despre un coleg.', 312, 255, '#e5e7eb', 20),
  et('f5', 'Sting lumina când ies din clasă.', 312, 320, '#e5e7eb', 20),
];
const SORTAT = cu(cu(SORT, ['f1', 'f3', 'f5'], { bg: '#bbf7d0' }), ['f2', 'f4'], { bg: '#fecaca' });
const CAPCANE = [
  { ...et('c1', 'Fac toți!', 160, 80, '#fecaca', 24), tai: true }, { ...et('c2', 'Nu mă vede nimeni!', 464, 80, '#fecaca', 24), tai: true },
  { ...et('c3', 'E doar un rău mic!', 160, 190, '#fecaca', 24), tai: true }, { ...et('c4', 'Mi-a făcut și el!', 464, 190, '#fecaca', 24), tai: true },
  et('c5', 'Răul rămâne rău.', 312, 300, '#bbf7d0', 24),
];
const DILEMA = ['Dilema săptămânii:', 'Ai găsit o greșeală în nota', 'unui coleg, în favoarea lui.', 'Ce e bine să faci?'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim pe larg despre bine și rău. Încep cu o întâmplare de pe scara unui bloc.', s: { obiecte: [ob('bal', '⚖️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Într-o seară ploioasă, Ana și Vlad au găsit pe scara blocului un pisoi mic, ud și tremurând. Pisoiul mieuna încet și nu voia să plece de acolo.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Un vecin a coborât și a zis supărat: Alungați-l, că face mizerie! Ana și Vlad s-au uitat unul la altul. Ce era bine să facă?', s: { obiecte: VECIN } },
  { c: 'C', poza: 'gandeste', t: 'Pisoiului îi e frig. Dar nici vecinul nu vrea mizerie pe scară. Ce greu!' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să alegem, avem nevoie de valori morale. Ele ne arată cum e bine să ne purtăm. Binele este ceea ce ajută, e drept și nu rănește. Răul este ceea ce rănește, strică sau nedreptățește. Asta e valabil față de oameni, de animale și de natură.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Care faptă este un rău?', var: ['calc intenționat florile din parc', 'ud florile din parc', 'plantez o floare'], corect: 'calc intenționat florile din parc', bine: 'Corect! Răul nu e doar față de oameni. Și natura poate fi rănită.', rau: 'Să uzi sau să plantezi flori ajută. Să le calci intenționat le strică, deci e un rău.' }, s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Binele și răul se văd în fapte și în vorbe, dar încep din gând. Gândul din spatele unei fapte se numește intenție. Cine strică ceva intenționat face un rău. Cine strică din greșeală n-a vrut răul, dar tot trebuie să repare.', s: { obiecte: INTENTIE } },
  { c: 'B', poza: 'arata', t: 'Orice faptă are urmări. Înainte să facem ceva, ne întrebăm: ce urmează? Se va bucura cineva sau va suferi? Vocea dinăuntrul nostru care ne avertizează când greșim se numește conștiință.', s: { obiecte: URMARI } },
  { c: 'B', q: { text: 'Cum se numește gândul din spatele unei fapte?', var: ['intenție', 'conștiință', 'regulă'], corect: 'intenție', bine: 'Bravo! Intenția arată dacă cineva a vrut binele sau răul.', rau: 'Conștiința e vocea care ne avertizează. Gândul din spatele faptei se numește intenție.' }, s: { obiecte: INTENTIE } },
  { c: 'B', poza: 'arata', t: 'Când nu știi ce să alegi, pune-ți trei întrebări. Rănește sau strică ceva? Mi-ar plăcea să mi se facă mie? Aș face-o dacă m-ar vedea toți? A doua este regula de aur: Ce ție nu-ți place, altuia nu-i face.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Ana și Vlad și-au pus întrebările. Să alunge pisoiul în ploaie l-ar fi rănit. Așa că l-au șters cu un prosop, au șters și scara, iar mama lor a găsit, prin vecini, o familie care l-a adoptat.', s: { obiecte: cu(SCARA, 'pis', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce au șters Ana și Vlad și scara?', var: ['ca să nu-l supere pe vecin', 'ca să se joace', 'din întâmplare'], corect: 'ca să nu-l supere pe vecin', bine: 'Exact! Au ajutat pisoiul fără să-i facă rău vecinului. Un bine adevărat nu strică altora.', rau: 'Nu s-au jucat. Au șters scara ca vecinul să nu aibă mizerie. Au ales un bine care nu supără pe nimeni.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care sunt bune și care sunt rele?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Apa pentru câine, regulile explicate și lumina stinsă sunt bune. Florile călcate și minciuna despre coleg sunt rele.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Ai văzut că și stinsul luminii e un bine mic: nu risipim curentul, care e al tuturor.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Un coleg nou nu știe regulile jocului și ceilalți râd de el. Ce e bine?', var: ['îi explic regulile', 'râd și eu', 'îl scot din joc'], corect: 'îi explic regulile', bine: 'Bravo! Îl ajuți și nu rănești pe nimeni.', rau: 'Să râzi sau să-l scoți din joc îl rănește. Binele este să-i explici regulile.' } },
  { c: 'B', q: { text: 'Folosește prima întrebare: Rănește sau strică ceva? Mâzgălesc cartea de la bibliotecă.', var: ['da, strică o carte a tuturor', 'nu, e doar o carte'], corect: 'da, strică o carte a tuturor', bine: 'Corect! Cartea o vor citi și alți copii. Mâzgălită, nu mai e bună.', rau: 'Cartea de la bibliotecă e a tuturor. Dacă o mâzgălești, o strici pentru ceilalți.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele: scuze pe care ni le spunem ca să facem un rău fără să ne simțim vinovați. Prima: Fac toți! Dar un rău nu devine bine pentru că îl fac mai mulți.', s: { obiecte: CAPCANE } },
  { c: 'B', poza: 'arata', t: 'A doua: Nu mă vede nimeni! Binele și răul nu depind de cine se uită. Conștiința ta te vede mereu. A treia: E doar un rău mic! Dar și o hârtie aruncată pe jos murdărește, iar din multe hârtii se face o grămadă de gunoi.', s: { obiecte: cu(CAPCANE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Nimeni nu te vede, iar banca de lângă tine are o gumă lipită. Lipești și tu una?', var: ['nu, e rău chiar dacă nu mă vede nimeni', 'da, oricum e una deja'], corect: 'nu, e rău chiar dacă nu mă vede nimeni', bine: 'Bravo! Binele îl faci și când nu se uită nimeni.', rau: 'Faptul că nu te vede nimeni sau că mai e o gumă nu schimbă nimic. E tot un rău.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: Mi-a făcut și el! Când cineva ne face un rău, vrem să-i răspundem la fel. Dar atunci sunt două rele în loc de unul. Mai bine spui calm ce te-a supărat sau ceri ajutorul unui adult.', s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg ți-a stricat desenul intenționat. Ce faci?', var: ['îi spun calm că m-a supărat și anunț învățătoarea', 'îi stric și eu desenul', 'îl lovesc'], corect: 'îi spun calm că m-a supărat și anunț învățătoarea', bine: 'Foarte bine! Nu ai adăugat încă un rău, iar problema se poate rezolva.', rau: 'Dacă îi strici și tu desenul, sunt două rele în loc de unul. Spui calm ce te-a supărat și ceri ajutorul învățătoarei.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă stric ceva din greșeală? Atunci am făcut un rău?' },
  { c: 'B', poza: 'arata', t: 'N-ai avut intenția, deci nu e un rău făcut cu voie. Dar e bine să recunoști și să repari: spui ce s-a întâmplat, îți ceri scuze și ajuți la reparat. Așa, chiar și o greșeală se poate termina cu bine.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici la tine. În clasă puteți avea o dilemă a săptămânii: o situație grea, despre care discutați împreună. Iată una.', s: { obiecte: [], creta: DILEMA, cretaY: 90 } },
  { c: 'C', poza: 'gandeste', t: 'Colegul ar fi bucuros de nota mai mare. Dar nu e drept față de ceilalți.' },
  { c: 'B', poza: 'arata', t: 'Ai folosit chiar întrebările! E bine să-i spui colegului și doamnei învățătoare. E drept față de toți, iar colegul va ști exact ce are de învățat.', s: { obiecte: [], creta: [] } },
  { c: 'B', q: { text: 'Care întrebare te ajută cel mai bine să alegi binele?', var: ['Mi-ar plăcea să mi se facă mie?', 'Cine câștigă mai mult?', 'Se va supăra cineva pe mine?'], corect: 'Mi-ar plăcea să mi se facă mie?', bine: 'Corect! Asta e regula de aur.', rau: 'Să câștigi mai mult sau să nu se supere cineva pe tine nu spun dacă e bine. Regula de aur te ajută: mi-ar plăcea să mi se facă mie?' }, s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Pe stradă, un copil mic plânge că și-a pierdut mama. Ce e bine?', var: ['rămân cu el și chem un adult de încredere', 'trec mai departe', 'râd de el'], corect: 'rămân cu el și chem un adult de încredere', bine: 'Bravo! Ajuți și ești în siguranță, pentru că un adult se ocupă de copil.', rau: 'Să treci mai departe sau să râzi nu-l ajută. Rămâi lângă el și chemi un adult de încredere, de exemplu un polițist sau un vânzător.' } },
  { c: 'C', poza: 'bucuros', t: 'Le propun colegilor să facem și noi dilema săptămânii!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre bine și rău.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Binele și răul', randuri: ['Binele ajută și nu rănește. Răul rănește, strică, nedreptățește.', 'Contează și intenția, și urmările faptei.', 'Mă întreb: rănește? Mi-ar plăcea mie? Aș face-o la vedere?', 'Răul rămâne rău, chiar dacă îl fac toți sau nu mă vede nimeni.', 'Nu răspund la rău cu rău. Ce stric din greșeală, repar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Binele ajută și nu rănește. Răul rănește, strică sau nedreptățește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care faptă este un bine?', null, 'dau apă unui animal însetat', ['rup crengile copacilor', 'mint un prieten']),
    b('Completează: Ce ție nu-ți place...', null, 'altuia nu-i face', ['fă-le altora', 'nu-ți pese'], 'Este regula de aur.'),
    b('Răul este ceea ce...', null, 'rănește sau strică', ['ajută', 'bucură pe toți']),
    // mediu
    e('Gândul din spatele unei fapte se numește...', null, 'intenție', ['conștiință', 'noroc'], 'Intenția arată dacă cineva a vrut binele sau răul.'),
    e('Ai spart din greșeală un pahar al prietenului. Ce faci?', null, 'recunosc și ajut să repar', ['ascund cioburile', 'spun că a fost altcineva'], 'N-ai vrut răul, dar e bine să recunoști și să repari.'),
    e('Un rău devine bine dacă îl fac toți?', null, 'nu', ['da'], 'Răul rămâne rău, oricâți l-ar face.'),
    // de gândire
    e('Cineva te-a împins în pauză. Ce e mai bine?', null, 'spun calm și anunț un adult', ['îl împing și eu', 'îi stric ghiozdanul'], 'Dacă răspunzi la rău cu rău, sunt două rele în loc de unul.'),
    e('Ce îți spune conștiința?', null, 'dacă fac bine sau rău', ['cât e ceasul', 'ce notă iau'], 'Conștiința este vocea dinăuntru care te avertizează când greșești.'),
  ];
}
