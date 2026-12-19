// Limba și literatura română, clasa a IV-a: pornim și menținem o conversație; ne spunem părerea – conversația și
// replica; ascultarea activă; replica legată de cea dinainte (întrebarea de continuare, adaug ceva al meu); părerea
// cu motiv („Eu cred că…, pentru că…”); acordul și dezacordul politicos; minidezbaterea (tema, echipa pentru și
// echipa împotrivă, moderatorul, regulile, concluzia); ne putem schimba părerea în fața unui argument bun.
// Situațiile sunt originale. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-conversatia', titlu: 'Pornim și menținem o conversație; ne spunem părerea', icon: '💬', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-conversatia'] };
export const CAPITOLE = ['Pornim', 'Ținem conversația vie', 'Ne spunem părerea', 'Minidezbaterea', 'Regula'];

const ALB = '#bfdbfe', GALBEN = '#fde68a', VERDE = '#bbf7d0', ROSU = '#fecdd3';
const UNELTE = [
  { k: 'def', w: 'conversația: un schimb de replici', box: true, bg: '#e0f2fe', m: 24, x: 312, y: 50 },
  ...[['u1', '👂', 'ascult cu atenție'], ['u2', '❓', 'întreb despre ce am auzit'], ['u3', '➕', 'adaug ceva al meu']].map(([k, e, l], i) => ({ k, e, l, m: 70, x: 110 + i * 202, y: 200 })),
];
const ACTIV = [
  { k: 'em', e: '👂🙂', m: 90, x: 312, y: 110 },
  ...randCuv([['a1', 'Aha!'], ['a2', 'Serios?'], ['a3', 'Și apoi?']], 260, { m: 30, bg: ALB }),
];
const replica = (k, cine, w, y, bg = ALB) => ({ k, w: `${cine}: ${w}`, box: true, bg, m: 20, x: 312, y });
const DIALOG = [
  replica('d1', 'Eliza', 'Sâmbătă am fost la un concurs de șah.', 110),
  replica('d2', 'Tudor', 'Eu am o bicicletă nouă.', 200, ROSU),
];
const DIALOG_BUN = [
  replica('d1', 'Eliza', 'Sâmbătă am fost la un concurs de șah.', 90),
  replica('d2', 'Tudor', 'Și cum ți-a mers la concurs?', 180, VERDE),
  replica('d3', 'sau', 'Și eu învăț șah cu bunicul!', 270, VERDE),
];
const FORMULE = [
  ...coloanaCuv([['f1', 'Eu cred că …'], ['f2', 'Părerea mea este că …'], ['f3', 'Mi se pare că …']], 70, { m: 26, bg: GALBEN }, 70),
  { k: 'plus', e: '➕', m: 40, x: 312, y: 270 },
  { k: 'mot', w: 'pentru că … (motivul)', box: true, bg: VERDE, m: 26, x: 312, y: 340 },
];
const ACORD = [
  { k: 'ac', w: 'de acord', l: 'Sunt de acord cu tine, pentru că …', box: true, bg: VERDE, m: 30, x: 312, y: 100 },
  { k: 'dz', w: 'nu sunt de acord', l: 'Înțeleg ce spui, dar eu cred altfel, pentru că …', box: true, bg: ALB, m: 30, x: 312, y: 260 },
];
const tema = { k: 'tema', w: 'Ar trebui să avem un animal în clasă?', box: true, bg: GALBEN, m: 22, x: 312, y: 40 };
const DEZBATERE = [
  tema,
  { k: 'ep', e: '👍', l: 'echipa pentru', m: 70, x: 110, y: 180 },
  { k: 'mod', e: '🎤', l: 'moderatorul', m: 70, x: 312, y: 180 },
  { k: 'ei', e: '👎', l: 'echipa împotrivă', m: 70, x: 514, y: 180 },
];
const REGULI = [tema, ...coloanaCuv([
  ['r1', 'Vorbește doar cine primește cuvântul.'],
  ['r2', 'Fiecare are același timp.'],
  ['r3', 'Răspundem la ce a spus celălalt.'],
  ['r4', 'Criticăm ideea, nu persoana.'],
], 120, { m: 22, bg: ALB }, 70)];
const ARGUMENTE = [
  tema,
  { k: 'ap', w: 'Pentru: un hamster ne-ar învăța să avem grijă de un animal.', box: true, bg: VERDE, m: 17, x: 312, y: 140 },
  { k: 'ai', w: 'Împotrivă: în vacanțe n-ar avea cine să-l îngrijească.', box: true, bg: ROSU, m: 17, x: 312, y: 240 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja cum pornim o discuție. Azi învățăm s-o ținem vie, să ne spunem părerea și să participăm la o mică dezbatere.' },
  { c: 'C', poza: 'gandeste', t: 'Uneori discuția se oprește după două vorbe și nimeni nu mai știe ce să spună.' },
  { c: 'B', poza: 'arata', t: 'O conversație este un schimb de replici între două sau mai multe persoane. Ca să n-o lași să se stingă, ai trei unelte. Asculți cu atenție, întrebi despre ce ai auzit și adaugi ceva al tău.', s: { obiecte: UNELTE } },

  // Ținem conversația vie
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima unealtă este ascultarea activă: arăți că asculți. Privești partenerul, dai din cap și spui scurt: Aha. Serios? Și apoi? Nu te gândești doar la ce vei spune tu.', s: { obiecte: ACTIV } },
  { c: 'B', q: { text: 'Care este un semn al ascultării active?', rostit: null, var: ['privesc partenerul', 'mă uit pe telefon', 'îl întrerup'], corect: 'privesc partenerul', bine: 'Bravo! Privirea îi arată partenerului că îl asculți și că te interesează ce spune.', rau: 'Când te uiți pe telefon sau întrerupi, partenerul simte că nu-l asculți. Privește-l în timp ce vorbește.' } },
  { c: 'B', poza: 'arata', t: 'Ascultă un început de conversație. Eliza spune: Sâmbătă am fost la un concurs de șah. Tudor răspunde: Eu am o bicicletă nouă.', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'Ce a greșit Tudor?', rostit: null, var: ['a schimbat subiectul', 'a pus o întrebare', 'a ascultat atent'], corect: 'a schimbat subiectul', bine: 'Exact! Replica lui nu are legătură cu ce a spus Eliza. Discuția despre șah s-a oprit înainte să înceapă.', rau: 'Tudor n-a legat replica de ce a spus Eliza. A schimbat subiectul, iar discuția despre șah s-a oprit.' }, s: { obiecte: cu(DIALOG, 'd2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'O replică bună se leagă de cea dinainte. Tudor putea pune o întrebare de continuare: Și cum ți-a mers la concurs? Sau putea adăuga ceva al lui, tot despre șah: Și eu învăț șah cu bunicul!', s: { obiecte: DIALOG_BUN } },
  { c: 'B', q: { text: 'Eliza spune: Am pierdut prima partidă, dar le-am câștigat pe celelalte. Ce replică ține conversația vie?', rostit: null, var: ['Cum ai reușit apoi?', 'Bine.', 'Hai la fotbal!'], corect: 'Cum ai reușit apoi?', bine: 'Bravo! Întrebarea ta se leagă de ce a spus Eliza și o invită să povestească mai departe.', rau: 'Bine încheie discuția, iar Hai la fotbal schimbă subiectul. Întrebarea Cum ai reușit apoi? o ține vie.' } },

  // Ne spunem părerea
  { cap: 2, c: 'B', poza: 'arata', t: 'Într-o conversație ne spunem și părerea. O începem cu o formulă: Eu cred că, Părerea mea este că, Mi se pare că. Apoi adăugăm motivul, cu pentru că.', s: { obiecte: FORMULE } },
  { c: 'C', poza: 'bucuros', t: 'Eu cred că șahul e un sport, pentru că și la șah te antrenezi și participi la concursuri.' },
  { c: 'B', poza: 'arata', t: 'Ai spus părerea și motivul, foarte bine! Celălalt poate fi de acord sau nu. Dacă e de acord, spune: Sunt de acord cu tine, pentru că. Dacă nu, spune politicos: Înțeleg ce spui, dar eu cred altfel, pentru că.', s: { obiecte: ACORD } },
  { c: 'B', q: { text: 'Colegul spune: Cred că vara e cel mai frumos anotimp. Tu preferi iarna. Ce răspunzi?', rostit: null, var: ['Înțeleg, dar eu prefer iarna.', 'Nu ai dreptate deloc!', 'Ce prostie!'], corect: 'Înțeleg, dar eu prefer iarna.', bine: 'Bravo! Ai respectat părerea lui și ai spus-o pe a ta. Acum adaugă și motivul, cu pentru că.', rau: 'Celelalte răspunsuri îl jignesc pe coleg. Spunem politicos: Înțeleg, dar eu prefer iarna, pentru că.' } },
  { c: 'B', poza: 'arata', t: 'Părerile pot fi diferite, și e bine așa. Fiecare are dreptul la părerea lui, dacă o spune politicos și o susține cu un motiv. Când nu suntem de acord, discutăm ideea, nu persoana.' },

  // Minidezbaterea
  { cap: 3, c: 'B', poza: 'arata', t: 'O minidezbatere este o discuție scurtă și ordonată despre o întrebare. O echipă susține că da, adică este pentru. Cealaltă susține că nu, adică este împotrivă. Moderatorul dă cuvântul.', s: { obiecte: DEZBATERE } },
  { c: 'B', poza: 'arata', t: 'Regulile sunt simple. Vorbește doar cine primește cuvântul. Fiecare are același timp. Răspundem la ce a spus celălalt. Și criticăm ideea, nu persoana.', s: { obiecte: REGULI } },
  { c: 'B', q: { text: 'Cine dă cuvântul într-o minidezbatere?', rostit: null, var: ['moderatorul', 'cine strigă mai tare', 'oricine'], corect: 'moderatorul', bine: 'Corect! Moderatorul are grijă ca fiecare să vorbească pe rând și la fel de mult.', rau: 'Moderatorul dă cuvântul. Așa vorbește fiecare pe rând, iar dezbaterea nu devine ceartă.' }, s: { obiecte: cu(DEZBATERE, 'mod', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Echipa pentru spune: Credem că un hamster ne-ar învăța să avem grijă de un animal. Echipa împotrivă răspunde: Înțelegem, dar în vacanțe n-ar avea cine să-l îngrijească.', s: { obiecte: ARGUMENTE } },
  { c: 'B', q: { text: 'Ce poate răspunde acum echipa pentru, ca să respecte regulile?', rostit: null, var: ['Un coleg l-ar lua acasă.', 'Voi nu știți nimic!', 'Nu mai vorbim.'], corect: 'Un coleg l-ar lua acasă.', bine: 'Bravo! Ai răspuns chiar la argumentul celeilalte echipe și ai propus o soluție.', rau: 'Răspundem la argumentul celeilalte echipe, fără jigniri: în vacanță, un coleg l-ar putea lua acasă.' }, s: { obiecte: ARGUMENTE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă cealaltă echipă are un motiv bun? Trebuie să țin morțiș la părerea mea?' },
  { c: 'B', poza: 'bucuros', t: 'Nu! Poți spune: Ai un argument bun, nu m-am gândit la asta. Să-ți schimbi părerea după un motiv bun înseamnă că gândești. La final, moderatorul spune pe scurt ce a susținut fiecare echipă.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum ținem vie o conversație și cum ne spunem părerea.', s: { obiecte: [], card: { titlu: '⭐ Conversația și părerea mea', randuri: ['Ascult activ și leg replica de ce am auzit.', 'Pun întrebări și adaug ceva al meu.', 'Eu cred că, pentru că: părerea și motivul.', 'Dezacordul politicos: Înțeleg, dar eu cred altfel.', 'Minidezbaterea: pe rând, pentru și împotrivă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ascultăm, ne legăm replica de ce am auzit și ne spunem părerea politicos, cu un motiv.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce înseamnă să asculți activ?', null, 'arăți că asculți', ['aștepți să vorbești', 'taci și pleci'], 'Privești partenerul, dai din cap, spui: Și apoi?'),
    e('Colegul spune: Am un cățel nou. Ce replică ține conversația vie?', null, 'Ce nume i-ai pus?', ['Bine.', 'Eu am mâncat pizza.'], 'O replică bună se leagă de ce a spus partenerul.'),
    e('Cu ce formulă îți spui părerea?', null, 'Eu cred că', ['A fost odată', 'La revedere']),
    e('Ce adaugi după părere?', null, 'motivul', ['o glumă', 'nimic'], 'Părerea se sprijină pe un motiv: pentru că.'),
    e('Cum spui politicos că nu ești de acord?', null, 'Înțeleg, dar eu cred altfel.', ['Nu ai dreptate!', 'Taci!']),
    e('În minidezbatere, cealaltă echipă are un argument bun. Ce faci?', null, 'recunosc că e bun', ['râd de ei', 'strig mai tare'], 'Ne putem schimba părerea când auzim un motiv bun.'),
  ];
}
