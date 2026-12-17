// Comunicare în limba română, clasa I: Scriem pe liniatura tip I – rândul cu cele trei spații, liniile oblice
// și locul elementelor grafice (bastonașe, zale, bucle, ovale) pe rând. Profesor: Bipo.
import { FINAL } from './comun.mjs';
import * as G from './grafice.mjs';

export const LECTIE = { id: 'cl1-liniatura-tip-1', titlu: 'Scriem pe liniatura tip I', icon: '📓', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-liniatura-tip-1'] };
export const CAPITOLE = ['Pornim', 'Rândul din caiet', 'Elementele pe rând', 'Încearcă tu', 'Regula'];

// Un rând din caietul tip I, desenat în spațiul 300 × 130: patru linii orizontale (y = 15, 45, 85, 115),
// care fac spațiul de sus, spațiul din mijloc și spațiul de jos, plus liniile oblice ajutătoare.
const SUS = 15, MIJ_SUS = 45, MIJ_JOS = 85, JOS = 115;
const GHID = 'rgba(255,255,255,.35)';
const linii = { d: [SUS, MIJ_SUS, MIJ_JOS, JOS].map((y) => `M4 ${y} H296`).join(' '), cul: GHID, gros: 2, dur: 0.05 };
const oblice = { d: Array.from({ length: 11 }, (_, i) => `M${30 + i * 26} ${SUS - 7} L${8 + i * 26} ${JOS + 7}`).join(' '), cul: 'rgba(255,255,255,.18)', gros: 2, dur: 0.05 };
const de = (n, f, pas, x0) => Array.from({ length: n }, (_, i) => f(x0 + i * pas));
// elementele, așezate pe spațiile rândului
const E = {
  bastonase: () => de(6, (x) => ({ d: `M${x + 9} ${MIJ_SUS} L${x} ${MIJ_JOS}` }), 44, 34),
  bastonaseJos: () => de(5, (x) => ({ d: `M${x + 9} ${MIJ_SUS} L${x + 1} ${MIJ_JOS - 7} Q${x} ${MIJ_JOS + 2} ${x + 13} ${MIJ_JOS - 4}` }), 52, 36),
  zale: () => [{ d: `M16 ${MIJ_JOS} ${de(6, (x) => `C${x + 26} ${MIJ_JOS} ${x + 36} ${MIJ_SUS + 6} ${x + 22} ${MIJ_SUS + 6} C${x + 8} ${MIJ_SUS + 6} ${x + 8} ${MIJ_JOS} ${x + 42} ${MIJ_JOS}`, 44, 16).join(' ')}` }],
  ovale: () => de(4, (x) => ({ d: `M${x + 22} ${MIJ_SUS + 3} C${x + 6} ${MIJ_SUS - 3} ${x - 10} ${MIJ_SUS + 12} ${x - 6} ${MIJ_SUS + 26} C${x - 2} ${MIJ_JOS + 3} ${x + 22} ${MIJ_JOS + 4} ${x + 30} ${MIJ_SUS + 28} C${x + 36} ${MIJ_SUS + 16} ${x + 34} ${MIJ_SUS + 5} ${x + 22} ${MIJ_SUS + 3}` }), 66, 44),
  bucleSus: () => [{ d: `M14 ${MIJ_JOS} ${de(3, (x) => `C${x + 34} ${MIJ_JOS - 4} ${x + 44} ${SUS + 3} ${x + 28} ${SUS + 3} C${x + 12} ${SUS + 3} ${x + 12} ${MIJ_JOS} ${x + 50} ${MIJ_JOS}`, 46, 14).join(' ')}` }],
  bucleJos: () => [{ d: `M160 ${MIJ_SUS} ${de(3, (x) => `C${x + 34} ${MIJ_SUS + 4} ${x + 44} ${JOS - 3} ${x + 28} ${JOS - 3} C${x + 12} ${JOS - 3} ${x + 12} ${MIJ_SUS} ${x + 46} ${MIJ_SUS}`, 42, 160).join(' ')}` }],
};
const caiet = (k, trasee = [], { x = 250, y = 175, m = 380, l = null } = {}) => G.pe(k, G.desen([linii, oblice, ...trasee], { w: 300, h: 130 }), x, y, m, l);
// etichetele spațiilor, în dreapta rândului (aliniate cu liniile desenului de la x = 250, y = 175, m = 380)
const spatii = (lumina = null) => [['sus', 'spațiul de sus', 131], ['mij', 'spațiul din mijloc', 175], ['jos', 'spațiul de jos', 219]]
  .map(([k, w, y]) => ({ k: `et-${k}`, w, m: 17, x: 530, y, ...(lumina === k ? { c: '#fde68a', lumina: true } : {}) }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa întâi scriem în caietul cu liniatura tip unu. Azi aflăm cum arată rândul și unde stă fiecare element.' },
  { c: 'C', poza: 'gandeste', t: 'Caietul meu are multe linii. La ce folosesc toate?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare rând are patru linii orizontale. Ele fac trei spații: spațiul de sus, spațiul din mijloc și spațiul de jos.', s: { obiecte: [caiet('rand'), ...spatii()] } },
  { c: 'B', poza: 'arata', t: 'Liniile subțiri și aplecate se numesc linii oblice. Ele ne arată cât de aplecat scriem, ca toate literele să stea la fel, ca soldații în rând.', s: { obiecte: [caiet('rand'), ...spatii()] } },
  { c: 'B', q: { text: 'Câte spații are un rând din caietul tip I?', rostit: 'Câte spații are un rând din caietul tip unu?', var: [2, 3, 4], corect: 3, bine: 'Bravo! Trei spații: de sus, din mijloc și de jos.', rau: 'Un rând are trei spații: de sus, din mijloc și de jos.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Literele mici, ca m, n sau a, stau în spațiul din mijloc. Tot aici scriem bastonașele și ovalele.', s: { obiecte: [caiet('el', [...E.bastonase().slice(0, 3), ...E.ovale().slice(2)]), ...spatii('mij')] } },
  { c: 'B', poza: 'arata', t: 'Bastonașul cu întoarcere jos pornește de la linia de sus a spațiului din mijloc. Coboară până la linia de jos și face acolo o codiță. Îl găsim în literele i și u.', s: { obiecte: [caiet('el', E.bastonaseJos()), ...spatii('mij')] } },
  { c: 'B', poza: 'arata', t: 'Bucla de sus urcă până în spațiul de sus, ca la litera l. Bucla de jos coboară în spațiul de jos, ca la litera j.', s: { obiecte: [caiet('el', [...E.bucleSus(), ...E.bucleJos()]), ...spatii()] } },
  { c: 'B', q: { text: 'Unde scriem zalele?', rostit: 'Unde scriem zalele, pe rândul din caiet?', var: ['în spațiul din mijloc', 'în spațiul de sus', 'în spațiul de jos'], corect: 'în spațiul din mijloc', bine: 'Corect! Zalele sunt mici și stau în spațiul din mijloc.', rau: 'Zalele sunt mici. Le scriem în spațiul din mijloc.' }, s: { obiecte: [caiet('el', E.zale()), ...spatii()] } },
  { c: 'B', q: { text: 'Ce element urcă în spațiul de sus?', rostit: 'Ce element urcă în spațiul de sus?', var: ['bucla de sus', 'zala', 'ovalul'], corect: 'bucla de sus', bine: 'Bravo! Bucla de sus urcă în spațiul de sus.', rau: 'Zala și ovalul stau în mijloc. Bucla de sus urcă în spațiul de sus.' } },
  { c: 'B', q: { text: 'Ce element găsim în litera e de mână?', rostit: 'Ce element găsim în litera e de mână?', var: ['zala', 'bucla de jos', 'bastonașul'], corect: 'zala', bine: 'Perfect! Litera e de mână este o zală.', rau: 'Litera e de mână seamănă cu o zală mică.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ia caietul tip unu. Scrie un rând de bastonașe cu întoarcere jos, apoi un rând de zale. Toate în spațiul din mijloc, aplecate la fel, la distanțe egale.', s: { obiecte: [caiet('t1', E.bastonaseJos(), { x: 312, y: 115, m: 340 }), caiet('t2', E.zale(), { x: 312, y: 280, m: 340 })] } },
  { c: 'C', poza: 'bucuros', t: 'Le scriu rar și frumos, ca soldații în rând!' },
  { c: 'B', poza: 'bucuros', t: 'Bravo! Când scrii, stai drept, ții caietul puțin înclinat și creionul între trei degete.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum arată rândul din caiet.', s: { obiecte: [], card: { titlu: '⭐ Rândul din caiet', randuri: ['Rândul are trei spații: sus, mijloc, jos.', 'Literele mici stau în spațiul din mijloc.', 'Buclele urcă sus sau coboară jos. Liniile oblice ne arată aplecarea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Gândește-te la cele trei spații ale rândului: sus, mijloc, jos.' });
  return [
    e('Unde stau literele mici?', null, 'în spațiul din mijloc', ['în spațiul de sus', 'sub rând']),
    e('Ce ne arată liniile oblice?', null, 'cât de aplecat scriem', ['unde scriem titlul', 'câte litere scriem']),
    e('Unde coboară bucla de jos?', null, 'în spațiul de jos', ['în spațiul de sus', 'în spațiul din mijloc']),
    e('Ce element găsim în litera l de mână?', null, 'bucla de sus', ['zala', 'ovalul']),
    e('Ce element găsim în litera o de mână?', null, 'ovalul', ['bucla de jos', 'zala']),
    e('Câte spații are un rând din caiet?', null, 3, [2, 4]),
  ];
}
