// Limba și literatura română, clasa a III-a: scriem corect și ne verificăm textul – ortogramele la / l-a și ia / i-a
// (cu trucul înlocuirii: l-au, i-au), diacriticele care schimbă înțelesul (peste / pește), lista detectivului
// (literă mare, diacritice, cuvinte-capcană, semnul de la sfârșit) și corectarea unui text scurt. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-ortografia', titlu: 'Scriem corect: verificăm textul ca detectivii', icon: '🔍', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-ortografia'] };
export const CAPITOLE = ['Pornim', 'la și l-a', 'ia și i-a', 'Verificăm textul', 'Regula'];

const doua = (a, b, ca, cb) => [
  { k: 'a', w: a, box: true, bg: ca, m: 50, x: 180, y: 80 },
  { k: 'b', w: b, box: true, bg: cb, m: 50, x: 444, y: 80 },
];
const prop = (w, y = 230, alt = {}) => ({ k: `p${y}`, w, box: true, m: 26, x: 312, y, ...alt });
const LA = (...p) => [...doua('la', 'l-a', '#bfdbfe', '#fde68a'), ...p];
const IA = (...p) => [...doua('ia', 'i-a', '#bbf7d0', '#fecaca'), ...p];
const LISTA = coloanaCuv([['l1', 'Literă mare la început și la nume?'], ['l2', 'Diacritice: ă, â, î, ș, ț?'], ['l3', 'Cuvinte-capcană: s-a, i-a, l-a?'], ['l4', 'Semnul de la sfârșit?']], 80, { m: 22, bg: '#fde68a' }, 75);
const GRESIT = coloanaCuv([['g1', 'În vacanță, ana a mers la bunici.'], ['g2', 'Bunicul ia arătat iazul cu pesti.'], ['g3', 'Seara, ea l-a ajutat să hrănească rațele.']], 110, { m: 20 }, 90);
const CORECT = coloanaCuv([['g1', 'În vacanță, Ana a mers la bunici.'], ['g2', 'Bunicul i-a arătat iazul cu pești.'], ['g3', 'Seara, ea l-a ajutat să hrănească rațele.']], 110, { m: 20, bg: '#bbf7d0' }, 90);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi devenim detectivi ai scrisului. Învățăm două perechi noi de cuvinte-capcană și verificăm un text, rând cu rând.' },
  { c: 'C', poza: 'gandeste', t: 'Ca un detectiv cu lupa? Și ce căutăm?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Căutăm greșelile ascunse. Știi deja perechile sa și s-a, sau și s-au. Acum, la și l-a. Fără cratimă, la ne arată unde mergem: la școală, la bunici.', s: { obiecte: LA(prop('Mergem la bunici.', 230, { bg: '#bfdbfe' })) } },
  { c: 'B', poza: 'arata', t: 'Cu cratimă, l-a înseamnă pe el, și arată ceva ce i s-a făcut cuiva: Mama l-a sunat pe Dan. Trucul: dacă putem spune l-au, scriem cu cratimă. Părinții l-au sunat pe Dan.', s: { obiecte: LA(prop('Mama l-a sunat pe Dan.', 210, { bg: '#fde68a' }), prop('Părinții l-au sunat pe Dan.', 290)) } },
  { c: 'B', q: { text: 'Cățelul … așteptat pe Radu la poartă.', rostit: 'Cățelul, ceva, așteptat pe Radu la poartă. Cum scriem: la sau l-a?', var: ['l-a', 'la'], corect: 'l-a', bine: 'Bravo! Putem spune: cățeii l-au așteptat. Deci scriem l-a.', rau: 'Putem spune: cățeii l-au așteptat pe Radu. Deci scriem cu cratimă, l-a.' }, s: { obiecte: LA(prop('Cățelul … așteptat pe Radu.')) } },
  { c: 'B', q: { text: 'Duminică mergem … bibliotecă.', rostit: 'Duminică mergem, ceva, bibliotecă. Cum scriem: la sau l-a?', var: ['la', 'l-a'], corect: 'la', bine: 'Corect! La bibliotecă arată locul unde mergem.', rau: 'Aici arătăm locul: mergem la bibliotecă. Scriem fără cratimă.' }, s: { obiecte: LA(prop('Duminică mergem … bibliotecă.')) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'A doua pereche: ia și i-a. Fără cratimă, ia vine de la a lua: Ioana ia o carte de pe raft.', s: { obiecte: IA(prop('Ioana ia o carte.', 230, { bg: '#bbf7d0' })) } },
  { c: 'B', poza: 'arata', t: 'Cu cratimă, i-a înseamnă lui sau ei: Bunica i-a dat un măr. Adică i-a dat lui sau ei. Trucul e același: Bunicii i-au dat un măr.', s: { obiecte: IA(prop('Bunica i-a dat un măr.', 210, { bg: '#fecaca' }), prop('Bunicii i-au dat un măr.', 290)) } },
  { c: 'B', q: { text: 'Bunicul … făcut nepotului o sanie.', rostit: 'Bunicul, ceva, făcut nepotului o sanie. Cum scriem: ia sau i-a?', var: ['i-a', 'ia'], corect: 'i-a', bine: 'Perfect! I-a făcut lui o sanie. Bunicii i-au făcut o sanie.', rau: 'Putem spune: bunicii i-au făcut o sanie. Deci scriem cu cratimă, i-a.' }, s: { obiecte: IA(prop('Bunicul … făcut nepotului o sanie.', 230, { m: 22 })) } },
  { c: 'B', q: { text: 'Plouă, așa că Matei … umbrela.', rostit: 'Plouă, așa că Matei, ceva, umbrela. Cum scriem: ia sau i-a?', var: ['ia', 'i-a'], corect: 'ia', bine: 'Bravo! Matei ia umbrela, de la a lua.', rau: 'Matei ia umbrela, adică o ia cu el. Scriem fără cratimă.' }, s: { obiecte: IA(prop('Plouă, așa că Matei … umbrela.')) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când terminăm de scris, recitim ca un detectiv, cu o listă. Am pus literă mare la început și la nume? Am pus diacriticele? Am scris bine cuvintele-capcană? Am pus semnul de la sfârșit?', s: { obiecte: LISTA } },
  { c: 'B', poza: 'arata', t: 'Diacriticele sunt semnele mici de sub și de deasupra literelor. Fără ele, cuvântul se poate schimba cu totul: pește devine peste, iar țări devine tari.', s: { obiecte: [{ k: 'em', e: '🐟', x: 160, y: 110, m: 90 }, { k: 'w1', w: 'pește', box: true, bg: '#bbf7d0', m: 36, x: 160, y: 240 }, { k: 'w2', w: 'peste', box: true, m: 36, x: 454, y: 240 }, { k: 'em2', e: '🌉', x: 454, y: 110, m: 90 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci o virgulă mică sub ș schimbă un pește în altceva!' },
  { c: 'B', poza: 'arata', t: 'Acum, un text cu trei greșeli ascunse. Citește-l rând cu rând, cu lista în minte.', s: { obiecte: GRESIT } },
  { c: 'B', q: { text: 'Ce greșeală e în primul rând?', var: ['ana cu literă mică', 'lipsește punctul', 'nicio greșeală'], corect: 'ana cu literă mică', bine: 'Bravo! Ana este un nume, deci se scrie cu literă mare.', rau: 'Ana este un nume de persoană. Se scrie cu literă mare.' }, s: { obiecte: cu(GRESIT, 'g1', { lumina: true }) } },
  { c: 'B', q: { text: 'În rândul al doilea sunt două greșeli. Care cuvânt are nevoie de diacritice?', var: ['pesti', 'iazul', 'arătat'], corect: 'pesti', bine: 'Corect! Se scrie pești, cu ș. Iar ia se scrie i-a: bunicul i-a arătat.', rau: 'Se scrie pești, cu virgulă sub ș. Și bunicul i-a arătat, cu cratimă.' }, s: { obiecte: cu(GRESIT, 'g2', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Am găsit toate trei: Ana cu literă mare, i-a cu cratimă și pești cu virgulă sub ș. Rândul al treilea era corect. Uite textul îndreptat.', s: { obiecte: CORECT } },
  { c: 'C', poza: 'bucuros', t: 'În rândul trei, ea l-a ajutat pe bunicul. Pot spune: ele l-au ajutat. Deci l-a e corect!', s: { obiecte: cu(CORECT, 'g3', { lumina: true }) } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem corect și cum ne verificăm.', s: { obiecte: [], card: { titlu: '⭐ Scriem corect', randuri: ['la arată locul: la școală. l-a înseamnă pe el: l-a sunat.', 'ia vine de la a lua. i-a înseamnă lui sau ei: i-a dat.', 'Recitim: literă mare, diacritice, cuvinte-capcană, semnul de la sfârșit.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Dacă putem spune l-au sau i-au, scriem cu cratimă: l-a, i-a.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Mama … certat pe cățel.', 'Mama, ceva, certat pe cățel. Cum scriem: la sau l-a?', 'l-a', ['la']),
    e('Ne vedem … teatru.', 'Ne vedem, ceva, teatru. Cum scriem: la sau l-a?', 'la', ['l-a']),
    e('Fratele meu … o felie de pâine.', 'Fratele meu, ceva, o felie de pâine. Cum scriem: ia sau i-a?', 'ia', ['i-a']),
    e('Doamna … dat Mariei o diplomă.', 'Doamna, ceva, dat Mariei o diplomă. Cum scriem: ia sau i-a?', 'i-a', ['ia']),
    e('🐟 Cum scriem numele animalului?', 'Cum scriem numele animalului care înoată în apă?', 'pește', ['peste', 'pesțe'], 'Peștele are virgulă sub ș. Fără ea, scriem alt cuvânt: peste.'),
    e('Ce verificăm la un nume de persoană?', null, 'litera mare', ['cratima', 'virgula'], 'Numele de persoane se scriu cu literă mare.'),
  ];
}
