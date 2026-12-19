// Istorie, clasa a IV-a: Familia și trecutul ei. Ce este familia (rude prin naștere, căsătorie sau adopție; familii
// diferite, toate la fel de adevărate); generațiile (copii, părinți, bunici, străbunici); sursele trecutului familiei
// (amintiri, fotografii, documente, obiecte) și axa timpului unei familii; arborele genealogic (copilul jos, generațiile
// mai vechi deasupra), genealogie, strămoși, urmași; sărbători de familie (ziua de naștere, onomastica, nunta, botezul,
// sărbătorile de iarnă), viața de zi cu zi și timpul liber de acum aproape o sută de ani față de azi (lampa cu gaz,
// fântâna, cuptorul, șezătoarea). Formulat incluziv: arborele se poate face și cu persoanele apropiate. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istoria-familiei', titlu: 'Familia: trecutul ei, arborele genealogic și viața de zi cu zi', icon: '🌳', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-familia'] };
export const CAPITOLE = ['Pornim', 'Familia și trecutul ei', 'Arborele genealogic', 'Sărbători și zile obișnuite', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 17) => ({ k, w, x, y, m, c: '#ffffff' });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', g = 700) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="${g}" fill="${fill}" text-anchor="middle">${t}</text>`;

// arborele genealogic: rândurile de sus în jos (4 bunici, 2 părinți, copilul); nivel = câte rânduri se văd, de jos
const casuta = (cx, y, [rol, nume, an], lum) => `<rect x="${cx - 68}" y="${y}" width="136" height="66" rx="12" fill="${lum ? '#fde68a' : '#dcfce7'}" stroke="#166534" stroke-width="2.5"/>${txt(cx, y + 20, rol, 14, '#475569', 400)}${txt(cx, y + 41, nume, 18)}${an ? txt(cx, y + 59, an, 14, '#475569', 400) : ''}`;
const ram = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>`;
const BUNICI = [['bunica', 'Elena', '1958'], ['bunicul', 'Gheorghe', '1955'], ['bunica', 'Maria', '1960'], ['bunicul', 'Vasile', '1957']];
const PARINTI = [['mama', 'Irina', '1988'], ['tata', 'Radu', '1986']];
const COPIL = ['copilul', 'Tudor', '2016'];
const arbore = (nivel, lum = []) => {
  const Y = [8, 116, 224], XS = [78, 222, 378, 522], XP = [150, 450];
  let s = casuta(300, Y[2], COPIL, lum.includes('copil'));
  if (nivel >= 2) s = ram(150, 182, 150, 203) + ram(450, 182, 450, 203) + ram(150, 203, 450, 203) + ram(300, 203, 300, 224) + s + PARINTI.map((p, i) => casuta(XP[i], Y[1], p, lum.includes('parinti'))).join('');
  if (nivel >= 3) s = [0, 2].map((i) => ram(XS[i], 74, XS[i], 95) + ram(XS[i + 1], 74, XS[i + 1], 95) + ram(XS[i], 95, XS[i + 1], 95) + ram(XP[i / 2], 95, XP[i / 2], 116)).join('') + s + BUNICI.map((p, i) => casuta(XS[i], Y[0], p, lum.includes('bunici'))).join('');
  return { k: 'arb', img: svg(s, 600, 300), x: 312, y: 178, m: 600, h: 300 };
};

// axa timpului familiei lui Tudor: 1950 – 2030, din zece în zece ani
const A0 = 1950, A1 = 2030, X0 = 40, X1 = 560;
const xAn = (an) => Math.round(X0 + ((an - A0) / (A1 - A0)) * (X1 - X0));
const axaFamiliei = (lum) => {
  let s = `<line x1="16" y1="90" x2="580" y2="90" stroke="#fff8dc" stroke-width="5"/><polygon points="580,80 598,90 580,100" fill="#fff8dc"/>`;
  for (let a = A0; a <= A1; a += 10) s += `<line x1="${xAn(a)}" y1="80" x2="${xAn(a)}" y2="100" stroke="#fff8dc" stroke-width="3"/>${txt(xAn(a), 124, a, 14, '#fde68a', 400)}`;
  for (const [nume, an] of [['bunica Elena', 1958], ['mama Irina', 1988], ['Tudor', 2016]]) {
    const c = lum === nume ? '#fbbf24' : '#ffffff';
    s += `<circle cx="${xAn(an)}" cy="90" r="10" fill="${c}"/>${txt(xAn(an), 30, nume, 17, c)}${txt(xAn(an), 56, an, 17, c)}`;
  }
  return { k: 'axa', img: svg(s, 600, 140), x: 312, y: 170, m: 600, h: 140 };
};

// tabelul: atunci și acum
const tabel = (randuri, lum = -1) => {
  const W = 600, CW = [130, 235, 235], RH = 40;
  let s = '', y = 0;
  const rand = (cel, fill, g) => {
    let x = 0;
    cel.forEach((c, i) => { s += `<rect x="${x + 1}" y="${y + 1}" width="${CW[i] - 2}" height="${RH - 2}" fill="${fill}" stroke="#94a3b8" stroke-width="1.5"/>${txt(x + CW[i] / 2, y + 26, c, 16, '#1f2937', g)}`; x += CW[i]; });
    y += RH;
  };
  rand(['', 'acum aproape 100 de ani', 'azi'], '#fde68a', 700);
  randuri.forEach((r, i) => rand(r, i === lum ? '#fcd34d' : '#ffffff', 400));
  return { k: 'tab', img: svg(s, W, y + 2), x: 312, y: 40 + (y + 2) / 2, m: W, h: y + 2 };
};
const IERI = [['lumina', 'lampa cu gaz', 'becul electric'], ['apa', 'de la fântână', 'de la robinet'], ['pâinea', 'coaptă acasă, în cuptor', 'mai ales de la brutărie'], ['seara', 'la șezătoare', 'televizor, internet']];

const START = [ob('s1', '🏠', 'familia', 150, 150, 100), ob('s2', '📷', 'fotografii vechi', 312, 150, 100), ob('s3', '⏳', 'trecutul', 474, 150, 100)];
const FAMILII = [
  ob('f1', '👨‍👩‍👧', 'mama și tata', 110, 90, 76), ob('f2', '👩‍👦', 'un părinte', 312, 90, 76), ob('f3', '🧓', 'cu bunicii', 514, 90, 76),
  ob('f4', '💞', 'familie adoptivă', 200, 220, 76), ob('f5', '📱', 'părinte departe', 430, 220, 76),
  et('f6', 'toate sunt familii adevărate', 312, 350, '#bbf7d0', 20),
];
const GENERATII = [
  et('g1', 'străbunicii', 312, 60, '#d6b48a', 22), et('g2', 'bunicii', 312, 140, '#e7cfa4', 22),
  et('g3', 'părinții', 312, 220, '#f5e6c4', 22), et('g4', 'copiii', 312, 300, '#fef9e7', 22),
  ALB('g5', '⬆ mai demult', 500, 60), ALB('g6', '⬇ mai aproape de azi', 140, 300),
];
const SURSE = [ob('u1', '🗣️', 'amintiri', 125, 150, 84), ob('u2', '📷', 'fotografii', 250, 150, 84), ob('u3', '📄', 'documente', 374, 150, 84), ob('u4', '🕰️', 'obiecte', 499, 150, 84), et('u5', 'din ele aflăm trecutul familiei', 312, 310, '#fde68a', 20)];
const TERMENI = [
  et('t1', 'genealogie: știința originii familiilor', 312, 90, '#fde68a', 19),
  et('t2', 'strămoși: cei care au trăit înaintea noastră', 312, 180, '#bbf7d0', 19),
  et('t3', 'urmași: cei care vin după noi', 312, 270, '#bfdbfe', 19),
];
const SARBATORI = [ob('b1', '🎂', 'ziua de naștere', 180, 80, 70), ob('b2', '📛', 'ziua numelui', 444, 80, 70), ob('b3', '💍', 'nunta, botezul', 180, 210, 70), ob('b4', '🎄', 'sărbători de iarnă', 444, 210, 70), et('b5', 'rudele se adună și își spun amintiri', 312, 340, '#fde68a', 20)];
const TIMP_LIBER = [ob('l1', '🏃', 'jocuri în curte', 125, 150, 84), ob('l2', '🧶', 'șezătoarea', 312, 150, 84), ob('l3', '🎶', 'cântece și povești', 499, 150, 84)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi pornim spre o istorie foarte apropiată de noi: istoria familiei.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Și familia are o istorie? Credeam că istoria vorbește doar despre regi și cetăți.' },
  { c: 'B', poza: 'arata', t: 'Are, și încă una frumoasă! Fiecare om are un trecut: unde s-a născut, cum a crescut, ce a muncit. Istoria țării este făcută și din milioane de astfel de povești de familie.' },

  // Familia și trecutul ei
  { cap: 1, c: 'B', poza: 'arata', t: 'Familia este grupul de oameni legați prin naștere, prin căsătorie sau prin adopție, care țin unii la alții și se îngrijesc unii de alții.', s: { obiecte: FAMILII.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Familiile sunt foarte diferite. Unii copii cresc cu mama și cu tata, alții cu un singur părinte sau cu bunicii. Unii au fost adoptați, iar alții au un părinte care lucrează departe și vorbesc des la telefon. Toate acestea sunt familii adevărate.', s: { obiecte: FAMILII } },
  { c: 'B', poza: 'arata', t: 'Într-o familie trăiesc mai multe generații. O generație cuprinde oamenii născuți cam în aceeași perioadă. Copiii sunt o generație, părinții alta, bunicii alta, iar străbunicii, una și mai veche.', s: { obiecte: GENERATII } },
  { c: 'B', q: { text: 'Care generație este cea mai veche?', var: ['străbunicii', 'părinții', 'copiii'], corect: 'străbunicii', bine: 'Corect! Străbunicii sunt părinții bunicilor, deci au trăit cel mai demult.', rau: 'Cea mai veche generație este a străbunicilor: ei sunt părinții bunicilor.' }, s: { obiecte: cu(GENERATII, 'g1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'De unde aflăm trecutul familiei? Din amintirile celor mai în vârstă, din fotografii vechi, din documente, cum este certificatul de naștere, și din obiectele păstrate în casă.', s: { obiecte: SURSE } },
  { c: 'C', poza: 'gandeste', t: 'Acasă avem o cutie cu fotografii vechi, alb-negru. Pe spatele unora e scris un an!' },
  { c: 'B', poza: 'arata', t: 'Minunat! Anul ne ajută să punem amintirile în ordine, pe axa timpului. Uite axa familiei lui Tudor: bunica Elena s-a născut în anul o mie nouă sute cincizeci și opt, mama lui în o mie nouă sute optzeci și opt, iar Tudor în două mii șaisprezece.', s: { obiecte: [axaFamiliei()] } },
  { c: 'B', q: { text: 'Pe axa familiei lui Tudor, cine s-a născut primul?', var: ['bunica Elena', 'mama Irina', 'Tudor'], corect: 'bunica Elena', bine: 'Bravo! Anul bunicii este cel mai mic, iar pe axă stă cel mai la stânga, adică cel mai departe în trecut.', rau: 'Primul s-a născut cel cu anul cel mai mic. Pe axă, el stă cel mai la stânga: bunica Elena.' }, s: { obiecte: [axaFamiliei('bunica Elena')] } },

  // Arborele genealogic
  { cap: 2, c: 'B', poza: 'arata', t: 'Rudele unei familii le putem arăta pe un desen numit arborele genealogic. Seamănă cu un copac: Tudor stă jos, la trunchi, iar deasupra lui stau părinții, mama Irina și tata Radu, pe același rând.', s: { obiecte: [arbore(2, ['copil'])] } },
  { c: 'B', poza: 'arata', t: 'Mai sus, ramurile urcă spre părinții fiecăruia dintre ei: bunicii lui Tudor. Fiecare rând al arborelui este o generație, iar cu cât urcăm, cu atât mergem mai departe în trecut.', s: { obiecte: [arbore(3)] } },
  { c: 'B', q: { text: 'În arborele genealogic, unde îi scriem pe bunici?', var: ['deasupra părinților', 'sub copil', 'lângă copil'], corect: 'deasupra părinților', bine: 'Corect! Bunicii sunt părinții părinților, așa că stau pe rândul de deasupra lor.', rau: 'Bunicii sunt părinții mamei și ai tatălui, deci stau pe rândul de deasupra părinților.' }, s: { obiecte: [arbore(3, ['bunici'])] } },
  { c: 'B', poza: 'arata', t: 'Cuvântul genealogic vine de la genealogie, știința care cercetează originea familiilor. Cei care au trăit în familie înaintea noastră se numesc strămoși, iar cei care vin după noi se numesc urmași.', s: { obiecte: TERMENI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu știu numele tuturor? Sau dacă familia mea arată altfel decât a lui Tudor?' },
  { c: 'B', poza: 'arata', t: 'Nu e nicio problemă. Arborele îl faci cu ce știi și cu persoanele apropiate care te cresc și te iubesc. Unde nu știi un nume, lași o căsuță goală sau desenezi o frunză, și poți cere ajutorul unui adult din familie.' },
  { c: 'B', q: { text: 'Cum se numesc cei care au trăit în familie înaintea noastră?', var: ['strămoși', 'urmași', 'vecini'], corect: 'strămoși', bine: 'Bravo! Strămoșii sunt înaintașii noștri: străbunicii și cei dinaintea lor.', rau: 'Înaintașii noștri se numesc strămoși. Urmașii sunt cei care vin după noi.' }, s: { obiecte: cu(TERMENI, 't2', { lumina: true }) } },

  // Sărbători și zile obișnuite
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare familie are sărbătorile ei: ziua de naștere, ziua numelui, o nuntă sau un botez, sărbătorile de iarnă. Atunci rudele se adună, uneori venind de departe, și își povestesc amintiri.', s: { obiecte: SARBATORI } },
  { c: 'B', q: { text: 'Cum se numește sărbătoarea zilei numelui?', var: ['onomastica', 'aniversarea nunții', 'botezul'], corect: 'onomastica', bine: 'Corect! Onomastica este ziua numelui, sărbătorită în multe familii.', rau: 'Ziua numelui se numește onomastică. Ziua de naștere este altă sărbătoare.' }, s: { obiecte: cu(SARBATORI, 'b2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și viața de zi cu zi s-a schimbat mult. Acum aproape o sută de ani, în multe sate nu era curent electric. Seara se aprindea lampa cu gaz, apa se aducea de la fântână, iar pâinea se cocea în cuptorul din curte.', s: { obiecte: [tabel(IERI)] } },
  { c: 'B', q: { text: 'Cu ce își făcea lumină seara o familie de la sat, acum aproape o sută de ani?', var: ['cu lampa cu gaz', 'cu becul electric', 'cu lanterna telefonului'], corect: 'cu lampa cu gaz', bine: 'Bravo! În multe sate nu exista încă electricitate, așa că oamenii foloseau lampa cu gaz.', rau: 'Atunci, în multe sate nu era curent electric. Lumina venea de la lampa cu gaz.' }, s: { obiecte: [tabel(IERI, 0)] } },
  { c: 'B', poza: 'arata', t: 'Și timpul liber arăta altfel. Copiii se jucau în curte cu mingi din cârpe, de-a v-ați ascunselea sau șotron. Seara, oamenii din sat se adunau la șezătoare: lucrau împreună, cântau și spuneau povești.', s: { obiecte: TIMP_LIBER } },
  { c: 'C', poza: 'bucuros', t: 'Am să întreb pe cineva mai în vârstă din familie cum își petrecea timpul în copilărie!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: și familia ta are o istorie, pe care o poți afla și păstra.', s: { obiecte: [], card: { titlu: '⭐ Istoria familiei', randuri: ['Familia: oameni apropiați care se îngrijesc unii de alții.', 'Generații: copii, părinți, bunici, străbunici.', 'Arborele genealogic arată rudele, pe generații.', 'Aflăm trecutul din amintiri, fotografii, documente.', 'Sărbătorile și viața de zi cu zi se schimbă în timp.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Arborele genealogic arată rudele pe generații: copilul jos, apoi părinții, bunicii și străbunicii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce arată arborele genealogic?', null, 'rudele, pe generații', ['drumul spre școală', 'copacii din curte']),
    e('Cum se numesc cei care vin după noi în familie?', null, 'urmași', ['strămoși', 'vecini'], 'Urmașii sunt cei care vin după noi. Strămoșii au trăit înaintea noastră.'),
    e('Care dintre acestea ne ajută să aflăm trecutul familiei?', null, 'o fotografie veche', ['un desen animat', 'o reclamă'], 'Fotografiile vechi, documentele, obiectele și amintirile sunt mărturii ale trecutului.'),
    e('Care generație a trăit mai demult?', null, 'bunicii', ['părinții', 'copiii'], 'Bunicii sunt părinții părinților, deci s-au născut înaintea lor.'),
    e('Bunica s-a născut în 1958, iar mama în 1988. Cine s-a născut prima?', 'Bunica s-a născut în anul o mie nouă sute cincizeci și opt, iar mama, în anul o mie nouă sute optzeci și opt. Cine s-a născut prima?', 'bunica', ['mama', 'amândouă odată'], 'Anul mai mic este mai departe în trecut. Bunica s-a născut cu treizeci de ani înaintea mamei.'),
    e('De unde se aducea apa în multe sate, acum aproape o sută de ani?', null, 'de la fântână', ['de la robinet', 'din sticle'], 'Atunci, în multe sate nu era apă curentă: oamenii o aduceau de la fântână.'),
  ];
}
