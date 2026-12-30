// 🧸 Acasă 3–6 ani: datele jocurilor din faza 0. Kooli spune DOAR propoziții deja înregistrate cu vocea lui
// (public/audio/kooli/texte/M/…): test/mici.test.js verifică fiecare text de aici. Ce nu are încă voce nu se pune aici,
// ci în lista pentru înregistrare (docs/gradinita/voce-faza-1.md), ca să-l facem cu creditele noi.
// Fără vocea dispozitivului: un cuvânt fără fișier ar rămâne mut.

/** Ce spune Kooli: întrebările, laudele, salutul. Cheile sunt folosite în cod; textul e exact cel înregistrat. */
export const SPUNE = {
  dimineata: 'Bună dimineața!',
  ziua: 'Bună ziua!',
  seara: 'Bună seara!',
  bineAiVenit: 'Bine ai venit!',
  noapteBuna: 'Noapte bună!',
  gata: 'Gata!',
  laRevedere: 'La revedere!',
  uite: 'Uite!',
  asculta: 'Ascultă!',
  ceAnimal: 'Ce animal este?',
  cateSunt: 'Câte sunt?',
  maiMare: 'Care e mai mare?',
  celMaiMare: 'Care e cel mai mare?',
  ceaMaiMica: 'Care e cea mai mică?',
  intrus: 'Care este intrusul?',
  urmeaza: 'Ce urmează?',
  unFruct: 'Care e un fruct?',
  oLeguma: 'Care e o legumă?',
  fructRosu: 'Care e un fruct roșu?',
  fructGalben: 'Care e un fruct galben?',
  legumaVerde: 'Care e o legumă verde?',
  legumaRosie: 'Care e o legumă roșie?',
  vesel: 'Care chip e vesel?',
  trist: 'Care chip e trist?',
  furios: 'Care chip e furios?',
  speriat: 'Care chip e speriat?',
  rotunda: 'Care formă e rotundă?',
  treiColturi: 'Care figură are 3 colțuri?',
  patruColturi: 'Care figură are 4 colțuri?',
  maiIncearca: 'Mai încearcă!',
  ceFrumos: 'Ce frumos!',
  felicitari: 'Felicitări!',
  laMultiAni: 'La mulți ani!', // 🎂 de ziua copilului (dacă părintele a pus-o)
};
/** Laudele, pentru efort (alese pe rând, ca să nu sune la fel). */
export const LAUDE = ['Bravo!', 'Foarte bine!', 'Perfect!', 'Corect!'];

/** Numerele: cifra (cum se spune pe cartonaș) și cuvântul (la numărat, atingând obiectele). */
export const NUMERE = ['unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece'];
export const CIFRE = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

/** Animalele. sunet: fișierul cu sunetul lor real; img: desenul din Muzeu (altfel emoji). */
export const ANIMALE = [
  { id: 'pisica', nume: 'pisica', emoji: '🐱', sunet: '/audio/sunete/animale/pisica.mp3' },
  { id: 'caine', nume: 'câinele', emoji: '🐶', sunet: '/audio/sunete/animale/caine.mp3' },
  { id: 'vaca', nume: 'vaca', emoji: '🐮', sunet: '/audio/sunete/animale/vaca.mp3' },
  { id: 'rata', nume: 'rața', emoji: '🦆', sunet: '/audio/sunete/animale/rata.mp3' },
  { id: 'zimbrul', nume: 'Zimbrul', emoji: '🦬', img: '/img/muzeu/animale/mic/zimbrul.webp', sunet: '/audio/sunete/muzeu/animale/zimbrul.mp3' },
  { id: 'ursul-brun', nume: 'Ursul brun', emoji: '🐻', img: '/img/muzeu/animale/mic/ursul-brun.webp', sunet: '/audio/sunete/muzeu/animale/ursul-brun.mp3' },
  { id: 'lupul', nume: 'Lupul', emoji: '🐺', img: '/img/muzeu/animale/mic/lupul.webp', sunet: '/audio/sunete/muzeu/animale/lupul.mp3' },
  { id: 'elefantul-african', nume: 'Elefantul african', emoji: '🐘', img: '/img/muzeu/animale/mic/elefantul-african.webp', sunet: '/audio/sunete/muzeu/animale/elefantul-african.mp3' },
  { id: 'pelicanul-comun', nume: 'Pelicanul comun', emoji: '🐦', img: '/img/muzeu/animale/mic/pelicanul-comun.webp', sunet: '/audio/sunete/muzeu/animale/pelicanul-comun.mp3' },
  { id: 'barza-alba', nume: 'Barza albă', emoji: '🪺', img: '/img/muzeu/animale/mic/barza-alba.webp', sunet: '/audio/sunete/muzeu/animale/barza-alba.mp3' },
  { id: 'pinguinul-imperial', nume: 'Pinguinul imperial', emoji: '🐧', img: '/img/muzeu/animale/mic/pinguinul-imperial.webp', sunet: '/audio/sunete/muzeu/animale/pinguinul-imperial.mp3' },
  { id: 'balena-albastra', nume: 'Balena albastră', emoji: '🐋', img: '/img/muzeu/animale/mic/balena-albastra.webp', sunet: '/audio/sunete/muzeu/animale/balena-albastra.mp3' },
  { id: 'albina-melifera', nume: 'Albina meliferă', emoji: '🐝', img: '/img/muzeu/animale/mic/albina-melifera.webp', sunet: '/audio/sunete/muzeu/animale/albina-melifera.mp3' },
  { id: 'cameleonul', nume: 'Cameleonul', emoji: '🦎', img: '/img/muzeu/animale/mic/cameleonul.webp', sunet: '/audio/sunete/muzeu/animale/cameleonul.mp3' },
  { id: 'caracatita', nume: 'Caracatița', emoji: '🐙', img: '/img/muzeu/animale/mic/caracatita.webp' },
  { id: 'calul', nume: 'calul', emoji: '🐴' },
  { id: 'oaia', nume: 'oaia', emoji: '🐑' },
  { id: 'porcul', nume: 'porcul', emoji: '🐷' },
  { id: 'gaina', nume: 'găina', emoji: '🐔' },
  { id: 'cocosul', nume: 'cocoșul', emoji: '🐓' },
  { id: 'capra', nume: 'capra', emoji: '🐐' },
  { id: 'iepurele', nume: 'iepurele', emoji: '🐰' },
  { id: 'vulpea', nume: 'vulpea', emoji: '🦊' },
  { id: 'ariciul', nume: 'ariciul', emoji: '🦔' },
  { id: 'veverita', nume: 'veverița', emoji: '🐿️' },
  { id: 'bufnita', nume: 'bufnița', emoji: '🦉' },
  { id: 'leul', nume: 'leul', emoji: '🦁' },
  { id: 'girafa', nume: 'girafa', emoji: '🦒' },
  { id: 'broasca', nume: 'broasca', emoji: '🐸' },
  { id: 'pestele', nume: 'peștele', emoji: '🐟' },
  { id: 'fluturele', nume: 'fluturele', emoji: '🦋' },
  { id: 'melcul', nume: 'melcul', emoji: '🐌' },
  { id: 'buburuza', nume: 'buburuza', emoji: '🐞' },
  { id: 'soarecele', nume: 'șoarecele', emoji: '🐭' },
];

/** Dinozaurii: desenul și sunetul închipuit din Muzeu (după rudele lor de azi, fără răgete). Numele nu are încă voce. */
export const DINOZAURI = ['triceratops', 'stegosaurus', 'brachiosaurus', 'diplodocus', 'ankylosaurus', 'parasaurolophus', 'iguanodon', 'maiasaura', 'pteranodon', 'archaeopteryx', 'protoceratops', 'edmontosaurus']
  .map((id) => ({ id })).map((sp) => ({ ...sp, img: `/img/muzeu/dinozauri/mic/${sp.id}.webp`, sunet: `/audio/sunete/dinozauri/${sp.id}.mp3` }));

export const FRUCTE = [
  { nume: 'mărul', emoji: '🍎', culoare: 'rosu' }, { nume: 'para', emoji: '🍐', culoare: 'verde' }, { nume: 'banana', emoji: '🍌', culoare: 'galben' },
  { nume: 'cireașa', emoji: '🍒', culoare: 'rosu' }, { nume: 'căpșuna', emoji: '🍓', culoare: 'rosu' }, { nume: 'lămâia', emoji: '🍋', culoare: 'galben' },
  { nume: 'portocala', emoji: '🍊', culoare: 'portocaliu' }, { nume: 'strugurii', emoji: '🍇', culoare: 'mov' },
];
export const LEGUME = [
  { nume: 'morcovul', emoji: '🥕', culoare: 'portocaliu' }, { nume: 'roșia', emoji: '🍅', culoare: 'rosu' }, { nume: 'castravetele', emoji: '🥒', culoare: 'verde' },
];
export const LUCRURI = [
  { nume: 'mingea', emoji: '⚽' }, { nume: 'mașina', emoji: '🚗' }, { nume: 'trenul', emoji: '🚂' }, { nume: 'avionul', emoji: '✈️' },
  { nume: 'vaporul', emoji: '🚢' }, { nume: 'bicicleta', emoji: '🚲' }, { nume: 'cartea', emoji: '📖' }, { nume: 'creionul', emoji: '✏️' },
  { nume: 'ursulețul', emoji: '🧸' }, { nume: 'casa', emoji: '🏠' }, { nume: 'floarea', emoji: '🌸' }, { nume: 'copacul', emoji: '🌳' },
  { nume: 'soarele', emoji: '☀️' }, { nume: 'luna', emoji: '🌙' }, { nume: 'steaua', emoji: '⭐' }, { nume: 'norul', emoji: '☁️' },
];
/** Chipurile (emoțiile): cheia din SPUNE și emoji-ul. */
export const CHIPURI = [
  { cheie: 'vesel', emoji: '😄' }, { cheie: 'trist', emoji: '😢' }, { cheie: 'furios', emoji: '😠' }, { cheie: 'speriat', emoji: '😨' },
];
/** Culorile pentru pictat: numele (înregistrat) și culoarea. */
export const CULORI = [
  { nume: 'roșu', c: '#e5383b' }, { nume: 'galben', c: '#ffcf0a' }, { nume: 'albastru', c: '#1f5fd1' }, { nume: 'verde', c: '#2f9e44' },
  { nume: 'portocaliu', c: '#fb8500' }, { nume: 'mov', c: '#7b2cbf' }, { nume: 'roz', c: '#f06292' }, { nume: 'maro', c: '#7f4a26' },
];
/** Formele (desenate în SVG): numele înregistrat și câte colțuri au. */
export const FORME = [
  { id: 'cerc', nume: 'cerc', colturi: 0 }, { id: 'triunghi', nume: 'triunghi', colturi: 3 }, { id: 'patrat', nume: 'pătrat', colturi: 4 },
];

/** Cât de grele sunt jocurile, după vârstă (cercetarea din docs/gradinita/C-acasa-3-6-ani.md, §2.7). */
export const PE_VARSTA = {
  3: { variante: 2, panaLa: 3, tipuri: ['maiMare', 'fruct', 'chip', 'numara'] },
  4: { variante: 3, panaLa: 5, tipuri: ['maiMare', 'fruct', 'chip', 'numara', 'rotunda', 'urmeaza', 'intrus'] },
  5: { variante: 3, panaLa: 10, tipuri: ['maiMare', 'celMaiMare', 'fruct', 'culoare', 'chip', 'numara', 'rotunda', 'colturi', 'urmeaza', 'intrus'] },
  6: { variante: 4, panaLa: 10, tipuri: ['celMaiMare', 'ceaMaiMica', 'culoare', 'chip', 'numara', 'colturi', 'urmeaza', 'intrus'] },
};
export const pentruVarsta = (v) => PE_VARSTA[v] || PE_VARSTA[5];

/** Toate textele pe care le poate spune Kooli în jocurile celor mici (pentru test). */
export function texteRostite() {
  return [
    ...Object.values(SPUNE), ...LAUDE, ...NUMERE, ...CIFRE,
    ...ANIMALE.map((a) => a.nume), ...FRUCTE.map((x) => x.nume), ...LEGUME.map((x) => x.nume), ...LUCRURI.map((x) => x.nume),
    ...CULORI.map((x) => x.nume), ...FORME.map((x) => x.nume),
  ];
}
