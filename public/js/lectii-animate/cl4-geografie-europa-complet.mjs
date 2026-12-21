// Geografie, clasa a IV-a (varianta Completă): Europa – un continent al planetei, pe larg. Continentul (unul dintre cele 7;
// printre cele mai mici, dar cu mulți locuitori); limitele (Oceanul Arctic, Oceanul Atlantic, Marea Mediterană; la est
// Munții Ural, fluviul Ural, Marea Caspică – legătura cu Asia); mări (Marea Neagră, Marea Baltică, Marea Nordului),
// peninsule și insule; relieful (Alpii cu Mont Blanc, Pirineii, Carpații, Balcanii; Câmpia Europei de Est); fluviile
// (Volga, Dunărea – izvorăște în Germania, trece prin 10 țări și 4 capitale, se varsă în Marea Neagră; Rinul); clima (rece
// în nord, temperată la mijloc, caldă și uscată vara în sud); popoarele și familiile de limbi (latine, germanice, slave).
// Ce au în comun Europa și România. Exersăm: pe Dunăre, de la izvor la vărsare. Capcane: Europa nu e o țară, Europa nu e
// o insulă, Volga e mai lungă decât Dunărea. Aplicăm: legăturile mele cu Europa. Varianta De bază: cl4-geografie-europa.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-europa-complet', baza: 'cl4-geografie-europa', titlu: 'Europa – un continent al planetei', icon: '🌍', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-europa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });

const LIMITE = [
  et('eu', 'EUROPA', 312, 180, '#bbf7d0', 34),
  et('ln', '⬆ Oceanul Arctic', 312, 45, '#bfdbfe', 19), et('lv', 'Oceanul Atlantic ⬅', 95, 180, '#bfdbfe', 17),
  et('ls', '⬇ Marea Mediterană', 312, 315, '#bfdbfe', 19), et('le', '➡ Munții Ural, Marea Caspică', 500, 180, '#fed7aa', 15),
];
const MARI = [et('eu', 'EUROPA', 312, 180, '#bbf7d0', 34), et('m1', 'Marea Nordului', 150, 80, '#bfdbfe', 17), et('m2', 'Marea Baltică', 330, 80, '#bfdbfe', 17), et('m3', 'Marea Neagră', 480, 280, '#bfdbfe', 17), et('m4', 'insule: Marea Britanie, Islanda', 150, 280, '#fef3c7', 15)];
const PENINSULE = [
  et('eu', 'EUROPA', 312, 180, '#bbf7d0', 34), et('p1', 'Peninsula Scandinavă', 312, 70, '#fef3c7', 17),
  et('p2', 'Peninsula Iberică', 110, 280, '#fef3c7', 17), et('p3', 'Peninsula Italică', 312, 290, '#fef3c7', 17), et('p4', 'Peninsula Balcanică', 500, 280, '#fef3c7', 17),
];
const MUNTI = [ob('r1', '🏔️', 'Alpii: Mont Blanc', 100, 110, 62), ob('r2', '⛰️', 'Pirineii', 250, 110, 62), ob('r3', '⛰️', 'Carpații', 390, 110, 62), ob('r4', '⛰️', 'Balcanii', 530, 110, 62), ob('r5', '🌾', 'Câmpia Europei de Est: cea mai mare', 312, 260, 62)];
const FLUVII = [et('f1', 'Volga: cel mai lung fluviu al Europei', 312, 70, '#bfdbfe', 19), et('f2', 'Dunărea: al doilea, cam 2 850 km', 312, 130, '#bfdbfe', 19), et('f3', 'Rinul: drum important pentru vapoare', 312, 190, '#bfdbfe', 19)];
const CLIMA = [et('k1', '❄️ nord: rece, ierni lungi', 312, 70, '#e0f2fe', 21), et('k2', '🌳 mijloc: temperată, păduri', 312, 150, '#bbf7d0', 21), et('k3', '☀️ sud: veri calde și uscate, măslini', 312, 230, '#fef3c7', 21)];
const LIMBI = [et('l1', 'LATINE: româna, italiana, franceza, spaniola, portugheza', 312, 80, '#fde68a', 16), et('l2', 'GERMANICE: germana, engleza, suedeza', 312, 150, '#fef3c7', 16), et('l3', 'SLAVE: rusa, ucraineana, bulgara, sârba, poloneza', 312, 220, '#fef3c7', 16)];
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const RAUL = { k: 'raul', img: svg('<path d="M70 90 C130 100 160 110 190 112 S250 118 275 125 S330 150 360 172 S420 220 450 238 S520 268 560 282" fill="none" stroke="#3b82f6" stroke-width="9" stroke-linecap="round"/>', 624, 360), x: 312, y: 180, m: 624, h: 360 };
const DUNAREA = [
  RAUL, ob('d0', '⛲', 'izvorul: Germania', 70, 75, 44), et('d1', 'Viena', 190, 85, '#fef3c7', 17), et('d2', 'Bratislava', 230, 155, '#fef3c7', 17),
  et('d3', 'Budapesta', 415, 150, '#fef3c7', 17), et('d4', 'Belgrad', 500, 222, '#fef3c7', 17), ob('d5', '🌊', 'Delta, în România', 560, 290, 48),
];
const COMUN = [ob('c1', '⛰️', 'Carpații', 100, 120, 62), ob('c2', '🌊', 'Dunărea', 250, 120, 62), ob('c3', '⚓', 'Marea Neagră', 390, 120, 62), ob('c4', '🌤️', 'clima temperată', 530, 120, 62), et('c5', 'limba din latină · istoria · Uniunea Europeană', 312, 260, '#fef3c7', 18)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Pe mine, uscatul e împărțit în șapte bucăți mari, numite continente. Azi explorăm continentul nostru: Europa.', s: { obiecte: [ob('s1', '🌍', 'Europa', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Când vărul meu a plecat în Italia, a zis că pleacă „în Europa”. Dar noi nu suntem deja în Europa?' },
  { c: 'B', poza: 'arata', t: 'Ba da! România este în Europa, iar Italia la fel. Un continent este o întindere foarte mare de uscat, cu multe țări. Europa este printre cele mai mici continente, dar are foarte mulți locuitori.', s: { obiecte: [et('a1', '🏡 localitatea mea', 312, 70, '#bbf7d0', 20), et('a2', '🇷🇴 România', 312, 140, '#fde68a', 20), et('a3', '🌍 Europa, un continent', 312, 210, '#bfdbfe', 20), et('a4', '🌐 Terra, planeta', 312, 280, '#e9d5ff', 20)] } },
  { c: 'B', q: { text: 'Italia și România sunt:', var: ['două țări din Europa', 'două continente', 'două orașe'], corect: 'două țări din Europa', bine: 'Corect! Amândouă sunt țări pe continentul Europa.', rau: 'Europa este continentul, iar Italia și România sunt țări de pe el.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Limitele Europei: la nord, Oceanul Arctic, numit și Oceanul Înghețat. La vest, Oceanul Atlantic. La sud, Marea Mediterană. La est, Europa se continuă cu Asia: granița trece pe Munții Ural, pe fluviul Ural și pe Marea Caspică.', s: { obiecte: LIMITE } },
  { c: 'B', poza: 'arata', t: 'Europa are și mări mai mici: Marea Nordului, Marea Baltică și Marea Neagră, la care avem și noi ieșire. Are și insule mari, ca Marea Britanie și Islanda.', s: { obiecte: MARI } },
  { c: 'B', poza: 'arata', t: 'Țărmurile Europei sunt foarte crestate, cu multe peninsule. Peninsula Scandinavă este în nord. În sud sunt Peninsula Iberică, Peninsula Italică și Peninsula Balcanică, aflată chiar la sud de țara noastră.', s: { obiecte: PENINSULE } },
  { c: 'B', q: { text: 'Peninsula Italică seamănă, pe hartă, cu:', var: ['o cizmă', 'o minge', 'un pătrat'], corect: 'o cizmă', bine: 'Bravo! Italia are forma unei cizme, care pare că lovește o minge, insula Sicilia.', rau: 'Uită-te pe o hartă a Europei: Peninsula Italică are forma unei cizme.' } },
  { c: 'B', poza: 'arata', t: 'Relieful Europei este variat. Alpii sunt munți înalți, cu vârful Mont Blanc, acoperit de zăpadă tot anul. Mai sunt Pirineii, Carpații și Balcanii. Cea mai mare câmpie este Câmpia Europei de Est.', s: { obiecte: MUNTI } },
  { c: 'C', poza: 'gandeste', t: 'Deci și Carpații noștri sunt printre munții mari ai Europei!' },
  { c: 'B', poza: 'arata', t: 'Cel mai lung fluviu al Europei este Volga. Pe locul al doilea este Dunărea, de aproape două mii nouă sute de kilometri. Rinul este un fluviu pe care circulă foarte multe vapoare.', s: { obiecte: FLUVII } },
  { c: 'B', poza: 'arata', t: 'Clima se schimbă de la nord la sud. În nord e rece, cu ierni lungi. La mijloc este temperată, cu păduri întinse, ca la noi. În sud, lângă Marea Mediterană, verile sunt calde și uscate și cresc măslini și portocali.', s: { obiecte: CLIMA } },
  { c: 'B', q: { text: 'Unde cresc măslini și portocali, în Europa?', var: ['în sud, lângă Marea Mediterană', 'în nord, lângă Oceanul Arctic', 'pe vârful Alpilor'], corect: 'în sud, lângă Marea Mediterană', bine: 'Corect! În sud, verile sunt calde și uscate, potrivite pentru măslini și portocali.', rau: 'În nord și pe munți e prea frig. Măslinii și portocalii cresc în sud, lângă Marea Mediterană.' }, s: { obiecte: cu(CLIMA, 'k3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În Europa trăiesc multe popoare. Limbile lor formează familii. Româna face parte din familia limbilor latine, alături de italiană, franceză, spaniolă și portugheză. Germana și engleza sunt limbi germanice, iar rusa, bulgara și sârba sunt limbi slave.', s: { obiecte: LIMBI } },
  { c: 'B', q: { text: 'Din ce familie de limbi face parte limba română?', var: ['limbile latine', 'limbile slave', 'limbile germanice'], corect: 'limbile latine', bine: 'Bravo! Româna vine din latina vorbită de romani.', rau: 'Bulgara și sârba sunt slave, germana e germanică. Româna face parte din limbile latine.' }, s: { obiecte: cu(LIMBI, 'l1', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum călătorim pe Dunăre, de la izvor până la vărsare. Dunărea izvorăște din Germania, trece prin zece țări și prin patru capitale: Viena, Bratislava, Budapesta și Belgrad. La final intră în România și se varsă în Marea Neagră.', s: { obiecte: DUNAREA } },
  { c: 'C', poza: 'gandeste', t: 'Deci Dunărea începe în Germania și se termină la noi, în Deltă. Pe drum strânge apele din multe țări!' },
  { c: 'B', q: { text: 'Care dintre aceste capitale NU este pe Dunăre?', var: ['Sofia', 'Budapesta', 'Viena'], corect: 'Sofia', bine: 'Corect! Sofia, capitala Bulgariei, nu este pe Dunăre.', rau: 'Viena și Budapesta sunt pe Dunăre. Sofia, capitala Bulgariei, este departe de fluviu.' }, s: { obiecte: DUNAREA } },
  { c: 'B', q: { text: 'Unde se varsă Dunărea?', var: ['în Marea Neagră', 'în Marea Mediterană', 'în Oceanul Atlantic'], corect: 'în Marea Neagră', bine: 'Bravo! Dunărea se varsă în Marea Neagră, prin Delta Dunării, în România.', rau: 'Dunărea curge spre est și se varsă în Marea Neagră, prin Deltă.' }, s: { obiecte: cu(DUNAREA, 'd5', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: Europa nu este o țară. Când cineva spune „pleacă în Europa”, de fapt pleacă într-o altă țară europeană. România este și ea în Europa.', s: { obiecte: [et('x1', 'EUROPA: un continent', 312, 110, '#bbf7d0', 24), et('x2', 'România, Italia, Franța: țări din Europa', 312, 190, '#fef3c7', 20)] } },
  { c: 'C', poza: 'bucuros', t: 'Atunci vărul meu n-a plecat „în Europa”. A plecat din România în Italia, tot în Europa!' },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Europa nu este o insulă înconjurată de ape peste tot. La est, ea este legată de Asia, iar granița trece pe Munții Ural. Împreună, ele formează cea mai mare întindere de uscat de pe Pământ.', s: { obiecte: cu(LIMITE, 'le', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe unde se continuă Europa cu Asia?', var: ['pe la est, pe Munții Ural', 'pe la vest, prin Oceanul Atlantic', 'pe la sud, prin Marea Mediterană'], corect: 'pe la est, pe Munții Ural', bine: 'Corect! La est, Europa și Asia sunt pe același uscat, despărțite de Munții Ural.', rau: 'La vest și la sud sunt ape mari. Europa se continuă cu Asia pe la est, pe Munții Ural.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Dunărea este foarte cunoscută la noi, dar nu este cel mai lung fluviu al Europei. Cel mai lung este Volga. Dunărea este al doilea.', s: { obiecte: cu(FLUVII, ['f1', 'f2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce loc are Dunărea între fluviile Europei, după lungime?', var: ['al doilea', 'primul', 'al zecelea'], corect: 'al doilea', bine: 'Bravo! Volga e prima, Dunărea a doua.', rau: 'Cel mai lung fluviu este Volga. Dunărea este pe locul al doilea.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ce are România în comun cu restul Europei? Carpații continuă în alte țări, Dunărea leagă multe țări, Marea Neagră scaldă și alte țărmuri, iar clima e temperată, ca în cea mai mare parte a continentului.', s: { obiecte: cu(COMUN, ['c1', 'c2', 'c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Avem în comun și istoria, și o limbă care vine din latină, ca italiana sau spaniola. Iar România face parte, împreună cu multe țări europene, din Uniunea Europeană.', s: { obiecte: cu(COMUN, 'c5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am o mătușă în Spania. Când vorbește spaniola, înțeleg unele cuvinte, de exemplu „luna” și „sol”!' },
  { c: 'B', q: { text: 'Ce are România în comun cu alte țări europene?', var: ['Dunărea, Carpații și clima temperată', 'ghețarii veșnici și deșertul', 'oceanul de la vest'], corect: 'Dunărea, Carpații și clima temperată', bine: 'Corect! Le împărțim cu multe alte țări europene.', rau: 'România nu are deșert și nici țărm la ocean. Avem în comun Dunărea, Carpații și clima temperată.' } },
  { c: 'B', poza: 'arata', t: 'Acum gândește-te la legăturile tale cu Europa: ai rude sau prieteni în alte țări? Ce cuvinte știi într-o altă limbă europeană? Ce țară ai vrea să vizitezi și ce ai vrea să vezi acolo?' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Europa', randuri: ['Europa: un continent, cu multe țări și popoare.', 'Nord: Oceanul Arctic. Vest: Atlanticul. Sud: Marea Mediterană. Est: Munții Ural.', 'Alpii, Pirineii, Carpații, Balcanii; Câmpia Europei de Est.', 'Volga: cel mai lung fluviu. Dunărea: al doilea, se varsă în Marea Neagră.', 'Limbi: latine (ca româna), germanice, slave.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Nord: Oceanul Arctic. Vest: Oceanul Atlantic. Sud: Marea Mediterană. Est: Munții Ural.') => ({ q, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce ocean mărginește Europa la nord?', 'Oceanul Arctic', ['Oceanul Indian', 'Oceanul Pacific']),
    b('Câte continente are Terra?', '7', ['3', '12'], 'Pe Terra sunt șapte continente.'),
    b('În ce mare se varsă Dunărea?', 'Marea Neagră', ['Marea Baltică', 'Marea Nordului']),
    // mediu
    e('Ce munți se află în Europa, cu vârful Mont Blanc?', 'Alpii', ['Carpații', 'Munții Ural'], 'Mont Blanc este în Munții Alpi.'),
    e('Engleza și germana sunt limbi:', 'germanice', ['latine', 'slave'], 'Germana și engleza sunt limbi germanice.'),
    e('Care este cea mai mare câmpie a Europei?', 'Câmpia Europei de Est', ['Câmpia Română', 'Câmpia de Vest']),
    // de gândire
    e('Prin câte capitale trece Dunărea?', '4', ['2', '10'], 'Viena, Bratislava, Budapesta și Belgrad.'),
    e('Care propoziție este adevărată?', 'România este o țară din Europa.', ['Europa este o țară.', 'Dunărea este cel mai lung fluviu al Europei.'], 'Europa e un continent, iar Volga e mai lungă decât Dunărea.'),
    e('Unde este clima mai caldă vara și mai uscată?', 'în sudul Europei', ['în nordul Europei', 'pe Munții Alpi'], 'Lângă Marea Mediterană, verile sunt calde și uscate.'),
  ];
}
