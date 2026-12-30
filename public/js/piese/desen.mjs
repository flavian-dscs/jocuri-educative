// 🔧 Piese de construit: desenul unui pas, în perspectivă (ca în instrucțiunile de construit), ca text SVG.
// Merge și în browser (fișa de pe ecran și cea tipărită), și în teste. Piesele puse la pașii de dinainte se văd mai șterse,
// iar cele noi ale pasului, pline și conturate: copilul vede ce adaugă acum. Desenul e făcut doar din numere și din culorile
// din CULORI, nu din text venit de la cineva.
import { CULORI, cutie } from './piese.mjs';

const A = 14; // jumătate din lățimea unui buton pe ecran
const B = 7; // jumătate din adâncime
const H = 17; // înălțimea unei piese

/** Culoare mai închisă sau mai deschisă (pentru laturi). */
function nuanta(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [n >> 16, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, Math.round(f < 1 ? v * f : v + (255 - v) * (f - 1)))));
  return `#${c.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
}

/**
 * SVG-ul pentru o listă de piese. `noi`: piesele pasului (pline); celelalte, șterse. `placa`: lățimea plăcii (0 = fără placă).
 * Întoarce { svg, latime, inaltime }.
 */
export function deseneaza(vechi, noi = [], { placa = 0, scara = 1, titlu = '' } = {}) {
  const toate = [...vechi.map((p) => ({ p, nou: false })), ...noi.map((p) => ({ p, nou: true }))];
  // celulele ocupate: pentru fețele ascunse și pentru contur
  const cel = new Map();
  toate.forEach(({ p }, i) => { for (let dx = 0; dx < p.l; dx++) for (let dy = 0; dy < p.w; dy++) cel.set(`${p.x + dx},${p.y + dy},${p.z}`, i); });
  const b = cutie(toate.map((t) => t.p));
  const X0 = placa ? 0 : b.x0; const Y0 = placa ? 0 : b.y0;
  const X1 = placa ? placa : b.x1; const Y1 = placa ? placa : b.y1;
  const proiect = (x, y, z) => [(x - y) * A, (x + y) * B - z * H];
  // marginile desenului
  const colturi = [[X0, Y0, 0], [X1, Y0, 0], [X0, Y1, 0], [X1, Y1, 0], [X0, Y0, b.z1], [X1, Y1, b.z1], [X1, Y0, b.z1], [X0, Y1, b.z1]].map(([x, y, z]) => proiect(x, y, z));
  const minX = Math.min(...colturi.map((c) => c[0])) - 6; const maxX = Math.max(...colturi.map((c) => c[0])) + 6;
  const minY = Math.min(...colturi.map((c) => c[1])) - 10; const maxY = Math.max(...colturi.map((c) => c[1])) + 8;
  const pt = (x, y, z) => { const [a, c] = proiect(x, y, z); return `${(a - minX).toFixed(1)},${(c - minY).toFixed(1)}`; };
  const out = [];
  if (placa) {
    out.push(`<polygon points="${pt(0, 0, 0)} ${pt(placa, 0, 0)} ${pt(placa, placa, 0)} ${pt(0, placa, 0)}" fill="#c8e6c9" stroke="#81c784" stroke-width="1"/>`);
    out.push(`<polygon points="${pt(placa, 0, 0)} ${pt(placa, placa, 0)} ${pt(placa, placa, -0.25)} ${pt(placa, 0, -0.25)}" fill="#a5d6a7"/>`);
    out.push(`<polygon points="${pt(0, placa, 0)} ${pt(placa, placa, 0)} ${pt(placa, placa, -0.25)} ${pt(0, placa, -0.25)}" fill="#81c784"/>`);
  }
  // pictorul: întâi ce e departe; spre privitor înseamnă x, y și z mai mari (cuburi egale: ordinea după x + y + z e corectă)
  const celule = [...cel].map(([k, i]) => { const [x, y, z] = k.split(',').map(Number); return { x, y, z, i }; })
    .sort((m, n) => (m.x + m.y + m.z) - (n.x + n.y + n.z) || m.z - n.z || m.x - n.x);
  const ocup = (x, y, z) => cel.get(`${x},${y},${z}`);
  for (const { x, y, z, i } of celule) {
    const { p, nou } = toate[i];
    const hex = CULORI[p.c]?.hex || '#999999';
    const op = nou ? 1 : 0.55;
    const contur = nou ? '#1b1b1b' : nuanta(hex, 0.55);
    const lw = nou ? 1.3 : 0.7;
    const g = [];
    const linie = (a, c) => g.push(`<line x1="${a.split(',')[0]}" y1="${a.split(',')[1]}" x2="${c.split(',')[0]}" y2="${c.split(',')[1]}" stroke="${contur}" stroke-width="${lw}" stroke-linecap="round"/>`);
    const alta = (xx, yy, zz) => ocup(xx, yy, zz) !== i; // vecinul nu e aceeași piesă
    // fața din dreapta (+x) și cea din față (+y), dacă nu le acoperă altă celulă
    if (ocup(x + 1, y, z) == null) {
      g.push(`<polygon points="${pt(x + 1, y, z + 1)} ${pt(x + 1, y + 1, z + 1)} ${pt(x + 1, y + 1, z)} ${pt(x + 1, y, z)}" fill="${nuanta(hex, 0.78)}"/>`);
      if (alta(x + 1, y - 1, z) || ocup(x + 1, y - 1, z) != null || alta(x, y - 1, z)) linie(pt(x + 1, y, z + 1), pt(x + 1, y, z));
      if (alta(x, y, z - 1) || z === 0) linie(pt(x + 1, y, z), pt(x + 1, y + 1, z));
      linie(pt(x + 1, y + 1, z), pt(x + 1, y + 1, z + 1));
    }
    if (ocup(x, y + 1, z) == null) {
      g.push(`<polygon points="${pt(x, y + 1, z + 1)} ${pt(x + 1, y + 1, z + 1)} ${pt(x + 1, y + 1, z)} ${pt(x, y + 1, z)}" fill="${nuanta(hex, 0.62)}"/>`);
      if (alta(x - 1, y, z)) linie(pt(x, y + 1, z + 1), pt(x, y + 1, z));
      linie(pt(x, y + 1, z), pt(x + 1, y + 1, z));
    }
    if (ocup(x, y, z + 1) == null) {
      g.push(`<polygon points="${pt(x, y, z + 1)} ${pt(x + 1, y, z + 1)} ${pt(x + 1, y + 1, z + 1)} ${pt(x, y + 1, z + 1)}" fill="${hex}"/>`);
      if (alta(x, y - 1, z)) linie(pt(x, y, z + 1), pt(x + 1, y, z + 1));
      if (alta(x - 1, y, z)) linie(pt(x, y, z + 1), pt(x, y + 1, z + 1));
      if (alta(x + 1, y, z)) linie(pt(x + 1, y, z + 1), pt(x + 1, y + 1, z + 1));
      if (alta(x, y + 1, z)) linie(pt(x, y + 1, z + 1), pt(x + 1, y + 1, z + 1));
      // butonul de deasupra
      const [cx, cy] = pt(x + 0.5, y + 0.5, z + 1).split(',').map(Number);
      g.push(`<ellipse cx="${cx}" cy="${(cy + 1.5).toFixed(1)}" rx="${(A * 0.55).toFixed(1)}" ry="${(B * 0.55).toFixed(1)}" fill="${nuanta(hex, 0.7)}"/>`);
      g.push(`<ellipse cx="${cx}" cy="${(cy - 1.5).toFixed(1)}" rx="${(A * 0.55).toFixed(1)}" ry="${(B * 0.55).toFixed(1)}" fill="${nuanta(hex, 1.15)}" stroke="${nuanta(hex, 0.6)}" stroke-width="0.6"/>`);
    }
    out.push(`<g opacity="${op}">${g.join('')}</g>`);
  }
  const latime = Math.round((maxX - minX) * scara);
  const inaltime = Math.round((maxY - minY) * scara);
  const t = titlu ? `<title>${String(titlu).replace(/[<>&"]/g, '')}</title>` : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${(maxX - minX).toFixed(1)} ${(maxY - minY).toFixed(1)}" width="${latime}" height="${inaltime}" role="img">${t}${out.join('')}</svg>`;
  return { svg, latime, inaltime };
}

/** Desenele tuturor pașilor unei fișe: la fiecare pas, ce era înainte (șters) și ce se adaugă (plin). */
export function desenePasi(fisa, opt = {}) {
  const puse = [];
  return (fisa.pasi || []).map((pas, k) => {
    const d = deseneaza(puse.slice(), pas.piese || [], { titlu: `Pasul ${k + 1}`, ...opt });
    puse.push(...(pas.piese || []));
    return d;
  });
}
