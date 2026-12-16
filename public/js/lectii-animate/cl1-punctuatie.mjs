// Comunicare în limba română, clasa I: Semnele de punctuație . ? ! Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-punctuatie', titlu: 'Punctul, semnul întrebării și semnul exclamării', icon: '❓', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: '1-romana-punctuatie-1', joc: '/games/academia-cuvintelor/', programa: ['1-romana-punctul-semnul-intrebarii'] };
export const CAPITOLE = ['Pornim', 'Cele trei semne', 'Încearcă tu', 'Regula'];

const semn = (k, w, x, bg) => ({ k, w, box: true, bg, m: 70, x, y: 95 });
const SEMNE = [semn('p', '.', 140, '#bfdbfe'), semn('i', '?', 312, '#fde68a'), semn('x', '!', 484, '#fecaca')];
const prop = (w, y = 260) => ({ k: 'prop', w, box: true, m: 32, x: 312, y });
const cu = (k) => SEMNE.map((o) => (o.k === k ? { ...o, lumina: true } : o));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cunoaștem trei semne mici, dar foarte importante, care stau la sfârșitul propozițiilor.' },
  { c: 'C', poza: 'gandeste', t: 'Ce fel de semne?', s: { obiecte: SEMNE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul este punctul. Îl punem când spunem ceva liniștit, ca o informație: Afară plouă.', s: { obiecte: [...cu('p'), prop('Afară plouă.')] } },
  { c: 'B', poza: 'arata', t: 'Al doilea este semnul întrebării. Îl punem când întrebăm ceva: Unde este pisica?', s: { obiecte: [...cu('i'), prop('Unde este pisica?')] } },
  { c: 'B', poza: 'arata', t: 'Al treilea este semnul exclamării. Îl punem când suntem bucuroși, mirați sau strigăm: Ce frumos!', s: { obiecte: [...cu('x'), prop('Ce frumos!')] } },
  { c: 'C', poza: 'bucuros', t: 'Deci vocea mea se schimbă! Când întreb, urcă la sfârșit. Când mă bucur, strig!' },
  { c: 'B', q: { text: 'Ce semn punem? Cum te cheamă_', rostit: 'Ce semn punem la sfârșitul propoziției: Cum te cheamă', var: ['.', '?', '!'], corect: '?', bine: 'Bravo! Este o întrebare, deci punem semnul întrebării.', rau: 'Întrebăm cum o cheamă pe cineva, deci punem semnul întrebării.' }, s: { obiecte: [...SEMNE, prop('Cum te cheamă _')] } },
  { cap: 2, c: 'B', q: { text: 'Ce semn punem? Am un cățel_', rostit: 'Ce semn punem la sfârșitul propoziției: Am un cățel', var: ['?', '.', '!'], corect: '.', bine: 'Corect! Spunem ceva liniștit, deci punem punct.', rau: 'Este o informație spusă liniștit, deci punem punct.' }, s: { obiecte: [...SEMNE, prop('Am un cățel _')] } },
  { c: 'B', q: { text: 'Ce semn punem? Ura, am câștigat_', rostit: 'Ce semn punem la sfârșitul propoziției: Ura, am câștigat', var: ['.', '?', '!'], corect: '!', bine: 'Perfect! Este bucurie mare, deci punem semnul exclamării.', rau: 'Strigăm de bucurie, deci punem semnul exclamării.' }, s: { obiecte: [...SEMNE, prop('Ura, am câștigat _')] } },
  { c: 'C', poza: 'gandeste', t: 'Și după semn, ce urmează?' },
  { c: 'B', poza: 'arata', t: 'După oricare dintre cele trei semne, propoziția următoare începe cu literă mare.', s: { obiecte: [...SEMNE, { k: 'p1', w: 'Afară plouă.', box: true, m: 30, x: 200, y: 260 }, { k: 'p2', w: 'Luăm umbrela.', box: true, bg: '#bbf7d0', m: 30, x: 440, y: 260, lumina: true }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte cele trei semne de la sfârșitul propoziției.', s: { obiecte: [], card: { titlu: '⭐ Semnele de punctuație', randuri: ['Punctul ( . ): spunem ceva liniștit.', 'Semnul întrebării ( ? ): întrebăm.', 'Semnul exclamării ( ! ): bucurie, mirare, strigăt.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (p, corect) => ({ q: `Ce semn punem? ${p}_`, rostit: `Ce semn punem la sfârșitul propoziției: ${p}`, var: ['.', '?', '!'], corect, ajutor: 'Spunem liniștit: punct. Întrebăm: semnul întrebării. Ne bucurăm sau strigăm: semnul exclamării.' });
  return [
    e('Câți ani ai', '?'),
    e('Mâine mergem la bunici', '.'),
    e('Vai, ce tort mare', '!'),
    e('Unde ai pus mingea', '?'),
    e('Soarele strălucește', '.'),
    e('Atenție, vine mașina', '!'),
  ];
}
