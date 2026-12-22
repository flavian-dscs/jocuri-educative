// Opțional „Design Thinking – Eu fac schimbarea!”, clasa a III-a: Acționează: planul de acțiune și rolurile în proiect.
// Planul de acțiune colectivă (activități, resurse, responsabil, timp); proiecte care creează valoare socială;
// rolurile în echipă și asumarea lor. Exemplu: colțul de lectură pentru clasa întâi. Profesor: Bufi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-design-planul-de-actiune', titlu: 'Acționează: planul de acțiune și rolurile în proiect', icon: '🗓️', clasa: 3, materie: 'design-thinking', mascota: 'bufi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-design-thinking-planul-de-actiune'] };
export const CAPITOLE = ['Pornim', 'Valoare pentru alții', 'Planul de acțiune', 'Rolurile', 'Ne ținem de plan', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const PATRU = rand([['ce', '📋', 'CE facem?'], ['cuce', '📦', 'CU CE?'], ['cine', '🙋', 'CINE?'], ['cand', '🗓️', 'CÂND?']], 150, { m: 84 });
const PLAN = [
  et('cap', 'CE · CU CE · CINE · CÂND', 312, 40, '#fde68a', 22),
  ...coloanaCuv([
    ['r1', '📚 strângem cărți · cutie, afiș · Ana · săpt. 1'],
    ['r2', '🩹 reparăm cărțile · bandă, lipici · Radu · săpt. 2'],
    ['r3', '🗄️ aranjăm raftul · etichete · Ioana, Dan · săpt. 3'],
    ['r4', '📖 citim cu cei mici · cărțile · toată clasa · săpt. 4'],
  ], 110, { m: 18, bg: '#ffffff' }, 65),
];
const ROLURI = coloanaCuv([['coord', '🧭 coordonatorul: ține echipa unită'], ['secr', '📝 secretarul: notează ce hotărâm'], ['mat', '📦 responsabilul cu materialele'], ['timp', '⏰ păzitorul timpului'], ['rep', '📣 reporterul: povestește altora']], 50, { m: 20, bg: '#bfdbfe' }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bufi, bufnița care știe multe. Am ales o idee bună. Acum vine pasul trei: Acționează. Dar înainte să ne apucăm de treabă, facem un plan.', s: { obiecte: [{ k: 'unelte', e: '🛠️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Un plan? Eu aș începe direct! E mai repede.' },
  { c: 'B', poza: 'arata', t: 'Fără plan, toți fac același lucru, iar altele rămân nefăcute. Planul este ca o hartă: arată fiecăruia ce are de făcut și când.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Proiectul nostru de azi: clasa a treia a observat că cei mici din clasa întâi nu au cărți în clasă. Ideea aleasă: un colț de lectură pentru ei.', s: { obiecte: [{ k: 'carti', e: '📚', x: 200, y: 140, m: 120 }, { k: 'mici', e: '🧒', x: 430, y: 140, m: 110 }, et('idee', 'colț de lectură pentru clasa întâi', 312, 300, '#fde68a', 24)] } },
  { c: 'B', poza: 'arata', t: 'Un astfel de proiect creează valoare socială. Adică nu ne ajută doar pe noi, ci aduce ceva bun și pentru alții: colegi, familii, comunitate.', s: { obiecte: [{ k: 'inima', e: '💗', x: 312, y: 130, m: 130 }, et('val', 'valoare socială = ceva bun pentru alții', 312, 290, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Care proiect creează valoare socială?', var: ['un colț de lectură pentru cei mici', 'o jucărie nouă doar pentru mine', 'un joc pe care îl știu doar eu'], corect: 'un colț de lectură pentru cei mici', bine: 'Corect! Colțul de lectură aduce ceva bun și pentru alții.', rau: 'Valoarea socială înseamnă ceva bun pentru alții. Colțul de lectură îi ajută pe cei mici.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Un plan de acțiune răspunde la patru întrebări. Ce facem? Adică activitățile. Cu ce? Adică resursele. Cine? Adică responsabilul. Și când? Adică timpul.', s: { obiecte: PATRU } },
  { c: 'B', poza: 'arata', t: 'Uite planul clasei. În prima săptămână, Ana strânge cărți citite, cu o cutie și un afiș. În a doua, Radu repară cărțile. În a treia, Ioana și Dan aranjează raftul. În a patra, toată clasa citește cu cei mici.', s: { obiecte: PLAN } },
  { c: 'C', poza: 'gandeste', t: 'De unde vin cărțile? Le luăm de acasă?' },
  { c: 'B', poza: 'arata', t: 'Doar cărți pe care le-am citit deja și doar cu acordul părinților. Resursele sunt tot ce ne trebuie: lucruri, oameni, timp. Le scriem în plan, ca să nu ne lipsească nimic.', s: { obiecte: cu(PLAN, 'r1', { lumina: true }) } },
  { c: 'B', q: { text: 'La ce întrebare răspunde coloana CINE?', rostit: 'La ce întrebare răspunde coloana cine?', var: ['cine este responsabil', 'ce materiale folosim', 'în ce zi lucrăm'], corect: 'cine este responsabil', bine: 'Bravo! Coloana Cine arată cine se ocupă de fiecare activitate.', rau: 'Materialele sunt la Cu ce, iar ziua la Când. Coloana Cine arată responsabilul.' }, s: { obiecte: cu(PATRU, 'cine', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce întrebări are un plan de acțiune?', var: ['Ce? Cu ce? Cine? Când?', 'Doar Ce?', 'Cine a greșit?'], corect: 'Ce? Cu ce? Cine? Când?', bine: 'Perfect! Activități, resurse, responsabil și timp.', rau: 'Un plan complet spune ce facem, cu ce, cine și când.' }, s: { obiecte: PATRU } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Într-o echipă, fiecare are un rol. Coordonatorul ține echipa unită. Secretarul notează ce hotărâm. Responsabilul cu materialele are grijă de lucruri. Păzitorul timpului ne amintește de termene. Reporterul povestește altora ce facem.', s: { obiecte: ROLURI } },
  { c: 'C', poza: 'gandeste', t: 'Și cum aleg ce rol să am?' },
  { c: 'B', poza: 'arata', t: 'Te gândești ce îți place și ce știi să faci bine. Dacă scrii frumos, poate fi secretarul. Dacă vorbești ușor cu oamenii, reporterul. Iar altă dată poți încerca un rol nou.', s: { obiecte: cu(ROLURI, ['secr', 'rep'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A-ți asuma un rol înseamnă să spui: Mă ocup eu! și să te ții de cuvânt. Toate rolurile sunt la fel de importante. Coordonatorul nu este șeful care dă ordine, ci colegul care îi ajută pe toți să lucreze împreună.', s: { obiecte: cu(ROLURI, 'coord', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce face coordonatorul echipei?', var: ['îi ajută pe toți să lucreze împreună', 'face singur toată munca', 'dă ordine și nu ascultă'], corect: 'îi ajută pe toți să lucreze împreună', bine: 'Corect! Coordonatorul ține echipa unită și ascultă pe fiecare.', rau: 'Coordonatorul nu face totul singur și nici nu doar dă ordine. El îi ajută pe toți să lucreze împreună.' }, s: { obiecte: ROLURI } },
  { cap: 4, c: 'B', poza: 'arata', t: 'În timpul proiectului, ne uităm des la plan. Bifăm ce am terminat și vedem ce urmează.', s: { obiecte: PLAN.map((o) => (['r1', 'r2'].includes(o.k) ? { ...o, w: `✅ ${o.w}`, bg: '#bbf7d0' } : o)) } },
  { c: 'B', poza: 'arata', t: 'Păzitorul timpului ne amintește ce trebuie terminat săptămâna aceasta. Iar coordonatorul întreabă: Cine are nevoie de ajutor?', s: { obiecte: cu(ROLURI, ['timp', 'coord'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă ceva nu iese așa cum am plănuit?' },
  { c: 'B', q: { text: 'Radu lipsește de la școală tocmai în săptămâna în care trebuia să repare cărțile. Ce face echipa?', var: ['se ajută și schimbă planul împreună', 'renunță la proiect', 'se supără pe Radu'], corect: 'se ajută și schimbă planul împreună', bine: 'Bravo! Un plan bun se poate schimba, iar echipa se ajută.', rau: 'Nu renunțăm și nu ne supărăm. Echipa se ajută și schimbă planul împreună.' }, s: { obiecte: PLAN } },
  { c: 'B', poza: 'arata', t: 'Încearcă acasă: fă cu familia un plan pentru o faptă bună mică. De exemplu, o surpriză pentru bunici sau curățenie în curte. Desenează un tabel cu patru coloane: Ce, Cu ce, Cine, Când.', s: { obiecte: [{ k: 'foaie', e: '📝', x: 312, y: 110, m: 110 }, et('tab', 'CE | CU CE | CINE | CÂND', 312, 280, '#fde68a', 28)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu vreau să fiu coordonatorul surprizei pentru bunici! Și mă țin de cuvânt.' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: o idee bună devine faptă bună cu un plan bun și cu o echipă unită.', s: { obiecte: [], card: { titlu: '⭐ Planul de acțiune', randuri: ['Planul spune: CE facem, CU CE, CINE și CÂND', 'Fiecare își asumă un rol și se ține de cuvânt', 'Toate rolurile sunt importante', 'Proiectul nostru aduce ceva bun și pentru alții'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, rostit) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Planul de acțiune: activități (ce), resurse (cu ce), responsabil (cine), timp (când). Fiecare își asumă un rol.' });
  return [
    e('Coloana CÂND din plan arată...', 'timpul', ['materialele', 'responsabilul'], 'Coloana când din plan arată...'),
    e('Coloana CU CE din plan arată...', 'resursele', ['ziua', 'numele'], 'Coloana cu ce din plan arată...'),
    e('Activitățile din plan răspund la întrebarea...', 'Ce facem?', ['Cine a greșit?', 'Cât costă?']),
    e('Valoare socială înseamnă...', 'ceva bun pentru alții', ['bani doar pentru mine', 'o notă mare']),
    e('Cine notează ce hotărăște echipa?', 'secretarul', ['păzitorul timpului', 'reporterul']),
    e('Cine povestește altora despre proiect?', 'reporterul', ['secretarul', 'responsabilul cu materialele']),
    e('A-ți asuma un rol înseamnă...', 'să te ții de cuvânt', ['să lași munca altora', 'să te lauzi']),
    e('Care rol este cel mai important?', 'toate sunt importante', ['doar coordonatorul', 'niciunul']),
    e('Cineva din echipă nu poate veni. Ce facem?', 'ne ajutăm și schimbăm planul', ['renunțăm', 'ne certăm']),
  ];
}
