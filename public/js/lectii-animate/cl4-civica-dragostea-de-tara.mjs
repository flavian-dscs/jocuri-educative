// Educație civică, clasa a IV-a: Apartenența națională – dragostea față de țară (patriotismul). Ce înseamnă să-ți
// iubești țara: o cunoști, o respecți, o faci mai bună; dragostea de țară se vede în faptele de zi cu zi (învăț, vorbesc
// corect limba română, păstrez natura curată, respect legile și însemnele, ajut oamenii); patriotul nu disprețuiește alte
// popoare; dragostea de țară și de departe, pentru copiii care locuiesc în altă țară. Profesor: Bali.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-dragostea-de-tara', titlu: 'Dragostea față de țară', icon: '💙', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-dragostea-de-tara'] };
export const CAPITOLE = ['Pornim', 'Ce este patriotismul', 'Iubim țara prin fapte', 'Iubim țara, respectăm alte țări', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const TREI = [ob('t1', '📚', 'o cunosc', 130, 130, 90), ob('t2', '🤝', 'o respect', 312, 130, 90), ob('t3', '🌱', 'o fac mai bună', 494, 130, 90),
  et('t4', 'Patriotismul: dragostea față de țară', 312, 280, '#fde68a', 22)];
const FAPTE = [ob('f1', '✏️', 'învăț bine', 110, 110, 70), ob('f2', '🗣️', 'vorbesc corect', 250, 110, 70), ob('f3', '🌳', 'păstrez natura', 390, 110, 70), ob('f4', '🚦', 'respect legile', 530, 110, 70),
  ob('f5', '🤲', 'ajut oamenii', 200, 250, 70), ob('f6', '🏆', 'fac lucruri bune', 424, 250, 70)];
const VORBE = [{ ...et('v1', 'Îmi iubesc țara! (și arunc gunoiul pe jos)', 312, 110, '#fecaca', 20), tai: true }, et('v2', 'Îmi iubesc țara: o păstrez curată.', 312, 240, '#bbf7d0', 22)];
const LUME = [ob('l1', '🇷🇴', 'eu îmi iubesc țara', 170, 140, 100), ob('l2', '🌍', 'și alții pe a lor', 454, 140, 100),
  et('l3', 'Respectăm toate popoarele.', 312, 290, '#bbf7d0', 22)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi vorbim despre dragostea față de țară. Ea se numește patriotism, iar omul care își iubește țara se numește patriot.', s: { obiecte: [ob('in', '💙', '', 312, 160, 150)] } },
  { c: 'C', poza: 'gandeste', t: 'Dragostea de țară înseamnă să fluturi steagul la serbare?' },

  // Ce este patriotismul
  { cap: 1, c: 'B', poza: 'arata', t: 'Și asta, la sărbători. Dar dragostea de țară se vede mai ales în fapte, în fiecare zi. Patriotul își cunoaște țara, o respectă și încearcă s-o facă mai bună.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Să-ți cunoști țara înseamnă să afli despre istoria ei, despre locurile ei frumoase, despre oamenii care au făcut lucruri importante. Nu poți iubi cu adevărat ce nu cunoști.', s: { obiecte: cu(TREI, 't1', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește dragostea față de țară?', var: ['patriotism', 'egoism', 'modestie'], corect: 'patriotism', bine: 'Corect! Iar omul care își iubește țara este un patriot.', rau: 'Egoismul și modestia sunt altceva. Dragostea față de țară se numește patriotism.' } },

  // Iubim țara prin fapte
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum arată un copil dragostea de țară? Învață bine, vorbește și scrie corect limba română, păstrează natura curată, respectă legile, ajută oamenii din jur.', s: { obiecte: FAPTE } },
  { c: 'B', poza: 'arata', t: 'Uneori, oamenii fac lucruri atât de bune, încât toată lumea află de țara lor: un sportiv care câștigă o medalie, un om de știință care descoperă ceva nou, un artist care face o operă frumoasă.', s: { obiecte: cu(FAPTE, 'f6', { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă arată dragoste față de țară?', var: ['strâng gunoaiele din parc cu clasa', 'scriu pe monumente', 'rup florile din parc'], corect: 'strâng gunoaiele din parc cu clasa', bine: 'Bravo! Faci țara mai frumoasă pentru toți. Asta e patriotism adevărat.', rau: 'Să scrii pe monumente sau să rupi florile strică locurile țării. Le îngrijim, de exemplu strângând gunoaiele.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar un copil spunea că-și iubește țara și apoi a aruncat punga de chipsuri pe jos.' },
  { c: 'B', poza: 'arata', t: 'Asta e o capcană. Vorbele frumoase nu ajung. Dragostea de țară se vede în ce faci, nu doar în ce spui.', s: { obiecte: VORBE } },
  { c: 'B', q: { text: 'Cine arată mai bine dragoste față de țară?', var: ['cel care îngrijește locurile țării', 'cel care doar spune că o iubește', 'cel care se laudă cel mai tare'], corect: 'cel care îngrijește locurile țării', bine: 'Corect! Faptele spun mai mult decât vorbele.', rau: 'Vorbele și lăudăroșenia nu ajung. Dragostea de țară se vede în fapte.' }, s: { obiecte: VORBE } },

  // Iubim țara, respectăm alte țări
  { cap: 3, c: 'B', poza: 'arata', t: 'Un lucru important: patriotul își iubește țara, dar nu crede că alte țări sau alte popoare sunt mai rele. Copiii din alte țări își iubesc și ei țara, la fel cum o iubești tu pe a ta.', s: { obiecte: LUME } },
  { c: 'B', q: { text: 'Un coleg spune că oamenii din altă țară sunt mai răi decât noi. Are dreptate?', var: ['nu, toate popoarele merită respect', 'da, noi suntem cei mai buni'], corect: 'nu, toate popoarele merită respect', bine: 'Bravo! Iubim țara noastră și respectăm toate popoarele.', rau: 'Dragostea de țară nu înseamnă să-i crezi pe alții mai răi. Toate popoarele merită respect.' } },
  { c: 'B', poza: 'arata', t: 'Dragostea de țară se poate simți și de departe. Copiii care locuiesc cu familia în altă țară își pot iubi țara vorbind româna, cântând cântecele ei și povestind altora despre ea. Și pot ține și la țara care i-a primit.' },
  { c: 'B', q: { text: 'Ioana locuiește în Franța. Cum își poate arăta dragostea față de România?', var: ['vorbește româna și le povestește colegilor despre ea', 'nu poate, e prea departe', 'trebuie să se mute imediat înapoi'], corect: 'vorbește româna și le povestește colegilor despre ea', bine: 'Corect! Dragostea de țară nu depinde de distanță.', rau: 'Dragostea de țară se poate arăta și de departe: vorbind româna și povestind altora despre ea.' } },
  { c: 'C', poza: 'bucuros', t: 'Atunci îmi pot arăta și eu, de acum, dragostea de țară: învăț, am grijă de natură și ajut pe cine are nevoie!' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce înseamnă dragostea față de țară.', s: { obiecte: [], card: { titlu: '⭐ Dragostea față de țară', randuri: ['Patriotismul: dragostea față de țară. Patriotul: cel care o iubește.', 'Îmi cunosc țara, o respect și încerc s-o fac mai bună.', 'Dragostea de țară se vede în fapte, nu doar în vorbe.', 'Iubesc țara mea și respect toate popoarele.', 'Îmi pot iubi țara și de departe.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Patriotismul este dragostea față de țară. Se vede în fapte, în fiecare zi.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Omul care își iubește țara se numește...', null, 'patriot', ['turist', 'egoist']),
    e('Dragostea de țară se vede mai ales...', null, 'în fapte', ['doar în vorbe', 'doar la televizor']),
    e('Care faptă arată patriotism?', null, 'păstrez natura curată', ['arunc gunoaie', 'stric băncile din parc']),
    e('Un patriot crede că alte popoare...', null, 'merită respect', ['sunt mai rele', 'nu contează'], 'Iubim țara noastră și respectăm toate popoarele.'),
    e('Un copil care locuiește în altă țară își poate iubi țara?', null, 'da, și de departe', ['nu, niciodată'], 'Dragostea de țară nu depinde de distanță.'),
    e('Ce înseamnă să-ți cunoști țara?', null, 'să-i afli istoria și locurile', ['să știi doar numele ei', 'să nu citești nimic'], 'Nu poți iubi cu adevărat ce nu cunoști.'),
  ];
}
