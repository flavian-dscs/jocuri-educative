// Științe ale naturii, clasa a IV-a: Transferul de căldură între obiecte – căldura trece de la corpul mai cald la cel mai
// rece, până ajung la aceeași temperatură (ceaiul care se răcește, gheața în palmă); materiale conductoare de căldură
// (metalele) și izolatoare (lemnul, plasticul, lâna, aerul): mânerul tigăii, mănușa de bucătărie, blana, geamul termopan,
// termosul; siguranța la bucătărie; un experiment cu predicție (borcanul învelit în fular). Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-transferul-caldurii', titlu: 'Transferul de căldură. Materiale conductoare și izolatoare de căldură', icon: '🌡️', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-transferul-caldurii'] };
export const CAPITOLE = ['Pornim', 'Încotro merge căldura', 'Conductoare și izolatoare', 'Experimentul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const sag = (k, x, y = 140) => ({ k, w: '➜', x, y, m: 56, c: '#f87171' });

const CEAI = [ob('ce', '☕', 'ceaiul: 70 °C', 150), sag('s1', 312), ob('ae', '🏠', 'aerul camerei: 20 °C', 474), et('r1', 'căldura trece de la cald la rece', 312, 300, '#fecaca', 24)];
const GHEATA = [ob('pa', '✋', 'palma: caldă', 150), sag('s1', 312), ob('gh', '🧊', 'gheața: rece', 474), et('r1', 'căldura iese din palmă și intră în gheață', 312, 300, '#bfdbfe', 22)];
const LAPTE = [
  ob('ap', '♨️', 'apa caldă se răcește', 170, 130, 90), ob('la', '🍼', 'laptele rece se încălzește', 454, 130, 90),
  et('r1', 'transfer de căldură', 312, 260, '#fde68a', 24), et('r2', 'până la aceeași temperatură', 312, 320, '#bbf7d0', 24),
];
const TABEL = [
  et('h1', 'Conductoare de căldură', 160, 50, '#fecaca', 22), et('h2', 'Izolatoare de căldură', 464, 50, '#bfdbfe', 22),
  et('a1', 'fierul, oțelul', 160, 115, '#f8fafc'), et('a2', 'lemnul, pluta', 464, 115, '#f8fafc'),
  et('b1', 'aluminiul', 160, 175, '#f8fafc'), et('b2', 'plasticul', 464, 175, '#f8fafc'),
  et('c1', 'cuprul', 160, 235, '#f8fafc'), et('c2', 'lâna, blana, aerul liniștit', 464, 235, '#f8fafc'),
];
const tabel = (n) => TABEL.filter((o) => /^h/.test(o.k) || ['a', 'b', 'c'].slice(0, n).includes(o.k[0]));
const BUCATARIE = [ob('ti', '🍳', 'tigaia de metal', 130, 130, 90), ob('ln', '🥄', 'lingura de lemn', 312, 130, 80), ob('mn', '🧤', 'mănușa de bucătărie', 494, 130, 80), et('r1', 'Ne ținem mâna doar pe izolatoare!', 312, 300, '#bbf7d0', 22)];
const SIGURANTA = [
  et('g0', 'La bucătărie, doar cu un adult', 312, 70, '#bbf7d0', 24),
  et('g1', 'Nu atingem vasele fierbinți.', 312, 150, '#fecaca'),
  et('g2', 'Prindem vasele cu mănuși groase.', 312, 210, '#fecaca'),
  et('g3', 'Ținem mânerul tigăii spre interior.', 312, 270, '#fecaca'),
];
const AER = [ob('pl', '🧶', 'lâna', 120, 130, 80), ob('bl', '🐻', 'blana', 260, 130, 80), ob('fe', '🪟', 'geamul termopan', 400, 130, 80), ob('te', '🍵', 'termosul', 530, 130, 80), et('r1', 'aerul prins în ele oprește căldura', 312, 300, '#bfdbfe', 22)];
const BORCANE = (dupa) => [
  ob('b1', '🫙', 'fără fular', 180, 120, 100), ob('b2', '🫙', 'învelit în fular de lână', 444, 120, 100), ob('fu', '🧣', null, 444, 120, 60),
  et('t1', dupa ? 'după 20 de minute: 30 °C' : 'la început: 40 °C', 180, 260, dupa ? '#bfdbfe' : '#fde68a', 20),
  et('t2', dupa ? 'după 20 de minute: 36 °C' : 'la început: 40 °C', 444, 260, dupa ? '#fecaca' : '#fde68a', 20),
  ...(dupa ? [et('t3', 'Fularul a încetinit pierderea de căldură.', 312, 340, '#bbf7d0', 22)] : []),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi urmărim căldura: încotro călătorește, prin ce trece ușor și ce o oprește. La final facem și un experiment.' },
  { c: 'C', poza: 'gandeste', t: 'Ceaiul meu fierbinte se răcește dacă îl las pe masă. Unde se duce căldura lui?' },

  // Încotro merge căldura
  { cap: 1, c: 'B', poza: 'arata', t: 'Căldura trece mereu de la corpul mai cald la corpul mai rece. Ceaiul este mai cald decât cana, masa și aerul din cameră, așa că le dă din căldura lui. De aceea se răcește.', s: { obiecte: CEAI } },
  { c: 'B', poza: 'arata', t: 'Acum ține în palmă un cub de gheață. Palma este mai caldă, deci căldura iese din palmă și intră în gheață. Gheața se topește, iar palma se răcește. Nu frigul intră în mână, ci căldura pleacă din ea.', s: { obiecte: GHEATA } },
  { c: 'B', q: { text: 'Ții în palmă un cub de gheață. Ce se întâmplă de fapt?', var: ['căldura iese din palmă', 'frigul intră în palmă', 'nu trece nimic'], corect: 'căldura iese din palmă', bine: 'Bravo! Căldura trece de la palma caldă spre gheața rece. Așa se topește gheața.', rau: 'Frigul nu călătorește. Căldura trece din palma caldă în gheața rece, de aceea palma se răcește.' }, s: { obiecte: GHEATA } },
  { c: 'B', poza: 'arata', t: 'Trecerea căldurii de la un corp la altul se numește transfer de căldură. Pune o sticluță cu lapte rece într-un vas cu apă caldă. Laptele se încălzește, apa se răcește, iar transferul se oprește când ajung la aceeași temperatură.', s: { obiecte: LAPTE } },
  { c: 'C', poza: 'bucuros', t: 'Deci și supa din farfurie se răcește pentru că dă căldură aerului, până ajung la fel de calde!' },

  // Conductoare și izolatoare
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele materiale lasă căldura să treacă repede prin ele. Ele se numesc materiale conductoare de căldură. Cele mai bune sunt metalele: oala de metal duce repede căldura de la aragaz la mâncare.', s: { obiecte: tabel(1).filter((o) => /1$/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Lingurița de metal lăsată în ceaiul cald se încălzește până la coadă. Fierul, aluminiul și cuprul sunt toate bune conducătoare de căldură.', s: { obiecte: tabel(3).filter((o) => /1$/.test(o.k)) } },
  { c: 'B', poza: 'arata', t: 'Alte materiale lasă căldura să treacă foarte greu. Ele se numesc materiale izolatoare de căldură: lemnul, plasticul, lâna, blana și chiar aerul care stă liniștit.', s: { obiecte: tabel(3) } },
  { c: 'B', poza: 'arata', t: 'De aceea tigaia de metal are mâner de plastic sau de lemn, mâncarea fierbinte o amestecăm cu lingura de lemn, iar vasele fierbinți le prindem cu mănuși groase de bucătărie.', s: { obiecte: BUCATARIE } },
  { c: 'B', q: { text: 'Din ce material e bine să fie mânerul unei tigăi?', var: ['din lemn', 'din aluminiu', 'din cupru'], corect: 'din lemn', bine: 'Corect! Lemnul este izolator: căldura tigăii nu ajunge la mâna noastră.', rau: 'Aluminiul și cuprul sunt metale, conduc căldura și ne-ar frige. Mânerul bun este din lemn sau din plastic.' }, s: { obiecte: BUCATARIE } },
  { c: 'B', poza: 'arata', t: 'Și o regulă importantă: la bucătărie lucrăm doar împreună cu un adult. Nu atingem oalele și tigăile de pe aragaz și nu le mutăm fără mănuși groase.', s: { obiecte: SIGURANTA } },
  { c: 'B', poza: 'arata', t: 'Aerul liniștit, prins în spații mici, este un izolator foarte bun. Lâna, blana și puful au mult aer între fire. Geamul termopan are aer între două foi de sticlă, iar termosul are pereți dubli.', s: { obiecte: AER } },
  { c: 'B', q: { text: 'De ce ne ține de cald un pulover de lână?', var: ['păstrează căldura corpului', 'face singur căldură', 'este foarte greu'], corect: 'păstrează căldura corpului', bine: 'Bravo! Corpul nostru face căldura, iar lâna, cu aerul prins între fire, nu o lasă să plece repede.', rau: 'Puloverul nu face căldură. Căldura vine din corpul nostru, iar lâna o oprește să plece repede.' } },
  { c: 'B', q: { text: 'Vara, pui limonadă rece într-un termos. Ce se întâmplă cu ea?', var: ['rămâne rece', 'se încălzește repede', 'îngheață'], corect: 'rămâne rece', bine: 'Corect! Termosul încetinește căldura în ambele sensuri: aproape că nu lasă căldura nici să iasă, nici să intre.', rau: 'Termosul este izolator: nu lasă căldura de afară să intre, așa că limonada rămâne rece multe ore.' }, s: { obiecte: AER } },

  // Experimentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum facem un experiment, cu un adult. Luăm două borcane la fel și punem în ele aceeași cantitate de apă caldă de la robinet, nu fierbinte. Pe unul îl învelim într-un fular de lână, pe celălalt nu.', s: { obiecte: BORCANE(false) } },
  { c: 'B', poza: 'arata', t: 'Adultul măsoară temperatura cu termometrul: în ambele borcane apa are patruzeci de grade. Peste douăzeci de minute măsurăm din nou. Înainte de asta, facem o predicție: spunem ce credem că se va întâmpla.' },
  { c: 'B', q: { text: 'Predicția ta: care borcan va avea apa mai caldă după 20 de minute?', rostit: 'Ce crezi, care borcan va avea apa mai caldă după douăzeci de minute?', var: ['cel învelit în fular', 'cel fără fular', 'vor fi la fel'], corect: 'cel învelit în fular', bine: 'Așa vom vedea și în experiment! Lâna încetinește pierderea de căldură.', rau: 'Să vedem rezultatul. Lâna este izolator, deci încetinește pierderea de căldură.' } },
  { c: 'B', poza: 'arata', t: 'Iată rezultatul. Apa din borcanul fără fular a ajuns la treizeci de grade, iar cea din borcanul cu fular, la treizeci și șase de grade. Amândouă s-au răcit, dar cea învelită mult mai încet.', s: { obiecte: BORCANE(true) } },
  { c: 'B', q: { text: 'Cu câte grade s-a răcit apa din borcanul fără fular?', rostit: 'Apa din borcanul fără fular a avut la început patruzeci de grade, iar la sfârșit treizeci de grade. Cu câte grade s-a răcit?', var: [10, 4, 30], corect: 10, bine: 'Bravo! Patruzeci minus treizeci fac zece grade. Borcanul cu fular a pierdut doar patru grade.', rau: 'Scădem: patruzeci minus treizeci fac zece grade. Cel cu fular s-a răcit doar cu patru grade.' }, s: { obiecte: BORCANE(true) } },
  { c: 'C', poza: 'bucuros', t: 'Predicția mea s-a confirmat! Fularul nu a încălzit apa. A oprit doar căldura să plece repede.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum călătorește căldura.', s: { obiecte: [], card: { titlu: '⭐ Transferul de căldură', randuri: ['Căldura trece de la corpul mai cald la corpul mai rece.', 'Transferul se oprește la aceeași temperatură.', 'Conductoare de căldură: metalele.', 'Izolatoare: lemnul, plasticul, lâna, aerul liniștit.', 'Vasele fierbinți le prindem cu mănuși, cu un adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Căldura trece de la cald la rece. Metalele o conduc repede, iar lemnul, plasticul, lâna și aerul o opresc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Încotro trece căldura?', null, 'de la cald la rece', ['de la rece la cald', 'nu trece deloc'], 'Căldura trece mereu de la corpul mai cald la corpul mai rece.'),
    e('Care material este bun conducător de căldură?', null, 'aluminiul', ['lemnul', 'lâna'], 'Metalele, ca aluminiul, conduc repede căldura.'),
    e('Care material este izolator de căldură?', null, 'lâna', ['cuprul', 'fierul'], 'Lâna are mult aer prins între fire, așa că oprește căldura.'),
    e('De ce are tigaia mâner de plastic sau de lemn?', null, 'ca să nu ne ardem', ['ca să se încălzească repede', 'ca să fie mai grea'], 'Plasticul și lemnul sunt izolatoare: căldura nu ajunge la mână.'),
    e('Ce păstrează ceaiul cald multe ore?', null, 'termosul', ['cana de metal', 'farfuria'], 'Termosul are pereți dubli și oprește căldura să plece.'),
    e('Când se oprește transferul de căldură dintre două corpuri?', null, 'la aceeași temperatură', ['când se ating', 'niciodată'], 'Căldura trece până când cele două corpuri ajung la aceeași temperatură.'),
  ];
}
