// Opțional „De-a arhitectura”, clasa a III-a: Din ce sunt făcute clădirile? Materiale (piatră, lemn, cărămidă, chirpici,
// beton, sticlă, metal, stuf), texturi (ghicitoarea texturii prin atingere) și detalii arhitecturale (uși, ferestre, balcoane, decorații). Profesor: Penso.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-materiale', titlu: 'Din ce sunt făcute clădirile? Materiale, texturi și detalii arhitecturale', icon: '🧱', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-materiale-texturi-detalii'] };
export const CAPITOLE = ['Pornim', 'Materialele', 'Texturile', 'Detaliile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const VECHI = [
  { k: 'piatra', e: '🪨', l: 'piatră', x: 110, y: 110, m: 80 }, { k: 'lemn', e: '🪵', l: 'lemn', x: 260, y: 110, m: 80 },
  { k: 'car', e: '🧱', l: 'cărămidă', x: 400, y: 110, m: 80 }, { k: 'stuf', e: '🌾', l: 'stuf', x: 530, y: 110, m: 80 },
];
const NOI = [{ k: 'beton', e: '🏗️', l: 'beton', x: 150, y: 260, m: 80 }, { k: 'sticla', e: '🪟', l: 'sticlă', x: 312, y: 260, m: 80 }, { k: 'metal', e: '🔩', l: 'metal', x: 474, y: 260, m: 80 }];
const TEXTURI = [
  et('t1', 'netedă: sticla', 170, 80, '#bfdbfe', 24), et('t2', 'aspră: piatra', 454, 80, '#e2e8f0', 24),
  et('t3', 'rugoasă: scoarța', 170, 180, '#fde68a', 24), et('t4', 'lucioasă: metalul', 454, 180, '#ffffff', 24),
];
const DETALII = [
  { k: 'usa', e: '🚪', l: 'ușa', x: 100, y: 120, m: 80 }, { k: 'fer', e: '🪟', l: 'fereastra', x: 240, y: 120, m: 80 },
  { k: 'bal', e: '🏢', l: 'balconul', x: 384, y: 120, m: 80 }, { k: 'col', e: '🏛️', l: 'coloanele', x: 524, y: 120, m: 80 },
  { k: 'orn', e: '🌿', l: 'ornamentele', x: 200, y: 270, m: 80 }, { k: 'poarta', e: '🪵', l: 'poarta sculptată', x: 430, y: 270, m: 80 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Pictorul alege culorile, iar arhitectul alege materialele. Azi aflăm din ce sunt făcute clădirile și ce detalii le fac frumoase.' },
  { c: 'C', poza: 'gandeste', t: 'Școala mea e din cărămidă, cred. Dar casa bunicilor e din altceva.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Oamenii au construit mereu cu ce aveau aproape. Piatra e trainică și grea. Lemnul e cald și ușor de lucrat. Cărămida se face din lut ars în cuptor. Stuful se pune pe acoperișuri, în Delta Dunării.', s: { obiecte: VECHI } },
  { c: 'B', poza: 'arata', t: 'Multe case vechi de la sat sunt din chirpici: lut amestecat cu paie, uscat la soare. Pereții de chirpici țin casa răcoroasă vara și caldă iarna.', s: { obiecte: [et('ch', 'chirpici = lut + paie', 312, 110, '#fde68a', 34), { k: 'casa', e: '🏡', x: 312, y: 250, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Azi folosim și materiale noi. Betonul se face din ciment, nisip, pietriș și apă și devine tare ca piatra. Sticla lasă lumina să intre. Metalul ține clădirile foarte înalte.', s: { obiecte: [...VECHI, ...NOI] } },
  { c: 'C', poza: 'gandeste', t: 'Și clădirile foarte înalte din oraș, din ce sunt făcute?' },
  { c: 'B', poza: 'arata', t: 'Ele au un schelet din beton armat, adică beton cu bare de oțel în el, sau chiar din oțel. Pe acest schelet se prind pereții, uneori din sticlă.', s: { obiecte: [{ k: 'zgarie', e: '🏙️', x: 312, y: 150, m: 170 }] } },
  { c: 'B', q: { text: 'Din ce se face cărămida?', var: ['din lut ars', 'din sticlă topită', 'din frunze uscate'], corect: 'din lut ars', bine: 'Corect! Lutul se modelează, apoi se arde în cuptor și devine cărămidă.', rau: 'Sticla și frunzele nu fac cărămizi. Cărămida se face din lut ars în cuptor.' }, s: { obiecte: cu([...VECHI, ...NOI], 'car', { lumina: true }) } },
  { c: 'B', q: { text: 'Care material lasă lumina să treacă prin el?', var: ['sticla', 'piatra', 'cărămida'], corect: 'sticla', bine: 'Bravo! De aceea ferestrele sunt din sticlă.', rau: 'Piatra și cărămida opresc lumina. Sticla o lasă să treacă.' }, s: { obiecte: cu([...VECHI, ...NOI], 'sticla', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fiecare material are o textură, adică felul în care îl simțim când îl atingem. Sticla e netedă. Piatra e aspră. Scoarța lemnului e rugoasă, plină de crestături. Metalul lustruit e lucios.', s: { obiecte: TEXTURI } },
  { c: 'C', poza: 'gandeste', t: 'Adică pot să recunosc un material și cu ochii închiși?' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Hai să jucăm ghicitoarea texturii. Puneți într-o pungă de pânză câteva bucățele fără margini ascuțite: o bucată de lemn, o piatră de râu, un burete, o bucată de carton, o lingură.', s: { obiecte: [{ k: 'punga', e: '👜', x: 312, y: 150, m: 140 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un coleg bagă mâna în pungă, fără să se uite. Pipăie un obiect și spune: e neted sau aspru? Rece sau cald? Apoi ghicește ce material este.', s: { obiecte: [{ k: 'mana', e: '🤚', x: 200, y: 160, m: 110 }, { k: 'pg', e: '👜', x: 420, y: 160, m: 110 }] } },
  { c: 'B', q: { text: 'Cum este, la atingere, o piatră de pe drum?', var: ['aspră', 'netedă ca sticla', 'moale ca buretele'], corect: 'aspră', bine: 'Corect! Piatra obișnuită are textura aspră.', rau: 'Sticla e netedă, buretele e moale. O piatră obișnuită e aspră.' }, s: { obiecte: TEXTURI } },
  { c: 'B', poza: 'arata', t: 'Textura se vede și cu ochii. Arhitecții combină texturile, așa cum combină pictorul culorile: un zid aspru de piatră lângă o ușă netedă de lemn.', s: { obiecte: [{ k: 'pi', e: '🪨', l: 'aspru', x: 200, y: 160, m: 110 }, { k: 'us', e: '🚪', l: 'neted', x: 424, y: 160, m: 110 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, detaliile. Ușile, ferestrele, balcoanele, coloanele și ornamentele sunt detalii arhitecturale. Ele fac fiecare clădire să fie altfel.', s: { obiecte: DETALII } },
  { c: 'B', poza: 'arata', t: 'Detaliile sunt utile și frumoase în același timp. Ușa ne lasă să intrăm. Fereastra aduce lumina. Balconul ne scoate la aer. Ornamentele împodobesc fațada, așa cum broderia împodobește o ie.', s: { obiecte: cu(DETALII, ['usa', 'fer', 'bal'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În Maramureș, meșterii au sculptat în lemn porți mari și frumoase, cu motive ca funia răsucită sau soarele. Așa de frumoase detalii pot ieși dintr-un singur material!', s: { obiecte: [{ k: 'poarta', e: '🪵', x: 312, y: 150, m: 150 }, et('mm', 'poarta maramureșeană', 312, 300, '#fde68a', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și blocurile au detalii?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Balcoanele, forma ferestrelor, copertina de deasupra intrării sau culoarea ușii. Uită-te atent și le vei găsi.' },
  { c: 'B', q: { text: 'Care este un detaliu arhitectural?', var: ['balconul', 'norul', 'copacul din parc'], corect: 'balconul', bine: 'Bravo! Balconul face parte din clădire și o face mai frumoasă și mai utilă.', rau: 'Norul și copacul nu fac parte din clădire. Balconul este un detaliu arhitectural.' }, s: { obiecte: DETALII } },
  { c: 'B', poza: 'arata', t: 'Temă de observator! Pe drumul spre casă, alege o clădire. Desenează-i ușa sau o fereastră, cu toate ornamentele. Apoi scrie din ce material crezi că sunt făcute.', s: { obiecte: [{ k: 'cr', e: '✏️', x: 200, y: 160, m: 100 }, { k: 'fer', e: '🪟', x: 420, y: 160, m: 120 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu desenez ușa veche de la casa bunicilor, cu clanța ei de metal și cu florile sculptate în lemn!' },
  { c: 'B', q: { text: 'De ce s-au construit demult case din lemn la munte și din stuf în Deltă?', var: ['foloseau materialele de aproape', 'erau la modă', 'le aduceau de foarte departe'], corect: 'foloseau materialele de aproape', bine: 'Corect! Oamenii construiau cu ce găseau în jurul lor.', rau: 'Nu era vorba de modă și nu le aduceau de departe. La munte e mult lemn, în Deltă e mult stuf: oamenii foloseau ce aveau aproape.' }, s: { obiecte: VECHI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte din ce sunt făcute clădirile!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Materiale și detalii', randuri: ['Materiale: piatră, lemn, cărămidă, chirpici, beton, sticlă, metal.', 'Textura: cum simțim materialul la atingere.', 'Detaliile: uși, ferestre, balcoane, ornamente.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Piatra e aspră, sticla e netedă. Ușile, ferestrele și balcoanele sunt detalii.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Chirpiciul este lut amestecat cu...', 'paie', ['zahăr', 'sticlă'], 'Chirpiciul: lut cu paie, uscat la soare.'),
    e('Cu ce se acoperă casele vechi din Delta Dunării?', 'cu stuf', ['cu sticlă', 'cu nisip'], 'În Deltă crește mult stuf.'),
    e('Betonul devine tare ca...', 'piatra', ['buretele', 'aluatul'], 'Betonul se face din ciment, nisip, pietriș și apă.'),
    e('Textura înseamnă cum simțim un material...', 'la atingere', ['la miros', 'la gust']),
    e('Sticla unei ferestre este, la atingere...', 'netedă', ['aspră', 'rugoasă']),
    e('Scoarța unui copac este...', 'rugoasă', ['netedă', 'lucioasă'], 'Scoarța e plină de crestături: rugoasă.'),
    e('Care NU este un detaliu arhitectural?', 'mașina din parcare', ['ușa', 'fereastra'], 'Detaliile fac parte din clădire: uși, ferestre, balcoane.'),
    e('Porțile maramureșene sunt sculptate în...', 'lemn', ['beton', 'sticlă'], 'Meșterii din Maramureș sculptează porți din lemn.'),
    e('La ghicitoarea texturii punem în pungă obiecte...', 'fără margini ascuțite', ['tăioase', 'fierbinți'], 'Jucăm în siguranță: doar obiecte fără margini ascuțite.'),
  ];
}
