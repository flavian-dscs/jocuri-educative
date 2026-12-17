// Comunicare în limba română, clasa a II-a: semnul exclamării: după bucurie, mirare, un îndemn
// sau cuvinte ca Bravo! Vai! Ura!; „Ce faci?” sau „Ce frumos!”. Profesor: Bipo.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-semnul-exclamarii', titlu: 'Semnul exclamării', icon: '❗', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-semnul-exclamarii'] };
export const CAPITOLE = ['Pornim', 'Când îl punem', 'Întrebare sau exclamație', 'Citim un dialog', 'Regula'];

const SEMN = { k: 'semn', w: '!', box: true, bg: '#fecaca', m: 90, x: 312, y: 110 };
const SEMNE = [
  { k: 'sp', w: '.', box: true, bg: '#bfdbfe', m: 60, x: 160, y: 80 },
  { k: 'si', w: '?', box: true, bg: '#fde68a', m: 60, x: 312, y: 80 },
  { k: 'semn', w: '!', box: true, bg: '#fecaca', m: 60, x: 464, y: 80 },
];
const prop = (w, e, alt = {}) => [{ k: 'pe', e, x: 312, y: 110, m: 90 }, { k: 'pw', w, box: true, m: 30, x: 312, y: 260, ...alt }];
const DIALOG = [
  { k: 'de', e: '👧🌈', x: 80, y: 200, m: 50 },
  { k: 'd1', w: '— Mamă, uite un curcubeu!', box: true, m: 26, x: 340, y: 120 },
  { k: 'd2', w: '— Ce frumos este!', box: true, bg: '#bbf7d0', m: 26, x: 340, y: 200 },
  { k: 'd3', w: '— Putem să-l pictăm?', box: true, m: 26, x: 340, y: 280 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja punctul și semnul întrebării. Azi cunoaștem al treilea semn de la sfârșitul propoziției: semnul exclamării.', s: { obiecte: SEMNE } },
  { c: 'C', poza: 'gandeste', t: 'Semnul exclamării? Cum arată?', s: { obiecte: [SEMN] } },
  { c: 'B', poza: 'arata', t: 'Ca o liniuță în picioare, cu un punct dedesubt. Îl punem când spunem ceva cu putere: cu bucurie, cu mirare sau cu supărare.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă: Ce frumos ninge! Vocea mea e plină de bucurie. La sfârșit punem semnul exclamării.', s: { obiecte: prop('Ce frumos ninge!', '❄️') } },
  { c: 'B', poza: 'arata', t: 'Îl punem și când chemăm la ceva sau dăm un îndemn: Vino repede! Ai grijă!', s: { obiecte: [{ k: 'pe', e: '🏃', x: 312, y: 90, m: 80 }, { k: 'pw', w: 'Vino repede!', box: true, m: 30, x: 200, y: 250 }, { k: 'pw2', w: 'Ai grijă!', box: true, m: 30, x: 424, y: 250 }] } },
  { c: 'B', poza: 'bucuros', t: 'Și după cuvintele mici care arată ce simțim: Bravo! Vai! Ura!', s: { obiecte: [{ k: 'pe', e: '🎉', x: 312, y: 90, m: 80 }, { k: 'b1', w: 'Bravo!', box: true, m: 32, x: 160, y: 250 }, { k: 'b2', w: 'Vai!', box: true, m: 32, x: 312, y: 250 }, { k: 'b3', w: 'Ura!', box: true, m: 32, x: 464, y: 250 }] } },
  { c: 'B', q: { text: 'Ce semn punem? Ura, am câștigat_', rostit: 'Ce semn punem la sfârșitul propoziției: Ura, am câștigat', var: ['.', '!', '?'], corect: '!', bine: 'Bravo! E o mare bucurie, deci punem semnul exclamării.', rau: 'Copilul strigă de bucurie. Punem semnul exclamării.' }, s: { obiecte: prop('Ura, am câștigat _', '🏆') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Atenție la cuvântul ce! Poate începe o întrebare sau o exclamație. Ce faci? Aici întreb. Ce frumos desenezi! Aici mă mir și mă bucur.', s: { obiecte: [{ k: 'pe', e: '🎨', x: 312, y: 70, m: 70 }, { k: 'pw', w: 'Ce faci?', box: true, bg: '#fde68a', m: 30, x: 312, y: 180 }, { k: 'pw2', w: 'Ce frumos desenezi!', box: true, bg: '#fecaca', m: 30, x: 312, y: 270 }] } },
  { c: 'C', poza: 'gandeste', t: 'Deci ascult toată propoziția, nu doar primul cuvânt.' },
  { c: 'B', q: { text: 'Ce semn punem? Ce ai în ghiozdan_', rostit: 'Ce semn punem la sfârșitul propoziției: Ce ai în ghiozdan', var: ['!', '?'], corect: '?', bine: 'Corect! Aici vrem să aflăm ceva, deci este o întrebare.', rau: 'Vrem să aflăm ce e în ghiozdan. Este o întrebare, deci punem semnul întrebării.' }, s: { obiecte: prop('Ce ai în ghiozdan _', '🎒') } },
  { c: 'B', q: { text: 'Ce semn punem? Ce mare este elefantul_', rostit: 'Ce semn punem la sfârșitul propoziției: Ce mare este elefantul', var: ['?', '.', '!'], corect: '!', bine: 'Perfect! Ne mirăm cât de mare este, deci punem semnul exclamării.', rau: 'Nu întrebăm nimic, ci ne mirăm. Punem semnul exclamării.' }, s: { obiecte: prop('Ce mare este elefantul _', '🐘') } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Citește un dialog scurt și ascultă vocea. Mamă, uite un curcubeu! Ce frumos este! Putem să-l pictăm?', s: { obiecte: DIALOG } },
  { c: 'B', q: { text: 'Câte semne ale exclamării sunt în dialog?', var: ['unul', 'două', 'trei'], corect: 'două', bine: 'Bravo! Două replici se termină cu semnul exclamării, iar ultima cu semnul întrebării.', rau: 'Uită-te la sfârșitul fiecărui rând: primele două au semnul exclamării. Sunt două.' } },
  { c: 'C', poza: 'bucuros', t: 'Când mă bucur sau mă mir, pun semnul exclamării!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte când punem semnul exclamării.', s: { obiecte: [], card: { titlu: '⭐ Semnul exclamării', randuri: ['Îl punem la sfârșit, când spunem ceva cu putere.', 'Bucurie, mirare, un îndemn: Ce frumos! Vino repede!', 'Și după cuvinte ca Bravo, Vai, Ura.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (p, corect, alte) => ({ q: `Ce semn punem? ${p}_`, rostit: `Ce semn punem la sfârșitul propoziției: ${p}`, var: [corect, ...alte], corect, ajutor: 'Spunem ceva liniștit: punct. Întrebăm: semnul întrebării. Ne bucurăm, ne mirăm sau îndemnăm: semnul exclamării.' });
  return [
    e('Ce cadou minunat', '!', ['?', '.']),
    e('Unde ai fost azi', '?', ['!', '.']),
    e('Atenție, vine mașina', '!', ['.', '?']),
    e('Bunicul citește ziarul', '.', ['!', '?']),
    { q: 'Ce semn punem? Bravo_', rostit: 'Ce semn punem după cuvântul bravo?', var: ['!', '?', '.'], corect: '!', ajutor: 'După cuvinte ca Bravo, Vai, Ura punem semnul exclamării.' },
    { q: 'Când punem semnul exclamării?', rostit: null, var: ['când ne bucurăm', 'când întrebăm', 'când povestim liniștit'], corect: 'când ne bucurăm', ajutor: 'Semnul exclamării arată bucurie, mirare sau un îndemn.' },
  ];
}
