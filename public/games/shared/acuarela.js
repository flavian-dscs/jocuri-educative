// Acuarela: hârtie cu textură, pensulă de acuarelă (pata se întinde, marginile se închid la culoare când se usucă,
// straturile se amestecă), desene de colorat cu contur. O folosesc jocul „Pictorii isteți” și „Atelierul de pictură”.
// Fișier obișnuit (nu modul), ca să meargă și în jocuri, și pe platformă: pune totul în window.Acuarela.
(function (g) {
  'use strict';
  const L = 400; // desenele sunt gândite pe o foaie de 400 × 400

  // ---------- forme ----------
  const C = (cx, cy, r) => `M${cx - r} ${cy}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
  const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0Z`;
  const R = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
  const P = (...pts) => 'M' + pts.map((p) => p.join(' ')).join('L') + 'Z';
  const f1 = (n) => Math.round(n * 10) / 10;
  /** Elipsă rotită (în grade), ca poligon fin. */
  function EP(cx, cy, rx, ry, ung) {
    const a = (ung * Math.PI) / 180;
    const pts = [];
    for (let i = 0; i < 48; i++) {
      const t = (i / 48) * Math.PI * 2;
      const x = rx * Math.cos(t), y = ry * Math.sin(t);
      pts.push([f1(cx + x * Math.cos(a) - y * Math.sin(a)), f1(cy + x * Math.sin(a) + y * Math.cos(a))]);
    }
    return P(...pts);
  }
  /** Stea cu 5 colțuri. */
  function S(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r * 0.45 : r;
      pts.push([f1(cx + rr * Math.cos(a)), f1(cy + rr * Math.sin(a))]);
    }
    return P(...pts);
  }
  /** Coroană de copac / nor: cerc cu „valuri” pe margine. */
  function V(cx, cy, r, valuri, adanc, sx = 1, sy = 1) {
    const pts = [];
    for (let i = 0; i < 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const rr = r + adanc * Math.abs(Math.sin((t * valuri) / 2));
      pts.push([f1(cx + rr * Math.cos(t) * sx), f1(cy + rr * Math.sin(t) * sy)]);
    }
    return P(...pts);
  }
  /** Bandă de curcubeu. */
  const B = (cx, cy, R1, r) => `M${cx - R1} ${cy}A${R1} ${R1} 0 0 1 ${cx + R1} ${cy}L${cx + r} ${cy}A${r} ${r} 0 0 0 ${cx - r} ${cy}Z`;
  const IARBA = 'M0 335Q100 312 200 330T400 322V400H0Z';
  const nor = (x, y, s = 1) => V(x, y, 22 * s, 7, 10 * s, 1.6, 0.8);

  // Fiecare piesă e o zonă închisă; ordinea e și ordinea în care se pictează (cele de mai târziu stau deasupra).
  const DESENE = [
    {
      id: 'casa', nume: 'Căsuța', icon: '🏡',
      piese: [
        ['iarba', IARBA, '#6cc04a'],
        ['hornul', P([238, 167], [238, 112], [266, 112], [266, 146]), '#b5523b'],
        ['acoperișul', P([68, 208], [190, 112], [312, 208]), '#d9534f'],
        ['peretele', R(90, 205, 200, 135), '#f6d186'],
        ['ușa', R(168, 262, 46, 78), '#8b5a2b'],
        ['fereastra din stânga', R(108, 228, 44, 40), '#7cc8f0'],
        ['fereastra din dreapta', R(230, 228, 44, 40), '#7cc8f0'],
        ['soarele', C(338, 66, 30), '#ffc61a'],
        ['norul', nor(95, 70), '#9cc3ea'],
      ],
      linii: ['M130 228V268M108 248H152', 'M252 228V268M230 248H274', 'M204 300h4'],
    },
    {
      id: 'floare', nume: 'Floarea', icon: '🌷',
      piese: [
        ['tulpina', R(194, 150, 12, 160), '#4caf50'],
        ['frunza din stânga', EP(160, 250, 38, 14, -30), '#5cbf5c'],
        ['frunza din dreapta', EP(240, 232, 38, 14, 30), '#5cbf5c'],
        ['ghiveciul', P([142, 322], [258, 322], [244, 390], [156, 390]), '#c8643b'],
        ['marginea ghiveciului', R(130, 304, 140, 22), '#a94f2c'],
        ...[0, 1, 2, 3, 4].map((k) => {
          const a = -Math.PI / 2 + (k * 2 * Math.PI) / 5;
          return [`petala ${k + 1}`, EP(f1(200 + 44 * Math.cos(a)), f1(128 + 44 * Math.sin(a)), 32, 21, (a * 180) / Math.PI), k % 2 ? '#ff8fc0' : '#ff5c9a'];
        }),
        ['mijlocul', C(200, 128, 24), '#ffc61a'],
      ],
    },
    {
      id: 'fluture', nume: 'Fluturele', icon: '🦋',
      piese: [
        ['aripa de sus din stânga', EP(140, 150, 72, 52, -30), '#ff9f1c'],
        ['aripa de sus din dreapta', EP(260, 150, 72, 52, 30), '#ff9f1c'],
        ['aripa de jos din stânga', EP(152, 252, 52, 40, 30), '#ffbf69'],
        ['aripa de jos din dreapta', EP(248, 252, 52, 40, -30), '#ffbf69'],
        ['pata din stânga', C(132, 145, 18), '#2ec4b6'],
        ['pata din dreapta', C(268, 145, 18), '#2ec4b6'],
        ['antenele', 'M194 100Q176 62 158 52L162 46Q184 58 199 98ZM206 100Q224 62 242 52L238 46Q216 58 201 98Z', '#6d4c41'],
        ['corpul', EP(200, 205, 14, 82, 0), '#7b5a4b'],
        ['capul', C(200, 112, 18), '#6d4c41'],
      ],
    },
    {
      id: 'peste', nume: 'Peștișorul', icon: '🐠',
      piese: [
        ['coada', P([112, 200], [40, 138], [58, 200], [40, 262]), '#ff7f50'],
        ['înotătoarea de sus', 'M168 146Q196 92 252 118Q240 134 236 150Z', '#ff7f50'],
        ['înotătoarea de jos', 'M190 256Q210 292 242 286Q232 270 230 254Z', '#ff7f50'],
        ['corpul', E(200, 200, 100, 62), '#ffa94d'],
        ['dunga 1', 'M162 150Q150 200 162 250L178 253Q166 200 178 147Z', '#ffd43b'],
        ['dunga 2', 'M208 145Q196 200 208 255L225 255Q213 200 225 145Z', '#ffd43b'],
        ['ochiul', C(256, 186, 16), '#d7ecff'],
        ['pupila', C(260, 186, 7), '#1d3557'],
        ['bulele', C(322, 140, 10) + C(337, 108, 7) + C(347, 82, 5), '#7fc8d8'],
      ],
      linii: ['M282 214Q290 220 297 214'],
    },
    {
      id: 'racheta', nume: 'Racheta', icon: '🚀',
      piese: [
        ['flacăra', 'M168 300Q200 392 232 300Z', '#ff6b35'],
        ['miezul flăcării', 'M184 300Q200 350 216 300Z', '#ffd23f'],
        ['aripioara din stânga', P([162, 236], [118, 304], [162, 298]), '#e63946'],
        ['aripioara din dreapta', P([238, 236], [282, 304], [238, 298]), '#e63946'],
        ['corpul', R(160, 160, 80, 140), '#cfd8f5'],
        ['vârful', 'M160 160Q200 58 240 160Z', '#e63946'],
        ['hubloul', C(200, 208, 24), '#457b9d'],
        ['geamul hubloului', C(200, 208, 14), '#a8dadc'],
        ['stelele', S(78, 92, 22) + S(322, 128, 18) + S(300, 330, 14), '#ffc61a'],
      ],
    },
    {
      id: 'masina', nume: 'Mașinuța', icon: '🚗',
      piese: [
        ['drumul', R(0, 330, 400, 70), '#8d99ae'],
        ['cabina', 'M112 236L142 176H260L296 236Z', '#4895ef'],
        ['caroseria', 'M48 302V254Q48 236 66 236H332Q352 236 354 256V302Z', '#3a56d4'],
        ['geamul din față', P([208, 230], [208, 188], [254, 188], [278, 230]), '#caf0f8'],
        ['geamul din spate', P([130, 230], [151, 188], [196, 188], [196, 230]), '#caf0f8'],
        ['roata din spate', C(115, 302, 34), '#2b2d42'],
        ['janta din spate', C(115, 302, 14), '#adb5bd'],
        ['roata din față', C(287, 302, 34), '#2b2d42'],
        ['janta din față', C(287, 302, 14), '#adb5bd'],
        ['farul', E(344, 262, 8, 11), '#ffd23f'],
      ],
      linii: ['M202 236V300', 'M216 256h14'],
    },
    {
      id: 'copac', nume: 'Mărul', icon: '🍎',
      piese: [
        ['iarba', IARBA, '#6cc04a'],
        ['trunchiul', 'M180 340L188 220H212L220 340Z', '#8b5a2b'],
        ['coroana', V(200, 160, 82, 9, 16), '#4fae52'],
        ['mărul 1', C(158, 128, 14), '#e63946'],
        ['mărul 2', C(236, 110, 14), '#e63946'],
        ['mărul 3', C(252, 186, 14), '#e63946'],
        ['mărul 4', C(172, 196, 14), '#e63946'],
        ['soarele', C(342, 58, 26), '#ffc61a'],
        ['norul', nor(70, 56, 0.9), '#9cc3ea'],
      ],
    },
    {
      id: 'pisica', nume: 'Pisicuța', icon: '🐱',
      piese: [
        ['coada', 'M272 326Q352 318 340 250Q336 232 350 222Q366 236 356 260Q362 346 276 346Z', '#f4a261'],
        ['corpul', E(215, 296, 75, 62), '#f4a261'],
        ['urechea din stânga', P([146, 152], [150, 84], [192, 122]), '#e76f51'],
        ['urechea din dreapta', P([254, 152], [250, 84], [208, 122]), '#e76f51'],
        ['capul', C(200, 172, 62), '#f6b27a'],
        ['ochiul din stânga', E(178, 162, 10, 13), '#2a9d8f'],
        ['ochiul din dreapta', E(222, 162, 10, 13), '#2a9d8f'],
        ['năsucul', P([191, 184], [209, 184], [200, 194]), '#e76f51'],
        ['lăbuțele', E(178, 354, 20, 10) + E(250, 354, 20, 10), '#e9c46a'],
      ],
      linii: ['M200 194Q192 206 182 202M200 194Q208 206 218 202', 'M150 186L114 178M150 194L112 198M250 186L286 178M250 194L288 198'],
    },
    {
      id: 'curcubeu', nume: 'Curcubeul', icon: '🌈',
      piese: [
        ['banda roșie', B(200, 300, 172, 154), '#e63946'],
        ['banda portocalie', B(200, 300, 154, 136), '#fb8500'],
        ['banda galbenă', B(200, 300, 136, 118), '#ffd23f'],
        ['banda verde', B(200, 300, 118, 100), '#52b788'],
        ['banda albastră', B(200, 300, 100, 82), '#3a86ff'],
        ['banda mov', B(200, 300, 82, 64), '#8338ec'],
        ['norul din stânga', nor(46, 300, 1.2), '#9cc3ea'],
        ['norul din dreapta', nor(354, 300, 1.2), '#9cc3ea'],
        ['soarele', C(330, 70, 30), '#ffc61a'],
      ],
    },
    // ---------- de sezon (apar primele în lunile lor) ----------
    {
      id: 'brad', nume: 'Brăduțul', icon: '🎄', luni: [11, 12, 1],
      piese: [
        ['zăpada', 'M0 340Q120 318 220 336T400 330V400H0Z', '#b9d3ee'],
        ['trunchiul', R(186, 318, 28, 40), '#8b5a2b'],
        ['crengile de jos', P([90, 324], [310, 324], [200, 210]), '#2f8f4e'],
        ['crengile din mijloc', P([115, 252], [285, 252], [200, 150]), '#3aa35b'],
        ['crengile de sus', P([140, 184], [260, 184], [200, 98]), '#48b86a'],
        ['steaua', S(200, 88, 26), '#ffc61a'],
        ['globurile roșii', C(160, 300, 10) + C(240, 292, 10) + C(200, 266, 9), '#e63946'],
        ['globurile albastre', C(176, 228, 9) + C(228, 218, 9) + C(200, 170, 8), '#3a86ff'],
        ['cadoul', R(282, 330, 56, 44), '#d6336c'],
        ['panglica', R(305, 330, 10, 44), '#ffd23f'],
      ],
    },
    {
      id: 'om-de-zapada', nume: 'Omul de zăpadă', icon: '⛄', luni: [12, 1, 2],
      piese: [
        ['zăpada', 'M0 345Q120 325 220 342T400 336V400H0Z', '#b9d3ee'],
        ['bulgărele de jos', C(200, 300, 68), '#d4e3f3'],
        ['bulgărele din mijloc', C(200, 198, 50), '#dbe8f6'],
        ['capul', C(200, 116, 38), '#e2edf8'],
        ['fularul', 'M160 150Q200 168 240 150L242 164Q200 182 158 164ZM222 162L230 210L246 206L238 160Z', '#e63946'],
        ['pălăria', R(170, 50, 60, 34) + R(154, 80, 92, 10), '#2b2d42'],
        ['nasul de morcov', P([200, 112], [200, 126], [238, 120]), '#fb8500'],
        ['ochii', C(186, 104, 5) + C(214, 104, 5), '#2b2d42'],
        ['nasturii', C(200, 186, 6) + C(200, 208, 6) + C(200, 232, 6), '#2b2d42'],
      ],
      linii: ['M152 190L104 158M118 167L108 148', 'M248 190L296 158M282 167L292 148', 'M188 134Q200 142 212 134'],
    },
    {
      id: 'ghiocel', nume: 'Ghiocelul', icon: '🌱', luni: [2, 3],
      piese: [
        ['zăpada', 'M0 345Q120 325 220 342T400 336V400H0Z', '#b9d3ee'],
        ['frunza din stânga', 'M200 342Q160 282 170 222Q190 282 206 342Z', '#5cbf5c'],
        ['frunza din dreapta', 'M204 342Q250 292 246 232Q226 292 198 342Z', '#5cbf5c'],
        ['tulpina', 'M196 342Q192 250 210 170L216 172Q200 250 204 342Z', '#3f9e48'],
        ['petala din stânga', EP(197, 208, 15, 36, 22), '#dce9f7'],
        ['petala din dreapta', EP(229, 208, 15, 36, -22), '#dce9f7'],
        ['petala din mijloc', EP(213, 214, 15, 38, 0), '#e6eff9'],
        ['bobocul verde', C(213, 172, 10), '#4caf50'],
        ['soarele', C(330, 70, 30), '#ffc61a'],
      ],
      linii: ['M80 120q10 -12 20 0q10 -12 20 0', 'M60 170q8 -10 16 0q8 -10 16 0'],
    },
    {
      id: 'ou', nume: 'Oul de Paște', icon: '🥚', luni: [3, 4, 5],
      piese: [
        ['iarba', IARBA, '#6cc04a'],
        ['oul', 'M200 70C260 70 300 170 300 240C300 300 255 340 200 340C145 340 100 300 100 240C100 170 140 70 200 70Z', '#f7b6cf'],
        ['dunga în zigzag', P([115, 200], [137, 188], [159, 200], [181, 188], [203, 200], [225, 188], [247, 200], [269, 188], [285, 198], [285, 232], [269, 244], [247, 232], [225, 244], [203, 232], [181, 244], [159, 232], [137, 244], [115, 232]), '#8338ec'],
        ['bulinele', C(170, 142, 10) + C(230, 142, 10) + C(200, 116, 9), '#ffc61a'],
        ['cerculețele', C(162, 284, 12) + C(238, 284, 12) + C(200, 304, 12), '#3fb8e0'],
        ['oul mic', E(332, 318, 30, 38), '#b8e0a8'],
        ['soarele', C(340, 62, 26), '#ffc61a'],
        ['norul', nor(70, 60, 0.9), '#9cc3ea'],
      ],
      linii: ['M302 318q15 -10 30 0t30 0'],
    },
  ];
  /** Luna de acum (1–12) → desenele ei, primele în listă. */
  function deSezon(luna = new Date().getMonth() + 1) {
    return DESENE.filter((d) => d.luni?.includes(luna));
  }
  function inOrdine(luna) {
    const s = deSezon(luna);
    return [...s, ...DESENE.filter((d) => !s.includes(d))];
  }
  /** Desen în forma compactă ([nume, cale, culoare, fix]) → forma Plansei. „fix” = rămâne desenat, nu se pictează. */
  function pregateste(d) {
    if (d._gata) return d;
    d.piese = d.piese.map((p) => (Array.isArray(p) ? { nume: p[0], cale: p[1], culoare: p[2], fix: !!p[3] } : p));
    d.linii = d.linii || [];
    d.dePictat = d.piese.map((p, i) => (p.fix ? -1 : i)).filter((i) => i >= 0);
    d._gata = true;
    return d;
  }
  DESENE.forEach(pregateste);

  // Culorile din cutia de acuarele
  const CULORI = [
    { nume: 'Galben', c: '#ffcf0a' }, { nume: 'Portocaliu', c: '#fb8500' }, { nume: 'Roșu', c: '#e5383b' }, { nume: 'Roz', c: '#f06292' },
    { nume: 'Mov', c: '#7b2cbf' }, { nume: 'Albastru', c: '#1f5fd1' }, { nume: 'Bleu', c: '#3fb8e0' }, { nume: 'Verde', c: '#2f9e44' },
    { nume: 'Verde crud', c: '#8cc63f' }, { nume: 'Ocru', c: '#c98b2b' }, { nume: 'Maro', c: '#7f4a26' }, { nume: 'Gri', c: '#4a5568' },
  ];

  // ---------- hârtia ----------
  let _granula = null;
  /** O bucată de textură (fibrele hârtiei), folosită și la granulația pigmentului. */
  function granula() {
    if (_granula) return _granula;
    const n = 256;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d');
    const img = x.createImageData(n, n);
    // zgomot neted: câteva straturi de valori aleatoare, interpolate
    const strat = (pas) => {
      const m = n / pas + 1;
      const v = Array.from({ length: m * m }, () => Math.random());
      return (i, j) => {
        const a = i / pas, b = j / pas, i0 = Math.floor(a), j0 = Math.floor(b), fa = a - i0, fb = b - j0;
        const q = (ii, jj) => v[(jj % (m - 1)) * m + (ii % (m - 1))];
        const s = (t) => t * t * (3 - 2 * t);
        const top = q(i0, j0) * (1 - s(fa)) + q(i0 + 1, j0) * s(fa);
        const jos = q(i0, j0 + 1) * (1 - s(fa)) + q(i0 + 1, j0 + 1) * s(fa);
        return top * (1 - s(fb)) + jos * s(fb);
      };
    };
    const s1 = strat(32), s2 = strat(8), s3 = strat(2);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const v = 0.45 * s1(i, j) + 0.35 * s2(i, j) + 0.2 * s3(i, j);
        const k = (j * n + i) * 4;
        img.data[k] = img.data[k + 1] = img.data[k + 2] = 0;
        img.data[k + 3] = Math.max(0, Math.min(255, (v - 0.35) * 2.2 * 255));
      }
    x.putImageData(img, 0, 0);
    return (_granula = c);
  }

  /** Foaia de hârtie pentru acuarelă: albă-crem, cu fibre fine. */
  function hartie(c) {
    const x = c.getContext('2d');
    x.globalCompositeOperation = 'source-over';
    x.globalAlpha = 1;
    x.fillStyle = '#fffdf7';
    x.fillRect(0, 0, c.width, c.height);
    x.fillStyle = x.createPattern(granula(), 'repeat');
    x.globalAlpha = 0.045;
    x.save();
    x.scale(0.5, 0.5);
    x.fillRect(0, 0, c.width * 2, c.height * 2);
    x.restore();
    x.globalAlpha = 0.025;
    x.fillRect(0, 0, c.width, c.height);
    x.globalAlpha = 1;
  }

  function hex(c) {
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  const rgba = (c, a) => {
    const [r, gg, b] = hex(c);
    return `rgba(${r},${gg},${b},${a})`;
  };
  // culoarea în spațiul Lab (cum o vede ochiul): pentru comparația cu modelul
  function lab([r, gg, b]) {
    const f = (v) => ((v /= 255) > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92);
    const [R, G, B] = [f(r), f(gg), f(b)];
    const X = (R * 0.4124 + G * 0.3576 + B * 0.1805) / 0.95047, Y = R * 0.2126 + G * 0.7152 + B * 0.0722, Z = (R * 0.0193 + G * 0.1192 + B * 0.9505) / 1.08883;
    const t = (v) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
    return [116 * t(Y) - 16, 500 * (t(X) - t(Y)), 200 * (t(Y) - t(Z))];
  }
  /** E „aceeași culoare” ca în model? Îngăduitor (acuarela se amestecă, se închide când pui de două ori). */
  function laFel(pictat, model) {
    const [L1, a1, b1] = lab(pictat), [L2, a2, b2] = lab(model);
    const c1 = Math.hypot(a1, b1), c2 = Math.hypot(a2, b2);
    if (c2 < 18) return c1 < 26 && Math.abs(L1 - L2) < 40; // gri, negru, maro foarte stins: tot o culoare stinsă
    if (c1 < 12) return false; // modelul e colorat, pictura e gri
    let dh = Math.abs(Math.atan2(b1, a1) - Math.atan2(b2, a2)) * 180 / Math.PI;
    if (dh > 180) dh = 360 - dh;
    return dh < 34 && Math.abs(L1 - L2) < 42;
  }
  const panzaNoua = (w, h = w) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  };

  // ---------- planșa ----------
  /**
   * new Plansa(desen, { marime, interactiv, peContur }) → .el (un pătrat cu straturi)
   * Straturi: hârtia, vopseaua (amestec „multiply”), pata udă de acum, conturul deasupra.
   */
  class Plansa {
    constructor(desen, o = {}) {
      this.desen = desen = pregateste(desen);
      this.N = o.marime || 800;
      this.k = this.N / L;
      this.culoare = o.culoare || CULORI[5].c;
      this.raza = o.raza || 16;
      this.unealta = 'pensula';
      this.peContur = o.peContur !== false;
      this.istoric = [];
      this.pictate = new Set();
      this.cai = desen.piese.map((p) => new Path2D(p.cale));
      this.el = document.createElement('div');
      this.el.className = 'acuarela-plansa';
      Object.assign(this.el.style, { position: 'relative', isolation: 'isolate', aspectRatio: '1', touchAction: 'none', userSelect: 'none', borderRadius: '10px', overflow: 'hidden', boxShadow: '0 2px 10px rgba(60,40,20,.18)' });
      const strat = (nume, extra = {}) => {
        const c = panzaNoua(this.N);
        c.className = 'acuarela-' + nume;
        Object.assign(c.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' }, extra);
        this.el.append(c);
        return c;
      };
      this.hartie = strat('hartie');
      this.vopsea = strat('vopsea', { mixBlendMode: 'multiply' });
      this.umed = strat('umed', { mixBlendMode: 'multiply', opacity: '0.62' });
      this.contur = strat('contur');
      hartie(this.hartie);
      this.deseneazaConturul();
      this.masca = panzaNoua(this.N);
      if (o.interactiv) this.porneste();
    }

    deseneazaConturul() {
      const x = this.contur.getContext('2d');
      x.clearRect(0, 0, this.N, this.N);
      x.save();
      x.scale(this.k, this.k);
      x.lineJoin = 'round';
      x.lineCap = 'round';
      x.strokeStyle = '#3b3631';
      x.lineWidth = 3;
      // fiecare piesă acoperă liniile celor de sub ea, apoi își trage conturul
      this.cai.forEach((p, i) => {
        const piesa = this.desen.piese[i];
        if (piesa.fix) {
          // detaliile mici (ochi, mustăți, sclipiri) rămân desenate, în culoarea lor
          x.globalCompositeOperation = 'source-over';
          x.fillStyle = piesa.culoare;
          x.fill(p);
          return;
        }
        x.globalCompositeOperation = 'destination-out';
        x.fill(p);
        x.globalCompositeOperation = 'source-over';
        x.stroke(p);
      });
      for (const l of this.desen.linii) x.stroke(new Path2D(l));
      x.restore();
    }

    /** Ce piesă e sub punctul (x, y) din foaia de 400: cea de deasupra; -1 = fundalul. */
    piesaLa(x, y) {
      const t = (Plansa._test ||= panzaNoua(1).getContext('2d'));
      for (let i = this.cai.length - 1; i >= 0; i--) if (!this.desen.piese[i].fix && t.isPointInPath(this.cai[i], x, y)) return i;
      return -1;
    }

    /** Masca zonei i: piesa, fără piesele care stau deasupra ei (-1 = tot ce nu e desen). */
    fa_masca(i, c = this.masca) {
      const x = c.getContext('2d');
      const k = c.width / L;
      x.save();
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalCompositeOperation = 'source-over';
      x.clearRect(0, 0, c.width, c.height);
      x.setTransform(k, 0, 0, k, 0, 0);
      x.fillStyle = '#000';
      if (i < 0) x.fillRect(0, 0, L, L);
      else x.fill(this.cai[i]);
      x.globalCompositeOperation = 'destination-out';
      for (let j = i + 1; j < this.cai.length; j++) x.fill(this.cai[j]);
      x.restore();
      return c;
    }

    // ----- pensula -----
    /** O pată de acuarelă: margini moi, puțin neregulate. */
    pata(x, y, r, culoare, ctx = this.umed.getContext('2d')) {
      const k = this.k;
      const X = x * k, Y = y * k, Rr = r * k;
      const gr = ctx.createRadialGradient(X, Y, 0, X, Y, Rr);
      gr.addColorStop(0, rgba(culoare, 0.95));
      gr.addColorStop(0.62, rgba(culoare, 0.85));
      gr.addColorStop(1, rgba(culoare, 0));
      ctx.fillStyle = gr;
      ctx.beginPath();
      // o margine ușor „mâncată”, ca la pensula adevărată
      const n = 14;
      for (let i = 0; i <= n; i++) {
        const a = (i / n) * Math.PI * 2;
        const rr = Rr * (0.86 + Math.random() * 0.18);
        i ? ctx.lineTo(X + rr * Math.cos(a), Y + rr * Math.sin(a)) : ctx.moveTo(X + rr * Math.cos(a), Y + rr * Math.sin(a));
      }
      ctx.fill();
      // din când în când apa duce puțin pigment mai departe
      if (Math.random() < 0.1) {
        const a = Math.random() * Math.PI * 2, d = Rr * (0.4 + Math.random() * 0.4);
        const gr2 = ctx.createRadialGradient(X + d * Math.cos(a), Y + d * Math.sin(a), 0, X + d * Math.cos(a), Y + d * Math.sin(a), Rr * 0.45);
        gr2.addColorStop(0, rgba(culoare, 0.4));
        gr2.addColorStop(1, rgba(culoare, 0));
        ctx.fillStyle = gr2;
        ctx.fillRect(X + d * Math.cos(a) - Rr, Y + d * Math.sin(a) - Rr, Rr * 2, Rr * 2);
      }
    }

    /** Un strat de culoare sub tușe, pe toată zona, ca să nu rămână pete albe. */
    spala(culoare) {
      const x = this.umed.getContext('2d');
      x.save();
      x.globalCompositeOperation = 'destination-over';
      x.fillStyle = rgba(culoare, 0.72);
      x.fillRect(0, 0, this.N, this.N);
      x.restore();
      this.taie();
    }

    /** Pata udă rămâne în zona începută (dacă „pensula cuminte” e pornită). */
    taie() {
      if (!this.zona) return;
      const x = this.umed.getContext('2d');
      x.save();
      x.globalCompositeOperation = 'destination-in';
      x.drawImage(this.masca, 0, 0);
      x.restore();
    }

    /** O pânză de lucru, refolosită (curată) la fiecare pată, în loc de una nouă de fiecare dată. */
    _curat(nume) {
      const c = (this[nume] ||= panzaNoua(this.N));
      const x = c.getContext('2d');
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalCompositeOperation = 'source-over';
      x.globalAlpha = 1;
      x.filter = 'none';
      x.clearRect(0, 0, c.width, c.height);
      return c;
    }

    /** Pata se usucă: pigmentul se adună pe margini, hârtia îi dă granulație, culoarea se așază peste celelalte. */
    usuca(apa = false) {
      const N = this.N;
      const u = this.umed;
      this.taie();
      const blur = this._curat('_blur');
      const bx = blur.getContext('2d');
      bx.filter = `blur(${Math.round(3.5 * this.k)}px)`;
      bx.drawImage(u, 0, 0);
      bx.filter = 'none';
      const v = this.vopsea.getContext('2d');
      v.save();
      if (apa) {
        // apa ridică pigmentul: o zonă mai luminoasă, cu margini moi
        v.globalCompositeOperation = 'destination-out';
        v.globalAlpha = 0.5;
        v.drawImage(blur, 0, 0);
      } else {
        // marginea mai închisă: pata minus varianta ei încețoșată
        const rama = this._curat('_rama');
        const rx = rama.getContext('2d');
        rx.drawImage(u, 0, 0);
        rx.globalCompositeOperation = 'destination-out';
        rx.globalAlpha = 0.9;
        rx.drawImage(blur, 0, 0);
        // granulația: pigmentul se așază în fibrele hârtiei
        const ux = u.getContext('2d');
        ux.save();
        ux.globalCompositeOperation = 'destination-out';
        ux.globalAlpha = 0.16;
        ux.fillStyle = ux.createPattern(granula(), 'repeat');
        ux.fillRect(0, 0, N, N);
        ux.restore();
        v.globalCompositeOperation = 'multiply';
        v.globalAlpha = 0.6;
        v.drawImage(u, 0, 0);
        v.globalAlpha = 0.7;
        v.drawImage(rama, 0, 0);
        // un halou foarte fin unde apa a împins culoarea (tot în zonă)
        if (this.zona) {
          bx.globalCompositeOperation = 'destination-in';
          bx.drawImage(this.masca, 0, 0);
        }
        v.globalAlpha = 0.12;
        v.drawImage(blur, 0, 0);
      }
      v.restore();
      u.getContext('2d').clearRect(0, 0, N, N);
    }

    // Pașii pentru „înapoi” se țin în memoria obișnuită (ImageData), nu ca pânze: pânzele stau în
    // memoria plăcii video, iar pe tablele interactive (3 copii × 15 pași) aceasta se umplea și
    // ecranul se înnegrea.
    salveazaPas() {
      this.istoric.push(this.vopsea.getContext('2d').getImageData(0, 0, this.N, this.N));
      if (this.istoric.length > 10) this.istoric.shift();
    }
    inapoi() {
      const c = this.istoric.pop();
      if (!c) return false;
      this.vopsea.getContext('2d').putImageData(c, 0, 0);
      return true;
    }
    /** Eliberează pe loc memoria pânzelor (nu mai așteptăm curățenia browserului). */
    elibereaza() {
      this.blocat = true;
      this.istoric = [];
      for (const c of [this.hartie, this.vopsea, this.umed, this.contur, this.masca, this._blur, this._rama]) if (c) c.width = c.height = 0;
    }
    sterge() {
      this.salveazaPas();
      this.vopsea.getContext('2d').clearRect(0, 0, this.N, this.N);
    }
    aPictat() {
      return this.istoric.length > 0;
    }

    /** Pictatul cu degetul / mouse-ul. */
    porneste() {
      let id = null, ultim = null, timp = 0, ramas = 0, cadru = 0;
      const punct = (e) => {
        const b = this.el.getBoundingClientRect();
        return { x: ((e.clientX - b.left) / b.width) * L, y: ((e.clientY - b.top) / b.height) * L, t: performance.now() };
      };
      const redesen = () => {
        cadru = 0;
        this.taie();
      };
      const linie = (a, b) => {
        const d = Math.hypot(b.x - a.x, b.y - a.y);
        // mai repede → urmă mai subțire; mai încet → pata se lățește
        const viteza = d / Math.max(8, b.t - a.t);
        const r = this.raza * Math.max(0.65, Math.min(1.15, 1.15 - viteza * 0.25));
        const pas = Math.max(1, r * 0.22);
        for (ramas += d; ramas >= pas; ramas -= pas) {
          const t = 1 - (ramas - pas) / Math.max(d, 0.001);
          const tt = Math.max(0, Math.min(1, t));
          this.pata(a.x + (b.x - a.x) * tt, a.y + (b.y - a.y) * tt, r, this.unealta === 'apa' ? '#8a9bb0' : this.culoare);
        }
        if (!cadru) cadru = requestAnimationFrame(redesen);
      };
      this.el.addEventListener('pointerdown', (e) => {
        if (id !== null || this.blocat) return;
        id = e.pointerId;
        this.el.setPointerCapture?.(id);
        const p = punct(e);
        this.zona = this.peContur;
        if (this.zona) this.fa_masca(this.piesaLa(p.x, p.y));
        this.umed.style.opacity = this.unealta === 'apa' ? '0.25' : '0.62';
        ultim = p;
        ramas = 0;
        timp = p.t;
        this.pata(p.x, p.y, this.raza, this.unealta === 'apa' ? '#8a9bb0' : this.culoare);
        this.taie();
        e.preventDefault();
      });
      this.el.addEventListener('pointermove', (e) => {
        if (e.pointerId !== id) return;
        const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
        for (const ev of evs.length ? evs : [e]) {
          const p = punct(ev);
          linie(ultim, p);
          ultim = p;
        }
      });
      const gata = (e) => {
        if (e.pointerId !== id) return;
        id = null;
        if (cadru) cancelAnimationFrame(cadru), (cadru = 0);
        this.salveazaPas();
        this.usuca(this.unealta === 'apa');
        this.zona = false;
        this.onPictat?.(performance.now() - timp);
      };
      this.el.addEventListener('pointerup', gata);
      this.el.addEventListener('pointercancel', gata);
    }

    // ----- pictat automat (jocul cu întrebări) -----
    /** Marginile piesei i, în foaia de 400 (citite dintr-o mască mică). */
    cutie(i) {
      const m = panzaNoua(100);
      this.fa_masca(i, m);
      const d = m.getContext('2d').getImageData(0, 0, 100, 100).data;
      let x0 = 100, y0 = 100, x1 = -1, y1 = -1;
      for (let y = 0; y < 100; y++)
        for (let x = 0; x < 100; x++)
          if (d[(y * 100 + x) * 4 + 3] > 20) (x0 = Math.min(x0, x)), (y0 = Math.min(y0, y)), (x1 = Math.max(x1, x)), (y1 = Math.max(y1, y));
      if (x1 < 0) return null;
      return { x: x0 * 4 - 4, y: y0 * 4 - 4, w: (x1 - x0 + 1) * 4 + 8, h: (y1 - y0 + 1) * 4 + 8 };
    }

    /** Pictează piesa i cu tușe de acuarelă care merg în zigzag. Promite când s-a uscat. */
    picteazaPiesa(i, { culoare, durata = 900 } = {}) {
      if (this.pictate.has(i)) return Promise.resolve();
      this.pictate.add(i);
      const p = this.desen.piese[i];
      if (p.fix) return Promise.resolve();
      culoare = culoare || p.culoare;
      const b = this.cutie(i);
      if (!b) return Promise.resolve();
      this.fa_masca(i);
      this.zona = true;
      const r = Math.max(6, Math.min(26, Math.min(b.w, b.h) / 3.2));
      // drumul pensulei: rânduri orizontale, dus-întors
      const drum = [];
      const rand = r * 0.95;
      let dir = 1;
      for (let y = b.y + r * 0.4; y <= b.y + b.h + 0.01; y += rand) {
        drum.push(dir > 0 ? [b.x, y] : [b.x + b.w, y], dir > 0 ? [b.x + b.w, y] : [b.x, y]);
        dir = -dir;
      }
      if (drum.length < 2) drum.push([b.x, b.y + b.h / 2], [b.x + b.w, b.y + b.h / 2]);
      const lung = [0];
      for (let k = 1; k < drum.length; k++) lung.push(lung[k - 1] + Math.hypot(drum[k][0] - drum[k - 1][0], drum[k][1] - drum[k - 1][1]));
      const total = lung.at(-1);
      const pas = r * 0.3;
      let facut = 0, seg = 1;
      this.umed.style.opacity = '0.62';
      return new Promise((gata) => {
        const t0 = performance.now();
        const cadru = (acum) => {
          const tinta = Math.min(total, ((acum - t0) / durata) * total);
          for (; facut <= tinta; facut += pas) {
            while (seg < drum.length - 1 && lung[seg] < facut) seg++;
            const a = drum[seg - 1], c = drum[seg];
            const t = (facut - lung[seg - 1]) / Math.max(0.001, lung[seg] - lung[seg - 1]);
            this.pata(a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t + Math.sin(facut / 9) * r * 0.25, r * (0.9 + Math.random() * 0.2), culoare);
          }
          this.taie();
          if (tinta < total && !this.oprit) return requestAnimationFrame(cadru);
          this.spala(culoare);
          this.usuca();
          this.zona = false;
          gata();
        };
        if (durata <= 0) {
          facut = 0;
          for (; facut <= total; facut += pas) {
            while (seg < drum.length - 1 && lung[seg] < facut) seg++;
            const a = drum[seg - 1], c = drum[seg];
            const t = (facut - lung[seg - 1]) / Math.max(0.001, lung[seg] - lung[seg - 1]);
            this.pata(a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t, r, culoare);
          }
          this.spala(culoare);
          this.usuca();
          this.zona = false;
          return gata();
        }
        requestAnimationFrame(cadru);
      });
    }

    /**
     * Cât de bine e pictat: câte zone sunt acoperite cel puțin pe jumătate și ce parte din vopsea
     * a ieșit în afara desenului (pe fundal). Măsurat pe o grilă mică, ca să fie rapid.
     */
    acoperire(prag = 0.5) {
      const M = 80;
      const v = panzaNoua(M);
      const vx = v.getContext('2d', { willReadFrequently: true });
      vx.drawImage(this.vopsea, 0, 0, M, M);
      const vd = vx.getImageData(0, 0, M, M).data;
      const m = panzaNoua(M);
      const mx = m.getContext('2d', { willReadFrequently: true });
      let pictate = 0, vopseaTot = 0, vopseaAfara = 0, arieTot = 0, arieBuna = 0;
      const zone = this.desen.dePictat || this.desen.piese.map((_, i) => i);
      for (const i of zone) {
        this.fa_masca(i, m);
        const md = mx.getImageData(0, 0, M, M).data;
        let arie = 0, acoperit = 0;
        for (let k = 3; k < md.length; k += 4) if (md[k] > 128) { arie++; if (vd[k] > 40) acoperit++; }
        if (arie && acoperit / arie >= prag) pictate++;
        // după suprafață: o zonă pictată cel puțin pe jumătate contează întreagă
        arieTot += arie;
        arieBuna += arie && acoperit / arie >= prag ? arie : acoperit;
      }
      this.fa_masca(-1, m);
      const fd = mx.getImageData(0, 0, M, M).data;
      for (let k = 3; k < vd.length; k += 4) if (vd[k] > 40) { vopseaTot++; if (fd[k] > 128) vopseaAfara++; }
      return { pictate, total: zone.length, parte: arieTot ? arieBuna / arieTot : 0, iesit: vopseaTot ? vopseaAfara / vopseaTot : 0 };
    }

    /**
     * Cât seamănă pictura cu modelul (culorile desenului): ce parte din suprafață are culoarea sugerată.
     * Zonele albe din model (ochi, sclipiri) nu se socotesc: pe hârtie albă rămân oricum albe.
     */
    caModelul() {
      const M = 80;
      const v = panzaNoua(M);
      const vx = v.getContext('2d', { willReadFrequently: true });
      vx.drawImage(this.vopsea, 0, 0, M, M);
      const vd = vx.getImageData(0, 0, M, M).data;
      const m = panzaNoua(M);
      const mx = m.getContext('2d', { willReadFrequently: true });
      let arieTot = 0, arieLaFel = 0, zoneLaFel = 0, zone = 0;
      for (const i of this.desen.dePictat || []) {
        const model = hex(this.desen.piese[i].culoare);
        if (lab(model)[0] > 90) continue;
        this.fa_masca(i, m);
        const md = mx.getImageData(0, 0, M, M).data;
        let arie = 0, acoperit = 0, r = 0, gg = 0, b = 0, gr = 0;
        for (let k = 3; k < md.length; k += 4) {
          if (md[k] <= 128) continue;
          arie++;
          const al = vd[k];
          if (al > 40) {
            acoperit++;
            r += vd[k - 3] * al;
            gg += vd[k - 2] * al;
            b += vd[k - 1] * al;
            gr += al;
          }
        }
        if (!arie) continue;
        zone++;
        arieTot += arie;
        if (acoperit / arie >= 0.5 && laFel([r / gr, gg / gr, b / gr], model)) (arieLaFel += arie), zoneLaFel++;
      }
      return { parte: arieTot ? arieLaFel / arieTot : 0, zone, laFel: zoneLaFel };
    }

    /** Desenul întreg, cu toate piesele pictate (fără animație). */
    completeaza() {
      this.desen.piese.forEach((_, i) => this.picteazaPiesa(i, { durata: 0 }));
    }

    /** O singură imagine: hârtie + vopsea + contur. */
    imagine(marime = this.N) {
      const c = panzaNoua(marime);
      const x = c.getContext('2d');
      x.drawImage(this.hartie, 0, 0, marime, marime);
      x.globalCompositeOperation = 'multiply';
      x.drawImage(this.vopsea, 0, 0, marime, marime);
      x.globalCompositeOperation = 'source-over';
      x.drawImage(this.contur, 0, 0, marime, marime);
      return c;
    }
    exporta(tip = 'image/jpeg', calitate = 0.88, marime = this.N) {
      return this.imagine(marime).toDataURL(tip, calitate);
    }
  }

  /** Miniatura unui desen (doar conturul pe hârtie, sau pictat cu culorile lui). */
  function miniatura(desen, { marime = 160, pictat = false } = {}) {
    const p = new Plansa(desen, { marime: Math.max(200, marime * 2) });
    if (pictat) p.completeaza();
    const c = p.imagine(marime);
    p.elibereaza();
    c.className = 'acuarela-mini';
    return c;
  }

  g.Acuarela = { DESENE, CULORI, deSezon, inOrdine, Plansa, miniatura, hartie, granula, pregateste, laFel };
})(typeof window !== 'undefined' ? window : globalThis);
