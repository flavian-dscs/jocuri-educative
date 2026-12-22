// Educație pentru sănătate (opțional), clasa a III-a: Efort fizic, efort intelectual și cum alungăm oboseala (cele două feluri de efort, semnele oboselii, modalități de diminuare a oboselii). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-oboseala', titlu: 'Efort fizic, efort intelectual și cum alungăm oboseala', icon: '🔋', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-oboseala'] };
export const CAPITOLE = ['Pornim', 'Două feluri de efort', 'Semnele oboselii', 'Alungăm oboseala', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const EFORT = [
  { k: 'fiz', e: '🏋️', l: 'efort fizic', x: 180, y: 120, m: 110 },
  { k: 'int', e: '🧠', l: 'efort intelectual', x: 444, y: 120, m: 110 },
  et('f1', 'lucrează mușchii', 180, 280, '#fecdd3'),
  et('i1', 'lucrează mintea', 444, 280, '#bfdbfe'),
];
const SEMNE = [
  et('sf', 'după efort fizic:', 160, 50, '#fecdd3', 22),
  et('sf1', '🦵 mușchi obosiți', 160, 120, '#ffffff', 20),
  et('sf2', '💦 transpirăm', 160, 180, '#ffffff', 20),
  et('sf3', '😮‍💨 respirăm repede', 160, 240, '#ffffff', 20),
  et('si', 'după efort intelectual:', 464, 50, '#bfdbfe', 22),
  et('si1', '🥱 căscăm', 464, 120, '#ffffff', 20),
  et('si2', '🤯 ne concentrăm greu', 464, 180, '#ffffff', 20),
  et('si3', '👀 ochi obosiți', 464, 240, '#ffffff', 20),
];
const ALUNGAM = coloanaCuv([['a1', '🔄 schimbăm activitatea'], ['a2', '⏸️ pauze scurte când învățăm'], ['a3', '🪟 aer curat în cameră'], ['a4', '💧 apă și mic dejun'], ['a5', '😴 somn destul']], 50, { m: 24, bg: '#bbf7d0' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Azi vorbim despre efort și despre oboseală. Și aflăm cum o alungăm.' },
  { c: 'C', poza: 'gandeste', t: 'Ieri am jucat fotbal și am obosit. Azi am învățat mult la matematică și iar am obosit. E aceeași oboseală?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ai observat foarte bine! Există două feluri de efort. Efortul fizic e munca mușchilor: alergăm, sărim, cărăm, înotăm.', s: { obiecte: cu(EFORT, ['fiz', 'f1'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Efortul intelectual e munca minții: citim, rezolvăm probleme, învățăm o poezie, scriem o compunere. Și creierul obosește când lucrează mult.', s: { obiecte: cu(EFORT, ['int', 'i1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Rezolvi probleme la matematică. Ce fel de efort faci?', var: ['efort intelectual', 'efort fizic', 'niciun efort'], corect: 'efort intelectual', bine: 'Corect! Când gândim și învățăm, lucrează mintea.', rau: 'Când rezolvăm probleme, lucrează mintea. Acesta este efortul intelectual.' }, s: { obiecte: EFORT } },
  { c: 'B', q: { text: 'Cari o sacoșă grea cu mere. Ce fel de efort faci?', var: ['efort fizic', 'efort intelectual', 'odihnă'], corect: 'efort fizic', bine: 'Bravo! Mușchii brațelor lucrează din greu.', rau: 'Când cărăm ceva greu, lucrează mușchii. Acesta este efortul fizic.' }, s: { obiecte: EFORT } },
  { c: 'B', poza: 'arata', t: 'Avem nevoie de amândouă felurile de efort. Mintea se dezvoltă când învățăm, iar corpul când ne mișcăm. Dar orice efort, dacă ține prea mult, aduce oboseală.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Corpul ne arată că e obosit. După efort fizic, mușchii sunt obosiți, transpirăm și respirăm repede. După efort intelectual, căscăm, ne concentrăm greu și ne ustură ochii.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci de asta greșesc mai des seara, la teme?' },
  { c: 'B', poza: 'arata', t: 'Când suntem obosiți, greșim mai des și ne enervăm mai ușor. Oboseala nu înseamnă că nu suntem buni. Înseamnă doar că avem nevoie de odihnă.', s: { obiecte: [{ k: 'b', e: '🪫', x: 312, y: 140, m: 140 }, et('od', 'am nevoie de odihnă', 312, 290, '#fde68a', 26)] } },
  { c: 'B', q: { text: 'Care este un semn de oboseală după mult învățat?', var: ['ne concentrăm greu', 'avem mai multă energie', 'învățăm tot mai repede'], corect: 'ne concentrăm greu', bine: 'Perfect! Atunci e momentul pentru o pauză.', rau: 'După mult învățat, mintea obosește: ne concentrăm greu, căscăm, ne ustură ochii.' }, s: { obiecte: SEMNE } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Și cum alung oboseala? Nu pot să dorm la școală!' },
  { c: 'B', poza: 'arata', t: 'Avem mai multe arme împotriva oboselii. Prima este să schimbăm activitatea. După efort intelectual, ne mișcăm puțin. După efort fizic, alegem ceva liniștit, cum ar fi cititul sau desenul.', s: { obiecte: cu(ALUNGAM, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când învățăm acasă, facem o pauză scurtă la fiecare jumătate de oră. Ne ridicăm, ne întindem, privim departe pe fereastră, ca să se odihnească ochii.', s: { obiecte: cu(ALUNGAM, 'a2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Aerisim camera, pentru că în aerul închis obosim mai repede. Bem apă și nu sărim peste micul dejun. Iar seara dormim destul, cam zece ore.', s: { obiecte: cu(ALUNGAM, ['a3', 'a4', 'a5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai alergat mult în curte. Ce activitate te odihnește acum?', var: ['citești o carte, liniștit', 'mai alergi încă o oră', 'cari ghiozdane grele'], corect: 'citești o carte, liniștit', bine: 'Bravo! După efort fizic, o activitate liniștită te odihnește.', rau: 'După alergat, mușchii au nevoie de odihnă. O activitate liniștită, cum e cititul, te ajută.' }, s: { obiecte: ALUNGAM } },
  { c: 'B', poza: 'arata', t: 'Ca să obosim mai greu când învățăm, stăm drepți pe scaun, la o masă bine luminată. Nu ne aplecăm cu ochii prea aproape de caiet.', s: { obiecte: rand([['s', '🪑', 'spatele drept'], ['l', '💡', 'lumină bună'], ['c', '📓', 'caietul nu prea aproape']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce ne ajută să nu obosim repede când citim?', var: ['lumina bună și spatele drept', 'camera întunecată', 'capul lipit de carte'], corect: 'lumina bună și spatele drept', bine: 'Corect! Așa ochii și spatele obosesc mai greu.', rau: 'În întuneric și cu capul aplecat, ochii obosesc repede. Ne ajută lumina bună și spatele drept.' } },
  { c: 'B', poza: 'arata', t: 'Ecranele nu sunt odihnă pentru minte. Jocurile pe tabletă obosesc ochii și creierul. Odihna adevărată e mișcarea în aer liber, joaca, discuția cu prietenii sau somnul.', s: { obiecte: [{ k: 't', e: '📱', x: 200, y: 150, m: 110, tai: true }, { k: 'p', e: '🌳', x: 430, y: 150, m: 110, l: 'joaca afară' }] } },
  { c: 'B', q: { text: 'Ai învățat o oră. Ce pauză alegi?', var: ['mă mișc puțin și beau apă', 'mă joc pe tabletă', 'mai învăț încă două ore fără pauză'], corect: 'mă mișc puțin și beau apă', bine: 'Corect! Mișcarea și apa limpezesc mintea.', rau: 'Tableta obosește și ea mintea și ochii. După învățat, te ajută mișcarea și un pahar cu apă.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: fă pauza de cinci minute. Ridică-te și întinde brațele spre tavan. Rotește ușor umerii. Privește pe fereastră cel mai îndepărtat lucru. Bea apă. Apoi întoarce-te la lucru.', s: { obiecte: rand([['i', '🙆', 'mă întind'], ['f', '🪟', 'privesc departe'], ['a', '💧', 'beau apă']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'După pauză, problemele mi s-au părut mai ușoare!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: alternăm efortul cu odihna și alungăm oboseala!', s: { obiecte: [], card: { titlu: '⭐ Alungăm oboseala', randuri: ['Efort fizic – lucrează mușchii', 'Efort intelectual – lucrează mintea', 'Schimbăm activitatea și facem pauze', 'Aer curat, apă, mic dejun, somn destul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Alternăm efortul fizic cu cel intelectual, facem pauze, dormim destul și aerisim camera.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('⚽ Când joci fotbal faci efort...', 'fizic', ['intelectual', 'deloc']),
    e('📖 Când înveți o poezie faci efort...', 'intelectual', ['fizic', 'deloc']),
    e('Un semn de oboseală este...', 'căscatul des', ['poftă mare de lucru', 'concentrare ușoară']),
    e('După efort intelectual ne odihnim...', 'mișcându-ne puțin', ['învățând mai mult', 'stând la ecran']),
    e('După efort fizic ne odihnim...', 'cu o activitate liniștită', ['alergând mai mult', 'cărând greutăți']),
    e('Când învățăm, facem o pauză...', 'la fiecare jumătate de oră', ['la fiecare cinci ore', 'niciodată']),
    e('🪟 Aerul din cameră îl...', 'împrospătăm des', ['ținem închis toată ziua', 'parfumăm puternic'], 'În aerul închis obosim mai repede. Aerisim camera.'),
    e('📱 Jocul pe tabletă...', 'obosește ochii și mintea', ['este cea mai bună odihnă', 'înlocuiește somnul']),
    e('😴 Cea mai bună odihnă este...', 'somnul', ['jocul pe telefon', 'temele']),
    e('Oboseala ne arată că...', 'avem nevoie de odihnă', ['nu suntem buni', 'trebuie să lucrăm mai mult'], 'Oboseala nu e o rușine. Este semnul că avem nevoie de odihnă.'),
  ];
}
