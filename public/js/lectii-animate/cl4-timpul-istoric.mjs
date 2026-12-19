// Istorie, clasa a IV-a: Trecut și prezent – timpul în istorie. Trecutul, prezentul și viitorul; istoria cercetează
// trecutul oamenilor; unitățile timpului istoric (deceniu = 10 ani, secol = 100 de ani, mileniu = 1 000 de ani); trăim în
// secolul al XXI-lea și în mileniul al III-lea; cele cinci epoci istorice (Preistoria, Antichitatea, Evul Mediu, Epoca
// modernă, Epoca contemporană), cu exemple din istoria noastră; axa timpului (mai vechi la stânga, săgeata spre viitor),
// cu Ștefan cel Mare (1457), Mihai Viteazul (1600), Unirea Principatelor (1859), Marea Unire (1918); secolul unui an.
// Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-timpul-istoric', titlu: 'Trecut și prezent: deceniu, secol, mileniu, epoci istorice', icon: '⏳', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-timpul-istoric'] };
export const CAPITOLE = ['Pornim', 'Unitățile timpului', 'Epocile istorice', 'Axa timpului', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;

const START = [ob('s1', '⏳', '', 200, 150, 120), ob('s2', '📜', 'întâmplări din trecut', 430, 150, 100)];
const TPV = [
  et('tr', 'TRECUT', 130, 130, '#fde68a', 26), et('pr', 'PREZENT', 312, 130, '#bbf7d0', 26), et('vi', 'VIITOR', 494, 130, '#bfdbfe', 26),
  ALB('tr2', 'ieri, demult', 130, 200), ALB('pr2', 'acum', 312, 200), ALB('vi2', 'mâine, la anul', 494, 200),
  ALB('sg', '━━━━━━━━━━━━━━━━━━━━━━━━➜', 312, 260, 24),
];
const SCARA = [ob('u1', '🎂', 'an', 100, 120, 60), ob('u2', '🔟', 'deceniu', 240, 120, 60), ob('u3', '💯', 'secol', 384, 120, 60), ob('u4', '🏺', 'mileniu', 524, 120, 60)];
const EPOCI = [
  et('e1', '🪨 Preistoria', 312, 50, '#e5e7eb', 25), et('e2', '🏛️ Antichitatea', 312, 108, '#fde68a', 25), et('e3', '🏰 Evul Mediu', 312, 166, '#fecaca', 25),
  et('e4', '🚂 Epoca modernă', 312, 224, '#bfdbfe', 25), et('e5', '💻 Epoca contemporană', 312, 282, '#bbf7d0', 25),
  ALB('ea', '↓ de la cea mai veche la cea mai nouă', 312, 345, 18),
];

// axa timpului: 1400 – 2000, din sută în sută (între două liniuțe vecine: un secol)
const AN0 = 1400, X0 = 50, PAS = 88;
const xAn = (an) => Math.round(X0 + ((an - AN0) / 100) * PAS);
const AXA = svg(`<line x1="16" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${Array.from({ length: 7 }, (_, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 68, AN0 + i * 100)}`).join('')}`, 624, 80);
const axa = { k: 'axa', img: AXA, x: 312, y: 300, m: 624, h: 80 };
const EV = [['stefan', '👑', 1457, 'Ștefan cel Mare devine domn'], ['mihai', '⚔️', 1600, 'Mihai Viteazul: cele trei țări'], ['cuza', '🤝', 1859, 'Unirea Principatelor'], ['unire', '🇷🇴', 1918, 'Marea Unire']];
const evenimente = (care, lum = [], leg = true) => EV.filter(([k]) => care.includes(k)).flatMap(([k, e, an, nume], i) => [
  { k, e, m: 34, l: String(an), x: xAn(an), y: 212, lumina: lum.includes(k) },
  { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x: xAn(an), y: 266 },
  ...(leg ? [{ k: `${k}-lg`, w: `${an}: ${nume}`, box: true, bg: '#fffbea', m: 16, x: 312, y: 36 + i * 36 }] : []),
]);
const TOATE = ['stefan', 'mihai', 'cuza', 'unire'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi aflăm cum măsoară istoricii timpul și cum așezăm întâmplările de demult în ordinea lor.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Pentru mine, demult înseamnă când eram la grădiniță. Dar când bunica spune demult, se gândește la cu totul altceva!' },
  { c: 'B', poza: 'arata', t: 'Ai dreptate, de aceea avem nevoie de cuvinte exacte. Prezentul este ceea ce trăim acum. Tot ce s-a întâmplat înainte este trecutul, iar ce urmează este viitorul.', s: { obiecte: TPV } },
  { c: 'B', poza: 'arata', t: 'Istoria este știința care cercetează trecutul oamenilor: cum trăiau, ce construiau, ce întâmplări mari au schimbat viața lor. Cel care o studiază se numește istoric.', s: { obiecte: cu(TPV, 'tr', { lumina: true }) } },
  { c: 'B', q: { text: 'Ziua de ieri face parte din:', var: ['trecut', 'prezent', 'viitor'], corect: 'trecut', bine: 'Corect! Ieri s-a terminat deja, deci face parte din trecut.', rau: 'Ieri s-a terminat deja. Tot ce s-a întâmplat înainte de clipa de acum face parte din trecut.' } },

  // Unitățile timpului
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru o vacanță numărăm zilele, iar pentru vârsta noastră, anii. Istoria însă povestește întâmplări de acum sute și mii de ani. De aceea, istoricii folosesc unități de timp mai mari decât anul.', s: { obiecte: SCARA } },
  { c: 'B', poza: 'arata', t: 'Zece ani formează un deceniu. Un copil din clasa a patra a trăit cam un deceniu, pentru că s-a născut acum vreo zece ani.', s: { obiecte: cu(SCARA, 'u2', { lumina: true }), creta: ['1 deceniu = 10 ani'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'O sută de ani formează un secol, adică zece decenii. Un om care împlinește o sută de ani a trăit un secol întreg.', s: { obiecte: cu(SCARA, 'u3', { lumina: true }), creta: ['1 deceniu = 10 ani', '1 secol = 100 de ani = 10 decenii'], cretaY: 220 } },
  { c: 'B', poza: 'arata', t: 'O mie de ani formează un mileniu, adică zece secole. Noi trăim acum în secolul al douăzeci și unulea și în mileniul al treilea.', s: { obiecte: cu(SCARA, 'u4', { lumina: true }), creta: ['1 deceniu = 10 ani', '1 secol = 100 de ani = 10 decenii', '1 mileniu = 1 000 de ani = 10 secole', 'azi: secolul al XXI-lea, mileniul al III-lea'], cretaY: 210 } },
  { c: 'B', q: { text: 'Câți ani are un secol?', var: [100, 10, 1000], corect: 100, bine: 'Bravo! Un secol are o sută de ani, adică zece decenii.', rau: 'Un secol are o sută de ani. Zece ani fac un deceniu, iar o mie de ani, un mileniu.' } },
  { c: 'B', q: { text: 'Cum se numește o perioadă de 10 ani?', rostit: 'Cum se numește o perioadă de zece ani?', var: ['deceniu', 'secol', 'mileniu'], corect: 'deceniu', bine: 'Corect! Zece ani formează un deceniu.', rau: 'Zece ani formează un deceniu. Secolul are o sută de ani, iar mileniul, o mie.' } },

  // Epocile istorice
  { cap: 2, c: 'B', poza: 'arata', t: 'Trecutul oamenilor este foarte lung. De aceea, istoricii l-au împărțit în perioade mari, numite epoci istorice. Sunt cinci, iar fiecare are ceva care o deosebește de celelalte.', s: { obiecte: EPOCI, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Preistoria este cea mai lungă epocă. Oamenii foloseau unelte de piatră, apoi de metal, dar nu știau încă să scrie. Antichitatea începe odată cu apariția scrisului, acum peste cinci mii de ani. În Antichitate au trăit dacii și romanii.', s: { obiecte: cu(EPOCI, ['e1', 'e2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Evul Mediu este vremea cetăților și a voievozilor, ca Mircea cel Bătrân și Ștefan cel Mare. În Epoca modernă apar fabricile și trenurile, iar Moldova și Țara Românească se unesc sub Alexandru Ioan Cuza.', s: { obiecte: cu(EPOCI, ['e3', 'e4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Epoca contemporană este epoca în care trăim și noi, cu avioane, calculatoare și internet. Peste mulți ani, și vremea noastră va fi învățată la istorie!', s: { obiecte: cu(EPOCI, 'e5', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce epocă au trăit dacii?', var: ['Antichitatea', 'Evul Mediu', 'Epoca contemporană'], corect: 'Antichitatea', bine: 'Corect! Dacii și romanii au trăit în Antichitate, acum aproape două mii de ani.', rau: 'Dacii și romanii au trăit în Antichitate. Evul Mediu este vremea voievozilor, iar Epoca contemporană este a noastră.' }, s: { obiecte: cu(EPOCI, 'e2', { lumina: true }) } },

  // Axa timpului
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să vedem ordinea întâmplărilor, folosim axa timpului. Este o linie cu o săgeată spre viitor, pe care anii stau la distanțe egale. Aici, între două liniuțe vecine este un secol.', s: { obiecte: [axa] } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: Ștefan cel Mare a devenit domn al Moldovei în anul o mie patru sute cincizeci și șapte. Îl așezăm după liniuța lui o mie patru sute, cam la jumătatea secolului.', s: { obiecte: [axa, ...evenimente(['stefan'], ['stefan'])] } },
  { c: 'B', poza: 'arata', t: 'Apoi adăugăm unirea lui Mihai Viteazul, din o mie șase sute, Unirea Principatelor, din o mie opt sute cincizeci și nouă, și Marea Unire, din o mie nouă sute optsprezece. Întâmplările mai vechi stau la stânga, cele mai noi, la dreapta.', s: { obiecte: [axa, ...evenimente(TOATE)] } },
  { c: 'C', poza: 'gandeste', t: 'Marea Unire stă cel mai aproape de săgeată, pentru că s-a întâmplat cel mai aproape de zilele noastre!' },
  { c: 'B', q: { text: 'Care dintre aceste întâmplări este cea mai veche?', var: ['Ștefan devine domn', 'Unirea Principatelor', 'Marea Unire'], corect: 'Ștefan devine domn', bine: 'Bravo! Stă cel mai la stânga pe axă: anul o mie patru sute cincizeci și șapte.', rau: 'Cea mai veche întâmplare stă cel mai la stânga pe axă. Este domnia lui Ștefan cel Mare, începută în o mie patru sute cincizeci și șapte.' }, s: { obiecte: [axa, ...evenimente(TOATE, ['stefan'])] } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: în ce secol a fost Marea Unire? Secolul al douăzecilea cuprinde anii de la o mie nouă sute unu până la două mii. Anul o mie nouă sute optsprezece este printre ei. Istoricii scriu secolul cu cifre romane, ca pe tablă.', s: { obiecte: [axa, ...evenimente(TOATE, ['unire'], false)], creta: ['1918 → anii 1901–2000', 'secolul al XX-lea'], cretaY: 58 } },
  { c: 'B', q: { text: 'Unirea Principatelor a fost în anul 1859. În ce secol?', rostit: 'Unirea Principatelor a fost în anul o mie opt sute cincizeci și nouă. În ce secol?', var: ['al nouăsprezecelea', 'al optsprezecelea', 'al douăzecilea'], corect: 'al nouăsprezecelea', bine: 'Corect! Secolul al nouăsprezecelea cuprinde anii de la o mie opt sute unu până la o mie nouă sute.', rau: 'Anul o mie opt sute cincizeci și nouă este între o mie opt sute unu și o mie nouă sute, deci în secolul al nouăsprezecelea.' }, s: { obiecte: [axa, ...evenimente(TOATE, ['cuza'])], creta: [] } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum măsurăm timpul în istorie.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Timpul în istorie', randuri: ['Deceniu: 10 ani. Secol: 100 de ani. Mileniu: 1 000 de ani.', 'Epocile: Preistoria, Antichitatea, Evul Mediu, Epoca modernă, Epoca contemporană.', 'Axa timpului: mai vechi la stânga, mai nou la dreapta.', 'Trăim în secolul al douăzeci și unulea, în mileniul al treilea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deceniu: zece ani. Secol: o sută de ani. Mileniu: o mie de ani.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Câți ani are un deceniu?', null, 10, [100, 1000]),
    e('Câte secole are un mileniu?', null, 'zece secole', ['două secole', 'o sută de secole'], 'Un mileniu are o mie de ani, adică zece secole de câte o sută de ani.'),
    e('În ce epocă au domnit Mircea cel Bătrân și Ștefan cel Mare?', null, 'Evul Mediu', ['Antichitatea', 'Preistoria'], 'Evul Mediu este vremea cetăților și a voievozilor.'),
    e('Pe axa timpului, întâmplările mai vechi stau:', null, 'la stânga', ['la dreapta', 'lângă săgeată'], 'Săgeata arată spre viitor, deci trecutul mai îndepărtat stă la stânga.'),
    e('Marea Unire a fost în anul 1918. În ce secol?', 'Marea Unire a fost în anul o mie nouă sute optsprezece. În ce secol?', 'al douăzecilea', ['al nouăsprezecelea', 'al optsprezecelea'], 'Secolul al douăzecilea cuprinde anii de la o mie nouă sute unu până la două mii.'),
    e('Epoca în care oamenii nu știau încă să scrie:', null, 'Preistoria', ['Antichitatea', 'Epoca modernă'], 'Antichitatea începe odată cu apariția scrisului. Înainte de ea este Preistoria.'),
  ];
}
