// Opțional „Comunicare relațională”, clasa a IV-a: Bullying-ul și atitudinea mea – ce este (intenție, repetare,
// dezechilibru de putere), formele lui, diferența față de un conflict, rolurile, ce fac ca țintă, ca martor
// și dacă am greșit eu. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt4-comunicare-bullying', titlu: 'Bullying-ul și atitudinea mea', icon: '🛡️', clasa: 4, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-comunicare-relationala-bullying'] };
export const CAPITOLE = ['Pornim', 'Ce este bullying-ul', 'Dacă sunt ținta', 'Dacă sunt martor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SEMNE = rand([['int', '🎯', 'cu intenție'], ['rep', '🔁', 'se repetă'], ['put', '⚖️', 'unul pare mai puternic']], 150, { m: 90 });
const FORME = coloanaCuv([['vorbe', '🗣️ cu vorbe: porecle, jigniri'], ['fapte', '✋ cu fapte: îmbrânceli, lucruri ascunse'], ['excl', '🚪 excludere: Nu te primim în joc!, zvonuri'], ['online', '📱 online: mesaje, poze care jignesc']], 60, { m: 21, bg: '#fecdd3' }, 75);
const ROLURI = rand([['ag', '😠', 'cel care agresează'], ['tinta', '😟', 'ținta'], ['mart', '👥', 'martorii']], 150, { m: 90 });
const MARTOR = coloanaCuv([['m1', '🚫 nu râd, nu aplaud, nu dau mai departe'], ['m2', '🤝 stau lângă cel rănit: Vino cu noi!'], ['m3', '🧑‍🏫 spunem împreună unui adult']], 90, { m: 22, bg: '#bfdbfe' }, 85);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi vorbim despre un lucru serios: bullying-ul. Și mai ales despre ce putem face noi ca să-l oprim.', s: { obiecte: [{ k: 'sc', e: '🛡️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am auzit cuvântul, dar nu știu exact ce înseamnă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Bullying-ul înseamnă că cineva rănește intenționat un copil, din nou și din nou, iar copilul acela se apără greu. Are trei semne: e făcut cu intenție, se repetă și unul pare mai puternic.', s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Bullying-ul are mai multe forme. Cu vorbe: porecle și jigniri. Cu fapte: îmbrânceli, lucruri stricate sau ascunse. Prin excludere: Nu te primim în joc! sau zvonuri. Și online: mesaje sau poze care jignesc.', s: { obiecte: FORME } },
  { c: 'B', q: { text: 'Care situație este bullying?', var: ['un copil e poreclit în fiecare zi de un grup', 'doi prieteni se ceartă o dată pe o minge', 'un coleg te atinge din greșeală'], corect: 'un copil e poreclit în fiecare zi de un grup', bine: 'Corect! Se repetă, e cu intenție, iar grupul e mai puternic.', rau: 'O ceartă de o dată sau o greșeală nu sunt bullying. Bullying-ul se repetă și e făcut cu intenție.' }, s: { obiecte: SEMNE } },
  { c: 'B', poza: 'arata', t: 'Atenție: un conflict nu este bullying. Într-un conflict, doi copii egali nu se înțeleg, din când în când. În bullying, unul îl rănește pe celălalt, mereu și cu intenție.', s: { obiecte: [et('conf', '🌩️ conflict: egali, din când în când', 312, 110, '#fde68a', 24), et('bul', '🔁 bullying: cu intenție, mereu', 312, 230, '#fecdd3', 24)] } },
  { c: 'B', q: { text: 'Ce deosebește bullying-ul de o ceartă obișnuită?', var: ['se repetă și e făcut cu intenție', 'are loc în curte', 'se întâmplă doar la ore'], corect: 'se repetă și e făcut cu intenție', bine: 'Bravo! Repetarea și intenția fac diferența.', rau: 'Locul nu contează. Bullying-ul se repetă și e făcut cu intenție.' } },
  { c: 'B', poza: 'arata', t: 'În bullying apar trei roluri: cel care agresează, ținta și martorii. Martorii sunt cei mai mulți. Și tot ei au cea mai mare putere de a-l opri.', s: { obiecte: cu(ROLURI, 'mart', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dacă tu ești ținta, ține minte un lucru important: nu e vina ta. Nimeni nu merită să fie rănit.', s: { obiecte: [et('nv', '💛 Nu e vina ta!', 312, 150, '#bbf7d0', 36)] } },
  { c: 'B', poza: 'arata', t: 'Spune-i celui care te rănește, cu voce fermă: Oprește-te! Nu-mi place. Apoi pleacă și du-te lângă un adult sau lângă prieteni.', s: { obiecte: [et('st', '✋ Oprește-te! Nu-mi place.', 312, 110, '#bfdbfe', 28), { k: 'pl', e: '🚶', l: 'plec lângă un adult sau lângă prieteni', x: 312, y: 240, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Cel mai important: spune unui adult de încredere. Părinților, învățătoarei, consilierului școlar. Dacă primul adult nu te ajută, spune altuia, până te ajută cineva.', s: { obiecte: rand([['p', '👪', 'părinții'], ['i', '👩‍🏫', 'învățătoarea'], ['c', '🧑‍💼', 'consilierul']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar asta nu e pârâre?' },
  { c: 'B', poza: 'arata', t: 'Nu. A pârî înseamnă să vrei să-i faci cuiva necazuri pentru un lucru mic. A cere ajutor înseamnă să oprești ceva care rănește. Asta e curaj.', s: { obiecte: [et('pa', '🙊 a pârî: vreau să-i fac cuiva necazuri', 312, 110, '#e5e7eb', 22), et('aj', '🦁 a cere ajutor: opresc ceva care rănește', 312, 230, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Un grup îți ascunde ghiozdanul aproape în fiecare zi. Ce faci?', var: ['spun unui adult de încredere', 'nu spun nimănui', 'cred că e vina mea'], corect: 'spun unui adult de încredere', bine: 'Perfect! Un adult te poate ajuta să oprești bullying-ul.', rau: 'Nu e vina ta și nu trebuie să taci. Spune unui adult de încredere.' } },
  { c: 'B', poza: 'arata', t: 'Online, nu răspunde la mesajele care jignesc. Împreună cu un adult, păstrați dovezile, blocați persoana și raportați. Există și Telefonul Copilului, la care poți suna gratuit.', s: { obiecte: [et('o1', '🙅 nu răspund', 160, 90, '#fecdd3', 22), et('o2', '🧑‍🏫 spun unui adult', 464, 90, '#bbf7d0', 22), et('o3', '🔒 blochez și raportez', 312, 180, '#bfdbfe', 22), et('o4', '📞 Telefonul Copilului: 116 111', 312, 280, '#fde68a', 24)] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Dacă ești martor, ai multă putere. Nu râde, nu aplauda și nu da mai departe mesajele sau pozele. Așa, cel care agresează rămâne fără public.', s: { obiecte: cu(MARTOR, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Stai lângă cel rănit. Spune-i: Vino cu noi! Ești bine? Și, împreună cu alți colegi, spuneți unui adult ce ați văzut.', s: { obiecte: cu(MARTOR, ['m2', 'm3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vezi că un coleg e batjocorit, iar ceilalți râd. Ce faci?', var: ['nu râd și cer ajutorul unui adult', 'râd și eu', 'filmez și trimit altora'], corect: 'nu râd și cer ajutorul unui adult', bine: 'Minunat! Ai ales să fii de partea celui rănit.', rau: 'Râsul și filmatul îl rănesc și mai tare. Martorul curajos nu râde și cere ajutor.' }, s: { obiecte: MARTOR } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îmi dau seama că am râs și eu de cineva?' },
  { c: 'B', poza: 'arata', t: 'Atunci ai curajul să te oprești. Îi poți cere iertare, poți repara ce ai stricat și poți alege să fii de partea celui rănit. Oricine se poate schimba.' },
  { c: 'B', q: { text: 'Care este atitudinea mea față de bullying?', var: ['nu-l fac, nu-l susțin, cer ajutor', 'râd, dacă râd toți', 'tac, nu e treaba mea'], corect: 'nu-l fac, nu-l susțin, cer ajutor', bine: 'Bravo! Asta e atitudinea care oprește bullying-ul.', rau: 'Când râdem sau tăcem, bullying-ul continuă. Nu-l fac, nu-l susțin și cer ajutor.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: împreună cu clasa, scrieți o promisiune a clasei împotriva bullying-ului. De exemplu: La noi, nimeni nu rămâne pe dinafară. Semnați-o toți și puneți-o pe perete.', s: { obiecte: [{ k: 'pr', e: '📜', l: 'promisiunea clasei', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu propun: În clasa noastră, fiecare are cu cine să se joace la pauză!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: bullying-ul se oprește când nu mai are public și când cerem ajutor.', s: { obiecte: [], card: { titlu: '⭐ Stop bullying', randuri: ['🔁 Bullying: rănire cu intenție, care se repetă', '💛 Nu e vina ta! Spune: Oprește-te! și pleacă', '🧑‍🏫 Spune unui adult de încredere', '👥 Martor: nu râd, sunt alături, cer ajutor'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Bullying-ul e cu intenție și se repetă. Nu e vina țintei. Spunem unui adult. Martorii nu râd și sunt alături de cel rănit.' });
  return [
    e('Bullying-ul este o rănire...', 'cu intenție, care se repetă', ['din greșeală, o dată', 'o glumă între prieteni']),
    e('Poreclele spuse zilnic unui coleg sunt bullying...', 'cu vorbe', ['cu fapte', 'online']),
    e('Nu te primim în joc! spus mereu este...', 'excludere', ['o invitație', 'o propunere']),
    e('Mesajele care jignesc pe telefon sunt bullying...', 'online', ['cu fapte', 'de joacă']),
    e('Dacă ești ținta, a cui e vina?', 'nu e vina ta', ['a ta', 'a martorilor']),
    e('A cere ajutor unui adult înseamnă...', 'curaj', ['pârâre', 'slăbiciune']),
    e('Cine are cea mai mare putere de a opri bullying-ul?', 'martorii', ['nimeni', 'doar cel care agresează']),
    e('Primești un mesaj care te jignește. Ce faci?', 'nu răspund și spun unui adult', ['răspund cu jigniri', 'îl trimit altora']),
    e('Ce face un martor curajos?', 'stă lângă cel rănit', ['râde', 'filmează']),
  ];
}
