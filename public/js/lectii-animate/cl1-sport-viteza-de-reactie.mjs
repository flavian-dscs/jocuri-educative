// Educație fizică, clasa I: Viteza de reacție: pornim la semnal văzut, auzit sau atins; starturi din poziții diferite. Profesor: Iepu.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-viteza-de-reactie', titlu: 'Viteza de reacție', icon: '⚡', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['1-educatie-fizica-viteza-de-reactie'] };
export const CAPITOLE = ['Pornim', 'Semnalul văzut', 'Semnalul auzit', 'Semnalul atins', 'Regula'];

const simturi = rand([['ochi', '👀', 'văzut'], ['ureche', '👂', 'auzit'], ['mana', '✋', 'atins']], 160, { m: 100 });
const steaguri = rand([['verde', '🟩', 'pornim'], ['rosu', '🟥', 'ne oprim']], 160, { m: 110 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Când aud un foșnet, țâșnesc din loc: asta e viteza de reacție, cât de repede răspundem la un semnal.', s: { obiecte: [{ k: 'd', e: '🐇', x: 312, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Semnalul poate fi văzut, auzit sau atins. Ochii, urechile și pielea duc vestea la creier, iar creierul îi spune corpului: pornește!', s: { obiecte: simturi } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Semnalul văzut: profesorul ridică un fanion sau mâna. Fanionul verde înseamnă că pornim, iar cel roșu, că ne oprim.', s: { obiecte: steaguri } },
  { c: 'B', poza: 'arata', t: 'Hai să încercăm aici, pe loc! Când vezi verde, ridică brațele sus. Când vezi roșu, stai ca o statuie, fără să te miști.', s: { obiecte: cu(steaguri, 'verde', { lumina: true }) } },
  { c: 'B', q: { text: 'Fanionul verde înseamnă...', var: ['pornim', 'ne oprim', 'ne ascundem'], corect: 'pornim', bine: 'Corect! Verde înseamnă pornire.', rau: 'Verde înseamnă că pornim, iar roșu, că ne oprim.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Semnalul auzit: fluierul, bătaia din palme sau comanda start. Ca să reacționăm repede, ascultăm cu atenție și nu vorbim.', s: { obiecte: rand([['fluier', '📣', 'fluierul'], ['palme', '👏', 'bătaia din palme']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă pornesc înainte de fluier?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci e start greșit și cursa se reia. Nu ghicim semnalul, îl așteptăm!' },
  { c: 'B', q: { text: 'Pornim înainte de fluier?', var: ['nu, așteptăm semnalul', 'da, ca să câștigăm'], corect: 'nu, așteptăm semnalul', bine: 'Bravo! Pornim doar la semnal.', rau: 'Așteptăm semnalul. Altfel e start greșit.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Semnalul atins: la ștafetă, colegul te atinge pe palmă, iar tu pornești. Acasă, cu un părinte: stai jos cu ochii închiși și te ridici când te atinge pe umăr.', s: { obiecte: [{ k: 'mana', e: '✋', x: 312, y: 160, m: 120, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'La sală pornim din poziții diferite: din picioare, din șezând, chiar și din culcat. Așa corpul învață să reacționeze din orice poziție.', s: { obiecte: rand([['st', '🧍', 'din picioare'], ['se', '🧘', 'din șezând'], ['cu', '🛌', 'din culcat']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Alergările le facem la sală sau în curte, nu în cameră, printre mobile.' },
  { c: 'B', q: { text: 'La ștafetă, când pornești?', var: ['când colegul mă atinge', 'când vreau eu', 'când pleacă toți'], corect: 'când colegul mă atinge', bine: 'Corect! Atingerea e semnalul.', rau: 'La ștafetă pornești când colegul te atinge pe palmă.' } },
  { c: 'B', q: { text: 'Ce fel de semnal este fluierul?', var: ['auzit', 'văzut', 'atins'], corect: 'auzit', bine: 'Bravo! Îl auzim cu urechile.', rau: 'Fluierul e un semnal auzit.' }, s: { obiecte: simturi } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: semnalul poate fi văzut, auzit sau atins. Îl așteptăm cu atenție și pornim repede.', s: { obiecte: [], card: { titlu: '⭐ Viteza de reacție', randuri: ['Văzut: fanion, mână', 'Auzit: fluier, palme, start', 'Atins: palmă, umăr'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Semnalul văzut e fanionul sau mâna, cel auzit e fluierul sau bătaia din palme, iar cel atins e atingerea pe palmă sau pe umăr.' });
  return [
    e('👏 Bătaia din palme este un semnal...', 'Bătaia din palme ce fel de semnal este?', 'auzit', ['văzut', 'atins']),
    e('🟥 Fanionul roșu înseamnă...', 'Ce înseamnă fanionul roșu?', 'oprire', ['pornire', 'pauză de masă']),
    e('Atingerea pe palmă, la ștafetă, este un semnal...', null, 'atins', ['auzit', 'văzut']),
    e('Dacă pornesc înainte de semnal, este...', null, 'start greșit', ['start bun', 'victorie']),
    e('Cât de repede răspundem la un semnal se numește...', null, 'viteză de reacție', ['rezistență', 'răbdare']),
    e('La sală putem porni din picioare, din șezând sau din...', null, 'culcat', ['mașină', 'tobogan']),
  ];
}
