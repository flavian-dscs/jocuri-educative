// Limba și literatura română, clasa a IV-a (varianta Completă): acordul dintre subiect și predicat, pe larg –
// termenii (subiect, predicat, acord, dezacord; întrebările cine? / ce?); acordul în număr (singular, plural) și
// în persoană (eu citesc, noi citim, voi citiți); acordul la toate timpurile (este – sunt, a fost – au fost,
// va fi – vor fi); proba înlocuirii cu el, ea, ei, ele, noi, voi; subiectul cu mai multe nume (eu și tu: noi;
// tu și Victor: voi); subiectul după predicat; capcane: cuvântul la plural de lângă predicat (ghiozdanul cu
// cărțile este), „fiecare” (singular), numeralele (o sută de elevi au plantat), predicatele care sună la fel
// (aleargă: verificăm la trecut); aplicăm: corectăm un articol pentru revista clasei și ne corectăm colegii cu
// blândețe. Varianta De bază: cl4-acordul. Texte originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-acordul-complet', baza: 'cl4-acordul', titlu: 'Se potrivesc? Observăm și corectăm dezacordul dintre subiect și predicat', icon: '🤝', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-acordul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecaca';
const prop = (k, w, y, alt = {}) => ({ k, w, box: true, m: 24, x: 312, y, ...alt });
const eticheta = (k, w, y) => ({ k, w, m: 22, c: GALBEN, x: 312, y });
const lumina = (lista, chei) => cu(lista, chei, { lumina: true });

const REVISTA = [{ k: 'rev', e: '📰', x: 312, y: 90, m: 80 }];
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
const PERSOANA = [
  { k: 'h1', w: 'singular', m: 22, c: GALBEN, x: 170, y: 50 },
  { k: 'h2', w: 'plural', m: 22, c: GALBEN, x: 454, y: 50 },
  ...coloanaCuv([['s1', 'eu citesc'], ['s2', 'tu citești'], ['s3', 'el, ea citește']], 130, { m: 26 }, 90, 170),
  ...coloanaCuv([['p1', 'noi citim'], ['p2', 'voi citiți'], ['p3', 'ei, ele citesc']], 130, { m: 26, bg: ALB }, 90, 454),
];
const TIMPURI = [
  { k: 'h1', w: 'unul', m: 22, c: GALBEN, x: 290, y: 50 },
  { k: 'h2', w: 'mai mulți', m: 22, c: GALBEN, x: 500, y: 50 },
  ...coloanaCuv([['t1', 'azi'], ['t2', 'ieri'], ['t3', 'mâine']], 130, { m: 22, bg: GALBEN }, 90, 90),
  ...coloanaCuv([['u1', 'elevul este'], ['u2', 'elevul a fost'], ['u3', 'elevul va fi']], 130, { m: 22 }, 90, 290),
  ...coloanaCuv([['v1', 'elevii sunt'], ['v2', 'elevii au fost'], ['v3', 'elevii vor fi']], 130, { m: 22, bg: ALB }, 90, 500),
];
const PROBA = [
  prop('pb', 'el · ea · ei · ele · noi · voi', 60, { bg: GALBEN, m: 26 }),
  prop('r1', 'Elevii clasei noastre → ei', 150),
  prop('r2', 'Ei a vizitat?', 240, { bg: ROSU, tai: true }),
  prop('r3', 'Ei au vizitat. ✔', 330, { bg: VERDE }),
];
const SERBARE = [
  { k: 'ser', e: '🎭', x: 312, y: 80, m: 70 },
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
  { k: 'lal', e: '🌷', x: 312, y: 70, m: 70 },
  { k: 'd1', w: 'Au înflorit lalelele din fața școlii.', l: 'ce a înflorit? lalelele', box: true, bg: VERDE, m: 22, x: 312, y: 180 },
  { k: 'd2', w: 'Pe bancă stau doi bunici.', l: 'cine stă? doi bunici', box: true, bg: VERDE, m: 22, x: 312, y: 290 },
];
const capcana = (e, w, et, bg = VERDE) => [{ k: 'cpe', e, x: 312, y: 80, m: 80 }, prop('cpw', w, 210, { bg, m: 22 }), eticheta('cpl', et, 300)];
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
  ['l1', 'Vineri, elevii clasei a IV-a au vizitat muzeul satului.'],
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
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum se potrivesc subiectul și predicatul. Lucrăm ca niște corectori, la redacția revistei clasei.' },
  { c: 'B', poza: 'arata', t: 'Revista a primit un articol. Iată primul rând: Elevii clasei noastre a vizitat muzeul satului. Ce observi?', s: { obiecte: [...REVISTA, prop('p1', 'Elevii clasei noastre a vizitat muzeul satului.', 240, { bg: ROSU, m: 20 })] } },
  { c: 'C', poza: 'gandeste', t: 'Elevii sunt mulți, dar a vizitat se potrivește cu un elev, nu cu mai mulți.' },
  { c: 'B', poza: 'bucuros', t: 'Bine ai auzit! Corect este: elevii au vizitat. Azi aflăm cum găsim sigur astfel de greșeli, chiar și atunci când se ascund printre alte cuvinte.', s: { obiecte: [...REVISTA, prop('p1', 'Elevii clasei noastre a vizitat muzeul satului.', 200, { bg: ROSU, tai: true, m: 20 }), prop('p2', 'Elevii clasei noastre au vizitat muzeul satului.', 290, { bg: VERDE, m: 20 })] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Îți amintești cei doi termeni din lecția trecută. Predicatul spune ce face cineva sau ce se întâmplă. Subiectul spune cine sau ce face acțiunea. Îl găsim întrebând predicatul: cine a vizitat? Elevii. Ce a udat grădina? Ploaia.', s: { obiecte: SCHEMA } },
  { c: 'B', poza: 'arata', t: 'Predicatul se potrivește mereu cu subiectul lui. Această potrivire se numește acord. Când nu se potrivesc, avem un dezacord, adică o greșeală pe care o corectăm.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Întâi, acordul în număr. Dacă subiectul este unul singur, predicatul este la singular: un elev a vizitat. Dacă sunt mai mulți, predicatul este la plural: elevii au vizitat.', s: { obiecte: NUMAR } },
  { c: 'B', poza: 'arata', t: 'Apoi, acordul în persoană. Ascultă cum se schimbă predicatul: eu citesc, tu citești, el citește. Noi citim, voi citiți, ei citesc. Fiecare persoană are forma ei.', s: { obiecte: PERSOANA } },
  { c: 'B', q: { text: 'Voi … foarte frumos la serbare.', rostit: 'Voi, ceva, foarte frumos la serbare. Ce formă se potrivește?', var: ['cântați', 'cântăm', 'cântă'], corect: 'cântați', bine: 'Bravo! Voi cântați, la fel cum spunem voi citiți. Fiecare persoană are forma ei.', rau: 'Cântăm se potrivește cu noi, iar cântă cu el sau cu ei. Cu voi spunem: voi cântați.' }, s: { obiecte: lumina(PERSOANA, 'p2') } },
  { c: 'B', poza: 'arata', t: 'Acordul se vede la toate timpurile. Azi, elevul este, elevii sunt. Ieri, elevul a fost, elevii au fost. Mâine, elevul va fi, elevii vor fi.', s: { obiecte: TIMPURI } },
  { c: 'B', q: { text: 'Mâine, bunicii … la noi.', rostit: 'Mâine, bunicii, ceva, la noi. Ce formă se potrivește?', var: ['vor veni', 'va veni'], corect: 'vor veni', bine: 'Corect! Bunicii sunt doi, deci la viitor spunem vor veni. Va veni se potrivește cu un singur bunic.', rau: 'Bunicii sunt mai mulți. La viitor, pentru mai mulți spunem vor: bunicii vor veni.' }, s: { obiecte: lumina(TIMPURI, 'v3') } },
  { c: 'B', poza: 'arata', t: 'Avem și o probă sigură: înlocuim subiectul cu el, ea, ei, ele, noi sau voi. Elevii clasei noastre înseamnă ei. Ei a vizitat? Nu sună bine. Ei au vizitat, deci elevii au vizitat.', s: { obiecte: PROBA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună, pentru serbarea clasei. Subiectul are trei nume: Ioana, Mara și Victor. Fă tu proba și spune propoziția întreagă: au repetat sau a repetat o scenetă?', s: { obiecte: SERBARE } },
  { c: 'C', poza: 'gandeste', t: 'Ioana, Mara și Victor înseamnă ei. Ei au repetat, deci: Ioana, Mara și Victor au repetat o scenetă.' },
  { c: 'B', poza: 'arata', t: 'Exact! Acum cu eu și tu. Eu și Mara înseamnă noi: Eu și Mara am pictat decorul. Tu și Victor înseamnă voi: Tu și Victor ați adus costumele.', s: { obiecte: EU_TU } },
  { c: 'B', q: { text: 'Eu și tu … în aceeași echipă.', rostit: 'Eu și tu, ceva, în aceeași echipă. Ce formă se potrivește?', var: ['suntem', 'sunteți', 'sunt'], corect: 'suntem', bine: 'Bravo! Când printre nume sunt eu, spunem noi, chiar dacă alături este și tu. Noi suntem în aceeași echipă.', rau: 'Eu împreună cu oricine înseamnă noi. Noi suntem, deci: eu și tu suntem în aceeași echipă.' }, s: { obiecte: lumina(EU_TU, 'g1') } },
  { c: 'B', poza: 'arata', t: 'Subiectul nu stă mereu la început. Ascultă: Au înflorit lalelele din fața școlii. Pe bancă stau doi bunici. Întrebăm predicatul: ce a înflorit? Lalelele. Cine stă pe bancă? Doi bunici.', s: { obiecte: DUPA } },
  { c: 'B', q: { text: 'Care propoziție este corectă?', rostit: null, var: ['În curte se aud glasuri vesele.', 'În curte se aude glasuri vesele.'], corect: 'În curte se aud glasuri vesele.', bine: 'Corect! Ce se aude? Glasuri vesele, adică mai multe. Deci se aud.', rau: 'Întrebăm: ce se aude? Glasuri vesele. Sunt mai multe, deci spunem se aud.' }, s: { obiecte: [{ k: 'cur', e: '🏫', x: 312, y: 150, m: 100 }] } },
  { c: 'C', poza: 'bucuros', t: 'Deci întreb cine sau ce face acțiunea, oriunde ar sta subiectul, și apoi fac proba.' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: lângă predicat stă un cuvânt la plural, dar nu el este subiectul. Ghiozdanul cu cărțile lui Matei este greu. Ce este greu? Ghiozdanul, nu cărțile. Proba: el este greu.', s: { obiecte: capcana('🎒', 'Ghiozdanul cu cărțile lui Matei este greu.', 'ghiozdanul → el → este') } },
  { c: 'B', q: { text: 'Cântecul greierilor … până în zori.', rostit: 'Cântecul greierilor, ceva, până în zori. Ce formă se potrivește?', var: ['se aude', 'se aud'], corect: 'se aude', bine: 'Bravo! Ce se aude? Cântecul, unul singur. Greierii doar stau alături de el. Proba: el se aude.', rau: 'Întrebăm: ce se aude? Cântecul, nu greierii. Cântecul este unul, deci se aude.' }, s: { obiecte: [{ k: 'cpe', e: '🦗', x: 312, y: 80, m: 80 }, prop('cpw', 'Cântecul greierilor … până în zori.', 210, { bg: ALB })] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: cuvântul fiecare. Fiecare dintre copii a primit o diplomă. Chiar dacă alături stă cuvântul copii, fiecare îi ia pe rând, câte unul. De aceea predicatul este la singular.', s: { obiecte: capcana('🏅', 'Fiecare dintre copii a primit o diplomă.', 'fiecare → câte unul → singular') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: numerele. Douăzeci de copii au venit la serbare. O sută de elevi au plantat copaci. Spunem o sută, dar sunt foarte mulți elevi, deci predicatul este la plural.', s: { obiecte: [{ k: 'cpe', e: '🌳', x: 312, y: 70, m: 70 }, prop('n1', 'Douăzeci de copii au venit la serbare.', 180, { bg: VERDE }), prop('n2', 'O sută de elevi au plantat copaci.', 260, { bg: VERDE }), eticheta('cpl', 'o sută de elevi → ei → au', 340)] } },
  { c: 'B', q: { text: 'O sută de spectatori … la final.', rostit: 'O sută de spectatori, ceva, la final. Ce formă se potrivește?', var: ['au aplaudat', 'a aplaudat'], corect: 'au aplaudat', bine: 'Corect! O sută de spectatori sunt mulți oameni. Proba: ei au aplaudat.', rau: 'Cuvântul o ne poate păcăli. O sută de spectatori sunt mulți oameni, deci spunem au aplaudat.' }, s: { obiecte: [{ k: 'cpe', e: '👏', x: 312, y: 80, m: 80 }, prop('cpw', 'O sută de spectatori … la final.', 210, { bg: ALB })] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: unele predicate sună la fel pentru unul și pentru mai mulți. Copilul aleargă, copiii aleargă. Ca să verificăm, trecem propoziția la trecut: copilul a alergat, copiii au alergat.', s: { obiecte: SUNA } },
  { c: 'C', poza: 'bucuros', t: 'Ce truc bun! La trecut se vede imediat dacă subiectul și predicatul se potrivesc.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ne întoarcem la articolul pentru revistă și îl citim tot, cu ochi de corector. Primul rând l-am corectat deja. Mai sunt trei dezacorduri, iar două rânduri sunt corecte.', s: { obiecte: cu(ARTICOL, 'l1', { bg: VERDE }) } },
  { c: 'B', q: { text: 'Ghidul și doamna învățătoare … case vechi. Ce formă se potrivește?', rostit: 'Ghidul și doamna învățătoare, ceva, case vechi. Ce formă se potrivește?', var: ['ne-au arătat', 'ne-a arătat', 'ne-ați arătat'], corect: 'ne-au arătat', bine: 'Bravo! Ghidul și doamna învățătoare înseamnă ei. Ei ne-au arătat case vechi.', rau: 'Facem proba: ghidul și doamna învățătoare înseamnă ei. Spunem ei ne-au arătat.' }, s: { obiecte: lumina(cu(ARTICOL, 'l1', { bg: VERDE }), 'l2') } },
  { c: 'B', q: { text: 'Într-o odaie … două lăzi de zestre pictate.', rostit: 'Într-o odaie, ceva, două lăzi de zestre pictate. Ce formă se potrivește?', var: ['stăteau', 'stătea'], corect: 'stăteau', bine: 'Corect! Ce stătea în odaie? Două lăzi. Subiectul stă după predicat, dar sunt două, deci stăteau.', rau: 'Întrebăm: ce stătea în odaie? Două lăzi de zestre. Sunt mai multe, deci spunem stăteau.' }, s: { obiecte: lumina(cu(ARTICOL, ['l1', 'l2'], { bg: VERDE }), 'l3') } },
  { c: 'C', poza: 'gandeste', t: 'Și ultimul rând: toți copiii sunt mulți, deci au mulțumit ghidului.', s: { obiecte: lumina(cu(ARTICOL, ['l1', 'l2', 'l3'], { bg: VERDE }), 'l6') } },
  { c: 'B', poza: 'bucuros', t: 'Iată articolul corectat. Rândul cu eu și Bianca și cel cu fiecare dintre noi erau corecte de la început. Un corector bun schimbă doar ce este greșit.', s: { obiecte: ARTICOL_BUN } },
  { c: 'B', poza: 'arata', t: 'Și când un prieten greșește acordul când vorbește? Nu râdem de el și nu îl întrerupem. Putem repeta firesc forma corectă: Da, au venit toți! Așa învățăm unii de la alții.', s: { obiecte: [{ k: 'pri', e: '🤝', x: 312, y: 150, m: 110 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum verificăm acordul.', s: { obiecte: [], card: { titlu: '⭐ Subiectul și predicatul se potrivesc', randuri: ['Acordul: predicatul se potrivește cu subiectul.', 'Unul: singular. Mai mulți: plural.', 'Eu și oricine: noi. Tu și altcineva: voi.', 'Întreb cine sau ce, oriunde ar sta subiectul.', 'Proba: îl înlocuiesc cu el, ei, noi sau voi.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întreabă cine sau ce face acțiunea, apoi fă proba cu el, ei, noi sau voi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este acordul?', null, 'potrivirea predicatului cu subiectul', ['o greșeală de scriere', 'un semn de punctuație'], 'Acord înseamnă potrivire.'),
    b('Fetele … la cor în fiecare marți.', 'Fetele, ceva, la cor în fiecare marți. Ce formă se potrivește?', 'merg', ['merge'], 'Fetele sunt mai multe: ele merg.'),
    b('Care propoziție are un dezacord?', null, 'Câinii a lătrat.', ['Câinii au lătrat.', 'Câinele a lătrat.'], 'Câinii sunt mai mulți, deci spunem au lătrat.'),
    // mediu
    e('Eu și sora mea … la munte.', 'Eu și sora mea, ceva, la munte. Ce formă se potrivește?', 'vom merge', ['vor merge', 'va merge'], 'Eu și altcineva înseamnă noi: noi vom merge.'),
    e('Pe raft … trei borcane cu miere.', 'Pe raft, ceva, trei borcane cu miere. Ce formă se potrivește?', 'sunt', ['este'], 'Ce este pe raft? Trei borcane, adică mai multe.'),
    e('Fiecare dintre elevi … un desen.', 'Fiecare dintre elevi, ceva, un desen. Ce formă se potrivește?', 'a făcut', ['au făcut'], 'Fiecare îi ia pe rând, câte unul: predicatul este la singular.'),
    // de gândire
    e('Mirosul plăcintelor … până în stradă.', 'Mirosul plăcintelor, ceva, până în stradă. Ce formă se potrivește?', 'se simte', ['se simt'], 'Ce se simte? Mirosul, unul singur, nu plăcintele.'),
    e('Copiii aleargă în parc. Cum spunem la trecut?', null, 'Copiii au alergat în parc.', ['Copiii a alergat în parc.'], 'La trecut, pentru mai mulți spunem au.'),
  ];
}
