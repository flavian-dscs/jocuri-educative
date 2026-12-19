// Limba și literatura română, clasa a IV-a (varianta Completă): firul întâmplărilor, pe larg – cele cinci momente
// (la început; problema; încercările; momentul cel mai încordat, când totul pare pierdut; rezolvarea și finalul, ce
// s-a schimbat); lanțul întâmplărilor; ordinea în timp față de ordinea din text (amintirea: „și-a amintit”, „cu o zi
// înainte”); două fire în același timp („între timp”), care se întâlnesc la final; capcane: detaliul luat drept
// întâmplare importantă (proba firului), amintirea așezată greșit în timp, povestirea pe scurt fără problemă,
// finalul care nu e mereu fericit; aplicăm: jurnalul firului la o carte cu capitole și povestirea pe scurt
// (cine voia, dar, așa că, în final). Varianta De bază: cl4-textul-narativ.
// Texte originale: „Ceasul bunicului”, „Felicitarea pentru bunicul” și jurnalul cărții „Vacanța la far”, de Bipo.
// Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-textul-narativ-complet', baza: 'cl4-textul-narativ', titlu: 'Textul narativ: firul întâmplărilor', icon: '🧵', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-textul-narativ'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const LANTUL = [
  { k: 'zale', e: '⛓️', x: 312, y: 100, m: 90 },
  { k: 'zw', w: 'Fiecare întâmplare o aduce pe următoarea.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 240 },
  { k: 'zw2', w: 'de la cum era totul … până la ce s-a schimbat', box: true, bg: '#e0f2fe', m: 18, x: 312, y: 310 },
];
const titlu = { k: 'tt', w: 'Ceasul bunicului', x: 312, y: 36, m: 26, c: '#fde68a' };
const C1 = [titlu, ...coloanaCuv([
  ['a0', 'În vacanța de vară, Sara stătea la bunicul ei, la munte.'],
  ['a1', 'În hol ticăia un ceas cu pendul, primit de bunic de la tatăl lui.'],
  ['a2', 'Într-o dimineață, ceasul s-a oprit. Cheița lui nu era nicăieri.'],
  ['a3', 'Sara a căutat-o prin sertare, apoi prin cutiile prăfuite din pod.'],
  ['a4', 'Bunicul purta o pălărie de paie și fluiera în timp ce căuta.'],
], 90, { m: 16 }, 56)];
const C2 = [titlu, ...coloanaCuv([
  ['b0', 'Seara, bunicul a spus: – Mâine duc ceasul la oraș, la reparat.'],
  ['b1', 'Sara mai avea o idee: cutia cu nasturi a bunicii.'],
  ['b2', 'Nici acolo nu era cheița. Sara s-a întristat.'],
  ['b3', 'Atunci și-a amintit: în prima zi, pisica se jucase'],
  ['b3b', 'sub dulap cu ceva lucios.'],
  ['b4', 'Cu o riglă lungă, Sara a scos de sub dulap cheița prăfuită.'],
  ['b5', 'Pendulul a pornit iar. De atunci, cheița stă într-un cui.'],
], 78, { m: 16 }, 46)];
const CINCI = coloanaCuv([
  ['m1', '🏡 La început: cum era totul'],
  ['m2', '⚡ Problema: ceva schimbă totul'],
  ['m3', '🔍 Încercările'],
  ['m4', '😰 Momentul cel mai încordat'],
  ['m5', '🏁 Rezolvarea și finalul'],
], 60, { m: 21, bg: '#e0f2fe' }, 70);
const ORDINE = [
  { k: 'o0', w: 'Ordinea în text', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 50 },
  { k: 'o1', w: 'Ordinea în timp', box: true, bg: '#bbf7d0', m: 22, x: 464, y: 50 },
  ...coloanaCuv([['ot1', 'ceasul se oprește'], ['ot2', 'căutarea'], ['ot3', 'amintirea cu pisica']], 130, { m: 18 }, 80, 160),
  ...coloanaCuv([['oc1', 'pisica ia cheița'], ['oc2', 'ceasul se oprește'], ['oc3', 'căutarea']], 130, { m: 18 }, 80, 464),
];
const titluF = { k: 'tf', w: 'Felicitarea pentru bunicul', x: 312, y: 36, m: 26, c: '#fde68a' };
const F = [titluF, ...coloanaCuv([
  ['t0', 'În sufragerie, Mara și tata lipeau litere pe o felicitare uriașă.'],
  ['t1', 'Între timp, în curte, Dinu îl ținea pe bunicul la o partidă de șah.'],
  ['t2', 'Deodată, bunicul s-a ridicat: – Mă duc după ochelari, în casă!'],
  ['t3', '– Stai, bunicule, ți-i aduc eu! a strigat Dinu și a fugit înăuntru.'],
  ['t4', 'Seara, bunicul a primit felicitarea și a râs de bucurie.'],
], 90, { m: 16 }, 56)];
const DOUA_FIRE = [
  { k: 'df1', w: 'în sufragerie', box: true, bg: '#bfdbfe', m: 22, x: 160, y: 60 },
  { k: 'df2', w: 'în curte', box: true, bg: '#bbf7d0', m: 22, x: 464, y: 60 },
  { k: 'dfe1', e: '✂️', x: 160, y: 150, m: 60 }, { k: 'dfe2', e: '♟️', x: 464, y: 150, m: 60 },
  { k: 'dfl1', w: 'Mara și tata lucrează', box: true, m: 18, x: 160, y: 230 },
  { k: 'dfl2', w: 'Dinu și bunicul joacă șah', box: true, m: 18, x: 464, y: 230 },
  { k: 'dfi', w: '🤝 seara, firele se întâlnesc', box: true, bg: '#fde68a', m: 20, x: 312, y: 330 },
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 19, x: 312, y: 260 }];
const JURNAL = [
  { k: 'jt', w: 'Jurnalul firului: Vacanța la far', box: true, bg: '#fde68a', m: 22, x: 312, y: 44 },
  ...coloanaCuv([
    ['j1', 'Capitolul 1: Radu ajunge la bunicul lui, paznicul farului.'],
    ['j2', 'Capitolul 2: În noaptea furtunii, lumina farului se stinge.'],
    ['j3', 'Capitolul 3: Radu ține lanterna, iar bunicul schimbă becul.'],
    ['j4', 'Capitolul 4: Farul luminează iar; bărcile ajung la mal.'],
  ], 120, { m: 17, bg: '#e0f2fe' }, 70),
];
const FORMULA = coloanaCuv([
  ['f1', 'Cine ce voia?'],
  ['f2', 'dar … (problema)'],
  ['f3', 'așa că … (încercările)'],
  ['f4', 'În final … (rezolvarea)'],
], 70, { m: 22, bg: '#fde68a' }, 78);
const FORMULA_SARA = coloanaCuv([
  ['f1', 'Sara voia să pornească ceasul bunicului,'],
  ['f2', 'dar cheița se pierduse,'],
  ['f3', 'așa că a căutat-o peste tot.'],
  ['f4', 'În final, și-a amintit de pisică.'],
], 70, { m: 20, bg: '#bbf7d0' }, 78);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi urmărim pe larg firul întâmplărilor dintr-un text narativ. Când știi să-l prinzi, poți înțelege și povesti orice carte, oricât de lungă.' },
  { c: 'C', poza: 'gandeste', t: 'Chiar și o carte cu multe capitole?' },
  { c: 'B', poza: 'arata', t: 'Da! Firul este drumul poveștii, de la cum era totul la început până la ce s-a schimbat la final. Întâmplările se țin una de alta, ca zalele unui lanț.', s: { obiecte: LANTUL } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Ceasul bunicului. În vacanța de vară, Sara stătea la bunicul ei, la munte. În hol ticăia un ceas cu pendul, primit de bunic de la tatăl lui. Într-o dimineață, ceasul s-a oprit. Cheița lui nu era nicăieri.', s: { obiecte: lumina(C1, ['a0', 'a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Sara a căutat-o prin sertare, apoi prin cutiile prăfuite din pod. Bunicul purta o pălărie de paie și fluiera în timp ce căuta.', s: { obiecte: lumina(C1, ['a3', 'a4']) } },
  { c: 'B', poza: 'arata', t: 'Seara, bunicul a spus: Mâine duc ceasul la oraș, la reparat. Sara mai avea o idee: cutia cu nasturi a bunicii. Nici acolo nu era cheița. Sara s-a întristat.', s: { obiecte: lumina(C2, ['b0', 'b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Atunci și-a amintit: în prima zi, pisica se jucase sub dulap cu ceva lucios. Cu o riglă lungă, Sara a scos de sub dulap cheița prăfuită. Pendulul a pornit iar. De atunci, cheița stă într-un cui.', s: { obiecte: lumina(C2, ['b3', 'b3b', 'b4', 'b5']) } },
  { c: 'C', poza: 'bucuros', t: 'Pisica luase cheița! Și nici nu știa ce încurcătură a făcut.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Firul unei povești are, de obicei, cinci momente. La început, cum era totul. Apoi problema. Urmează încercările. Vine momentul cel mai încordat, când totul pare pierdut. La final, rezolvarea și ce s-a schimbat.', s: { obiecte: CINCI } },
  { c: 'B', poza: 'arata', t: 'La început aflăm cine, unde și când: Sara, la bunicul ei, la munte, în vacanța de vară. Aflăm și de ceasul vechi, la care bunicul ține mult. Așa înțelegem de ce va conta atât de mult.', s: { obiecte: lumina(C1, ['a0', 'a1']) } },
  { c: 'B', q: { text: 'Ce întâmplare strică liniștea de la început?', rostit: null, var: ['ceasul se oprește', 'Sara vine la munte', 'bunicul fluieră'], corect: 'ceasul se oprește', bine: 'Corect! Aceasta este problema. Fără ceasul oprit și cheița pierdută, n-ar fi nicio căutare și nicio poveste.', rau: 'Problema este întâmplarea care schimbă totul: ceasul se oprește, iar cheița lipsește. De aici pornește căutarea.' }, s: { obiecte: lumina(C1, 'a2') } },
  { c: 'B', poza: 'arata', t: 'Urmează încercările: sertarele, podul, apoi cutia cu nasturi. De obicei, primele încercări nu reușesc. Așa crește emoția, iar noi abia așteptăm să aflăm ce urmează.', s: { obiecte: lumina(C1, 'a3') } },
  { c: 'B', poza: 'arata', t: 'Seara vine momentul cel mai încordat. Bunicul vrea să ducă ceasul la oraș, iar ultima idee a Sarei nu a reușit. Totul pare pierdut.', s: { obiecte: lumina(C2, ['b0', 'b2']) } },
  { c: 'B', q: { text: 'De ce este acesta momentul cel mai încordat?', rostit: null, var: ['totul pare pierdut', 'e seară', 'Sara e la munte'], corect: 'totul pare pierdut', bine: 'Bravo! Încercările n-au reușit, iar ceasul pleacă a doua zi. Emoția e cea mai mare chiar înainte de rezolvare.', rau: 'Nu ora contează, ci situația: toate încercările au eșuat, iar ceasul pleacă la oraș. Totul pare pierdut.' } },
  { c: 'B', poza: 'arata', t: 'Rezolvarea vine dintr-o amintire. Atenție: pisica s-a jucat cu cheița în prima zi, deci înaintea tuturor celorlalte întâmplări. Dar povestitorul ne spune asta abia acum, ca să ne surprindă.', s: { obiecte: lumina(C2, ['b3', 'b3b']) } },
  { c: 'B', poza: 'arata', t: 'Așadar, ordinea din text nu e mereu ordinea în timp. Cuvinte ca și-a amintit, cu o zi înainte sau pe vremea când ne arată că povestitorul se întoarce în trecut.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Ce s-a petrecut primul, în timp?', rostit: null, var: ['pisica s-a jucat cu cheița', 'ceasul s-a oprit', 'Sara a căutat în pod'], corect: 'pisica s-a jucat cu cheița', bine: 'Corect! S-a petrecut în prima zi, dar textul ne-o spune la sfârșit, printr-o amintire.', rau: 'Sara își amintește de prima zi, când pisica se jucase cu ceva lucios. Aceasta s-a petrecut înaintea tuturor.' }, s: { obiecte: cu(ORDINE, 'oc1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La final, ceasul merge iar, iar cheița stă acum într-un cui. Compară cu începutul: ceva s-a schimbat. Cheița are, în sfârșit, un loc al ei și nu se mai pierde.', s: { obiecte: lumina(C2, 'b5') } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrăm împreună. Ascultă Felicitarea pentru bunicul. În sufragerie, Mara și tata lipeau litere pe o felicitare uriașă. Între timp, în curte, Dinu îl ținea pe bunicul la o partidă de șah.', s: { obiecte: lumina(F, ['t0', 't1']) } },
  { c: 'B', poza: 'arata', t: 'Deodată, bunicul s-a ridicat: Mă duc după ochelari, în casă! Stai, bunicule, ți-i aduc eu! a strigat Dinu și a fugit înăuntru. Seara, bunicul a primit felicitarea și a râs de bucurie.', s: { obiecte: lumina(F, ['t2', 't3', 't4']) } },
  { c: 'C', poza: 'gandeste', t: 'Problema este că bunicul voia să intre în casă și ar fi văzut felicitarea. Iar încercarea este că Dinu fuge după ochelari în locul lui.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ai găsit problema și încercarea. Și ai observat ceva nou: povestea urmărește două fire în același timp, unul în sufragerie și altul în curte. Seara, cele două fire se întâlnesc.', s: { obiecte: DOUA_FIRE } },
  { c: 'B', q: { text: 'Ce ne arată cuvintele „între timp”?', rostit: 'Ce ne arată cuvintele între timp?', var: ['două lucruri se petrec deodată', 'povestea s-a terminat', 'cineva își amintește'], corect: 'două lucruri se petrec deodată', bine: 'Bravo! Între timp ne mută în alt loc, unde se petrece altceva în același timp.', rau: 'Între timp leagă două întâmplări care se petrec deodată: felicitarea în sufragerie, șahul în curte.' }, s: { obiecte: lumina(F, 't1') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: detaliul luat drept întâmplare importantă. Bunicul purta o pălărie de paie și fluiera. E un detaliu frumos, dar dacă îl scoatem, firul nu se rupe.', s: { obiecte: capcana('👒', 'Bunicul purta o pălărie de paie și fluiera.', '#fde68a') } },
  { c: 'B', q: { text: 'Ce poate lipsi din Ceasul bunicului fără să se rupă firul?', rostit: null, var: ['pălăria bunicului', 'cheița pierdută', 'amintirea cu pisica'], corect: 'pălăria bunicului', bine: 'Corect! Fără pălărie, povestea are tot sens. Fără cheiță sau fără amintire, firul s-ar rupe.', rau: 'Fă proba firului: fără cheiță n-ar exista problema, fără amintire n-ar exista rezolvarea. Doar pălăria poate lipsi.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: amintirea așezată greșit în timp. Dacă textul spune: Azi, Dan caută mingea pe care o pierduse ieri, atunci pierderea a venit prima, chiar dacă o aflăm a doua.', s: { obiecte: capcana('⚽', 'Azi, Dan caută mingea pe care o pierduse ieri.', '#bfdbfe') } },
  { c: 'B', q: { text: 'Ilinca a câștigat concursul de șah. Își amintea cum se antrenase o lună întreagă. Ce s-a petrecut primul?', rostit: null, var: ['antrenamentul', 'câștigarea concursului'], corect: 'antrenamentul', bine: 'Bravo! Își amintea ne arată că antrenamentul a fost înainte, deși îl aflăm după.', rau: 'Cuvântul își amintea ne trimite în trecut. Ilinca s-a antrenat întâi și abia apoi a câștigat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: povestirea pe scurt fără problemă. Sara a stat la bunicul, iar la final ceasul a mers. Ce lipsește? Partea cu dar: cheița pierdută. Fără ea, nu mai înțelegem nimic.', s: { obiecte: capcana('🕰️', 'Sara a stat la bunicul, iar ceasul a mers. ❓') } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: să crezi că orice poveste se termină fericit. Uneori personajul nu obține ce voia, dar învață ceva. Și atunci căutăm la final ce s-a schimbat față de început.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Cărțile lungi au mai multe capitole. După fiecare capitol, notăm firul într-o singură propoziție, ca într-un jurnal. Uite jurnalul unei cărți imaginare, Vacanța la far.', s: { obiecte: JURNAL } },
  { c: 'B', q: { text: 'În ce capitol apare problema?', rostit: null, var: ['în capitolul al doilea', 'în primul capitol', 'în capitolul al patrulea'], corect: 'în capitolul al doilea', bine: 'Corect! În noaptea furtunii, lumina farului se stinge. Asta schimbă liniștea de la început.', rau: 'Primul capitol ne spune cum era totul. Problema apare în al doilea: lumina farului se stinge în noaptea furtunii.' }, s: { obiecte: lumina(JURNAL, 'j2') } },
  { c: 'B', poza: 'arata', t: 'Acum povestește tu pe scurt Ceasul bunicului. Folosește cele patru părți: cine ce voia, dar, așa că, în final.', s: { obiecte: FORMULA } },
  { c: 'C', poza: 'bucuros', t: 'Sara voia să pornească ceasul bunicului, dar cheița se pierduse, așa că a căutat-o peste tot. În final, și-a amintit de pisică și a găsit cheița sub dulap.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! În două propoziții ai păstrat tot firul: dorința, problema, încercările și rezolvarea. Așa poți povesti pe scurt orice capitol.', s: { obiecte: FORMULA_SARA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte firul întâmplărilor.', s: { obiecte: [], card: { titlu: '⭐ Firul întâmplărilor', randuri: ['La început, apoi problema, apoi încercările.', 'Momentul cel mai încordat, apoi rezolvarea.', 'Fiecare întâmplare o aduce pe următoarea.', 'O amintire ne duce înapoi în timp.', 'Pe scurt: cine ce voia, dar, așa că, în final.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Firul: la început, problema, încercările, momentul cel mai încordat, rezolvarea.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cu ce moment începe firul unei povești?', null, 'cum era totul la început', ['problema', 'rezolvarea']),
    b('Ce face problema dintr-o poveste?', null, 'schimbă liniștea de la început', ['încheie povestea', 'dă titlul']),
    b('Ce fac personajele după ce apare problema?', null, 'încearcă s-o rezolve', ['pleacă din poveste', 'nu mai fac nimic']),
    // mediu
    e('Când vine momentul cel mai încordat?', null, 'când totul pare pierdut', ['la prima propoziție', 'după final'], 'Momentul cel mai încordat vine chiar înainte de rezolvare.'),
    e('Ce ne arată cuvintele „între timp”?', 'Ce ne arată cuvintele între timp?', 'două fire deodată', ['o amintire', 'sfârșitul poveștii'], 'Între timp ne mută acolo unde se petrece altceva, în același timp.'),
    e('Ionel a găsit pisoiul în pod. Își amintea cum îl căutase toată noaptea. Ce s-a petrecut primul?', null, 'căutarea pisoiului', ['găsirea pisoiului'], 'Își amintea ne trimite înapoi în timp.'),
    // de gândire
    e('Lia a pierdut autobuzul, așa că a mers pe jos și a întârziat. Lia avea un fular roșu. Ce poate lipsi fără să se rupă firul?', null, 'fularul roșu', ['autobuzul pierdut', 'drumul pe jos'], 'Facem proba firului: scoatem întâmplarea și vedem dacă povestea mai are sens.'),
    e('Puiul voia să zboare, dar aripile erau slabe, așa că a exersat zilnic. Ce lipsește din această povestire pe scurt?', null, 'finalul', ['problema', 'dorința'], 'Pe scurt: cine ce voia, dar, așa că, în final.'),
  ];
}
