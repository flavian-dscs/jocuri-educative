// Opțional „Comunicare relațională”, clasa a III-a: Emoțiile secundare – expunere scrisă/verbală;
// exerciții de auto-dezvăluire (cu cine, cât și cum împărtășesc ce simt). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-comunicare-emotiile-secundare', titlu: 'Emoțiile secundare: le spun și le scriu', icon: '📝', clasa: 3, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-comunicare-relationala-emotiile-secundare'] };
export const CAPITOLE = ['Pornim', 'Emoții secundare', 'Le spun', 'Le scriu și mă dezvălui', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SECUNDARE = [
  et('mandrie', '🦚 mândria', 110, 90, '#fde68a', 22),
  et('rusine', '🙈 rușinea', 312, 90, '#fecdd3', 22),
  et('vina', '😔 vinovăția', 514, 90, '#e9d5ff', 22),
  et('gelozie', '😒 gelozia', 110, 190, '#bbf7d0', 22),
  et('dezam', '😞 dezamăgirea', 312, 190, '#bfdbfe', 22),
  et('recun', '🙏 recunoștința', 514, 190, '#fde68a', 22),
  et('nerab', '⏳ nerăbdarea', 210, 290, '#fecdd3', 22),
  et('singur', '🌧️ singurătatea', 414, 290, '#bfdbfe', 22),
];
const FORMULA = coloanaCuv([['f1', 'Când ... (ce s-a întâmplat)'], ['f2', 'mă simt ... (emoția)'], ['f3', 'pentru că ... (de ce)']], 90, { m: 26, bg: '#bfdbfe' }, 80);
const DEZV = coloanaCuv([['d1', '🙋 Eu aleg ce spun și cui'], ['d2', '🤝 Spun unei persoane de încredere'], ['d3', '🤐 Păstrez cu grijă ce mi se spune'], ['d4', '🛟 Dacă cineva e în pericol, anunț un adult']], 70, { m: 22, bg: '#bbf7d0' }, 72);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Data trecută am cunoscut cele cinci emoții primare. Azi descoperim familia lor mai mare: emoțiile secundare.', s: { obiecte: rand([['p1', '😊'], ['p2', '😢'], ['p3', '😨'], ['p4', '😠'], ['p5', '🤢']], 150, { m: 76 }) } },
  { c: 'C', poza: 'gandeste', t: 'Mai sunt și alte emoții? Eu credeam că sunt doar cinci.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunt multe! Emoțiile secundare apar pe măsură ce creștem și învățăm să trăim cu ceilalți. Ele au de-a face cu ce gândim despre noi și despre cei din jur.', s: { obiecte: SECUNDARE } },
  { c: 'B', poza: 'arata', t: 'Uneori par un amestec. Dezamăgirea seamănă cu o tristețe care apare când nu se întâmplă ce așteptam. Mândria seamănă cu o bucurie pentru ceva ce am reușit prin efort.', s: { obiecte: cu(SECUNDARE, ['dezam', 'mandrie'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Rușinea apare când simțim că ne privesc ceilalți și ne judecă. Vinovăția apare când credem că am greșit față de cineva și am vrea să reparăm.', s: { obiecte: cu(SECUNDARE, ['rusine', 'vina'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Gelozia apare când ne temem că pierdem atenția sau prietenia cuiva drag. Recunoștința este bucuria de a primi ceva bun și de a mulțumi.', s: { obiecte: cu(SECUNDARE, ['gelozie', 'recun'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai exersat mult și ai învățat să mergi pe bicicletă. Ce emoție secundară simți?', var: ['mândrie', 'rușine', 'gelozie'], corect: 'mândrie', bine: 'Corect! Mândria este bucuria pentru ce ai reușit prin efort.', rau: 'Bucuria pentru ceva reușit prin efort se numește mândrie.' }, s: { obiecte: SECUNDARE } },
  { c: 'B', q: { text: 'Ai așteptat toată săptămâna excursia, dar s-a amânat. Ce simți?', var: ['dezamăgire', 'recunoștință', 'mândrie'], corect: 'dezamăgire', bine: 'Bravo! Când nu se întâmplă ce așteptam, simțim dezamăgire.', rau: 'Dezamăgirea apare când nu se întâmplă ce așteptam.' }, s: { obiecte: SECUNDARE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Emoțiile secundare sunt mai greu de recunoscut. De aceea ne ajută să le spunem în cuvinte. Iată o formulă simplă.', s: { obiecte: FORMULA } },
  { c: 'B', poza: 'arata', t: 'De exemplu, un copil poate spune: Când prietenul meu s-a jucat toată pauza cu alt coleg, m-am simțit gelos, pentru că mi-a fost teamă că nu mai vrea să fie prietenul meu.', s: { obiecte: cu(FORMULA, ['f1', 'f2', 'f3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Gelozia mi se pare o emoție urâtă. Nu-mi place să recunosc că o simt.' },
  { c: 'B', poza: 'arata', t: 'Și gelozia, și rușinea sunt emoții omenești. Le simt și copiii, și adulții. Când le spunem în cuvinte, devin mai ușoare și putem cere ce avem nevoie.' },
  { c: 'B', q: { text: 'Care propoziție folosește formula emoțiilor?', var: ['Când ai râs de desenul meu, m-am simțit rușinat, pentru că mă străduisem.', 'Ești cel mai rău!', 'Nu am nimic.'], corect: 'Când ai râs de desenul meu, m-am simțit rușinat, pentru că mă străduisem.', bine: 'Perfect! Ai spus ce s-a întâmplat, ce ai simțit și de ce.', rau: 'Formula are trei părți: când..., mă simt..., pentru că... Doar prima propoziție le are pe toate.' }, s: { obiecte: FORMULA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Emoțiile se pot și scrie. Un jurnal al emoțiilor este un caiet în care scrii, seara, ce ai simțit în ziua aceea și de ce.', s: { obiecte: [{ k: 'jurnal', e: '📔', x: 312, y: 130, m: 120 }, et('j1', 'Azi m-am simțit... pentru că...', 312, 280, '#ffffff', 24)] } },
  { c: 'B', poza: 'arata', t: 'Când scrii, gândurile se liniștesc și se pun în ordine. Jurnalul este al tău. Îl citește doar cine vrei tu.' },
  { c: 'B', poza: 'arata', t: 'A spune altcuiva ceva despre tine, ce simți, ce îți place sau de ce te temi, se numește auto-dezvăluire. E un semn de încredere.', s: { obiecte: [{ k: 'cheie', e: '🗝️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Auto-dezvăluirea are câteva reguli. Tu alegi ce spui și cui. Spui unei persoane de încredere. Nimeni nu are voie să te forțeze.', s: { obiecte: cu(DEZV, ['d1', 'd2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Iar când un prieten îți spune ceva despre el, păstrezi cu grijă: nu râzi și nu povestești mai departe. Doar dacă cineva îi face rău, anunți un adult de încredere. Asta nu e trădare, e ajutor.', s: { obiecte: cu(DEZV, ['d3', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Un prieten îți spune că îi e frică de întuneric. Ce faci?', var: ['păstrez cu grijă și îl înțeleg', 'le spun tuturor', 'râd de el'], corect: 'păstrez cu grijă și îl înțeleg', bine: 'Minunat! Ai primit cu grijă ce ți-a dezvăluit. Așa crește încrederea.', rau: 'Ce ne dezvăluie un prieten păstrăm cu grijă. Nu râdem și nu povestim mai departe.' }, s: { obiecte: DEZV } },
  { c: 'B', q: { text: 'Cine hotărăște ce spui despre tine?', var: ['eu', 'colegii', 'oricine mă întreabă'], corect: 'eu', bine: 'Corect! Tu alegi ce spui, cui și când.', rau: 'La auto-dezvăluire, tu alegi ce spui și cui. Nimeni nu te poate forța.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: începe un jurnal al emoțiilor. Timp de o săptămână, scrie în fiecare seară un rând: Azi m-am simțit... pentru că... Încearcă să folosești și emoții secundare.', s: { obiecte: SECUNDARE } },
  { c: 'C', poza: 'bucuros', t: 'Eu scriu azi: m-am simțit recunoscător, pentru că bunica mi-a cusut nasturele.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: emoțiile pe care le numim devin mai ușor de purtat.', s: { obiecte: [], card: { titlu: '⭐ Emoțiile secundare', randuri: ['🦚 Mândrie, rușine, vinovăție, gelozie, dezamăgire...', '💬 Când..., mă simt..., pentru că...', '📔 Le pot scrie în jurnalul emoțiilor', '🗝️ Aleg ce spun, cui. Păstrez ce mi se spune'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Emoțiile secundare: mândrie, rușine, vinovăție, gelozie, dezamăgire. Le spunem: când..., mă simt..., pentru că...' });
  return [
    e('Care este o emoție secundară?', 'mândria', ['bucuria', 'frica']),
    e('Bucuria pentru ceva reușit prin efort este...', 'mândria', ['gelozia', 'rușinea']),
    e('Teama că pierzi prietenia cuiva poate aduce...', 'gelozie', ['recunoștință', 'mândrie']),
    e('Când nu se întâmplă ce așteptai, simți...', 'dezamăgire', ['mândrie', 'recunoștință']),
    e('Bucuria de a primi ceva bun și de a mulțumi este...', 'recunoștința', ['vinovăția', 'rușinea']),
    e('Completează: „Când ai plecat, ..., pentru că voiam să ne jucăm.”', 'm-am simțit trist', ['ești rău', 'nu-mi pasă'], 'Completează propoziția: Când ai plecat... pentru că voiam să ne jucăm.'),
    e('Un jurnal al emoțiilor îl citește...', 'doar cine vreau eu', ['toată clasa', 'oricine']),
    e('A spune cuiva ce simți se numește...', 'auto-dezvăluire', ['ceartă', 'pârâre']),
    e('Ce faci cu ce ți-a dezvăluit un prieten?', 'păstrez cu grijă', ['povestesc tuturor', 'râd']),
  ];
}
