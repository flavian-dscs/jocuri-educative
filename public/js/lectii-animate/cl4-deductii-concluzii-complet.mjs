// Limba și literatura română, clasa a IV-a (varianta Completă): deducții și concluzii simple, pe larg – termenii
// (indiciul, a deduce, deducția, concluzia); deducția nu e predicție (predicția privește ce urmează, deducția
// descoperă ce e ascuns acum); indiciile din text și ce știm din viață; mai multe indicii fac deducția mai sigură;
// ce putem deduce (ce simte un personaj, cum este, de ce s-a întâmplat ceva, ce s-a întâmplat înainte, locul și
// timpul); concluzia la un text literar și la unul informativ; proba „De unde știu?”; capcane: un singur indiciu
// înșală, concluzia prea mare (toți, toate), părerea trecută drept concluzie; aplicăm pe un anunț de pe ușa clasei.
// Varianta De bază: cl4-deductii-concluzii. Texte originale: „Ochelarii bunicului”, „Bucătăria”, „Pinguinii
// imperiali” și anunțul echipei de teatru, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-deductii-concluzii-complet', baza: 'cl4-deductii-concluzii', titlu: 'Deducții și concluzii simple din text', icon: '🕵️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-deductii-concluzii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const OCH = [
  { k: 'titlu', w: 'Ochelarii bunicului', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['o0', 'Bunicul Petre căuta ceva prin toată casa.'],
    ['o1', 'A ridicat pernele, a deschis sertarele și s-a uitat sub masă.'],
    ['o2', '– Fără ei nu pot citi ziarul! a oftat el.'],
    ['o3', 'Nepoata lui, Ioana, s-a uitat la el și a izbucnit în râs.'],
    ['o4', 'Bunicul și-a dus mâna la frunte și a început să râdă și el.'],
  ], 90, { m: 17 }, 56),
];
const TERMENI = coloanaCuv([
  ['m1', 'indiciul: o informație din text'],
  ['m2', 'a deduce: a afla ce textul nu spune direct'],
  ['m3', 'deducția: ce am aflat din indicii'],
  ['m4', 'concluzia: ideea care reiese din tot textul'],
], 80, { m: 20, bg: '#e0f2fe' }, 76);
const DIFERENTA = [
  { k: 'dp', w: 'predicția', l: 'ce va urma', box: true, bg: '#fde68a', m: 26, x: 160, y: 120 },
  { k: 'dd', w: 'deducția', l: 'ce e ascuns acum', box: true, bg: '#bbf7d0', m: 26, x: 464, y: 120 },
  { k: 'dpe', e: '🔮', x: 160, y: 260, m: 80 }, { k: 'dde', e: '🕵️', x: 464, y: 260, m: 80 },
];
const FORMULA = [
  { k: 'g1', w: 'Textul spune: Fără ei nu pot citi ziarul.', box: true, bg: '#bfdbfe', m: 19, x: 312, y: 60 },
  { k: 'j1', e: '➕', x: 312, y: 115, m: 34 },
  { k: 'g2', w: 'Eu știu: mulți bunici citesc cu ochelari.', box: true, bg: '#e0f2fe', m: 19, x: 312, y: 170 },
  { k: 'j2', e: '⬇️', x: 312, y: 230, m: 40 },
  { k: 'g3', w: 'Deduc: bunicul caută ochelarii.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 300 },
  { k: 'och', e: '👓', x: 560, y: 300, m: 50 },
];
const TIPURI = coloanaCuv([
  ['t1', '😊 ce simte un personaj'],
  ['t2', '🧩 cum este un personaj'],
  ['t3', '❓ de ce s-a întâmplat ceva'],
  ['t4', '⏪ ce s-a întâmplat înainte'],
  ['t5', '📍 unde și când se petrece'],
], 60, { m: 20, bg: '#e0f2fe' }, 66);
const CONC = [
  { k: 'cd', w: 'Deci, uneori căutăm departe', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 160 },
  { k: 'cd2', w: 'ce avem chiar lângă noi.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 220 },
  { k: 'och', e: '👓', x: 312, y: 320, m: 60 },
];
const PRAJ = [
  { k: 'titlu', w: 'Bucătăria', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['p0', 'În bucătărie mirosea a vanilie.'],
    ['p1', 'Pe masă erau coji de ouă, făină împrăștiată și un castron gol.'],
    ['p2', 'Ușa cuptorului era încă fierbinte.'],
    ['p3', 'Mama ținea în mână o lumânare cu cifra 10.'],
  ], 100, { m: 17 }, 62),
  { k: 'tort', e: '🎂', x: 312, y: 350, m: 50 },
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const PING = [
  { k: 'titlu', w: 'Pinguinii imperiali', x: 312, y: 36, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['n0', 'Pinguinii imperiali au pene dese, lipite una de alta.'],
    ['n1', 'Sub piele au un strat gros de grăsime.'],
    ['n2', 'În iernile geroase, se strâng în grupuri mari,'],
    ['n3', 'ca să se încălzească unii pe alții.'],
  ], 95, { m: 17 }, 56),
  { k: 'pg', e: '🐧', x: 312, y: 345, m: 60 },
];
const ANUNT = [
  { k: 'an', w: '📌 ANUNȚ', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['a0', 'Căutăm cutii de carton, sfoară, lipici și pânză albastră.'],
    ['a1', 'Aduceți-le până joi, în clasa a IV-a B.'],
    ['a2', 'Repetițiile încep vineri, după ore, în sala de festivități.'],
    ['a3', 'Echipa de teatru'],
  ], 100, { m: 17, bg: '#fef9c3' }, 64),
  { k: 'masti', e: '🎭', x: 312, y: 355, m: 50 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să facem deducții și să tragem concluzii. Sunt două unelte de detectiv pe care le folosești la orice text.' },
  { c: 'C', poza: 'gandeste', t: 'Dar detectivii nu citesc, ei caută urme!' },
  { c: 'B', poza: 'arata', t: 'Și cititorul bun caută urme, doar că le găsește în cuvinte. Ascultă și pândește-le. Bunicul Petre căuta ceva prin toată casa. A ridicat pernele, a deschis sertarele și s-a uitat sub masă.', s: { obiecte: lumina(OCH, ['o0', 'o1']) } },
  { c: 'B', poza: 'arata', t: 'Fără ei nu pot citi ziarul! a oftat el. Nepoata lui, Ioana, s-a uitat la el și a izbucnit în râs. Bunicul și-a dus mâna la frunte și a început să râdă și el.', s: { obiecte: lumina(OCH, ['o2', 'o3', 'o4']) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mai întâi, termenii exacți. Indiciul este o informație din text. A deduce înseamnă a afla ce textul nu spune direct, iar ce aflăm se numește deducție. Concluzia este ideea care reiese din tot textul.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Atenție, deducția nu e predicție! Predicția spune ce va urma. Deducția descoperă ce este ascuns chiar acum, în ce am citit deja.', s: { obiecte: DIFERENTA } },
  { c: 'B', q: { text: 'Ce caută bunicul?', rostit: null, var: ['ochelarii', 'cheile', 'ziarul'], corect: 'ochelarii', bine: 'Bravo! Indiciul este: fără ei nu pot citi ziarul. Ce ne trebuie ca să citim? Ochelarii.', rau: 'Bunicul spune: fără ei nu pot citi ziarul. Ziarul îl are deja. Ca să citească, îi trebuie ochelarii.' }, s: { obiecte: lumina(OCH, 'o2') } },
  { c: 'B', poza: 'arata', t: 'Uite cum ai lucrat. Ai luat ce spune textul și ai adăugat ce știi tu din viață. Din cele două a ieșit deducția.', s: { obiecte: FORMULA } },
  { c: 'B', q: { text: 'Unde erau, de fapt, ochelarii?', rostit: null, var: ['pe fruntea bunicului', 'sub masă', 'într-un sertar'], corect: 'pe fruntea bunicului', bine: 'Excelent! Ai legat două indicii: Ioana râde când se uită la el, iar bunicul își duce mâna la frunte.', rau: 'Sub masă și în sertare a căutat deja. Ioana râde uitându-se la el, iar el își duce mâna la frunte: acolo erau.' }, s: { obiecte: lumina(OCH, ['o3', 'o4']) } },
  { c: 'B', poza: 'arata', t: 'Ai văzut? Doar râsul Ioanei nu ne-ar fi spus unde sunt ochelarii. Mâna dusă la frunte a completat indiciul. Cu cât avem mai multe indicii care se potrivesc, cu atât deducția e mai sigură.' },
  { c: 'B', poza: 'arata', t: 'Putem deduce multe feluri de lucruri: ce simte un personaj, cum este el, de ce s-a întâmplat ceva, ce s-a întâmplat înainte, unde și când se petrece.', s: { obiecte: TIPURI } },
  { c: 'B', q: { text: 'Ce deduci despre felul de a fi al bunicului?', rostit: null, var: ['știe să râdă de el însuși', 'se supără repede', 'e foarte ordonat'], corect: 'știe să râdă de el însuși', bine: 'Bravo! Nu se supără pe Ioana, ci râde și el. O trăsătură se deduce din fapte.', rau: 'Când Ioana râde, bunicul nu se supără, ci râde și el. Deci știe să râdă de el însuși.' }, s: { obiecte: cu(TIPURI, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum concluzia. Punem cap la cap: bunicul a răscolit toată casa, iar ochelarii stăteau chiar pe fruntea lui. Deci, uneori căutăm departe ce avem chiar lângă noi.', s: { obiecte: CONC } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'E rândul tău. Ascultă: În bucătărie mirosea a vanilie. Pe masă erau coji de ouă, făină împrăștiată și un castron gol. Ușa cuptorului era încă fierbinte.', s: { obiecte: lumina(PRAJ, ['p0', 'p1', 'p2']) } },
  { c: 'B', poza: 'arata', t: 'Mama ținea în mână o lumânare cu cifra zece. Ce s-a întâmplat în bucătărie și de ce?', s: { obiecte: lumina(PRAJ, 'p3') } },
  { c: 'C', poza: 'gandeste', t: 'Cred că mama a făcut clătite, pentru că pe masă sunt ouă și făină.' },
  { c: 'B', poza: 'arata', t: 'Ai folosit indicii, dar nu pe toate. Clătitele se fac în tigaie, nu în cuptor. Iar lumânarea cu cifra zece se pune pe un tort aniversar. Deci mama a copt un tort pentru cineva care împlinește zece ani.', s: { obiecte: lumina(PRAJ, ['p2', 'p3']) } },
  { c: 'B', q: { text: 'Ce s-a întâmplat înainte de scena din text?', rostit: null, var: ['mama a copt ceva', 'a fost o furtună', 'mama a dormit'], corect: 'mama a copt ceva', bine: 'Corect! Cuptorul încă fierbinte și castronul gol arată ce s-a întâmplat înainte: mama a copt ceva.', rau: 'Ușa cuptorului e încă fierbinte, iar castronul e gol. Deci înainte mama a copt ceva.' } },
  { c: 'B', q: { text: '„Mama ținea o lumânare cu cifra 10.” Ce deduci?', rostit: 'Mama ținea o lumânare cu cifra zece. Ce deduci?', var: ['cineva împlinește zece ani', 's-a luat curentul', 'mama citește o carte'], corect: 'cineva împlinește zece ani', bine: 'Bravo! O lumânare cu o cifră se pune pe tortul de ziua cuiva. Ai ținut seama de toate indiciile.', rau: 'Dacă se lua curentul, nu era nevoie de o cifră pe lumânare. Lumânarea cu cifra zece se pune pe tortul de ziua cuiva.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un singur indiciu ne poate păcăli. Radu are ochii roșii. A plâns? Poate. Dar poate a stat în vânt rece sau a înotat. Avem nevoie de mai multe indicii.', s: { obiecte: capcana('👀', 'Radu are ochii roșii.') } },
  { c: 'B', q: { text: 'Radu are ochii roșii, ține ochelarii de înot în mână, iar părul îi e ud. Ce deduci?', rostit: null, var: ['a fost la înot', 'a plâns', 'a stat la soare'], corect: 'a fost la înot', bine: 'Bravo! Trei indicii spun același lucru: ochii roșii, ochelarii de înot și părul ud.', rau: 'Uită-te la toate indiciile: ochelarii de înot și părul ud se potrivesc cu ochii roșii. Radu a fost la înot.' }, s: { obiecte: capcana('🥽', 'ochi roșii + ochelari de înot + păr ud', '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: concluzia prea mare. Ca s-o vedem, ascultă un text informativ despre pinguinii imperiali.', s: { obiecte: PING } },
  { c: 'B', poza: 'arata', t: 'Pinguinii imperiali au pene dese, lipite una de alta. Sub piele au un strat gros de grăsime. În iernile geroase, se strâng în grupuri mari, ca să se încălzească unii pe alții.', s: { obiecte: cu(PING, ['n0', 'n1', 'n2', 'n3'], { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Care concluzie se potrivește cu textul?', rostit: null, var: ['pinguinii imperiali înfruntă bine frigul', 'toate păsările iubesc frigul', 'pinguinii nu simt deloc frigul'], corect: 'pinguinii imperiali înfruntă bine frigul', bine: 'Bravo! Concluzia rămâne la ce spune textul. Despre toate păsările nu aflăm nimic. Iar dacă nu ar simți frigul, nu s-ar strânge în grupuri.', rau: 'Textul vorbește doar despre pinguinii imperiali, nu despre toate păsările. Și se strâng în grupuri tocmai pentru că simt frigul.' }, s: { obiecte: cu(PING, ['n0', 'n1', 'n2', 'n3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuvintele toți, toate, mereu și niciodată sunt semne de alarmă. Înainte să le folosești într-o concluzie, verifică dacă textul spune chiar atât de mult.', s: { obiecte: capcana('🚨', 'toți • toate • mereu • niciodată', '#fde68a') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: părerea trecută drept concluzie. Dacă spun că pinguinii sunt cele mai drăguțe păsări, aceasta este părerea mea. Concluzia reiese din faptele din text, nu din ce îmi place mie.', s: { obiecte: capcana('💭', 'Pinguinii sunt cele mai drăguțe păsări.') } },
  { c: 'B', q: { text: 'Care propoziție este o concluzie din text, nu o părere?', rostit: null, var: ['corpul lor îi apără de ger', 'sunt cele mai drăguțe păsări', 'aș vrea un pinguin acasă'], corect: 'corpul lor îi apără de ger', bine: 'Corect! Penele dese și grăsimea sunt fapte din text. Din ele reiese că corpul lor îi apără de ger.', rau: 'Drăguțe și aș vrea arată ce simt eu. Concluzia vine din fapte: penele dese și grăsimea îi apără de ger.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Deducțiile ne ajută și în viața de zi cu zi, nu doar la povești. Pe ușa clasei a apărut acest anunț. Citește-l cu atenție.', s: { obiecte: ANUNT } },
  { c: 'C', poza: 'gandeste', t: 'Cred că echipa de teatru pregătește o piesă, iar din cutii și pânză face decorul.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai folosit numele echipei, repetițiile și materialele. Pânza albastră ar putea fi cerul sau marea din decor. Spunem ar putea, pentru că anunțul nu ne arată sigur.', s: { obiecte: lumina(ANUNT, ['a0', 'a2', 'a3']) } },
  { c: 'B', q: { text: 'Ce concluzie tragi din anunț?', rostit: null, var: ['se pregătește un spectacol', 'școala se închide joi', 'se vând cutii de carton'], corect: 'se pregătește un spectacol', bine: 'Bravo! Echipa de teatru, repetițiile și materialele pentru decor duc la aceeași concluzie: se pregătește un spectacol.', rau: 'Adună indiciile: o echipă de teatru, repetiții, materiale pentru decor. Deci se pregătește un spectacol.' }, s: { obiecte: lumina(ANUNT, ['a2', 'a3']) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, facem proba detectivului. Ne întrebăm: de unde știu? Pot arăta în text fiecare indiciu? Dacă da, concluzia este bine sprijinită.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum facem deducții și concluzii.', s: { obiecte: [], card: { titlu: '⭐ Deducții și concluzii', randuri: ['Indiciul: o informație din text.', 'Deducția: aflu ce textul nu spune direct.', 'Indiciile din text și ce știu duc la deducție.', 'Concluzia: ideea care reiese din tot textul.', 'Verific: pot arăta în text pe ce mă sprijin?'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Deducem din indiciile din text și din ce știm noi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Ce este un indiciu?', null, 'o informație din text', ['o părere a mea', 'numele autorului']),
    b('Ce este o concluzie?', null, 'ideea care reiese din text', ['primul rând din text', 'o întrebare'], 'Concluzia adună tot ce am aflat din text.'),
    b('Elena intră cu nasul roșu și își freacă palmele înghețate. Cum e afară?', null, 'frig', ['cald', 'zăpușeală'], 'Nasul roșu și palmele înghețate sunt indiciile.'),
    // mediu
    e('Prin ce se deosebește predicția de deducție?', null, 'predicția privește ce urmează', ['sunt același lucru', 'deducția e inventată'], 'Predicția spune ce va urma, deducția descoperă ce e ascuns acum.'),
    e('Cristi a deschis pachetul și a început să sară prin casă. Cum se simte?', null, 'foarte bucuros', ['speriat', 'plictisit'], 'Săriturile prin casă sunt indiciul.'),
    e('Ce face o deducție mai sigură?', null, 'mai multe indicii', ['un singur indiciu', 'niciun indiciu'], 'Mai multe indicii care se potrivesc fac deducția mai sigură.'),
    // de gândire
    e('Veverița strânge toamna alune și ghinde și le ascunde. Care concluzie e prea mare?', null, 'toate animalele fac provizii', ['veverița se pregătește de iarnă'], 'Concluzia rămâne la ce spune textul, fără toți sau toate.'),
    e('Pe zăpadă se văd urme mici de lăbuțe, care duc spre o scorbură. Ce deduci?', null, 'un animal mic s-a ascuns acolo', ['a trecut un elefant', 'a plouat ieri'], 'Urmele mici și scorbura sunt indiciile.'),
  ];
}
