// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Cum călătorește sunetul? – vibrațiile,
// propagarea prin aer, apă și solide (nu prin vid), viteza sunetului, ecoul, liliecii și delfinii; telefonul cu sfoară. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-sunetul-ecoul', titlu: 'Cum călătorește sunetul? Ecoul', icon: '🔊', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-sunetul-ecoul'] };
export const CAPITOLE = ['Pornim', 'Cum se naște sunetul', 'Cum călătorește', 'Ecoul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const VIBRATII = rand([['chit', '🎸', 'coarda vibrează'], ['toba', '🥁', 'pielea vibrează'], ['voce', '🗣️', 'corzile vocale vibrează']], 150, { m: 100 });
const RIGLA = [{ k: 'rigla', e: '📏', x: 312, y: 150, m: 140 }, et('lung', 'riglă lungă → sunet gros', 312, 270, '#bfdbfe', 22), et('scurt', 'riglă scurtă → sunet subțire', 312, 320, '#fde68a', 22)];
const VAL = [{ k: 'sursa', e: '🔔', x: 110, y: 160, m: 90 }, { k: 'unde', w: ')))  )))  )))', x: 312, y: 160, m: 50, c: '#bae6fd' }, { k: 'ureche', e: '👂', x: 520, y: 160, m: 90 }];
const MEDII = rand([['aer', '💨', 'aer'], ['apa', '💧', 'apă'], ['lemn', '🪵', 'lemn'], ['vid', '🌌', 'spațiu: liniște']], 160, { m: 90 });
const ECOU = [{ k: 'om', e: '🗣️', l: 'strigi', x: 100, y: 170, m: 100 }, { k: 'dus', w: '→ → →', x: 300, y: 120, m: 36, c: '#fde68a' }, { k: 'intors', w: '← ← ←', x: 300, y: 220, m: 36, c: '#bae6fd' }, { k: 'stanca', e: '🏔️', l: 'perete mare și tare', x: 510, y: 170, m: 140 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Închide ochii o clipă și ascultă. Câte sunete auzi? Azi aflăm cum ajung sunetele până la urechile noastre.' },
  { c: 'C', poza: 'gandeste', t: 'Aud ceasul, o mașină pe stradă și un coleg care râde. Dar cum ajung toate la mine?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice sunet se naște dintr-o vibrație. Vibrația este o mișcare foarte rapidă, înainte și înapoi. Coarda chitarei vibrează, pielea tobei vibrează, iar când vorbești, vibrează corzile vocale din gâtul tău.', s: { obiecte: VIBRATII } },
  { c: 'B', poza: 'arata', t: 'Încearcă! Pune ușor mâna pe gât și spune „aaa”. Simți cum vibrează? Apoi ține o riglă pe marginea băncii, cu un capăt liber, și ciupește-l. Rigla vibrează și se aude.', s: { obiecte: cu(VIBRATII, 'voce', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când vibrația e rapidă, sunetul este subțire, adică înalt. Când vibrația e mai lentă, sunetul este gros, adică jos. Scurtează partea liberă a riglei și ascultă cum se schimbă sunetul.', s: { obiecte: RIGLA } },
  { c: 'B', q: { text: 'Din ce se naște un sunet?', var: ['dintr-o vibrație', 'din lumină', 'din culori'], corect: 'dintr-o vibrație', bine: 'Bravo! Orice sunet pornește de la ceva care vibrează.', rau: 'Lumina și culorile nu fac sunete. Sunetul se naște dintr-o vibrație.' }, s: { obiecte: VIBRATII } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lucrul care vibrează împinge aerul din jur. Aerul împinge mai departe aerul de lângă el, ca un val. Așa ajunge sunetul la urechea ta. Seamănă cu cercurile care se fac pe apă când arunci o pietricică.', s: { obiecte: VAL } },
  { c: 'B', poza: 'arata', t: 'Sunetul călătorește prin aer, dar și prin apă și prin lucruri solide, chiar mai repede. Pune urechea pe bancă și roagă un coleg să bată ușor cu degetul la celălalt capăt. Îl auzi foarte clar!', s: { obiecte: MEDII.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Poți face și un telefon din două pahare de hârtie și o sfoară lungă. Un adult face câte o găurică în fundul paharelor și leagă sfoara. Întindeți bine sfoara și vorbiți pe rând: vocea călătorește prin sfoară.', s: { obiecte: [{ k: 'p1', e: '🥤', x: 110, y: 160, m: 90 }, { k: 'sfoara', w: '────────', x: 312, y: 160, m: 40, c: '#fde68a' }, { k: 'p2', e: '🥤', x: 514, y: 160, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Am auzit-o pe colega mea prin sfoară, din capătul celălalt al clasei!' },
  { c: 'C', poza: 'gandeste', t: 'Și în spațiu? Astronauții se aud unii pe alții?' },
  { c: 'B', poza: 'arata', t: 'În spațiu nu este aer, așa că sunetul nu are prin ce să călătorească. Acolo e liniște deplină. Afară din navă, astronauții vorbesc prin stație radio, chiar și când stau unul lângă altul.', s: { obiecte: MEDII } },
  { c: 'B', poza: 'arata', t: 'Sunetul este rapid: prin aer, parcurge cam trei sute patruzeci de metri într-o secundă. Lumina este însă mult, mult mai rapidă. De aceea, la furtună, vedem întâi fulgerul și abia apoi auzim tunetul.', s: { obiecte: [{ k: 'fulger', e: '⚡', l: 'întâi', x: 200, y: 170, m: 110 }, { k: 'tunet', e: '🔊', l: 'apoi', x: 430, y: 170, m: 100 }], creta: ['sunetul în aer: ≈ 340 m într-o secundă'], cretaY: 20 } },
  { c: 'B', q: { text: 'Prin ce NU poate călători sunetul?', var: ['prin spațiul fără aer', 'prin apă', 'prin lemn'], corect: 'prin spațiul fără aer', bine: 'Corect! Fără aer sau alt material, sunetul nu are prin ce să călătorească.', rau: 'Sunetul trece prin apă și prin lemn. Nu poate trece prin spațiul fără aer.' }, s: { obiecte: MEDII, creta: [] } },
  { c: 'B', q: { text: 'De ce vedem fulgerul înainte să auzim tunetul?', var: ['lumina e mai rapidă decât sunetul', 'tunetul vine de mai departe', 'urechile dorm puțin'], corect: 'lumina e mai rapidă decât sunetul', bine: 'Bravo! Lumina ajunge la noi aproape imediat, sunetul are nevoie de mai mult timp.', rau: 'Fulgerul și tunetul pornesc din același loc. Lumina călătorește mult mai repede decât sunetul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când sunetul întâlnește un perete mare și tare, se întoarce înapoi, ca o minge care sare din zid. Dacă peretele e destul de departe, auzim sunetul a doua oară. Acesta este ecoul.', s: { obiecte: ECOU } },
  { c: 'B', poza: 'arata', t: 'Ecoul se aude bine la munte, lângă stânci, într-o sală mare și goală sau într-un tunel. Dacă peretele e prea aproape, sunetul se întoarce prea repede și nu-l mai auzim separat.', s: { obiecte: rand([['munte', '🏔️', 'munte'], ['sala', '🏛️', 'sală mare'], ['tunel', '🚇', 'tunel']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce, în camera mea goală, când ne-am mutat, se auzea totul de parcă răsuna, iar acum nu mai răsună?' },
  { c: 'B', poza: 'arata', t: 'Pentru că lucrurile moi, precum covoarele, perdelele și canapelele, înghit sunetul. Pereții goi și tari îl trimit înapoi. De aceea, o cameră goală răsună.', s: { obiecte: rand([['covor', '🧶', 'covor'], ['perdea', '🪟', 'perdele'], ['canapea', '🛋️', 'canapea']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Unele animale „văd” cu urechile! Liliacul scoate sunete foarte subțiri și ascultă ecoul lor. Așa află unde sunt obstacolele și insectele, chiar pe întuneric. Și delfinii fac la fel, în apă.', s: { obiecte: rand([['liliac', '🦇', 'liliacul'], ['delfin', '🐬', 'delfinul']], 160, { m: 120 }) } },
  { c: 'B', q: { text: 'Ce este ecoul?', var: ['sunetul care se întoarce de la un obstacol', 'un sunet foarte încet', 'un instrument muzical'], corect: 'sunetul care se întoarce de la un obstacol', bine: 'Corect! Sunetul lovește un perete mare și tare și se întoarce la noi.', rau: 'Ecoul nu este un instrument. Este sunetul care se întoarce după ce lovește un obstacol mare.' }, s: { obiecte: ECOU } },
  { c: 'B', q: { text: 'Unde se aude cel mai bine ecoul?', var: ['lângă o stâncă înaltă', 'într-o cameră plină de perne', 'sub o plapumă'], corect: 'lângă o stâncă înaltă', bine: 'Bravo! Stânca mare și tare trimite sunetul înapoi.', rau: 'Pernele și plapuma înghit sunetul. Ecoul se aude bine lângă o stâncă înaltă.' } },
  { c: 'B', poza: 'arata', t: 'Ai grijă de urechile tale! Sunetele foarte puternice le pot obosi. Când asculți muzică la căști, păstrează volumul mic.', s: { obiecte: [{ k: 'casti', e: '🎧', l: 'volum mic', x: 312, y: 160, m: 130 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum călătorește sunetul!', s: { obiecte: [], card: { titlu: '⭐ Sunetul și ecoul', randuri: ['Sunetul se naște din vibrații.', 'Călătorește prin aer, apă și solide, dar nu prin spațiul fără aer.', 'Lumina este mai rapidă decât sunetul.', 'Ecoul: sunetul care se întoarce de la un obstacol mare și tare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sunetul se naște din vibrații și călătorește prin aer, apă și solide. Ecoul este sunetul care se întoarce.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce vibrează când vorbim?', 'corzile vocale', ['urechile', 'ochii']),
    e('O vibrație rapidă dă un sunet...', 'subțire, înalt', ['gros, jos', 'fără sunet'], 'Vibrația rapidă dă un sunet subțire. Vibrația lentă dă un sunet gros.'),
    e('Prin ce călătorește sunetul până la urechea noastră, de obicei?', 'prin aer', ['prin lumină', 'prin umbră']),
    e('Pe Lună, fără aer, se aude un strigăt?', 'nu', ['da, foarte tare'], 'Fără aer, sunetul nu are prin ce să călătorească.'),
    e('Ce ajunge mai repede la noi?', 'lumina', ['sunetul'], 'Lumina este mult mai rapidă decât sunetul. Vedem fulgerul înainte să auzim tunetul.'),
    e('Sunetul care se întoarce de la o stâncă se numește...', 'ecou', ['vibrație', 'curcubeu']),
    e('Ce înghite sunetul într-o cameră?', 'covoarele și perdelele', ['pereții goi', 'geamurile']),
    e('Ce animal își găsește drumul pe întuneric cu ajutorul ecoului?', 'liliacul', ['găina', 'melcul'], 'Liliacul scoate sunete subțiri și ascultă ecoul lor.'),
    e('Cum ascultăm muzica la căști?', 'cu volumul mic', ['cât mai tare', 'toată noaptea'], 'Sunetele foarte puternice obosesc urechile.'),
    e('Din ce putem face un telefon cu sfoară?', 'din două pahare și o sfoară', ['din două mere', 'din apă'], 'Vocea călătorește prin sfoara întinsă dintre pahare.'),
  ];
}
