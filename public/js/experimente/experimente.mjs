// 🧪 Experimentele lui Labo: nucleul comun (în browser, pe server și în teste).
// Un experiment are două fețe: 🔬 pe ecran (laboratorul digital din laborator.mjs, cu Labo care spune ce pui) și
// 🏠 „Facem împreună acasă” (fișa pentru părinte / educatoare / învățător, doar cu lucruri din casă).
// Experimentele marcate doarDigital (electroliza, circuitul electric) NU au fișă pentru acasă: se fac doar pe ecran.
//
// Forma unui experiment (date/<nivel>.mjs):
//   { id: '<nivel>-<nume>', nivel, titlu, icon, programa,
//     materiale: [...]  (doar lucruri din casă), pasi: [...]  (scurți, cu „tu”),
//     prezicere: { intrebare, variante: [2–3], corect },  rezultat, deCe, stiaiCa, siguranta,
//     intrebariParinte: [3 întrebări], cuParinte (e nevoie de un adult acasă), doarDigital?,
//     deCumparat? (mai târziu, Flavian 30.12: experimente opționale cu ceva de cumpărat; acum lipsește la toate, adică
//       totul e din casă; dacă lista are ceva, fișa pentru acasă arată avertismentul „⚠️ … de cumpărat”),
//     lab: { efect, vase, obiecte, pasi: [{ t, ia, in } | { t, buton }], start: { t, buton }, ... } }

export const NIVELURI = {
  g3: { nume: 'Grădiniță, 3–4 ani', scurt: '3–4 ani', produs: 'gradinita' },
  g4: { nume: 'Grădiniță, 4–5 ani', scurt: '4–5 ani', produs: 'gradinita' },
  g5: { nume: 'Grădiniță, 5–6 ani', scurt: '5–6 ani', produs: 'gradinita' },
  cp: { nume: 'Clasa pregătitoare', scurt: 'CP', produs: 'scoala', clasa: 0 },
  c1: { nume: 'Clasa I', scurt: 'clasa I', produs: 'scoala', clasa: 1 },
  c2: { nume: 'Clasa a II-a', scurt: 'clasa a II-a', produs: 'scoala', clasa: 2 },
  c3: { nume: 'Clasa a III-a', scurt: 'clasa a III-a', produs: 'scoala', clasa: 3 },
  c4: { nume: 'Clasa a IV-a', scurt: 'clasa a IV-a', produs: 'scoala', clasa: 4 },
};
export const ORDINE_NIVELURI = ['g3', 'g4', 'g5', 'cp', 'c1', 'c2', 'c3', 'c4'];
export const nivelDupaVarsta = (varsta) => (varsta <= 3 ? 'g3' : varsta === 4 ? 'g4' : 'g5');
export const nivelDupaClasa = (clasa) => ['cp', 'c1', 'c2', 'c3', 'c4'][Math.max(0, Math.min(4, Number(clasa) || 0))];
export const eMic = (nivel) => /^g/.test(nivel);

/** Efectele laboratorului digital (laborator.mjs): un motor, câteva animații refolosite, conduse de date. */
export const EFECTE = ['pluteste', 'dizolva', 'topire', 'culori', 'spuma', 'timp', 'urca', 'lumina', 'atrage', 'straturi', 'vibratie', 'aer', 'electric', 'miscare'];
/** Efectele care cer baterii, fire sau curent: doar pe ecran, niciodată acasă. */
export const EFECTE_DOAR_DIGITAL = ['electric'];

// ------------------------------------------------------------------ regulile de siguranță (verificate în test/experimente.test.js)
const fara = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
/** Ce nu apare niciodată în materialele sau pașii unui experiment de acasă (textul fără diacritice). */
export const INTERZISE = [
  [/\bfoc\b|flacar/, 'foc'], [/lumanar/, 'lumânări'], [/chibrit/, 'chibrituri'], [/brichet/, 'brichetă'],
  [/aragaz|\bplita\b|cuptor|aragazul/, 'aragaz sau cuptor'], [/inalbitor|\bclor\b|clorul|\bclorin|amoniac|detergent|solutie de curatat|produs de curatat|\bsapun/, 'produse de curățenie'],
  [/medicament|pastil|\bvitamin/, 'medicamente'], [/ulei(uri)? esential/, 'uleiuri esențiale'], [/gheata carbonica|gheata uscata|azot lichid/, 'gheață carbonică'],
  [/cutit|foarfec|\blam[ae]\b|\bcui\b|\bcuie\b|\bac de cusut|\bace\b|bisturiu|cutter/, 'unelte tăioase'],
  [/\bbateri|\bpila\b|\bpile\b|acumulator|\bpriz|\bcablu|\bsarm|curent electric|\bbec\b/, 'baterii, fire sau curent'],
  [/apa oxigenata|alcool|\bspirt|aceton|benzin|petrol|insecticid|vopsea|\bdiluant|lipici instant|super ?glue/, 'substanțe periculoase'],
];
/** Lucruri mici: la 3–6 ani cer avertismentul „nu se pun în gură”, sub ochii adultului. */
const MICI = /moned|fasol|\bboab|nastur|marge|semint|agraf|pietric|\borez|strugur|drajeu|bomboan|\bdop|mazare|\bbob\b|bilut|capsa/;
/** Gustatul: nu se gustă nimic în experimente (nici „puțin”). */
const GUST = /\bgust|\bmananc|\bmanca\b|\bbea\b|\bbei\b|\bbem\b|\bsorb|\blinge/;

/** Erorile de formă și de siguranță ale unui experiment (lista goală = e bun). */
export function verificaExperiment(e) {
  const err = [];
  const n = (m) => err.push(`${e?.id || '?'}: ${m}`);
  if (!e || typeof e !== 'object') return ['experimentul lipsește'];
  if (!NIVELURI[e.nivel]) n('nivelul');
  if (!new RegExp(`^${e.nivel}-[a-z0-9-]+$`).test(e.id || '')) n('id-ul trebuie să fie <nivel>-<nume>');
  for (const k of ['titlu', 'icon', 'programa', 'rezultat', 'deCe', 'stiaiCa', 'siguranta']) if (!String(e[k] || '').trim()) n(`lipsește ${k}`);
  if (!Array.isArray(e.materiale) || e.materiale.length < 2) n('materialele (cel puțin 2)');
  if (!Array.isArray(e.pasi) || e.pasi.length < 2 || e.pasi.length > 8) n('pașii (2–8)');
  if ((e.pasi || []).some((p) => String(p).length > 170)) n('un pas e prea lung pentru copii');
  const q = e.prezicere;
  if (!q || !q.intrebare || !Array.isArray(q.variante) || q.variante.length < 2 || q.variante.length > 3) n('prezicerea (2–3 variante)');
  else {
    if (!Number.isInteger(q.corect) || q.corect < 0 || q.corect >= q.variante.length) n('răspunsul prezicerii');
    if (new Set(q.variante).size !== q.variante.length) n('variante la fel');
    if (eMic(e.nivel) && !q.variante.every((v) => /^\p{Extended_Pictographic}/u.test(v))) n('la 3–6 ani fiecare variantă începe cu un desen (emoji), pentru copiii care nu citesc');
  }
  if (!Array.isArray(e.intrebariParinte) || e.intrebariParinte.length !== 3 || !e.intrebariParinte.every((t) => /\?$/.test(t))) n('3 întrebări pentru părinte');
  if (typeof e.cuParinte !== 'boolean') n('cuParinte (da/nu)');
  if (e.deCumparat != null && (!Array.isArray(e.deCumparat) || !e.deCumparat.every((t) => String(t || '').trim()))) n('deCumparat: o listă de lucruri de cumpărat');
  if (/[şţŞŢ]/.test(JSON.stringify(e))) n('diacritice cu sedilă (ş ţ): se scriu cu virgulă (ș ț)');
  err.push(...verificaLab(e));
  if (EFECTE_DOAR_DIGITAL.includes(e.lab?.efect) && e.doarDigital !== true) n('experimentele cu baterii/curent sunt doar pe ecran (doarDigital)');
  if (!e.doarDigital) err.push(...verificaSiguranta(e));
  return err;
}

/** Siguranța unui experiment de acasă: materialele și pașii, după regulile proiectului. */
export function verificaSiguranta(e) {
  const err = [];
  const n = (m) => err.push(`${e.id}: ${m}`);
  // deCumparat (mai târziu: experimente opționale cu ceva de cumpărat): aceleași reguli ca materialele din casă
  const text = fara([...(e.materiale || []), ...(e.deCumparat || []), ...(e.pasi || [])].join(' | '));
  const sig = fara(e.siguranta);
  for (const [re, ce] of INTERZISE) if (re.test(text)) n(`interzis acasă: ${ce} („${text.match(re)[0]}”)`);
  if (GUST.test(text)) n('nu se gustă nimic în experimente');
  if (/fierb|fierbinte|fiart/.test(text) && !(e.cuParinte && /adult/.test(sig))) n('apa fierbinte o pregătește doar un adult (cuParinte + siguranța)');
  if (eMic(e.nivel)) {
    if (!e.cuParinte) n('la 3–6 ani, acasă, mereu cu un adult (cuParinte)');
    if (/\bsticl[a-z]*\b(?! de plastic)|borcan(?! de plastic)|oglind|portelan|ceramic/.test(text)) n('la 3–6 ani fără sticlă, borcane sau porțelan: pahare de plastic');
    if (MICI.test(text) && !/gura|inghit/.test(sig)) n('la 3–6 ani, lucrurile mici cer avertismentul „nu se pun în gură”');
    if (/balon/.test(text) && !/balon/.test(sig)) n('la 3–6 ani, balonul: îl umflă adultul, bucățile se strâng imediat');
  }
  return err;
}

function verificaLab(e) {
  const err = [];
  const n = (m) => err.push(`${e.id}: laborator: ${m}`);
  const L = e.lab;
  if (!L || !EFECTE.includes(L.efect)) return [`${e.id}: laborator: efectul (${L?.efect})`];
  const vase = L.vase || [];
  if (!vase.length || vase.length > 4) n('1–4 vase');
  const ids = new Set();
  for (const o of L.obiecte || []) {
    if (!/^[a-z0-9-]+$/.test(o.id || '') || ids.has(o.id)) n(`obiectul ${o.id}`);
    ids.add(o.id);
    if (!o.ic || !o.nume) n(`obiectul ${o.id}: desen și nume`);
  }
  if (!Array.isArray(L.pasi) || !L.pasi.length) n('pașii de pe ecran');
  for (const p of L.pasi || []) {
    if (!p.t) n('un pas fără ce spune Labo');
    if (p.ia && !ids.has(p.ia)) n(`pasul ia „${p.ia}”, care nu e pe tavă`);
    if (p.in != null && !(p.in >= 0 && p.in < vase.length)) n(`pasul pune în vasul ${p.in}`);
    if (!p.ia && !p.buton) n('un pas fără obiect și fără buton');
  }
  if (!L.start?.t || !L.start?.buton) n('pornirea (start)');
  return err;
}

// ------------------------------------------------------------------ replicile lui Labo (de înregistrat: docs/experimente-replici.md)
/** Ce trebuie cumpărat pentru un experiment (gol: totul se găsește în casă). */
export const deCumparat = (e) => (Array.isArray(e?.deCumparat) ? e.deCumparat.filter((t) => String(t || '').trim()) : []);

/** Replicile comune ale lui Labo (aceleași în toate experimentele). */
export const LABO_COMUN = {
  'labo-alege': 'Eu sunt Labo, cercetătorul. Alege un experiment și îl facem împreună!',
  'labo-nu-inca': 'Hmm, nu încă. Caută lucrul care sclipește!',
  'labo-ce-crezi': 'Ce crezi că se va întâmpla? Alege înainte să vedem!',
  'labo-buna-idee': 'Bună idee! Hai să verificăm.',
  'labo-ai-ghicit': 'Ai prezis bine! Ești un adevărat cercetător.',
  'labo-surpriza': 'Surpriză! Și cercetătorii se înșală. Așa aflăm lucruri noi.',
  'labo-acasa': 'Vrei să-l faci și acasă, de-adevăratelea? Cheamă un adult!',
  'labo-doar-ecran': 'Pe acesta îl facem doar pe ecran. Acasă e periculos, așa că nu îl încercăm.',
  'labo-gata': 'Bravo! Experimentul e gata.',
};

/** Replicile unui experiment, în ordinea în care le spune Labo: [[id, text], …]. */
export function replici(e) {
  const L = e.lab;
  const r = [[`${e.id}-salut`, L.salut || `Azi facem experimentul: ${e.titlu.replace(/\?$/, '')}.`]];
  (L.pasi || []).forEach((p, i) => r.push([`${e.id}-pas${i + 1}`, p.t]));
  r.push([`${e.id}-prezice`, e.prezicere.intrebare]);
  r.push([`${e.id}-start`, L.start.t]);
  r.push([`${e.id}-rezultat`, e.rezultat]);
  r.push([`${e.id}-dece`, e.deCe]);
  r.push([`${e.id}-stiai`, `Știai că ${e.stiaiCa.replace(/^Știai că\s*/i, '')}`]);
  return r;
}
