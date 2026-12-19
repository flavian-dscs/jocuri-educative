// Științe ale naturii, clasa a III-a: Interacțiuni între corpuri – prin contact și la distanță: gravitațională, magnetică, electrică și frecarea (când ne ajută, când ne încurcă). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-interactiuni', titlu: 'Interacțiuni: gravitație, magnet, electricitate, frecare', icon: '🎈', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-interactiuni'] };
export const CAPITOLE = ['Pornim', 'Ce e o interacțiune', 'La distanță', 'Frecarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum se influențează corpurile unele pe altele. În știință, asta se numește interacțiune.' },
  { c: 'C', poza: 'gandeste', t: 'Interacțiune? Cum adică?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Când un corp acționează asupra altuia, și celălalt acționează asupra lui. Împinge cu palma un perete: simți cum și peretele îți apasă palma. Acțiunea merge în ambele sensuri.', s: { obiecte: [{ k: 'mana', e: '✋', x: 220, y: 150, m: 100 }, { k: 'pe', e: '🧱', x: 400, y: 150, m: 120 }, et('def', 'interacțiune = acțiune în ambele sensuri', 312, 300, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Unele interacțiuni au loc prin atingere, ca atunci când lovești o minge. Altele au loc de la distanță, fără atingere. Le cunoaștem pe rând pe patru dintre ele.', s: { obiecte: [et('c1', 'prin atingere', 180, 100, '#fecaca', 26), et('c2', 'de la distanță', 444, 100, '#bbf7d0', 26), { k: 'i1', e: '⚽', x: 180, y: 220, m: 90 }, { k: 'i2', e: '🧲', x: 444, y: 220, m: 90 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima este interacțiunea gravitațională. Pământul atrage toate corpurile spre el: de aceea cad lucrurile și de aceea avem greutate. Tot atracția Pământului ține Luna pe drumul ei, în jurul nostru.', s: { obiecte: [...rand([['g1', '🍎', 'mărul cade'], ['g2', '🌍', 'Pământul atrage'], ['g3', '🌙', 'Luna se rotește']], 140, { m: 90 }), et('gr', 'gravitațională', 312, 300, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A doua este interacțiunea magnetică. Magnetul atrage o agrafă de fier prin aer sau printr-o foaie de hârtie, fără s-o atingă.', s: { obiecte: [{ k: 'm1', e: '🧲', x: 230, y: 140, m: 100 }, { k: 'm2', e: '📎', x: 400, y: 140, m: 70 }, et('gr', 'magnetică', 312, 300, '#bbf7d0', 26)] } },
  { c: 'B', poza: 'arata', t: 'A treia este interacțiunea electrică. Freacă un balon umflat de păr sau de un pulover de lână. Apoi apropie-l de bucățele mici de hârtie: ele sar și se lipesc de balon! Și firele de păr se ridică după el.', s: { obiecte: [{ k: 'b1', e: '🎈', x: 230, y: 130, m: 110 }, { k: 'b2', e: '📄', x: 400, y: 170, m: 50 }, { k: 'b3', e: '📄', x: 440, y: 200, m: 40 }, et('gr', 'electrică', 312, 300, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Am încercat asta! Mi s-a ridicat tot părul după balon.' },
  { c: 'B', q: { text: 'Ce interacțiune ține Luna în jurul Pământului?', var: ['gravitațională', 'magnetică', 'electrică'], corect: 'gravitațională', bine: 'Bravo! Pământul atrage Luna, la fel cum atrage mărul care cade.', rau: 'Pământul atrage toate corpurile, chiar și Luna. Este interacțiunea gravitațională.' } },
  { c: 'B', q: { text: 'Un balon frecat de păr atrage bucățele de hârtie. Ce interacțiune este?', var: ['electrică', 'magnetică', 'gravitațională'], corect: 'electrică', bine: 'Bravo! Prin frecare, balonul s-a încărcat electric și atrage hârtia de la distanță.', rau: 'Magnetul atrage doar fierul, nu hârtia. Balonul frecat s-a încărcat electric: este o interacțiune electrică.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A patra este frecarea. Ea apare prin atingere, când un corp alunecă sau se rostogolește pe altul, și îl frânează. Împinge o carte pe bancă: ea se oprește repede din cauza frecării.', s: { obiecte: [{ k: 'cr', e: '📕', x: 200, y: 160, m: 90 }, { k: 'sg', w: '➜', x: 330, y: 160, m: 54, c: '#16a34a' }, et('fr', 'frecarea frânează', 312, 300, '#fecaca', 26)] } },
  { c: 'B', poza: 'arata', t: 'Frecarea depinde de suprafețe. Pe gheața netedă, sania alunecă departe. Pe asfaltul aspru, se oprește imediat. Cu cât suprafețele sunt mai aspre, cu atât frecarea e mai mare.', s: { obiecte: [{ k: 's1', e: '🛷', l: 'pe gheață: frecare mică', x: 180, y: 150, m: 100 }, { k: 's2', e: '🛷', l: 'pe asfalt: frecare mare', x: 444, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Unde alunecă sania cel mai departe?', var: ['pe gheață', 'pe asfalt', 'pe nisip'], corect: 'pe gheață', bine: 'Corect! Gheața este netedă, deci frecarea e mică și sania alunecă departe.', rau: 'Pe gheață frecarea este cea mai mică, așa că sania alunecă cel mai departe.' } },
  { c: 'B', poza: 'arata', t: 'Frecarea ne ajută: fără ea am aluneca la fiecare pas, iar frânele bicicletei n-ar opri roata. Iarna se pune nisip pe trotuarul înghețat, ca frecarea să fie mai mare.', s: { obiecte: rand([['a1', '👟', 'talpa cu model'], ['a2', '🚲', 'frânele'], ['a3', '⛄', 'nisip pe gheață']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Dar uneori ne încurcă: tocește tălpile pantofilor și anvelopele. Atunci o micșorăm. De exemplu, ungem cu ulei balamaua ușii care scârțâie.', s: { obiecte: rand([['u1', '🚪', 'balamaua scârțâie'], ['u2', '🛢️', 'o ungem cu ulei']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De ce se pune nisip pe trotuarul înghețat?', var: ['ca să nu alunecăm', 'ca să topească gheața', 'ca să fie frumos'], corect: 'ca să nu alunecăm', bine: 'Bravo! Nisipul face suprafața aspră, iar frecarea mai mare ne ține pe picioare.', rau: 'Nisipul nu topește gheața. El face suprafața aspră și mărește frecarea, ca să nu alunecăm.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Unele corpuri se atrag de la distanță, iar frecarea frânează ce alunecă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele patru interacțiuni.', s: { obiecte: [], card: { titlu: '⭐ Interacțiunile', randuri: ['Interacțiune: două corpuri acționează unul asupra celuilalt.', 'Gravitațională: Pământul atrage toate corpurile.', 'Magnetică: magnetul atrage fierul.', 'Electrică: balonul frecat atrage hârtia.', 'Frecarea: frânează corpurile care alunecă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pământul atrage corpurile, magnetul atrage fierul, balonul frecat atrage hârtia, frecarea frânează.' });
  return [
    e('De ce cade o minge scăpată din mână?', null, 'o atrage Pământul', ['o împinge aerul', 'o atrage un magnet']),
    e('Ce interacțiune are loc între un magnet și un cui?', null, 'magnetică', ['electrică', 'frecarea']),
    e('Unde este frecarea mai mare?', null, 'pe asfalt', ['pe gheață', 'pe podeaua lustruită']),
    e('Cum micșorăm frecarea la o balama care scârțâie?', null, 'o ungem cu ulei', ['punem nisip', 'o vopsim']),
    e('Un balon frecat de pulover ridică firele de păr. Interacțiunea este:', null, 'electrică', ['gravitațională', 'magnetică']),
    e('Care interacțiune are loc prin atingere?', null, 'frecarea', ['gravitațională', 'magnetică']),
  ];
}
