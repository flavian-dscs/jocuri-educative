// Limba și literatura română, clasa a III-a: Prețuim cărțile – biblioteca (rafturile pe domenii, fișa cititorului,
// împrumutul, returnarea la termen și prelungirea), cum alegem o carte (coperta, autorul, coperta a patra, prima
// pagină), cum îngrijim cartea, colțul de lectură al clasei, jurnalul de lectură și recomandarea unei cărți
// (fără să dezvăluim finalul). Continuă lecțiile cl1-cartea-paginile și cl2-cuprinsul-cartii. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-pretuim-cartile', titlu: 'Prețuim cărțile: biblioteca și colțul de lectură', icon: '📚', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-pretuim-cartile'] };
export const CAPITOLE = ['Pornim', 'La bibliotecă', 'Alegem o carte', 'Colțul de lectură', 'Regula'];

const RAFTURI = rand([['r1', '🧚', 'povești și basme'], ['r2', '📜', 'poezii'], ['r3', '🔭', 'natură și știință'], ['r4', '📖', 'dicționare']], 170, { m: 80 });
const FISA = [
  { k: 'f0', w: 'FIȘA CITITORULUI', box: true, bg: '#fde68a', m: 26, x: 312, y: 70 },
  { k: 'f1', w: 'Cartea: Povești din pădure', box: true, m: 22, x: 312, y: 150 },
  { k: 'f2', w: 'Împrumutată: 2 martie', box: true, m: 22, x: 312, y: 215 },
  { k: 'f3', w: 'Returnare: 16 martie', box: true, bg: '#fecaca', m: 22, x: 312, y: 280 },
];
const COPERTA = [
  { k: 'cop', e: '🦊', l: 'coperta întâi', x: 190, y: 190, m: 130 },
  { k: 'ct', w: 'Vulpea și luna', box: true, bg: '#bfdbfe', m: 30, x: 430, y: 130 },
  { k: 'ca', w: 'de Maria Ilie', box: true, m: 22, x: 430, y: 210 },
];
const SPATE = [
  { k: 'c4', w: 'Coperta a patra', box: true, bg: '#fde68a', m: 24, x: 312, y: 60 },
  { k: 'c4a', w: 'O vulpiță visează să atingă luna.', box: true, m: 20, x: 312, y: 150 },
  { k: 'c4b', w: 'Cine o va ajuta în noaptea cea lungă?', box: true, m: 20, x: 312, y: 210 },
  { k: 'c4c', e: '🦊🌙', x: 312, y: 310, m: 70 },
];
const GRIJA = rand([['ma', '🧼', 'mâini curate'], ['sc', '🔖', 'semn de carte'], ['mc', '🍪', 'fără mâncare lângă ea']], 170, { m: 90 });
const JURNAL = [
  { k: 'jt', w: 'Jurnalul meu de lectură', box: true, bg: '#fde68a', m: 24, x: 312, y: 40 },
  ...coloanaCuv([['j1', 'Titlul: …'], ['j2', 'Autorul: …'], ['j3', 'Personajele: …'], ['j4', 'Mi-a plăcut: …']], 110, { bg: '#e0f2fe', m: 22 }, 70),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi vorbim despre niște prieteni tăcuți, care ne spun cele mai frumoase povești: cărțile. Și mergem împreună la bibliotecă!', s: { obiecte: [{ k: 'carti', e: '📚', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'La bibliotecă? Acolo trebuie să cumpăr cărțile?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu! La bibliotecă, cărțile nu se cumpără, ci se împrumută. Le citești acasă, apoi le aduci înapoi, ca să le poată citi și alți copii.', s: { obiecte: rand([['imp', '📚', 'împrumuți'], ['acs', '🏠', 'citești acasă'], ['ret', '🔁', 'aduci înapoi']], 170, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Cărțile stau pe rafturi, așezate după domenii. Pe un raft sunt povești și basme, pe altul poezii, pe altul cărți despre natură și știință. Dicționarele și enciclopediile le citim de obicei chiar în sala bibliotecii.', s: { obiecte: RAFTURI } },
  { c: 'B', q: { text: 'Vrei o carte despre planete. La ce raft cauți?', rostit: null, var: ['natură și știință', 'povești și basme', 'poezii'], corect: 'natură și știință', bine: 'Bravo! Planetele sunt un subiect de știință.', rau: 'O carte despre planete ne învață lucruri adevărate, deci o găsim la raftul de natură și știință.' } },
  { c: 'B', poza: 'arata', t: 'Bibliotecara îți face o fișă de cititor. În ea notează ce carte ai împrumutat și până când trebuie s-o aduci înapoi. Aici, termenul este de două săptămâni.', s: { obiecte: FISA } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu am terminat-o de citit până atunci?', s: { obiecte: cu(FISA, 'f3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mergi la bibliotecă și ceri s-o mai ții puțin. Asta se numește prelungire. Nu o păstrăm la noi fără să spunem nimic: poate o așteaptă alți copii.' },
  { c: 'B', q: { text: 'Ce faci cu o carte împrumutată, după ce ai citit-o?', rostit: null, var: ['o returnez la timp', 'o păstrez', 'o dau unui vecin'], corect: 'o returnez la timp', bine: 'Corect! O aduci înapoi până la termen, ca s-o poată citi și alții.', rau: 'Cartea împrumutată se returnează la timp, ca s-o poată citi și alți copii.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum alegi o carte? Întâi te uiți la copertă. Titlul, numele autorului și imaginea îți dau o idee despre ce e vorba.', s: { obiecte: COPERTA } },
  { c: 'B', poza: 'arata', t: 'Apoi întorci cartea. Pe coperta a patra, cea din spate, scrie pe scurt despre ce este povestea. La sfârșit, răsfoiești și citești prima pagină. Dacă te prinde, ai găsit cartea potrivită!', s: { obiecte: SPATE } },
  { c: 'B', q: { text: 'Unde afli pe scurt despre ce este o carte?', rostit: null, var: ['pe coperta a patra', 'pe ultima pagină', 'pe semnul de carte'], corect: 'pe coperta a patra', bine: 'Bravo! Pe coperta din spate găsim câteva rânduri despre carte.', rau: 'Câteva rânduri despre carte găsim pe coperta a patra, cea din spate.' } },
  { c: 'B', poza: 'arata', t: 'O carte prețuită arată bine și după zeci de cititori. O citim cu mâinile curate, nu mâncăm lângă ea și folosim un semn de carte, în loc să îndoim colțurile paginilor.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'Cum ții minte pagina la care ai rămas?', rostit: null, var: ['cu un semn de carte', 'îndoind colțul paginii', 'lăsând cartea deschisă'], corect: 'cu un semn de carte', bine: 'Perfect! Semnul de carte păstrează pagina și nu strică foile.', rau: 'Colțurile îndoite și cartea lăsată deschisă strică foile. Folosim un semn de carte.' }, s: { obiecte: cu(GRIJA, 'sc', { lumina: true }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În clasa noastră avem un colț de lectură: un raft cu cărți, câteva perne și multă liniște. Fiecare copil poate aduce de acasă o carte îndrăgită, ca s-o citească și colegii.', s: { obiecte: rand([['raft', '📚', 'raftul clasei'], ['pern', '🛋️', 'perne'], ['lin', '🤫', 'liniște']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'După fiecare carte, scriem în jurnalul de lectură: titlul, autorul, personajele și ce ne-a plăcut cel mai mult. Așa nu uităm cărțile citite.', s: { obiecte: JURNAL } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș recomanda colegilor o carte cu dinozauri! Le spun titlul, autorul și de ce mi-a plăcut.' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa se face o recomandare. Spui pe scurt despre ce este cartea, fără să dezvălui finalul, și de ce merită citită. Așa le faci și altora poftă de citit!' },
  { c: 'B', q: { text: 'Ce NU spunem când recomandăm o carte?', rostit: 'Ce nu spunem când recomandăm o carte?', var: ['cum se termină', 'titlul și autorul', 'de ce ne-a plăcut'], corect: 'cum se termină', bine: 'Corect! Păstrăm finalul secret, ca să fie o surpriză pentru cititor.', rau: 'Titlul, autorul și părerea noastră le spunem. Finalul îl păstrăm secret.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum prețuim cărțile.', s: { obiecte: [], card: { titlu: '⭐ Prețuim cărțile', randuri: ['La bibliotecă împrumutăm cărți și le returnăm la timp.', 'Alegem cartea după titlu, autor și coperta a patra.', 'Citim cu mâinile curate și folosim semn de carte.', 'Notăm cărțile citite în jurnalul de lectură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cărțile de la bibliotecă le împrumutăm, le îngrijim și le returnăm la timp.' });
  return [
    e('Ce facem la bibliotecă cu o carte?', null, 'o împrumutăm', ['o cumpărăm', 'o vindem']),
    e('Unde găsești câteva rânduri despre ce este cartea?', null, 'pe coperta a patra', ['pe ultima pagină', 'pe semnul de carte']),
    e('Cu ce ții minte pagina la care ai rămas?', null, 'cu un semn de carte', ['îndoind colțul', 'cu un creion în carte']),
    e('Ce scriem în jurnalul de lectură?', null, 'titlul și autorul', ['adresa noastră', 'prețul cărții']),
    e('Nu ai terminat cartea până la termen. Ce faci?', null, 'cer o prelungire', ['o țin ascunsă', 'nu spun nimic']),
    e('Ce nu dezvăluim când recomandăm o carte?', null, 'finalul', ['titlul', 'autorul']),
  ];
}
