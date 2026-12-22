// Opțional „Educație audiovizuală”, clasa a III-a: Vizual, auditiv, kinestezic; narațiunea creată prin sunete
// (ritm, volum, intensitate, durată); îmbinarea imaginilor cu sunetele; asocieri imagine–sunet: senzații, emoții,
// idei; aceeași scenă cu altă coloană sonoră. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-imagine-sunet', titlu: 'Imaginea și sunetul împreună: schimbăm coloana sonoră', icon: '🎧', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-imagine-si-sunet'] };
export const CAPITOLE = ['Pornim', 'Văd, aud, simt', 'Povestea sunetelor', 'Coloana sonoră', 'Experimentul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SIMTURI = rand([['viz', '👁️', 'vizual: văd'], ['aud', '👂', 'auditiv: aud'], ['kin', '🤸', 'kinestezic: mă mișc, ating']], 150, { m: 96 });
const SUNETE = coloanaCuv([['s1', '👣 pași grăbiți'], ['s2', '🚪 o ușă trântită'], ['s3', '🤫 apoi liniște']], 90, { m: 28, bg: '#bfdbfe' }, 85);
const ELEMENTE = coloanaCuv([['ritm', '🥁 ritmul: repede sau rar'], ['vol', '🔊 volumul: tare sau încet'], ['int', '📈 intensitatea: crește sau scade'], ['dur', '⏳ durata: lung sau scurt']], 70, { m: 24, bg: '#fde68a' }, 72);
const COLOANA = coloanaCuv([['voci', '🗣️ vocile personajelor'], ['muz', '🎵 muzica'], ['ef', '💥 efectele sonore'], ['amb', '🌳 zgomotele din jur']], 70, { m: 26, bg: '#bbf7d0' }, 72);
const SCENA = [{ k: 'copil', e: '🧒', x: 230, y: 160, m: 110 }, { k: 'brazi', e: '🌲🌲', x: 430, y: 150, m: 90 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Azi facem un experiment de regizor: schimbăm sunetul unei scene și vedem ce se întâmplă cu povestea.', s: { obiecte: [{ k: 'casti', e: '🎧', x: 230, y: 150, m: 110 }, { k: 'film', e: '🎬', x: 400, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dacă schimbi doar sunetul, nu rămâne același film?' },
  { c: 'B', poza: 'arata', t: 'Imaginile rămân aceleași, dar povestea pe care o simțim se poate schimba de tot. Hai să vedem de ce.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lumea o cunoaștem prin simțuri. Ce vedem ține de vizual. Ce auzim ține de auditiv. Ce simțim prin mișcare și atingere ține de kinestezic.', s: { obiecte: SIMTURI } },
  { c: 'B', poza: 'arata', t: 'Filmul lucrează mai ales cu vizualul și cu auditivul: imagine și sunet. Dar o scenă bună ne poate face să simțim parcă și mișcarea, de exemplu, o coborâre pe tobogan.', s: { obiecte: cu(SIMTURI, ['viz', 'aud'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă auditiv?', var: ['ce auzim', 'ce vedem', 'ce gustăm'], corect: 'ce auzim', bine: 'Corect! Auditiv vine de la auz.', rau: 'Ce vedem este vizual. Auditiv înseamnă ce auzim.' }, s: { obiecte: SIMTURI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Sunetele pot spune singure o poveste. Ascultă: pași grăbiți, o ușă trântită, apoi liniște. Ce s-a întâmplat?', s: { obiecte: SUNETE } },
  { c: 'C', poza: 'gandeste', t: 'Cineva a intrat în grabă în casă și a închis ușa!' },
  { c: 'B', poza: 'arata', t: 'Bravo! Ai povestit doar din sunete. Contează ritmul: pașii rapizi arată grabă, iar pașii rari arată liniște sau oboseală.', s: { obiecte: cu(ELEMENTE, 'ritm', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Contează și volumul: un sunet tare pare aproape, unul încet pare departe. Când intensitatea crește, simțim că se apropie ceva. Iar durata, adică cât ține un sunet, poate crea așteptare.', s: { obiecte: cu(ELEMENTE, ['vol', 'int', 'dur'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un sunet care devine tot mai tare ne face să simțim că...', var: ['ceva se apropie', 'ceva pleacă departe', 'nu se întâmplă nimic'], corect: 'ceva se apropie', bine: 'Bravo! Intensitatea care crește ne spune că ceva vine spre noi.', rau: 'Un sunet care se aude tot mai tare pare că se apropie de noi.' }, s: { obiecte: ELEMENTE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Coloana sonoră a unui film cuprinde toate sunetele lui: vocile personajelor, muzica, efectele sonore și zgomotele din jur.', s: { obiecte: COLOANA } },
  { c: 'B', poza: 'arata', t: 'Când imaginea și sunetul se potrivesc, povestea devine mai puternică. Vedem valurile și auzim marea: parcă simțim și vântul pe față.', s: { obiecte: [{ k: 'val', e: '🌊', x: 200, y: 150, m: 110 }, { k: 'sunet', e: '🔊', x: 424, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Ce cuprinde coloana sonoră a unui film?', var: ['vocile, muzica și efectele', 'doar imaginile', 'titlul și afișul'], corect: 'vocile, muzica și efectele', bine: 'Corect! Coloana sonoră adună toate sunetele filmului.', rau: 'Imaginile și afișul se văd. Coloana sonoră cuprinde tot ce se aude: voci, muzică, efecte.' }, s: { obiecte: COLOANA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, experimentul! Pe tablă este o scenă: un copil merge printr-o pădure. Prima variantă: punem o muzică veselă, rapidă, cu ciripit de păsări.', s: { obiecte: [...SCENA, et('v1', '🎶 muzică veselă, păsări', 312, 300, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Ce simțim? O plimbare frumoasă, într-o zi însorită. Acum, aceeași imagine, dar cu sunete joase și lente și cu o crenguță care trosnește.', s: { obiecte: [...SCENA, { k: 'v2', w: '🎻 sunete joase, o crenguță trosnește', box: true, bg: '#1e3a8a', c: '#fff', m: 22, x: 312, y: 300 }] } },
  { c: 'C', poza: 'gandeste', t: 'Brr! Acum parcă se întâmplă ceva misterios în pădure!' },
  { c: 'B', poza: 'arata', t: 'Vezi? Imaginea este aceeași, dar sunetul a schimbat emoția și chiar ideea poveștii. Asocierea dintre imagine și sunet ne dă senzații, emoții și idei.', s: { obiecte: [et('a1', 'aceeași imagine', 312, 90, '#e5e7eb', 26), et('a2', '+ alt sunet', 312, 170, '#bfdbfe', 26), et('a3', '= altă emoție, altă idee', 312, 250, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Aceeași scenă primește altă muzică. Ce se schimbă?', var: ['emoția pe care o simțim', 'culoarea copacilor', 'numele copilului'], corect: 'emoția pe care o simțim', bine: 'Perfect! Sunetul schimbă felul în care simțim scena.', rau: 'Imaginea rămâne la fel. Se schimbă emoția pe care o simțim.' }, s: { obiecte: SCENA } },
  { c: 'B', poza: 'arata', t: 'În clasă, cu învățătoarea, priviți un film scurt fără sunet. Apoi îl priviți încă de două ori, cu două muzici diferite. Spuneți ce v-a făcut să simțiți fiecare variantă.', s: { obiecte: rand([['m0', '🔇', 'fără sunet'], ['m1', '🎶', 'muzica unu'], ['m2', '🎻', 'muzica doi']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Acasă, poți face coloana sonoră a unei povești: bați ușor cu degetele în masă pentru ploaie, foșnești o foaie pentru vânt, bați de două ori în ușă pentru un musafir.', s: { obiecte: rand([['pl', '🌧️', 'degete pe masă'], ['vt', '📄', 'foaie foșnită'], ['us', '🚪', 'două bătăi']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'De azi fac și eu efecte sonore! Încep cu ploaia.' },
  { c: 'B', q: { text: 'Ce sunete potrivești cu imaginea unei furtuni?', var: ['tunete și ploaie', 'un cântec de leagăn', 'râsete de copii'], corect: 'tunete și ploaie', bine: 'Bravo! Tunetele și ploaia se potrivesc cu imaginea furtunii.', rau: 'Furtuna are tunete și ploaie. Sunetele potrivite fac scena mai adevărată.' } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: imaginea și sunetul spun povestea împreună.', s: { obiecte: [], card: { titlu: '⭐ Imagine și sunet', randuri: ['👁️ Vizual, 👂 auditiv, 🤸 kinestezic', '🥁 Ritmul, volumul, intensitatea și durata spun povestea', '🎬 Coloana sonoră: voci, muzică, efecte, zgomote', '🔄 Altă muzică, altă emoție'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sunetul se îmbină cu imaginea. Altă coloană sonoră schimbă emoția scenei.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce vedem ține de...', 'vizual', ['auditiv', 'kinestezic']),
    e('Ce simțim prin mișcare și atingere ține de...', 'kinestezic', ['vizual', 'auditiv']),
    e('Pașii rapizi ne arată...', 'grabă', ['somn', 'liniște']),
    e('Un sunet încet pare...', 'departe', ['aproape', 'lipit de noi'], 'Sunetul tare pare aproape, cel încet pare departe.'),
    e('Coloana sonoră cuprinde...', 'voci, muzică, efecte', ['doar imagini', 'doar titluri']),
    e('Durata unui sunet înseamnă...', 'cât timp ține', ['cât de colorat e', 'cât costă']),
    e('O scenă cu muzică veselă pare...', 'o întâmplare plăcută', ['un moment înfricoșător', 'o știre gravă']),
    e('Ce poate schimba sunetul într-o scenă?', 'emoția și ideea', ['nimic', 'doar lungimea']),
    e('Foșnetul unei foi de hârtie poate imita...', 'vântul sau frunzele', ['un tunet', 'o sirenă']),
  ];
}
