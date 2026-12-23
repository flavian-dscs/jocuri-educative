// Ora de fotbal (opțional), clasa I: Corpul meu – înălțimea și greutatea (indicii morfologici proprii, raportul
// potrivit vârstei și genului) și regulile care ne feresc de pericole la ora de fotbal. Profesor: Iepu.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'opt1-fotbal-corpul-meu', titlu: 'Corpul meu și regulile care ne feresc de pericole', icon: '📏', clasa: 1, materie: 'ora-de-fotbal', mascota: 'iepu', catalog: null, joc: '/games/quiz-arena/', programa: ['1-ora-de-fotbal-corpul-meu'] };
export const CAPITOLE = ['Pornim', 'Cât de înalt sunt', 'Cât cântăresc', 'Reguli de siguranță', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y, m = 70) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = rand([['inalt', '📏', 'înălțimea'], ['greu', '⚖️', 'greutatea'], ['minge', '⚽', 'fotbal în siguranță']], 170, { m: 90 });
const INALTIME = [
  ob('metru', '📏', '', 220, 190, 170),
  ob('copil', '🧒', 'stau drept, lipit de perete', 340, 210, 120),
  et('cm', 'înălțimea → în centimetri', 312, 350, '#bfdbfe', 21),
];
const GREUTATE = [
  ob('cantar', '⚖️', 'cântarul', 220, 180, 120),
  ob('copil', '🧒', '', 420, 180, 110),
  et('kg', 'greutatea → în kilograme', 312, 330, '#bbf7d0', 21),
];
const CRESTEM = rand([['mar', '🍎', 'mâncare sănătoasă'], ['somn', '😴', 'somn'], ['joc', '⚽', 'mișcare']], 170, { m: 80 });
const DIFERITI = rand([['c1', '🧒', ''], ['c2', '👧', ''], ['c3', '👦', ''], ['c4', '🧒🏽', '']], 170, { m: 80 });
const REGULI = [
  ob('incalzire', '🤸', 'ne încălzim', 104, 140, 70),
  ob('siret', '👟', 'șireturi legate', 248, 140, 70),
  ob('aparatori', '🦵', 'apărători de tibie', 392, 140, 70),
  ob('bijuterii', '⌚', 'fără ceas și brățări', 536, 140, 70),
  ob('fluier', '📣', 'ascultăm profesorul', 160, 300, 70),
  ob('poarta', '🥅', 'nu ne agățăm de poartă', 330, 300, 70),
  ob('apa', '💧', 'bem apă', 500, 300, 70),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cum e corpul tău de mic fotbalist. Apoi învățăm regulile care ne feresc de pericole.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Corpul tău crește în fiecare an. Îl putem măsura. Măsurăm cât de înalt ești și cât cântărești.' },

  // Cât de înalt sunt
  { cap: 1, c: 'B', poza: 'arata', t: 'Înălțimea ne spune cât de înalți suntem. O măsurăm cu un metru lipit de perete. Stăm drepți, desculți, cu spatele și călcâiele lipite de perete.', s: { obiecte: INALTIME } },
  { c: 'B', poza: 'arata', t: 'Înălțimea se scrie în centimetri. Mulți copii de 7 ani au în jur de 120 de centimetri. Unii sunt mai înalți, alții mai scunzi. Este normal.', s: { obiecte: cu(INALTIME, 'cm', { lumina: true }) } },
  { c: 'B', q: { text: 'Cu ce măsurăm înălțimea?', var: ['cu metrul', 'cu cântarul', 'cu ceasul'], corect: 'cu metrul', bine: 'Corect! Metrul ne arată câți centimetri avem.', rau: 'Înălțimea o măsurăm cu metrul, lipiți de perete.' } },
  { c: 'C', poza: 'gandeste', t: 'Eu am crescut de anul trecut! Pantalonii mi-au rămas mici.' },
  { c: 'B', poza: 'bucuros', t: 'Așa e! Copiii cresc mereu. Fiecare crește în ritmul lui.' },

  // Cât cântăresc
  { cap: 2, c: 'B', poza: 'arata', t: 'Greutatea ne spune cât cântărim. O măsurăm pe cântar, în kilograme. Fiecare copil are greutatea lui, iar medicul ne spune dacă creștem sănătos.', s: { obiecte: GREUTATE } },
  { c: 'B', q: { text: 'Cu ce măsurăm greutatea?', var: ['cu cântarul', 'cu metrul', 'cu rigla'], corect: 'cu cântarul', bine: 'Bravo! Pe cântar aflăm câte kilograme avem.', rau: 'Greutatea o măsurăm pe cântar, în kilograme.' } },
  { c: 'B', poza: 'arata', t: 'Înălțimea și greutatea merg împreună. Un copil mai înalt cântărește, de obicei, ceva mai mult. Medicul știe ce se potrivește pentru vârsta ta, la băieți și la fete.', s: { obiecte: [...GREUTATE, et('imp', 'înălțimea și greutatea merg împreună', 312, 50, '#fde68a', 20)] } },
  { c: 'B', q: { text: 'Cine îți spune dacă înălțimea și greutatea ta se potrivesc?', var: ['medicul', 'colegul de bancă', 'antrenorul altei echipe'], corect: 'medicul', bine: 'Corect! Medicul compară cu ce e potrivit pentru vârsta ta.', rau: 'Medicul știe dacă înălțimea și greutatea se potrivesc pentru vârsta ta.' } },
  { c: 'B', poza: 'arata', t: 'Mâncarea sănătoasă, somnul și mișcarea te ajută să crești frumos. Fotbalul este o mișcare foarte bună!', s: { obiecte: CRESTEM } },
  { c: 'B', poza: 'arata', t: 'Corpurile noastre sunt diferite. Nu râdem de nimeni pentru înălțime sau pentru greutate. Toți putem juca fotbal.', s: { obiecte: DIFERITI } },

  // Reguli de siguranță
  { cap: 3, c: 'B', poza: 'arata', t: 'La fotbal avem reguli. Ele ne feresc de pericole. Dacă nu le respectăm, ne putem lovi.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Ne încălzim înainte de joc. Legăm bine șireturile. Purtăm apărători pentru tibie. Lăsăm ceasul și brățările în vestiar.', s: { obiecte: cu(REGULI, ['incalzire', 'siret', 'aparatori', 'bijuterii'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai șiretul dezlegat. Ce faci?', var: ['mă opresc și îl leg', 'joc mai departe', 'alerg mai repede'], corect: 'mă opresc și îl leg', bine: 'Corect! Un șiret dezlegat te poate face să cazi.', rau: 'Cu șiretul dezlegat ne putem împiedica. Ne oprim și îl legăm.' } },
  { c: 'B', poza: 'arata', t: 'Ascultăm fluierul profesorului. Nu împingem. Nu ne agățăm de poartă, pentru că se poate răsturna. Bem apă în pauze.', s: { obiecte: cu(REGULI, ['fluier', 'poarta', 'apa'], { lumina: true }) } },
  { c: 'B', q: { text: 'Te doare piciorul la ora de fotbal. Ce faci?', var: ['anunț profesorul', 'nu spun nimic', 'alerg și mai tare'], corect: 'anunț profesorul', bine: 'Bravo! Profesorul te ajută imediat.', rau: 'Când ne doare ceva, ne oprim și anunțăm profesorul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai aflat despre corpul tău și despre siguranță.', s: { obiecte: [], card: { titlu: '⭐ Corpul meu și siguranța', randuri: ['Înălțimea: cu metrul, în centimetri', 'Greutatea: pe cântar, în kilograme', 'Fiecare copil crește în ritmul lui', 'Ne încălzim, legăm șireturile, purtăm apărători', 'Ne doare ceva? Anunțăm profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Înălțimea o măsurăm cu metrul, în centimetri; greutatea, pe cântar, în kilograme. La fotbal ne încălzim, legăm șireturile, purtăm apărători și anunțăm profesorul când ne doare ceva.' });
  return [
    e('📏 Înălțimea se măsoară în...', 'Înălțimea se măsoară în...', 'centimetri', ['kilograme', 'litri']),
    e('⚖️ Greutatea se măsoară în...', 'Greutatea se măsoară în...', 'kilograme', ['centimetri', 'minute']),
    e('La măsurarea înălțimii stăm...', null, 'drepți, lipiți de perete', ['pe vârfuri', 'aplecați']),
    e('Înainte de joc, noi...', null, 'ne încălzim', ['mâncăm mult', 'dormim']),
    e('🥅 De poartă nu ne agățăm, pentru că...', 'De ce nu ne agățăm de poartă?', 'se poate răsturna', ['e prea frumoasă', 'e a portarului']),
    e('Un coleg e mai scund. Ce facem?', null, 'nu râdem de el', ['râdem de el', 'nu jucăm cu el']),
  ];
}
