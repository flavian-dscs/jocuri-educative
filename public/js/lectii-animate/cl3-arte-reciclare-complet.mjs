// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): obiecte noi din materiale reciclabile –
// deșeul care redevine resursă, ordinea celor trei R (reducem, refolosim, reciclăm), colectarea selectivă (galben,
// albastru, verde, maro), simbolul reciclării; materiale curate, spălate și uscate, verificate de un adult; proprietățile
// materialelor (rigid, impermeabil, moale); îmbinările (lipire, legare, crestături, clapete); exersăm suportul de creioane
// (baza lată, hârtia lipită în straturi); capcane (frumos, dar nefolositor; lipiciul neuscat și clemele; ambalajul
// neclătit; resturile sortate); aplicăm: chitara din cutie de pantofi (elasticul gros sună mai jos); tăieturile în
// plastic și pistolul de lipit doar la adult. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-reciclare-complet', baza: 'cl3-arte-reciclare', titlu: 'Obiecte noi din materiale reciclabile', icon: '♻️', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-reciclare-creativa'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const DESEU = [
  { k: 'sticla', e: '🧴', l: 'aruncată: deșeu', x: 170, y: 150, m: 100 },
  { k: 'ghiv', e: '🪴', l: 'refolosită: resursă', x: 454, y: 150, m: 100 },
  { k: 'ani', w: 'În natură, plasticul rămâne sute de ani.', box: true, bg: '#fee2e2', m: 21, x: 312, y: 320 },
];
const TREI_R = coloanaCuv([['r1', '1. Reducem: folosim mai puțin'], ['r2', '2. Refolosim: întrebuințare nouă'], ['r3', '3. Reciclăm: material nou în fabrică']], 100, { m: 22, bg: '#bbf7d0' }, 85);
const CONTAINERE = [
  { k: 'cg', w: 'GALBEN', l: 'plastic și metal', box: true, bg: '#facc15', c: '#1f2937', m: 22, x: 90, y: 150 },
  { k: 'ca', w: 'ALBASTRU', l: 'hârtie și carton', box: true, bg: '#2563eb', c: '#ffffff', m: 22, x: 237, y: 150 },
  { k: 'cv', w: 'VERDE', l: 'sticlă', box: true, bg: '#16a34a', c: '#ffffff', m: 22, x: 387, y: 150 },
  { k: 'cm', w: 'MARO', l: 'mâncare, frunze', box: true, bg: '#92400e', c: '#ffffff', m: 22, x: 534, y: 150 },
];
const SIMBOL = [{ k: 'simb', e: '♻️', l: 'simbolul reciclării', x: 312, y: 150, m: 140 }];
const PROPRIETATI = rand([['carton', '📦', 'carton: rigid'], ['plastic', '🧴', 'plastic: nu lasă apa'], ['textil', '🧦', 'textil: moale'], ['capace', '🔴', 'capace: rotunde']], 150, { m: 80 });
const IMBINARI = coloanaCuv([['i1', 'lipire: aracet sau bandă'], ['i2', 'legare: sfoară sau elastic'], ['i3', 'crestături: fante îmbinate'], ['i4', 'clapete: urechiușe îndoite']], 80, { m: 22 }, 75);
const CURAT = coloanaCuv([['cu1', 'spălat și uscat'], ['cu2', 'fără etichete lipicioase'], ['cu3', 'fără margini tăioase'], ['cu4', 'verificat de un adult']], 80, { m: 22, bg: '#dcfce7' }, 72);
const NU = rand([['conserva', '🥫', 'conserve'], ['sticlaG', '🍾', 'sticlă'], ['medic', '💊', 'medicamente'], ['deterg', '🧼', 'detergenți']], 150, { m: 80, tai: true });
const SUPORT = [
  { k: 'role', e: '🧻', l: 'trei role de înălțimi diferite', x: 312, y: 110, m: 100 },
  { k: 'baza', w: 'baza: un carton mai lat', box: true, bg: '#fde68a', m: 24, x: 312, y: 260 },
];
const STRATURI = [
  { k: 'pm', w: 'papier-mâché', box: true, bg: '#e5e7eb', c: '#1f2937', m: 28, x: 312, y: 70 },
  ...coloanaCuv([['pm1', 'fâșii de ziar'], ['pm2', 'aracet amestecat cu apă'], ['pm3', 'două, trei straturi'], ['pm4', 'apoi pictez cu guașă']], 150, { m: 22 }, 62),
];
const CAPCANE = coloanaCuv([['cp1', 'frumos, dar nefolositor'], ['cp2', 'lipiciul neuscat: piesele alunecă'], ['cp3', 'ambalajul neclătit miroase'], ['cp4', 'resturile, la containerul potrivit']], 80, { m: 22, bg: '#fee2e2' }, 72);
const CHITARA = coloanaCuv([['ch1', 'corpul: o cutie de pantofi'], ['ch2', 'gaura: o decupează adultul'], ['ch3', 'gâtul: o rolă lungă'], ['ch4', 'corzile: elastice, gros și subțire'], ['ch5', 'căluș: un creion sub elastice']], 60, { m: 21 }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Ce se întâmplă cu o sticlă după ce ai băut apa din ea? Azi aflăm pe larg cum dăm o viață nouă ambalajelor și construim din ele obiecte utile.' },
  { c: 'B', poza: 'arata', t: 'Aruncată, sticla devine deșeu. În natură, plasticul rămâne sute de ani. Refolosită, aceeași sticlă devine o resursă, adică un material din care facem ceva nou.', s: { obiecte: DESEU } },
  { c: 'B', poza: 'arata', t: 'Cei trei R au o ordine. Întâi reducem: folosim mai puține lucruri de unică folosință. Apoi refolosim: dăm obiectului o întrebuințare nouă. Abia la urmă reciclăm.', s: { obiecte: TREI_R } },
  { c: 'C', poza: 'gandeste', t: 'De ce reducem întâi? Reciclarea nu e mai bună?' },
  { c: 'B', poza: 'bucuros', t: 'Cel mai bun deșeu este cel care nici nu apare! Reciclarea e utilă, dar fabricile au nevoie de apă și de energie ca să facă materiale noi.', s: { obiecte: cu(TREI_R, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'La cumpărături iei o sacoșă de pânză, nu o pungă nouă. Ce faci?', var: ['reduc', 'reciclez', 'arunc'], corect: 'reduc', bine: 'Corect! Nu mai apare o pungă nouă, deci reduci deșeurile.', rau: 'Când nu mai folosim o pungă nouă, reducem deșeurile. Este primul R, cel mai important.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru reciclare, aruncăm deșeurile separat. Asta se numește colectare selectivă. În containerul galben punem plasticul și metalul, în cel albastru hârtia și cartonul, în cel verde sticla, iar în cel maro resturile de mâncare și frunzele.', s: { obiecte: CONTAINERE } },
  { c: 'B', q: { text: 'În ce container punem o cutie de carton, turtită?', var: ['albastru', 'galben', 'verde'], corect: 'albastru', bine: 'Bravo! Hârtia și cartonul merg la albastru. O turtim, ca să ocupe mai puțin loc.', rau: 'Hârtia și cartonul merg în containerul albastru. Galbenul e pentru plastic și metal, verdele pentru sticlă.' }, s: { obiecte: cu(CONTAINERE, 'ca', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe multe ambalaje vezi acest semn: săgeți care se urmăresc în cerc. Este simbolul reciclării. El ne spune că materialul poate fi reciclat.', s: { obiecte: SIMBOL } },
  { c: 'B', poza: 'arata', t: 'Înainte să construim, cunoaștem materialele. Cartonul e rigid. Plasticul este impermeabil, adică nu lasă apa să treacă. Textilele sunt moi, iar capacele sunt rotunde, bune pentru roți și ochi.', s: { obiecte: PROPRIETATI } },
  { c: 'B', q: { text: 'Faci un ghiveci pentru o plantă. De ce alegi o sticlă de plastic?', var: ['nu lasă apa', 'e moale', 'se rupe ușor'], corect: 'nu lasă apa', bine: 'Corect! Plasticul e impermeabil: ține apa și pământul ud, fără să se înmoaie ca un carton.', rau: 'Plasticul e impermeabil, adică nu lasă apa să treacă. Cartonul s-ar înmuia de la apă.' }, s: { obiecte: cu(PROPRIETATI, 'plastic', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Piesele se unesc în mai multe feluri: le lipim, le legăm cu sfoară, le îmbinăm prin crestături sau le prindem cu clapete, adică urechiușe îndoite și lipite.', s: { obiecte: IMBINARI } },
  { c: 'B', poza: 'arata', t: 'Îmbinarea prin crestături nu are nevoie de lipici. Facem câte o fantă în două bucăți de carton, până la jumătate, și le împingem una în alta. Ele stau în cruce, singure.', s: { obiecte: cu(IMBINARI, 'i3', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', q: { text: 'Două cartoane cu câte o fantă stau prinse fără lipici. Ce îmbinare este?', var: ['prin crestături', 'prin lipire', 'prin legare'], corect: 'prin crestături', bine: 'Bravo! Fantele intră una în alta și țin bucățile strâns.', rau: 'Bucățile cu fante, împinse una în alta, sunt îmbinate prin crestături. Nu e nevoie de lipici.' } },
  { c: 'B', poza: 'arata', t: 'Materialele trebuie să fie curate și sigure: spălate, uscate, fără etichete lipicioase și fără margini tăioase. Un adult le verifică înainte de lucru.', s: { obiecte: CURAT } },
  { c: 'B', poza: 'arata', t: 'Nu folosim cutii de conservă, sticlă, ambalaje de medicamente sau de detergenți și nimic din ce a atins carne crudă. Tăieturile în plastic și pistolul de lipit rămân la adult.', s: { obiecte: NU } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Exersăm cu un suport de creioane din role de hârtie. Planul e simplu: trei role de înălțimi diferite, lipite una lângă alta.', s: { obiecte: SUPORT } },
  { c: 'C', poza: 'gandeste', t: 'Am lipit cele trei role una de alta, dar suportul se răstoarnă când pun creioanele.' },
  { c: 'B', poza: 'arata', t: 'Suportul are nevoie de o bază mai lată. Lipim rolele pe un carton mai mare decât ele, cu cea mai înaltă în spate. Așa obiectul stă stabil.', s: { obiecte: cu(SUPORT, 'baza', { lumina: true }) } },
  { c: 'B', q: { text: 'Suportul de creioane se răstoarnă. Ce îl ajută să stea drept?', var: ['o bază mai lată', 'role mai înalte', 'mai mult decor'], corect: 'o bază mai lată', bine: 'Corect! O bază lată face obiectul stabil, chiar și plin cu creioane.', rau: 'Rolele înalte îl fac și mai instabil. O bază mai lată îl ține drept.' } },
  { c: 'C', poza: 'gandeste', t: 'Rolele au bucăți de hârtie lucioasă, iar guașa nu se prinde pe ele.' },
  { c: 'B', poza: 'arata', t: 'Le acoperim cu fâșii de ziar înmuiate în aracet amestecat cu apă, în două sau trei straturi. Hârtia lipită în straturi are un nume franțuzesc, scris pe tablă. După ce se usucă, guașa se prinde foarte bine.', s: { obiecte: STRATURI } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: obiectul frumos, dar nefolositor. Îl testăm: suportul ține creioanele? Hrănitoarea ține semințele? Un obiect bun e și util, și frumos.', s: { obiecte: cu(CAPCANE, 'cp1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: lipiciul neuscat. Aracetul are nevoie de timp, altfel piesele alunecă. Le ținem prinse cu cleme de rufe până se usucă.', s: { obiecte: cu(CAPCANE, 'cp2', { lumina: true }) } },
  { c: 'B', q: { text: 'Până când ținem piesele lipite cu aracet prinse cu cleme?', var: ['până se usucă', 'o secundă', 'deloc'], corect: 'până se usucă', bine: 'Bravo! Când aracetul s-a uscat, piesele stau singure, bine prinse.', rau: 'Aracetul ține abia după ce se usucă. Până atunci, clemele țin piesele la locul lor.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: ambalajul neclătit. O cutie de iaurt nespălată miroase urât și face mucegai. De aceea spălăm și uscăm totul înainte.', s: { obiecte: cu(CAPCANE, 'cp3', { lumina: true }) } },
  { c: 'B', q: { text: 'După lucru au rămas resturi de carton și de plastic. Ce faci cu ele?', var: ['le sortez', 'le amestec', 'le las pe bancă'], corect: 'le sortez', bine: 'Corect! Cartonul merge la albastru, plasticul la galben. Așa pot fi reciclate.', rau: 'Resturile le sortăm: cartonul la albastru, plasticul la galben. Amestecate, se reciclează greu.' }, s: { obiecte: cu(CAPCANE, 'cp4', { lumina: true }) } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum construim o chitară. Corpul e o cutie de pantofi. Adultul decupează o gaură rotundă în capac. Gâtul e o rolă lungă, iar corzile sunt elastice întinse peste gaură.', s: { obiecte: CHITARA } },
  { c: 'B', poza: 'arata', t: 'Sub elastice punem un creion culcat, numit căluș. El ridică elasticele de pe cutie, ca să vibreze liber. Gâtul îl prindem de cutie cu clapete lipite.', s: { obiecte: cu(CHITARA, 'ch5', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am ciupit elasticele! Cel gros sună altfel decât cel subțire.' },
  { c: 'B', q: { text: 'Care elastic scoate sunetul cel mai jos, mai gros?', var: ['elasticul gros', 'elasticul subțire', 'niciunul'], corect: 'elasticul gros', bine: 'Bravo! Elasticul gros vibrează mai încet, așa că sunetul lui e mai jos.', rau: 'Elasticul gros vibrează mai încet și scoate un sunet mai jos. Cel subțire sună mai înalt.' }, s: { obiecte: cu(CHITARA, 'ch4', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit decorăm chitara cu fâșii de ziar și guașă și îi scriem numele. Din deșeuri ai făcut un instrument muzical!', s: { obiecte: [{ k: 'chit', e: '🎸', l: 'chitara din cutie', x: 312, y: 160, m: 140 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre obiectele din materiale reciclabile.', s: { obiecte: [], card: { titlu: '⭐ Obiecte din reciclabile', randuri: ['Întâi reducem, apoi refolosim, la urmă reciclăm.', 'Colectăm selectiv: galben, albastru, verde, maro.', 'Materialele sunt curate, uscate și fără margini tăioase.', 'Unim prin lipire, legare, crestături sau clapete.', 'Obiectul bun e util și frumos; tăieturile grele le face adultul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Refolosim materiale curate și sigure, alegem îmbinarea potrivită și testăm obiectul. Tăieturile grele le face adultul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Hârtia și cartonul le punem în containerul...', null, 'albastru', ['galben', 'verde'], 'Albastru pentru hârtie și carton.'),
    b('Primul dintre cei trei R este...', null, 'reducem', ['reciclăm', 'refolosim'], 'Întâi reducem, apoi refolosim, la urmă reciclăm.'),
    b('🥫 Cutia de conservă nu o folosim, pentru că are...', 'De ce nu folosim cutia de conservă?', 'margini tăioase', ['culori vii', 'etichetă'], 'Marginile cutiei de conservă ne pot tăia.'),
    // mediu
    e('Un material care nu lasă apa să treacă este...', null, 'impermeabil', ['rigid', 'moale'], 'Plasticul este impermeabil.'),
    e('Două cartoane cu fante, împinse una în alta, sunt îmbinate prin...', null, 'crestături', ['legare', 'lipire'], 'Crestăturile țin bucățile fără lipici.'),
    e('🧴 Sticlele de plastic goale merg în containerul...', 'În ce container punem sticlele de plastic goale?', 'galben', ['albastru', 'maro'], 'Galben pentru plastic și metal.'),
    // de gândire
    e('Robotul din cutii e frumos, dar cade mereu. Ce îi lipsește?', null, 'o bază stabilă', ['mai multe culori', 'o antenă'], 'Un obiect bun e și util, și stabil.'),
    e('🎸 La chitara din cutie, sunetul mai înalt îl scoate elasticul...', 'La chitara din cutie, ce elastic scoate sunetul mai înalt?', 'subțire', ['gros', 'rupt'], 'Elasticul subțire vibrează mai repede și sună mai înalt.'),
  ];
}
