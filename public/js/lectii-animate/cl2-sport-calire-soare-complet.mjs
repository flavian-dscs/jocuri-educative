// Educație fizică, clasa a II-a (varianta Completă): ce înseamnă călirea (obișnuim corpul încet cu aerul, apa
// și soarele); băile de aer, apa răcoroasă și frecarea cu prosopul, soarele de dimineață și de seară (vitamina D);
// cele patru reguli (treptat, zilnic, doar sănătoși, cu acordul părinților); soarele de la amiază și scuturile
// (pălăria, crema pusă cu un adult, apa de băut, hainele subțiri și deschise la culoare, umbra); exersăm: rucsacul
// pentru parc și regula umbrei; capcane (norii, setea, privitul direct la soare, apa foarte rece dintr-odată)
// și semnalele de alarmă (durere de cap, amețeală, piele arsă: umbră, apă, un adult); aplicăm: paharele de apă
// (numărare pe grupe de câte cinci) și planul unei zile de vară. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-calire-soare-complet', baza: 'cl2-sport-calire-soare', titlu: 'Călirea corpului și protecția față de soare', icon: '☀️', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['2-educatie-fizica-calirea-protectia-solara'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const PRIETENI = rand([['aer', '🌬️', 'aerul'], ['apa', '💧', 'apa'], ['soare', '☀️', 'soarele']], 150, { m: 100 });
const REGULI = coloanaCuv([['r1', 'Treptat, puțin câte puțin'], ['r2', 'Zilnic, nu o dată pe lună'], ['r3', 'Doar sănătoși, fără febră'], ['r4', 'Cu acordul părinților']], 80, { m: 26 }, 80);
const SCUTURI = rand([['palarie', '👒', 'pălărie'], ['crema', '🧴', 'cremă'], ['apa', '💧', 'apă de băut'], ['haine', '👕', 'haine deschise'], ['umbra', '🌳', 'umbră']], 170, { m: 70 });
const RUCSAC = rand([['palarie', '👒', 'pălărie'], ['apa', '💧', 'sticlă cu apă'], ['crema', '🧴', 'cremă'], ['fular', '🧣', 'fular de lână']], 170, { m: 80 });
const CAPCANE = coloanaCuv([['c1', '❌ e înnorat, nu-mi trebuie cremă'], ['c2', '❌ nu mi-e sete, nu beau'], ['c3', '❌ mă uit direct la soare'], ['c4', '❌ apă foarte rece, dintr-odată']], 80, { m: 22, bg: '#fee2e2' }, 75);
const ALARMA = rand([['a1', '🤕', 'mă doare capul'], ['a2', '😵', 'amețesc'], ['a3', '🔴', 'pielea arsă']], 120, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm pe larg ce înseamnă să ne călim corpul și cum ne apărăm de soare atunci când e prea puternic.', s: { obiecte: PRIETENI } },
  { c: 'B', poza: 'arata', t: 'A căli corpul înseamnă a-l obișnui, încet, cu aerul, cu apa și cu soarele. Un corp călit suportă mai ușor frigul și căldura și răcește mai rar.', s: { obiecte: [...PRIETENI, et('def', 'călirea = obișnuim corpul încet', 312, 300, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Adică stau în frig până mă obișnuiesc?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Călirea se face cu măsură, cu haine potrivite și cu acordul părinților. Nu tremurăm de frig și nu stăm ore întregi în soare.' },
  { c: 'B', q: { text: 'Ce înseamnă să ne călim corpul?', var: ['îl obișnuim încet', 'stăm mult în frig', 'mâncăm dulciuri'], corect: 'îl obișnuim încet', bine: 'Corect! Obișnuim corpul încet cu aerul, apa și soarele, ca să fie mai rezistent.', rau: 'Călirea înseamnă să obișnuim corpul încet, cu măsură, cu aerul, apa și soarele. Nu stăm în frig până tremurăm.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cu aerul: ne jucăm afară în fiecare zi, în orice anotimp, îmbrăcați după vreme. Aerisim camera dimineața și înainte de culcare.', s: { obiecte: cu(PRIETENI, 'aer', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu apa: dimineața ne spălăm pe față, pe gât și pe brațe cu apă răcoroasă. Apoi ne frecăm bine cu prosopul, până se încălzește pielea.', s: { obiecte: cu(PRIETENI, 'apa', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cu soarele: puțin soare dimineața sau spre seară ne face bine. Ne dă voie bună și ajută corpul să facă vitamina D, de care oasele au nevoie.', s: { obiecte: cu(PRIETENI, 'soare', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Călirea are patru reguli. O facem treptat, începând cu puțin. O facem zilnic. O facem doar când suntem sănătoși, fără febră. Și o facem cu acordul părinților.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Ai răcit și ai febră. Ce faci cu călirea?', var: ['fac pauză', 'o fac dublă', 'mă spăl cu gheață'], corect: 'fac pauză', bine: 'Corect! Întâi te vindeci, apoi reiei călirea încet, puțin câte puțin.', rau: 'Când avem febră, facem pauză. După ce ne vindecăm, reluăm încet, de la puțin.' }, s: { obiecte: cu(REGULI, 'r3', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, soarele de vară. La orele de amiază, în mijlocul zilei, soarele e cel mai puternic. Razele lui pot arde pielea, chiar dacă nu le simțim. Pielea arsă se înroșește și ustură.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 160, m: 140, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'De aceea avem cinci scuturi: pălăria cu boruri largi, crema cu protecție solară, apa de băut, hainele subțiri și deschise la culoare și umbra, la amiază.', s: { obiecte: SCUTURI } },
  { c: 'B', poza: 'arata', t: 'Crema o punem împreună cu un adult, înainte să ieșim: pe față, pe urechi, pe gât, pe brațe și pe picioare. Adultul o pune din nou după bălăceală, pentru că apa o spală.', s: { obiecte: cu(SCUTURI, 'crema', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Mergem la parc într-o zi de vară. Ce punem în rucsac?', s: { obiecte: RUCSAC } },
  { c: 'C', poza: 'bucuros', t: 'Pălăria, sticla cu apă și crema, pe care o punem cu un adult! Fularul de lână rămâne acasă.', s: { obiecte: cu(RUCSAC, 'fular', { tai: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și îmbraci un tricou subțire, deschis la culoare. Hainele deschise la culoare ne țin mai răcoare la soare.' },
  { c: 'B', q: { text: 'E ora 1, la amiază, vara, în parc. Unde te joci?', rostit: 'E ora unu, la amiază, vara, în parc. Unde te joci?', var: ['la umbră', 'în plin soare', 'pe asfalt'], corect: 'la umbră', bine: 'Bravo! La amiază soarele arde cel mai tare. Ne jucăm la umbră și ne odihnim.', rau: 'La amiază soarele e cel mai puternic. Ne jucăm la umbră, iar jocurile de alergare le lăsăm pentru seară.' } },
  { c: 'B', poza: 'arata', t: 'Un truc pentru afară: privește-ți umbra. Dacă umbra ta e mai scurtă decât tine, soarele e foarte puternic și mergem la umbră. Dacă e mai lungă decât tine, soarele e mai blând.', s: { obiecte: [{ k: 'om1', e: '🧍', l: 'la amiază', m: 100, x: 170, y: 130 }, { k: 'u1', w: 'umbra', box: true, bg: '#94a3b8', m: 18, x: 170, y: 240 }, { k: 'om2', e: '🧍', l: 'spre seară', m: 100, x: 450, y: 130 }, { k: 'u2', w: 'umbra mea este lungă, lungă', box: true, bg: '#94a3b8', m: 18, x: 450, y: 240 }] } },
  { c: 'B', q: { text: 'Umbra ta e mai lungă decât tine. Cum e soarele?', var: ['mai blând', 'foarte puternic', 'apus'], corect: 'mai blând', bine: 'Corect! Dimineața și spre seară umbra e lungă, iar soarele e mai blând. Pălăria rămâne totuși pe cap.', rau: 'Umbra lungă arată că soarele e jos pe cer și mai blând. Umbra scurtă arată soare puternic.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: e înnorat, deci nu ne ardem. Greșit! Razele care ard pielea trec și prin nori. A doua: nu ne e sete, deci nu bem. La căldură bem apă des, puțin câte puțin.', s: { obiecte: cu(CAPCANE, ['c1', 'c2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: ne uităm direct la soare. Nu facem asta niciodată, nici cu ochelari de soare, pentru că ne strică ochii. A patra: ne călim dintr-odată, cu apă foarte rece. Călirea se face treptat.', s: { obiecte: cu(CAPCANE, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ține minte semnalele de alarmă. Dacă la soare ne doare capul, amețim sau pielea s-a înroșit și ustură, mergem imediat la umbră, bem apă și spunem unui adult.', s: { obiecte: [...ALARMA, et('fa', 'umbră, apă și un adult!', 312, 290, '#bbf7d0', 28)] } },
  { c: 'B', q: { text: 'Te joci la soare și te doare capul. Ce faci întâi?', var: ['merg la umbră', 'mai alerg puțin', 'mă culc la soare'], corect: 'merg la umbră', bine: 'Corect! Mergem la umbră, bem apă și spunem imediat unui adult.', rau: 'Durerea de cap la soare e un semnal de alarmă. Mergem la umbră, bem apă și spunem unui adult.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ana petrece o zi de vară la bunici. Bea apă des: trei pahare până la prânz și încă trei după-amiaza. Numără paharele pe grupe de câte cinci.', s: { obiecte: [...grupe('ph', '🥛', 6, 160, 50), et('phl', 'pahare cu apă', 312, 260, '#e0f2fe')] } },
  { c: 'B', q: { text: 'Câte pahare cu apă a băut Ana?', var: [6, 5, 3], corect: 6, bine: 'Bravo! O grupă de cinci și încă unul: șase pahare. Pe căldură bem des, puțin câte puțin.', rau: 'Avem o grupă de cinci pahare și încă unul. Cinci și cu unu fac șase. Sau: trei și cu trei fac șase.' } },
  { c: 'B', poza: 'arata', t: 'Ana își face planul zilei. La ora nouă dimineața, o plimbare. La ora unu, la amiază, vrea să se joace cu mingea în curte, în plin soare. La ora șase seara, o plimbare cu bicicleta, cu casca pe cap.', s: { obiecte: [], creta: ['ora 9 dimineața: plimbare', 'ora 1, la amiază: minge în plin soare', 'ora 6 seara: bicicletă, cu casca'], cretaY: 120 } },
  { c: 'B', q: { text: 'Ce trebuie să schimbe Ana în planul ei?', var: ['mingea de la amiază', 'plimbarea de dimineață', 'bicicleta de seară'], corect: 'mingea de la amiază', bine: 'Corect! La amiază soarele e prea puternic. Atunci Ana se odihnește la umbră sau în casă, iar mingea o lasă pentru seară.', rau: 'Dimineața și seara soarele e blând. La amiază e prea puternic, așa că jocul cu mingea se mută seara.' } },
  { c: 'C', poza: 'bucuros', t: 'Și eu îmi fac un plan: mă joc dimineața și seara, iar la amiază stau la umbră!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile călirii și ale soarelui.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Călirea și soarele', randuri: ['Călirea: treptat, zilnic, doar sănătoși', 'Aer, apă și soare, cu acordul părinților', 'Vara: pălărie, apă și cremă pusă cu un adult', 'La amiază stăm la umbră', 'Nu privim niciodată direct soarele'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne călim cu aer, apă și soare, treptat, zilnic, doar sănătoși și cu acordul părinților. Vara purtăm pălărie, bem apă, punem cremă cu un adult și stăm la umbră la amiază.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Prietenii călirii sunt aerul, apa și...', null, 'soarele', ['zahărul', 'televizorul']),
    b('🧴 Crema de protecție solară o punem împreună cu...', 'Cu cine punem crema de protecție solară?', 'un adult', ['un coleg mic', 'nimeni']),
    b('👒 Pe cap, vara, la soare, purtăm...', 'Ce purtăm pe cap, vara, la soare?', 'pălărie', ['căciulă de lână', 'nimic']),
    // mediu
    e('Călirea o facem...', null, 'treptat, zilnic', ['dintr-odată', 'o dată pe an']),
    e('Când avem febră, de la călire facem...', null, 'pauză', ['dublu', 'mai repede'], 'Întâi ne vindecăm, apoi reluăm încet.'),
    e('☁️ Vara, când e înnorat, razele care ard pielea...', 'Vara, când e înnorat, ce fac razele care ard pielea?', 'trec prin nori', ['dispar', 'se opresc'], 'Razele care ard pielea trec și prin nori, așa că ne protejăm și când e înnorat.'),
    // de gândire
    e('Umbra ta e mai scurtă decât tine. Unde mergi?', null, 'la umbră', ['la soare', 'pe nisipul fierbinte'], 'Umbra mai scurtă decât noi arată că soarele e foarte puternic.'),
    e('Ana a băut 4 pahare cu apă dimineața și 3 după-amiaza. Câte în total?', 'Ana a băut patru pahare cu apă dimineața și trei după-amiaza. Câte pahare în total?', 7, [6, 1], 'Adunăm paharele: patru și cu trei.'),
  ];
}
