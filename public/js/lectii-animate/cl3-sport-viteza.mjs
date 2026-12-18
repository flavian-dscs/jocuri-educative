// Educație fizică, clasa a III-a: Cele trei fețe ale vitezei: de reacție (semnalul, testul riglei), de execuție
// (o mișcare foarte iute) și de deplasare (alergarea pe distanțe scurte, cu pauze). Profesor: Iepu.
import { FINAL, rand, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-viteza', titlu: 'Viteza: de reacție, de execuție și de deplasare', icon: '⚡', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-viteza'] };
export const CAPITOLE = ['Pornim', 'Viteza de reacție', 'Viteza de execuție', 'Viteza de deplasare', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const FETE = randCuv([['f1', 'de reacție'], ['f2', 'de execuție'], ['f3', 'de deplasare']], 70, { m: 26, bg: '#fde68a' });
const SEMNALE = rand([['s1', '📣', 'auzit'], ['s2', '🚩', 'văzut'], ['s3', '🤚', 'simțit']], 200, { m: 80 });
const RIGLA = [{ k: 'rigla', e: '📏', m: 120, x: 200, y: 200 }, et('r1', 'adultul dă drumul riglei', 440, 130, '#bfdbfe', 20), et('r2', 'o prinzi între două degete', 440, 200, '#bfdbfe', 20), et('r3', 'numărul mai mic = mai repede', 440, 270, '#bbf7d0', 20)];
const ALERGARE = coloanaCuv([['a1', 'corpul ușor aplecat înainte'], ['a2', 'pe pingea, partea din față a tălpii'], ['a3', 'brațele îndoite, înainte și înapoi'], ['a4', 'privim spre linia de sosire']], 90, { m: 22, bg: '#bbf7d0' }, 72, 380);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, cel mai iute iepuraș! Știi deja să pornești la semnal. Azi aflăm că viteza are trei fețe și cum o antrenăm pe fiecare.', s: { obiecte: FETE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Viteza de reacție este timpul dintre semnal și prima ta mișcare. Semnalul poate fi auzit, ca fluierul, văzut, ca un steguleț ridicat, sau simțit, ca o atingere pe umăr.', s: { obiecte: [...cu(FETE, 'f1', { lumina: true }), ...SEMNALE] } },
  { c: 'B', poza: 'arata', t: 'Un test simplu pentru acasă: un adult ține o riglă lungă de capătul de sus. Tu ții degetul mare și arătătorul deschise lângă capătul de jos. Când adultul dă drumul riglei, fără să te anunțe, o prinzi cât poți de repede.', s: { obiecte: RIGLA.slice(0, 3) } },
  { c: 'C', poza: 'gandeste', t: 'Și cum știu cât de repede am reacționat?' },
  { c: 'B', poza: 'arata', t: 'Te uiți la numărul de pe riglă unde ai prins-o. Cu cât numărul e mai mic, cu atât ai reacționat mai repede. Încerci de mai multe ori și notezi cel mai bun rezultat.', s: { obiecte: RIGLA } },
  { c: 'B', q: { text: 'Ai prins rigla o dată la 12 cm și o dată la 8 cm. Când ai reacționat mai repede?', rostit: 'Ai prins rigla o dată la doisprezece centimetri și o dată la opt centimetri. Când ai reacționat mai repede?', var: ['la opt centimetri', 'la doisprezece centimetri'], corect: 'la opt centimetri', bine: 'Corect! Rigla a căzut mai puțin, deci ai prins-o mai repede.', rau: 'Numărul mai mic arată că rigla a căzut mai puțin. La opt centimetri ai reacționat mai repede.' }, s: { obiecte: RIGLA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Viteza de execuție înseamnă să faci o singură mișcare foarte repede: o bătaie din palme, o lovitură în minge, un pas. Contează cât de iute e mișcarea, nu cât drum parcurgi.', s: { obiecte: [...cu(FETE, 'f2', { lumina: true }), ...rand([['e1', '👏', 'bătaie din palme'], ['e2', '⚽', 'lovitură'], ['e3', '🦶', 'pas iute']], 200, { m: 80 })] } },
  { c: 'B', poza: 'arata', t: 'Exercițiu: câte bătăi din palme poți face în zece secunde? Sau pași mărunți pe loc, pe vârfuri, cât mai repede, cu un adult care urmărește ceasul. Chiar dacă e repede, mișcarea rămâne corectă.', s: { obiecte: [{ k: 'ceas', e: '⏱️', m: 100, x: 312, y: 150 }, et('zece', '10 secunde', 312, 280, '#fef9c3', 28)] } },
  { c: 'B', q: { text: 'Care exercițiu antrenează viteza de execuție?', var: ['bătăi rapide din palme', 'alergarea lungă și lentă', 'statul într-un picior'], corect: 'bătăi rapide din palme', bine: 'Bravo! O mișcare scurtă, făcută foarte iute.', rau: 'Viteza de execuție se antrenează cu mișcări scurte și foarte iuți, ca bătăile din palme.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Viteza de deplasare arată cât de repede parcurgi o distanță, de exemplu alergând. O antrenăm pe distanțe scurte, de câteva zeci de metri, doar afară sau la sală.', s: { obiecte: [...cu(FETE, 'f3', { lumina: true }), { k: 'fuga', e: '🏃', m: 100, x: 160, y: 220 }, { k: 'sosire', e: '🏁', l: 'sosirea', m: 80, x: 480, y: 220 }] } },
  { c: 'B', poza: 'arata', t: 'Secretele alergării rapide: corpul ușor aplecat înainte, alergăm pe pingea, adică pe partea din față a tălpii, iar brațele îndoite din cot se mișcă iute, înainte și înapoi. Privim spre sosire.', s: { obiecte: [{ k: 'fuga', e: '🏃', m: 120, x: 130, y: 200 }, ...ALERGARE] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă mișc brațele mai repede, alerg și eu mai repede?' },
  { c: 'B', poza: 'bucuros', t: 'Da, picioarele urmează ritmul brațelor! Dar brațele merg înainte și înapoi, pe lângă corp, nu prin fața pieptului, ca să nu ne răsucim.' },
  { c: 'B', q: { text: 'Pe ce parte a tălpii alergăm când vrem să fim rapizi?', var: ['pe pingea', 'pe călcâie', 'apăsat, pe toată talpa'], corect: 'pe pingea', bine: 'Corect! Pe pingea pașii sunt ușori și iuți.', rau: 'La viteză alergăm pe pingea, partea din față a tălpii.' } },
  { c: 'B', poza: 'arata', t: 'Viteza obosește corpul repede. De aceea alergăm scurt, cu pauze lungi între alergări, în care mergem și ne liniștim respirația. Și alergăm repede doar după încălzire.' },
  { c: 'B', q: { text: 'Ce facem între două alergări de viteză?', var: ['pauză cu mers', 'încă o alergare', 'ne culcăm pe jos'], corect: 'pauză cu mers', bine: 'Bravo! Pauza cu mers ne reface pentru următoarea alergare.', rau: 'Între alergări facem o pauză, mergând ușor, până se liniștește respirația.' } },
  { c: 'B', poza: 'bucuros', t: 'Și jocurile ne fac rapizi! La Ratele și vânătorii folosim toate trei vitezele: vedem mingea, ne ferim iute și fugim din calea ei.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: viteza are trei fețe, iar pe fiecare o antrenăm altfel, mereu după încălzire.', s: { obiecte: [], card: { titlu: '⭐ Viteza', randuri: ['De reacție: pornim imediat la semnal; testul riglei', 'De execuție: o mișcare scurtă, foarte iute', 'De deplasare: alergare scurtă, pe pingea, cu brațele active', 'Pauze cu mers între alergări, doar după încălzire'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Viteza de reacție e cât de repede pornim la semnal. Viteza de execuție e cât de iute facem o mișcare. Viteza de deplasare e cât de repede parcurgem o distanță. Alergăm pe pingea, cu brațele îndoite, și facem pauze.' });
  return [
    e('🚩 Profesorul ridică un steguleț și pornim. Semnalul a fost...', 'Profesorul ridică un steguleț și pornim. Cum a fost semnalul?', 'văzut', ['auzit', 'simțit']),
    e('Ce viteză măsoară testul riglei?', null, 'de reacție', ['de deplasare', 'de execuție']),
    e('Cât de repede alergi douăzeci de metri arată viteza...', null, 'de deplasare', ['de reacție', 'de execuție']),
    e('La alergarea de viteză, brațele se mișcă...', null, 'înainte și înapoi', ['prin fața pieptului', 'deloc']),
    e('Când facem alergări de viteză?', null, 'după încălzire', ['imediat după masă', 'la începutul orei, reci']),
    e('O lovitură foarte iute în minge arată viteza...', null, 'de execuție', ['de deplasare', 'de reacție']),
  ];
}
