// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Poluarea luminoasă – ce este, efectele asupra
// cerului înstelat, animalelor și somnului, modalități de combatere; „vânătoarea de lumini inutile”. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-poluarea-luminoasa', titlu: 'Poluarea luminoasă și cum o combatem', icon: '🌃', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-poluarea-luminoasa'] };
export const CAPITOLE = ['Pornim', 'Ce este', 'Efectele', 'Cum o combatem', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22, c) => ({ k, w, box: true, m, x, y, bg, ...(c ? { c } : {}) });
const CERURI = [
  { k: 'oras', e: '🌆', l: 'orașul: câteva stele', x: 170, y: 190, m: 130 },
  { k: 'sat', e: '🏡', l: 'satul: cer plin de stele', x: 454, y: 230, m: 90 },
  { k: 'stele', w: '✦ ✧ ✦ ✧ ✦', x: 454, y: 90, m: 34, c: '#fef9c3' },
  { k: 'stele2', w: '✦', x: 170, y: 60, m: 30, c: '#fef9c3' },
];
const FELINARE = [
  { k: 'bun', e: '💡', l: 'luminează în jos', x: 170, y: 120, m: 90 }, { k: 'jos', w: '↓ ↓ ↓', x: 170, y: 240, m: 40, c: '#fef08a' }, et('ok', '✅ bine', 170, 320, '#bbf7d0'),
  { k: 'prost', e: '💡', l: 'luminează peste tot', x: 454, y: 160, m: 90 }, { k: 'tot', w: '↖ ↑ ↗', x: 454, y: 60, m: 40, c: '#fef08a' }, et('rau', '❌ risipă', 454, 320, '#fecdd3'),
];
const ANIMALE = rand([['pasari', '🐦', 'păsările călătoare'], ['testoase', '🐢', 'puii de țestoasă'], ['insecte', '🦋', 'insectele'], ['lilieci', '🦇', 'liliecii']], 160, { m: 90 });
const SOLUTII = [
  et('s1', '🔌 stingem luminile de care nu avem nevoie', 312, 60, '#bbf7d0', 20),
  et('s2', '⬇️ lămpi care luminează doar în jos', 312, 130, '#bbf7d0', 20),
  et('s3', '🟡 lumină caldă, gălbuie, nu prea puternică', 312, 200, '#bbf7d0', 20),
  et('s4', '⏲️ senzori de mișcare și ceasuri care sting lumina', 312, 270, '#bbf7d0', 20),
  et('s5', '🪟 tragem draperiile seara', 312, 335, '#bbf7d0', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Ai văzut vreodată un cer plin de stele? Azi aflăm de ce, în orașe, vedem tot mai puține stele.' },
  { c: 'C', poza: 'gandeste', t: 'La bunici, la țară, văd o mulțime de stele. În oraș, doar câteva. Unde dispar?', s: { obiecte: CERURI } },
  { c: 'B', poza: 'arata', t: 'Stelele sunt tot acolo. Dar în oraș sunt aprinse noaptea foarte multe lumini: felinare, reclame, vitrine, clădiri luminate. Lumina lor se împrăștie în aer și face cerul cenușiu-portocaliu. Stelele slabe nu se mai văd.', s: { obiecte: cu(CERURI, 'oras', { lumina: true }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Asta se numește poluare luminoasă: prea multă lumină artificială, noaptea, acolo unde nu e nevoie de ea sau îndreptată greșit.', s: { obiecte: [et('def', 'poluare luminoasă = prea multă lumină noaptea, unde nu trebuie', 312, 160, '#fde68a', 20)] } },
  { c: 'C', poza: 'gandeste', t: 'Dar lumina nu e un lucru bun? Cum poate să polueze?' },
  { c: 'B', poza: 'arata', t: 'Lumina este foarte utilă: ne ajută să vedem și să fim în siguranță pe stradă. Ea devine poluare doar când e prea multă, aprinsă degeaba sau trimisă în locul greșit.' },
  { c: 'B', poza: 'arata', t: 'Un felinar bun luminează în jos, spre drum. Un felinar prost trimite lumină și în sus, spre cer, și în lateral, în ferestrele oamenilor. Acea lumină se irosește.', s: { obiecte: FELINARE } },
  { c: 'B', q: { text: 'Ce este poluarea luminoasă?', var: ['prea multă lumină artificială noaptea', 'fumul din coșuri', 'gunoiul de pe stradă'], corect: 'prea multă lumină artificială noaptea', bine: 'Corect! Lumina aprinsă degeaba sau îndreptată greșit poluează cerul nopții.', rau: 'Fumul și gunoiul sunt alte feluri de poluare. Poluarea luminoasă înseamnă prea multă lumină noaptea.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lumina din timpul nopții încurcă multe viețuitoare. Unele păsări călătoresc noaptea și se orientează și după stele. Luminile puternice ale orașelor le pot abate din drum.', s: { obiecte: cu(ANIMALE, 'pasari', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Puii de țestoasă de mare ies din ouă pe plajă, noaptea, și pornesc spre apă, unde orizontul e mai luminos. Luminile de pe țărm îi pot atrage în direcția greșită.', s: { obiecte: cu(ANIMALE, 'testoase', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Insectele zboară în jurul becurilor până obosesc. Licuricii nu se mai văd unii pe alții, iar unii lilieci se feresc de locurile luminate și găsesc mai greu hrană.', s: { obiecte: cu(ANIMALE, ['insecte', 'lilieci'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și pe noi, oamenii, ne încurcă lumina de noapte?' },
  { c: 'B', poza: 'arata', t: 'Da. Corpul nostru știe că e noapte după întuneric. Lumina puternică în dormitor, chiar și cea a ecranelor, ne poate strica somnul. Iar luminile aprinse degeaba risipesc energie.', s: { obiecte: rand([['somn', '😴', 'somnul'], ['ecran', '📱', 'ecranele seara'], ['energie', '⚡', 'energie risipită']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Pe cine încurcă luminile puternice din timpul nopții?', var: ['păsările care zboară noaptea', 'pe nimeni', 'doar norii'], corect: 'păsările care zboară noaptea', bine: 'Bravo! Păsările, țestoasele, insectele și chiar oamenii sunt încurcați de lumina nopții.', rau: 'Lumina nopții încurcă multe viețuitoare, de exemplu păsările care călătoresc noaptea.' }, s: { obiecte: ANIMALE } },
  { c: 'B', q: { text: 'Ce ne poate strica somnul?', var: ['lumina puternică în dormitor', 'întunericul', 'o cameră liniștită'], corect: 'lumina puternică în dormitor', bine: 'Corect! Pentru un somn bun, dormitorul trebuie să fie întunecat și liniștit.', rau: 'Întunericul și liniștea ne ajută să dormim. Lumina puternică ne strică somnul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Vestea bună este că poluarea luminoasă se poate opri ușor. Primul pas: stingem luminile de care nu avem nevoie.', s: { obiecte: SOLUTII.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'Lămpile de afară trebuie să lumineze doar în jos, să aibă un capac deasupra și să nu fie mai puternice decât e nevoie. Lumina caldă, gălbuie, deranjează mai puțin animalele decât lumina albă-albăstruie.', s: { obiecte: SOLUTII.slice(0, 3) } },
  { c: 'B', poza: 'arata', t: 'Unele lămpi se aprind doar când trece cineva, cu un senzor de mișcare. Altele se sting singure la o anumită oră. Iar seara putem trage draperiile, ca lumina din casă să nu iasă afară.', s: { obiecte: SOLUTII } },
  { c: 'B', poza: 'arata', t: 'În unele locuri din lume s-au creat parcuri ale cerului întunecat. Acolo, luminile sunt atent alese, ca oamenii să poată admira stelele, iar animalele să trăiască liniștite.', s: { obiecte: [{ k: 'parc', e: '🌌', l: 'parc al cerului întunecat', x: 312, y: 160, m: 160 }] } },
  { c: 'B', q: { text: 'Cum trebuie să lumineze un felinar bun?', var: ['în jos, spre drum', 'în sus, spre cer', 'în toate părțile, cât mai tare'], corect: 'în jos, spre drum', bine: 'Perfect! Așa lumina ajunge doar unde avem nevoie de ea.', rau: 'Lumina trimisă spre cer se irosește. Felinarul bun luminează în jos, spre drum.' }, s: { obiecte: FELINARE } },
  { c: 'C', poza: 'bucuros', t: 'Diseară fac o vânătoare de lumini inutile în casa mea!' },
  { c: 'B', poza: 'arata', t: 'Super idee! Cu un adult, plimbă-te prin casă seara și caută becurile aprinse în camere goale. Stinge-le. Apoi, într-o seară senină, stinge lumina din cameră și numără câte stele vezi pe fereastră.', s: { obiecte: [{ k: 'bec', e: '💡', l: 'cameră goală?', x: 200, y: 160, m: 100 }, { k: 'stins', e: '🔌', l: 'sting', x: 430, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Ce poți face tu acasă împotriva poluării luminoase?', var: ['sting luminile din camerele goale', 'las toate luminile aprinse', 'aprind mai multe becuri afară'], corect: 'sting luminile din camerele goale', bine: 'Bravo! Așa economisești energie și ajuți cerul nopții.', rau: 'Mai multe lumini aprinse înseamnă mai multă poluare. Stingem luminile din camerele goale.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ocrotim cerul nopții!', s: { obiecte: [], card: { titlu: '⭐ Cerul nopții', randuri: ['Poluarea luminoasă: prea multă lumină noaptea, unde nu trebuie.', 'Ascunde stelele, încurcă animalele și ne strică somnul.', 'Stingem luminile de care nu avem nevoie.', 'Lămpile de afară luminează doar în jos.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Poluarea luminoasă este prea multă lumină noaptea. O combatem stingând luminile inutile și folosind lămpi care luminează în jos.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde vedem mai multe stele noaptea?', 'la țară, departe de lumini', ['în centrul orașului', 'lângă un felinar']),
    e('De ce vedem puține stele în oraș?', 'luminile orașului luminează cerul', ['stelele dorm', 'stelele s-au mutat']),
    e('Un felinar bun are un capac deasupra și luminează...', 'în jos', ['în sus', 'în ferestre']),
    e('Ce se întâmplă cu insectele lângă becurile aprinse noaptea?', 'zboară în jurul lor până obosesc', ['dorm liniștite', 'se fac mai mari'], 'Lumina de noapte atrage insectele și le obosește.'),
    e('Spre ce pornesc puii de țestoasă de mare după ce ies din ouă?', 'spre apă', ['spre pădure', 'spre oraș'], 'Puii pornesc spre mare, dar luminile de pe țărm îi pot încurca.'),
    e('Ce lumină deranjează mai puțin animalele?', 'lumina caldă, gălbuie', ['lumina albă-albăstruie, puternică', 'lumina care clipește']),
    e('Ce ne ajută să dormim bine?', 'un dormitor întunecat', ['ecranul aprins în pat', 'becul aprins toată noaptea']),
    e('Ce face un senzor de mișcare la o lampă?', 'o aprinde doar când trece cineva', ['o ține aprinsă mereu', 'o face să cânte']),
    e('Seara, ca lumina din casă să nu iasă afară, putem...', 'trage draperiile', ['deschide toate geamurile', 'aprinde mai multe lămpi']),
    e('Luminile aprinse degeaba risipesc...', 'energie', ['apă', 'zăpadă']),
  ];
}
