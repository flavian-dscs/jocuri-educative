// Educație fizică, clasa I: Încălzirea: de ce pregătim corpul pentru efort, cum o facem și cum știm că ne-am încălzit. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-incalzirea', titlu: 'Încălzirea: pregătim corpul', icon: '🔥', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['1-educatie-fizica-incalzirea'] };
export const CAPITOLE = ['Pornim', 'De ce ne încălzim', 'Cum ne încălzim', 'Semnele', 'Regula'];

const ordinea = coloanaCuv([['p1', '1. Mers'], ['p2', '2. Alergare ușoară'], ['p3', '3. Exerciții: de la cap la picioare']], 110, {}, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm de ce nicio oră de sport nu începe direct cu o cursă.', s: { obiecte: [{ k: 'd', e: '🔥', x: 312, y: 160, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Mușchii reci sunt ca plastilina scoasă din frigider: țepeni, se rup ușor. Încălzirea îi face moi și elastici, ca plastilina frământată în palme.', s: { obiecte: rand([['rece', '🧊', 'mușchi reci'], ['cald', '👐', 'mușchi încălziți']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Și inima se pregătește: bate puțin mai repede și trimite mai mult sânge spre mușchi. Încheieturile se mișcă mai ușor, ca o ușă unsă.', s: { obiecte: rand([['inima', '❤️', 'inima'], ['usa', '🚪', 'încheieturile']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'De ce facem încălzirea?', var: ['să nu ne accidentăm', 'să obosim repede', 'să pierdem timpul'], corect: 'să nu ne accidentăm', bine: 'Corect! Mușchii încălziți nu se întind și nu se rup ușor.', rau: 'Ne încălzim ca să nu ne accidentăm: mușchii devin elastici.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Încălzirea începe ușor și crește treptat: întâi mers, apoi alergare ușoară, apoi mișcări pentru fiecare parte a corpului.', s: { obiecte: ordinea } },
  { c: 'B', poza: 'arata', t: 'Mișcările le facem în ordine, de la cap până la picioare: capul, brațele, trunchiul, apoi picioarele.', s: { obiecte: cu(ordinea, 'p3', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum începe încălzirea?', var: ['ușor, cu mers', 'cu o cursă rapidă', 'cu sărituri înalte'], corect: 'ușor, cu mers', bine: 'Bravo! Începem ușor și creștem treptat.', rau: 'Încălzirea începe ușor, cu mers, apoi crește treptat.' } },
  { c: 'B', poza: 'arata', t: 'Acasă, în cameră, putem face mers pe loc cu genunchii sus și cercuri cu brațele. Întâi ne facem loc, ca să nu atingem mobila.', s: { obiecte: rand([['loc', '🦵', 'mers pe loc'], ['cerc', '🔄', 'cercuri cu brațele']], 160, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mers pe loc, ca un soldățel: stâng, drept, stâng, drept!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'De unde știm că ne-am încălzit? Corpul se simte cald, respirăm puțin mai repede, iar inima bate mai tare.', s: { obiecte: rand([['cald', '🌡️', 'corp cald'], ['aer', '🌬️', 'respir mai repede'], ['inima', '❤️', 'inima bate']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'După mersul pe loc, pune palma pe piept. Simți cum bate inima? E semnul că mușchii primesc mai mult sânge.', s: { obiecte: [{ k: 'inima', e: '❤️', x: 312, y: 160, m: 130, lumina: true }] } },
  { c: 'B', q: { text: 'Ce simțim după încălzire?', var: ['corpul cald', 'frig în mâini', 'somn'], corect: 'corpul cald', bine: 'Corect! Corpul e cald și pregătit.', rau: 'După încălzire corpul se simte cald.' } },
  { c: 'C', poza: 'gandeste', t: 'Dacă mă încălzesc o oră întreagă, e și mai bine?' },
  { c: 'B', poza: 'bucuros', t: 'Nu. Încălzirea durează doar câteva minute. Iar dacă te doare ceva sau abia mai respiri, te oprești și îi spui unui adult.' },
  { c: 'B', q: { text: 'Cât durează încălzirea?', var: ['câteva minute', 'toată ora', 'o zi întreagă'], corect: 'câteva minute', bine: 'Bravo! Apoi corpul e pregătit de joc.', rau: 'Încălzirea durează doar câteva minute.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: înainte de efort ne încălzim. Începem ușor și lucrăm de la cap până la picioare.', s: { obiecte: [], card: { titlu: '⭐ Încălzirea', randuri: ['Mușchii devin elastici', 'Încep ușor, apoi cresc', 'De la cap la picioare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încălzirea face mușchii elastici. Începem ușor, cu mers, și lucrăm de la cap până la picioare, câteva minute.' });
  return [
    e('Înainte de alergare și de joacă facem...', null, 'încălzirea', ['somnul', 'gustarea']),
    e('🧊 Mușchii reci sunt...', 'Cum sunt mușchii reci?', 'țepeni', ['elastici', 'fierbinți']),
    e('Încălzirea începe cu...', null, 'mersul', ['sprintul', 'săritura în înălțime']),
    e('❤️ După încălzire, inima bate...', 'După încălzire, cum bate inima?', 'mai repede', ['mai încet', 'deloc']),
    e('Exercițiile le facem în ordine, de la cap până la...', null, 'picioare', ['urechi', 'umeri']),
    e('Dacă mă doare ceva la încălzire, eu...', null, 'mă opresc și spun', ['continui mai tare', 'ascund durerea']),
  ];
}
