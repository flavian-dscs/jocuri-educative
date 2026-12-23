// Opționalul Ora de fotbal, clasa a IV-a: indicii somato-funcționali. Parametrii morfologici (înălțimea, masa
// corporală, perimetrul toracic, anvergura brațelor) și funcționali (pulsul, frecvența respiratorie): cum îi
// determinăm și cum ne comparăm cu valorile obișnuite ale vârstei și genului, fără să ne comparăm cu colegii.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt4-fotbal-masuratori-corp', titlu: 'Mă măsor și mă compar: parametrii corpului meu', icon: '📏', clasa: 4, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['4-ora-de-fotbal-masuratori-corp'] };
export const CAPITOLE = ['Pornim', 'Cum e construit corpul', 'Pulsul și respirația', 'Mă compar', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['in', '📏', 'înălțimea'], ['ma', '⚖️', 'masa corporală'], ['pu', '❤️', 'pulsul'], ['re', '🫁', 'respirația']], 170, { m: 80 });
const MORFO = coloanaCuv([['in', '📏 înălțimea: cu taliometrul'], ['ma', '⚖️ masa corporală: cu cântarul'], ['pt', '🎗️ perimetrul toracic: cu banda'], ['an', '↔️ anvergura brațelor: cu banda']], 90, { m: 23, bg: '#bfdbfe' }, 72);
const INALTIME = [
  ob('perete', '🧱', 'peretele', 150, 190, 110),
  ob('copil', '🧍', 'desculț, spatele lipit', 312, 190, 120),
  et('t1', 'călcâiele · fesele · omoplații', 312, 330, '#bbf7d0', 20),
  ob('anv', '🙆', 'anvergura: degete – degete', 500, 190, 90),
];
const PULS = [
  ob('mana', '✋', 'încheietura, sub degetul mare', 170, 160, 90),
  ob('gat', '🙂', 'gâtul, lângă bărbie', 454, 160, 90),
  et('d', '☝️ arătătorul + degetul mijlociu', 312, 300, '#fde68a', 21),
];
const CALCUL = coloanaCuv([['c1', '⏱️ număr 15 secunde: 22 de bătăi'], ['c2', '22 ori 4 = 88'], ['c3', '❤️ pulsul: 88 de bătăi pe minut']], 110, { m: 24, bg: '#fecaca' }, 80);
const NORMAL = [
  et('v', 'copii de 9–11 ani, în repaus (aproximativ)', 312, 60, '#e5e7eb', 19),
  ob('p', '❤️', 'pulsul: 70–110 pe minut', 170, 180, 80),
  ob('r', '🫁', 'respirații: 18–25 pe minut', 454, 180, 80),
  et('ef', '🏃 în efort cresc · 🧘 în repaus revin', 312, 320, '#bbf7d0', 21),
];
const FISA = coloanaCuv([['f1', '🍂 toamna: 138 cm'], ['f2', '🌸 primăvara: 141 cm'], ['f3', '📈 am crescut 3 cm!']], 120, { m: 25, bg: '#bbf7d0' }, 76);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Un fotbalist bun își cunoaște corpul. Azi aflăm ce putem măsura la corpul nostru și cum ne comparăm cu valorile obișnuite pentru vârsta noastră.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Măsurătorile le facem la școală, cu profesorul sau cu medicul școlar. Ele ne arată cum creștem și cum lucrează corpul nostru. Nu sunt un concurs: fiecare are rezultatele lui.' },

  // Cum e construit corpul
  { cap: 1, c: 'B', poza: 'arata', t: 'Parametrii morfologici arată cum este construit corpul. Măsurăm înălțimea cu taliometrul, masa corporală, adică greutatea, cu cântarul, iar perimetrul toracic și anvergura brațelor, cu banda.', s: { obiecte: MORFO } },
  { c: 'B', poza: 'arata', t: 'Înălțimea o măsurăm desculți, cu spatele lipit de perete: călcâiele, fesele și omoplații ating peretele, iar privirea e înainte. Anvergura este distanța dintre vârfurile degetelor, cu brațele întinse lateral.', s: { obiecte: cu(INALTIME, ['copil', 't1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum stăm când ne măsurăm înălțimea?', var: ['desculți, cu spatele lipit de perete', 'încălțați, ridicați pe vârfuri', 'aplecați în față, cu capul în jos'], corect: 'desculți, cu spatele lipit de perete', bine: 'Corect! Așa măsurătoarea iese exactă.', rau: 'Pantofii și vârfurile ne fac mai înalți decât suntem. Stăm desculți, cu spatele lipit de perete.' } },
  { c: 'B', poza: 'arata', t: 'Perimetrul toracic este lungimea din jurul pieptului. Îl măsurăm cu banda, trecută pe sub brațe, la nivelul subsuorilor, în timp ce respirăm liniștit.', s: { obiecte: cu(MORFO, 'pt', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce măsurăm masa corporală?', var: ['cu cântarul', 'cu banda de croitorie', 'cu cronometrul'], corect: 'cu cântarul', bine: 'Bravo! Masa corporală se măsoară în kilograme, pe cântar.', rau: 'Banda măsoară lungimi, cronometrul măsoară timpul. Masa corporală o arată cântarul.' } },

  // Pulsul și respirația
  { cap: 2, c: 'B', poza: 'arata', t: 'Parametrii funcționali arată cum lucrează corpul. Pulsul ne spune de câte ori bate inima într-un minut. Îl simțim cu vârful arătătorului și al degetului mijlociu, la încheietura mâinii, sub degetul mare, sau pe gât, lângă bărbie.', s: { obiecte: PULS } },
  { c: 'B', poza: 'arata', t: 'Nu folosim degetul mare, pentru că are și el puls și ne încurcă la numărat. Apăsăm ușor, nu tare.', s: { obiecte: cu(PULS, 'd', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Numărăm bătăile timp de 15 secunde și înmulțim cu 4, pentru că un minut are de patru ori câte 15 secunde. Dacă am numărat 22 de bătăi, pulsul este 88 de bătăi pe minut.', s: { obiecte: CALCUL } },
  { c: 'B', q: { text: 'În 15 secunde ai numărat 20 de bătăi. Cât este pulsul pe minut?', var: ['80', '60', '35'], corect: '80', bine: 'Corect! 20 înmulțit cu 4 fac 80 de bătăi pe minut.', rau: 'Înmulțim bătăile din 15 secunde cu 4: 20 ori 4 fac 80.' } },
  { c: 'B', poza: 'arata', t: 'Frecvența respiratorie arată de câte ori respirăm într-un minut. Un coleg numără de câte ori se ridică pieptul celui măsurat. Respirăm normal, fără să ne grăbim și fără să ne oprim.' },
  { c: 'B', poza: 'arata', t: 'La copiii de 9 până la 11 ani, în repaus, pulsul este de obicei între 70 și 110 bătăi pe minut, iar respirațiile, cam între 18 și 25 pe minut. În efort, amândouă cresc. După odihnă, revin.', s: { obiecte: NORMAL } },
  { c: 'C', poza: 'gandeste', t: 'Deci dacă pulsul meu crește când alerg, nu e nimic rău?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Inima bate mai repede ca să ducă mai mult oxigen la mușchi. Dacă însă simți amețeală sau o durere în piept, te oprești și anunți imediat profesorul.', s: { obiecte: cu(NORMAL, 'ef', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se întâmplă cu pulsul în timpul alergării?', var: ['crește', 'scade', 'rămâne la fel'], corect: 'crește', bine: 'Corect! Inima lucrează mai repede în efort.', rau: 'În efort, mușchii au nevoie de mai mult oxigen, așa că inima bate mai repede: pulsul crește.' } },

  // Mă compar
  { cap: 3, c: 'B', poza: 'arata', t: 'Valorile normale pentru vârsta și genul nostru sunt scrise în tabele. Ele arată un interval, nu un singur număr. De exemplu, la 10 ani, cei mai mulți copii au cam între 130 și 150 de centimetri.' },
  { c: 'B', poza: 'arata', t: 'Fetele și băieții cresc în ritmuri diferite. Pe la 10 sau 11 ani, multe fete cresc mai repede și pot fi, pentru o vreme, mai înalte decât băieții de aceeași vârstă. Mai târziu, băieții le ajung din urmă.' },
  { c: 'B', poza: 'arata', t: 'Cel mai util este să ne comparăm cu noi înșine. Notăm măsurătorile în fișa noastră, toamna și primăvara, și vedem cum am crescut. Dacă o valoare e mult în afara intervalului, ne sfătuiește medicul.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Un coleg este mai scund decât ceilalți. Ce este adevărat?', var: ['fiecare copil crește în ritmul lui', 'nu are voie să joace fotbal', 'a măsurat greșit, sigur'], corect: 'fiecare copil crește în ritmul lui', bine: 'Bravo! Rezultatele sunt ale fiecăruia și nu râdem de nimeni.', rau: 'Fiecare copil crește în ritmul lui. Toți putem juca fotbal și nu râdem de rezultatele nimănui.' } },
  { c: 'B', q: { text: 'Cu cine e cel mai util să te compari?', var: ['cu mine, de la o măsurare la alta', 'cu cel mai înalt coleg', 'cu fratele meu mai mare'], corect: 'cu mine, de la o măsurare la alta', bine: 'Corect! Așa vezi cum crești și cum progresezi.', rau: 'Colegii și frații au alt ritm de creștere. Ne comparăm cu noi înșine și cu valorile normale ale vârstei.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce măsurăm și cum ne comparăm.', s: { obiecte: [], card: { titlu: '⭐ Mă măsor și mă compar', randuri: ['Morfologici: înălțime, masă, perimetru toracic, anvergură', 'Funcționali: pulsul și frecvența respiratorie', 'Pulsul: bătăile din 15 secunde ori 4, cu două degete', 'Valorile normale sunt un interval, pe vârstă și gen', 'Mă compar cu mine; nu râdem de nimeni'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înălțimea o măsurăm desculți, cu spatele la perete. Pulsul îl numărăm 15 secunde, cu arătătorul și degetul mijlociu, și înmulțim cu 4. Valorile normale sunt un interval, iar fiecare copil crește în ritmul lui.' });
  return [
    e('Înălțimea se măsoară cu...', null, 'taliometrul', ['cântarul', 'cronometrul', 'termometrul']),
    e('Pulsul îl simțim cu...', null, 'arătătorul și degetul mijlociu', ['degetul mare', 'toată palma', 'cotul']),
    e('În 15 secunde ai numărat 25 de bătăi. Pulsul pe minut este...', null, '100', ['75', '40', '125']),
    e('Pulsul și frecvența respiratorie sunt parametri...', null, 'funcționali', ['morfologici', 'de culoare']),
    e('📏 Distanța dintre vârfurile degetelor, cu brațele întinse lateral, se numește...', 'Cum se numește distanța dintre vârfurile degetelor, cu brațele întinse lateral?', 'anvergura brațelor', ['perimetrul toracic', 'înălțimea', 'pulsul']),
    e('Cel mai util e să te compari cu...', null, 'măsurătorile tale de data trecută', ['cel mai înalt coleg din clasă', 'un adult din familie']),
  ];
}
