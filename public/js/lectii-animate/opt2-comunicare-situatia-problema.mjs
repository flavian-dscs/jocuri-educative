// Opțional „Comunicare relațională”, clasa a II-a: Monitorizarea comportamentelor mele și ale interlocutorului;
// situațiile-problemă și poziționarea în raport cu ele („Tu ce ai fi spus? Cum ai fi putut spune altfel?”). Profesor: Inimi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-comunicare-situatia-problema', titlu: 'Situația-problemă: tu ce ai fi spus?', icon: '🤔', clasa: 2, materie: 'comunicare-relationala', mascota: 'inimi', catalog: null, joc: '/games/quiz-arena/', programa: ['2-comunicare-relationala-situatia-problema'] };
export const CAPITOLE = ['Pornim', 'Observ', 'Prima situație', 'Altfel', 'Regula'];

const PASII = coloanaCuv([['p1', '👀 Observ ce s-a întâmplat'], ['p2', '💓 Observ ce simt eu și celălalt'], ['p3', '🗣️ Aleg cuvinte bune']], 100, {}, 85);
const sit = (k, e, w) => [{ k, e, x: 312, y: 110, m: 110 }, { k: k + 'w', w, box: true, m: 24, x: 312, y: 270 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Inimi. Azi ne jucăm de-a detectivii. Căutăm situații-problemă și ne întrebăm: tu ce ai fi spus?', s: { obiecte: [{ k: 'det', e: '🕵️', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce este o situație-problemă?' },
  { c: 'B', poza: 'arata', t: 'Este o întâmplare în care cineva se supără, se ceartă sau se simte rău. O putem rezolva cu vorbe potrivite.', s: { obiecte: rand([['sup', '😠'], ['trist', '😢'], ['impac', '🤝']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un detectiv bun observă. Observă ce s-a întâmplat, ce simte el și ce simte celălalt. Apoi alege cuvintele.', s: { obiecte: PASII } },
  { c: 'B', poza: 'arata', t: 'Mă uit la mine: ce fac, ce spun, cum îmi este vocea? Mă uit și la celălalt: cum îi este fața, cum îi este vocea?', s: { obiecte: cu(PASII, ['p1', 'p2'], { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul tău are lacrimi în ochi după ce i-ai spus ceva. Ce observi?', var: ['că s-a întristat', 'că se bucură', 'nimic important'], corect: 'că s-a întristat', bine: 'Corect! Ai observat fața lui. Acum poți repara: îi ceri iertare.', rau: 'Lacrimile arată tristețe. Când observăm asta, putem repara cu o vorbă bună.' }, s: { obiecte: [{ k: 'trist', e: '😢', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima situație. În pauză, Ana vrea să se joace cu voi. Un copil îi spune: nu te primim, tu nu știi să joci!', s: { obiecte: sit('s1', '🧒', '❌ Nu te primim, tu nu știi!') } },
  { c: 'B', poza: 'arata', t: 'Ana se întristează și pleacă. Tu ce ai fi spus în locul acelui copil?', s: { obiecte: [{ k: 'ana', e: '😢', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Aș fi spus: hai, vino cu noi! Te învățăm noi regulile.' },
  { c: 'B', q: { text: 'Ana vrea să se joace cu voi. Ce spui?', var: ['Vino! Te învățăm regulile.', 'Nu te primim!', 'Pleacă, ești prea mică!'], corect: 'Vino! Te învățăm regulile.', bine: 'Minunat! Ana se simte primită, iar jocul devine mai frumos.', rau: 'Când respingem pe cineva, îl întristăm. Mai bine îl invităm: vino, te învățăm regulile.' }, s: { obiecte: sit('s1', '🤝', '✅ Vino! Te învățăm.') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'A doua situație. Un copil îi spune altuia: ce desen urât! Cum ar fi putut spune altfel?', s: { obiecte: sit('s2', '🎨', '❌ Ce desen urât!') } },
  { c: 'B', poza: 'arata', t: 'Se putea spune: îmi plac culorile. Aș mai adăuga un soare. Așa celălalt primește o idee, nu o jignire.', s: { obiecte: sit('s2', '🎨', '✅ Îmi plac culorile! Aș pune un soare.') } },
  { c: 'B', q: { text: 'Cum spui altfel „Ce lent scrii!”?', rostit: 'Cum spui altfel: Ce lent scrii?', var: ['Te aștept, scrie liniștit.', 'Ești cel mai lent!', 'Nu mai aștept nimic!'], corect: 'Te aștept, scrie liniștit.', bine: 'Bravo! Așa celălalt se simte ajutat.', rau: 'Putem spune același lucru fără să rănim: te aștept, scrie liniștit.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A treia situație. Fratele mai mic ți-a mâzgălit caietul. Te înfurii. Ce faci?', s: { obiecte: sit('s3', '📓', '😠 Caietul e mâzgălit!') } },
  { c: 'C', poza: 'gandeste', t: 'Întâi respir. Apoi îi spun: nu-mi place că mi-ai mâzgălit caietul. Data viitoare, cere-mi o foaie și desenăm împreună.' },
  { c: 'B', q: { text: 'Ce faci întâi când te înfurii?', var: ['respir și mă liniștesc', 'țip', 'arunc caietul'], corect: 'respir și mă liniștesc', bine: 'Perfect! Mai întâi te liniștești, apoi alegi cuvintele.', rau: 'Când suntem furioși, întâi respirăm. Abia apoi vorbim.' }, s: { obiecte: [{ k: 'resp', e: '🌬️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă, seara: gândește-te la o întâmplare din ziua ta. Ce ai spus atunci? Cum ai fi putut spune altfel? Poți povesti cuiva din familie.', s: { obiecte: [{ k: 'luna', e: '🌙', x: 200, y: 150, m: 100 }, { k: 'gand', e: '💭', x: 424, y: 150, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare voi fi un detectiv al cuvintelor bune!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte pașii detectivului de cuvinte bune!', s: { obiecte: [], card: { titlu: '⭐ Situația-problemă', randuri: ['👀 Observ ce fac eu și celălalt', '🤔 Mă întreb: tu ce ai fi spus?', '🗣️ Spun altfel: calm și prietenos'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Observ ce fac eu și ce simte celălalt. Respir, apoi aleg cuvinte calme și prietenoase.' });
  return [
    e('O situație-problemă este o întâmplare în care...', 'cineva se supără', ['toți râd', 'plouă']),
    e('Un detectiv al cuvintelor bune, mai întâi...', 'observă', ['strigă', 'fuge']),
    e('Cineva vrea să se joace cu voi. Spui...', 'Vino cu noi!', ['Pleacă!', 'Nu te primim!']),
    e('În loc de „Ce desen urât!” spui...', 'Îmi plac culorile!', ['E cel mai urât!', 'Aruncă-l!'], 'În loc de Ce desen urât, spui...'),
    e('Când simți furie, întâi...', 'respiri', ['țipi', 'lovești']),
    e('Colegul plânge după ce i-ai vorbit. Ce faci?', 'îi cer iertare', ['râd', 'plec']),
    e('Ce ne arată, fără cuvinte, că celălalt s-a supărat?', 'fața lui', ['banca', 'tabla']),
    e('Seara mă pot întreba: cum aș fi putut spune...', 'altfel', ['mai urât', 'mai tare']),
    e('Fratele ți-a mâzgălit caietul. Spui...', 'Nu-mi place, cere-mi o foaie.', ['Pleacă de aici!', 'Ești rău!']),
  ];
}
