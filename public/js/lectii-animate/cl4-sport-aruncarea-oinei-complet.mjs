// Educație fizică, clasa a IV-a (varianta Aprofundată): aruncarea mingii de oină de pe loc, la distanță. Ce știm de la
// clasa a III-a; siguranța (linia, semnalul, sectorul liber, strânsul mingilor); școala aruncării (încălzirea,
// imitația, aruncări la perete, la țintă, cu ambele mâini, peste sfoara întinsă sus); cele patru faze: priza,
// poziția de aruncare, efortul final (lanțul de la picioare la degete, arcul, biciuirea, plecarea oblică),
// restabilirea echilibrului; exersăm imitația, cu corecturi; capcanele; aplicăm: proba la clasă, măsurarea, jurnalul,
// oina ca joc și aruncările sigure în afara orei. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-aruncarea-oinei-complet', baza: 'cl4-sport-aruncarea-oinei', titlu: 'Aruncarea mingii de oină: fazele aruncării', icon: '⚾', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-aruncarea-oinei'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const STIUT = coloanaCuv([['k1', 'oina: sportul național al românilor'], ['k2', 'țin mingea cu degetele'], ['k3', 'stau lateral, brațul întins înapoi'], ['k4', 'brațul trece pe deasupra umărului'], ['k5', 'nu calc linia de aruncare']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const SIGUR = [
  { k: 'g1', e: '🧍', l: 'toți pe aceeași linie', cls: 'ingust', m: 80, x: 130, y: 120 },
  { k: 'g2', e: '🚩', l: 'arunc la semnal', m: 80, x: 312, y: 120 },
  { k: 'g3', e: '🚫', l: 'nimeni în față', m: 80, x: 494, y: 120 },
  et('g4', 'strângem mingile toți odată, la semnal', 312, 290, '#fecdd3', 21),
];
const SCOALA = coloanaCuv([['s1', '🔄 încălzesc umerii, coatele, încheieturile'], ['s2', '🙋 imit aruncarea, fără minge'], ['s3', '🎯 arunc la perete și la țintă'], ['s4', '✋ cu o mână, apoi cu cealaltă'], ['s5', '〰️ arunc peste o sfoară întinsă sus']], 60, { m: 21, bg: '#bfdbfe' }, 64);
const FAZE = coloanaCuv([['f1', '1. Priza'], ['f2', '2. Poziția de aruncare'], ['f3', '3. Efortul final'], ['f4', '4. Restabilirea echilibrului']], 70, { m: 23, bg: '#fde68a' }, 68);
const PRIZA = [
  { k: 'oina', e: '⚾', l: 'mingea de oină', m: 100, x: 160, y: 150 },
  et('p1', 'o țin cu degetele, nu în palmă', 430, 90, '#bbf7d0', 20),
  et('p2', 'degetul mare și cel mic: pe laterale', 430, 165, '#bbf7d0', 19),
  et('p3', 'celelalte trei: în spatele mingii', 430, 240, '#bbf7d0', 19),
];
const POZ = coloanaCuv([['z1', 'lateral: umărul opus spre direcție'], ['z2', 'în față: piciorul opus brațului'], ['z3', 'greutatea pe piciorul din spate, îndoit'], ['z4', 'brațul cu mingea: întins înapoi'], ['z5', 'privirea: înainte, spre unde arunc']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const LANT = rand([['l1', '🦵', 'picioarele'], ['l2', '🔄', 'bazinul, trunchiul'], ['l3', '💪', 'umărul, cotul'], ['l4', '✋', 'palma, degetele']], 120, { m: 70, cls: 'ingust' });
const EFORT = [...LANT, et('l5', 'de jos în sus, una după alta, ca un bici', 312, 270, '#fde68a', 21)];
const OBLIC = [
  { k: 'o1', e: '⬇️', l: 'prea jos: cade aproape', cls: 'ingust', m: 64, x: 130, y: 130 },
  { k: 'o2', e: '↗️', l: 'oblic: zboară departe', cls: 'ingust', m: 64, x: 312, y: 130 },
  { k: 'o3', e: '⬆️', l: 'prea sus: urcă și cade', cls: 'ingust', m: 64, x: 494, y: 130 },
  et('o4', 'sfoara întinsă sus ne arată drumul', 312, 290, '#fef9c3', 21),
];
const ECHIL = [
  { k: 'r1', e: '🔁', l: 'schimb picioarele', m: 90, x: 200, y: 130 },
  { k: 'r2', e: '🛑', l: 'mă opresc la linie', m: 90, x: 424, y: 130 },
  et('r3', 'piciorul din spate trece în față', 312, 280, '#bbf7d0', 21),
];
const GRES = coloanaCuv([['x1', '✖ mingea în palmă'], ['x2', '✖ stau cu fața spre direcție'], ['x3', '✖ în față, piciorul de aceeași parte'], ['x4', '✖ arunc doar din braț'], ['x5', '✖ brațul pe lângă umăr, prin lateral'], ['x6', '✖ împing mingea de la umăr'], ['x7', '✖ calc linia sau arunc fără semnal']], 40, { m: 20, bg: '#fecdd3' }, 50);
const MASURA = [
  et('lin', 'linia de aruncare', 110, 150, '#ffffff', 19),
  { k: 'oina', e: '⚾', l: 'prima atingere a solului', cls: 'ingust', m: 56, x: 500, y: 150 },
  et('sag', '⟵ se măsoară de aici până aici ⟶', 312, 250, '#fef9c3', 19),
  et('inc', 'câteva încercări; se trece cea mai bună', 312, 320, '#bbf7d0', 19),
];
const ACASA = [
  { k: 'a1', e: '🙋', l: 'imitația, fără minge', m: 80, x: 160, y: 120 },
  { k: 'a2', e: '🟡', l: 'minge moale, cu un adult', cls: 'ingust', m: 80, x: 464, y: 120 },
  et('a3', 'departe de geamuri, mașini și oameni', 312, 280, '#fecdd3', 21),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg aruncarea mingii de oină de pe loc, la distanță. O împărțim în faze, ca să știi ce face fiecare parte a corpului și când.', s: { obiecte: [{ k: 'd', e: '⚾', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ce știm deja? Oina este sportul național al românilor. Mingea o ținem cu degetele, stăm lateral, cu brațul întins înapoi, iar brațul trece pe deasupra umărului. Și nu călcăm linia.', s: { obiecte: STIUT } },
  { c: 'B', poza: 'arata', t: 'Regulile de siguranță: aruncăm doar la semnalul profesorului, toți de pe aceeași linie. În fața noastră, în locul unde cad mingile, nu stă nimeni. Locul acesta se numește sectorul de aruncare.', s: { obiecte: SIGUR } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă mingea mea a căzut aproape? Pot să fug repede după ea?' },
  { c: 'B', poza: 'arata', t: 'Nu. Aștepți până aruncă toată grupa. La semnal, mergem toți odată și aducem mingile în mână, fără să le aruncăm înapoi spre colegi.', s: { obiecte: lum(SIGUR, 'g4') } },
  { c: 'B', q: { text: 'Colegul tău a aruncat, dar alții încă aruncă. Când mergi după mingea ta?', var: ['la semnal, cu toată grupa', 'imediat, în fugă', 'când vreau eu'], corect: 'la semnal, cu toată grupa', bine: 'Corect! Nimeni nu intră în sectorul de aruncare cât timp se aruncă.', rau: 'În sectorul de aruncare intrăm doar la semnal, toți odată, după ce a aruncat toată grupa.' }, s: { obiecte: SIGUR } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Școala aruncării înseamnă exercițiile care ne pregătesc. Încălzim umerii, coatele și încheieturile mâinilor. Imităm aruncarea fără minge, apoi aruncăm mingi mici la perete și la țintă, cu o mână și apoi cu cealaltă.', s: { obiecte: lum(SCOALA, ['s1', 's2', 's3', 's4']) } },
  { c: 'B', poza: 'arata', t: 'Aruncarea de pe loc are patru faze: priza, poziția de aruncare, efortul final și restabilirea echilibrului.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Priza: ținem mingea cu degetele, nu în palmă. Degetul mare și cel mic stau pe laterale, iar celelalte trei degete, în spatele mingii. Așa, la final, degetele o pot împinge.', s: { obiecte: PRIZA } },
  { c: 'B', q: { text: 'Ce degete stau în spatele mingii?', var: ['cele trei din mijloc', 'degetul mare și cel mic', 'niciunul'], corect: 'cele trei din mijloc', bine: 'Bravo! Degetul mare și cel mic o țin pe laterale.', rau: 'În spatele mingii stau cele trei degete din mijloc. Degetul mare și cel mic stau pe laterale.' }, s: { obiecte: PRIZA } },
  { c: 'B', poza: 'arata', t: 'Poziția de aruncare: stăm lateral, cu umărul opus brațului de aruncare spre direcția aruncării. Piciorul opus brațului e în față. Greutatea stă pe piciorul din spate, ușor îndoit, iar brațul cu mingea e întins înapoi. Privim înainte.', s: { obiecte: POZ } },
  { c: 'C', poza: 'gandeste', t: 'De ce trebuie să stau lateral? Cu fața înainte văd mai bine.' },
  { c: 'B', poza: 'arata', t: 'Pentru că din lateral corpul se poate întoarce în timpul aruncării. Întoarcerea adaugă forță. Cu fața înainte, ai doar forța brațului. Iar privirea o ții tot înainte, peste umăr.', s: { obiecte: lum(POZ, ['z1', 'z5']) } },
  { c: 'B', q: { text: 'Arunci cu mâna dreaptă. Ce picior stă în față?', var: ['stângul', 'dreptul', 'amândouă, lipite'], corect: 'stângul', bine: 'Corect! Piciorul din față e opus brațului care aruncă.', rau: 'Piciorul din față este opus brațului care aruncă. Dacă arunci cu dreapta, în față stă stângul.' }, s: { obiecte: lum(POZ, 'z2') } },
  { c: 'B', poza: 'arata', t: 'Efortul final este aruncarea propriu-zisă. Pornește de jos: piciorul din spate împinge, bazinul și trunchiul se întorc, apoi umărul, cotul, palma și, la urmă, degetele. Fiecare parte o pornește pe următoarea, ca un bici.', s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Pentru o clipă, corpul se încordează ca un arc întins. Cotul conduce, sus, iar brațul trece pe deasupra umărului. Greutatea trece de pe piciorul din spate pe cel din față.', s: { obiecte: lum(EFORT, ['l2', 'l3']) } },
  { c: 'B', poza: 'arata', t: 'Mingea trebuie să plece oblic, în sus și înainte. Prea jos, cade aproape. Prea sus, urcă mult și cade tot aproape. De aceea exersăm aruncând peste o sfoară întinsă sus.', s: { obiecte: OBLIC } },
  { c: 'B', q: { text: 'Ce parte a corpului lucrează ultima la efortul final?', var: ['palma și degetele', 'picioarele', 'bazinul'], corect: 'palma și degetele', bine: 'Bravo! Picioarele pornesc, degetele încheie.', rau: 'Efortul final merge de jos în sus: picioarele, trunchiul, brațul și, ultimele, palma și degetele.' }, s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Restabilirea echilibrului: după aruncare, corpul merge înainte. Ca să nu călcăm linia, schimbăm picioarele: piciorul din spate trece în față, iar noi ne oprim, cu genunchii ușor îndoiți.', s: { obiecte: ECHIL } },
  { c: 'B', q: { text: 'De ce schimbăm picioarele după aruncare?', var: ['ca să nu călcăm linia', 'ca să aruncăm a doua oară', 'ca să ne încălzim'], corect: 'ca să nu călcăm linia', bine: 'Corect! Ne oprim în echilibru, în spatele liniei.', rau: 'Corpul continuă să meargă înainte. Schimbarea picioarelor ne oprește înainte de linie.' }, s: { obiecte: ECHIL } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Ridică-te și încearcă, fără minge, pe loc, cu loc liber în jur: priza în aer, poziția lateral, piciorul opus în față, brațul înapoi. Apoi împinge din piciorul din spate, întoarce pieptul și trece brațul pe deasupra umărului. La final, schimbă picioarele.', s: { obiecte: FAZE } },
  { c: 'C', poza: 'gandeste', t: 'Am încercat! Am stat cu fața înainte și am aruncat repede, din cot.' },
  { c: 'B', poza: 'arata', t: 'Două corecturi. Întoarce-te lateral, ca trunchiul să se poată răsuci. Și nu porni din cot: brațul vine ultimul, după ce au împins picioarele și s-a întors pieptul.', s: { obiecte: lum(EFORT, ['l1', 'l2']) } },
  { c: 'C', poza: 'gandeste', t: 'Și mingea mea merge mereu foarte sus și cade aproape.' },
  { c: 'B', poza: 'arata', t: 'O lași să plece prea devreme, când mâna e încă în spate. Las-o să plece puțin mai târziu, când mâna a trecut de umăr, spre înainte. Sfoara întinsă sus te ajută să găsești drumul oblic.', s: { obiecte: lum(OBLIC, ['o2', 'o4']) } },
  { c: 'B', q: { text: 'Mingea ta lovește pământul aproape de tine. Ce schimbi?', var: ['o arunc mai oblic, în sus și înainte', 'o arunc mai în jos', 'o țin în palmă'], corect: 'o arunc mai oblic, în sus și înainte', bine: 'Bravo! Drumul oblic o duce cel mai departe.', rau: 'Mingea care pleacă prea jos cade aproape. O trimitem oblic, în sus și înainte.' }, s: { obiecte: OBLIC } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Capcanele de la început: mingea ținută în palmă, corpul cu fața spre direcție și piciorul de aceeași parte cu brațul în față.', s: { obiecte: lum(GRES, ['x1', 'x2', 'x3']) } },
  { c: 'B', poza: 'arata', t: 'Capcanele de la efortul final: aruncăm doar din braț, ducem brațul pe lângă umăr, prin lateral, sau împingem mingea de la umăr, ca pe o greutate. Ultimele două pot suprasolicita cotul și umărul.', s: { obiecte: lum(GRES, ['x4', 'x5', 'x6']) } },
  { c: 'B', q: { text: 'Matei aruncă mingea de oină cu brațul pe lângă șold, prin lateral. Ce îi spui?', var: ['brațul trece pe deasupra umărului', 'e bine, aruncă mai tare', 'să arunce cu ochii închiși'], corect: 'brațul trece pe deasupra umărului', bine: 'Corect! Aruncarea azvârlită se face pe deasupra umărului.', rau: 'La aruncarea mingii de oină brațul trece pe deasupra umărului. Prin lateral, mingea zboară strâmb, iar cotul și umărul sunt forțate.' } },
  { c: 'B', poza: 'arata', t: 'Și capcanele de siguranță: călcăm linia sau aruncăm fără semnal. Prima strică aruncarea, a doua poate pune un coleg în pericol.', s: { obiecte: lum(GRES, 'x7') } },
  { c: 'B', q: { text: 'Ce greșeală face ca aruncarea să nu fie măsurată?', var: ['călcarea liniei', 'priza cu degetele', 'privirea înainte'], corect: 'călcarea liniei', bine: 'Bravo! Restabilirea echilibrului ne ține în spatele liniei.', rau: 'Aruncarea nu se măsoară dacă depășim linia. Priza cu degetele și privirea înainte sunt corecte.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'La ora de sport, aruncarea mingii de oină de pe loc este și o probă de verificare. Avem câteva încercări și se trece cea mai bună. Se măsoară de la linie până la prima atingere a solului.', s: { obiecte: MASURA } },
  { c: 'B', q: { text: 'Mingea atinge solul, apoi se mai rostogolește. Până unde se măsoară?', var: ['până la prima atingere a solului', 'până unde se oprește', 'până la colegul care o prinde'], corect: 'până la prima atingere a solului', bine: 'Corect! Rostogolirea de după nu se pune.', rau: 'Se măsoară până unde mingea atinge prima dată solul. Rostogolirea de după nu contează.' }, s: { obiecte: MASURA } },
  { c: 'B', poza: 'arata', t: 'Rezultatul îl poți nota în jurnalul tău de educație fizică. Îl compari cu rezultatele tale de mai înainte, nu cu ale colegilor. Așa vezi cum crești de la o lună la alta.' },
  { c: 'C', poza: 'bucuros', t: 'Și la jocul de oină îmi folosește?' },
  { c: 'B', poza: 'arata', t: 'Da. În oină, mingea trebuie pasată repede și departe între coechipieri. O aruncare lungă și precisă ajută toată echipa.' },
  { c: 'B', poza: 'arata', t: 'În afara orei poți face imitația, fără minge. Cu o minge moale poți arunca în curte sau în parc, doar cu un adult lângă tine, departe de geamuri, de mașini și de oameni.', s: { obiecte: ACASA } },
  { c: 'B', q: { text: 'Unde e potrivit să exersezi aruncarea cu o minge moale?', var: ['în parc, cu un adult, departe de oameni', 'în casă, spre fereastră', 'pe trotuar, spre trecători'], corect: 'în parc, cu un adult, departe de oameni', bine: 'Bravo! Loc liber și un adult lângă tine.', rau: 'Aruncăm doar unde e loc liber, departe de geamuri, de mașini și de oameni, cu un adult lângă noi.' }, s: { obiecte: ACASA } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte fazele aruncării și regulile de siguranță.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea mingii de oină', randuri: ['Priza: cu degetele, nu în palmă', 'Poziția: lateral, piciorul opus brațului în față', 'Efortul final: picioare, trunchi, braț, degete', 'Brațul pe deasupra umărului; mingea pleacă oblic', 'Schimb picioarele, nu calc linia', 'Arunc și strâng mingile doar la semnal'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fazele aruncării: priza (cu degetele), poziția de aruncare (lateral, piciorul opus brațului în față), efortul final (de la picioare spre degete) și restabilirea echilibrului (schimb picioarele, nu calc linia).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Oina este sportul național al...', null, 'românilor', ['englezilor', 'japonezilor'], 'Oina este sportul național al românilor.'),
    b('Felul în care ținem mingea se numește...', null, 'priză', ['elan', 'bătaie'], 'Priza este prima fază a aruncării.'),
    b('Aruncăm mingea de oină doar...', null, 'la semnalul profesorului', ['când vrem', 'spre colegi'], 'Aruncăm la semnal, de pe aceeași linie.'),
    // mediu
    e('Arunci cu mâna stângă. Piciorul din față este...', null, 'dreptul', ['stângul', 'oricare'], 'Piciorul din față e opus brațului care aruncă.'),
    e('În poziția de aruncare, greutatea stă pe piciorul...', null, 'din spate', ['din față', 'de sprijin, întins'], 'Greutatea trece abia la efortul final pe piciorul din față.'),
    e('Locul unde cad mingile se numește...', null, 'sectorul de aruncare', ['groapa cu nisip', 'linia de start'], 'În sectorul de aruncare nu stă nimeni cât se aruncă.'),
    e('Efortul final se termină cu...', null, 'palma și degetele', ['picioarele', 'genunchii'], 'De jos în sus: picioare, trunchi, braț, degete.'),
    e('Aruncarea se măsoară până la...', null, 'prima atingere a solului', ['locul unde se oprește mingea', 'colegul care o prinde'], 'Contează prima atingere a solului.'),
    // de gândire
    e('Ana aruncă doar din braț, cu picioarele nemișcate. Ce se întâmplă?', null, 'mingea cade aproape', ['mingea zboară mai departe', 'nu se întâmplă nimic'], 'Forța vine de la picioare și din trunchi, iar brațul încheie mișcarea.'),
    e('Mingea ta urcă foarte sus și cade aproape. Ce schimbi?', null, 'o trimit mai înainte, oblic', ['o arunc și mai sus', 'o țin în palmă'], 'Mingea trebuie să plece oblic, în sus și înainte, nu drept în sus.'),
  ];
}
