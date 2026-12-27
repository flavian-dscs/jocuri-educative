'use strict';
// 🎤 „Repetă după mine”: comparația îngăduitoare a pronunției (public/js/pronuntie.mjs) și setarea părintelui.
// Recunoașterea vocii e doar pe dispozitiv (repeta-microfon.mjs); aici verificăm logica pură. Rulare: npm test
process.env.DB_FILE = ':memory:';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const P = () => import('../public/js/pronuntie.mjs');

test('normalizare: fără accente, diacritice, punctuație; cifrele devin cuvinte', async () => {
  const { normalizeaza } = await P();
  assert.equal(normalizeaza('¿Cómo te llamas?', 'es-ES'), 'como te llamas');
  assert.equal(normalizeaza('¡Buenos días!', 'es'), 'buenos dias');
  assert.equal(normalizeaza('Größe', 'de-DE'), 'grosse');
  assert.equal(normalizeaza('Le cœur', 'fr'), 'le coeur');
  assert.equal(normalizeaza('perché? Così!', 'it-IT'), 'perche cosi');
  assert.equal(normalizeaza('niño', 'spaniola'), 'nino');
  assert.equal(normalizeaza('2', 'es-ES'), 'dos');
  assert.equal(normalizeaza('10', 'italiana'), 'dieci');
  assert.equal(normalizeaza('5', 'de-DE'), 'funf');
  assert.equal(normalizeaza('3', 'en-GB'), 'three');
});

test('articolele se elimină (unul singur, de la început)', async () => {
  const { faraArticol } = await P();
  assert.equal(faraArticol('el gato', 'es'), 'gato');
  assert.equal(faraArticol('los ojos', 'es'), 'ojos');
  assert.equal(faraArticol('la mano', 'es'), 'mano');
  assert.equal(faraArticol('l’uccello', 'it'), 'uccello');
  assert.equal(faraArticol('lo zaino', 'it'), 'zaino');
  assert.equal(faraArticol('gli occhi', 'it'), 'occhi');
  assert.equal(faraArticol('i capelli', 'it'), 'capelli');
  assert.equal(faraArticol('le chat', 'fr'), 'chat');
  assert.equal(faraArticol('l’oiseau', 'fr'), 'oiseau');
  assert.equal(faraArticol('die Katze', 'de'), 'katze');
  assert.equal(faraArticol('the apple', 'en'), 'apple');
  assert.equal(faraArticol('an egg', 'en'), 'egg');
  // un cuvânt singur nu-și pierde „articolul” (ex. „la” e o notă, „i” e un cuvânt)
  assert.equal(faraArticol('la', 'es'), 'la');
});

test('Levenshtein și asemănarea', async () => {
  const { distanta, asemanare } = await P();
  assert.equal(distanta('gato', 'gato'), 0);
  assert.equal(distanta('gato', 'pato'), 1);
  assert.equal(distanta('kitten', 'sitting'), 3);
  assert.equal(distanta('appel', 'apple'), 1); // două litere inversate
  assert.equal(distanta('', 'abc'), 3);
  assert.equal(asemanare('El gato', 'el gato', 'es'), 1);
  assert.equal(asemanare('gato', 'el gato', 'es'), 1);
  assert.ok(asemanare('gatto', 'el gato', 'es') >= 0.75);
  assert.ok(asemanare('perro', 'el gato', 'es') < 0.45);
});

test('verifica: îngăduitor, pe fiecare limbă', async () => {
  const { verifica } = await P();
  const e = (auzit, tinta, lang) => verifica(auzit, tinta, lang).rezultat;
  // spaniolă
  assert.equal(e('el gato', 'el gato', 'es-ES'), 'bine');
  assert.equal(e(['gato'], 'el gato', 'es-ES'), 'bine');
  assert.equal(e('buenos dias', '¡Buenos días!', 'es-ES'), 'bine');
  assert.equal(e('que tal', '¿Qué tal?', 'es-ES'), 'bine');
  assert.equal(e('2', 'dos', 'es-ES'), 'bine');
  assert.equal(e('pinguino', 'el pingüino', 'es-ES'), 'bine');
  assert.equal(e('el perro', 'el gato', 'es-ES'), 'nu');
  // italiană
  assert.equal(e('il gatto', 'il gatto', 'it-IT'), 'bine');
  assert.equal(e('uccello', 'l’uccello', 'it-IT'), 'bine');
  assert.equal(e('buongiorno', 'Buongiorno!', 'it-IT'), 'bine');
  assert.equal(e('perche', 'perché', 'it-IT'), 'bine');
  assert.equal(e('gato', 'il gatto', 'it-IT'), 'bine'); // o literă lipsă: tot bine
  assert.equal(e('cane', 'il gatto', 'it-IT'), 'nu');
  // franceză
  assert.equal(e('le chat', 'le chat', 'fr-FR'), 'bine');
  assert.equal(e('bonjour', 'Bonjour !', 'fr-FR'), 'bine');
  assert.equal(e('oiseau', 'l’oiseau', 'fr-FR'), 'bine');
  // germană
  assert.equal(e('die katze', 'die Katze', 'de-DE'), 'bine');
  assert.equal(e('schmetterling', 'der Schmetterling', 'de-DE'), 'bine');
  assert.equal(e('fuss', 'der Fuß', 'de-DE'), 'bine');
  // engleză
  assert.equal(e('apple', 'the apple', 'en-GB'), 'bine');
  assert.equal(e('appel', 'apple', 'en-GB'), 'bine');
  // aproape: jumătate din litere bune
  assert.equal(e('mariposo', 'la mariposa', 'es-ES'), 'bine');
  assert.equal(e('mapa', 'la mariposa', 'es-ES'), 'aproape');
  // cuvântul spus de două ori sau cu altceva înainte
  assert.equal(e('gato gato', 'el gato', 'es-ES'), 'bine');
  assert.equal(e(['banana', 'es el plátano'], 'el plátano', 'es-ES'), 'bine');
  // nimic auzit
  assert.equal(e([], 'el gato', 'es-ES'), 'liniste');
  assert.equal(e(['  '], 'el gato', 'es-ES'), 'liniste');
});

test('mesajele: cel mult 3 încercări, apoi mergem mai departe', async () => {
  const { mesaj, MAX_INCERCARI } = await P();
  assert.equal(MAX_INCERCARI, 3);
  assert.match(mesaj('bine', 1), /Bravo/);
  assert.match(mesaj('aproape', 1), /Aproape/);
  assert.match(mesaj('nu', 3), /mai departe/);
  assert.match(mesaj('aproape', 3), /mai departe/);
});

test('cuvântul de repetat dintr-o întrebare de vocabular', async () => {
  const { cuvantDeRepetat: c } = await P();
  const ex = (subject, prompt, choices, correctIndex = 0) => ({ subject, prompt, choices, correctIndex });
  assert.equal(c(ex('spaniola', 'Cum se spune în spaniolă „pisică”?', ['el gato', 'el perro', 'el pez'])), 'el gato');
  assert.equal(c(ex('spaniola', 'Ce înseamnă „el gato”?', ['pisică', 'câine', 'pește'])), 'el gato');
  assert.equal(c(ex('italiana', 'Ce înseamnă „il lupo”?', ['lup', 'urs', 'cal'])), 'il lupo'); // răspunsuri fără diacritice
  assert.equal(c(ex('italiana', 'Che cos’è? (Ce este?)', ['il cane', 'il gatto'])), 'il cane');
  assert.equal(c(ex('spaniola', 'Ce articol are cuvântul „gato” (pisică)?', ['el', 'la'])), 'el gato');
  assert.equal(c(ex('spaniola', 'Ce număr este „diez”?', ['10', '7', '4'])), 'diez');
  assert.equal(c(ex('franceza', 'Ce spui când pleci?', ['Au revoir !', 'Merci !'])), 'Au revoir !');
  assert.equal(c(ex('germana', 'Ce culoare are banana?', ['gelb', 'blau'])), 'gelb');
  assert.equal(c(ex('spaniola', 'dos + tres = ?', ['cinco', 'seis'])), 'cinco');
  assert.equal(c(ex('spaniola', 'Care este scrierea corectă pentru „ghiozdan”?', ['la mochila', 'la mochla'])), 'la mochila');
  assert.equal(c(ex('franceza', 'Cineva îți spune „mulțumesc”. Ce răspunzi?', ['De rien !', 'Non !'])), 'De rien !');
  assert.equal(c(ex('italiana', 'Cum răspunzi la „Ce mai faci?”', ['Molto bene, grazie!', 'No!'])), 'Molto bene, grazie!');
  // engleza din programă: enunțul are propoziția în engleză, răspunsul e în română (uneori fără diacritice)
  assert.equal(c(ex('engleza', 'Ana arată spre fratele ei: „This is my brother.” Ce înseamnă „brother”?', ['frate', 'soră'])), 'brother');
  assert.equal(c(ex('engleza', 'Câți ani are Tom? „He is five.”', ['5 ani', '9 ani'])), 'He is five.');
  assert.equal(c(ex('engleza', '„What’s your hobby?” înseamnă…', ['Care e pasiunea ta?', 'Unde e mingea?'])), 'What’s your hobby?');
  assert.equal(c(ex('engleza', 'Completează: „I … tennis on Saturdays.”', ['play', 'go'])), null);
  // nu: litera lipsă, Da/Nu, perechi, alte materii
  assert.equal(c(ex('spaniola', 'Ce literă lipsește? el ga_o („pisică”)', ['t', 'r'])), null);
  assert.equal(c(ex('spaniola', 'Cum se spune „pisică” — „el gato”. Este corect?', ['Da', 'Nu'])), null);
  assert.equal(c({ ...ex('spaniola', 'Potrivește', ['x']), potrivire: { enunt: 'x', perechi: [] } }), null);
  assert.equal(c(ex('romana', 'Cum se spune „pisică”?', ['pisică'])), null);
});

test('limbile recunoașterii: aceleași materii ca limbile străine din jocuri', async () => {
  const { LIMBI, LIMBA_VOCE, cod } = await P();
  assert.deepEqual(Object.keys(LIMBI).sort(), ['engleza', 'franceza', 'germana', 'italiana', 'spaniola']);
  assert.equal(LIMBA_VOCE.spaniola, 'es-ES');
  assert.equal(LIMBA_VOCE.italiana, 'it-IT');
  assert.equal(cod('spaniola'), 'es');
  assert.equal(cod('it-IT'), 'it');
});

test('siguranța: recunoașterea vocii se face doar pe dispozitiv, nimic nu pleacă la server', () => {
  const src = fs.readFileSync(path.join(__dirname, '../public/js/repeta-microfon.mjs'), 'utf8');
  assert.match(src, /processLocally = true/);
  assert.match(src, /ondevice-only/);
  assert.match(src, /processLocally: true/);
  // nimic despre trimiterea sau păstrarea sunetului
  assert.doesNotMatch(src, /fetch\(|XMLHttpRequest|sendBeacon|MediaRecorder|getUserMedia|indexedDB|WebSocket/);
  // localStorage: doar cele două semne ale verificării („a căzut fila la verificare?”), nimic din vocea copilului
  const folosiri = src.match(/localStorage\.\w+\([^)]*\)/g) || [];
  assert.deepEqual(folosiri.map((f) => f.replace(/\(.*$/, '')).sort(), ['localStorage.getItem', 'localStorage.removeItem', 'localStorage.setItem']);
  assert.match(src, /const SEMN = 'je:microfon-verificare';/);
  assert.match(src, /const PICAT = 'je:microfon-picat';/);
  assert.doesNotMatch(src, /scrieCheie\((?!SEMN|PICAT)/);
  const P2 = fs.readFileSync(path.join(__dirname, '../public/js/pronuntie.mjs'), 'utf8');
  assert.doesNotMatch(P2, /document\.|window\.|fetch\(/);
});

test('recunoașterea fără „pe dispozitiv” nu pornește', async () => {
  const { felLocal } = await import('../public/js/repeta-microfon.mjs');
  function Online() {}
  Online.prototype.lang = '';
  assert.equal(felLocal(Online), null); // doar recunoaștere online: nu o folosim
  function Local() {}
  Local.prototype.processLocally = false;
  Local.available = async () => 'available';
  assert.equal(felLocal(Local), 'nou');
  assert.equal(felLocal(null), null);
});

test('setarea părintelui „Repetarea la microfon”: pornită implicit, se poate opri', () => {
  const { db, run } = require('../server/db');
  const SC = require('../server/setari-copil');
  assert.equal(SC.alese(987654).microfon, 1);
  assert.equal(SC.pentru(987654, 2).microfon, true);
  db.exec('PRAGMA foreign_keys = OFF');
  try {
    assert.equal(SC.salveaza(987654, { microfon: 0 }).microfon, 0);
    assert.equal(SC.pentru(987654, 2).microfon, false);
    assert.equal(SC.salveaza(987654, { microfon: true }).microfon, 1);
    run('DELETE FROM setari_copil WHERE student_id = ?', 987654);
  } finally {
    db.exec('PRAGMA foreign_keys = ON');
  }
});
