// Arte vizuale și abilități practice, clasa I: păpuși pe băț (cu două fețe), decorul care arată locul
// poveștii, scena dintr-o cutie, rolurile și spectacolul (Capra cu trei iezi, poveste populară). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-papusi-teatru', titlu: 'Păpuși pe băț și decoruri', icon: '🎭', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-papusi-teatru'] };
export const CAPITOLE = ['Pornim', 'Păpușa pe băț', 'Decorul', 'Scena', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am făcut păpuși. Azi pregătim un teatru adevărat: păpuși pe băț, decoruri și o scenă!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alegem povestea Capra cu trei iezi. Fiecare personaj primește o păpușă pe băț: capra, cei trei iezi și lupul.', s: { obiecte: rand([['capra', '🐐', 'capra'], ['ied1', '🐐', 'ied'], ['ied2', '🐐', 'ied'], ['ied3', '🐐', 'ied'], ['lup', '🐺', 'lupul']], 150, { m: 70 }) } },
  { c: 'B', poza: 'arata', t: 'Desenăm personajul mare, pe carton tare, îl colorăm cu culori vii și îl decupăm. Pe spate lipim un băț lung, ca să îl ținem de jos.', s: { obiecte: coloanaCuv([['p1', '1. Desenez mare, pe carton'], ['p2', '2. Colorez viu și decupez'], ['p3', '3. Lipesc bățul pe spate']], 110) } },
  { c: 'B', q: { text: 'De ce desenăm personajul mare și colorat?', var: ['să îl vadă publicul', 'să fie greu', 'să nu încapă'], corect: 'să îl vadă publicul', bine: 'Corect! Și spectatorii din ultimul rând trebuie să îl vadă.', rau: 'Îl facem mare și colorat ca să îl vadă tot publicul.' } },
  { c: 'B', poza: 'arata', t: 'Un truc: desenăm personajul pe ambele fețe. Pe o față e vesel, pe cealaltă e trist. Întoarcem bățul și personajul își schimbă chipul!', s: { obiecte: rand([['vesel', '😊', 'față'], ['trist', '😢', 'spate']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum arătăm că personajul s-a întristat?', var: ['întoarcem păpușa', 'o aruncăm', 'o ascundem'], corect: 'întoarcem păpușa', bine: 'Bravo! Pe spatele păpușii e chipul trist.', rau: 'Întoarcem păpușa pe fața cu chipul trist.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Decorul ne arată unde se petrece povestea. Pentru Capra cu trei iezi pictăm căsuța caprei și pădurea.', s: { obiecte: rand([['brad1', '🌲'], ['casa', '🏠'], ['brad2', '🌲']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Fundalul mare stă în spate. Copacii îi decupăm separat și îi lipim pe un suport, ca să stea în picioare în fața lui.' },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac și o lună, pentru când se face noapte?' },
  { c: 'B', poza: 'bucuros', t: 'Bună idee! Decorul se poate schimba: punem soarele când e zi și luna când e noapte.', s: { obiecte: rand([['soare', '☀️', 'zi'], ['luna', '🌙', 'noapte']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Ce ne arată decorul?', var: ['locul poveștii', 'cât e ceasul', 'numele autorului'], corect: 'locul poveștii', bine: 'Corect! Decorul ne spune unde se petrece povestea.', rau: 'Decorul arată locul unde se petrece povestea.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Scena o facem dintr-o cutie mare. Un adult taie în ea o fereastră. Păpușarii stau ascunși în spatele cutiei și țin păpușile deasupra.', s: { obiecte: rand([['cutie', '📦', 'scena'], ['masca', '🎭', 'spectacol']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Ne împărțim rolurile: cine e capra, cine e lupul, cine schimbă decorul. Vorbim tare și clar, iar la final ieșim toți și ne înclinăm.' },
  { c: 'C', poza: 'bucuros', t: 'Eu schimb decorul și aprind luna pe cer!' },
  { c: 'B', q: { text: 'Unde stau păpușarii în timpul spectacolului?', var: ['ascunși după scenă', 'în fața publicului', 'acasă'], corect: 'ascunși după scenă', bine: 'Bravo! Publicul vede doar păpușile.', rau: 'Păpușarii stau ascunși în spatele scenei.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: păpușa pe băț poate avea două fețe, decorul arată locul poveștii, iar fiecare are un rol în spectacol.', s: { obiecte: [], card: { titlu: '⭐ Teatrul nostru de păpuși', randuri: ['Păpuși pe băț, cu două fețe', 'Decorul: unde se petrece povestea', 'Scena din cutie · roluri · plecăciune'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Decorul arată locul poveștii. Păpușa pe băț o ținem de jos, de băț. Scena se face dintr-o cutie mare.' });
  return [
    e('Ce ne arată decorul unui spectacol?', null, 'locul poveștii', ['numele actorilor', 'prețul biletului']),
    e('🐐 Păpușa pe băț o ținem de...', 'De unde ținem păpușa pe băț?', 'bățul de jos', ['urechi', 'coadă']),
    e('😊 Ca personajul să își schimbe chipul, întoarcem...', 'Ca personajul să își schimbe chipul, ce întoarcem?', 'păpușa', ['decorul', 'cutia']),
    e('🌙 Ca să arătăm că e noapte, punem în decor...', 'Ca să arătăm că e noapte, ce punem în decor?', 'luna', ['soarele', 'curcubeul']),
    e('Scena pentru păpuși o putem face dintr-o...', null, 'cutie mare', ['găleată', 'sticlă']),
    e('La finalul spectacolului, păpușarii...', null, 'se înclină', ['fug', 'se ceartă']),
  ];
}
