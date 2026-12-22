'use strict';
// Învățarea remedială (ÎR) la clasele primare, după metodologia ministerului:
// evaluarea inițială pe domeniile programei (limba română și matematică, cu achizițiile anului anterior),
// grupele de 6–12 copii, ora remedială de 45 de minute gata pregătită, catalogul ÎR (prezența) și fișa de progres individual.
// Fără note și fără calificative: o competență e „formată”, „în curs de formare” sau „neformată”.
const fs = require('node:fs');
const path = require('node:path');
const { one, all } = require('./db');

const PROGRAME = path.join(__dirname, '../curriculum/programe');
const INTREBARI = path.join(__dirname, '../public/intrebari');
const MATERII = ['romana', 'matematica'];
const NUME_MATERIE = { romana: 'Limba română', matematica: 'Matematică' };

/** Domeniile pe care le urmărim (cheie, nume, iconiță, pondere în evaluare). Citirea și calculul cântăresc cel mai mult. */
const DOMENII = {
  romana: [
    ['citire', 'Citire / lectură', '📖', 3],
    ['limba', 'Cuvinte, propoziții, scriere corectă', '🔤', 2],
    ['scriere', 'Scriere / redactare', '✍️', 2],
    ['oral', 'Comunicare orală', '🗣️', 1],
  ],
  matematica: [
    ['calcul', 'Calcul (operații)', '➕', 3],
    ['numere', 'Numere', '🔢', 2],
    ['probleme', 'Probleme', '🧩', 2],
    ['geometrie', 'Figuri geometrice', '🔺', 1],
    ['masurari', 'Măsurări', '📏', 1],
    ['date', 'Date (tabele, grafice)', '📊', 1],
  ],
};
const DOMENIU = Object.fromEntries(Object.entries(DOMENII).flatMap(([m, l]) => l.map(([k, nume, icon, pondere]) => [k, { cheie: k, materie: m, nume, icon, pondere }])));

/** Obiectivele propuse în PII pentru fiecare domeniu (învățătorul le poate schimba). */
const OBIECTIV = {
  citire: 'Să citească corect și cursiv un text scurt, potrivit clasei, și să răspundă la întrebări despre ce a citit.',
  limba: 'Să recunoască sunetele, literele, silabele, cuvintele și propozițiile și să scrie corect ortogramele studiate.',
  scriere: 'Să scrie lizibil și corect propoziții și texte scurte, după model sau după o cerință dată.',
  oral: 'Să povestească pe scurt o întâmplare și să răspundă clar, în propoziții, la întrebări.',
  calcul: 'Să facă fără greșeli operațiile studiate cu numerele din concentrul clasei.',
  numere: 'Să citească, să scrie, să compare și să ordoneze numerele din concentrul clasei.',
  probleme: 'Să rezolve probleme simple, înțelegând ce se dă și ce se cere, și să aleagă operația potrivită.',
  geometrie: 'Să recunoască și să descrie figurile și corpurile geometrice studiate.',
  masurari: 'Să măsoare și să compare lungimi, mase, capacități, timpul și banii, cu unitățile studiate.',
  date: 'Să citească și să completeze tabele și grafice simple.',
};
const ACTIVITATI = 'Ora remedială în grupă (lecția animată și exerciții pe nivel), biletul de ieșire, tema de recuperare acasă, jocurile din platformă pe acest domeniu.';

/** Pragurile (procent de răspunsuri corecte) pentru starea unei competențe. */
const PRAG_FORMAT = 75;
const PRAG_IN_CURS = 50;
const MIN_RASPUNSURI = 2;
function stare(ok, n) {
  if (!n || n < MIN_RASPUNSURI) return null;
  const p = Math.round((100 * ok) / n);
  return p >= PRAG_FORMAT ? 'formata' : p >= PRAG_IN_CURS ? 'in_curs' : 'neformata';
}
const STARI = { formata: 'formată', in_curs: 'în curs de formare', neformata: 'neformată' };

// limba română: lecțiile despre cuvinte, sunete, silabe, propoziții și ortografie țin de „limbă”, oricare ar fi unitatea
const LIMBA = /substantiv|adjectiv|verb|pronume|numeral|ortogram|silab|sunet|vocal|consoan|propozit|punctua|cuvant|sens-|majuscul|parti-de-vorbire|acord|alfabet|litera|despart|virgul|semnul|cratim|grupuri|diftong|scrierea-corecta/;
function domeniuRomana(dom, id) {
  if (LIMBA.test(id)) return 'limba';
  if (/Comunicare orală|Funcții ale limbii/.test(dom)) return 'oral';
  if (/Elemente de construcție|Variabilitatea/.test(dom)) return 'limba';
  if (/^Scriere|Redactarea/.test(dom)) return 'scriere';
  if (/Citire|Textul/.test(dom)) return 'citire';
  return null;
}
function domeniuMatematica(dom, id) {
  if (/Explorarea mediului/.test(dom)) return null; // la CP–II e în aceeași disciplină, dar nu e matematică
  if (/Figuri|geometrie/i.test(dom)) return 'geometrie';
  if (/Măsurări|Unități/.test(dom)) return 'masurari';
  if (/^Date|Organizarea/.test(dom)) return 'date';
  if (/problem/.test(id)) return 'probleme';
  if (/adunar|scader|inmultir|impartir|operati|calcul|tabla|ordinea|dublu|jumatate|triplu/.test(id)) return 'calcul';
  return 'numere';
}

let PROGRAMA = null; // id lecție → { id, titlu, grade, materie, domeniu, unitate, ordine }
function programa() {
  if (PROGRAMA) return PROGRAMA;
  const harta = new Map();
  for (let g = 0; g <= 4; g++)
    for (const m of MATERII) {
      let p;
      try {
        p = JSON.parse(fs.readFileSync(path.join(PROGRAME, `${g}-${m}.json`), 'utf8'));
      } catch {
        continue;
      }
      let ordine = 0;
      for (const u of p.unitati || [])
        for (const l of u.lectii || []) {
          const domeniu = m === 'romana' ? domeniuRomana(u.domeniu || '', l.id) : domeniuMatematica(u.domeniu || '', l.id);
          if (domeniu) harta.set(l.id, { id: l.id, titlu: l.titlu, grade: g, materie: m, domeniu, unitate: u.titlu, ordine: ordine++ });
        }
    }
  PROGRAMA = harta;
  return harta;
}
const lectiaProgramei = (id) => programa().get(id) || null;

// băncile de întrebări (public/intrebari/<lecție>.json), citite la prima nevoie
const banci = new Map();
function banca(id) {
  if (!banci.has(id)) {
    let b = null;
    try {
      b = JSON.parse(fs.readFileSync(path.join(INTREBARI, `${id}.json`), 'utf8'));
    } catch {}
    banci.set(id, b);
  }
  return banci.get(id);
}

/** Lecțiile unei clase și materii care au întrebări, cu domeniul lor. */
const lectiiPe = (grade, materie) => [...programa().values()].filter((l) => l.grade === grade && l.materie === materie && banca(l.id));

const amesteca = (a, rnd = Math.random) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
const curat = (s, max) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, max);

/** O întrebare din bancă → exercițiul cu variante (ca la bilete și teste). null dacă nu se potrivește. */
function exercitiu(l, item) {
  if (!Array.isArray(item)) return null;
  const [text, corect, gresite = [], ajutor, imagine] = item;
  const variante = [String(corect ?? ''), ...(Array.isArray(gresite) ? gresite : []).map(String)].slice(0, 4);
  if (!text || String(text).length > 300 || variante.length < 2 || variante.some((v) => !v.trim() || v.length > 160) || new Set(variante).size !== variante.length) return null;
  const choices = amesteca(variante);
  const ex = { subject: l.materie, topic: curat(l.titlu, 80), prompt: curat(text, 300), choices, correctIndex: choices.indexOf(String(corect)), lectie: l.id };
  if (imagine) ex.visual = curat(imagine, 80);
  if (ajutor) ex.explicatie = curat(ajutor, 300);
  return ex;
}

/** Până la n întrebări dintr-o lecție, de la nivelurile date (în ordinea dată), fără repetări. */
function dinLectie(l, niveluri, n, vazute = new Set()) {
  const b = banca(l.id);
  const out = [];
  if (!b) return out;
  for (const niv of niveluri) {
    for (const item of amesteca(b[niv] || [])) {
      if (out.length >= n) return out;
      const ex = exercitiu(l, item);
      if (!ex || vazute.has(ex.prompt)) continue;
      vazute.add(ex.prompt);
      out.push(ex);
      break; // câte una pe nivel, apoi trecem la nivelul următor
    }
  }
  return out;
}

/** Câte întrebări primește fiecare domeniu (după pondere, cel puțin una pentru fiecare, cât ajung). */
function cote(domenii, total) {
  const suma = domenii.reduce((s, d) => s + DOMENIU[d].pondere, 0);
  // cel puțin 2 întrebări pe domeniu (cu una singură nu putem spune nimic), când ajung
  const min = total >= 2 * domenii.length ? 2 : 1;
  const c = Object.fromEntries(domenii.map((d) => [d, Math.max(min, Math.floor((total * DOMENIU[d].pondere) / suma))]));
  const ordine = [...domenii].sort((a, b) => DOMENIU[b].pondere - DOMENIU[a].pondere);
  let i = 0;
  while (Object.values(c).reduce((a, b) => a + b, 0) < total) c[ordine[i++ % ordine.length]]++;
  while (Object.values(c).reduce((a, b) => a + b, 0) > total) {
    const d = [...ordine].reverse().find((k) => c[k] > min) || [...ordine].reverse().find((k) => c[k] > 1) || ordine[ordine.length - 1];
    c[d]--;
  }
  return c;
}

/**
 * Întrebările unei evaluări: „inițială” = achizițiile clasei anterioare (la CP: chiar începutul CP, nivel ușor),
 * „de progres” = clasa curentă. Întrebările sunt împărțite pe domenii, alternând nivelurile ușor și normal.
 */
function intrebariEvaluare(gradeClasa, materie, tip, total) {
  const sursa = tip === 'initiala' ? Math.max(0, gradeClasa - 1) : gradeClasa;
  const lectii = lectiiPe(sursa, materie);
  const peDomenii = new Map();
  for (const l of lectii) {
    if (!peDomenii.has(l.domeniu)) peDomenii.set(l.domeniu, []);
    peDomenii.get(l.domeniu).push(l);
  }
  const domenii = DOMENII[materie].map(([k]) => k).filter((k) => peDomenii.has(k));
  if (lectii.length < 4 || !domenii.length) return { sursa, intrebari: [] };
  const c = cote(domenii, total);
  const doarUsor = gradeClasa === 0;
  const vazute = new Set();
  const intrebari = [];
  for (const d of domenii) {
    const ls = amesteca(peDomenii.get(d));
    let k = 0;
    for (let i = 0; intrebari.filter((q) => lectiaProgramei(q.lectie).domeniu === d).length < c[d] && i < ls.length * 3; i++) {
      const l = ls[i % ls.length];
      const niv = doarUsor || k % 2 === 0 ? ['usor', 'normal'] : ['normal', 'usor'];
      const [q] = dinLectie(l, niv, 1, vazute);
      if (q) intrebari.push(q), k++;
    }
  }
  return { sursa, intrebari };
}

/** Rezultatele pe domenii, din răspunsurile salvate (la o evaluare sau în general). */
function peDomenii(randuri) {
  const out = {};
  for (const r of randuri) {
    const l = lectiaProgramei(r.lesson);
    if (!l) continue;
    const x = (out[l.domeniu] ||= { ok: 0, n: 0 });
    x.n++;
    if (r.correct) x.ok++;
  }
  for (const [k, x] of Object.entries(out)) Object.assign(x, { procent: Math.round((100 * x.ok) / x.n), stare: stare(x.ok, x.n), domeniu: k });
  return out;
}

/** Are nevoie de ÎR? Sub 60% în total, sau o competență neformată. */
function areNevoie(rez) {
  const v = Object.values(rez);
  const n = v.reduce((s, x) => s + x.n, 0);
  if (!n) return null;
  const ok = v.reduce((s, x) => s + x.ok, 0);
  return (100 * ok) / n < 60 || v.some((x) => x.stare === 'neformata');
}

/** Evaluările ÎR ale unei clase (cele mai noi întâi). */
const evaluari = (classId) => all("SELECT * FROM homework WHERE class_id = ? AND kind = 'test' AND json_extract(options, '$.ir') IS NOT NULL ORDER BY id DESC", classId);

/** Rezultatele pe domenii pentru fiecare elev la o evaluare: Map elev → { domenii, total }. */
function rezultateEvaluare(h) {
  const pe = new Map();
  for (const r of all('SELECT student_id, lesson, correct FROM answers WHERE homework_id = ? AND student_id IS NOT NULL', h.id)) {
    if (!pe.has(r.student_id)) pe.set(r.student_id, []);
    pe.get(r.student_id).push(r);
  }
  const out = new Map();
  for (const [sid, rs] of pe) {
    const d = peDomenii(rs);
    const ok = rs.filter((r) => r.correct).length;
    out.set(sid, { domenii: d, corecte: ok, total: rs.length, procent: Math.round((100 * ok) / rs.length), nevoie: areNevoie(d) });
  }
  return out;
}

/**
 * Tema de recuperare pentru un copil: întrebări din lecțiile programei clasei, doar din domeniile alese,
 * întâi ușoare, apoi de nivel normal, împărțite între lecții.
 */
function intrebariRecuperare(gradeClasa, materie, domenii, total, nivel = 'usor') {
  const lectii = amesteca(lectiiPe(gradeClasa, materie).filter((l) => domenii.includes(l.domeniu)));
  const niveluri = nivel === 'normal' ? ['normal', 'usor'] : ['usor', 'normal'];
  const vazute = new Set();
  const out = [];
  for (let tura = 0; tura < 6 && out.length < total && lectii.length; tura++)
    for (const l of lectii) {
      if (out.length >= total) break;
      const [q] = dinLectie(l, tura % 2 ? [...niveluri].reverse() : niveluri, 1, vazute);
      if (q) out.push(q);
    }
  return amesteca(out);
}

/** Cum merge acum fiecare domeniu, din toate răspunsurile copilului (jocuri, teme, bilete) din ultimele zile. */
function curent(studentId, materie, zile = 45) {
  const rs = all(`SELECT lesson, correct FROM answers WHERE student_id = ? AND subject = ? AND lesson IS NOT NULL AND created_at >= datetime('now', ?)`, studentId, materie, `-${zile} days`);
  return peDomenii(rs);
}

/**
 * Grupele propuse: copiii care au nevoie de ÎR (după ultimele evaluări), completați până la 6 cu cei „în curs”;
 * peste 12, două grupe eterogene (amestecate: copii mai siguri și copii cu mai multe goluri în fiecare grupă).
 */
function propuneGrupe(elevi, rezultate) {
  const scor = (id) => {
    const rs = MATERII.map((m) => rezultate[m]?.get(id)).filter(Boolean);
    if (!rs.length) return null;
    return rs.reduce((s, r) => s + r.procent, 0) / rs.length;
  };
  const nevoie = (id) => MATERII.some((m) => rezultate[m]?.get(id)?.nevoie);
  const evaluati = elevi.filter((s) => scor(s.id) != null).sort((a, b) => scor(a.id) - scor(b.id));
  const lista = evaluati.filter((s) => nevoie(s.id));
  for (const s of evaluati) if (lista.length < 6 && !lista.includes(s) && scor(s.id) < PRAG_FORMAT) lista.push(s);
  if (!lista.length) return [];
  if (lista.length <= 12) return [{ nume: 'Grupa ÎR 1', elevi: lista.map((s) => s.id) }];
  const n = Math.ceil(lista.length / 12);
  const grupe = Array.from({ length: n }, (_, i) => ({ nume: `Grupa ÎR ${i + 1}`, elevi: [] }));
  lista.forEach((s, i) => grupe[i % n].elevi.push(s.id)); // „șerpuit” după scor: fiecare grupă are de toate
  return grupe;
}

/** Lecția animată pentru o lecție din programă (dacă există), după câmpul „programa” al lecției animate. */
function animata(LA, id) {
  return LA.toate().find((a) => Array.isArray(a.programa) && a.programa.includes(id)) || null;
}

/**
 * Ora remedială (45 de minute), pentru o grupă: domeniul cel mai slab (sau cel ales) și o lecție din el,
 * cu încălzire, micro-lecție, exersare gradată (ușor → normal → greu), joc în echipă și bilet de ieșire.
 */
function planOra({ grupa, gradeClasa, materie, domeniu, lectie, LA }) {
  const elevi = JSON.parse(grupa.elevi || '[]');
  const loc = elevi.length ? `(${elevi.map(() => '?').join(',')})` : '(NULL)';
  // domeniile grupei: din ultimele evaluări ÎR și din răspunsurile din ultimele 60 de zile
  const rs = all(`SELECT lesson, correct FROM answers WHERE student_id IN ${loc} AND subject = ? AND lesson IS NOT NULL AND created_at >= datetime('now', '-60 days')`, ...elevi, materie);
  const dom = peDomenii(rs);
  const disponibile = DOMENII[materie].map(([k]) => k).filter((k) => lectiiPe(Math.max(0, gradeClasa - 1), materie).some((l) => l.domeniu === k) || lectiiPe(gradeClasa, materie).some((l) => l.domeniu === k));
  const slab = disponibile.filter((k) => dom[k]?.n >= MIN_RASPUNSURI).sort((a, b) => dom[a].procent - dom[b].procent)[0];
  const facute = new Set(all('SELECT lectie FROM ir_sedinte WHERE grupa_id = ? AND lectie IS NOT NULL', grupa.id).map((r) => r.lectie));
  const ales = lectie && lectiaProgramei(lectie)?.materie === materie && banca(lectie) ? lectiaProgramei(lectie) : null;
  const d = ales?.domeniu || (disponibile.includes(domeniu) ? domeniu : slab || disponibile[0]);
  // lecțiile domeniului: întâi din clasa anterioară (golurile vin de acolo), apoi din clasa curentă
  const candidate = [...lectiiPe(Math.max(0, gradeClasa - 1), materie), ...(gradeClasa ? lectiiPe(gradeClasa, materie) : [])].filter((l) => l.domeniu === d);
  const peLectii = {};
  for (const r of rs) {
    const x = (peLectii[r.lesson] ||= { ok: 0, n: 0 });
    x.n++;
    if (r.correct) x.ok++;
  }
  const greu = candidate.filter((l) => peLectii[l.id]?.n >= 3).sort((a, b) => peLectii[a.id].ok / peLectii[a.id].n - peLectii[b.id].ok / peLectii[b.id].n)[0];
  const l = ales || greu || candidate.find((x) => !facute.has(x.id)) || candidate[0];
  if (!l) return null;
  const vazute = new Set();
  const n = (niv, k) => {
    const out = [];
    for (let i = 0; i < k * 4 && out.length < k; i++) {
      const [q] = dinLectie(l, [niv], 1, vazute);
      if (q) out.push(q);
    }
    return out;
  };
  const a = animata(LA, l.id);
  return {
    domeniu: { ...DOMENIU[d], rezultat: dom[d] || null },
    domenii: disponibile.map((k) => ({ ...DOMENIU[k], rezultat: dom[k] || null })),
    lectie: { ...l, materieNume: NUME_MATERIE[materie], facuta: facute.has(l.id) },
    lectii: candidate.map((x) => ({ id: x.id, titlu: x.titlu, grade: x.grade, facuta: facute.has(x.id) })),
    animata: a ? { id: a.id, titlu: a.titlu, icon: a.icon, joc: a.joc || null } : null,
    incalzire: n('usor', 3),
    exersare: [...n('usor', 3), ...n('normal', 3), ...n('greu', 2)],
    pasi: [
      { minute: 5, cheie: 'incalzire', titlu: 'Încălzire', ce: 'Trei întrebări ușoare, pe rând, cu toată grupa. Fiecare copil răspunde măcar o dată.' },
      { minute: 8, cheie: 'lectie', titlu: 'Micro-lecție', ce: a ? 'Lecția animată, la tablă (doar pașii de care e nevoie). Opriți și întrebați des.' : 'Explicația pe scurt, cu un exemplu rezolvat împreună.' },
      { minute: 20, cheie: 'exersare', titlu: 'Exersare gradată', ce: 'De la ușor la greu. Copiii lucrează în perechi; trecem mai departe doar când merge. Laudă efortul, nu doar rezultatul.' },
      { minute: 7, cheie: 'joc', titlu: 'Joc în echipă', ce: 'Un joc scurt cu întrebările lecției, pe echipe amestecate.' },
      { minute: 5, cheie: 'bilet', titlu: 'Bilet de ieșire', ce: 'Cinci întrebări pe tabletă sau pe hârtie. Rezultatul intră în fișa de progres a fiecărui copil.' },
    ],
  };
}

/** Bilet de ieșire pentru grupă: 5 întrebări din lecție (2 ușoare, 2 normale, 1 grea). */
function intrebariBilet(lectieId) {
  const l = lectiaProgramei(lectieId);
  if (!l || !banca(l.id)) return [];
  const vazute = new Set();
  const out = [];
  for (const [niv, k] of [['usor', 2], ['normal', 2], ['greu', 1]])
    for (let i = 0; i < k * 4 && out.filter((q) => q._n === niv).length < k; i++) {
      const [q] = dinLectie(l, [niv], 1, vazute);
      if (q) out.push({ ...q, _n: niv });
    }
  return out.map(({ _n, ...q }) => q);
}

module.exports = {
  MATERII, NUME_MATERIE, DOMENII, DOMENIU, STARI, PRAG_FORMAT, PRAG_IN_CURS,
  OBIECTIV, ACTIVITATI, intrebariRecuperare,
  programa, lectiaProgramei, lectiiPe, banca, intrebariEvaluare, peDomenii, areNevoie, evaluari, rezultateEvaluare, curent, propuneGrupe, planOra, intrebariBilet, stare,
};
