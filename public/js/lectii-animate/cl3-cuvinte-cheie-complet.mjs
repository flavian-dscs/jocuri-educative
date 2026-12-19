// Limba și literatura română, clasa a III-a: cuvintele-cheie, pe larg – definiția (cele mai importante cuvinte, care
// poartă informația); proba ascunderii; ce fel de cuvinte sunt de obicei (nume de ființe și lucruri, cuvinte care
// arată acțiuni, uneori un număr sau o însușire); cum le găsim (cine, ce face, unde, când, de ce); câte alegem;
// cuvintele care repetă același înțeles; cuvintele-cheie ale întrebării; ideea principală alcătuită din
// cuvinte-cheie; capcane: „nu” e mic, dar e cheie; cuvintele lungi nu sunt neapărat cheie; subliniem prea mult;
// aplicăm: notițe în schemă, povestire și titlu. Texte informative originale: „Ursul brun” și „Barza albă”
// (fapte reale). Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cuvinte-cheie-complet', baza: 'cl3-cuvinte-cheie', titlu: 'Cuvintele-cheie ale unui text', icon: '🔑', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cuvinte-cheie'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Ursul brun', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Ursul brun trăiește în pădurile din munți.'],
    ['r1', 'Mănâncă fructe de pădure, rădăcini, miere și pește.'],
    ['r2', 'Toamna se îngrașă, ca să aibă rezerve pentru iarnă.'],
    ['r3', 'Iarna doarme mult într-o vizuină numită bârlog.'],
    ['r4', 'Puii se nasc iarna, chiar în bârlog.'],
  ], 95, { m: 18 }, 54),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const FARA_CHEIE = [
  { k: 'titlu', w: '…', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', '… … … în … din … .'],
    ['r1', '… … de …, …, … și … .'],
    ['r2', '… se …, ca să … … pentru … .'],
  ], 110, { m: 22 }, 70),
];
const CHEI = [
  ...randCuv([['k1', 'ursul brun'], ['k2', 'păduri'], ['k3', 'munți']], 80, { m: 22, bg: '#fde68a' }),
  ...randCuv([['k4', 'fructe'], ['k5', 'miere'], ['k6', 'pește']], 160, { m: 22, bg: '#fde68a' }),
  ...randCuv([['k7', 'toamna'], ['k8', 'se îngrașă'], ['k9', 'rezerve']], 240, { m: 22, bg: '#fde68a' }),
  ...randCuv([['k10', 'iarna'], ['k11', 'doarme'], ['k12', 'bârlog']], 320, { m: 22, bg: '#fde68a' }),
];
const FELURI = [
  { k: 'f1', w: 'nume de ființe și lucruri', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 70 },
  ...coloanaCuv([['f1a', 'urs'], ['f1b', 'pădure'], ['f1c', 'bârlog']], 140, { m: 22, bg: '#fde68a' }, 60, 170),
  { k: 'f2', w: 'cuvinte care arată acțiuni', box: true, bg: '#bbf7d0', m: 20, x: 454, y: 70 },
  ...coloanaCuv([['f2a', 'mănâncă'], ['f2b', 'se îngrașă'], ['f2c', 'doarme']], 140, { m: 22, bg: '#fde68a' }, 60, 454),
  { k: 'fx', w: 'Uneori: un număr sau o însușire importantă.', m: 17, c: '#fde68a', x: 312, y: 340 },
];
const IDEE = [
  ...randCuv([['k1', 'ursul brun'], ['k2', 'păduri'], ['k8', 'se îngrașă'], ['k11', 'doarme'], ['k12', 'bârlog']], 90, { m: 18, bg: '#fde68a' }),
  { k: 'idee', w: 'Ursul brun trăiește în păduri,', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 200 },
  { k: 'idee2', w: 'se îngrașă toamna și doarme iarna în bârlog.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 255 },
  { k: 'il', w: 'ideea principală, din cuvinte-cheie', m: 17, c: '#fde68a', x: 312, y: 330 },
];
const NU = [
  { k: 'n1', w: 'Pinguinii nu zboară.', box: true, bg: '#bbf7d0', m: 28, x: 312, y: 100 },
  { k: 'n1e', e: '🐧', x: 312, y: 200, m: 70 },
  { k: 'n2', w: 'Pinguinii zboară.', box: true, bg: '#fecdd3', m: 28, x: 312, y: 300, tai: true },
];
const BARZA = [
  { k: 'titlu', w: 'Barza albă', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['b0', 'Barza albă își face cuibul pe stâlpi și pe acoperișuri.'],
    ['b1', 'Se hrănește cu broaște, pești mici și insecte.'],
    ['b2', 'La sfârșitul verii, zboară spre Africa, unde e cald.'],
    ['b3', 'Primăvara se întoarce, de multe ori la același cuib.'],
  ], 105, { m: 18 }, 60),
];
const SCHEMA = [
  { k: 'sc', w: 'barza albă', box: true, bg: '#fde68a', m: 26, x: 312, y: 200 },
  { k: 's1', w: 'cuib: stâlpi, acoperișuri', l: 'unde', box: true, bg: '#e0f2fe', m: 18, x: 160, y: 70 },
  { k: 's2', w: 'hrană: broaște, pești, insecte', l: 'ce mănâncă', box: true, bg: '#e0f2fe', m: 18, x: 464, y: 70 },
  { k: 's3', w: 'sfârșitul verii: Africa', l: 'pleacă', box: true, bg: '#e0f2fe', m: 18, x: 160, y: 330 },
  { k: 's4', w: 'primăvara: același cuib', l: 'se întoarce', box: true, bg: '#e0f2fe', m: 18, x: 464, y: 330 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg despre cuvintele-cheie: ce sunt, ce fel de cuvinte sunt, cum le alegem și la ce ne folosesc.' },
  { c: 'C', poza: 'gandeste', t: 'Cuvinte-cheie… Ca o cheie care deschide o ușă?' },
  { c: 'B', poza: 'arata', t: 'Exact! Ele deschid înțelesul textului. Ascultă un text informativ, Ursul brun. Ursul brun trăiește în pădurile din munți. Mănâncă fructe de pădure, rădăcini, miere și pește. Toamna se îngrașă, ca să aibă rezerve pentru iarnă.', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Iarna doarme mult într-o vizuină numită bârlog. Puii se nasc iarna, chiar în bârlog.', s: { obiecte: lumina(['r3', 'r4']) } },
  { c: 'C', poza: 'bucuros', t: 'Nu știam că puii de urs se nasc iarna, chiar în bârlog!' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cuvintele-cheie sunt cele mai importante cuvinte dintr-un text. Ele poartă informația. Uite proba: dacă le ascundem, rămân doar cuvintele mici.', s: { obiecte: FARA_CHEIE } },
  { c: 'C', poza: 'gandeste', t: 'În, din, și, ca să… Singure nu-mi spun nimic!' },
  { c: 'B', poza: 'arata', t: 'Acum invers: păstrăm doar cuvintele-cheie. Chiar și fără celelalte, înțelegem aproape tot textul despre urs.', s: { obiecte: CHEI } },
  { c: 'B', poza: 'arata', t: 'De obicei, cuvintele-cheie sunt nume de ființe și lucruri, ca urs, pădure, bârlog. Sau cuvinte care arată acțiuni, ca mănâncă, se îngrașă, doarme. Uneori, și un număr sau o însușire importantă.', s: { obiecte: FELURI } },
  { c: 'B', q: { text: 'Mănâncă fructe de pădure, rădăcini, miere și pește. Care este cuvânt-cheie?', rostit: null, var: ['miere', 'și', 'de'], corect: 'miere', bine: 'Bravo! Miere ne spune ce mănâncă ursul. Și și de doar leagă cuvintele.', rau: 'Și și de sunt cuvinte mici, de legătură. Miere este cuvânt-cheie: ne spune ce mănâncă ursul.' }, s: { obiecte: lumina('r1') } },
  { c: 'B', poza: 'arata', t: 'Cum le găsim? Ne punem întrebări: despre cine sau despre ce e textul? Ce face? Unde? Când? De ce? Cuvintele care răspund sunt, de obicei, cuvinte-cheie.', s: { obiecte: TEXT } },
  { c: 'B', q: { text: 'De ce se îngrașă ursul toamna? Ce cuvânt-cheie răspunde?', rostit: null, var: ['rezerve', 'ca', 'să'], corect: 'rezerve', bine: 'Corect! Se îngrașă ca să aibă rezerve pentru iarnă. Rezerve răspunde la întrebarea de ce.', rau: 'Ca și să sunt cuvinte mici. Răspunsul este: ca să aibă rezerve pentru iarnă. Cuvântul-cheie este rezerve.' }, s: { obiecte: lumina('r2') } },
  { c: 'B', poza: 'arata', t: 'Câte cuvinte-cheie alegem? Puține: unul, două sau trei într-o propoziție. Dacă subliniem tot, nu mai vedem ce e important.' },
  { c: 'B', poza: 'arata', t: 'Din cuvintele-cheie alcătuim ideea principală a textului: Ursul brun trăiește în păduri, se îngrașă toamna și doarme iarna în bârlog.', s: { obiecte: IDEE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încearcă tu. Propoziția este: Iarna doarme mult într-o vizuină numită bârlog. Ce cuvinte-cheie alegi?', s: { obiecte: lumina('r3') } },
  { c: 'C', poza: 'gandeste', t: 'Aleg: iarna, doarme, vizuină, numită și bârlog.' },
  { c: 'B', poza: 'arata', t: 'Sunt prea multe. Numită nu aduce nicio informație. Iar vizuină și bârlog spun același lucru, așa că păstrăm unul singur: bârlog. Rămân: iarna, doarme, bârlog.', s: { obiecte: [...lumina('r3'), ...randCuv([['k10', 'iarna'], ['k11', 'doarme'], ['k12', 'bârlog']], 360, { m: 22, bg: '#bbf7d0' })] } },
  { c: 'B', q: { text: 'Puii se nasc iarna, chiar în bârlog. Ce cuvinte-cheie alegem?', rostit: null, var: ['puii, nasc, bârlog', 'se, chiar, în', 'chiar, în'], corect: 'puii, nasc, bârlog', bine: 'Bravo! Cine? Puii. Ce se întâmplă? Se nasc. Unde? În bârlog. Se, chiar și în sunt cuvinte mici.', rau: 'Se, chiar și în nu poartă informație. Întreabă-te: cine, ce se întâmplă, unde? Puii, nasc, bârlog.' }, s: { obiecte: lumina('r4') } },
  { c: 'B', poza: 'arata', t: 'Cuvintele-cheie ne ajută și să găsim un răspuns. Întâi găsim cuvântul-cheie al întrebării, apoi îl căutăm în text. Atenție: în text poate apărea un cuvânt cu același înțeles.', s: { obiecte: [...TEXT, { k: 'iq', w: 'Cu ce se hrănește ursul?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 370 }] } },
  { c: 'B', q: { text: 'Cu ce se hrănește ursul? Care este cuvântul-cheie al întrebării?', rostit: null, var: ['hrănește', 'cu', 'ce'], corect: 'hrănește', bine: 'Corect! În text nu scrie se hrănește, ci mănâncă, care are același înțeles. Rândul doi ne dă răspunsul.', rau: 'Cu și ce sunt cuvinte mici. Cuvântul-cheie este hrănește. În text îl găsim cu alt cuvânt: mănâncă.' }, s: { obiecte: [...lumina('r1'), { k: 'iq', w: 'Cu ce se hrănește ursul?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 370 }] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: un cuvânt mic poate fi cheie. Pinguinii nu zboară. Dacă scoatem cuvântul nu, spunem exact pe dos! Cuvântul nu este cuvânt-cheie.', s: { obiecte: NU } },
  { c: 'B', q: { text: 'Liliacul nu este pasăre, ci mamifer. Ce cuvânt mic nu putem scoate?', rostit: null, var: ['nu', 'este'], corect: 'nu', bine: 'Bravo! Fără nu, am spune că liliacul este pasăre, ceea ce nu e adevărat.', rau: 'Fără nu, propoziția ar spune pe dos: liliacul este pasăre. Nu este cuvânt-cheie.' }, s: { obiecte: [{ k: 'n1', w: 'Liliacul nu este pasăre, ci mamifer.', box: true, bg: '#bbf7d0', m: 24, x: 312, y: 100 }, { k: 'n1e', e: '🦇', x: 312, y: 230, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: alegem cuvintele lungi sau frumoase. Un cuvânt-cheie nu este cel mai lung, ci cel fără de care nu înțelegem textul. Pește e scurt, dar e cheie.', s: { obiecte: lumina('r1') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: subliniem tot rândul. Atunci notițele sunt la fel de lungi ca textul și nu ne mai ajută. Alegem puțin și bine.', s: { obiecte: cu(TEXT, ['r0', 'r1', 'r2', 'r3', 'r4'], { lumina: true, bg: '#fecdd3' }) } },
  { c: 'B', q: { text: 'Ursul brun trăiește în pădurile din munți. Ce subliniem?', rostit: null, var: ['ursul, pădurile, munți', 'tot rândul', 'în, din'], corect: 'ursul, pădurile, munți', bine: 'Corect! Trei cuvinte ne spun tot: cine și unde. Restul doar le leagă.', rau: 'Dacă subliniem tot rândul, nu mai vedem ce e important. Alegem: ursul, pădurile, munți.' }, s: { obiecte: lumina('r0') } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm pe un text nou, Barza albă. Barza albă își face cuibul pe stâlpi și pe acoperișuri. Se hrănește cu broaște, pești mici și insecte. La sfârșitul verii, zboară spre Africa, unde e cald. Primăvara se întoarce, de multe ori la același cuib.', s: { obiecte: BARZA } },
  { c: 'B', poza: 'arata', t: 'Facem notițe cu cuvinte-cheie, într-o schemă. În mijloc: barza albă. În jur: unde își face cuibul, ce mănâncă, când și unde pleacă, când se întoarce.', s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'Ce cuvânt-cheie arată unde pleacă barza la sfârșitul verii?', rostit: null, var: ['Africa', 'cald', 'zboară'], corect: 'Africa', bine: 'Bravo! Africa răspunde la întrebarea unde. Zboară arată acțiunea, nu locul.', rau: 'Întrebarea este unde. Locul este Africa. Zboară arată ce face barza, nu unde merge.' }, s: { obiecte: cu(BARZA, 'b2', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Cu schema pot povesti tot! Barza își face cuibul pe stâlpi, mănâncă broaște și pești, pleacă în Africa la sfârșitul verii și se întoarce primăvara.', s: { obiecte: SCHEMA } },
  { c: 'B', q: { text: 'Ce titlu nou s-ar potrivi notițelor despre barză?', rostit: null, var: ['Călătoarea cu aripi albe', 'Ursul somnoros', 'Vacanța la mare'], corect: 'Călătoarea cu aripi albe', bine: 'Perfect! Cuvintele-cheie vorbesc despre o pasăre albă care călătorește departe și se întoarce.', rau: 'Notițele sunt despre barză: albă, pleacă în Africa, se întoarce. Titlul potrivit: Călătoarea cu aripi albe.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce sunt cuvintele-cheie și cum le folosim.', s: { obiecte: [], card: { titlu: '⭐ Cuvintele-cheie', randuri: ['Sunt cele mai importante cuvinte din text: poartă informația.', 'De obicei sunt nume de ființe și lucruri sau cuvinte care arată acțiuni.', 'Răspund la întrebările: cine, ce face, unde, când, de ce.', 'Alegem puține; atenție la nu, care schimbă tot înțelesul.', 'Ne ajută la notițe, la ideea principală, la povestire și la titlu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cuvintele-cheie sunt cele mai importante: fără ele textul nu se înțelege.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Fără ce cuvinte nu se înțelege un text?', null, 'cuvintele-cheie', ['cuvintele de legătură', 'semnele de punctuație']),
    b('Delfinul înoată repede în mare. Care este cuvânt-cheie?', null, 'delfinul', ['în'], 'Cuvintele mici, ca în, doar leagă cuvintele.'),
    b('Melcul își poartă casa în spate. Care cuvânt nu este cheie?', null, 'în', ['melcul', 'casa'], 'Cuvintele mici, de legătură, nu sunt cheie.'),
    // mediu
    e('Notițele sunt: albina, flori, nectar, miere. Despre ce este textul?', null, 'despre albină', ['despre mare', 'despre o excursie']),
    e('Ghioceii înfloresc la sfârșitul iernii. Ce cuvinte-cheie arată timpul?', null, 'sfârșitul iernii', ['ghioceii', 'înfloresc'], 'Timpul răspunde la întrebarea când.'),
    e('Peștii nu pot trăi pe uscat. Fără ce cuvânt se schimbă înțelesul?', null, 'nu', ['pe', 'pot'], 'Cuvântul nu este mic, dar schimbă tot înțelesul.'),
    // de gândire
    e('Mărul are vitamine, care ne apără de boli. Ce cuvinte-cheie alegi?', null, 'mărul, vitamine, boli', ['care, ne, de', 'tot rândul'], 'Alegem puține cuvinte, cele care poartă informația.'),
    e('Notițele sunt: ursul, iarna, bârlog. La ce întrebare răspunde bârlog?', null, 'unde', ['când', 'cine'], 'Bârlogul este un loc: vizuina ursului.'),
  ];
}
