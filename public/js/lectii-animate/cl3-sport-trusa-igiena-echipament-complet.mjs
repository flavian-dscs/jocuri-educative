// Educație fizică, clasa a III-a (varianta Completă): la ce ne folosește echipamentul (mișcare liberă, apărare de
// vreme, ferire de accidentări); materialul care respiră; echipamentul în sală și afară, îmbrăcarea în straturi,
// soarele și frigul; ce scoatem înainte de oră (bijuterii, buzunare, agrafe), ochelarii; încălțămintea: talpa,
// îndoirea, căptușeala, închiderea, mărimea probată cu șosetele de sport; capcane (haine largi cu șnururi, blugi,
// pantofi prea mari sau de afară, trusa udă); echipamentul de protecție la role și bicicletă; aplicăm: organizăm
// trusa de igienă, cu punga pentru hainele transpirate și obiectele personale. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-trusa-igiena-echipament-complet', baza: 'cl3-sport-trusa-igiena-echipament', titlu: 'Echipamentul sportiv și trusa de igienă', icon: '🎒', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-trusa-igiena-echipament'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ROL = rand([['r1', '🤸', 'ne mișcăm liber'], ['r2', '🌦️', 'ne apără de vreme'], ['r3', '🛡️', 'ne ferește de accidentări']], 140, { m: 76 });
const TRICOU = [
  { k: 'tb', e: '👕', l: 'lejer, absoarbe, respiră', m: 90, x: 170, y: 130 },
  { k: 'tr', e: '🧥', l: 'gros, nu lasă aerul', m: 90, x: 454, y: 130, tai: true },
  et('tt', 'Pielea trebuie să respire.', 312, 300, '#fef9c3', 24),
];
const SALA = [et('s0', 'ÎN SALĂ', 312, 50, '#bfdbfe', 26), ...rand([['s1', '👕', 'tricou'], ['s2', '🩳', 'pantaloni scurți, colanți'], ['s3', '🧦', 'șosete de sport'], ['s4', '👟', 'pantofi de sală']], 180, { m: 66 })];
const STRATURI = [
  et('st0', 'AFARĂ, CÂND E RĂCOARE', 312, 40, '#bbf7d0', 24),
  et('st3', '3. geacă ușoară, contra vântului', 312, 130, '#ffffff', 21),
  et('st2', '2. bluză subțire', 312, 200, '#ffffff', 21),
  et('st1', '1. tricoul, lângă piele', 312, 270, '#ffffff', 21),
  et('st4', 'Ne e cald? Scoatem un strat.', 312, 350, '#fef9c3', 21),
];
const VREME = [
  { k: 'v1', e: '☀️', l: 'vara: șapcă, haine deschise, cremă', m: 80, x: 170, y: 130 },
  { k: 'v2', e: '❄️', l: 'iarna: căciulă, mănuși subțiri', m: 80, x: 454, y: 130 },
  et('v3', 'Crema de protecție, cu ajutorul unui adult.', 312, 300, '#fef9c3', 20),
];
const SCOATEM = rand([['b1', '⌚', 'ceasul'], ['b2', '📿', 'bijuteriile'], ['b3', '🔑', 'buzunarele goale'], ['b4', '🎀', 'părul prins, elastic moale']], 140, { m: 66 });
const PANTOF = [{ k: 'p0', e: '👟', m: 130, x: 170, y: 170 }, ...coloanaCuv([['p1', 'talpa nu alunecă'], ['p2', 'se îndoaie la degete'], ['p3', 'căptușeală moale la călcâi'], ['p4', 'șireturi sau arici, sigure'], ['p5', 'loc cât un deget în față']], 60, { m: 20, bg: '#bbf7d0' }, 70, 430)];
const VERIFIC = cu(PANTOF, ['p1', 'p2'], { lumina: true });
const CAPCANE = coloanaCuv([['c1', 'haine prea largi, șnururi, glugi'], ['c2', 'blugi și haine de stradă'], ['c3', 'pantofi de afară sau cu talpă netedă'], ['c4', 'aceleași șosete la mai multe ore']], 70, { m: 21, bg: '#fecdd3' }, 80);
const TRUSA = coloanaCuv([['t1', '🧻 prosop mic'], ['t2', '🧼 săpun în cutie sau șervețele umede'], ['t3', '🪮 pieptene'], ['t4', '🧦 tricou și șosete de schimb'], ['t5', '💧 sticla mea cu apă'], ['t6', '🛍️ pungă pentru hainele transpirate']], 45, { m: 20, bg: '#fef9c3' }, 62);
const PROTECTIE = rand([['x1', '⛑️', 'casca'], ['x2', '🦵', 'genunchiere'], ['x3', '💪', 'cotiere'], ['x4', '✋', 'apărători pentru încheieturi']], 140, { m: 66 }).concat([et('x5', 'Casca stă fix, cu catarama închisă.', 312, 300, '#fef9c3', 21)]);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce haine purtăm la sport și ce punem în trusa de igienă. Azi alegem echipamentul ca sportivii, verificăm pantofii și organizăm trusa pas cu pas.' },
  { c: 'B', poza: 'arata', t: 'Echipamentul sportiv are trei roluri. Ne lasă să ne mișcăm liber, ne apără de frig sau de soare și ne ferește de accidentări.', s: { obiecte: ROL } },
  { c: 'C', poza: 'gandeste', t: 'Dar un tricou e tot un tricou. Contează din ce e făcut?' },
  { c: 'B', poza: 'arata', t: 'Contează! Tricoul din bumbac sau din material de sport absoarbe transpirația și lasă pielea să respire. Un tricou gros, care nu lasă aerul să treacă, ne încălzește prea tare.', s: { obiecte: TRICOU } },
  { c: 'B', q: { text: 'Ce tricou alegem pentru ora de sport?', var: ['lejer, care respiră', 'strâmt și gros', 'cu mulți nasturi'], corect: 'lejer, care respiră', bine: 'Corect! Tricoul lejer nu ne încurcă, iar pielea respiră.', rau: 'Tricoul strâmt și gros ne încurcă și ne încălzește prea tare. Alegem unul lejer, care respiră.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'În sală ajung tricoul, pantalonii scurți sau colanții, șosetele de sport și pantofii de sală. Afară, alegem echipamentul după vreme.', s: { obiecte: SALA } },
  { c: 'B', poza: 'arata', t: 'Când e răcoare, ne îmbrăcăm în straturi. Lângă piele, tricoul. Peste el, o bluză subțire. Deasupra, o geacă ușoară, care ne apără de vânt. Când ne încălzim, scoatem un strat.', s: { obiecte: STRATURI } },
  { c: 'B', q: { text: 'De ce ne îmbrăcăm în straturi când e răcoare?', var: ['putem scoate un strat', 'arătăm mai bine', 'ca să transpirăm'], corect: 'putem scoate un strat', bine: 'Bravo! Când ne încălzim, scoatem un strat și nu transpirăm prea tare.', rau: 'Straturile ne ajută să ne potrivim după căldură: când ne încălzim, scoatem unul.' }, s: { obiecte: STRATURI } },
  { c: 'B', poza: 'arata', t: 'Vara, la soare, purtăm șapcă și haine deschise la culoare, iar un adult ne ajută cu crema de protecție. Iarna, afară, adăugăm căciulă și mănuși subțiri.', s: { obiecte: VREME } },
  { c: 'B', poza: 'arata', t: 'Înainte de oră scoatem ceasul, brățările, lănțișoarele și cerceii mari. Golim buzunarele de chei și de alte obiecte. Părul lung îl prindem cu un elastic moale, fără agrafe tari.', s: { obiecte: SCOATEM } },
  { c: 'B', poza: 'arata', t: 'Copiii care poartă ochelari întreabă medicul și profesorul. Uneori se folosesc ochelari de sport sau un elastic care îi ține bine pe cap.' },
  { c: 'B', poza: 'arata', t: 'Încălțămintea de sport are câteva calități. Talpa nu alunecă și se îndoaie ușor în dreptul degetelor. La călcâi are o căptușeală moale, iar închiderea e sigură, cu șireturi sau cu arici.', s: { obiecte: PANTOF.slice(0, 5) } },
  { c: 'B', poza: 'arata', t: 'Mărimea o probăm cu șosetele de sport, seara sau după o plimbare, când piciorul e puțin mai mare. În față, între degetul mare și vârf, rămâne loc cât un deget.', s: { obiecte: PANTOF } },
  { c: 'B', q: { text: 'Cu ce șosete probăm pantofii de sport?', var: ['cu șosetele de sport', 'cu șosete de iarnă', 'fără șosete'], corect: 'cu șosetele de sport', bine: 'Corect! Așa pantoful se potrivește exact cum îl vom purta la oră.', rau: 'Pantoful trebuie să se potrivească la oră. De aceea îl probăm cu șosetele de sport.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Hai să verificăm împreună o pereche de pantofi. Îndoaie talpa: se îndoaie în dreptul degetelor? Uită-te sub ea: are un model în relief sau e netedă și lucioasă?', s: { obiecte: VERIFIC } },
  { c: 'C', poza: 'gandeste', t: 'Fratele meu mai mare are niște pantofi buni, dar mari. Pot să-i port, ca să cresc în ei?' },
  { c: 'B', poza: 'arata', t: 'Mai bine nu. În pantofii prea mari piciorul alunecă, ne împiedicăm și ne fac bășici. Iar pantofii purtați de altcineva s-au format după piciorul lui. Purtăm pantofi pe măsura noastră.' },
  { c: 'B', q: { text: 'Ce se întâmplă în pantofii prea mari?', var: ['ne împiedicăm', 'alergăm mai repede', 'nimic'], corect: 'ne împiedicăm', bine: 'Bravo! Piciorul alunecă în pantof și ne putem împiedica sau face bășici.', rau: 'În pantoful prea mare piciorul alunecă. Ne împiedicăm și ne fac bășici.' } },
  { c: 'B', poza: 'arata', t: 'Ultima probă: închiderea. Șiretul îl legăm cu nod dublu și ascundem capetele lungi, ca să nu călcăm pe ele. Aricii îi strângem bine, dar fără să ne strângă piciorul.', s: { obiecte: cu(PANTOF, 'p4', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum capcanele de echipament. Prima: hainele prea largi, cu șnururi lungi sau glugi care se pot agăța. A doua: blugii și hainele de stradă, care strâng și nu lasă pielea să respire.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: pantofii de afară, cu noroi, în sală, sau pantofii cu talpa netedă, care alunecă. A patra: aceleași șosete și același tricou purtate la mai multe ore de sport, fără spălat.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce încălțăminte purtăm în sală?', var: ['pantofi doar de sală', 'pantofii de stradă', 'papucii de casă'], corect: 'pantofi doar de sală', bine: 'Corect! Pantofii curați de sală nu aduc noroi pe saltele și nu alunecă.', rau: 'Pantofii de stradă aduc noroi, iar papucii alunecă. În sală avem o pereche doar pentru sală.' } },
  { c: 'B', poza: 'arata', t: 'Și trusa are capcanele ei: prosopul ud lăsat în sac, săpunul fără cutie, care udă tot, și lucrurile fără un semn al nostru, care se încurcă cu ale colegilor.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Aplicăm! Organizăm trusa de igienă ca un sportiv adevărat. Spune-mi tu ce punem în ea.', s: { obiecte: TRUSA.map((o) => ({ ...o, w: '?' })) } },
  { c: 'C', poza: 'bucuros', t: 'Un prosop mic, săpun în cutie sau șervețele umede, un pieptene, un tricou și șosete de schimb. Și sticla mea cu apă!' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Mai adăugăm o pungă pentru hainele transpirate, ca să nu le amestecăm cu cele curate. Și facem un semn al nostru pe sticlă și pe trusă.', s: { obiecte: cu(TRUSA, 't6', { lumina: true }) } },
  { c: 'B', q: { text: 'La ce folosește punga separată din sacul de sport?', var: ['pentru hainele transpirate', 'pentru jucării', 'pentru mingea clasei'], corect: 'pentru hainele transpirate', bine: 'Bravo! Hainele transpirate stau separat, iar cele curate rămân curate.', rau: 'Punga e pentru hainele transpirate, ca să nu le amestecăm cu cele curate.' } },
  { c: 'B', poza: 'arata', t: 'Prosopul, pieptenele, sticla de apă și șosetele sunt obiecte personale și nu se împrumută. Prosopul se spală după fiecare folosire, iar trusa o completăm după fiecare oră.', s: { obiecte: cu(TRUSA, ['t1', 't3', 't5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce faci cu prosopul din trusă după ora de sport?', var: ['îl dau la spălat', 'îl las în sac', 'îl împrumut'], corect: 'îl dau la spălat', bine: 'Corect! Prosopul curat e uscat și fără microbi la ora următoare.', rau: 'Prosopul ud din sac miroase și adună microbi. Îl dăm la spălat după fiecare folosire.' } },
  { c: 'B', poza: 'arata', t: 'Sâmbătă mergi cu rolele în parc, cu un adult. Acum ai nevoie de echipament de protecție: cască, genunchiere, cotiere și apărători pentru încheieturi. Casca stă fix pe cap, cu catarama închisă.', s: { obiecte: PROTECTIE } },
  { c: 'B', q: { text: 'Ce îți apără capul când mergi pe role sau pe bicicletă?', var: ['casca', 'șapca', 'gluga'], corect: 'casca', bine: 'Bravo! Doar casca, bine prinsă, îți apără capul la o căzătură.', rau: 'Șapca și gluga nu apără capul la o căzătură. Purtăm casca, bine prinsă.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alegem echipamentul și cum organizăm trusa.', s: { obiecte: [], card: { titlu: '⭐ Echipamentul și trusa', randuri: ['Haine lejere, care respiră; afară, în straturi, după vreme.', 'Fără bijuterii, ceas sau obiecte în buzunare; părul prins cu elastic moale.', 'Pantofi pe măsura noastră, cu talpă care nu alunecă și loc cât un deget.', 'La role și bicicletă: cască și apărători.', 'Trusa mea: prosop, săpun, pieptene, schimburi, apă și o pungă pentru hainele ude.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Echipamentul de sport e lejer, respiră și se alege după vreme. Pantofii sunt pe măsura noastră, cu talpă care nu alunecă. Obiectele din trusă sunt personale.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Când e răcoare, ce strat purtăm lângă piele?', null, 'tricoul', ['geaca', 'o bluză groasă'], 'Tricoul stă lângă piele, apoi bluza și geaca.'),
    b('Ce scoatem înainte de ora de sport?', null, 'ceasul și brățările', ['șosetele', 'tricoul'], 'Ceasul și bijuteriile se pot agăța și ne pot răni.'),
    b('👟 Cum trebuie să fie talpa pantofului de sport?', 'Cum trebuie să fie talpa pantofului de sport?', 'să nu alunece', ['netedă și lucioasă', 'tare ca lemnul'], 'Talpa bună nu alunecă și se îndoaie ușor la degete.'),
    // mediu
    e('Vara, la soare, ce adăugăm pe cap?', null, 'o șapcă', ['o căciulă de lână', 'nimic'], 'Șapca ne apără de soare. Un adult ne ajută și cu crema de protecție.'),
    e('Pantoful se îndoaie greu, ca o scândură. E bun pentru sport?', null, 'nu, e prea tare', ['da, e perfect'], 'Pantoful de sport se îndoaie ușor în dreptul degetelor.'),
    e('Unde pui tricoul transpirat după oră?', null, 'în punga separată', ['peste hainele curate', 'lângă săpun'], 'Hainele transpirate stau în punga lor, separat de cele curate.'),
    // de gândire
    e('De ce sunt periculoase șnururile lungi la ora de sport?', null, 'se pot agăța', ['sunt grele', 'se murdăresc'], 'Șnururile și glugile se pot agăța de aparate sau de colegi.'),
    e('Matei vrea pantofii fratelui, mult mai mari. Ce e mai bine?', null, 'pantofi pe măsura lui', ['îi poartă, va crește', 'două perechi de șosete'], 'În pantofii prea mari piciorul alunecă și ne împiedicăm. Alegem pantofi pe măsura noastră.'),
  ];
}
