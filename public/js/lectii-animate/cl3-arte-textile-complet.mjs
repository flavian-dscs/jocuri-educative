// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): materialele textile – țesătura (urzeala și
// bătătura, se destramă), tricotul (ochiuri, se deșiră), fetrul (fibre presate); fibrele naturale și sintetice;
// siguranța (foarfeca cu vârf rotunjit, foarfeca mare de croitorie și acul doar cu un adult, degetarul, acele numărate);
// tăierea (tăieturi lungi, la curbe rotim materialul), croirea pe firul drept, rezerva de cusătură; ața cât de la
// degete la cot, nodul; punctul feston și surfilarea; împletirea în grupe de fire și șnurul răsucit; capcane (acele
// uitate, tăiatul peste ace, cusătura strâmbă); aplicăm: semnul de carte din fetru, cu aplicație și ciucure. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-textile-complet', baza: 'cl3-arte-textile', titlu: 'Textile: croim, coasem și împletim', icon: '🪡', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-textile-croire-coasere'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FELURI = rand([['tes', '👕', 'țesătură: fire încrucișate'], ['tric', '🧦', 'tricot: ochiuri'], ['fetru', '🟥', 'fetru: fibre presate']], 150, { m: 90 });
const FIBRE = [
  { k: 'fn', w: 'naturale', box: true, bg: '#bbf7d0', m: 24, x: 170, y: 50 },
  { k: 'fs', w: 'sintetice', box: true, bg: '#bfdbfe', m: 24, x: 454, y: 50 },
  { k: 'bumb', e: '🌱', l: 'bumbac, in, cânepă', x: 100, y: 180, m: 70 },
  { k: 'oaie', e: '🐑', l: 'lână', x: 240, y: 180, m: 70 },
  { k: 'vierme', e: '🐛', l: 'mătase', x: 170, y: 310, m: 60 },
  { k: 'poli', e: '🧪', l: 'poliester, din petrol', x: 454, y: 200, m: 80 },
];
const UNELTE = [
  { k: 'foarf', e: '✂️', l: 'foarfecă cu vârf rotunjit', x: 120, y: 110, m: 80 },
  { k: 'ac', e: '🪡', l: 'acul: doar cu un adult', x: 312, y: 110, m: 80 },
  { k: 'pern', e: '📍', l: 'acele cu gămălie: în pernuță', x: 504, y: 110, m: 80 },
  { k: 'deg', w: 'degetar', l: 'împinge acul', box: true, bg: '#e5e7eb', c: '#1f2937', m: 26, x: 210, y: 280 },
  { k: 'mare', e: '✂️', l: 'foarfeca mare: la adult', x: 414, y: 280, m: 70 },
];
const TAIERE = coloanaCuv([['t1', 'tăieturi lungi, cu toată lama'], ['t2', 'la curbe rotesc materialul'], ['t3', 'foarfeca de pânză nu taie hârtie']], 100, { m: 22 }, 85);
const REZERVA = [
  { k: 'rz0', w: '┌──────────────┐', m: 40, x: 312, y: 90, c: '#fca5a5' },
  { k: 'rz1', w: 'linia de tăiere', m: 20, x: 312, y: 135, c: '#fca5a5' },
  { k: 'rz2', w: '- - - - - - - - - - - -', m: 34, x: 312, y: 190, c: '#86efac' },
  { k: 'rz3', w: 'linia de cusătură', m: 20, x: 312, y: 225, c: '#86efac' },
  { k: 'rz4', w: 'între ele: rezerva de cusătură', box: true, bg: '#fde68a', m: 22, x: 312, y: 310 },
];
const PUNCTE = coloanaCuv([['pc1', 'înainte:   — — — — —'], ['pc2', 'înapoi:   ———————'], ['pc3', 'peste margine:   / / / / /'], ['pc4', 'feston:   ⊔⊔⊔⊔⊔']], 80, { m: 22 }, 75);
const FESTON = coloanaCuv([['fs1', '1. Acul intră de pe față'], ['fs2', '2. Iese pe la margine'], ['fs3', '3. Ața trece pe sub vârful acului'], ['fs4', '4. Trag ușor: apare un colț']], 80, { m: 22 }, 72);
const IMPLETIRE = [
  { k: 'g1', w: 'grupa 1', box: true, bg: '#fecaca', m: 22, x: 160, y: 80 },
  { k: 'g2', w: 'grupa 2', box: true, bg: '#fde68a', m: 22, x: 312, y: 80 },
  { k: 'g3', w: 'grupa 3', box: true, bg: '#bfdbfe', m: 22, x: 464, y: 80 },
  { k: 'cos', e: '🧶', l: 'cosiță groasă, în trei culori', x: 312, y: 240, m: 110 },
];
const SNUR = coloanaCuv([['sn1', '1. Doi colegi țin firele întinse'], ['sn2', '2. Răsucim până se încolăcesc'], ['sn3', '3. Le prindem la mijloc și le apropiem capetele'], ['sn4', '4. Firul se răsucește singur în șnur']], 80, { m: 20 }, 72);
const ACE = [
  { k: 'aceT', w: 'Am pus 4 ace. Scot 4 ace.', box: true, bg: '#fde68a', m: 26, x: 312, y: 80 },
  { k: 'aceE', e: '📍📍📍📍', x: 312, y: 200, m: 60 },
  { k: 'aceL', w: 'Le număr când le pun și când le scot.', m: 20, x: 312, y: 310, c: '#fde68a' },
];
const SEMN = coloanaCuv([['sc1', '1. Croiesc banda după tipar'], ['sc2', '2. Cos inima: aplicația'], ['sc3', '3. Cos marginile cu feston'], ['sc4', '4. Prind un ciucure cu un șnur']], 80, { m: 22 }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja câteva puncte de cusătură și ai croit după tipar. Azi aflăm pe larg din ce sunt făcute materialele textile și lucrăm ca niște croitori adevărați.' },
  { c: 'B', poza: 'arata', t: 'Materialele textile sunt de trei feluri. Țesătura are fire încrucișate: urzeala, pe lungime, și bătătura, pe lățime. Tricotul are ochiuri înlănțuite. Fetrul are fibre presate, fără fire.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Fibrele pot fi naturale sau sintetice. Bumbacul, inul și cânepa vin din plante. Lâna vine de la oi, iar mătasea de la viermele de mătase. Poliesterul este sintetic, făcut din petrol.', s: { obiecte: FIBRE } },
  { c: 'B', q: { text: 'De unde vine lâna?', var: ['de la oi', 'din plante', 'din petrol'], corect: 'de la oi', bine: 'Corect! Lâna este o fibră naturală, de la animale. Bumbacul vine din plante.', rau: 'Lâna se tunde de la oi. Este o fibră naturală, de la animale.' }, s: { obiecte: cu(FIBRE, 'oaie', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de ce lucrăm mereu cu fetru?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că fetrul nu are fire, deci nu se destramă la margini. Țesătura se destramă, iar tricotul se poate deșira, dacă scapă un ochi.', s: { obiecte: cu(FELURI, 'fetru', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Uneltele și siguranța. Noi tăiem fetrul cu foarfeca cu vârf rotunjit. Foarfeca mare de croitorie e foarte ascuțită și o folosește adultul. Acul îl folosim doar cu un adult lângă noi, iar degetarul ne apără degetul care împinge acul.', s: { obiecte: UNELTE } },
  { c: 'B', poza: 'arata', t: 'Tăiem cu tăieturi lungi, folosind toată lama, nu cu ciupituri mici. La curbe rotim încet materialul, nu foarfeca. Și nu tăiem hârtie cu foarfeca de pânză, pentru că se tocește.', s: { obiecte: TAIERE } },
  { c: 'B', q: { text: 'Tai o inimă din fetru și ajungi la curbă. Ce rotești?', var: ['materialul', 'foarfeca', 'masa'], corect: 'materialul', bine: 'Bravo! Mâna cu foarfeca stă liniștită, iar materialul se rotește. Așa curba iese lină.', rau: 'La curbe rotim materialul, iar foarfeca rămâne pe loc. Așa curba iese lină și nu ne prindem degetele.' }, s: { obiecte: cu(TAIERE, 't2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La țesătură, așezăm tiparul pe firul drept, adică cu săgeata desenată pe tipar de-a lungul urzelii. Altfel bucata croită se strâmbă și se lățește.' },
  { c: 'B', poza: 'arata', t: 'Tot la țesătură lăsăm, în jurul liniei de cusătură, o margine în plus, numită rezervă de cusătură. Coasem pe linie, apoi întoarcem lucrul pe față, iar marginea se ascunde înăuntru.', s: { obiecte: REZERVA } },
  { c: 'B', q: { text: 'Cum se numește marginea lăsată între cusătură și tăietură?', var: ['rezerva de cusătură', 'tiparul', 'urzeala'], corect: 'rezerva de cusătură', bine: 'Corect! Rezerva de cusătură ascunde marginea tăiată, ca să nu se destrame.', rau: 'Marginea lăsată în plus se numește rezervă de cusătură. Ea rămâne ascunsă înăuntru.' }, s: { obiecte: cu(REZERVA, 'rz4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Știi punctul înainte, punctul înapoi și punctul peste margine. Azi învățăm punctul feston. El tivește frumos marginea și face pe ea mici colțuri, ca un gărduleț.', s: { obiecte: PUNCTE } },
  { c: 'B', poza: 'arata', t: 'Când coasem peste marginea unei țesături, ca să nu se destrame, spunem că o surfilăm. Surfilarea se face cu punctul peste margine sau cu festonul.', s: { obiecte: cu(PUNCTE, ['pc3', 'pc4'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Am tăiat o ață foarte lungă, cât două brațe, ca să nu mai înnod deloc.' },
  { c: 'B', poza: 'arata', t: 'Ața prea lungă se încurcă și face noduri singură. O măsurăm cât de la vârful degetelor până la cot. La un capăt facem un nod, ca ața să nu iasă din material.' },
  { c: 'B', poza: 'arata', t: 'Acum festonul, pas cu pas, cu un adult lângă noi. Acul intră de pe față, trece prin material și iese pe la margine. Ața trece pe sub vârful acului. Tragem ușor și apare un colț.', s: { obiecte: FESTON } },
  { c: 'B', q: { text: 'La punctul feston, pe unde trece ața înainte să tragem?', var: ['pe sub vârful acului', 'prin nod', 'pe deasupra mesei'], corect: 'pe sub vârful acului', bine: 'Bravo! Așa se formează colțul care stă culcat pe margine.', rau: 'Ața trece pe sub vârful acului. Când tragem, se formează colțul de pe margine.' }, s: { obiecte: cu(FESTON, 'fs3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'arata', t: 'La împletit, fiecare din cele trei fire poate fi o grupă de mai multe fire. Cosița iese mai groasă, iar dacă fiecare grupă are altă culoare, apare un model frumos.', s: { obiecte: IMPLETIRE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau un șnur rotund, nu o cosiță?' },
  { c: 'B', poza: 'arata', t: 'Facem un șnur răsucit. Doi colegi țin firele întinse și le răsucesc mult. Apoi le prindem la mijloc și le apropiem capetele. Firul se răsucește singur într-un șnur.', s: { obiecte: SNUR } },
  { c: 'B', q: { text: 'Cum faci o cosiță mai groasă, tot din trei părți?', var: ['grupe de fire', 'trag mai tare', 'folosesc acul'], corect: 'grupe de fire', bine: 'Corect! Fiecare parte a cosiței e o grupă de fire, deci cosița iese mai groasă.', rau: 'Împletim tot trei părți, dar fiecare parte e o grupă de mai multe fire.' }, s: { obiecte: IMPLETIRE } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: acele uitate în material. Numărăm acele cu gămălie când le punem și le numărăm din nou când le scoatem. Câte am pus, atâtea scoatem.', s: { obiecte: ACE } },
  { c: 'B', q: { text: 'Ai prins tiparul cu patru ace. Câte scoți înainte să tai?', var: ['patru', 'două', 'niciunul'], corect: 'patru', bine: 'Bravo! Toate acele ies înainte de tăiere și ajung înapoi în pernuță.', rau: 'Scoatem toate cele patru ace. Câte am pus, atâtea scoatem, apoi le punem în pernuță.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: tăiatul peste ace. Foarfeca se lovește de ac, se tocește, iar acul poate sări. De aceea scoatem acele după ce am conturat cu creta și abia apoi tăiem.' },
  { c: 'B', poza: 'arata', t: 'A treia capcană: cusătura strâmbă. Când coasem din ochi, linia se strâmbă. Tragem întâi o linie ușoară cu creta de croitorie și coasem pe ea, la pași egali.' },
  { c: 'B', q: { text: 'Cusătura ta a ieșit strâmbă. Ce te ajută data viitoare?', var: ['o linie cu creta', 'o ață mai lungă', 'un ac mai mare'], corect: 'o linie cu creta', bine: 'Corect! Linia de cretă ne arată drumul, iar împunsăturile ies drepte și egale.', rau: 'O linie trasă ușor cu creta de croitorie ne arată pe unde coasem. Așa cusătura iese dreaptă.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum facem un semn de carte din fetru. Croim după tipar o bandă lungă și o inimă mică, de altă culoare.', s: { obiecte: SEMN } },
  { c: 'B', poza: 'arata', t: 'Inima o coasem pe bandă cu punctul înainte. O bucată mică de material cusută peste alta, ca decor, se numește aplicație. Marginile benzii le coasem cu feston.', s: { obiecte: cu(SEMN, ['sc2', 'sc3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Inima de fetru cusută peste bandă, ca decor, se numește...', var: ['aplicație', 'tipar', 'rezervă'], corect: 'aplicație', bine: 'Bravo! Aplicația e cusută peste material și îl împodobește.', rau: 'O bucată de material cusută peste alta, ca decor, se numește aplicație.' } },
  { c: 'B', poza: 'arata', t: 'La capăt prindem un ciucure. Înfășurăm lâna de multe ori pe un carton. O legăm sus, o tăiem jos, apoi legăm strâns sub vârf, ca să-i facem un cap. Îl prindem de semn cu un șnur răsucit.', s: { obiecte: cu(SEMN, 'sc4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Semnul meu de carte are o inimă roșie, margini cu feston și un ciucure galben. Îl dăruiesc bunicii!', s: { obiecte: [{ k: 'semn', e: '🔖', l: 'semn de carte din fetru', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'bucuros', t: 'Ce dar frumos! La sfârșit, acele intră în pernuță, numărate, iar resturile de fetru le păstrăm pentru alte aplicații.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre textile.', s: { obiecte: [], card: { titlu: '⭐ Croim, coasem, împletim', randuri: ['Țesătura are urzeală și bătătură, fetrul are fibre presate.', 'Croim după tipar, pe firul drept, cu rezervă de cusătură.', 'Festonul și punctul peste margine opresc destrămarea.', 'Împletim trei grupe de fire sau răsucim un șnur.', 'Acul doar cu un adult, iar acele cu gămălie le numărăm.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Croim după tipar, coasem cu puncte potrivite și împletim fire. Acul îl folosim doar cu un adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Tăierea materialului după tipar se numește...', null, 'croire', ['coasere', 'împletire'], 'Croim materialul după un tipar de hârtie.'),
    b('Materialul cu fibre presate, care nu se destramă, este...', null, 'fetrul', ['tricotul', 'țesătura'], 'Fetrul nu are fire, deci nu se destramă.'),
    b('🪡 Acul de cusut îl folosim...', 'Când folosim acul de cusut?', 'doar cu un adult', ['singuri, oricând', 'în pauză'], 'Acul se folosește doar cu un adult lângă noi.'),
    // mediu
    e('🧵 Ața potrivită, măsurată de la vârful degetelor, ajunge...', 'Ața potrivită se măsoară de la vârful degetelor. Până unde ajunge?', 'până la cot', ['două brațe', 'o palmă'], 'Ața prea lungă se încurcă.'),
    e('Firele unei țesături, puse pe lungime, se numesc...', null, 'urzeală', ['bătătură', 'ochiuri'], 'Urzeala e pe lungime, bătătura pe lățime.'),
    e('Coaserea marginii ca să nu se destrame se numește...', null, 'surfilare', ['croire', 'împletire'], 'Surfilăm marginea cu punctul peste margine sau cu festonul.'),
    // de gândire
    e('Ai pus cinci ace cu gămălie. Ai scos patru. Ce faci?', null, 'caut al cincilea', ['tai materialul', 'las așa'], 'Câte ace am pus, atâtea scoatem.'),
    e('O bucată mică de material cusută peste alta, ca decor, este...', null, 'o aplicație', ['un tipar', 'o rezervă'], 'Aplicația împodobește materialul pe care e cusută.'),
  ];
}
