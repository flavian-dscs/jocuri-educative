// Geografie, clasa a IV-a (varianta Integrală): Organizarea administrativă – județele. Județul și localitatea mea — toată
// lecția de la școală, spusă concis. Ce știm deja: regiunile istorice, orizontul local. Organizarea administrativă: de ce
// împărțim țara; 41 de județe și municipiul București; cel mai mare (Timiș) și cel mai mic (Ilfov). Reședința de județ,
// prefectura și consiliul județean; prescurtările de pe plăcuțele mașinilor; exemple de județe și reședințe. Localitățile
// urbane (municipii, orașe) și rurale (comune formate din sate, centrul de comună); primăria, primarul, consiliul local.
// Bucureștiul: municipiu și capitală, 6 sectoare, primarul general, înconjurat de Ilfov. Planul de descriere a unui județ –
// exemplul Prahovei (poziție și vecini, relief, ape, climă, resurse, activități, locuri de vizitat). Exersăm, capcane,
// fișa județului și a localității mele. Varianta De bază: cl4-geografie-judete-judetul-meu. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-judete-judetul-meu-integral', baza: 'cl4-geografie-judete-judetul-meu', titlu: 'Județele. Județul și localitatea mea', icon: '🏛️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-judete-judetul-meu'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Organizarea administrativă', 'Reședința de județ', 'Localitățile urbane și rurale', 'Municipiul București', 'Cum descriem un județ', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const ALB = (k, w, x, y, m = 18) => ({ k, w, x, y, m, c: '#ffffff' });
const ing = (lista) => lista.map((o) => (o.l && o.l.length > 12 ? { ...o, cls: 'ingust' } : o));

const PLACUTE = [et('pb', 'B', 110, 110, '#ffffff', 34), et('pc', 'CJ', 250, 110, '#ffffff', 34), et('pi', 'IS', 390, 110, '#ffffff', 34), et('pp', 'PH', 530, 110, '#ffffff', 34), et('pq', 'Ce înseamnă literele?', 312, 240, '#fde68a', 24)];
const STIM = [et('k1', '🗺️ regiunile istorice: Moldova, Oltenia…', 312, 70, '#fde68a', 19), ALB('k2', 'natura și obiceiurile lor, fără conducere proprie', 312, 120, 16), et('k3', '🏛️ județele: pentru conducerea țării', 312, 190, '#bfdbfe', 19), et('k4', '🏡 orizontul local: localitatea mea', 312, 260, '#bbf7d0', 19)];
const CLASA = ing([ob('c1', '🏫', 'școala: clase', 160, 130, 80), ob('c2', '🇷🇴', 'țara: județe', 464, 130, 80), ALB('c3', 'părți mai mici → se conduce mai ușor', 312, 270, 20)]);
const TARA = [et('t1', '🇷🇴 ROMÂNIA', 312, 60, '#bfdbfe', 26), et('t2', '41 de județe', 200, 150, '#fde68a', 24), et('t3', '+ municipiul București', 440, 150, '#fecaca', 24), et('t4', 'cel mai mare: Timiș · cel mai mic: Ilfov', 312, 235, '#fef3c7', 19), et('t5', 'organizarea administrativă', 312, 300, '#e5e7eb', 20)];
const INSTITUTII = ing([ob('i1', '🏛️', 'prefectura: prefectul', 160, 120, 74), ob('i2', '🗳️', 'consiliul județean: ales', 464, 120, 74), et('i3', 'în reședința de județ', 312, 260, '#fef3c7', 22)]);
const RESEDINTE = [
  et('j0', 'la fel ca județul', 160, 40, '#bbf7d0', 18), et('j1', 'Iași (IS) → Iași', 160, 90, '#fef3c7', 17), et('j2', 'Constanța (CT) → Constanța', 160, 135, '#fef3c7', 17), et('j3', 'Brașov (BV) → Brașov', 160, 180, '#fef3c7', 17), et('j4', 'Suceava (SV) → Suceava', 160, 225, '#fef3c7', 17),
  et('j5', 'alt nume', 464, 40, '#fecaca', 18), et('j6', 'Dolj (DJ) → Craiova', 464, 90, '#fef3c7', 17), et('j7', 'Prahova (PH) → Ploiești', 464, 135, '#fef3c7', 17), et('j8', 'Argeș (AG) → Pitești', 464, 180, '#fef3c7', 17), et('j9', 'Bihor (BH) → Oradea', 464, 225, '#fef3c7', 17),
  et('j10', 'Cluj (CJ) → Cluj-Napoca · Timiș (TM) → Timișoara', 312, 290, '#fef3c7', 16), et('j11', 'Mureș (MS) → Târgu Mureș', 312, 330, '#fef3c7', 16),
];
const LOCALITATI = ing([
  et('u0', 'URBANE', 160, 45, '#bfdbfe', 24), ob('u1', '🏙️', 'municipii: orașe mari', 100, 150, 62), ob('u2', '🏘️', 'orașe', 230, 150, 62),
  et('r0', 'RURALE', 464, 45, '#bbf7d0', 24), ob('r1', '🏛️', 'comuna', 400, 150, 62), ob('r2', '🏡🏡🏡', 'satele ei', 530, 150, 40),
  et('pr', '🏛️ primăria: primarul și consiliul local', 312, 280, '#fef3c7', 19),
]);
const VIATA = ing([ob('v1', '🏢', 'oraș: blocuri, fabrici, spitale', 160, 120, 74), ob('v2', '🏡', 'sat: case cu curți și grădini', 464, 120, 74), et('v3', 'la oraș: fabrici, birouri, magazine', 160, 260, '#bfdbfe', 16), et('v4', 'la sat: mai ales agricultură', 464, 260, '#bbf7d0', 16)]);
const COMUNA = ing([ob('k1', '🏛️', 'centrul de comună', 312, 100, 70), ob('k2', '🏡', 'sat', 150, 230, 54), ob('k3', '🏡', 'sat', 312, 250, 54), ob('k4', '🏡', 'sat', 474, 230, 54), et('k5', 'o comună: unul sau mai multe sate', 312, 330, '#bbf7d0', 18)]);
const BUC = [et('b1', 'municipiul București: capitala', 312, 70, '#fecaca', 22), et('b2', 'nu face parte din niciun județ', 312, 130, '#fef3c7', 19), et('b3', '6 sectoare, fiecare cu primăria lui', 312, 190, '#fef3c7', 19), et('b4', 'primarul general: pentru tot orașul', 312, 250, '#fef3c7', 19), et('b5', 'în jurul lui: județul Ilfov', 312, 310, '#bbf7d0', 19)];
const PLAN = [
  et('x1', '📍 poziția, vecinii', 120, 60, '#fde68a', 17), et('x2', '⛰️ relieful', 312, 60, '#fed7aa', 17), et('x3', '💧 apele', 504, 60, '#bfdbfe', 17),
  et('x4', '🌤️ clima', 120, 120, '#e0f2fe', 17), et('x5', '🛢️ resursele', 312, 120, '#fef3c7', 17), et('x6', '🏭 activitățile', 504, 120, '#e5e7eb', 17),
  et('x7', '🏙️ localitățile, reședința', 200, 180, '#f8fafc', 17), et('x8', '🏰 locuri de vizitat', 424, 180, '#e9d5ff', 17),
];
const PRAHOVA = [
  et('y1', '📍 sud, la sud de Carpați', 312, 45, '#fde68a', 18), et('y2', 'vecini: Brașov, Buzău, Ialomița, Ilfov, Dâmbovița', 312, 92, '#fde68a', 16),
  et('y3', '⛰️ munți: Bucegi, Ciucaș · Subcarpați · câmpie', 312, 140, '#fed7aa', 17), et('y4', '💧 râurile Prahova și Teleajen', 312, 188, '#bfdbfe', 17),
  et('y5', '🛢️ petrol · 🧂 sare la Slănic · livezi, vii', 312, 236, '#fef3c7', 17), et('y6', '🏙️ reședința: Ploiești (rafinării)', 312, 284, '#e5e7eb', 17),
  et('y7', '🏰 Sinaia (Castelul Peleș), Bușteni, Azuga', 312, 332, '#e9d5ff', 17),
];
const POTRIVIRE = (t) => [et('pt', t, 312, 100, '#fde68a', 24), ob('pq', '🔍', '', 312, 220, 80)];
const CAPCANE = [et('c1', 'reședința nu are mereu numele județului', 312, 60, '#fecaca', 19), et('c2', 'Bucureștiul NU este județ', 312, 125, '#fecaca', 19), et('c3', 'comuna NU este un singur sat', 312, 190, '#fecaca', 19), et('c4', 'regiunea NU este județ: are mai multe județe', 312, 255, '#fecaca', 19)];
const FISA_J = [et('f0', '📝 FIȘA JUDEȚULUI MEU', 312, 35, '#fde68a', 22), ALB('f1', 'Județul: ……  Prescurtarea: ……', 312, 85), ALB('f2', 'Reședința: ……  Vecini: ……', 312, 125), ALB('f3', 'Relief și ape: ……', 312, 165), ALB('f4', 'Resurse și activități: ……', 312, 205), ALB('f5', 'Locuri de vizitat: ……', 312, 245), ALB('f6', 'Localitatea mea: municipiu / oraș / comună: ……', 312, 290)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Azi învățăm toată lecția despre cum este împărțită țara noastră: județele, localitățile și cum îți prezinți județul și localitatea ta.', s: { obiecte: [ob('s1', '🗺️', '', 312, 150, 140), et('s2', 'Județul și localitatea mea', 312, 290, '#fde68a', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Pe plăcuțele mașinilor scrie B, CJ, IS sau PH. Mereu m-am întrebat ce înseamnă!', s: { obiecte: PLACUTE } },
  { c: 'B', poza: 'bucuros', t: 'Literele arată județul mașinii. Până la finalul lecției le vei înțelege pe toate!' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Știi regiunile istorice: Moldova, Oltenia, Transilvania și celelalte. Ele au natura și obiceiurile lor, dar nu au o conducere proprie. Pentru conducere, țara este împărțită altfel: în județe.', s: { obiecte: STIM } },
  { c: 'B', poza: 'arata', t: 'Știi și orizontul local: localitatea ta, cu străzile, școala și primăria ei. Azi le legăm pe toate: localitatea e în județ, iar județul e în țară.', s: { obiecte: cu(STIM, 'k4', { lumina: true }) } },
  { c: 'B', q: { text: 'Care este mai mare, de obicei?', var: ['regiunea, care are mai multe județe', 'județul, care are mai multe regiuni', 'sunt la fel'], corect: 'regiunea, care are mai multe județe', bine: 'Corect! O regiune cuprinde mai multe județe.', rau: 'Regiunea este mare și cuprinde mai multe județe.' }, s: { obiecte: STIM } },

  // Organizarea administrativă
  { cap: 2, c: 'B', poza: 'arata', t: 'O școală mare e împărțită în clase, ca să fie organizată mai ușor. La fel, o țară e împărțită în părți mai mici, ca să fie condusă mai bine. Această împărțire se numește organizarea administrativă.', s: { obiecte: CLASA } },
  { c: 'B', poza: 'arata', t: 'România are patruzeci și unu de județe și, pe lângă ele, municipiul București, capitala țării.', s: { obiecte: TARA } },
  { c: 'B', poza: 'arata', t: 'Județele sunt foarte diferite. Unele au munți, altele câmpie, deal sau mare. Cel mai mare județ este Timiș, în vest, iar cel mai mic este Ilfov, în jurul Bucureștiului.', s: { obiecte: cu(TARA, 't4', { lumina: true }) } },
  { c: 'B', q: { text: 'Câte județe are România, fără municipiul București?', var: [41, 40, 50], corect: 41, bine: 'Corect! Patruzeci și unu de județe și, separat, municipiul București.', rau: 'România are patruzeci și unu de județe. Municipiul București se socotește separat.' }, s: { obiecte: TARA } },
  { c: 'B', q: { text: 'Cum se numește împărțirea țării în județe?', var: ['organizare administrativă', 'treaptă de relief', 'regiune istorică'], corect: 'organizare administrativă', bine: 'Bravo!', rau: 'Treptele de relief țin de natură, regiunile istorice de istorie. Împărțirea în județe este organizarea administrativă.' }, s: { obiecte: CLASA } },

  // Reședința de județ
  { cap: 3, c: 'B', poza: 'arata', t: 'Fiecare județ are un oraș principal, numit reședința de județ. Acolo este prefectura, condusă de prefect, care reprezintă Guvernul în județ. Tot acolo este consiliul județean, ales de locuitori, care se îngrijește de drumurile, spitalele și școlile județului.', s: { obiecte: INSTITUTII } },
  { c: 'B', poza: 'arata', t: 'Unele reședințe au același nume ca județul: Iași, Constanța, Brașov, Suceava. Altele au alt nume: județul Dolj are reședința la Craiova, Prahova la Ploiești, Argeș la Pitești, Bihor la Oradea.', s: { obiecte: RESEDINTE } },
  { c: 'B', poza: 'arata', t: 'Fiecare județ are și o prescurtare de două litere, scrisă pe plăcuțele mașinilor: CJ pentru Cluj, DJ pentru Dolj, TM pentru Timiș. Bucureștiul are o singură literă: B.', s: { obiecte: PLACUTE } },
  { c: 'C', poza: 'gandeste', t: 'Deci PH înseamnă județul Prahova, iar reședința lui e Ploiești. Numele nu seamănă deloc!' },
  { c: 'B', q: { text: 'Care este reședința județului Prahova?', var: ['Ploiești', 'Craiova', 'Brașov'], corect: 'Ploiești', bine: 'Bravo!', rau: 'Craiova e reședința județului Dolj, iar Brașovul a județului Brașov. Reședința Prahovei este Ploiești.' }, s: { obiecte: cu(RESEDINTE, 'j7', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde se află prefectura și consiliul județean?', var: ['în reședința de județ', 'în fiecare sat', 'în altă țară'], corect: 'în reședința de județ', bine: 'Corect! În orașul principal al județului.', rau: 'Prefectura și consiliul județean sunt în orașul principal, reședința de județ.' }, s: { obiecte: INSTITUTII } },

  // Localitățile urbane și rurale
  { cap: 4, c: 'B', poza: 'arata', t: 'Un județ cuprinde multe localități. Localitățile urbane sunt orașele; cele mai mari și mai importante se numesc municipii. Localitățile rurale sunt satele. Unul sau mai multe sate vecine formează o comună.', s: { obiecte: LOCALITATI } },
  { c: 'B', poza: 'arata', t: 'În orașe sunt blocuri, fabrici, magazine mari, spitale, iar mulți oameni lucrează în fabrici și birouri. În sate, casele au curți și grădini, iar mulți oameni lucrează în agricultură.', s: { obiecte: VIATA } },
  { c: 'B', poza: 'arata', t: 'Orașul, municipiul și comuna au fiecare o primărie. Primarul și consiliul local sunt aleși de locuitori și au grijă de străzi, iluminat, parcuri, școli și curățenie.', s: { obiecte: cu(LOCALITATI, 'pr', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Primăria unei comune stă în satul principal, numit centrul de comună. Comuna poartă de obicei numele acestui sat.', s: { obiecte: COMUNA } },
  { c: 'B', q: { text: 'Satele sunt localități:', var: ['rurale', 'urbane', 'municipii'], corect: 'rurale', bine: 'Corect! Ele sunt grupate în comune.', rau: 'Orașele și municipiile sunt urbane. Satele sunt localități rurale.' }, s: { obiecte: LOCALITATI } },
  { c: 'B', q: { text: 'Mai multe sate vecine, conduse de aceeași primărie, formează:', var: ['o comună', 'un municipiu', 'un județ'], corect: 'o comună', bine: 'Bravo!', rau: 'Municipiul este un oraș mare, iar județul e mult mai mare. Satele vecine formează o comună.' }, s: { obiecte: COMUNA } },

  // Municipiul București
  { cap: 5, c: 'B', poza: 'arata', t: 'Bucureștiul este deosebit. Nu face parte din niciun județ: este municipiu și capitala țării. E atât de mare, încât e împărțit în șase sectoare, fiecare cu primăria lui, iar primarul general se ocupă de tot orașul. În jurul lui se află județul Ilfov.', s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Câte unități are România dacă socotim județele și municipiul București?', var: [42, 41, 40], corect: 42, bine: 'Corect! Patruzeci și unu de județe plus Bucureștiul fac patruzeci și două.', rau: 'Patruzeci și unu de județe și, separat, municipiul București: patruzeci și unu plus unu fac patruzeci și două.' }, s: { obiecte: BUC } },
  { c: 'B', q: { text: 'Ce județ se află în jurul Bucureștiului?', var: ['Ilfov', 'Timiș', 'Cluj'], corect: 'Ilfov', bine: 'Bravo! Ilfov, cel mai mic județ.', rau: 'Timiș e în vest, Clujul în Transilvania. În jurul Bucureștiului este județul Ilfov.' }, s: { obiecte: cu(BUC, 'b5', { lumina: true }) } },

  // Cum descriem un județ
  { cap: 6, c: 'B', poza: 'arata', t: 'Ca să descriem un județ, urmăm un plan: poziția și vecinii, relieful, apele, clima, resursele, activitățile oamenilor, localitățile și locurile de vizitat.', s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Exemplu: județul Prahova. Se află în sudul țării, la sud de Carpați. Se învecinează cu județele Brașov, Buzău, Ialomița, Ilfov și Dâmbovița.', s: { obiecte: cu(PRAHOVA, ['y1', 'y2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Relieful coboară în trepte: în nord sunt munți, ca Bucegii și Ciucașul, la mijloc Subcarpații, în sud câmpia. Îl străbat râurile Prahova și Teleajen. Sus clima e rece, iar la câmpie e mai cald.', s: { obiecte: cu(PRAHOVA, ['y3', 'y4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Din Prahova se scoate petrol de foarte mult timp, prelucrat în rafinăriile din Ploiești, reședința județului. La Slănic este o salină mare. Pe dealuri sunt livezi și vii.', s: { obiecte: cu(PRAHOVA, ['y5', 'y6'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe Valea Prahovei sunt stațiuni de munte: Sinaia, Bușteni, Azuga. La Sinaia, turiștii vizitează Castelul Peleș.', s: { obiecte: cu(PRAHOVA, 'y7', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce resursă se scoate de foarte mult timp din județul Prahova?', var: ['petrol', 'aur', 'pește de mare'], corect: 'petrol', bine: 'Bravo! Și se prelucrează la Ploiești.', rau: 'Prahova nu are mare, iar aurul vine din Apuseni. Prahova este cunoscută pentru petrol.' }, s: { obiecte: PRAHOVA } },
  { c: 'B', q: { text: '„Se învecinează cu județele Brașov și Buzău.” Ce parte a planului este aceasta?', var: ['poziția și vecinii', 'resursele', 'locurile de vizitat'], corect: 'poziția și vecinii', bine: 'Corect! Vecinii arată unde se află județul.', rau: 'Județele vecine țin de poziție: arată unde se află județul.' }, s: { obiecte: cu(PLAN, 'x1', { lumina: true }) } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Exersăm cu plăcuțele. Îți spun o prescurtare, iar tu găsești județul și reședința lui. Prima: CT.', s: { obiecte: POTRIVIRE('CT → ?') } },
  { c: 'C', poza: 'bucuros', t: 'CT seamănă cu Constanța. Iar reședința are același nume: orașul Constanța, la mare!', s: { obiecte: cu(RESEDINTE, 'j2', { lumina: true }) } },
  { c: 'B', q: { text: 'Prescurtarea DJ este a județului Dolj. Care este reședința lui?', var: ['Craiova', 'Dolj', 'Ploiești'], corect: 'Craiova', bine: 'Corect!', rau: 'Nu există un oraș numit Dolj. Reședința județului Dolj este Craiova.' }, s: { obiecte: POTRIVIRE('DJ → Dolj → ?') } },
  { c: 'B', q: { text: 'Prescurtarea IS aparține județului:', var: ['Iași', 'Ilfov', 'Ialomița'], corect: 'Iași', bine: 'Bravo! Cu reședința tot la Iași.', rau: 'Ilfov și Ialomița încep tot cu I, dar IS este județul Iași.' }, s: { obiecte: POTRIVIRE('IS → ?') } },
  { c: 'B', poza: 'arata', t: 'Acum capcanele. Reședința nu are mereu numele județului: verificăm pe hartă, nu ghicim. Bucureștiul nu este județ. Comuna nu este un singur sat. Iar regiunea nu este județ: ea cuprinde mai multe județe.', s: { obiecte: CAPCANE } },
  { c: 'B', q: { text: 'Județul Argeș are reședința la:', var: ['Pitești', 'Argeș', 'Brașov'], corect: 'Pitești', bine: 'Bravo!', rau: 'Nu există orașul Argeș, iar Brașovul e în județul Brașov. Reședința județului Argeș este Pitești.' }, s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum e rândul tău, {nume}. Completează în caiet fișa județului tău, după plan. Te ajută o hartă a județului sau un adult din familie.', s: { obiecte: FISA_J } },
  { c: 'C', poza: 'bucuros', t: 'Eu încep cu prescurtarea: o văd pe plăcuța mașinii noastre! Apoi caut reședința și vecinii pe hartă.' },
  { c: 'B', poza: 'arata', t: 'La final, scrie despre localitatea ta: e municipiu, oraș sau comună? Ce râu trece pe acolo? Ce clădire importantă are: un muzeu, o cetate, o biserică veche, un parc?', s: { obiecte: cu(FISA_J, 'f6', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce rând al fișei scrii că în județ se scoate petrol?', var: ['resurse și activități', 'reședința', 'locuri de vizitat'], corect: 'resurse și activități', bine: 'Corect! Petrolul este o resursă.', rau: 'Petrolul este o bogăție a pământului, adică o resursă.' }, s: { obiecte: cu(FISA_J, 'f4', { lumina: true }) } },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre județe și localități.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Organizarea administrativă: împărțirea țării ca să fie condusă mai ușor.', 'România: 41 de județe și municipiul București (6 sectoare).', 'Reședința de județ: prefectura (prefectul) și consiliul județean.', 'Prescurtări: CJ – Cluj, DJ – Dolj (Craiova), PH – Prahova (Ploiești).', 'Urbane: municipii și orașe. Rurale: comune, formate din sate.', 'Primăria: primarul și consiliul local, aleși de locuitori.', 'Planul județului: poziție, relief, ape, climă, resurse, activități, localități.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['județ: parte a țării, cu conducerea ei', 'reședință de județ: orașul principal al județului', 'prefect: reprezentantul Guvernului în județ', 'municipiu: oraș mare și important', 'comună: unul sau mai multe sate, cu o primărie', 'urban / rural: de oraș / de sat'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Organizarea administrativă este împărțirea țării în părți mai mici, ca să fie condusă mai ușor.',
    'România are 41 de județe și municipiul București (capitala, împărțit în 6 sectoare, înconjurat de județul Ilfov). Cel mai mare județ este Timiș, cel mai mic, Ilfov.',
    'Fiecare județ are o reședință de județ, unde sunt prefectura (condusă de prefect) și consiliul județean. Exemple: Dolj – Craiova, Prahova – Ploiești, Argeș – Pitești, Iași – Iași.',
    'Fiecare județ are o prescurtare pe plăcuțele mașinilor (CJ, DJ, PH, IS); Bucureștiul are litera B.',
    'Localitățile urbane sunt municipiile și orașele; cele rurale sunt satele, grupate în comune. Primăria este condusă de primar, ales de locuitori, împreună cu consiliul local.',
    'Un județ se descrie după plan: poziția și vecinii, relieful, apele, clima, resursele, activitățile, localitățile și locurile de vizitat.',
  ],
  cuvinte: [
    { cuvant: 'județ', sens: 'parte a țării, cu conducerea ei' },
    { cuvant: 'reședință de județ', sens: 'orașul principal al unui județ' },
    { cuvant: 'prefect', sens: 'reprezentantul Guvernului într-un județ' },
    { cuvant: 'municipiu', sens: 'oraș mare și important' },
    { cuvant: 'comună', sens: 'unul sau mai multe sate conduse de aceeași primărie' },
    { cuvant: 'urban / rural', sens: 'de oraș / de sat' },
  ],
  intrebari: [
    { q: 'Câte județe are România și ce unitate se socotește separat?', r: '41 de județe; separat, municipiul București.' },
    { q: 'Care este reședința județului Dolj? Dar a județului Prahova?', r: 'Craiova; Ploiești.' },
    { q: 'Care este diferența dintre o localitate urbană și una rurală?', r: 'Urbane sunt orașele și municipiile; rurale sunt satele, grupate în comune.' },
  ],
};

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'România: patruzeci și unu de județe și municipiul București. Fiecare județ are o reședință.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Câte județe are România?', 41, [21, 61]),
    e('Ce literă are pe plăcuța mașinii municipiul București?', 'B', ['BU', 'MB'], 'Bucureștiul are o singură literă: B.'),
    e('Cine conduce primăria?', 'primarul', ['directorul școlii', 'pilotul'], 'Primarul este ales de locuitori.'),
    e('Satele sunt localități:', 'rurale', ['urbane', 'municipii'], 'Rural înseamnă de sat.'),
    // mediu
    e('Reședința județului Dolj este:', 'Craiova', ['Pitești', 'Iași'], 'Doljul are reședința la Craiova.'),
    e('O comună este formată din:', 'unul sau mai multe sate', ['mai multe orașe', 'mai multe județe'], 'Satele vecine sunt grupate în comune.'),
    e('Orașele mari și importante se numesc:', 'municipii', ['comune', 'sate'], 'Municipiile sunt localități urbane mari.'),
    e('Care este cel mai mare județ al României?', 'Timiș', ['Ilfov', 'Prahova'], 'Timișul, din vest, e cel mai mare; Ilfovul e cel mai mic.'),
    e('În câte sectoare este împărțit Bucureștiul?', 6, [3, 10], 'Bucureștiul are șase sectoare.'),
    e('Prefectura se află:', 'în reședința de județ', ['în fiecare sat', 'la mare'], 'Prefectul lucrează în orașul principal al județului.'),
    // de gândire
    e('Ce județ are prescurtarea PH și reședința la Ploiești?', 'Prahova', ['Iași', 'Constanța'], 'PH înseamnă Prahova.'),
    e('Bucureștiul este:', 'municipiu și capitală, nu județ', ['un sat din Ilfov', 'județul cel mai mare'], 'Bucureștiul se socotește separat de cele patruzeci și unu de județe.'),
    e('Județul Argeș are reședința la:', 'Pitești', ['Argeș', 'Brașov'], 'Nu există orașul Argeș; reședința este Pitești.'),
    e('„Râurile Prahova și Teleajen” – ce parte din planul județului este?', 'apele', ['resursele', 'locurile de vizitat'], 'Râurile țin de ape.'),
  ];
}
