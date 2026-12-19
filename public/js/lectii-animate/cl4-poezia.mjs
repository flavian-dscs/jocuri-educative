// Limba și literatura română, clasa a IV-a: poezii scurte – citim și înțelegem o poezie: o citim de cel puțin
// două ori și ne punem patru întrebări (Despre ce este? Ce văd și ce aud? Ce simt? Ce vrea să-mi spună?);
// dezlegăm imaginile, adică spunem versul cu vorbele noastre (înțelesul nou, poetic, al cuvintelor: boabe de aur,
// pensula toamnei, semn de dor); găsim ideea poeziei; legăm poezia de ce am trăit noi. Merge mai departe de
// cl3-poezia (versul, strofa, rima, comparația, tablourile). Poezie originală: „Pensula toamnei”, de Bipo
// (două strofe, rimă încrucișată). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-poezia', titlu: 'Poezii scurte: citim și înțelegem o poezie', icon: '🍂', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-poezia'] };
export const CAPITOLE = ['Pornim', 'Citim de două ori', 'Ce vrea să spună', 'Poezia și eu', 'Regula'];

const VERSURI = [
  'Toamna, cu pensula-n mână,',
  'A trecut prin sat azi-noapte,',
  'A vopsit via bătrână',
  'Cu boabe de aur, coapte.',
  'Frunzele, ca niște scrisori,',
  'Cad încet lângă pridvor,',
  'Iar cocorii, sus, sub nori,',
  'Ne trimit un semn de dor.',
];
const POEZIA = [
  { k: 'titlu', w: 'Pensula toamnei', x: 312, y: 28, m: 26, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 60, m: 16, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: 312, y: 100 + i * 36 + (i > 3 ? 20 : 0), m: 21, c: '#fff' })),
];
const S1 = ['v0', 'v1', 'v2', 'v3'];
const S2 = ['v4', 'v5', 'v6', 'v7'];
const lumina = (chei) => cu(POEZIA, chei, { lumina: true, c: '#fde68a' });
const CHEIE = [
  { k: 'lupa', e: '🔍', x: 220, y: 130, m: 90 },
  { k: 'cheie', e: '🗝️', x: 404, y: 130, m: 90 },
  { k: 'cw', w: 'Ce vrea să-mi spună poezia?', box: true, bg: '#fde68a', m: 24, x: 312, y: 280 },
];
const INTREBARI = [
  { k: 'i0', w: 'A doua lectură: patru întrebări', m: 24, c: '#fde68a', x: 312, y: 46 },
  { k: 'i1', w: 'Despre ce este?', box: true, bg: '#bfdbfe', m: 22, x: 170, y: 140 },
  { k: 'i2', w: 'Ce văd și ce aud?', box: true, bg: '#bfdbfe', m: 22, x: 454, y: 140 },
  { k: 'i3', w: 'Ce simt?', box: true, bg: '#bfdbfe', m: 22, x: 170, y: 250 },
  { k: 'i4', w: 'Ce vrea să-mi spună?', box: true, bg: '#bfdbfe', m: 22, x: 454, y: 250 },
  { k: 'i5', e: '👂', x: 312, y: 345, m: 50 },
];
const DEZLEG = [
  { k: 'h1', w: 'În poezie', box: true, bg: '#fde68a', m: 22, x: 170, y: 50 },
  { k: 'h2', w: 'Cu vorbele mele', box: true, bg: '#bbf7d0', m: 22, x: 454, y: 50 },
  { k: 'a1', w: 'toamna cu pensula', box: true, m: 18, x: 170, y: 140 },
  { k: 'b1', w: 'toamna schimbă culorile', box: true, m: 18, x: 454, y: 140 },
  { k: 'a2', w: 'boabe de aur', box: true, m: 18, x: 170, y: 220 },
  { k: 'b2', w: 'struguri galbeni, copți', box: true, m: 18, x: 454, y: 220 },
  { k: 'a3', w: 'un semn de dor', box: true, m: 18, x: 170, y: 300 },
  { k: 'b3', w: 'cocorii își iau rămas-bun', box: true, m: 18, x: 454, y: 300 },
];
const pana = (n) => DEZLEG.filter((o) => !/\d/.test(o.k) || Number(o.k[1]) <= n);
const IDEEA = [
  { k: 'id1', e: '🍇', x: 160, y: 100, m: 80 },
  { k: 'id2', e: '🍂🕊️', x: 464, y: 100, m: 70 },
  { k: 'id3', w: 'bogăție și frumusețe', box: true, bg: '#fde68a', m: 20, x: 160, y: 210 },
  { k: 'id4', w: 'despărțiri și dor', box: true, bg: '#bfdbfe', m: 20, x: 464, y: 210 },
  { k: 'id5', w: 'Toamna e frumoasă, dar aduce și despărțiri.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 320 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja ce sunt versul, strofa, rima și comparația. Azi facem un pas mai departe: învățăm să înțelegem o poezie, adică să aflăm ce vrea să ne spună.' },
  { c: 'C', poza: 'gandeste', t: 'Dar o poezie spune exact ce scrie în ea, nu?' },
  { c: 'B', poza: 'arata', t: 'Nu întotdeauna. În poezie, cuvintele au adesea un înțeles ascuns, ca într-o ghicitoare. Noi suntem cititorii care îl dezleagă.', s: { obiecte: CHEIE } },

  // Citim de două ori
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă poezia mea, Pensula toamnei. Toamna, cu pensula-n mână, a trecut prin sat azi-noapte, a vopsit via bătrână cu boabe de aur, coapte.', s: { obiecte: lumina(S1) } },
  { c: 'B', poza: 'arata', t: 'Frunzele, ca niște scrisori, cad încet lângă pridvor, iar cocorii, sus, sub nori, ne trimit un semn de dor.', s: { obiecte: lumina(S2) } },
  { c: 'B', poza: 'arata', t: 'O poezie se citește de cel puțin două ori. Prima dată o ascultăm și ne lăsăm purtați de ea. A doua oară o citim rar și ne punem patru întrebări.', s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Despre ce este poezia?', rostit: null, var: ['despre toamnă', 'despre iarnă', 'despre un pictor'], corect: 'despre toamnă', bine: 'Corect! Titlul, via cu struguri copți, frunzele care cad și cocorii care pleacă ne arată toamna.', rau: 'Pictorul apare doar ca imagine. Via cu struguri copți, frunzele care cad și cocorii care pleacă ne arată toamna.' }, s: { obiecte: cu(INTREBARI, 'i1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Văd via cu struguri galbeni, frunze care cad și cocori sus, pe cer. Parcă îi și aud strigând.', s: { obiecte: cu(INTREBARI, 'i2', { lumina: true }) } },

  // Ce vrea să spună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum dezlegăm imaginile. Are toamna o pensulă adevărată? Nu. Poetul ne spune că toamna schimbă culorile satului, ca un pictor care vopsește peste noapte.', s: { obiecte: lumina(['v0', 'v2']) } },
  { c: 'B', q: { text: 'Ce sunt boabele de aur, coapte?', rostit: null, var: ['struguri copți', 'bucăți de aur', 'monede'], corect: 'struguri copți', bine: 'Bravo! Strugurii copți au culoarea aurului. Poetul nu vorbește despre aur adevărat, ci despre culoarea și prețul lor.', rau: 'Boabele sunt pe viță, deci sunt struguri. Aurul ne arată culoarea lor galbenă, de struguri copți.' }, s: { obiecte: lumina(['v2', 'v3']) } },
  { c: 'B', poza: 'arata', t: 'În poezie, cuvintele primesc un înțeles nou, poetic. Ca să înțelegem un vers, îl spunem cu vorbele noastre. Așa: toamna cu pensula înseamnă că toamna schimbă culorile, iar boabele de aur sunt struguri galbeni, copți.', s: { obiecte: pana(2) } },
  { c: 'B', q: { text: 'Cu ce sunt comparate frunzele care cad?', rostit: null, var: ['cu niște scrisori', 'cu un pridvor', 'cu niște nori'], corect: 'cu niște scrisori', bine: 'Corect! Frunzele ajung la pridvor ca scrisorile la ușa casei. Parcă toamna ne trimite vești.', rau: 'Cuvântul ca anunță comparația: frunzele, ca niște scrisori. Ele ajung la pridvor ca scrisorile la ușă.' }, s: { obiecte: lumina(['v4', 'v5']) } },
  { c: 'B', poza: 'arata', t: 'Și cocorii? Toamna, ei pleacă spre țările calde. Strigătul lor de sus pare un rămas-bun. De aceea poetul spune că ne trimit un semn de dor.', s: { obiecte: pana(3) } },
  { c: 'B', q: { text: 'Ce sentiment ne transmite strofa a doua?', rostit: null, var: ['dor și liniște', 'furie', 'teamă'], corect: 'dor și liniște', bine: 'Bravo! Frunzele cad încet, iar cocorii pleacă. Simțim liniște, dar și puțin dor după vară.', rau: 'Frunzele cad încet, iar cocorii își iau rămas-bun. Nimic nu ne sperie: simțim liniște și puțin dor.' }, s: { obiecte: lumina(S2) } },
  { c: 'B', poza: 'arata', t: 'Acum putem spune ce vrea poezia să ne spună. Toamna e frumoasă și bogată, cu struguri copți. Dar aduce și despărțiri: frunzele cad, păsările pleacă. Aceasta este ideea poeziei.', s: { obiecte: IDEEA } },
  { c: 'B', q: { text: 'Ce ne spune poezia despre toamnă?', rostit: null, var: ['e frumoasă, dar aduce despărțiri', 'e doar urâtă și rece', 'e la fel ca vara'], corect: 'e frumoasă, dar aduce despărțiri', bine: 'Corect! Prima strofă ne arată bogăția toamnei, a doua despărțirile. Împreună, ele dau ideea poeziei.', rau: 'Prima strofă e plină de culori și struguri copți, a doua de frunze care cad și cocori care pleacă. Toamna e frumoasă, dar aduce despărțiri.' }, s: { obiecte: cu(IDEEA, 'id5', { lumina: true }) } },

  // Poezia și eu
  { cap: 3, c: 'B', poza: 'arata', t: 'Un cititor bun leagă poezia de viața lui. Te-ai uitat vreodată după un stol de păsări care pleacă? Sau ai cules struguri, toamna?', s: { obiecte: POEZIA } },
  { c: 'C', poza: 'bucuros', t: 'Da! La bunici am cules struguri, iar seara am văzut cocori zburând în formă de V.' },
  { c: 'B', poza: 'bucuros', t: 'Vezi? Acum poezia este și a ta. Când o vei recita, te vei gândi la via bunicilor și o vei spune cu mai mult suflet.' },
  { c: 'B', q: { text: 'Ce faci când nu înțelegi un vers?', rostit: null, var: ['îl recitesc și caut înțelesul', 'sar peste el', 'închid cartea'], corect: 'îl recitesc și caut înțelesul', bine: 'Bravo! Recitim rar, ne gândim la imaginea din vers și o spunem cu vorbele noastre.', rau: 'Nu sărim peste versuri. Le recitim rar și le spunem cu vorbele noastre: așa le găsim înțelesul.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum înțelegem o poezie.', s: { obiecte: [], card: { titlu: '⭐ Înțelegem o poezie', randuri: ['Citesc poezia de cel puțin două ori.', 'Mă întreb: despre ce este, ce văd, ce simt?', 'Spun imaginile cu vorbele mele.', 'Caut ideea: ce vrea să-mi spună poezia.', 'Leg poezia de ce am trăit eu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți poezia Pensula toamnei.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('De câte ori citim o poezie, ca s-o înțelegem?', null, 'de cel puțin două ori', ['o singură dată', 'niciodată'], 'Prima dată o ascultăm, a doua oară o citim rar și ne punem întrebări.'),
    e('În poezia Pensula toamnei, ce sunt boabele de aur?', null, 'struguri copți', ['monede', 'pietre']),
    e('„Frunzele, ca niște scrisori.” Cu ce sunt comparate frunzele?', 'Frunzele, ca niște scrisori. Cu ce sunt comparate frunzele?', 'cu niște scrisori', ['cu niște nori', 'cu un pridvor'], 'Cuvântul ca anunță comparația.'),
    e('De ce ne trimit cocorii un semn de dor?', null, 'pentru că pleacă', ['pentru că sosesc', 'pentru că dorm'], 'Toamna, cocorii pleacă spre țările calde.'),
    e('„Soarele a întins peste sat o pătură de lumină.” Ce înseamnă?', 'Soarele a întins peste sat o pătură de lumină. Ce înseamnă?', 'soarele luminează tot satul', ['soarele coase o pătură', 'e noapte în sat'], 'Spune versul cu vorbele tale.'),
    e('Ce întrebare ne ajută să găsim ideea poeziei?', null, 'Ce vrea să-mi spună?', ['Câte litere are?', 'Cine a tipărit-o?'], 'Ideea poeziei este ce vrea ea să ne spună.'),
  ];
}
