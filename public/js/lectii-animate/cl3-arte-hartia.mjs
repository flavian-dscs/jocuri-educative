// Arte vizuale și abilități practice, clasa a III-a: hârtia în patru tehnici: schema de origami și laleaua,
// siluetele de tangram, forme noi de quilling și colajul din hârtii diferite, unite în tabloul „Grădina de hârtie”. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-hartia', titlu: 'Hârtia: origami, tangram, quilling și colaj', icon: '🌷', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-origami-tangram-quilling'] };
export const CAPITOLE = ['Pornim', 'Origami după schemă', 'Tangram', 'Quilling și colaj', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut ai învățat îndoiturile vale și munte, ai tăiat un tangram și ai rulat spirale. Azi citim scheme de origami, rezolvăm siluete de tangram și unim toate tehnicile într-un tablou.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'O schemă de origami arată pașii prin desene și semne. Linia din liniuțe înseamnă îndoitura vale. Linia din liniuțe și puncte înseamnă îndoitura munte. Săgeata arată încotro îndoim.', s: { obiecte: coloanaCuv([['s1', '- - - - - - -   vale'], ['s2', '-·-·-·-·-   munte'], ['s3', '➜   încotro îndoim']], 110, {}, 80) } },
  { c: 'B', q: { text: 'Pe schemă vezi o linie din liniuțe și puncte. Ce îndoitură faci?', var: ['munte', 'vale', 'nicio îndoitură'], corect: 'munte', bine: 'Corect! Liniuțele cu puncte arată îndoitura munte, cu pliul ridicat spre noi.', rau: 'Linia din liniuțe și puncte înseamnă îndoitura munte. Linia doar din liniuțe înseamnă vale.' } },
  { c: 'B', poza: 'arata', t: 'Facem o lalea. Îndoim un pătrat pe diagonală și așezăm triunghiul cu latura lungă jos. Ridicăm colțurile de jos spre vârf, unul câte unul, puțin înclinate în afară. Jos apare un vârf, iar sus avem trei petale.', s: { obiecte: coloanaCuv([['l1', '1. Pătratul, îndoit pe diagonală'], ['l2', '2. Triunghiul, cu latura lungă jos'], ['l3', '3. Colțurile de jos, ridicate spre vârf']], 110, {}, 75) } },
  { c: 'B', poza: 'arata', t: 'Tulpina o facem dintr-o fâșie verde, îndoită de câteva ori pe lungime. Lipim floarea deasupra tulpinii și laleaua e gata.' },
  { c: 'C', poza: 'bucuros', t: 'Am urmat schema pas cu pas, iar laleaua mea a ieșit la fel ca în desen!', s: { obiecte: [{ k: 'lalea', e: '🌷', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Știm că tangramul are șapte piese, tăiate dintr-un pătrat. Regulile jocului sunt trei: folosim toate piesele, le punem una lângă alta și nu le suprapunem.', s: { obiecte: coloanaCuv([['r1', 'Folosesc toate cele 7 piese'], ['r2', 'Piesele se ating'], ['r3', 'Nicio piesă peste alta']], 110, {}, 75) } },
  { c: 'B', poza: 'arata', t: 'Provocarea de azi: primim doar silueta unei figuri, adică forma ei colorată plin, fără liniile dintre piese. Trebuie să descoperim singuri unde stă fiecare piesă.', s: { obiecte: [{ k: 'silueta', e: '🐈‍⬛', l: 'silueta unei pisici', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Un truc: așezăm întâi cele două triunghiuri mari, pentru că ocupă cel mai mult loc. Apoi punem piesele mijlocii, iar la sfârșit triunghiurile mici.' },
  { c: 'B', q: { text: 'Cu ce piese începem când rezolvăm o siluetă?', var: ['triunghiurile mari', 'triunghiurile mici', 'paralelogramul'], corect: 'triunghiurile mari', bine: 'Bravo! Piesele mari ocupă cel mai mult loc, așa că le punem primele.', rau: 'Începem cu cele două triunghiuri mari, apoi punem piesele mai mici.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să inventez eu o siluetă pentru colegul meu de bancă?' },
  { c: 'B', poza: 'bucuros', t: 'Desigur! Construiești figura, îi conturezi marginea cu creionul pe o foaie și colorezi plin tot interiorul. Colegul primește foaia și caută soluția.' },
  { c: 'B', q: { text: 'Ai pus o piesă de tangram peste alta. Este voie?', var: ['nu, se pun alături', 'da, oricând', 'doar la cele mici'], corect: 'nu, se pun alături', bine: 'Corect! Piesele se ating, dar nu se suprapun niciodată.', rau: 'La tangram piesele stau una lângă alta, fără să se suprapună.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'La quilling știm spirala, picătura și ochiul. Azi învățăm forme noi. Ciupim rola liberă în trei locuri și iese un triunghi. Ciupim în patru locuri și iese un pătrat.', s: { obiecte: rand([['picatura', '💧', 'picătura'], ['tri', '🔺', 'triunghi'], ['pat', '🟧', 'pătrat']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Rola liberă, ciupită în patru locuri, devine...', var: ['pătrat', 'triunghi', 'spirală'], corect: 'pătrat', bine: 'Bravo! Patru colțuri ciupite fac un pătrat.', rau: 'Patru colțuri ciupite fac un pătrat. Trei colțuri fac un triunghi.' } },
  { c: 'B', poza: 'arata', t: 'Colajul unește hârtii diferite: hârtie colorată, hârtie creponată, ziar, carton ondulat. Marginea ruptă cu degetele e moale și pufoasă, iar cea tăiată cu foarfeca e dreaptă și precisă.' },
  { c: 'B', poza: 'arata', t: 'Acum facem un tablou cu toate tehnicile: Grădina de hârtie. Fundalul este un colaj cu cer și iarbă. Pe el lipim lalele din origami, flori din quilling și un iepuraș din tangram.', s: { obiecte: rand([['lalea', '🌷', 'origami'], ['floare', '🌼', 'quilling'], ['iepure', '🐇', 'tangram']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ordinea contează. Întâi lipim fundalul, care stă cel mai în spate. Apoi elementele mari, iar la sfârșit detaliile mici. Punem puțin lipici, ca hârtia să nu se încrețească.' },
  { c: 'C', poza: 'bucuros', t: 'Grădina mea are și un fluture din origami, lipit doar de corp, așa că aripile par că zboară!' },
  { c: 'B', q: { text: 'Ce lipim mai întâi într-un colaj?', var: ['fundalul', 'detaliile mici', 'fluturele'], corect: 'fundalul', bine: 'Corect! Fundalul stă în spate, așa că îl lipim primul.', rau: 'Întâi lipim fundalul, apoi elementele mari și la sfârșit detaliile.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: citim schema de origami după linii și săgeți, la tangram folosim toate piesele fără să le suprapunem, iar colajul îl construim de la fundal spre detalii.', s: { obiecte: [], card: { titlu: '⭐ Hârtia', randuri: ['Origami: liniuțe pentru vale, liniuțe și puncte pentru munte', 'Tangram: toate cele 7 piese, alăturate, nu suprapuse', 'Quilling: rola ciupită în 3 locuri e triunghi, în 4 e pătrat', 'Colaj: întâi fundalul, apoi formele mari, apoi detaliile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Liniuțele arată îndoitura vale, săgeata arată încotro îndoim. La tangram punem toate piesele alăturate. La colaj începem cu fundalul.' });
  return [
    e('Pe schema de origami, linia din liniuțe înseamnă îndoitura...', null, 'vale', ['munte', 'tăietura']),
    e('Pe schema de origami, săgeata arată...', null, 'încotro îndoim', ['unde lipim', 'ce culoare alegem']),
    e('La tangram, piesele se pun...', null, 'una lângă alta', ['una peste alta', 'în cutie']),
    e('🔺 Rola de quilling ciupită în trei locuri devine...', 'Ce devine rola de quilling ciupită în trei locuri?', 'triunghi', ['pătrat', 'spirală']),
    e('Într-un colaj, lipim mai întâi...', null, 'fundalul', ['detaliile mici', 'ochii iepurașului']),
    e('🌷 Laleaua de origami o facem dintr-un...', 'Din ce formă de hârtie facem laleaua de origami?', 'pătrat', ['cerc', 'triunghi mic']),
  ];
}
