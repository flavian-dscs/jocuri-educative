// Științe ale naturii, clasa a III-a: Transformări ale materiei – topire, solidificare, vaporizare (evaporare și fierbere), condensare; exemple din viața de zi cu zi și din natură. Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-transformari-materie', titlu: 'Topire, solidificare, vaporizare, condensare', icon: '🫕', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-topire-solidificare-vaporizare-condensare'] };
export const CAPITOLE = ['Pornim', 'Topire și solidificare', 'Vaporizarea', 'Condensarea', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, m, x, y, bg });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi lucrăm în laboratorul transformărilor. Vedem cum trece un corp dintr-o stare în alta și cum se numește fiecare trecere.' },
  { c: 'C', poza: 'gandeste', t: 'Ca atunci când se topește înghețata pe băț?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! Topirea este trecerea din stare solidă în stare lichidă, când corpul se încălzește. Se topesc înghețata, gheața, untul în tigaie, ciocolata în mână și ceara lumânării.', s: { obiecte: [...rand([['t1', '🍦', 'înghețata'], ['t2', '🧊', 'gheața'], ['t3', '🧈', 'untul'], ['t4', '🕯️', 'ceara']], 130, { m: 76 }), et('def', 'TOPIRE: solid ➜ lichid, la încălzire', 312, 300, '#fecaca', 24)] } },
  { c: 'B', poza: 'arata', t: 'Gheața se topește la zero grade. Metalele au nevoie de temperaturi mult mai mari: fierul se topește abia la peste o mie de grade, în cuptoare speciale.', s: { obiecte: [{ k: 'g', e: '🧊', l: 'gheața: 0 °C', x: 180, y: 150, m: 100 }, { k: 'f', e: '🔥', l: 'fierul: peste 1000 °C', x: 444, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Drumul invers este solidificarea: un lichid care se răcește devine solid. Apa pusă la congelator devine gheață, ceara care se scurge pe lumânare se întărește, iar ciocolata topită turnată în forme se întărește la rece.', s: { obiecte: [...rand([['s1', '🫗', 'apa'], ['s2', '➡️'], ['s3', '🧊', 'gheața']], 130, { m: 76 }), et('def', 'SOLIDIFICARE: lichid ➜ solid, la răcire', 312, 300, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Cum se numește trecerea apei în gheață?', var: ['solidificare', 'topire', 'condensare'], corect: 'solidificare', bine: 'Bravo! Apa lichidă se răcește și devine solidă: este solidificare.', rau: 'Din lichid în solid, prin răcire: aceasta este solidificarea.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vaporizarea este trecerea din lichid în gaz. Când se face încet, la suprafața lichidului, se numește evaporare. Așa se usucă rufele întinse și dispar bălțile după ploaie.', s: { obiecte: [...rand([['v1', '👕', 'rufele se usucă'], ['v2', '💧', 'balta dispare']], 130, { m: 90 }), et('def', 'VAPORIZARE: lichid ➜ gaz', 312, 300, '#e9d5ff', 24)] } },
  { c: 'B', poza: 'arata', t: 'Evaporarea e mai rapidă când e cald, când bate vântul și când apa e întinsă pe o suprafață mare. De aceea rufele se usucă mai repede vara, afară, decât iarna, în casă.', s: { obiecte: rand([['e1', '☀️', 'căldură'], ['e2', '🌬️', 'vânt'], ['e3', '🏞️', 'suprafață mare']], 150, { m: 86 }) } },
  { c: 'B', poza: 'arata', t: 'Când încălzim apa până la o sută de grade, ea fierbe: se formează bule de vapori chiar în interiorul lichidului. Fierberea este tot o vaporizare, dar foarte rapidă.', s: { obiecte: [{ k: 'ol', e: '♨️', l: 'apa fierbe la 100 °C', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Unde se usucă mai repede rufele?', var: ['afară, la soare', 'în dulap', 'în baia închisă'], corect: 'afară, la soare', bine: 'Corect! Căldura și vântul grăbesc evaporarea.', rau: 'Evaporarea e mai rapidă la căldură și la vânt, deci afară, la soare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Condensarea este drumul invers: un gaz se răcește și devine lichid. După un duș fierbinte, oglinda din baie se aburește. Vaporii din aer ating oglinda rece și se transformă în picături mici de apă.', s: { obiecte: [{ k: 'og', e: '🪞', l: 'oglinda aburită', x: 312, y: 140, m: 110 }, et('def', 'CONDENSARE: gaz ➜ lichid, la răcire', 312, 300, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Și de ce un pahar cu apă rece din frigider se umple de picături pe dinafară? Doar apa n-a trecut prin sticlă!' },
  { c: 'B', poza: 'arata', t: 'Foarte bună întrebare! Vaporii de apă din aerul camerei ating paharul rece și se condensează pe el. Tot așa se formează roua pe iarbă, în diminețile răcoroase.', s: { obiecte: rand([['r1', '🥛', 'paharul rece'], ['r2', '🌿', 'roua']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum se numește trecerea vaporilor în picături de apă?', var: ['condensare', 'evaporare', 'topire'], corect: 'condensare', bine: 'Bravo! Gazul se răcește și devine lichid: aceasta este condensarea.', rau: 'Din gaz în lichid, prin răcire: aceasta este condensarea.' } },
  { c: 'B', poza: 'arata', t: 'În natură, aceste transformări lucrează împreună. Apa se evaporă din mări și râuri, iar sus, unde e frig, vaporii se condensează și formează norii. Iarna cade zăpadă, care primăvara se topește și curge din nou în râuri.', s: { obiecte: rand([['n1', '🌊', 'evaporare'], ['n2', '☁️', 'condensare'], ['n3', '❄️', 'zăpada'], ['n4', '💧', 'topire']], 150, { m: 76 }) } },
  { c: 'B', q: { text: 'Untul pus în tigaia caldă se face lichid. Ce transformare este?', var: ['topire', 'solidificare', 'condensare'], corect: 'topire', bine: 'Corect! Untul solid se încălzește și devine lichid: se topește.', rau: 'Din solid în lichid, prin încălzire: aceasta este topirea.' } },
  { c: 'C', poza: 'bucuros', t: 'Am înțeles! Când încălzim, corpurile se topesc sau se vaporizează. Când răcim, se solidifică sau se condensează.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele patru transformări.', s: { obiecte: [], card: { titlu: '⭐ Transformările materiei', randuri: ['Topirea: din solid în lichid, prin încălzire.', 'Solidificarea: din lichid în solid, prin răcire.', 'Vaporizarea: din lichid în gaz. Lentă, evaporarea, sau rapidă, fierberea.', 'Condensarea: din gaz în lichid, prin răcire.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La încălzire: topire și vaporizare. La răcire: solidificare și condensare.' });
  return [
    e('Ceara topită care se întărește trece prin:', null, 'solidificare', ['topire', 'vaporizare']),
    e('Bălțile dispar după ploaie prin:', null, 'evaporare', ['condensare', 'solidificare']),
    e('La câte grade fierbe apa?', null, 100, [0, 50]),
    e('Oglinda aburită din baie arată:', null, 'condensarea', ['topirea', 'solidificarea']),
    e('La câte grade se topește gheața?', null, 'la zero grade', ['la o sută de grade', 'la zece grade']),
    e('Ciocolata ținută în mână se înmoaie și curge. Este:', null, 'topire', ['condensare', 'fierbere']),
  ];
}
