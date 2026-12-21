// Geografie, clasa a IV-a (varianta Completă): Organizarea administrativă – județele, județul și localitatea mea, pe larg.
// De ce împărțim țara; 41 de județe și municipiul București (împărțit în 6 sectoare, înconjurat de județul Ilfov); reședința de
// județ și instituțiile ei (prefectura, consiliul județean); prescurtările de pe plăcuțele mașinilor; localitățile urbane
// (municipii, orașe) și rurale (comune formate din sate), primăria, primarul și consiliul local; caracterizarea unui județ după
// un plan (poziție, relief, ape, climă, resurse, activități, obiective turistice) – exemplul Prahovei. Exersăm: județ –
// reședință – prescurtare. Capcane: reședința nu are mereu numele județului, Bucureștiul nu e județ, comuna nu e un sat.
// Aplicăm: fișa județului și a localității mele. Varianta De bază: cl4-geografie-judete-judetul-meu. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-judete-judetul-meu-complet', baza: 'cl4-geografie-judete-judetul-meu', titlu: 'Județele. Județul și localitatea mea', icon: '🏛️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-judete-judetul-meu'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });

const PLACUTE = [et('pb', 'B', 110, 110, '#ffffff', 34), et('pc', 'CJ', 250, 110, '#ffffff', 34), et('pi', 'IS', 390, 110, '#ffffff', 34), et('pp', 'PH', 530, 110, '#ffffff', 34), et('pq', 'Ce înseamnă literele?', 312, 240, '#fde68a', 24)];
const CLASA = [ob('c1', '🏫', 'școala: clase', 160, 130, 80), ob('c2', '🇷🇴', 'țara: județe', 464, 130, 80), ALB('c3', 'părți mai mici → se conduce mai ușor', 312, 270, 20)];
const TARA = [et('t1', '🇷🇴 ROMÂNIA', 312, 60, '#bfdbfe', 26), et('t2', '41 de județe', 200, 160, '#fde68a', 24), et('t3', '+ municipiul București', 440, 160, '#fecaca', 24), et('t4', 'organizarea administrativă', 312, 260, '#e5e7eb', 20)];
const INSTITUTII = [ob('i1', '🏛️', 'prefectura: prefectul', 160, 120, 74), ob('i2', '🗳️', 'consiliul județean: ales de oameni', 464, 120, 74), et('i3', 'în reședința de județ', 312, 260, '#fef3c7', 22)];
const RESEDINTE = [
  et('j1', 'Cluj (CJ) → Cluj-Napoca', 312, 45, '#fef3c7', 19), et('j2', 'Iași (IS) → Iași', 312, 95, '#fef3c7', 19), et('j3', 'Dolj (DJ) → Craiova', 312, 145, '#fef3c7', 19),
  et('j4', 'Prahova (PH) → Ploiești', 312, 195, '#fef3c7', 19), et('j5', 'Timiș (TM) → Timișoara', 312, 245, '#fef3c7', 19), et('j6', 'Constanța (CT) → Constanța', 312, 295, '#fef3c7', 19),
];
const LOCALITATI = [
  et('u0', 'URBANE', 160, 45, '#bfdbfe', 24), ob('u1', '🏙️', 'municipii: orașe mari', 100, 150, 62), ob('u2', '🏘️', 'orașe', 230, 150, 62),
  et('r0', 'RURALE', 464, 45, '#bbf7d0', 24), ob('r1', '🏡', 'comuna', 400, 150, 62), ob('r2', '🏡🏡🏡', 'satele ei', 530, 150, 40),
  et('pr', '🏛️ primăria: primarul și consiliul local', 312, 280, '#fef3c7', 19),
];
const BUC = [et('b1', 'municipiul București', 312, 90, '#fecaca', 24), et('b2', '6 sectoare', 312, 160, '#fef3c7', 22), et('b3', 'în jurul lui: județul Ilfov', 312, 230, '#bbf7d0', 22)];
const PLAN = [
  et('x1', '📍 poziția', 120, 60, '#fde68a', 18), et('x2', '⛰️ relieful', 312, 60, '#fed7aa', 18), et('x3', '💧 apele', 504, 60, '#bfdbfe', 18),
  et('x4', '🌤️ clima', 120, 120, '#e0f2fe', 18), et('x5', '🛢️ resursele', 312, 120, '#fef3c7', 18), et('x6', '🏭 activitățile', 504, 120, '#e5e7eb', 18),
  et('x7', '🏰 locuri de vizitat', 312, 180, '#e9d5ff', 18),
];
const PRAHOVA = [
  et('y1', '📍 sudul țării, la sud de Carpați', 312, 45, '#fde68a', 18), et('y2', '⛰️ Bucegi · Subcarpați · câmpie', 312, 95, '#fed7aa', 18),
  et('y3', '💧 râurile Prahova și Teleajen', 312, 145, '#bfdbfe', 18), et('y4', '🛢️ petrol, livezi, vii', 312, 195, '#fef3c7', 18),
  et('y5', '🏙️ reședința: Ploiești', 312, 245, '#e5e7eb', 18), et('y6', '🏰 Sinaia, Castelul Peleș', 312, 295, '#e9d5ff', 18),
];
const POTRIVIRE = (t) => [et('pt', t, 312, 100, '#fde68a', 24), ob('pq', '🔍', '', 312, 220, 80)];
const FISA = [et('f0', '📝 FIȘA JUDEȚULUI MEU', 312, 35, '#fde68a', 22), ALB('f1', 'Județul: ……  Prescurtarea: ……', 312, 85), ALB('f2', 'Reședința: ……', 312, 125), ALB('f3', 'Relief și ape: ……', 312, 165), ALB('f4', 'Resurse și activități: ……', 312, 205), ALB('f5', 'Locuri de vizitat: ……', 312, 245), ALB('f6', 'Localitatea mea: oraș / comună: ……', 312, 290)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi descoperim cum e împărțită țara noastră, ce este un județ și cum îți poți prezenta județul și localitatea.', s: { obiecte: [ob('s1', '🗺️', '', 312, 160, 140)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe plăcuțele mașinilor scrie B, CJ, IS sau PH. Mereu m-am întrebat ce înseamnă!', s: { obiecte: PLACUTE } },
  { c: 'B', poza: 'arata', t: 'Literele arată județul în care este înmatriculată mașina: B este Bucureștiul, CJ, Clujul, IS, Iașiul, iar PH, Prahova. Până la finalul lecției le vei înțelege pe toate.' },
  { c: 'B', q: { text: 'Ce arată literele de la începutul plăcuței de înmatriculare?', var: ['județul', 'culoarea mașinii', 'numele șoferului'], corect: 'județul', bine: 'Corect! Literele arată județul, iar B arată municipiul București.', rau: 'Literele nu au legătură cu culoarea sau cu șoferul. Ele arată județul în care e înmatriculată mașina.' }, s: { obiecte: PLACUTE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O școală mare e împărțită în clase, ca să fie organizată mai ușor. La fel, o țară e împărțită în părți mai mici, ca să fie condusă mai bine. Această împărțire se numește organizarea administrativă.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'România are patruzeci și unu de județe și, pe lângă ele, municipiul București, capitala țării.', s: { obiecte: TARA } },
  { c: 'B', q: { text: 'Cum se numește împărțirea țării în județe?', var: ['organizare administrativă', 'treaptă de relief', 'regiune istorică'], corect: 'organizare administrativă', bine: 'Bravo! Împărțirea în județe este organizarea administrativă a țării.', rau: 'Treptele de relief țin de natură, regiunile istorice, de istorie. Împărțirea în județe este organizarea administrativă.' } },
  { c: 'B', poza: 'arata', t: 'Fiecare județ are un oraș principal, numit reședința de județ. Acolo este prefectura, condusă de prefect, și consiliul județean, ales de locuitori. Ei se îngrijesc de drumurile, de spitalele și de școlile din județ.', s: { obiecte: INSTITUTII } },
  { c: 'B', poza: 'arata', t: 'Iată câteva județe, cu prescurtarea lor și cu reședința de județ. Unele reședințe au același nume ca județul, ca Iași și Constanța. Altele au alt nume, ca Ploiești, în Prahova.', s: { obiecte: RESEDINTE } },
  { c: 'B', q: { text: 'Care este reședința județului Timiș?', var: ['Timișoara', 'Cluj-Napoca', 'Craiova'], corect: 'Timișoara', bine: 'Corect! Timișoara este reședința județului Timiș.', rau: 'Cluj-Napoca este în județul Cluj, Craiova în Dolj. Reședința județului Timiș este Timișoara.' }, s: { obiecte: cu(RESEDINTE, 'j5', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un județ cuprinde localități urbane și rurale. Localitățile urbane sunt orașele; cele mai mari și mai importante se numesc municipii. Localitățile rurale sunt satele. Mai multe sate vecine formează o comună.', s: { obiecte: LOCALITATI } },
  { c: 'B', poza: 'arata', t: 'Orașul, municipiul și comuna au fiecare o primărie. Primarul și consiliul local sunt aleși de locuitori și au grijă de străzi, de iluminat, de parcuri și de curățenie.', s: { obiecte: cu(LOCALITATI, 'pr', { lumina: true }) } },
  { c: 'B', q: { text: 'Mai multe sate vecine, conduse de aceeași primărie, formează:', var: ['o comună', 'un municipiu', 'un județ'], corect: 'o comună', bine: 'Bravo! Comuna este formată din unul sau mai multe sate.', rau: 'Municipiul este un oraș mare, iar județul e mult mai mare. Satele vecine formează o comună.' } },
  { c: 'B', poza: 'arata', t: 'Bucureștiul este deosebit. Nu face parte din niciun județ: este municipiu și capitală. E atât de mare, încât e împărțit în șase sectoare, fiecare cu primăria lui. În jurul lui se află județul Ilfov.', s: { obiecte: BUC } },
  { c: 'B', poza: 'arata', t: 'Ca să descriem un județ, urmăm un plan: poziția, relieful, apele, clima, resursele, activitățile oamenilor și locurile de vizitat.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Exemplu: județul Prahova. Se află în sudul țării, la sud de Carpați. Are munți, ca Bucegii, are Subcarpați și are câmpie. Îl străbat râurile Prahova și Teleajen. Pe munte, clima e rece, iar la câmpie, mai caldă.', s: { obiecte: cu(PRAHOVA, ['y1', 'y2', 'y3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din Prahova se scoate petrol de foarte mult timp, iar pe dealuri sunt livezi și vii. Reședința este Ploiești. Pe Valea Prahovei sunt stațiuni de munte, iar la Sinaia, turiștii vizitează Castelul Peleș.', s: { obiecte: cu(PRAHOVA, ['y4', 'y5', 'y6'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm împreună. Îți spun o prescurtare de pe plăcuță, iar tu găsești județul și reședința lui. Prima: CT.', s: { obiecte: POTRIVIRE('CT → ?') } },
  { c: 'C', poza: 'gandeste', t: 'CT seamănă cu Constanța. Iar reședința are același nume: orașul Constanța, la mare!', s: { obiecte: cu(RESEDINTE, 'j6', { lumina: true }) } },
  { c: 'B', q: { text: 'Prescurtarea DJ este a județului Dolj. Care este reședința lui?', var: ['Craiova', 'Dolj', 'Ploiești'], corect: 'Craiova', bine: 'Corect! Reședința județului Dolj este Craiova.', rau: 'Nu există un oraș numit Dolj. Reședința județului Dolj este Craiova.' }, s: { obiecte: POTRIVIRE('DJ → Dolj → ?') } },
  { c: 'B', q: { text: 'Prescurtarea IS aparține județului:', var: ['Iași', 'Ilfov', 'Ialomița'], corect: 'Iași', bine: 'Bravo! IS este județul Iași, cu reședința tot la Iași.', rau: 'Ilfov și Ialomița încep tot cu I, dar IS este județul Iași.' }, s: { obiecte: POTRIVIRE('IS → ?') } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: reședința nu are mereu numele județului. Județul Dolj are reședința la Craiova, județul Argeș, la Pitești, iar județul Prahova, la Ploiești. Nu ghicim după nume: verificăm pe hartă.', s: { obiecte: [et('c1', 'Dolj → Craiova', 312, 90, '#fecaca', 22), et('c2', 'Argeș → Pitești', 312, 160, '#fecaca', 22), et('c3', 'Prahova → Ploiești', 312, 230, '#fecaca', 22)] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: Bucureștiul nu este un județ. Nu îl numărăm printre cele patruzeci și unu de județe. Este municipiul București, capitala, împărțit în sectoare.', s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Câte unități are România dacă socotim județele și municipiul București?', var: [42, 41, 40], corect: 42, bine: 'Corect! Patruzeci și unu de județe plus municipiul București fac patruzeci și două.', rau: 'Patruzeci și unu de județe și, separat, municipiul București: patruzeci și unu plus unu fac patruzeci și două.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: comuna nu este un singur sat. O comună poate avea mai multe sate, iar primăria stă în satul principal, numit centrul de comună.', s: { obiecte: [ob('k1', '🏛️', 'centrul de comună', 312, 110, 70), ob('k2', '🏡', 'sat', 150, 230, 54), ob('k3', '🏡', 'sat', 312, 250, 54), ob('k4', '🏡', 'sat', 474, 230, 54)] } },
  { c: 'B', q: { text: 'Județul Argeș are reședința la:', var: ['Pitești', 'Argeș', 'Brașov'], corect: 'Pitești', bine: 'Bravo! Reședința județului Argeș este Pitești.', rau: 'Nu există orașul Argeș, iar Brașovul e în județul Brașov. Reședința județului Argeș este Pitești.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Județul tău poate fi altul decât cele din exemple. Completează în caiet fișa județului tău, după plan. Te ajută o hartă a județului sau un adult din familie.', s: { obiecte: FISA } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep cu prescurtarea! O văd pe plăcuța mașinii noastre. Apoi caut reședința pe hartă.' },
  { c: 'B', poza: 'arata', t: 'Bună idee! La final, scrie și despre localitatea ta: e municipiu, oraș sau comună? Ce râu trece pe acolo? Ce clădire importantă are? Un muzeu, o biserică veche, o cetate, un parc?', s: { obiecte: cu(FISA, 'f6', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce rând al fișei scrii că în județ se scoate petrol?', var: ['resurse și activități', 'reședința', 'locuri de vizitat'], corect: 'resurse și activități', bine: 'Corect! Petrolul este o resursă.', rau: 'Petrolul este o bogăție a pământului, adică o resursă. Îl scrii la resurse și activități.' }, s: { obiecte: cu(FISA, 'f4', { lumina: true }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Județele', randuri: ['România: 41 de județe + municipiul București (6 sectoare).', 'Reședința de județ: prefectura și consiliul județean.', 'Urbane: municipii și orașe. Rurale: comune, formate din sate.', 'Primăria: primarul și consiliul local, aleși de locuitori.', 'Planul județului: poziție, relief, ape, climă, resurse, activități.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'România: patruzeci și unu de județe și municipiul București. Fiecare județ are o reședință.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte județe are România?', null, 41, [14, 50]),
    b('Reședința județului Cluj este:', null, 'Cluj-Napoca', ['Turda', 'Sibiu'], 'Clujul are reședința la Cluj-Napoca.'),
    b('Satele sunt localități:', null, 'rurale', ['urbane', 'municipii']),
    // mediu
    e('În câte sectoare este împărțit Bucureștiul?', null, 6, [4, 10], 'Bucureștiul are șase sectoare, fiecare cu primăria lui.'),
    e('Ce județ înconjoară Bucureștiul?', null, 'Ilfov', ['Iași', 'Cluj'], 'Bucureștiul e înconjurat de județul Ilfov.'),
    e('Cine reprezintă Guvernul în județ?', null, 'prefectul', ['primarul satului', 'directorul școlii'], 'Prefectul lucrează la prefectură, în reședința de județ.'),
    // de gândire
    e('Prescurtarea TM este a județului:', null, 'Timiș', ['Teleorman', 'Tulcea'], 'TM: Timiș, cu reședința la Timișoara.'),
    e('Care propoziție este adevărată?', null, 'O comună poate avea mai multe sate.', ['Bucureștiul este un județ.', 'Reședința are mereu numele județului.'], 'Comuna e formată din sate. Bucureștiul e municipiu, iar Doljul are reședința la Craiova.'),
    e('Cine alege primarul?', null, 'locuitorii localității', ['profesorii', 'turiștii'], 'Primarul și consiliul local sunt aleși de locuitori.'),
  ];
}
