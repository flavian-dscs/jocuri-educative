// Limba și literatura română, clasa a III-a: Cerem și oferim informații, pe larg – a solicita și a oferi o informație;
// întâi citim afișul sau programul, apoi întrebăm o persoană care știe; întrebarea închisă (da/nu) și întrebarea
// deschisă; cuvintele întrebătoare și ce informație aduce fiecare (cine, unde, când, cât, cum, de ce); pașii unei
// cereri de informații (salutul, de ce întrebăm, întrebarea, ascultăm, verificăm repetând, mulțumim); răspunsul
// exact, complet și ordonat (indicarea unui drum, pas cu pas); capcane: răspunsul vag, ghicitul, informațiile
// personale pe care nu le dăm necunoscuților, prea multe întrebări deodată; aplicăm la casa de bilete a unui muzeu.
// Dialogurile sunt originale. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-informatii-complet', baza: 'cl3-informatii', titlu: 'Cerem și oferim informații', icon: '❓', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-informatii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const ROLURI = [
  { k: 'so', e: '🙋', l: 'solicită informația', x: 170, y: 150, m: 100 },
  { k: 'of', e: '💁', l: 'oferă informația', x: 454, y: 150, m: 100 },
];
const DEFINITII = [
  { k: 'so', e: '🙋', x: 70, y: 120, m: 60 },
  { k: 'of', e: '💁', x: 70, y: 250, m: 60 },
  { k: 'd1', w: 'A solicita: a cere să afli ceva ce nu știi.', box: true, bg: '#bfdbfe', m: 20, x: 350, y: 120 },
  { k: 'd2', w: 'A oferi: a spune altcuiva ce știi sigur.', box: true, bg: '#bbf7d0', m: 20, x: 350, y: 250 },
];
const AFIS = [
  { k: 'af0', w: '🏊 Piscina orașului', box: true, bg: '#bfdbfe', m: 24, x: 312, y: 50 },
  ...coloanaCuv([
    ['af1', 'Luni – vineri: 8 – 20'],
    ['af2', 'Sâmbătă: 9 – 14'],
    ['af3', 'Duminică: închis'],
    ['af4', 'Bilet copii: 5 lei'],
    ['af5', 'Cursuri de înot: informații la recepție'],
  ], 115, { m: 20 }, 55),
];
const lumAfis = (chei) => cu(AFIS, chei, { lumina: true, bg: '#fde68a' });
const INCHISA_DESCHISA = [
  { k: 'h1', w: 'Întrebarea închisă', m: 22, c: '#fde68a', x: 160, y: 60 },
  { k: 'h2', w: 'Întrebarea deschisă', m: 22, c: '#fde68a', x: 464, y: 60 },
  { k: 'q1', w: 'Este deschisă piscina?', box: true, bg: '#fecdd3', m: 18, x: 160, y: 150 },
  { k: 'q2', w: 'Până la ce oră este deschisă?', box: true, bg: '#bbf7d0', m: 18, x: 464, y: 150 },
  { k: 'r1', w: 'Da.', box: true, m: 18, x: 160, y: 240 },
  { k: 'r2', w: 'Până la ora 20.', box: true, m: 18, x: 464, y: 240 },
];
const CUVINTE = [
  ['w1', 'cine? – o persoană', 165, 90], ['w2', 'unde? – un loc', 165, 190], ['w3', 'când? – un timp', 165, 290],
  ['w4', 'cât? – un număr, un preț', 460, 90], ['w5', 'cum? – un mod', 460, 190], ['w6', 'de ce? – un motiv', 460, 290],
].map(([k, w, x, y]) => ({ k, w, box: true, bg: '#e0f2fe', m: 21, x, y }));
const PASII = coloanaCuv([
  ['c1', '1. Salutul: Bună ziua! Mă scuzați.'],
  ['c2', '2. De ce întreb: Vreau să mă înscriu la înot.'],
  ['c3', '3. Întrebarea: În ce zile sunt cursurile?'],
  ['c4', '4. Ascult până la capăt.'],
  ['c5', '5. Verific: Deci luni și miercuri, la ora 17?'],
  ['c6', '6. Mulțumesc!'],
], 50, { m: 18 }, 60);
const TREI = coloanaCuv([
  ['t1', 'Exact: la ora 17, nu pe la cinci'],
  ['t2', 'Complet: ziua, ora și locul'],
  ['t3', 'Ordonat: întâi, apoi, la sfârșit'],
], 100, { m: 22, bg: '#bbf7d0' }, 100);
const DRUM = [
  { k: 'dt', w: 'Cum ajung la cabinetul medical?', m: 22, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['d1', '🚪 Ieși din clasă și o iei la dreapta.'],
    ['d2', '🪜 Urci scara până la etajul 1.'],
    ['d3', '➡️ A doua ușă pe stânga: cabinetul medical.'],
  ], 120, { m: 20 }, 100),
];
const BIB = [
  { k: 'bb', e: '📚', x: 312, y: 90, m: 90 },
  { k: 'bq', w: 'Aveți cărți cu planete?', box: true, m: 20, x: 312, y: 210 },
];
const BIB2 = [
  { k: 'bb', e: '📚', x: 312, y: 80, m: 80 },
  { k: 'bq', w: 'Aveți cărți cu planete?', box: true, tai: true, bg: '#fecaca', m: 18, x: 312, y: 190 },
  { k: 'bq2', w: 'Bună ziua! Fac un proiect despre planete.', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 260 },
  { k: 'bq3', w: 'Ce carte îmi recomandați și unde o găsesc?', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 325 },
];
const XO = [85, 240, 395, 550];
const ORAR = [
  ['Ziua', 'Ora 1', 'Ora 2', 'Ora 3'],
  ['Luni', 'Română', 'Matematică', 'Muzică'],
  ['Marți', 'Română', 'Educație fizică', 'Științe'],
  ['Joi', 'Matematică', 'Educație fizică', 'Arte'],
].flatMap((rand, i) => rand.map((w, j) => ({ k: `o${i}${j}`, w, box: true, bg: i === 0 || j === 0 ? '#fde68a' : '#f8fafc', m: 16, x: XO[j], y: 70 + i * 75 })));
const lumOrar = (chei) => cu(ORAR, chei, { lumina: true, bg: '#bbf7d0' });
const VAG = [
  { k: 'vh1', w: 'vag', m: 24, c: '#fecaca', x: 170, y: 50 },
  { k: 'vh2', w: 'exact', m: 24, c: '#bbf7d0', x: 454, y: 50 },
  ...[['pe acolo', 'în sala 2'], ['pe la prânz', 'la ora 12'], ['cândva, în mai', 'joi, 15 mai']].flatMap(([a, b], i) => [
    { k: `va${i}`, w: a, box: true, tai: true, bg: '#fecaca', m: 22, x: 170, y: 130 + i * 90 },
    { k: `vb${i}`, w: b, box: true, bg: '#bbf7d0', m: 22, x: 454, y: 130 + i * 90 },
  ]),
];
const GHICIT = [
  { k: 'ge', e: '🤔', x: 312, y: 70, m: 80 },
  { k: 'g1', w: 'E la etaj, clar!', box: true, tai: true, bg: '#fecaca', m: 22, x: 312, y: 190 },
  { k: 'g2', w: 'Nu știu sigur. Întrebați la secretariat.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 280 },
];
const PERSONALE = [
  { k: 'pt', w: '🔒 Nu spunem necunoscuților:', m: 24, c: '#fde68a', x: 312, y: 50 },
  ...coloanaCuv([['pp1', 'adresa de acasă'], ['pp2', 'parola'], ['pp3', 'când suntem singuri acasă']], 125, { m: 22, bg: '#fecaca' }, 65),
  { k: 'pr', w: 'Întrebați un adult, vă rog.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 350 },
];
const PE_RAND = [
  { k: 'pr1', w: 'Când începe, cât costă și ce să aduc?', box: true, tai: true, bg: '#fecaca', m: 18, x: 312, y: 70 },
  ...coloanaCuv([['pr2', 'Când începe cursul?'], ['pr3', 'Cât costă?'], ['pr4', 'Ce trebuie să aduc?']], 170, { m: 20, bg: '#bbf7d0' }, 70),
];
const DIALOG = [
  { k: 'mt', w: '🏛️ La casa de bilete a muzeului', m: 22, c: '#fde68a', x: 312, y: 30 },
  ...coloanaCuv([
    ['m1', 'Ilinca: Bună ziua! Vin cu bunica. Cât costă un bilet pentru copii?'],
    ['m2', 'Casiera: Biletul pentru copii costă 5 lei, pentru adulți 10 lei.'],
    ['m3', 'Ilinca: Și până la ce oră este deschis muzeul?'],
    ['m4', 'Casiera: Până la ora 18. Turul cu ghid începe la ora 11.'],
    ['m5', 'Ilinca: Deci 5 lei și 10 lei, iar turul e la 11. Mulțumesc frumos!'],
  ], 90, { m: 15 }, 64),
];
const lumDialog = (chei) => cu(DIALOG, chei, { lumina: true, bg: '#fde68a' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg cum cerem și cum oferim informații. Le folosim în fiecare zi: la școală, la magazin, la bibliotecă sau pe stradă.' },
  { c: 'C', poza: 'gandeste', t: 'Eu întreb des: Unde e? Când e? Dar uneori tot nu aflu ce îmi trebuie.' },
  { c: 'B', poza: 'arata', t: 'Atunci poate că întrebarea sau persoana n-au fost potrivite. Într-o discuție avem două roluri: cel care cere informația și cel care o oferă. Azi le învățăm pe amândouă.', s: { obiecte: ROLURI } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Doi termeni importanți. A solicita o informație înseamnă a cere să afli ceva ce nu știi. A oferi o informație înseamnă a spune altcuiva ceva ce știi sigur.', s: { obiecte: DEFINITII } },
  { c: 'B', poza: 'arata', t: 'Înainte să întrebăm, ne uităm: poate informația e deja scrisă, pe un afiș, pe un orar sau pe programul de lucru de la ușă. Uite afișul piscinei din oraș.', s: { obiecte: AFIS } },
  { c: 'B', q: { text: 'Uită-te la afiș. Poți merge duminică la piscină?', rostit: null, var: ['nu, e închis', 'da, de la ora nouă', 'da, toată ziua'], corect: 'nu, e închis', bine: 'Bravo! Afișul spune: duminică, închis. Ai aflat informația direct de pe afiș, fără să întrebi pe nimeni.', rau: 'Caută rândul care începe cu duminică. Scrie acolo: închis. Deci duminică nu putem merge.' }, s: { obiecte: lumAfis('af3') } },
  { c: 'B', poza: 'arata', t: 'Întrebările sunt de două feluri. Întrebarea închisă primește doar da sau nu: Este deschisă piscina? Întrebarea deschisă cere mai multe informații: Până la ce oră este deschisă?', s: { obiecte: INCHISA_DESCHISA } },
  { c: 'B', poza: 'arata', t: 'Întrebările deschise încep cu un cuvânt întrebător. Fiecare aduce alt fel de informație. Cine aduce o persoană, unde un loc, când un timp, cât un număr sau un preț, cum un mod, iar de ce un motiv.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Vrei să afli motivul pentru care piscina e închisă azi. Cu ce cuvinte începi întrebarea?', rostit: null, var: ['De ce', 'Când', 'Cât'], corect: 'De ce', bine: 'Corect! De ce cere un motiv: De ce este închisă piscina azi?', rau: 'Când cere un timp, iar cât un număr. Motivul îl aflăm cu de ce: De ce este închisă piscina azi?' }, s: { obiecte: cu(CUVINTE, 'w6', { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', poza: 'arata', t: 'Pentru cursurile de înot, afișul ne trimite la recepție. Acolo cerem informația într-o anumită ordine. Începem cu salutul și o formulă de politețe: Bună ziua! Mă scuzați. Apoi spunem de ce întrebăm: Vreau să mă înscriu la înot.', s: { obiecte: PASII.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Urmează întrebarea, clară și deschisă: În ce zile sunt cursurile? Apoi ascultăm răspunsul până la capăt, fără să întrerupem.', s: { obiecte: PASII.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Acum un pas nou și foarte util: verificăm dacă am înțeles. Repetăm pe scurt ce am aflat: Deci luni și miercuri, la ora șaptesprezece? Abia apoi mulțumim.', s: { obiecte: cu(PASII, ['c5', 'c6'], { lumina: true, bg: '#bbf7d0' }) } },
  { c: 'B', q: { text: 'De ce repetăm informația pe care am primit-o?', rostit: null, var: ['ca să verificăm', 'ca să-l plictisim', 'ca s-o uităm'], corect: 'ca să verificăm', bine: 'Bravo! Dacă am înțeles greșit o zi sau o oră, celălalt ne corectează pe loc.', rau: 'Repetăm ca să verificăm că am înțeles bine. Dacă am greșit ceva, celălalt ne corectează pe loc.' } },
  { c: 'B', poza: 'arata', t: 'Acum celălalt rol: oferim noi o informație. Un răspuns bun este exact, complet și ordonat. Exact înseamnă ora cinci, nu pe la cinci. Complet înseamnă ziua, ora și locul.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Ordonat înseamnă pas cu pas, mai ales când arătăm un drum. Ieși din clasă și o iei la dreapta. Apoi urci scara până la etajul întâi. Cabinetul medical este a doua ușă pe stânga.', s: { obiecte: DRUM } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Ești la bibliotecă și vrei o carte despre planete, pentru un proiect. Cum o întrebi pe doamna bibliotecară?', s: { obiecte: [{ k: 'bb', e: '📚', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Aveți cărți cu planete?', s: { obiecte: BIB } },
  { c: 'B', poza: 'arata', t: 'E un început, dar este o întrebare închisă: doamna poate spune doar da. Lipsesc salutul și motivul. Mai bine: Bună ziua! Fac un proiect despre planete. Ce carte îmi recomandați și unde o găsesc?', s: { obiecte: BIB2 } },
  { c: 'B', q: { text: 'Bibliotecara răspunde: Raftul trei, lângă fereastră. Cum verifici că ai înțeles?', rostit: null, var: ['Deci raftul trei, la fereastră?', 'Bine, pa!', 'Unde ziceați?'], corect: 'Deci raftul trei, la fereastră?', bine: 'Perfect! Ai repetat pe scurt informația. Dacă era raftul patru, doamna te-ar fi corectat.', rau: 'Verificăm repetând pe scurt: Deci raftul trei, la fereastră? Apoi mulțumim.' }, s: { obiecte: [{ k: 'bb', e: '📚', x: 312, y: 100, m: 90 }, { k: 'rs', w: 'Raftul 3, lângă fereastră.', box: true, bg: '#fde68a', m: 24, x: 312, y: 250 }] } },
  { c: 'B', poza: 'arata', t: 'Acum tu oferi o informație. Un coleg nou te întreabă: Când avem ora de educație fizică? Uite orarul clasei.', s: { obiecte: ORAR } },
  { c: 'C', poza: 'gandeste', t: 'Avem sport marți și joi.' },
  { c: 'B', poza: 'arata', t: 'Corect, dar poți fi și mai precis: Avem educație fizică marți și joi, la a doua oră, în sala de sport. Poți adăuga și ceva util: să-și aducă echipamentul!', s: { obiecte: lumOrar(['o22', 'o32']) } },
  { c: 'B', q: { text: 'Colegul întreabă: Ce ore avem luni? Care răspuns e complet?', rostit: null, var: ['Română, matematică și muzică.', 'Română și altele.', 'Nu mai știu.'], corect: 'Română, matematică și muzică.', bine: 'Bravo! Ai citit tot rândul de luni, în ordine. Colegul știe exact ce cărți să pună în ghiozdan.', rau: 'Citim tot rândul de luni: română, matematică și muzică. Un răspuns complet nu lasă nimic pe dinafară.' }, s: { obiecte: lumOrar(['o11', 'o12', 'o13']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este răspunsul vag. Cuvinte ca pe acolo, pe la prânz sau cândva nu ajută pe nimeni. Le înlocuim cu informații exacte: în sala doi, la ora douăsprezece.', s: { obiecte: VAG } },
  { c: 'B', q: { text: 'Care informație este exactă?', rostit: null, var: ['la ora douăsprezece', 'pe la prânz', 'cândva după-amiaza'], corect: 'la ora douăsprezece', bine: 'Corect! O oră precisă nu lasă loc de încurcături.', rau: 'Pe la prânz și cândva sunt vagi. Exact este: la ora douăsprezece.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană este ghicitul. Dacă nu știm sigur, nu spunem o părere ca și cum ar fi adevărată. Spunem sincer: Nu știu sigur. Și îndrumăm spre cine știe.', s: { obiecte: GHICIT } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: informațiile pe care nu le oferim. Unui necunoscut, pe stradă sau pe internet, nu îi spunem adresa de acasă, parola sau când suntem singuri acasă.', s: { obiecte: PERSONALE } },
  { c: 'B', q: { text: 'Un necunoscut te întreabă pe stradă unde locuiești. Ce faci?', rostit: null, var: ['nu spun și plec', 'îi spun adresa', 'îl conduc acasă'], corect: 'nu spun și plec', bine: 'Corect! Adresa de acasă nu o spunem necunoscuților. Plecăm și îi povestim unui adult de încredere.', rau: 'Adresa este o informație personală. Nu o spunem unui necunoscut: plecăm și îi povestim unui adult de încredere.' } },
  { c: 'B', poza: 'arata', t: 'Ultima capcană e a celui care întreabă: prea multe întrebări deodată. De obicei primești răspuns doar la una. Pune întrebările pe rând și ascultă fiecare răspuns.', s: { obiecte: PE_RAND } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum o întâmplare din viața reală. Ilinca merge cu bunica la muzeu. La casa de bilete, ea întreabă: Bună ziua! Vin cu bunica. Cât costă un bilet pentru copii?', s: { obiecte: lumDialog(['m1', 'm2']) } },
  { c: 'B', poza: 'arata', t: 'Casiera îi spune prețurile, iar Ilinca mai pune o întrebare: până la ce oră e deschis. La sfârșit, repetă pe scurt ce a aflat și mulțumește.', s: { obiecte: lumDialog(['m3', 'm4', 'm5']) } },
  { c: 'B', q: { text: 'Ce face Ilinca înainte să mulțumească?', rostit: null, var: ['verifică informația', 'cere o reducere', 'pleacă grăbită'], corect: 'verifică informația', bine: 'Bravo! Ea repetă: cinci lei, zece lei, turul la unsprezece. Așa e sigură că a înțeles.', rau: 'Ilinca repetă pe scurt prețurile și ora turului. Așa verifică dacă a înțeles bine.' }, s: { obiecte: lumDialog('m5') } },
  { c: 'B', q: { text: 'Câți lei plătesc împreună Ilinca și bunica?', rostit: null, var: [15, 10, 20], corect: 15, bine: 'Corect! Cinci lei pentru Ilinca și zece lei pentru bunica fac cincisprezece lei.', rau: 'Ilinca plătește cinci lei, ca un copil, iar bunica zece lei, ca un adult. Împreună fac cincisprezece lei.' }, s: { obiecte: lumDialog('m2') } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare întreb eu la ghișeu: salut, spun de ce întreb, pun întrebările pe rând și verific la sfârșit!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cerem și cum oferim informații.', s: { obiecte: [], card: { titlu: '⭐ Cerem și oferim informații', randuri: ['Întâi citim afișul, apoi întrebăm o persoană care știe.', 'Salutăm, spunem de ce întrebăm și punem întrebări deschise.', 'Verificăm repetând pe scurt ce am aflat, apoi mulțumim.', 'Răspundem exact, complet și în ordine.', 'Nu ghicim și nu dăm informații personale necunoscuților.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întrebăm clar și politicos, verificăm ce am aflat și răspundem exact, complet și în ordine.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește întrebarea la care răspundem doar cu da sau nu?', null, 'întrebare închisă', ['întrebare deschisă', 'întrebare lungă'], 'Închisă: doar da sau nu. Deschisă: mai multe informații.'),
    b('Ce cuvânt întrebător cere un loc?', null, 'unde', ['când', 'cine'], 'Unde cere un loc, când un timp, cine o persoană.'),
    b('Ce spui după ce primești informația?', null, 'Mulțumesc!', ['Gata.', 'Nimic.']),
    // mediu
    e('Care întrebare este deschisă?', null, 'Când începe filmul?', ['Începe filmul?', 'E film azi?'], 'Întrebarea deschisă începe cu un cuvânt întrebător: când, unde, cât.'),
    e('Care răspuns este exact?', null, 'la ora opt', ['pe la opt', 'dimineața devreme'], 'Exact înseamnă precis: o oră anume, un loc anume.'),
    e('Afli că excursia e vineri, la ora șapte. Cum verifici că ai înțeles?', null, 'Deci vineri, la șapte?', ['Bine.', 'Și ce dacă?'], 'Verificăm repetând pe scurt informația primită.'),
    // de gândire
    e('Cineva te întreabă cum ajunge la sala de sport. Care răspuns e ordonat?', null, 'Întâi la stânga, apoi sus.', ['Pe acolo, undeva.', 'Sus, cred, sau jos.'], 'Arătăm drumul pas cu pas: întâi, apoi, la sfârșit.'),
    e('Un necunoscut îți cere pe internet parola. Ce faci?', null, 'îi spun unui adult', ['îi dau parola', 'îi răspund imediat'], 'Parola și adresa nu le dăm necunoscuților. Anunțăm un adult din familie.'),
  ];
}
