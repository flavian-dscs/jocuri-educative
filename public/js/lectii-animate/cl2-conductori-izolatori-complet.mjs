// Matematică și explorarea mediului, clasa a II-a (varianta Completă): Conductori și izolatori – siguranța de la început
// (niciodată priza, doar o baterie mică și un adult); circuitul simplu: sursa (bateria, cu două borne), firele, becul;
// circuit închis și circuit deschis; întrerupătorul; exersăm: copilul pune în circuit un cui (conductor) și o riglă de
// plastic (izolator); toate metalele sunt conductori; izolatori: plastic, cauciuc, lemn uscat, sticlă, hârtie, porțelan;
// capcanele (agrafa îmbrăcată în plastic, firul electric: cupru înăuntru, plastic afară; apa și corpul conduc: mâinile
// uscate); aplicăm: reguli acasă și afară (fir rupt, fire căzute, semnul fulgerului, zmeul), bateriile-nasture și
// colectarea bateriilor, problema cu obiectele încercate (20 − 8 = 12). Varianta De bază: cl2-conductori-izolatori. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-conductori-izolatori-complet', baza: 'cl2-conductori-izolatori', titlu: 'Ce conduce electricitatea? Conductori și izolatori', icon: '🔌', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-conductori-izolatori'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });
const ob = (k, e, l, x, y, m = 90, alt = {}) => ({ k, e, l, x, y, m, ...alt });
const FIR = '#f59e0b';
// Circuitul de pe tablă: bateria, firele de sus, locul din mijloc, becul și firul de întoarcere, jos.
const circuit = (obiect, aprins, extra = []) => [
  { k: 'bat', e: '🔋', l: 'bateria', x: 100, y: 150, m: 80 },
  { k: 'f1', w: '━━━━', x: 210, y: 150, m: 30, c: FIR },
  { k: 'obj', m: 60, ...obiect, x: 312, y: 150 },
  { k: 'f2', w: '━━━━', x: 414, y: 150, m: 30, c: FIR },
  { k: 'bec', e: '💡', l: aprins ? 'aprins' : 'stins', x: 524, y: 150, m: 80, ...(aprins ? { lumina: true } : { tai: true }) },
  { k: 'f3', w: '━━━━━━━━━━━━━━', x: 312, y: 250, m: 30, c: FIR },
  ...extra,
];
const FIR_PLIN = { w: '━━━━', c: FIR, m: 30 };

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi construim pe tablă un circuit electric și aflăm pe larg prin ce trece electricitatea, prin ce nu trece și cum ne ferim de pericole.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac experimentele cu priza de acasă?' },
  { c: 'B', poza: 'arata', t: 'Niciodată! Curentul din priză este foarte puternic și ne poate răni grav. Noi folosim doar o baterie mică, de lanternă, și facem experimentele numai împreună cu un adult.', s: { obiecte: [ob('pr', '🔌', 'priza: niciodată', 190, 150), { k: 'x', e: '🚫', x: 190, y: 150, m: 120 }, ob('bm', '🔋', 'baterie mică și un adult', 434, 150)] } },
  { c: 'B', q: { text: 'Cu ce facem experimentele cu electricitate?', var: ['cu o baterie mică', 'cu priza', 'cu cablul din perete'], corect: 'cu o baterie mică', bine: 'Bravo! Doar cu o baterie mică și mereu cu un adult lângă noi.', rau: 'Priza și cablurile din perete sunt foarte periculoase. Folosim doar o baterie mică, împreună cu un adult.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Un circuit simplu are o baterie, fire și un bec mic. Bateria este sursa: ea dă electricitatea. Firele sunt drumul. Becul se aprinde când electricitatea trece prin el.', s: { obiecte: circuit(FIR_PLIN, true, [et('ls', 'sursa', 100, 330, '#bbf7d0'), et('ld', 'drumul: firele', 312, 330, '#fed7aa'), et('lb', 'becul', 524, 330, '#fef9c3')]) } },
  { c: 'B', poza: 'arata', t: 'Bateria are două capete, numite borne: plus și minus. Firul pleacă de la o bornă, trece prin bec și se întoarce la cealaltă bornă. Drumul trebuie să fie închis, ca un cerc.', s: { obiecte: circuit(FIR_PLIN, true, [et('bp', '+', 70, 70, '#fecaca', 26), et('bmi', '−', 130, 70, '#bfdbfe', 26)]) } },
  { c: 'B', poza: 'arata', t: 'Dacă desfacem un fir, drumul se rupe și becul se stinge. Spunem că circuitul este deschis. Când drumul e întreg, circuitul este închis.', s: { obiecte: circuit({ w: '✂️' }, false), creta: ['circuit închis: becul se aprinde', 'circuit deschis: becul e stins'], cretaY: 320 } },
  { c: 'B', q: { text: 'Când se aprinde becul?', var: ['când circuitul e închis', 'când circuitul e deschis'], corect: 'când circuitul e închis', bine: 'Corect! Electricitatea trece doar pe un drum închis, fără întreruperi.', rau: 'Becul se aprinde doar când circuitul e închis. Într-un circuit deschis, drumul e rupt.' } },
  { c: 'B', poza: 'arata', t: 'Ca să nu desfacem mereu firele, punem un întrerupător. Îl apăsăm și circuitul se închide: becul se aprinde. Îl apăsăm iar și circuitul se deschide: becul se stinge. Așa merge și întrerupătorul luminii din cameră.', s: { obiecte: circuit({ e: '🔘', l: 'întrerupătorul' }, true), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum lăsăm un loc liber în circuit și punem acolo, pe rând, diferite obiecte. Dacă becul se aprinde, materialul lasă electricitatea să treacă. Un astfel de material se numește conductor.', s: { obiecte: circuit({ w: '?', box: true, bg: '#fef9c3' }, false) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Pot să încerc? Pun un cui în locul liber.' },
  { c: 'B', poza: 'arata', t: 'Becul se aprinde! Cuiul e din fier, iar fierul este un metal. Toate metalele sunt conductori: fierul, cuprul, aluminiul. Și moneda, și agrafa, și folia de aluminiu aprind becul.', s: { obiecte: circuit({ e: '🔩', l: 'cuiul' }, true), creta: ['conductori: metalele'], cretaY: 330 } },
  { c: 'C', poza: 'gandeste', t: 'Acum pun o riglă de plastic.' },
  { c: 'B', poza: 'arata', t: 'Becul rămâne stins. Plasticul este un izolator: nu lasă electricitatea să treacă. Tot izolatori sunt cauciucul, lemnul uscat, sticla, hârtia și porțelanul.', s: { obiecte: circuit({ e: '📏', l: 'rigla' }, false), creta: ['conductori: metalele', 'izolatori: plastic, cauciuc, lemn uscat, sticlă'], cretaY: 320 } },
  { c: 'B', q: { text: 'Pui în circuit o monedă. Ce face becul?', var: ['se aprinde', 'rămâne stins'], corect: 'se aprinde', bine: 'Corect! Moneda e din metal, iar metalele sunt conductori.', rau: 'Moneda este din metal. Metalele sunt conductori, așa că becul se aprinde.' } },
  { c: 'B', q: { text: 'Care obiect este izolator?', var: ['o minge de cauciuc', 'o lingură de metal', 'o cheie'], corect: 'o minge de cauciuc', bine: 'Bravo! Cauciucul nu lasă electricitatea să treacă.', rau: 'Lingura de metal și cheia sunt conductori. Mingea de cauciuc este izolator.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o agrafă îmbrăcată în plastic colorat. Dacă firele ating doar plasticul, becul rămâne stins. Plasticul de deasupra oprește electricitatea, chiar dacă înăuntru e metal.', s: { obiecte: circuit({ e: '📎', l: 'îmbrăcată în plastic' }, false), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Așa sunt făcute și firele electrice. Înăuntru au sârmă de cupru, care conduce electricitatea. Afară au o haină de plastic, care ne apără. Mânerele uneltelor electricianului sunt tot din plastic sau din cauciuc.', s: { obiecte: [et('in', 'înăuntru: cupru, conductor', 312, 100, '#fed7aa'), et('af', 'afară: plastic, izolator', 312, 180, '#bbf7d0'), ob('ut', '🪛', 'mâner de plastic', 312, 290, 70)] } },
  { c: 'B', q: { text: 'De ce au firele electrice o haină de plastic?', var: ['ca să ne apere', 'ca să lumineze', 'ca să fie grele'], corect: 'ca să ne apere', bine: 'Bravo! Plasticul este izolator, așa că electricitatea nu ajunge la mâna noastră.', rau: 'Haina de plastic este un izolator. Ea ne apără de electricitatea care trece prin cupru.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: apa. Apa de la robinet sau din baltă lasă electricitatea să treacă, la fel și corpul nostru. De aceea nu atingem aparatele electrice cu mâinile ude și nu le folosim lângă cadă sau chiuvetă.', s: { obiecte: [ob('apa', '🚰', 'apa conduce', 140, 150), ob('mana', '✋', 'mâinile ude', 312, 150), { k: 'x', e: '🚫', x: 312, y: 150, m: 120 }, ob('cada', '🛁', 'fără aparate lângă cadă', 484, 150)] } },
  { c: 'B', q: { text: 'Ai mâinile ude și vrei să aprinzi lampa. Ce faci?', var: ['îmi șterg întâi mâinile', 'o aprind repede', 'o stropesc'], corect: 'îmi șterg întâi mâinile', bine: 'Bravo! Apa conduce electricitatea, așa că atingem aparatele doar cu mâinile uscate.', rau: 'Întâi ne ștergem bine mâinile. Apa conduce electricitatea și ne poate pune în pericol.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acasă, nu băgăm nimic în prize și nu umblăm la cabluri. Un fir cu haina de plastic ruptă nu se atinge: chemăm imediat un adult. Ștecherul îl scoate din priză un adult, ținându-l de el, nu de cablu.', s: { obiecte: rand([['a1', '🔌', 'nimic în priză'], ['a2', '⚠️', 'fir rupt: chem un adult'], ['a3', '🧑', 'ștecherul: un adult']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Afară, nu ne apropiem de stâlpii electrici, de firele căzute pe jos și de cutiile cu semnul fulgerului. Zmeul îl înălțăm doar departe de firele electrice.', s: { obiecte: rand([['o1', '⚡', 'semnul fulgerului: pericol'], ['o2', '🪁', 'zmeul: departe de fire']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'După o furtună, vezi pe jos un fir electric căzut. Ce faci?', var: ['mă depărtez și anunț', 'îl ridic', 'îl împing cu piciorul'], corect: 'mă depărtez și anunț', bine: 'Corect! Ne depărtăm de fir și anunțăm imediat un adult.', rau: 'Un fir căzut poate fi foarte periculos. Ne depărtăm de el și anunțăm imediat un adult.' } },
  { c: 'B', poza: 'arata', t: 'Bateriile mici și rotunde, ca un nasture, sunt foarte periculoase dacă sunt înghițite. Nu le punem în gură și le ținem departe de frații mici. Bateriile uzate nu se aruncă la gunoi: le ducem la cutia de colectare.', s: { obiecte: rand([['b1', '🔘', 'bateria-nasture: nu în gură'], ['b2', '♻️', 'bateriile uzate: la colectare']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'În clasă, cu doamna învățătoare, am încercat în circuit douăzeci de obiecte. Opt au aprins becul, iar celelalte nu. Câte obiecte erau izolatori?', s: { obiecte: [et('t1', '20 de obiecte încercate', 312, 90, '#e5e7eb', 24), et('t2', '8 au aprins becul', 190, 190, '#bbf7d0'), et('t3', 'celelalte: stins', 434, 190, '#fecaca')], creta: ['20 − 8 = ?'], cretaY: 320 } },
  { c: 'B', q: { text: '20 − 8 = ?', rostit: 'Douăzeci minus opt. Câte obiecte erau izolatori?', var: [12, 28, 8], corect: 12, bine: 'Bravo! Douăzeci minus opt fac doisprezece. Doisprezece obiecte erau izolatori.', rau: 'Din douăzeci de obiecte scădem cele opt care au aprins becul. Rămân doisprezece izolatori.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Metalele conduc electricitatea, plasticul și cauciucul ne apără, iar priza nu e de joacă.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre conductori și izolatori.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Conductori și izolatori', randuri: ['Circuitul închis aprinde becul.', 'Conductorii lasă electricitatea să treacă: metalele.', 'Izolatori: plastic, cauciuc, lemn uscat, sticlă.', 'Apa conduce: mâinile uscate lângă aparate!', 'Doar baterie mică și un adult, niciodată priza.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Metalele sunt conductori. Plasticul, cauciucul, lemnul uscat și sticla sunt izolatori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce material conduce electricitatea?', null, 'metalul', ['plasticul', 'cauciucul']),
    b('Cu ce facem experimentele cu electricitate?', null, 'cu o baterie mică', ['cu priza', 'cu cablul lămpii'], 'Doar cu o baterie mică și numai împreună cu un adult.'),
    b('Când se aprinde becul?', null, 'când circuitul e închis', ['când firul e desfăcut'], 'Electricitatea trece doar pe un drum închis.'),
    // mediu
    e('Ce este sticla?', null, 'un izolator', ['un conductor']),
    e('Ce face întrerupătorul?', null, 'închide sau deschide circuitul', ['încarcă bateria', 'schimbă culoarea becului'], 'Întrerupătorul închide drumul electricității sau îl deschide.'),
    e('Cum atingem aparatele electrice?', null, 'cu mâinile uscate', ['cu mâinile ude'], 'Apa conduce electricitatea, așa că ne ștergem întâi mâinile.'),
    // de gândire
    e('Din 15 obiecte, 9 aprind becul. Câți izolatori sunt?', 'Din cincisprezece obiecte, nouă aprind becul. Câți izolatori sunt?', 6, [24, 9], 'Scade obiectele care au aprins becul din toate obiectele.'),
    e('O agrafă e îmbrăcată în plastic. Firele ating doar plasticul. Ce face becul?', null, 'rămâne stins', ['se aprinde'], 'Plasticul de deasupra este izolator și oprește electricitatea.'),
  ];
}
