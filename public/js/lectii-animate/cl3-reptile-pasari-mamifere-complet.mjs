// Științe ale naturii, clasa a III-a (varianta Completă): Grupele de animale (II) – căldura corpului (peștii, amfibienii
// și reptilele iau căldura din mediu; păsările și mamiferele au temperatura corpului constantă); reptilele (piele uscată
// cu solzi, năpârlirea, respiră numai prin plămâni, ouă cu coajă pe uscat, puii seamănă cu părinții; reptile din
// România, vipera); păsările (pene și puf, aripile – membrele din față, cioc fără dinți, ciocul și picioarele după
// hrană, ouă clocite, pui golași în cuib sau pui cu puf care umblă singuri); mamiferele (păr sau blană, pui vii hrăniți
// cu lapte, îngrijirea puilor; dinții după hrană: ierbivore, carnivore, omnivore); exersăm (ariciul cu țepi din păr,
// lebăda, gușterul, rața); capcanele (liliacul, pinguinul și struțul, delfinul și balena, ornitorincul care depune ouă);
// aplicăm: cheia de recunoaștere a vertebratelor, crocodilul, siguranța la șerpi și animalele ocrotite. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-reptile-pasari-mamifere-complet', baza: 'cl3-reptile-pasari-mamifere', titlu: 'Grupele de animale: reptile, păsări, mamifere', icon: '🦎', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-grupe-animale-reptile-pasari-mamifere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const fisa = (k, e, randuri, bg) => [ob(`${k}e`, e, '', 160, 190, 150), ...coloanaCuv(randuri.map((w, i) => [`${k}${i}`, w]), 80, { m: 20, bg }, 75, 450)];

const CALDURA = [
  et('h1', 'iau căldura din mediu', 160, 60, '#bfdbfe', 20), ob('h1e', '🐟🐸🦎', '', 160, 150, 54), et('h1t', 'reci când e frig afară', 160, 240, '#e0f2fe', 18),
  et('h2', 'își fac singure căldura', 464, 60, '#fecdd3', 20), ob('h2e', '🐦🐄', '', 464, 150, 54), et('h2t', 'temperatura corpului constantă', 464, 240, '#ffe4e6', 18),
];
const REPTILA = fisa('r', '🦎', ['piele uscată, cu solzi', 'năpârlește', 'respiră prin plămâni', 'ouă cu coajă, pe uscat'], '#d9f99d');
const PASARE = fisa('p', '🐦', ['pene și puf', 'aripi: membrele din față', 'cioc fără dinți', 'ouă clocite'], '#bfdbfe');
const CIOCURI = rand([['k1', '🐦', 'vrabia: cioc scurt, semințe'], ['k2', '🦆', 'rața: cioc lat, pielițe'], ['k3', '🦅', 'vulturul: cioc încovoiat']], 150, { m: 80 });
const PUI = [
  ob('u1', '🪺', 'pui golași, stau în cuib', 170, 150, 100), et('u1t', 'vrabia, porumbelul', 170, 270, '#e5e7eb', 20),
  ob('u2', '🐥', 'pui cu puf, umblă singuri', 454, 150, 100), et('u2t', 'găina, rața', 454, 270, '#fef3c7', 20),
];
const MAMIFER = fisa('m', '🐄', ['păr sau blană', 'nasc pui vii', 'îi hrănesc cu lapte', 'corp mereu cald'], '#fecdd3');
const DINTI = [
  ob('d1', '🐄', 'ierbivore: măsele late', 110, 150, 80),
  ob('d2', '🐺', 'carnivore: colți ascuțiți', 312, 150, 80),
  ob('d3', '🐻', 'omnivore: și colți, și măsele', 514, 150, 80),
];
const EXERSAM = rand([['x1', '🦔', 'ariciul'], ['x2', '🦢', 'lebăda'], ['x3', '🦎', 'gușterul']], 150, { m: 90 });
const ZBOR = [ob('z1', '🦇', 'liliacul: blană', 110, 150, 84), ob('z2', '🐧', 'pinguinul: pene', 312, 150, 84), et('z3', 'struțul: pene, nu zboară', 514, 150, '#fde68a', 20)];
const APA = rand([['a1', '🐬', 'delfinul'], ['a2', '🐋', 'balena'], ['a3', '🐟', 'crapul: pește']], 150, { m: 84 });
const CHEIE = [
  et('c0', 'Cheia de recunoaștere a vertebratelor', 312, 40, '#e5e7eb', 22),
  ...coloanaCuv([['c1', 'Are pene? → PASĂRE'], ['c2', 'Are păr și alăptează? → MAMIFER'], ['c3', 'Piele uscată, cu solzi? → REPTILĂ'], ['c4', 'Piele umedă, fără solzi? → AMFIBIAN'], ['c5', 'Branhii și înotătoare? → PEȘTE']], 105, { m: 21, bg: '#f8fafc' }, 58),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ai cercetat deja insectele, peștii și amfibienii. Azi cunoaștem pe larg celelalte trei grupe de vertebrate: reptilele, păsările și mamiferele.' },
  { c: 'C', poza: 'gandeste', t: 'Toate trei au coloană vertebrală. Atunci prin ce se deosebesc?' },
  { c: 'B', poza: 'arata', t: 'Ne uităm la ce le acoperă corpul, la cum respiră și la cum au pui. Mai e un semn important: căldura corpului. Unele animale își fac singure căldura, altele o iau din jur.', s: { obiecte: CALDURA.filter((o) => o.k.endsWith('e')) } },
  { c: 'B', poza: 'arata', t: 'Peștii, amfibienii și reptilele iau căldura din mediu: sunt calde când e cald și reci când e frig. Păsările și mamiferele își fac singure căldura. Corpul lor are aceeași temperatură și vara, și iarna: spunem că au temperatura corpului constantă.', s: { obiecte: CALDURA } },
  { c: 'B', q: { text: 'Care animal își păstrează corpul cald și iarna?', var: ['vrabia', 'șopârla', 'broasca'], corect: 'vrabia', bine: 'Bravo! Vrabia e pasăre: își face singură căldura, iar penele o păstrează. De aceea poate sta la noi toată iarna.', rau: 'Șopârla și broasca iau căldura din jur și iarna amorțesc. Vrabia e pasăre și își face singură căldura.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu reptilele. Pielea lor e uscată și acoperită cu solzi tari sau cu plăci. Ea nu lasă apa să iasă din corp, așa că reptilele pot trăi și în locuri foarte uscate.', s: { obiecte: REPTILA.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Pielea cu solzi nu crește odată cu animalul. De aceea, din când în când, reptilele își schimbă pielea veche: spunem că năpârlesc. Șarpele își lasă pielea întreagă, ca pe o cămașă întoarsă pe dos.', s: { obiecte: REPTILA.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Reptilele respiră numai prin plămâni, chiar și țestoasele de apă, care ies la suprafață după aer. Depun pe uscat ouă cu coajă, de obicei îngropate în nisip sau în pământ. Puii ies din ou asemănători cu părinții, fără metamorfoză.', s: { obiecte: REPTILA } },
  { c: 'B', q: { text: 'Prin ce respiră țestoasa de apă?', var: ['prin plămâni', 'prin branhii', 'prin piele'], corect: 'prin plămâni', bine: 'Corect! Toate reptilele respiră prin plămâni. Țestoasa de apă iese din când în când la suprafață după aer.', rau: 'Reptilele nu au branhii, iar pielea lor uscată nu respiră. Țestoasa de apă respiră prin plămâni și iese la suprafață după aer.' }, s: { obiecte: [ob('t1', '🐢', 'țestoasa', 312, 150, 120)] } },
  { c: 'B', poza: 'arata', t: 'La noi trăiesc șopârla de câmp, gușterul verde, țestoasa de uscat și câțiva șerpi. Vipera este veninoasă. De aceea, pe orice șarpe îl privim doar de departe.', s: { obiecte: rand([['l1', '🦎', 'gușterul'], ['l2', '🐢', 'țestoasa de uscat'], ['l3', '🐍', 'vipera: veninoasă']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Acum păsările, singurele animale cu pene. Penele mari de pe aripi și coadă le ajută la zbor, iar puful moale de dedesubt le ține de cald. Aripile sunt de fapt membrele din față, transformate.', s: { obiecte: PASARE.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Ciocul păsării e tare și nu are dinți. Forma lui arată cu ce se hrănește pasărea. Vrabia are cioc scurt și gros, pentru semințe. Rața are cioc lat, cu care strecoară apa, și pielițe între degete, ca să înoate.', s: { obiecte: CIOCURI } },
  { c: 'B', poza: 'arata', t: 'Vulturul are cioc încovoiat și gheare puternice, pentru că se hrănește cu carne. Ciocănitoarea are cioc tare, ca o daltă, cu care scobește scoarța și scoate larvele de insecte.', s: { obiecte: cu(CIOCURI, 'k3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Păsările depun ouă cu coaja tare și le clocesc. Puii de vrabie și de porumbel ies golași, cu ochii închiși, și stau în cuib, hrăniți de părinți. Puii de găină și de rață ies acoperiți cu puf și umblă singuri din prima zi.', s: { obiecte: PUI } },
  { c: 'B', poza: 'arata', t: 'Mamiferele au corpul acoperit cu păr sau cu blană. Cele mai multe nasc pui vii, iar mama îi hrănește cu laptele ei. Părinții își îngrijesc puii mult timp: îi apără și îi învață să-și caute hrana.', s: { obiecte: MAMIFER } },
  { c: 'B', poza: 'arata', t: 'Dinții mamiferelor arată ce mănâncă. Vaca și calul mănâncă plante și au măsele late, care macină iarba: sunt ierbivore. Lupul și pisica mănâncă alte animale și au colți ascuțiți: sunt carnivore.', s: { obiecte: DINTI.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Ursul, porcul și omul mănâncă și plante, și animale. Ele se numesc omnivore. Au și colți, și măsele.', s: { obiecte: DINTI } },
  { c: 'B', q: { text: 'Cum se numesc mamiferele care se hrănesc numai cu plante?', var: ['ierbivore', 'carnivore', 'omnivore'], corect: 'ierbivore', bine: 'Bravo! Ierbivorele, ca vaca și calul, au măsele late, care macină iarba.', rau: 'Carnivorele mănâncă carne, omnivorele mănâncă de toate. Cele care mănâncă doar plante sunt ierbivore.' }, s: { obiecte: DINTI } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Pe tablă sunt ariciul, lebăda și gușterul. Spune-mi grupa fiecăruia și semnul după care ai recunoscut-o.', s: { obiecte: EXERSAM } },
  { c: 'C', poza: 'gandeste', t: 'Lebăda are pene și cioc, deci e pasăre. Gușterul are pielea uscată, cu solzi, deci e reptilă. Iar ariciul are țepi, nu blană, așa că nu e mamifer.' },
  { c: 'B', poza: 'arata', t: 'Lebăda și gușterul sunt corecte. Țepii ariciului sunt însă fire de păr întărite. Pe burtă are blană moale, iar mama își hrănește puii cu lapte.', s: { obiecte: cu(EXERSAM, 'x1', { lumina: true }) } },
  { c: 'B', q: { text: 'Atunci, în ce grupă este ariciul?', var: ['mamifere', 'reptile', 'păsări'], corect: 'mamifere', bine: 'Corect! Ariciul are păr, chiar dacă unele fire sunt țepi, și își hrănește puii cu lapte.', rau: 'Țepii ariciului sunt fire de păr întărite, iar puii lui sug lapte. Ariciul este mamifer.' } },
  { c: 'B', q: { text: 'O pasăre are cioc lat și pielițe între degete. Unde își caută hrana?', var: ['în apă', 'în scoarța copacilor', 'pe stânci înalte'], corect: 'în apă', bine: 'Bravo! Cu pielițele înoată, iar cu ciocul lat strecoară hrana din apă, ca rața și lebăda.', rau: 'Pielițele dintre degete sunt pentru înot, iar ciocul lat strecoară apa. Pasărea își caută hrana în apă.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: nu tot ce zboară e pasăre. Aripa liliacului e o piele subțire, întinsă între degete lungi. Și nu toate păsările zboară: struțul aleargă, iar pinguinul înoată. Dar au pene, deci sunt păsări.', s: { obiecte: ZBOR } },
  { c: 'B', q: { text: 'Ce are liliacul pe corp?', var: ['blană', 'pene', 'solzi'], corect: 'blană', bine: 'Corect! Liliacul are blană și își hrănește puii cu lapte: e mamifer, chiar dacă zboară.', rau: 'Liliacul nu are pene. Are blană și își hrănește puii cu lapte, deci e mamifer.' }, s: { obiecte: cu(ZBOR, 'z1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu tot ce trăiește în apă e pește. Delfinul și balena respiră cu plămâni și își hrănesc puii cu lapte: sunt mamifere. Balena albastră este cel mai mare animal care a trăit vreodată pe Pământ.', s: { obiecte: APA } },
  { c: 'B', poza: 'arata', t: 'A treia capcană e cea mai ciudată: ornitorincul. Trăiește în Australia, are cioc ca de rață și depune ouă. Dar are blană și își hrănește puii cu lapte.', s: { obiecte: [et('o1', 'ornitorincul', 312, 90, '#fde68a', 30), et('o2', 'cioc de rață, depune ouă', 312, 180, '#e5e7eb', 22), et('o3', 'are blană, puii sug lapte', 312, 250, '#fecdd3', 22)] } },
  { c: 'B', q: { text: 'Ornitorincul depune ouă, dar are blană și își hrănește puii cu lapte. Ce este?', var: ['mamifer', 'pasăre', 'reptilă'], corect: 'mamifer', bine: 'Bravo! Blana și laptele pentru pui sunt semnele mamiferelor. Ornitorincul e un mamifer rar, care depune ouă.', rau: 'Păsările au pene, reptilele au solzi. Ornitorincul are blană și își hrănește puii cu lapte: e mamifer.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum construim o cheie de recunoaștere, ca adevărații cercetători. Punem întrebările pe rând, de sus în jos. Ne oprim la primul răspuns da: acolo aflăm grupa.', s: { obiecte: CHEIE } },
  { c: 'B', poza: 'arata', t: 'Încercăm cu barza: are pene? Da, deci e pasăre. Acum cu vulpea: nu are pene, dar are blană și alăptează. E mamifer.', s: { obiecte: cu(CHEIE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Crocodilul stă mult în apă, dar are piele groasă, uscată, cu plăci tari, și depune ouă pe mal. Ce este?', var: ['reptilă', 'amfibian', 'pește'], corect: 'reptilă', bine: 'Perfect! Pielea uscată cu plăci și ouăle cu coajă depuse pe uscat arată că e reptilă.', rau: 'Amfibienii au pielea umedă, peștii au branhii. Crocodilul are piele uscată cu plăci și depune ouă pe uscat: e reptilă.' }, s: { obiecte: [...cu(CHEIE, 'c3', { lumina: true }), ob('cr', '🐊', '', 560, 330, 60)] } },
  { c: 'B', poza: 'arata', t: 'O regulă de siguranță: dacă întâlnești un șarpe în natură, nu-l atingi și nu-l lovești. Te îndepărtezi încet și îi spui unui adult. De obicei, șerpii nu atacă dacă sunt lăsați în pace.', s: { obiecte: [ob('s1', '🐍', 'îl privim de departe', 312, 150, 110)] } },
  { c: 'B', poza: 'bucuros', t: 'Unele animale sunt ocrotite de lege, ca țestoasa de uscat, pelicanul din Delta Dunării și ursul brun. Le privim și le fotografiem, dar nu le deranjăm și nu le luăm acasă.', s: { obiecte: [ob('v1', '🐢', 'țestoasa de uscat', 110, 150, 84), et('v2', 'pelicanul', 312, 150, '#bfdbfe', 26), ob('v3', '🐻', 'ursul brun', 514, 150, 84)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte semnele celor trei grupe de vertebrate și cuvintele noi de azi.', s: { obiecte: [], card: { titlu: '⭐ Reptile, păsări, mamifere', randuri: ['Reptilele: piele uscată, cu solzi; năpârlesc; ouă cu coajă, pe uscat.', 'Păsările: pene, cioc fără dinți; își clocesc ouăle.', 'Mamiferele: păr sau blană; își hrănesc puii cu lapte.', 'Păsările și mamiferele au temperatura corpului constantă.', 'Ierbivorele mănâncă plante, carnivorele carne, omnivorele de toate.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Reptilele au piele uscată cu solzi. Păsările au pene. Mamiferele au păr sau blană și își hrănesc puii cu lapte.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care animal este reptilă?', null, 'gușterul', ['lebăda', 'ariciul'], 'Gușterul are pielea uscată, cu solzi: e reptilă.'),
    b('Cu ce este acoperit corpul păsărilor?', null, 'cu pene', ['cu solzi', 'cu blană'], 'Numai păsările au pene.'),
    b('Cum se numesc animalele care se hrănesc cu carne?', null, 'carnivore', ['ierbivore', 'omnivore'], 'Carnivorele, ca lupul și pisica, au colți ascuțiți.'),
    // mediu
    e('Ce face șarpele când pielea îi rămâne mică?', null, 'năpârlește', ['hibernează', 'clocește'], 'Reptilele își schimbă pielea veche: năpârlesc.'),
    e('Ce dinți are vaca pentru a mânca iarba?', null, 'măsele late', ['colți ascuțiți', 'nu are dinți'], 'Ierbivorele au măsele late, care macină plantele.'),
    e('Care dintre aceste păsări nu zboară?', null, 'struțul', ['barza', 'vrabia'], 'Struțul aleargă repede, dar nu zboară. Totuși are pene, deci e pasăre.'),
    // de gândire
    e('Un animal zboară noaptea, are blană, iar puii lui sug lapte. Ce este?', null, 'liliacul', ['bufnița', 'fluturele'], 'Blana și laptele pentru pui arată un mamifer. Bufnița are pene.'),
    e('De ce poate sta vrabia afară iarna, iar șopârla nu?', null, 'își face singură căldura', ['are ciocul scurt', 'zboară repede'], 'Păsările au temperatura corpului constantă. Reptilele iau căldura din mediu și iarna amorțesc.'),
  ];
}
