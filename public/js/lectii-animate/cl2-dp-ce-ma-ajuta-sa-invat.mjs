// Dezvoltare personală, clasa a II-a: Ce mă ajută când învăț (loc liniștit, masă ordonată, pauze, întrebări)
// și ce mă încurcă (telefonul și televizorul pornite, gălăgia, oboseala, foamea). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-dp-ce-ma-ajuta-sa-invat', titlu: 'Ce mă ajută și ce mă încurcă când învăț', icon: '📚', clasa: 2, materie: 'dezvoltare', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-dezvoltare-ce-ma-ajuta-sa-invat'] };
export const CAPITOLE = ['Pornim', 'Ce mă ajută', 'Ce mă încurcă', 'Când nu înțeleg', 'Regula'];

const HOTI = rand([['tel', '📱', 'telefonul'], ['tv', '📺', 'televizorul'], ['zgomot', '🔊', 'gălăgia'], ['jucarii', '🧸', 'masa plină']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi aflăm ce ne ajută să învățăm ușor și ce ne încurcă.', s: { obiecte: [{ k: 'carte', e: '📚', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ieri am lucrat o oră la tema de matematică și tot n-am terminat. Televizorul era pornit lângă mine.', s: { obiecte: [{ k: 'tv', e: '📺', x: 312, y: 160, m: 140 }] } },
  { c: 'B', poza: 'gandeste', t: 'Aha! Cred că am găsit un hoț de atenție! Hai să-l prindem împreună.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce ne ajută. Un loc liniștit, cu lumină bună, și o masă pe care stă doar ce ne trebuie: caietul, manualul, penarul.', s: { obiecte: rand([['masa', '🪑', 'loc liniștit'], ['lumina', '💡', 'lumină bună'], ['caiet', '📓', 'doar ce trebuie']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ne ajută și pauzele. După cam douăzeci de minute de lucru, ne ridicăm, bem apă și ne întindem puțin. Apoi ne întoarcem cu mintea limpede.', s: { obiecte: [{ k: 'lucru', w: '20 min lucru', box: true, m: 26, bg: '#bbf7d0', x: 170, y: 160 }, { k: 's1', w: '→', m: 50, x: 312, y: 160 }, { k: 'pauza', w: '5 min pauză', box: true, m: 26, bg: '#fde68a', x: 454, y: 160 }, { k: 'apa', e: '💧', x: 454, y: 270, m: 70 }] } },
  { c: 'B', q: { text: 'Unde înveți cel mai ușor?', var: ['într-un loc liniștit', 'lângă televizor', 'în gălăgie'], corect: 'într-un loc liniștit', bine: 'Corect! În liniște, mintea stă la lecție.', rau: 'Învățăm cel mai ușor într-un loc liniștit, cu lumină bună.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum hoții de atenție: telefonul sau tableta care sună, televizorul pornit, gălăgia și masa plină de jucării.', s: { obiecte: HOTI } },
  { c: 'B', poza: 'arata', t: 'Ne mai încurcă oboseala și foamea. Cu mintea obosită citești același rând de trei ori. De aceea dormim bine și mâncăm ceva sănătos înainte de temă.', s: { obiecte: rand([['somn', '🥱', 'oboseala'], ['foame', '🍽️', 'foamea']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Care lucru te încurcă la teme?', var: ['televizorul pornit', 'lumina bună', 'o pauză scurtă'], corect: 'televizorul pornit', bine: 'Bravo! Televizorul pornit fură atenția.', rau: 'Televizorul pornit ne încurcă. Lumina bună și pauzele scurte ne ajută.' } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare închid televizorul și las telefonul în altă cameră!', s: { obiecte: cu(HOTI, ['tel', 'tv'], { tai: true }) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Dar dacă tot nu înțeleg exercițiul, chiar și în liniște?' },
  { c: 'B', poza: 'arata', t: 'Atunci pui întrebări! Să întrebi nu e o rușine, e semn că vrei să înțelegi. Poți întreba doamna învățătoare, părinții sau un coleg.', s: { obiecte: [{ k: 'intreb', e: '🙋', l: 'întreb', x: 312, y: 160, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Mai am câteva trucuri. Citește cerința de două ori, subliniază ce e important și explică-i cuiva ce ai învățat. Dacă poți explica, înseamnă că ai înțeles.', s: { obiecte: coloanaCuv([['t1', 'Citesc cerința de două ori.'], ['t2', 'Subliniez ce e important.'], ['t3', 'Explic cuiva ce am învățat.']], 120, {}, 80) } },
  { c: 'B', q: { text: 'Nu înțelegi o cerință. Ce faci?', var: ['pun o întrebare', 'renunț', 'copiez de la coleg'], corect: 'pun o întrebare', bine: 'Foarte bine! Întrebările deschid drumul spre înțelegere.', rau: 'Când nu înțelegem, întrebăm: doamna învățătoare, părinții sau un coleg.' } },
  { c: 'B', q: { text: 'Ai lucrat douăzeci de minute fără oprire. Ce faci acum?', var: ['iau o pauză scurtă', 'încep un film', 'mă culc pe caiet'], corect: 'iau o pauză scurtă', bine: 'Exact! O pauză scurtă îți dă putere să continui.', rau: 'După douăzeci de minute, o pauză scurtă: bem apă, ne mișcăm puțin și revenim.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce te ajută să înveți și ține hoții de atenție departe.', s: { obiecte: [], card: { titlu: '⭐ Ce mă ajută să învăț', randuri: ['Loc liniștit, masă ordonată, lumină bună.', 'Pauze scurte, somn bun și întrebări.', 'Telefonul și televizorul, închise.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne ajută liniștea, ordinea, pauzele și întrebările. Ne încurcă ecranele pornite, gălăgia și oboseala.' });
  return [
    e('Ce te ajută să înveți?', null, 'un loc liniștit', ['televizorul pornit', 'telefonul pe masă']),
    e('📱 Telefonul care sună în timpul temei...', 'Telefonul care sună în timpul temei...', 'mă încurcă', ['mă ajută', 'nu contează']),
    e('Ce faci după douăzeci de minute de lucru?', null, 'o pauză scurtă', ['o pauză lungă', 'mă opresc de tot']),
    e('Ce pui pe masa de lucru?', null, 'doar ce îmi trebuie', ['toate jucăriile', 'farfuria cu supă']),
    e('Nu înțelegi exercițiul. Ce faci?', null, 'pun întrebări', ['renunț', 'plâng în tăcere']),
    e('Ce te încurcă să înveți?', null, 'oboseala', ['somnul bun', 'lumina bună']),
  ];
}
