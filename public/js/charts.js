// Grafic simplu cu bare (o singură serie), cu informații la trecerea mouse-ului și tabel alternativ.
import { h, fmtNum } from './ui.js';

const NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs = {}) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
};

function niceMax(v) {
  if (v <= 4) return 4;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  return (n <= 2 ? 2 : n <= 5 ? 5 : 10) * p;
}

const dayFmt = new Intl.DateTimeFormat('ro-RO', { day: 'numeric', month: 'short' });
const dayLabel = (iso) => dayFmt.format(new Date(iso + 'T00:00:00'));

/**
 * data: [{day:'2026-12-01', value: 3}], label: ce numără valoarea (ex. „sesiuni de joc”)
 */
export function barChart(data, { label = 'valoare', height = 180 } = {}) {
  const W = 640;
  const H = height;
  const m = { top: 10, right: 6, bottom: 22, left: 30 };
  const iw = W - m.left - m.right;
  const ih = H - m.top - m.bottom;
  const max = niceMax(Math.max(0, ...data.map((d) => d.value)));
  const step = iw / data.length;
  const bw = Math.max(2, Math.min(18, step - 2));

  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, role: 'img', 'aria-label': `Grafic: ${label} pe zile` });
  const grid = s('g', { class: 'grid' });
  const axis = s('g', { class: 'axis' });
  for (let i = 0; i <= 4; i++) {
    const v = (max / 4) * i;
    const y = m.top + ih - (v / max) * ih;
    grid.append(s('line', { x1: m.left, x2: W - m.right, y1: y, y2: y }));
    const t = s('text', { x: m.left - 6, y: y + 4, 'text-anchor': 'end' });
    t.textContent = fmtNum(v);
    axis.append(t);
  }
  svg.append(grid, axis);

  const wrap = h('div', { class: 'chart' });
  const tip = h('div', { class: 'chart-tip hidden' });
  const bars = s('g');
  data.forEach((d, i) => {
    const x = m.left + i * step + (step - bw) / 2;
    const bh = (d.value / max) * ih;
    const y = m.top + ih - bh;
    const r = Math.min(4, bw / 2, bh);
    // bară cu colțurile de sus rotunjite, ancorată pe axă
    const path = bh > 0
      ? `M${x},${m.top + ih} V${y + r} Q${x},${y} ${x + r},${y} H${x + bw - r} Q${x + bw},${y} ${x + bw},${y + r} V${m.top + ih} Z`
      : '';
    const bar = s('path', { d: path, class: 'bar' });
    const hit = s('rect', { x: m.left + i * step, y: m.top, width: step, height: ih, fill: 'transparent', class: 'hit' });
    hit.addEventListener('mouseenter', () => {
      bar.classList.add('hover');
      tip.textContent = `${dayLabel(d.day)} · ${label}: ${fmtNum(d.value)}`;
      tip.classList.remove('hidden');
      const rect = svg.getBoundingClientRect();
      const scale = rect.width / W;
      tip.style.left = `${(x + bw / 2) * scale}px`;
      tip.style.top = `${Math.min(y, m.top + ih - 4) * scale}px`;
    });
    hit.addEventListener('mouseleave', () => {
      bar.classList.remove('hover');
      tip.classList.add('hidden');
    });
    bars.append(bar, hit);
    const every = Math.ceil(data.length / 8);
    if (i % every === 0 && data.length - 1 - i >= every / 2 || i === data.length - 1) {
      const t = s('text', { x: x + bw / 2, y: H - 6, 'text-anchor': 'middle' });
      t.textContent = dayLabel(d.day);
      axis.append(t);
    }
  });
  svg.append(bars);
  wrap.append(svg, tip);

  const tableView = h(
    'details',
    { class: 'table-view' },
    h('summary', {}, 'Vezi datele ca tabel'),
    h(
      'table',
      {},
      h('thead', {}, h('tr', {}, h('th', {}, 'Ziua'), h('th', { class: 'num' }, label))),
      h('tbody', {}, data.filter((d) => d.value).map((d) => h('tr', {}, h('td', {}, dayLabel(d.day)), h('td', { class: 'num' }, fmtNum(d.value))))),
    ),
  );
  return h('div', {}, wrap, tableView);
}
