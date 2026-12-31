// 💬 Pentru echipă: ce îl întreabă oamenii pe Kooli (ultimele 300 de întrebări, păstrate 180 de zile).
import { api } from '../api.js';
import { h, card, tile, table, pageHead, fmtNum } from '../ui.js';

const PUBLIC = { scoala: '🏫 școală', familie: '👪 părinte', vizitator: '👋 vizitator', gradinita: '🧸 grădiniță', after_school: '🎒 after-school' };

export async function asistentIntrebariPagina() {
  const d = await api.get('/platform/asistent');
  const s = d.saptamana || {};
  return h('div', {},
    pageHead('💬 Întrebări din chat', {
      sub: d.ai
        ? `Kooli răspunde cu AI (${d.model}), doar din ce știe despre sKOOLplay (server/date/asistent.md). Când AI nu răspunde, folosește răspunsurile gata făcute.`
        : 'AI nu e pornit (lipsește ANTHROPIC_API_KEY pe server): Kooli răspunde cu secțiunea potrivită din server/date/asistent.md.',
    }),
    h('div', { class: 'tiles' },
      tile('Întrebări azi', fmtNum(d.azi)),
      tile('În ultimele 7 zile', fmtNum(s.n || 0), `${fmtNum(s.ai || 0)} cu AI`),
      tile('👍 Utile', fmtNum(s.bune || 0), 'în 7 zile'),
      tile('👎 Nu au ajutat', fmtNum(s.slabe || 0), 'merită completat ghidul')),
    card(null, table([
      { label: 'Când', render: (q) => h('span', { class: 'small' }, new Date(q.creata_la.replace(' ', 'T') + 'Z').toLocaleString('ro-RO', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) },
      { label: 'Cine', render: (q) => h('div', { class: 'small' }, PUBLIC[q.public] || q.public, q.cine ? h('div', { class: 'muted' }, q.cine) : null) },
      { label: 'Întrebarea', render: (q) => h('b', {}, q.intrebare) },
      { label: 'Răspunsul lui Kooli', render: (q) => q.sursa === 'manual' ? h('span', { class: 'small muted' }, '🔎 căutare în manual, fără rezultat: lipsește un articol') : h('details', {}, h('summary', { class: 'small' }, `${q.sursa === 'ai' ? '✨ AI' : '📘 ghid'}${q.util === 1 ? ' · 👍' : q.util === -1 ? ' · 👎' : ''}`), h('div', { class: 'small', style: { whiteSpace: 'pre-wrap', maxWidth: '520px' } }, q.raspuns || '')) },
    ], d.intrebari, { empty: 'Nicio întrebare încă.' })));
}
