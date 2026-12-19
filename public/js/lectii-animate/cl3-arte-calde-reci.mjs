// Arte vizuale și abilități practice, clasa a III-a: culori calde și reci pe roata culorilor, culorile neutre,
// contrastul cald-rece și cum par culorile calde aproape, iar cele reci departe. Profesor: Penso.
import { FINAL, cu, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-calde-reci', titlu: 'Culori calde și culori reci', icon: '🌗', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-culori-calde-reci'] };
export const CAPITOLE = ['Pornim', 'Roata culorilor', 'Contrastul cald-rece', 'Aproape și departe', 'Regula'];

// o pată de culoare: un cartonaș colorat, cu numele culorii scris pe el
const pata = (k, w, bg, x, y, c = '#ffffff', m = 24) => ({ k, w, box: true, bg, c, m, x, y });
// roata culorilor: jumătatea caldă în dreapta, jumătatea rece în stânga
const ROATA = [
  pata('galben', 'galben', '#facc15', 400, 80, '#1f2937'), pata('portocaliu', 'portocaliu', '#f97316', 480, 200), pata('rosu', 'roșu', '#dc2626', 400, 320),
  pata('violet', 'violet', '#7c3aed', 224, 320), pata('albastru', 'albastru', '#2563eb', 144, 200), pata('verde', 'verde', '#16a34a', 224, 80),
];
const CALDE = ['galben', 'portocaliu', 'rosu'];
const RECI = ['violet', 'albastru', 'verde'];
// un fond colorat mare, cu un obiect deasupra
const fond = (k, bg, x, y, e, l) => [{ k, w: '\u00a0'.repeat(10), box: true, bg, m: 70, x, y }, { k: k + 'o', e, l, x, y, m: 80 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut ai aflat că roșul încălzește și albastrul răcorește. Azi punem culorile pe roată și vedem ce trucuri fac într-un tablou.' },
  { c: 'C', poza: 'gandeste', t: 'Trucuri? Ce pot face culorile?' },
  { c: 'B', poza: 'bucuros', t: 'Pot face un lucru să sară în ochi sau pot face un munte să pară foarte departe. Hai să vedem!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe roata culorilor așezăm cele trei culori primare și cele trei culori binare, ca feliile unui tort. Fiecare binară stă între cele două primare din care s-a născut.', s: { obiecte: ROATA } },
  { c: 'B', poza: 'arata', t: 'Dacă tăiem roata în două, o jumătate e caldă: galben, portocaliu și roșu. Cealaltă jumătate e rece: verde, albastru și violet.', s: { obiecte: [...cu(ROATA, CALDE, { lumina: true }), { k: 'lc', w: 'calde', m: 26, x: 560, y: 80 }, { k: 'lr', w: 'reci', m: 26, x: 64, y: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Albul, negrul și griul nu sunt nici calde, nici reci. Ele se numesc culori neutre și se potrivesc cu orice culoare.', s: { obiecte: [pata('alb', 'alb', '#ffffff', 170, 160, '#1f2937', 30), pata('gri', 'gri', '#9ca3af', 312, 160, '#1f2937', 30), pata('negru', 'negru', '#111827', 454, 160, '#ffffff', 30)] } },
  { c: 'B', q: { text: 'Care culoare este neutră?', var: ['griul', 'roșul', 'verdele'], corect: 'griul', bine: 'Corect! Griul, albul și negrul sunt culori neutre.', rau: 'Culorile neutre sunt albul, negrul și griul. Roșul e cald, verdele e rece.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când punem o culoare caldă lângă una rece, amândouă par mai vii. Acesta este contrastul cald-rece.', s: { obiecte: [...cu(ROATA, ['portocaliu', 'albastru'], { lumina: true })] } },
  { c: 'B', poza: 'arata', t: 'O portocală pe o față de masă albastră sare în ochi. Aceeași portocală pe o masă galbenă aproape se pierde.', s: { obiecte: [...fond('fa', '#2563eb', 170, 170, '🍊', 'se vede bine'), ...fond('fg', '#facc15', 454, 170, '🍊', 'se pierde')] } },
  { c: 'C', poza: 'bucuros', t: 'Pe afișul meu scriu cu portocaliu pe fond albastru, ca să se vadă de departe!' },
  { c: 'B', q: { text: 'Vrei ca un mac roșu să iasă în evidență. Ce fond alegi?', var: ['verde sau albastru', 'portocaliu', 'roz'], corect: 'verde sau albastru', bine: 'Bravo! Roșul cald strălucește pe un fond rece.', rau: 'O culoare caldă se vede cel mai bine pe un fond rece, verde sau albastru.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Privește munții de departe. Cei apropiați par verzi și cafenii, iar cei din depărtare par albăstrui și cenușii, ca pierduți în ceață.', s: { obiecte: [{ k: 'm1', e: '⛰️', x: 470, y: 90, m: 60 }, { k: 'm2', e: '⛰️', x: 330, y: 130, m: 90 }, { k: 'm3', e: '🌲', x: 150, y: 220, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Pictorii folosesc acest lucru. Culorile calde par să vină spre noi, iar culorile reci par să se depărteze. Pictăm în față cu culori calde, puternice, iar în depărtare cu culori reci, palide.', s: { obiecte: coloanaCuv([['fata', 'În față: culori calde, puternice'], ['dep', 'În depărtare: culori reci, palide']], 140, {}, 100) } },
  { c: 'B', q: { text: 'Pictăm un peisaj. Cum colorăm dealurile din depărtare?', var: ['albăstrui și palid', 'roșu aprins', 'portocaliu'], corect: 'albăstrui și palid', bine: 'Corect! Culorile reci și palide împing dealurile departe.', rau: 'Ce e departe pictăm cu culori reci și palide, de exemplu albăstrui.' } },
  { c: 'B', poza: 'arata', t: 'Și momentele zilei au temperatură! Un apus de soare e plin de culori calde, iar o noapte cu lună e plină de culori reci.', s: { obiecte: [{ k: 'apus', e: '🌅', x: 200, y: 150, m: 120 }, { k: 'noapte', e: '🌃', x: 424, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și o seară de iarnă, cu o fereastră luminată?' },
  { c: 'B', poza: 'bucuros', t: 'Frumos ales! Zăpada și cerul le pictăm cu culori reci, iar fereastra cu galben și portocaliu. Contrastul face casa să pară caldă și primitoare.' },
  { c: 'B', q: { text: 'Ce culoare pare că vine spre noi, în față?', var: ['roșul', 'albastrul', 'violetul'], corect: 'roșul', bine: 'Bravo! Culorile calde par apropiate.', rau: 'Culorile calde, ca roșul, par că vin spre noi. Cele reci se depărtează.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: împarte roata culorilor în două și folosește contrastul cald-rece ca să dai viață tabloului.', s: { obiecte: [], card: { titlu: '⭐ Culori calde și reci', randuri: ['Calde: galben, portocaliu, roșu', 'Reci: verde, albastru, violet', 'Neutre: alb, negru, gri', 'Contrastul cald-rece face culorile mai vii', 'În față: calde · în depărtare: reci, palide'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Calde: galben, portocaliu, roșu. Reci: verde, albastru, violet. Neutre: alb, negru, gri. Cele calde par aproape, cele reci par departe.' });
  return [
    e('Care culoare este caldă?', null, 'portocaliu', ['albastru', 'violet']),
    e('Care culoare este rece?', null, 'verde', ['galben', 'roșu']),
    e('Albul, negrul și griul sunt culori...', null, 'neutre', ['calde', 'reci']),
    e('Dealurile din depărtare le pictăm cu culori...', null, 'reci și palide', ['calde și aprinse']),
    e('O portocală se vede cel mai bine pe un fond...', null, 'albastru', ['portocaliu', 'galben']),
    e('🌅 Un apus de soare are mai ales culori...', 'Ce fel de culori are mai ales un apus de soare?', 'calde', ['reci', 'neutre']),
  ];
}
