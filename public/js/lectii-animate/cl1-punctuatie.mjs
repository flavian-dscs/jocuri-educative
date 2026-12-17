// Comunicare în limba română, clasa I: Punctul, semnul întrebării și linia de dialog. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-punctuatie', titlu: 'Punctul, semnul întrebării și linia de dialog', icon: '❓', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: '1-romana-punctuatie-1', joc: '/games/academia-cuvintelor/', programa: ['1-romana-punctul-semnul-intrebarii'] };
export const CAPITOLE = ['Pornim', 'Punctul și întrebarea', 'Linia de dialog', 'Regula'];

const semn = (k, w, x, bg) => ({ k, w, box: true, bg, m: 70, x, y: 95 });
const SEMNE = [semn('p', '.', 140, '#bfdbfe'), semn('i', '?', 312, '#fde68a'), semn('d', '—', 484, '#bbf7d0')];
const prop = (w, y = 260) => ({ k: 'prop', w, box: true, m: 32, x: 312, y });
const cu = (k) => SEMNE.map((o) => (o.k === k ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem trei semne mici, dar foarte importante, pe care le folosim când scriem.' },
  { c: 'C', poza: 'gandeste', t: 'Ce fel de semne?', s: { obiecte: SEMNE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul este punctul. Îl punem la sfârșitul propoziției când spunem ceva: Afară plouă.', s: { obiecte: [...cu('p'), prop('Afară plouă.')] } },
  { c: 'B', poza: 'arata', t: 'Al doilea este semnul întrebării. Îl punem la sfârșit când întrebăm ceva: Unde este pisica?', s: { obiecte: [...cu('i'), prop('Unde este pisica?')] } },
  { c: 'C', poza: 'bucuros', t: 'Când întreb, vocea mea urcă la sfârșit: Unde este pisica?' },
  { c: 'B', q: { text: 'Ce semn punem? Cum te cheamă_', rostit: 'Ce semn punem la sfârșitul propoziției: Cum te cheamă', var: ['.', '?'], corect: '?', bine: 'Bravo! Este o întrebare, deci punem semnul întrebării.', rau: 'Întrebăm cum o cheamă pe cineva, deci punem semnul întrebării.' }, s: { obiecte: [...SEMNE.slice(0, 2), prop('Cum te cheamă _')] } },
  { c: 'B', q: { text: 'Ce semn punem? Am un cățel_', rostit: 'Ce semn punem la sfârșitul propoziției: Am un cățel', var: ['?', '.'], corect: '.', bine: 'Corect! Spunem ceva, nu întrebăm, deci punem punct.', rau: 'Nu întrebăm nimic, doar spunem, deci punem punct.' }, s: { obiecte: [...SEMNE.slice(0, 2), prop('Am un cățel _')] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al treilea semn este linia de dialog. O punem la începutul rândului, când cineva din poveste vorbește.', s: { obiecte: [...cu('d'), prop('— Bună, Ana!', 230), { k: 'cine', e: '👦', x: 312, y: 330, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Uite un dialog. Mihai întreabă: Vii la joacă? Ana răspunde: Da, vin. Fiecare replică începe pe rând nou, cu linia de dialog.', s: { obiecte: [{ k: 'r1', w: '— Vii la joacă?', box: true, m: 30, x: 312, y: 110 }, { k: 'r2', w: '— Da, vin.', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 200 }, { k: 'b', e: '👦', x: 90, y: 110, m: 60 }, { k: 'f', e: '👧', x: 90, y: 200, m: 60 }] } },
  { c: 'B', q: { text: 'Unde punem linia de dialog?', rostit: 'Unde punem linia de dialog?', var: ['la începutul replicii', 'la sfârșitul propoziției'], corect: 'la începutul replicii', bine: 'Perfect! Linia de dialog stă la începutul rândului, când vorbește cineva.', rau: 'Linia de dialog se pune la începutul rândului, înainte de ce spune personajul.' }, s: { obiecte: [{ k: 'r1', w: '— Vii la joacă?', box: true, m: 30, x: 312, y: 150, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'După punct și după semnul întrebării, propoziția următoare începe cu literă mare.', s: { obiecte: [...SEMNE.slice(0, 2), { k: 'p1', w: 'Afară plouă.', box: true, m: 30, x: 200, y: 260 }, { k: 'p2', w: 'Luăm umbrela.', box: true, bg: '#bbf7d0', m: 30, x: 440, y: 260, lumina: true }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele trei semne.', s: { obiecte: [], card: { titlu: '⭐ Semnele de punctuație', randuri: ['Punctul ( . ): la sfârșit, când spunem ceva.', 'Semnul întrebării ( ? ): la sfârșit, când întrebăm.', 'Linia de dialog ( — ): la început, când vorbește cineva.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (p, corect) => ({ q: `Ce semn punem? ${p}_`, rostit: `Ce semn punem la sfârșitul propoziției: ${p}`, var: ['.', '?'], corect, ajutor: 'Spunem ceva: punct. Întrebăm: semnul întrebării.' });
  return [
    e('Câți ani ai', '?'),
    e('Mâine mergem la bunici', '.'),
    e('Unde ai pus mingea', '?'),
    e('Soarele strălucește', '.'),
    e('Cine a venit', '?'),
    { q: 'Ce semn începe replica? _ Bună dimineața!', rostit: 'Ce semn punem la începutul replicii, când vorbește cineva?', var: ['—', '.', '?'], corect: '—', ajutor: 'Când vorbește cineva, la începutul rândului punem linia de dialog.' },
  ];
}
