// Comunicare în limba română, clasa a II-a: propoziția exclamativă (bucurie, mirare, admirație, teamă,
// durere, chemare), semnul exclamării, citirea cu emoție; pronunția clară (frământare de limbă populară). Profesor: Bipo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl2-propozitia-exclamativa', titlu: 'Propoziția exclamativă', icon: '❗', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-intonatia-exclamativa'] };
export const CAPITOLE = ['Pornim', 'Ce simțim', 'Semnul și vocea', 'Vorbim clar', 'Regula'];

const fraza = (k, w, y, alt = {}) => ({ k, w, box: true, m: 28, x: 312, y, ...alt });
const SEMNE = [fraza('f1', 'Afară ninge.', 130), fraza('f2', 'Afară ninge?', 210), fraza('f3', 'Afară ninge!', 290, { bg: '#fde68a', lumina: true })];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm propozițiile prin care spunem ce simțim, din toată inima: propozițiile exclamative.' },
  { c: 'C', poza: 'gandeste', t: 'Exclamative? Ce cuvânt lung!' },
  { c: 'B', poza: 'bucuros', t: 'Vine de la a exclama, adică a spune ceva cu putere, cu emoție. Ascultă: Ura, a nins! Ce mult mă bucur!', s: { obiecte: [{ k: 'zap', e: '☃️', x: 312, y: 120, m: 120 }, fraza('p1', 'Ura, a nins! Ce mult mă bucur!', 290, { bg: '#fde68a' })] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Prin propoziția exclamativă arătăm bucurie, mirare sau admirație. Ce frumos e curcubeul! Vai, ce pisoi mic!', s: { obiecte: [...rand([['e1', '😃', 'bucurie'], ['e2', '😮', 'mirare'], ['e3', '😍', 'admirație']], 100, { m: 70 }), fraza('p2', 'Ce frumos e curcubeul!', 230), fraza('p3', 'Vai, ce pisoi mic!', 310)] } },
  { c: 'B', poza: 'arata', t: 'Arătăm și teamă sau durere: Au, m-am lovit! Și o folosim când chemăm pe cineva: Mamă, vino repede!', s: { obiecte: [...rand([['e1', '😨', 'teamă'], ['e2', '🤕', 'durere'], ['e3', '📣', 'chemare']], 100, { m: 70 }), fraza('p2', 'Au, m-am lovit!', 230), fraza('p3', 'Mamă, vino repede!', 310)] } },
  { c: 'B', q: { text: 'Ce arată propoziția: Ce tort uriaș!', rostit: 'Ce arată propoziția de pe tablă: ce tort uriaș?', var: ['mirare', 'tristețe', 'plictiseală'], corect: 'mirare', bine: 'Bravo! Ne mirăm cât de mare e tortul.', rau: 'Când spunem ce tort uriaș, ne mirăm și ne bucurăm.' }, s: { obiecte: [{ k: 'tort', e: '🎂', x: 312, y: 130, m: 130 }, fraza('p1', 'Ce tort uriaș!', 300, { bg: '#fde68a' })] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La sfârșitul propoziției exclamative punem semnul exclamării. Seamănă cu o liniuță dreaptă, cu un punct dedesubt.', s: { obiecte: [{ k: 'semn', w: '!', m: 150, c: '#fde68a', x: 312, y: 190, lumina: true }] } },
  { c: 'B', poza: 'arata', t: 'Când o citim, vocea devine mai puternică și plină de emoție. Nu țipăm, ci punem simțire în cuvinte.' },
  { c: 'C', poza: 'bucuros', t: 'Afară ninge. Afară ninge? Afară ninge! Aceleași cuvinte, trei voci diferite!', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Ce semn punem? Ce frumos cântă privighetoarea_', rostit: 'Ce semn punem la sfârșitul propoziției: Ce frumos cântă privighetoarea', var: ['semnul exclamării', 'semnul întrebării', 'punctul'], corect: 'semnul exclamării', bine: 'Corect! Admirăm cântecul, deci punem semnul exclamării.', rau: 'Ne bucurăm de cântec, nu întrebăm nimic. Punem semnul exclamării.' }, s: { obiecte: [{ k: 'pas', e: '🐦🎶', x: 312, y: 130, m: 110 }, fraza('p1', 'Ce frumos cântă privighetoarea_', 300)] } },
  { c: 'B', poza: 'arata', t: 'Atenție! Și întrebările pot începe cu ce: Ce faci? Ce citești? Ascultăm bine: întrebăm ceva sau ne mirăm de ceva?', s: { obiecte: [fraza('p1', 'Ce citești?', 150), fraza('p2', 'Ce carte frumoasă!', 260, { bg: '#fde68a' })] } },
  { c: 'B', q: { text: 'Care este propoziție exclamativă?', var: ['Ce flori frumoase!', 'Ce flori ai cules?', 'Am cules flori.'], corect: 'Ce flori frumoase!', bine: 'Bravo! Aici ne bucurăm de flori.', rau: 'Ce flori ai cules este o întrebare. Ce flori frumoase arată bucurie și are semnul exclamării.' }, s: { obiecte: [{ k: 'flo', e: '💐', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ca să ne înțeleagă toți, vorbim clar: rostim fiecare sunet, nu ne grăbim și nu înghițim sfârșitul cuvintelor.', s: { obiecte: [{ k: 'gura', e: '🗣️', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Hai să exersăm cu o frământare de limbă: Capra calcă piatra, piatra crapă-n patru!', s: { obiecte: [{ k: 'capra', e: '🐐🪨', x: 312, y: 120, m: 110 }, fraza('p1', 'Capra calcă piatra,', 250), fraza('p2', 'piatra crapă-n patru!', 320, { bg: '#fde68a' })] } },
  { c: 'C', poza: 'bucuros', t: 'Capra calcă piatra, piatra crapă-n patru! Am reușit!' },
  { c: 'B', q: { text: 'Cum rostim cuvintele, ca să fim înțeleși?', var: ['clar, fără grabă', 'foarte repede', 'în șoaptă'], corect: 'clar, fără grabă', bine: 'Corect! Rostim clar fiecare sunet, fără grabă.', rau: 'Ca să fim înțeleși, vorbim clar și fără grabă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce știm despre propoziția exclamativă.', s: { obiecte: [], card: { titlu: '⭐ Propoziția exclamativă', randuri: ['Arată bucurie, mirare, teamă sau o chemare.', 'La sfârșit punem semnul exclamării.', 'O citim cu emoție și vorbim clar.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Propoziția exclamativă arată ce simțim și se termină cu semnul exclamării.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce semn punem? Ura, am câștigat_', 'Ce semn punem la sfârșitul propoziției: Ura, am câștigat', 'semnul exclamării', ['punctul', 'semnul întrebării']),
    e('Care este propoziție exclamativă?', null, 'Vai, ce frig e!', ['E frig afară.', 'E frig afară?']),
    e('Ce arată propoziția: Au, mă doare!', 'Ce arată propoziția: au, mă doare?', 'durere', ['bucurie', 'admirație']),
    e('Ce semn punem? Unde ai pus caietul_', 'Ce semn punem la sfârșitul propoziției: Unde ai pus caietul', 'semnul întrebării', ['semnul exclamării', 'punctul'], 'Aici întrebăm ceva, deci punem semnul întrebării.'),
    e('Cum citim o propoziție exclamativă?', null, 'cu emoție', ['fără glas', 'fără chef']),
    e('Care propoziție cheamă pe cineva?', null, 'Ana, vino aici!', ['Ana vine aici.', 'Vine Ana?']),
  ];
}
