// Limba și literatura română, clasa a III-a: harta textului (organizator grafic: titlul în mijloc; cine, unde,
// când, ce s-a întâmplat în jur); cuvintele care arată locul și timpul, care se schimbă pe parcurs; indiciile din
// care ghicim locul și timpul când textul nu le spune direct (zăpada – iarna, valurile – la mare). Merge mai
// departe de cl2-ascultam-textul. Text original: „Bărcuța din scoarță”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-harta-textului', titlu: 'Harta textului: unde și când se petrece', icon: '🗺️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-harta-textului'] };
export const CAPITOLE = ['Pornim', 'Harta', 'Unde și când?', 'Indiciile', 'Regula'];

const TEXT = [
  { k: 'titlu', w: 'Bărcuța din scoarță', x: 312, y: 38, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Într-o dimineață de vară, Vlad și Ioana au mers la bunici.'],
    ['r1', 'Pe malul râului, au construit o bărcuță din scoarță.'],
    ['r2', 'Bărcuța a plutit până la podul de lemn.'],
    ['r3', 'Acolo s-a agățat de o creangă.'],
    ['r4', 'Spre seară, bunicul i-a ajutat s-o scoată.'],
    ['r5', 'Acasă, au pus-o pe raft, ca amintire.'],
  ], 90, { m: 17 }, 46),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
// harta: titlul în mijloc, patru căsuțe în jur
const casuta = (k, w, x, y, bg = '#e2e8f0') => ({ k, w, box: true, bg, m: 18, x, y });
const HARTA_GOALA = [
  { k: 'hc', w: 'Bărcuța din scoarță', box: true, bg: '#fde68a', m: 24, x: 312, y: 200 },
  casuta('h1', 'Cine? …', 150, 70), casuta('h2', 'Unde? …', 474, 70),
  casuta('h3', 'Când? …', 150, 330), casuta('h4', 'Ce s-a întâmplat? …', 474, 330),
];
const H1 = casuta('h1', 'Cine? Vlad, Ioana, bunicul', 150, 70, '#bbf7d0');
const H2 = casuta('h2', 'Unde? la bunici, la râu, la pod', 450, 70, '#bbf7d0');
const H3 = casuta('h3', 'Când? dimineața, spre seară, vara', 170, 330, '#bbf7d0');
const H4 = casuta('h4', 'Ce? bărcuța s-a agățat', 474, 330, '#bbf7d0');
const indiciu = (w, e) => [{ k: 'ind', w, box: true, m: 24, x: 312, y: 110 }, { k: 'inde', e, x: 312, y: 250, m: 110 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi desenăm harta unui text. Ea ne arată, dintr-o privire, cine sunt personajele, unde și când se petrece întâmplarea.' },
  { c: 'C', poza: 'gandeste', t: 'O hartă? Ca a unei comori?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Comoara este înțelesul textului. Ascultă: Bărcuța din scoarță. Într-o dimineață de vară, Vlad și Ioana au mers la bunici. Pe malul râului, au construit o bărcuță din scoarță. Bărcuța a plutit până la podul de lemn. Acolo s-a agățat de o creangă. Spre seară, bunicul i-a ajutat s-o scoată. Acasă, au pus-o pe raft, ca amintire.', s: { obiecte: TEXT } },
  { c: 'C', poza: 'bucuros', t: 'Bine că a ajutat-o bunicul! Era păcat să rămână bărcuța în creangă.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Harta textului este un desen cu căsuțe. În mijloc scriem titlul. În jur avem patru căsuțe: cine, unde, când și ce s-a întâmplat.', s: { obiecte: HARTA_GOALA } },
  { c: 'B', poza: 'arata', t: 'Începem cu prima căsuță. Cine apare în text? Vlad, sora lui, Ioana, și bunicul. Le scriem pe hartă.', s: { obiecte: cu(HARTA_GOALA, 'h1', H1) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum locul. Căutăm cuvintele care răspund la întrebarea unde: la bunici, pe malul râului, la podul de lemn. Locul se schimbă, ca pe o hartă adevărată!', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', q: { text: 'Unde au construit copiii bărcuța?', rostit: null, var: ['pe malul râului', 'în camera lor', 'la școală'], corect: 'pe malul râului', bine: 'Bravo! Al doilea rând spune: Pe malul râului, au construit o bărcuță.', rau: 'Citește al doilea rând: Pe malul râului, au construit o bărcuță din scoarță.' } },
  { c: 'B', q: { text: 'Unde s-a oprit bărcuța?', rostit: null, var: ['la podul de lemn', 'la mare', 'acasă'], corect: 'la podul de lemn', bine: 'Corect! Acolo, la pod, s-a agățat de o creangă.', rau: 'Bărcuța a plutit până la podul de lemn și s-a agățat acolo de o creangă.' }, s: { obiecte: lumina(['r2', 'r3']) } },
  { c: 'B', poza: 'arata', t: 'Acum timpul. Căutăm cuvintele care răspund la întrebarea când: într-o dimineață de vară și spre seară. Și timpul trece în poveste.', s: { obiecte: lumina(['r0', 'r4']) } },
  { c: 'B', q: { text: 'Când i-a ajutat bunicul pe copii?', rostit: null, var: ['spre seară', 'dimineața', 'iarna'], corect: 'spre seară', bine: 'Bravo! Rândul cinci începe cu: Spre seară.', rau: 'Caută rândul cu bunicul: Spre seară, bunicul i-a ajutat.' } },
  { c: 'B', poza: 'bucuros', t: 'Completăm harta. Acum vezi tot textul dintr-o privire și îl poți povesti oricui.', s: { obiecte: [{ k: 'hc', w: 'Bărcuța din scoarță', box: true, bg: '#fde68a', m: 24, x: 312, y: 200 }, H1, H2, H3, H4] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Uneori textul nu spune direct unde sau când. Ne lasă indicii. Ascultă: Zăpada scârțâia sub ghetele copiilor. Când se petrece?', s: { obiecte: indiciu('Zăpada scârțâia sub ghete.', '❄️') } },
  { c: 'C', poza: 'gandeste', t: 'Iarna! Doar iarna e zăpadă.' },
  { c: 'B', q: { text: 'Cocoșul a cântat, iar soarele abia răsărea. Când se petrece?', rostit: null, var: ['dimineața', 'seara', 'noaptea'], corect: 'dimineața', bine: 'Perfect! Cocoșul cântă și soarele răsare dimineața.', rau: 'Soarele răsare dimineața. Acesta este indiciul.' }, s: { obiecte: indiciu('Soarele abia răsărea.', '🐓') } },
  { c: 'B', q: { text: 'Valurile mari loveau nisipul fierbinte. Unde se petrece?', rostit: null, var: ['la mare', 'în pădure', 'la munte'], corect: 'la mare', bine: 'Bravo! Valurile și nisipul ne duc la mare.', rau: 'Valurile și nisipul sunt indicii: întâmplarea are loc la mare.' }, s: { obiecte: indiciu('Valurile loveau nisipul.', '🌊') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum facem harta unui text.', s: { obiecte: [], card: { titlu: '⭐ Harta textului', randuri: ['În mijloc: titlul. În jur: cine, unde, când, ce s-a întâmplat.', 'Locul și timpul se pot schimba în text.', 'Indiciile ne ajută: zăpada arată iarna, valurile arată marea.'] } } },
  FINAL,
];

export function exercitii() {
  const TXT = 'Într-o seară de toamnă, Mara a găsit un pui de arici în grădină.';
  const e = (q, rostit, corect, alte, ajutor = 'Caută cuvintele care răspund la întrebările unde și când, sau indiciile din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e(`${TXT} Când se petrece?`, null, 'într-o seară de toamnă', ['într-o dimineață de vară', 'la prânz']),
    e(`${TXT} Unde se petrece?`, null, 'în grădină', ['în pădure', 'la școală']),
    e('Florile de cireș abia se deschideau. În ce anotimp suntem?', null, 'primăvara', ['iarna', 'toamna'], 'Cireșii înfloresc primăvara.'),
    e('Liliecii zburau, iar luna strălucea pe cer. Când se petrece?', null, 'noaptea', ['dimineața', 'la prânz'], 'Luna și liliecii sunt indicii pentru noapte.'),
    e('Ce scriem în mijlocul hărții textului?', null, 'titlul', ['finalul', 'autorul'], 'Titlul stă în mijloc, iar în jur: cine, unde, când, ce.'),
    e('Care cuvinte arată timpul?', null, 'a doua zi', ['lângă râu', 'sub pod'], 'Timpul răspunde la întrebarea când.'),
  ];
}
