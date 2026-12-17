// Comunicare în limba română, clasa a II-a: Trei feluri de bilete – de informare, de solicitare și de mulțumire.
// Părțile biletului (adresarea, mesajul, încheierea, semnătura) și adresarea politicoasă către adulți. Profesor: Bipo.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-biletul', titlu: 'Biletul de informare, de solicitare, de mulțumire', icon: '📝', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-biletul'] };
export const CAPITOLE = ['Pornim', 'Informăm', 'Cerem', 'Mulțumim', 'Regula'];

// biletul de pe tablă: o iconiță în stânga, rândurile în dreapta; rândurile din `lumina` pulsează
const bilet = (ic, randuri, lumina = [], bg = '#fef9c3') => [
  { k: 'ic', e: ic, x: 70, y: 200, m: 76 },
  ...coloanaCuv(randuri.map((r, i) => [`b${i}`, r]), 60, { x: 360, m: 22, bg }, 70).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) })),
];
const INFORMARE = ['Mamă,', 'Am plecat cu tata la bazin.', 'Ne întoarcem la ora 6.', 'Te pupăm!', 'Ilinca'];
const SOLICITARE = ['Doamna bibliotecară,', 'Vă rog să-mi păstrați cartea', 'cu povești până mâine.', 'Vă mulțumesc!', 'Matei'];
const MULTUMIRE = ['Dragă Sonia,', 'Îți mulțumesc pentru creioane!', 'Am colorat cu ele un fluture.', 'Cu drag,', 'Victor'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja să scrii un bilet. Azi aflăm că biletele sunt de trei feluri: ca să informăm, ca să cerem ceva și ca să mulțumim.', s: { obiecte: rand([['inf', '📢', 'informăm'], ['sol', '🙏', 'cerem'], ['mul', '💛', 'mulțumim']], 170, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Trei feluri? Dar toate sunt bilete mici!' },
  { c: 'B', poza: 'bucuros', t: 'Sunt mici, dar au scopuri diferite. Toate au aceleași părți: cui îi scriem, mesajul, o încheiere frumoasă și semnătura.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Biletul de informare îi spune cuiva ce s-a întâmplat. Mama vine acasă și află unde suntem, cu cine și când ne întoarcem.', s: { obiecte: bilet('📢', INFORMARE, [1, 2]) } },
  { c: 'B', poza: 'arata', t: 'Încheiem cu o formulă de încheiere, Te pupăm, și semnăm.', s: { obiecte: bilet('📢', INFORMARE, [3, 4]) } },
  { c: 'B', q: { text: 'Ce află mama din biletul Ilincăi?', rostit: null, var: ['unde și când', 'ce e la televizor', 'ce culoare îi place'], corect: 'unde și când', bine: 'Bravo! Un bilet de informare spune clar unde suntem și când venim.', rau: 'Biletul o informează pe mama unde sunt copiii și când se întorc.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Biletul de solicitare cere ceva. Când scriem unui adult pe care nu-l cunoaștem bine, folosim forma politicoasă: Vă rog, Vă mulțumesc.', s: { obiecte: bilet('🙏', SOLICITARE, [0, 1, 2], '#e0f2fe') } },
  { c: 'C', poza: 'bucuros', t: 'Adică doamnei bibliotecare îi scriu vă rog, nu te rog!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Și încheiem cu o mulțumire, chiar înainte să primim ce am cerut.', s: { obiecte: bilet('🙏', SOLICITARE, [3, 4], '#e0f2fe') } },
  { c: 'B', q: { text: 'Cum îi cerem politicos ceva doamnei învățătoare?', rostit: null, var: ['Vă rog să…', 'Dă-mi repede…', 'Vreau acum…'], corect: 'Vă rog să…', bine: 'Corect! Vă rog este forma politicoasă pentru adulți.', rau: 'Unui adult îi cerem politicos, cu vă rog.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Biletul de mulțumire arată recunoștință. Spunem pentru ce mulțumim și cum ne-a ajutat darul sau fapta celuilalt.', s: { obiecte: bilet('💛', MULTUMIRE, [1, 2], '#fce7f3') } },
  { c: 'B', poza: 'arata', t: 'Pentru o prietenă putem încheia cu Cu drag. Apoi semnăm.', s: { obiecte: bilet('💛', MULTUMIRE, [3, 4], '#fce7f3') } },
  { c: 'B', q: { text: 'Bunicul ți-a reparat bicicleta. Ce bilet îi scrii?', rostit: null, var: ['de mulțumire', 'de solicitare', 'de informare'], corect: 'de mulțumire', bine: 'Bravo! Bunicul te-a ajutat, așa că îi mulțumești.', rau: 'Când cineva ne-a ajutat, îi scriem un bilet de mulțumire.' }, s: { obiecte: [{ k: 'bic', e: '🚲', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Pleci la vecina de alături. Ce bilet lași acasă?', rostit: null, var: ['de informare', 'de mulțumire', 'de solicitare'], corect: 'de informare', bine: 'Corect! Ai anunțat unde ești. E un bilet de informare.', rau: 'Când anunțăm unde suntem, scriem un bilet de informare.' }, s: { obiecte: [{ k: 'cas', e: '🏠', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce lipsește? Tată, Te rog să-mi cumperi un caiet. Mulțumesc!', rostit: 'Ce lipsește din acest bilet: Tată, te rog să-mi cumperi un caiet. Mulțumesc!', var: ['semnătura', 'mesajul', 'adresarea'], corect: 'semnătura', bine: 'Bravo! Tata nu știe care copil i-a scris. Lipsește semnătura.', rau: 'Avem adresarea, mesajul și mulțumirea. Lipsește semnătura de la sfârșit.' }, s: { obiecte: bilet('🙏', ['Tată,', 'Te rog să-mi cumperi un caiet.', 'Mulțumesc!', '…?'], 3, '#e0f2fe') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei feluri de bilete.', s: { obiecte: [], card: { titlu: '⭐ Biletul', randuri: ['De informare: spunem unde suntem, ce facem.', 'De solicitare: cerem politicos, cu te rog sau vă rog.', 'De mulțumire: spunem pentru ce mulțumim.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Informăm, cerem sau mulțumim. Biletul are adresare, mesaj, încheiere și semnătură.' });
  return [
    e('Vrei să împrumuți o carte de la un vecin. Ce bilet scrii?', null, 'de solicitare', ['de mulțumire', 'de informare']),
    e('O colegă ți-a dat o radieră. Ce bilet îi scrii?', null, 'de mulțumire', ['de solicitare', 'de informare']),
    e('Anunți că ai plecat la antrenament. Ce bilet scrii?', null, 'de informare', ['de mulțumire', 'de solicitare']),
    e('Cum ne adresăm politicos unui adult?', null, 'Vă rog', ['Hei, tu', 'Dă-mi']),
    e('Ce scriem înainte de semnătură?', null, 'o încheiere', ['titlul', 'data nașterii']),
    e('Ce parte arată cine a scris biletul?', null, 'semnătura', ['adresarea', 'mesajul']),
  ];
}
