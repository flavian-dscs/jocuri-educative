// Educație fizică, clasa pregătitoare: Pozițiile drepți, pe loc repaus și șezând. Profesor: Iepu.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cp-sport-drepti-repaus', titlu: 'Drepți, pe loc repaus, șezând', icon: '🧍', clasa: 0, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/statuile/', programa: ['0-educatie-fizica-drepti-repaus'] };
export const CAPITOLE = ['Pornim', 'Drepți', 'Pe loc repaus', 'Șezând', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! La sport, profesorul ne dă comenzi scurte. Azi învățăm trei poziții.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Drepți! Stăm drept, cu călcâiele lipite, vârfurile puțin depărtate, brațele pe lângă corp și privirea înainte.', s: { obiecte: [{ k: 'd', e: '🧍', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'La comanda drepți, cum stau brațele?', var: ['pe lângă corp', 'ridicate sus', 'în buzunare'], corect: 'pe lângă corp', bine: 'Corect! Brațele lipite de corp.', rau: 'La drepți, brațele stau pe lângă corp.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe loc repaus! Ducem un picior puțin în lateral și ne relaxăm, dar rămânem pe loc și nu vorbim.' },
  { c: 'C', poza: 'gandeste', t: 'Deci la repaus mă pot odihni puțin?' },
  { c: 'B', poza: 'bucuros', t: 'Da, te odihnești, dar rămâi pe loc și ești {atent} la următoarea comandă.' },
  { c: 'B', q: { text: 'La pe loc repaus putem pleca de pe loc?', var: ['nu, rămânem pe loc', 'da, oriunde', 'da, afară'], corect: 'nu, rămânem pe loc', bine: 'Bravo! Ne relaxăm, dar rămânem pe loc.', rau: 'La repaus ne relaxăm, dar rămânem pe loc.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Șezând! Ne așezăm pe sol, cu picioarele întinse înainte și spatele drept, sprijiniți ușor în palme.', s: { obiecte: [{ k: 'd', e: '🧘', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'La comanda șezând, unde stăm?', var: ['pe sol, cu picioarele întinse', 'pe scaun', 'în picioare'], corect: 'pe sol, cu picioarele întinse', bine: 'Corect!', rau: 'La șezând ne așezăm pe sol, cu picioarele întinse.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cele trei poziții și ascultă comanda cu atenție.', s: { obiecte: [], card: { titlu: '⭐ Pozițiile', randuri: ['Drepți: drept, brațele lipite', 'Repaus: relaxat, pe loc', 'Șezând: pe sol'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Drepți: drept, călcâiele lipite. Repaus: relaxat, pe loc. Șezând: pe sol, picioarele întinse.' });
  return [
    e('La drepți, călcâiele sunt...', null, 'lipite', ['depărtate mult', 'ridicate']),
    e('La drepți, privirea este...', null, 'înainte', ['în jos', 'înapoi']),
    e('La pe loc repaus suntem...', null, 'relaxați', ['în fugă', 'culcați']),
    e('🧘 Pe sol, cu picioarele întinse, este poziția...', 'Pe sol, cu picioarele întinse, ce poziție este?', 'șezând', ['drepți', 'repaus']),
    e('Comenzile le dă...', null, 'profesorul', ['colegul de bancă', 'mingea']),
  ];
}
