// 🧩 Integrame: desenele-ghicitoare (pictogramele emoji pe care aplicația le folosește peste tot), pentru copiii care încă
// nu citesc. La grădiniță, integramele se fac doar din cuvintele care au desen; la clasa pregătitoare, desenul stă lângă
// ghicitoarea scrisă, acolo unde există. Un desen e pus doar dacă arată limpede cuvântul (nu și la cuvinte ca „mare”,
// „prieten” sau „grădină”), iar un desen nu e folosit la două cuvinte din aceeași clasă care s-ar putea încurca.
export const POZE = {
  // 🏠 lumea din jur
  CASĂ: '🏠', MAMĂ: '👩', TATĂ: '👨', BUNICA: '👵', FRATE: '👦', SORĂ: '👧', SOARE: '☀️', LUNĂ: '🌙', STEA: '⭐', NOR: '☁️',
  PLOAIE: '🌧️', ZĂPADĂ: '❄️', VÂNT: '🌬️', APĂ: '💧', PÂINE: '🍞', LAPTE: '🥛', MĂR: '🍎', PARĂ: '🍐', CIREAȘĂ: '🍒',
  ROȘIE: '🍅', MORCOV: '🥕', CARTOF: '🥔', MINGE: '⚽', TREN: '🚂', MAȘINĂ: '🚗', AVION: '✈️', BARCĂ: '⛵', PAT: '🛏️',
  SCAUN: '🪑', UȘĂ: '🚪', GEAM: '🪟', LINGURĂ: '🥄', CANĂ: '☕', FLOARE: '🌸', COPAC: '🌳', FRUNZĂ: '🍃', IARBĂ: '🌱',
  ȘCOALĂ: '🏫', CARTE: '📖', CREION: '✏️', OCHI: '👁️', NAS: '👃', GURĂ: '👄', URECHE: '👂', MÂNĂ: '✋', PICIOR: '🦵',
  DINTE: '🦷', SĂPUN: '🧼', PANTOF: '👞', NOAPTE: '🌃', VARĂ: '🏖️', IARNĂ: '⛄', TOAMNĂ: '🍂', PRIMĂVARĂ: '🌷', TORT: '🎂',
  SANIE: '🛷', OU: '🥚', ZI: '🌞',
  // 🐾 animale
  PISICĂ: '🐱', CÂINE: '🐶', VACĂ: '🐮', OAIE: '🐑', CAPRĂ: '🐐', PORC: '🐷', CAL: '🐴', GĂINĂ: '🐔', COCOȘ: '🐓', RAȚĂ: '🦆',
  CURCAN: '🦃', IEPURE: '🐰', ȘOARECE: '🐭', ARICI: '🦔', VULPE: '🦊', LUP: '🐺', URS: '🐻', VEVERIȚĂ: '🐿️', CERB: '🦌',
  ELEFANT: '🐘', GIRAFĂ: '🦒', LEU: '🦁', TIGRU: '🐯', ZEBRĂ: '🦓', MAIMUȚĂ: '🐵', HIPOPOTAM: '🦛', CĂMILĂ: '🐫',
  PINGUIN: '🐧', PEȘTE: '🐟', BROASCĂ: '🐸', FLUTURE: '🦋', ALBINĂ: '🐝', FURNICĂ: '🐜', MELC: '🐌', GĂRGĂRIȚĂ: '🐞',
  RÂMĂ: '🪱', BUFNIȚĂ: '🦉', VULTUR: '🦅', PORUMBEL: '🕊️', PAPAGAL: '🦜', LEBĂDĂ: '🦢', DELFIN: '🐬', BALENĂ: '🐳',
  CANGUR: '🦘', PANDA: '🐼', ȚESTOASĂ: '🐢', FOCĂ: '🦭', CASTOR: '🦫', GREIER: '🦗', VRABIE: '🐦', RAC: '🦞',
  // 🎨 culori și forme
  ROȘU: '🟥', GALBEN: '🟨', ALBASTRU: '🟦', VERDE: '🟩', ALB: '⬜', NEGRU: '⬛', MARO: '🟫', MOV: '🟪', CERC: '⭕',
  PĂTRAT: '🔲', TRIUNGHI: '🔺', ROMB: '🔷', INIMĂ: '❤️', CUB: '🧊', CURCUBEU: '🌈', PENSULĂ: '🖌️', HÂRTIE: '📄',
  FOARFECĂ: '✂️', ZAR: '🎲', LĂMÂIE: '🍋', CĂPȘUNĂ: '🍓', PORTOCALĂ: '🍊', BANANĂ: '🍌', ZMEU: '🪁', RIGLĂ: '📏',
  FARFURIE: '🍽️', SUS: '⬆️', JOS: '⬇️',
  // ✏️ clasa pregătitoare
  BALON: '🎈', BRAD: '🎄', CEAS: '⏰', CIZME: '👢', FOC: '🔥', GHEAȚĂ: '🧊', INEL: '💍', ÎNGHEȚATĂ: '🍦', LALEA: '🌷',
  LAMPĂ: '💡', MIERE: '🍯', NUCĂ: '🌰', ROCHIE: '👗', ȘOSETĂ: '🧦', TOBĂ: '🥁', UMBRELĂ: '☂️', ZÂNĂ: '🧚', REGE: '👑',
  GHIOZDAN: '🎒', CAIET: '📓', ALUNĂ: '🥜',
  UNU: '1️⃣', DOI: '2️⃣', TREI: '3️⃣', PATRU: '4️⃣', CINCI: '5️⃣', ȘASE: '6️⃣', ȘAPTE: '7️⃣', OPT: '8️⃣', NOUĂ: '9️⃣',
  ZECE: '🔟', ZERO: '0️⃣', PLUS: '➕', MINUS: '➖', DEGET: '☝️', FULGER: '⚡', CEAȚĂ: '🌫️', BEC: '💡', BATERIE: '🔋',
  PRIZĂ: '🔌', MONEDĂ: '🪙', BANCNOTĂ: '💵', PĂMÂNT: '🌍', PENE: '🪶', NINSOARE: '🌨️',
  BUCURIE: '😄', TRISTEȚE: '😢', FRICĂ: '😨', FURIE: '😠', SURPRIZĂ: '😮', ZÂMBET: '😊', PERIUȚĂ: '🪥', BAIE: '🛁',
  DUȘ: '🚿', SOMN: '😴', FULAR: '🧣', MĂNUȘI: '🧤', GEACĂ: '🧥', FRUCTE: '🍇', LEGUME: '🥦', DANS: '💃', FOTBAL: '⚽',
  ÎNOT: '🏊', LECTURĂ: '📚', IUBIRE: '❤️',
  AȚĂ: '🧵', LÂNĂ: '🧶', MASCĂ: '🎭', COROANĂ: '👑', POZĂ: '📷', FILM: '🎬', PLIC: '✉️', TABLOU: '🖼️', COȘ: '🧺',
  CHITARĂ: '🎸', PIAN: '🎹', VIOARĂ: '🎻', CLOPOȚEL: '🔔', PALME: '🙌', CÂNTEC: '🎤', NOTĂ: '🎵', LINIȘTE: '🤫', TARE: '📢',
};

/** Desenul unui cuvânt (sau null). */
export const poza = (c) => POZE[c] || null;
