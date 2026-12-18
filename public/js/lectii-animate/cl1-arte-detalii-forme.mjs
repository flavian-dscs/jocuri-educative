// Arte vizuale și abilități practice, clasa I: detaliile unei imagini, privite atent; forme plane
// (desenate, decupate) și forme spațiale (cu volum: minge, zar, cutie, statuie). Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-detalii-forme', titlu: 'Detalii și forme: plane și spațiale', icon: '🔍', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-detalii-forme-plane-spatiale'] };
export const CAPITOLE = ['Pornim', 'Detaliile', 'Forme plane', 'Forme spațiale', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi privim imaginile ca niște detectivi: căutăm detaliile și deosebim formele plane de cele spațiale.' },
  { c: 'C', poza: 'bucuros', t: 'Am adus și o lupă!', s: { obiecte: [{ k: 'lupa', e: '🔍', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Detaliul este o parte mică dintr-o imagine. Îl descoperim doar dacă privim de aproape și cu răbdare.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 200, y: 150, m: 130 }, { k: 'lupa', e: '🔍', x: 420, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Privește casa: are o ușă, două ferestre, un horn și o pisică pe acoperiș. Fiecare dintre ele este un detaliu.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 312, y: 95, m: 100 }, ...rand([['usa', '🚪', 'ușa'], ['fereastra', '🪟', 'fereastra'], ['pisica', '🐈', 'pisica']], 270, { m: 70 })] } },
  { c: 'B', q: { text: 'Fluturele are pe aripi pete și puncte mici. Ce sunt ele?', var: ['detalii', 'forme spațiale', 'umbre'], corect: 'detalii', bine: 'Corect! Petele și punctele sunt detaliile aripilor.', rau: 'Părțile mici, pe care le vedem privind atent, sunt detalii.' }, s: { obiecte: [{ k: 'fluture', e: '🦋', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'De ce sunt importante detaliile?' },
  { c: 'B', poza: 'bucuros', t: 'Detaliile fac desenul viu! O buburuză fără puncte nu mai seamănă cu o buburuză.', s: { obiecte: [{ k: 'buburuza', e: '🐞', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Forma plană stă întinsă pe foaie, ca un desen. Cercul, pătratul, triunghiul și dreptunghiul desenate sunt forme plane.', s: { obiecte: rand([['cerc', '🔴', 'cerc'], ['patrat', '🟦', 'pătrat'], ['triunghi', '🔺', 'triunghi'], ['dreptunghi', '📄', 'dreptunghi']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Formele plane le putem desena, decupa din hârtie și lipi pe foaie. Seamănă cu umbra unui obiect pe perete.' },
  { c: 'B', q: { text: 'Ce fel de formă este cercul desenat pe caiet?', var: ['plană', 'spațială'], corect: 'plană', bine: 'Bravo! Cercul desenat stă întins pe foaie: e o formă plană.', rau: 'Cercul desenat stă pe foaie, deci e o formă plană.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Forma spațială are volum. O putem ține în mână și o putem privi din toate părțile. Mingea, zarul și cutia sunt forme spațiale.', s: { obiecte: rand([['minge', '⚽', 'minge'], ['zar', '🎲', 'zar'], ['cutie', '📦', 'cutie']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Mingea e ca un cerc umflat!' },
  { c: 'B', poza: 'bucuros', t: 'Frumos spus! Cercul e plat, iar mingea e rotundă din toate părțile. Pătratul e plat, iar zarul are șase fețe pătrate.', s: { obiecte: [{ k: 'cerc', e: '🔴', l: 'plan', x: 160, y: 110, m: 80 }, { k: 'minge', e: '⚽', l: 'spațial', x: 460, y: 110, m: 80 }, { k: 'patrat', e: '🟦', l: 'plan', x: 160, y: 280, m: 80 }, { k: 'zar', e: '🎲', l: 'spațial', x: 460, y: 280, m: 80 }] } },
  { c: 'B', q: { text: 'Care dintre acestea este o formă spațială?', var: ['zarul', 'pătratul desenat', 'cercul desenat'], corect: 'zarul', bine: 'Corect! Zarul îl putem ține în mână și îl putem întoarce: are volum.', rau: 'Zarul are volum, îl ținem în mână. Desenele sunt plane.' } },
  { c: 'B', poza: 'arata', t: 'Și în artă e la fel. Desenul și pictura sunt plane, pe foaie. Statuia și figurina din plastilină sunt spațiale.', s: { obiecte: rand([['tablou', '🖼️', 'pictură'], ['statuie', '🗿', 'statuie']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum este o statuie: plană sau spațială?', var: ['spațială', 'plană'], corect: 'spațială', bine: 'Bravo! Statuia o putem înconjura și o privim din toate părțile.', rau: 'Statuia are volum: e o formă spațială.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: privim atent ca să găsim detaliile. Formele plane stau pe foaie, iar formele spațiale au volum.', s: { obiecte: [], card: { titlu: '⭐ Detalii și forme', randuri: ['Detaliul: o parte mică, privită atent', 'Forma plană: pe foaie (cerc, pătrat)', 'Forma spațială: are volum (minge, zar)'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Forma plană stă pe foaie (cercul, pătratul desenat). Forma spațială are volum (mingea, zarul, cutia). Detaliile sunt părțile mici, văzute de aproape.' });
  return [
    e('⚽ Mingea este o formă...', 'Ce fel de formă este mingea?', 'spațială', ['plană']),
    e('🔺 Triunghiul desenat pe foaie este o formă...', 'Ce fel de formă este triunghiul desenat pe foaie?', 'plană', ['spațială']),
    e('🎲 Ce formă au fețele zarului?', 'Ce formă au fețele zarului?', 'pătrat', ['cerc', 'triunghi']),
    e('🐞 Punctele de pe buburuză sunt...', 'Ce sunt punctele de pe buburuză?', 'detalii', ['forme spațiale', 'fundalul']),
    e('Ca să găsim detaliile, privim...', null, 'atent, de aproape', ['în grabă', 'cu ochii închiși']),
    e('📦 Cutia de pantofi este o formă...', 'Ce fel de formă este cutia de pantofi?', 'spațială', ['plană']),
  ];
}
