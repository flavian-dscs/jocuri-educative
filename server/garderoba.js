'use strict';
// Garderoba copilului: obiecte pentru avatar, cumpărate cu bănuții câștigați din lecții.
// Ținuta aleasă se vede peste tot: pe drum, la prieteni, în ligă și la concurs.
// sloturi: piele, par, tricou (culori), cap, fata, spate, efect. Obiectele cu pret 0 sunt ale tuturor.
const { one, all, run } = require('./db');
const { HttpError } = require('./auth');

// [id, slot, nume, pret, extra]  extra: { nivel, premium }
const LISTA = [
  ['piele-1', 'piele', 'Ten deschis', 0],
  ['piele-2', 'piele', 'Ten măsliniu', 0],
  ['piele-3', 'piele', 'Ten bronzat', 0],
  ['piele-4', 'piele', 'Ten închis', 0],

  ['par-saten', 'par', 'Păr șaten', 0],
  ['par-negru', 'par', 'Păr negru', 0],
  ['par-blond', 'par', 'Păr blond', 0],
  ['par-roscat', 'par', 'Păr roșcat', 0],
  ['par-albastru', 'par', 'Păr albastru', 15],
  ['par-roz', 'par', 'Păr roz', 15],
  ['par-verde', 'par', 'Păr verde', 15],
  ['par-curcubeu', 'par', 'Păr curcubeu', 40, { premium: true }],

  ['tricou-rosu', 'tricou', 'Tricou roșu', 5],
  ['tricou-portocaliu', 'tricou', 'Tricou portocaliu', 5],
  ['tricou-galben', 'tricou', 'Tricou galben', 5],
  ['tricou-verde', 'tricou', 'Tricou verde', 5],
  ['tricou-turcoaz', 'tricou', 'Tricou turcoaz', 8],
  ['tricou-mov', 'tricou', 'Tricou mov', 8],
  ['tricou-negru', 'tricou', 'Tricou negru', 10],
  ['tricou-auriu', 'tricou', 'Tricou auriu', 50, { nivel: 10 }],

  ['sapca', 'cap', 'Șapcă sport', 15],
  ['caciula', 'cap', 'Căciulă cu moț', 15],
  ['flori', 'cap', 'Coroniță de flori', 20],
  ['urechi-pisica', 'cap', 'Urechi de pisică', 25],
  ['casti', 'cap', 'Căști de gamer', 30],
  ['palarie-pirat', 'cap', 'Pălărie de pirat', 35],
  ['palarie-vrajitor', 'cap', 'Pălărie de vrăjitor', 40],
  ['casca-cosmonaut', 'cap', 'Cască de cosmonaut', 60, { premium: true }],
  ['coroana', 'cap', 'Coroană', 80, { nivel: 12 }],
  // uniformele din „De-a meseriile”: nu se cumpără, se câștigă (prima tură cu toate sarcinile corecte)
  ['boneta-doctor', 'cap', 'Boneta de doctor', 0, { meserie: 'doctor' }],
  ['casca-pompier', 'cap', 'Casca de pompier', 0, { meserie: 'pompier' }],
  ['sapca-mecanic', 'cap', 'Șapca de mecanic', 0, { meserie: 'mecanic' }],
  ['chipiu-politist', 'cap', 'Chipiul de polițist', 0, { meserie: 'politist' }],
  ['cozoroc-vanzator', 'cap', 'Cozorocul de vânzător', 0, { meserie: 'vanzator' }],
  ['toca-profesor', 'cap', 'Toca de profesor', 0, { meserie: 'profesor' }],
  ['chipiu-pilot', 'cap', 'Chipiul de pilot', 0, { meserie: 'pilot' }],
  ['sapca-sofer', 'cap', 'Șapca de șofer', 0, { meserie: 'sofer' }],
  ['toca-bucatar', 'cap', 'Toca de bucătar', 0, { meserie: 'bucatar' }],
  ['boneta-veterinar', 'cap', 'Boneta de veterinar', 0, { meserie: 'veterinar' }],
  ['casca-constructor', 'cap', 'Casca de constructor', 0, { meserie: 'constructor' }],
  ['bandana-frizer', 'cap', 'Bandana de frizer', 0, { meserie: 'frizer' }],
  ['palarie-fermier', 'cap', 'Pălăria de fermier', 0, { meserie: 'fermier' }],
  ['casca-astronaut', 'cap', 'Casca de astronaut', 0, { meserie: 'astronaut' }],
  ['sapca-programator', 'cap', 'Șapca de programator', 0, { meserie: 'programator' }],
  ['boneta-cofetar', 'cap', 'Boneta de cofetar', 0, { meserie: 'cofetar' }],
  ['chipiu-postas', 'cap', 'Chipiul de poștaș', 0, { meserie: 'postas' }],
  ['bereta-pictor', 'cap', 'Bereta de pictor', 0, { meserie: 'pictor' }],
  ['bentita-fotbal', 'cap', 'Bentița de fotbalist', 0, { meserie: 'fotbalist' }],
  ['palarie-muzician', 'cap', 'Jobenul de muzician', 0, { meserie: 'muzician' }],
  ['boneta-dentist', 'cap', 'Boneta de dentist', 0, { meserie: 'dentist' }],
  ['bereta-bibliotecar', 'cap', 'Bereta de bibliotecar', 0, { meserie: 'bibliotecar' }],
  ['palarie-padurar', 'cap', 'Pălăria de pădurar', 0, { meserie: 'padurar' }],
  ['boneta-marinar', 'cap', 'Boneta de marinar', 0, { meserie: 'marinar' }],
  ['palarie-actor', 'cap', 'Pălăria cu pană de actor', 0, { meserie: 'actor' }],

  ['ochelari-soare', 'fata', 'Ochelari de soare', 12],
  ['ochelari-rotunzi', 'fata', 'Ochelari rotunzi', 12],
  ['masca-erou', 'fata', 'Mască de erou', 25],
  ['ochelari-inima', 'fata', 'Ochelari-inimioară', 30, { premium: true }],

  ['rucsac', 'spate', 'Rucsac de explorator', 20],
  ['mantie-rosie', 'spate', 'Mantie roșie', 35],
  ['mantie-albastra', 'spate', 'Mantie albastră', 35],
  ['aripi-fluture', 'spate', 'Aripi de fluture', 50],
  ['rucsac-reactie', 'spate', 'Rucsac cu reacție', 70, { premium: true }],
  ['aripi-dragon', 'spate', 'Aripi de dragon', 90, { nivel: 8 }],

  ['sclipiri', 'efect', 'Sclipiri', 30],
  ['inimioare', 'efect', 'Inimioare', 30],
  ['note', 'efect', 'Note muzicale', 35],
  ['aura-curcubeu', 'efect', 'Aură curcubeu', 60, { premium: true }],
  ['flacari', 'efect', 'Flăcări albastre', 80, { nivel: 15 }],

  // obiectele de campion: se câștigă doar cu „Marea provocare a săptămânii” (după 1, 3, 6, 10, 15 săptămâni câștigate)
  ['stele-campion', 'efect', 'Stelele campionului', 0, { campion: 1 }],
  ['cununa-lauri', 'cap', 'Cununa de lauri', 0, { campion: 3 }],
  ['mantie-aurie', 'spate', 'Mantia de aur', 0, { campion: 6 }],
  ['aripi-aurii', 'spate', 'Aripile de aur', 0, { campion: 10 }],
  ['aura-campion', 'efect', 'Aura campionului', 0, { campion: 15 }],
];
const OBIECTE = LISTA.map(([id, slot, nume, pret, x = {}]) => ({ id, slot, nume, pret, nivel: x.nivel || 0, premium: !!x.premium, ...(x.meserie ? { meserie: x.meserie } : {}), ...(x.campion ? { campion: x.campion } : {}) }));
/** Al tuturor (gratuit), sau doar al celor care l-au câștigat / cumpărat. */
const gratuit = (o) => o.pret === 0 && !o.meserie && !o.campion;
const DUPA_ID = new Map(OBIECTE.map((o) => [o.id, o]));
const SLOTURI = ['piele', 'par', 'tricou', 'cap', 'fata', 'spate', 'efect'];

function tinutaDe(s) {
  try {
    const t = JSON.parse(s?.tinuta || '{}');
    const out = {};
    for (const k of SLOTURI) if (t[k] && DUPA_ID.get(t[k])?.slot === k) out[k] = t[k];
    return out;
  } catch {
    return {};
  }
}
const aleLui = (studentId) => new Set(all('SELECT obiect FROM avatar_obiecte WHERE student_id = ?', studentId).map((r) => r.obiect));

function pentruCopil(s, { nivel, premium }) {
  const are = aleLui(s.id);
  return {
    bani: s.coins,
    nivel,
    premium,
    tinuta: tinutaDe(s),
    sloturi: SLOTURI,
    obiecte: OBIECTE.map((o) => ({ ...o, are: gratuit(o) || are.has(o.id) })),
  };
}

function cumpara(s, id, { nivel, premium }) {
  const o = DUPA_ID.get(String(id || ''));
  if (!o) throw new HttpError(404, 'Obiectul nu există.');
  if (gratuit(o) || aleLui(s.id).has(o.id)) return { ok: true, deja: true };
  if (o.meserie) throw new HttpError(403, 'Uniforma se câștigă în jocul „De-a meseriile”: fă o tură cu toate sarcinile corecte! 🏅');
  if (o.campion) throw new HttpError(403, `Se câștigă cu „Marea provocare a săptămânii”: ${o.campion === 1 ? 'prima săptămână câștigată' : `${o.campion} săptămâni câștigate`}! 🏆`);
  if (o.premium && !premium) throw new HttpError(403, 'Obiectul acesta este doar pentru Premium. ⭐');
  if (nivel < o.nivel) throw new HttpError(403, `Se deblochează la nivelul ${o.nivel}.`);
  const r = run('UPDATE students SET coins = coins - ? WHERE id = ? AND coins >= ?', o.pret, s.id, o.pret);
  if (!r.changes) throw new HttpError(400, `Îți mai trebuie ${o.pret - s.coins} bănuți. Fă o lecție nouă ca să câștigi bănuți! 💰`);
  run('INSERT OR IGNORE INTO avatar_obiecte (student_id, obiect) VALUES (?, ?)', s.id, o.id);
  return { ok: true, bani: one('SELECT coins FROM students WHERE id = ?', s.id).coins };
}

function imbraca(s, tinuta) {
  const are = aleLui(s.id);
  const out = {};
  for (const k of SLOTURI) {
    const id = tinuta?.[k];
    if (!id) continue;
    const o = DUPA_ID.get(String(id));
    if (!o || o.slot !== k) throw new HttpError(400, 'Obiect necunoscut.');
    if (!gratuit(o) && !are.has(o.id)) throw new HttpError(403, `Încă nu ai „${o.nume}”.`);
    out[k] = o.id;
  }
  run('UPDATE students SET tinuta = ? WHERE id = ?', JSON.stringify(out), s.id);
  return out;
}

module.exports = { OBIECTE, SLOTURI, tinutaDe, pentruCopil, cumpara, imbraca };
