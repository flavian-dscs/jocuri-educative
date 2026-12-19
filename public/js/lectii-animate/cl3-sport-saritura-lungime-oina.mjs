// Educație fizică, clasa a III-a: Săritura în lungime cu elan, procedeul ghemuit (elanul, bătaia, zborul, aterizarea, măsurarea) și aruncarea mingii de oină cu elan (linia de aruncare, măsurarea). Profesor: Iepu.
import { coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-saritura-lungime-oina', titlu: 'Săritura în lungime cu elan și aruncarea oinei', icon: '🦘', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-atletism-saritura-aruncare'] };
export const CAPITOLE = ['Pornim', 'Fazele săriturii', 'Măsurăm săritura', 'Aruncarea cu elan', 'Regula'];

const FAZE = coloanaCuv([['e', '1. Elanul'], ['b', '2. Bătaia'], ['z', '3. Zborul'], ['a', '4. Aterizarea']], 80, {}, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ai sărit deja în lungime de pe loc și ai aruncat mingea de oină cu tot corpul. Azi adăugăm elanul: sărim în lungime după o alergare și aruncăm mingea de oină după câțiva pași.', s: { obiecte: [{ k: 'd', e: '🦘', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Săritura în lungime cu elan se face doar pe terenul de sport, într-o groapă cu nisip afânat și greblat, fără pietre. Acasă nu sărim cu elan: imităm doar mișcările, pe loc.', s: { obiecte: [{ k: 'groapa', e: '🏖️', x: 312, y: 150, m: 110, l: 'groapa cu nisip' }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Săritura are patru faze: elanul, bătaia, zborul și aterizarea.', s: { obiecte: FAZE } },
  { c: 'B', poza: 'arata', t: 'Elanul este alergarea dinaintea săriturii. E scurt, de câțiva pași, și tot mai rapid, ca să ajungem cu viteză la locul de bătaie. Numărăm pașii, ca elanul să fie la fel de fiecare dată.', s: { obiecte: cu(FAZE, 'e', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Bătaia este desprinderea de pe sol. O facem pe un singur picior, cel mai puternic, numit piciorul de bătaie, chiar înainte de pragul de bătaie. Celălalt genunchi urcă energic înainte și în sus.', s: { obiecte: cu(FAZE, 'b', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să bat cu ambele picioare, ca la săritura de pe loc?' },
  { c: 'B', poza: 'arata', t: 'La săritura cu elan, nu. Din alergare, bătaia se face pe un picior. Ca să afli care e piciorul tău de bătaie, gândește-te cu ce picior te desprinzi când sari peste o baltă.' },
  { c: 'B', q: { text: 'Pe câte picioare facem bătaia la săritura cu elan?', var: ['pe un picior', 'pe ambele', 'pe niciunul'], corect: 'pe un picior', bine: 'Corect! Pe piciorul de bătaie, cel mai puternic.', rau: 'Din alergare, bătaia se face pe un singur picior, piciorul de bătaie.' } },
  { c: 'B', poza: 'arata', t: 'Zborul în procedeul ghemuit: după bătaie, aducem ambii genunchi la piept, ca o minge, iar brațele merg înainte. Înainte de aterizare, întindem picioarele înainte.', s: { obiecte: cu(FAZE, 'z', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aterizăm pe ambele picioare deodată, cu genunchii îndoiți, ca să amortizăm. Apoi ducem corpul și brațele înainte, ca să nu cădem pe spate.', s: { obiecte: cu(FAZE, 'a', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm în groapa cu nisip?', var: ['pe ambele picioare', 'pe un picior', 'pe spate'], corect: 'pe ambele picioare', bine: 'Bravo! Pe ambele picioare, cu genunchii îndoiți.', rau: 'Aterizăm pe ambele picioare, cu genunchii îndoiți, și ducem corpul înainte.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Săritura se măsoară de la pragul de bătaie până la urma din nisip cea mai apropiată de prag. Dacă ne sprijinim cu mâna în spatele picioarelor, săritura iese mai scurtă.', s: { obiecte: [{ k: 'prag', w: 'prag', box: true, m: 26, x: 110, y: 150 }, { k: 'mana', e: '✋', x: 330, y: 150, m: 60, l: 'urma mâinii' }, { k: 'urma', e: '👣', x: 470, y: 150, m: 70, l: 'urma tălpilor' }], creta: ['măsor de la prag la urma cea mai apropiată'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Dacă pășim peste prag la bătaie, săritura nu se măsoară: este o încercare greșită. De aceea exersăm elanul și ne potrivim pașii.' },
  { c: 'B', q: { text: 'Ai aterizat, apoi ai căzut cu mâna în spate. Până unde se măsoară?', var: ['până la urma mâinii', 'până la călcâie', 'până la vârfuri'], corect: 'până la urma mâinii', bine: 'Corect! Se măsoară până la urma cea mai apropiată de prag.', rau: 'Se măsoară până la urma cea mai apropiată de prag, adică urma mâinii.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Aruncarea mingii de oină cu elan: facem câțiva pași de alergare, cu mingea ținută lângă umăr. La ultimii pași ne întoarcem cu umărul opus spre direcția aruncării, iar brațul cu mingea rămâne întins înapoi.', s: { creta: [], obiecte: [{ k: 'oina', e: '⚾', x: 312, y: 150, m: 110, l: 'mingea de oină' }] } },
  { c: 'B', poza: 'arata', t: 'Apoi aruncăm ca de pe loc: greutatea trece pe piciorul din față, trunchiul se răsucește, iar brațul trece pe deasupra umărului, înainte și în sus. După aruncare ne oprim înainte de linie.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă trec peste linie după aruncare?' },
  { c: 'B', poza: 'arata', t: 'Atunci aruncarea nu se măsoară. Se măsoară de la linie până unde atinge mingea prima dată solul. Aruncăm doar la semnalul profesorului, iar colegii stau în spatele aruncătorului.' },
  { c: 'B', q: { text: 'Ce se întâmplă dacă depășești linia de aruncare?', var: ['aruncarea nu se măsoară', 'primesc un punct', 'se măsoară dublu'], corect: 'aruncarea nu se măsoară', bine: 'Corect! De aceea ne oprim înainte de linie.', rau: 'Aruncarea în care depășim linia nu se măsoară.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: săritura are elan, bătaie pe un picior, zbor ghemuit și aterizare pe ambele picioare, iar la oină aruncăm cu elan, fără să depășim linia.', s: { obiecte: [], card: { titlu: '⭐ Sărim și aruncăm cu elan', randuri: ['Elan scurt și tot mai rapid', 'Bătaia pe piciorul cel mai puternic', 'Zbor ghemuit, aterizare pe ambele picioare', 'Măsor până la urma cea mai apropiată', 'Oina: arunc cu elan, nu calc linia'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Săritura cu elan are patru faze: elanul, bătaia pe un picior, zborul ghemuit și aterizarea pe ambele picioare. Dacă depășim pragul sau linia, încercarea nu se măsoară.' });
  return [
    e('Alergarea dinaintea săriturii se numește...', null, 'elan', ['bătaie', 'zbor']),
    e('Desprinderea de pe sol se numește...', null, 'bătaie', ['aterizare', 'elan']),
    e('În procedeul ghemuit, în zbor, genunchii vin...', null, 'la piept', ['la spate', 'întinși în jos']),
    e('Aterizăm cu genunchii...', null, 'îndoiți', ['întinși', 'încrucișați']),
    e('Ai călcat peste prag la bătaie. Săritura...', null, 'nu se măsoară', ['se măsoară', 'valorează dublu']),
    e('Aruncarea oinei se măsoară până unde mingea...', null, 'atinge prima dată solul', ['se oprește', 'o prinde cineva']),
  ];
}
