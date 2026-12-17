// Educație fizică, clasa I: Aerul și apa, prieteni ai sănătății (călirea, hidratarea); echipamentul potrivit după vreme. Profesor: Iepu.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl1-sport-aer-apa-echipament', titlu: 'Aerul, apa și echipamentul după vreme', icon: '🌦️', clasa: 1, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['1-educatie-fizica-aer-apa-echipament'] };
export const CAPITOLE = ['Pornim', 'Aerul', 'Apa', 'Echipamentul după vreme', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi aflăm cum ne ajută aerul și apa și cum ne îmbrăcăm după vreme.', s: { obiecte: rand([['aer', '🌬️'], ['apa', '💧'], ['vreme', '🌦️']], 160, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne jucăm în aer liber în fiecare zi, chiar și când e răcoare. Așa corpul se călește: se obișnuiește cu frigul și răcim mai rar.', s: { obiecte: rand([['parc', '🌳', 'parcul'], ['curte', '🏫', 'curtea școlii'], ['frunze', '🍂', 'și toamna']], 160, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Călirea se face treptat, puțin câte puțin, nu dintr-odată. Nu ieșim în ger îmbrăcați subțire ca să ne călim!' },
  { c: 'B', q: { text: 'Cum se face călirea corpului?', var: ['treptat, puțin câte puțin', 'dintr-odată, în ger', 'stând mereu în casă'], corect: 'treptat, puțin câte puțin', bine: 'Corect! Corpul se obișnuiește încet.', rau: 'Călirea se face treptat, puțin câte puțin.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Apa ne ajută de două ori: o bem, ca să nu ne fie sete, și ne spălăm cu ea. Dimineața, apa răcoroasă pe față ne trezește și ne călește.', s: { obiecte: rand([['pahar', '🥛', 'o bem'], ['dus', '🚿', 'ne spălăm']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Când facem sport, transpirăm și pierdem apă. De aceea bem apă simplă, și înainte, și după efort.', s: { obiecte: [{ k: 'apa', e: '💧', x: 312, y: 160, m: 120, lumina: true }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să beau suc în loc de apă?' },
  { c: 'B', poza: 'bucuros', t: 'Sucul are mult zahăr și nu potolește setea la fel de bine. Apa simplă e cea mai bună prietenă a sportivului.', s: { obiecte: rand([['apa', '💧', 'da'], ['suc', '🧃', 'rar']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce bem când facem sport?', var: ['apă simplă', 'suc dulce', 'nimic'], corect: 'apă simplă', bine: 'Bravo! Apa potolește cel mai bine setea.', rau: 'Când facem sport bem apă simplă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Pentru sport afară ne îmbrăcăm după vreme. Vara: tricou subțire, de culoare deschisă, și șapcă.', s: { obiecte: rand([['tricou', '👕', 'tricou'], ['sapca', '🧢', 'șapcă']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Toamna și primăvara ne îmbrăcăm în straturi, ca o ceapă: tricou, bluză, geacă. Când ne încălzim, scoatem un strat.', s: { obiecte: rand([['ceapa', '🧅', 'în straturi'], ['geaca', '🧥', 'geacă']], 160, { m: 100 }) } },
  { c: 'B', q: { text: 'Toamna, cum ne îmbrăcăm pentru sport afară?', var: ['în straturi', 'doar în tricou', 'cu haine de plajă'], corect: 'în straturi', bine: 'Corect! Scoatem un strat când ne e cald.', rau: 'Toamna ne îmbrăcăm în straturi, ca o ceapă.' } },
  { c: 'B', poza: 'arata', t: 'Iarna: căciulă, fular, mănuși și geacă groasă. Pe ploaie mare sau pe ger, ora de sport se face în sală.', s: { obiecte: rand([['fular', '🧣', 'fular'], ['manusi', '🧤', 'mănuși'], ['ploaie', '☔', 'ploaie: în sală']], 160, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce purtăm iarna, la joacă afară?', var: ['căciulă și mănuși', 'șlapi', 'pălărie de soare'], corect: 'căciulă și mănuși', bine: 'Bravo! Așa nu ne e frig.', rau: 'Iarna purtăm căciulă, fular și mănuși.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: aer liber în fiecare zi, apă simplă la sport și haine potrivite pentru vreme.', s: { obiecte: [], card: { titlu: '⭐ Aer, apă, echipament', randuri: ['Aer liber în fiecare zi', 'Apă simplă, înainte și după efort', 'Haine după vreme, în straturi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Ne mișcăm zilnic în aer liber, bem apă simplă la sport și ne îmbrăcăm după vreme: vara subțire, toamna în straturi, iarna gros.' });
  return [
    e('☀️ Vara, la sport afară, purtăm...', 'Vara, la sport afară, ce purtăm?', 'tricou și șapcă', ['geacă groasă', 'căciulă și fular']),
    e('❄️ Iarna, pe mâini, purtăm...', 'Iarna, ce purtăm pe mâini?', 'mănuși', ['brățări', 'șosete']),
    e('Corpul care se obișnuiește treptat cu frigul se...', null, 'călește', ['strică', 'topește']),
    e('Cea mai bună băutură pentru sportiv este...', null, 'apa simplă', ['sucul dulce', 'băutura cu zahăr']),
    e('🧅 Îmbrăcați ca o ceapă înseamnă îmbrăcați...', 'Ce înseamnă să fim îmbrăcați ca o ceapă?', 'în straturi', ['în galben', 'în haine ude']),
    e('☔ Pe ploaie mare, ora de sport se face...', 'Pe ploaie mare, unde se face ora de sport?', 'în sală', ['în ploaie', 'în pat']),
  ];
}
