// Povești de citit cu clasa, pe tablă: pagini ilustrate, citire cu voce tare (propoziția citită e
// evidențiată), apoi întrebări de înțelegere. Răspunsurile corecte hrănesc mascota clasei.
import { api } from '../api.js';
import { h, pageHead, toast, modal } from '../ui.js';
import { cartiScoala as cartiClasa, DIFICULTATI, textCarte } from '../carti/index.js';
import { faraSarbatori, filtreazaSarbatori } from '../sarbatori.js';
import { desenMascota } from './mascota.js';
import { sunet, confetti } from '../sunete.js';
import { areVoce, citeste as citesteVoce, opreste as opresteVocea, sfatVoce } from '../voce.js';
import { VOCE_POVESTI } from '../voce-inregistrata.mjs'; // Geo citește poveștile (până are fișierul, Kooli)
import { scenaAdevarata } from '../adevarate/scene.js';

/** Fereastra care explică de ce nu se aude vocea și cum se rezolvă. */
export function arataSfatVoce(motiv) {
  const s = sfatVoce(motiv);
  const btn = h('button', { class: 'btn btn-primary' }, 'Am înțeles');
  const m = modal({ title: `🔇 ${s.titlu}`, body: h('div', {}, h('p', {}, s.text), h('ol', {}, s.pasi.map((p) => h('li', {}, p)))), actions: [btn] });
  btn.onclick = m.close;
}

const CLASE = ['', 'clasa I', 'clasa a II-a', 'clasa a III-a', 'clasa a IV-a'];
const VOCE = areVoce;
const oprireVoce = () => opresteVocea();
const fara = (t) => t.replace(/\p{Extended_Pictographic}|️|‍/gu, ' ').replace(/[„”«»"]/g, '').replace(/\s+/g, ' ').trim();
const propozitii = (t) => t.match(/[^.!?…]+[.!?…]+[”"]?|[^.!?…]+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
// poveștile adevărate: punctul dintre cifre („2.600 de ani”) nu încheie propoziția (la fel în scripts/voci-texte.mjs)
const propozitiiAdevarate = (t) => t.match(/(?:[^.!?…]|(?<=\d)\.(?=\d))+[.!?…]+[”"]?|(?:[^.!?…]|(?<=\d)\.(?=\d))+$/g)?.map((x) => x.trim()).filter(Boolean) || [t];
const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};
export async function povestiPagina({ params }) {
  const d = await api.get(`/classes/${params.id}`);
  const c = d.class;
  const scena = h('div', { class: 'pov-scena' });
  let marimeText = Number(localStorage.getItem('povesti:marime') || 1);

  // raftul: clasa, dificultatea și căutarea rămân alese pe acest dispozitiv
  let clasaAleasa = Number(localStorage.getItem(`carti:clasa:${c.id}`)) || Math.min(4, Math.max(1, c.grade || 1));
  let difAleasa = Number(localStorage.getItem('carti:dif')) || 0;
  let cauta = '';
  const citite = () => new Set(JSON.parse(localStorage.getItem(`carti:citite:${c.id}`) || '[]'));
  const marcheazaCitita = (p) => {
    const s = citite();
    s.add(p.id);
    localStorage.setItem(`carti:citite:${c.id}`, JSON.stringify([...s]));
  };

  // 📚 cărțile sau 🇷🇴 poveștile adevărate (aceleași ca acasă): alegerea rămâne pe acest dispozitiv
  let mod = localStorage.getItem(`carti:mod:${c.id}`) === 'adevarate' ? 'adevarate' : 'carti';
  let temaAdevarata = null;
  let clasaAdevarata = Math.min(4, Math.max(0, c.grade ?? 1));
  let toateAdevarate = false;
  const moduri = () => h('div', { class: 'carti-moduri' },
    [['carti', '📚 Cărți cu întrebări'], ['adevarate', '🇷🇴 Povești adevărate']].map(([k, t]) => h('button', { class: `btn ${mod === k ? 'btn-primary' : ''}`, onclick: () => { mod = k; localStorage.setItem(`carti:mod:${c.id}`, k); lista(); } }, t)));

  // o poveste adevărată în forma cititorului de pe tablă: scenele desenate în cod devin elemente
  const pentruTabla = (p) => ({ ...p, pagini: p.pagini.map((g) => ({ ...g, scenaText: g.scena, scena: h('div', { class: 'ad-scena-scoala' }, scenaAdevarata(h, g.scena, p.id)), adevarata: true })) });

  // 🎨 ilustrațiile de carte (desenate din cod): se încarcă o dată; până atunci, sau dacă nu merg, rămâne scena veche
  let modIlustratii = null;
  import('../ilustratii/index.mjs').then((m) => { modIlustratii = m; }).catch((e) => console.warn('ilustrații', e));
  const ilustratiiCarti = new Map();
  const scenaPagina = (p, nr) => {
    const pag = p.pagini[nr];
    if (modIlustratii) {
      try {
        if (!ilustratiiCarti.has(p.id)) ilustratiiCarti.set(p.id, modIlustratii.ilustratiiCarte({ ...p, pagini: p.pagini.map((g) => ({ scena: g.scenaText ?? g.scena, text: g.text })) }, { timp: 'zi' }));
        return h('div', { class: 'pov-ilustratie ilustrata', html: ilustratiiCarti.get(p.id)(nr) });
      } catch (e) {
        console.warn('ilustrație', e);
      }
    }
    return h('div', { class: `pov-ilustratie ${pag.adevarata ? 'adevarata' : ''}` }, pag.scena);
  };

  async function listaAdevarate() {
    const { MATERII: TOATE_TEMELE, povestiMaterie: dinTema } = await import('../adevarate/index.js');
    // 🕯️ fără „Biblia și credințele lumii” și fără poveștile despre sărbătorile religioase, dacă școala le-a oprit
    const MATERII = faraSarbatori() ? TOATE_TEMELE.filter((x) => x.id !== 'credinte') : TOATE_TEMELE;
    const povestiMaterie = async (id) => filtreazaSarbatori(await dinTema(id), textCarte);
    const cit = citite();
    const m = MATERII.find((x) => x.id === temaAdevarata);
    if (!m) {
      const liste = await Promise.all(MATERII.map((x) => povestiMaterie(x.id)));
      return scena.replaceChildren(moduri(),
        h('p', { class: 'muted' }, 'Povești despre lucruri care s-au întâmplat sau există cu adevărat: istoria românilor și a lumii, natura României, credințele oamenilor, cum funcționează lucrurile din jur. Fiecare se termină cu întrebări. Alegeți o temă:'),
        h('div', { class: 'ad-teme-scoala' }, MATERII.map((x, i) => {
          const n = liste[i].filter((p) => cit.has(p.id)).length;
          return h('button', { class: 'ad-tema-scoala', onclick: () => { temaAdevarata = x.id; toateAdevarate = false; lista(); } },
            h('span', { class: 'ic' }, x.ic), h('b', {}, x.nume), h('small', {}, x.desc),
            h('small', {}, n ? `${n} din ${liste[i].length} citite` : `${liste[i].length}${liste[i].length % 100 >= 20 || liste[i].length % 100 === 0 ? ' de' : ''} povești`));
        })));
    }
    const toate = await povestiMaterie(m.id);
    const l = toateAdevarate ? toate : toate.filter((p) => p.clasa === clasaAdevarata);
    const numeClasa = (k) => (k === 0 ? 'CP' : CLASE[k].replace('clasa', 'Clasa'));
    scena.replaceChildren(moduri(),
      h('div', { class: 'carti-filtre' },
        h('div', { class: 'carti-rand' },
          h('button', { class: 'btn', onclick: () => { temaAdevarata = null; lista(); } }, '← Toate temele'),
          h('b', {}, `${m.ic} ${m.nume}`)),
        h('div', { class: 'carti-rand' },
          [0, 1, 2, 3, 4].map((k) => h('button', { class: `carti-filtru ${!toateAdevarate && k === clasaAdevarata ? 'ales' : ''}`, onclick: () => { clasaAdevarata = k; toateAdevarate = false; lista(); } }, numeClasa(k))),
          h('button', { class: `carti-filtru ${toateAdevarate ? 'ales' : ''}`, onclick: () => { toateAdevarate = true; lista(); } }, m.cronologic ? '🕰️ Toate, în ordinea timpului' : '📚 Toate'))),
      h('div', { class: 'pov-raft' }, l.length ? l.map((p) => h('button', { class: `carte-chenar ${cit.has(p.id) ? 'citita' : ''}`, onclick: () => citeste(pentruTabla(p)), title: p.titlu },
        cit.has(p.id) ? h('span', { class: 'carte-bifa', title: 'Ați citit-o' }, '✓') : null,
        m.cronologic && p.an ? h('small', { class: 'ad-an-scoala' }, `🕰️ ${p.an}`) : null,
        h('span', { class: 'pov-carte-ic' }, p.icon),
        h('b', { class: 'carte-nume' }, p.titlu),
        h('span', { class: 'carte-jos' }, h('small', {}, `${toateAdevarate ? `${numeClasa(p.clasa)} · ` : ''}${p.pagini.length} pagini · ${p.intrebari.length} întrebări`))))
        : [h('p', { class: 'muted' }, 'La această clasă nu sunt încă povești din tema asta. Apăsați „Toate”.')]));
  }

  async function lista() {
    oprireVoce();
    if (mod === 'adevarate') return listaAdevarate();
    const raft = h('div', { class: 'pov-raft' }, h('p', { class: 'muted se-incarca' }, 'Se încarcă biblioteca…'));
    const numar = h('span', { class: 'muted small' });
    const filtru = (val, eticheta, activ, on, cls = '') => h('button', { class: `carti-filtru ${cls} ${activ ? 'ales' : ''}`, onclick: on }, eticheta);
    const deseneazaFiltre = () =>
      h('div', { class: 'carti-filtre' },
        h('div', { class: 'carti-rand' }, [1, 2, 3, 4].map((g) => filtru(g, CLASE[g].replace('clasa', 'Clasa'), g === clasaAleasa, () => { clasaAleasa = g; localStorage.setItem(`carti:clasa:${c.id}`, g); lista(); }))),
        h('div', { class: 'carti-rand' },
          filtru(0, '📚 Toate', difAleasa === 0, () => { difAleasa = 0; localStorage.setItem('carti:dif', 0); lista(); }),
          ...Object.values(DIFICULTATI).map((d) => filtru(d.id, h('span', {}, h('i', { class: `bulina ${d.culoare}` }), ` ${d.nume}`), difAleasa === d.id, () => { difAleasa = d.id; localStorage.setItem('carti:dif', d.id); lista(); })),
          h('input', { class: 'carti-cauta', type: 'search', placeholder: '🔍 Caută o carte…', value: cauta, oninput: (e) => { cauta = e.target.value; umple(); } }),
          numar));
    scena.replaceChildren(moduri(), deseneazaFiltre(), raft);
    const toate = await cartiClasa(clasaAleasa);
    function umple() {
      const cit = citite();
      // căutarea nu ține cont de diacritice: „soarecele” găsește „Șoarecele”
      const simplu = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
      const q = simplu(cauta.trim());
      const vazute = toate.filter((p) => (!difAleasa || p.dificultate === difAleasa) && (!q || simplu(p.titlu).includes(q)));
      numar.textContent = `${vazute.length} ${vazute.length === 1 ? 'carte' : 'cărți'} · ${toate.filter((p) => cit.has(p.id)).length} citite`;
      raft.replaceChildren(...(vazute.length ? vazute.map((p) => {
        const d = DIFICULTATI[p.dificultate];
        return h('button', { class: `carte-chenar ${cit.has(p.id) ? 'citita' : ''}`, onclick: () => citeste(p), title: `${p.titlu} · ${d.nume}` },
          cit.has(p.id) ? h('span', { class: 'carte-bifa', title: 'Ați citit-o' }, '✓') : null,
          h('span', { class: 'pov-carte-ic' }, p.icon),
          h('b', { class: 'carte-nume' }, p.titlu),
          h('span', { class: 'carte-jos' }, h('i', { class: `bulina ${d.culoare}`, title: d.nume }), h('small', {}, `${d.nume} · ${p.pagini.length} pagini`)));
      }) : [h('p', { class: 'muted' }, 'Nicio carte nu se potrivește.')]));
    }
    umple();
  }

  function citeste(p, nr = 0) {
    oprireVoce();
    const pag = p.pagini[nr];
    const parti = pag.adevarata ? propozitiiAdevarate(pag.text) : propozitii(pag.text);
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
      const gata = () => { citesc = false; btnVoce.textContent = '🔊 Citește'; spans.forEach((s) => s.classList.remove('acum')); };
      citesteVoce(parti.map(fara), {
        voce: VOCE_POVESTI,
        rate: c.grade <= 2 ? 0.8 : 0.9,
        onPropozitie: (i) => spans.forEach((s, j) => s.classList.toggle('acum', j === i)),
        onGata: gata,
        onEroare: (motiv) => { gata(); arataSfatVoce(motiv); },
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
          h('button', { class: 'btn', onclick: lista }, p.adevarata ? '🇷🇴 Toate poveștile' : '📚 Toate cărțile'),
          h('b', { class: 'pov-titlu' }, `${p.icon} ${p.titlu}`),
          h('span', { class: 'muted' }, `Pagina ${nr + 1} din ${p.pagini.length}`),
          h('span', { class: 'pov-marime' }, h('button', { class: 'btn btn-sm', onclick: () => marime(-0.15), title: 'Litere mai mici' }, 'A−'), h('button', { class: 'btn btn-sm', onclick: () => marime(0.15), title: 'Litere mai mari' }, 'A+'))),
        h('div', { class: 'pov-pagina' },
          scenaPagina(p, nr),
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
        sunet(ok ? 'corect' : 'gresit');
        nota.replaceChildren(
          h('b', {}, ok ? '✅ Corect!' : `Răspunsul corect: ${q.corect}`),
          !ok && q.pagina ? h('button', { class: 'btn btn-sm', onclick: () => arataPagina(q.pagina - 1, () => arata(i)) }, `📖 Recitim pagina ${q.pagina}`) : null,
          h('button', { class: 'btn btn-primary', onclick: () => arata(i + 1) }, i + 1 < lista.length ? 'Următoarea întrebare ▶' : 'Gata ▶'),
        );
      }, 'data-v': v }, h('span', { class: 'pov-litera' }, 'ABCD'[k]), v));
      scena.replaceChildren(h('div', { class: 'pov-intrebari' },
        h('div', { class: 'pov-bara' }, h('b', { class: 'pov-titlu' }, `${p.icon} ${p.titlu}`), h('span', { class: 'muted' }, `Întrebarea ${i + 1} din ${lista.length}`)),
        h('div', { class: 'pov-intrebare' }, q.prompt, VOCE ? h('button', { class: 'btn btn-sm', title: 'Citește întrebarea', onclick: () => citesteVoce([q.prompt, ...q.variante].map(fara), { voce: VOCE_POVESTI, onEroare: arataSfatVoce }) }, '🔊') : null),
        h('div', { class: 'pov-variante' }, butoane),
        nota));
    };
    // o privire înapoi în poveste, fără să pierdem întrebarea
    function arataPagina(nr, inapoi) {
      const pag = p.pagini[nr];
      scena.replaceChildren(h('div', { class: 'pov-carte-deschisa' },
        h('div', { class: 'pov-bara' }, h('b', { class: 'pov-titlu' }, `${p.icon} ${p.titlu}`), h('span', { class: 'muted' }, `Pagina ${nr + 1}`)),
        h('div', { class: 'pov-pagina' }, scenaPagina(p, nr), h('div', { class: 'pov-text', style: { fontSize: `${marimeText * 1.5}rem` } }, pag.text)),
        h('div', { class: 'pov-butoane' }, h('button', { class: 'btn btn-primary btn-lg', onclick: inapoi }, '◀ Înapoi la întrebare'))));
    }
    arata(0);
  }

  async function final(p, raspunsuri) {
    marcheazaCitita(p);
    const bune = raspunsuri.filter((r) => r.correct).length;
    const stele = bune === raspunsuri.length ? 3 : bune >= raspunsuri.length - 1 ? 2 : bune > 0 ? 1 : 0;
    if (stele >= 2) (sunet('fanfara'), confetti());
    const mascotaEl = h('div');
    scena.replaceChildren(h('div', { class: 'pov-final' },
      h('div', { class: 'pov-stele' }, '⭐'.repeat(stele) + '☆'.repeat(3 - stele)),
      h('h2', {}, stele === 3 ? 'Bravo! Ați înțeles totul!' : stele === 2 ? 'Foarte bine!' : 'Mai citim o dată?'),
      h('p', { class: 'pov-scor' }, `${bune} din ${raspunsuri.length} răspunsuri corecte`),
      p.fapt ? h('p', { class: 'ad-fapt-scoala' }, h('b', {}, '💡 Știați că? '), p.fapt) : null,
      mascotaEl,
      h('div', { class: 'pov-butoane' },
        h('button', { class: 'btn btn-lg', onclick: () => citeste(p, 0) }, '🔁 Citim din nou'),
        h('button', { class: 'btn btn-primary btn-lg', onclick: lista }, p.adevarata ? '🇷🇴 Altă poveste' : '📚 Altă carte'))));
    try {
      const r = await api.post(`/classes/${c.id}/poveste`, { titlu: p.titlu, raspunsuri });
      const m = r.mascota;
      if (m?.aleasa && r.salvat && bune) mascotaEl.replaceChildren(h('div', { class: 'mascota-dupa' }, desenMascota(m, 60), h('div', {}, h('b', {}, `${m.nume} a primit ${bune} ${bune === 1 ? 'răspuns corect' : 'răspunsuri corecte'}! 😋`), m.urmatoarea ? h('div', { class: 'muted small' }, `Mai sunt ${m.urmatoarea.lipsa} până la „${m.urmatoarea.nume}”.`) : null)));
    } catch (ex) {
      if (ex.status !== 0) toast(ex.message, 'error');
    }
  }

  // ⚡ Kooli Fulger: benzile desenate, pe tablă; implicit volumul clasei, dar învățătorul le poate alege pe toate
  async function benzi() {
    oprireVoce();
    const { raftBenzi } = await import('../benzi-cititor.js');
    raftBenzi(scena, { clasa: c.grade ?? 0, cine: `clasa-${c.id}`, toateVolumele: true, inapoi: lista });
  }

  lista();
  const pagina = h('div', { class: 'pov-pagina-mare' },
    pageHead('📚 Cărți de citit', {
      crumbs: [{ label: c.name, href: `/clasa/${c.id}` }, { label: 'Cărți' }],
      sub: 'Alegeți o carte după clasă și dificultate (🟢 ușor, 🔵 normal, 🔴 greu) sau o poveste adevărată (istorie, natură, credințe, cum funcționează lucrurile). Citiți împreună pe tablă, apoi răspundeți la întrebări. Răspunsurile corecte hrănesc mascota clasei.',
      actions: [h('button', { class: 'btn btn-primary', title: 'Benzi desenate animate cu Kooli super-erou: un episod nou în fiecare luni', onclick: benzi }, '⚡ Kooli Fulger'), h('button', { class: 'btn', onclick: () => (document.fullscreenElement ? document.exitFullscreen() : pagina.requestFullscreen?.().catch(() => {})) }, '⛶ Ecran întreg')],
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
