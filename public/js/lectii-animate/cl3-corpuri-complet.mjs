// Matematică, clasa a III-a (varianta Completă): Corpurile geometrice – figura plană și corpul; fețele, muchiile și
// vârfurile (cub, paralelipiped dreptunghic): câte muchii se întâlnesc într-un vârf, fețele opuse ale zarului și ale
// paralelipipedului, cubul ca paralelipiped special; cilindrul, conul, sfera (baze, față curbă, vârf); desfășurarea
// cubului, a paralelipipedului, a cilindrului și a conului; capcanele (fețele ascunse din desen, șase pătrate care nu
// formează un cub, figura plană confundată cu corpul); aplicații (scheletul de sârmă al cubului, corpurile din jur,
// ce se poate stivui și ce se rostogolește). Profesor: Cifo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-corpuri-complet', baza: 'cl3-corpuri', titlu: 'Corpurile geometrice: fețe, muchii, vârfuri', icon: '🧊', clasa: 3, materie: 'matematica', mascota: 'cifo', catalog: null, joc: '/games/matematica-aventurilor/', programa: ['3-matematica-corpuri-geometrice'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w = 160, h = 140) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// o cutie (cub sau paralelipiped) desenată în perspectivă: față (x0, y0, l, h), adâncimea (dx, dy);
// muchiile ascunse sunt punctate; opțional: vârfurile ca puncte, o față colorată, muchiile verticale evidențiate
const cutie = (l, h, { varfuri = false, fata = false, verticale = false, cul = '#3b82f6' } = {}) => {
  const x0 = 20, y0 = 40, dx = 36, dy = -26;
  const A = [x0, y0 + h], B = [x0 + l, y0 + h], C = [x0 + l, y0], D = [x0, y0];
  const [E, F, G, H] = [A, B, C, D].map(([x, y]) => [x + dx, y + dy]);
  const L = (p, q, c = '#fff8dc', w = 3.5, dash = '') => `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
  let s = `<polygon points="${[A, B, C, D].join(' ')}" fill="${cul}" fill-opacity="${fata ? 0.9 : 0.45}"/><polygon points="${[D, C, G, H].join(' ')}" fill="${cul}" fill-opacity=".3"/><polygon points="${[B, F, G, C].join(' ')}" fill="${cul}" fill-opacity=".2"/>`;
  s += L(A, E, '#fff8dc', 2, '5 5') + L(E, F, '#fff8dc', 2, '5 5') + L(E, H, '#fff8dc', 2, '5 5');
  const vc = verticale ? '#f472b6' : '#fff8dc';
  s += L(A, B) + L(B, C) + L(C, D) + L(D, A) + L(D, H) + L(C, G) + L(H, G) + L(G, F) + L(B, F);
  if (verticale) s += L(A, D, vc, 5) + L(B, C, vc, 5) + L(F, G, vc, 5) + L(E, H, vc, 4, '5 5');
  if (varfuri) s += [A, B, C, D, E, F, G, H].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fde68a"/>`).join('');
  return svg(s, x0 + l + dx + 20, y0 + h + 20);
};
const CUB = (o) => cutie(90, 90, o);
const PAR = (o) => cutie(150, 70, { cul: '#a855f7', ...o });
const PATRAT = svg('<rect x="20" y="20" width="100" height="100" fill="#3b82f6" fill-opacity=".7" stroke="#fff8dc" stroke-width="3.5"/>', 140, 140);
const CILINDRU = svg('<rect x="40" y="26" width="80" height="88" fill="#16a34a"/><ellipse cx="80" cy="114" rx="40" ry="13" fill="#16a34a"/><ellipse cx="80" cy="26" rx="40" ry="13" fill="#86efac"/>');
const CON = svg('<polygon points="80,10 38,112 122,112" fill="#f59e0b"/><ellipse cx="80" cy="112" rx="42" ry="13" fill="#d97706"/><circle cx="80" cy="10" r="5" fill="#fde68a"/>');
const SFERA = svg('<defs><radialGradient id="g" cx="35%" cy="35%"><stop offset="0" stop-color="#fecaca"/><stop offset="1" stop-color="#dc2626"/></radialGradient></defs><circle cx="80" cy="70" r="56" fill="url(#g)"/>');
const patrat = (x, y, s, cul = '#3b82f6') => `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${cul}" fill-opacity=".75" stroke="#fff8dc" stroke-width="3"/>`;
// desfășurările: cubul (o cruce din 6 pătrate), paralelipipedul (fețele opuse au aceeași culoare), cilindrul, conul;
// și o bandă de 6 pătrate, care NU se poate plia într-un cub
const DESF_CUB = svg([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2], [1, 3]].map(([c, r]) => patrat(10 + c * 44, 10 + r * 44, 44)).join(''), 152, 196);
const DESF_PAR = (() => {
  const l = 80, w = 30, h = 45, f = (x, y, a, b, c) => `<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${c}" stroke="#fff8dc" stroke-width="3"/>`;
  return svg(f(10 + w, 10, l, w, '#c084fc') + f(10 + w, 10 + w, l, h, '#a855f7') + f(10 + w, 10 + w + h, l, w, '#c084fc') + f(10 + w, 10 + 2 * w + h, l, h, '#a855f7') + f(10, 10 + w, w, h, '#7e22ce') + f(10 + w + l, 10 + w, w, h, '#7e22ce'), 20 + 2 * w + l, 20 + 2 * w + 2 * h);
})();
const DESF_CIL = svg('<rect x="30" y="50" width="200" height="70" fill="#86efac" stroke="#fff8dc" stroke-width="3"/><circle cx="130" cy="25" r="22" fill="#16a34a" stroke="#fff8dc" stroke-width="3"/><circle cx="130" cy="145" r="22" fill="#16a34a" stroke="#fff8dc" stroke-width="3"/>', 260, 170);
const DESF_CON = svg('<path d="M100 20 L40 100 A100 100 0 0 0 160 100 Z" fill="#f59e0b" stroke="#fff8dc" stroke-width="3"/><circle cx="100" cy="152" r="26" fill="#d97706" stroke="#fff8dc" stroke-width="3"/>', 200, 190);
const BANDA6 = svg([0, 1, 2, 3, 4, 5].map((i) => patrat(10 + i * 44, 10, 44, '#64748b')).join(''), 284, 64);

const fig = (k, img, x = 312, y = 170, m = 280) => {
  const [, w, h] = decodeURIComponent(img).match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);
  return { k, img, x, y, m, h: Math.round((m * h) / w) };
};
const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Cifo. Azi cercetăm pe larg corpurile geometrice: le numărăm elementele, le desfacem ca pe niște cutii și le recunoaștem în jurul nostru.' },
  { c: 'C', poza: 'gandeste', t: 'Care e diferența dintre un pătrat și un cub? Mie mi se par la fel.' },
  { c: 'B', poza: 'arata', t: 'Pătratul este o figură plană: îl desenăm pe foaie și e cu totul lipit de ea. Cubul este un corp: ocupă loc în spațiu, îl poți ține în mână și îl poți privi din toate părțile.', s: { obiecte: [fig('patrat', PATRAT, 170, 170, 170), fig('cub', CUB(), 440, 175, 220), et('e1', 'figură plană', 170, 300, '#fde68a'), et('e2', 'corp geometric', 440, 300, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Care dintre acestea este un corp geometric?', var: ['zarul', 'un pătrat desenat', 'un cerc desenat'], corect: 'zarul', bine: 'Bravo! Zarul îl ții în mână și îl rostogolești: este un corp, un cub. Desenele de pe foaie sunt figuri plane.', rau: 'Un desen stă lipit de foaie: e o figură plană. Zarul ocupă loc în spațiu, deci este un corp.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Corpurile cu fețe plate au trei feluri de elemente. Fețele sunt părțile plate. Muchia este linia unde se întâlnesc două fețe. Vârful este colțul unde se întâlnesc mai multe muchii.', s: { obiecte: [fig('cub', CUB({ fata: true }), 210, 180, 270), et('e1', 'față: partea plată', 480, 110, '#bfdbfe'), et('e2', 'muchie: o linie', 480, 180, '#fbcfe8'), et('e3', 'vârf: un colț', 480, 250, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Cubul are șase fețe, toate pătrate egale. Zarul e un cub cu puncte pe fețe. Un secret: pe zar, punctele de pe două fețe opuse fac mereu șapte împreună.', s: { obiecte: [fig('cub', CUB(), 200, 180, 240), { k: 'zar', e: '🎲', m: 100, x: 470, y: 140 }], creta: ['1 + 6 = 7,  2 + 5 = 7,  3 + 4 = 7'], cretaY: 320 } },
  { c: 'B', poza: 'arata', t: 'Cubul are douăsprezece muchii, toate la fel de lungi: patru sus, patru jos și patru în picioare. Are opt vârfuri. În fiecare vârf se întâlnesc trei muchii.', s: { obiecte: [fig('cub', CUB({ varfuri: true, verticale: true }), 312, 160, 240)], creta: ['muchii: 4 + 4 + 4 = 12', 'vârfuri: 4 + 4 = 8'], cretaY: 300 } },
  { c: 'B', q: { text: 'Câte muchii se întâlnesc într-un vârf al cubului?', var: [3, 2, 4], corect: 3, bine: 'Corect! Într-un colț al cubului se întâlnesc trei muchii: una în lungime, una în adâncime și una în sus.', rau: 'Pune degetul pe un colț al unei cutii: de acolo pleacă trei muchii, una spre dreapta, una spre spate și una în sus sau în jos.' }, s: { obiecte: [fig('cub', CUB({ varfuri: true }), 312, 170, 260)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Cutia de pantofi este un paralelipiped dreptunghic. Are tot șase fețe, dar ele sunt dreptunghiuri. Fețele opuse sunt egale, două câte două: cea de sus cu cea de jos, cea din față cu cea din spate, cea din stânga cu cea din dreapta.', s: { obiecte: [fig('par', PAR({ fata: true }), 250, 180, 330), { k: 'cutie', e: '📦', m: 90, x: 530, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Și paralelipipedul are douăsprezece muchii și opt vârfuri. Iar cubul este un paralelipiped special: toate fețele lui sunt pătrate egale și toate muchiile sunt egale.', s: { obiecte: [fig('par', PAR({ varfuri: true }), 220, 180, 300), fig('cub', CUB({ varfuri: true }), 500, 180, 170)], creta: ['cubul = paralelipiped cu toate fețele pătrate'], cretaY: 330 } },
  { c: 'B', q: { text: 'Câte perechi de fețe opuse, egale, are paralelipipedul dreptunghic?', var: [3, 2, 6], corect: 3, bine: 'Bravo! Sus și jos, față și spate, stânga și dreapta: trei perechi, adică șase fețe.', rau: 'Șase fețe, grupate câte două: sus și jos, față și spate, stânga și dreapta. Sunt trei perechi.' }, s: { obiecte: [fig('par', PAR({ fata: true }), 312, 180, 330)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum corpurile rotunde. Cilindrul are două fețe plate, numite baze, care sunt cercuri egale, și o față curbă între ele. Nu are niciun vârf. Conul are o singură bază, un cerc, o față curbă și un vârf.', s: { obiecte: [fig('cil', CILINDRU, 190, 165, 200), fig('con', CON, 434, 165, 200), et('e1', 'cilindru: 2 baze', 190, 300, '#bbf7d0'), et('e2', 'con: o bază, un vârf', 434, 300, '#fde68a')] } },
  { c: 'B', poza: 'arata', t: 'Sfera are o singură față, curbă, fără baze, fără muchii și fără vârfuri. Fiecare punct de pe ea e la fel de departe de mijlocul ei. De aceea se rostogolește în orice direcție, ca o minge.', s: { obiecte: [fig('sfera', SFERA, 240, 170, 220), { k: 'minge', e: '⚽', m: 90, x: 490, y: 170 }] } },
  { c: 'B', q: { text: 'Ce corp are o singură bază și un vârf?', var: ['conul', 'cilindrul', 'sfera'], corect: 'conul', bine: 'Corect! Conul stă pe baza lui rotundă și se termină sus cu un vârf, ca o căciulă de pitic.', rau: 'Cilindrul are două baze și niciun vârf. Sfera nu are nici baze, nici vârfuri. Conul are o bază și un vârf.' }, s: { obiecte: [fig('sfera', SFERA, 120, 170, 150), fig('cil', CILINDRU, 312, 170, 150), fig('con', CON, 504, 170, 150)] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum cercetezi tu. Uite o cărămidă. Ce corp este și ce elemente are?', s: { obiecte: [{ k: 'caramida', e: '🧱', m: 130, x: 312, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Are fețe dreptunghiuri, deci e un paralelipiped dreptunghic. Are șase fețe, douăsprezece muchii și opt vârfuri.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Hai să punem tot ce știm într-un tabel. Îl poți copia în caiet.', s: { obiecte: [], creta: ['cubul: 6 fețe, 12 muchii, 8 vârfuri', 'paralelipipedul: 6 fețe, 12 muchii, 8 vârfuri', 'cilindrul: 2 baze, o față curbă, 0 vârfuri', 'conul: o bază, o față curbă, un vârf', 'sfera: o față curbă, 0 vârfuri'], cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Dacă tăiem o cutie în formă de cub pe câteva muchii și o întindem pe masă, obținem desfășurarea cubului: șase pătrate egale, lipite unul de altul. Una dintre ele arată ca o cruce.', s: { obiecte: [fig('cub', CUB(), 170, 180, 200), fig('desf', DESF_CUB, 440, 190, 170), et('e1', 'desfășurarea cubului', 440, 370, '#bfdbfe', 19)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Desfășurarea paralelipipedului are șase dreptunghiuri. Le-am colorat la fel pe cele opuse: vezi că sunt trei perechi de dreptunghiuri egale?', s: { obiecte: [fig('par', PAR(), 180, 180, 250), fig('desf', DESF_PAR, 460, 190, 200), et('e1', 'trei perechi egale', 460, 370, '#ddd6fe', 19)] } },
  { c: 'B', q: { text: 'Din câte pătrate este făcută desfășurarea cubului?', var: [6, 4, 8], corect: 6, bine: 'Bravo! Câte fețe are cubul, atâtea pătrate are desfășurarea: șase.', rau: 'Fiecare față a cubului devine un pătrat în desfășurare. Cubul are șase fețe, deci șase pătrate.' }, s: { obiecte: [fig('desf', DESF_CUB, 312, 190, 170)] } },
  { c: 'B', poza: 'arata', t: 'Desfășurarea cilindrului e un dreptunghi și două cercuri: eticheta conservei și cele două capace. Desfășurarea conului e o bucată ca un evantai și un cerc, baza.', s: { obiecte: [fig('desf', DESF_CIL, 190, 180, 270), fig('dcon', DESF_CON, 470, 180, 200), et('e1', 'cilindrul', 190, 340, '#bbf7d0'), et('e2', 'conul', 470, 340, '#fde68a')] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: în desen vedem doar o parte din corp. La acest cub vedem trei fețe, dar el are șase. Muchiile din spate, care nu se văd, le desenăm punctat.', s: { obiecte: [fig('cub', CUB(), 312, 170, 260)], creta: [] } },
  { c: 'B', q: { text: 'Pe desen vedem 3 fețe ale cubului. Câte fețe sunt ascunse?', rostit: 'Pe desen vedem trei fețe ale cubului. Câte fețe sunt ascunse?', var: [3, 0, 6], corect: 3, bine: 'Corect! Cubul are șase fețe. Vedem trei, deci trei sunt ascunse: jos, în spate și în stânga.', rau: 'Cubul are șase fețe în total. Dacă vedem trei, mai rămân trei ascunse: șase minus trei egal trei.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: nu oricare șase pătrate formează un cub. Dacă le punem pe toate pe un singur rând și le pliem, ultimele două cad peste primele. Cubul rămâne fără capac și fără fund.', s: { obiecte: [fig('banda', BANDA6, 312, 110, 400), et('e1', '6 pătrate în linie: nu e cub ✘', 312, 185, '#fecaca'), fig('desf', DESF_CUB, 200, 300, 90), et('e2', 'în cruce: e cub ✔', 420, 300, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: confundăm figura plană cu corpul. Pătratul este o față a cubului, dar nu este un cub. Cercul este baza cilindrului. Iar mingea este o sferă, nu un cerc.', s: { obiecte: [et('a1', 'pătrat → cub', 312, 110, '#bfdbfe', 28), et('a2', 'dreptunghi → paralelipiped', 312, 180, '#ddd6fe', 28), et('a3', 'cerc → sferă, cilindru, con', 312, 250, '#bbf7d0', 28), et('a4', 'figura plană e doar o față', 312, 320, '#fff', 20)] } },
  { c: 'B', q: { text: 'Baza conului este…', rostit: 'Baza conului este o figură plană. Care?', var: ['un cerc', 'o sferă', 'un pătrat'], corect: 'un cerc', bine: 'Bravo! Baza e o față plată, deci o figură plană: un cerc. Sfera e un corp.', rau: 'Baza conului e plată și rotundă: un cerc. Sfera e un corp, nu o figură plană.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Bunicul face din sârmă scheletul unui cub, pentru un felinar. Fiecare muchie are zece centimetri. Fiecare muchie e o bucată de sârmă, iar cubul are douăsprezece muchii egale.', s: { obiecte: [fig('cub', CUB({ verticale: true }), 220, 180, 240), { k: 'felinar', e: '🏮', m: 90, x: 490, y: 160 }, et('e1', 'muchia: 10 cm', 490, 270, '#fde68a')] } },
  { c: 'B', q: { text: 'Câți centimetri de sârmă îi trebuie bunicului?', rostit: 'Douăsprezece muchii, fiecare de zece centimetri. Câți centimetri de sârmă îi trebuie bunicului?', var: ['120 cm', '60 cm', '80 cm'], corect: '120 cm', bine: 'Corect! Douăsprezece ori zece egal o sută douăzeci de centimetri de sârmă.', rau: 'Cubul are douăsprezece muchii a câte zece centimetri. Douăsprezece ori zece egal o sută douăzeci.' }, s: { creta: ['12 × 10 cm = ?'], cretaY: 340 } },
  { c: 'B', poza: 'arata', t: 'Corpurile geometrice sunt peste tot în casă. Cubulețul de gheață e un cub, cutia e un paralelipiped, conserva e un cilindru, portocala e o sferă, iar cornetul de înghețată e un con.', s: { obiecte: [{ k: 'o1', e: '🧊', m: 64, x: 72, y: 160, l: 'cub' }, { k: 'o2', e: '📦', m: 64, x: 192, y: 160, l: 'paralelipiped' }, { k: 'o3', e: '🥫', m: 64, x: 312, y: 160, l: 'cilindru' }, { k: 'o4', e: '🍊', m: 64, x: 432, y: 160, l: 'sferă' }, { k: 'o5', e: '🍦', m: 64, x: 552, y: 160, l: 'con' }], creta: [] } },
  { c: 'B', q: { text: 'Vrem să facem un turn stabil, din corpuri puse unul peste altul. Ce alegem?', var: ['cuburi', 'sfere', 'conuri'], corect: 'cuburi', bine: 'Bravo! Cuburile au fețe plate, care stau bine una pe alta. Sferele s-ar rostogoli, iar pe vârful conului nu stă nimic.', rau: 'Ca să stea una peste alta, corpurile au nevoie de fețe plate. Cuburile le au pe toate plate.' } },
  { c: 'B', poza: 'arata', t: 'Corpurile cu fețe curbe se rostogolesc, de aceea roțile și bilele sunt rotunde. Corpurile cu fețe plate stau pe loc și se pot așeza unele peste altele, de aceea cutiile și cărămizile au fețe plate.', s: { obiecte: [{ k: 'r', e: '🛞', m: 80, x: 180, y: 160, l: 'se rostogolește' }, { k: 'c', e: '🧱', m: 80, x: 444, y: 160, l: 'stă pe loc' }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum știu să număr fețele, muchiile și vârfurile, chiar și pe cele ascunse. Și știu cum arată un corp desfăcut!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am descoperit despre corpuri.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Corpurile geometrice', randuri: ['Fața e partea plată, muchia e linia dintre două fețe, vârful e colțul.', 'Cubul și paralelipipedul: șase fețe, douăsprezece muchii, opt vârfuri.', 'Cilindrul are două baze. Conul are o bază și un vârf. Sfera are doar o față curbă.', 'Desfășurarea cubului are șase pătrate egale.', 'Corpurile cu fețe curbe se rostogolesc.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cubul și paralelipipedul au șase fețe, douăsprezece muchii și opt vârfuri.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Câte muchii are cubul?', null, 12, [8, 6], 'Numără muchiile: patru sus, patru jos și patru în picioare.'),
    b('Ce corp are două baze în formă de cerc?', null, 'cilindrul', ['conul', 'sfera'], 'Gândește-te la o conservă: un capac sus și unul jos.'),
    b('Ce formă au fețele cubului?', null, 'pătrate', ['cercuri', 'triunghiuri'], 'Toate fețele cubului sunt pătrate egale.'),
    // mediu
    e('Câte vârfuri au, împreună, două cuburi?', null, 16, [8, 12], 'Un cub are opt vârfuri. Al doilea mai are tot atâtea.'),
    e('Desfășurarea cilindrului este un dreptunghi și…', 'Desfășurarea cilindrului este un dreptunghi și ce altceva?', 'două cercuri', ['un cerc', 'două pătrate'], 'Gândește-te la eticheta unei conserve și la cele două capace.'),
    e('Pe zar, fețele opuse au împreună 7 puncte. Ce față e opusă feței cu 2 puncte?', 'Pe un zar, două fețe opuse au împreună șapte puncte. Ce față este opusă feței cu două puncte?', 5, [4, 6], 'Caută numărul care, adunat cu doi, dă șapte.'),
    // de gândire
    e('Un schelet de cub din sârmă are muchia de 5 cm. Câtă sârmă trebuie?', 'Un schelet de cub din sârmă are fiecare muchie de cinci centimetri. Câtă sârmă trebuie în total?', '60 cm', ['20 cm', '40 cm'], 'Cubul are douăsprezece muchii egale: înmulțește.'),
    e('O cutie are 4 muchii de 8 cm, 4 de 5 cm și 4 de 3 cm. Câtă sfoară pentru toate muchiile?', 'O cutie are patru muchii de opt centimetri, patru de cinci centimetri și patru de trei centimetri. Câtă sfoară trebuie ca să acoperim toate muchiile?', '64 cm', ['16 cm', '48 cm'], 'Află lungimea fiecărui grup de patru muchii, apoi adună cele trei rezultate.'),
  ];
}
