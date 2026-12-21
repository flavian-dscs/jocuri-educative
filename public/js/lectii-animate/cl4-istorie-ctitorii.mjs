// Istorie, clasa a IV-a: Construcții religioase și ctitorii lor. Ctitorul (cel care ridică o biserică sau o mănăstire);
// tabloul votiv (ctitorul pictat cu biserica în mâini); Țara Românească: Mircea cel Bătrân – Cozia; Neagoe Basarab –
// Mănăstirea Curtea de Argeș; Constantin Brâncoveanu – Hurezi, stilul brâncovenesc; Antim Ivireanu – Mănăstirea Antim din
// București, tipograf venit din Georgia. Moldova: Ștefan cel Mare – Putna, Voroneț; Petru Rareș – Moldovița, Probota,
// bisericile pictate și pe dinafară. Clădirile sunt prezentate ca monumente de istorie și artă. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-ctitorii', titlu: 'Construcții religioase și ctitorii lor', icon: '⛪', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-ctitorii'] };
export const CAPITOLE = ['Pornim', 'Ce este un ctitor', 'În Țara Românească', 'În Moldova', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '⛪', 'biserici vechi', 200, 140, 100), ob('s2', '👑', 'cine le-a ridicat?', 430, 140, 100), et('s3', 'monumente de istorie și artă', 312, 290, '#fde68a', 22)];
const CTITOR = [ob('c1', '👑', 'CTITORUL: cel care ridică', 170, 130, 90), ob('c2', '🖼️', 'tabloul votiv: ctitorul pictat', 460, 130, 90), et('c3', 'ctitoria: biserica sau mănăstirea ridicată', 312, 290, '#fffbea', 19)];
const TARA = [ob('t1', '⛪', 'Mircea cel Bătrân: Cozia', 90, 130, 70), ob('t2', '⛪', 'Neagoe Basarab: Curtea de Argeș', 236, 130, 70), ob('t3', '⛪', 'Brâncoveanu: Hurezi', 388, 130, 70), ob('t4', '📚', 'Antim Ivireanu: București', 535, 130, 70), et('t5', 'ctitorii din Țara Românească', 312, 290, '#fde68a', 22)];
const BRANCO = [ob('b1', '🏛️', 'coloane de piatră', 112, 130, 80), ob('b2', '🌿', 'flori și frunze sculptate', 312, 130, 80), ob('b3', '🪟', 'arcade luminoase', 512, 130, 80), et('b4', 'stilul brâncovenesc', 312, 290, '#bbf7d0', 23)];
const MOLDOVA = [ob('m1', '⛪', 'Ștefan cel Mare: Putna', 112, 130, 80), ob('m2', '💙', 'Ștefan cel Mare: Voroneț', 312, 130, 80), ob('m3', '🎨', 'Petru Rareș: Moldovița', 512, 130, 80), et('m4', 'ctitorii din Moldova', 312, 290, '#bfdbfe', 22)];
const PICTATE = [ob('p1', '🎨', 'pictate și pe dinafară', 170, 130, 90), ob('p2', '💙', 'albastrul de Voroneț', 460, 130, 90), et('p3', 'o carte cu imagini, pe ziduri', 312, 290, '#bfdbfe', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi vizităm biserici și mănăstiri vechi, adevărate monumente de istorie și de artă. Și aflăm cine le-a ridicat.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Cine plătea pentru clădiri atât de mari și de frumoase?' },

  // Ce este un ctitor
  { cap: 1, c: 'B', poza: 'arata', t: 'Cel care ridica o biserică sau o mănăstire se numea ctitor, iar clădirea era ctitoria lui. Adesea, ctitorii erau domnitori, boieri sau oameni ai bisericii.', s: { obiecte: CTITOR } },
  { c: 'B', poza: 'arata', t: 'Pe peretele din interior, ctitorul era pictat ținând în mâini o biserică mică, chiar biserica pe care a ridicat-o. Această pictură se numește tablou votiv. Așa aflăm și azi cine a construit-o.', s: { obiecte: cu(CTITOR, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește cel care ridică o biserică sau o mănăstire?', var: ['ctitor', 'cronicar', 'arheolog'], corect: 'ctitor', bine: 'Corect! Iar clădirea ridicată este ctitoria lui.', rau: 'Cel care ridică o biserică sau o mănăstire se numește ctitor.' }, s: { obiecte: CTITOR } },

  // În Țara Românească
  { cap: 2, c: 'B', poza: 'arata', t: 'În Țara Românească, Mircea cel Bătrân a ridicat Mănăstirea Cozia, pe malul Oltului. Mai târziu, Neagoe Basarab a construit Mănăstirea Curtea de Argeș, cu ziduri sculptate ca o dantelă de piatră. Despre ea s-a născut și o baladă, Meșterul Manole.', s: { obiecte: cu(TARA, ['t1', 't2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Constantin Brâncoveanu a ridicat multe biserici și palate, într-un stil nou, care îi poartă numele: stilul brâncovenesc. Are coloane de piatră, arcade și flori sculptate. Cea mai mare ctitorie a lui este Mănăstirea Hurezi.', s: { obiecte: BRANCO } },
  { c: 'B', poza: 'arata', t: 'Antim Ivireanu a venit din Georgia, o țară îndepărtată, și a ajuns un mare om al bisericii în Țara Românească. A tipărit multe cărți în limba română și a ridicat Mănăstirea Antim, din București.', s: { obiecte: cu(TARA, 't4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce ctitorie a ridicat Constantin Brâncoveanu?', var: ['Mănăstirea Hurezi', 'Mănăstirea Putna', 'Mănăstirea Cozia'], corect: 'Mănăstirea Hurezi', bine: 'Bravo! Hurezi este cea mai mare ctitorie a lui Brâncoveanu.', rau: 'Cozia e a lui Mircea, Putna a lui Ștefan. Brâncoveanu a ridicat Mănăstirea Hurezi.' }, s: { obiecte: TARA } },
  { c: 'B', q: { text: 'Ce a făcut Antim Ivireanu, în afară de a ridica o mănăstire?', var: ['a tipărit cărți în limba română', 'a construit un pod peste Dunăre', 'a descoperit America'], corect: 'a tipărit cărți în limba română', bine: 'Corect! Antim Ivireanu a fost un mare tipograf.', rau: 'Antim Ivireanu a fost tipograf: a tipărit multe cărți în limba română.' }, s: { obiecte: TARA } },

  // În Moldova
  { cap: 3, c: 'B', poza: 'arata', t: 'În Moldova, Ștefan cel Mare a ridicat multe biserici și mănăstiri. Cele mai cunoscute sunt Mănăstirea Putna și Mănăstirea Voroneț.', s: { obiecte: MOLDOVA } },
  { c: 'B', poza: 'arata', t: 'Fiul lui, Petru Rareș, a ridicat Mănăstirea Moldovița. Pe vremea lui, multe biserici din Moldova au fost pictate și pe dinafară, cu scene și personaje, ca o carte cu imagini pe ziduri. Voroneț are un albastru atât de frumos, încât i se spune albastrul de Voroneț.', s: { obiecte: PICTATE } },
  { c: 'C', poza: 'bucuros', t: 'Biserici pictate și pe dinafară! Picturile au rămas frumoase atâta timp, prin ploi și zăpezi?' },
  { c: 'B', poza: 'arata', t: 'Multe dintre ele, da, pentru că meșterii foloseau culori foarte bune și lucrau cu mare pricepere. De aceea, aceste biserici sunt admirate de oameni din toată lumea.' },
  { c: 'B', q: { text: 'Prin ce se deosebesc multe biserici din Moldova, din vremea lui Petru Rareș?', var: ['sunt pictate și pe dinafară', 'sunt făcute din sticlă', 'nu au acoperiș'], corect: 'sunt pictate și pe dinafară', bine: 'Bravo! Ca o carte cu imagini pe ziduri.', rau: 'Bisericile din Moldova sunt pictate nu doar înăuntru, ci și pe dinafară.' }, s: { obiecte: PICTATE } },
  { c: 'B', q: { text: 'Cine a ridicat Mănăstirea Putna?', var: ['Ștefan cel Mare', 'Constantin Brâncoveanu', 'Neagoe Basarab'], corect: 'Ștefan cel Mare', bine: 'Corect! Putna este una dintre cele mai cunoscute ctitorii ale lui Ștefan.', rau: 'Mănăstirea Putna a fost ridicată de Ștefan cel Mare.' }, s: { obiecte: MOLDOVA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre construcțiile religioase și ctitorii lor.', s: { obiecte: [], card: { titlu: '⭐ Construcții religioase și ctitorii lor', randuri: ['Ctitorul ridică o biserică sau o mănăstire; tabloul votiv îl arată.', 'Mircea cel Bătrân: Cozia. Neagoe Basarab: Curtea de Argeș.', 'Brâncoveanu: Hurezi, stilul brâncovenesc.', 'Antim Ivireanu: Mănăstirea Antim; cărți tipărite în română.', 'Ștefan cel Mare: Putna, Voroneț. Petru Rareș: Moldovița.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ctitorii au lăsat biserici și mănăstiri care sunt azi monumente de istorie și artă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este tabloul votiv?', null, 'pictura cu ctitorul ținând biserica în mâini', ['o hartă veche', 'o carte tipărită'], 'În tabloul votiv, ctitorul ține în mâini biserica ridicată.'),
    e('Cine a ridicat Mănăstirea Cozia?', null, 'Mircea cel Bătrân', ['Petru Rareș', 'Antim Ivireanu'], 'Cozia este ctitoria lui Mircea cel Bătrân.'),
    e('Cine a construit Mănăstirea Curtea de Argeș?', null, 'Neagoe Basarab', ['Ștefan cel Mare', 'Mircea cel Bătrân'], 'Curtea de Argeș este ctitoria lui Neagoe Basarab.'),
    e('Din ce țară a venit Antim Ivireanu?', null, 'Georgia', ['Franța', 'Egipt'], 'Antim Ivireanu a venit din Georgia.'),
    e('Ce stil poartă numele lui Constantin Brâncoveanu?', null, 'stilul brâncovenesc', ['stilul dacic', 'stilul grecesc'], 'Stilul brâncovenesc are coloane, arcade și flori sculptate.'),
    e('Ce mănăstire a ridicat Petru Rareș?', null, 'Moldovița', ['Hurezi', 'Cozia'], 'Petru Rareș a ridicat Mănăstirea Moldovița.'),
  ];
}
