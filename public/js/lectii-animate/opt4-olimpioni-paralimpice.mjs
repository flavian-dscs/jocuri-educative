// Opțional „Viitorii olimpioni”, clasa a IV-a: Jocurile Paralimpice de vară și de iarnă – sportivii cu dizabilități;
// începuturile (întrecerile din 1948 de la un spital din Anglia; prima ediție: Roma, 1960; iarna: din 1976); același oraș
// ca Jocurile Olimpice; simbolul cu trei „agitos”; sporturi (goalball, boccia, baschet în scaun rulant, volei așezat,
// schi cu ghid, hochei pe sanie); categoriile pentru o întrecere corectă; valorile și respectul. Profesor: Iepu.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-olimpioni-paralimpice', titlu: 'Jocurile Paralimpice', icon: '♿', clasa: 4, materie: 'viitorii-olimpioni', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-viitorii-olimpioni-jocurile-paralimpice'] };
export const CAPITOLE = ['Pornim', 'Cum au apărut', 'Sporturile de vară', 'Sporturile de iarnă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ISTORIE = [
  et('i1', '1948: întreceri la un spital din Anglia', 312, 70, '#ffffff', 21),
  et('i2', '1960, Roma: primele Jocuri Paralimpice', 312, 145, '#bbf7d0', 21),
  et('i3', '1976: primele Jocuri Paralimpice de iarnă', 312, 220, '#bfdbfe', 21),
  et('i4', 'azi: în același oraș cu Jocurile Olimpice', 312, 295, '#fde68a', 21),
];
const AGITOS = [
  { k: 'r', w: '◗', c: '#d1213c', m: 90, x: 210, y: 150 }, { k: 'a', w: '◗', c: '#0071bb', m: 90, x: 312, y: 150 }, { k: 'v', w: '◗', c: '#009b48', m: 90, x: 414, y: 150 },
  et('ag', 'trei „agitos”: roșu, albastru, verde', 312, 270, '#ffffff', 21),
  et('mot', '„agito” = „mă mișc”', 312, 340, '#fde68a', 20),
];
const VARA = [
  ob('g', '🔔', 'goalball: mingea cu clopoței', 120, 110, 70),
  ob('b', '🔴', 'boccia: bilele aproape de țintă', 312, 110, 70),
  ob('bc', '🏀', 'baschet în scaun rulant', 504, 110, 70),
  ob('vo', '🏐', 'volei așezat', 120, 270, 70),
  ob('at', '🏃', 'atletism cu ghid', 312, 270, 70),
  ob('in', '🏊', 'înot paralimpic', 504, 270, 70),
];
const IARNA = [
  ob('sc', '⛷️', 'schi cu ghid', 120, 150, 80), ob('ho', '🏒', 'hochei pe sanie', 312, 150, 80), ob('cu', '🥌', 'curling în scaun rulant', 504, 150, 80),
  et('bi', 'și biatlon, snowboard, schi fond', 312, 300, '#bfdbfe', 21),
];
const VALORI = [et('v1', '💪 curaj', 160, 100, '#fecaca', 24), et('v2', '🎯 hotărâre', 464, 100, '#fde68a', 24), et('v3', '🌟 inspirație', 160, 220, '#bfdbfe', 24), et('v4', '🤝 egalitate', 464, 220, '#bbf7d0', 24)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi vorbim despre Jocurile Paralimpice: marile Jocuri ale sportivilor cu dizabilități, adică ale celor care văd, aud sau se mișcă altfel decât majoritatea.', s: { obiecte: [ob('sc', '♿', 'sportivi paralimpici', 200, 160, 110), ob('med', '🏅', 'aceleași medalii', 430, 160, 110)] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul paralimpic vine de la „para”, care înseamnă „alături”. Jocurile Paralimpice se țin alături de Jocurile Olimpice: în același oraș, pe aceleași arene, la câteva săptămâni după ele.', s: { obiecte: [et('para', 'PARA = alături', 312, 120, '#fde68a', 30), et('ac', 'același oraș · aceleași arene', 312, 240, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Unde au loc Jocurile Paralimpice?', var: ['în același oraș cu Jocurile Olimpice', 'mereu în același oraș din Anglia', 'doar în sălile școlilor'], corect: 'în același oraș cu Jocurile Olimpice', bine: 'Corect! „Para” înseamnă alături: Jocurile se țin alături de cele olimpice.', rau: 'Jocurile Paralimpice au loc în orașul gazdă al Jocurilor Olimpice, la câteva săptămâni după ele.' } },

  // Cum au apărut
  { cap: 1, c: 'B', poza: 'arata', t: 'În 1948, un medic de la un spital din Anglia a organizat întreceri pentru pacienții lui, oameni care foloseau scaunul rulant. El știa că sportul îi ajută să prindă putere și curaj. Întrecerile au crescut an de an.', s: { obiecte: cu(ISTORIE, 'i1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primele Jocuri Paralimpice au avut loc la Roma, în 1960. Cele de iarnă au început în 1976, în Suedia. Acum, ambele se țin o dată la patru ani, în orașele care găzduiesc Jocurile Olimpice.', s: { obiecte: ISTORIE } },
  { c: 'B', q: { text: 'Unde au avut loc primele Jocuri Paralimpice, în 1960?', var: ['la Roma', 'la Atena', 'la Paris'], corect: 'la Roma', bine: 'Bravo! Roma, în Italia, a găzduit primele Jocuri Paralimpice.', rau: 'Primele Jocuri Paralimpice au fost la Roma, în anul 1960.' }, s: { obiecte: cu(ISTORIE, 'i2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Simbolul paralimpic are trei semne în formă de val, numite „agitos”: roșu, albastru și verde. „Agito” înseamnă „mă mișc”. Simbolul arată că sportivii paralimpici sunt mereu în mișcare, cu un spirit care nu se oprește.', s: { obiecte: AGITOS } },
  { c: 'B', q: { text: 'Câte „agitos” are simbolul paralimpic?', var: ['trei', 'cinci', 'unul'], corect: 'trei', bine: 'Corect! Trei agitos: roșu, albastru și verde.', rau: 'Cinci sunt cercurile olimpice. Simbolul paralimpic are trei agitos.' }, s: { obiecte: AGITOS } },

  // Sporturile de vară
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele sporturi sunt la fel ca la Jocurile Olimpice, cu reguli adaptate: atletism, înot, baschet în scaun rulant, volei așezat. Alergătorii nevăzători aleargă alături de un ghid, legați de mână cu o sforicică. Ghidul îi spune pe unde e pista.', s: { obiecte: cu(VARA, ['bc', 'vo', 'at', 'in'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Altele există doar la Jocurile Paralimpice. La goalball, jucătorii au ochelari care nu lasă să se vadă nimic, iar mingea are clopoței înăuntru. Ei o aud și o opresc cu tot corpul. În sală, publicul tace, ca să se audă mingea.', s: { obiecte: cu(VARA, 'g', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La boccia, sportivii aruncă sau rostogolesc bile colorate cât mai aproape de o bilă albă, ținta. Cine nu poate arunca cu mâna folosește un jgheab și un ajutor. E un joc de precizie și de răbdare.', s: { obiecte: cu(VARA, 'b', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci la goalball trebuie să fim liniștiți ca la bibliotecă!' },
  { c: 'B', q: { text: 'De ce are mingea de goalball clopoței?', var: ['ca jucătorii să o audă', 'ca să fie mai grea', 'pentru că e o jucărie'], corect: 'ca jucătorii să o audă', bine: 'Bravo! Jucătorii nu văd, dar aud mingea și o opresc.', rau: 'La goalball jucătorii nu văd nimic. Clopoțeii îi ajută să audă unde e mingea.' }, s: { obiecte: cu(VARA, 'g', { lumina: true }) } },

  // Sporturile de iarnă
  { cap: 3, c: 'B', poza: 'arata', t: 'Iarna avem schi alpin, schi fond, biatlon și snowboard. Schiorii care nu văd coboară după un ghid care merge în fața lor și le vorbește printr-o cască. Mai avem hochei pe sanie și curling în scaun rulant.', s: { obiecte: IARNA } },
  { c: 'B', poza: 'arata', t: 'Ca întrecerea să fie corectă, sportivii concurează în categorii: cei cu dizabilități asemănătoare se întrec între ei. Și primesc medalii de aur, argint și bronz, la fel ca la Jocurile Olimpice.', s: { obiecte: [et('cat', 'categorii = o întrecere corectă', 312, 120, '#fde68a', 24), ob('med', '🥇🥈🥉', 'aceleași medalii', 312, 250, 70)] } },
  { c: 'B', q: { text: 'De ce concurează sportivii paralimpici în categorii?', var: ['ca întrecerea să fie corectă', 'ca să fie mai puține medalii', 'ca să nu se cunoască între ei'], corect: 'ca întrecerea să fie corectă', bine: 'Corect! Se întrec sportivi cu dizabilități asemănătoare, deci cu șanse egale.', rau: 'Categoriile nu ascund nimic. Ele fac întrecerea corectă: sportivii cu dizabilități asemănătoare se întrec între ei.' } },
  { c: 'B', poza: 'arata', t: 'Valorile paralimpice sunt curajul, hotărârea, inspirația și egalitatea. Când privim un sportiv paralimpic, ne uităm la ce poate face: la munca și la talentul lui. Și dacă vrem să ajutăm pe cineva, întâi îl întrebăm dacă dorește ajutor.', s: { obiecte: VALORI } },
  { c: 'B', q: { text: 'Un coleg în scaun rulant vrea să urce rampa. Ce faci întâi?', var: ['îl întreb dacă vrea să-l ajut', 'împing scaunul fără să întreb', 'mă uit în altă parte'], corect: 'îl întreb dacă vrea să-l ajut', bine: 'Bravo! Respectul înseamnă să întrebi întâi.', rau: 'Nu împingem scaunul fără să întrebăm. Întâi îl întrebăm dacă dorește ajutor.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre Jocurile Paralimpice.', s: { obiecte: [], card: { titlu: '⭐ Jocurile Paralimpice', randuri: ['Jocurile sportivilor cu dizabilități', 'Prima ediție: Roma, 1960; iarna, din 1976', 'În același oraș cu Jocurile Olimpice', 'Simbolul: trei agitos, roșu, albastru, verde', 'Curaj, hotărâre, inspirație, egalitate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Jocurile Paralimpice sunt Jocurile sportivilor cu dizabilități. Au început la Roma, în 1960, și se țin în orașul Jocurilor Olimpice. Simbolul are trei agitos.' });
  return [
    e('„Para” din cuvântul paralimpic înseamnă...', 'alături', ['departe', 'mai repede']),
    e('Primele Jocuri Paralimpice de iarnă au fost în...', '1976', ['1896', '2020']),
    e('La goalball, mingea are...', 'clopoței', ['lumini', 'aripi']),
    e('Alergătorul nevăzător aleargă alături de...', 'un ghid', ['un arbitru', 'un câine de pază']),
    e('Simbolul paralimpic are culorile...', 'roșu, albastru, verde', ['negru, alb, galben', 'mov, roz, portocaliu']),
    e('Sportivii paralimpici primesc medalii de...', 'aur, argint și bronz', ['plastic', 'hârtie']),
  ];
}
