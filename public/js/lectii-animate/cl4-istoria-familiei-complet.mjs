// Istorie, clasa a IV-a (varianta Completă): Familia și trecutul ei, pe larg. Obiectele păstrate ca mărturii; familia
// (rude prin naștere, căsătorie sau adopție), rudele și rudele prin căsătorie; generația (cam 25–30 de ani); termenii
// genealogie, arbore genealogic, strămoși, înaintași, urmași; dublarea pe generații (2 părinți, 4 bunici, 8 străbunici);
// sursele istoriei familiei (amintiri, documente, fotografii, obiecte); numele de familie (-escu: „al lui”, -eanu: locul,
// meseria); exersăm pe axa timpului (cine e mai vechi, diferența de ani dintre generații, ordinea întâmplărilor) și cu
// tabelul „pe vremea străbunicului / azi”; capcane (nu există un singur fel de familie; frații stau pe același rând;
// o singură amintire poate greși, comparăm sursele); aplicăm: interviul cu o persoană în vârstă, tradițiile de familie,
// arborele propriu, cu căsuțe goale unde nu știm. Formulat incluziv. Varianta De bază: cl4-istoria-familiei. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istoria-familiei-complet', baza: 'cl4-istoria-familiei', titlu: 'Familia: trecutul ei, arborele genealogic și viața de zi cu zi', icon: '🌳', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-familia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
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

// axa timpului familiei Ilincăi: de la A0 la A1, cu o gradație la fiecare `pas` ani
const X0 = 40, X1 = 560;
const axa = (evenimente, lum, k = 'axa', A0 = 1920, A1 = 2030, pas = 10) => {
  const xAn = (an) => Math.round(X0 + ((an - A0) / (A1 - A0)) * (X1 - X0));
  let s = `<line x1="16" y1="90" x2="580" y2="90" stroke="#fff8dc" stroke-width="5"/><polygon points="580,80 598,90 580,100" fill="#fff8dc"/>`;
  for (let a = A0; a <= A1; a += pas) s += `<line x1="${xAn(a)}" y1="80" x2="${xAn(a)}" y2="100" stroke="#fff8dc" stroke-width="3"/>${txt(xAn(a), 124, a, 13, '#fde68a', 400)}`;
  for (const [nume, an] of evenimente) {
    const c = lum === nume ? '#fbbf24' : '#ffffff';
    s += `<circle cx="${xAn(an)}" cy="90" r="10" fill="${c}"/>${txt(xAn(an), 30, nume, 16, c)}${txt(xAn(an), 56, an, 16, c)}`;
  }
  return { k, img: svg(s, 600, 140), x: 312, y: 120, m: 600, h: 140 };
};
const NASTERI = [['străbunicul Ion', 1932], ['bunica Maria', 1959], ['mama Ana', 1987], ['Ilinca', 2015]];
const INTAMPLARI = [['nunta bunicilor', 1980], ['mama începe școala', 1994], ['primii pași ai Ilincăi', 2016]];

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
const IERI = [
  ['lumina', 'lampa cu gaz', 'becul electric'], ['căldura', 'soba cu lemne', 'calorifere, sobe'],
  ['vești de departe', 'scrisoarea, prin poștă', 'telefonul, mesajele'], ['drumul la oraș', 'cu căruța sau pe jos', 'cu mașina, autobuzul'],
  ['jucăriile', 'făcute în casă', 'mai ales cumpărate'],
];

const CEAS = [ob('c1', '🕰️', 'ceasul vechi', 200, 150, 120), ob('c2', '❓', 'al cui a fost?', 440, 150, 90)];
const MARTURII = [...CEAS, et('c3', 'obiectele păstrate sunt mărturii ale trecutului', 312, 320, '#fde68a', 19)];
const RUDE = [
  et('r1', 'rude: frați, surori, veri, unchi, mătuși, bunici', 312, 90, '#bbf7d0', 19),
  et('r2', 'rude prin căsătorie: soția unchiului, cumnatul', 312, 180, '#bfdbfe', 19),
  et('r3', 'copilul adoptat: membru deplin al familiei', 312, 270, '#fde68a', 19),
];
const TERMENI = [
  et('t1', 'generație: cei născuți cam în aceeași perioadă', 312, 60, '#fde68a', 19),
  et('t2', 'între generații: cam 25–30 de ani', 312, 135, '#fde68a', 19),
  et('t3', 'genealogie: știința originii familiilor', 312, 210, '#bbf7d0', 19),
  et('t4', 'strămoși, înaintași: cei dinaintea noastră', 312, 285, '#bbf7d0', 19),
  et('t5', 'urmași: cei care vin după noi', 312, 360, '#bfdbfe', 19),
];
const DUBLU = [
  et('d1', 'eu: 1', 80, 150, '#fef9e7', 22), { k: 'd5', w: '➜', x: 150, y: 150, m: 30, c: '#16a34a' },
  et('d2', 'părinți: 2', 240, 150, '#f5e6c4', 22), { k: 'd6', w: '➜', x: 330, y: 150, m: 30, c: '#16a34a' },
  et('d3', 'bunici: 4', 420, 150, '#e7cfa4', 22), { k: 'd7', w: '➜', x: 420, y: 205, m: 30, c: '#16a34a' },
  et('d4', 'străbunici: 8', 420, 260, '#d6b48a', 22),
  et('d8', 'la fiecare generație în urmă: de două ori mai mulți', 312, 350, '#fde68a', 18),
];
const SURSE = [
  ob('s1', '🗣️', 'amintiri', 125, 110, 80), ob('s2', '📄', 'documente', 250, 110, 80), ob('s3', '📷', 'fotografii', 374, 110, 80), ob('s4', '🕰️', 'obiecte', 499, 110, 80),
  et('s5', 'surse orale, scrise, imagini, obiecte', 312, 270, '#fde68a', 20),
];
const NUME = [
  et('n1', 'Ionescu ➜ al lui Ion', 312, 80, '#fde68a', 21),
  et('n2', 'Munteanu ➜ venit de la munte', 312, 170, '#bbf7d0', 21),
  et('n3', 'Morariu ➜ meseria de morar', 312, 260, '#bfdbfe', 21),
];
const INTERVIU = [
  et('i1', 'Unde și când te-ai născut?', 312, 50, '#ffffff', 20),
  et('i2', 'Cum arăta casa copilăriei tale?', 312, 115, '#ffffff', 20),
  et('i3', 'Cu ce te jucai? Ce făceai seara?', 312, 180, '#ffffff', 20),
  et('i4', 'Ce sărbătoare de familie îți plăcea?', 312, 245, '#ffffff', 20),
  et('i5', 'Ai un obiect sau o fotografie de atunci?', 312, 310, '#ffffff', 20),
];
const TRADITII = [ob('o1', '🍞', 'o rețetă', 125, 150, 84), ob('o2', '🎶', 'un cântec', 312, 150, 84), ob('o3', '🧵', 'un ștergar', 499, 150, 84), et('o4', 'tradiții de familie: trec din generație în generație', 312, 310, '#fde68a', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi, clepsidra care ține minte trecutul. Azi devenim detectivi ai timpului într-un loc foarte apropiat: familia.' },
  { c: 'C', poza: 'gandeste', t: 'Acasă avem un ceas vechi, care nici nu mai merge. Totuși, nimeni nu vrea să-l arunce. De ce?', s: { obiecte: CEAS } },
  { c: 'B', poza: 'arata', t: 'Pentru că ceasul are o poveste! Poate a fost al unui străbunic. Obiectele, fotografiile și amintirile păstrate în familie sunt mărturii ale trecutului, iar din ele se poate scrie istoria familiei.', s: { obiecte: MARTURII } },
  { c: 'B', poza: 'arata', t: 'Istoria familiei face parte din istoria mare. Când cineva în vârstă povestește cum era școala pe vremea lui, aflăm și cum trăiau oamenii din țara noastră atunci.' },
  { c: 'B', q: { text: 'Ce putem afla dintr-un obiect vechi păstrat în familie?', var: ['o poveste din trecut', 'vremea de mâine', 'prețurile de azi'], corect: 'o poveste din trecut', bine: 'Bravo! Un obiect vechi ne spune cine l-a folosit, cum și când.', rau: 'Un obiect vechi este o mărturie a trecutului: ne spune cine l-a folosit și cum trăia.' }, s: { obiecte: cu(MARTURII, 'c1', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Familia este grupul de oameni legați prin naștere, prin căsătorie sau prin adopție, care țin unii la alții și se îngrijesc unii de alții. Familiile sunt mari sau mici, iar fiecare are istoria ei.' },
  { c: 'B', poza: 'arata', t: 'Persoanele din aceeași familie sunt rude: frați, surori, veri, unchi, mătuși, bunici. Unele devin rude prin căsătorie, de exemplu soția unui unchi. Iar un copil adoptat este membru deplin al familiei.', s: { obiecte: RUDE } },
  { c: 'B', poza: 'arata', t: 'O generație cuprinde oamenii născuți cam în aceeași perioadă. Între o generație și următoarea trec, de obicei, cam douăzeci și cinci sau treizeci de ani. Știința care cercetează originea familiilor se numește genealogie.', s: { obiecte: TERMENI.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Cei care au trăit înaintea noastră se numesc strămoși sau înaintași, iar cei care vin după noi, urmași. Peste mulți ani, tu vei fi strămoșul cuiva!', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Uite o parte din arborele genealogic al Ilincăi, pe ramura mamei. Ilinca stă jos. Deasupra ei, părinții. Mai sus, bunicii, iar sus de tot, străbunicii. Fiecare rând este o generație.', s: { obiecte: [arbore(['ilinca'])] } },
  { c: 'B', poza: 'arata', t: 'Fiecare om are doi părinți, patru bunici și opt străbunici. La fiecare generație în urmă, numărul se dublează. De aceea, un arbore complet se lățește tot mai mult spre ramurile de sus.', s: { obiecte: DUBLU } },
  { c: 'B', q: { text: 'Câți străbunici are, în total, un om?', var: [8, 4, 16], corect: 8, bine: 'Corect! Patru bunici, iar fiecare bunic are doi părinți: patru ori doi fac opt.', rau: 'Ai patru bunici, iar fiecare dintre ei are doi părinți. Patru ori doi fac opt străbunici.' }, s: { obiecte: cu(DUBLU, 'd4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Istoricii numesc surse istorice tot ce ne ajută să aflăm trecutul. Pentru familie avem surse orale, adică amintirile povestite, surse scrise, ca documentele și scrisorile, imagini, adică fotografii, și obiecte.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Și numele de familie poate fi o sursă. Prenumele îl alege familia, iar numele de familie trece din generație în generație. Ionescu însemna, la început, al lui Ion. Munteanu arată un strămoș venit de la munte, iar Morariu, meseria de morar.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Ce însemna, la început, numele de familie Petrescu?', var: ['al lui Petre', 'venit de la munte', 'meseria de morar'], corect: 'al lui Petre', bine: 'Bravo! Ca la Ionescu, terminația arată al cui era strămoșul: al lui Petre.', rau: 'Ca la Ionescu, care însemna al lui Ion, Petrescu însemna al lui Petre.' }, s: { obiecte: cu(NUME, 'n1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Pe tablă este axa familiei Ilincăi, cu anii în care s-au născut străbunicul Ion, bunica Maria, mama Ana și Ilinca. Cine dintre ei este cel mai vechi?', s: { obiecte: [axa(NASTERI)] } },
  { c: 'C', poza: 'gandeste', t: 'Străbunicul Ion! Anul lui e cel mai mic, iar pe axă stă cel mai la stânga.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Pe axa timpului, ce e mai vechi stă mai la stânga. Acum o socoteală: câți ani avea bunica Maria când s-a născut mama Ana?', s: { obiecte: [axa(NASTERI, 'bunica Maria')] } },
  { c: 'B', q: { text: 'Bunica: 1959. Mama: 1987. Câți ani avea bunica atunci?', rostit: 'Bunica s-a născut în anul o mie nouă sute cincizeci și nouă, iar mama, în o mie nouă sute optzeci și șapte. Câți ani avea bunica atunci?', var: [28, 38, 18], corect: 28, bine: 'Corect! Din anul mai mare scădem anul mai mic și aflăm douăzeci și opt de ani: cam cât o generație.', rau: 'Scădem anul mai mic din cel mai mare. Rezultă douăzeci și opt de ani, cam cât o generație.' }, s: { obiecte: [axa(NASTERI, 'mama Ana')] } },
  { c: 'B', q: { text: 'Care întâmplare din familia Ilincăi s-a petrecut cel mai recent?', var: ['primii pași ai Ilincăi', 'mama începe școala', 'nunta bunicilor'], corect: 'primii pași ai Ilincăi', bine: 'Bravo! Cel mai recent e evenimentul cel mai apropiat de azi, adică cel mai la dreapta pe axă.', rau: 'Cel mai recent este evenimentul cel mai apropiat de azi. Pe axă, el stă cel mai la dreapta: primii pași ai Ilincăi.' }, s: { obiecte: [axa(INTAMPLARI, 'primii pași ai Ilincăi', 'axa2', 1975, 2025, 5)] } },
  { c: 'B', poza: 'arata', t: 'Ilinca a mai făcut un tabel, după ce a vorbit cu bunica: cum era viața de zi cu zi la sat pe vremea străbunicului Ion și cum este azi.', s: { obiecte: [tabel(IERI)] } },
  { c: 'B', q: { text: 'Pe vremea străbunicului, cum primeai vești de la o rudă plecată departe?', var: ['prin scrisoare', 'prin mesaj pe telefon', 'prin e-mail'], corect: 'prin scrisoare', bine: 'Corect! Scrisoarea mergea prin poștă și ajungea, uneori, după multe zile.', rau: 'Telefoanele mobile și internetul nu existau atunci. Veștile veneau prin scrisori, trimise prin poștă.' }, s: { obiecte: [tabel(IERI, 2)] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să credem că există un singur fel de familie. Unele familii au un părinte, altele doi. Unii copii cresc cu bunicii, alții au frați adoptați sau un părinte plecat la muncă în altă țară. Toate sunt familii, cu istoria lor.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană e în arbore: frații stau pe același rând, pentru că sunt din aceeași generație. Unchiul Dan, fratele mamei Ana, nu stă deasupra ei, ci alături. Iar străbunicul nu e fratele bunicului, ci părintele bunicului sau al bunicii.', s: { obiecte: [arbore(['dan', 'ana'])] } },
  { c: 'B', q: { text: 'În arborele genealogic, unde stă fratele tatălui?', var: ['pe rândul tatălui', 'pe rândul bunicilor', 'pe rândul copiilor'], corect: 'pe rândul tatălui', bine: 'Bravo! Frații sunt din aceeași generație, deci stau pe același rând.', rau: 'Frații sunt din aceeași generație. Fratele tatălui stă pe același rând cu tatăl, nu mai sus.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o singură amintire poate să nu fie exactă. Oamenii mai uită sau încurcă anii. De aceea, istoricii compară sursele: ce povestește cineva cu ce scrie pe o fotografie sau într-un document.', s: { obiecte: SURSE } },
  { c: 'B', q: { text: 'O amintire și un document vechi arată ani diferiți. Ce faci?', var: ['compar cu alte surse', 'aleg anul mai mic', 'nu mai scriu nimic'], corect: 'compar cu alte surse', bine: 'Corect! Cauți și alte surse, de exemplu o fotografie cu data scrisă, și vezi ce se potrivește.', rau: 'Nu alegi la întâmplare. Compari cu alte surse, ca un istoric adevărat, și vezi care an se potrivește.' }, s: { obiecte: cu(SURSE, ['s1', 's2'], { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum devii istoricul familiei tale. Începi cu un interviu: alegi o persoană mai în vârstă, apropiată de tine, și pregătești întrebările dinainte.', s: { obiecte: INTERVIU.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Întrebi despre casa copilăriei, despre jocuri, despre sărbători. Notezi răspunsurile și, dacă persoana e de acord, fotografiezi un obiect vechi despre care ți-a povestit.', s: { obiecte: INTERVIU } },
  { c: 'B', poza: 'arata', t: 'Vei afla și despre tradițiile familiei: o rețetă, un cântec, un ștergar cusut de o străbunică. Ele trec din generație în generație, iar la sărbătorile de familie, ca ziua de naștere sau onomastica, le simțim cel mai bine.', s: { obiecte: TRADITII } },
  { c: 'B', q: { text: 'O rețetă de prăjitură păstrată de la o străbunică și gătită și azi. Ce este?', var: ['o tradiție de familie', 'o lege', 'un document oficial'], corect: 'o tradiție de familie', bine: 'Bravo! Un obicei păstrat din generație în generație este o tradiție de familie.', rau: 'Un obicei care trece din generație în generație se numește tradiție de familie.' }, s: { obiecte: cu(TRADITII, 'o1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final, desenezi arborele tău: tu pe rândul de jos, deasupra persoanele care te cresc, apoi generațiile mai vechi. Adaugi anii aflați și îi așezi și pe o axă a timpului.', s: { obiecte: [arbore()] } },
  { c: 'C', poza: 'bucuros', t: 'Arborele meu va avea și câteva frunze goale, pentru ce n-am aflat încă!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și istoricii adevărați lasă locuri goale până găsesc o sursă sigură. Poți completa arborele ani la rând.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum se cercetează istoria unei familii.', s: { obiecte: [], card: { titlu: '⭐ Istoria familiei', randuri: ['Familia: rude prin naștere, căsătorie sau adopție.', 'O generație: cam 25 sau 30 de ani.', 'Arborele: 2 părinți, 4 bunici, 8 străbunici.', 'Surse: amintiri, documente, fotografii, obiecte.', 'Tradițiile trec din generație în generație.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Arborele genealogic arată rudele pe generații; frații stau pe același rând.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce arată arborele genealogic?', null, 'rudele, pe generații', ['drumul spre școală', 'copacii din curte']),
    b('Cum se numesc cei care au trăit în familie înaintea noastră?', null, 'strămoși', ['urmași', 'vecini'], 'Strămoșii sau înaintașii au trăit înaintea noastră. Urmașii vin după noi.'),
    b('Care este o sursă scrisă despre trecutul familiei?', null, 'o scrisoare veche', ['o amintire povestită', 'un ceas vechi'], 'Sursele scrise sunt documentele și scrisorile. Amintirile sunt surse orale, iar ceasul este un obiect.'),
    // mediu
    e('Câți bunici are, în total, un om?', null, 4, [2, 8], 'Doi părinți, iar fiecare părinte are la rândul lui doi părinți: patru bunici.'),
    e('Cam câți ani trec între două generații?', null, 'cam treizeci de ani', ['cam trei ani', 'cam trei sute de ani'], 'Între părinți și copiii lor sunt, de obicei, cam douăzeci și cinci sau treizeci de ani.'),
    e('Unde stă, în arborele genealogic, sora mamei?', null, 'pe rândul mamei', ['pe rândul bunicilor', 'pe rândul copiilor'], 'Frații și surorile sunt din aceeași generație, deci stau pe același rând.'),
    // de gândire
    e('Străbunicul s-a născut în 1932, iar bunica în 1959. Câți ani sunt între ei?', 'Străbunicul s-a născut în anul o mie nouă sute treizeci și doi, iar bunica, în o mie nouă sute cincizeci și nouă. Câți ani sunt între ei?', 27, [37, 17], 'Scădem anul mai mic din anul mai mare: rezultă douăzeci și șapte de ani.'),
    e('Numele de familie Munteanu arată, la origine, că un strămoș:', null, 'venea de la munte', ['era morar', 'se numea Ion'], 'Terminația arată locul de unde venea strămoșul: de la munte.'),
  ];
}
