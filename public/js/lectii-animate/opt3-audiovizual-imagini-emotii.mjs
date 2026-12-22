// Opțional „Educație audiovizuală”, clasa a III-a: Imagini și emoții: ce emoții trezesc imaginile; expresia feței și
// limbajul corpului; jocul „stop cadru”; empatia și înțelegerea emoțiilor prin imagini. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-imagini-emotii', titlu: 'Imagini care ne fac să simțim', icon: '🎭', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-imagini-si-emotii'] };
export const CAPITOLE = ['Pornim', 'Imagini și emoții', 'Fața și corpul', 'Stop cadru', 'Empatia', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const EMOTII = rand([['bu', '😄', 'bucurie'], ['tr', '😢', 'tristețe'], ['te', '😨', 'teamă'], ['fu', '😠', 'furie'], ['su', '😲', 'surprindere'], ['dz', '🤢', 'dezgust']], 150, { m: 60 });
const FATA = coloanaCuv([['f1', '😄 bucurie: gura zâmbește'], ['f2', '😢 tristețe: colțurile gurii în jos'], ['f3', '😲 surprindere: ochi mari, gura deschisă'], ['f4', '😠 furie: sprâncene strânse']], 70, { m: 22, bg: '#bfdbfe' }, 72);
const STOP = coloanaCuv([['s1', '⏸️ Opresc imaginea'], ['s2', '🙂 Ce face fața?'], ['s3', '🧍 Ce face corpul?'], ['s4', '💬 Ce simte? De ce cred asta?']], 70, { m: 24, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Ai observat că unele imagini te fac să zâmbești, iar altele te fac să te încrunți? Azi vorbim despre imagini și emoții.', s: { obiecte: [{ k: 'masti', e: '🎭', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Da! O fotografie cu un cățel mic mă face mereu să zâmbesc.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Imaginile pot trezi în noi multe emoții: bucurie, tristețe, teamă, furie, surprindere sau dezgust.', s: { obiecte: EMOTII } },
  { c: 'B', poza: 'arata', t: 'Un apus colorat ne poate liniști. Un cer de furtună, întunecat, ne poate speria puțin. Un cadou desfăcut ne poate bucura.', s: { obiecte: rand([['apus', '🌅', 'liniște'], ['furtuna', '⛈️', 'teamă'], ['cadou', '🎁', 'bucurie']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Și culorile ajută. Culorile calde, ca galbenul și portocaliul, dau adesea o senzație de veselie. Culorile reci și închise pot da o senzație de liniște, de tristețe sau de mister.', s: { obiecte: [et('calde', 'culori calde: veselie', 312, 110, '#fdba74', 28), { k: 'reci', w: 'culori reci: liniște, mister', box: true, bg: '#1e3a8a', c: '#fff', m: 28, x: 312, y: 230 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci și culorile au emoții?' },
  { c: 'B', q: { text: 'O imagine cu un copil care își primește tortul de ziua lui ne face să simțim mai ales...', var: ['bucurie', 'furie', 'dezgust'], corect: 'bucurie', bine: 'Corect! Tortul, lumânările și zâmbetul ne aduc bucurie.', rau: 'O petrecere de ziua cuiva este un moment vesel. Imaginea ne trezește bucurie.' }, s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Emoțiile se văd pe fața oamenilor și a personajelor. Ne uităm la gură, la ochi și la sprâncene.', s: { obiecte: FATA } },
  { c: 'B', poza: 'arata', t: 'Și corpul vorbește. Acesta este limbajul corpului. Umerii lăsați și capul plecat pot arăta tristețe. Brațele ridicate și săriturile arată bucurie.', s: { obiecte: rand([['umeri', '🧍', 'umeri lăsați: tristețe'], ['brate', '🙌', 'brațe sus: bucurie']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Un personaj are umerii lăsați și capul plecat. Ce simte probabil?', var: ['tristețe', 'bucurie', 'surprindere'], corect: 'tristețe', bine: 'Bravo! Corpul ne arată că personajul este trist.', rau: 'Umerii lăsați și capul plecat arată de obicei tristețe.' } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cineva are brațele încrucișate și se încruntă?' },
  { c: 'B', poza: 'arata', t: 'Poate e supărat, dar poate doar îi e frig! De aceea ne uităm la toată imaginea, nu doar la un semn. Fața, corpul și locul ne ajută împreună.', s: { obiecte: rand([['fata', '🙂', 'fața'], ['corp', '🧍', 'corpul'], ['loc', '🏞️', 'locul']], 150, { m: 96 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, jocul stop cadru. Un cadru este o singură imagine dintr-un film. Când apăsăm pauză, filmul se oprește pe un cadru, ca o fotografie.', s: { obiecte: [{ k: 'pauza', e: '⏸️', x: 200, y: 150, m: 110 }, { k: 'cadru', e: '🖼️', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Pe cadrul oprit, ne uităm atent. Ce face fața personajului? Ce face corpul? Apoi spunem ce simte și de ce credem asta.', s: { obiecte: STOP } },
  { c: 'B', q: { text: 'Ce este un cadru într-un film?', var: ['o singură imagine din film', 'tot filmul', 'sunetul filmului'], corect: 'o singură imagine din film', bine: 'Perfect! Când apăsăm pauză, vedem un singur cadru.', rau: 'Filmul are multe imagini. Una singură se numește cadru.' } },
  { c: 'B', poza: 'arata', t: 'Să încercăm! Pe tablă este un cadru oprit: un copil cu ochii mari, gura deschisă și mâinile ridicate, în fața unui cadou neașteptat.', s: { obiecte: [{ k: 'copil', e: '😲', x: 230, y: 150, m: 130 }, { k: 'cadou', e: '🎁', x: 420, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'Ce simte copilul din cadrul oprit?', var: ['surprindere', 'tristețe', 'dezgust'], corect: 'surprindere', bine: 'Bravo! Ochii mari și gura deschisă arată surprindere.', rau: 'Ochii mari, gura deschisă și cadoul neașteptat ne spun că e surprins.' }, s: { obiecte: [{ k: 'copil', e: '😲', x: 230, y: 150, m: 130 }, { k: 'cadou', e: '🎁', x: 420, y: 170, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă, cu un adult: oprește un desen animat potrivit vârstei tale pe fața unui personaj. Spune ce emoție vezi și ce te-a ajutat să o recunoști.', s: { obiecte: STOP } },
  { c: 'B', poza: 'arata', t: 'Sau joacă-te cu un coleg: unul face o față, nemișcat ca o statuie, iar celălalt ghicește emoția.' },
  { c: 'C', poza: 'bucuros', t: 'Eu fac fața de surprindere! Ochii mari și gura ca un O.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Când recunoaștem emoția altcuiva și încercăm să simțim cum îi este, avem empatie.', s: { obiecte: [{ k: 'inima', e: '💗', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Imaginile ne antrenează empatia. Când vedem un personaj trist, ne putem întreba: Cum m-aș simți eu în locul lui? Cum l-aș putea ajuta?', s: { obiecte: [et('e1', '💭 Cum m-aș simți în locul lui?', 312, 110, '#fecdd3', 26), et('e2', '🤝 Cum l-aș putea ajuta?', 312, 220, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Ce înseamnă empatia?', var: ['să înțelegi ce simte altcineva', 'să râzi de altcineva', 'să nu te uiți la nimeni'], corect: 'să înțelegi ce simte altcineva', bine: 'Corect! Empatia înseamnă să încerci să simți ce simte celălalt.', rau: 'Empatia înseamnă să observi emoția altcuiva și să încerci să înțelegi cum îi este.' } },
  { c: 'B', q: { text: 'Colegul tău privește fotografia cățelului pe care l-a pierdut și are lacrimi în ochi. Ce faci?', var: ['îl întreb blând cum se simte', 'râd de el', 'îi iau fotografia'], corect: 'îl întreb blând cum se simte', bine: 'Bravo! Ai observat emoția și ai arătat că îți pasă. Asta este empatia.', rau: 'Lacrimile arată tristețe. Îl ajută să vadă că îți pasă: îl întrebi blând cum se simte.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: imaginile ne fac să simțim și ne ajută să-i înțelegem pe ceilalți.', s: { obiecte: [], card: { titlu: '⭐ Imagini și emoții', randuri: ['😄 Imaginile trezesc bucurie, tristețe, teamă, furie, surprindere, dezgust', '👀 Emoțiile se văd pe față și în corp', '⏸️ Stop cadru: opresc, observ, ghicesc, explic', '💗 Empatia: încerc să simt ce simte celălalt'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Emoțiile se văd pe față și în corp. Empatia înseamnă să înțelegi ce simte altcineva.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care dintre acestea este o emoție?', 'surprinderea', ['culoarea', 'lungimea']),
    e('Colțurile gurii în jos arată de obicei...', 'tristețe', ['bucurie', 'surprindere']),
    e('Ochii mari și gura deschisă arată...', 'surprindere', ['somn', 'plictiseală']),
    e('Limbajul corpului înseamnă...', 'ce spune corpul fără cuvinte', ['vorbitul tare', 'scrisul de mână']),
    e('Un cadru este...', 'o singură imagine din film', ['un cântec', 'o carte'], 'Când apăsăm pauză, vedem un singur cadru.'),
    e('Empatia înseamnă...', 'să înțelegi ce simte altul', ['să câștigi mereu', 'să nu-ți pese']),
    e('Ce culori dau adesea o senzație de veselie?', 'galbenul și portocaliul', ['negrul și griul', 'nicio culoare'], 'Culorile calde dau adesea o senzație de veselie.'),
    e('Ca să ghicim o emoție, ne uităm la...', 'față, corp și loc', ['doar la pantofi', 'doar la titlu']),
    e('Un personaj sare și ridică brațele. Ce simte probabil?', 'bucurie', ['tristețe', 'teamă']),
  ];
}
