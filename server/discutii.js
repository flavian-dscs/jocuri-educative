'use strict';
// „Ce discutați cu copilul”: idei pentru părinți, pe fiecare lecție, din mai multe topicuri.
// Le scrie Claude o singură dată pe lecție și le păstrăm (tabelul discutii). Până atunci, sau fără cheie,
// folosim un șablon construit din exercițiile lecției.
// La fiecare mesaj alegem 3 idei din topicuri diferite, prin rotație, ca părintele să primească mereu altceva.
const { one, run } = require('./db');
const { catalog, exemple } = require('./catalog');
const AI = require('./ai');

const TOPICURI = {
  intrebare: { icon: '💬', nume: 'O întrebare din lecție' },
  explica: { icon: '👩‍🏫', nume: 'Copilul vă explică' },
  acasa: { icon: '🏠', nume: 'Prin casă' },
  afara: { icon: '🌳', nume: 'Afară, la plimbare' },
  bucatarie: { icon: '🍳', nume: 'În bucătărie sau la cumpărături' },
  joc: { icon: '🎲', nume: 'Un joc de 5 minute' },
  poveste: { icon: '📚', nume: 'Poveste și imaginație' },
  gandire: { icon: '🤔', nume: 'Întrebare de gândire' },
};
const CHEI = Object.keys(TOPICURI);

const SCHEMA = {
  type: 'object',
  additionalProperties: false,
  required: ['items'],
  properties: {
    items: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['topic', 'text', 'raspuns'],
        properties: { topic: { type: 'string', enum: CHEI }, text: { type: 'string' }, raspuns: { type: 'string' } },
      },
    },
  },
};

const SYSTEM = `Ești un învățător cu experiență din România care le dă părinților idei scurte, ca să vorbească acasă cu copilul (clasele I–IV) despre lecția tocmai învățată.
Scrii pentru părinți ocupați: fiecare idee se citește în 10 secunde și se face în 2–5 minute, fără materiale speciale.

Reguli:
- Doar limba română corectă, cu diacritice. Te adresezi părintelui cu „dumneavoastră” (de ex. „Întrebați-l…”, „Rugați-o…”); pentru copil folosește forma neutră „copilul” sau verbe fără gen când se poate.
- Conținutul să fie exact pe lecția dată și potrivit clasei. Verifică fiecare calcul și fiecare răspuns.
- Fără nume de persoane reale, fără mărci, fără ecrane (nu trimiteți copilul la telefon sau la televizor).
- Tonul: cald, încurajator, fără presiune și fără note.

Pentru fiecare topic scrie exact 2 idei diferite:
- "intrebare": o întrebare concretă din lecție, cu un singur răspuns corect; „raspuns” = răspunsul corect, scurt.
- "explica": copilul îi explică părintelui ceva din lecție, ca și cum ar fi el învățătorul; „raspuns” = ce ar trebui să spună, pe scurt.
- "acasa": o activitate cu lucruri din casă legată de lecție; „raspuns” = "".
- "afara": o activitate la plimbare, în parc sau pe drum; „raspuns” = "".
- "bucatarie": o activitate în bucătărie sau la cumpărături; „raspuns” = "".
- "joc": un joc oral de 5 minute, pe rând părinte–copil; „raspuns” = "".
- "poveste": o poveste, o întrebare de imaginație sau un desen legat de lecție; „raspuns” = "".
- "gandire": o întrebare deschisă, de gândire, fără un singur răspuns corect; „raspuns” = "".
Fiecare „text” are cel mult 220 de caractere.`;

/** Șablonul de rezervă: din exercițiile lecției și idei generale pe materie. */
function sablon(lessonId) {
  const l = catalog().lectii.get(lessonId);
  if (!l) return [];
  const t = l.titlu;
  const ex = exemple(lessonId, 4);
  const mate = l.subject === 'matematica';
  return [
    ...ex.slice(0, 2).map((e) => ({ topic: 'intrebare', text: `Întrebați-l: „${e.intrebare}”`, raspuns: e.raspuns })),
    { topic: 'explica', text: `Rugați-l să vă explice ce a învățat la „${t}”, ca și cum el ar fi învățătorul, iar dumneavoastră elevul.`, raspuns: '' },
    { topic: 'joc', text: ex[2] ? `Jucați „Cine răspunde primul”: puneți pe rând întrebări ca aceasta: „${ex[2].intrebare}”. Apoi îl lăsați pe el să vă întrebe.` : `Jucați „Cine răspunde primul” cu întrebări despre „${t}”, pe rând.`, raspuns: '' },
    mate
      ? { topic: 'acasa', text: `Căutați prin casă lucruri pe care le puteți număra, compara sau măsura și legați-le de lecția „${t}”.`, raspuns: '' }
      : { topic: 'acasa', text: `Alegeți împreună o carte din casă și căutați în ea exemple pentru lecția „${t}”.`, raspuns: '' },
    mate
      ? { topic: 'bucatarie', text: 'La cumpărături, lăsați copilul să citească prețurile și să spună care produs costă mai mult.', raspuns: '' }
      : { topic: 'bucatarie', text: 'Faceți împreună lista de cumpărături: copilul scrie, dumneavoastră dictați.', raspuns: '' },
    { topic: 'gandire', text: `Întrebați-l: „Unde crezi că ne folosește în viața de zi cu zi ce ai învățat la «${t}»?”`, raspuns: '' },
  ];
}

const salvate = (lessonId) => {
  const r = one('SELECT items FROM discutii WHERE lesson = ?', lessonId);
  return r ? JSON.parse(r.items) : null;
};

/** Le cere lui Claude pentru o lecție și le păstrează. Întoarce lista (sau null dacă nu se poate). */
const inLucru = new Map();
function genereaza(lessonId) {
  if (inLucru.has(lessonId)) return inLucru.get(lessonId);
  const p = (async () => {
    const deja = salvate(lessonId);
    if (deja && one("SELECT sursa FROM discutii WHERE lesson = ?", lessonId)?.sursa === 'ai') return deja;
    const cl = AI.client();
    const l = catalog().lectii.get(lessonId);
    if (!cl || !l) return null;
    const exe = exemple(lessonId, 6);
    const CLASE = ['', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
    const mesaj = `Lecția: „${l.titlu}” (${l.materie}, ${CLASE[l.grade]}), din unitatea „${l.unitate}”.\nExerciții din lecție, ca exemplu de nivel:\n${exe.map((e) => `- ${e.intrebare} → ${e.raspuns}`).join('\n') || '(fără exemple)'}`;
    try {
      const r = await cl.beta.messages.create({
        model: AI.MODEL,
        max_tokens: 8000,
        thinking: { type: 'adaptive' },
        output_config: { effort: 'low', format: { type: 'json_schema', schema: SCHEMA } },
        betas: ['server-side-fallback-2026-07-01'],
        fallbacks: 'default',
        system: SYSTEM,
        messages: [{ role: 'user', content: mesaj }],
      });
      if (r.stop_reason === 'refusal' || r.stop_reason === 'max_tokens') return null;
      const date = JSON.parse(r.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
      const items = (date.items || [])
        .filter((x) => CHEI.includes(x.topic) && x.text)
        .map((x) => ({ topic: x.topic, text: String(x.text).slice(0, 300), raspuns: String(x.raspuns || '').slice(0, 160) }));
      if (items.length < 6) return null;
      run("INSERT INTO discutii (lesson, items, sursa) VALUES (?, ?, 'ai') ON CONFLICT (lesson) DO UPDATE SET items = excluded.items, sursa = 'ai', created_at = datetime('now')", lessonId, JSON.stringify(items));
      return items;
    } catch (e) {
      console.error('Discuții AI:', lessonId, e.message);
      return null;
    }
  })().finally(() => inLucru.delete(lessonId));
  inLucru.set(lessonId, p);
  return p;
}

/** Ideile pentru o lecție: cele salvate, altfel șablonul (și pornim generarea pentru data viitoare). */
function ideiLectie(lessonId) {
  const s = salvate(lessonId);
  if (s) return s;
  if (AI.disponibil()) genereaza(lessonId);
  return sablon(lessonId);
}

/** 3 idei din topicuri diferite: mereu o întrebare, plus două topicuri prin rotație (dupa = al câtelea mesaj). */
function alege(lessonId, dupa = 0) {
  const items = ideiLectie(lessonId);
  const pe = new Map();
  for (const x of items) pe.set(x.topic, [...(pe.get(x.topic) || []), x]);
  const altele = CHEI.filter((k) => k !== 'intrebare' && pe.has(k));
  const ales = [];
  const intreb = pe.get('intrebare');
  if (intreb) ales.push(intreb[dupa % intreb.length]);
  for (let k = 0; k < altele.length && ales.length < 3; k++) {
    const t = altele[(dupa * 2 + k) % altele.length];
    const lista = pe.get(t);
    ales.push(lista[Math.floor(dupa / altele.length) % lista.length]);
  }
  return ales.map((x) => ({ ...x, icon: TOPICURI[x.topic].icon, nume: TOPICURI[x.topic].nume }));
}

/** Pentru administrator: generează pentru toate lecțiile care nu au încă (una câte una, în fundal). */
let lot = null;
function genereazaToate() {
  if (lot) return lot.stare;
  const ids = [...catalog().lectii.keys()].filter((id) => one("SELECT sursa FROM discutii WHERE lesson = ?", id)?.sursa !== 'ai');
  const stare = { total: ids.length, gata: 0, esuate: 0 };
  lot = { stare };
  (async () => {
    for (const id of ids) {
      const r = await genereaza(id);
      r ? stare.gata++ : stare.esuate++;
    }
  })().finally(() => (lot = null));
  return stare;
}
const stareLot = () => ({ ruleaza: !!lot, ...(lot?.stare || {}), cuAi: one("SELECT COUNT(*) AS n FROM discutii WHERE sursa = 'ai'").n, lectii: catalog().lectii.size, disponibil: AI.disponibil() });

module.exports = { TOPICURI, SCHEMA, sablon, genereaza, ideiLectie, alege, genereazaToate, stareLot };
