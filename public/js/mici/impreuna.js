// 🧸 „Împreună”: conținutul pentru cei mici, de citit de părinte cu copilul (în zona părintelui, după poarta lui).
// Textele sunt gata, vocea lui Kooli vine după înregistrare: până atunci, părintele citește, iar copilul ascultă,
// răspunde arătând cu degetul și face mișcarea. La 2–5 ani, ecranul e mai bun *împreună cu un adult*.
// Conținutul: public/js/mici/continut/ (ideea zilei pe 36 de săptămâni, tot anul școlar, povești, rutine, emoții, siguranță).
import { h, alCui } from '../ui.js';
import { temaDupaData } from './frigider.mjs';

const ZILE = ['Luni', 'Marți', 'Miercuri', 'Joi', 'Vineri'];
const FILE = [['zi', '☀️ Ideea zilei'], ['povesti', '📖 Povești'], ['rutine', '🧼 Rutine'], ['emotii', '😊 Emoții'], ['siguranta', '🚦 Siguranță']];
const CONTINUT = new Map(); // pe vârsta poveștilor (3, 4, 5 sau 6)

async function incarca(v) {
  if (CONTINUT.has(v)) return CONTINUT.get(v);
  const [zile, res, povesti] = await Promise.all([
    import('./continut/ideea-zilei-toate.mjs').then((m) => m.saptamani()),
    import('./continut/rutine-emotii-siguranta.mjs'),
    // 📖 cele 36 de săptămâni, la vârsta copilului: 3 sau 4 ani (în săptămânile 14–36, 5 pe săptămână); la 5 și 6 ani,
    // ale lor (una pe săptămână, mai lungi) și, după ele, cele de 6/5 și de 4 ani (varsteDeCitit, ca la grupa mare)
    import('./continut/povesti-toate.mjs').then(async (m) => ({ lista: await (v >= 5 ? m.toate(m.varsteDeCitit(v)) : m.toate(v)), aZilei: m.aZilei }))]);
  const c = { saptamani: zile, rutine: res.RUTINE, emotii: res.EMOTII, siguranta: res.SIGURANTA, povesti: povesti.lista, aZilei: povesti.aZilei };
  CONTINUT.set(v, c);
  return c;
}

const aziLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const luniAcum = () => { const x = new Date(`${aziLocal()}T12:00:00Z`); x.setUTCDate(x.getUTCDate() - ((x.getUTCDay() + 6) % 7)); return x.toISOString().slice(0, 10); };
/** Săptămâna de început: cea aleasă de părinte în săptămâna aceasta sau tema săptămânii după calendar (aceeași ca pe
 *  Fișa de frigider); altfel cea a anotimpului, altfel prima (testarea v139: se deschidea mereu săptămâna anotimpului). */
function saptamanaImplicita(cheie, saptamani) {
  let ales = null;
  try { ales = JSON.parse(localStorage.getItem(cheie) || 'null'); } catch { ales = null; } // o alegere veche (doar id-ul) nu mai contează
  const salvat = ales && ales.luni === luniAcum() ? saptamani.findIndex((s) => s.id === ales.id) : -1;
  if (salvat >= 0) return salvat;
  const dupaCalendar = saptamani.findIndex((s) => s.id === temaDupaData(aziLocal()));
  if (dupaCalendar >= 0) return dupaCalendar;
  const luna = new Date().getMonth() + 1;
  const dupaAnotimp = [12, 1, 2].includes(luna) ? 'iarna' : [3, 4, 5].includes(luna) ? 'primavara' : [9, 10, 11].includes(luna) ? 'toamna' : null;
  return Math.max(0, saptamani.findIndex((s) => s.id === dupaAnotimp));
}
const ziImplicita = () => { const z = new Date().getDay(); return z >= 1 && z <= 5 ? z : 'weekend'; };

/** Pagina „Împreună”. arata(...copii) pune pagina pe ecran; inapoi() se întoarce la setări. */
export async function impreuna({ arata, inapoi, copil }) {
  arata(h('div', { class: 'm-setari' }, h('p', {}, 'Se încarcă…')));
  let c;
  // 🎨 desenele (pictogramele și ilustrațiile poveștilor) vin în paralel cu textele; fără ele rămân emoji-urile
  const desene = Promise.all([import('../ilustratii/pictograma.mjs'), import('../ilustratii/index.mjs')]).catch((e) => (console.warn('desene', e), []));
  let P = null;
  let IL = null;
  try {
    c = await incarca(Math.min(6, Math.max(3, Number(copil.varsta) || 4)));
    [P, IL] = await desene;
  } catch {
    return arata(h('div', { class: 'm-setari' }, h('p', { class: 'm-eroare' }, 'Nu s-a putut încărca. Verificați internetul.'), h('button', { class: 'm-link', type: 'button', onclick: inapoi }, '← Înapoi la setări')));
  }
  const cheie = `mici:impreuna:${copil.id}`;
  const stare = { fila: 'zi', sapt: saptamanaImplicita(cheie, c.saptamani), zi: ziImplicita(), deschis: null };
  const varsta = Number(copil.varsta) || 4;
  const nume = copil.first_name;

  const alegeri = (valori, actual, f, eticheta) => h('div', { class: 'm-alegeri' }, ...valori.map((v) =>
    h('button', { class: `m-alege ${v === actual ? 'ales' : ''}`, type: 'button', 'aria-pressed': v === actual ? 'true' : 'false', onclick: () => f(v) }, cuDesen(eticheta(v)))));
  /** Desenul unui emoji (pictogramă), sau emoji-ul, dacă nu are încă desen. */
  const ico = (e, cls = 'm-emo-mic', eticheta = '') => {
    const svg = P?.pictograma(e, { eticheta });
    return svg ? h('span', { class: `${cls} m-picto`, html: svg }) : h('span', { class: cls }, e);
  };
  /** Un titlu sau o etichetă „🧩 Joc”: emoji-ul de la început devine desen. */
  const cuDesen = (text) => {
    const m = P && typeof text === 'string' ? text.match(new RegExp(`^(?:${P.EMOJI.source})`, 'u')) : null;
    return m && P.areDesen(m[0]) ? [ico(m[0], 'm-ico-titlu'), text.slice(m[0].length).trimStart()] : [text];
  };
  const sectiune = (titlu, ...x) => h('section', { class: 'm-set' }, titlu ? h('h2', {}, cuDesen(titlu)) : null, ...x.filter(Boolean));
  const potriveste = () => requestAnimationFrame(() => P?.potriveste(document));

  /** 📖 Ilustrațiile unei povești: o scenă desenată pentru fiecare cartonaș (eroul poveștii + ce e pe cartonaș). */
  const ilustratii = new Map();
  function scenePoveste(p) {
    if (!IL || !P || !p.cartonase?.length) return null;
    if (!ilustratii.has(p.id)) {
      // personajele poveștii (din cartonașe, din răspunsurile întrebărilor și din semnul poveștii), cel mult două:
      // intră în scenele cartonașelor care nu au un personaj al lor
      const emo = (t) => String(t || '').match(P.EMOJI) || [];
      const personaj = (e) => IL.REG.piese[e]?.tip === 'personaj';
      const toate = [...p.cartonase.flatMap(emo), ...(p.intrebari || []).flatMap((q) => q.variante.map((v) => v.emoji)), p.emoji];
      const distributie = [...new Set(toate.filter(personaj))].slice(0, 2);
      const pagini = p.cartonase.map((t) => {
        let em = emo(t);
        if (!em.some(personaj)) em = [...distributie, ...em];
        if (!em.some((e) => IL.REG.piese[e])) em = [p.emoji, ...em];
        return { scena: em.join(' '), text: P.faraEmoji(t) };
      });
      try {
        ilustratii.set(p.id, IL.ilustratiiCarte({ id: `mici-${p.id}`, icon: p.emoji, pagini }, { timp: 'zi' }));
      } catch (e) { console.warn('ilustrații', e); ilustratii.set(p.id, null); }
    }
    return ilustratii.get(p.id);
  }
  const scena = (desen, k) => {
    try { return h('div', { class: 'm-ilustratie-imp', html: desen(k) }); } catch { return null; }
  };
  const cititi = (text) => h('p', { class: 'm-citeste' }, text);

  /** O întrebare cu imagini: copilul arată, părintele atinge. Fără X roșu: „Mai încearcă!”, apoi răspunsul. */
  function intrebare(q) {
    if (!q?.variante?.length) return null;
    let incercari = 0;
    const raspuns = h('p', { class: 'm-mic', 'aria-live': 'polite' });
    const butoane = q.variante.map((v, i) => h('button', { class: 'm-varianta-mica', type: 'button', 'aria-label': v.nume, onclick: (e) => {
      if (i === q.corect) {
        e.currentTarget.classList.add('bun');
        raspuns.textContent = `Bravo! ${v.nume[0].toUpperCase()}${v.nume.slice(1)}.`;
        butoane.forEach((b) => (b.disabled = true));
        return;
      }
      incercari++;
      raspuns.textContent = incercari >= 2 && q.indiciu ? `Mai încearcă! ${q.indiciu}` : 'Mai încearcă!';
      if (incercari >= 3) butoane[q.corect].classList.add('arata');
    } }, ico(v.emoji, 'm-emo-mic', v.nume), h('span', {}, v.nume)));
    return h('div', { class: 'm-intrebare-mica' }, cititi(q.intrebare), h('div', { class: 'm-variante-mici' }, ...butoane), raspuns);
  }

  function ideeaZilei() {
    const s = c.saptamani[stare.sapt];
    const z = stare.zi === 'weekend' ? null : s.zile[stare.zi - 1];
    const eticheta = (i) => `${c.saptamani[i].emoji} ${c.saptamani[i].titlu}`;
    const corp = [];
    if (!z) {
      corp.push(sectiune(`🏡 ${s.weekend.titlu}`, h('p', {}, s.weekend.cum), h('p', { class: 'm-mic' }, 'O joacă fără ecran, pentru weekend. De luni începe ziua întâi a săptămânii alese.')));
    } else if (z.recapitulare) {
      corp.push(sectiune(`${z.emoji} Vineri: ce am aflat săptămâna aceasta`, h('p', { class: 'm-idee' }, z.idee), h('p', { class: 'm-mic' }, 'Puneți-i întrebările de mai jos. Copilul arată cu degetul, dumneavoastră atingeți.'), ...z.intrebari.map(intrebare)));
      corp.push(seara(z));
    } else {
      const mic = varsta <= 3 && z.mic?.length;
      corp.push(sectiune(`${z.emoji} Ideea zilei`, h('p', { class: 'm-idee' }, z.idee), z.cuvant_nou ? h('p', { class: 'm-mic' }, `Cuvântul nou: „${z.cuvant_nou}”. Spuneți-l de trei ori, în propoziții diferite.`) : null));
      corp.push(sectiune(`❓ ${z.de_ce.intrebare}`,
        h('p', { class: 'm-mic' }, mic ? 'Pentru 3 ani, varianta scurtă. Citiți rar, cu pauze.' : 'Citiți rar, cu pauze. După „Ce crezi?”, așteptați răspunsul copilului.'),
        ...(mic ? z.mic.map(cititi) : [cititi(z.de_ce.legatura), ...z.de_ce.explicatie.map(cititi), h('p', { class: 'm-citeste m-pauza' }, z.de_ce.pauza), cititi(z.de_ce.lumea_reala)])));
      if (z.miscare) corp.push(sectiune('🎵 Mișcare (un minut)', h('p', {}, z.miscare)));
      corp.push(sectiune('🧩 Joc', intrebare(z.joc)));
      if (z.dimineata) corp.push(sectiune('🌅 Mâine dimineață', h('p', { class: 'm-mic' }, 'O întrebare scurtă, ca să-și amintească ideea de azi:'), intrebare(z.dimineata)));
      corp.push(seara(z));
    }
    return [
      sectiune('Săptămâna', alegeri(c.saptamani.map((_, i) => i), stare.sapt, (i) => { stare.sapt = i; localStorage.setItem(cheie, JSON.stringify({ id: c.saptamani[i].id, luni: luniAcum() })); deseneaza(); }, eticheta),
        h('p', { class: 'm-mic' }, s.pentru_parinte), h('p', { class: 'm-mic' }, `Tema anuală a grădiniței: „${s.tema_anuala}”`),
        alegeri([1, 2, 3, 4, 5, 'weekend'], stare.zi, (v) => { stare.zi = v; deseneaza(); }, (v) => (v === 'weekend' ? 'Weekend' : ZILE[v - 1]))),
      ...corp,
    ];
  }
  const seara = (z) => (z.seara ? sectiune('🌙 Seara, pentru dumneavoastră', h('p', {}, h('b', {}, 'Întrebați-l: '), z.seara.intreaba), h('p', {}, h('b', {}, 'Sfat: '), z.seara.sfat)) : null);

  function povesti() {
    const v = Math.min(6, Math.max(3, varsta));
    const aVarstei = c.povesti; // doar cele încărcate pentru vârsta lui (la 5–6 ani, și cele de 6/5 și 4 ani, după ale lui)
    const ani = (x) => (v >= 5 ? `${x.varsta} ani · ` : '');
    const p = aVarstei.find((x) => x.id === stare.deschis);
    if (p) {
      return [
        h('button', { class: 'm-link', type: 'button', onclick: () => { stare.deschis = null; deseneaza(); } }, '← Toate poveștile'),
        sectiune(`${p.emoji} ${p.titlu}`, h('p', { class: 'm-mic' }, `${ani(p)}Ideea poveștii: ${p.idee}`),
          p.problema ? h('p', { class: 'm-mic' }, `🧩 Problema de rezolvat: ${p.problema}`) : null, ...cuScene(p)),
        sectiune('După poveste', h('p', { class: 'm-mic' }, 'Întrebați-l, iar copilul arată răspunsul:'), ...p.intrebari.map(intrebare)),
        // 🤔 la 5–6 ani: o întrebare fără răspuns greșit, despre ce ar fi făcut copilul în locul eroului
        p.ceAiFiFacut ? sectiune('🤔 Ce ai fi făcut tu?', h('p', { class: 'm-idee' }, p.ceAiFiFacut),
          h('p', { class: 'm-mic' }, 'Aici nu există răspuns greșit. Ascultați-l până la capăt, apoi întrebați: „De ce?” și „Ce s-ar fi întâmplat atunci?”.')) : null,
        cartonase(p),
      ];
    }
    // sus, poveștile săptămânii alese la „☀️ Ideea zilei” (aceleași ca la grupă), cu povestea zilei întâi (⭐, aceeași
    // rotație ca în „🎲 Jocul grupei”); dedesubt, celelalte săptămâni, strânse: se deschid la atingere
    const aleasa = c.saptamani[stare.sapt];
    const ale = aVarstei.filter((x) => x.saptamana === aleasa?.id);
    const zi = stare.zi === 'weekend' ? null : stare.zi;
    const deAzi = zi ? c.aZilei(ale, v, zi) : null;
    const nr = (n) => `${n} ${n === 1 ? 'poveste' : 'povești'}`;
    const buton = (x, sub) => h('button', { class: 'm-poveste-btn', type: 'button', onclick: () => { stare.deschis = x.id; deseneaza(); window.scrollTo(0, 0); } },
      ico(x.emoji), h('span', {}, h('b', {}, x.titlu), h('br'), h('span', { class: 'm-mic' }, ani(x) + sub)));
    const altele = c.saptamani.filter((s) => s.id !== aleasa?.id).map((s) => [s, aVarstei.filter((x) => x.saptamana === s.id)]).filter(([, l]) => l.length);
    return [
      sectiune(null, h('p', {}, v >= 5 ? `Povești scrise pentru ${v} ani, mai lungi (5–7 minute de citit cu voce tare), fiecare cu o problemă de rezolvat și o întrebare „Ce ai fi făcut tu?”. Întâi cele de ${v} ani, apoi cele de ${v === 5 ? 6 : 5} ani și cele de 4 ani, mai scurte. Fiecare merge cu o săptămână a ideii zilei; sus sunt cele ale săptămânii alese.` : `Povești scrise pentru ${v} ani, de citit cu voce tare (${v <= 3 ? '2–4' : '4–6'} minute). Fiecare merge cu o săptămână a ideii zilei; sus sunt cele ale săptămânii alese.`)),
      ale.length ? sectiune(`📅 ${aleasa.emoji} ${aleasa.titlu}: ${nr(ale.length)}`,
        h('p', { class: 'm-mic' }, deAzi ? `⭐ Povestea zilei (${ZILE[zi - 1].toLowerCase()})${v <= 5 ? ` e aceeași pe care o propune „🎲 Jocul grupei” la grădiniță${v === 5 ? ', la grupa mare' : ''}` : ''}. Ziua o schimbați la „☀️ Ideea zilei”.` : 'Săptămâna și ziua le schimbați la „☀️ Ideea zilei”.'),
        h('div', { class: 'm-lista-povesti' }, ...[deAzi, ...ale.filter((x) => x !== deAzi)].filter(Boolean).map((x) => buton(x, x === deAzi ? `⭐ Povestea zilei · ${x.idee}` : x.idee)))) : null,
      altele.length ? sectiune('📚 Celelalte săptămâni', h('p', { class: 'm-mic' }, 'Atingeți o săptămână ca să-i vedeți poveștile.'),
        ...altele.map(([s, l]) => h('details', { class: 'm-sapt-povesti', ontoggle: potriveste }, h('summary', {}, cuDesen(`${s.emoji} ${s.titlu} · ${nr(l.length)}`)),
          h('div', { class: 'm-lista-povesti' }, ...l.map((x) => buton(x, x.idee)))))) : null,
    ];
  }

  /** Paragrafele poveștii cu scenele desenate printre ele (scena k înaintea paragrafului k·N/K), ca într-o carte. */
  function cuScene(p) {
    const desen = scenePoveste(p);
    if (!desen) return p.text.map(cititi);
    const K = p.cartonase.length;
    const N = p.text.length;
    const inainte = new Map(Array.from({ length: K }, (_, k) => [Math.floor((k * N) / K), k]));
    return p.text.flatMap((t, i) => [inainte.has(i) ? scena(desen, inainte.get(i)) : null, cititi(t)]);
  }

  function lista(elemente, detalii) {
    const x = elemente.find((e) => e.id === stare.deschis);
    if (x) return [h('button', { class: 'm-link', type: 'button', onclick: () => { stare.deschis = null; deseneaza(); } }, '← Înapoi la listă'), ...detalii(x)];
    return [h('div', { class: 'm-lista-povesti' }, ...elemente.map((e) => h('button', { class: 'm-poveste-btn', type: 'button', onclick: () => { stare.deschis = e.id; deseneaza(); window.scrollTo(0, 0); } },
      ico(e.emoji), h('span', {}, h('b', {}, e.titlu), h('br'), h('span', { class: 'm-mic' }, e.idee)))))];
  }
  const pasi = (titlu, l) => (l?.length ? sectiune(titlu, h('ol', { class: 'm-pasi' }, ...l.map((p) => h('li', {}, ico(p.emoji), ' ', p.text)))) : null);
  const vers = (titlu, l) => (l?.length ? sectiune(titlu, h('p', { class: 'm-vers' }, l.join('\n')), h('p', { class: 'm-mic' }, 'Versuri scrise de noi; cântați-le pe ce melodie vă place.')) : null);
  /** 🧩 Cartonașele poveștii (aceleași ca la „Ordonează povestea” de la grupă): amestecate; copilul spune ce a fost întâi. */
  function cartonase(p) {
    if (!p.cartonase?.length) return null;
    const amestecate = p.cartonase.map((t, k) => [t, k]).sort(() => Math.random() - 0.5);
    if (amestecate.every(([, k], i) => k === i)) amestecate.reverse();
    const desen = scenePoveste(p);
    if (desen) {
      // cartonașe adevărate: scena desenată (aceeași ca în poveste) + propoziția; „Arată ordinea” le pune la rând, numerotate
      const carte = ([t, k], nr) => h('figure', { class: 'm-cartonas' }, nr ? h('span', { class: 'm-cartonas-nr' }, String(nr)) : null,
        scena(desen, k), h('figcaption', {}, P.faraEmoji(t)));
      const grila = h('div', { class: 'm-cartonase' }, ...amestecate.map((x) => carte(x)));
      return sectiune('🧩 Ce s-a întâmplat întâi?', h('p', { class: 'm-mic' }, 'Arătați-i cartonașele amestecate; copilul spune ce a fost întâi, apoi ce a urmat.'), grila,
        h('button', { class: 'm-link', type: 'button', onclick: (e) => { grila.replaceChildren(...p.cartonase.map((t, k) => carte([t, k], k + 1))); e.currentTarget.remove(); } }, cuDesen('👁 Arată ordinea')));
    }
    const raspuns = h('div', { hidden: true }, h('p', { class: 'm-mic' }, 'Ordinea din poveste:'), ...p.cartonase.map((t, k) => h('p', {}, h('b', {}, `${k + 1}. `), t)));
    return sectiune('🧩 Ce s-a întâmplat întâi?', h('p', { class: 'm-mic' }, 'Citiți-i cartonașele amestecate; copilul le pune în ordine, cu degetul sau cu vorba.'),
      h('ul', { class: 'm-pasi' }, ...amestecate.map(([t]) => h('li', {}, t))),
      h('button', { class: 'm-link', type: 'button', onclick: (e) => { raspuns.hidden = false; e.currentTarget.remove(); } }, '👁 Arată ordinea'), raspuns);
  }
  const ordine = (l) => (l?.length ? sectiune('🔢 În ordine (5–6 ani)', h('p', { class: 'm-mic' }, 'Arătați-i imaginile amestecate și rugați-l să spună ce vine întâi, apoi ce urmează.'), h('p', { class: 'm-ordine' }, ...l.flatMap((e, i) => [i ? h('span', { class: 'm-sageata', 'aria-hidden': 'true' }, '➜') : null, ico(e)]))) : null);

  const detaliiRutina = (x) => [
    sectiune(`${x.emoji} ${x.titlu}`, h('p', { class: 'm-idee' }, x.idee), h('p', { class: 'm-mic' }, x.cand)),
    pasi('👣 Pașii', x.pasi), vers('🎵 Cântecul', x.cantec), sectiune('🧩 Joc', intrebare(x.joc)), ordine(x.ordine), seara(x)];
  const detaliiEmotie = (x) => [
    sectiune(`${x.emoji} ${x.titlu}`, h('p', { class: 'm-idee' }, x.idee)),
    x.recunoastem?.length ? sectiune('👀 Cum o recunoaștem', h('ul', {}, ...x.recunoastem.map((r) => h('li', {}, r)))) : null,
    pasi('💡 Ce putem face', x.ce_facem), x.respiratie?.length ? pasi('🎈 Respirăm împreună', x.respiratie.map((t) => (typeof t === 'string' ? { emoji: '🫧', text: t } : t))) : null,
    sectiune('🧩 Joc', intrebare(x.joc)), seara(x)];
  const detaliiSiguranta = (x) => [
    sectiune(`${x.emoji} ${x.titlu}`, h('p', { class: 'm-idee' }, x.idee), h('p', { class: 'm-mic' }, 'Vorbiți calm, fără să-l speriați: îi arătăm ce facem, nu de ce să-i fie frică.')),
    pasi('✅ Așa e sigur', x.sigur), pasi('✋ Așa nu', x.nesigur), x.ce_spun ? sectiune('🗣️ Ce spune copilul', h('p', {}, x.ce_spun)) : null,
    sectiune('🧩 Joc', intrebare(x.joc)), seara(x)];

  function deseneaza() {
    const corp = stare.fila === 'zi' ? ideeaZilei()
      : stare.fila === 'povesti' ? povesti()
        : stare.fila === 'rutine' ? lista(c.rutine, detaliiRutina)
          : stare.fila === 'emotii' ? lista(c.emotii, detaliiEmotie)
            : lista(c.siguranta, detaliiSiguranta);
    arata(h('div', { class: 'm-setari m-impreuna' },
      h('div', { class: 'm-rand-sus' }, h('button', { class: 'm-link', type: 'button', onclick: inapoi }, '← Înapoi la setări')),
      h('h1', {}, cuDesen(`📚 Împreună cu ${nume}`)),
      h('p', { class: 'm-mic' }, `Citiți-i ${alCui(nume, copil.gender)} cu voce tare: copilul ascultă, arată cu degetul și face mișcarea. În curând le va spune și Kooli, cu vocea lui.`),
      alegeri(FILE.map(([k]) => k), stare.fila, (k) => { stare.fila = k; stare.deschis = null; deseneaza(); }, (k) => FILE.find((f) => f[0] === k)[1]),
      ...corp.filter(Boolean)));
    potriveste();
  }
  deseneaza();
}
