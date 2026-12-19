// Educație fizică, clasa a III-a (varianta Completă): ce este postura și la ce ne ajută; coloana sănătoasă (curburi
// ușoare din profil, dreaptă din spate); pozițiile de bază cu numele exacte: stând (drepți), stând depărtat, pe genunchi
// și pe genunchi șezând pe călcâie, așezat sau șezând (cu variante), culcat dorsal, facial, lateral; regula comună;
// abaterile (cifoza, lordoza, scolioza) și capcanele (pe un singur picior, încordarea); aplicăm toată ziua: la bancă,
// la ecran, ghiozdanul, proba peretelui acasă. Diagnosticul îl pune medicul. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-postura-corecta-complet', baza: 'cl3-sport-postura-corecta', titlu: 'Postura corectă: pozițiile de bază și abaterile', icon: '🧍', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-postura-corecta'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const FOLOS = rand([['f1', '😮‍💨', 'respirăm ușor'], ['f2', '🔋', 'obosim mai greu'], ['f3', '🙂', 'nu ne doare spatele']], 140, { m: 76 });
const COLOANA = [
  { k: 'cp', e: '🧍', l: 'din profil', m: 100, x: 170, y: 120 },
  et('cp2', 'curburi ușoare, ca un S lung', 170, 250, '#bbf7d0', 20),
  { k: 'cs', e: '🧍', l: 'din spate', m: 100, x: 454, y: 120 },
  et('cs2', 'dreaptă, de sus până jos', 454, 250, '#bfdbfe', 20),
  et('arc', 'Curburile ușoare fac coloana elastică, ca un arc.', 312, 340, '#fef9c3', 19),
];
const POZ = [['p1', '🧍', 'stând'], ['p2', '🙆', 'stând depărtat'], ['p3', '🧎', 'pe genunchi'], ['p4', '🧘', 'așezat, șezând'], ['p5', '🛌', 'culcat']];
// pozițiile pe tablă: până la n, cu ultima luminată
const pozitii = (n, y = 120) => POZ.slice(0, n).map(([k, e, l], i) => ({ k, e, l, m: 62, x: Math.round((624 * (i + 1)) / 6), y, ...(i === n - 1 ? { lumina: true } : {}) }));
const CULCAT = [...pozitii(5), et('d1', 'pe spate: culcat dorsal', 312, 240, '#bfdbfe', 20), et('d2', 'pe burtă: culcat facial', 312, 295, '#bbf7d0', 20), et('d3', 'pe o parte: culcat lateral', 312, 350, '#fde68a', 20)];
const COMUN = coloanaCuv([['r1', 'spatele drept'], ['r2', 'umerii relaxați, trași ușor înapoi'], ['r3', 'bărbia paralelă cu podeaua'], ['r4', 'privirea înainte']], 80, { m: 22, bg: '#bbf7d0' }, 75);
const ABATERI = [
  et('a1', 'cifoza: spatele rotund, umerii înainte', 312, 80, '#fecdd3', 21),
  et('a2', 'lordoza: spatele prea scobit jos', 312, 170, '#fecdd3', 21),
  et('a3', 'scolioza: coloana curbată într-o parte', 312, 260, '#fecdd3', 21),
  et('med', 'Le stabilește medicul.', 312, 350, '#ffffff', 20),
];
const ASCUNSE = [
  { k: 'h1', e: '🧍', l: 'pe un picior, șoldul scos', m: 80, x: 170, y: 120 },
  { k: 'h2', e: '🧍', l: 'încordat, pieptul umflat', m: 80, x: 454, y: 120 },
  et('h3', 'Drept nu înseamnă țeapăn: drept și relaxat.', 312, 300, '#fef9c3', 21),
];
const BANCA = coloanaCuv([['b1', 'tălpile pe podea'], ['b2', 'spatele sprijinit de spătar'], ['b3', 'caietul pe bancă, nu în brațe'], ['b4', 'ecranul la înălțimea ochilor'], ['b5', 'pauză cu mișcare la jumătate de oră']], 60, { m: 21, bg: '#bfdbfe' }, 70);
const GHIOZDAN = [{ k: 'gh', e: '🎒', m: 110, x: 160, y: 170 }, ...coloanaCuv([['g1', 'pe ambii umeri'], ['g2', 'bretelele strânse, lipit de spate'], ['g3', 'doar ce trebuie azi'], ['g4', 'cărțile grele lângă spate']], 80, { m: 20, bg: '#bbf7d0' }, 75, 420)];
const PERETE = coloanaCuv([['w1', 'ceafa'], ['w2', 'omoplații'], ['w3', 'șezutul'], ['w4', 'călcâiele']], 70, { m: 22, bg: '#bbf7d0' }, 75, 220).concat([{ k: 'pp', e: '🧱', m: 120, x: 450, y: 180 }]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja proba peretelui și că ținem spatele drept. Azi învățăm numele exacte ale pozițiilor de bază și aflăm cum ne ferim de abateri toată ziua.' },
  { c: 'B', poza: 'arata', t: 'Postura este felul în care ne ținem corpul când stăm, mergem, scriem sau ne jucăm. O postură bună ne ajută să respirăm ușor, să obosim mai greu și să nu ne doară spatele.', s: { obiecte: FOLOS } },
  { c: 'C', poza: 'gandeste', t: 'Dar coloana nu trebuie să fie dreaptă ca un băț?' },
  { c: 'B', poza: 'arata', t: 'O coloană sănătoasă, privită din profil, are câteva curburi ușoare, ca un S lung și blând. Ele o fac elastică, ca un arc. Privită din spate, însă, coloana este dreaptă.', s: { obiecte: COLOANA } },
  { c: 'B', q: { text: 'Cum arată o coloană sănătoasă privită din spate?', var: ['dreaptă', 'curbată spre stânga', 'în zigzag'], corect: 'dreaptă', bine: 'Corect! Din spate coloana e dreaptă. Curburile ușoare se văd doar din profil.', rau: 'Din spate, o coloană sănătoasă este dreaptă. Curburile ușoare se văd din profil.' }, s: { obiecte: COLOANA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima poziție de bază este stând. La comanda drepți: corpul întins, călcâiele apropiate, vârfurile ușor depărtate, brațele pe lângă corp și privirea înainte.', s: { obiecte: pozitii(1) } },
  { c: 'B', poza: 'arata', t: 'Stând depărtat: picioarele depărtate cam la lățimea umerilor, iar greutatea stă pe ambele tălpi. Baza e largă și stabilă, bună pentru aplecări și răsuciri.', s: { obiecte: pozitii(2) } },
  { c: 'B', poza: 'arata', t: 'Pe genunchi: genunchii pe saltea, iar trunchiul e drept, de la genunchi până la creștet. Dacă lăsăm șezutul pe călcâie, poziția se numește pe genunchi, șezând pe călcâie.', s: { obiecte: pozitii(3) } },
  { c: 'B', poza: 'arata', t: 'Așezat se mai numește, la sport, șezând. Șezutul e pe saltea, picioarele întinse înainte, spatele drept. Are și variante: cu picioarele încrucișate sau cu genunchii la piept.', s: { obiecte: pozitii(4) } },
  { c: 'B', poza: 'arata', t: 'Culcat are trei feluri. Pe spate se numește culcat dorsal, pe burtă culcat facial, iar pe o parte culcat lateral. În toate, corpul stă întins, nu răsucit.', s: { obiecte: CULCAT } },
  { c: 'B', q: { text: 'Cum se numește poziția culcat pe burtă?', var: ['culcat facial', 'culcat dorsal', 'culcat lateral'], corect: 'culcat facial', bine: 'Bravo! Pe burtă e culcat facial, adică fața e spre saltea.', rau: 'Culcat dorsal e pe spate, culcat lateral e pe o parte. Pe burtă e culcat facial.' }, s: { obiecte: CULCAT } },
  { c: 'B', q: { text: 'Vrem să facem răsuciri ale trunchiului, în picioare. Ce poziție alegem?', var: ['stând depărtat', 'stând, picioarele lipite', 'culcat lateral'], corect: 'stând depărtat', bine: 'Corect! Picioarele depărtate ne dau o bază largă, așa că ne ținem echilibrul la răsuciri.', rau: 'Cu picioarele lipite ne dezechilibrăm ușor. Pentru răsuciri alegem stând depărtat.' }, s: { obiecte: pozitii(5) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spune-mi tu. Genunchii pe saltea, șezutul pe călcâie, mâinile pe coapse. Ce poziție e?', s: { obiecte: [{ k: 'p3', e: '🧎', l: '?', m: 110, x: 312, y: 150 }] } },
  { c: 'C', poza: 'bucuros', t: 'E poziția pe genunchi!' },
  { c: 'B', poza: 'arata', t: 'Aproape! Pe genunchi înseamnă cu trunchiul ridicat. Când șezutul stă pe călcâie, spunem pe genunchi, șezând pe călcâie. La sport, detaliile contează.', s: { obiecte: [{ k: 'p3', e: '🧎', l: 'pe genunchi, șezând pe călcâie', m: 110, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'În toate pozițiile avem o regulă comună. Spatele drept, umerii relaxați și trași ușor înapoi, bărbia paralelă cu podeaua și privirea înainte.', s: { obiecte: COMUN } },
  { c: 'B', q: { text: 'Unde privim în poziția stând?', var: ['înainte', 'în podea', 'spre tavan'], corect: 'înainte', bine: 'Bravo! Cu privirea înainte, capul stă drept, iar gâtul nu obosește.', rau: 'Dacă privim în podea, capul se apleacă și spatele se rotunjește. Privim înainte.' }, s: { obiecte: cu(COMUN, 'r4', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Când stăm mult timp greșit, corpul se poate obișnui cu o poziție strâmbă. Acestea sunt abaterile de la postura corectă. Medicii le dau nume speciale.', s: { obiecte: ABATERI.map((o) => (o.k === 'med' ? o : { ...o, w: '?' })) } },
  { c: 'B', poza: 'arata', t: 'Cifoza: spatele rotund, cu umerii aduși înainte și capul aplecat. Apare des când stăm mult aplecați peste tabletă sau peste caiet.', s: { obiecte: ABATERI.map((o) => (o.k === 'a1' ? { ...o, lumina: true } : o.k === 'med' ? o : { ...o, w: '?' })) } },
  { c: 'B', poza: 'arata', t: 'Lordoza: spatele prea scobit jos, cu burta împinsă înainte. Scolioza: coloana se curbează într-o parte, iar un umăr ajunge mai sus decât celălalt.', s: { obiecte: cu(ABATERI, ['a2', 'a3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește abaterea în care coloana se curbează într-o parte?', var: ['scolioza', 'cifoza', 'lordoza'], corect: 'scolioza', bine: 'Corect! La scolioză coloana nu mai e dreaptă privită din spate.', rau: 'Cifoza e spatele rotund, lordoza e spatele prea scobit. Curbura într-o parte e scolioza.' }, s: { obiecte: ABATERI } },
  { c: 'B', poza: 'arata', t: 'Mai sunt două capcane ascunse. Stăm doar pe un picior, cu șoldul împins lateral. Sau ne încordăm ca o scândură, cu pieptul umflat. Drept nu înseamnă țeapăn, ci drept și relaxat.', s: { obiecte: ASCUNSE } },
  { c: 'B', poza: 'arata', t: 'Nu ne punem singuri diagnostice. Dacă un adult observă o abatere, mergem împreună la medic. El ne arată exercițiile potrivite, pe care le facem cu profesorul sau acasă, cu un adult.' },
  { c: 'B', q: { text: 'Cine stabilește dacă un copil are o abatere de postură?', var: ['medicul', 'un coleg', 'eu, singur'], corect: 'medicul', bine: 'Bravo! Medicul o stabilește și ne arată exercițiile potrivite.', rau: 'Colegii și noi putem observa ceva, dar numai medicul stabilește o abatere.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Postura bună e toată ziua, nu doar la sport. La bancă: tălpile pe podea, spatele sprijinit de spătar și caietul pe bancă, nu în brațe.', s: { obiecte: cu(BANCA, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La tabletă sau la calculator, ecranul stă la înălțimea ochilor, nu în poală. Și la fiecare jumătate de oră ne ridicăm și facem puțină mișcare.', s: { obiecte: cu(BANCA, ['b4', 'b5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde ținem tableta ca să nu aplecăm capul?', var: ['la înălțimea ochilor', 'în poală', 'pe podea'], corect: 'la înălțimea ochilor', bine: 'Corect! Așa capul stă drept, iar gâtul și spatele nu obosesc.', rau: 'Cu tableta în poală, capul se apleacă mult și spatele se rotunjește. O ținem la înălțimea ochilor.' } },
  { c: 'B', poza: 'arata', t: 'Ghiozdanul îl purtăm pe ambii umeri, cu bretelele strânse, lipit de spate. Punem în el doar ce ne trebuie în ziua aceea, iar cărțile grele, lângă spate.', s: { obiecte: GHIOZDAN } },
  { c: 'C', poza: 'gandeste', t: 'Pot să-mi verific postura și acasă?' },
  { c: 'B', poza: 'arata', t: 'Da, cu proba peretelui. Ceafa, omoplații, șezutul și călcâiele ating ușor peretele. Stai așa cât numeri până la douăzeci și respiri liniștit.', s: { obiecte: PERETE } },
  { c: 'B', q: { text: 'La proba peretelui, ce atinge peretele, în afară de călcâie și șezut?', var: ['omoplații și ceafa', 'nasul', 'palmele'], corect: 'omoplații și ceafa', bine: 'Bravo! Patru puncte ating peretele: ceafa, omoplații, șezutul și călcâiele.', rau: 'Ceafa și omoplații ating și ei peretele, alături de șezut și călcâie.' }, s: { obiecte: PERETE } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte pozițiile de bază și cum ne păzim postura.', s: { obiecte: [], card: { titlu: '⭐ Postura corectă', randuri: ['Pozițiile de bază: stând, stând depărtat, pe genunchi, șezând, culcat.', 'Culcat dorsal pe spate, facial pe burtă, lateral pe o parte.', 'Coloana sănătoasă: curburi ușoare din profil, dreaptă din spate.', 'Abaterile sunt cifoza, lordoza și scolioza; le stabilește medicul.', 'Prevenim: la bancă și la ecran corect, ghiozdanul pe ambii umeri, mișcare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Pozițiile de bază sunt stând, stând depărtat, pe genunchi, șezând și culcat. În toate ținem spatele drept și relaxat. Abaterile le stabilește medicul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește poziția culcat pe spate?', null, 'culcat dorsal', ['culcat facial', 'șezând'], 'Pe spate e culcat dorsal, pe burtă e culcat facial.'),
    b('Stând depărtat, picioarele sunt depărtate cam...', null, 'la lățimea umerilor', ['cât un pas mare', 'deloc'], 'La lățimea umerilor avem o bază stabilă.'),
    b('🪑 La bancă, tălpile stau...', 'La bancă, unde stau tălpile?', 'pe podea', ['pe scaun', 'în aer'], 'Tălpile pe podea și spatele sprijinit de spătar.'),
    // mediu
    e('Spatele rotund, umerii aduși înainte. Ce abatere este?', null, 'cifoza', ['scolioza', 'lordoza'], 'Cifoza înseamnă spatele rotund.'),
    e('Genunchii pe saltea, șezutul pe călcâie. Ce poziție este?', null, 'șezând pe călcâie', ['culcat lateral', 'stând depărtat'], 'Poziția completă se numește pe genunchi, șezând pe călcâie.'),
    e('Privită din profil, o coloană sănătoasă are...', null, 'curburi ușoare', ['nicio curbură', 'o curbă într-o parte'], 'Din profil coloana are curburi ușoare, ca un S lung. Din spate e dreaptă.'),
    // de gândire
    e('Andrei poartă ghiozdanul mereu pe umărul drept. Ce poate apărea în timp?', null, 'un umăr mai sus', ['spatele scobit', 'nimic'], 'Greutatea pe un singur umăr trage corpul într-o parte. Purtăm ghiozdanul pe ambii umeri.'),
    e('Ioana stă dreaptă, dar încordată, cu pieptul umflat. E bine?', null, 'nu, drept și relaxat', ['da, e perfect'], 'Postura bună e dreaptă, dar relaxată, nu țeapănă.'),
  ];
}
