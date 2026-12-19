// Arte vizuale și abilități practice, clasa a III-a: motivul decorativ (repetiție, alternanță, chenar, motive populare),
// decorul pe tricou și sacoșă (culori textile, ștampila, șablonul) și pe ceramică (Horezu; cuptorul și fierul de călcat, doar adultul). Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-decoram', titlu: 'Decorăm tricouri, sacoșe și ceramică', icon: '👕', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-decoram-textil-ceramica'] };
export const CAPITOLE = ['Pornim', 'Motivul', 'Pe textile', 'Pe ceramică', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi transformăm un tricou alb, o sacoșă de pânză și o cană simplă în obiecte unicat, decorate chiar de noi.', s: { obiecte: rand([['tricou', '👕', 'tricou'], ['sacosa', '👜', 'sacoșă'], ['cana', '☕', 'cană']], 150, { m: 90 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Un decor pornește de la un motiv: o formă simplă, ca o floare, un val, un romb sau o frunză. Când repetăm motivul, obținem un model.', s: { obiecte: rand([['m1', '🌼'], ['m2', '🌼'], ['m3', '🌼'], ['m4', '🌼'], ['m5', '🌼']], 120, { m: 60 }) } },
  { c: 'B', poza: 'arata', t: 'Motivele se pot așeza în mai multe feluri. Le repetăm la fel, unul după altul. Le alternăm: floare, frunză, floare, frunză. Sau le punem într-un chenar, de jur împrejurul marginii.', s: { obiecte: [...rand([['m1', '🌼'], ['m2', '🌼'], ['m3', '🌼'], ['m4', '🌼'], ['m5', '🌼']], 100, { m: 54 }), ...rand([['a1', '🌼'], ['a2', '🍃'], ['a3', '🌼'], ['a4', '🍃'], ['a5', '🌼']], 220, { m: 54 })] } },
  { c: 'B', q: { text: 'Floare, frunză, floare, frunză. Cum sunt așezate motivele?', var: ['alternat', 'la întâmplare', 'într-un singur loc'], corect: 'alternat', bine: 'Corect! Două motive care se schimbă pe rând formează o alternanță.', rau: 'Când două motive vin pe rând, unul după altul, spunem că alternează.' } },
  { c: 'B', poza: 'arata', t: 'Ne inspirăm și din motivele populare de pe ii și ștergare: rombul, steaua, spirala, bradul. Sunt forme simplificate, ușor de repetat.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe textile folosim culori speciale pentru textile sau markere textile. Tricoul trebuie să fie spălat și uscat înainte. Înăuntru punem un carton, ca vopseaua să nu treacă pe spate.', s: { obiecte: rand([['tricou', '👕', 'tricou spălat'], ['carton', '📦', 'carton înăuntru'], ['vopsea', '🎨', 'culori textile']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'De ce punem un carton în interiorul tricoului?', var: ['să nu treacă vopseaua', 'să fie mai cald', 'să se usuce repede'], corect: 'să nu treacă vopseaua', bine: 'Bravo! Cartonul oprește vopseaua să ajungă pe spatele tricoului.', rau: 'Cartonul din interior oprește vopseaua să treacă pe spate.' } },
  { c: 'B', poza: 'arata', t: 'Ștampilarea: un adult taie un cartof în două și scobește pe fața tăiată un motiv simplu. Noi înmuiem ștampila în vopsea și o apăsăm pe material, de câte ori vrem.' },
  { c: 'B', poza: 'arata', t: 'Șablonul: decupăm un motiv dintr-un carton subțire și păstrăm golul rămas. Ținem șablonul pe material și tamponăm vopseaua prin gol cu un burete. Ridicăm șablonul și motivul apare.' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă vopseaua curge pe sub șablon?' },
  { c: 'B', poza: 'bucuros', t: 'Luăm foarte puțină vopsea pe burete și tamponăm, nu frecăm. Ținem șablonul bine apăsat cu cealaltă mână.' },
  { c: 'B', q: { text: 'Cum punem vopseaua cu buretele prin șablon?', var: ['tamponăm ușor', 'frecăm tare', 'turnăm mult'], corect: 'tamponăm ușor', bine: 'Corect! Tamponând ușor, vopseaua nu intră pe sub marginea șablonului.', rau: 'La șablon tamponăm ușor, cu puțină vopsea, nu frecăm.' } },
  { c: 'B', poza: 'arata', t: 'Când vopseaua s-a uscat, un adult calcă desenul pe dos, cu fierul de călcat. Așa culoarea se fixează și nu iese la spălare.' },
  { c: 'C', poza: 'bucuros', t: 'Pe sacoșa mea am ștampilat un chenar de frunze. Cu ea merg la cumpărături, în loc de punga de plastic!' },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ceramica este lut ars în cuptor. În țara noastră, la Horezu, olarii decorează farfurii și străchini cu cocoși, stele, spirale și flori.', s: { obiecte: rand([['farfurie', '🍽️', 'farfurie'], ['cocos', '🐓', 'cocoșul de Horezu']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Noi pictăm pe o cană sau pe o farfurie albă, cu markere sau culori pentru ceramică. Întâi facem schița pe o hârtie. Ștergem vasul cu o cârpă, ca să nu aibă praf sau grăsime.' },
  { c: 'B', poza: 'arata', t: 'Pictăm doar pe partea din afară, departe de buza cănii, unde punem gura. Unele culori se fixează la cuptor. Atunci un adult coace cana, după instrucțiunile de pe ambalaj.' },
  { c: 'B', q: { text: 'Cine pune cana pictată în cuptor?', var: ['un adult', 'copilul', 'colegul de bancă'], corect: 'un adult', bine: 'Bravo! Cuptorul e fierbinte, așa că se ocupă un adult.', rau: 'Cana o pune la cuptor un adult, după instrucțiuni.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: alegem un motiv și îl repetăm, îl alternăm sau facem un chenar. Pe textile lucrăm cu culori textile și cu un carton înăuntru. Pe ceramică pictăm doar pe exterior, iar cuptorul și fierul de călcat rămân la adult.', s: { obiecte: [], card: { titlu: '⭐ Decorăm', randuri: ['Motivul se repetă, alternează sau face un chenar', 'Textile: carton înăuntru, culori textile, fixate la călcat', 'Ștampila apasă motivul, șablonul îl lasă să treacă prin gol', 'Ceramica: pictez pe exterior, adultul o coace'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Motivul se repetă sau alternează. În tricou punem carton. La șablon tamponăm cu buretele. Pe cană pictăm doar pe exterior.' });
  return [
    e('O formă simplă care se repetă într-un decor se numește...', null, 'motiv', ['tipar', 'suport']),
    e('🌼🍃🌼🍃 Motivele care vin pe rând, unul după altul, sunt...', 'Floare, frunză, floare, frunză. Cum sunt așezate motivele?', 'alternate', ['amestecate', 'șterse']),
    e('👕 În interiorul tricoului punem un...', 'Ce punem în interiorul tricoului când îl pictăm?', 'carton', ['burete ud', 'pahar']),
    e('Prin golul unui șablon, vopseaua o punem cu...', null, 'buretele', ['ciocanul', 'foarfeca']),
    e('🐓 Olarii din Horezu pictează adesea pe farfurii un...', 'Ce pictează adesea olarii din Horezu pe farfurii?', 'cocoș', ['avion', 'robot']),
    e('Pe o cană pictăm doar...', null, 'pe exterior', ['pe buza cănii', 'în interior']),
  ];
}
