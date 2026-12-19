// Limba și literatura română, clasa a III-a (varianta Completă): textul de informare – definiția (informații
// adevărate despre lumea reală, care se pot verifica; scopul: să ne învețe), citim cu un scop (ce știu, ce vreau
// să aflu), privim întâi titlul, subtitlurile și imaginile; titlul arată tema textului, subtitlul tema fiecărui
// fragment; cuvintele de specialitate (omnivor, bârlog, hibernare) explicate în text, în glosar sau în dicționar;
// explicația de sub imagine, caseta „Știați că?”; căutăm răspunsul sub subtitlul potrivit; capcane: fapt sau
// părere, textul literar despre animale, nu inventăm ce nu scrie în text; aplicăm pe un text nou.
// Texte originale: „Ursul brun” și „Pelicanul comun” (fapte reale: ursul trăiește în Carpați, este omnivor, toamna
// adună grăsime, iarna doarme în bârlog, puii se nasc iarna și cântăresc sub un kilogram; pelicanul trăiește vara în
// Delta Dunării, prinde peștii cu punga de sub cioc, toamna pleacă spre Africa). Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-textul-de-informare-complet', baza: 'cl3-textul-de-informare', titlu: 'Textul de informare: aflăm lucruri noi', icon: '🐻', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-textul-de-informare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const sub = (k, w, y) => ({ k, w, box: true, bg: '#fde68a', m: 17, x: 312, y });
const rd = (k, w, y) => ({ k, w, m: 17, c: '#fff', x: 312, y });
const TEXT = [
  { k: 'titlu', w: 'Ursul brun', x: 312, y: 22, m: 26, c: '#fde68a' },
  sub('s1', 'Unde trăiește', 58),
  rd('l1', 'Trăiește în pădurile din munții Carpați.', 88),
  sub('s2', 'Ce mănâncă', 122),
  rd('l2', 'Este omnivor: mănâncă și plante, și animale.', 152),
  rd('l2b', 'Îi plac fructele de pădure, mierea și peștii.', 176),
  sub('s3', 'Cum petrece iarna', 210),
  rd('l3', 'Toamna mănâncă mult și adună grăsime.', 240),
  rd('l3b', 'Iarna doarme în bârlog. Este hibernarea.', 264),
  sub('s4', 'Puii de urs', 298),
  rd('l4', 'Se nasc iarna, în bârlog, și sunt foarte mici.', 328),
  rd('l4b', 'Cântăresc mai puțin de un kilogram.', 352),
];
const SUB = ['titlu', 's1', 's2', 's3', 's4'];
const lumina = (chei) => cu(TEXT, chei, { lumina: true });
const CUVINTE = coloanaCuv([
  ['c1', 'omnivor = mănâncă și plante, și animale'],
  ['c2', 'bârlog = adăpostul ursului'],
  ['c3', 'hibernare = somnul lung de iarnă'],
], 110, { m: 22, bg: '#e0f2fe' }, 85);
const IMAGINE = [
  { k: 'ui', e: '🐻🫐', x: 170, y: 130, m: 90 },
  { k: 'uil', w: 'Toamna, ursul adună fructe de pădure.', box: true, bg: '#e0f2fe', m: 15, x: 170, y: 250 },
  { k: 'stt', w: 'Știați că?', box: true, bg: '#fecaca', m: 22, x: 470, y: 110 },
  { k: 'st1', w: 'În România trăiesc', box: true, m: 18, x: 470, y: 180 },
  { k: 'st2', w: 'foarte mulți urși bruni.', box: true, m: 18, x: 470, y: 220 },
];
const FAPT = [
  { k: 'fh', w: 'fapt', box: true, bg: '#bbf7d0', m: 26, x: 160, y: 80 },
  { k: 'fw', w: 'Ursul doarme iarna.', box: true, m: 20, x: 160, y: 170 },
  { k: 'fl', w: 'se poate verifica ✔', m: 18, c: '#bbf7d0', x: 160, y: 240 },
  { k: 'ph', w: 'părere', box: true, bg: '#fecaca', m: 26, x: 464, y: 80 },
  { k: 'pw', w: 'Ursul e cel mai frumos.', box: true, m: 20, x: 464, y: 170 },
  { k: 'pl', w: 'spune ce crede cineva', m: 18, c: '#fecaca', x: 464, y: 240 },
];
const DOUA = [
  { k: 'lit', e: '🦊🐻', l: 'text literar', x: 170, y: 120, m: 90 },
  { k: 'litw', w: 'Ursul a vorbit cu vulpea.', box: true, bg: '#fecdd3', m: 18, x: 170, y: 270 },
  { k: 'inf', e: '🐻📘', l: 'text de informare', x: 454, y: 120, m: 90 },
  { k: 'infw', w: 'Ursul doarme iarna în bârlog.', box: true, bg: '#bbf7d0', m: 18, x: 454, y: 270 },
];
const PELICAN = [
  { k: 'titlu', w: 'Pelicanul comun', x: 312, y: 24, m: 26, c: '#fde68a' },
  sub('s1', 'Unde trăiește', 64),
  rd('l1', 'Vara trăiește în Delta Dunării, lângă lacuri.', 96),
  sub('s2', 'Ce mănâncă', 136),
  rd('l2', 'Mănâncă pești, pe care îi prinde', 168),
  rd('l2b', 'cu punga mare de sub cioc.', 192),
  sub('s3', 'Unde pleacă iarna', 232),
  rd('l3', 'Toamna zboară spre Africa, unde e cald.', 264),
  rd('l3b', 'Este o pasăre migratoare: pleacă toamna', 288),
  rd('l4', 'și se întoarce primăvara.', 312),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devii un cercetător de texte. Învățăm cum este construit un text de informare și cum găsim repede în el exact ce căutăm.' },
  { c: 'C', poza: 'gandeste', t: 'Un text de informare? Ca acela despre albine, de anul trecut?' },
  { c: 'B', poza: 'arata', t: 'Exact! Azi citim despre ursul brun. Înainte de lectură, ne punem două întrebări: ce știu deja? Ce vreau să aflu? Așa citim cu un scop.', s: { obiecte: [{ k: 'urs', e: '🐻', x: 312, y: 130, m: 130 }, { k: 'q1', w: 'Ce știu?', box: true, bg: '#bbf7d0', m: 26, x: 180, y: 300 }, { k: 'q2', w: 'Ce vreau să aflu?', box: true, bg: '#bfdbfe', m: 26, x: 444, y: 300 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu că ursul e mare și puternic. Vreau să aflu ce face iarna și cât de mici sunt puii.' },
  { c: 'B', poza: 'arata', t: 'Un cititor priceput nu începe cu primul rând. Întâi privește titlul, subtitlurile și imaginile. Așa află repede despre ce este textul și unde stă fiecare informație.', s: { obiecte: lumina(SUB) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Iată definiția. Textul de informare ne transmite informații adevărate despre lumea reală. Ele se pot verifica în cărți, în enciclopedii sau la specialiști. Scopul lui este să ne învețe ceva.', s: { obiecte: [{ k: 'def', w: 'Textul de informare ne dă informații adevărate,', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 150 }, { k: 'def2', w: 'care se pot verifica.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 200 }, { k: 'carti', e: '📚🔎', x: 312, y: 300, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Ascultă textul. Ursul brun. Unde trăiește: Trăiește în pădurile din munții Carpați. Ce mănâncă: Este omnivor: mănâncă și plante, și animale. Îi plac fructele de pădure, mierea și peștii.', s: { obiecte: lumina(['s1', 'l1', 's2', 'l2', 'l2b']) } },
  { c: 'B', poza: 'arata', t: 'Cum petrece iarna: Toamna mănâncă mult și adună grăsime. Iarna doarme în bârlog. Este hibernarea. Puii de urs: Se nasc iarna, în bârlog, și sunt foarte mici. Cântăresc mai puțin de un kilogram.', s: { obiecte: lumina(['s3', 'l3', 'l3b', 's4', 'l4', 'l4b']) } },
  { c: 'B', poza: 'arata', t: 'Titlul ne spune tema întregului text: ursul brun. Subtitlurile ne spun tema fiecărui fragment. Un fragment este grupul de rânduri de sub un subtitlu. Textul nostru are patru fragmente.', s: { obiecte: lumina(SUB) } },
  { c: 'B', q: { text: 'Sub ce subtitlu afli cât cântărește un pui?', rostit: null, var: ['Puii de urs', 'Ce mănâncă', 'Unde trăiește'], corect: 'Puii de urs', bine: 'Bravo! Subtitlul ne arată fragmentul potrivit, fără să citim tot textul.', rau: 'Despre pui aflăm sub subtitlul Puii de urs. Acolo scrie că un pui cântărește mai puțin de un kilogram.' }, s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Textul folosește cuvinte de specialitate, adică cuvintele științei. Aici avem trei: omnivor, bârlog și hibernare. Un text bun le explică chiar în propoziție sau într-o listă de la final, numită glosar.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Ce înseamnă hibernare?', rostit: null, var: ['somnul lung de iarnă', 'hrana ursului', 'adăpostul ursului'], corect: 'somnul lung de iarnă', bine: 'Corect! Iarna, ursul doarme în bârlog: asta este hibernarea.', rau: 'Hibernarea este somnul lung de iarnă. Adăpostul ursului se numește bârlog.' }, s: { obiecte: cu(CUVINTE, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Dacă un cuvânt nu este explicat nici în text, nici în glosar, îl căutăm în dicționar. Acolo, cuvintele sunt așezate în ordinea alfabetului.', s: { obiecte: [{ k: 'dic', e: '📖', x: 312, y: 140, m: 120 }, { k: 'ab', w: 'A, B, C, D…', box: true, m: 28, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Multe texte de informare au și imagini. Sub imagine stă o explicație scurtă, care ne spune ce vedem: toamna, ursul adună fructe de pădure.', s: { obiecte: cu(IMAGINE, 'uil', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Caseta Știați că? aduce o informație în plus, surprinzătoare. Aici aflăm că în România trăiesc foarte mulți urși bruni, mai mulți decât în majoritatea țărilor din Europa.', s: { obiecte: cu(IMAGINE, ['stt', 'st1', 'st2'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cauți tu. Prima ta întrebare era: ce face ursul iarna? Cum găsești repede răspunsul?', s: { obiecte: TEXT } },
  { c: 'C', poza: 'gandeste', t: 'Citesc tot textul, de la primul rând până la ultimul.' },
  { c: 'B', poza: 'arata', t: 'Merge și așa, dar durează. Mai repede: citești doar subtitlurile și te oprești la Cum petrece iarna. Acolo e răspunsul: iarna, ursul doarme în bârlog.', s: { obiecte: lumina(['s3', 'l3', 'l3b']) } },
  { c: 'B', q: { text: 'De ce mănâncă ursul mult toamna?', rostit: null, var: ['ca să adune grăsime', 'pentru că se plictisește', 'ca să crească'], corect: 'ca să adune grăsime', bine: 'Bravo! Toamna adună grăsime, iar iarna, cât doarme în bârlog, trăiește din ea.', rau: 'Sub subtitlul Cum petrece iarna scrie: toamna mănâncă mult și adună grăsime. De ea are nevoie în somnul de iarnă.' }, s: { obiecte: lumina(['s3', 'l3']) } },
  { c: 'C', poza: 'bucuros', t: 'Și am găsit răspunsul la a doua întrebare: un pui cântărește mai puțin de un kilogram!', s: { obiecte: lumina(['s4', 'l4b']) } },
  { c: 'B', q: { text: 'Ce mănâncă ursul?', rostit: null, var: ['și plante, și animale', 'doar miere', 'doar pești'], corect: 'și plante, și animale', bine: 'Corect! De aceea este omnivor. Mierea și peștii sunt doar câteva exemple.', rau: 'Textul spune că ursul este omnivor: mănâncă și plante, și animale. Mierea și peștii sunt doar exemple.' }, s: { obiecte: lumina(['s2', 'l2', 'l2b']) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: faptul și părerea. Faptul se poate verifica: ursul doarme iarna. Părerea spune ce crede cineva: ursul e cel mai frumos animal. Textul de informare se sprijină pe fapte.', s: { obiecte: FAPT } },
  { c: 'B', q: { text: 'Care propoziție este o părere?', rostit: null, var: ['Ursul e cel mai drăguț.', 'Ursul doarme iarna.', 'Ursul mănâncă miere.'], corect: 'Ursul e cel mai drăguț.', bine: 'Bravo! Cineva crede asta, dar altcineva poate crede altfel. Nu se poate verifica.', rau: 'Că ursul doarme iarna și mănâncă miere se poate verifica: sunt fapte. Cel mai drăguț este doar o părere.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu orice text despre un animal este de informare. În povestea Ursul păcălit de vulpe, ursul vorbește și pescuiește cu coada. Este un text literar, scris ca să ne bucure.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: '„Ursul i-a spus vulpii că îi e foame.” Din ce fel de text este?', rostit: 'Ursul i-a spus vulpii că îi e foame. Din ce fel de text este?', var: ['literar', 'de informare'], corect: 'literar', bine: 'Corect! Animalele care vorbesc apar doar în textele literare.', rau: 'Urșii nu vorbesc cu vulpile. Este o întâmplare inventată, deci un text literar.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: nu inventăm răspunsuri. Câți ani trăiește un urs? Textul nostru nu spune. Atunci căutăm în altă sursă de încredere, de exemplu într-o enciclopedie.', s: { obiecte: [{ k: 'qq', w: 'Câți ani trăiește un urs?', box: true, bg: '#fde68a', m: 26, x: 312, y: 110 }, { k: 'nu', w: 'Textul nu spune.', box: true, bg: '#fecaca', m: 22, x: 312, y: 200 }, { k: 'enc', e: '📚🔎', x: 312, y: 310, m: 70 }] } },
  { c: 'B', q: { text: 'Ce faci dacă textul nu răspunde la întrebarea ta?', rostit: null, var: ['caut în altă sursă', 'inventez un răspuns', 'renunț'], corect: 'caut în altă sursă', bine: 'Perfect! Un cercetător caută informația în altă carte, nu o inventează.', rau: 'Nu inventăm și nu renunțăm. Căutăm într-o altă sursă de încredere, de exemplu într-o enciclopedie.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplici tot ce știi pe un text nou, despre o pasăre din Delta Dunării. Întâi, ca un cititor priceput, privește doar titlul și subtitlurile.', s: { obiecte: cu(PELICAN, SUB, { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pelicanul comun. Unde trăiește: Vara trăiește în Delta Dunării, lângă lacuri. Ce mănâncă: Mănâncă pești, pe care îi prinde cu punga mare de sub cioc. Unde pleacă iarna: Toamna zboară spre Africa, unde e cald. Este o pasăre migratoare: pleacă toamna și se întoarce primăvara.', s: { obiecte: PELICAN } },
  { c: 'B', q: { text: 'Ce înseamnă pasăre migratoare?', rostit: null, var: ['pleacă și se întoarce', 'nu zboară deloc', 'mănâncă doar pești'], corect: 'pleacă și se întoarce', bine: 'Bravo! Textul explică imediat cuvântul de specialitate: pleacă toamna și se întoarce primăvara.', rau: 'Uită-te la ultimul fragment. Pasărea migratoare pleacă toamna în țări calde și se întoarce primăvara.' }, s: { obiecte: cu(PELICAN, ['l3b', 'l4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Sub ce subtitlu afli cum prinde pelicanul peștii?', rostit: null, var: ['Ce mănâncă', 'Unde pleacă iarna', 'Unde trăiește'], corect: 'Ce mănâncă', bine: 'Corect! Acolo scrie că îi prinde cu punga de sub cioc.', rau: 'Despre pești și cum îi prinde aflăm sub subtitlul Ce mănâncă.' }, s: { obiecte: PELICAN } },
  { c: 'C', poza: 'bucuros', t: 'Am învățat ceva nou: pelicanul are o pungă sub cioc și prinde peștii cu ea!' },
  { c: 'B', poza: 'bucuros', t: 'Asta este ultima întrebare a cercetătorului: ce am învățat? Și o regulă de viață din textul despre urs: ursul este un animal sălbatic. La munte nu ne apropiem de el și nu îl hrănim niciodată.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce are un text de informare.', s: { obiecte: [], card: { titlu: '⭐ Textul de informare', randuri: ['Ne dă informații adevărate, care se pot verifica.', 'Titlul arată tema textului, iar subtitlurile, tema fiecărui fragment.', 'Cuvintele de specialitate sunt explicate în text, în glosar sau în dicționar.', 'Sub imagine stă o explicație scurtă.', 'Deosebim faptele de păreri și nu inventăm răspunsuri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți textele despre ursul brun și despre pelican.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Cum se numesc titlurile mici din interiorul textului?', null, 'subtitluri', ['strofe', 'versuri'], 'Subtitlurile arată tema fiecărui fragment.'),
    e('Ce mănâncă un animal omnivor?', null, 'plante și animale', ['doar plante', 'doar carne']),
    e('Ce face ursul iarna?', null, 'doarme în bârlog', ['culege fructe', 'zboară spre sud']),
    // mediu
    e('Ce fel de cuvinte sunt omnivor și hibernare?', null, 'de specialitate', ['rime', 'nume proprii'], 'Sunt cuvintele științei, explicate în text sau în glosar.'),
    e('Unde pleacă pelicanul toamna?', null, 'în Africa', ['în Carpați', 'la Polul Nord'], 'Pelicanul este o pasăre migratoare.'),
    e('Care propoziție este un fapt?', null, 'Puii se nasc iarna.', ['Puii sunt cei mai drăguți.', 'Urșii sunt plictisitori.'], 'Faptul se poate verifica. Părerea spune ce crede cineva.'),
    // de gândire
    e('Vrei să afli unde trăiește pelicanul. Ce citești întâi?', null, 'subtitlurile', ['tot textul', 'ultimul rând'], 'Subtitlurile îți arată fragmentul potrivit.'),
    e('Ce titlu se potrivește unui text despre cuibul rândunicii?', null, 'Cuibul rândunicii', ['Rândunica și vulpea', 'Vacanța mea'], 'Titlul arată tema întregului text.'),
  ];
}
