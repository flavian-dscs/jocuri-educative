// Limba și literatura română, clasa a III-a: începem o discuție (momentul potrivit, salutul, întrebarea deschisă),
// vorbim potrivit cu partenerul (prieten, adult, copil mic, bunic; la telefon ne prezentăm întâi) și ținem
// discuția vie (pasăm „mingea” vorbelor, schimbăm politicos subiectul, observăm când celălalt vrea să plece). Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-discutia', titlu: 'Începem o discuție și vorbim potrivit cu partenerul', icon: '🗨️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-incepem-o-discutie'] };
export const CAPITOLE = ['Pornim', 'Cum începem', 'Cu cine vorbim', 'Discuția vie', 'Regula'];

const PASII = coloanaCuv([['i1', 'Aleg momentul potrivit.'], ['i2', 'Salut.'], ['i3', 'Deschid subiectul cu o întrebare.']], 120, { m: 24, bg: '#fde68a' }, 85);
const INTREBARI = [
  { k: 'h1', w: 'răspuns scurt', m: 22, c: '#fde68a', x: 160, y: 70 },
  { k: 'h2', w: 'discuție lungă', m: 22, c: '#fde68a', x: 454, y: 70 },
  { k: 'a1', w: 'Ți-a plăcut filmul?', box: true, m: 20, x: 160, y: 160 },
  { k: 'b1', w: 'Ce ți-a plăcut la film?', box: true, bg: '#bbf7d0', m: 20, x: 454, y: 160 },
  { k: 'a2', w: 'Ai fost la munte?', box: true, m: 20, x: 160, y: 260 },
  { k: 'b2', w: 'Cum a fost la munte?', box: true, bg: '#bbf7d0', m: 20, x: 454, y: 260 },
];
// tabelul partenerilor: cine, cum salutăm, cum vorbim
const PARTENERI = [
  ...[['e1', '🧒', 'prietenul'], ['e2', '👨‍💼', 'un adult'], ['e3', '👶', 'un copil mic'], ['e4', '👴', 'bunicul']].map(([k, e, l], i) => ({ k, e, l, m: 50, x: 70, y: 55 + i * 92 })),
  ...[['s1', 'Salut! Ce faci?'], ['s2', 'Bună ziua! Ce mai faceți?'], ['s3', 'Bună! Vrei să ne jucăm?'], ['s4', 'Bună, bunicule! Ce mai faci?']].map(([k, w], i) => ({ k, w, box: true, m: 18, x: 250, y: 55 + i * 92 })),
  ...[['v1', 'tu, cu glume'], ['v2', 'dumneavoastră'], ['v3', 'cuvinte simple, rar'], ['v4', 'mai rar și mai clar']].map(([k, w], i) => ({ k, w, box: true, bg: '#bfdbfe', m: 18, x: 500, y: 55 + i * 92 })),
];
const scena = (e, w, m = 22) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 290 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja că un dialog are început, continuare și încheiere. Azi învățăm cum pornim o discuție cu oricine și cum vorbim potrivit cu cel din fața noastră.' },
  { c: 'C', poza: 'gandeste', t: 'Mie îmi e greu să încep. Nu știu ce să spun primul.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai nevoie de trei pași. Alegi momentul potrivit, saluți și deschizi subiectul cu o întrebare.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Momentul potrivit înseamnă că celălalt te poate asculta. Mama vorbește la telefon? Aștepți să termine, apoi spui: Mamă, ai un minut? Vreau să-ți arăt ceva.', s: { obiecte: [...cu(PASII, 'i1', { lumina: true })] } },
  { c: 'B', q: { text: 'Doamna învățătoare corectează lucrări. Vrei să o întrebi ceva. Ce faci?', var: ['aștept să termine', 'o trag de mânecă', 'strig din bancă'], corect: 'aștept să termine', bine: 'Bravo! Așteptăm momentul potrivit, apoi ridicăm mâna.', rau: 'Așteptăm să termine, apoi întrebăm politicos: Vă pot întreba ceva?' }, s: { obiecte: scena('👩‍🏫📝', 'Aștept momentul potrivit.') } },
  { c: 'B', poza: 'arata', t: 'Întrebarea de început contează. La unele întrebări se răspunde doar cu da sau nu, și discuția se oprește. Altele îl invită pe celălalt să povestească: Ce ți-a plăcut la film?', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Ce întrebare pornește mai bine o discuție?', var: ['Ce ai făcut în vacanță?', 'Ai fost în vacanță?', 'Gata vacanța?'], corect: 'Ce ai făcut în vacanță?', bine: 'Corect! La întrebarea aceasta colegul are multe de povestit.', rau: 'La Ai fost în vacanță se răspunde doar da sau nu. Întrebăm: Ce ai făcut în vacanță?' }, s: { obiecte: cu(INTREBARI, ['b1', 'b2'], { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vorbim potrivit cu partenerul. Prietenului îi spunem tu și putem glumi. Unui adult îi vorbim cu dumneavoastră. Unui copil mic îi vorbim simplu, iar bunicului, mai rar și mai clar.', s: { obiecte: PARTENERI } },
  { c: 'B', q: { text: 'Îi explici unui copil de grădiniță un joc. Cum vorbești?', var: ['simplu și rar', 'cu cuvinte grele', 'foarte repede'], corect: 'simplu și rar', bine: 'Bravo! Așa te înțelege și cel mic.', rau: 'Unui copil mic îi vorbim cu propoziții scurte, simplu și rar.' }, s: { obiecte: cu(PARTENERI, ['e3', 's3', 'v3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La telefon, celălalt nu ne vede. De aceea ne prezentăm întâi și spunem de ce sunăm: Bună ziua, sunt Ioana, colega lui Vlad. Pot să vorbesc cu el, vă rog?', s: { obiecte: scena('📞', 'Bună ziua, sunt Ioana, colega lui Vlad.', 20) } },
  { c: 'B', q: { text: 'Suni un prieten și răspunde mama lui. Ce spui întâi?', var: ['Bună ziua, sunt Dan.', 'E Vlad acasă?', 'Dă-mi-l pe Vlad!'], corect: 'Bună ziua, sunt Dan.', bine: 'Perfect! Ai salutat și te-ai prezentat.', rau: 'La telefon salutăm și ne prezentăm întâi: Bună ziua, sunt Dan.' }, s: { obiecte: [{ k: 'em', e: '☎️👩', x: 312, y: 160, m: 120 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O discuție bună seamănă cu o minge pasată. Spui ceva, apoi îl lași pe celălalt să răspundă. Asculți, întrebi mai departe și adaugi ceva legat de subiect.', s: { obiecte: [{ k: 'em', e: '🧒⚽👧', x: 312, y: 130, m: 100 }, ...randCuv([['m1', 'Și apoi?'], ['m2', 'Și eu am…'], ['m3', 'Tu ce crezi?']], 290, { m: 22, bg: '#bfdbfe' })] } },
  { c: 'C', poza: 'bucuros', t: 'Ca la ping-pong: eu spun, tu spui, și nimeni nu ține mingea doar pentru el!' },
  { c: 'B', poza: 'arata', t: 'Dacă vrei să schimbi subiectul, o faci politicos: Apropo, știi ce mi s-a întâmplat ieri? Și urmărește-l pe partener. Dacă se uită des la ceas, încheiați frumos discuția.', s: { obiecte: scena('⌚', 'Apropo, știi ce…?') } },
  { c: 'B', q: { text: 'Colegul se uită des la ceas și spune că îl așteaptă mama. Ce faci?', var: ['încheiem politicos', 'mai povestesc mult', 'mă supăr'], corect: 'încheiem politicos', bine: 'Bravo! Spunem: Hai, fugi! Vorbim mâine.', rau: 'Observăm că se grăbește și încheiem frumos: Vorbim mâine!' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum pornim și cum ținem vie o discuție.', s: { obiecte: [], card: { titlu: '⭐ Începem o discuție', randuri: ['Momentul potrivit, salutul, o întrebare care invită la povestit.', 'Vorbim potrivit: tu cu prietenii, dumneavoastră cu adulții, simplu cu cei mici.', 'La telefon ne prezentăm întâi. Pasăm vorba, ca pe o minge.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Alegem momentul, salutăm, punem o întrebare bună și vorbim potrivit cu partenerul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce întrebare îl face pe coleg să povestească?', null, 'Cum a fost la mare?', ['Ai fost la mare?', 'Gata marea?']),
    e('Cum saluți un vecin în vârstă?', null, 'Bună ziua!', ['Salut, frate!', 'Ce faci, măi?']),
    e('Ce spui întâi la telefon?', null, 'cine sunt', ['ce am mâncat', 'nimic'], 'La telefon ne prezentăm întâi.'),
    e('Cum vorbești cu un copil mic?', null, 'simplu', ['cu cuvinte grele', 'foarte repede']),
    e('Mama vorbește la telefon. Ce faci?', null, 'aștept', ['o întrerup', 'strig'], 'Alegem momentul potrivit.'),
    e('Cum schimbi politicos subiectul?', null, 'Apropo, știi ce…?', ['Taci, acum vorbesc eu!', 'Destul cu asta!']),
  ];
}
