// Limba și literatura română, clasa a IV-a: textul descriptiv de tip portret – citim portretul unei persoane:
// portretul fizic (cum arată, în ordine: omul întreg, chipul, mâinile) și portretul moral (cum este, aflat din
// fapte); detaliul fizic care ne spune ceva despre caracter (mâinile crăpate de muncă, ochii care râd); ochii
// autorului (cuvintele alese arată ce simte cel care scrie); portretul față de fișa cu date. Merge mai departe de
// cl3-descrierea-fiintei (acolo descriam noi; aici citim și înțelegem portretul scris de altcineva).
// Text original: „Moș Grigore, pădurarul”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-portretul', titlu: 'Textul descriptiv de tip portret', icon: '🖼️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-portretul'] };
export const CAPITOLE = ['Pornim', 'Portretul fizic', 'Portretul moral', 'Ochii autorului', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const DOUA = [
  { k: 'ef', e: '👀', x: 160, y: 110, m: 80 },
  { k: 'em', e: '💛', x: 464, y: 110, m: 80 },
  { k: 'df', w: 'portretul fizic', l: 'cum arată', box: true, bg: '#bfdbfe', m: 24, x: 160, y: 250 },
  { k: 'dm', w: 'portretul moral', l: 'cum este', box: true, bg: '#bbf7d0', m: 24, x: 464, y: 250 },
];
const TEXT = [
  { k: 'tt', w: 'Moș Grigore, pădurarul', x: 312, y: 32, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Moș Grigore păzește pădurea de lângă sat.'],
    ['r1', 'E un om înalt și voinic, ca un stejar bătrân.'],
    ['r2', 'Barba albă îi coboară până la piept,'],
    ['r3', 'iar ochii căprui îi râd mereu.'],
    ['r4', 'Mâinile lui mari sunt aspre, crăpate de muncă.'],
    ['r5', 'Iarna duce fân pentru căprioare.'],
    ['r6', 'Copiilor le arată urmele animalelor.'],
    ['r7', 'Când îl văd pe potecă, mi se umple inima de bucurie.'],
  ], 80, { m: 17 }, 40),
];
const ORDINE = [
  { k: 'o1', w: 'omul întreg', l: 'înalt, voinic', box: true, bg: '#bfdbfe', m: 22, x: 110, y: 130 },
  { k: 's1', e: '➡️', x: 211, y: 130, m: 34 },
  { k: 'o2', w: 'chipul', l: 'barba, ochii', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 130 },
  { k: 's2', e: '➡️', x: 413, y: 130, m: 34 },
  { k: 'o3', w: 'mâinile', l: 'mari, aspre', box: true, bg: '#bfdbfe', m: 22, x: 514, y: 130 },
  { k: 'ocam', e: '🎥', x: 312, y: 290, m: 80 },
];
const INDICII = [
  { k: 'i1', w: 'mâini crăpate de muncă', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 120 },
  { k: 'j1', e: '➡️', x: 330, y: 120, m: 34 },
  { k: 'k1', w: 'harnic', box: true, bg: '#bbf7d0', m: 24, x: 480, y: 120 },
  { k: 'i2', w: 'ochi care râd mereu', box: true, bg: '#bfdbfe', m: 20, x: 170, y: 250 },
  { k: 'j2', e: '➡️', x: 330, y: 250, m: 34 },
  { k: 'k2', w: 'vesel, blând', box: true, bg: '#bbf7d0', m: 24, x: 480, y: 250 },
];
const FISA = [
  { k: 'fa', w: 'A', box: true, bg: '#e2e8f0', m: 26, x: 60, y: 120 },
  { k: 'fat', w: 'Grigore. Vârsta: 68 de ani. Înălțime: 1,90 m.', box: true, m: 19, x: 340, y: 120 },
  { k: 'fb', w: 'B', box: true, bg: '#e2e8f0', m: 26, x: 60, y: 250 },
  { k: 'fbt', w: 'E un om înalt și voinic, ca un stejar bătrân.', box: true, m: 19, x: 340, y: 250 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim un portret. Așa se numește textul care ne arată, cu cuvinte, o persoană: cum arată și cum este.' },
  { c: 'C', poza: 'gandeste', t: 'Anul trecut am descris un coleg. Acum citim portretul scris de altcineva?' },
  { c: 'B', poza: 'arata', t: 'Da. Când citim un portret, îl vedem pe om cu ochii minții și ajungem să-l cunoaștem. Portretul are două părți. Portretul fizic spune cum arată persoana. Portretul moral spune cum este ea.', s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'Ce ne arată portretul fizic?', rostit: null, var: ['cum arată persoana', 'cum se poartă persoana', 'unde locuiește'], corect: 'cum arată persoana', bine: 'Corect! Portretul fizic adună ce vedem cu ochii: înălțimea, chipul, părul, hainele, mișcările.', rau: 'Portretul fizic adună ce vedem cu ochii: înălțimea, chipul, părul. Felul în care se poartă ține de portretul moral.' }, s: { obiecte: cu(DOUA, 'df', { lumina: true }) } },

  // Portretul fizic
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă portretul scris de mine: Moș Grigore, pădurarul. Moș Grigore păzește pădurea de lângă sat. E un om înalt și voinic, ca un stejar bătrân.', s: { obiecte: lumina(TEXT, ['r0', 'r1']) } },
  { c: 'B', poza: 'arata', t: 'Barba albă îi coboară până la piept, iar ochii căprui îi râd mereu. Mâinile lui mari sunt aspre, crăpate de muncă.', s: { obiecte: lumina(TEXT, ['r2', 'r3', 'r4']) } },
  { c: 'C', poza: 'bucuros', t: 'Îl văd! Un bătrân mare, cu barba albă, care zâmbește din ochi.' },
  { c: 'B', poza: 'arata', t: 'Autorul ne conduce privirea în ordine. Întâi îl vedem pe om întreg, de departe. Apoi ne apropiem de chip: barba, ochii. La sfârșit ne uităm la mâini. Ca o cameră care se apropie încet.', s: { obiecte: ORDINE } },
  { c: 'B', q: { text: 'Cu ce este comparat Moș Grigore?', rostit: null, var: ['cu un stejar bătrân', 'cu un urs', 'cu un munte'], corect: 'cu un stejar bătrân', bine: 'Bravo! Stejarul e înalt, puternic și trăiește mult. Comparația ne arată un om mare și tare, care stă de mult în pădure.', rau: 'Al doilea rând spune: ca un stejar bătrân. Cuvântul ca anunță comparația, iar stejarul ne arată un om înalt și puternic.' }, s: { obiecte: lumina(TEXT, 'r1') } },

  // Portretul moral
  { cap: 2, c: 'B', poza: 'arata', t: 'Mai departe, textul spune: Iarna duce fân pentru căprioare. Copiilor le arată urmele animalelor.', s: { obiecte: lumina(TEXT, ['r5', 'r6']) } },
  { c: 'B', poza: 'arata', t: 'Aici autorul nu mai spune cum arată moșul, ci ce face. Din fapte aflăm cum este: îi pasă de animale și îi plac copiii. Aceasta este partea de portret moral.' },
  { c: 'B', q: { text: 'Ce trăsătură arată fânul dus pentru căprioare?', rostit: null, var: ['e grijuliu', 'e înalt', 'e grăbit'], corect: 'e grijuliu', bine: 'Corect! Textul nu scrie cuvântul grijuliu, dar fapta ni-l arată. Cine duce hrană animalelor iarna are grijă de ele.', rau: 'Înalt este o trăsătură fizică. Fapta, adică fânul dus căprioarelor iarna, ne arată un om grijuliu.' }, s: { obiecte: lumina(TEXT, 'r5') } },
  { c: 'B', poza: 'arata', t: 'Uneori, chiar un detaliu fizic ne spune ceva despre caracter. Mâinile aspre, crăpate de muncă, ne arată un om harnic. Ochii care râd mereu ne arată un om vesel și blând.', s: { obiecte: INDICII } },
  { c: 'C', poza: 'gandeste', t: 'Deci mâinile lui spun o poveste: a muncit o viață întreagă în pădure.' },
  { c: 'B', q: { text: 'Ce ne spun ochii care râd mereu?', rostit: null, var: ['e un om vesel', 'e un om supărat', 'e un om grăbit'], corect: 'e un om vesel', bine: 'Bravo! Ochii care râd sunt un detaliu fizic, dar ne arată și firea moșului: vesel și blând.', rau: 'Ochii care râd nu pot fi ai unui om supărat. Detaliul acesta ne arată un om vesel și blând.' }, s: { obiecte: cu(INDICII, ['i2', 'k2'], { lumina: true }) } },

  // Ochii autorului
  { cap: 3, c: 'B', poza: 'arata', t: 'Ultimul rând: Când îl văd pe potecă, mi se umple inima de bucurie. Aici aflăm ce simte cel care a scris portretul.', s: { obiecte: lumina(TEXT, 'r7') } },
  { c: 'B', poza: 'arata', t: 'Cel care descrie nu este un aparat de fotografiat. El alege cuvinte calde, ca ochii care râd, și comparații frumoase, ca stejarul. Din ele ghicim că îl îndrăgește pe moș.' },
  { c: 'B', q: { text: 'Ce simte autorul pentru Moș Grigore?', rostit: null, var: ['drag și bucurie', 'teamă', 'supărare'], corect: 'drag și bucurie', bine: 'Corect! Inima care i se umple de bucurie și cuvintele calde arată cât de drag îi este moșul.', rau: 'Recitește ultimul rând: i se umple inima de bucurie. Autorul simte drag și bucurie.' } },
  { c: 'B', poza: 'arata', t: 'Acum compară două texte. Textul A dă doar date: nume, vârstă, înălțime. Textul B spune: E un om înalt și voinic, ca un stejar bătrân.', s: { obiecte: FISA } },
  { c: 'B', q: { text: 'Care text este un portret?', rostit: null, var: ['textul B', 'textul A'], corect: 'textul B', bine: 'Bravo! Textul A este o fișă cu date. Textul B alege cuvinte și o comparație, ca să-l vedem pe om în fața ochilor.', rau: 'Textul A are doar cifre și date, ca o fișă. Textul B ne face să-l vedem pe om: acela este portretul.' }, s: { obiecte: cu(FISA, ['fb', 'fbt'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Fișa îmi dă doar cifre. Portretul mă face să-l văd pe moș și să-l îndrăgesc.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce aflăm când citim un portret.', s: { obiecte: [], card: { titlu: '⭐ Portretul', randuri: ['Portretul arată, cu cuvinte, o persoană.', 'Portretul fizic: cum arată persoana.', 'Portretul moral: cum este, aflat din fapte.', 'Un detaliu fizic poate arăta și caracterul.', 'Cuvintele alese arată ce simte autorul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portretul fizic spune cum arată persoana, iar portretul moral spune cum este.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este un portret?', null, 'textul care descrie o persoană', ['textul care dă instrucțiuni', 'o listă de cumpărături']),
    e('Ce arată portretul moral?', null, 'cum este persoana', ['cum arată persoana', 'unde locuiește persoana']),
    e('„Are părul cărunt și ochii verzi.” Ce fel de trăsături sunt?', 'Are părul cărunt și ochii verzi. Ce fel de trăsături sunt?', 'fizice', ['morale'], 'Părul și ochii se văd cu ochii: sunt trăsături fizice.'),
    e('„Își ajută mereu vecinii bătrâni.” Ce trăsătură descoperim?', 'Își ajută mereu vecinii bătrâni. Ce trăsătură descoperim?', 'e bun la suflet', ['e înalt', 'e grăbit'], 'Din fapte aflăm cum este o persoană.'),
    e('Ce fel de om ne arată mâinile crăpate de muncă?', null, 'un om harnic', ['un om leneș', 'un om grăbit'], 'Un detaliu fizic poate arăta și caracterul.'),
    e('„Când o văd, mi se luminează ziua.” Ce simte autorul?', 'Când o văd, mi se luminează ziua. Ce simte autorul?', 'bucurie', ['teamă', 'plictiseală'], 'Cuvintele alese arată ce simte cel care scrie.'),
  ];
}
