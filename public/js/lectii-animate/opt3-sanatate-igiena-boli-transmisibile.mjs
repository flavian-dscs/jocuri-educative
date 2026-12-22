// Educație pentru sănătate (opțional), clasa a III-a: Igiena personală ne apără de bolile care se iau (reguli de igienă intimă; rolul igienei personale în prevenirea bolilor transmisibile). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-igiena-boli-transmisibile', titlu: 'Igiena personală ne apără de bolile care se iau', icon: '🧼', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-igiena-boli-transmisibile'] };
export const CAPITOLE = ['Pornim', 'Bolile care se iau', 'Igiena intimă', 'Obiectele mele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CAI = [
  { k: 'aer', e: '🤧', l: 'prin aer', x: 120, y: 130, m: 90 },
  { k: 'maini', e: '🖐️', l: 'prin mâini', x: 250, y: 130, m: 90 },
  { k: 'ob', e: '🪮', l: 'prin obiecte', x: 380, y: 130, m: 90 },
  { k: 'hrana', e: '🍏', l: 'prin hrană', x: 510, y: 130, m: 90 },
];
const INTIM = coloanaCuv([['i1', '🚿 mă spăl zilnic, cu apă și săpun blând'], ['i2', '🩲 schimb lenjeria în fiecare zi'], ['i3', '🧻 la toaletă mă șterg din față spre spate'], ['i4', '🧼 apoi mă spăl pe mâini']], 70, { m: 22, bg: '#bfdbfe' }, 70);
const ALE_MELE = rand([['p', '🪥', 'periuța'], ['h', '🧺', 'prosopul'], ['pi', '🪮', 'pieptenele'], ['c', '🧢', 'căciula']], 150, { m: 85 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi aflăm cum ne apără igiena personală de bolile care se iau de la un om la altul.' },
  { c: 'C', poza: 'gandeste', t: 'Colegul meu de bancă a fost răcit, iar apoi am răcit și eu. Cum a ajuns răceala la mine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Răceala este o boală transmisibilă. Adică microbii ei trec de la un om bolnav la un om sănătos. La fel se întâmplă cu gripa și cu unele boli de burtă.', s: { obiecte: [{ k: 'a', e: '🤒', x: 170, y: 150, m: 110 }, { k: 's', e: '➡️', x: 312, y: 150, m: 70 }, { k: 'b', e: '🧒', x: 454, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Microbii călătoresc pe mai multe drumuri. Prin aer, când cineva strănută sau tușește. Prin mâinile murdare. Prin obiectele folosite de mai mulți. Și prin hrana nespălată.', s: { obiecte: CAI } },
  { c: 'B', q: { text: 'Ce este o boală transmisibilă?', var: ['o boală care trece de la un om la altul', 'o boală care nu se ia niciodată', 'o boală doar a animalelor'], corect: 'o boală care trece de la un om la altul', bine: 'Corect! Răceala și gripa sunt boli transmisibile.', rau: 'O boală transmisibilă se ia: microbii ei trec de la un om bolnav la unul sănătos.' }, s: { obiecte: CAI } },
  { c: 'B', poza: 'arata', t: 'Când strănuți sau tușești, acoperă-ți gura și nasul cu cotul sau cu un șervețel. Aruncă șervețelul la coș și spală-te pe mâini.', s: { obiecte: [...cu(CAI, 'aer', { lumina: true }), et('cot', '💪 tușesc în cot', 312, 290, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu mă spăl pe mâini repede, doar le ud puțin. E destul?' },
  { c: 'B', poza: 'arata', t: 'Nu e destul! Mâinile ating tot ce e în jur. De aceea le spălăm des, cu apă și săpun: înainte de masă, după toaletă, după joacă și când venim acasă. Frecăm bine cam cât cântăm de două ori La mulți ani.', s: { obiecte: [...cu(CAI, 'maini', { lumina: true }), et('sp', '🧼 apă și săpun, frecat bine', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Colegul tău strănută. Ce e bine să facă?', var: ['să strănute în cot sau într-un șervețel', 'să strănute spre colegi', 'să strănute în palmă și să atingă clanța'], corect: 'să strănute în cot sau într-un șervețel', bine: 'Bravo! Așa microbii nu zboară spre ceilalți.', rau: 'Din palmă, microbii ajung pe tot ce atingem. Strănutăm în cot sau într-un șervețel.' }, s: { obiecte: CAI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Igiena personală înseamnă grija pentru tot corpul, inclusiv pentru părțile intime, cele acoperite de lenjerie. Ele sunt doar ale tale și au nevoie de curățenie zilnică.', s: { obiecte: [{ k: 'du', e: '🚿', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Iată regulile de igienă intimă. Mă spăl zilnic, cu apă și cu un săpun blând. Schimb lenjeria în fiecare zi. La toaletă mă șterg din față spre spate. Apoi mă spăl pe mâini.', s: { obiecte: INTIM } },
  { c: 'B', q: { text: 'Cât de des schimbăm lenjeria de corp?', var: ['în fiecare zi', 'o dată pe lună', 'doar când e vacanță'], corect: 'în fiecare zi', bine: 'Corect! Lenjeria curată, în fiecare zi, ne ferește de microbi.', rau: 'Pe lenjeria purtată se adună transpirație și microbi. O schimbăm în fiecare zi.' }, s: { obiecte: INTIM } },
  { c: 'B', poza: 'arata', t: 'Dacă te mănâncă sau te doare ceva în zona intimă, nu e nicio rușine. Spune-i unui părinte. El te poate duce la medic, care știe cum să te ajute.', s: { obiecte: rand([['p', '🗣️', 'spun părinților'], ['m', '🧑‍⚕️', 'medicul ajută']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Ține minte și asta: corpul tău este al tău. Nimeni nu are voie să-ți atingă părțile intime. Doar medicul te poate consulta, cu un părinte alături. Dacă cineva încearcă, spune imediat unui adult în care ai încredere.', s: { obiecte: [et('co', '🛡️ corpul meu este al meu', 312, 150, '#fde68a', 30)] } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Pot să folosesc pieptenele surorii mele? Sau prosopul colegului?' },
  { c: 'B', poza: 'arata', t: 'Unele obiecte sunt doar ale noastre: periuța de dinți, prosopul, pieptenele, căciula. Pe ele pot trece microbi, ciuperci sau chiar păduchi.', s: { obiecte: ALE_MELE } },
  { c: 'B', poza: 'arata', t: 'La piscină și la vestiar purtăm papucii noștri. Așa ne ferim picioarele de ciupercile care trăiesc pe pardoseala udă.', s: { obiecte: [{ k: 'pi', e: '🏊', x: 200, y: 150, m: 110 }, { k: 'pa', e: '🩴', x: 420, y: 150, m: 110, l: 'papucii mei' }] } },
  { c: 'B', q: { text: 'Care obiect e bine să-l folosești doar tu?', var: ['periuța de dinți', 'cartea de la bibliotecă', 'mingea din curte'], corect: 'periuța de dinți', bine: 'Perfect! Periuța, prosopul și pieptenele sunt doar ale noastre.', rau: 'Mingea și cărțile le putem împărți. Periuța de dinți o folosim doar noi.' }, s: { obiecte: ALE_MELE } },
  { c: 'B', q: { text: 'De ce purtăm papucii noștri la piscină?', var: ['ca să ne ferim de ciuperci', 'ca să alergăm mai repede', 'ca să alunecăm'], corect: 'ca să ne ferim de ciuperci', bine: 'Corect! Pe pardoseala udă trăiesc ciuperci care pot trece pe picioare.', rau: 'Pe pardoseala udă de la piscină trăiesc ciuperci. Papucii noștri ne feresc picioarele de ele.' } },
  { c: 'B', poza: 'arata', t: 'Când ești bolnav, e bine să stai acasă până te faci bine, cum spune medicul. Așa te odihnești și nu îmbolnăvești colegii.', s: { obiecte: [{ k: 'pat', e: '🛌', x: 312, y: 150, m: 140, l: 'mă fac bine acasă' }] } },
  { c: 'B', q: { text: 'Ai febră și tușești. Ce e bine să faci?', var: ['stau acasă, cum spune medicul', 'merg la școală și îmbrățișez colegii', 'mă joc afară în ploaie'], corect: 'stau acasă, cum spune medicul', bine: 'Bravo! Te odihnești și îi aperi pe colegi.', rau: 'Când ești bolnav, ai nevoie de odihnă, iar colegii ar putea lua boala. Stai acasă, cum spune medicul.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă-ți acasă un colț al igienei. Pune o etichetă cu numele tău pe prosop și pe paharul cu periuța. Lipește lângă chiuvetă un bilet: săpun, frecat bine, clătit.', s: { obiecte: rand([['h', '🧺', 'prosopul meu'], ['p', '🪥', 'paharul meu'], ['b', '📝', 'biletul']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mi-am lipit numele pe prosop și pe pahar! Acum știu ce e al meu.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: igiena personală te apără pe tine și pe cei din jur!', s: { obiecte: [], card: { titlu: '⭐ Igiena mă apără', randuri: ['Mâini spălate, cu apă și săpun', 'Tușesc și strănut în cot', 'Igienă intimă și lenjerie curată, zilnic', 'Periuța, prosopul și pieptenele – doar ale mele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Igiena personală ne apără de bolile care trec de la un om la altul.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('🤧 Răceala și gripa sunt boli...', 'care se iau', ['care nu se iau', 'ale plantelor']),
    e('Microbii trec de la un om la altul și prin...', 'mâinile murdare', ['zâmbet', 'cântec']),
    e('Când tușești, îți acoperi gura cu...', 'cotul sau un șervețel', ['palma, apoi ating clanța', 'nimic']),
    e('🧼 Ne spălăm pe mâini...', 'cu apă și săpun', ['doar cu apă rece, puțin', 'cu un șervețel uscat']),
    e('Lenjeria de corp o schimbăm...', 'în fiecare zi', ['o dată pe lună', 'niciodată'], 'Lenjeria curată, schimbată zilnic, ne ferește de microbi.'),
    e('La toaletă ne ștergem...', 'din față spre spate', ['din spate spre față', 'deloc'], 'Așa microbii din zona din spate nu ajung în față.'),
    e('🪮 Pieptenele meu îl folosesc...', 'doar eu', ['cu toată clasa', 'cu oricine'], 'Pe piepteni pot trece păduchi. Îl folosim doar noi.'),
    e('🩴 La piscină purtăm...', 'papucii noștri', ['papucii altcuiva', 'nimic'], 'Papucii ne feresc de ciupercile de pe pardoseala udă.'),
    e('Corpul tău este...', 'al tău', ['al oricui', 'al colegilor'], 'Nimeni nu are voie să-ți atingă părțile intime. Spune unui adult de încredere.'),
    e('Ești bolnav. E bine să...', 'stai acasă, cum spune medicul', ['mergi la școală', 'îmbrățișezi pe toată lumea']),
  ];
}
