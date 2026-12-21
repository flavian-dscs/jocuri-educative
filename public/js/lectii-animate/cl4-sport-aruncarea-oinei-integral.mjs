// Educație fizică, clasa a IV-a (varianta Completă / integrală): toată lecția despre aruncarea mingii de oină de pe loc,
// la distanță. Ce știm deja (oina, sportul național; aruncarea azvârlită de la clasa a III-a). Școala aruncării:
// siguranța (linia, semnalul, sectorul de aruncare, strânsul mingilor), încălzirea, exercițiile pregătitoare (imitația,
// perete, țintă, ambele mâini, sfoara întinsă sus, mingea medicinală ușoară). Fazele aruncării: priza, poziția de
// aruncare, efortul final (lanțul de la picioare la degete, arcul, brațul liber, plecarea oblică, traiectoria),
// restabilirea echilibrului. Măsurarea, încercările, jurnalul. Exersăm, capcane, aplicăm (jocul de oină, aruncări
// sigure în afara orei); fișa. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-aruncarea-oinei-integral', baza: 'cl4-sport-aruncarea-oinei', titlu: 'Aruncarea mingii de oină: fazele aruncării', icon: '⚾', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-aruncarea-oinei'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Școala aruncării', 'Priza și poziția de aruncare', 'Efortul final și echilibrul', 'Măsurarea aruncării', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const DE_CE = rand([['d1', '💪', 'brațe și umeri puternici'], ['d2', '🔄', 'trunchi puternic'], ['d3', '🎯', 'coordonare']], 140, { m: 80, cls: 'ingust' });
const STIUT = coloanaCuv([['k1', 'oina: sportul național al românilor'], ['k2', 'țin mingea cu degetele'], ['k3', 'stau lateral, brațul întins înapoi'], ['k4', 'aruncare azvârlită: pe deasupra umărului'], ['k5', 'nu calc linia de aruncare']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const SIGUR = [
  { k: 'g1', e: '🧍', l: 'toți pe aceeași linie', cls: 'ingust', m: 80, x: 130, y: 120 },
  { k: 'g2', e: '🚩', l: 'arunc la semnal', m: 80, x: 312, y: 120 },
  { k: 'g3', e: '🚫', l: 'sectorul: liber', m: 80, x: 494, y: 120 },
  et('g4', 'strângem mingile toți odată, la semnal', 312, 290, '#fecdd3', 21),
];
const INCALZ = coloanaCuv([['i1', 'alergare ușoară'], ['i2', 'rotiri de umeri, înainte și înapoi'], ['i3', 'îndoiri și întinderi ale coatelor'], ['i4', 'rotiri ale încheieturilor, degetele'], ['i5', 'răsuciri ușoare ale trunchiului']], 60, { m: 21, bg: '#fef9c3' }, 64);
const SCOALA = coloanaCuv([['s1', '🙋 imit aruncarea, fără minge'], ['s2', '🧱 arunc la perete și prind'], ['s3', '🎯 arunc la țintă'], ['s4', '✋ cu o mână, apoi cu cealaltă'], ['s5', '〰️ arunc peste o sfoară întinsă sus'], ['s6', '🏐 mingea medicinală ușoară, cu două mâini']], 50, { m: 20, bg: '#bfdbfe' }, 58);
const FAZE = coloanaCuv([['f1', '1. Priza'], ['f2', '2. Poziția de aruncare'], ['f3', '3. Efortul final'], ['f4', '4. Restabilirea echilibrului']], 70, { m: 23, bg: '#fde68a' }, 68);
const PRIZA = [
  { k: 'oina', e: '⚾', l: 'mică, tare, încape în palmă', cls: 'ingust', m: 100, x: 150, y: 150 },
  et('p1', 'o țin cu degetele, nu în palmă', 430, 90, '#bbf7d0', 20),
  et('p2', 'degetul mare și cel mic: pe laterale', 430, 165, '#bbf7d0', 19),
  et('p3', 'celelalte trei: în spatele mingii', 430, 240, '#bbf7d0', 19),
];
const POZ = coloanaCuv([['z1', 'lateral: umărul opus spre direcție'], ['z2', 'în față: piciorul opus brațului'], ['z3', 'greutatea pe piciorul din spate, îndoit'], ['z4', 'brațul cu mingea: întins înapoi'], ['z5', 'brațul liber: înainte; privirea: înainte']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const LANT = rand([['l1', '🦵', 'picioarele'], ['l2', '🔄', 'bazinul, trunchiul'], ['l3', '💪', 'umărul, cotul'], ['l4', '✋', 'palma, degetele']], 120, { m: 70, cls: 'ingust' });
const EFORT = [...LANT, et('l5', 'de jos în sus, una după alta, ca un bici', 312, 270, '#fde68a', 21)];
const OBLIC = [
  { k: 'o1', e: '⬇️', l: 'prea jos: cade aproape', cls: 'ingust', m: 64, x: 130, y: 130 },
  { k: 'o2', e: '↗️', l: 'oblic: zboară departe', cls: 'ingust', m: 64, x: 312, y: 130 },
  { k: 'o3', e: '⬆️', l: 'prea sus: urcă și cade', cls: 'ingust', m: 64, x: 494, y: 130 },
  et('o4', 'traiectoria = drumul mingii prin aer', 312, 290, '#fef9c3', 21),
];
const ECHIL = [
  { k: 'r1', e: '🔁', l: 'schimb picioarele', m: 90, x: 200, y: 130 },
  { k: 'r2', e: '🛑', l: 'mă opresc la linie', m: 90, x: 424, y: 130 },
  et('r3', 'piciorul din spate trece în față', 312, 260, '#bbf7d0', 21),
  et('r4', 'genunchii ușor îndoiți, corpul mai jos', 312, 320, '#bbf7d0', 21),
];
const MASURA = [
  et('lin', 'linia de aruncare', 110, 150, '#ffffff', 19),
  { k: 'oina', e: '⚾', l: 'prima atingere a solului', cls: 'ingust', m: 56, x: 500, y: 150 },
  et('sag', '⟵ se măsoară de aici până aici ⟶', 312, 250, '#fef9c3', 19),
  et('inc', 'câteva încercări; se trece cea mai bună', 312, 320, '#bbf7d0', 19),
];
const JURNAL = [{ k: 'j', e: '📒', l: 'jurnalul meu de sport', m: 100, x: 312, y: 120 }, et('j1', 'mă compar cu mine, de la o lună la alta', 312, 280, '#bbf7d0', 21)];
const GRES = coloanaCuv([['x1', '✖ mingea în palmă'], ['x2', '✖ stau cu fața spre direcție'], ['x3', '✖ în față, piciorul de aceeași parte'], ['x4', '✖ arunc doar din braț'], ['x5', '✖ brațul pe lângă umăr, prin lateral'], ['x6', '✖ împing mingea de la umăr'], ['x7', '✖ calc linia sau arunc fără semnal']], 40, { m: 20, bg: '#fecdd3' }, 50);
const ACASA = [
  { k: 'a1', e: '🙋', l: 'imitația, fără minge', m: 80, x: 160, y: 120 },
  { k: 'a2', e: '🟡', l: 'minge moale, cu un adult', cls: 'ingust', m: 80, x: 464, y: 120 },
  et('a3', 'departe de geamuri, mașini și oameni', 312, 280, '#fecdd3', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi facem toată lecția despre aruncarea mingii de oină de pe loc, la distanță. Aflăm din ce faze e făcută aruncarea și ce face fiecare parte a corpului.', s: { obiecte: [{ k: 'd', e: '⚾', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'La ce ne folosește să aruncăm departe?' },
  { c: 'B', poza: 'arata', t: 'Aruncarea este una dintre probele atletismului. Ne face brațele, umerii și trunchiul mai puternice și ne învață să mișcăm tot corpul în ordinea potrivită. Și ne ajută la jocuri: la oină, la handbal, la ratele și vânătorii.', s: { obiecte: DE_CE } },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Ce știm deja? Oina este sportul național al românilor. Anul trecut ai aruncat mingea de oină de pe loc: ai ținut-o cu degetele, ai stat lateral, cu brațul întins înapoi, și nu ai călcat linia.', s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'Aruncarea mingii de oină este o aruncare azvârlită: brațul trece pe deasupra umărului și azvârle mingea departe, înainte.', s: { obiecte: lum(STIUT, 'k4') } },
  { c: 'B', q: { text: 'Pe unde trece brațul la aruncarea azvârlită?', var: ['pe deasupra umărului', 'pe lângă șold', 'prin fața pieptului'], corect: 'pe deasupra umărului', bine: 'Corect! Asta e aruncarea azvârlită.', rau: 'La aruncarea azvârlită, brațul trece pe deasupra umărului.' }, s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra mergem mai departe: împărțim aruncarea în faze și învățăm ce face fiecare parte a corpului, de la tălpi până la degete.' },

  // Școala aruncării
  { cap: 2, c: 'B', poza: 'arata', t: 'Întâi siguranța. Aruncăm doar la semnalul profesorului, toți de pe aceeași linie. Locul în care cad mingile se numește sectorul de aruncare. Cât timp se aruncă, în sector nu stă nimeni.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Mingile le strângem la semnal, toți odată, după ce a aruncat toată grupa. Le aducem în mână și nu le aruncăm înapoi spre colegi.', s: { obiecte: lum(SIGUR, 'g4') } },
  { c: 'B', q: { text: 'Mingea ta a căzut aproape, iar colegii încă aruncă. Ce faci?', var: ['aștept semnalul', 'fug repede după ea', 'o lovesc cu altă minge'], corect: 'aștept semnalul', bine: 'Corect! În sector intrăm doar la semnal, toți odată.', rau: 'Cât timp se aruncă, în sectorul de aruncare nu intră nimeni. Aștepți semnalul.' }, s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Apoi ne încălzim: alergare ușoară, rotiri de umeri, îndoiri și întinderi ale coatelor, rotiri ale încheieturilor și răsuciri ușoare ale trunchiului. Umărul și cotul lucrează cel mai mult.', s: { obiecte: INCALZ } },
  { c: 'B', poza: 'arata', t: 'Școala aruncării înseamnă exercițiile care ne pregătesc: imităm aruncarea fără minge, aruncăm mingi mici la perete și le prindem, aruncăm la țintă, cu o mână și apoi cu cealaltă.', s: { obiecte: lum(SCOALA, ['s1', 's2', 's3', 's4']) } },
  { c: 'B', poza: 'arata', t: 'Aruncăm și peste o sfoară întinsă sus, ca mingea să învețe drumul oblic. Iar o minge medicinală ușoară, aruncată cu ambele mâini de deasupra capului, ne întărește trunchiul.', s: { obiecte: lum(SCOALA, ['s5', 's6']) } },
  { c: 'C', poza: 'gandeste', t: 'De ce să arunc și cu mâna cealaltă? Eu arunc doar cu dreapta.' },
  { c: 'B', poza: 'arata', t: 'Proba o faci cu mâna ta cea bună. Dar exercițiile cu ambele mâini lucrează ambele părți ale corpului la fel și te fac mai îndemânatic.' },
  { c: 'B', q: { text: 'Ce exercițiu ne învață drumul oblic al mingii?', var: ['aruncarea peste o sfoară întinsă sus', 'alergarea ușoară', 'rotirile de umeri'], corect: 'aruncarea peste o sfoară întinsă sus', bine: 'Bravo! Sfoara ne arată pe unde trebuie să treacă mingea.', rau: 'Când aruncăm peste o sfoară întinsă sus, mingea pleacă oblic, în sus și înainte.' }, s: { obiecte: SCOALA } },

  // Priza și poziția de aruncare
  { cap: 3, c: 'B', poza: 'arata', t: 'Aruncarea de pe loc are patru faze: priza, poziția de aruncare, efortul final și restabilirea echilibrului.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Mingea de oină e mică și tare și încape în palmă. Priza este felul în care o ținem: cu degetele, nu în palmă. Degetul mare și cel mic stau pe laterale, iar celelalte trei, în spatele mingii.', s: { obiecte: PRIZA } },
  { c: 'B', q: { text: 'De ce nu ținem mingea lipită de palmă?', var: ['ca degetele s-o împingă la final', 'ca să o scăpăm', 'ca să fie mai grea'], corect: 'ca degetele s-o împingă la final', bine: 'Corect! La urmă, degetele dau ultimul impuls mingii.', rau: 'Ținem mingea cu degetele, pentru că degetele îi dau ultimul impuls, la final.' }, s: { obiecte: PRIZA } },
  { c: 'B', poza: 'arata', t: 'Poziția de aruncare: stăm lateral, cu umărul opus brațului de aruncare spre direcția aruncării. Piciorul opus brațului e în față, iar greutatea stă pe piciorul din spate, ușor îndoit.', s: { obiecte: lum(POZ, ['z1', 'z2', 'z3']) } },
  { c: 'B', poza: 'arata', t: 'Brațul cu mingea e întins înapoi. Brațul liber stă înainte, spre direcția aruncării, iar privirea merge tot înainte, peste umăr.', s: { obiecte: lum(POZ, ['z4', 'z5']) } },
  { c: 'C', poza: 'gandeste', t: 'De ce stau lateral? Cu fața înainte văd mai bine.' },
  { c: 'B', poza: 'arata', t: 'Din lateral, corpul se poate întoarce în timpul aruncării, iar întoarcerea adaugă forță. Cu fața înainte rămâi doar cu forța brațului.', s: { obiecte: lum(POZ, 'z1') } },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. Ce picior stă în față?', var: ['stângul', 'dreptul', 'amândouă, lipite'], corect: 'stângul', bine: 'Corect! Piciorul din față e opus brațului care aruncă.', rau: 'Piciorul din față este opus brațului care aruncă. Dacă arunci cu dreapta, în față stă stângul.' }, s: { obiecte: lum(POZ, 'z2') } },
  { c: 'B', q: { text: 'În poziția de aruncare, greutatea stă pe piciorul...', var: ['din spate', 'din față', 'pe niciunul'], corect: 'din spate', bine: 'Bravo! Piciorul din spate, îndoit, e gata să împingă.', rau: 'Greutatea stă pe piciorul din spate, ușor îndoit, ca să poată împinge la efortul final.' }, s: { obiecte: lum(POZ, 'z3') } },

  // Efortul final și echilibrul
  { cap: 4, c: 'B', poza: 'arata', t: 'Efortul final este aruncarea propriu-zisă. Pornește de jos: piciorul din spate împinge, bazinul și trunchiul se întorc, apoi lucrează umărul, cotul, palma și, la urmă, degetele. Fiecare parte o pornește pe următoarea, ca un bici.', s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Pentru o clipă, corpul se încordează ca un arc întins. Cotul conduce, sus, iar brațul trece pe deasupra umărului. Brațul liber coboară pe lângă corp și ajută trunchiul să se întoarcă. Greutatea trece pe piciorul din față.', s: { obiecte: lum(EFORT, ['l2', 'l3']) } },
  { c: 'B', poza: 'arata', t: 'Drumul mingii prin aer se numește traiectorie. Ca să zboare departe, mingea pleacă oblic, în sus și înainte. Prea jos, se înfige aproape. Prea sus, urcă mult și cade tot aproape.', s: { obiecte: OBLIC } },
  { c: 'B', q: { text: 'Ce parte a corpului pornește efortul final?', var: ['picioarele', 'degetele', 'capul'], corect: 'picioarele', bine: 'Corect! De jos în sus: picioare, trunchi, braț, degete.', rau: 'Efortul final pornește de la picioare. Degetele lucrează ultimele.' }, s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'Cum pleacă mingea, ca să zboare departe?', var: ['oblic, în sus și înainte', 'drept în sus', 'drept în pământ'], corect: 'oblic, în sus și înainte', bine: 'Bravo! Traiectoria oblică o duce cel mai departe.', rau: 'Mingea aruncată drept în sus sau în pământ cade aproape. O trimitem oblic, în sus și înainte.' }, s: { obiecte: OBLIC } },
  { c: 'B', poza: 'arata', t: 'Restabilirea echilibrului: după ce pleacă mingea, corpul merge mai departe, înainte. Schimbăm picioarele: piciorul din spate trece în față. Coborâm puțin corpul, cu genunchii îndoiți, și ne oprim în spatele liniei.', s: { obiecte: ECHIL } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu schimb picioarele?' },
  { c: 'B', poza: 'arata', t: 'Atunci fie calci linia, fie te oprești brusc și frânezi aruncarea. Schimbarea picioarelor te lasă să arunci cu toată forța și să rămâi totuși în spatele liniei.', s: { obiecte: lum(ECHIL, 'r3') } },
  { c: 'B', q: { text: 'Care este ultima fază a aruncării?', var: ['restabilirea echilibrului', 'priza', 'poziția de aruncare'], corect: 'restabilirea echilibrului', bine: 'Corect! Ne oprim în echilibru, în spatele liniei.', rau: 'Ordinea este: priza, poziția de aruncare, efortul final și, la urmă, restabilirea echilibrului.' }, s: { obiecte: FAZE } },

  // Măsurarea aruncării
  { cap: 5, c: 'B', poza: 'arata', t: 'Aruncarea se măsoară de la linia de aruncare până la locul unde mingea atinge prima dată solul. Ce se rostogolește după aceea nu se pune. Dacă depășim linia, aruncarea nu se măsoară.', s: { obiecte: MASURA } },
  { c: 'B', poza: 'arata', t: 'La ora de sport, aruncarea mingii de oină de pe loc este și o probă de verificare. Avem câteva încercări și se trece cea mai bună dintre ele.', s: { obiecte: lum(MASURA, 'inc') } },
  { c: 'B', q: { text: 'Mingea atinge solul, apoi se mai rostogolește. Până unde se măsoară?', var: ['până la prima atingere a solului', 'până unde se oprește', 'până la colegul care o prinde'], corect: 'până la prima atingere a solului', bine: 'Corect! Rostogolirea de după nu se pune.', rau: 'Se măsoară până unde mingea atinge prima dată solul. Rostogolirea de după nu contează.' }, s: { obiecte: MASURA } },
  { c: 'B', poza: 'arata', t: 'Rezultatul îl notezi în jurnalul tău de educație fizică. Îl compari cu rezultatele tale de mai înainte, nu cu ale colegilor. Fiecare crește în ritmul lui.', s: { obiecte: JURNAL } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, fără minge, pe loc, cu loc liber în jur: priza în aer, poziția lateral, brațul înapoi. Împinge din piciorul din spate, întoarce pieptul, trece brațul pe deasupra umărului și schimbă picioarele.', s: { obiecte: FAZE } },
  { c: 'C', poza: 'gandeste', t: 'Am încercat! Am stat cu fața înainte și am pornit repede, din cot.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Întoarce-te lateral, ca trunchiul să se poată răsuci. Și nu porni din cot: brațul vine ultimul, după ce au împins picioarele și s-a întors pieptul.', s: { obiecte: lum(EFORT, ['l1', 'l2']) } },
  { c: 'B', q: { text: 'Mingea ta urcă foarte sus și cade aproape. Ce schimbi?', var: ['o trimit mai înainte, oblic', 'o arunc și mai sus', 'o țin în palmă'], corect: 'o trimit mai înainte, oblic', bine: 'Bravo! Traiectoria oblică e cea bună.', rau: 'Mingea aruncată prea sus cade aproape. O trimitem oblic, în sus și înainte.' }, s: { obiecte: OBLIC } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Capcanele de la început: mingea ținută în palmă, corpul cu fața spre direcție și piciorul de aceeași parte cu brațul în față.', s: { obiecte: lum(GRES, ['x1', 'x2', 'x3']) } },
  { c: 'B', poza: 'arata', t: 'Capcanele de la efortul final: aruncăm doar din braț, ducem brațul pe lângă umăr, prin lateral, sau împingem mingea de la umăr, ca pe o greutate. Ultimele două forțează cotul și umărul. Și, mereu, nu călcăm linia și nu aruncăm fără semnal.', s: { obiecte: lum(GRES, ['x4', 'x5', 'x6', 'x7']) } },
  { c: 'B', q: { text: 'Matei aruncă doar din braț, cu picioarele nemișcate. Ce îi spui?', var: ['să împingă din picioare și să întoarcă pieptul', 'să arunce și mai tare din braț', 'să țină mingea în palmă'], corect: 'să împingă din picioare și să întoarcă pieptul', bine: 'Corect! Tot corpul lucrează, de jos în sus.', rau: 'Forța vine de la picioare și din trunchi. Brațul doar încheie mișcarea.' } },
  { c: 'B', q: { text: 'Ce greșeală forțează cotul și umărul?', var: ['brațul dus prin lateral, pe lângă umăr', 'priza cu degetele', 'privirea înainte'], corect: 'brațul dus prin lateral, pe lângă umăr', bine: 'Bravo! Brațul trece pe deasupra umărului.', rau: 'Priza cu degetele și privirea înainte sunt corecte. Brațul dus prin lateral forțează cotul și umărul.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'La jocul de oină, mingea trebuie pasată repede și departe între coechipieri. O aruncare lungă și precisă ajută toată echipa.', s: { obiecte: [{ k: 'teren', e: '🏟️', l: 'jocul de oină', m: 110, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'În afara orei poți face imitația, fără minge. Cu o minge moale poți arunca în curte sau în parc, doar cu un adult lângă tine, departe de geamuri, de mașini și de oameni.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Unde e potrivit să exersezi aruncarea cu o minge moale?', var: ['în parc, cu un adult, departe de oameni', 'în casă, spre fereastră', 'pe trotuar, spre trecători'], corect: 'în parc, cu un adult, departe de oameni', bine: 'Bravo! Loc liber și un adult lângă tine.', rau: 'Aruncăm doar unde e loc liber, departe de geamuri, de mașini și de oameni, cu un adult lângă noi.' }, s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'După mai multe aruncări te doare umărul. Ce faci?', var: ['mă opresc și spun profesorului', 'mai arunc de câteva ori', 'arunc cu mâna cealaltă, fără să spun'], corect: 'mă opresc și spun profesorului', bine: 'Corect! Durerea e un semnal: ne oprim și spunem.', rau: 'Când ceva doare, ne oprim și îi spunem profesorului. Nu continuăm.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Arunc doar la semnal; în sectorul de aruncare nu stă nimeni.', 'Fazele: priza, poziția de aruncare, efortul final, restabilirea echilibrului.', 'Priza: cu degetele; degetul mare și cel mic pe laterale.', 'Poziția: lateral, piciorul opus brațului în față, greutatea în spate.', 'Efortul final: picioare, trunchi, braț, degete, ca un bici.', 'Mingea pleacă oblic, brațul pe deasupra umărului.', 'Schimb picioarele și nu calc linia; măsor la prima atingere.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['priza: felul în care țin mingea', 'efortul final: aruncarea propriu-zisă', 'restabilirea echilibrului: mă opresc după aruncare', 'sectorul de aruncare: locul unde cad mingile', 'traiectoria: drumul mingii prin aer'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Aruncăm doar la semnalul profesorului, toți de pe aceeași linie; în sectorul de aruncare nu stă nimeni.',
    'Aruncarea de pe loc are patru faze: priza, poziția de aruncare, efortul final și restabilirea echilibrului.',
    'Priza: mingea se ține cu degetele, nu în palmă; degetul mare și cel mic pe laterale, celelalte trei în spate.',
    'Poziția de aruncare: lateral, piciorul opus brațului în față, greutatea pe piciorul din spate, brațul întins înapoi.',
    'Efortul final pornește de la picioare: trunchiul se întoarce, apoi brațul trece pe deasupra umărului, ca un bici.',
    'Mingea pleacă oblic, în sus și înainte. După aruncare schimbăm picioarele, ca să nu călcăm linia.',
    'Se măsoară de la linie până la locul unde mingea atinge prima dată solul.',
  ],
  cuvinte: [
    { cuvant: 'priza', sens: 'felul în care ținem mingea' },
    { cuvant: 'efortul final', sens: 'aruncarea propriu-zisă, de la picioare până la degete' },
    { cuvant: 'restabilirea echilibrului', sens: 'oprirea în echilibru după aruncare, prin schimbarea picioarelor' },
    { cuvant: 'sectorul de aruncare', sens: 'locul în care cad mingile' },
    { cuvant: 'traiectorie', sens: 'drumul mingii prin aer' },
  ],
  intrebari: [
    { q: 'Care sunt fazele aruncării mingii de oină de pe loc?', r: 'Priza, poziția de aruncare, efortul final, restabilirea echilibrului.' },
    { q: 'Arunci cu dreapta. Ce picior e în față?', r: 'Stângul (piciorul opus brațului care aruncă).' },
    { q: 'Până unde se măsoară aruncarea?', r: 'Până la locul unde mingea atinge prima dată solul.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fazele aruncării: priza (cu degetele), poziția de aruncare (lateral, piciorul opus brațului în față), efortul final (de la picioare spre degete) și restabilirea echilibrului (schimb picioarele, nu calc linia).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Oina este sportul național al...', null, 'românilor', ['englezilor', 'japonezilor'], 'Oina este sportul național al românilor.'),
    e('Prima fază a aruncării este...', null, 'priza', ['efortul final', 'măsurarea'], 'Întâi apucăm mingea: priza.'),
    e('Mingea de oină o ținem...', null, 'cu degetele', ['lipită de palmă', 'cu pumnul strâns'], 'Degetele țin mingea, palma nu o atinge.'),
    e('Aruncăm doar...', null, 'la semnalul profesorului', ['când vrem', 'spre colegi'], 'Aruncăm la semnal, de pe aceeași linie.'),
    // mediu
    e('Arunci cu mâna stângă. Piciorul din față este...', null, 'dreptul', ['stângul', 'oricare'], 'Piciorul din față e opus brațului care aruncă.'),
    e('Locul în care cad mingile se numește...', null, 'sectorul de aruncare', ['groapa cu nisip', 'linia de start'], 'În sectorul de aruncare nu stă nimeni cât se aruncă.'),
    e('Drumul mingii prin aer se numește...', null, 'traiectorie', ['priză', 'sector'], 'Traiectoria bună este oblică.'),
    e('Efortul final se termină cu...', null, 'palma și degetele', ['picioarele', 'genunchii'], 'De jos în sus: picioare, trunchi, braț, degete.'),
    e('După aruncare, ca să nu calci linia...', null, 'schimbi picioarele', ['faci un pas mare înainte', 'sari peste linie'], 'Aceasta este restabilirea echilibrului.'),
    e('Aruncarea se măsoară până la...', null, 'prima atingere a solului', ['locul unde se oprește mingea', 'colegul care o prinde'], 'Contează prima atingere a solului.'),
    // de gândire
    e('Ana aruncă doar din braț, cu picioarele nemișcate. Ce se întâmplă?', null, 'mingea cade aproape', ['mingea zboară mai departe', 'nu contează'], 'Forța vine de la picioare și din trunchi, iar brațul încheie mișcarea.'),
    e('De ce stăm lateral la aruncare?', null, 'ca trunchiul să se întoarcă și să dea forță', ['ca să nu vedem ținta', 'ca să ne odihnim'], 'Întoarcerea trunchiului adaugă forță aruncării.'),
    e('Ai aruncat cel mai departe, dar ai călcat linia. Ce se întâmplă?', null, 'aruncarea nu se măsoară', ['se măsoară dublu', 'primești un punct în plus'], 'Aruncarea cu linia depășită nu se măsoară.'),
    e('Colegul aleargă după minge cât alții încă aruncă. Ce îi spui?', null, 'să aștepte semnalul', ['să fugă mai repede', 'nimic'], 'În sectorul de aruncare intrăm doar la semnal.'),
  ];
}
