// Ora de fotbal (opțional), clasa a II-a: încălzirea înainte de joc (de ce o facem, cum: alergare ușoară, rotirea
// articulațiilor de sus în jos, exerciții cu mingea); atenuarea șocurilor (genunchii îndoiți la aterizare, căderea
// pe o parte cu rostogolire, apărătorile și ghetele potrivite); ajutorul dat colegului în exerciții și protejarea
// colegilor (fără împins, fără piciorul sus, privim în jur). Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt2-fotbal-incalzirea-siguranta', titlu: 'Încălzirea și siguranța în joc', icon: '🔥', clasa: 2, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['2-ora-de-fotbal-incalzirea-siguranta'] };
export const CAPITOLE = ['Pornim', 'Încălzirea', 'Cum cădem și aterizăm', 'Ne ajutăm colegii', 'Regula'];

const START = rand([['inc', '🔥', 'încălzirea'], ['cad', '🛡️', 'căderea sigură'], ['aj', '🤝', 'ajutorul']], 170, { m: 90 });
const INCALZIRE = coloanaCuv([
  ['a', '1. alergare ușoară, câteva ture'],
  ['b', '2. rotim gâtul, umerii, șoldurile'],
  ['c', '3. rotim genunchii și gleznele'],
  ['d', '4. pase ușoare cu mingea'],
], 90, { m: 24 }, 70);
const ECHIPAMENT = rand([['ap', '🦵', 'apărători'], ['gh', '👟', 'ghete potrivite'], ['tr', '👕', 'tricou lejer']], 170, { m: 80 });
const CADERE = rand([['gen', '🦵', 'genunchii îndoiți'], ['rost', '🔄', 'ne rostogolim pe o parte'], ['bar', '🙇', 'bărbia în piept']], 170, { m: 80 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Înainte de meci ne pregătim corpul. Azi învățăm încălzirea, cum cădem fără să ne lovim și cum ne ajutăm colegii.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'La fotbal alergăm, ne oprim brusc, sărim și ne ciocnim uneori de minge sau de colegi. De aceea avem câteva reguli de siguranță.' },

  // Încălzirea
  { cap: 1, c: 'B', poza: 'arata', t: 'Încălzirea pregătește corpul pentru joc. Mușchii se încălzesc, articulațiile se mișcă ușor, inima începe să bată mai repede. Un corp încălzit se lovește mai greu.', s: { obiecte: INCALZIRE } },
  { c: 'B', q: { text: 'De ce facem încălzirea înainte de joc?', var: ['ca să pregătim corpul', 'ca să obosim repede', 'ca să pierdem timpul'], corect: 'ca să pregătim corpul', bine: 'Corect! Un corp pregătit joacă mai bine și se lovește mai greu.', rau: 'Încălzirea pregătește mușchii și articulațiile pentru joc.' } },
  { c: 'B', poza: 'arata', t: 'Începem cu o alergare ușoară. Apoi rotim articulațiile, de sus în jos: gâtul, umerii, șoldurile, genunchii și gleznele. La final facem pase ușoare cu mingea.', s: { obiecte: cu(INCALZIRE, ['a', 'b', 'c'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'De sus în jos: întâi gâtul, la sfârșit gleznele!' },
  { c: 'B', q: { text: 'Cu ce începem încălzirea?', var: ['cu o alergare ușoară', 'cu un sprint cât de tare putem', 'cu un șut la poartă'], corect: 'cu o alergare ușoară', bine: 'Bravo! Pornim ușor, apoi rotim articulațiile.', rau: 'Încălzirea începe ușor, cu o alergare liniștită. Șuturile tari vin la final.' } },
  { c: 'B', poza: 'arata', t: 'Echipamentul ne protejează și el. Apărătorile stau sub jambiere și apără fluierul piciorului. Ghetele sunt pe măsura noastră, cu șireturile legate. Scoatem cerceii, lănțișoarele și ceasul.', s: { obiecte: ECHIPAMENT } },
  { c: 'B', q: { text: 'Ce apără apărătorile?', var: ['fluierul piciorului', 'urechile', 'mâinile'], corect: 'fluierul piciorului', bine: 'Corect! Stau sub jambiere, pe partea din față a gambei.', rau: 'Apărătorile apără fluierul piciorului, adică partea din față a gambei.' }, s: { obiecte: cu(ECHIPAMENT, 'ap', { lumina: true }) } },

  // Cum cădem și aterizăm
  { cap: 2, c: 'B', poza: 'arata', t: 'Când sărim după minge, aterizăm pe vârfuri și îndoim genunchii. Genunchii îndoiți sunt ca un arc: înmoaie șocul.', s: { obiecte: cu(CADERE, 'gen', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă ne dezechilibrăm, nu întindem brațele țepene în față. Ne strângem, cădem pe o parte și ne rostogolim. Bărbia stă în piept, ca să ferim capul.', s: { obiecte: cu(CADERE, ['rost', 'bar'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['pe vârfuri, cu genunchii îndoiți', 'pe călcâie, cu picioarele țepene', 'pe un singur picior întins'], corect: 'pe vârfuri, cu genunchii îndoiți', bine: 'Bravo! Genunchii îndoiți înmoaie șocul.', rau: 'Aterizăm pe vârfuri și îndoim genunchii, ca un arc.' } },
  { c: 'B', q: { text: 'Te dezechilibrezi și cazi. Ce faci?', var: ['mă rostogolesc pe o parte', 'întind brațele țepene', 'cad drept pe spate'], corect: 'mă rostogolesc pe o parte', bine: 'Corect! Rostogolirea împarte șocul pe tot corpul.', rau: 'Ne strângem și ne rostogolim pe o parte. Brațele țepene se pot lovi.' } },

  // Ne ajutăm colegii
  { cap: 3, c: 'B', poza: 'arata', t: 'În exerciții ne ajutăm în perechi. Colegul ține mingea, numără, ne arată unde greșim sau ne sprijină de braț la echilibru. Apoi schimbăm rolurile.' },
  { c: 'B', poza: 'arata', t: 'Ne protejăm colegii: nu împingem, nu punem piciorul sus când e un coleg aproape, nu lovim mingea tare spre cineva care nu se uită. Privim mereu în jur.' },
  { c: 'B', q: { text: 'Un coleg e aproape. Poți ridica piciorul sus după minge?', var: ['nu, îl pot lovi', 'da, oricând', 'da, dacă alerg repede'], corect: 'nu, îl pot lovi', bine: 'Corect! Piciorul sus lângă un coleg e periculos.', rau: 'Piciorul ridicat sus lângă un coleg îl poate lovi. Nu facem asta.' } },
  { c: 'B', poza: 'arata', t: 'Dacă un coleg cade și îl doare, oprim jocul, nu-l tragem de mână și anunțăm profesorul. Îl ajutăm să se ridice doar când e bine.' },
  { c: 'B', q: { text: 'Un coleg a căzut și îl doare. Ce faci?', var: ['opresc jocul și anunț profesorul', 'continui să joc', 'îl trag repede în picioare'], corect: 'opresc jocul și anunț profesorul', bine: 'Bravo! Profesorul știe cum să-l ajute.', rau: 'Oprim jocul și anunțăm profesorul. Nu tragem de colegul care s-a lovit.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile de siguranță la fotbal.', s: { obiecte: [], card: { titlu: '⭐ Încălzirea și siguranța', randuri: ['Încălzirea: alergare ușoară, apoi rotim articulațiile', 'Apărători, ghete potrivite, fără bijuterii', 'Aterizăm cu genunchii îndoiți', 'Când cădem, ne rostogolim pe o parte', 'Nu împingem; anunțăm profesorul dacă cineva se lovește'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Încălzirea pregătește corpul: alergare ușoară, apoi rotim articulațiile de sus în jos. Aterizăm cu genunchii îndoiți și, când cădem, ne rostogolim pe o parte. Nu împingem și anunțăm profesorul când cineva se lovește.' });
  return [
    e('Încălzirea se face...', null, 'înainte de joc', ['după ce pleacă toți', 'doar în vacanță']),
    e('Articulațiile le rotim de...', null, 'sus în jos', ['jos în sus, sărind', 'nicăieri']),
    e('🦵 Apărătorile se pun...', 'Unde se pun apărătorile?', 'sub jambiere', ['pe mâini', 'pe cap']),
    e('La aterizare, genunchii sunt...', null, 'îndoiți', ['țepeni', 'încrucișați']),
    e('Înainte de joc scoatem...', null, 'cerceii și ceasul', ['ghetele', 'tricoul']),
    e('Un coleg s-a lovit. Anunțăm...', null, 'profesorul', ['echipa adversă', 'pe nimeni']),
  ];
}
