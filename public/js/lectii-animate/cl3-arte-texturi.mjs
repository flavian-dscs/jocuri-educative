// Arte vizuale și abilități practice, clasa a III-a: textura suprafeței, simțită cu degetele și văzută cu ochii;
// cuvintele care descriu textura, textura redată în desen din linii și puncte, frotajul și amprentarea. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-texturi', titlu: 'Texturi: cum se simt și cum arată lucrurile', icon: '🪵', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-texturi'] };
export const CAPITOLE = ['Pornim', 'Le simțim', 'Le vedem', 'Frotaj și amprente', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. În clasa pregătitoare am pipăit materialele și am spus care e moale și care e tare. Azi aflăm că orice suprafață are o textură, pe care o simțim cu degetele și o vedem cu ochii.' },
  { c: 'B', poza: 'arata', t: 'Textura este felul în care arată și se simte fața unui lucru. Scoarța copacului e aspră și crăpată, piatra de râu e netedă, iar blana pisicii e moale și pufoasă.', s: { obiecte: rand([['scoarta', '🪵', 'scoarță'], ['piatra', '🪨', 'piatră de râu'], ['blana', '🐈', 'blană']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ca să descriem o textură, avem nevoie de cuvinte potrivite. Le scriem pe tablă în perechi, cu sensuri opuse.', s: { obiecte: coloanaCuv([['t1', 'netedă · aspră'], ['t2', 'moale · tare'], ['t3', 'lucioasă · mată'], ['t4', 'fină · zgrunțuroasă']], 90, {}, 70) } },
  { c: 'C', poza: 'gandeste', t: 'Și nisipul de pe plajă? E fin sau zgrunțuros?' },
  { c: 'B', poza: 'bucuros', t: 'Bună întrebare! Fiecare bob se simte sub degete, deci nisipul e zgrunțuros. Hârtia glasată, în schimb, e fină și lucioasă: degetul alunecă pe ea.' },
  { c: 'B', q: { text: 'Cum este textura cojii de nucă?', var: ['aspră și zbârcită', 'netedă și lucioasă', 'moale și pufoasă'], corect: 'aspră și zbârcită', bine: 'Corect! Coaja de nucă are cute și adâncituri, pe care le simțim cu degetele.', rau: 'Coaja de nucă este aspră și zbârcită, plină de cute.' } },
  { c: 'B', poza: 'arata', t: 'Un joc bun: punem câteva obiecte într-o pungă de pânză. Colegul bagă mâna, pipăie fără să se uite și spune ce textură simte. Abia apoi ghicește obiectul.', s: { obiecte: rand([['punga', '👝', 'punga cu surprize'], ['mana', '✋', 'pipăim fără să privim']], 150, { m: 100 }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Textura se poate și vedea. Pe o fotografie nu putem mângâia blana ursului, dar ochii ne spun că e moale. Luminile și umbrele mici de pe suprafață ne arată textura.', s: { obiecte: rand([['urs', '🐻', 'blană'], ['ananas', '🍍', 'coajă solzoasă'], ['val', '🌊', 'apă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când desenăm, imităm textura cu linii și puncte. Pentru blană facem linii scurte și dese, pe direcția firelor. Pentru lemn, linii lungi și ondulate, cu câteva noduri. Pentru o piatră, puncte mici și dese.', s: { obiecte: coloanaCuv([['d1', 'blană: linii scurte și dese'], ['d2', 'lemn: linii lungi, ondulate, cu noduri'], ['d3', 'piatră: puncte mici și dese']], 110, {}, 75) } },
  { c: 'B', q: { text: 'Cu ce redăm în desen scoarța unui copac?', var: ['linii verticale, frânte', 'un cerc mare', 'o pată netedă'], corect: 'linii verticale, frânte', bine: 'Bravo! Liniile verticale și frânte arată crăpăturile scoarței.', rau: 'Scoarța o redăm cu linii verticale, frânte, ca niște crăpături.' } },
  { c: 'C', poza: 'bucuros', t: 'La ariciul meu am desenat țepii din linii scurte și ascuțite. Parcă înțeapă!', s: { obiecte: [{ k: 'arici', e: '🦔', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Exact! Asta este textura văzută. Pe hârtie totul e neted, dar ochiul ne spune că țepii înțeapă. Așa lucrează și pictorii, cu pensula sau cu creionul.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Frotajul este o tehnică prin care copiem textura unui lucru. Punem o foaie subțire peste o frunză, o monedă sau o bucată de scoarță. Frecăm foaia cu latul creionului sau cu un creion cerat.', s: { obiecte: rand([['frunza', '🍁', 'frunză'], ['foaie', '📄', 'foaie subțire'], ['creion', '🖍️', 'creion cerat']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe foaie apar, ca prin magie, nervurile frunzei sau desenul monedei. Ținem foaia nemișcată cu cealaltă mână, ca să nu alunece.' },
  { c: 'B', q: { text: 'Cu ce parte a creionului frecăm la frotaj?', var: ['cu latul lui', 'cu vârful ascuțit', 'cu guma'], corect: 'cu latul lui', bine: 'Corect! Latul creionului atinge doar părțile ridicate și scoate textura la iveală.', rau: 'Frecăm cu latul creionului, nu cu vârful, ca să prindem doar părțile ridicate.' } },
  { c: 'B', poza: 'arata', t: 'Amprentarea face invers: apăsăm obiectul într-o placă de plastilină sau de lut. Un nasture, o cheie sau o scoică lasă urme cu texturi diferite.', s: { obiecte: rand([['nasture', '🔘', 'nasture'], ['cheie', '🔑', 'cheie'], ['scoica', '🐚', 'scoică']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac un tablou numai din texturi?' },
  { c: 'B', poza: 'bucuros', t: 'Desigur! Se numește tablou tactil. Lipim pe carton bucăți de șmirghel, pânză, folie, nasturi și sfoară. Un astfel de tablou îl pot citi cu degetele și cei care nu văd.' },
  { c: 'B', q: { text: 'Ce tehnică folosim ca să copiem pe hârtie textura unei monede?', var: ['frotajul', 'amprentarea', 'origami'], corect: 'frotajul', bine: 'Bravo! Foaia pusă peste monedă și latul creionului: asta este frotajul.', rau: 'Pe hârtie copiem textura prin frotaj: frecăm foaia pusă peste monedă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: textura o simțim cu degetele și o vedem cu ochii. În desen o imităm cu linii și puncte, iar prin frotaj și amprentare o copiem de pe lucruri.', s: { obiecte: [], card: { titlu: '⭐ Texturile', randuri: ['Netedă, aspră, moale, zgrunțuroasă, lucioasă, mată', 'În desen: linii și puncte care imită textura', 'Frotaj: frec foaia pusă peste obiect', 'Amprentă: apăs obiectul în plastilină sau lut'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Textura e felul în care se simte și arată o suprafață. Frotajul copiază textura pe hârtie, iar amprenta rămâne în plastilină.' });
  return [
    e('Felul în care se simte și arată fața unui lucru se numește...', null, 'textură', ['culoare', 'mărime']),
    e('🪨 O piatră de râu are textura...', 'Ce textură are o piatră de râu?', 'netedă', ['aspră', 'pufoasă']),
    e('Șmirghelul are textura...', null, 'aspră', ['netedă', 'lucioasă']),
    e('🍁 Punem o foaie peste frunză și frecăm cu creionul. Tehnica se numește...', 'Punem o foaie peste frunză și frecăm cu creionul. Cum se numește tehnica?', 'frotaj', ['amprentare', 'colaj']),
    e('Blana unui animal o desenăm cu linii...', null, 'scurte și dese', ['lungi și drepte', 'foarte groase']),
    e('Apăsăm un nasture în plastilină. Rămâne o...', null, 'amprentă', ['pictură', 'fotografie']),
  ];
}
