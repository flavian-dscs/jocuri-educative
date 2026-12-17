// Arte vizuale și abilități practice, clasa a II-a: ce exprimă culorile (calde și reci, deschise și închise)
// și formele (rotunde, ascuțite) într-un tablou. Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-culorile-exprima', titlu: 'Ce exprimă culorile și formele', icon: '🎨', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-ce-exprima-culorile'] };
export const CAPITOLE = ['Pornim', 'Calde și reci', 'Deschise și închise', 'Formele', 'Regula'];

// o pată de culoare: un cartonaș colorat, cu numele culorii scris pe el
const pata = (k, w, bg, x, y, c = '#ffffff') => ({ k, w, box: true, bg, c, m: 26, x, y });
const CALDE = [pata('rosu', 'roșu', '#dc2626', 130, 230), pata('galben', 'galben', '#facc15', 312, 230, '#1f2937'), pata('portocaliu', 'portocaliu', '#f97316', 494, 230)];
const RECI = [pata('albastru', 'albastru', '#2563eb', 130, 230), pata('verde', 'verde', '#16a34a', 312, 230), pata('violet', 'violet', '#7c3aed', 494, 230)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja culorile primare și binare. Azi aflăm ce simțim când privim culorile și formele dintr-un tablou.' },
  { c: 'C', poza: 'gandeste', t: 'Culorile au și ele sentimente?' },
  { c: 'B', poza: 'bucuros', t: 'Într-un fel, da! Fiecare culoare ne amintește de ceva și ne trezește o emoție.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Roșul, galbenul și portocaliul sunt culori calde. Ne amintesc de soare și de foc. Ne dau căldură, bucurie și energie.', s: { obiecte: [...rand([['soare', '🌞'], ['foc', '🔥'], ['portocala', '🍊']], 100, { m: 80 }), ...CALDE] } },
  { c: 'B', poza: 'arata', t: 'Albastrul, verdele și violetul sunt culori reci. Ne amintesc de apă, de gheață și de pădurea umbroasă. Ne dau liniște și răcoare.', s: { obiecte: [...rand([['apa', '💧'], ['brad', '🌲'], ['gheata', '🧊']], 100, { m: 80 }), ...RECI] } },
  { c: 'B', q: { text: 'Care este o culoare caldă?', var: ['portocaliu', 'albastru', 'verde'], corect: 'portocaliu', bine: 'Corect! Portocaliul ne amintește de soare și de foc.', rau: 'Culorile calde sunt roșu, galben și portocaliu.' } },
  { c: 'C', poza: 'bucuros', t: 'Pentru o zi de vară pe plajă aleg culori calde!', s: { obiecte: [{ k: 'plaja', e: '🏖️', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Bine ales! Iar pentru o seară de iarnă, cu zăpadă și lună, alegem culori reci.', s: { obiecte: [{ k: 'iarna', e: '❄️', x: 230, y: 150, m: 110 }, { k: 'luna', e: '🌙', x: 400, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Pictăm un peisaj de iarnă, cu gheață. Ce culori alegem?', var: ['culori reci', 'culori calde'], corect: 'culori reci', bine: 'Bravo! Albastrul și violetul ne dau senzația de frig.', rau: 'Iarna și gheața le pictăm cu culori reci: albastru, violet, alb.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Culorile deschise, cu mult alb, par vesele și ușoare, ca o dimineață de primăvară. Culorile închise par serioase, triste sau misterioase, ca noaptea.', s: { obiecte: [pata('roz', 'roz', '#fbcfe8', 130, 120, '#1f2937'), pata('bleu', 'bleu', '#bfdbfe', 312, 120, '#1f2937'), pata('pai', 'galben pai', '#fef08a', 494, 120, '#1f2937'), pata('bleumarin', 'bleumarin', '#1e3a8a', 130, 260), pata('maro', 'maro', '#5b3a1e', 312, 260), pata('gri', 'gri închis', '#374151', 494, 260)] } },
  { c: 'B', q: { text: 'Un tablou are mai ales culori închise. Cum ni se pare?', var: ['trist, misterios', 'vesel, ușor'], corect: 'trist, misterios', bine: 'Corect! Culorile închise dau un aer serios sau trist.', rau: 'Culorile închise par triste sau misterioase. Cele deschise par vesele.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și formele exprimă ceva! Formele rotunde, cercurile și ovalele, par blânde și prietenoase: un ursuleț, un nor pufos, o minge.', s: { obiecte: rand([['cerc', '⚪', 'cerc'], ['urs', '🧸', 'ursuleț'], ['nor', '☁️', 'nor']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Formele ascuțite, cu colțuri și vârfuri, par puternice, agitate sau chiar periculoase: fulgerul, stâncile, cactusul cu țepi.', s: { obiecte: rand([['triunghi', '🔺', 'triunghi'], ['fulger', '⚡', 'fulger'], ['cactus', '🌵', 'cactus']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Vrei să desenezi un dragon fioros. Ce forme alegi?', var: ['ascuțite, cu colțuri', 'rotunde, pufoase'], corect: 'ascuțite, cu colțuri', bine: 'Bravo! Colții și țepii ascuțiți îl fac fioros.', rau: 'Formele ascuțite, cu colțuri, arată putere și pericol.' }, s: { obiecte: [{ k: 'dragon', e: '🐉', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vreau un dragon prietenos?' },
  { c: 'B', poza: 'bucuros', t: 'Atunci îl faci rotunjor, cu culori calde și deschise. Vezi? Culorile și formele schimbă tot mesajul tabloului!', s: { obiecte: [{ k: 'dragon', e: '🐲', x: 312, y: 150, m: 130, lumina: true }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: culorile și formele ne spun ce să simțim. Alege-le după emoția pe care vrei să o arăți.', s: { obiecte: [], card: { titlu: '⭐ Culorile și formele vorbesc', randuri: ['Calde: roșu, galben, portocaliu: bucurie', 'Reci: albastru, verde, violet: liniște', 'Deschise: vesele · Închise: serioase, triste', 'Rotunde: blânde · Ascuțite: agitate'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Culorile calde (roșu, galben, portocaliu) dau bucurie, cele reci (albastru, verde, violet) dau liniște. Formele rotunde sunt blânde, cele ascuțite sunt agitate.' });
  return [
    e('Care este o culoare rece?', null, 'albastru', ['roșu', 'portocaliu']),
    e('🔥 Focul îl pictăm cu culori...', 'Cu ce fel de culori pictăm focul?', 'calde', ['reci']),
    e('Culorile calde ne dau...', null, 'bucurie și căldură', ['frig și teamă']),
    e('Culorile cu mult alb sunt culori...', null, 'deschise', ['închise', 'reci']),
    e('🧸 Un ursuleț pufos are forme...', 'Ce forme are un ursuleț pufos?', 'rotunde', ['ascuțite', 'frânte']),
    e('🌵 Cactusul cu țepi are forme...', 'Ce forme are cactusul cu țepi?', 'ascuțite', ['rotunde', 'moi']),
  ];
}
