// 🐻 „Ursulețul care număra stelele” (n01): cele 10 ilustrații, câte una pe pagină. Mostra stilului de carte.
import * as D from './desen.mjs';

const afaraFereastra = (nrStele, { nou = false, nor = false, brazi = true, luna = true } = {}) => {
  const poz = [[262, 70], [318, 60], [290, 104], [342, 96], [252, 120]];
  let s = D.cerNoapte({ luna: luna ? { x: 340, y: 64, r: 14 } : null, steleMici: 26 });
  if (nor) s += D.nor(300, 90, 0.8, '#9aa8d6', 0.5);
  poz.slice(0, nrStele).forEach(([x, y], i) => (s += D.stea(x, y, 6.5, { nou: nou && i === nrStele - 1, intarziere: 0.5 })));
  if (brazi) s += D.brad(250, 170, 0.55, { leagana: true }) + D.brad(285, 172, 0.7, { leagana: true, intarziere: 0.8 }) + D.brad(330, 168, 0.6, { leagana: true, intarziere: 1.6 }) + D.brad(362, 172, 0.5, { leagana: true, intarziere: 0.4 });
  return s;
};

export const PAGINI = [
  // 1. Căsuța de la marginea pădurii, luna peste brazi, Bumbi la fereastră
  () => D.pagina(D.cerNoapte({ luna: { x: 300, y: 70, r: 28 } })
    + D.dealuri()
    + D.brad(40, 240, 1.1, { leagana: true }) + D.brad(88, 250, 0.85, { leagana: true, intarziere: 1 }) + D.brad(330, 246, 1.2, { leagana: true, intarziere: 0.5 }) + D.brad(375, 252, 0.9, { leagana: true, intarziere: 1.5 })
    + D.casuta(200, 256, 1.05), { eticheta: 'Căsuța de lemn de la marginea pădurii, cu ursulețul la fereastră' }),
  // 2. Bumbi la fereastră, din spate; pe cer, prima stea
  () => D.pagina(D.camera({ afara: afaraFereastra(1, { nou: true }), fereastra: { x: 120, y: 34, w: 170, h: 138 } })
    + D.ursDinSpate(205, 244, 0.95), { eticheta: 'Bumbi privește pe fereastră prima stea' }),
  // 3. Două stele, lângă un nor subțire; Bumbi, cu ochii grei
  () => D.pagina(D.camera({ afara: afaraFereastra(2, { nou: true, nor: true }), fereastra: { x: 200, y: 34, w: 170, h: 138 } })
    + D.ursInPicioare(120, 262, 0.9, { ochi: 'grei' }), { eticheta: 'Bumbi, somnoros, și două stele pe cer' }),
  // 4. Mama ursoaică îl învelește în pat; borcanul cu miere pe raft
  () => D.pagina(D.camera({ afara: afaraFereastra(2), fereastra: { x: 236, y: 30, w: 140, h: 112 } })
    + D.ursInPat(170, 222, 0.95, { ochi: 'deschisi' }) + D.mamaUrs(318, 258, 0.82, { ochi: 'deschisi' }), { eticheta: 'Mama ursoaică îl învelește pe Bumbi cu o pătură moale' }),
  // 5. În pat, lângă fereastră: trei stele, brazii se leagănă în vânt
  () => D.pagina(D.camera({ afara: afaraFereastra(3, { nou: true }) + D.vant(250, 130, 2), fereastra: { x: 200, y: 30, w: 176, h: 140 }, raft: true })
    + D.ursInPat(150, 232, 0.95, { ochi: 'deschisi' }), { eticheta: 'Bumbi, în pat, vede trei stele' }),
  // 6. Afară: brazii foșnesc în vânt, căsuța mică, cu lumina caldă
  () => D.pagina(D.cerNoapte({ luna: { x: 70, y: 60, r: 20 } })
    + D.dealuri(['#22375f', '#1a2b50', '#13213e'])
    + D.casuta(312, 252, 0.6, { ursInFereastra: false })
    + D.brad(70, 262, 1.5, { leagana: true }) + D.brad(150, 268, 1.25, { leagana: true, intarziere: 0.7 }) + D.brad(220, 262, 1.4, { leagana: true, intarziere: 1.4 })
    + D.vant(90, 120, 3), { eticheta: 'Brazii foșnesc încet în vântul de noapte' }),
  // 7. Bufnița pe o creangă, luna ca o lampă uriașă
  () => D.pagina(D.cerNoapte({ luna: { x: 250, y: 110, r: 54 } })
    + D.dealuri(['#22375f', '#1a2b50', '#13213e'])
    + D.brad(40, 262, 1.3, { leagana: true }) + D.brad(360, 262, 1.2, { leagana: true, intarziere: 1 })
    + D.bufnita(150, 168, 1.35), { eticheta: 'O bufniță pe o creangă, sub luna mare' }),
  // 8. Patru stele; Bumbi, cald sub pătură, cu ochii grei
  () => D.pagina(D.camera({ afara: afaraFereastra(4, { nou: true }), fereastra: { x: 200, y: 30, w: 176, h: 140 } })
    + D.ursInPat(150, 232, 0.95, { ochi: 'grei' }), { eticheta: 'Bumbi, aproape adormit, și patru stele' }),
  // 9. Cerul plin de stele care se aprind una câte una
  () => {
    let s = D.cerNoapte({ luna: { x: 330, y: 60, r: 22 }, steleMici: 70 });
    const st = [[60, 60], [120, 40], [180, 80], [240, 50], [100, 120], [200, 140], [280, 110], [150, 180], [60, 170], [330, 160], [260, 190], [30, 110]];
    st.forEach(([x, y], i) => (s += D.stea(x, y, 5 + (i % 3) * 1.6, { nou: true, intarziere: 0.3 + i * 0.45 })));
    s += D.dealuri(['#1f3360', '#182a52', '#111d3a']) + D.brad(80, 270, 0.9) + D.brad(320, 272, 0.8);
    return D.pagina(s, { eticheta: 'Stelele se aprind una câte una pe tot cerul' });
  },
  // 10. Bumbi doarme adânc, cu un zâmbet mic, iar stelele îl veghează
  () => D.pagina(D.camera({ afara: afaraFereastra(5), fereastra: { x: 200, y: 30, w: 176, h: 140 }, lampa: false })
    + '<rect width="400" height="300" fill="#0b1534" opacity=".28"/>'
    + D.ursInPat(150, 232, 0.95, { ochi: 'inchisi', zzz: true }), { eticheta: 'Bumbi doarme adânc, iar stelele îl veghează' }),
];
