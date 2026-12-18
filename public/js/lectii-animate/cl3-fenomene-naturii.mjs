// Științe ale naturii, clasa a III-a: Fenomene ale naturii explicate – cum se formează ploaia, ninsoarea (fulgi cu șase brațe) și grindina; de unde vine vântul (aerul cald urcă, cel rece îi ia locul; girueta și anemometrul); fulgerul (descărcare electrică), tunetul, numărarea secundelor și regulile de siguranță. Profesor: Labo.
// Sunetele (ploaie, vânt, tunet) sunt în /audio/sunete/natura/.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-fenomene-naturii', titlu: 'Fenomenele naturii: cum se formează', icon: '⛈️', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-fenomene-naturii'] };
export const CAPITOLE = ['Pornim', 'Ploaia și ninsoarea', 'Vântul', 'Fulgerul și tunetul', 'Regula'];

const S = (n) => `natura/${n}.mp3`;
const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const NOR = [
  { k: 'n1', e: '☁️', x: 312, y: 70, m: 100 },
  et('n2', 'picături mici se unesc', 312, 170, '#e5e7eb'),
  et('n3', 'devin grele și cad', 312, 230, '#bfdbfe'),
  ...rand([['n4', '🌧️', 'ploaie'], ['n5', '❄️', 'zăpadă'], ['n6', '🧊', 'grindină']], 320, { m: 54 }),
];
const VANT = [
  { k: 'v1', e: '☀️', x: 312, y: 50, m: 60 },
  et('v2', 'aerul cald urcă ↑', 200, 150, '#fecdd3', 24),
  et('v3', '→ aerul rece vine în locul lui', 330, 250, '#bfdbfe', 24),
  { k: 'v4', e: '🌬️', l: 'vântul', x: 312, y: 340, m: 60 },
];
const SECUNDE = [
  { k: 's1', e: '⚡', l: 'vezi fulgerul', x: 130, y: 120, m: 90 },
  et('s2', 'numeri: 1, 2, 3...', 312, 120, '#fde68a', 26),
  { k: 's3', e: '🔊', l: 'auzi tunetul', x: 494, y: 120, m: 90 },
  et('s4', '3 secunde ≈ 1 kilometru', 312, 280, '#bbf7d0', 30),
];
const SIGURANTA = [
  et('z1', 'stăm în casă sau în mașină', 312, 70, '#bbf7d0', 24),
  et('z2', 'ieșim din apă', 312, 140, '#bbf7d0', 24),
  et('z3', 'nu stăm sub un copac singuratic', 312, 210, '#fecdd3', 24),
  et('z4', 'nu ne adăpostim lângă stâlpi', 312, 280, '#fecdd3', 24),
  et('z5', 'pe câmp: ne ghemuim jos', 312, 350, '#fde68a', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Cunoști deja ploaia, ninsoarea, vântul, fulgerul și tunetul. Azi aflăm cum se formează fiecare și cum ne ferim de furtună.' },
  { c: 'C', poza: 'gandeste', t: 'De ce plouă uneori, iar alteori ninge?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Norii sunt făcuți din picături de apă foarte mici. Ele se lovesc și se unesc în picături tot mai mari. Când devin prea grele ca să mai plutească, cad: plouă. Ascultă!', sunet: S('ploaie'), s: { obiecte: NOR.slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Când în nor e foarte frig, vaporii se transformă direct în cristale mici de gheață. Cristalele se lipesc și formează fulgi de zăpadă. Privit cu lupa, fiecare fulg are șase brațe, și nu găsești doi fulgi la fel.', s: { obiecte: [...NOR.slice(0, 3), { k: 'fu', e: '❄️', l: 'șase brațe', x: 312, y: 320, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'Grindina cade mai ales vara, din norii de furtună. Acolo, curenții puternici de aer urcă picăturile foarte sus, unde îngheață. Ele cad și urcă de mai multe ori, crescând strat după strat, până devin boabe de gheață.', s: { obiecte: NOR } },
  { c: 'B', q: { text: 'De ce cad picăturile din nor?', var: ['devin prea grele', 'le împinge soarele', 'se topesc'], corect: 'devin prea grele', bine: 'Bravo! Picăturile se unesc, cresc și, când sunt prea grele, cad.', rau: 'Picăturile mici plutesc. Când se unesc și devin prea grele, cad ca ploaie.' }, s: { obiecte: NOR } },
  { c: 'B', q: { text: 'Câte brațe are un fulg de zăpadă?', var: ['șase', 'patru', 'opt'], corect: 'șase', bine: 'Corect! Toți fulgii au șase brațe, dar fiecare e altfel desenat.', rau: 'Privit cu lupa, orice fulg de zăpadă are șase brațe.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vântul este aerul care se mișcă. Dar de ce se mișcă? Soarele încălzește pământul, iar acesta încălzește aerul de deasupra. Aerul cald e mai ușor și urcă. În locul lui vine aer mai rece. Așa se naște vântul. Ascultă!', sunet: S('vant'), s: { obiecte: VANT } },
  { c: 'B', poza: 'arata', t: 'La malul mării, ziua, nisipul se încălzește mai repede decât apa. Aerul de deasupra plajei urcă, iar dinspre mare vine o adiere răcoroasă, numită briză.', s: { obiecte: rand([['b1', '🏖️', 'plaja caldă'], ['b2', '⬅️', 'briza'], ['b3', '🌊', 'marea răcoroasă']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Meteorologii, oamenii care studiază vremea, măsoară vântul. Girueta arată din ce parte bate. Anemometrul, cu căușe care se învârt, arată cât de repede bate. Vântul foarte puternic se numește vijelie.', s: { obiecte: [et('m1', 'girueta: direcția', 180, 130, '#bfdbfe', 26), et('m2', 'anemometrul: viteza', 444, 130, '#bfdbfe', 26), { k: 'm3', e: '🌪️', l: 'vijelia', x: 312, y: 280, m: 90 }] } },
  { c: 'B', q: { text: 'Ce instrument arată direcția vântului?', var: ['girueta', 'anemometrul', 'termometrul'], corect: 'girueta', bine: 'Bravo! Girueta se întoarce și arată din ce parte bate vântul.', rau: 'Anemometrul arată viteza, termometrul temperatura. Girueta arată direcția.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În norii de furtună, picăturile și bucățelele de gheață se freacă și se încarcă cu electricitate. Când se adună prea multă, ea sare dintr-o dată, de la un nor la altul sau până la pământ. Aceasta este fulgerul, o scânteie uriașă.', s: { obiecte: [{ k: 'f1', e: '⛈️', x: 312, y: 90, m: 110 }, { k: 'f2', e: '⚡', l: 'fulgerul', x: 312, y: 260, m: 100 }] } },
  { c: 'B', poza: 'arata', t: 'Fulgerul încălzește aerul de pe drumul lui mai tare decât suprafața Soarelui. Aerul se dilată brusc, adică se umflă dintr-o dată, și se aude un bubuit puternic: tunetul. Ascultă!', sunet: S('tunet'), s: { obiecte: [{ k: 'f2', e: '⚡', l: 'fulgerul', x: 200, y: 150, m: 100 }, { k: 'f3', e: '🔊', l: 'tunetul', x: 424, y: 150, m: 100 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce vedem întâi fulgerul și abia apoi auzim tunetul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că lumina ajunge la noi aproape imediat, iar sunetul merge mai încet. Când vezi fulgerul, numără secundele până la tunet. Cam la fiecare trei secunde, furtuna e cu un kilometru mai departe.', s: { obiecte: SECUNDE } },
  { c: 'B', q: { text: 'Numeri șase secunde între fulger și tunet. Cât de departe e furtuna?', var: ['cam doi kilometri', 'cam șase kilometri', 'chiar deasupra'], corect: 'cam doi kilometri', bine: 'Perfect! Șase secunde înseamnă de două ori câte trei: cam doi kilometri.', rau: 'La fiecare trei secunde, un kilometru. Șase secunde: cam doi kilometri.' }, s: { obiecte: SECUNDE } },
  { c: 'B', poza: 'arata', t: 'Fulgerul lovește de obicei locurile cele mai înalte. De aceea, pe furtună nu stăm sub un copac singuratic și ieșim imediat din apă. Cel mai sigur este în casă sau într-o mașină închisă. Clădirile au pe acoperiș paratrăsnet, care duce fulgerul în pământ.', s: { obiecte: SIGURANTA } },
  { c: 'B', q: { text: 'Te prinde furtuna în parc. Unde te adăpostești?', var: ['într-o clădire', 'sub un copac înalt', 'lângă un stâlp'], corect: 'într-o clădire', bine: 'Bravo! O clădire te apără de fulger. Copacii și stâlpii înalți atrag fulgerul.', rau: 'Fulgerul lovește locurile înalte, ca un copac sau un stâlp. Te adăpostești într-o clădire.' }, s: { obiecte: SIGURANTA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se formează fenomenele naturii și cum ne păzim de furtună.', s: { obiecte: [], card: { titlu: '⭐ Fenomenele naturii', randuri: ['Ploaia: picăturile din nor se unesc și cad. Zăpada: cristale de gheață.', 'Vântul: aerul cald urcă, iar aerul rece îi ia locul.', 'Fulgerul: o scânteie uriașă. Tunetul: aerul încins care bubuie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Ploaia cade din picăturile unite în nor. Vântul e aer în mișcare. Fulgerul e o scânteie uriașă, iar tunetul e zgomotul ei.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Din ce sunt făcuți norii?', 'picături mici de apă', ['fum', 'vată']),
    e('Ce instrument măsoară viteza vântului?', 'anemometrul', ['girueta', 'busola'], 'Anemometrul are căușe care se învârt mai repede când vântul e mai tare.'),
    e('Când cade de obicei grindina?', 'vara, la furtună', ['iarna, pe ger', 'toamna, pe ceață'], 'Grindina se formează vara, în norii de furtună.'),
    e('Ce ajunge mai repede la noi?', 'lumina fulgerului', ['sunetul tunetului'], 'Lumina merge mult mai repede decât sunetul, de aceea vedem întâi fulgerul.'),
    e('Ce duce fulgerul în pământ, fără pagube?', 'paratrăsnetul', ['antena', 'girueta'], 'Paratrăsnetul de pe acoperiș duce fulgerul în pământ.'),
    e('Cum se numește adierea care vine dinspre mare ziua?', 'briză', ['vijelie', 'grindină'], 'Ziua, plaja se încălzește mai repede, iar dinspre mare vine briza.'),
  ];
}
