// Opțional „Educație audiovizuală”, clasa a III-a: Noile media, platformele de socializare și inteligența artificială:
// informare și dezinformare; așteptările spectatorului și intențiile realizatorului; filme pe telefon, laptop,
// televizor și la cinematograf. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-noile-media-ia', titlu: 'Ecrane, rețele sociale și inteligența artificială', icon: '📱', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-noile-media-ia'] };
export const CAPITOLE = ['Pornim', 'Ecranele', 'Așteptări și intenții', 'Rețelele sociale', 'Inteligența artificială', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ECRANE = rand([['tel', '📱', 'telefon'], ['lap', '💻', 'laptop'], ['tv', '📺', 'televizor'], ['cin', '🎦', 'cinema']], 150, { m: 80 });
const INTENTII = coloanaCuv([['n1', '😂 să ne distreze'], ['n2', '📚 să ne informeze'], ['n3', '🤔 să ne convingă'], ['n4', '🛒 să ne vândă ceva']], 70, { m: 26, bg: '#bfdbfe' }, 72);
const DATE = coloanaCuv([['d1', '🚫 numele întreg'], ['d2', '🚫 adresa'], ['d3', '🚫 școala'], ['d4', '🚫 parola']], 70, { m: 26, bg: '#fecdd3' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Azi vorbim despre ecrane: telefon, laptop, televizor, cinema. Și despre doi vecini noi din lumea noastră: rețelele sociale și inteligența artificială.', s: { obiecte: ECRANE } },
  { c: 'C', poza: 'gandeste', t: 'Eu mă uit la desene și pe telefon, și la televizor. E vreo diferență?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Același film se vede altfel pe fiecare ecran. La cinema, ecranul e uriaș, sala e întunecată și sunetul ne înconjoară. Suntem atenți doar la film.', s: { obiecte: cu(ECRANE, 'cin', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe telefon, ecranul e mic, iar în jur sunt multe lucruri care ne distrag: mesaje, zgomote, alte clipuri. Detaliile mici se pierd.', s: { obiecte: cu(ECRANE, 'tel', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Realizatorii fac filmele cu un anumit ecran în minte: unele pentru ecranul mare de la cinema, altele pentru telefon, scurte și filmate pe verticală.', s: { obiecte: [{ k: 'mare', e: '🎦', l: 'pentru ecranul mare', x: 190, y: 150, m: 120 }, { k: 'vert', e: '📱', l: 'scurt, pe verticală', x: 434, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Unde vezi cel mai bine detaliile unui film făcut pentru ecranul mare?', var: ['la cinema', 'pe un telefon mic', 'la radio'], corect: 'la cinema', bine: 'Corect! Ecranul uriaș și sala întunecată ne ajută să vedem tot.', rau: 'Pe telefon detaliile se pierd, iar radioul nu are imagine. Filmul pentru ecranul mare se vede cel mai bine la cinema.' }, s: { obiecte: ECRANE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când pornim un film, avem așteptări: vrem să râdem, să aflăm ceva nou sau să trăim o aventură. Acestea sunt așteptările spectatorului.', s: { obiecte: rand([['r', '😂', 'să râd'], ['a', '📚', 'să aflu'], ['v', '🗺️', 'o aventură']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'Cel care a făcut filmul are și el o intenție: să ne distreze, să ne informeze, să ne convingă de ceva sau să ne vândă un produs.', s: { obiecte: INTENTII } },
  { c: 'C', poza: 'gandeste', t: 'Deci uneori eu vreau doar să râd, dar clipul vrea să-mi vândă ceva?' },
  { c: 'B', poza: 'arata', t: 'Exact! De aceea e bine să te întrebi: Ce vreau eu de la acest clip? Și ce vrea el de la mine?', s: { obiecte: [et('eu', '🧒 Ce vreau eu?', 190, 150, '#fde68a', 28), et('el', '🎬 Ce vrea el?', 434, 150, '#bfdbfe', 28)] } },
  { c: 'B', q: { text: 'Un clip amuzant în care un personaj laudă tot timpul o ciocolată are intenția...', var: ['să vândă ciocolata', 'să ne învețe matematică', 'să ne spună vremea'], corect: 'să vândă ciocolata', bine: 'Bravo! Clipul ne amuză, dar intenția lui este să vândă.', rau: 'Când un produs e lăudat tot timpul, intenția clipului este să-l vândă.' }, s: { obiecte: INTENTII } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Noile media înseamnă internetul, platformele video, rețelele sociale și aplicațiile. Aici, oricine poate publica orice, foarte repede.', s: { obiecte: rand([['net', '🌐', 'internetul'], ['vid', '▶️', 'platforme video'], ['ret', '💬', 'rețele sociale']], 150, { m: 96 }) } },
  { c: 'B', poza: 'arata', t: 'E un lucru bun, pentru că putem învăța și putem vorbi cu cei dragi. Dar înseamnă și că acolo circulă informații false, nu doar adevărate.', s: { obiecte: [et('bun', '✅ învățăm, vorbim cu cei dragi', 312, 110, '#bbf7d0', 26), et('rau', '⚠️ circulă și informații false', 312, 220, '#fecdd3', 26)] } },
  { c: 'B', poza: 'arata', t: 'Platformele ne recomandă mereu clipuri asemănătoare cu cele pe care le-am văzut deja, ca să stăm cât mai mult. De aceea stabilim cu părinții cât timp stăm la ecran.', s: { obiecte: [{ k: 'bucla', e: '🔁', x: 200, y: 150, m: 110 }, { k: 'ceas', e: '⏰', l: 'timpul stabilit cu părinții', x: 424, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Multe rețele sociale nu sunt făcute pentru copii și cer o vârstă minimă. Până atunci, folosește internetul împreună cu un adult și nu da niciodată datele tale: numele întreg, adresa, școala sau parola.', s: { obiecte: DATE } },
  { c: 'B', q: { text: 'De ce îți recomandă o platformă tot mai multe clipuri?', var: ['ca să stai cât mai mult', 'ca să-ți faci temele', 'ca să te odihnești'], corect: 'ca să stai cât mai mult', bine: 'Corect! De aceea stabilim cu părinții cât timp stăm la ecran.', rau: 'Clipurile recomandate nu ne ajută la teme sau la odihnă. Platforma vrea să stăm cât mai mult.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Inteligența artificială, pe scurt IA, este un program de calculator care poate scrie texte și poate crea imagini, voci și chiar filmulețe.', s: { obiecte: [{ k: 'ia', e: '🤖', x: 312, y: 140, m: 140 }, et('ce', 'texte · imagini · voci · filmulețe', 312, 290, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'IA ne poate ajuta, dar poate și să greșească. Uneori spune lucruri neadevărate, foarte convingător. Și poate fi folosită ca să creeze imagini false.', s: { obiecte: [et('aj', '✅ poate ajuta', 312, 110, '#bbf7d0', 28), et('gr', '⚠️ poate greși și poate crea falsuri', 312, 220, '#fecdd3', 26)] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci cum știu dacă un filmuleț a fost făcut cu IA?' },
  { c: 'B', poza: 'arata', t: 'Nu e mereu ușor. Cauți indicii, verifici sursa și întrebi un adult. Și ții minte: ce vezi pe ecran nu este întotdeauna adevărat.' },
  { c: 'B', q: { text: 'IA ți-a dat un răspuns pentru o temă. Ce faci?', var: ['verific răspunsul în manual sau cu un adult', 'îl copiez fără să-l citesc', 'îi dau parola mea'], corect: 'verific răspunsul în manual sau cu un adult', bine: 'Perfect! IA poate greși, așa că verificăm.', rau: 'IA poate greși, iar parola nu o dăm nimănui. Verificăm răspunsul în manual sau cu un adult.' } },
  { c: 'B', poza: 'arata', t: 'Temă: timp de o săptămână, notează în fiecare zi pe ce ecran ai privit filme sau clipuri și cât timp. La final, vorbește cu familia despre ce ai observat.', s: { obiecte: [et('j', '📓 jurnalul ecranelor: ecranul · timpul · ce am privit', 312, 150, '#ffffff', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Și duminică mergem toți la cinema! Pe ecranul cel mare.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: folosim ecranele cu grijă și cu mintea trează.', s: { obiecte: [], card: { titlu: '⭐ Ecrane, rețele și IA', randuri: ['📺 Fiecare ecran oferă altă experiență', '🎯 Eu am așteptări, realizatorul are intenții', '🌐 Online circulă și adevăr, și fals', '🤖 IA ajută, dar poate greși: verific', '🔒 Nu dau date personale'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ne întrebăm ce vrea clipul de la noi, verificăm ce spune IA și nu dăm date personale.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde sunt sala întunecată și ecranul uriaș?', 'la cinema', ['pe telefon', 'în autobuz']),
    e('Ce așteaptă un spectator care pornește o comedie?', 'să râdă', ['să plângă', 'să adoarmă']),
    e('Intenția unei reclame este...', 'să vândă', ['să ne odihnească', 'să ne învețe să înotăm']),
    e('Pe internet, oricine poate...', 'publica foarte repede', ['controla ce e adevărat', 'fi mereu sincer']),
    e('Inteligența artificială poate...', 'crea imagini și texte', ['ști mereu adevărul', 'să nu greșească niciodată']),
    e('Ce nu dăm niciodată pe internet?', 'parola și adresa', ['un zâmbet', 'un desen fără nume'], 'Datele personale rămân secrete.'),
    e('Un răspuns primit de la IA...', 'trebuie verificat', ['e mereu corect', 'nu poate fi greșit']),
    e('De ce stabilim timpul la ecran cu părinții?', 'platformele vor să stăm cât mai mult', ['ecranele se strică', 'nu avem alt motiv']),
    e('Multe rețele sociale cer...', 'o vârstă minimă', ['o mustață', 'un animal de companie']),
  ];
}
