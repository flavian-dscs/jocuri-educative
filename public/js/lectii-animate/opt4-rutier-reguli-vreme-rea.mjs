// Opțional „Educație pentru prevenirea riscului rutier”, clasa a IV-a: Drumul spre școală pe vreme rea
// (reguli ale deplasării în condiții speciale, evitarea riscului, conduita preventivă: pregătirea, traseul, ploaia, zăpada și poleiul). Profesor: Semi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'opt4-rutier-reguli-vreme-rea', titlu: 'Drumul spre școală pe vreme rea: reguli', icon: '🌧️', clasa: 4, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-prevenirea-riscului-rutier-reguli-vreme-rea'] };
export const CAPITOLE = ['Pornim', 'Pregătirea', 'Pe drum, pe ploaie', 'Zăpada și poleiul', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const PREG = [
  et('p1', '⏰ plec mai devreme', 312, 60, '#bfdbfe', 24),
  et('p2', '👟 încălțăminte care nu alunecă', 312, 130, '#bfdbfe', 24),
  et('p3', '🦺 haine deschise, reflectorizante', 312, 200, '#bfdbfe', 24),
  et('p4', '🗺️ traseul cel mai sigur', 312, 270, '#bfdbfe', 24),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi facem împreună un plan pentru drumul spre școală atunci când plouă, ninge sau e polei.', s: { obiecte: [{ k: 'scoala', e: '🏫', x: 450, y: 160, m: 130 }, { k: 'ploaie', e: '🌧️', x: 180, y: 110, m: 100 }, { k: 'copil', e: '🧒', x: 180, y: 240, m: 80 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pe vreme rea mă grăbesc mereu, ca să nu mă ud. E bine așa?' },
  { c: 'B', poza: 'arata', t: 'Graba este chiar cel mai mare risc. Pe vreme rea, totul merge mai încet: noi, mașinile, autobuzele. De aceea, regula cea mai importantă este: mai încet și mai atent.', s: { obiecte: [{ k: 'melc', e: '🐢', x: 200, y: 160, m: 110 }, et('regula', 'mai încet, mai atent', 430, 160, '#fde68a', 28)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pregătirea începe de acasă. Ne uităm cum e vremea și plecăm mai devreme, ca să nu alergăm. Alegem încălțăminte cu talpă care nu alunecă și haine deschise la culoare, cu benzi reflectorizante.', s: { obiecte: PREG } },
  { c: 'B', poza: 'arata', t: 'Împreună cu părinții, alegem traseul cel mai sigur, chiar dacă e puțin mai lung: cu trotuare late, cu treceri de pietoni și semafoare, pe străzi luminate.', s: { obiecte: cu(PREG, 'p4', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar pe scurtătura din spatele blocurilor ajung mai repede.' },
  { c: 'B', poza: 'arata', t: 'Scurtăturile au adesea noroi, gropi ascunse sub apă sau gheață și nu au treceri de pietoni. Pe vreme rea, drumul cunoscut și sigur e mereu alegerea bună.', s: { obiecte: [et('scurt', '🚧 scurtătura: noroi, gheață, fără treceri', 312, 110, '#fecdd3', 24), et('sigur', '✅ drumul sigur: trotuar, treceri, lumină', 312, 230, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Afară e polei. Când pleci spre școală?', var: ['mai devreme, ca să nu mă grăbesc', 'în ultimul minut, în fugă', 'la fel ca vara, alergând'], corect: 'mai devreme, ca să nu mă grăbesc', bine: 'Bravo! Când ai timp, mergi liniștit și atent.', rau: 'Pe polei, fuga ne poate face să alunecăm sau să traversăm neatent. Plecăm mai devreme și mergem liniștiți.' }, s: { obiecte: PREG } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe ploaie, mergem pe trotuar, cât mai departe de bordură. Mașinile care trec prin bălți ne pot stropi. Ocolim bălțile mari, fiindcă sub apă se poate ascunde o groapă.', s: { obiecte: [{ k: 'masina', e: '🚗', x: 140, y: 280, m: 90 }, { k: 'balta', e: '💦', x: 300, y: 270, m: 70 }, { k: 'copil', e: '🧒', x: 470, y: 130, m: 90 }, et('dep', 'departe de bordură', 470, 230, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'Gluga și umbrela ne pot acoperi privirea. O pelerină de ploaie colorată, care ne lasă capul liber să ne uităm în jur, este o alegere foarte bună.', s: { obiecte: [{ k: 'umbrela', e: '☂️', x: 200, y: 160, m: 110 }, { k: 'pelerina', e: '🧥', x: 430, y: 160, m: 110 }, et('priv', '👀 capul liber, privirea liberă', 312, 290, '#bbf7d0', 24)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu am o umbrelă transparentă. Prin ea văd aproape tot!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Umbrela transparentă te lasă să vezi mașinile. Ține-o totuși deasupra capului, nu în fața ochilor. Iar dacă bate vântul tare, o închizi și îți pui pelerina.', s: { obiecte: [{ k: 'umbrela', e: '☂️', x: 312, y: 150, m: 130 }, et('sus', '⬆️ deasupra capului, nu în fața ochilor', 312, 290, '#bbf7d0', 22)] } },
  { c: 'B', poza: 'arata', t: 'La traversare, pe ploaie, ne oprim pe trotuar și ne uităm mai mult. Nu pornim până când mașinile nu s-au oprit de tot. Pe drumul ud, o mașină are nevoie de mai mult loc ca să frâneze.', s: { obiecte: [et('t1', '✋ mă opresc pe trotuar', 312, 80, '#fde68a', 24), et('t2', '👀 aștept să oprească de tot', 312, 170, '#fde68a', 24), et('t3', '🚶 trec pe zebră, fără să alerg', 312, 260, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'O mașină se apropie de trecere pe drumul ud. Ce faci?', var: ['aștept să oprească de tot', 'pornesc, sigur o să frâneze', 'traversez în fugă'], corect: 'aștept să oprească de tot', bine: 'Corect! Pe drumul ud, mașina se poate opri mai târziu decât crezi.', rau: 'Pe ploaie, mașina frânează mai greu. Pornim doar după ce s-a oprit de tot.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Iarna, pe zăpadă și pe polei, facem pași mici și apăsați, ca un pinguin. Ținem mâinile libere, nu în buzunare, ca să ne putem echilibra.', s: { obiecte: [{ k: 'ping', e: '🐧', x: 200, y: 160, m: 120 }, et('pasi', '👣 pași mici', 440, 110, '#bfdbfe', 24), et('maini', '🙌 mâinile libere', 440, 210, '#bfdbfe', 24)] } },
  { c: 'B', poza: 'arata', t: 'Nu ne dăm pe gheață pe trotuar și nu ne jucăm cu sania lângă stradă. Nu aruncăm cu zăpadă spre mașini. Și nu stăm sub streșini, de unde pot cădea țurțuri sau zăpadă.', s: { obiecte: [{ k: 'sanie', e: '🛷', x: 130, y: 160, m: 90, tai: true }, { k: 'bulgare', e: '⛄', x: 312, y: 160, m: 90, tai: true }, { k: 'casa', e: '🏠', x: 494, y: 160, m: 90 }, et('tur', 'departe de streșini', 494, 270, '#fde68a', 22)] } },
  { c: 'C', poza: 'gandeste', t: 'Lângă trecerea de la școală, plugul a făcut un munte de zăpadă. Nu se mai vede nimic după el!' },
  { c: 'B', poza: 'arata', t: 'Grămezile de zăpadă te ascund de șoferi, iar pe tine te împiedică să vezi mașinile. Nu traversezi din spatele lor. Mergi până unde vezi bine strada și unde și șoferii te văd.', s: { obiecte: [{ k: 'munte', e: '🏔️', x: 230, y: 170, m: 120 }, { k: 'copil', e: '🧒', x: 120, y: 200, m: 70, tai: true }, et('vad', '👀 trec unde văd și sunt văzut', 400, 280, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Cum mergi pe trotuarul cu polei?', var: ['cu pași mici, cu mâinile libere', 'alunecând ca pe patinoar', 'în fugă, cu mâinile în buzunare'], corect: 'cu pași mici, cu mâinile libere', bine: 'Bravo! Pașii mici te țin în echilibru.', rau: 'Fuga și alunecarea te pot trânti, chiar lângă stradă. Mergem cu pași mici și cu mâinile libere.' } },
  { c: 'B', q: { text: 'Unde NU traversezi iarna?', var: ['din spatele unei grămezi de zăpadă', 'pe trecerea de pietoni', 'la semafor, la verde'], corect: 'din spatele unei grămezi de zăpadă', bine: 'Corect! Acolo nici tu nu vezi mașinile, nici șoferii nu te văd.', rau: 'Trecerea de pietoni și semaforul sunt locuri bune. Periculos e să ieși din spatele unei grămezi de zăpadă.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează, împreună cu un adult, harta drumului tău spre școală. Marchează cu verde locurile sigure: trecerile și semafoarele. Marchează cu roșu locurile la care trebuie să fii mai atent pe ploaie sau pe zăpadă.', s: { obiecte: [{ k: 'harta', e: '🗺️', x: 180, y: 170, m: 120 }, et('verde', '🟢 locuri sigure', 430, 120, '#bbf7d0', 24), et('rosu', '🔴 atenție mai mare', 430, 220, '#fecdd3', 24)] } },
  { c: 'C', poza: 'bucuros', t: 'Pe harta mea, colțul cu grămada de zăpadă e roșu, iar semaforul de lângă școală e verde!' },
  { c: 'B', q: { text: 'Ce încălțăminte e potrivită pe zăpadă?', var: ['cu talpă care nu alunecă', 'cu talpă netedă', 'papucii de casă'], corect: 'cu talpă care nu alunecă', bine: 'Perfect! O talpă bună te ține pe picioare.', rau: 'Pe talpa netedă alunecăm ușor. Alegem încălțăminte cu talpă care nu alunecă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte regulile pentru drumul pe vreme rea!', s: { obiecte: [], card: { titlu: '⭐ Pe vreme rea', randuri: ['Plec mai devreme și nu mă grăbesc', 'Aleg traseul sigur, nu scurtătura', 'Merg departe de bordură', 'Traversez doar după ce mașinile au oprit de tot', 'Pe polei: pași mici, mâinile libere'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Pe vreme rea plecăm mai devreme, mergem mai încet și suntem mai atenți.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care e cea mai importantă regulă pe vreme rea?', 'mai încet și mai atent', ['mai repede, ca să nu mă ud', 'pe scurtătură']),
    e('Pe vreme rea, plecăm de acasă...', 'mai devreme', ['mai târziu', 'în fugă']),
    e('Ce traseu alegem?', 'cel mai sigur', ['cel mai scurt, prin noroi', 'pe unde nu e nimeni']),
    e('Pe ploaie, mergem pe trotuar...', 'departe de bordură', ['pe marginea bordurii', 'prin bălți']),
    e('De ce ocolim bălțile mari?', 'pot ascunde o groapă', ['sunt prea frumoase', 'sunt reci']),
    e('Pe polei, mâinile le ținem...', 'libere', ['în buzunare', 'la spate']),
    e('Ce nu facem lângă stradă iarna?', 'nu ne dăm cu sania', ['nu purtăm mănuși', 'nu mergem cu un adult']),
    e('De unde pot cădea țurțuri?', 'de pe streșini', ['din trotuar', 'de pe semafor']),
    e('Când traversăm pe drumul ud?', 'după ce mașinile au oprit de tot', ['cât timp mașinile încă frânează', 'oricând']),
    e('Ce ne lasă privirea liberă pe ploaie?', 'pelerina care lasă capul liber', ['gluga trasă pe ochi', 'umbrela ținută în față']),
  ];
}
