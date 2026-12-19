// Științe ale naturii, clasa a III-a (varianta Completă): Cum reacționează animalele la schimbările mediului – adaptarea;
// simțurile cu care animalele simt schimbările; frigul (blana de iarnă și năpârlirea, stratul de grăsime, penele
// zbârlite, păsări migratoare și sedentare, hibernarea, amorțirea animalelor care iau căldura din mediu); căldura
// (umbra, apa, noroiul, câinele care gâfâie, urechile fenecului, melcul care își închide cochilia); pericolul (fuga,
// ghemul, carapacea, coada lăsată de șopârlă, camuflajul, culorile de avertizare) și mișcarea (vânătorii văd ce se
// mișcă, iepurele încremenește); exersăm (veverița cu provizii, bivolul, iepurele); capcanele (ariciul care hibernează
// nu se trezește, ariciului nu i se dă lapte, oaspeții de iarnă); aplicăm: hrănitoarea pentru păsări, cu un adult, și
// tabelul de observații. Profesor: Labo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-animalele-reactioneaza-complet', baza: 'cl3-animalele-reactioneaza', titlu: 'Cum reacționează animalele: frig, căldură, pericol', icon: '🦔', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-reactii-animale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 84) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const ADAPTARE = [
  et('a0', 'adaptare = potrivire cu mediul', 312, 50, '#bbf7d0', 24),
  ob('a1', '🐻', 'blană groasă și grăsime', 170, 190, 110),
  ob('a2', '🐫', 'cocoașa: rezervă de grăsime', 454, 190, 110),
];
const SIMTURI = rand([['s1', '🐕', 'câinele: mirosul'], ['s2', '🦉', 'bufnița: auzul'], ['s3', '🦅', 'vulturul: văzul']], 150, { m: 90 });
const FRIG = [
  et('f0', 'Cum se apără de frig?', 312, 45, '#bfdbfe', 26),
  ob('f1', '🦊', 'blană de iarnă, deasă', 110, 170, 76),
  ob('f2', '🦭', 'strat gros de grăsime', 312, 170, 76),
  ob('f3', '🐦', 'pene zbârlite', 514, 170, 76),
];
const PASARI = [
  et('m0', 'migratoare: pleacă toamna', 170, 60, '#fef3c7', 20), ob('m1', '🐦', 'barza, rândunica, cocorul', 170, 170, 90),
  et('m2', 'sedentare: rămân iarna', 454, 60, '#dbeafe', 20), ob('m3', '🐦', 'vrabia, pițigoiul, coțofana', 454, 170, 90),
];
const IARNA = [
  et('i0', 'hibernează', 170, 60, '#e5e7eb', 22), ob('i1', '🦔', 'ariciul, liliacul, popândăul', 170, 170, 100),
  et('i2', 'amorțesc', 454, 60, '#e0f2fe', 22), ob('i3', '🐸', 'broasca, șopârla, șarpele', 454, 170, 100),
  et('i4', 'inima bate rar, corpul se răcește', 312, 310, '#f8fafc', 20),
];
const CALD = rand([['c1', '🐗', 'mistrețul: noroi'], ['c2', '🐕', 'câinele: gâfâie'], ['c3', '🦊', 'fenecul: urechi mari'], ['c4', '🐌', 'melcul: se închide']], 150, { m: 70 });
const PERICOL = rand([['p1', '🐇', 'fuge'], ['p2', '🦔', 'se face ghem'], ['p3', '🐢', 'intră în carapace'], ['p4', '🦎', 'își lasă coada']], 150, { m: 72 });
const ASCUNS = [
  et('h0', 'camuflaj: se confundă cu locul', 170, 60, '#bbf7d0', 20), ob('h1', '🦗', 'lăcusta în iarbă', 110, 180, 70), ob('h2', '🍂', 'fluturele ca o frunză', 240, 180, 70),
  et('h3', 'culori de avertizare', 454, 60, '#fecaca', 20), ob('h4', '🐞', 'buburuza', 400, 180, 70), et('h5', 'viespea', 520, 180, '#fde047', 20),
];
const EXERSAM = [
  ob('x1', '🐿️', 'ascunde alune toamna', 110, 140, 80),
  ob('x2', '🐃', 'stă vara în baltă', 312, 140, 80),
  ob('x3', '🐇', 'încremenește în iarbă', 514, 140, 80),
];
const ARICI = [ob('r1', '🦔', 'iarna: hibernează, nu-l trezim', 200, 150, 110), et('r2', 'fără lapte!', 450, 110, '#fecaca', 24), et('r3', 'vara: un bol cu apă', 450, 200, '#bfdbfe', 22)];
const HRANITOARE = [
  ob('n1', '🏠', 'hrănitoarea, în copac', 130, 150, 90),
  ob('n2', '🌻', 'semințe nesărate', 312, 150, 80),
  { ...ob('n3', '🍞', 'nu punem pâine', 494, 150, 80), tai: true },
];
const XT = [130, 312, 494];
const TABEL = [
  et('t0a', 'ziua', XT[0], 40, '#e5e7eb', 20), et('t0b', 'vremea', XT[1], 40, '#e5e7eb', 20), et('t0c', 'păsări', XT[2], 40, '#e5e7eb', 20),
  ...[['luni', 'soare', '4'], ['marți', 'ger', '9'], ['miercuri', 'ninsoare', '12'], ['joi', 'soare', '5'], ['vineri', 'ger', '10']]
    .flatMap(([z, v, n], i) => [et(`t${i + 1}a`, z, XT[0], 100 + i * 58, '#fde68a', 20), et(`t${i + 1}b`, v, XT[1], 100 + i * 58, '#ffffff', 20), et(`t${i + 1}c`, n, XT[2], 100 + i * 58, '#ffffff', 20)]),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că animalele simt frigul, căldura și pericolul. Azi cercetăm pe larg cum se descurcă ele și de ce fiecare are felul lui.' },
  { c: 'C', poza: 'gandeste', t: 'Eu pot să-mi pun o geacă sau să intru în casă. Animalele nu pot face asta, nu?' },
  { c: 'B', poza: 'arata', t: 'Nu pot, dar corpul și purtarea lor se potrivesc cu locul în care trăiesc. Această potrivire se numește adaptare. Blana groasă a ursului și cocoașa cămilei, plină cu grăsime, sunt adaptări.', s: { obiecte: ADAPTARE } },
  { c: 'B', poza: 'arata', t: 'Ca să reacționeze, animalele trebuie întâi să simtă schimbarea. Pentru asta folosesc simțurile. Câinele simte mirosuri de departe, bufnița aude un șoarece în iarbă, iar vulturul vede de foarte sus.', s: { obiecte: SIMTURI } },
  { c: 'B', q: { text: 'Ce simț îl ajută cel mai mult pe câine să găsească o urmă?', var: ['mirosul', 'văzul', 'gustul'], corect: 'mirosul', bine: 'Bravo! Câinele are un miros de multe ori mai bun decât al nostru. De aceea îl folosesc salvatorii.', rau: 'Câinele găsește urmele mai ales după miros. Nasul lui simte mult mai bine decât al nostru.' }, s: { obiecte: cu(SIMTURI, 's1', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Când vine frigul, multe mamifere își schimbă blana. Toamna le crește o blană de iarnă, deasă și cu puf, iar primăvara o lasă să cadă. De aceea câinii și pisicile năpârlesc primăvara.', s: { obiecte: FRIG.slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Altele au sub piele un strat gros de grăsime, ca o pătură: ursul, foca și balena. Păsările își zbârlesc penele. Între pene rămâne aer cald, ca într-o plapumă.', s: { obiecte: FRIG } },
  { c: 'B', poza: 'arata', t: 'Păsările care pleacă toamna în țări calde și se întorc primăvara se numesc păsări migratoare: barza, rândunica și cocorul. Cele care rămân la noi toată iarna, ca vrabia, pițigoiul și coțofana, se numesc păsări sedentare.', s: { obiecte: PASARI } },
  { c: 'B', q: { text: 'Cum se numesc păsările care rămân la noi toată iarna?', var: ['sedentare', 'migratoare'], corect: 'sedentare', bine: 'Corect! Vrabia și pițigoiul sunt păsări sedentare. Barza și rândunica sunt migratoare.', rau: 'Migratoare sunt cele care pleacă, ca barza. Cele care rămân iarna la noi se numesc sedentare.' }, s: { obiecte: PASARI } },
  { c: 'B', poza: 'arata', t: 'Ariciul, liliacul și popândăul hibernează. Inima le bate foarte rar, respiră rar, iar corpul li se răcește mult. Trăiesc din grăsimea strânsă vara. Ursul doarme și el iarna, dar somnul lui e mai ușor și se poate trezi.', s: { obiecte: IARNA.filter((o) => ['i0', 'i1', 'i4'].includes(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Broaștele, șopârlele, șerpii și insectele iau căldura din mediu. Când se răcește, ele amorțesc. Se ascund în mâl, sub pietre sau în pământ și stau nemișcate până primăvara.', s: { obiecte: IARNA } },
  { c: 'B', q: { text: 'Ce face broasca iarna?', var: ['amorțește în mâl', 'pleacă spre sud', 'își face blană'], corect: 'amorțește în mâl', bine: 'Bravo! Broasca ia căldura din mediu. Iarna se ascunde în mâl și stă amorțită până primăvara.', rau: 'Broasca nu are blană și nu zboară. Ea se ascunde în mâl și amorțește până primăvara.' }, s: { obiecte: cu(IARNA, 'i3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și căldura prea mare e o problemă. Animalele caută umbra și apa. Mistrețul și bivolul se tăvălesc în noroi, care îi răcorește și îi apără de insecte.', s: { obiecte: CALD.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Câinele transpiră doar prin pernițele labelor, așa că se răcorește gâfâind cu limba afară. Fenecul, o vulpe mică a deșertului, are urechi foarte mari, prin care corpul pierde căldura.', s: { obiecte: CALD.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Melcul nu suportă seceta. Când e foarte cald și uscat, se lipește de o piatră sau de o tulpină și își închide cochilia cu un căpăcel subțire. Stă așa până vine ploaia.', s: { obiecte: CALD } },
  { c: 'B', q: { text: 'De ce are fenecul urechi atât de mari?', var: ['ca să se răcorească', 'ca să zboare', 'ca să sape'], corect: 'ca să se răcorească', bine: 'Corect! Prin urechile mari, corpul fenecului pierde căldura. Tot cu ele aude și insectele care se mișcă prin nisip.', rau: 'Fenecul trăiește în deșert, unde e foarte cald. Urechile lui mari îl ajută să se răcorească.' }, s: { obiecte: cu(CALD, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La pericol, iepurele și căprioara fug foarte repede. Ariciul se face ghem, iar țestoasa intră în carapace. Șopârla își lasă coada, care se mai mișcă puțin și încurcă dușmanul. Mai târziu îi crește o coadă nouă.', s: { obiecte: PERICOL } },
  { c: 'B', poza: 'arata', t: 'Altele se ascund prin camuflaj: culoarea și forma lor seamănă cu locul unde stau. Altele fac invers și au culori vii, numite culori de avertizare. Viespea și buburuza parcă ne spun: nu mă mânca, înțep sau am gust urât!', s: { obiecte: ASCUNS } },
  { c: 'B', q: { text: 'De ce are viespea dungi galbene și negre?', var: ['ca să avertizeze', 'ca să se ascundă', 'ca să se încălzească'], corect: 'ca să avertizeze', bine: 'Bravo! Culorile vii avertizează: păsările învață repede să ocolească viespea, care înțeapă.', rau: 'Culorile galben și negru nu ascund viespea, ci o arată. Sunt culori de avertizare pentru dușmani.' }, s: { obiecte: cu(ASCUNS, ['h3', 'h5'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Animalele reacționează repede și la mișcare. Broasca prinde musca în zbor, iar pisica pândește nemișcată, apoi sare. De aceea iepurele încremenește când simte pericolul: dacă nu se mișcă, e mai greu de văzut.', s: { obiecte: rand([['v1', '🐸', 'vede ce se mișcă'], ['v2', '🐈', 'pândește'], ['v3', '🐇', 'încremenește']], 150, { m: 90 }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Îți spun ce face un animal, iar tu îmi spui la ce reacționează: la frig, la căldură sau la pericol. Veverița ascunde toamna alune. Bivolul stă vara în baltă. Iepurele încremenește în iarbă.', s: { obiecte: EXERSAM } },
  { c: 'C', poza: 'gandeste', t: 'Veverița se pregătește de iarnă, iar bivolul se răcorește. Iepurele cred că stă nemișcat pentru că îi e frig.' },
  { c: 'B', poza: 'arata', t: 'Primele două sunt corecte. Veverița nu hibernează: iarna iese din scorbură și își caută alunele ascunse. Iepurele însă a simțit un pericol. Stă nemișcat ca să nu fie văzut, iar dacă dușmanul se apropie, o rupe la fugă.', s: { obiecte: cu(EXERSAM, 'x3', { lumina: true }) } },
  { c: 'B', q: { text: 'Un arici se face ghem, cu țepii în afară. La ce reacționează?', var: ['la pericol', 'la căldură', 'la lumină'], corect: 'la pericol', bine: 'Corect! Ghemul cu țepi îl apără de dușmani, ca o minge pe care nimeni nu o poate apuca.', rau: 'Ariciul se face ghem când simte un pericol. Țepii îl apără de dușmani.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un arici găsit iarna, ghemuit sub frunze, nu e mort și nici bolnav. Hibernează. Nu-l atingem și nu-l trezim, pentru că trezirea îi consumă grăsimea de care are nevoie până primăvara.', s: { obiecte: ARICI.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ariciului nu-i dăm lapte, chiar dacă pare flămând. Laptele îi face rău la burtă. Dacă vrei să-l ajuți vara, lasă-i în grădină un bol cu apă.', s: { obiecte: ARICI } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu toate păsările fug de iarna noastră. Unele vin chiar la noi din nordul rece, unde e și mai frig. Le numim oaspeți de iarnă, ca mătăsarul sau gâsca cu gâtul roșu.', s: { obiecte: [et('o1', 'oaspeți de iarnă', 312, 80, '#dbeafe', 28), ob('o2', '🐦', 'mătăsarul', 200, 210, 80), et('o3', 'gâsca cu gâtul roșu', 424, 210, '#fecaca', 20)] } },
  { c: 'B', q: { text: 'Găsești iarna un arici ghemuit sub frunze. Ce faci?', var: ['îl las în pace', 'îi dau lapte', 'îl trezesc'], corect: 'îl las în pace', bine: 'Bravo! Ariciul hibernează. Dacă îl lași în pace, se trezește singur primăvara.', rau: 'Ariciul nu trebuie trezit și nu bea lapte. Îl lăsăm în pace, iar dacă pare rănit, îi spunem unui adult.' }, s: { obiecte: ARICI } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ajutăm animalele și le cercetăm în același timp. Iarna, împreună cu un adult, agățăm o hrănitoare pentru păsări într-un copac, departe de locurile unde pândesc pisicile.', s: { obiecte: HRANITOARE.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Punem semințe de floarea-soarelui nesărate. Nu punem pâine, care le face rău păsărilor. Umplem hrănitoarea toată iarna, pentru că păsările se obișnuiesc să vină la ea.', s: { obiecte: HRANITOARE } },
  { c: 'B', poza: 'arata', t: 'O săptămână, notăm în fiecare dimineață cum e vremea și câte păsări vin. Le privim de la fereastră, ca să nu le speriem.', s: { obiecte: TABEL } },
  { c: 'C', poza: 'bucuros', t: 'Am observat ceva! În zilele cu ger și ninsoare au venit mult mai multe păsări decât în zilele cu soare.', s: { obiecte: cu(TABEL, ['t2c', 't3c', 't5c'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce vin mai multe păsări la hrănitoare când e ger?', var: ['găsesc greu hrană', 'le place zăpada', 'vor să se joace'], corect: 'găsesc greu hrană', bine: 'Bravo! Pe ger, păsările au nevoie de mai multă hrană ca să-și facă căldura, iar zăpada le acoperă semințele. Așa reacționează ele la frig.', rau: 'Zăpada acoperă semințele, iar pe ger păsările au nevoie de mai multă hrană ca să-și facă căldura. De aceea vin la hrănitoare.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum reacționează animalele la schimbările din jur.', s: { obiecte: [], card: { titlu: '⭐ Animalele reacționează', randuri: ['Adaptarea: corpul și purtarea animalului se potrivesc cu mediul.', 'La frig: blană deasă, grăsime, migrație, hibernare sau amorțire.', 'La căldură: umbră, apă, noroi; câinele gâfâie, melcul se închide.', 'La pericol: fuga, ghemul, carapacea, camuflajul, culorile de avertizare.', 'Animalele simt schimbările prin simțuri și reacționează repede.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'La frig: blană deasă, grăsime, migrație, hibernare. La căldură: umbră și apă. La pericol: fuga, ghemul, carapacea, camuflajul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc păsările care pleacă toamna în țări calde?', null, 'migratoare', ['sedentare', 'oaspeți de iarnă'], 'Barza, rândunica și cocorul sunt păsări migratoare.'),
    b('Care animal hibernează?', null, 'popândăul', ['veverița', 'vulpea'], 'Popândăul, ariciul și liliacul hibernează. Veverița și vulpea rămân active iarna.'),
    b('Cum se răcorește câinele?', null, 'gâfâie cu limba afară', ['transpiră pe tot corpul', 'își schimbă blana'], 'Câinele transpiră doar prin pernițele labelor, așa că gâfâie.'),
    // mediu
    e('Ce face melcul pe vreme de secetă?', null, 'își închide cochilia', ['migrează', 'își face blană'], 'Melcul se lipește de o piatră și își închide cochilia cu un căpăcel.'),
    e('Care animal are culori de avertizare?', null, 'viespea', ['lăcusta verde', 'iepurele cenușiu'], 'Culorile vii, ca galbenul și negrul viespii, îi avertizează pe dușmani.'),
    e('Ce face șopârla prinsă de coadă?', null, 'își lasă coada', ['se face ghem', 'intră în carapace'], 'Coada lăsată se mai mișcă puțin și încurcă dușmanul.'),
    // de gândire
    e('Un iepure alb trăiește într-un loc unde nu mai e zăpadă. Ce problemă are?', null, 'se vede ușor', ['îi e prea frig', 'nu găsește apă'], 'Blana albă îl ascunde doar pe zăpadă. Fără zăpadă, dușmanii îl văd ușor.'),
    e('Ursul polar are blană deasă și multă grăsime. Ce arată asta?', null, 'e adaptat la frig', ['îi e mereu cald', 'trăiește în deșert'], 'Blana și grăsimea sunt adaptări care îl apără de frig.'),
  ];
}
