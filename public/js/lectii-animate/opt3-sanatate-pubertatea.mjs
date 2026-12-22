// Educație pentru sănătate (opțional), clasa a III-a: Corpul se schimbă – modificări corporale la pubertate; Cum am apărut eu pe lume? (diferențele copilărie–pubertate se pot aprofunda în clasa a IV-a). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-pubertatea', titlu: 'Corpul se schimbă: pubertatea. Cum am apărut eu pe lume?', icon: '🌱', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-pubertatea'] };
export const CAPITOLE = ['Pornim', 'Cum am apărut', 'Pubertatea', 'Am grijă de corp', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ETAPE = rand([['be', '👶', 'bebeluș'], ['co', '🧒', 'copil'], ['ad', '🧑', 'adolescent'], ['ma', '🧑‍🦱', 'adult']], 150, { m: 85 });
const NASTERE = rand([['ce', '🔬', 'o celulă mică'], ['bu', '🤰', 'crește în burtica mamei'], ['bb', '👶', 'se naște bebelușul']], 150, { m: 90 });
const TOTI = coloanaCuv([['t1', '📏 creștem repede în înălțime'], ['t2', '💦 transpirăm mai mult'], ['t3', '🔴 pot apărea coșuri pe față'], ['t4', '🌿 apare păr nou pe corp']], 70, { m: 22, bg: '#bfdbfe' }, 70);
const FETE = coloanaCuv([['f1', '👧 la fete: se rotunjesc șoldurile'], ['f2', '👧 la fete: se dezvoltă sânii'], ['f3', '👧 la fete: începe ciclul menstrual']], 90, { m: 22, bg: '#fecdd3' }, 80);
const BAIETI = coloanaCuv([['b1', '👦 la băieți: vocea devine mai groasă'], ['b2', '👦 la băieți: umerii se lățesc'], ['b3', '👦 la băieți: apare mustața']], 90, { m: 22, bg: '#bbf7d0' }, 80);
const GRIJA = rand([['du', '🚿', 'duș zilnic'], ['ha', '👕', 'haine curate'], ['so', '😴', 'somn destul'], ['in', '💬', 'întreb un adult']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre cum am apărut pe lume și despre cum se schimbă corpul nostru când creștem.', s: { obiecte: ETAPE } },
  { c: 'C', poza: 'gandeste', t: 'Sora mea mai mare a crescut foarte mult anul acesta. Și vocea vărului meu s-a schimbat. De ce se întâmplă asta?' },
  { c: 'B', poza: 'arata', t: 'Toți oamenii trec prin aceleași etape: bebeluș, copil, adolescent și adult. Corpul se schimbă la fiecare etapă. E un lucru firesc.', s: { obiecte: ETAPE } },
  { cap: 1, c: 'C', poza: 'gandeste', t: 'Dar eu cum am apărut pe lume? Am fost și eu bebeluș?' },
  { c: 'B', poza: 'arata', t: 'Da! Fiecare om începe dintr-o celulă foarte mică, formată din unirea unei celule de la mamă cu o celulă de la tată.', s: { obiecte: cu(NASTERE, 'ce', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Această celulă crește în corpul mamei, într-un loc special și ocrotit, numit uter. Acolo bebelușul primește hrană și oxigen prin cordonul ombilical. Buricul tău îți amintește de el.', s: { obiecte: cu(NASTERE, 'bu', { lumina: true }), creta: ['!uter · cordon ombilical'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Bebelușul crește în burtica mamei cam nouă luni. Apoi se naște, iar familia îl primește cu drag și are grijă de el.', s: { obiecte: cu(NASTERE, 'bb', { lumina: true }), creta: ['cam 9 luni'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Unii copii sunt adoptați. Asta înseamnă că o familie i-a primit ca pe copiii ei și îi iubește la fel de mult. Familiile sunt diferite, dar toate îi ocrotesc pe copii.', s: { obiecte: [{ k: 'fam', e: '🏠', x: 312, y: 140, m: 130 }, et('fa', 'familia are grijă de copil', 312, 290, '#bbf7d0', 26)], creta: [] } },
  { c: 'B', q: { text: 'Unde crește bebelușul înainte să se nască?', var: ['în uterul mamei', 'într-o floare', 'în cuibul berzei'], corect: 'în uterul mamei', bine: 'Corect! Bebelușul crește în uter, un loc ocrotit din corpul mamei.', rau: 'Floarea și barza apar doar în povești. Bebelușul crește în uterul mamei.' }, s: { obiecte: NASTERE } },
  { c: 'B', q: { text: 'Cam cât timp crește bebelușul în burtica mamei?', var: ['cam nouă luni', 'o săptămână', 'zece ani'], corect: 'cam nouă luni', bine: 'Bravo! Cam nouă luni crește bebelușul până se naște.', rau: 'O săptămână e prea puțin, iar zece ani e foarte mult. Bebelușul crește cam nouă luni.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ești copil. Peste câțiva ani, corpul tău va începe să se transforme din corp de copil în corp de adult. Perioada aceasta se numește pubertate.', s: { obiecte: [...cu(ETAPE, 'ad', { lumina: true })], creta: ['!pubertatea'], cretaY: 20 } },
  { c: 'B', poza: 'arata', t: 'Pubertatea începe la fiecare copil în alt moment, de obicei la sfârșitul școlii primare sau în gimnaziu. Fetele încep adesea puțin mai devreme decât băieții.', s: { obiecte: [{ k: 'cal', e: '📅', x: 312, y: 150, m: 120 }, et('mo', 'fiecare copil, în ritmul lui', 312, 290, '#bfdbfe', 26)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ce se schimbă la toți? Creștem repede în înălțime, transpirăm mai mult, pot apărea coșuri pe față și apare păr nou pe corp, de exemplu sub brațe.', s: { obiecte: TOTI } },
  { c: 'B', poza: 'arata', t: 'La fete, șoldurile se rotunjesc și se dezvoltă sânii. Mai târziu începe ciclul menstrual, un semn firesc că fata devine, încet, femeie.', s: { obiecte: FETE } },
  { c: 'B', poza: 'arata', t: 'La băieți, vocea devine mai groasă și uneori se schimbă brusc când vorbesc. Umerii se lățesc, mușchii se dezvoltă, iar mai târziu apare mustața.', s: { obiecte: BAIETI } },
  { c: 'B', q: { text: 'Ce schimbare apare la pubertate și la fete, și la băieți?', var: ['creșterea rapidă în înălțime', 'vocea mai groasă', 'ciclul menstrual'], corect: 'creșterea rapidă în înălțime', bine: 'Corect! Toți copiii cresc repede la pubertate.', rau: 'Vocea mai groasă apare la băieți, iar ciclul menstrual la fete. Creșterea rapidă apare la toți.' }, s: { obiecte: TOTI } },
  { c: 'B', poza: 'arata', t: 'Se schimbă și emoțiile. Uneori simți bucurie, apoi deodată supărare sau rușine. E normal. Vorbește despre ce simți cu un adult de încredere.', s: { obiecte: rand([['ve', '😄', 'bucurie'], ['su', '😠', 'supărare'], ['ru', '😳', 'rușine'], ['vb', '💬', 'vorbesc']], 150, { m: 85 }) } },
  { c: 'B', q: { text: 'Un prieten crește mai repede decât tine. Ce înseamnă asta?', var: ['fiecare crește în ritmul lui', 'tu nu mai crești deloc', 'el e mai bun decât tine'], corect: 'fiecare crește în ritmul lui', bine: 'Bravo! Fiecare corp are ritmul lui, și e în regulă.', rau: 'Nu e o întrecere. Fiecare copil crește în ritmul lui, mai devreme sau mai târziu.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe măsură ce creștem, avem grijă mai mult de corp: facem duș zilnic, purtăm haine și șosete curate, dormim destul și mâncăm variat.', s: { obiecte: GRIJA } },
  { c: 'B', poza: 'arata', t: 'Nu râdem niciodată de cum arată corpul altcuiva. Fiecare se schimbă altfel și fiecare merită respect. Părțile intime ale corpului sunt doar ale noastre.', s: { obiecte: [{ k: 'res', e: '🤝', x: 312, y: 140, m: 130 }, et('nr', 'nu râdem de corpul altuia', 312, 290, '#fecdd3', 26)] } },
  { c: 'B', q: { text: 'Un coleg are coșuri pe față. Ce faci?', var: ['nu râd de el, e ceva firesc', 'îi spun o poreclă', 'le spun și altora să râdă'], corect: 'nu râd de el, e ceva firesc', bine: 'Corect! Coșurile sunt firești la pubertate. Respectăm pe toată lumea.', rau: 'Poreclele rănesc. Coșurile sunt o schimbare firească, așa că nu râdem de nimeni.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: roagă un părinte să-ți arate poze cu tine când erai bebeluș. Compară-le cu o poză de acum. Ce s-a schimbat? Întreabă-l și cum era el când avea vârsta ta.', s: { obiecte: rand([['p1', '👶', 'atunci'], ['sa', '➡️', 'am crescut'], ['p2', '🧒', 'acum']], 150, { m: 95 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am văzut pozele! Eram un bebeluș micuț, iar acum am crescut mult. Mama mi-a spus că și ea a avut coșuri pe față când era adolescentă.' },
  { c: 'B', poza: 'arata', t: 'Dacă ai întrebări despre corpul tău, e bine să întrebi. Părinții, învățătorul și medicul de familie îți pot răspunde. Nicio întrebare nu e rușinoasă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: corpul se schimbă pe măsură ce creștem, iar asta e firesc.', s: { obiecte: [], card: { titlu: '⭐ Cresc și mă schimb', randuri: ['Bebelușul crește în uterul mamei cam 9 luni', 'La pubertate, corpul de copil devine corp de adult', 'Fiecare crește în ritmul lui', 'Am grijă de igienă și nu râd de nimeni', 'Pun întrebări unui adult de încredere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Corpul se schimbă la pubertate, la fiecare în ritmul lui. Întrebările le punem unui adult de încredere.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Bebelușul crește înainte de naștere...', 'în uterul mamei', ['într-o floare', 'în spital, într-o cutie'], 'Bebelușul crește în uter, în corpul mamei.'),
    e('Prin cordonul ombilical, bebelușul primește...', 'hrană și oxigen', ['jucării', 'haine'], 'Cordonul ombilical leagă bebelușul de mamă. Buricul ne amintește de el.'),
    e('Cam cât crește bebelușul în burtica mamei?', 'cam nouă luni', ['o lună', 'trei ani']),
    e('Perioada în care corpul de copil devine corp de adult este...', 'pubertatea', ['vacanța', 'bătrânețea']),
    e('La pubertate, toți copiii...', 'cresc repede în înălțime', ['se micșorează', 'nu se mai schimbă']),
    e('La băieți, la pubertate, vocea devine...', 'mai groasă', ['mai subțire', 'nu se schimbă deloc']),
    e('La fete, la pubertate, începe...', 'ciclul menstrual', ['vocea groasă', 'mustața']),
    e('Pubertatea începe...', 'la fiecare în alt moment', ['la toți în aceeași zi', 'doar la adulți']),
    e('La pubertate transpirăm mai mult, așa că...', 'facem duș zilnic', ['nu ne mai spălăm', 'purtăm aceleași șosete o săptămână'], 'Dușul zilnic și hainele curate ne ajută să ne simțim bine.'),
    e('Despre schimbările corpului, întrebăm...', 'un adult de încredere', ['pe nimeni', 'doar internetul'], 'Părinții, învățătorul sau medicul ne răspund cu drag.'),
  ];
}
