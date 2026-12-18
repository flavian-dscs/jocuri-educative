// Dezvoltare personală, clasa pregătitoare: Ce îmi place să fac? Hobby-uri și talente. Profesor: Inimi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-hobby-uri', titlu: 'Ce îmi place să fac? Talentele mele', icon: '🎨', clasa: 0, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['0-dezvoltare-hobby-uri-talente'] };
export const CAPITOLE = ['Pornim', 'Activitățile preferate', 'Talentele', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Ce îți place să faci în timpul liber? Lucrul care îți place mult se numește hobby.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Unii copii desenează, alții cântă, dansează, fac sport sau construiesc din cuburi.', s: { obiecte: rand([['desen', '🎨', 'desen'], ['cant', '🎤', 'cântec'], ['dans', '💃', 'dans'], ['sport', '⚽', 'sport']], 150, { m: 80 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mie îmi place să adun pietricele frumoase. Am o cutie plină!' },
  { c: 'B', poza: 'bucuros', t: 'Atunci ești un mic colecționar! Colecționarii strâng lucruri de același fel: pietre, timbre, frunze sau abțibilduri.', s: { obiecte: [{ k: 'd', e: '🪨', x: 220, y: 150, m: 100 }, { k: 'f', e: '🍂', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Copilul care strânge frunze de toate felurile este un...', var: ['colecționar', 'bucătar', 'șofer'], corect: 'colecționar', bine: 'Bravo! Strânge o colecție de frunze.', rau: 'Cine strânge lucruri de același fel e colecționar.' }, s: { obiecte: [{ k: 'd', e: '🍁', x: 312, y: 150, m: 120 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare copil are talentele lui. Talent înseamnă să faci ceva foarte bine: să cânți, să desenezi, să sari coarda, să socotești repede.', s: { obiecte: rand([['muzica', '🎵'], ['desen', '🖍️'], ['coarda', '🪢'], ['calcul', '🔢']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Și să fii curajos sau politicos e tot un talent! Să știi să te porți frumos e un dar.' },
  { c: 'B', q: { text: 'Ana cântă foarte frumos. Care e talentul ei?', var: ['cântatul', 'înotul', 'gătitul'], corect: 'cântatul', bine: 'Corect! Ana are talent la muzică.', rau: 'Ana cântă frumos, deci are talent la cântat.' }, s: { obiecte: [{ k: 'd', e: '🎤', x: 312, y: 150, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte: fiecare are ceva ce face cu drag. Descoperă ce-ți place și exersează!', s: { obiecte: [], card: { titlu: '⭐ Ce îmi place să fac', randuri: ['Hobby: îmi place mult', 'Talent: fac foarte bine', 'Exersez cu drag'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Hobby e ce ne place să facem; talent e ce facem foarte bine. Colecționarul strânge lucruri de același fel.' });
  return [
    e('🎨 Mihai pictează mereu. Îi place să...', 'Mihai pictează mereu. Ce îi place să facă?', 'picteze', ['înoate', 'gătească']),
    e('Ce strânge un colecționar de timbre?', null, 'timbre', ['mingi', 'pantofi']),
    e('⚽ Un copil care joacă fotbal des are hobby-ul...', 'Un copil care joacă fotbal des. Care e hobby-ul lui?', 'sportul', ['desenul', 'cititul']),
    e('Să fii politicos poate fi un...', null, 'talent', ['necaz', 'joc urât']),
    e('Ca să facem ceva tot mai bine, trebuie să...', null, 'exersăm', ['renunțăm', 'dormim']),
  ];
}
