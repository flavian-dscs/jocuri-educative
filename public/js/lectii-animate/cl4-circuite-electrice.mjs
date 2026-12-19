// Științe ale naturii, clasa a IV-a: Circuite electrice simple – siguranța mai întâi (doar baterii mici, niciodată priza,
// firele căzute, apa); piesele circuitului (bateria cu plus și minus, firele de cupru învelite în plastic, becul,
// întrerupătorul); circuitul închis și circuitul deschis; circuitul ca detector: conductori electrici (metalele) și izolatori
// (plasticul, cauciucul, lemnul uscat, hârtia, sticla); apa de la robinet și corpul conduc curentul. Desenele de circuit sunt
// SVG, cu firele trase cap la cap: în cele închise drumul pleacă de la baterie, trece prin bec și se întoarce la baterie.
// Profesor: Labo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-circuite-electrice', titlu: 'Circuite electrice simple. Materiale care conduc curentul electric', icon: '💡', clasa: 4, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['4-stiinte-circuite-electrice'] };
export const CAPITOLE = ['Pornim', 'Circuitul simplu', 'Conductori și izolatori', 'Apa și curentul', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 140, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

// ---------- desenul circuitului (SVG) ----------
// Firele (class="f") se leagă doar cap la cap. Bateria: borna minus (150,218), borna plus (288,218).
// Becul: contactele (180,100) și (260,100). <desc> spune ce fel de circuit este: inchis sau deschis.
const svg = (corp, stare) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 440 250"><desc>${stare}</desc>${corp}</svg>`)}`;
const ROSU = '#f87171', ALBASTRU = '#93c5fd', LUMINA = '#fde047';
const fir = (puncte, c) => `<polyline class="f" points="${puncte}" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`;
const BATERIE = '<g class="bat" data-plus="288,218" data-minus="150,218"><rect x="150" y="200" width="104" height="36" rx="6" fill="#374151"/><rect x="246" y="200" width="36" height="36" rx="6" fill="#f59e0b"/><rect x="282" y="209" width="6" height="18" rx="2" fill="#d1d5db"/><text x="172" y="227" font-size="26" font-family="Arial" font-weight="700" fill="#fff" text-anchor="middle">−</text><text x="264" y="227" font-size="24" font-family="Arial" font-weight="700" fill="#1f2937" text-anchor="middle">+</text></g>';
const RAZE = [-90, -45, -135, -10, -170].map((a) => {
  const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
  return `<line x1="${Math.round(220 + 38 * c)}" y1="${Math.round(44 + 38 * s)}" x2="${Math.round(220 + 52 * c)}" y2="${Math.round(44 + 52 * s)}" stroke="${LUMINA}" stroke-width="4" stroke-linecap="round"/>`;
}).join('');
const bec = (aprins) => `<g class="bec" data-a="180,100" data-b="260,100">${aprins ? RAZE : ''}<circle cx="220" cy="44" r="30" fill="${aprins ? LUMINA : '#e5e7eb'}" stroke="#f8fafc" stroke-width="2"/><polyline points="210,72 212,50 216,42 220,50 224,42 228,50 230,72" fill="none" stroke="#92400e" stroke-width="2"/><rect x="206" y="70" width="28" height="20" rx="3" fill="#9ca3af"/><rect x="180" y="91" width="80" height="18" rx="5" fill="#6b7280"/><circle cx="180" cy="100" r="5" fill="#e5e7eb"/><circle cx="260" cy="100" r="5" fill="#e5e7eb"/></g>`;
const intrerupator = (inchis) => `<rect x="76" y="106" width="78" height="10" rx="3" fill="#a16207"/>${inchis ? '<line class="f" x1="85" y1="100" x2="145" y2="100" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>' : '<line class="f" x1="85" y1="100" x2="134" y2="66" stroke="#e5e7eb" stroke-width="6" stroke-linecap="round"/>'}<circle cx="85" cy="100" r="6" fill="#facc15"/><circle cx="145" cy="100" r="6" fill="#facc15"/>`;
const CLESTI = '<rect x="310" y="210" width="14" height="16" rx="2" fill="#111827" stroke="#f87171" stroke-width="2"/><rect x="364" y="210" width="14" height="16" rx="2" fill="#111827" stroke="#f87171" stroke-width="2"/>';
// stanga: 'fir' | 'desprins' | 'inchis' | 'deschis' (întrerupătorul); dreapta: 'fir' | 'gol' | obiectul din pauză { conduce, c }
const circuit = ({ stanga = 'fir', dreapta = 'fir', stare }) => {
  let c = '';
  if (stanga === 'fir') c += fir('150,218 50,218 50,100 180,100', ALBASTRU);
  if (stanga === 'desprins') c += fir('150,218 50,218 50,100 140,100 152,124', ALBASTRU);
  if (stanga === 'inchis' || stanga === 'deschis') c += fir('150,218 50,218 50,100 85,100', ALBASTRU) + fir('145,100 180,100', ALBASTRU) + intrerupator(stanga === 'inchis');
  if (dreapta === 'fir') c += fir('288,218 400,218 400,100 260,100', ROSU);
  else {
    c += fir('288,218 318,218', ROSU) + fir('370,218 400,218 400,100 260,100', ROSU);
    if (dreapta !== 'gol') c += `<line class="${dreapta.conduce ? 'f' : 'iz'}" x1="318" y1="218" x2="370" y2="218" stroke="${dreapta.c}" stroke-width="14" stroke-linecap="round"/>`;
    c += CLESTI;
  }
  return { k: 'circ', img: svg(c + BATERIE + bec(stare === 'inchis'), stare), m: 440, h: 250, x: 312, y: 150 };
};
const eticheta = (w, bg) => et('et', w, 312, 330, bg, 22);
const INCHIS = [circuit({ stare: 'inchis' }), eticheta('circuit închis: becul luminează', '#bbf7d0')];
const DESPRINS = [circuit({ stanga: 'desprins', stare: 'deschis' }), eticheta('circuit deschis: un fir s-a desprins', '#fecaca')];
const INTR_INCHIS = [circuit({ stanga: 'inchis', stare: 'inchis' }), eticheta('întrerupătorul apăsat: circuit închis', '#bbf7d0')];
const INTR_DESCHIS = [circuit({ stanga: 'deschis', stare: 'deschis' }), eticheta('întrerupătorul ridicat: circuit deschis', '#fecaca')];
const GOL = [circuit({ dreapta: 'gol', stare: 'deschis' }), eticheta('capetele nu se ating: circuit deschis', '#fecaca')];
const AGRAFA = [circuit({ dreapta: { conduce: true, c: '#cbd5e1' }, stare: 'inchis' }), ob('ob', '📎', null, 344, 268, 40), eticheta('agrafa de metal: circuit închis', '#bbf7d0')];
const RIGLA = [circuit({ dreapta: { conduce: false, c: '#60a5fa' }, stare: 'deschis' }), ob('ob', '📏', null, 344, 268, 40), eticheta('rigla de plastic: circuit deschis', '#fecaca')];

const REGULI = [
  et('r0', 'Regulile laboratorului', 312, 50, '#bbf7d0', 26),
  et('r1', '🔋 Doar baterii mici, cu un adult', 312, 125, '#f8fafc'),
  et('r2', '🚫 Niciodată priza sau aparatele din priză', 312, 185, '#fecaca'),
  et('r3', '⚠️ Nu atingem firele căzute', 312, 245, '#fecaca'),
  et('r4', '💧 Apa și curentul: periculoase împreună', 312, 305, '#bfdbfe'),
];
const PIESE = [ob('p1', '🔋', 'bateria: plus și minus', 110, 130, 90), ob('p2', '➰', 'firele de cupru', 312, 130, 90), ob('p3', '💡', 'becul', 514, 130, 90), et('pp', 'curentul are nevoie de un drum complet', 312, 300, '#fde68a', 22)];
const TABEL = [
  et('h1', 'Becul se aprinde', 160, 50, '#bbf7d0', 22), et('h2', 'Becul rămâne stins', 464, 50, '#fecaca', 22),
  et('a1', 'cheia, moneda', 160, 115, '#f8fafc'), et('a2', 'guma de cauciuc', 464, 115, '#f8fafc'),
  et('b1', 'cuiul de fier', 160, 175, '#f8fafc'), et('b2', 'lingura de lemn uscat', 464, 175, '#f8fafc'),
  et('c1', 'folia de aluminiu', 160, 235, '#f8fafc'), et('c2', 'hârtia, paharul de sticlă', 464, 235, '#f8fafc'),
  et('d1', 'CONDUCTORI', 160, 310, '#bbf7d0', 24), et('d2', 'IZOLATORI', 464, 310, '#fecaca', 24),
];
const CABLU = [ob('cb', '🔌', null, 312, 120, 110), et('c1', 'în interior: cupru, conductor', 312, 250, '#fde68a'), et('c2', 'învelișul: plastic, izolator', 312, 310, '#bfdbfe')];
const APA = [
  et('a0', 'Curentul din priză trece prin apă și prin corp!', 312, 60, '#fecaca', 22),
  ob('a1', '🙌', 'doar cu mâinile uscate', 110, 190, 76), ob('a2', '🛁', 'niciun aparat lângă cadă', 312, 190, 76), ob('a3', '🪁', 'zmeul departe de fire', 514, 190, 76),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi construim un circuit electric simplu, care aprinde un bec. Apoi îl folosim ca detector, ca să aflăm ce materiale lasă curentul electric să treacă.' },
  { c: 'B', poza: 'arata', t: 'Mai întâi, regulile laboratorului. Lucrăm doar cu baterii mici, ca cele din lanternă, și doar împreună cu un adult. Nu facem niciodată experimente cu priza sau cu aparatele din priză: curentul de acolo este foarte puternic și poate răni foarte grav.', s: { obiecte: REGULI } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă văd pe stradă un fir căzut de pe stâlp?' },
  { c: 'B', poza: 'arata', t: 'Nu te apropii de el și nu-l atingi, nici măcar cu un băț. Te îndepărtezi și anunți imediat un adult, care sună la unu-unu-doi.', s: { obiecte: REGULI.map((o) => (o.k === 'r3' ? { ...o, lumina: true } : o)) } },
  { c: 'B', q: { text: 'Cu ce avem voie să facem experimente cu circuite?', var: ['cu o baterie mică', 'cu priza din perete', 'cu un prelungitor'], corect: 'cu o baterie mică', bine: 'Bravo! Bateria mică, de lanternă, nu ne face rău. Și lucrăm mereu cu un adult.', rau: 'Priza și prelungitorul duc un curent foarte puternic. Experimentele le facem doar cu baterii mici.' } },

  // Circuitul simplu
  { cap: 1, c: 'B', poza: 'arata', t: 'Un circuit simplu are trei piese. Bateria este sursa de curent și are două capete, notate cu plus și cu minus. Firele sunt din cupru, învelite în plastic. Becul se aprinde când trece curentul prin el.', s: { obiecte: PIESE } },
  { c: 'B', poza: 'arata', t: 'Legăm un fir de la un capăt al bateriei la bec și alt fir de la bec înapoi la celălalt capăt al bateriei. Curentul are acum un drum complet, fără nicio întrerupere. Acesta este un circuit închis, iar becul luminează.', s: { obiecte: INCHIS } },
  { c: 'C', poza: 'bucuros', t: 'Curentul pleacă din baterie, trece prin fir și prin bec și se întoarce în baterie, ca pe o pistă în formă de cerc!' },
  { c: 'B', poza: 'arata', t: 'Exact! Acum desprindem un fir de la bec. Drumul curentului s-a rupt, așa că becul se stinge. Un circuit cu o întrerupere se numește circuit deschis.', s: { obiecte: DESPRINS } },
  { c: 'B', q: { text: 'Becul nu luminează, iar un fir s-a desprins. Ce fel de circuit avem?', var: ['circuit deschis', 'circuit închis'], corect: 'circuit deschis', bine: 'Corect! Drumul curentului are o întrerupere, deci circuitul este deschis.', rau: 'Un fir desprins rupe drumul curentului. Circuitul este deschis, de aceea becul nu luminează.' }, s: { obiecte: DESPRINS } },
  { c: 'B', poza: 'arata', t: 'Ca să nu desfacem firele de fiecare dată, punem în circuit un întrerupător. Când apăsăm lamela lui de metal, ea atinge celălalt contact. Circuitul se închide, iar becul se aprinde.', s: { obiecte: INTR_INCHIS } },
  { c: 'B', poza: 'arata', t: 'Când ridicăm lamela, apare o întrerupere: circuitul se deschide și becul se stinge. Întrerupătorul de pe peretele camerei face la fel cu becul din tavan. Îl apăsăm doar cu mâna uscată.', s: { obiecte: INTR_DESCHIS } },
  { c: 'B', q: { text: 'Becul e stins, iar lamela întrerupătorului e ridicată. Ce faci ca să se aprindă?', var: ['închid întrerupătorul', 'mai pun un fir lângă', 'scot bateria'], corect: 'închid întrerupătorul', bine: 'Bravo! Apăsăm lamela, circuitul se închide și becul se aprinde.', rau: 'Lamela ridicată lasă o întrerupere. Când închidem întrerupătorul, drumul devine complet și becul se aprinde.' }, s: { obiecte: INTR_DESCHIS } },

  // Conductori și izolatori
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum circuitul devine detector. Lăsăm o pauză între două capete de fir, prinse în doi clești mici. Punem un obiect între clești. Dacă becul se aprinde, curentul trece prin obiect.', s: { obiecte: GOL } },
  { c: 'B', poza: 'arata', t: 'Primul exemplu: o agrafă de metal. Becul se aprinde! Metalul lasă curentul să treacă, deci este un conductor electric.', s: { obiecte: AGRAFA } },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: o riglă de plastic. Becul rămâne stins, pentru că plasticul nu lasă curentul să treacă. Plasticul este un izolator electric.', s: { obiecte: RIGLA } },
  { c: 'B', poza: 'arata', t: 'Am testat mai multe obiecte. Cheia, moneda, cuiul și folia de aluminiu au aprins becul: metalele sunt conductori. Guma de cauciuc, lingura de lemn uscat, hârtia și paharul de sticlă nu l-au aprins: ele sunt izolatori.', s: { obiecte: TABEL } },
  { c: 'B', q: { text: 'Ce obiect aprinde becul, pus între clești?', var: ['un cui de fier', 'o gumă de șters', 'o lingură de lemn'], corect: 'un cui de fier', bine: 'Bravo! Cuiul este din metal, iar metalele sunt conductori electrici.', rau: 'Cauciucul și lemnul uscat sunt izolatori. Cuiul de fier, fiind metal, este conductor și aprinde becul.' }, s: { obiecte: TABEL } },
  { c: 'C', poza: 'gandeste', t: 'Acum înțeleg de ce firele electrice sunt din cupru, dar învelite în plastic!' },
  { c: 'B', poza: 'arata', t: 'Da! Cuprul, un metal, duce curentul. Plasticul din jur este izolator și ne apără mâinile. Tot de aceea, electricienii lucrează cu unelte cu mânere de cauciuc sau de plastic.', s: { obiecte: CABLU } },
  { c: 'B', q: { text: 'Din ce material este învelișul firelor electrice?', var: ['din plastic', 'din cupru', 'din fier'], corect: 'din plastic', bine: 'Corect! Plasticul este izolator: curentul rămâne în firul de cupru.', rau: 'Cuprul este în interior și duce curentul. Învelișul este din plastic, un izolator.' }, s: { obiecte: CABLU } },

  // Apa și curentul
  { cap: 3, c: 'B', poza: 'arata', t: 'Atenție la apă! Apa de la robinet conduce curentul electric, iar corpul nostru la fel. Bateria mică nu ne face rău, dar curentul din priză poate trece prin mâna udă și prin tot corpul.', s: { obiecte: APA.slice(0, 1) } },
  { c: 'B', poza: 'arata', t: 'De aceea atingem întrerupătoarele și aparatele doar cu mâinile uscate. Nu folosim aparate din priză lângă cadă sau chiuvetă și înălțăm zmeul doar departe de firele de pe stâlpi.', s: { obiecte: APA } },
  { c: 'B', q: { text: 'De ce nu atingem întrerupătorul cu mâna udă?', var: ['apa conduce curentul', 'apa strică vopseaua', 'mâna alunecă'], corect: 'apa conduce curentul', bine: 'Bravo! Apa de la robinet conduce curentul, iar curentul din casă ar putea trece prin corpul nostru.', rau: 'Motivul este altul: apa de la robinet conduce curentul. Prin mâna udă, curentul din casă ar putea trece prin corp.' }, s: { obiecte: APA } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum funcționează un circuit și cum lucrăm în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Circuitul electric simplu', randuri: ['Bateria, firele și becul formează un circuit.', 'Circuit închis: drum complet, becul luminează.', 'Circuit deschis: drum întrerupt, becul e stins.', 'Conductori: metalele. Izolatori: plasticul, cauciucul, lemnul uscat.', 'Doar baterii mici! Niciodată priza.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Curentul trece doar printr-un drum complet. Metalele sunt conductori, plasticul și cauciucul sunt izolatori.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care piesă a circuitului este sursa de curent?', null, 'bateria', ['becul', 'firul'], 'Bateria dă curentul. Firele îl duc, iar becul îl folosește ca să lumineze.'),
    e('Cum se numește circuitul în care becul luminează?', null, 'circuit închis', ['circuit deschis', 'circuit rupt'], 'Când drumul curentului este complet, circuitul este închis și becul luminează.'),
    e('La ce folosește întrerupătorul?', null, 'deschide și închide circuitul', ['face curent', 'încălzește firele'], 'Întrerupătorul face sau desface drumul curentului, fără să desfacem firele.'),
    e('Care material este conductor electric?', null, 'aluminiul', ['cauciucul', 'lemnul uscat'], 'Metalele, ca aluminiul, lasă curentul să treacă.'),
    e('Care material este izolator electric?', null, 'plasticul', ['cuprul', 'fierul'], 'Plasticul nu lasă curentul să treacă. De aceea învelim firele în plastic.'),
    e('Vezi un fir căzut de pe stâlp. Ce faci?', null, 'mă îndepărtez și anunț un adult', ['îl mut cu un băț', 'îl ating ușor'], 'Un fir căzut poate fi foarte periculos. Nu ne apropiem și anunțăm imediat un adult.'),
  ];
}
