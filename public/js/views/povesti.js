// Povești de citit cu clasa, pe tablă: pagini ilustrate, citire cu voce tare (propoziția citită e
// evidențiată), apoi întrebări de înțelegere. Răspunsurile corecte hrănesc mascota clasei.
import { api } from '../api.js';
import { h, pageHead, toast } from '../ui.js';
import { POVESTI } from '../povesti-date.js';
import { desenMascota } from './mascota.js';

const CLASE = ['', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
const VOCE = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
if (VOCE) speechSynthesis.getVoices();
const voceRo = () => speechSynthesis.getVoices().find((v) => v.lang.replace('_', '-').toLowerCase() === 'ro-ro') || speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('ro'));
const oprireVoce = () => VOCE && speechSynthesis.cancel();
const fara = (t) => t.replace(/\p{Extended_Pictographic}|️|‍/gu, ' ').replace(/[„”«»"]/g, '').replace(/\s+/g, ' ').trim();
const propozitii = (t) => t.match(/[^.!?…]+[.!?…]+[”"]?|[^.!?…]+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
let audio;
function ton(f, d = 0.15, t = 0, v = 0.2) {
  try {
    audio ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = 'triangle';
    o.frequency.value = f;
    const s = audio.currentTime + t;
    g.gain.setValueAtTime(v, s);
    g.gain.exponentialRampToValueAtTime(0.001, s + d);
    o.connect(g).connect(audio.destination);
    o.start(s);
    o.stop(s + d);
  } catch {
    /* fără sunet */
  }
}

export async function povestiPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const scena = h('div', { class: 'pov-scena' });
  let marimeText = Number(localStorage.getItem('povesti:marime') || 1);

  function lista() {
    oprireVoce();
    const aClasei = POVESTI.filter((p) => p.clasa === c.grade);
    const altele = POVESTI.filter((p) => p.clasa !== c.grade);
    const carte = (p) => h('button', { class: `pov-carte ${p.clasa === c.grade ? '' : 'alta'}`, onclick: () => citeste(p) },
      h('span', { class: 'pov-carte-ic' }, p.icon), h('b', {}, p.titlu), h('small', {}, `${CLASE[p.clasa]} · ${p.pagini.length} pagini`));
    scena.replaceChildren(
      aClasei.length ? h('div', {}, h('h2', { class: 'pov-sub' }, `📖 Pentru ${CLASE[c.grade] || 'clasa ta'}`), h('div', { class: 'pov-raft' }, aClasei.map(carte))) : null,
      h('div', {}, h('h2', { class: 'pov-sub' }, aClasei.length ? 'Alte povești' : 'Povești'), h('div', { class: 'pov-raft' }, altele.map(carte))),
    );
  }

  function citeste(p, nr = 0) {
    oprireVoce();
    const pag = p.pagini[nr];
    const parti = propozitii(pag.text);
    const textEl = h('div', { class: 'pov-text', style: { fontSize: `${marimeText * 1.5}rem` } }, parti.map((t) => h('span', { class: 'pov-prop' }, `${t} `)));
    let citesc = false;
    const btnVoce = h('button', { class: 'btn btn-lg', disabled: !VOCE, title: VOCE ? '' : 'Browserul nu poate citi cu voce' }, '🔊 Citește');
    btnVoce.onclick = () => {
      if (citesc) {
        oprireVoce();
        citesc = false;
        btnVoce.textContent = '🔊 Citește';
        textEl.querySelectorAll('.pov-prop').forEach((s) => s.classList.remove('acum'));
        return;
      }
      citesc = true;
      btnVoce.textContent = '⏹ Oprește';
      const spans = [...textEl.querySelectorAll('.pov-prop')];
      parti.forEach((t, i) => {
        const u = new SpeechSynthesisUtterance(fara(t));
        u.lang = 'ro-RO';
        u.rate = c.grade <= 2 ? 0.8 : 0.9;
        const v = voceRo();
        if (v) u.voice = v;
        u.onstart = () => spans.forEach((s, j) => s.classList.toggle('acum', j === i));
        if (i === parti.length - 1) u.onend = () => { citesc = false; btnVoce.textContent = '🔊 Citește'; spans.forEach((s) => s.classList.remove('acum')); };
        speechSynthesis.speak(u);
      });
    };
    const marime = (dif) => {
      marimeText = Math.max(0.8, Math.min(1.8, marimeText + dif));
      localStorage.setItem('povesti:marime', String(marimeText));
      textEl.style.fontSize = `${marimeText * 1.5}rem`;
    };
    const ultima = nr === p.pagini.length - 1;
    scena.replaceChildren(
      h('div', { class: 'pov-carte-deschisa' },
        h('div', { class: 'pov-bara' },
          h('button', { class: 'btn', onclick: lista }, '📚 Toate poveștile'),
          h('b', { class: 'pov-titlu' }, `${p.icon} ${p.titlu}`),
          h('span', { class: 'muted' }, `Pagina ${nr + 1} din ${p.pagini.length}`),
          h('span', { class: 'pov-marime' }, h('button', { class: 'btn btn-sm', onclick: () => marime(-0.15), title: 'Litere mai mici' }, 'A−'), h('button', { class: 'btn btn-sm', onclick: () => marime(0.15), title: 'Litere mai mari' }, 'A+'))),
        h('div', { class: 'pov-pagina' },
          h('div', { class: 'pov-ilustratie' }, pag.scena),
          textEl),
        h('div', { class: 'pov-puncte' }, p.pagini.map((_, i) => h('span', { class: i === nr ? 'acum' : i < nr ? 'citit' : '' }))),
        h('div', { class: 'pov-butoane' },
          h('button', { class: 'btn btn-lg', disabled: nr === 0, onclick: () => citeste(p, nr - 1) }, '◀ Înapoi'),
          btnVoce,
          ultima
            ? h('button', { class: 'btn btn-accent btn-lg', onclick: () => intrebari(p) }, '❓ Ce am înțeles?')
            : h('button', { class: 'btn btn-primary btn-lg', onclick: () => citeste(p, nr + 1) }, 'Mai departe ▶'))),
    );
  }

  function intrebari(p) {
    oprireVoce();
    const raspunsuri = [];
    const lista = p.intrebari.map(([prompt, corect, gresite, pagina]) => ({ prompt, corect, pagina, variante: amesteca([corect, ...gresite.split('|')]) }));
    const arata = (i) => {
      if (i >= lista.length) return final(p, raspunsuri);
      const q = lista[i];
      let gata = false;
      const nota = h('div', { class: 'pov-nota' });
      const butoane = q.variante.map((v, k) => h('button', { class: 'pov-varianta', onclick: (e) => {
        if (gata) return;
        gata = true;
        const ok = v === q.corect;
        raspunsuri.push({ prompt: q.prompt, answer: v, correct: ok });
        e.currentTarget.classList.add(ok ? 'bine' : 'gresit');
        if (!ok) butoane.find((b) => b.dataset.v === q.corect)?.classList.add('bine');
        ok ? (ton(660), ton(880, 0.2, 0.1)) : ton(220, 0.3);
        nota.replaceChildren(
          h('b', {}, ok ? '✅ Corect!' : `Răspunsul corect: ${q.corect}`),
          !ok && q.pagina ? h('button', { class: 'btn btn-sm', onclick: () => arataPagina(q.pagina - 1, () => arata(i)) }, `📖 Recitim pagina ${q.pagina}`) : null,
          h('button', { class: 'btn btn-primary', onclick: () => arata(i + 1) }, i + 1 < lista.length ? 'Următoarea întrebare ▶' : 'Gata ▶'),
        );
      }, 'data-v': v }, h('span', { class: 'pov-litera' }, 'ABCD'[k]), v));
      scena.replaceChildren(h('div', { class: 'pov-intrebari' },
        h('div', { class: 'pov-bara' }, h('b', { class: 'pov-titlu' }, `${p.icon} ${p.titlu}`), h('span', { class: 'muted' }, `Întrebarea ${i + 1} din ${lista.length}`)),
        h('div', { class: 'pov-intrebare' }, q.prompt, VOCE ? h('button', { class: 'btn btn-sm', title: 'Citește întrebarea', onclick: () => { oprireVoce(); [q.prompt, ...q.variante].forEach((t) => { const u = new SpeechSynthesisUtterance(fara(t)); u.lang = 'ro-RO'; const vo = voceRo(); if (vo) u.voice = vo; speechSynthesis.speak(u); }); } }, '🔊') : null),
        h('div', { class: 'pov-variante' }, butoane),
        nota));
    };
    // o privire înapoi în poveste, fără să pierdem întrebarea
    function arataPagina(nr, inapoi) {
      const pag = p.pagini[nr];
      scena.replaceChildren(h('div', { class: 'pov-carte-deschisa' },
        h('div', { class: 'pov-bara' }, h('b', { class: 'pov-titlu' }, `${p.icon} ${p.titlu}`), h('span', { class: 'muted' }, `Pagina ${nr + 1}`)),
        h('div', { class: 'pov-pagina' }, h('div', { class: 'pov-ilustratie' }, pag.scena), h('div', { class: 'pov-text', style: { fontSize: `${marimeText * 1.5}rem` } }, pag.text)),
        h('div', { class: 'pov-butoane' }, h('button', { class: 'btn btn-primary btn-lg', onclick: inapoi }, '◀ Înapoi la întrebare'))));
    }
    arata(0);
  }

  async function final(p, raspunsuri) {
    const bune = raspunsuri.filter((r) => r.correct).length;
    const stele = bune === raspunsuri.length ? 3 : bune >= raspunsuri.length - 1 ? 2 : bune > 0 ? 1 : 0;
    if (stele >= 2) [523, 659, 784, 1047].forEach((f, i) => ton(f, 0.25, i * 0.12, 0.25));
    const mascotaEl = h('div');
    scena.replaceChildren(h('div', { class: 'pov-final' },
      h('div', { class: 'pov-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
      h('h2', {}, stele === 3 ? 'Bravo! Ați înțeles totul!' : stele === 2 ? 'Foarte bine!' : 'Mai citim o dată?'),
      h('p', { class: 'pov-scor' }, `${bune} din ${raspunsuri.length} răspunsuri corecte`),
      mascotaEl,
      h('div', { class: 'pov-butoane' },
        h('button', { class: 'btn btn-lg', onclick: () => citeste(p, 0) }, '🔁 Citim din nou'),
        h('button', { class: 'btn btn-primary btn-lg', onclick: lista }, '📚 Altă poveste'))));
    try {
      const r = await api.post(`/classes/${c.id}/poveste`, { titlu: p.titlu, raspunsuri });
      const m = r.mascota;
      if (m?.aleasa && r.salvat && bune) mascotaEl.replaceChildren(h('div', { class: 'mascota-dupa' }, desenMascota(m, 60), h('div', {}, h('b', {}, `${m.nume} a primit ${bune} ${bune === 1 ? 'răspuns corect' : 'răspunsuri corecte'}! 😋`), m.urmatoarea ? h('div', { class: 'muted small' }, `Mai sunt ${m.urmatoarea.lipsa} până la „${m.urmatoarea.nume}”.`) : null)));
    } catch (ex) {
      if (ex.status !== 0) toast(ex.message, 'error');
    }
  }

  lista();
  const pagina = h('div', { class: 'pov-pagina-mare' },
    pageHead('📚 Povești de citit', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Povești' }],
      sub: 'Citiți împreună pe tablă, apoi răspundeți la întrebări. Răspunsurile corecte hrănesc mascota clasei.',
      actions: [h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : pagina.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg')],
    }),
    scena);
  // vocea se oprește când pleci din pagină
  const veghe = setInterval(() => {
    if (!document.body.contains(scena)) {
      oprireVoce();
      clearInterval(veghe);
    }
  }, 1000);
  return pagina;
}
