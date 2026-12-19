// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): ce exprimă culorile și formele – culorile calde și
// reci, cu comparații („roșu ca focul”, „albastru rece ca apa”); culori deschise (cu alb) și închise (cu negru); forme
// rotunde, blânde, și forme ascuțite, „rele”, periculoase; pata caldă pe fond rece sare în ochi; citim două tablouri:
// „Iarna la Barbizon” de Ion Andreescu (culori reci, iarnă) și macii lui Ștefan Luchian (roșu cald); capcane (aceeași
// culoare spune lucruri diferite, rece nu înseamnă trist, amestecul murdar); aplicăm: același copac într-o zi de vară și
// într-o seară cu furtună. Varianta De bază: cl2-arte-culorile-exprima. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-culorile-exprima-complet', baza: 'cl2-arte-culorile-exprima', titlu: 'Ce exprimă culorile și formele', icon: '🎨', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-ce-exprima-culorile'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Citim tablouri', 'Capcane', 'Aplicăm', 'Regula'];

const INCHIS = '#1f2937';
const et = (k, w, x, y, bg = '#fef3c7', m = 22) => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
// o pată de culoare: un cartonaș colorat, cu numele culorii
const pata = (k, w, bg, x, y, c = '#ffffff') => ({ k, w, box: true, bg, c, m: 24, x, y });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;

const CALDE = [pata('rosu', 'roșu ca focul', '#dc2626', 120, 250), pata('galben', 'galben ca soarele', '#facc15', 312, 250, INCHIS), pata('portocaliu', 'portocaliu ca o portocală', '#f97316', 504, 250)];
const RECI = [pata('albastru', 'albastru ca apa', '#2563eb', 120, 250), pata('verde', 'verde ca umbra pădurii', '#16a34a', 312, 250), pata('violet', 'violet ca seara', '#7c3aed', 504, 250)];
const CASE = [
  { k: 'casa1', e: '🏠', x: 170, y: 120, m: 100 }, pata('casa1c', 'galben: primitoare', '#facc15', 170, 250, INCHIS),
  { k: 'casa2', e: '🏚️', x: 454, y: 120, m: 100 }, pata('casa2c', 'gri și negru: tristă', '#374151', 454, 250),
];
const DESCHISE_INCHISE = [
  pata('roz', 'roșu cu alb: roz', '#fbcfe8', 170, 110, INCHIS), pata('bleu', 'albastru cu alb: bleu', '#bfdbfe', 454, 110, INCHIS),
  pata('visiniu', 'roșu cu negru: vișiniu', '#7f1d1d', 170, 250), pata('bleumarin', 'albastru cu negru: bleumarin', '#1e3a8a', 454, 250),
];
// un mac roșu în iarbă verde și albastră: pata caldă pe fond rece
const MAC = svg(
  `<rect width="420" height="220" rx="8" fill="#15803d"/>` +
    Array.from({ length: 28 }, (_, i) => `<path d="M${10 + i * 15} 220 Q${16 + i * 15} ${150 - (i % 4) * 12} ${22 + i * 15} ${120 - (i % 3) * 15}" stroke="${i % 2 ? '#1d4ed8' : '#4ade80'}" stroke-width="4" fill="none"/>`).join('') +
    `<circle cx="240" cy="90" r="34" fill="#dc2626"/><circle cx="240" cy="90" r="9" fill="#111827"/>`,
  420, 220,
);
const CITIM = coloanaCuv([['c1', 'Ce culori văd cel mai mult?'], ['c2', 'Sunt calde sau reci?'], ['c3', 'Sunt deschise sau închise?'], ['c4', 'Ce forme văd?'], ['c5', 'Ce simt eu?']], 50, { bg: '#e0f2fe', c: INCHIS, m: 22 }, 66);
const DOI_COPACI = [
  { k: 'vara', e: '🌳☀️', x: 170, y: 110, m: 80 }, et('varaL', 'Vara: calde, deschise, rotunde', 170, 240, '#fde68a', 20),
  { k: 'furtuna', e: '🌲⛈️', x: 454, y: 110, m: 80 }, pata('furtunaL', 'Furtuna: reci, închise, ascuțite', '#1e3a8a', 454, 240),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi aflăm pe larg ce ne spun culorile și formele dintr-un tablou. Și învățăm să le alegem, ca să arătăm ce simțim.' },
  { c: 'C', poza: 'gandeste', t: 'Eu aleg mereu culoarea mea preferată. Contează ce culoare pun?' },
  { c: 'B', poza: 'arata', t: 'Contează mult! O casă pictată cu galben pare primitoare. Aceeași casă, pictată cu gri și negru, pare tristă și părăsită. Culoarea schimbă emoția desenului.', s: { obiecte: CASE } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Roșul, galbenul și portocaliul sunt culori calde. Le comparăm cu lucruri calde: roșu ca focul, galben ca soarele. Ele ne dau căldură, bucurie și energie.', s: { obiecte: [...rand([['foc', '🔥'], ['soare', '🌞'], ['portocala', '🍊']], 110, { m: 80 }), ...CALDE] } },
  { c: 'B', poza: 'arata', t: 'Albastrul, verdele și violetul sunt culori reci. Albastrul e rece ca apa, verdele ca umbra pădurii, violetul ca seara. Ele ne dau liniște și răcoare.', s: { obiecte: [...rand([['apa', '💧'], ['brad', '🌲'], ['seara', '🌆']], 110, { m: 80 }), ...RECI] } },
  { c: 'B', poza: 'arata', t: 'Când spunem rece ca apa, facem o comparație. Comparațiile ne ajută să spunem în cuvinte ce simțim când privim o culoare.', s: { obiecte: [pata('albastru', 'albastru', '#2563eb', 200, 150), { k: 'apa', e: '💧', x: 430, y: 150, m: 100 }, et('cmp', 'Albastru, rece ca apa', 312, 290, '#e0f2fe', 26)] } },
  { c: 'B', q: { text: 'Completează comparația: galben, vesel ca...', var: ['soarele', 'gheața', 'noaptea'], corect: 'soarele', bine: 'Corect! Galbenul e cald și vesel, ca soarele de vară.', rau: 'Galbenul e o culoare caldă. Îl comparăm cu soarele, nu cu gheața sau cu noaptea.' } },
  { c: 'B', poza: 'arata', t: 'Cu alb, culorile devin deschise: roșul devine roz, albastrul devine bleu. Ele par vesele și ușoare. Cu negru, culorile devin închise și par serioase, ca noaptea.', s: { obiecte: DESCHISE_INCHISE } },
  { c: 'B', poza: 'arata', t: 'Și formele vorbesc. Formele rotunde, ca o pernă sau un nor, par blânde și prietenoase. Formele ascuțite, ca un spin sau un colț de stâncă, par agitate, periculoase, chiar rele.', s: { obiecte: [...rand([['perna', '☁️', 'rotund, blând'], ['minge', '⚽', 'rotund, prietenos']], 100, { m: 80 }), ...rand([['spin', '🌵', 'ascuțit, înțepător'], ['fulger', '⚡', 'ascuțit, agitat']], 260, { m: 80 })] } },
  { c: 'B', q: { text: 'Un personaj rău dintr-o poveste are mai ales forme...', var: ['ascuțite', 'rotunde', 'pufoase'], corect: 'ascuțite', bine: 'Bravo! Colțurile și vârfurile ne fac să simțim pericol.', rau: 'Formele rotunde par blânde. Personajul rău îl desenăm cu forme ascuțite, care par periculoase.' } },
  { c: 'B', poza: 'arata', t: 'Încă un secret: o pată caldă pe un fond rece sare în ochi. Un mac roșu în iarba verde ne cheamă privirea înaintea oricărui alt lucru.', s: { obiecte: [{ k: 'mac', img: MAC, m: 420, h: 220, x: 312, y: 170 }] } },

  // Citim tablouri
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum citim culorile unui tablou, ca un artist. Te întrebi pe rând aceste cinci lucruri.', s: { obiecte: CITIM } },
  { c: 'B', poza: 'arata', t: 'Pictorul Ion Andreescu a pictat tabloul Iarna la Barbizon. Barbizon este un sat din Franța, unde pictorii lucrau afară, în natură. Tabloul arată un sat acoperit de zăpadă, fără niciun om.', s: { obiecte: [...rand([['zapada', '❄️'], ['copac', '🌳'], ['casa', '🏡']], 110, { m: 80 }), et('tab1', 'Ion Andreescu, Iarna la Barbizon', 312, 270, '#e0f2fe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Pictorul a ales mult alb, cenușiu și un galben-maroniu stins, numit ocru. Nu sunt culori vii, aprinse, ci culori liniștite, ca o zi de iarnă cu nori.', s: { obiecte: [pata('alb', 'alb', '#f8fafc', 120, 130, INCHIS), pata('gri', 'cenușiu', '#9ca3af', 312, 130, INCHIS), pata('ocru', 'ocru', '#c8a15a', 504, 130, INCHIS), et('tab1', 'Ion Andreescu, Iarna la Barbizon', 312, 270, '#e0f2fe', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Culorile sunt șterse și liniștite. Simt frigul și tăcerea zăpezii.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Al doilea tablou: Ștefan Luchian a pictat maci, florile roșii de câmp. Roșul lor este cald și viu.', s: { obiecte: [{ k: 'maci', e: '🌺🌺🌺', x: 312, y: 130, m: 90 }, et('tab2', 'Ștefan Luchian, Maci', 312, 270, '#fecaca', 24)] } },
  { c: 'B', q: { text: 'Ce simțim când privim roșul cald al macilor?', var: ['bucurie de vară', 'frig de iarnă', 'teama de noapte'], corect: 'bucurie de vară', bine: 'Corect! Culorile calde ne dau căldură și bucurie, ca o zi de vară.', rau: 'Roșul e o culoare caldă. Ne dă bucurie și căldură, ca vara.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: să crezi că o culoare spune mereu același lucru. Roșul poate fi bucurie, ca la o floare. Dar poate fi și pericol sau furie, ca la un foc mare. Privește tot tabloul.', s: { obiecte: rand([['floare', '🌷', 'bucurie'], ['incendiu', '🔥', 'pericol'], ['furie', '😡', 'furie']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Un tablou arată o casă în flăcări, cu mult roșu. Ce simțim?', var: ['teamă', 'somn', 'liniște'], corect: 'teamă', bine: 'Bravo! Aici roșul arată pericolul focului. Tot tabloul ne spune ce înseamnă culoarea.', rau: 'Roșul focului care arde o casă ne sperie. Același roșu poate însemna și bucurie, și pericol.' } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: să crezi că o culoare rece e mereu tristă. Un cer albastru de vară e rece ca culoare, dar ne bucură. Culorile reci ne dau mai ales liniște.', s: { obiecte: [{ k: 'cer', e: '🏖️', x: 312, y: 140, m: 120 }, et('rece', 'Rece nu înseamnă trist', 312, 290, '#e0f2fe', 26)] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: să amesteci toate culorile la un loc, pe hârtie. Iese o culoare murdară, maro-cenușie, și emoția se pierde. Alege câteva culori și spală pensula între ele.', s: { obiecte: [pata('murdar', 'toate amestecate', '#6b5e4b', 312, 130), et('bun', 'Câteva culori, pensula spălată', 312, 270, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Amesteci toate culorile deodată pe hârtie. Ce iese?', var: ['o culoare murdară', 'un curcubeu', 'un alb curat'], corect: 'o culoare murdară', bine: 'Corect! De aceea alegem doar câteva culori, potrivite cu emoția.', rau: 'Toate culorile amestecate dau o culoare murdară, maro-cenușie. Alegem doar câteva.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Proiectul tău: două desene cu același copac. Unul într-o zi veselă de vară, celălalt într-o seară cu furtună.', s: { obiecte: [{ k: 'vara', e: '🌳', x: 170, y: 150, m: 110 }, { k: 'furtuna', e: '🌳', x: 454, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Pentru vară: culori calde și deschise, coroana rotundă, soarele rotund. Pentru furtună: culori reci și închise, crengi ascuțite, nori întunecați și un fulger.', s: { obiecte: DOI_COPACI } },
  { c: 'C', poza: 'bucuros', t: 'E același copac, dar spune două povești diferite!' },
  { c: 'B', q: { text: 'În desenul cu furtuna, crengile copacului sunt...', var: ['ascuțite', 'rotunde', 'pufoase'], corect: 'ascuțite', bine: 'Bravo! Formele ascuțite, cu culori reci și închise, arată furtuna.', rau: 'Furtuna e agitată. O arătăm cu forme ascuțite și culori reci, închise.' } },
  { c: 'B', poza: 'arata', t: 'Lucrează cu acuarele sau guașe pentru copii. Nu duce pensula la gură, pune un ziar pe masă și spală-te pe mâini la final.', s: { obiecte: [{ k: 'pensula', e: '🖌️', x: 230, y: 150, m: 100 }, { k: 'maini', e: '🧼', x: 394, y: 150, m: 100 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: culorile și formele ne spun ce să simțim. Alege-le după emoția pe care vrei să o arăți.', s: { obiecte: [], card: { titlu: '⭐ Culorile și formele vorbesc', randuri: ['Calde, ca focul: bucurie, energie', 'Reci, ca apa: liniște, răcoare', 'Deschise: vesele. Închise: serioase', 'Rotunde: blânde. Ascuțite: agitate', 'Privește tot tabloul, nu o culoare'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Culorile calde, ca focul, dau bucurie. Culorile reci, ca apa, dau liniște. Formele rotunde sunt blânde, cele ascuțite sunt agitate.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este o culoare caldă?', null, 'portocaliu', ['albastru', 'violet']),
    b('Completează: albastru, rece ca...', null, 'apa', ['focul', 'soarele'], 'Albastrul e o culoare rece, ca apa.'),
    b('🌵 Cactusul cu țepi are forme...', 'Ce forme are cactusul cu țepi?', 'ascuțite', ['rotunde', 'pufoase']),
    // mediu
    e('Roșul amestecat cu alb devine...', null, 'roz', ['bleumarin', 'verde'], 'Albul face culorile mai deschise.'),
    e('Culorile închise, cu negru, par...', null, 'serioase', ['vesele', 'ușoare'], 'Negrul face culorile închise, serioase ca noaptea.'),
    e('❄️ În tabloul Iarna la Barbizon, Ion Andreescu a folosit mult...', 'În tabloul Iarna la Barbizon, ce culori a folosit mult Ion Andreescu?', 'alb și cenușiu', ['roșu și portocaliu', 'verde aprins'], 'Satul acoperit de zăpadă e pictat în culori liniștite: alb, cenușiu, ocru.'),
    // de gândire
    e('Un singur punct roșu într-un tablou verde...', null, 'sare în ochi', ['nu se vede', 'pare cenușiu'], 'O pată caldă pe un fond rece ne cheamă privirea.'),
    e('Un cer albastru de vară ne dă...', null, 'liniște', ['teamă', 'furie'], 'Culorile reci nu sunt mereu triste. Ele ne dau liniște.'),
  ];
}
