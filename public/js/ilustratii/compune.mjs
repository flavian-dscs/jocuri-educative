// 🎨 Compunerea unei ilustrații de carte dintr-o pagină de poveste.
// Pagina veche avea o „scenă” scrisă cu emoji („🦔 🍂 🌙”), plus textul și fundalul poveștii. Din ele alegem
// decorul (pădure, cameră…), momentul zilei, personajele cu starea lor (treji, somnoroși, adormiți), obiectele,
// ce e pe cer și micile efecte („z”-uri, bule, note). Totul e desenat din piese SVG (vezi README.md); emoji nu apar.
// Funcțiile sunt pure (primesc registrul de piese și decoruri), deci merg și în Node, pentru teste și mostre.
import { pagina, vant } from './desen.mjs';
import { hash } from './baza.mjs';

// ---------------------------------------------------------------- ce înseamnă emoji-urile care nu sunt piese
const MOD = {
  inchisi: '💤 😴 🛌',
  grei: '🥱 😪 😌 😮‍💨',
  zambet: '😊 🙂 😋 🤗 😍 😺 🥰 😇',
  rade: '😄 😃 😂 😁 😆 😅',
  mirat: '😮 😲 😳 👀 😯 😦 🤩',
  trist: '😟 😔 😢 😕 😞 🥶 😥 😿',
  neutru: '🤫 😶 🤔',
};
const EFECT = {
  zzz: '💤 😴 🛌',
  vorba: '💬 🗣️',
  gand: '💭 🤔',
  intrebare: '❓ ❔',
  note: '🎶 🎵 🎼',
  inimi: '❤️ 💛 💙 💚 💜 🤍 💕 💗 💓 💞 🤎 🧡 💖',
  vant: '🌬️ 💨 🌀',
  urme: '🐾 👣',
  sclipici: '✨',
  ceata: '🌫️',
};
// semne fără desen propriu: gesturi și simboluri (sensul e în text), plus orele zilei (le folosește momentPagina)
const IGNORATE = new Set('👂 👃 ✋ 🙏 ✍️ 🤝 〰️ 🔁 ❌ 🚫 🔴 ⬇️ ⬆️ ➡️ ⬅️ ⚠️ 🔺 🟫 🟤 ❗ ‼️ 💡 🌅 🌇 🌆 🌄 🌌 🌃 🌉 🎉 👋 👍 👏 🫶 💪'.split(' '));
/** Înțelege motorul acest emoji? (piesă, stare, efect, indiciu de decor sau de oră) */
export function inteles(e, reg) {
  if (reg.piese[e] || MODURI.has(e) || EFECTE.has(e) || IGNORATE.has(e)) return true;
  return Object.values(reg.decoruri).some((d) => d.potriviri?.includes(e));
}
const caut = (tabel) => {
  const m = new Map();
  for (const [k, s] of Object.entries(tabel)) for (const e of s.split(' ')) m.set(e, k);
  return m;
};
const MODURI = caut(MOD);
const EFECTE = caut(EFECT);
// decorurile vechi ale poveștilor de noapte → decorul nou de pornire
const DIN_FUNDAL = { padure: 'padure', mare: 'mare', nori: 'nori', iarna: 'iarna', gradina: 'gradina', noapte: 'cer' };
// decorurile poveștilor adevărate („@munte …”) → decorul nou cel mai apropiat
const DIN_ADEVARATE = { munte: 'munte', deal: 'deal', camp: 'camp', stepa: 'camp', padure: 'padure', mare: 'mare', rau: 'rau', delta: 'delta', lac: 'lac', cetate: 'cetate', oras: 'oras', sat: 'sat', pestera: 'pestera', cer: 'cer', desert: 'desert', spatiu: 'spatiu', casa: 'casa', atelier: 'atelier', biserica: 'sat', castel: 'castel', noapte: 'cer' };
// dacă un decor nu există (încă), cel mai apropiat
const RESERVA = { deal: 'camp', rau: 'lac', delta: 'lac', cetate: 'castel', desert: 'camp', atelier: 'casa' };
// peisajul (valul, muntele, valea, deșertul) e treaba decorului: alege locul, nu se desenează ca obiect în mijloc
const PEISAJ = new Set(['🌊', '🏞️', '🏜️', '⛰️', '🏔️', '🗻', '🌄', '🌅']);
// lucruri mici din natură: stau pe margine, nu ajung „eroul” mare din centrul paginii
const NU_EROU = new Set(['🌿', '🌱', '🌾', '🍀', '🍃', '🍂', '🍁', '🌸', '🌼', '🌻', '🌷', '🌹', '🪨', '🪵', '💧', '🪶']);
const TRENURI = new Set(['🚂', '🚃', '🚆', '🚋', '🚞', '🚄', '🚅', '🚇', '🚝']);
const INTERIOARE = new Set(['dormitor', 'casa', 'vizuina', 'scorbura', 'clasa', 'pestera', 'atelier']);
const ZBOARA = new Set(['🐦', '🦋', '🐝', '🦅', '🦇', '🕊️', '🐞', '🦜', '🐤', '🐥', '🪲', '🦗', '🐦‍⬛']);
const fara = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

// emoji de grup, desfăcute în oamenii lor
const GRUP = { '🧑‍🤝‍🧑': ['🧑', '🧑'], '👫': ['👧', '👦'], '👭': ['👧', '👧'], '👬': ['👦', '👦'], '👪': ['👩', '👨', '🧒'], '👨‍👩‍👧': ['👩', '👨', '👧'], '👨‍👩‍👦': ['👩', '👨', '👦'], '👨‍👩‍👧‍👦': ['👩', '👨', '👧'] };

/** Bucățile scenei: emoji, fără semnele de mișcare ale poveștilor adevărate (> < ~ ! ^ * +); „@munte” = decorul cerut. */
export function bucati(scena) {
  const tot = String(scena || '').split(/\s+/).filter(Boolean);
  const decor = tot.find((x) => x.startsWith('@'))?.slice(1) || null;
  const em = tot.filter((x) => !x.startsWith('@')).map((x) => x.replace(/[><~!^*+]+$/u, '')).filter(Boolean).flatMap((x) => GRUP[x] || [x]);
  return { decor, em };
}

// ---------------------------------------------------------------- planul unei povești (decor + moment, pagină cu pagină)
function scorDecor(reg, em, text, fundal, decorCerut) {
  const t = ` ${fara(text)} `;
  const scor = {};
  for (const [nume, d] of Object.entries(reg.decoruri)) {
    let s = 0;
    for (const e of em) if (d.potriviri?.includes(e)) s += 3;
    for (const w of d.cuvinte || []) {
      const c = fara(w);
      if (c.length > 2 && t.includes(` ${c}`)) s += 1.5;
    }
    if (DIN_FUNDAL[fundal] === nume) s += 1;
    if (decorCerut) {
      const d0 = DIN_ADEVARATE[decorCerut];
      if (d0 === nume || (!reg.decoruri[d0] && RESERVA[d0] === nume)) s += 6;
    }
    scor[nume] = s;
  }
  if (em.includes('🛏️') && scor.dormitor != null) scor.dormitor += 4;
  return scor;
}
function momentPagina(em, text, acum) {
  const t = fara(text);
  // „seara” din text (și „Bună seara”) schimbă cerul doar ziua; o poveste care e deja noapte nu se întoarce la apus
  if (em.some((e) => ['🌅', '🌇', '🌆', '🌄'].includes(e)) || (acum === 'zi' && /\b(apus|amurg|asfintit|se insera|seara)/.test(t))) return 'seara';
  if (em.some((e) => '🌙 🌕 🌌 ⭐ 🌟 💤 😴 🌃 🌑 🌓 🌠 🦉'.split(' ').includes(e)) || /\b(noapte|noaptea|luna |stele|stelele|intuneric)/.test(t)) return 'noapte';
  if (em.some((e) => '☀️ 🌞 🌤️ ⛅'.split(' ').includes(e))) return 'zi';
  return null;
}

/**
 * Planul unei povești: pentru fiecare pagină decorul și momentul zilei, cu continuitate
 * (o pagină fără indicii păstrează locul și ora paginii de dinainte).
 * carte: { id, fundal, icon, pagini:[{scena,text}] }; opt.timp = momentul implicit ('noapte' la noapte bună, 'zi' altfel).
 */
export function planifica(carte, reg, opt = {}) {
  let decor = DIN_FUNDAL[carte.fundal] && reg.decoruri[DIN_FUNDAL[carte.fundal]] ? DIN_FUNDAL[carte.fundal] : 'cer';
  let timp = opt.timp || (carte.fundal ? 'noapte' : 'zi');
  return carte.pagini.map((p) => {
    const { decor: cerut, em } = bucati(p.scena);
    const scor = scorDecor(reg, em, p.text, carte.fundal, cerut);
    const [best, s] = Object.entries(scor).sort((a, b) => b[1] - a[1])[0] || [decor, 0];
    const acum = (scor[decor] || 0) + 2;
    const prag = INTERIOARE.has(decor) && !INTERIOARE.has(best) ? 4.5 : 2.5;
    if (s >= prag && s > acum) decor = best;
    if (!reg.decoruri[decor]) decor = Object.keys(reg.decoruri)[0];
    if (cerut === 'noapte') timp = 'noapte';
    timp = momentPagina(em, p.text, timp) || timp;
    return { decor, timp };
  });
}

// ---------------------------------------------------------------- efectele mici
const zzz = (x, y) => `<g transform="translate(${x} ${y})" font-family="Georgia,serif" font-weight="700" fill="#eef2ff" stroke="#1d2f63" stroke-width=".6"><text class="il-z" x="0" y="0" font-size="16">z</text><text class="il-z" style="animation-delay:1.2s" x="9" y="-6" font-size="21">z</text><text class="il-z" style="animation-delay:2.4s" x="19" y="-13" font-size="26">Z</text></g>`;
const bula = (x, y, inauntru, gand = false) => {
  const coada = gand
    ? `<circle cx="-14" cy="22" r="4" fill="#fff"/><circle cx="-22" cy="31" r="2.6" fill="#fff"/>`
    : `<path d="M-14 14 l-10 16 l20 -12 z" fill="#fff"/>`;
  return `<g transform="translate(${x} ${y})"><g class="il-pluteste"><g opacity=".96">${coada}<ellipse cx="0" cy="0" rx="30" ry="20" fill="#fff"/></g>${inauntru}</g></g>`;
};
const semnIntrebare = `<text x="0" y="9" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="26" fill="#7c3aed">?</text>`;
const puncte = `<circle cx="-11" cy="0" r="3.2" fill="#7c86b8"/><circle cx="0" cy="0" r="3.2" fill="#7c86b8"/><circle cx="11" cy="0" r="3.2" fill="#7c86b8"/>`;
const inima = (x, y, s = 1, c = '#ef6f8a', d = 0) => `<g class="il-pluteste" style="animation-delay:${d}s"><path transform="translate(${x} ${y}) scale(${s})" d="M0 6 C-9 -1 -9 -9 -3.5 -9 C-1 -9 0 -7 0 -6 C0 -7 1 -9 3.5 -9 C9 -9 9 -1 0 6 Z" fill="${c}"/></g>`;
const nota = (x, y, s = 1, d = 0) => `<g class="il-pluteste" style="animation-delay:${d}s"><g transform="translate(${x} ${y}) scale(${s})" fill="#fff3b8"><ellipse cx="0" cy="0" rx="5" ry="3.6" transform="rotate(-20)"/><rect x="3.6" y="-17" width="1.8" height="17"/><path d="M5.4 -17 q7 3 6 9 q-2 -4 -6 -4 z"/></g></g>`;
const urme = (x, y) => [0, 1, 2, 3].map((i) => `<ellipse cx="${x - i * 22}" cy="${y + (i % 2 ? 5 : -2)}" rx="5" ry="3" fill="#000" opacity=".16"/>`).join('');
const sclipici = (x, y, n = 5, seed = 0) => Array.from({ length: n }, (_, i) => {
  const sx = x + ((hash(seed + 'sx' + i) % 120) - 60);
  const sy = y + ((hash(seed + 'sy' + i) % 80) - 40);
  const r = 2.4 + (i % 3);
  return `<g class="il-clipeste" style="animation-delay:${(i * 0.37).toFixed(2)}s"><path d="M${sx} ${sy - r * 2} L${sx + r * 0.5} ${sy - r * 0.5} L${sx + r * 2} ${sy} L${sx + r * 0.5} ${sy + r * 0.5} L${sx} ${sy + r * 2} L${sx - r * 0.5} ${sy + r * 0.5} L${sx - r * 2} ${sy} L${sx - r * 0.5} ${sy - r * 0.5} Z" fill="#fff6c2"/></g>`;
}).join('');

// ---------------------------------------------------------------- mărimi
const inaltPersonaj = (h, rol, n) => {
  const r = Math.sqrt(Math.max(10, Math.min(170, h || 100)) / 150);
  const v = rol === 0 ? 72 + 56 * r : 44 + 72 * r;
  return v * (n >= 3 ? 0.84 : 1);
};
const inaltObiect = (p) => {
  const h = p.h || 40;
  if (p.loc === 'mana') return Math.max(24, Math.min(46, h * 1.2));
  return Math.max(26, Math.min(150, h));
};
const pune = (svg, x, y, s, intors = false) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${intors ? -s.toFixed(3) : s.toFixed(3)} ${s.toFixed(3)})">${svg}</g>`;

/**
 * Ilustrația unei pagini (șir SVG complet, care umple ecranul).
 * pag: { scena, text }; plan: { decor, timp }; ctx: { id (povestea), idx, icon, reg }.
 */
export function ilustreaza(pag, plan, ctx) {
  const { reg, id = '', idx = 0, icon = '' } = ctx;
  const { em } = bucati(pag.scena);
  const d = reg.decoruri[plan.decor] || Object.values(reg.decoruri)[0];
  const D = d.desen({ timp: plan.timp, v: hash(id) % 7 });
  const sol = D.sol || 250;
  // la gară, trenurile stau pe șine (D.sine), în spatele peronului, nu pe peron
  const peSine = (e) => (D.sine && TRENURI.has(e) ? D.sine - sol : 0);
  const interior = INTERIOARE.has(plan.decor);

  // ce cere pagina
  const mods = new Set(em.map((e) => MODURI.get(e)).filter(Boolean));
  const efecte = new Set(em.map((e) => EFECTE.get(e)).filter(Boolean));
  const ochi = mods.has('inchisi') ? 'inchisi' : mods.has('grei') ? 'grei' : 'deschisi';
  const fata = mods.has('rade') ? 'rade' : mods.has('mirat') ? 'mirat' : mods.has('trist') ? 'trist' : mods.has('neutru') ? 'neutru' : 'zambet';
  const piesa = (e) => reg.piese[e];
  let personaje = [...new Set(em.filter((e) => piesa(e)?.tip === 'personaj'))];
  if (personaje.includes(icon)) personaje = [icon, ...personaje.filter((e) => e !== icon)];
  personaje = personaje.slice(0, 3);
  const cer = em.filter((e) => piesa(e)?.tip === 'cer');
  const obiecte = [...new Set(em.filter((e) => piesa(e)?.tip === 'obiect' && !PEISAJ.has(e)))]
    .filter((e) => !(d.potriviri || []).includes(e) || piesa(e).loc === 'mana')
    .filter((e) => !MODURI.has(e) && !EFECTE.has(e))
    .filter((e) => piesa(e).loc !== 'perete' || interior);
  const v = (e) => hash(id + e);

  const strat = { cer: '', jos: '', pers: '', efect: '' };

  // --- cerul: luna, stelele, soarele, norii (în zona „cer” a decorului)
  const z = D.cer;
  if (z) {
    const stele = cer.filter((e) => /⭐|🌟/.test(e)).length;
    const altele = [...new Set(cer.filter((e) => !/⭐|🌟|❄️|✨/.test(e)))].slice(0, 2);
    const sCer = Math.max(0.5, Math.min(1.3, z.h / 80));
    if (!altele.length && !interior && plan.timp === 'noapte' && !stele && piesa('🌙')) altele.push('🌙');
    if (!altele.length && interior && plan.timp === 'noapte' && piesa('🌙')) altele.push('🌙');
    altele.forEach((e, i) => {
      const x = z.x + z.w * (i ? 0.22 : 0.78);
      const y = z.y + z.h * (i ? 0.45 : 0.38);
      strat.cer += pune(piesa(e).desen({ v: v(e) }), x, y, sCer);
    });
    const nStele = stele ? Math.min(7, stele + 2) : 0;
    for (let i = 0; i < nStele; i++) {
      const x = z.x + z.w * (0.12 + ((hash(id + idx + 's' + i) % 70) / 100));
      const y = z.y + z.h * (0.18 + ((hash(id + idx + 't' + i) % 60) / 100));
      strat.cer += pune(piesa('⭐').desen({ v: i }), x, y, sCer * (i < stele ? 0.6 : 0.38));
    }
  }
  if (cer.includes('❄️') && piesa('❄️')) {
    for (let i = 0; i < 12; i++) {
      const x = 20 + (hash(id + idx + 'f' + i) % 360);
      const y = 20 + (hash(id + idx + 'g' + i) % 220);
      strat.efect += `<g class="il-pluteste" style="animation-delay:${(i * 0.5).toFixed(1)}s">${pune(piesa('❄️').desen({}), x, y, 0.28 + (i % 3) * 0.1)}</g>`;
    }
  }

  // --- personajele
  const n = personaje.length;
  const xs = n === 1 ? [200] : n === 2 ? [148, 262] : [108, 205, 302];
  const ocupat = [];
  const pat = em.includes('🛏️') && interior ? piesa('🛏️') : null;
  let capPersonaj = null; // unde e capul personajului principal (pentru efecte)
  personaje.forEach((e, i) => {
    const p = piesa(e);
    const H = inaltPersonaj(p.h, i, n);
    let x = xs[i];
    const doarmePrincipal = i === 0 && ochi === 'inchisi';
    if (i === 0 && pat?.cuCap && p.cap && (ochi === 'inchisi' || ochi === 'grei' || em.includes('🛏️'))) {
      // personajul principal în pat, cu capul pe pernă
      const s = 118 / (pat.h || 90);
      x = n === 1 ? 190 : 150;
      strat.jos += pune(pat.cuCap(p.cap({ ochi: ochi === 'deschisi' ? 'deschisi' : ochi, fata, v: v(e), pijama: true }), { v: v(e) }), x, sol + 6, s);
      ocupat.push(x);
      capPersonaj = { x: x - 40, y: sol - 70 };
      return;
    }
    const zbor = i > 0 && ZBOARA.has(e) && !interior && ochi !== 'inchisi';
    const o = { ochi: i === 0 ? ochi : (ochi === 'inchisi' ? 'grei' : 'deschisi'), fata: i === 0 ? fata : 'zambet', v: v(e), poza: doarmePrincipal ? 'doarme' : zbor ? 'zboara' : 'sta', pijama: interior && plan.timp === 'noapte' };
    const s = Math.max(0.3, Math.min(3, H / (p.h || 100)));
    const y = zbor ? sol - 105 : sol + (i === 1 && n === 3 ? 6 : 0);
    const intors = x > 220;
    strat.pers += `<g class="il-pers">${pune(p.desen(o), x, y, s, intors)}</g>`;
    ocupat.push(x);
    if (i === 0) capPersonaj = { x: x + (intors ? -10 : 10), y: y - (o.poza === 'doarme' ? H * 0.45 : H) };
  });
  if (pat && !capPersonaj && !personaje.length) {
    strat.jos += pune(pat.desen({}), 190, sol + 6, 118 / (pat.h || 90));
    ocupat.push(190);
  } else if (pat && personaje.length && !strat.jos) {
    strat.jos += pune(pat.desen({}), 92, sol + 6, 100 / (pat.h || 90));
    ocupat.push(92);
  }

  // --- obiectele, în locurile libere de pe sol (sau pe perete, în casă)
  const locuri = [306, 96, 350, 52, 250, 150];
  let deAsezat = obiecte.filter((e) => e !== '🛏️' && e !== '🛌');
  // fără personaje, eroul paginii e obiectul (trenulețul, ursulețul de pluș, barca): mare, în centru
  if (!personaje.length && !pat && deAsezat.length) {
    const erou = deAsezat.includes(icon) && !NU_EROU.has(icon) ? icon : deAsezat.find((e) => piesa(e).loc !== 'perete' && !NU_EROU.has(e)) || (NU_EROU.has(deAsezat[0]) ? null : deAsezat[0]);
    const p = erou && piesa(erou);
    if (p && p.loc !== 'perete') {
      const H = Math.max(70, Math.min(150, (p.h || 60) * 1.5));
      strat.pers += `<g class="il-pers">${pune(p.desen({ v: v(erou) }), 200, sol + 4 + peSine(erou), H / (p.h || 60))}</g>`;
      ocupat.push(200);
      capPersonaj = { x: 200, y: sol - H };
      deAsezat = deAsezat.filter((e) => e !== erou);
    }
  }
  deAsezat.slice(0, 3).forEach((e, i) => {
    const p = piesa(e);
    const H = inaltObiect(p);
    const s = H / (p.h || 40);
    if (p.loc === 'perete' && interior) {
      strat.jos += pune(p.desen({ v: v(e) }), [70, 330][i % 2], sol - 120, s);
      return;
    }
    if (p.loc === 'mana' && capPersonaj && personaje.length) {
      const x0 = ocupat[0] ?? 200;
      strat.pers += pune(p.desen({ v: v(e) }), x0 + (x0 > 220 ? -52 : 52), sol, s);
      return;
    }
    const x = locuri.find((L) => ocupat.every((o) => Math.abs(o - L) > 70)) ?? locuri[i];
    ocupat.push(x);
    strat.jos += pune(p.desen({ v: v(e) }), x, peSine(e) ? D.sine : sol + 4 + (i % 2) * 6, s);
  });

  // --- efectele
  const cp = capPersonaj || { x: 200, y: sol - 120 };
  if (efecte.has('zzz')) strat.efect += zzz(cp.x + 18, cp.y - 6);
  else if (efecte.has('intrebare')) strat.efect += bula(cp.x + 46, cp.y - 22, semnIntrebare);
  else if (efecte.has('gand')) strat.efect += bula(cp.x + 46, cp.y - 22, puncte, true);
  else if (efecte.has('vorba')) strat.efect += bula(cp.x + 46, cp.y - 22, puncte);
  if (efecte.has('inimi')) strat.efect += inima(cp.x - 30, cp.y - 10, 1.3, '#ef6f8a') + inima(cp.x - 44, cp.y - 30, 0.9, '#f6a6b8', 0.8);
  if (efecte.has('note')) strat.efect += nota(cp.x + 34, cp.y - 8, 1.1) + nota(cp.x + 52, cp.y - 30, 0.9, 0.9) + nota(cp.x + 24, cp.y - 40, 0.8, 1.7);
  if (efecte.has('vant')) strat.efect += vant(60, 90, 3);
  if (efecte.has('urme')) strat.efect += urme(cp.x - 40, sol + 10);
  if (efecte.has('sclipici') || cer.includes('✨')) strat.efect += sclipici(cp.x, cp.y + 10, 6, id + idx);
  if (efecte.has('ceata')) strat.efect += `<g opacity=".55">${[0, 1, 2].map((i) => `<g class="il-nor" style="animation-delay:${i * 2}s"><rect x="${-40 + i * 30}" y="${sol - 60 + i * 26}" width="${300 - i * 40}" height="16" rx="8" fill="#e8eef8"/><rect x="${160 + i * 20}" y="${sol - 40 + i * 22}" width="${260 - i * 30}" height="12" rx="6" fill="#dfe7f4"/></g>`).join('')}</g>`;

  const svg = D.spate + strat.cer + (D.rama || '') + strat.jos + strat.pers + (D.fata || '') + strat.efect;
  return pagina(svg, { eticheta: '' });
}
