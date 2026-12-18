// Arte vizuale și abilități practice, clasa a II-a: suporturi pentru pictură în afară de hârtie: pânza pe
// șasiu, sticla (culori speciale, doar cu un adult, icoanele pe sticlă), lemnul netezit, ceramica (Horezu). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-suporturi', titlu: 'Pictăm pe pânză, sticlă, lemn și ceramică', icon: '🪵', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-suporturi-pictura'] };
export const CAPITOLE = ['Pornim', 'Pânza', 'Sticla', 'Lemnul și ceramica', 'Regula'];

const SUPORTURI = rand([['panza', '🖼️', 'pânză'], ['sticla', '🫙', 'sticlă'], ['lemn', '🪵', 'lemn'], ['ceramica', '🍽️', 'ceramică']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Până acum am pictat mai ales pe hârtie. Azi aflăm că putem picta și pe pânză, pe sticlă, pe lemn și pe ceramică.', s: { obiecte: SUPORTURI } },
  { c: 'B', poza: 'arata', t: 'Lucrul pe care pictăm se numește suport. Fiecare suport are nevoie de culorile lui și de puțină pregătire.' },
  { c: 'C', poza: 'gandeste', t: 'Nu merge peste tot cu acuarele?' },
  { c: 'B', poza: 'arata', t: 'Nu chiar. Acuarelele au multă apă și se șterg ușor. Pe sticlă sau pe ceramică ar curge. De aceea folosim culori acrilice sau culori speciale.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pânza este un material țesut, întins bine pe o ramă de lemn, numită șasiu. Pe pânză au pictat Grigorescu și Luchian tablourile din muzee.', s: { obiecte: [{ k: 'panza', e: '🖼️', x: 312, y: 110, m: 110 }, ...coloanaCuv([['sasiu', 'Pânza, întinsă pe șasiu']], 260)] } },
  { c: 'B', poza: 'arata', t: 'Pe pânză pictăm cu culori acrilice. Ele acoperă bine și, după ce se usucă, nu se mai spală cu apă. De aceea purtăm un șorț!', s: { obiecte: rand([['acrilice', '🎨', 'culori acrilice'], ['sort', '🥼', 'șorț']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum se numește rama pe care se întinde pânza?', var: ['șasiu', 'godeu', 'paletă'], corect: 'șasiu', bine: 'Corect! Pânza se întinde pe un șasiu de lemn.', rau: 'Rama de lemn pe care se întinde pânza se numește șasiu.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe sticlă pictăm doar cu culori speciale pentru sticlă și doar împreună cu un adult. Adultul ne dă un borcan sau o bucată de sticlă cu marginile șlefuite.', s: { obiecte: rand([['sticla', '🫙', 'borcan'], ['adult', '🧑‍🏫', 'cu un adult']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Sticla stă culcată pe un prosop moale, pe masă. Nu o ridicăm și nu o lovim, ca să nu se spargă. Pictăm încet, fără să apăsăm.', s: { obiecte: coloanaCuv([['st1', 'Culori speciale pentru sticlă'], ['st2', 'Lucrăm doar cu un adult'], ['st3', 'Sticla stă culcată, pe un prosop']], 110) } },
  { c: 'B', poza: 'arata', t: 'La noi există o tradiție veche: icoanele pe sticlă. Meșterii le pictau pe spatele sticlei, iar noi le privim prin sticlă, din față.' },
  { c: 'C', poza: 'bucuros', t: 'Pe un borcan am pictat buline colorate. Acum îl folosesc pentru creioane!', s: { obiecte: [{ k: 'sticla', e: '🫙', x: 260, y: 150, m: 110 }, { k: 'creioane', e: '🖍️', x: 380, y: 150, m: 90 }] } },
  { c: 'B', q: { text: 'Cu cine pictăm pe sticlă?', var: ['cu un adult', 'fără nimeni', 'în grabă'], corect: 'cu un adult', bine: 'Bravo! Pe sticlă lucrăm doar împreună cu un adult.', rau: 'Pe sticlă pictăm doar împreună cu un adult, ca sticla să nu se spargă.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Lemnul îl pregătește un adult: îl netezește cu hârtie abrazivă, ca să nu avem așchii. Apoi pictăm linguri, cutiuțe sau păsări de lemn, cu culori acrilice.', s: { obiecte: rand([['lemn', '🪵', 'lemn netezit'], ['lingura', '🥄', 'lingură'], ['cutie', '📦', 'cutiuță']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce face adultul cu lemnul înainte să pictăm?', var: ['îl netezește', 'îl udă', 'îl rupe'], corect: 'îl netezește', bine: 'Corect! Lemnul netezit nu are așchii.', rau: 'Adultul netezește lemnul cu hârtie abrazivă, ca să nu avem așchii.' } },
  { c: 'B', poza: 'arata', t: 'Ceramica este lut ars în cuptor: căni, farfurii, vase. La Horezu, meșterii pictează pe farfurii un cocoș frumos. Farfuria pictată de noi o păstrăm doar ca decor.', s: { obiecte: rand([['ceramica', '🍽️', 'farfurie'], ['cocos', '🐓', 'cocoșul de Horezu'], ['vas', '🏺', 'vas']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce este ceramica?', var: ['lut ars în cuptor', 'sticlă topită', 'lemn vopsit'], corect: 'lut ars în cuptor', bine: 'Bravo! Lutul ars devine tare și apoi îl putem picta.', rau: 'Ceramica este lut ars în cuptor, ca farfuriile de la Horezu.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare suport are culorile lui și pregătirea lui. Pe sticlă lucrăm doar cu un adult.', s: { obiecte: [], card: { titlu: '⭐ Suporturi pentru pictură', randuri: ['Pânza, întinsă pe șasiu: culori acrilice', 'Sticla: culori speciale, doar cu un adult', 'Lemnul: netezit întâi, fără așchii', 'Ceramica: lut ars, ca la Horezu'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Pânza se întinde pe șasiu. Pe sticlă pictăm cu culori speciale, doar cu un adult. Lemnul îl netezim întâi. Ceramica este lut ars.' });
  return [
    e('Lucrul pe care pictăm se numește...', null, 'suport', ['șorț', 'pensulă']),
    e('🖼️ Tablourile din muzee sunt pictate mai ales pe...', 'Tablourile din muzee sunt pictate mai ales pe ce?', 'pânză', ['farfurii', 'borcane']),
    e('Pe sticlă pictăm cu culori...', null, 'speciale', ['de apă', 'de ceară']),
    e('Lemnul îl netezim ca să nu avem...', null, 'așchii', ['culori', 'nuanțe']),
    e('🐓 Farfuriile cu cocoș pictat sunt de la...', 'De unde sunt farfuriile cu cocoș pictat?', 'Horezu', ['Târgu Jiu', 'Sibiu']),
    e('Pe ce parte a sticlei pictau meșterii icoanele?', null, 'pe spate', ['pe muchie', 'pe ramă']),
  ];
}
