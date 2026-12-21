// Istorie, clasa a IV-a (varianta Integrală): Familia — trecutul familiei, sărbători de familie, timpul liber, activitățile
// cotidiene; toată lecția de la școală, spusă concis. Ce știm deja: sursele istorice, axa timpului. Familia (rude prin
// naștere, căsătorie sau adopție), rudele, familia restrânsă și familia largă. Generația (cam 25–30 de ani), genealogia,
// strămoși/înaintași, urmași, arborele genealogic (2 părinți, 4 bunici, 8 străbunici). Sursele istoriei familiei (amintiri,
// documente, fotografii, obiecte) și numele de familie (-escu, -eanu, meseria). Sărbătorile de familie (nașterea, ziua de
// naștere, onomastica, nunta, aniversările, întâlnirile la marile sărbători) și tradițiile de familie. Viața de zi cu zi
// (activitățile cotidiene, atunci și acum) și timpul liber (șezătoarea, hora, jocurile copiilor). Capcane: nu există un
// singur fel de familie; frații pe același rând; amintirile pot greși. Aplicăm: interviul și arborele propriu.
// Formulat incluziv. Varianta De bază: cl4-istoria-familiei. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istoria-familiei-integral', baza: 'cl4-istoria-familiei', titlu: 'Familia: trecutul ei, arborele genealogic și viața de zi cu zi', icon: '🌳', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-familia'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Familia și rudele', 'Arborele genealogic', 'Sursele istoriei familiei', 'Sărbătorile familiei', 'Viața de zi cu zi și timpul liber', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937', g = 700) => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="${g}" fill="${fill}" text-anchor="middle">${t}</text>`;

// o parte din arborele Ilincăi (ramura mamei): străbunici, bunici, mama cu fratele ei și tata, Ilinca
const casuta = (cx, y, [rol, nume, an], lum) => `<rect x="${cx - 68}" y="${y}" width="136" height="66" rx="12" fill="${lum ? '#fde68a' : '#dcfce7'}" stroke="#166534" stroke-width="2.5"/>${txt(cx, y + 20, rol, 14, '#475569', 400)}${txt(cx, y + 41, nume, 18)}${an ? txt(cx, y + 59, an, 14, '#475569', 400) : ''}`;
const ram = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#a16207" stroke-width="5" stroke-linecap="round"/>`;
const OAMENI = {
  ion: [80, 4, ['străbunicul', 'Ion', '1932']], floarea: [240, 4, ['străbunica', 'Floarea', '1935']],
  maria: [160, 100, ['bunica', 'Maria', '1959']], petre: [320, 100, ['bunicul', 'Petre', '1956']],
  dan: [80, 196, ['unchiul', 'Dan', '1990']], ana: [240, 196, ['mama', 'Ana', '1987']], mihai: [470, 196, ['tata', 'Mihai', '1985']],
  ilinca: [355, 292, ['copilul', 'Ilinca', '2015']],
};
const RAMURI = ram(80, 70, 80, 85) + ram(240, 70, 240, 85) + ram(80, 85, 240, 85) + ram(160, 85, 160, 100)
  + ram(160, 166, 160, 176) + ram(320, 166, 320, 176) + ram(160, 176, 320, 176) + ram(240, 176, 240, 186) + ram(80, 186, 240, 186) + ram(80, 186, 80, 196) + ram(240, 186, 240, 196)
  + ram(240, 262, 240, 277) + ram(470, 262, 470, 277) + ram(240, 277, 470, 277) + ram(355, 277, 355, 292);
const arbore = (lum = []) => ({ k: 'arb', img: svg(RAMURI + Object.entries(OAMENI).map(([k, [x, y, p]]) => casuta(x, y, p, lum.includes(k))).join(''), 600, 360), x: 312, y: 186, m: 600, h: 360 });

// tabelul: pe vremea străbunicului și azi
const tabel = (randuri, lum = -1) => {
  const CW = [150, 225, 225], RH = 40;
  let s = '', y = 0;
  const rand = (cel, fill, g) => {
    let x = 0;
    cel.forEach((c, i) => { s += `<rect x="${x + 1}" y="${y + 1}" width="${CW[i] - 2}" height="${RH - 2}" fill="${fill}" stroke="#94a3b8" stroke-width="1.5"/>${txt(x + CW[i] / 2, y + 26, c, 16, '#1f2937', g)}`; x += CW[i]; });
    y += RH;
  };
  rand(['', 'pe vremea străbunicului', 'azi'], '#fde68a', 700);
  randuri.forEach((r, i) => rand(r, i === lum ? '#fcd34d' : '#ffffff', 400));
  return { k: 'tab', img: svg(s, 600, y + 2), x: 312, y: 30 + (y + 2) / 2, m: 600, h: y + 2 };
};
const ZI = [
  ['apa', 'de la fântână', 'de la robinet'], ['lumina', 'lampa cu gaz', 'becul electric'], ['căldura', 'soba cu lemne', 'calorifere, sobe'],
  ['pâinea', 'coaptă în cuptorul casei', 'mai ales cumpărată'], ['rufele', 'spălate de mână', 'mașina de spălat'], ['vești de departe', 'scrisoarea, prin poștă', 'telefonul, mesajele'],
];
const LIBER = [
  ['seara', 'șezătoarea, poveștile', 'cărți, filme, jocuri'], ['duminica', 'hora satului', 'parcul, excursiile'],
  ['jocurile', 'șotron, v-ați ascunselea', 'sport, calculatorul'], ['jucăriile', 'făcute în casă', 'mai ales cumpărate'],
];

// Pornim, Ce știm deja
const CEAS = [ob('c1', '🕰️', 'ceasul vechi', 200, 150, 120), ob('c2', '❓', 'al cui a fost?', 440, 150, 90), et('c3', 'obiectele păstrate sunt mărturii ale trecutului', 312, 320, '#fde68a', 19)];
const STIM = [ob('k1', '✉️', 'scrise', 112, 110, 70), ob('k2', '🏺', 'nescrise', 245, 110, 70), ob('k3', '🗣️', 'orale', 378, 110, 70), ob('k4', '📷', 'în imagini', 512, 110, 70), et('k5', 'surse istorice + axa timpului', 312, 280, '#fde68a', 20)];

// Familia și rudele
const FAM = [ob('f1', '👨‍👩‍👧', 'familia restrânsă', 170, 130, 100), ob('f2', '👵', 'familia largă', 450, 130, 100), et('f3', 'părinții și copiii', 170, 250, '#fffbea', 17), et('f4', 'și bunici, unchi, mătuși, veri', 450, 250, '#fffbea', 17)];
const RUDE = [
  et('r1', 'rude: frați, surori, veri, unchi, mătuși, bunici', 312, 90, '#bbf7d0', 19),
  et('r2', 'rude prin căsătorie: soția unchiului, cumnatul', 312, 180, '#bfdbfe', 19),
  et('r3', 'copilul adoptat: membru deplin al familiei', 312, 270, '#fde68a', 19),
];

// Arborele genealogic
const TERMENI = [
  et('t1', 'GENERAȚIE: cei născuți cam în aceeași perioadă', 312, 60, '#fde68a', 19),
  et('t2', 'între generații: cam 25–30 de ani', 312, 130, '#fde68a', 19),
  et('t3', 'GENEALOGIE: știința originii familiilor', 312, 200, '#bbf7d0', 19),
  et('t4', 'STRĂMOȘI, ÎNAINTAȘI: cei dinaintea noastră', 312, 270, '#bbf7d0', 19),
  et('t5', 'URMAȘI: cei care vin după noi', 312, 340, '#bfdbfe', 19),
];
const DUBLU = [
  et('d1', 'eu: 1', 80, 150, '#fef9e7', 22), { k: 'd5', w: '➜', x: 150, y: 150, m: 30, c: '#16a34a' },
  et('d2', 'părinți: 2', 240, 150, '#f5e6c4', 22), { k: 'd6', w: '➜', x: 330, y: 150, m: 30, c: '#16a34a' },
  et('d3', 'bunici: 4', 420, 150, '#e7cfa4', 22), { k: 'd7', w: '➜', x: 420, y: 205, m: 30, c: '#16a34a' },
  et('d4', 'străbunici: 8', 420, 260, '#d6b48a', 22),
  et('d8', 'la fiecare generație în urmă: de două ori mai mulți', 312, 350, '#fde68a', 18),
];

// Sursele
const SURSE = [
  ob('s1', '🗣️', 'amintiri', 125, 110, 80), ob('s2', '📄', 'documente', 250, 110, 80), ob('s3', '📷', 'fotografii', 374, 110, 80), ob('s4', '🕰️', 'obiecte', 499, 110, 80),
  et('s5', 'certificatul de naștere, diploma, scrisorile', 312, 250, '#fffbea', 18), et('s6', 'surse orale, scrise, în imagini, obiecte', 312, 310, '#fde68a', 19),
];
const NUME = [
  et('n1', 'Ionescu ➜ al lui Ion', 312, 80, '#fde68a', 21),
  et('n2', 'Munteanu ➜ venit de la munte', 312, 170, '#bbf7d0', 21),
  et('n3', 'Morariu ➜ meseria de morar', 312, 260, '#bfdbfe', 21),
];

// Sărbătorile
const SARB = [
  ob('b1', '👶', 'nașterea', 90, 110, 64), ob('b2', '🎂', 'ziua de naștere', 200, 110, 64), ob('b3', '📛', 'onomastica', 310, 110, 64), ob('b4', '💍', 'nunta', 420, 110, 64), ob('b5', '🎓', 'absolvirea', 535, 110, 64),
  et('b6', 'ONOMASTICA: ziua numelui', 312, 260, '#fde68a', 20), et('b7', 'ANIVERSARE: sărbătorim din nou, în fiecare an', 312, 320, '#fffbea', 17),
];
const TRADITII = [ob('o1', '🍞', 'o rețetă', 125, 140, 84), ob('o2', '🎶', 'un cântec', 312, 140, 84), ob('o3', '🧵', 'un ștergar', 499, 140, 84), et('o4', 'TRADIȚIE DE FAMILIE: trece din generație în generație', 312, 300, '#fde68a', 17)];

// Aplicăm
const INTERVIU = [
  et('i1', 'Unde și când te-ai născut?', 312, 50, '#ffffff', 20),
  et('i2', 'Cum arăta casa copilăriei tale?', 312, 115, '#ffffff', 20),
  et('i3', 'Cu ce te jucai? Ce făceai seara?', 312, 180, '#ffffff', 20),
  et('i4', 'Ce sărbătoare de familie îți plăcea?', 312, 245, '#ffffff', 20),
  et('i5', 'Ai un obiect sau o fotografie de atunci?', 312, 310, '#ffffff', 20),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi parcurgem toată lecția despre istoria familiei: rudele, arborele genealogic, sărbătorile familiei și viața de zi cu zi de altădată.' },
  { c: 'C', poza: 'gandeste', t: 'Acasă avem un ceas vechi, care nici nu mai merge. Totuși, nimeni nu vrea să-l arunce. De ce?', s: { obiecte: CEAS.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Pentru că ceasul are o poveste! Poate a fost al unui străbunic. Obiectele, fotografiile și amintirile păstrate în familie sunt mărturii ale trecutului. Iar istoria fiecărei familii face parte din istoria mare a țării.', s: { obiecte: CEAS } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai învățat deja că sursele istorice sunt scrise, nescrise, orale și în imagini. Ai învățat și să așezi întâmplările pe axa timpului. Azi le folosim pe toate pentru cea mai apropiată istorie: a familiei tale.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'O fotografie veche a bunicilor este o sursă:', var: ['în imagini', 'orală', 'scrisă'], corect: 'în imagini', bine: 'Corect! Fotografiile, picturile și filmele vechi sunt surse în imagini.', rau: 'Fotografia nu e un text și nici o povestire. Este o sursă în imagini.' }, s: { obiecte: cu(STIM, 'k4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce putem afla dintr-un obiect vechi păstrat în familie?', var: ['o poveste din trecut', 'vremea de mâine', 'prețurile de azi'], corect: 'o poveste din trecut', bine: 'Bravo! Un obiect vechi ne spune cine l-a folosit, cum și când.', rau: 'Un obiect vechi este o mărturie a trecutului: ne spune cine l-a folosit și cum trăia.' }, s: { obiecte: CEAS } },

  // Familia și rudele
  { cap: 2, c: 'B', poza: 'arata', t: 'Familia este grupul de oameni legați prin naștere, prin căsătorie sau prin adopție, care țin unii la alții și se îngrijesc unii de alții. Familia restrânsă cuprinde părinții și copiii. Familia largă îi cuprinde și pe bunici, unchi, mătuși și veri.', s: { obiecte: FAM } },
  { c: 'B', poza: 'arata', t: 'Persoanele din aceeași familie sunt rude. Unele devin rude prin căsătorie, de exemplu soția unui unchi. Iar un copil adoptat este membru deplin al familiei.', s: { obiecte: RUDE } },
  { c: 'C', poza: 'gandeste', t: 'Și pe vremuri, familiile erau la fel de mari ca acum?' },
  { c: 'B', poza: 'arata', t: 'Acum o sută de ani, la sat, multe familii aveau mai mulți copii, iar bunicii locuiau adesea în aceeași casă cu părinții și nepoții. Azi, multe familii sunt mai mici, iar rudele locuiesc uneori departe unele de altele.', s: { obiecte: cu(FAM, 'f2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce cuprinde familia restrânsă?', var: ['părinții și copiii', 'toți vecinii', 'toți colegii de clasă'], corect: 'părinții și copiii', bine: 'Corect! Familia largă îi adaugă pe bunici, unchi, mătuși și veri.', rau: 'Familia restrânsă cuprinde părinții și copiii. Vecinii și colegii nu sunt rude.' }, s: { obiecte: cu(FAM, 'f1', { lumina: true }) } },

  // Arborele genealogic
  { cap: 3, c: 'B', poza: 'arata', t: 'O generație cuprinde oamenii născuți cam în aceeași perioadă. Între o generație și următoarea trec, de obicei, cam douăzeci și cinci sau treizeci de ani. Știința care cercetează originea familiilor se numește genealogie.', s: { obiecte: TERMENI.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Cei care au trăit înaintea noastră în familie se numesc strămoși sau înaintași, iar cei care vin după noi, urmași. Peste mulți ani, tu vei fi strămoșul cuiva!', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Rudele se pot desena într-un arbore genealogic. Iată o parte din arborele Ilincăi. Ilinca stă jos. Deasupra ei, părinții. Mai sus, bunicii, iar sus de tot, străbunicii. Fiecare rând este o generație.', s: { obiecte: [arbore(['ilinca'])] } },
  { c: 'C', poza: 'gandeste', t: 'De ce se numește arbore?' },
  { c: 'B', poza: 'arata', t: 'Pentru că seamănă cu un copac cu multe ramuri. Fiecare om are doi părinți, patru bunici și opt străbunici. La fiecare generație în urmă, numărul se dublează, așa că arborele se lățește tot mai mult.', s: { obiecte: DUBLU } },
  { c: 'B', q: { text: 'Câți străbunici are, în total, un om?', var: [8, 4, 16], corect: 8, bine: 'Corect! Patru bunici, iar fiecare bunic are doi părinți: patru ori doi fac opt.', rau: 'Ai patru bunici, iar fiecare dintre ei are doi părinți. Patru ori doi fac opt străbunici.' }, s: { obiecte: cu(DUBLU, 'd4', { lumina: true }) } },
  { c: 'B', q: { text: 'Bunica Maria s-a născut în 1959, iar mama Ana în 1987. Câți ani sunt între ele?', rostit: 'Bunica Maria s-a născut în o mie nouă sute cincizeci și nouă, iar mama Ana, în o mie nouă sute optzeci și șapte. Câți ani sunt între ele?', var: [28, 38, 18], corect: 28, bine: 'Bravo! Douăzeci și opt de ani: cam cât o generație.', rau: 'Scădem anul mai mic din anul mai mare: o mie nouă sute optzeci și șapte minus o mie nouă sute cincizeci și nouă fac douăzeci și opt.' }, s: { obiecte: [arbore(['maria', 'ana'])] } },

  // Sursele istoriei familiei
  { cap: 4, c: 'B', poza: 'arata', t: 'De unde aflăm istoria familiei? Din amintirile povestite de cei mai în vârstă, din documente, ca certificatele de naștere, diplomele și scrisorile, din fotografii și din obiectele păstrate în casă.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'Certificatul de naștere al bunicului este o sursă:', var: ['scrisă', 'orală', 'în imagini'], corect: 'scrisă', bine: 'Corect! Documentele sunt surse scrise.', rau: 'Certificatul este un document scris, deci o sursă scrisă. Amintirile povestite sunt surse orale.' }, s: { obiecte: cu(SURSE, 's2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și numele de familie poate fi o sursă. Prenumele îl alege familia, iar numele de familie trece din generație în generație. Ionescu însemna, la început, al lui Ion. Munteanu arată un strămoș venit de la munte, iar Morariu, meseria de morar.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce însemna, la început, numele de familie Petrescu?', var: ['al lui Petre', 'venit de la munte', 'meseria de morar'], corect: 'al lui Petre', bine: 'Bravo! Ca la Ionescu, terminația arată al cui era strămoșul.', rau: 'Ca la Ionescu, care însemna al lui Ion, Petrescu însemna al lui Petre.' }, s: { obiecte: cu(NUME, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe axa timpului a familiei, cu pasul de un deceniu, așezi anii în care s-au născut rudele tale și întâmplările importante: o nuntă, o mutare, prima zi de școală.' },

  // Sărbătorile familiei
  { cap: 5, c: 'B', poza: 'arata', t: 'Familia are sărbătorile ei. Se bucură la nașterea unui copil, la ziua de naștere și la onomastică, adică ziua numelui. Sărbătorește nunta, apoi aniversarea ei, an de an, sau terminarea școlii.', s: { obiecte: SARB } },
  { c: 'B', poza: 'arata', t: 'La marile sărbători ale anului, ca cele de iarnă, rudele se adună adesea la aceeași masă, chiar dacă locuiesc departe. Și în trecut, nunțile și botezurile adunau tot neamul și țineau uneori mai multe zile.', s: { obiecte: cu(SARB, ['b2', 'b4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce este onomastica?', var: ['ziua numelui', 'ziua de naștere', 'ziua nunții'], corect: 'ziua numelui', bine: 'Corect! De exemplu, cine se numește Ion își serbează onomastica de Sfântul Ion.', rau: 'Onomastica este ziua numelui, nu ziua în care te-ai născut.' }, s: { obiecte: cu(SARB, 'b3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Multe familii au și tradiții proprii: o rețetă de prăjitură, un cântec, un ștergar cusut de o străbunică. Ele trec din generație în generație și le simțim cel mai bine la sărbători.', s: { obiecte: TRADITII } },
  { c: 'B', q: { text: 'O rețetă păstrată de la o străbunică și gătită și azi este:', var: ['o tradiție de familie', 'o lege', 'un document oficial'], corect: 'o tradiție de familie', bine: 'Bravo! Un obicei păstrat din generație în generație este o tradiție.', rau: 'Un obicei care trece din generație în generație se numește tradiție de familie.' }, s: { obiecte: cu(TRADITII, 'o1', { lumina: true }) } },

  // Viața de zi cu zi și timpul liber
  { cap: 6, c: 'B', poza: 'arata', t: 'Activitățile de zi cu zi se numesc activități cotidiene. Ilinca a vorbit cu bunica și a făcut un tabel: cum erau ele la sat pe vremea străbunicului Ion și cum sunt azi.', s: { obiecte: [tabel(ZI)] } },
  { c: 'B', poza: 'arata', t: 'Pe vremea străbunicului, apa se aducea de la fântână, seara se aprindea lampa cu gaz, iar iarna focul ardea în sobă. Pâinea se cocea în cuptorul casei, iar rufele se spălau de mână.', s: { obiecte: [tabel(ZI, 1)] } },
  { c: 'B', poza: 'arata', t: 'Toată familia muncea: adulții la câmp și în gospodărie, iar copiii ajutau la treburi și îngrijeau animalele. Azi avem curent electric, apă la robinet și multe mașini care ne ușurează munca.', s: { obiecte: [tabel(ZI, 0)] } },
  { c: 'B', q: { text: 'Pe vremea străbunicului, cum primeai vești de la o rudă plecată departe?', var: ['prin scrisoare', 'prin mesaj pe telefon', 'prin e-mail'], corect: 'prin scrisoare', bine: 'Corect! Scrisoarea mergea prin poștă și ajungea uneori după multe zile.', rau: 'Telefoanele mobile și internetul nu existau atunci. Veștile veneau prin scrisori.' }, s: { obiecte: [tabel(ZI, 5)] } },
  { c: 'B', poza: 'arata', t: 'Și timpul liber arăta altfel. Iarna, seara, oamenii se adunau la șezătoare: torceau, cântau și spuneau povești. Duminica, tinerii se prindeau în hora satului. Copiii jucau șotron sau de-a v-ați ascunselea, cu jucării făcute în casă.', s: { obiecte: [tabel(LIBER)] } },
  { c: 'C', poza: 'bucuros', t: 'Și eu joc de-a v-ați ascunselea! Unele jocuri s-au păstrat până azi.' },
  { c: 'B', q: { text: 'Ce era șezătoarea?', var: ['o întâlnire de seară, cu lucru și povești', 'un fel de scaun', 'o școală de oraș'], corect: 'o întâlnire de seară, cu lucru și povești', bine: 'Bravo! La șezătoare se lucra, se cânta și se spuneau povești.', rau: 'Nu e un scaun! Șezătoarea era o întâlnire de seară, la care oamenii lucrau împreună, cântau și spuneau povești.' }, s: { obiecte: [tabel(LIBER, 0)] } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: să credem că există un singur fel de familie. Unele familii au un părinte, altele doi. Unii copii cresc cu bunicii, alții au frați adoptați sau un părinte plecat la muncă departe. Toate sunt familii, cu istoria lor.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană e în arbore: frații stau pe același rând, pentru că sunt din aceeași generație. Unchiul Dan, fratele mamei Ana, nu stă deasupra ei, ci alături.', s: { obiecte: [arbore(['dan', 'ana'])] } },
  { c: 'B', q: { text: 'În arborele genealogic, unde stă fratele tatălui?', var: ['pe rândul tatălui', 'pe rândul bunicilor', 'pe rândul copiilor'], corect: 'pe rândul tatălui', bine: 'Bravo! Frații sunt din aceeași generație, deci stau pe același rând.', rau: 'Frații sunt din aceeași generație. Fratele tatălui stă pe același rând cu tatăl, nu mai sus.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o singură amintire poate să nu fie exactă. Oamenii mai uită sau încurcă anii. De aceea comparăm sursele: ce povestește cineva cu ce scrie pe o fotografie sau într-un document.', s: { obiecte: cu(SURSE, ['s1', 's2'], { lumina: true }) } },
  { c: 'B', q: { text: 'O amintire și un document vechi arată ani diferiți. Ce faci?', var: ['compar cu alte surse', 'aleg anul mai mic', 'nu mai scriu nimic'], corect: 'compar cu alte surse', bine: 'Corect! Cauți și alte surse și vezi ce se potrivește.', rau: 'Nu alegi la întâmplare. Compari cu alte surse, ca un istoric adevărat.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Acum devii istoricul familiei tale. Alegi o persoană mai în vârstă și îi iei un interviu, cu întrebări pregătite dinainte. Notezi răspunsurile și, dacă persoana e de acord, fotografiezi un obiect vechi.', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Apoi desenezi arborele tău: tu pe rândul de jos, deasupra persoanele care te cresc, apoi generațiile mai vechi. Adaugi anii aflați și îi așezi pe axa timpului.', s: { obiecte: [arbore()] } },
  { c: 'C', poza: 'bucuros', t: 'Arborele meu va avea și câteva căsuțe goale, pentru ce n-am aflat încă!' },
  { c: 'B', q: { text: 'Pregătești un interviu cu bunicul. Ce întrebare e potrivită?', var: ['Cu ce te jucai în copilărie?', 'Câți bani ai?', 'De ce ești bătrân?'], corect: 'Cu ce te jucai în copilărie?', bine: 'Bravo! O întrebare politicoasă, despre trecut, care aduce o poveste.', rau: 'Întrebările bune sunt politicoase și despre trecut, de exemplu despre jocurile copilăriei.' }, s: { obiecte: cu(INTERVIU, 'i3', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre istoria familiei.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Familia: rude prin naștere, căsătorie sau adopție.', 'Generația: cam 25 sau 30 de ani între părinți și copii.', 'Arborele genealogic: 2 părinți, 4 bunici, 8 străbunici.', 'Surse: amintiri, documente, fotografii, obiecte, numele.', 'Sărbători de familie: ziua de naștere, onomastica, nunta.', 'Altădată: apă de la fântână, lampa cu gaz, șezătoarea.', 'Frații stau pe același rând; comparăm sursele.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['generație: oameni născuți cam în aceeași perioadă', 'genealogie: știința originii familiilor', 'strămoși (înaintași): cei de dinaintea noastră', 'urmași: cei care vin după noi', 'onomastica: ziua numelui', 'cotidian: de zi cu zi'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Familia: oameni legați prin naștere, căsătorie sau adopție, care se îngrijesc unii de alții.',
    'Între două generații trec cam 25–30 de ani.',
    'Arborele genealogic arată rudele pe generații: 2 părinți, 4 bunici, 8 străbunici. Frații stau pe același rând.',
    'Istoria familiei o aflăm din amintiri, documente, fotografii, obiecte și chiar din numele de familie.',
    'Sărbători de familie: nașterea, ziua de naștere, onomastica, nunta, aniversările.',
    'Pe vremea străbunicilor: apă de la fântână, lampa cu gaz, soba cu lemne; seara, șezătoarea.',
    'Nu există un singur fel de familie; toate au istoria lor.',
  ],
  cuvinte: [
    { cuvant: 'generație', sens: 'oamenii născuți cam în aceeași perioadă' },
    { cuvant: 'genealogie', sens: 'știința care cercetează originea familiilor' },
    { cuvant: 'strămoși (înaintași)', sens: 'cei care au trăit înaintea noastră în familie' },
    { cuvant: 'urmași', sens: 'cei care vin după noi' },
    { cuvant: 'onomastică', sens: 'ziua numelui' },
    { cuvant: 'șezătoare', sens: 'întâlnire de seară, cu lucru, cântece și povești' },
  ],
  intrebari: [
    { q: 'Câți bunici și câți străbunici are un om?', r: '4 bunici și 8 străbunici.' },
    { q: 'Din ce surse afli istoria familiei tale?', r: 'Din amintiri, documente, fotografii și obiecte vechi.' },
    { q: 'Ce făceau oamenii seara, la șezătoare?', r: 'Lucrau împreună, cântau și spuneau povești.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Arborele genealogic arată rudele pe generații; frații stau pe același rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce arată arborele genealogic?', null, 'rudele, pe generații', ['drumul spre școală', 'copacii din curte']),
    e('Cum se numesc cei care au trăit în familie înaintea noastră?', null, 'strămoși', ['urmași', 'vecini'], 'Strămoșii sau înaintașii au trăit înaintea noastră. Urmașii vin după noi.'),
    e('Ce este onomastica?', null, 'ziua numelui', ['ziua de naștere', 'ziua școlii'], 'Onomastica este ziua numelui.'),
    e('De unde se lua apa, la sat, pe vremea străbunicilor?', null, 'de la fântână', ['de la robinet', 'de la magazin'], 'Apa se aducea de la fântână, cu găleata.'),
    // mediu
    e('Câți bunici are, în total, un om?', null, 4, [2, 8], 'Doi părinți, iar fiecare părinte are doi părinți: patru bunici.'),
    e('Cam câți ani trec între două generații?', null, 'cam treizeci de ani', ['cam trei ani', 'cam trei sute de ani'], 'Între părinți și copiii lor sunt, de obicei, cam douăzeci și cinci sau treizeci de ani.'),
    e('Care este o sursă scrisă despre trecutul familiei?', null, 'o scrisoare veche', ['o amintire povestită', 'un ceas vechi'], 'Sursele scrise sunt documentele și scrisorile.'),
    e('Familia largă îi cuprinde și pe:', null, 'bunici, unchi, mătuși, veri', ['colegii de clasă', 'vecinii de bloc'], 'Familia restrânsă: părinții și copiii. Familia largă: și ceilalți membri ai familiei.'),
    e('Ce lumina casa seara, pe vremea străbunicilor?', null, 'lampa cu gaz', ['becul cu senzor', 'lanterna telefonului'], 'Înainte de curentul electric, seara se aprindea lampa cu gaz.'),
    e('Unde stă, în arborele genealogic, sora mamei?', null, 'pe rândul mamei', ['pe rândul bunicilor', 'pe rândul copiilor'], 'Frații și surorile sunt din aceeași generație, deci stau pe același rând.'),
    // de gândire
    e('Străbunicul s-a născut în 1932, iar bunica în 1959. Câți ani sunt între ei?', 'Străbunicul s-a născut în anul o mie nouă sute treizeci și doi, iar bunica, în o mie nouă sute cincizeci și nouă. Câți ani sunt între ei?', 27, [37, 17], 'Scădem anul mai mic din anul mai mare: rezultă douăzeci și șapte de ani.'),
    e('Numele de familie Munteanu arată, la origine, că un strămoș:', null, 'venea de la munte', ['era morar', 'se numea Ion'], 'Terminația arată locul de unde venea strămoșul: de la munte.'),
    e('Bunica spune că s-a mutat în 1970, dar pe fotografie scrie 1972. Ce faci?', 'Bunica spune că s-a mutat în o mie nouă sute șaptezeci, dar pe fotografie scrie o mie nouă sute șaptezeci și doi. Ce faci?', 'caut și alte surse', ['o cert pe bunica', 'rup fotografia'], 'Amintirile pot încurca anii. Compari cu alte surse.'),
    e('Care propoziție este adevărată?', null, 'familiile pot fi foarte diferite', ['toate familiile au exact patru membri', 'doar familiile mari au istorie'], 'Nu există un singur fel de familie. Fiecare are istoria ei.'),
  ];
}
