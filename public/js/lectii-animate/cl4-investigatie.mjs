// Științe ale naturii, clasa a IV-a: Micul cercetător își face singur planul de investigație – fișa planului (întrebarea,
// predicția, ce schimb, ce păstrez la fel, ce măsor, materialele, siguranța, tabelul, concluzia, comunicarea); exemplul
// lucrat: încolțirea fasolei, cu trei pahare (A: apă și căldură = martorul, B: fără apă, C: la rece, în frigider), ce
// comparăm (A cu B, A cu C), lumina păstrată la fel (toate la întuneric); tabelul, graficul cu bare, concluzia; apoi
// copilul își face planul pentru altă întrebare (mingea pe gresie, parchet, covor: un singur lucru schimbat, trei încercări).
// Date originale. Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-investigatie', titlu: 'Micul cercetător: îmi fac propriul plan de investigație', icon: '🔬', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-investigatie-plan-propriu'] };
export const CAPITOLE = ['Pornim', 'Planul lucrat', 'Datele și concluzia', 'Planul meu', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 15, c = '#1e293b', anc = 'middle') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" text-anchor="${anc}" fill="${c}">${t}</text>`;

// Grafic cu bare: [eticheta, valoare, culoare]; axa din stânga de la 0 la max, din `pas` în `pas`.
const grafic = (titlu, axa, bare, max, pas) => {
  const X0 = 80, Y0 = 232, H = 170, L = 450, w = L / bare.length;
  let s = '<rect width="560" height="280" rx="14" fill="#ffffff"/>' + txt(290, 26, titlu, 17);
  for (let v = 0; v <= max; v += pas) {
    const y = Y0 - (v / max) * H;
    s += `<line x1="${X0}" y1="${y}" x2="${X0 + L}" y2="${y}" stroke="#e2e8f0" stroke-width="1.5"/>` + txt(X0 - 8, y + 5, v, 13, '#475569', 'end');
  }
  bare.forEach(([eticheta, v, c], i) => {
    const h = (v / max) * H, x = X0 + i * w + w * 0.2, mij = X0 + i * w + w / 2;
    s += `<rect id="bara-${i}" data-valoare="${v}" data-max="${max}" x="${x}" y="${Y0 - h}" width="${w * 0.6}" height="${h}" fill="${c}"/>`;
    s += txt(mij, Y0 - h - 8, v, 17) + txt(mij, Y0 + 24, eticheta, 15);
  });
  s += `<line x1="${X0}" y1="${Y0 - H - 10}" x2="${X0}" y2="${Y0}" stroke="#334155" stroke-width="2.5"/><line x1="${X0}" y1="${Y0}" x2="${X0 + L}" y2="${Y0}" stroke="#334155" stroke-width="2.5"/>`;
  s += `<text x="22" y="${Y0 - H / 2}" font-size="13" font-family="Arial" font-weight="700" fill="#475569" text-anchor="middle" transform="rotate(-90 22 ${Y0 - H / 2})">${axa}</text>`;
  return svg(s, 560, 280);
};

const RUBRICI = ['întrebarea', 'predicția', 'ce schimb', 'ce păstrez la fel', 'ce măsor', 'materialele', 'siguranța', 'tabelul', 'concluzia', 'comunicarea'];
const FISA = [
  et('ft', 'FIȘA PLANULUI MEU', 312, 34, '#fde68a', 22),
  ...RUBRICI.map((r, i) => et(`f${i}`, `${i + 1}. ${r}`, i < 5 ? 170 : 454, 95 + (i % 5) * 62, i < 5 ? '#bfdbfe' : '#bbf7d0', 20)),
];
const PAHARE = [
  ob('pa', '🥛', '', 110, 90, 80), et('pa1', 'A: vată udă', 110, 175, '#bfdbfe', 19), et('pa2', 'la căldură', 110, 225, '#fecaca', 19),
  ob('pb', '🥛', '', 312, 90, 80), et('pb1', 'B: vată uscată', 312, 175, '#fde68a', 19), et('pb2', 'la căldură', 312, 225, '#fecaca', 19),
  ob('pc', '🥛', '', 514, 90, 80), et('pc1', 'C: vată udă', 514, 175, '#bfdbfe', 19), et('pc2', 'la rece, în frigider', 514, 225, '#e0f2fe', 19),
  et('m', 'A = martorul · A cu B: apa · A cu C: căldura', 312, 320, '#bbf7d0', 19),
];
const LA_FEL = [
  et('h', 'CE PĂSTREZ LA FEL', 312, 40, '#bbf7d0', 22),
  et('l1', 'același soi de fasole, câte 10 boabe', 312, 105, '#f8fafc', 20),
  et('l2', 'aceeași vată, aceeași apă la A și C', 312, 165, '#f8fafc', 20),
  et('l3', 'toate la întuneric: A și B într-un dulap', 312, 225, '#f8fafc', 20),
  et('l4', 'le privim la aceeași oră', 312, 285, '#f8fafc', 20),
];
const MASOR = [
  et('h1', 'CE MĂSOR: câte semințe au încolțit, din 2 în 2 zile', 312, 40, '#bfdbfe', 18),
  et('h2', 'MATERIALELE', 160, 110, '#fde68a', 19), et('h3', 'SIGURANȚA', 464, 110, '#fecaca', 19),
  et('m1', '3 pahare transparente', 160, 165, '#f8fafc', 17), et('m2', 'vată, 30 de boabe, apă', 160, 215, '#f8fafc', 17), et('m3', 'etichete, caietul', 160, 265, '#f8fafc', 17),
  et('s1', 'nu gustăm semințele', 464, 165, '#f8fafc', 17), et('s2', 'spălăm mâinile', 464, 215, '#f8fafc', 17), et('s3', 'frigiderul: cu un adult', 464, 265, '#f8fafc', 17),
];
const XT = [80, 230, 390, 545];
const rnd = (i, cel, bg = '#f8fafc', m = 17) => cel.map((w, j) => et(`t${i}${j}`, w, XT[j], 60 + i * 62, bg, m));
const TABEL = [
  ...rnd(0, ['Ziua', 'A: apă, cald', 'B: fără apă', 'C: apă, rece'], '#bfdbfe', 16),
  ...rnd(1, ['ziua 2', '0', '0', '0']), ...rnd(2, ['ziua 4', '5', '0', '0']), ...rnd(3, ['ziua 6', '9', '0', '0']), ...rnd(4, ['ziua 8', '9', '0', '0']),
];
const GRAFIC = [{ k: 'gr', img: grafic('Semințe încolțite în ziua 8 (din 10)', 'semințe', [['A: apă, cald', 9, '#16a34a'], ['B: fără apă', 0, '#f59e0b'], ['C: apă, rece', 0, '#3b82f6']], 10, 2), x: 312, y: 190, m: 560, h: 280 }];
const CONCL = [
  ob('c0', '🌱', '', 312, 60, 70),
  et('c1', 'A cu B: fără apă, nicio sămânță n-a încolțit.', 312, 140, '#f8fafc', 19),
  et('c2', 'A cu C: la rece, nicio sămânță n-a încolțit.', 312, 200, '#f8fafc', 19),
  et('c3', 'CONCLUZIA: fasolea are nevoie de apă și de căldură.', 312, 270, '#bbf7d0', 19),
  et('c4', 'Predicția s-a confirmat.', 312, 335, '#fde68a', 19),
];
const AFIS = [ob('a0', '🪧', '', 312, 70, 80), et('a1', 'întrebarea · planul · tabelul', 312, 170, '#f8fafc', 20), et('a2', 'graficul · concluzia', 312, 230, '#f8fafc', 20), et('a3', 'și ce nu a mers, spus cinstit', 312, 300, '#fde68a', 20)];
const MINGE = [ob('b0', '⚽', 'aceeași minge, lăsată de la 1 m', 312, 70, 70), et('b1', 'gresie', 140, 200, '#e2e8f0', 22), et('b2', 'parchet', 312, 200, '#fed7aa', 22), et('b3', 'covor', 484, 200, '#fecdd3', 22), et('b4', 'Pe ce podea sare mingea mai sus?', 312, 300, '#bfdbfe', 22)];
const PLAN_MINGE = [
  et('p1', 'SCHIMB: doar podeaua', 312, 40, '#fecaca', 22),
  et('p2', 'LA FEL: mingea, 1 m, o las doar să cadă', 312, 105, '#bbf7d0', 20),
  et('p3', 'MĂSOR: cât urcă după prima săritură (cm)', 312, 170, '#bfdbfe', 20),
  et('p4', 'de 3 ori pe fiecare podea', 312, 235, '#f8fafc', 20),
  et('p5', 'SIGURANȚA: loc liber, departe de geamuri', 312, 300, '#fecaca', 20),
];
const XM = [100, 260, 400, 540];
const rm = (i, cel, bg = '#f8fafc', m = 18) => cel.map((w, j) => et(`m${i}${j}`, w, XM[j], 70 + i * 70, bg, m));
const TABEL_MINGE = [
  ...rm(0, ['Podeaua', 'încercarea 1', 'încercarea 2', 'încercarea 3'], '#bfdbfe', 16),
  ...rm(1, ['gresie', '65 cm', '63 cm', '64 cm']), ...rm(2, ['parchet', '58 cm', '60 cm', '59 cm']), ...rm(3, ['covor', '22 cm', '25 cm', '23 cm']),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. În clasa a treia ai făcut o investigație după un plan primit de la mine. Azi faci un pas mai departe: îți scrii {singur} planul, ca un cercetător adevărat.', s: { obiecte: [ob('i0', '🔬', '', 200, 150, 110), ob('i1', '📋', 'planul meu', 424, 150, 110)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar de unde știu ce trebuie să scriu într-un plan?' },
  { c: 'B', poza: 'arata', t: 'Un plan bun răspunde, pe rând, la zece întrebări. Uite-le pe fișa planului: de la întrebare și predicție până la concluzie și comunicare. Le completăm acum împreună, pe un exemplu.', s: { obiecte: FISA } },

  // Planul lucrat
  { cap: 1, c: 'B', poza: 'arata', t: 'Exemplul nostru: de ce au nevoie semințele de fasole ca să încolțească? Cercetăm două lucruri: apa și căldura. Predicția, adică ce credem că se va întâmpla, este: cred că au nevoie și de apă, și de căldură, pentru că în pământul uscat sau înghețat nu răsare nimic.', s: { obiecte: [ob('s0', '🫘', '', 312, 80, 90), et('s1', 'ÎNTREBAREA: au nevoie de apă? de căldură?', 312, 200, '#bfdbfe', 20), et('s2', 'PREDICȚIA: cred că de amândouă, pentru că...', 312, 280, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Cum se numește ce crezi că se va întâmpla, spus înainte de experiment?', var: ['predicția', 'concluzia', 'măsurarea'], corect: 'predicția', bine: 'Bravo! Predicția, numită și ipoteză, se spune la început. Experimentul ne arată dacă a fost bună.', rau: 'Concluzia vine abia la final. Ce credem la început, înainte de experiment, se numește predicție.' } },
  { c: 'B', poza: 'arata', t: 'Pregătim trei pahare cu vată și câte zece boabe. Paharul A are vată udă și stă la căldură. Paharul B are vată uscată, tot la căldură. Paharul C are vată udă, dar stă în frigider, la rece. Paharul A este martorul: cu el le comparăm pe celelalte.', s: { obiecte: PAHARE } },
  { c: 'B', q: { text: 'Ce pahare compari ca să afli dacă semințele au nevoie de apă?', var: ['A și B', 'A și C', 'B și C'], corect: 'A și B', bine: 'Corect! Între A și B diferă un singur lucru: apa. Restul e la fel, deci orice diferență vine de la apă.', rau: 'Între A și C diferă căldura, iar între B și C diferă două lucruri deodată. Doar între A și B se schimbă numai apa.' }, s: { obiecte: PAHARE } },
  { c: 'B', poza: 'arata', t: 'Ce păstrăm la fel? Același soi de fasole, câte zece boabe, aceeași vată și aceeași cantitate de apă. Și încă ceva: în frigider e întuneric. Ca lumina să nu fie o diferență în plus, punem paharele A și B într-un dulap, tot la întuneric.', s: { obiecte: LA_FEL } },
  { c: 'B', q: { text: 'De ce stau paharele A și B într-un dulap, nu pe pervazul însorit?', var: ['ca toate să fie la întuneric', 'ca să nu le vadă nimeni', 'fasolea nu suportă soarele'], corect: 'ca toate să fie la întuneric', bine: 'Bravo! Și în frigider e întuneric. Așa, între A și C diferă doar căldura, nu și lumina.', rau: 'Frigiderul e întunecat. Dacă A ar sta la soare, între A și C ar diferi și lumina, și căldura, iar n-am ști care a contat.' } },
  { c: 'B', poza: 'arata', t: 'Ce măsurăm? La fiecare două zile, timp de opt zile, numărăm semințele încolțite din fiecare pahar. Scriem și materialele, ca oricine să poată repeta experimentul. Iar la siguranță: nu gustăm semințele, spălăm mâinile, iar frigiderul îl folosim cu voia unui adult.', s: { obiecte: MASOR } },

  // Datele și concluzia
  { cap: 2, c: 'B', poza: 'arata', t: 'Tabelul îl pregătim dinainte, gol, și îl completăm în fiecare zi de observație. Pe rânduri sunt zilele, iar pe coloane, paharele. Iată ce am notat.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Din cele 10 semințe ale paharului A, câte n-au încolțit deloc?', rostit: 'Din cele zece semințe ale paharului A, câte n-au încolțit deloc?', var: [1, 9, 0], corect: 1, bine: 'Bravo! Nouă au încolțit, deci zece minus nouă înseamnă o sămânță rămasă. Se întâmplă: nu toate semințele sunt bune.', rau: 'Nouă semințe au încolțit. Din zece, rămâne una singură care n-a încolțit.' }, s: { obiecte: TABEL } },
  { c: 'B', poza: 'arata', t: 'Datele le arătăm și într-un grafic cu bare. Fiecare bară urcă până la numărul de semințe încolțite în ziua a opta. Dintr-o privire vezi că doar paharul A are o bară.', s: { obiecte: GRAFIC } },
  { c: 'B', poza: 'arata', t: 'Acum tragem concluzia. Comparăm A cu B: fără apă, nicio sămânță n-a încolțit. Comparăm A cu C: la rece, nicio sămânță n-a încolțit. Deci semințele de fasole au nevoie și de apă, și de căldură. Predicția noastră s-a confirmat.', s: { obiecte: CONCL } },
  { c: 'B', poza: 'arata', t: 'La final comunicăm rezultatele. Facem un afiș cu întrebarea, planul, tabelul, graficul și concluzia și îl prezentăm colegilor. Spunem cinstit și ce n-a mers, de exemplu sămânța care n-a încolțit.', s: { obiecte: AFIS } },

  // Planul meu
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum e rândul tău, cu o întrebare nouă: pe ce podea sare mai sus o minge, pe gresie, pe parchet sau pe covor? Gândește-te ca un cercetător: ce schimbi și ce păstrezi la fel?', s: { obiecte: MINGE } },
  { c: 'C', poza: 'gandeste', t: 'Schimb doar podeaua. Păstrez la fel mingea și înălțimea de la care o las, un metru. Și o las doar să cadă, n-o arunc.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ce măsori? Cât de sus urcă mingea după prima săritură, pe un metru de croitorie lipit pe perete. Faci trei încercări pe fiecare podea. Iar pentru siguranță lucrezi într-un loc liber, departe de geamuri și de lucruri care se pot sparge.', s: { obiecte: PLAN_MINGE } },
  { c: 'C', poza: 'gandeste', t: 'Predicția mea: cred că mingea sare cel mai sus pe gresie, pentru că e tare, iar covorul moale o frânează.' },
  { c: 'B', q: { text: 'Colegul tău lasă mingea de la un metru pe gresie, dar pe covor o aruncă cu putere. Mai este corect testul?', var: ['nu, a schimbat două lucruri', 'da, este corect'], corect: 'nu, a schimbat două lucruri', bine: 'Corect! S-au schimbat și podeaua, și felul în care pornește mingea. Nu mai știm ce a produs diferența.', rau: 'Nu e corect: pe lângă podea, s-a schimbat și felul în care pornește mingea. Într-un test corect schimbăm un singur lucru.' } },
  { c: 'B', poza: 'arata', t: 'Iată tabelul tău, cu câte trei încercări. Cele trei rezultate de pe fiecare rând sunt apropiate între ele, deci te poți încrede în ele.', s: { obiecte: TABEL_MINGE } },
  { c: 'B', q: { text: 'Pe ce podea a sărit mingea cel mai sus?', var: ['pe gresie', 'pe parchet', 'pe covor'], corect: 'pe gresie', bine: 'Bravo! Pe gresie, mingea a urcat de fiecare dată peste șaizeci de centimetri, cel mai sus dintre toate.', rau: 'Uită-te pe rânduri: pe gresie mingea a urcat peste șaizeci de centimetri, mai sus decât pe parchet și mult mai sus decât pe covor.' }, s: { obiecte: TABEL_MINGE } },
  { c: 'C', poza: 'bucuros', t: 'Concluzia mea: mingea sare cel mai sus pe gresie și cel mai jos pe covor. Predicția mea s-a confirmat! Fac și eu un afiș pentru colegi.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum îți faci singur planul de investigație.', s: { obiecte: [], card: { titlu: '⭐ Planul meu de investigație', randuri: ['Pun o întrebare și scriu predicția.', 'Schimb un singur lucru, restul păstrez la fel.', 'Scriu ce măsor, materialele și regulile de siguranță.', 'Notez datele în tabel și fac un grafic.', 'Trag concluzia și o prezint colegilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întrebarea, predicția, un singur lucru schimbat, restul la fel, măsurări în tabel, grafic, concluzie, comunicare.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Într-un test corect, câte lucruri schimbi?', null, 'unul singur', ['două', 'toate'], 'Schimbi un singur lucru, ca să știi sigur ce a produs diferența.'),
    e('Cum se numește paharul cu care le comparăm pe celelalte?', null, 'martorul', ['predicția', 'concluzia'], 'Martorul are condițiile obișnuite: apă și căldură.'),
    e('Vrei să afli dacă semințele au nevoie de căldură. Ce schimbi?', null, 'doar căldura', ['căldura și apa', 'soiul semințelor'], 'Schimbi doar lucrul pe care îl cercetezi.'),
    e('Când pregătești tabelul?', null, 'înainte de experiment', ['după ce termini', 'nu e nevoie de tabel'], 'Tabelul gol, pregătit dinainte, te ajută să notezi totul la timp.'),
    e('Ce faci ca rezultatul să fie mai sigur?', null, 'repeți măsurarea', ['măsori o singură dată', 'ghicești'], 'Mai multe încercări sau mai multe semințe fac rezultatul mai sigur.'),
    e('Ce pui pe afișul de la final?', null, 'întrebarea, datele, concluzia', ['doar un desen', 'doar numele tău'], 'Afișul spune pe scurt tot drumul investigației.'),
  ];
}
