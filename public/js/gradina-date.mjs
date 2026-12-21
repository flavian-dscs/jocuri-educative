// 🌱 Grădina mea: plantele, lunile anului și regulile de creștere (aceleași pe telefon și pe server).
//  - Fiecare lună are plantele ei: ce se seamănă sau se pune atunci, în grădină sau în casă, la fereastră.
//    Iarna (decembrie, ianuarie, februarie) grădina doarme sub zăpadă și lucrăm în ghivece, în casă.
//  - O plantă trece prin 4 etape: sămânță → răsare → crește → gata de cules. Ca să treacă la etapa
//    următoare are nevoie de apă (fiecare picătură = o întrebare la care copilul răspunde bine) și de timp.
//    Timpul se poate scurta cu „îngrășământ” (alte răspunsuri bune), deci copilul învață ca să avanseze.
//  - La cules, copilul spune ce parte a plantei folosim (rădăcina, tulpina, frunza, floarea, fructul,
//    sămânța); răspunsul bun dublează bucuria: un bănuț în plus.
//  - Planta lunii: culeasă în luna ei, aduce un abțibild de anotimp. Toate 12 = Grădinarul anului.

export const ETAPE = [
  { id: 0, nume: 'Sămânță', ic: '🟤' },
  { id: 1, nume: 'A răsărit', ic: '🌱' },
  { id: 2, nume: 'Crește', ic: '🌿' },
  { id: 3, nume: 'Gata de cules', ic: '🧺' },
];
export const GATA = 3;
export const GRABIRI = 3;           // câte răspunsuri bune cu îngrășământ, pe etapă, ca așteptarea să dispară
export const STRATURI_START = 4;
export const STRATURI_MAX = 9;
export const RECOLTE_PE_STRAT = 3;   // la fiecare 3 recolte se deschide un strat nou

export const PARTI = {
  radacina: { nume: 'Rădăcina', ic: '🥕' },
  tulpina: { nume: 'Tulpina', ic: '🎋' },
  frunza: { nume: 'Frunza', ic: '🍃' },
  floare: { nume: 'Floarea', ic: '🌸' },
  fruct: { nume: 'Fructul', ic: '🍅' },
  samanta: { nume: 'Sămânța', ic: '🫘' },
};

// unde: 'casa' (ghiveci la fereastră) sau 'gradina'; minute = cât durează o etapă; apa = picături pe etapă
const P = (id, nume, ic, parte, luni, unde, minute, apa, bani, stiai) => ({ id, nume, ic, parte, luni, unde, minute, apa, bani, stiai });
export const PLANTE = [
  P('ceapa-verde', 'Ceapă verde', '🧅', 'frunza', [11, 12, 1, 2], 'casa', 6, 1, 1,
    'Pui o ceapă cu rădăcinile în apă, la fereastră, și în câteva zile îi cresc frunze verzi. Pe acelea le mâncăm.'),
  P('patrunjel', 'Pătrunjel', '🌿', 'frunza', [12, 1, 2, 3, 4], 'casa', 10, 2, 1,
    'Pătrunjelul de frunze se pune în supe și în salate. Semințele lui răsar greu: au nevoie de răbdare.'),
  P('zambila', 'Zambilă', '🪻', 'floare', [10, 11, 12, 1], 'casa', 12, 2, 2,
    'Zambila crește dintr-un bulb. Pusă în ghiveci, în casă, înflorește chiar și iarna și miroase foarte frumos.'),
  P('rosii', 'Roșii', '🍅', 'fruct', [2, 3, 4, 5], 'casa', 15, 2, 2,
    'Roșiile se seamănă în casă la sfârșitul iernii. Când se încălzește afară, răsadurile se mută în grădină.'),
  P('ardei', 'Ardei', '🫑', 'fruct', [2, 3, 5], 'casa', 15, 2, 2,
    'Ardeiul iubește căldura. Poate fi verde, galben sau roșu: culoarea se schimbă pe măsură ce se coace.'),
  P('vinete', 'Vinete', '🍆', 'fruct', [2, 3], 'casa', 18, 2, 2,
    'Din vinete coapte pe plită se face salata de vinete. Planta are nevoie de multă căldură și soare.'),
  P('spanac', 'Spanac', '🥬', 'frunza', [3, 4, 8, 9], 'gradina', 8, 1, 1,
    'Spanacul iubește răcoarea: se seamănă primăvara devreme sau toamna. Vara, la căldură, face repede flori.'),
  P('salata', 'Salată', '🥗', 'frunza', [3, 4, 8], 'gradina', 8, 1, 1,
    'Salata verde crește repede. Îi mâncăm frunzele, proaspete, cu puțin ulei și lămâie.'),
  P('ridiche', 'Ridiche', '🫜', 'radacina', [3, 4, 5, 8, 9], 'gradina', 5, 1, 1,
    'Ridichea e una dintre cele mai grăbite legume: în aproximativ o lună de la semănat e gata de mâncat.'),
  P('mazare', 'Mazăre', '🫛', 'samanta', [3, 4], 'gradina', 12, 2, 2,
    'Boabele de mazăre sunt semințele plantei, ascunse într-o păstaie. Mazărea se agață cu cârcei ca să urce.'),
  P('morcov', 'Morcov', '🥕', 'radacina', [3, 4, 5], 'gradina', 14, 2, 2,
    'Morcovul este rădăcina plantei. Frunzele lui verzi și subțiri stau deasupra pământului.'),
  P('cartof', 'Cartof', '🥔', 'tulpina', [3, 4, 5], 'gradina', 16, 2, 2,
    'Cartoful nu e o rădăcină! Este o tulpină umflată care crește sub pământ (un tubercul) și ține hrană pentru plantă.'),
  P('sfecla', 'Sfeclă roșie', '🫜', 'radacina', [4, 5], 'gradina', 14, 2, 2,
    'Sfecla roșie e o rădăcină plină de suc colorat. Din ea se face o salată gustoasă pentru iarnă.'),
  P('porumb', 'Porumb', '🌽', 'samanta', [4, 5], 'gradina', 18, 2, 2,
    'Boabele de pe știuletele de porumb sunt semințe. Din ele se face mălaiul pentru mămăligă.'),
  P('floarea-soarelui', 'Floarea-soarelui', '🌻', 'samanta', [4, 5], 'gradina', 18, 2, 3,
    'Din semințele florii-soarelui se face uleiul. Florile tinere se întorc după soare de dimineața până seara.'),
  P('dovleac', 'Dovleac', '🎃', 'fruct', [4, 5], 'gradina', 22, 3, 3,
    'Dovleacul este un fruct mare, cu multe semințe înăuntru. Se seamănă primăvara și se culege toamna.'),
  P('fasole', 'Fasole', '🫘', 'samanta', [5, 6, 7], 'gradina', 14, 2, 2,
    'Boabele de fasole sunt semințe. Fasolea urcă pe araci, niște bețe înalte puse lângă ea.'),
  P('castravete', 'Castravete', '🥒', 'fruct', [5, 6], 'gradina', 12, 2, 2,
    'Castravetele are foarte multă apă în el. Iarna mâncăm castraveți puși la murat de vara.'),
  P('dovlecel', 'Dovlecel', '🥒', 'fruct', [5, 6], 'gradina', 12, 2, 2,
    'O singură plantă de dovlecel poate da foarte mulți dovlecei într-o vară. Florile lui sunt galbene și mari.'),
  P('busuioc', 'Busuioc', '🌿', 'frunza', [5, 6], 'gradina', 10, 2, 2,
    'Busuiocul are frunze care miros puternic și frumos. Este o plantă prețuită în tradițiile românești.'),
  P('varza', 'Varză', '🥬', 'frunza', [6, 7], 'gradina', 16, 2, 2,
    'Căpățâna de varză e făcută din frunze strânse una peste alta. Varza de toamnă se pune în grădină vara.'),
  P('marar', 'Mărar', '🌿', 'frunza', [4, 5, 6, 7, 8], 'gradina', 7, 1, 1,
    'Mărarul are frunze subțiri ca firul de ață. Le punem în ciorbe și în salate.'),
  P('capsuni', 'Căpșuni', '🍓', 'fruct', [8, 9], 'gradina', 16, 2, 3,
    'Căpșunii fac „mustăți”, niște tulpini lungi din care cresc plante noi. Se pun în grădină la sfârșit de vară.'),
  P('usturoi', 'Usturoi', '🧄', 'tulpina', [9, 10], 'gradina', 16, 2, 2,
    'Căpățâna de usturoi este un bulb: o tulpină foarte scurtă, sub pământ, cu frunze groase (cățeii) care țin hrană.'),
  P('lalea', 'Lalea', '🌷', 'floare', [9, 10, 11], 'gradina', 14, 2, 2,
    'Bulbii de lalea se pun în pământ toamna. Stau sub zăpadă toată iarna și înfloresc primăvara.'),
  P('narcisa', 'Narcisă', '🌼', 'floare', [9, 10], 'gradina', 14, 2, 2,
    'Narcisa crește tot dintr-un bulb pus toamna. Înflorește primăvara, galbenă sau albă.'),
  P('ghiocel', 'Ghiocel', '🤍', 'floare', [9, 10], 'gradina', 12, 2, 2,
    'Bulbii de ghiocel se pun toamna. Ghioceii sunt printre primele flori care ies prin zăpadă, la sfârșitul iernii.'),
  P('grau', 'Grâu', '🌾', 'samanta', [9, 10, 11, 12], 'casa', 10, 1, 2,
    'Boabele de grâu sunt semințe; din ele se face făina. De Sfântul Andrei (30 noiembrie) se pune grâu la încolțit într-o farfurie, în casă.'),
  P('crenguta-cires', 'Crenguță de cireș', '🌸', 'floare', [11, 12], 'casa', 14, 2, 3,
    'De Sfântul Andrei se pun în apă, în casă, crenguțe de cireș sau de măr. La căldură, mugurii se deschid și pot înflori în jurul Anului Nou.'),
];
export const PLANTA = Object.fromEntries(PLANTE.map((p) => [p.id, p]));

const L = (nume, ic, anotimp, planta, vreme, sfat) => ({ nume, ic, anotimp, planta, vreme, sfat });
// luna 1..12: numele, anotimpul, planta lunii, vremea și ce se lucrează în grădină
export const LUNI = {
  1: L('Ianuarie', '❄️', 'iarna', 'zambila', 'Ger și zăpadă', 'Grădina doarme sub zăpadă. Zăpada ține pământul la căldură, ca o plapumă. Noi lucrăm în casă, la fereastră.'),
  2: L('Februarie', '🌨️', 'iarna', 'rosii', 'Încă e frig', 'Se seamănă răsadurile în casă: roșii, ardei, vinete. Au nevoie de lumină, așa că le punem la fereastră.'),
  3: L('Martie', '🌷', 'primavara', 'ridiche', 'Se încălzește', 'Vine primăvara! Pământul se dezgheață și semănăm primele legume care suportă răcoarea: spanac, salată, ridichi, mazăre.'),
  4: L('Aprilie', '🌦️', 'primavara', 'cartof', 'Ploi de primăvară', 'Se pun cartofii, se seamănă morcovii, porumbul și floarea-soarelui. Ploile udă grădina.'),
  5: L('Mai', '🌸', 'primavara', 'floarea-soarelui', 'Cald și înflorit', 'Răsadurile din casă se mută afară, iar noi semănăm fasole, castraveți și dovlecei.'),
  6: L('Iunie', '☀️', 'vara', 'busuioc', 'Zile lungi', 'Zilele sunt cele mai lungi din an. Plantele cresc repede; udăm seara, când nu mai arde soarele.'),
  7: L('Iulie', '🔥', 'vara', 'varza', 'Arșiță', 'E foarte cald: pământul se usucă repede, deci plantele au nevoie de mai multă apă. Culegem multe legume.'),
  8: L('August', '🌞', 'vara', 'capsuni', 'Cald, nopți mai răcoroase', 'E tot cald, plantele beau multă apă. Semănăm spanac și salată de toamnă și punem căpșuni.'),
  9: L('Septembrie', '🍂', 'toamna', 'usturoi', 'Se răcorește', 'Începe toamna. Culegem roadele verii și punem usturoi și bulbi de flori pentru primăvară.'),
  10: L('Octombrie', '🍁', 'toamna', 'lalea', 'Frunze colorate', 'Frunzele se îngălbenesc și cad. Punem bulbi de lalele, narcise și ghiocei, care vor dormi în pământ peste iarnă.'),
  11: L('Noiembrie', '🌫️', 'toamna', 'grau', 'Ceață și frig', 'Grădina se pregătește de iarnă. În casă punem grâu la încolțit și crenguțe în apă, de Sfântul Andrei.'),
  12: L('Decembrie', '⛄', 'iarna', 'crenguta-cires', 'Zăpadă și sărbători', 'Afară e iarnă, dar la fereastră cresc ceapă verde, pătrunjel și grâu. Crenguțele puse în apă pot înflori de Anul Nou.'),
};
export const ANOTIMPURI = {
  iarna: { nume: 'Iarna', ic: '❄️', luni: [12, 1, 2] },
  primavara: { nume: 'Primăvara', ic: '🌷', luni: [3, 4, 5] },
  vara: { nume: 'Vara', ic: '☀️', luni: [6, 7, 8] },
  toamna: { nume: 'Toamna', ic: '🍂', luni: [9, 10, 11] },
};
export const ARSITA = [7, 8]; // luni în care fiecare etapă are nevoie de o picătură în plus

/** Plantele care se pot pune în luna dată. */
export const plantePentru = (luna) => PLANTE.filter((p) => p.luni.includes(luna));
/** Picăturile cerute de o etapă, în luna dată. */
export const apaPentru = (p, luna) => p.apa + (ARSITA.includes(luna) ? 1 : 0);
/** Cât durează etapa (ms), după îngrășământul primit. */
export const durata = (p, grabit) => Math.max(0, Math.round(p.minute * 60000 * (1 - Math.min(grabit, GRABIRI) / GRABIRI)));
/** Câte straturi are copilul, după recolte. */
export const straturi = (recolte) => Math.min(STRATURI_MAX, STRATURI_START + Math.floor(recolte / RECOLTE_PE_STRAT));

/**
 * Crește un strat până la momentul `acum` (ms): trece la etapa următoare cât timp are toată apa și a trecut
 * timpul etapei. Întoarce un obiect nou { planta, etapa, apa, grabit, la }.
 */
export function creste(s, luna, acum) {
  const p = PLANTA[s.planta];
  if (!p) return s;
  const x = { ...s };
  while (x.etapa < GATA && x.apa >= apaPentru(p, luna) && acum >= x.la + durata(p, x.grabit)) {
    x.etapa += 1;
    x.apa = 0;
    x.grabit = 0;
    x.la = acum;
  }
  return x;
}

/** Ce poate face copilul acum la stratul acesta: 'planteaza' | 'uda' | 'ingrasa' | 'culege'. */
export function ceUrmeaza(s, luna) {
  if (!s?.planta) return 'planteaza';
  const p = PLANTA[s.planta];
  if (s.etapa >= GATA) return 'culege';
  if (s.apa < apaPentru(p, luna)) return 'uda';
  return s.grabit < GRABIRI ? 'ingrasa' : 'asteapta';
}
