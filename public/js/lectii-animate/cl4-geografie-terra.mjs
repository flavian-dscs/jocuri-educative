// Geografie, clasa a IV-a: Terra – planeta noastră. O planetă a Sistemului Solar (a treia de la Soare, cu un satelit, Luna);
// forma (aproape o sferă, puțin turtită la poli), globul geografic – modelul Terrei; mărimea (cam 40 000 km în jurul
// Ecuatorului), apa care acoperă mai mult de două treimi din suprafață; axa, polii, Ecuatorul, emisferele (România în
// emisfera nordică); mișcările: rotația în jurul axei (cam 24 de ore – ziua și noaptea) și revoluția în jurul Soarelui
// (365 de zile și aproape 6 ore – anul, anul bisect, anotimpurile). Planetele: lecția de științe. Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-terra', titlu: 'Terra: formă, mărime, mișcări', icon: '🌍', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-geografie-terra'] };
export const CAPITOLE = ['Pornim', 'Forma și mărimea', 'Polii și Ecuatorul', 'Mișcările Terrei', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

// globul desenat: sfera, câteva pete de uscat, Ecuatorul (roșu) și, la cerere, axa (punctat) și emisferele colorate
const glob = ({ axa = false, ecuator = true, emisfere = false } = {}) => svg(`<circle cx="150" cy="150" r="120" fill="#3b82f6"/>
${emisfere ? '<path d="M30 150 A120 120 0 0 1 270 150 Z" fill="#93c5fd" opacity="0.7"/>' : ''}
<path d="M95 70 q30 -20 55 0 q10 30 -15 45 q-25 10 -40 -15 z" fill="#4ade80"/><path d="M165 95 q40 -10 60 20 q-5 35 -35 30 q-30 -10 -25 -50 z" fill="#4ade80"/><path d="M120 180 q25 -5 35 25 q-5 40 -25 45 q-20 -25 -10 -70 z" fill="#4ade80"/>
${ecuator ? '<ellipse cx="150" cy="150" rx="120" ry="14" fill="none" stroke="#ef4444" stroke-width="4"/>' : ''}
${axa ? '<line x1="150" y1="5" x2="150" y2="295" stroke="#fff8dc" stroke-width="4" stroke-dasharray="10 7"/>' : ''}`, 300, 300);
const GLOB = (o, x = 312, y = 180, m = 260) => ({ k: 'glob', img: glob(o), x, y, m, h: m });
const POLI = [GLOB({ axa: true }), et('pn', 'Polul Nord', 312, 30, '#e0f2fe', 17), et('ps', 'Polul Sud', 312, 330, '#e0f2fe', 17), et('ax', '┆ axa', 470, 90, '#fff8dc', 16), et('ec', 'Ecuatorul', 530, 180, '#fecaca', 17)];
const EMISFERE = [GLOB({ emisfere: true }), et('en', 'emisfera nordică 🇷🇴', 520, 110, '#bfdbfe', 17), et('es', 'emisfera sudică', 520, 250, '#e0f2fe', 17), et('ec', 'Ecuatorul', 100, 180, '#fecaca', 17)];
const MARIME = [GLOB({}, 160, 180, 220), et('m1', '≈ 40 000 km în jurul Ecuatorului', 450, 110, '#fde68a', 17), et('m2', 'peste 2/3: apă 💧', 450, 180, '#bfdbfe', 18), et('m3', 'restul: uscat 🌱', 450, 250, '#bbf7d0', 18)];
const ROTATIE = [GLOB({ axa: true }, 200, 180, 220), ob('r1', '🔄', 'rotația: în jurul axei', 470, 100, 60), et('r2', 'cam 24 de ore = o zi', 470, 190, '#fde68a', 19), et('r3', 'ziua și noaptea', 470, 250, '#fef3c7', 19)];
const REVOLUTIE = [ob('soare', '☀️', 'Soarele', 312, 180, 90), { k: 'orb', w: '◯', x: 312, y: 180, m: 300, c: '#fef9c3' }, ob('pam', '🌍', '', 470, 120, 44), et('v1', 'revoluția: 365 de zile și aproape 6 ore = un an', 312, 330, '#fde68a', 17)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi, globul pământesc. Eu sunt chiar modelul planetei noastre, Terra, adică Pământul. Azi afli ce formă are, cât e de mare și cum se mișcă.', s: { obiecte: [GLOB({ ecuator: false })] } },
  { c: 'C', poza: 'gandeste', t: 'La științe am învățat că Pământul este a treia planetă de la Soare și că are un satelit, Luna. Ce mai e de aflat?' },
  { c: 'B', poza: 'arata', t: 'Ai ținut minte bine! Acum ne uităm la Terra cu ochii unui geograf: cum arată, unde sunt polii și Ecuatorul și ce înseamnă mișcările ei pentru viața noastră.' },

  // Forma și mărimea
  { cap: 1, c: 'B', poza: 'arata', t: 'Terra are forma unei mingi, adică a unei sfere. Dar nu e perfect rotundă: este puțin turtită la poli. Fotografiile făcute din spațiu ne arată foarte bine forma ei.', s: { obiecte: [GLOB({ ecuator: false }), et('f1', 'aproape o sferă, puțin turtită la poli', 312, 330, '#fde68a', 19)] } },
  { c: 'B', poza: 'arata', t: 'Globul geografic, adică eu, este modelul Terrei, micșorat de foarte multe ori. Pe el vedem continentele, oceanele și liniile închipuite care ne ajută să ne orientăm.', s: { obiecte: [GLOB({})] } },
  { c: 'B', q: { text: 'Ce formă are Terra?', var: ['aproape o sferă, puțin turtită la poli', 'un cub', 'o farfurie plată'], corect: 'aproape o sferă, puțin turtită la poli', bine: 'Corect! Terra e aproape o sferă, puțin turtită la poli.', rau: 'Fotografiile din spațiu arată că Terra e rotundă ca o minge, doar puțin turtită la poli.' } },
  { c: 'B', poza: 'arata', t: 'Terra este foarte mare. Drumul în jurul ei, pe la Ecuator, are cam patruzeci de mii de kilometri. Mai mult de două treimi din suprafața ei sunt acoperite de apă. De aceea i se spune planeta albastră.', s: { obiecte: MARIME } },
  { c: 'B', q: { text: 'Ce acoperă cea mai mare parte a suprafeței Terrei?', var: ['apa', 'pădurile', 'deșerturile'], corect: 'apa', bine: 'Bravo! Mai mult de două treimi sunt apă: oceane și mări.', rau: 'Uscatul, cu păduri și deșerturi, e mai puțin. Cea mai mare parte e acoperită de apă.' }, s: { obiecte: MARIME } },

  // Polii și Ecuatorul
  { cap: 2, c: 'B', poza: 'arata', t: 'Terra se învârte în jurul unei linii închipuite, numită axă. Axa iese la suprafață în două puncte: Polul Nord și Polul Sud. La poli e frig tot timpul anului.', s: { obiecte: POLI } },
  { c: 'B', poza: 'arata', t: 'La jumătatea drumului dintre poli este Ecuatorul, o linie închipuită care înconjoară Terra. La Ecuator e cald tot anul. Ecuatorul împarte Terra în două jumătăți: emisfera nordică și emisfera sudică.', s: { obiecte: EMISFERE } },
  { c: 'B', q: { text: 'În ce emisferă se află România?', var: ['în emisfera nordică', 'în emisfera sudică', 'chiar pe Ecuator'], corect: 'în emisfera nordică', bine: 'Corect! România este între Ecuator și Polul Nord, în emisfera nordică.', rau: 'România este între Ecuator și Polul Nord, deci în emisfera nordică.' } },

  // Mișcările Terrei
  { cap: 3, c: 'B', poza: 'arata', t: 'Terra face două mișcări în același timp. Prima este rotația: se învârte în jurul axei ei, de la vest spre est, ca un titirez. O rotație durează cam douăzeci și patru de ore, adică o zi.', s: { obiecte: ROTATIE } },
  { c: 'B', poza: 'arata', t: 'Din cauza rotației avem ziua și noaptea. Partea Terrei întoarsă spre Soare are zi, iar partea cealaltă, noapte. De aceea, Soarele pare că răsare la est și apune la vest.', s: { obiecte: cu(ROTATIE, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce se întâmplă din cauza rotației Terrei?', var: ['ziua și noaptea', 'anul', 'cutremurele'], corect: 'ziua și noaptea', bine: 'Bravo! Rotația ne aduce, pe rând, ziua și noaptea.', rau: 'Anul vine din mișcarea în jurul Soarelui. Rotația în jurul axei ne aduce ziua și noaptea.' } },
  { c: 'B', poza: 'arata', t: 'A doua mișcare este revoluția: Terra se mișcă în jurul Soarelui, pe un drum numit orbită. Un drum întreg durează trei sute șaizeci și cinci de zile și aproape șase ore, adică un an. Pentru că axa ei este înclinată, avem anotimpuri.', s: { obiecte: REVOLUTIE } },
  { c: 'B', poza: 'arata', t: 'Cele aproape șase ore rămase se adună: în patru ani fac o zi întreagă. De aceea, o dată la patru ani, avem un an bisect, cu trei sute șaizeci și șase de zile. Ziua în plus este douăzeci și nouă februarie.', s: { obiecte: [et('b1', '6 ore × 4 ani = 24 de ore = 1 zi', 312, 120, '#fde68a', 22), et('b2', 'an bisect: 366 de zile (29 februarie)', 312, 210, '#fef3c7', 21)] } },
  { c: 'C', poza: 'bucuros', t: 'Verișoara mea s-a născut pe douăzeci și nouă februarie! Își serbează ziua adevărată o dată la patru ani.' },
  { c: 'B', q: { text: 'Cât durează o revoluție a Terrei în jurul Soarelui?', var: ['un an', 'o zi', 'o lună'], corect: 'un an', bine: 'Corect! Un drum în jurul Soarelui durează un an: trei sute șaizeci și cinci de zile și aproape șase ore.', rau: 'O zi durează rotația în jurul axei. Drumul în jurul Soarelui, revoluția, durează un an.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre Terra.', s: { obiecte: [], card: { titlu: '⭐ Terra', randuri: ['Terra: a treia planetă de la Soare; aproape o sferă, puțin turtită la poli.', 'Cam 40 000 km în jurul Ecuatorului; peste două treimi: apă.', 'Axa, Polul Nord, Polul Sud; Ecuatorul: emisfera nordică și sudică.', 'Rotația: cam 24 de ore, ziua și noaptea.', 'Revoluția: 365 de zile și aproape 6 ore, un an, anotimpurile.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rotația: o zi, ziua și noaptea. Revoluția: un an, anotimpurile.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numește modelul micșorat al Terrei?', null, 'globul geografic', ['busola', 'ceasul'], 'Globul geografic arată Terra micșorată.'),
    e('Ce linie închipuită împarte Terra în două emisfere?', null, 'Ecuatorul', ['axa', 'orizontul'], 'Ecuatorul este la jumătatea drumului dintre poli.'),
    e('Câte zile are un an bisect?', null, 366, [365, 360], 'Un an bisect are o zi în plus: douăzeci și nouă februarie.'),
    e('Cât durează o rotație a Terrei?', null, 'cam 24 de ore', ['un an', 'o săptămână'], 'O rotație în jurul axei durează cam douăzeci și patru de ore.'),
    e('Unde e frig tot anul?', null, 'la poli', ['la Ecuator', 'în România, vara'], 'La Polul Nord și la Polul Sud e frig tot anul.'),
    e('De ce i se spune Terrei „planeta albastră”?', null, 'e acoperită mai ales de apă', ['cerul e albastru doar acolo', 'e rece'], 'Mai mult de două treimi din Terra sunt apă.'),
  ];
}
