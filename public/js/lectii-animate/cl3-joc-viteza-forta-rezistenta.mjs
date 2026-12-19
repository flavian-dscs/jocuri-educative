// Joc și mișcare, clasa a III-a: jocuri pentru viteză, forță și rezistență; inima și respirația în efort (pulsul,
// respirația pe nas, când ne oprim); Uliul și porumbeii, Nu te lăsa, frate! (o variantă în perechi). Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-viteza-forta-rezistenta', titlu: 'Viteză, forță, rezistență: Uliul și porumbeii', icon: '🦅', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-viteza-forta-rezistenta'] };
export const CAPITOLE = ['Pornim', 'Inima și respirația', 'Uliul și porumbeii', 'Nu te lăsa, frate!', 'Regula'];

const CALITATI = rand([['v', '⚡', 'viteză'], ['f', '💪', 'forță'], ['r', '🔋', 'rezistență']], 160, { m: 100 });
const SEMNALE = coloanaCuv([['s1', 'Amețeală'], ['s2', 'Durere în piept'], ['s3', 'Nu îmi ajunge aerul']], 110, { m: 26, bg: '#fecaca' }, 80);
const ULIU = [
  { k: 'casaA', w: 'CASA', box: true, bg: '#bbf7d0', m: 22, x: 60, y: 200 },
  { k: 'casaB', w: 'CASA', box: true, bg: '#bbf7d0', m: 22, x: 564, y: 200 },
  ...[0, 1, 2, 3].map((i) => ({ k: `p${i}`, e: '🕊️', m: 46, x: 130, y: 90 + i * 75 })),
  { k: 'uliu', e: '🦅', m: 80, x: 312, y: 200 },
];
const PERECHE = [
  { k: 'a', e: '🧒', m: 100, x: 230, y: 190 },
  { k: 'palme', e: '🤜🤛', m: 50, x: 312, y: 170 },
  { k: 'b', e: '👧', m: 100, x: 394, y: 190 },
  { k: 'linie', w: '┃', c: '#dc2626', m: 60, x: 312, y: 300 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi jucăm jocuri care ne fac mai rapizi, mai puternici și mai rezistenți. Și ascultăm ce ne spun inima și plămânii în timpul jocului.', s: { obiecte: CALITATI } },
  { c: 'B', poza: 'arata', t: 'Viteza înseamnă să pornim și să alergăm repede. Forța înseamnă să tragem, să împingem, să ridicăm. Rezistența înseamnă să ne mișcăm mult timp fără să ne oprim.', s: { obiecte: cu(CALITATI, ['v', 'f', 'r'], { lumina: true }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pune palma pe piept, în partea stângă. Simți bătăile? Inima pompează sângele prin tot corpul. Când alergăm, mușchii au nevoie de mai mult aer, așa că inima bate mai repede.', s: { obiecte: [{ k: 'inima', e: '❤️', m: 140, x: 312, y: 180, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Bătăile se simt și la încheietura mâinii, cu două degete puse sub degetul mare. Asta e pulsul. Numără bătăile în repaus, apoi după zece sărituri pe loc: vei simți diferența.', s: { obiecte: [{ k: 'inima', e: '❤️', m: 80, x: 160, y: 160 }, { k: 'mana', e: '✌️', m: 80, x: 440, y: 160, l: 'pulsul' }] } },
  { c: 'C', poza: 'gandeste', t: 'După sărituri inima îmi bate mult mai repede și respir des!' },
  { c: 'B', poza: 'arata', t: 'E firesc. Inspirăm pe nas și expirăm pe gură, liniștit. După efort mergem încet și respirăm adânc, până când pulsul se liniștește.' },
  { c: 'B', q: { text: 'Ce se întâmplă cu inima când alergăm?', var: ['bate mai repede', 'se oprește', 'bate mai încet'], corect: 'bate mai repede', bine: 'Corect! Mușchii cer mai mult aer, iar inima lucrează mai repede.', rau: 'La efort inima bate mai repede, ca să ducă mai mult sânge la mușchi.' } },
  { c: 'B', poza: 'arata', t: 'Atenție: dacă simțim amețeală, durere în piept sau nu ne mai ajunge aerul, ne oprim imediat și îi spunem profesorului.', s: { obiecte: SEMNALE } },
  { c: 'B', q: { text: 'Te doare pieptul în timpul jocului. Ce faci?', var: ['mă opresc și anunț', 'continui jocul', 'alerg mai tare'], corect: 'mă opresc și anunț', bine: 'Bravo! Te oprești și îi spui profesorului.', rau: 'Ne oprim imediat și îi spunem profesorului.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La Uliul și porumbeii, terenul are o casă la fiecare capăt. Uliul stă la mijloc. La strigătul lui, porumbeii zboară, adică aleargă, dintr-o casă în cealaltă.', s: { obiecte: ULIU } },
  { c: 'B', poza: 'arata', t: 'Uliul încearcă să-i atingă. Porumbelul atins devine și el uliu și îl ajută. Ultimul porumbel prins este uliul jocului următor.', s: { obiecte: cu(cu(ULIU, ['p0', 'p2', 'p3'], { x: 470 }), 'p1', { x: 230, e: '🦅' }) } },
  { c: 'B', poza: 'arata', t: 'Jocul cere viteză la fiecare traversare și rezistență, pentru că alergăm de multe ori. Atingem colegul ușor, cu palma, pe umăr sau pe spate. Nu îl împingem și nu îl tragem de haine.' },
  { c: 'B', q: { text: 'Ce devine porumbelul atins de uliu?', var: ['uliu', 'porumbel', 'arbitru'], corect: 'uliu', bine: 'Corect! Ulii sunt tot mai mulți, iar porumbeii tot mai puțini.', rau: 'Porumbelul atins devine și el uliu și îl ajută.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu te lăsa, frate! e un joc de forță în perechi. Iată varianta noastră: doi colegi stau față în față, palmă în palmă, de o parte și de alta a unei linii. La semnal, fiecare împinge și încearcă să-l mute pe celălalt un pas înapoi.', s: { obiecte: PERECHE } },
  { c: 'B', poza: 'arata', t: 'Împingem constant, din picioare și din brațe, fără smucituri și fără să ne ferim brusc, ca să nu cadă colegul. Perechile sunt cam de aceeași înălțime și putere.', s: { obiecte: cu(PERECHE, 'palme', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Iar cei care privesc strigă: Nu te lăsa, frate!' },
  { c: 'B', poza: 'bucuros', t: 'Da, așa se încurajează! După câteva secunde profesorul fluieră și ne oprim. Amândoi au lucrat pentru forță, apoi schimbăm perechile.' },
  { c: 'B', q: { text: 'Cum împingem la Nu te lăsa, frate?', var: ['constant, fără smucituri', 'dintr-odată, tare', 'cu capul'], corect: 'constant, fără smucituri', bine: 'Bravo! Așa nimeni nu cade.', rau: 'Împingem constant, din picioare și brațe, fără smucituri.' } },
  { c: 'B', poza: 'arata', t: 'În aceste jocuri alternăm o tură de efort cu o pauză scurtă, în care bem câteva guri de apă. Așa inima se antrenează, dar nu obosește prea tare.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: jocurile ne dau viteză, forță și rezistență, la efort inima bate mai repede, iar dacă ceva ne doare, ne oprim și anunțăm.', s: { obiecte: [], card: { titlu: '⭐ Viteză, forță, rezistență', randuri: ['La efort inima bate mai repede', 'Inspir pe nas, expir pe gură', 'Atingem ușor, împingem fără smucituri', 'Mă opresc dacă mă doare sau amețesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Rezistența ne ajută să ne mișcăm mult timp. La efort inima bate mai repede, iar pulsul îl simțim și la încheietura mâinii. După alergare mergem încet. La Uliul și porumbeii, porumbelul atins devine uliu. Dacă amețim sau ne doare, ne oprim și anunțăm profesorul.' });
  return [
    e('Ca să ne mișcăm mult timp fără oprire, avem nevoie de...', null, 'rezistență', ['noroc', 'o minge']),
    e('❤️ La efort, inima bate...', 'La efort, cum bate inima?', 'mai repede', ['mai încet', 'deloc']),
    e('Pulsul îl simțim și la...', null, 'încheietura mâinii', ['cot', 'genunchi']),
    e('După alergare, ca să se liniștească inima...', null, 'mergem încet', ['ne culcăm brusc', 'alergăm iar']),
    e('🦅 Porumbelul atins de uliu devine...', 'Porumbelul atins de uliu ce devine?', 'uliu', ['porumbel', 'arbitru']),
    e('Amețesc în timpul jocului. Mă opresc și...', null, 'anunț profesorul', ['alerg mai tare', 'nu spun nimic']),
  ];
}
