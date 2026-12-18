// Educație civică, clasa a III-a: Ce sunt animalele și plantele? De ce avem nevoie de ele – ființe vii, nu lucruri;
// animalele simt; ce ne dau plantele (oxigen, hrană, haine, lemn, ceaiuri) și animalele (lapte, ouă, lână, miere,
// pază, ajutor); polenizarea; fiecare are rolul său în natură. Profesor: Bali.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-plante-animale', titlu: 'Plantele și animalele: de ce avem nevoie de ele', icon: '🌿', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-plante-animale-nevoia'] };
export const CAPITOLE = ['Pornim', 'Ființe, nu lucruri', 'Ce ne dau plantele', 'Ce ne dau animalele', 'Regula'];

const VIU = [
  { k: 'copac', e: '🌳', l: 'ființă vie', x: 170, y: 120, m: 110 },
  { k: 'banca', e: '🪑', l: 'lucru', x: 454, y: 120, m: 110 },
  { k: 'v1', w: 'se naște, se hrănește, crește, se înmulțește', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 290 },
];
const PLANTE = rand([['grau', '🌾', 'pâine'], ['soare', '🌻', 'ulei'], ['mar', '🍎', 'fructe'], ['bumbac', '👕', 'bumbac'], ['ceai', '🍵', 'ceai de tei']], 170, { m: 70 });
const ANIMALE = rand([['vaca', '🐄', 'lapte'], ['gaina', '🐔', 'ouă'], ['oaie', '🐑', 'lână'], ['albina', '🐝', 'miere'], ['caine', '🐕', 'pază']], 170, { m: 70 });
const POLEN = [
  { k: 'alb', e: '🐝', x: 110, y: 150, m: 90 },
  { k: 'flo', e: '🌸', x: 260, y: 150, m: 90 },
  { k: 's1', w: '→', m: 50, x: 380, y: 150 },
  { k: 'fruct', e: '🍒', x: 500, y: 150, m: 90 },
  { k: 'pol', w: 'polenul trece din floare în floare', box: true, bg: '#fde68a', m: 20, x: 312, y: 300 },
];
const LANT = rand([['iarba', '🌿', 'iarba'], ['iepure', '🐇', 'iepurele'], ['vulpe', '🦊', 'vulpea'], ['rama', '🪱', 'râma']], 160, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Ai învățat despre lucruri. Azi vorbim despre ceva foarte diferit: plantele și animalele.', s: { obiecte: [{ k: 'natura', e: '🌿', x: 230, y: 170, m: 130 }, { k: 'caprioara', e: '🦌', x: 400, y: 170, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce foarte diferit? Și un copac stă pe loc, ca o bancă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Stă pe loc, dar e viu! Plantele și animalele sunt ființe vii: se nasc, se hrănesc, cresc, se înmulțesc și, într-o zi, mor. O bancă nu face nimic din toate acestea.', s: { obiecte: VIU } },
  { c: 'B', poza: 'arata', t: 'Animalele au în plus ceva foarte important: simt durerea, frica și bucuria. Un cățel lovit suferă. O pisică speriată tremură. De aceea animalele nu sunt jucării.', s: { obiecte: rand([['durere', '🤕', 'durere'], ['frica', '😨', 'frică'], ['bucurie', '🐶', 'bucurie']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Prin ce se deosebește un cățel de o jucărie de pluș?', var: ['simte durere și bucurie', 'are blană', 'are ochi'], corect: 'simte durere și bucurie', bine: 'Corect! Și jucăria poate avea blană și ochi, dar numai cățelul simte.', rau: 'Blană și ochi poate avea și o jucărie. Cățelul este viu și simte durere și bucurie.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, de ce avem nevoie de plante? În primul rând, plantele verzi produc oxigenul pe care îl respirăm. Pădurile sunt adevărate fabrici de aer curat.', s: { obiecte: [{ k: 'padure', e: '🌲🌳🌲', x: 312, y: 140, m: 90 }, { k: 'oxi', w: 'oxigen', box: true, bg: '#bfdbfe', m: 32, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Plantele ne hrănesc: pâinea vine din grâu, uleiul din floarea-soarelui, iar fructele și legumele cresc în livezi și grădini. Din bumbac se fac haine, din lemn case și mobilă, iar din flori de tei sau de mușețel facem ceaiuri.', s: { obiecte: PLANTE } },
  { c: 'B', q: { text: 'Din ce plantă se face uleiul de gătit?', var: ['floarea-soarelui', 'trandafirul', 'bradul'], corect: 'floarea-soarelui', bine: 'Bravo! Din semințele florii-soarelui se scoate uleiul.', rau: 'Uleiul de gătit se face din semințele florii-soarelui.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și animalele ne ajută. Vaca ne dă lapte, găina ouă, oaia lână pentru pulovere, albina miere. Câinele ciobănesc păzește turma, iar caii i-au ajutat pe oameni secole la rând la arat și la drum.', s: { obiecte: ANIMALE } },
  { c: 'C', poza: 'gandeste', t: 'Și albina face doar miere?' },
  { c: 'B', poza: 'arata', t: 'Nu! Albina face ceva și mai important. Când zboară din floare în floare, duce polenul de la una la alta. Așa florile pot deveni fructe. Fără albine am avea mult mai puține mere, cireșe sau dovleci.', s: { obiecte: POLEN } },
  { c: 'B', q: { text: 'Cum ajută albinele livezile?', var: ['duc polenul din floare în floare', 'mănâncă frunzele', 'udă pomii'], corect: 'duc polenul din floare în floare', bine: 'Exact! Datorită polenului dus de albine, florile devin fructe.', rau: 'Albinele duc polenul din floare în floare. Așa, din flori cresc fructele.' } },
  { c: 'B', poza: 'arata', t: 'Animalele de companie ne aduc bucurie și ne învață să fim responsabili. Unele animale au chiar meserii: câinii-ghid îi conduc pe oamenii nevăzători, iar câinii de salvare caută oameni prinși sub zăpadă sau sub dărâmături.', s: { obiecte: rand([['ghid', '🦮', 'câine-ghid'], ['salvare', '🐕‍🦺', 'câine de salvare'], ['pisica', '🐈', 'prieten acasă']], 160, { m: 100 }) } },
  { c: 'C', poza: 'gandeste', t: 'Deci plantele și animalele există ca să ne ajute pe noi?' },
  { c: 'B', poza: 'arata', t: 'Ne ajută foarte mult, dar nu există doar pentru noi. Fiecare are locul său în natură: iarba, iepurele, vulpea, chiar și râma care afânează pământul. Sunt legate ca verigile unui lanț. Dacă lipsește o verigă, se strică echilibrul.', s: { obiecte: LANT } },
  { c: 'B', q: { text: 'De ce e importantă și o vietate mică, precum râma?', var: ['are rolul ei în natură', 'nu e importantă', 'e frumos colorată'], corect: 'are rolul ei în natură', bine: 'Corect! Râma afânează pământul, iar plantele cresc mai bine.', rau: 'Orice vietate are rolul ei. Râma afânează pământul și ajută plantele să crească.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Noi avem nevoie de plante și animale, iar ele au nevoie de grija noastră.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte de ce sunt importante plantele și animalele.', s: { obiecte: [], card: { titlu: '⭐ Plantele și animalele', randuri: ['Sunt ființe vii: se nasc, cresc, se hrănesc, se înmulțesc.', 'Animalele simt durerea, frica și bucuria.', 'Ne dau hrană, aer curat, haine, leacuri și bucurie.', 'Fiecare are rolul său în natură.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Plantele și animalele sunt ființe vii. Ne dau hrană, aer curat, haine și bucurie, iar fiecare are rolul său în natură.' });
  return [
    e('Care este o ființă vie?', null, 'un stejar', ['o bancă', 'o minge']),
    e('Ce gaz produc plantele verzi, de care avem nevoie ca să respirăm?', null, 'oxigenul', ['fumul', 'aburul']),
    e('Ce ne dă oaia?', null, 'lână', ['miere', 'ouă']),
    e('Ce simt animalele, spre deosebire de jucării?', null, 'durere și frică', ['nimic', 'doar sete']),
    e('Cine ajută florile să devină fructe, ducând polenul?', null, 'albinele', ['furnicile', 'vulpile']),
    e('Din ce plantă se fac multe tricouri?', null, 'bumbac', ['stejar', 'grâu']),
  ];
}
