// Arte vizuale și abilități practice, clasa I: modelajul în plastilină, lut și aluat; procedee noi
// (scobire, ciupire, alungire, îmbinare) și volumul figurinei, privit din toate părțile. Profesor: Penso.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-modelaj', titlu: 'Modelajul: forma și volumul', icon: '🏺', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-modelaj-forma-volum'] };
export const CAPITOLE = ['Pornim', 'Materialele', 'Procedee noi', 'Volumul', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi suntem din nou sculptori. Știm deja să facem bile, suluri și turte. Acum învățăm procedee noi!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Putem modela plastilină, lut sau aluat. Lutul este un pământ moale, care se întărește când se usucă. Din el olarul face oale.', s: { obiecte: rand([['plastilina', '🟠', 'plastilină'], ['lut', '🏺', 'lut'], ['aluat', '🥨', 'aluat']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Aluatul de modelaj îl facem din făină, sare și apă, împreună cu un adult. Nu se mănâncă, chiar dacă seamănă cu aluatul de pâine!', s: { obiecte: rand([['faina', '🌾', 'făină'], ['sare', '🧂', 'sare'], ['apa', '💧', 'apă']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Din ce facem aluatul de modelaj?', var: ['făină, sare, apă', 'nisip și pietre', 'hârtie și lipici'], corect: 'făină, sare, apă', bine: 'Corect! Făina, sarea și apa fac un aluat moale.', rau: 'Aluatul de modelaj se face din făină, sare și apă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Scobirea: apăsăm cu degetul mare în mijlocul unei bile și o rotim încet. Bila devine un vas sau un cuib.', s: { obiecte: [{ k: 'bila', e: '🟤', x: 180, y: 150, m: 90 }, { k: 'sageata', w: '➜', x: 312, y: 150, m: 50 }, { k: 'cuib', e: '🪹', x: 444, y: 150, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Ciupirea: prindem plastilina între două degete și tragem puțin. Așa ies urechi, un cioc sau o coadă.', s: { obiecte: rand([['pisica', '🐱', 'urechi'], ['pasare', '🐤', 'cioc']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Alungirea: rulăm mai mult un capăt al sulului, ca să se subțieze. Așa facem un morcov sau coada unui șoricel.', s: { obiecte: rand([['morcov', '🥕'], ['soricel', '🐭']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Cum facem un cuib dintr-o bilă?', var: ['o scobim cu degetul', 'o turtim tare', 'o tăiem'], corect: 'o scobim cu degetul', bine: 'Bravo! Degetul mare face scobitura din mijloc.', rau: 'Apăsăm cu degetul mare în mijloc: o scobim.' } },
  { c: 'B', poza: 'arata', t: 'Îmbinarea: lipim piesele una de alta. Apăsăm bine și netezim locul cu degetul, ca să nu se desprindă.' },
  { c: 'C', poza: 'bucuros', t: 'Ariciului meu îi pun țepi din bucățele de pai!', s: { obiecte: [{ k: 'arici', e: '🦔', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Putem adăuga și semințe, boabe de fasole sau nasturi pentru ochi.' },
  { c: 'B', q: { text: 'Ce facem ca piesele lipite să nu cadă?', var: ['apăsăm și netezim', 'suflăm în ele', 'le udăm mult'], corect: 'apăsăm și netezim', bine: 'Corect! Așa piesele se prind bine.', rau: 'Apăsăm piesele una pe alta și netezim locul.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'O figurină modelată are volum. O privim din față, din spate și din lateral. O întoarcem des, ca să iasă frumoasă din toate părțile.', s: { obiecte: [{ k: 'figurina', e: '🧸', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'De ce întoarcem des figurina?', var: ['privim toate părțile', 'să se răcească', 'să o stricăm'], corect: 'privim toate părțile', bine: 'Bravo! O figurină spațială trebuie să fie frumoasă din toate părțile.', rau: 'O întoarcem ca să o vedem și să o lucrăm din toate părțile.' } },
  { c: 'B', poza: 'arata', t: 'La final, lucrarea din lut sau din aluat o lăsăm să se usuce. Apoi o putem picta. Strângem planșeta și ne spălăm pe mâini.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: scobim, ciupim, alungim și îmbinăm. Iar figurina o privim din toate părțile, pentru că are volum.', s: { obiecte: [], card: { titlu: '⭐ Modelajul', randuri: ['Scobesc · ciupesc · alungesc', 'Îmbin: apăs și netezesc', 'Volumul: privesc din toate părțile'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Scobim cu degetul mare, ciupim cu două degete, alungim rulând un capăt, îmbinăm apăsând și netezind.' });
  return [
    e('🪹 Ca să facem un cuib dintr-o bilă, o...', 'Ca să facem un cuib dintr-o bilă, ce facem cu ea?', 'scobim', ['ciupim', 'alungim']),
    e('🐱 Urechile pisicii le scoatem prin...', 'Prin ce procedeu scoatem urechile pisicii?', 'ciupire', ['scobire', 'pulverizare']),
    e('🥕 Morcovul îl subțiem la un capăt prin...', 'Prin ce procedeu subțiem morcovul la un capăt?', 'alungire', ['scobire', 'tamponare']),
    e('🏺 Ce material se întărește când se usucă?', 'Ce material se întărește când se usucă?', 'lutul', ['apa', 'ața']),
    e('Aluatul de modelaj se face din făină, apă și...', null, 'sare', ['zahăr', 'ciocolată']),
    e('O figurină modelată are...', null, 'volum', ['doar contur', 'pagini']),
  ];
}
