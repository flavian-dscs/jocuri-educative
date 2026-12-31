// 📖 Poveștile săptămânii în programul educatoarei (📅 Programul pe tot anul → o săptămână): textul de citit cu voce
// tare, ideea, cartonașele în ordine și întrebările de după. Încărcat la nevoie (portalul are o limită la prima
// încărcare). Conținutul: public/js/mici/continut/povesti-toate.mjs (același ca la „📚 Împreună” acasă).
import { h } from '../ui.js';

/**
 * Cardul cu poveștile săptămânii `saptamana` sau null dacă nu are. `card(titlu, ...)` și `btn(text, f, cls)` sunt ale
 * portalului; `ordoneaza(id)` deschide Jocul grupei direct cu cartonașele poveștii.
 */
export async function cardPovesti(saptamana, { card, btn, ordoneaza }) {
  const { aleSaptamanii, zileleLui } = await import('/js/mici/continut/povesti-toate.mjs');
  const povesti = await aleSaptamanii(saptamana);
  if (!povesti.length) return null;
  const sec = (titlu, ...x) => h('div', { class: 'g-idee-sec' }, h('b', {}, titlu), ...x);
  // 🎨 cartonașele cu desen (pictograma emoji-ului de la început), ca educatoarea să le poată arăta sau tipări
  const P = await import('/js/ilustratii/pictograma.mjs').catch(() => null);
  const cuDesen = (t) => {
    const m = P && String(t).match(new RegExp(`^(?:${P.EMOJI.source})`, 'u'));
    const svg = m && P.pictograma(m[0]);
    return svg ? [h('span', { class: 'g-picto', html: svg }), P.faraEmoji(t)] : [t];
  };
  const ZILE = ['luni', 'marți', 'miercuri', 'joi', 'vineri'];
  const zile = (p) => { const z = zileleLui(povesti, p); return z.length ? `🎲 ${z.map((k) => ZILE[k - 1]).join(', ')}` : ''; };
  const una = (p) => h('details', { class: 'g-card g-idee g-poveste-sapt' },
    h('summary', {}, h('span', { class: 'g-idee-titlu' }, `${p.emoji} ${p.titlu}`),
      h('span', { class: 'g-idee-etichete' }, zile(p) ? h('span', { class: 'g-zile-joc', title: 'Ziua în care e povestea zilei în „🎲 Jocul grupei”' }, zile(p)) : null)),
    h('p', { class: 'g-mic' }, `Ideea poveștii: ${p.idee}`),
    p.problema ? h('p', { class: 'g-mic' }, `🧩 Problema de rezolvat: ${p.problema}`) : null,
    ...p.text.map((t) => h('p', { class: 'g-citeste' }, t)),
    p.cartonase?.length ? sec('🧩 Cartonașele, în ordine', h('ol', { class: 'g-cartonase' }, ...p.cartonase.map((c) => h('li', {}, cuDesen(c)))),
      h('div', { class: 'g-rand nu-tipari' }, btn('🧩 Ordonați povestea pe tablă', () => ordoneaza(p.id), 'alb mic'))) : null,
    p.intrebari?.length ? sec('❓ După poveste', h('ul', {}, ...p.intrebari.map((q) => h('li', {}, `${q.intrebare} `,
      h('span', { class: 'g-mic' }, `(${q.variante.map((v, k) => `${v.emoji} ${v.nume}${k === q.corect ? ' ✓' : ''}`).join(' · ')})`))))) : null,
    p.ceAiFiFacut ? sec('🤔 Ce ai fi făcut tu?', h('p', {}, p.ceAiFiFacut), h('p', { class: 'g-mic' }, 'Fără răspuns greșit: fiecare copil spune ce ar fi făcut și de ce.')) : null);
  // pe grupe (mică, mijlocie, mare), fiecare poveste doar cu titlul: se deschide la atingere. La grupa mare, luni
  // povestea de 5 ani, marți cea de 6 ani, apoi cele de 4 ani (VARSTE_GRUPEI din povesti-toate.mjs)
  const grupe = [[[3], '🧸 Grupa mică (3 ani)'], [[4], '🎒 Grupa mijlocie (4 ani)'], [[5, 6], '🎓 Grupa mare (5–6 ani)']]
    .map(([v, t]) => [t, povesti.filter((p) => v.includes(p.varsta))]).filter(([, l]) => l.length);
  return card('📖 Poveștile săptămânii',
    h('p', { class: 'g-mic' }, 'Povești scrise de noi, de citit cu voce tare (3 ani: 2–4 minute; 4 ani: 4–6 minute; 5–6 ani: 5–7 minute, cu o problemă de rezolvat și o întrebare „Ce ai fi făcut tu?”). La grupa mare, luni e povestea de 5 ani, marți cea de 6 ani, iar de miercuri cele de 4 ani. Atingeți titlul ca să deschideți povestea. Copiii nu au nevoie de ecran: după poveste, puteți ordona cartonașele pe tablă, în „🎲 Jocul grupei”, unde fiecare zi are povestea ei (🎲 arată ziua). Familiile cu sKOOLplay acasă le găsesc la „📚 Împreună”.'),
    ...grupe.flatMap(([t, l]) => [h('h3', { class: 'g-povesti-varsta' }, `${t} · ${l.length} ${l.length === 1 ? 'poveste' : 'povești'}`), ...l.map(una)]));
}
