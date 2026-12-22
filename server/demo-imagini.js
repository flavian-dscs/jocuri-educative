'use strict';
// Școala demo: picturi de copil (PNG mici, desenate aici, fără biblioteci), pentru galeria clasei și desenele de acasă.
const zlib = require('node:zlib');

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = CRC[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
function bucata(tip, date) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(date.length);
  const t = Buffer.concat([Buffer.from(tip, 'ascii'), date]);
  const c = Buffer.alloc(4);
  c.writeUInt32BE(crc32(t));
  return Buffer.concat([len, t, c]);
}
function png(l, h, pixeli) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(l, 0);
  ihdr.writeUInt32BE(h, 4);
  ihdr[8] = 8; // 8 biți
  ihdr[9] = 2; // RGB
  const brut = Buffer.alloc((l * 3 + 1) * h);
  for (let y = 0; y < h; y++) pixeli.copy(brut, y * (l * 3 + 1) + 1, y * l * 3, (y + 1) * l * 3);
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), bucata('IHDR', ihdr), bucata('IDAT', zlib.deflateSync(brut)), bucata('IEND', Buffer.alloc(0))]);
}

const CULORI = {
  cer: [135, 206, 250], cerSeara: [255, 190, 140], iarba: [110, 190, 90], soare: [255, 210, 40], rosu: [230, 70, 60], maro: [150, 95, 55],
  albastru: [60, 120, 220], galben: [250, 220, 60], verde: [40, 150, 70], roz: [240, 130, 180], mov: [150, 90, 200], portocaliu: [250, 150, 40],
  alb: [255, 255, 255], apa: [70, 150, 220], gri: [150, 150, 160], zapada: [240, 246, 255],
};

function panza(l, h) {
  const p = Buffer.alloc(l * h * 3);
  const pune = (x, y, c) => {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || y < 0 || x >= l || y >= h) return;
    const i = (y * l + x) * 3;
    p[i] = c[0];
    p[i + 1] = c[1];
    p[i + 2] = c[2];
  };
  // un pic de „pensulă”: marginile ușor tremurate, ca la un desen de copil
  const tremur = (x, y) => Math.sin(x * 0.7 + y * 0.3) * 1.2;
  return {
    p,
    drept: (x0, y0, x1, y1, c) => { for (let y = y0; y < y1; y++) for (let x = x0 + tremur(0, y); x < x1 + tremur(1, y); x++) pune(x, y, c); },
    cerc: (cx, cy, r, c) => { for (let y = cy - r - 2; y <= cy + r + 2; y++) for (let x = cx - r - 2; x <= cx + r + 2; x++) if ((x - cx) ** 2 + (y - cy) ** 2 <= (r + tremur(x, y)) ** 2) pune(x, y, c); },
    triunghi: (ax, ay, bx, by, cx, cy, c) => {
      const semn = (px, py, x1, y1, x2, y2) => (px - x2) * (y1 - y2) - (x1 - x2) * (py - y2);
      for (let y = Math.min(ay, by, cy); y <= Math.max(ay, by, cy); y++)
        for (let x = Math.min(ax, bx, cx); x <= Math.max(ax, bx, cx); x++) {
          const d1 = semn(x, y, ax, ay, bx, by), d2 = semn(x, y, bx, by, cx, cy), d3 = semn(x, y, cx, cy, ax, ay);
          if (!((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0))) pune(x, y, c);
        }
    },
    linie: (x0, y0, x1, y1, g, c) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) for (let k = -g; k <= g; k++) pune(x0 + ((x1 - x0) * i) / n + k, y0 + ((y1 - y0) * i) / n, c); },
  };
}

const SCENE = ['casa', 'flori', 'iarna', 'peste', 'curcubeu', 'pom', 'barca', 'soare'];
const TITLURI = { casa: 'Casa mea', flori: 'Grădina cu flori', iarna: 'Iarna în sat', peste: 'Peștișorul din lac', curcubeu: 'Curcubeul', pom: 'Pomul cu mere', barca: 'Barca pe lac', soare: 'Soarele zâmbăreț' };

/** O pictură (PNG 320×240) cu scena aleasă; `v` schimbă culorile, ca să nu semene toate. */
function pictura(scena, v = 0) {
  const L = 320, H = 240;
  const d = panza(L, H);
  const c = CULORI;
  const viu = [c.rosu, c.albastru, c.mov, c.portocaliu, c.roz, c.verde][v % 6];
  const iarna = scena === 'iarna';
  d.drept(0, 0, L, H, iarna ? [200, 220, 245] : v % 4 === 3 ? c.cerSeara : c.cer);
  if (scena === 'peste' || scena === 'barca') d.drept(0, 140, L, H, c.apa);
  else d.drept(0, 170, L, H, iarna ? c.zapada : c.iarba);
  if (!iarna) {
    d.cerc(265, 45, 26, c.soare);
    for (let k = 0; k < 8; k++) d.linie(265 + Math.cos(k * 0.785) * 32, 45 + Math.sin(k * 0.785) * 32, 265 + Math.cos(k * 0.785) * 44, 45 + Math.sin(k * 0.785) * 44, 1, c.soare);
  }
  if (scena === 'casa' || iarna) {
    d.drept(70, 110, 170, 185, iarna ? c.maro : viu);
    d.triunghi(60, 112, 180, 112, 120, 60, iarna ? c.alb : c.maro);
    d.drept(108, 145, 132, 185, c.maro);
    d.drept(82, 125, 100, 142, c.galben);
    d.drept(140, 125, 158, 142, c.galben);
  }
  if (iarna) {
    d.cerc(235, 175, 26, c.alb);
    d.cerc(235, 132, 18, c.alb);
    d.triunghi(235, 130, 235, 136, 252, 133, c.portocaliu);
    for (let k = 0; k < 40; k++) d.cerc((k * 73 + v * 31) % L, (k * 47 + v * 13) % 150, 2, c.alb);
  }
  if (scena === 'flori' || scena === 'casa')
    for (let k = 0; k < 6; k++) {
      const x = 30 + k * 50 + (v % 3) * 4;
      d.linie(x, 220, x, 190, 1, c.verde);
      d.cerc(x, 186, 9, [viu, c.galben, c.roz][k % 3]);
      d.cerc(x, 186, 3, c.galben);
    }
  if (scena === 'pom') {
    d.drept(150, 120, 170, 200, c.maro);
    d.cerc(160, 100, 52, c.verde);
    for (let k = 0; k < 7; k++) d.cerc(130 + ((k * 37) % 62), 80 + ((k * 23) % 46), 7, c.rosu);
  }
  if (scena === 'peste') {
    d.cerc(150, 190, 24, viu === c.portocaliu ? c.galben : c.portocaliu);
    d.triunghi(170, 190, 200, 170, 200, 210, c.portocaliu);
    d.cerc(140, 184, 4, c.alb);
    for (let k = 0; k < 4; k++) d.cerc(90 + k * 6, 170 - k * 14, 4 + k, c.alb);
  }
  if (scena === 'barca') {
    d.triunghi(100, 140, 220, 140, 195, 165, c.maro);
    d.drept(158, 60, 163, 140, c.maro);
    d.triunghi(163, 62, 163, 132, 215, 132, viu);
  }
  if (scena === 'curcubeu') {
    const arc = [c.rosu, c.portocaliu, c.galben, c.verde, c.albastru, c.mov];
    arc.forEach((col, i) => { for (let a = 0; a <= 180; a += 0.6) d.cerc(160 + Math.cos((a * Math.PI) / 180) * (120 - i * 10), 175 - Math.sin((a * Math.PI) / 180) * (120 - i * 10), 4, col); });
  }
  if (scena === 'soare') {
    d.cerc(160, 110, 55, c.soare);
    d.cerc(140, 95, 7, c.maro);
    d.cerc(180, 95, 7, c.maro);
    for (let a = 20; a <= 160; a += 2) d.cerc(160 + Math.cos((a * Math.PI) / 180) * 30, 115 + Math.sin((a * Math.PI) / 180) * 22, 2, c.maro);
  }
  return png(L, H, d.p);
}

/** Un PDF simplu (o pagină A4, text cu Helvetica), pentru documentele de probă ale proiectului.
 *  Diacriticele se scriu fără semne (fontul de bază al PDF-ului nu le are). */
function pdf(titlu, linii) {
  const fara = (t) => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[„”]/g, '"').replace(/[–—]/g, '-').replace(/[\\()]/g, (c) => `\\${c}`);
  const text = [`BT /F1 18 Tf 56 780 Td (${fara(titlu)}) Tj ET`, 'BT /F1 9 Tf 56 762 Td (Document de proba - Scoala Demo sKOOLplay) Tj ET',
    ...linii.map((l, i) => `BT /F1 11 Tf 56 ${730 - i * 18} Td (${fara(l)}) Tj ET`)].join('\n');
  const ob = ['<< /Type /Catalog /Pages 2 0 R >>', '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>', `<< /Length ${Buffer.byteLength(text)} >>\nstream\n${text}\nendstream`];
  let out = '%PDF-1.4\n';
  const poz = [];
  ob.forEach((o, i) => { poz.push(Buffer.byteLength(out)); out += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = Buffer.byteLength(out);
  out += `xref\n0 ${ob.length + 1}\n0000000000 65535 f \n${poz.map((p) => `${String(p).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${ob.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return Buffer.from(out, 'latin1');
}

module.exports = { pictura, pdf, SCENE, TITLURI };
