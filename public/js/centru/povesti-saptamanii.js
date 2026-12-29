// 📖 Poveștile săptămânii în programul educatoarei (📅 Programul pe tot anul → o săptămână): textul de citit cu voce
// tare, ideea, cartonașele în ordine și întrebările de după. Încărcat la nevoie (portalul are o limită la prima
// încărcare). Conținutul: public/js/mici/continut/povesti-toate.mjs (același ca la „📚 Împreună” acasă).
import { h } from '../ui.js';

/**
 * Cardul cu poveștile săptămânii `saptamana` sau null dacă nu are. `card(titlu, ...)` și `btn(text, f, cls)` sunt ale
 * portalului; `ordoneaza(id)` deschide Jocul grupei direct cu cartonașele poveștii.
 */
export async function cardPovesti(saptamana, { card, btn, ordoneaza }) {
  const { aleSaptamanii } = await import('/js/mici/continut/povesti-toate.mjs');
  const povesti = await aleSaptamanii(saptamana);
  if (!povesti.length) return null;
  const sec = (titlu, ...x) => h('div', { class: 'g-idee-sec' }, h('b', {}, titlu), ...x);
  return card('📖 Poveștile săptămânii',
    h('p', { class: 'g-mic' }, 'Povești scrise de noi, de citit cu voce tare (3 ani: 2–4 minute; 4–5 ani: 4–6 minute). Copiii nu au nevoie de ecran: după poveste, puteți ordona cartonașele pe tablă, în „🎲 Jocul grupei”. Familiile cu sKOOLplay acasă le găsesc la „📚 Împreună”.'),
    ...povesti.map((p) => h('details', { class: 'g-card g-idee g-poveste-sapt' },
      h('summary', {}, h('span', { class: 'g-idee-titlu' }, `${p.emoji} ${p.titlu}`),
        h('span', { class: 'g-idee-etichete' }, h('span', { class: 'g-eticheta' }, p.varsta === 3 ? 'grupa mică (3 ani)' : 'grupa mijlocie și mare (4–5 ani)'))),
      h('p', { class: 'g-mic' }, `Ideea poveștii: ${p.idee}`),
      ...p.text.map((t) => h('p', { class: 'g-citeste' }, t)),
      p.cartonase?.length ? sec('🧩 Cartonașele, în ordine', h('ol', { class: 'g-cartonase' }, ...p.cartonase.map((c) => h('li', {}, c))),
        h('div', { class: 'g-rand nu-tipari' }, btn('🧩 Ordonați povestea pe tablă', () => ordoneaza(p.id), 'alb mic'))) : null,
      p.intrebari?.length ? sec('❓ După poveste', h('ul', {}, ...p.intrebari.map((q) => h('li', {}, `${q.intrebare} `,
        h('span', { class: 'g-mic' }, `(${q.variante.map((v, k) => `${v.emoji} ${v.nume}${k === q.corect ? ' ✓' : ''}`).join(' · ')})`))))) : null)));
}
