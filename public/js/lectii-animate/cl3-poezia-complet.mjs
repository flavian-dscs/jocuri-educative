// Limba și literatura română, clasa a III-a (varianta Completă): poezia – titlul și autorul, versul și strofa
// (definiții exacte, numărăm versurile pe rânduri, nu pe propoziții), tablourile fiecărei strofe, imaginile
// (ce vedem, ce auzim, ce simțim), comparația (cuvântul „ca”), personificarea (lucrurile fac ce fac oamenii),
// cine vorbește în poezie, rima (definiția) încrucișată față de cea împerecheată, capcanele rimei, sentimentul,
// ilustrarea (culori calde și reci, un vers ca titlu al desenului) și recitarea expresivă.
// Poezii originale: „Iarna la fereastră” (trei strofe, rimă încrucișată) și „Ploaia de vară” (rimă împerecheată),
// de Bipo. Profesor: Bipo.
import { FINAL, randCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-poezia-complet', baza: 'cl3-poezia', titlu: 'Poezia: citim, simțim și ilustrăm', icon: '❄️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-poezia'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const VERSURI = [
  'Fulgii cad ușor pe stradă',
  'Ca o pânză de mătase,',
  'Toată curtea e zăpadă,',
  'Albă până lângă case.',
  'Lângă sobă, motănelul',
  'Toarce-ncet, cu ochii-nchiși,',
  'Iar pe geam, cu degețelul,',
  'Desenez brăduți aprinși.',
  'Seara, luna, ca o mamă,',
  'Peste sat presară stele',
  'Și pe toți la somn ne cheamă,',
  'Strecurată prin perdele.',
];
// strofa întâi în stânga, a doua în dreapta, a treia jos, la mijloc
const POZ = (i) => (i < 4 ? [165, 92 + i * 32] : i < 8 ? [460, 92 + (i - 4) * 32] : [312, 250 + (i - 8) * 32]);
const POEZIA = [
  { k: 'titlu', w: 'Iarna la fereastră', x: 312, y: 24, m: 24, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 52, m: 15, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: POZ(i)[0], y: POZ(i)[1], m: 18, c: '#fff' })),
];
const S1 = ['v0', 'v1', 'v2', 'v3'];
const S2 = ['v4', 'v5', 'v6', 'v7'];
const S3 = ['v8', 'v9', 'v10', 'v11'];
const lumina = (chei) => cu(POEZIA, chei, { lumina: true, c: '#fde68a' });
// perechi de rime: [cheie, cuvânt, cuvânt, y, culoare]
const perechi = (lista) => lista.flatMap(([k, a, b, y, bg]) => [
  { k: `${k}a`, w: a, box: true, bg, m: 24, x: 190, y },
  { k: `${k}t`, w: '~', m: 30, c: '#fff', x: 312, y },
  { k: `${k}b`, w: b, box: true, bg, m: 24, x: 434, y },
]);
const RIME3 = [
  { k: 'rt', w: 'Rimă încrucișată', m: 24, c: '#fde68a', x: 312, y: 50 },
  ...perechi([['r1', 'mamă (1)', 'cheamă (3)', 150, '#fde68a'], ['r2', 'stele (2)', 'perdele (4)', 250, '#bfdbfe']]),
  { k: 'rs', w: '1 cu 3, 2 cu 4', box: true, m: 22, x: 312, y: 340 },
];
const PLOAIA = [
  { k: 'pt', w: 'Ploaia de vară', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...['Picături mărunte sună', 'Pe umbrela mea cea bună.', 'Broaștele, din lac, la mal,', 'Cântă vesel, ca la bal.'].map((w, i) => ({ k: `p${i}`, w, x: 312, y: 100 + i * 40, m: 22, c: '#fff' })),
];
const RIME_PLOAIA = [
  PLOAIA[0],
  { k: 'rt', w: 'Rimă împerecheată', m: 24, c: '#fde68a', x: 312, y: 90 },
  ...perechi([['q1', 'sună (1)', 'bună (2)', 170, '#fde68a'], ['q2', 'mal (3)', 'bal (4)', 260, '#bbf7d0']]),
  { k: 'rs', w: '1 cu 2, 3 cu 4', box: true, m: 22, x: 312, y: 345 },
];
const TABLOURI = [
  ...randCuv([['ta', 'Afară, ziua'], ['tb', 'Lângă sobă'], ['tc', 'Seara, cu luna']], 55, { m: 18, bg: '#e0f2fe' }),
  { k: 'ea', e: '❄️🏘️', x: 156, y: 160, m: 54 },
  { k: 'eb', e: '🔥🐈', x: 312, y: 160, m: 54 },
  { k: 'ec', e: '🌙⭐', x: 468, y: 160, m: 54 },
  ...randCuv([['ca', 'alb, albastru'], ['cb', 'galben, roșu'], ['cc', 'bleumarin, galben']], 270, { m: 16, bg: '#fde68a' }),
  ...randCuv([['da', 'culori reci'], ['db', 'culori calde'], ['dc', 'reci și calde']], 330, { m: 16 }),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim o poezie ca adevărații cititori. O ascultăm, o desfacem în părți, îi descoperim secretele, apoi o ilustrăm și o recităm.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că o poezie are versuri și strofe. Și că, de multe ori, rimează!' },
  { c: 'B', poza: 'arata', t: 'Așa este. Azi îți arăt ce se ascunde în spatele lor. Ascultă poezia mea, Iarna la fereastră. Are trei strofe.', s: { obiecte: POEZIA } },
  { c: 'B', poza: 'arata', t: 'Fulgii cad ușor pe stradă ca o pânză de mătase, toată curtea e zăpadă, albă până lângă case.', s: { obiecte: lumina(S1) } },
  { c: 'B', poza: 'arata', t: 'Lângă sobă, motănelul toarce-ncet, cu ochii-nchiși, iar pe geam, cu degețelul, desenez brăduți aprinși.', s: { obiecte: lumina(S2) } },
  { c: 'B', poza: 'arata', t: 'Seara, luna, ca o mamă, peste sat presară stele și pe toți la somn ne cheamă, strecurată prin perdele.', s: { obiecte: lumina(S3) } },
  { c: 'C', poza: 'bucuros', t: 'Mi-a plăcut luna care presară stele! Parcă aud și motanul cum toarce.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Să o desfacem în părți. Titlul ne spune despre ce este poezia: despre iarna văzută de la fereastră. Sub titlu stă numele autorului, adică al celui care a scris-o.', s: { obiecte: lumina(['titlu', 'autor']) } },
  { c: 'B', poza: 'arata', t: 'Fiecare rând al poeziei se numește vers. Un grup de versuri, despărțit de celelalte printr-un spațiu liber, se numește strofă. Poezia noastră are trei strofe, fiecare cu câte patru versuri.', s: { obiecte: POEZIA } },
  { c: 'B', q: { text: 'Câte versuri are, în total, poezia?', rostit: null, var: [12, 8, 3], corect: 12, bine: 'Bravo! Trei strofe a câte patru versuri fac douăsprezece versuri.', rau: 'Fiecare strofă are patru versuri, iar strofele sunt trei. Patru plus patru plus patru fac douăsprezece.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare strofă pictează un tablou. Prima ne arată ziua, afară, când ninge. A doua ne mută în casă, lângă sobă. A treia ne arată satul seara, sub lună.', s: { obiecte: TABLOURI.filter((o) => /^[te]/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Poetul pictează cu imagini. Unele cuvinte ne arată ce vedem: zăpada albă, stelele. Altele ne fac să auzim: motănelul toarce. Iar altele ne fac să simțim căldura de lângă sobă.', s: { obiecte: lumina(['v3', 'v4', 'v5', 'v9']) } },
  { c: 'B', poza: 'arata', t: 'Uneori poetul pune alături două lucruri care seamănă. Asta este comparația. O recunoști după cuvântul ca: fulgii cad ca o pânză de mătase, iar luna este ca o mamă.', s: { obiecte: lumina(['v1', 'v8']) } },
  { c: 'B', q: { text: 'De ce este luna comparată cu o mamă?', rostit: null, var: ['are grijă de sat', 'este rotundă', 'este rece'], corect: 'are grijă de sat', bine: 'Bravo! Ca o mamă, luna veghează satul și îi cheamă pe toți la somn.', rau: 'În poezie, luna presară stele și ne cheamă la somn, cum face o mamă grijulie. Seamănă prin grija ei.' }, s: { obiecte: lumina(S3) } },
  { c: 'B', poza: 'arata', t: 'Încă un secret: în poezie, lucrurile pot face ce fac oamenii. Luna ne cheamă la somn, dar luna nu vorbește cu adevărat. Poetul îi dă viață. Asta se numește personificare.', s: { obiecte: lumina(['v8', 'v10']) } },
  { c: 'B', q: { text: 'Care lucru face ce face un om?', rostit: null, var: ['luna ne cheamă', 'fulgii cad', 'curtea e albă'], corect: 'luna ne cheamă', bine: 'Corect! Doar oamenii pot chema pe cineva la somn. Poetul îi dă lunii viață.', rau: 'Fulgii chiar cad, iar curtea chiar e albă. Dar luna nu poate chema pe nimeni: poetul îi dă viață.' } },
  { c: 'B', poza: 'arata', t: 'Cine vorbește în poezie? Un copil, care spune: desenez. Vorbește despre sine, la persoana întâi. Prin ochii lui vedem iarna și simțim ce simte el.', s: { obiecte: lumina(['v7']) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, rima. Rima este potrivirea sunetelor de la sfârșitul a două versuri. În strofa a treia, mamă rimează cu cheamă, iar stele cu perdele.', s: { obiecte: RIME3.filter((o) => o.k !== 'rs' && o.k !== 'rt') } },
  { c: 'B', poza: 'arata', t: 'Uită-te unde stau. Versul unu rimează cu versul trei, iar versul doi cu versul patru. Rimele se încrucișează, ca două sfori. De aceea se numește rimă încrucișată.', s: { obiecte: RIME3 } },
  { c: 'B', poza: 'arata', t: 'Mai există un fel de rimă. Ascultă poezioara Ploaia de vară. Picături mărunte sună pe umbrela mea cea bună. Broaștele, din lac, la mal, cântă vesel, ca la bal. Spune-mi tu: cum rimează?', s: { obiecte: PLOAIA } },
  { c: 'C', poza: 'gandeste', t: 'Tot încrucișat, ca la iarnă: versul unu cu versul trei!' },
  { c: 'B', poza: 'arata', t: 'Hai să verificăm. Sună rimează cu bună: versul unu cu versul doi. Mal rimează cu bal: versul trei cu versul patru. Rimează versurile vecine, în perechi. Aceasta este rima împerecheată.', s: { obiecte: RIME_PLOAIA } },
  { c: 'B', q: { text: 'Ce fel de rimă are poezia Ploaia de vară?', rostit: null, var: ['împerecheată', 'încrucișată'], corect: 'împerecheată', bine: 'Bravo! Rimează versurile vecine: unu cu doi, trei cu patru.', rau: 'Sună rimează cu bună, iar mal cu bal. Rimează versurile vecine, în perechi: este rima împerecheată.' } },
  { c: 'B', q: { text: 'Ce comparație găsești în Ploaia de vară?', rostit: null, var: ['ca la bal', 'pe umbrela mea', 'din lac'], corect: 'ca la bal', bine: 'Corect! Broaștele cântă vesel, ca la un bal. Cuvântul ca anunță comparația.', rau: 'Caută cuvântul ca. Broaștele cântă vesel, ca la bal: aceasta este comparația.' }, s: { obiecte: PLOAIA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un vers nu este același lucru cu o propoziție. Fulgii cad ușor pe stradă ca o pânză de mătase este o singură propoziție, dar ocupă două versuri. Versurile le numărăm după rânduri.', s: { obiecte: lumina(['v0', 'v1']) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: rima se aude la sfârșitul cuvintelor, nu la început. Casă și masă rimează. Casă și cană încep la fel, dar nu rimează.', s: { obiecte: [...randCuv([['c1', 'casă ~ masă ✔'], ['c2', 'casă ~ cană ✘']], 200, { m: 28 }).map((o, i) => ({ ...o, bg: i ? '#fecaca' : '#bbf7d0' }))] } },
  { c: 'B', q: { text: 'Care pereche de cuvinte rimează?', rostit: null, var: ['stele, perdele', 'stele, stradă', 'mamă, mare'], corect: 'stele, perdele', bine: 'Bravo! Stele și perdele se termină la fel. Celelalte perechi doar încep la fel.', rau: 'Stele și stradă, mamă și mare încep la fel, dar se termină diferit. Stele și perdele se termină la fel: ele rimează.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: o poezie despre iarnă nu este neapărat rece sau tristă. Ne uităm la cuvinte: motănelul toarce, copilul desenează brăduți, luna veghează satul.', s: { obiecte: lumina(['v5', 'v7', 'v9']) } },
  { c: 'B', q: { text: 'Ce sentiment ne transmite poezia?', rostit: null, var: ['liniște și căldură', 'frică', 'supărare'], corect: 'liniște și căldură', bine: 'Perfect! Afară e frig, dar poezia e plină de liniște și de căldura casei.', rau: 'Fulgii cad ușor, motanul toarce, luna ne cheamă la somn. Poezia ne transmite liniște și căldură, chiar dacă afară e iarnă.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ilustrăm poezia. Alegem un tablou și culorile potrivite sentimentului. Pentru ninsoare: alb și albastru, culori reci. Pentru sobă: galben și roșu, culori calde. Pentru seara cu lună: bleumarin, cu stele galbene.', s: { obiecte: TABLOURI } },
  { c: 'B', q: { text: 'Ce culori alegi pentru tabloul cu soba?', rostit: null, var: ['galben și roșu', 'alb și albastru', 'gri și negru'], corect: 'galben și roșu', bine: 'Bravo! Culorile calde arată căldura focului din sobă.', rau: 'Lângă sobă e cald. Se potrivesc culorile calde: galben, portocaliu, roșu.' }, s: { obiecte: cu(TABLOURI, ['tb', 'eb', 'cb', 'db'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum recităm. Citim rar, cu tonul potrivit: aici, încet și cald. Facem o pauză mică la sfârșitul fiecărui vers și o pauză mai mare între strofe. Cuvintele importante le spunem puțin mai apăsat.', s: { obiecte: POEZIA } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc? Seara, luna, ca o mamă, peste sat presară stele și pe toți la somn ne cheamă, strecurată prin perdele.', s: { obiecte: lumina(S3) } },
  { c: 'B', poza: 'bucuros', t: 'Frumos! Ai făcut pauzele la locul lor. Acum alege-ți versul preferat și scrie-l sub desen, ca titlu. Așa, desenul și poezia vorbesc împreună.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum citim, simțim și ilustrăm o poezie.', s: { obiecte: [], card: { titlu: '⭐ Poezia', randuri: ['Versul este un rând, iar strofa este un grup de versuri.', 'Rima încrucișată: versul unu cu trei, doi cu patru.', 'Rima împerecheată: versul unu cu doi, trei cu patru.', 'Comparația folosește cuvântul ca: luna, ca o mamă.', 'Fiecare strofă poate picta un tablou, cu un sentiment.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți poezia Iarna la fereastră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numește un rând dintr-o poezie?', null, 'vers', ['strofă', 'titlu'], 'Fiecare rând al poeziei este un vers.'),
    e('Cum se numește un grup de versuri?', null, 'strofă', ['rimă', 'titlu'], 'Strofa este un grup de versuri, despărțit printr-un spațiu.'),
    e('Ce cuvânt din poezie rimează cu „mamă”?', 'Ce cuvânt din poezie rimează cu mamă?', 'cheamă', ['stele', 'lună'], 'Ascultă sfârșitul cuvintelor din strofa a treia.'),
    // mediu
    e('Versul unu rimează cu doi, iar trei cu patru. Ce rimă este?', null, 'împerecheată', ['încrucișată'], 'Rimează versurile vecine, în perechi.'),
    e('Ce cuvânt anunță o comparație?', null, 'ca', ['și', 'pe'], 'Fulgii cad ca o pânză de mătase.'),
    e('Ce culori alegi pentru un tablou cu foc în sobă?', null, 'galben și roșu', ['alb și albastru', 'gri și negru'], 'Focul se pictează cu culori calde.'),
    // de gândire
    e('„Vântul cântă la fereastră.” Vântul face ce face…', 'Vântul cântă la fereastră. Vântul face ce face cine?', 'un om', ['un copac', 'o piatră'], 'Doar oamenii cântă. Poetul îi dă vântului viață: este o personificare.'),
    e('O poezie are 4 strofe a câte 4 versuri. Câte versuri are?', 'O poezie are patru strofe a câte patru versuri. Câte versuri are?', 16, [8, 12], 'Adună câte patru versuri pentru fiecare strofă.'),
  ];
}
