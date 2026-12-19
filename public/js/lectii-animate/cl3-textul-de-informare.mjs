// Limba și literatura română, clasa a III-a: Textul de informare – ce știu / ce vreau să aflu înainte de lectură,
// titlul și subtitlurile (fiecare fragment are o temă), cuvintele de specialitate explicate în text, imaginea cu
// explicație și caseta „Știați că?”, textul literar față de textul de informare, căutarea informației sub subtitlul
// potrivit. Text original: „Ursul brun” (fapte reale: trăiește în pădurile Carpaților, este omnivor, iarna doarme
// în bârlog fără să mănânce, puii se nasc iarna în bârlog și sunt foarte mici; în România trăiesc mulți urși bruni).
// Continuă cl2-textul-informativ. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-textul-de-informare', titlu: 'Textul de informare: aflăm lucruri noi', icon: '🐻', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-textul-de-informare'] };
export const CAPITOLE = ['Pornim', 'Citim textul', 'Imagini și casete', 'Literar sau de informare?', 'Regula'];

const sub = (k, w, y) => ({ k, w, box: true, bg: '#fde68a', m: 18, x: 312, y });
const rd = (k, w, y) => ({ k, w, box: true, m: 16, x: 312, y });
const TEXT = [
  { k: 'titlu', w: 'Ursul brun', x: 312, y: 26, m: 28, c: '#fde68a' },
  sub('s1', 'Unde trăiește', 70),
  rd('l1', 'Ursul brun trăiește în pădurile din munții Carpați.', 104),
  sub('s2', 'Ce mănâncă', 148),
  rd('l2', 'Ursul mănâncă și plante, și animale: este omnivor.', 182),
  rd('l2b', 'Îi plac fructele de pădure, mierea, rădăcinile și peștii.', 214),
  sub('s3', 'Cum petrece iarna', 258),
  rd('l3', 'Iarna, ursul doarme în bârlog, fără să mănânce.', 292),
  rd('l3b', 'Tot în bârlog se nasc puii, care sunt foarte mici.', 324),
];
const SUB = ['s1', 's2', 's3'];
const IMAGINE = [
  { k: 'ui', e: '🐻🫐', x: 170, y: 130, m: 90 },
  { k: 'uil', w: 'Toamna, ursul adună fructe de pădure.', box: true, bg: '#e0f2fe', m: 16, x: 170, y: 250 },
  { k: 'stt', w: 'Știați că?', box: true, bg: '#fecaca', m: 22, x: 470, y: 110 },
  { k: 'st1', w: 'În România trăiesc', box: true, m: 18, x: 470, y: 180 },
  { k: 'st2', w: 'foarte mulți urși bruni.', box: true, m: 18, x: 470, y: 220 },
];
const DOUA = [
  { k: 'lit', e: '🦊🐻', l: 'text literar', x: 170, y: 120, m: 90 },
  { k: 'litw', w: 'Ursul a vorbit cu vulpea.', box: true, bg: '#fecdd3', m: 18, x: 170, y: 270 },
  { k: 'inf', e: '🐻📘', l: 'text de informare', x: 454, y: 120, m: 90 },
  { k: 'infw', w: 'Ursul doarme iarna în bârlog.', box: true, bg: '#bbf7d0', m: 18, x: 454, y: 270 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut ai citit un text despre albine. Azi descoperim cum este construit un text de informare, ca să găsești repede orice informație din el.' },
  { c: 'C', poza: 'gandeste', t: 'Despre ce animal citim azi?' },
  { c: 'B', poza: 'bucuros', t: 'Despre cel mai mare animal din pădurile noastre: ursul brun. Înainte să citim, ne întrebăm ce știm deja și ce vrem să aflăm. Așa citim cu un scop.', s: { obiecte: [{ k: 'urs', e: '🐻', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Știu că ursul e mare și puternic. Vreau să aflu ce mănâncă și ce face iarna.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă textul. Ursul brun. Unde trăiește: Ursul brun trăiește în pădurile din munții Carpați. Ce mănâncă: Ursul mănâncă și plante, și animale: este omnivor. Îi plac fructele de pădure, mierea, rădăcinile și peștii. Cum petrece iarna: Iarna, ursul doarme în bârlog, fără să mănânce. Tot în bârlog se nasc puii, care sunt foarte mici.', s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Ai văzut că textul are, pe lângă titlu, și niște titluri mici, colorate? Ele se numesc subtitluri. Fiecare subtitlu ne spune despre ce este fragmentul de sub el.', s: { obiecte: cu(TEXT, SUB, { lumina: true }) } },
  { c: 'B', q: { text: 'Sub ce subtitlu cauți hrana ursului?', rostit: null, var: ['Ce mănâncă', 'Unde trăiește', 'Cum petrece iarna'], corect: 'Ce mănâncă', bine: 'Bravo! Subtitlul ne spune unde să căutăm, fără să citim tot textul.', rau: 'Hrana ursului este descrisă sub subtitlul Ce mănâncă.' }, s: { obiecte: TEXT } },
  { c: 'B', poza: 'arata', t: 'Textul de informare folosește și cuvinte de specialitate, adică cuvinte ale științei. Uite: omnivor. Textul ni-l explică imediat: animalul care mănâncă și plante, și animale.', s: { obiecte: cu(TEXT, 'l2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce înseamnă omnivor?', rostit: null, var: ['mănâncă de toate', 'mănâncă doar plante', 'mănâncă doar carne'], corect: 'mănâncă de toate', bine: 'Corect! Omnivorul mănâncă și plante, și animale, ca ursul.', rau: 'Textul ne explică: omnivorul mănâncă și plante, și animale.' } },
  { c: 'B', q: { text: 'În ce munți trăiește ursul brun?', rostit: null, var: ['în Carpați', 'în Alpi', 'în Himalaya'], corect: 'în Carpați', bine: 'Bravo! Răspunsul era sub subtitlul Unde trăiește.', rau: 'Sub subtitlul Unde trăiește scrie: în pădurile din munții Carpați.' }, s: { obiecte: cu(TEXT, 's1', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Multe texte de informare au și imagini. Sub imagine stă o explicație scurtă, care ne spune ce vedem: toamna, ursul adună fructe de pădure.', s: { obiecte: cu(IMAGINE, 'uil', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori apare și o casetă numită Știați că?, cu o informație surprinzătoare. Aici aflăm că în România trăiesc foarte mulți urși bruni, mai mulți decât în majoritatea țărilor din Europa.', s: { obiecte: cu(IMAGINE, ['stt', 'st1', 'st2'], { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Gândește-te la povestea Ursul păcălit de vulpe. Acolo ursul vorbește și pescuiește cu coada. Este un text literar: autorul l-a scris ca să ne bucure și să ne închipuim întâmplări.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Textul de informare are alt scop: să ne învețe lucruri adevărate, care se pot verifica. Nu are personaje care vorbesc. Are fapte, cuvinte de specialitate, subtitluri și imagini cu explicații.' },
  { c: 'B', q: { text: 'Care propoziție poate fi dintr-un text de informare?', rostit: null, var: ['Ursul doarme iarna.', 'Ursul a vorbit cu vulpea.', 'Ursul pescuiește cu coada.'], corect: 'Ursul doarme iarna.', bine: 'Perfect! Este un fapt adevărat, pe care îl putem verifica.', rau: 'Urșii nu vorbesc și nu pescuiesc cu coada: acestea sunt din poveste. Faptul adevărat este că ursul doarme iarna.' } },
  { c: 'B', poza: 'arata', t: 'Acum ne întoarcem la întrebările tale: ce mănâncă ursul și ce face iarna. Citim doar fragmentul potrivit, nu tot textul.', s: { obiecte: cu(TEXT, ['s3', 'l3', 'l3b'], { lumina: true }) } },
  { c: 'B', q: { text: 'Unde se nasc puii de urs?', rostit: null, var: ['în bârlog', 'într-un cuib', 'pe malul apei'], corect: 'în bârlog', bine: 'Corect! Puii se nasc iarna, în bârlog, și sunt foarte mici.', rau: 'Sub subtitlul Cum petrece iarna scrie: tot în bârlog se nasc puii.' } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit răspunsurile la amândouă întrebările! Și am aflat ceva în plus despre pui.' },
  { c: 'B', poza: 'bucuros', t: 'Asta facem la sfârșit: ne întrebăm ce am învățat nou. Și ține minte: ursul este un animal sălbatic. Nu ne apropiem de el și nu îl hrănim niciodată.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce are un text de informare.', s: { obiecte: [], card: { titlu: '⭐ Textul de informare', randuri: ['Ne învață lucruri adevărate, care se pot verifica.', 'Are titlu, subtitluri și, uneori, imagini cu explicații.', 'Cuvintele de specialitate sunt explicate în text.', 'Căutăm informația sub subtitlul potrivit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți textul Ursul brun și subtitlurile lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Cum se numesc titlurile mici din interiorul textului?', null, 'subtitluri', ['strofe', 'replici'], 'Subtitlurile ne arată despre ce este fiecare fragment.'),
    e('Ce face ursul iarna?', null, 'doarme în bârlog', ['culege fructe', 'pleacă în țări calde']),
    e('Ce mănâncă un animal omnivor?', null, 'plante și animale', ['doar plante', 'doar carne']),
    e('Ce găsim sub o imagine dintr-un text de informare?', null, 'o explicație scurtă', ['o poezie', 'semnătura autorului'], 'Explicația de sub imagine ne spune ce vedem.'),
    e('Care e scopul unui text de informare?', null, 'să ne învețe ceva', ['să ne sperie', 'să rimeze'], 'Textul de informare ne dă informații adevărate.'),
    e('„Vulpea i-a spus ursului să pescuiască cu coada.” Din ce text este?', 'Vulpea i-a spus ursului să pescuiască cu coada. Din ce fel de text este?', 'literar', ['de informare'], 'Animalele care vorbesc apar doar în textele literare.'),
  ];
}
