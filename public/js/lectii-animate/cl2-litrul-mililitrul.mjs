// Matematică și explorarea mediului, clasa a II-a: Capacitatea: litrul și mililitrul (1 l = 1000 ml); cana gradată; jumătate și sfert de litru. Profesor: Cifo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-litrul-mililitrul', titlu: 'Litrul și mililitrul', icon: '🧪', clasa: 2, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['2-matematica-litrul-mililitrul'] };
export const CAPITOLE = ['Pornim', 'Mililitrul', 'Cana gradată', 'Litri sau mililitri?', 'Regula'];

// o cană gradată (SVG), cu liniuțe la 250, 500, 750 și 1000 ml, plină cu apă până la `ml`
const cana = (ml) => {
  const jos = 186, sus = 36, nivel = (v) => jos - (v / 1000) * (jos - sus);
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 200">';
  s += '<defs><clipPath id="c"><rect x="34" y="20" width="90" height="170" rx="10"/></clipPath></defs>';
  s += '<path d="M34,50 C4,50 4,140 34,140" fill="none" stroke="#334155" stroke-width="7"/><rect x="34" y="20" width="90" height="170" rx="10" fill="#f8fafc"/>';
  if (ml) s += `<rect clip-path="url(#c)" x="34" y="${nivel(ml)}" width="90" height="${200 - nivel(ml)}" fill="#60a5fa"/>`;
  for (const v of [250, 500, 750, 1000]) s += `<line x1="86" y1="${nivel(v)}" x2="124" y2="${nivel(v)}" stroke="#1e293b" stroke-width="2.5"/><text x="130" y="${nivel(v) + 6}" font-size="17" font-family="Arial" font-weight="700" fill="#fde68a">${v}</text>`;
  s += '<rect x="34" y="20" width="90" height="170" rx="10" fill="none" stroke="#334155" stroke-width="4"/>';
  return `data:image/svg+xml,${encodeURIComponent(s + '</svg>')}`;
};
const vas = (ml, x = 420, y = 180, m = 220) => ({ k: 'cana', img: cana(ml), x, y, m, h: Math.round(m * 200 / 180) });
// o sticlă desenată, cu eticheta ei (de exemplu „1 l” sau „500 ml”)
const sticla = (eticheta, plin = 1) => {
  let s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 160"><defs><clipPath id="c"><rect x="15" y="40" width="70" height="110" rx="12"/></clipPath></defs>';
  s += '<rect x="38" y="6" width="24" height="36" rx="4" fill="#e0f2fe" stroke="#334155" stroke-width="4"/><rect x="34" y="2" width="32" height="10" rx="3" fill="#2563eb"/>';
  s += `<rect x="15" y="40" width="70" height="110" rx="12" fill="#f8fafc"/><rect clip-path="url(#c)" x="15" y="${40 + 110 * (1 - plin)}" width="70" height="${110 * plin}" fill="#60a5fa"/>`;
  s += `<rect x="15" y="40" width="70" height="110" rx="12" fill="none" stroke="#334155" stroke-width="4"/><rect x="20" y="80" width="60" height="30" rx="4" fill="#fff" stroke="#334155" stroke-width="2"/><text x="50" y="101" font-size="${eticheta.length > 4 ? 13 : 20}" font-family="Arial" font-weight="700" text-anchor="middle" fill="#1e293b">${eticheta}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(s)}`;
};
const st = (k, eticheta, x, y = 150, m = 110, plin = 1) => ({ k, img: sticla(eticheta, plin), x, y, m, h: m * 1.6 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi măsurăm lichidele în litri, dar și într-o unitate mult mai mică: mililitrul.' },
  { c: 'C', poza: 'gandeste', t: 'Știu că laptele se vinde în litri. Dar siropul de tuse? E doar o linguriță!', s: { obiecte: [st('s1', '1 l', 200), { k: 'lg', e: '🥄', m: 90, x: 430, y: 150 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru cantități mici folosim mililitrul. Un litru are o mie de mililitri. Mililitrul îl scriem pe scurt cu literele m și l.', s: { obiecte: [st('s1', '1 l', 200), st('s2', '1000 ml', 430)], creta: ['!1 l = 1000 ml'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'O linguriță are cam cinci mililitri. Un pahar mare are cam două sute cincizeci de mililitri.', s: { obiecte: rand([['lg', '🥄', '5 ml'], ['ph', '🥛', '250 ml']], 150, { m: 100 }), creta: [] } },
  { c: 'B', q: { text: 'Câți mililitri are 1 l?', rostit: 'Câți mililitri are un litru?', var: ['1000 ml', '100 ml', '10 ml'], corect: '1000 ml', bine: 'Bravo! Un litru are o mie de mililitri.', rau: 'Mililitrul e foarte mic. Într-un litru încap o mie de mililitri.' }, s: { obiecte: [st('s1', '1 l', 312)], creta: ['1 l = ? ml'], cretaY: 300 } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aceasta este o cană gradată. Pe ea sunt liniuțe cu numere. Citim numărul la care ajunge apa: acum, cinci sute de mililitri.', s: { obiecte: [vas(500)], creta: ['500 ml'], cretaY: 160 } },
  { c: 'B', poza: 'arata', t: 'Cinci sute de mililitri înseamnă jumătate de litru. Două sticle de câte cinci sute de mililitri fac un litru.', s: { obiecte: [st('a', '500 ml', 160), st('b', '500 ml', 300), st('c', '1 l', 470, 150, 130)], creta: ['500 ml + 500 ml = 1000 ml = 1 l'], cretaY: 310 } },
  { c: 'B', q: { text: 'Câți mililitri de apă sunt în cană?', rostit: 'Citește pe cană: câți mililitri de apă sunt?', var: ['250 ml', '500 ml', '750 ml'], corect: '250 ml', bine: 'Corect! Apa ajunge la prima liniuță: două sute cincizeci de mililitri.', rau: 'Apa ajunge la prima liniuță de jos, unde scrie două sute cincizeci.' }, s: { obiecte: [vas(250)], creta: [] } },
  { c: 'B', q: { text: 'Câte pahare de 250 ml umplu o sticlă de 1 l?', rostit: 'Câte pahare de două sute cincizeci de mililitri umplu o sticlă de un litru?', var: [4, 2, 10], corect: 4, bine: 'Bravo! Două sute cincizeci, cinci sute, șapte sute cincizeci, o mie. Patru pahare: fiecare e un sfert de litru.', rau: 'Adunăm câte două sute cincizeci: cinci sute, șapte sute cincizeci, o mie. Sunt patru pahare.' }, s: { obiecte: [vas(1000, 200, 160), st('c', '1 l', 470, 150, 130)], creta: ['250 + 250 + 250 + 250 = ?'], cretaY: 330 } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Cum aleg: litri sau mililitri?', s: { obiecte: [], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cantitățile mari le măsurăm în litri: apa din cadă, din acvariu sau din găleată. Cantitățile mici le măsurăm în mililitri: siropul, parfumul, o cutiuță de suc.', s: { obiecte: [...rand([['a1', '🛁'], ['a2', '🐠'], ['a3', '🪣']], 90, { m: 70, l: 'litri' }), ...rand([['b1', '💊'], ['b2', '🧴'], ['b3', '🧃']], 250, { m: 70, l: 'mililitri' })] } },
  { c: 'B', q: { text: 'În ce măsurăm apa dintr-o cadă?', var: ['în litri', 'în mililitri'], corect: 'în litri', bine: 'Bravo! În cadă încape multă apă, deci o măsurăm în litri.', rau: 'Cada are foarte multă apă. Cantitățile mari le măsurăm în litri.' }, s: { obiecte: [{ k: 'a1', e: '🛁', m: 110, x: 312, y: 150 }] } },
  { c: 'B', q: { text: 'În sticla de 1 l sunt 600 ml. Câți ml mai încap?', rostit: 'O sticlă de un litru are șase sute de mililitri de apă. Câți mililitri mai trebuie ca să fie plină?', var: ['400 ml', '600 ml', '500 ml'], corect: '400 ml', bine: 'Perfect! Șase sute plus patru sute egal o mie de mililitri, adică un litru.', rau: 'Un litru are o mie de mililitri. O mie minus șase sute egal patru sute.' }, s: { obiecte: [st('c', '1 l', 470, 160, 140, 0.6)], creta: ['1 l = 1000 ml', '1000 − 600 = ?'], cretaY: 110 } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Un litru are o mie de mililitri, iar jumătate de litru are cinci sute.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte unitățile de măsură pentru lichide.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Litrul și mililitrul', randuri: ['Un litru are 1000 de mililitri.', 'Jumătate de litru are 500 de mililitri.', 'Cantități mari: litri. Cantități mici: mililitri.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Un litru are o mie de mililitri. Jumătate de litru are cinci sute de mililitri.' });
  return [
    e('Câți mililitri are 1 l?', 'Câți mililitri are un litru?', '1000 ml', ['100 ml', '10 ml']),
    e('Câți mililitri are jumătate de litru?', null, '500 ml', ['50 ml', '200 ml']),
    e('300 ml + 700 ml = ?', 'Trei sute de mililitri plus șapte sute de mililitri. Câți mililitri fac?', '1000 ml', ['400 ml', '900 ml']),
    e('În ce măsurăm siropul dintr-o linguriță?', null, 'în mililitri', ['în litri', 'în metri']),
    e('🧃 Cutia are 200 ml. Bei 150 ml. Cât rămâne?', 'Cutia de suc are două sute de mililitri. Bei o sută cincizeci de mililitri. Câți mililitri rămân?', '50 ml', ['350 ml', '150 ml']),
    e('4 lingurițe a câte 5 ml = ?', 'Patru lingurițe a câte cinci mililitri. Câți mililitri sunt?', '20 ml', ['9 ml', '45 ml']),
  ];
}
