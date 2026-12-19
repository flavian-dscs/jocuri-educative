// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): fotografia oprește o clipă, filmul e făcut din
// multe imagini; acordul persoanelor și al părinților (nu publicăm și nu trimitem poze cu copii fără acordul părinților);
// felurile cadrului: cadrul larg, planul mediu, prim-planul, detaliul; sunetul filmului: voci, zgomote, muzică, liniștea;
// felurile de filme: desen animat, documentar, film cu actori; exersăm: planul unui film scurt în cadre desenate;
// capcane (fără acord, telefonul ținut în picioare și mișcat, muzica nepotrivită, povestea fără sfârșit); aplicăm:
// întrebările de după film, reclama și mesajul ei practic, timpul la ecran. Varianta De bază: cl2-arte-fotografii-filme.
// Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-fotografii-filme-complet', baza: 'cl2-arte-fotografii-filme', titlu: 'Fotografii și filme: ce ne transmit', icon: '🎬', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-fotografii-filme'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const REGULI = coloanaCuv([['r1', '✋ Întreb: ești de acord?'], ['r2', '🙅 Dacă spune nu, nu fotografiez'], ['r3', '👨‍👩‍👧 Poze cu copii: doar cu acordul părinților'], ['r4', '🧑 Folosesc telefonul doar cu voia unui adult']], 90, { m: 22 }, 72);
const CADRE = [
  { k: 'larg', e: '🏞️', l: 'cadrul larg: tot locul', x: 170, y: 100, m: 80 },
  { k: 'mediu', e: '🧍', l: 'planul mediu: de la mijloc în sus', x: 454, y: 100, m: 80 },
  { k: 'prim', e: '😢', l: 'prim-planul: chipul', x: 170, y: 270, m: 80 },
  { k: 'detaliu', e: '🔑', l: 'detaliul: un lucru mic', x: 454, y: 270, m: 80 },
];
const SUNET = rand([['voce', '🗣️', 'vocile'], ['zgomot', '🚪', 'zgomotele'], ['muzica', '🎵', 'muzica']], 150, { m: 90 });
const PLAN = coloanaCuv([['f1', '1. cadru larg: camera și ghiveciul'], ['f2', '2. ? : frunzele căzute ale florii'], ['f3', '3. prim-plan: fetița îngrijorată'], ['f4', '4. plan mediu: fetița udă floarea'], ['f5', '5. cadru larg: floarea dreaptă, fetița zâmbește']], 70, { m: 22 }, 66);
const PLAN2 = cu(PLAN, 'f2', { w: '2. detaliu: frunzele căzute ale florii', lumina: true });
const CAPCANE = coloanaCuv([['g1', 'filmăm fără acord'], ['g2', 'telefonul ținut în picioare și mișcat'], ['g3', 'muzica nepotrivită'], ['g4', 'povestea fără sfârșit']], 90, { m: 24, bg: '#fee2e2' }, 72);
const INTREBARI = coloanaCuv([['i1', 'Ce s-a întâmplat?'], ['i2', 'Ce am simțit?'], ['i3', 'Cum ne-a făcut filmul să simțim asta?'], ['i4', 'Ce ne învață filmul?']], 90, { m: 24 }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm pe larg cum se fac fotografiile și filmele scurte și ce ne transmit. La final plănuim chiar noi un film mic.' },
  { c: 'B', poza: 'arata', t: 'O fotografie oprește o singură clipă. Un film este făcut din foarte multe imagini, puse una după alta, care trec repede. Ochiul nostru le vede ca pe o mișcare.', s: { obiecte: rand([['foto', '📷', 'fotografia: o clipă'], ['film', '🎞️', 'filmul: multe imagini']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Regulile fotografului rămân aceleași. Fotografiem sau filmăm o persoană doar dacă ne spune că este de acord. Dacă spune nu, nu o fotografiem.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pozele și filmele cu copii nu le punem pe internet și nu le trimitem altora fără acordul părinților lor. Iar telefonul unui adult îl folosim doar cu voia lui.', s: { obiecte: cu(REGULI, ['r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg nu vrea să fie filmat. Ce facem?', var: ['nu îl filmăm', 'îl filmăm pe ascuns', 'îl filmăm de departe'], corect: 'nu îl filmăm', bine: 'Corect! Fiecare om hotărăște dacă vrea să fie fotografiat sau filmat. Respectăm răspunsul lui.', rau: 'Filmăm o persoană doar dacă este de acord. Dacă spune nu, nu o filmăm deloc, nici pe ascuns.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Cadrul este ce vedem pe ecran într-o clipă. Îl alegem după ce vrem să arătăm. Învățăm patru feluri de cadre, de la cel mai larg la cel mai apropiat.', s: { obiecte: CADRE } },
  { c: 'B', poza: 'arata', t: 'Cadrul larg arată tot locul: curtea, pădurea, strada. Ne spune unde se petrece povestea. Planul mediu arată personajul de la mijloc în sus, ca să vedem ce face cu mâinile.', s: { obiecte: cu(CADRE, ['larg', 'mediu'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prim-planul arată chipul de aproape, ca să vedem emoția. Detaliul arată un lucru foarte mic: o lacrimă, o cheie, o buburuză pe o frunză.', s: { obiecte: cu(CADRE, ['prim', 'detaliu'], { lumina: true }) } },
  { c: 'B', q: { text: 'Vrem să arătăm cheia pierdută în iarbă. Ce cadru alegem?', var: ['detaliul', 'cadrul larg', 'planul mediu'], corect: 'detaliul', bine: 'Bravo! Detaliul arată de foarte aproape un lucru mic, ca toată lumea să îl observe.', rau: 'Un lucru mic, ca o cheie, îl arătăm de foarte aproape. Acesta este detaliul.' } },
  { c: 'B', poza: 'arata', t: 'Filmul ne vorbește și prin sunet. Sunetul are trei părți: vocile personajelor, zgomotele și muzica.', s: { obiecte: SUNET } },
  { c: 'B', poza: 'arata', t: 'Zgomotele ne spun ce se întâmplă, chiar dacă nu vedem: pași pe scări, o ușă care scârțâie, ploaia pe geam. Muzica ne spune ce să simțim: veselă la bucurie, lentă la tristețe.', s: { obiecte: cu(SUNET, ['zgomot', 'muzica'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și liniștea transmite ceva! Când sunetul se oprește deodată, ne încordăm și așteptăm să se întâmple ceva important.' },
  { c: 'B', q: { text: 'Ecranul e întunecat, dar auzim pași grei și o ușă care scârțâie. Ce ne spun zgomotele?', var: ['vine cineva', 'e o petrecere', 'nu se întâmplă nimic'], corect: 'vine cineva', bine: 'Corect! Zgomotele ne spun ce se întâmplă, chiar dacă nu vedem nimic.', rau: 'Pașii și ușa care scârțâie ne spun că vine cineva, chiar dacă ecranul e întunecat.' } },
  { c: 'B', poza: 'arata', t: 'Filmele sunt de mai multe feluri. Desenul animat este făcut din desene sau figurine puse în mișcare. Filmul documentar arată lucruri adevărate, de exemplu viața albinelor. Filmul cu actori spune o poveste jucată de oameni.', s: { obiecte: rand([['anim', '🎨', 'desen animat'], ['doc', '🐝', 'film documentar'], ['actori', '🎭', 'film cu actori']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Un film arată cum își fac castorii casa pe râu, în natură. Ce fel de film este?', var: ['documentar', 'desen animat', 'reclamă'], corect: 'documentar', bine: 'Bravo! Filmul documentar arată lucruri adevărate din natură și din viața oamenilor.', rau: 'Când un film arată lucruri adevărate, din natură, este un film documentar.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Plănuim împreună un film scurt: Floarea uitată. O fetiță vede că floarea din ghiveci s-a ofilit. O udă, iar a doua zi floarea stă din nou dreaptă.', s: { obiecte: rand([['fetita', '👧', 'fetița'], ['ofilita', '🥀', 'floarea ofilită'], ['dreapta', '🌷', 'floarea dreaptă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Înainte să filmăm, desenăm cadrele în ordine, în pătrățele, ca într-o bandă desenată. Acesta este planul filmului. Primul cadru este larg, ca să vedem camera.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'Pentru floarea ofilită aș alege tot cadrul larg, ca să se vadă toată camera.' },
  { c: 'B', poza: 'arata', t: 'Camera am arătat-o deja în primul cadru. Acum vrem să vedem cât de tristă e floarea, cu frunzele căzute. Ne apropiem mult și filmăm doar frunzele: acesta este un detaliu.', s: { obiecte: PLAN2 } },
  { c: 'B', q: { text: 'Ce muzică punem la final, când floarea stă din nou dreaptă?', var: ['veselă și luminoasă', 'gravă și apăsată', 'muzică de pericol'], corect: 'veselă și luminoasă', bine: 'Bravo! Muzica veselă ne spune că povestea se termină cu bine.', rau: 'Finalul e fericit, deci se potrivește o muzică veselă și luminoasă.' } },
  { c: 'C', poza: 'bucuros', t: 'Mesajul filmului nostru este: dacă avem grijă de plante, ele cresc frumos!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: filmăm fără acord. Chiar și un frate sau o bunică trebuie întrebați înainte. Iar dacă filmul ne arată pe noi, îl dăm altora doar cu voia părinților.', s: { obiecte: cu(CAPCANE, 'g1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: ținem telefonul în picioare și îl mișcăm repede. Imaginea iese îngustă și tremurată. Îl ținem culcat, cu ambele mâini, și ne mișcăm încet.', s: { obiecte: cu(CAPCANE, 'g2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: muzica nepotrivită. O melodie veselă la o scenă tristă ne încurcă. A patra: povestea fără sfârșit. Un film bun are început, mijloc și sfârșit.', s: { obiecte: cu(CAPCANE, ['g3', 'g4'], { lumina: true }) } },
  { c: 'B', q: { text: 'La scena în care fetița e îngrijorată punem o muzică veselă, de circ. Ce greșeală este?', var: ['muzica nepotrivită', 'cadrul larg', 'lipsa acordului'], corect: 'muzica nepotrivită', bine: 'Corect! Muzica trebuie să se potrivească cu emoția scenei.', rau: 'O muzică veselă la o scenă tristă este o muzică nepotrivită. Ea ne încurcă emoția.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'După ce vedem un film, ne punem patru întrebări. Ce s-a întâmplat? Ce am simțit? Cum ne-a făcut filmul să simțim asta, prin cadre și prin muzică? Ce ne învață? Răspunsul la ultima este mesajul.', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'Și reclamele sunt filme scurte. Mesajul lor este practic: vor să ne convingă să cumpărăm ceva. De aceea arată totul foarte frumos. Le privim cu atenție și vorbim despre ele cu un adult.', s: { obiecte: [{ k: 'reclama', e: '📺', l: 'reclama: vrea să cumpărăm', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'O reclamă arată o jucărie care pare că zboară singură prin cameră. Ce vrea reclama?', var: ['să o cumpărăm', 'să ne odihnim', 'să ne spălăm'], corect: 'să o cumpărăm', bine: 'Bravo! Reclama vrea să ne convingă să cumpărăm. Jucăria adevărată poate fi diferită.', rau: 'Mesajul unei reclame este practic: vrea să cumpărăm. Jucăria adevărată poate arăta altfel.' } },
  { c: 'B', poza: 'bucuros', t: 'Timpul la ecran îl hotărâm împreună cu un adult. Privim puțin, facem pauze pentru ochi și ieșim la joacă.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre fotografii și filme.', s: { obiecte: [], card: { titlu: '⭐ Fotografii și filme', randuri: ['Fotografiez și filmez doar cu acordul', 'Poze cu copii: doar cu acordul părinților', 'Cadre: larg, mediu, prim-plan, detaliu', 'Sunetul: voci, zgomote și muzică', 'Mesajul: ce ne învață filmul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cadrul larg arată locul, planul mediu arată personajul până la mijloc, prim-planul arată chipul, iar detaliul arată un lucru mic.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('📷 Înainte să fotografiem un prieten, îl întrebăm dacă este...', 'Ce îl întrebăm pe un prieten înainte să îl fotografiem?', 'de acord', ['flămând', 'obosit'], 'Fotografiem o persoană doar dacă este de acord.'),
    b('Pozele cu copii le arătăm altora doar cu acordul...', null, 'părinților', ['vecinilor', 'nimănui'], 'Nu punem pe internet și nu trimitem poze cu copii fără acordul părinților lor.'),
    b('🏞️ Cadrul care arată tot locul este...', 'Cum se numește cadrul care arată tot locul?', 'cadrul larg', ['detaliul', 'prim-planul']),
    // mediu
    e('Cadrul care arată personajul de la mijloc în sus este...', null, 'planul mediu', ['cadrul larg', 'detaliul']),
    e('🐞 O buburuză pe o frunză, filmată de foarte aproape, este...', 'Cum se numește cadrul care arată de foarte aproape o buburuză pe o frunză?', 'un detaliu', ['un cadru larg', 'un plan mediu']),
    e('Un film care arată lucruri adevărate din natură este...', null, 'documentar', ['desen animat', 'reclamă'], 'Filmul documentar arată lucruri adevărate. Desenul animat și filmul cu actori spun povești.'),
    // de gândire
    e('Auzim pași și o ușă care scârțâie, dar nu vedem nimic. Ne vorbesc...', null, 'zgomotele', ['culorile', 'cadrele'], 'Sunetul filmului are voci, zgomote și muzică. Zgomotele ne spun ce se întâmplă.'),
    e('O reclamă vrea, de obicei, să ne facă...', null, 'să cumpărăm', ['să dormim', 'să citim'], 'Mesajul reclamei este practic: vrea să ne convingă să cumpărăm ceva.'),
  ];
}
