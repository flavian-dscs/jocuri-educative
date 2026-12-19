// Educație fizică, clasa a III-a: Ne ajutăm: sprijinul și asigurarea colegului, exercițiile în perechi (semnalul de oprire, forța potrivită, sfatul bun) și jocurile de cooperare în care reușim doar împreună. Profesor: Iepu.
import { rand, randCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-ajutor-coleg', titlu: 'Ne ajutăm: sprijin și cooperare la exerciții', icon: '🤝', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-ajutor-cooperare'] };
export const CAPITOLE = ['Pornim', 'Sprijin și asigurare', 'În perechi', 'Toată echipa', 'Regula'];

const FELURI = randCuv([['sp', 'sprijin'], ['as', 'asigurare']], 150);
const PERECHI = rand([['abd', '🧘', 'abdomene'], ['ogl', '🪞', 'oglinda'], ['pase', '🏐', 'pase în doi']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că ajutăm un coleg doar când ne cere profesorul și că nu-l împingem niciodată. Azi învățăm două feluri de ajutor, exerciții în perechi și jocuri în care reușim doar dacă cooperăm.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sprijinul înseamnă că ținem colegul ușor, de exemplu de mână, când merge pe bancă. Asigurarea înseamnă că stăm lângă el, cu mâinile pregătite, dar nu-l atingem decât dacă se dezechilibrează.', s: { obiecte: FELURI } },
  { c: 'B', poza: 'arata', t: 'Asigurarea se face din lateral, aproape de coleg, cu privirea la el, nu la alții. Dacă se clatină, îl prindem ușor de braț sau de mijloc, până își recapătă echilibrul.', s: { obiecte: cu(FELURI, 'as', { lumina: true }) } },
  { c: 'B', q: { text: 'Stai lângă colegul de pe bancă, cu mâinile pregătite, fără să-l atingi. Ce faci?', var: ['asigurare', 'sprijin', 'împingere'], corect: 'asigurare', bine: 'Corect! Asiguri colegul: intervii doar dacă se clatină.', rau: 'Când stai aproape, cu mâinile pregătite, fără să-l atingi, faci asigurare.' } },
  { c: 'C', poza: 'gandeste', t: 'Pot să ajut și la rostogolire?' },
  { c: 'B', poza: 'arata', t: 'La elementele grele, ca rostogolirile și lumânarea, ajută doar profesorul. Noi ținem saltelele lipite una de alta și așteptăm la rând, în liniște, ca să nu-i distragem atenția colegului.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Multe exerciții se fac în perechi. La abdomene, îi țin colegului gleznele lipite de podea. La oglinda, unul face mișcări lente, iar celălalt le copiază, ca în oglindă. Apoi schimbăm rolurile.', s: { obiecte: PERECHI } },
  { c: 'B', poza: 'arata', t: 'În perechi stabilim un semnal: când unul spune stop, celălalt se oprește imediat. Ne potrivim forța după colegul nostru, nu după noi.', s: { obiecte: [], creta: ['STOP = mă opresc imediat'], cretaY: 200 } },
  { c: 'B', q: { text: 'Colegul de pereche spune stop. Ce faci?', var: ['mă opresc imediat', 'mai fac puțin', 'râd'], corect: 'mă opresc imediat', bine: 'Corect! Stop înseamnă stop, de fiecare dată.', rau: 'Ne oprim imediat. Colegul poate simți durere sau oboseală.' } },
  { c: 'B', poza: 'arata', t: 'Ajutăm și cu vorba. Când colegul greșește, îi spunem întâi ce i-a ieșit bine, apoi un singur sfat. De exemplu: Brațele erau foarte drepte! Încearcă să privești înainte.', s: { creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Un lucru bun și un sfat. Așa colegul nu se supără și învață!' },
  { c: 'B', q: { text: 'Cum îi dăm un sfat colegului?', var: ['lucru bun, apoi sfat', 'doar greșelile', 'râdem de el'], corect: 'lucru bun, apoi sfat', bine: 'Bravo! Întâi ce a reușit, apoi un singur sfat.', rau: 'Spunem întâi ce i-a ieșit bine, apoi un singur sfat, cu blândețe.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Există jocuri în care câștigăm doar împreună. De exemplu, echipa stă în cerc, ținându-se de mâini, și trece un cerc de gimnastică de la un copil la altul, fără să-și dea drumul la mâini.', s: { obiecte: [{ k: 'cerc', e: '⭕', x: 312, y: 150, m: 120, l: 'cercul trece din mână în mână' }] } },
  { c: 'B', poza: 'arata', t: 'Sau numărăm câte pase reușește echipa fără ca mingea să cadă. Fiecare pasă trebuie să fie ușor de prins: nu aruncăm tare, ci spre mâinile colegului.', s: { obiecte: [{ k: 'cerc', e: '🏐', x: 312, y: 150, m: 120, l: 'câte pase reușim?' }] } },
  { c: 'B', q: { text: 'Echipa numără pasele fără ca mingea să cadă. Cum pasăm?', var: ['ușor, spre mâinile lui', 'cât mai tare', 'pe deasupra lui'], corect: 'ușor, spre mâinile lui', bine: 'Corect! O pasă ușor de prins ajută toată echipa.', rau: 'Pasăm ușor, spre mâinile colegului, ca să poată prinde mingea.' } },
  { c: 'B', poza: 'arata', t: 'În jocurile de cooperare ne uităm la toți: îl așteptăm pe cel care merge mai încet și îl chemăm în joc pe colegul nou sau pe cel care stă deoparte.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: sprijinim când ne cere profesorul, asigurăm din lateral, în perechi ne oprim la stop și ne potrivim forța, iar în echipă reușim doar împreună.', s: { obiecte: [], card: { titlu: '⭐ Ne ajutăm', randuri: ['Sprijin: țin ușor colegul', 'Asigurare: stau aproape, mâinile pregătite', 'Stop înseamnă stop', 'Un lucru bun, apoi un sfat', 'Reușim împreună, cu toți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Sprijinul înseamnă să țin ușor colegul, asigurarea să stau aproape, cu mâinile pregătite. La elementele grele ajută profesorul. În perechi ne oprim la stop, iar sfatul începe cu ce a reușit colegul.' });
  return [
    e('Stau lângă coleg, cu mâinile pregătite, fără să-l ating. Este...', null, 'asigurarea', ['sprijinul', 'împingerea']),
    e('Îl țin ușor de mână pe colegul de pe bancă. Este...', null, 'sprijinul', ['asigurarea', 'tracțiunea']),
    e('🪞 Colegul copiază mișcările mele. Jocul se numește...', 'Cum se numește jocul în care colegul copiază mișcările mele?', 'oglinda', ['ștafeta', 'ricoșeul']),
    e('Colegul spune stop. Eu...', null, 'mă opresc imediat', ['continui', 'grăbesc']),
    e('La rostogoliri, ajutorul îl dă...', null, 'profesorul', ['colegul de bancă', 'oricine']),
    e('Când dăm un sfat, spunem întâi...', null, 'ce a reușit', ['ce a greșit', 'nimic']),
  ];
}
