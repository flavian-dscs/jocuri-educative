// Limba și literatura română, clasa a IV-a (varianta Integrală): lecția întreagă despre acordul dintre subiect și
// predicat – ce știm deja (subiectul: cine? / ce?, predicatul: ce face?, singularul și pluralul, persoana); ce este
// acordul și ce este dezacordul; acordul în număr (la toate timpurile: este – sunt, a fost – au fost, va fi – vor fi);
// acordul în persoană (eu citesc, noi citim, voi citiți; subiectul subînțeles); proba înlocuirii cu el, ea, ei, ele,
// noi, voi; subiectul cu mai multe nume (eu și oricine: noi; tu și altcineva: voi); subiectul după predicat; capcane
// (cuvântul la plural de lângă predicat, „fiecare”, numeralele, predicatele care sună la fel); corectăm un articol
// și ne corectăm colegii cu blândețe. Programa: relația subiect-predicat; CS 1.3/3.5 – observarea dezacordului.
// Texte originale, de Bipo. Variantele De bază și Completă: cl4-acordul(-complet). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-acordul-integral', baza: 'cl4-acordul', titlu: 'Se potrivesc? Observăm și corectăm dezacordul dintre subiect și predicat', icon: '🤝', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-acordul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este acordul', 'Acordul în număr', 'Acordul în persoană', 'Subiectul cu mai multe nume', 'Subiectul după predicat', 'Capcane', 'Corectăm un text', 'Fișa lecției'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 24, x: 312, y, ...alt });
const eticheta = (k, w, y) => ({ k, w, m: 22, c: GALBEN, x: 312, y });
const emoji = (e, y = 80, m = 80) => ({ k: 'em', e, x: 312, y, m });
const lumina = (lista, chei) => cu(lista, chei, { lumina: true });

const SCHEMA = [
  { k: 'su', w: 'subiectul', l: 'cine? ce?', box: true, bg: ALB, m: 34, x: 180, y: 90 },
  { k: 'pr', w: 'predicatul', l: 'ce face?', box: true, bg: GALBEN, m: 34, x: 444, y: 90 },
  prop('x1', 'Elevii au vizitat muzeul.', 210, { m: 26 }),
  prop('x2', 'Ploaia a udat grădina.', 300, { m: 26 }),
];
const TERMENI = coloanaCuv([
  ['m1', 'acordul: predicatul se potrivește cu subiectul'],
  ['m2', 'dezacordul: nu se potrivesc, este o greșeală'],
], 150, { m: 22, bg: '#e0f2fe' }, 100);
const NUMAR = [
  { k: 'h1', w: 'singular · unul', m: 22, c: GALBEN, x: 170, y: 50 },
  { k: 'h2', w: 'plural · mai mulți', m: 22, c: GALBEN, x: 454, y: 50 },
  { k: 'a1', w: 'Un elev a vizitat.', box: true, m: 22, x: 170, y: 130 },
  { k: 'b1', w: 'Elevii au vizitat.', box: true, bg: ALB, m: 22, x: 454, y: 130 },
  { k: 'a2', w: 'Câinele doarme.', box: true, m: 22, x: 170, y: 220 },
  { k: 'b2', w: 'Câinii dorm.', box: true, bg: ALB, m: 22, x: 454, y: 220 },
  { k: 'a3', w: 'Floarea este albă.', box: true, m: 22, x: 170, y: 310 },
  { k: 'b3', w: 'Florile sunt albe.', box: true, bg: ALB, m: 22, x: 454, y: 310 },
];
const TIMPURI = [
  { k: 'h1', w: 'unul', m: 22, c: GALBEN, x: 290, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: GALBEN, x: 500, y: 50 },
  ...coloanaCuv([['t1', 'azi'], ['t2', 'ieri'], ['t3', 'mâine']], 130, { m: 22, bg: GALBEN }, 90, 90),
  ...coloanaCuv([['u1', 'elevul este'], ['u2', 'elevul a fost'], ['u3', 'elevul va fi']], 130, { m: 22 }, 90, 290),
  ...coloanaCuv([['v1', 'elevii sunt'], ['v2', 'elevii au fost'], ['v3', 'elevii vor fi']], 130, { m: 22, bg: ALB }, 90, 500),
];
const PERSOANA = [
  { k: 'h1', w: 'singular', m: 22, c: GALBEN, x: 170, y: 50 },
  { k: 'h2', w: 'plural', m: 22, c: GALBEN, x: 454, y: 50 },
  ...coloanaCuv([['s1', 'eu citesc'], ['s2', 'tu citești'], ['s3', 'el, ea citește']], 130, { m: 26 }, 90, 170),
  ...coloanaCuv([['p1', 'noi citim'], ['p2', 'voi citiți'], ['p3', 'ei, ele citesc']], 130, { m: 26, bg: ALB }, 90, 454),
];
const PROBA = [
  prop('pb', 'el · ea · ei · ele · noi · voi', 60, { bg: GALBEN, m: 26 }),
  prop('r1', 'Elevii clasei noastre → ei', 150),
  prop('r2', 'Ei a vizitat?', 240, { bg: ROSU, tai: true }),
  prop('r3', 'Ei au vizitat. ✔', 330, { bg: VERDE }),
];
const SERBARE = [
  emoji('🎭', 80, 70),
  prop('s1', 'Ioana, Mara și Victor … o scenetă.', 200),
  eticheta('s2', 'Ioana, Mara și Victor → ei', 290),
];
const EU_TU = [
  prop('e1', 'Eu și Mara am pictat decorul.', 70, { bg: VERDE }),
  prop('e2', 'Tu și Victor ați adus costumele.', 150, { bg: VERDE }),
  ...coloanaCuv([
    ['g1', 'eu + oricine → noi'],
    ['g2', 'tu + altcineva → voi'],
    ['g3', 'el, ea + altcineva → ei, ele'],
  ], 240, { m: 22, bg: ALB }, 60),
];
const DUPA = [
  emoji('🌷', 70, 70),
  { k: 'd1', w: 'Au înflorit lalelele din fața școlii.', l: 'ce a înflorit? lalelele', box: true, bg: VERDE, m: 22, x: 312, y: 180 },
  { k: 'd2', w: 'Pe bancă stau doi bunici.', l: 'cine stă? doi bunici', box: true, bg: VERDE, m: 22, x: 312, y: 290 },
];
const capcana = (e, w, et, bg = VERDE) => [emoji(e), prop('cpw', w, 210, { bg, m: 22 }), eticheta('cpl', et, 300)];
const SUNA = [
  { k: 'h1', w: 'unul', m: 22, c: GALBEN, x: 170, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: GALBEN, x: 454, y: 50 },
  { k: 'a1', w: 'Copilul aleargă.', box: true, m: 24, x: 170, y: 130 },
  { k: 'b1', w: 'Copiii aleargă.', box: true, bg: ALB, m: 24, x: 454, y: 130 },
  { k: 'a2', w: 'Copilul a alergat.', box: true, bg: VERDE, m: 24, x: 170, y: 250 },
  { k: 'b2', w: 'Copiii au alergat.', box: true, bg: VERDE, m: 24, x: 454, y: 250 },
  eticheta('sl', 'la trecut se vede: a sau au', 340),
];
const titluA = { k: 'ta', w: 'Revista clasei: La muzeul satului', x: 312, y: 34, m: 22, c: GALBEN };
const randuriA = (corectat) => [
  ['l1', corectat ? 'Vineri, elevii clasei a IV-a au vizitat muzeul satului.' : 'Vineri, elevii clasei a IV-a a vizitat muzeul satului.'],
  ['l2', corectat ? 'Ghidul și doamna învățătoare ne-au arătat case vechi.' : 'Ghidul și doamna învățătoare ne-a arătat case vechi.'],
  ['l3', corectat ? 'Într-o odaie stăteau două lăzi de zestre pictate.' : 'Într-o odaie stătea două lăzi de zestre pictate.'],
  ['l4', 'Eu și Bianca am învârtit un fus vechi.'],
  ['l5', 'Fiecare dintre noi a primit o turtă dulce.'],
  ['l6', corectat ? 'La plecare, toți copiii au mulțumit ghidului.' : 'La plecare, toți copiii a mulțumit ghidului.'],
];
const ARTICOL = [titluA, ...coloanaCuv(randuriA(false), 85, { m: 17 }, 55)];
const ARTICOL_BUN = [titluA, ...coloanaCuv(randuriA(true), 85, { m: 17, bg: VERDE }, 55)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm toată lecția despre acordul dintre subiect și predicat. Lucrăm ca niște corectori, la redacția revistei clasei.', s: { obiecte: [emoji('📰', 170, 120)] } },
  { c: 'B', poza: 'arata', t: 'Revista a primit un articol. Primul rând sună așa: Elevii clasei noastre a vizitat muzeul satului. Ce observi?', s: { obiecte: [emoji('📰', 90), prop('p1', 'Elevii clasei noastre a vizitat muzeul satului.', 240, { bg: ROSU, m: 20 })] } },
  { c: 'C', poza: 'gandeste', t: 'Elevii sunt mulți, dar a vizitat se potrivește cu un singur elev.' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai auzit! Corect este: elevii au vizitat. Azi aflăm cum găsim sigur astfel de greșeli, chiar și când se ascund printre alte cuvinte.', s: { obiecte: [emoji('📰', 90), prop('p1', 'Elevii clasei noastre a vizitat muzeul satului.', 200, { bg: ROSU, tai: true, m: 20 }), prop('p2', 'Elevii clasei noastre au vizitat muzeul satului.', 290, { bg: VERDE, m: 20 })] } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Predicatul spune ce face cineva și răspunde la întrebarea ce face? Subiectul spune cine sau ce face acțiunea. Îl găsim întrebând predicatul: cine a vizitat? Elevii.', s: { obiecte: SCHEMA } },
  { c: 'B', poza: 'arata', t: 'Mai știi numărul: singular, unul singur, și plural, mai mulți. Și persoana: eu, tu, el, ea, la singular; noi, voi, ei, ele, la plural.', s: { obiecte: [prop('n1', 'singular: copilul, eu, tu, el, ea', 120, { bg: ALB }), prop('n2', 'plural: copiii, noi, voi, ei, ele', 220, { bg: GALBEN })] } },
  { c: 'B', q: { text: '„Ploaia a udat grădina.” Care este subiectul?', rostit: 'Ploaia a udat grădina. Care este subiectul?', var: ['ploaia', 'a udat', 'grădina'], corect: 'ploaia', bine: 'Bravo! Ce a udat grădina? Ploaia.', rau: 'Întâi predicatul: a udat. Apoi: ce a udat grădina? Ploaia. Acesta este subiectul.' }, s: { obiecte: lumina(SCHEMA, 'x2') } },

  // Ce este acordul
  { cap: 2, c: 'B', poza: 'arata', t: 'Predicatul se potrivește mereu cu subiectul lui. Această potrivire se numește acord. Când nu se potrivesc, avem un dezacord, adică o greșeală pe care o corectăm.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Predicatul se acordă cu subiectul în două feluri: în număr și în persoană. Le luăm pe rând.', s: { obiecte: [prop('f1', 'în număr: unul sau mai mulți', 130, { bg: ALB, m: 26 }), prop('f2', 'în persoană: eu, tu, el, noi, voi, ei', 230, { bg: GALBEN, m: 26 })] } },
  { c: 'B', q: { text: 'În ce se acordă predicatul cu subiectul?', var: ['în număr și în persoană', 'doar în număr', 'doar în timp'], corect: 'în număr și în persoană', bine: 'Corect! Unul sau mai mulți, și eu, tu, el, noi, voi, ei.', rau: 'Predicatul se potrivește cu subiectul în două feluri: în număr și în persoană.' } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce contează? Tot se înțelege ce vreau să spun.' },
  { c: 'B', poza: 'arata', t: 'Se înțelege, dar sună greșit și îl încurcă pe cel care ascultă. Dezacordul este o greșeală de exprimare, la fel de importantă ca una de scriere.' },
  { c: 'B', q: { text: 'Ce este dezacordul?', var: ['o greșeală: subiectul și predicatul nu se potrivesc', 'un semn de punctuație', 'un fel de subiect'], corect: 'o greșeală: subiectul și predicatul nu se potrivesc', bine: 'Corect! Dezacordul îl observăm și îl corectăm.', rau: 'Dezacord înseamnă nepotrivire. Este o greșeală: subiectul și predicatul nu se potrivesc.' }, s: { obiecte: TERMENI } },

  // Acordul în număr
  { cap: 3, c: 'B', poza: 'arata', t: 'Acordul în număr: dacă subiectul este unul singur, predicatul este la singular. Un elev a vizitat. Dacă sunt mai mulți, predicatul este la plural. Elevii au vizitat.', s: { obiecte: NUMAR } },
  { c: 'B', poza: 'arata', t: 'Acordul se vede la toate timpurile. Azi: elevul este, elevii sunt. Ieri: elevul a fost, elevii au fost. Mâine: elevul va fi, elevii vor fi.', s: { obiecte: TIMPURI } },
  { c: 'B', q: { text: 'Mâine, bunicii … la noi.', rostit: 'Mâine, bunicii, ceva, la noi. Ce formă se potrivește?', var: ['vor veni', 'va veni'], corect: 'vor veni', bine: 'Corect! Bunicii sunt doi, deci la viitor spunem vor veni.', rau: 'Bunicii sunt mai mulți. La viitor, pentru mai mulți spunem vor: bunicii vor veni.' }, s: { obiecte: lumina(TIMPURI, 'v3') } },
  { c: 'B', q: { text: 'Care propoziție are un dezacord?', var: ['Câinii a lătrat.', 'Câinii au lătrat.', 'Câinele a lătrat.'], corect: 'Câinii a lătrat.', bine: 'Bravo! Câinii sunt mai mulți, deci corect este au lătrat.', rau: 'Câinii sunt mai mulți, iar a lătrat se potrivește cu unul singur. Corect: câinii au lătrat.' }, s: { obiecte: [emoji('🐕', 150, 100)] } },
  { c: 'B', poza: 'arata', t: 'Avem și o probă sigură: înlocuim subiectul cu el, ea, ei, ele, noi sau voi. Elevii clasei noastre înseamnă ei. Ei a vizitat? Nu sună bine. Ei au vizitat, deci elevii au vizitat.', s: { obiecte: PROBA } },

  // Acordul în persoană
  { cap: 4, c: 'B', poza: 'arata', t: 'Acordul în persoană: fiecare persoană cere forma ei. Eu citesc, tu citești, el citește. Noi citim, voi citiți, ei citesc.', s: { obiecte: PERSOANA } },
  { c: 'B', q: { text: 'Voi … foarte frumos la serbare.', rostit: 'Voi, ceva, foarte frumos la serbare. Ce formă se potrivește?', var: ['cântați', 'cântăm', 'cântă'], corect: 'cântați', bine: 'Bravo! Voi cântați, la fel cum spunem voi citiți.', rau: 'Cântăm se potrivește cu noi, iar cântă cu el sau cu ei. Cu voi spunem: voi cântați.' }, s: { obiecte: lumina(PERSOANA, 'p2') } },
  { c: 'B', q: { text: 'Tu … cel mai repede din clasă.', rostit: 'Tu, ceva, cel mai repede din clasă. Ce formă se potrivește?', var: ['alergi', 'aleargă', 'alergăm'], corect: 'alergi', bine: 'Corect! Tu alergi, la fel cum spunem tu citești.', rau: 'Aleargă se potrivește cu el, alergăm cu noi. Cu tu spunem: tu alergi.' }, s: { obiecte: lumina(PERSOANA, 's2') } },
  { c: 'B', poza: 'arata', t: 'Când subiectul nu e scris, predicatul ne arată singur persoana: Mergem la teatru. Cine merge? Noi. Îl numim subiect subînțeles. Și aici, predicatul trebuie să se potrivească cu el.', s: { obiecte: [emoji('🎭'), prop('ns', 'Mergem la teatru.', 210, { m: 30 }), eticheta('nl', '(noi) – subiect subînțeles', 290)] } },

  // Subiectul cu mai multe nume
  { cap: 5, c: 'B', poza: 'arata', t: 'Uneori subiectul are mai multe nume, legate prin și. Atunci acțiunea o fac mai mulți, iar predicatul stă la plural. Fă proba: Ioana, Mara și Victor înseamnă ei.', s: { obiecte: SERBARE } },
  { c: 'C', poza: 'gandeste', t: 'Ei au repetat, deci: Ioana, Mara și Victor au repetat o scenetă.', s: { obiecte: lumina(SERBARE, 's2') } },
  { c: 'B', poza: 'arata', t: 'Exact! Acum cu eu și tu. Eu și oricine înseamnă noi: Eu și Mara am pictat decorul. Tu și altcineva înseamnă voi: Tu și Victor ați adus costumele.', s: { obiecte: EU_TU } },
  { c: 'B', q: { text: 'Eu și tu … în aceeași echipă.', rostit: 'Eu și tu, ceva, în aceeași echipă. Ce formă se potrivește?', var: ['suntem', 'sunteți', 'sunt'], corect: 'suntem', bine: 'Bravo! Când printre nume sunt eu, spunem noi: noi suntem.', rau: 'Eu împreună cu oricine înseamnă noi. Noi suntem, deci: eu și tu suntem în aceeași echipă.' }, s: { obiecte: lumina(EU_TU, 'g1') } },
  { c: 'B', q: { text: 'Tu și Andrei … mâine la noi?', rostit: 'Tu și Andrei, ceva, mâine la noi? Ce formă se potrivește?', var: ['veniți', 'venim', 'vin'], corect: 'veniți', bine: 'Corect! Tu și Andrei înseamnă voi: voi veniți.', rau: 'Tu împreună cu altcineva înseamnă voi. Voi veniți.' }, s: { obiecte: lumina(EU_TU, 'g2') } },

  // Subiectul după predicat
  { cap: 6, c: 'B', poza: 'arata', t: 'Subiectul nu stă mereu la început. Au înflorit lalelele din fața școlii. Pe bancă stau doi bunici. Întrebăm predicatul: ce a înflorit? Lalelele. Cine stă pe bancă? Doi bunici.', s: { obiecte: DUPA } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', var: ['În curte se aud glasuri vesele.', 'În curte se aude glasuri vesele.'], corect: 'În curte se aud glasuri vesele.', bine: 'Corect! Ce se aude? Glasuri vesele, adică mai multe. Deci se aud.', rau: 'Întrebăm: ce se aude? Glasuri vesele. Sunt mai multe, deci spunem se aud.' }, s: { obiecte: [emoji('🏫', 150, 100)] } },
  { c: 'B', q: { text: 'Pe masă … trei mere roșii.', rostit: 'Pe masă, ceva, trei mere roșii. Ce formă se potrivește?', var: ['sunt', 'este'], corect: 'sunt', bine: 'Bravo! Ce este pe masă? Trei mere, adică mai multe.', rau: 'Întrebăm: ce este pe masă? Trei mere. Sunt mai multe, deci spunem sunt.' }, s: { obiecte: [emoji('🍎🍎🍎', 150, 80)] } },
  { c: 'C', poza: 'bucuros', t: 'Deci întreb cine sau ce face acțiunea, oriunde ar sta subiectul, și apoi fac proba.' },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Prima capcană: lângă predicat stă un cuvânt la plural, dar nu el este subiectul. Ghiozdanul cu cărțile lui Matei este greu. Ce este greu? Ghiozdanul, nu cărțile. Proba: el este greu.', s: { obiecte: capcana('🎒', 'Ghiozdanul cu cărțile lui Matei este greu.', 'ghiozdanul → el → este') } },
  { c: 'B', q: { text: 'Cântecul greierilor … până în zori.', rostit: 'Cântecul greierilor, ceva, până în zori. Ce formă se potrivește?', var: ['se aude', 'se aud'], corect: 'se aude', bine: 'Bravo! Ce se aude? Cântecul, unul singur. Proba: el se aude.', rau: 'Întrebăm: ce se aude? Cântecul, nu greierii. Cântecul este unul, deci se aude.' }, s: { obiecte: [emoji('🦗'), prop('cpw', 'Cântecul greierilor … până în zori.', 210, { bg: ALB })] } },
  { c: 'B', poza: 'gandeste', t: 'A doua capcană: cuvântul fiecare. Fiecare dintre copii a primit o diplomă. Fiecare îi ia pe rând, câte unul. De aceea predicatul este la singular.', s: { obiecte: capcana('🏅', 'Fiecare dintre copii a primit o diplomă.', 'fiecare → câte unul → singular') } },
  { c: 'B', poza: 'gandeste', t: 'A treia capcană: numerele. O sută de elevi au plantat copaci. Spunem o sută, dar sunt foarte mulți elevi, deci predicatul este la plural.', s: { obiecte: capcana('🌳', 'O sută de elevi au plantat copaci.', 'o sută de elevi → ei → au') } },
  { c: 'B', q: { text: 'O sută de spectatori … la final.', rostit: 'O sută de spectatori, ceva, la final. Ce formă se potrivește?', var: ['au aplaudat', 'a aplaudat'], corect: 'au aplaudat', bine: 'Corect! O sută de spectatori sunt mulți oameni. Proba: ei au aplaudat.', rau: 'Cuvântul o ne poate păcăli. O sută de spectatori sunt mulți oameni, deci au aplaudat.' }, s: { obiecte: [emoji('👏'), prop('cpw', 'O sută de spectatori … la final.', 210, { bg: ALB })] } },
  { c: 'B', poza: 'gandeste', t: 'A patra capcană: unele predicate sună la fel pentru unul și pentru mai mulți. Copilul aleargă, copiii aleargă. Ca să verificăm, trecem propoziția la trecut: copilul a alergat, copiii au alergat.', s: { obiecte: SUNA } },
  { c: 'B', q: { text: 'Fiecare dintre jucători … o medalie.', rostit: 'Fiecare dintre jucători, ceva, o medalie. Ce formă se potrivește?', var: ['a primit', 'au primit'], corect: 'a primit', bine: 'Bravo! Fiecare îi ia pe rând, câte unul: a primit.', rau: 'Fiecare înseamnă câte unul, pe rând. Predicatul stă la singular: a primit.' }, s: { obiecte: [emoji('🥇'), prop('cpw', 'Fiecare dintre jucători … o medalie.', 210, { bg: ALB })] } },

  // Corectăm un text
  { cap: 8, c: 'B', poza: 'arata', t: 'Ne întoarcem la articolul pentru revistă și îl citim tot, cu ochi de corector. Are patru dezacorduri, iar două rânduri sunt corecte. Primul dezacord l-am găsit deja: elevii au vizitat.', s: { obiecte: lumina(ARTICOL, 'l1') } },
  { c: 'B', q: { text: 'Ghidul și doamna învățătoare … case vechi. Ce formă se potrivește?', rostit: 'Ghidul și doamna învățătoare, ceva, case vechi. Ce formă se potrivește?', var: ['ne-au arătat', 'ne-a arătat', 'ne-ați arătat'], corect: 'ne-au arătat', bine: 'Bravo! Ghidul și doamna învățătoare înseamnă ei: ne-au arătat.', rau: 'Facem proba: ghidul și doamna învățătoare înseamnă ei. Ei ne-au arătat.' }, s: { obiecte: lumina(ARTICOL, 'l2') } },
  { c: 'B', q: { text: 'Într-o odaie … două lăzi de zestre pictate.', rostit: 'Într-o odaie, ceva, două lăzi de zestre pictate. Ce formă se potrivește?', var: ['stăteau', 'stătea'], corect: 'stăteau', bine: 'Corect! Ce stătea în odaie? Două lăzi. Sunt două, deci stăteau.', rau: 'Întrebăm: ce stătea în odaie? Două lăzi de zestre. Sunt mai multe, deci stăteau.' }, s: { obiecte: lumina(ARTICOL, 'l3') } },
  { c: 'C', poza: 'gandeste', t: 'Și ultimul rând: toți copiii sunt mulți, deci au mulțumit ghidului.', s: { obiecte: lumina(ARTICOL, 'l6') } },
  { c: 'B', poza: 'bucuros', t: 'Iată articolul corectat. Rândul cu eu și Bianca și cel cu fiecare dintre noi erau corecte de la început. Un corector bun schimbă doar ce este greșit.', s: { obiecte: ARTICOL_BUN } },
  { c: 'B', poza: 'arata', t: 'Și când un prieten greșește acordul când vorbește? Nu râdem de el și nu îl întrerupem. Putem repeta firesc forma corectă: Da, au venit toți! Așa învățăm unii de la alții.', s: { obiecte: [emoji('🤝', 150, 110)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Acordul: predicatul se potrivește cu subiectul, în număr și în persoană.', 'Dezacordul este o greșeală pe care o corectăm.', 'Subiectul este unul: singular. Sunt mai mulți: plural.', 'Eu și oricine înseamnă noi. Tu și altcineva înseamnă voi.', 'Întreb cine sau ce, oriunde ar sta subiectul.', 'Proba: îl înlocuiesc cu el, ea, ei, ele, noi sau voi.', 'Fiecare cere singularul; o sută de elevi cere pluralul.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Acord: potrivirea dintre subiect și predicat.', 'Dezacord: nepotrivirea lor, o greșeală.', 'Proba înlocuirii: punem în locul subiectului un pronume.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Acordul este potrivirea dintre predicat și subiect, în număr și în persoană. Dezacordul este o greșeală.',
    'Subiectul la singular cere predicatul la singular (elevul a venit); subiectul la plural cere pluralul (elevii au venit).',
    'Fiecare persoană are forma ei: eu citesc, tu citești, el citește, noi citim, voi citiți, ei citesc.',
    'Proba: înlocuim subiectul cu el, ea, ei, ele, noi, voi și ascultăm dacă sună bine.',
    'Subiectul cu mai multe nume cere pluralul. Eu și oricine = noi; tu și altcineva = voi.',
    'Subiectul poate sta și după predicat: întrebăm cine? sau ce? (Pe bancă stau doi bunici.)',
    'Capcane: ghiozdanul cu cărțile este (el); fiecare dintre copii a primit (singular); o sută de elevi au plantat (plural).',
    'Când predicatul sună la fel (aleargă), trecem propoziția la trecut: a alergat / au alergat.',
  ],
  cuvinte: [
    { cuvant: 'acord', sens: 'potrivirea predicatului cu subiectul' },
    { cuvant: 'dezacord', sens: 'nepotrivirea dintre subiect și predicat; o greșeală' },
    { cuvant: 'proba înlocuirii', sens: 'punem în locul subiectului un pronume (el, ei, noi) ca să verificăm' },
  ],
  intrebari: [
    { q: 'Corectează: „Copiii a construit un castel de nisip.”', r: 'Copiii au construit un castel de nisip.' },
    { q: 'Completează: Eu și Ana … (a merge) la bibliotecă.', r: 'mergem (eu și Ana = noi)' },
    { q: 'Completează: Pe cer … (a se vedea) multe stele.', r: 'se văd (stelele sunt mai multe)' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreabă cine sau ce face acțiunea, apoi fă proba cu el, ei, noi sau voi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce este acordul?', null, 'potrivirea predicatului cu subiectul', ['o greșeală de scriere', 'un semn de punctuație'], 'Acord înseamnă potrivire.'),
    e('Fetele … la cor în fiecare marți.', 'Fetele, ceva, la cor în fiecare marți. Ce formă se potrivește?', 'merg', ['merge'], 'Fetele sunt mai multe: ele merg.'),
    e('Care propoziție are un dezacord?', null, 'Păsările a zburat.', ['Păsările au zburat.', 'Pasărea a zburat.'], 'Păsările sunt mai multe, deci spunem au zburat.'),
    e('Noi … o felicitare pentru mama.', 'Noi, ceva, o felicitare pentru mama. Ce formă se potrivește?', 'facem', ['faceți', 'face'], 'Noi facem, voi faceți, el face.'),
    // mediu
    e('Eu și sora mea … la munte.', 'Eu și sora mea, ceva, la munte. Ce formă se potrivește?', 'vom merge', ['vor merge', 'va merge'], 'Eu și altcineva înseamnă noi: noi vom merge.'),
    e('Pe raft … trei borcane cu miere.', 'Pe raft, ceva, trei borcane cu miere. Ce formă se potrivește?', 'sunt', ['este'], 'Ce este pe raft? Trei borcane, adică mai multe.'),
    e('Tu și Maria … colegi de bancă.', 'Tu și Maria, ceva, colegi de bancă. Ce formă se potrivește?', 'sunteți', ['suntem', 'este'], 'Tu și altcineva înseamnă voi.'),
    e('Ieri, părinții … la ședință.', 'Ieri, părinții, ceva, la ședință. Ce formă se potrivește?', 'au fost', ['a fost', 'vor fi'], 'Părinții sunt mai mulți, iar ieri cere trecutul.'),
    // de gândire
    e('Fiecare dintre elevi … un desen.', 'Fiecare dintre elevi, ceva, un desen. Ce formă se potrivește?', 'a făcut', ['au făcut'], 'Fiecare îi ia pe rând, câte unul: predicatul este la singular.'),
    e('Mirosul plăcintelor … până în stradă.', 'Mirosul plăcintelor, ceva, până în stradă. Ce formă se potrivește?', 'se simte', ['se simt'], 'Ce se simte? Mirosul, unul singur, nu plăcintele.'),
    e('Două sute de copii … la concurs.', 'Două sute de copii, ceva, la concurs. Ce formă se potrivește?', 'au participat', ['a participat'], 'Două sute de copii sunt mulți: ei au participat.'),
    e('Copiii aleargă în parc. Cum spunem la trecut?', null, 'Copiii au alergat în parc.', ['Copiii a alergat în parc.'], 'La trecut, pentru mai mulți spunem au.'),
    e('Din pădure … cântecele păsărilor.', 'Din pădure, ceva, cântecele păsărilor. Ce formă se potrivește?', 'se aud', ['se aude'], 'Ce se aude? Cântecele, adică mai multe.'),
  ];
}
