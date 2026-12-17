// Comunicare în limba română, clasa I: Scrierea cu literă mare. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-litera-mare', titlu: 'Când scriem cu literă mare', icon: '🅰️', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: '1-romana-litera-mare', joc: '/games/academia-cuvintelor/', programa: ['1-romana-majuscula-propozitie-titlu', '1-romana-majuscula-nume'] };
export const CAPITOLE = ['Pornim', 'Începutul', 'Numele', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi aflăm când scriem un cuvânt cu literă mare.' },
  { c: 'C', poza: 'gandeste', t: 'Literele mari sunt mai importante?' },
  { c: 'B', poza: 'bucuros', t: 'Sunt ca o pălărie de sărbătoare! Le punem doar în anumite locuri.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul loc: la începutul propoziției. Uite: Soarele strălucește. Primul cuvânt, Soarele, începe cu literă mare.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 312, y: 95, m: 100 }, { k: 'p', w: 'Soarele strălucește.', box: true, m: 34, x: 312, y: 240 }, { k: 'S', w: 'S', box: true, bg: '#bbf7d0', m: 44, x: 312, y: 330 }] } },
  { c: 'B', q: { text: 'Care propoziție e scrisă corect?', var: ['Mama citește.', 'mama citește.'], corect: 'Mama citește.', bine: 'Bravo! Propoziția începe cu literă mare.', rau: 'Propoziția trebuie să înceapă cu literă mare: Mama.' }, s: { obiecte: [{ k: 'mama', e: '👩‍🏫', x: 312, y: 140, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Tot cu literă mare începe și titlul unei povești sau al unei poezii. Uite titlul: Capra cu trei iezi.', s: { obiecte: [{ k: 'cap', e: '🐐', x: 312, y: 100, m: 100 }, { k: 't', w: 'Capra cu trei iezi', box: true, bg: '#fde68a', m: 34, x: 312, y: 240, lumina: true }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Al doilea loc: numele oamenilor. Ana, Mihai, Elena. Fiecare nume începe cu literă mare.', s: { obiecte: [{ k: 'f1', e: '👧', x: 140, y: 110, m: 90 }, { k: 'f2', e: '👦', x: 312, y: 110, m: 90 }, { k: 'f3', e: '👩', x: 484, y: 110, m: 90 }, { k: 'n1', w: 'Ana', box: true, m: 32, x: 140, y: 240 }, { k: 'n2', w: 'Mihai', box: true, m: 32, x: 312, y: 240 }, { k: 'n3', w: 'Elena', box: true, m: 32, x: 484, y: 240 }] } },
  { c: 'B', poza: 'arata', t: 'La fel și numele animalelor de companie. Cățelul meu se numește Azorel, iar pisica, Miți.', s: { obiecte: [{ k: 'a1', e: '🐶', x: 200, y: 110, m: 100 }, { k: 'a2', e: '🐱', x: 424, y: 110, m: 100 }, { k: 'm1', w: 'Azorel', box: true, m: 32, x: 200, y: 240 }, { k: 'm2', w: 'Miți', box: true, m: 32, x: 424, y: 240 }] } },
  { c: 'C', poza: 'bucuros', t: 'Și numele orașului meu? București, Cluj, Iași?' },
  { c: 'B', poza: 'arata', t: 'Da! Numele orașelor, satelor, râurilor și ale țării noastre, România, se scriu tot cu literă mare.', s: { obiecte: [{ k: 'ro', e: '🇷🇴', x: 312, y: 105, m: 110 }, { k: 'o1', w: 'România', box: true, m: 30, x: 150, y: 250 }, { k: 'o2', w: 'Iași', box: true, m: 30, x: 312, y: 250 }, { k: 'o3', w: 'Dunărea', box: true, m: 30, x: 474, y: 250 }] } },
  { c: 'B', q: { text: 'Care cuvânt se scrie cu literă mare?', rostit: 'Care dintre aceste cuvinte se scrie cu literă mare?', var: ['Andrei', 'masă', 'floare'], corect: 'Andrei', bine: 'Corect! Andrei este un nume de persoană.', rau: 'Andrei este numele unui băiat, deci se scrie cu literă mare.' }, s: { obiecte: [{ k: 'b', e: '👦', x: 312, y: 140, m: 130 }] } },
  { c: 'B', q: { text: 'Care e scris corect?', rostit: 'Care dintre aceste cuvinte este scris corect?', var: ['Brașov', 'brașov'], corect: 'Brașov', bine: 'Perfect! Brașov este numele unui oraș.', rau: 'Brașov este un oraș, deci începe cu literă mare.' }, s: { obiecte: [{ k: 'o', e: '🏰', x: 312, y: 140, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ține minte când punem pălăria de sărbătoare, adică litera mare.', s: { obiecte: [], card: { titlu: '⭐ Litera mare', randuri: ['La începutul propoziției și al titlului.', 'La numele oamenilor și ale animalelor.', 'La numele orașelor, râurilor și țărilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Litera mare: la începutul propoziției, al titlului și la nume.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care e corect?', 'Care cuvânt este scris corect?', 'Maria', ['maria']),
    e('Care e corect?', 'Care propoziție este scrisă corect?', 'Plouă afară.', ['plouă afară.']),
    e('Cu literă mare se scrie…', 'Care cuvânt se scrie cu literă mare?', 'Cluj', ['câine', 'carte']),
    e('Cu literă mare se scrie…', 'Care cuvânt se scrie cu literă mare?', 'Olt', ['ou', 'om']),
    e('Care titlu e corect?', 'Care titlu este scris corect?', 'Ursul păcălit de vulpe', ['ursul păcălit de vulpe']),
    e('Care e corect?', 'Care cuvânt este scris corect?', 'România', ['românia']),
    e('Cu literă mică se scrie…', 'Care cuvânt se scrie cu literă mică?', 'pisică', ['Miți', 'Ionel']),
  ];
}
