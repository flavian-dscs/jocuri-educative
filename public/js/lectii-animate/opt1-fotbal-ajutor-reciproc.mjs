// Ora de fotbal (opțional), clasa I: Ne ajutăm la exerciții și ne respectăm sarcinile în grupă – tehnici de ajutor
// reciproc (ținem colegul de mână la echilibru, îi pasăm ușor, îi arătăm mișcarea, îl încurajăm, îl ajutăm să se
// ridice și anunțăm profesorul) și responsabilitățile din grupă (căpitanul, cel care numără, cel cu mingile și cu
// jaloanele), fiecare cu sarcina lui. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-ajutor-reciproc', titlu: 'Ne ajutăm și ne respectăm sarcinile', icon: '🤝', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-ajutor-reciproc'] };
export const CAPITOLE = ['Pornim', 'Ne ajutăm', 'Fiecare are o sarcină', 'Lucrăm în grupă', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['c1', '🧒', ''], ['mana', '🤝', ''], ['c2', '👧', '']], 170, { m: 100 });
const AJUTOR = [
  ob('echilibru', '🤝', 'îl țin de mână la echilibru', 130, 130, 70),
  ob('pasa', '⚽', 'îi dau o pasă ușoară', 312, 130, 70),
  ob('arat', '👉', 'îi arăt mișcarea', 494, 130, 70),
  ob('bravo', '👏', 'îl încurajez', 200, 290, 70),
  ob('ridic', '🙋', 'îl ajut să se ridice', 424, 290, 70),
];
const SARCINI = [
  ob('capitan', '🧢', 'căpitanul: aranjează rândul', 130, 130, 70),
  ob('numara', '🔢', 'cel care numără pasele', 312, 130, 70),
  ob('mingi', '⚽', 'cel cu mingile', 494, 130, 70),
  ob('jaloane', '🔺', 'cel cu jaloanele', 220, 290, 70),
  ob('apa', '💧', 'cel care amintește de apă', 404, 290, 70),
];
const GRUPA = [
  ...[0, 1, 2, 3].map((i) => ({ k: `g${i}`, e: ['🧒', '👧', '👦', '🧒🏽'][i], m: 60, x: 160 + i * 100, y: 170 })),
  et('rand', 'ne așteptăm rândul', 312, 280, '#bbf7d0', 20),
  et('strang', 'la final strângem materialele împreună', 312, 340, '#fde68a', 19),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. La fotbal nu jucăm singuri. Azi învățăm cum ne ajutăm la exerciții și cum lucrăm în grupă.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Când ne ajutăm unii pe alții, învățăm mai repede. Și ne ferim de lovituri.' },

  // Ne ajutăm
  { cap: 1, c: 'B', poza: 'arata', t: 'Cum ne ajutăm? Îl ținem pe coleg de mână când exersează echilibrul. Îi dăm pase ușoare, pe care le poate opri.', s: { obiecte: cu(AJUTOR, ['echilibru', 'pasa'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Îi arătăm mișcarea, încet, dacă nu a înțeles. Îl încurajăm: „Bravo! Mai încearcă!”', s: { obiecte: cu(AJUTOR, ['arat', 'bravo'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău nu reușește o pasă. Ce faci?', var: ['îl încurajez și îi arăt', 'râd de el', 'nu mai joc cu el'], corect: 'îl încurajez și îi arăt', bine: 'Corect! Așa colegul învață mai repede.', rau: 'Îl încurajăm și îi arătăm încă o dată mișcarea.' } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg cade, ne oprim și îl ajutăm să se ridice. Dacă îl doare ceva, anunțăm imediat profesorul.', s: { obiecte: cu(AJUTOR, 'ridic', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg a căzut și îl doare genunchiul. Ce faci?', var: ['anunț profesorul', 'continui jocul', 'îl las acolo'], corect: 'anunț profesorul', bine: 'Bravo! Profesorul știe cum să-l ajute.', rau: 'Când un coleg se lovește, anunțăm imediat profesorul.' } },
  { c: 'B', q: { text: 'Colegul exersează echilibrul pe un picior. Cum îl ajuți?', var: ['îl țin ușor de mână', 'îl împing', 'îi trag piciorul'], corect: 'îl țin ușor de mână', bine: 'Corect! Așa nu cade.', rau: 'Îl ținem ușor de mână, ca să nu cadă.' } },

  // Fiecare are o sarcină
  { cap: 2, c: 'B', poza: 'arata', t: 'În grupă, fiecare copil are o sarcină. Căpitanul aranjează rândul. Un copil numără pasele.', s: { obiecte: cu(SARCINI, ['capitan', 'numara'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un copil are grijă de mingi, altul de jaloane. Altul le amintește colegilor să bea apă în pauză.', s: { obiecte: cu(SARCINI, ['mingi', 'jaloane', 'apa'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Eu vreau să fiu mereu căpitan!' },
  { c: 'B', poza: 'bucuros', t: 'Fiecare are rândul lui. Azi tu numeri pasele, mâine poate ești căpitan. Toate sarcinile sunt importante.' },
  { c: 'B', q: { text: 'Ai primit sarcina să ai grijă de mingi. Ce faci?', var: ['o fac până la capăt', 'o las altcuiva', 'o uit'], corect: 'o fac până la capăt', bine: 'Bravo! Grupa se poate baza pe tine.', rau: 'Sarcina primită o facem până la capăt.' } },

  // Lucrăm în grupă
  { cap: 3, c: 'B', poza: 'arata', t: 'În grupă ne așteptăm rândul. Ascultăm ce spune căpitanul și profesorul. Nu ne certăm pentru minge.', s: { obiecte: GRUPA } },
  { c: 'B', poza: 'arata', t: 'La final, strângem împreună mingile și jaloanele. Așa terminăm repede și nimeni nu se împiedică de ele.', s: { obiecte: cu(GRUPA, 'strang', { lumina: true }) } },
  { c: 'B', q: { text: 'De ce strângem jaloanele la final?', var: ['ca nimeni să nu se împiedice', 'ca să le ascundem', 'ca să nu mai jucăm'], corect: 'ca nimeni să nu se împiedice', bine: 'Corect! Terenul curat e un teren sigur.', rau: 'Strângem materialele ca nimeni să nu se împiedice de ele.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ne ajutăm și cum lucrăm în grupă.', s: { obiecte: [], card: { titlu: '⭐ Ne ajutăm în grupă', randuri: ['Ținem colegul de mână la echilibru', 'Pase ușoare, pe care le poate opri', 'Încurajăm, nu râdem', 'Colegul se lovește? Anunțăm profesorul', 'Fiecare își face sarcina până la capăt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne ajutăm: ținem colegul de mână, îi dăm pase ușoare, îi arătăm mișcarea și îl încurajăm. Fiecare își face sarcina în grupă, iar la final strângem materialele împreună.' });
  return [
    e('👏 Când un coleg greșește, noi...', 'Când un coleg greșește, ce facem?', 'îl încurajăm', ['râdem de el', 'ne supărăm pe el']),
    e('Pasa pentru un coleg care învață este...', null, 'ușoară', ['foarte tare', 'spre cap']),
    e('🧢 Căpitanul grupei...', 'Ce face căpitanul grupei?', 'aranjează rândul', ['ia toate mingile', 'pleacă acasă']),
    e('Sarcina primită o facem...', null, 'până la capăt', ['doar puțin', 'deloc']),
    e('Un coleg s-a lovit. Anunțăm...', null, 'profesorul', ['pe nimeni', 'portarul echipei adverse']),
    e('La final, mingile și jaloanele le strângem...', null, 'împreună', ['doar profesorul', 'niciodată']),
  ];
}
