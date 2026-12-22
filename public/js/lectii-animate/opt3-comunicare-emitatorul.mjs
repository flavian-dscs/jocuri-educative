// Opțional „Comunicare relațională”, clasa a III-a: Emițătorul și responsabilizarea lui – vorbirea
// (Cine se adresează? Cui mă adresez? Ce adresez? Cum? De ce?); diferența dintre a se exprima și a comunica. Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-emitatorul', titlu: 'Când vorbesc: cine, cui, ce, cum și de ce?', icon: '🗣️', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-emitatorul'] };
export const CAPITOLE = ['Pornim', 'Cine și cui', 'Ce, cum, de ce', 'Exprim sau comunic', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const CINCI = coloanaCuv([['cine', '🙋 CINE vorbește? Eu.'], ['cui', '👤 CUI mă adresez?'], ['ce', '💬 CE vreau să spun?'], ['cum', '🎵 CUM spun?'], ['dece', '🎯 DE CE spun?']], 50, { m: 22, bg: '#bfdbfe' }, 64);
const EXPRIM = [
  { k: 'ex', e: '😤', l: 'mă exprim', x: 170, y: 130, m: 100 },
  { k: 'com', e: '🧒💬👩', l: 'comunic', x: 454, y: 130, m: 80 },
  et('ex2', 'scot ce simt, chiar singur', 170, 270, '#fecdd3', 20),
  et('com2', 'un schimb: dau și primesc', 454, 270, '#bbf7d0', 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Data trecută am învățat să ascultăm. Azi trecem de partea cealaltă: învățăm cum vorbim, ca să fim înțeleși.', s: { obiecte: [{ k: 'mic', e: '🗣️', x: 312, y: 150, m: 140 }] } },
  { c: 'B', poza: 'arata', t: 'Cel care vorbește se numește emițător. El este responsabil de mesajul lui. Înainte să vorbească, își poate pune cinci întrebări.', s: { obiecte: CINCI } },
  { c: 'C', poza: 'gandeste', t: 'Cinci întrebări înainte să spun ceva? Nu durează prea mult?' },
  { c: 'B', poza: 'arata', t: 'Cu timpul, le pui în gând foarte repede, ca atunci când te uiți în stânga și în dreapta înainte să traversezi.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima întrebare: cine vorbește? Eu. Vorbesc în numele meu. În loc de: Toată lumea zice că..., spun: Eu cred, eu vreau, eu am nevoie.', s: { obiecte: cu(CINCI, 'cine', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua întrebare: cui mă adresez? Aleg persoana potrivită și vorbesc direct cu ea. O privesc și îi spun pe nume.', s: { obiecte: cu(CINCI, 'cui', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Uneori, când sunt supărat pe un coleg, le povestesc altora, nu lui.' },
  { c: 'B', poza: 'arata', t: 'Atunci mesajul nu ajunge unde trebuie. Colegul nu află ce te-a supărat și nu poate repara nimic. E mai bine să vorbești direct cu el, liniștit.' },
  { c: 'B', q: { text: 'Te-a supărat o glumă a lui Radu. Cui te adresezi?', var: ['lui Radu, direct', 'altor colegi, pe la spate', 'nimănui, niciodată'], corect: 'lui Radu, direct', bine: 'Corect! Vorbești direct cu cel pe care vrei să-l anunți. Doar așa mesajul ajunge.', rau: 'Mesajul trebuie să ajungă la persoana potrivită. Îi vorbești direct lui Radu, liniștit.' }, s: { obiecte: CINCI } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A treia întrebare: ce vreau să spun? Îmi aleg mesajul și îl spun clar, fără să ocolesc și fără să-l las pe celălalt să ghicească.', s: { obiecte: cu(CINCI, 'ce', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra întrebare: cum spun? Aleg cuvinte potrivite, un ton liniștit și un moment bun. Același mesaj, strigat, sună cu totul altfel.', s: { obiecte: cu(CINCI, 'cum', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A cincea întrebare: de ce spun? Vreau să anunț ceva, să cer ajutor, să mulțumesc, să împart o bucurie? Când știu de ce vorbesc, găsesc mai ușor cuvintele.', s: { obiecte: cu(CINCI, 'dece', { lumina: true }) } },
  { c: 'B', q: { text: 'Mama e la telefon. Vrei să-i arăți desenul tău. Ce faci?', var: ['aștept să termine, apoi îi arăt', 'o trag de mânecă și strig', 'mă supăr și rup desenul'], corect: 'aștept să termine, apoi îi arăt', bine: 'Bravo! Ai ales un moment bun. Și cum spui, și când spui contează.', rau: 'Contează și cum, și când vorbim. Aștepți să termine și apoi îi arăți liniștit.' }, s: { obiecte: CINCI } },
  { c: 'B', q: { text: 'Spui: „Mulțumesc că m-ai ajutat la teme!” De ce vorbești?', rostit: 'Spui: Mulțumesc că m-ai ajutat la teme! De ce vorbești?', var: ['ca să mulțumesc', 'ca să cer ceva', 'ca să mă cert'], corect: 'ca să mulțumesc', bine: 'Perfect! Scopul acestui mesaj este să mulțumești.', rau: 'Fiecare mesaj are un scop. Aici, scopul este să mulțumești.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum ceva important. A te exprima și a comunica nu sunt același lucru.', s: { obiecte: EXPRIM } },
  { c: 'B', poza: 'arata', t: 'A te exprima înseamnă să scoți în afară ce ai în tine: cânți, plângi, râzi, mormăi supărat sau scrii în jurnal. Poți să te exprimi și singur, fără să te audă cineva.', s: { obiecte: cu(EXPRIM, 'ex', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A comunica înseamnă un schimb. Mesajul meu ajunge la cineva, el îl primește și îmi răspunde. Comunicăm cu cineva, nu doar vorbim în fața lui.', s: { obiecte: cu(EXPRIM, 'com', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci când fratele meu trântește ușa, se exprimă?' },
  { c: 'B', poza: 'arata', t: 'Da, își arată supărarea. Dar nu comunică: ceilalți nu știu ce s-a întâmplat. Dacă vine și spune: Sunt supărat pentru că mi s-a stricat jocul, atunci comunică, iar ceilalți îl pot ajuta.', s: { obiecte: [et('u1', '🚪 trântește ușa = se exprimă', 312, 110, '#fecdd3', 24), et('u2', '💬 Sunt supărat pentru că... = comunică', 312, 230, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Care este un exemplu de comunicare?', var: ['Îi spun prietenei de ce sunt trist și ea îmi răspunde.', 'Mormăi singur în cameră.', 'Trântesc caietul pe bancă.'], corect: 'Îi spun prietenei de ce sunt trist și ea îmi răspunde.', bine: 'Corect! Mesajul a ajuns la cineva și ați făcut un schimb. Asta e comunicare.', rau: 'Comunicarea este un schimb: spun, celălalt primește și răspunde. Celelalte doar exprimă.' } },
  { c: 'B', poza: 'arata', t: 'Să ne exprimăm e bine și e sănătos. Dar ca să ne înțeleagă ceilalți, avem nevoie să și comunicăm.' },
  { c: 'B', poza: 'arata', t: 'Activitate: alege un mesaj pe care vrei să-l spui cuiva drag. Pe o foaie, răspunde la cele cinci întrebări: cine, cui, ce, cum și de ce. Apoi spune-i mesajul.', s: { obiecte: rand([['a1', '📝', 'cele cinci întrebări'], ['a2', '🗣️', 'spun mesajul'], ['a3', '🤝', 'aștept răspunsul']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu îi spun bunicului că vreau să mă învețe să joc șah. Știu deja de ce!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: emițătorul răspunde de mesajul lui.', s: { obiecte: [], card: { titlu: '⭐ Când vorbesc', randuri: ['🙋 Vorbesc în numele meu, direct cu cine trebuie', '💬 Spun clar ce vreau, cu ton și moment potrivit', '🎯 Știu de ce vorbesc', '🔁 Mă exprim, dar și comunic: aștept răspunsul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Emițătorul se întreabă: cine, cui, ce, cum și de ce. A comunica înseamnă un schimb, nu doar a te exprima.' });
  return [
    e('Cel care vorbește se numește...', 'emițător', ['receptor', 'spectator']),
    e('Când vorbesc în numele meu, spun...', 'eu cred', ['toată lumea zice', 'se spune că']),
    e('Pe cine anunți că te-a supărat o glumă?', 'pe cel care a glumit', ['pe toți colegii', 'pe nimeni']),
    e('Întrebarea „Cum spun?” e despre...', 'ton și cuvinte', ['culoarea caietului', 'ora mesei'], 'Întrebarea Cum spun este despre...'),
    e('Întrebarea „De ce spun?” e despre...', 'scopul mesajului', ['mărimea vocii', 'locul băncii'], 'Întrebarea De ce spun este despre...'),
    e('A cânta singur în cameră înseamnă...', 'a mă exprima', ['a comunica', 'a negocia']),
    e('A comunica înseamnă...', 'un schimb de mesaje', ['a vorbi singur', 'a trânti ușa']),
    e('Fratele trântește ușa. El...', 'se exprimă', ['comunică', 'ascultă']),
    e('Un moment bun ca să vorbești cu mama e...', 'după ce termină la telefon', ['cât vorbește la telefon', 'când doarme']),
  ];
}
