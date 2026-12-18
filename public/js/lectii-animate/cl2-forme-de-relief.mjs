// Matematică și explorarea mediului, clasa a II-a: formele de relief – munți (înalți, cu vârfuri), dealuri (mai joase, rotunjite), câmpii (netede); exemple din România. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-forme-de-relief', titlu: 'Formele de relief: munți, dealuri, câmpii', icon: '⛰️', clasa: 2, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-matematica-forme-de-relief'] };
export const CAPITOLE = ['Pornim', 'Munții', 'Dealurile', 'Câmpiile', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });
const TREPTE = [
  { k: 'munte', e: '🏔️', x: 130, y: 150, m: 150 }, et('em', 'munte', 130, 280, '#e5e7eb'),
  { k: 'deal', e: '⛰️', x: 312, y: 185, m: 95 }, et('ed', 'deal', 312, 280, '#fde68a'),
  { k: 'campie', e: '🌾', x: 494, y: 215, m: 60 }, et('ec', 'câmpie', 494, 280, '#bbf7d0'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm ce forme are uscatul. Locurile înalte, cele mai joase și cele netede se numesc forme de relief.' },
  { c: 'C', poza: 'bucuros', t: 'Bunicii mei stau la munte, iar noi stăm la câmpie!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Uite cele trei forme de relief: munții sunt cei mai înalți, dealurile sunt mai joase, iar câmpiile sunt joase și netede.', s: { obiecte: TREPTE } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Munții sunt cei mai înalți. Au vârfuri ascuțite și pante abrupte, adică foarte înclinate. Sus pe munte e mai frig și bate vântul tare.', s: { obiecte: [{ k: 'munte', e: '🏔️', x: 312, y: 160, m: 170 }, et('v', 'vârful', 470, 70, '#e5e7eb')], creta: [] } },
  { c: 'B', poza: 'arata', t: 'În România avem Munții Carpați. Pe ei cresc păduri de brazi și molizi, iar mai sus sunt pajiști. Acolo trăiesc ursul, cerbul și capra neagră.', s: { obiecte: rand([['m1', '🌲', 'brazi, molizi'], ['m2', '🐻', 'ursul'], ['m3', '🦌', 'cerbul']], 150, { m: 90 }), creta: ['Munții Carpați'], cretaY: 310 } },
  { c: 'B', q: { text: 'Cum se numesc munții din România?', var: ['Munții Carpați', 'Munții Alpi', 'Munții Himalaya'], corect: 'Munții Carpați', bine: 'Bravo! Carpații trec prin mijlocul țării noastre.', rau: 'Munții din România se numesc Munții Carpați.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Dealurile sunt mai joase decât munții. Au vârfuri rotunjite și pante domoale, pe care urcăm mai ușor.', s: { obiecte: [{ k: 'deal', e: '⛰️', x: 312, y: 170, m: 140 }, et('r', 'vârf rotunjit', 470, 80)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Pe dealuri, oamenii au livezi cu meri și pruni și vii cu struguri. Satele se așază adesea pe văile dintre dealuri.', s: { obiecte: rand([['d1', '🍎', 'livezi'], ['d2', '🍇', 'vii'], ['d3', '🏡', 'sate']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce formă au vârfurile dealurilor?', var: ['rotunjite', 'ascuțite'], corect: 'rotunjite', bine: 'Corect! Dealurile au vârfuri rotunjite, munții au vârfuri ascuțite.', rau: 'Dealurile au vârfuri rotunjite. Vârfurile ascuțite sunt ale munților.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Câmpiile sunt întinse, joase și netede, aproape fără urcușuri. Acolo se cultivă grâu, porumb și floarea-soarelui.', s: { obiecte: rand([['c1', '🌾', 'grâu'], ['c2', '🌽', 'porumb'], ['c3', '🌻', 'floarea-soarelui']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'În sudul țării se află Câmpia Română, cea mai mare câmpie din România. Râurile coboară de la munte, trec printre dealuri și ajung la câmpie.', s: { obiecte: TREPTE, creta: ['munte ➜ deal ➜ câmpie: așa curg râurile'], cretaY: 350 } },
  { c: 'B', q: { text: 'Unde găsim terenuri netede, bune pentru grâu?', var: ['la câmpie', 'pe vârful muntelui', 'pe pante abrupte'], corect: 'la câmpie', bine: 'Bravo! Câmpia e netedă și bună pentru culturi.', rau: 'Grâul se cultivă mai ales la câmpie, unde terenul e neted.' } },
  { c: 'B', q: { text: 'Care formă de relief este cea mai înaltă?', var: ['muntele', 'dealul', 'câmpia'], corect: 'muntele', bine: 'Corect! Munții sunt cei mai înalți.', rau: 'Cei mai înalți sunt munții, apoi dealurile. Câmpiile sunt joase.' }, s: { obiecte: TREPTE, creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Muntele e înalt, dealul e rotunjit, iar câmpia e netedă.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: munții, dealurile și câmpiile sunt formele de relief, iar România le are pe toate trei.', s: { obiecte: [], card: { titlu: '⭐ Formele de relief', randuri: ['Munții: cei mai înalți, cu vârfuri; Carpații.', 'Dealurile: mai joase, rotunjite; livezi și vii.', 'Câmpiile: joase și netede; Câmpia Română.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Munții sunt cei mai înalți, dealurile sunt mai joase și rotunjite, câmpiile sunt joase și netede.' });
  return [
    e('Care formă de relief are vârfuri ascuțite?', 'muntele', ['dealul', 'câmpia']),
    e('Cum sunt dealurile față de munți?', 'mai joase', ['mai înalte', 'la fel de înalte']),
    e('Cum este câmpia?', 'joasă și netedă', ['înaltă și abruptă', 'plină de vârfuri']),
    e('Ce munți avem în România?', 'Carpații', ['Alpii', 'Himalaya']),
    e('Unde se află Câmpia Română?', 'în sudul țării', ['în nordul țării', 'pe munte']),
    e('Ce cresc oamenii pe dealuri?', 'livezi și vii', ['brazi pe gheață', 'cactuși']),
  ];
}
