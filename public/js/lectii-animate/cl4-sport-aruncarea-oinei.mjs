// Educație fizică, clasa a IV-a: aruncarea mingii de oină de pe loc, la distanță. Școala aruncării (încălzirea,
// imitația, aruncări la perete și la țintă, cu ambele mâini, peste sfoara întinsă sus); cele patru faze ale aruncării
// (priza, poziția de aruncare, efortul final, restabilirea echilibrului); măsurarea de la linie și regulile de
// siguranță; greșeala „doar din braț”. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-aruncarea-oinei', titlu: 'Aruncarea mingii de oină: fazele aruncării', icon: '⚾', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-aruncarea-oinei'] };
export const CAPITOLE = ['Pornim', 'Școala aruncării', 'Fazele aruncării', 'Măsurăm aruncarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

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
const POZ = coloanaCuv([['z1', 'stau lateral față de direcția aruncării'], ['z2', 'în față: piciorul opus brațului'], ['z3', 'greutatea pe piciorul din spate'], ['z4', 'brațul cu mingea: întins înapoi']], 70, { m: 21, bg: '#bbf7d0' }, 68);
const EFORT = coloanaCuv([['e1', '1. piciorul din spate împinge'], ['e2', '2. bazinul și pieptul se întorc'], ['e3', '3. corpul se încordează ca un arc'], ['e4', '4. cotul conduce, brațul pe deasupra umărului'], ['e5', '5. mingea pleacă oblic, în sus și înainte']], 60, { m: 21, bg: '#fde68a' }, 64);
const MASURA = [
  et('lin', 'linia de aruncare', 110, 170, '#ffffff', 19),
  { k: 'oina', e: '⚾', l: 'prima atingere a solului', cls: 'ingust', m: 56, x: 500, y: 170 },
  et('sag', '⟵ se măsoară de aici până aici ⟶', 312, 270, '#fef9c3', 19),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai aruncat mingea de oină de pe loc: ai ținut-o cu degetele, ai stat lateral și ai trecut brațul pe deasupra umărului. Azi învățăm aruncarea pe faze, ca mingea să zboare cât mai departe.', s: { obiecte: [{ k: 'd', e: '⚾', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Aruncăm doar pe terenul de sport, la semnalul profesorului. Toți aruncătorii stau pe aceeași linie, iar în fața lor, unde cad mingile, nu stă nimeni.', s: { obiecte: SIGUR } },
  { c: 'C', poza: 'gandeste', t: 'Și cum strângem mingile?' },
  { c: 'B', poza: 'arata', t: 'Tot la semnal, toți odată, după ce a aruncat toată grupa. Mingile le aducem în mână. Nu le aruncăm înapoi spre colegi.', s: { obiecte: lum(SIGUR, 'g4') } },

  { cap: 1, c: 'B', poza: 'arata', t: 'Școala aruncării înseamnă exercițiile care ne pregătesc. Întâi încălzim umerii, coatele și încheieturile mâinilor. Apoi imităm aruncarea fără minge, aruncăm mingi mici la perete și la țintă, cu o mână și apoi cu cealaltă.', s: { obiecte: lum(SCOALA, ['s1', 's2', 's3', 's4']) } },
  { c: 'B', poza: 'arata', t: 'Un exercițiu bun este aruncarea peste o sfoară întinsă sus, în fața noastră. Așa învățăm ca mingea să plece oblic, în sus și înainte, nu drept în pământ.', s: { obiecte: lum(SCOALA, 's5') } },
  { c: 'B', q: { text: 'De ce încălzim umerii înainte de aruncare?', var: ['ca să fie pregătiți pentru efort', 'ca să obosească mai repede', 'nu trebuie încălziți'], corect: 'ca să fie pregătiți pentru efort', bine: 'Corect! Umărul lucrează mult la aruncare, iar încălzirea îl pregătește.', rau: 'Umerii, coatele și încheieturile lucrează mult la aruncare. Îi încălzim ca să fie pregătiți pentru efort.' }, s: { obiecte: SCOALA } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Aruncarea de pe loc are patru faze: priza, poziția de aruncare, efortul final și restabilirea echilibrului.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Priza este felul în care ținem mingea. O ținem cu degetele, nu în palmă. Degetul mare și cel mic stau pe laterale, iar celelalte trei degete, în spatele mingii.', s: { obiecte: PRIZA } },
  { c: 'B', poza: 'arata', t: 'Poziția de aruncare: stăm lateral față de direcția aruncării, cu piciorul opus brațului de aruncare în față. Greutatea stă pe piciorul din spate, ușor îndoit, iar brațul cu mingea este întins înapoi.', s: { obiecte: POZ } },
  { c: 'C', poza: 'gandeste', t: 'Eu arunc cu dreapta. Ce picior pun în față?' },
  { c: 'B', poza: 'arata', t: 'Piciorul stâng. Mâna care aruncă și piciorul din față sunt din părți diferite, ca la mers, când brațul drept merge odată cu piciorul stâng.', s: { obiecte: lum(POZ, 'z2') } },
  { c: 'B', q: { text: 'Arunci cu mâna stângă. Ce picior stă în față?', var: ['dreptul', 'stângul', 'amândouă, lipite'], corect: 'dreptul', bine: 'Bravo! Piciorul din față e opus brațului care aruncă.', rau: 'Piciorul din față este opus brațului care aruncă. Dacă arunci cu stânga, în față stă dreptul.' }, s: { obiecte: lum(POZ, 'z2') } },
  { c: 'B', poza: 'arata', t: 'Efortul final pornește de jos. Piciorul din spate împinge, bazinul și pieptul se întorc spre direcția aruncării, iar corpul se încordează ca un arc. Abia la urmă vine brațul: cotul conduce, brațul trece pe deasupra umărului și azvârle mingea, ca un bici.', s: { obiecte: lum(EFORT, ['e1', 'e2', 'e3', 'e4']) } },
  { c: 'B', poza: 'arata', t: 'Mingea pleacă oblic, în sus și înainte. În acest timp, greutatea trece de pe piciorul din spate pe piciorul din față.', s: { obiecte: lum(EFORT, 'e5') } },
  { c: 'B', q: { text: 'De unde pornește efortul final?', var: ['de la picioare', 'doar din braț', 'din cap'], corect: 'de la picioare', bine: 'Corect! Picioarele împing, trunchiul se întoarce, iar brațul încheie mișcarea.', rau: 'Efortul final pornește de jos, de la picioare. Brațul vine abia la urmă.' }, s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Restabilirea echilibrului: după ce pleacă mingea, corpul merge mai departe, înainte. Ca să nu călcăm linia, schimbăm picioarele: piciorul din spate trece în față, iar noi ne oprim, cu genunchii ușor îndoiți.', s: { obiecte: lum(FAZE, 'f4') } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Aruncarea se măsoară de la linia de aruncare până la locul unde mingea atinge prima dată solul. Dacă depășim linia, aruncarea nu se măsoară.', s: { obiecte: MASURA } },
  { c: 'B', q: { text: 'Ai aruncat departe, dar ai călcat peste linie. Ce se întâmplă?', var: ['aruncarea nu se măsoară', 'se măsoară dublu', 'primesc un punct în plus'], corect: 'aruncarea nu se măsoară', bine: 'Corect! De aceea ne oprim, cu schimbarea picioarelor, înainte de linie.', rau: 'Aruncarea în care depășim linia nu se măsoară. Schimbarea picioarelor ne ajută să ne oprim la timp.' }, s: { obiecte: MASURA } },
  { c: 'B', poza: 'arata', t: 'Cea mai des întâlnită greșeală: aruncăm doar din braț, cu picioarele nemișcate. Mingea cade aproape, iar umărul obosește. Forța vine din picioare și din trunchi, iar brațul doar încheie mișcarea.', s: { obiecte: [{ k: 'gr', e: '💪', l: 'nu doar din braț', tai: true, m: 110, x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'Ai aruncat tare, doar din braț, și mingea a căzut aproape. Ce ți-a lipsit?', var: ['împingerea picioarelor și întoarcerea trunchiului', 'o minge mai mare', 'o alergare lungă'], corect: 'împingerea picioarelor și întoarcerea trunchiului', bine: 'Exact! Tot corpul lucrează la aruncare, de jos în sus.', rau: 'Mingea zboară departe când lucrează tot corpul: picioarele împing, trunchiul se întoarce, apoi brațul azvârle.' } },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele patru faze ale aruncării mingii de oină.', s: { obiecte: [], card: { titlu: '⭐ Aruncarea mingii de oină', randuri: ['Priza: cu degetele, nu în palmă', 'Poziția: lateral, piciorul opus brațului în față', 'Efortul final: de la picioare spre braț', 'Brațul pe deasupra umărului; mingea pleacă oblic', 'Schimb picioarele și nu calc linia'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fazele aruncării: priza (cu degetele), poziția de aruncare (lateral, piciorul opus brațului în față), efortul final (de la picioare spre braț) și restabilirea echilibrului (schimb picioarele, nu calc linia).') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Prima fază a aruncării este...', null, 'priza', ['efortul final', 'măsurarea'], 'Întâi apucăm mingea: priza.'),
    e('Mingea de oină o ținem...', null, 'cu degetele', ['lipită de palmă', 'cu pumnul strâns'], 'Degetele țin mingea, palma nu o atinge.'),
    e('Arunci cu mâna dreaptă. Piciorul din față este...', null, 'stângul', ['dreptul', 'oricare'], 'Piciorul din față e opus brațului care aruncă.'),
    e('Efortul final pornește de la...', null, 'picioare', ['încheietura mâinii', 'cap'], 'Picioarele împing primele, brațul vine la urmă.'),
    e('La aruncarea mingii de oină, brațul trece...', null, 'pe deasupra umărului', ['pe lângă șold', 'prin fața pieptului'], 'Este o aruncare azvârlită, pe deasupra umărului.'),
    e('Mingea trebuie să plece...', null, 'oblic, în sus și înainte', ['drept în pământ', 'drept în sus'], 'Exersăm aruncând peste o sfoară întinsă sus.'),
    e('Aruncarea se măsoară până unde mingea...', null, 'atinge prima dată solul', ['se oprește din rostogolit', 'este prinsă'], 'Contează prima atingere a solului.'),
    e('După aruncare, ca să nu calci linia...', null, 'schimbi picioarele și te oprești', ['faci un pas mare înainte', 'sari peste linie'], 'Aceasta este restabilirea echilibrului.'),
  ];
}
