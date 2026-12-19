// Educație fizică, clasa a II-a (varianta Completă): alergarea șerpuită, alergarea peste obstacole și săritura la
// coardă, pe larg – încălzirea înainte (mers, alergare ușoară, rotiri de glezne și încheieturi, sărituri mici) și
// oprirea la durere; jalonul și alergarea șerpuită (pași mici, aplecarea spre interior, privirea la jalonul următor);
// obstacolele mici (din alergare, genunchiul sus, același număr de pași între obstacole); coarda (alegerea lungimii,
// coatele lângă corp, rotirea din încheieturi, săritura mică pe vârfuri, întâi pe ambele picioare, apoi alternat);
// exersăm cu corecturi; capcane (aterizarea pe călcâie, șiretul dezlegat, prea aproape de colegi, suprafața udă,
// coarda la gât); aplicăm: jurnalul de sărituri (numărare pe grupe de câte cinci, progresul față de noi înșine),
// traseul-ștafetă și revenirea. Doar afară sau la sală. Profesor: Iepu.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-alergare-coarda-complet', baza: 'cl2-sport-alergare-coarda', titlu: 'Alergare șerpuită, obstacole și coarda', icon: '🪢', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['2-educatie-fizica-alergare-sarituri-coarda'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
// obiecte de numărat, în grupe de câte 5: după al cincilea lăsăm un spațiu mai mare
const grupe = (p, e, n, y, m = 40) => {
  const pas = m + 10, gol = 30;
  const lat = n * pas - 10 + Math.floor((n - 1) / 5) * gol;
  return Array.from({ length: n }, (_, i) => ({ k: `${p}${i}`, e, m, y, x: Math.round(312 - lat / 2 + m / 2 + i * pas + Math.floor(i / 5) * gol) }));
};

const INCALZ = coloanaCuv([['i1', '🚶 mers'], ['i2', '🏃 alergare ușoară'], ['i3', '🦶 rotim încet gleznele'], ['i4', '✋ rotim încheieturile'], ['i5', '⬆️ sărituri mici pe loc']], 60, { m: 23, bg: '#bbf7d0' }, 70);
// cinci jaloane în linie și alergătorul, care trece când pe stânga, când pe dreapta
const jaloane = [0, 1, 2, 3, 4].map((i) => ({ k: `j${i}`, e: '🔺', m: 50, x: 152 + i * 90, y: 190 }));
const traseu = (x, y, alt = {}) => [...jaloane, { k: 'om', e: '🏃', m: 64, x, y, ...alt }];
const OBSTACOLE = [...[0, 1, 2].map((i) => ({ k: `o${i}`, w: '▬▬▬', m: 30, x: 200 + i * 130, y: 220 })), { k: 'om', e: '🏃', m: 70, x: 90, y: 190 }];
const COARDA = coloanaCuv([['c1', 'Coatele lângă corp'], ['c2', 'Rotesc din încheieturi'], ['c3', 'Sar mic, pe vârfuri'], ['c4', 'Genunchii ușor îndoiți']], 80, { m: 24 }, 75);
const IOANA = coloanaCuv([['g1', '❌ brațele întinse larg'], ['g2', '❌ rotește din umeri'], ['g3', '❌ sare foarte sus']], 110, { m: 24, bg: '#fee2e2' }, 80);
const IOANA_BINE = coloanaCuv([['g1', '✅ coatele lângă corp'], ['g2', '✅ rotește din încheieturi'], ['g3', '✅ sare mic, pe vârfuri']], 110, { m: 24, bg: '#bbf7d0' }, 80);
const CAPCANE = coloanaCuv([['x1', '❌ aterizez pe călcâie, genunchii întinși'], ['x2', '❌ sar în șosete sau cu șiretul dezlegat'], ['x3', '❌ sar lângă colegi sau lângă mobilă'], ['x4', '❌ alerg pe iarbă udă sau pe gresie'], ['x5', '❌ pun coarda în jurul gâtului']], 60, { m: 21, bg: '#fee2e2' }, 70);
const STAFETA = [
  ...[0, 1, 2, 3, 4].map((i) => ({ k: `sj${i}`, e: '🔺', m: 40, x: 162 + i * 75, y: 80 })),
  ...[0, 1, 2].map((i) => ({ k: `so${i}`, w: '▬▬▬', m: 26, x: 200 + i * 112, y: 180 })),
  { k: 'sc', e: '🪢', m: 70, x: 312, y: 290, l: '10 sărituri la coardă' },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi învățăm pe larg trei deprinderi: alergarea șerpuită, alergarea peste obstacole și săritura la coardă. Le facem doar afară sau la sala de sport, unde e loc destul.', s: { obiecte: rand([['jal', '🔺', 'jaloane'], ['obs', '🚧', 'obstacole'], ['coarda', '🪢', 'coarda']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Înainte de orice alergare ne încălzim. Mergem, apoi alergăm ușor. Rotim încet gleznele și încheieturile și facem câteva sărituri mici pe loc.', s: { obiecte: INCALZ } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă sar direct, fără încălzire?' },
  { c: 'B', poza: 'arata', t: 'Mușchii reci se pot întinde prea tare, iar atunci doare. De aceea încălzirea e mereu primul pas. Și dacă ne doare ceva sau ne amețim, ne oprim și îi spunem profesorului.' },
  { c: 'B', q: { text: 'Ce facem înainte de alergare și sărituri?', var: ['ne încălzim', 'stăm nemișcați', 'mâncăm bine'], corect: 'ne încălzim', bine: 'Corect! Încălzirea pregătește mușchii și încheieturile pentru efort.', rau: 'Înainte de efort ne încălzim: mers, alergare ușoară, rotiri și sărituri mici.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Jalonul este un con de plastic pus pe sol. Alergarea șerpuită înseamnă să alergăm printre jaloane, o dată pe stânga, o dată pe dreapta, ca un șarpe.', s: { obiecte: traseu(70, 190) } },
  { c: 'B', poza: 'arata', t: 'Lângă fiecare jalon facem pași mici și ne aplecăm puțin spre interiorul întoarcerii. Privim deja spre jalonul următor, nu la picioare.', s: { obiecte: traseu(287, 120) } },
  { c: 'B', poza: 'arata', t: 'Peste obstacolele mici, ca bastoanele puse pe sol sau gărdulețele joase, trecem din alergare. Ridicăm genunchiul și pășim peste, fără să ne oprim.', s: { obiecte: OBSTACOLE } },
  { c: 'B', poza: 'arata', t: 'Între obstacole facem mereu același număr de pași, de exemplu trei. Așa păstrăm ritmul și trecem de fiecare dată cu același picior înainte.', s: { obiecte: cu(OBSTACOLE, 'om', { x: 265, y: 150 }), creta: ['obstacol · 1, 2, 3 · obstacol'], cretaY: 320 } },
  { c: 'B', q: { text: 'Cum trecem peste un obstacol mic?', var: ['pășim peste, din alergare', 'ne oprim în fața lui', 'îl ocolim'], corect: 'pășim peste, din alergare', bine: 'Bravo! Din alergare, cu genunchiul sus, fără oprire.', rau: 'Nu ne oprim și nu-l ocolim. Pășim peste obstacol din alergare, ridicând genunchiul.' } },
  { c: 'B', poza: 'arata', t: 'Acum coarda. Întâi alegem coarda potrivită. Călcăm pe mijlocul ei cu ambele picioare: mânerele trebuie să ajungă aproape de subraț.', s: { obiecte: [{ k: 'coarda', e: '🪢', x: 312, y: 150, m: 130 }], creta: ['Mânerele ajung la subraț'], cretaY: 310 } },
  { c: 'B', poza: 'arata', t: 'Ținem mânerele ușor, cu coatele lângă corp. Rotim coarda din încheieturile mâinilor, nu din tot brațul. Sărim mic, pe vârfuri, cu genunchii ușor îndoiți, doar cât trece coarda pe sub tălpi.', s: { obiecte: COARDA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Întâi sărim pe ambele picioare, câte o săritură la fiecare rotire a corzii. Când ne iese, încercăm alternat, de pe un picior pe altul, ca la alergarea pe loc.', s: { obiecte: cu(COARDA, ['c3', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Coarda e potrivită dacă mânerele ajung la...', rostit: 'Călcăm pe mijlocul corzii. Coarda e potrivită dacă mânerele ajung până unde?', var: ['subraț', 'genunchi', 'deasupra capului'], corect: 'subraț', bine: 'Corect! O coardă prea lungă se încurcă, iar una prea scurtă ne lovește picioarele.', rau: 'Mânerele trebuie să ajungă aproape de subraț. Altfel coarda e prea lungă sau prea scurtă.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum lucrezi tu. Uite-o pe Ioana la coardă. Rotește coarda cu brațele întinse larg, din umeri, și sare foarte sus. Ce îi spui?', s: { obiecte: IOANA } },
  { c: 'C', poza: 'gandeste', t: 'Să țină coatele lângă corp, să rotească din încheieturi și să sară mic!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Cu săritura mică obosește mai greu, iar coarda se rotește repede și sigur.', s: { obiecte: IOANA_BINE } },
  { c: 'B', poza: 'arata', t: 'Încă una. Vlad aleargă printre jaloane cu pași mari și se uită la picioare. Atinge des jaloanele. Cum îl ajuți?', s: { obiecte: [...traseu(240, 250, { l: 'Vlad' }), et('vl', 'pași mari, privește în jos', 312, 340, '#fee2e2', 22)] } },
  { c: 'C', poza: 'bucuros', t: 'Pași mici lângă jalon și privirea la jalonul următor!' },
  { c: 'B', q: { text: 'Vlad a răsturnat un jalon. Ce face?', var: ['îl pune la loc la final', 'îl lovește cu piciorul', 'se oprește în traseu'], corect: 'îl pune la loc la final', bine: 'Bravo! Termină traseul, apoi pune jalonul la loc. Data viitoare încetinește puțin.', rau: 'Jalonul răsturnat îl punem la loc la final. Nu-l lovim și nu ne oprim în mijlocul traseului.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: aterizăm pe călcâie, cu genunchii întinși. Tot corpul se zdruncină. Aterizăm pe vârfuri, cu genunchii ușor îndoiți, ca un arc.', s: { obiecte: cu(CAPCANE, 'x1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: sărim în șosete sau cu șiretul dezlegat. A treia: sărim prea aproape de colegi sau de obiecte. Lăsăm loc mare în jur, ca nicio coardă să nu atingă pe nimeni.', s: { obiecte: cu(CAPCANE, ['x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A patra: alergăm pe iarbă udă sau pe gresie, unde alunecăm. A cincea, cea mai periculoasă: coarda nu se pune niciodată în jurul gâtului, nici în joacă. Și nu legăm colegii cu ea.', s: { obiecte: cu(CAPCANE, ['x4', 'x5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum aterizăm după o săritură?', var: ['pe vârfuri, ca un arc', 'pe călcâie', 'cu picioarele țepene'], corect: 'pe vârfuri, ca un arc', bine: 'Corect! Pe vârfuri, cu genunchii ușor îndoiți, săritura e moale și nu zdruncină corpul.', rau: 'Aterizăm pe vârfuri, cu genunchii ușor îndoiți, ca un arc. Pe călcâie, corpul se zdruncină.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum aplicăm. Ana ține un jurnal al săriturilor la coardă. Luni a sărit opt sărituri la rând, fără să se încurce. Joi a sărit mai multe. Numără stelele de joi pe grupe de câte cinci.', s: { obiecte: grupe('sr', '⭐', 13, 140, 32), creta: ['luni: 8 sărituri', 'joi: ?'], cretaY: 250 } },
  { c: 'B', q: { text: '13 − 8 = ?', rostit: 'Joi, treisprezece sărituri. Luni, opt. Cu câte sărituri a progresat Ana?', var: [5, 4, 21], corect: 5, bine: 'Bravo! Treisprezece minus opt fac cinci. Ana se compară cu ea însăși, de luni până joi. Asta înseamnă progres.', rau: 'Joi sunt două grupe de câte cinci și încă trei, adică treisprezece. Treisprezece minus opt fac cinci sărituri în plus.' } },
  { c: 'B', poza: 'arata', t: 'Acum un traseu-ștafetă, afară: cinci jaloane, apoi trei obstacole mici, apoi zece sărituri la coardă. Pornim doar la semnal și ne întoarcem pe lângă traseu, nu prin el.', s: { obiecte: STAFETA, creta: [] } },
  { c: 'B', q: { text: '5 jaloane și 3 obstacole. Prin câte obiecte trecem?', rostit: 'Cinci jaloane și trei obstacole. Prin câte obiecte trecem în total?', var: [8, 7, 15], corect: 8, bine: 'Corect! Cinci plus trei fac opt obiecte, apoi urmează coarda.', rau: 'Adunăm: cinci jaloane plus trei obstacole fac opt obiecte.' } },
  { c: 'B', poza: 'bucuros', t: 'La final nu ne oprim brusc. Mergem încet și respirăm adânc. Asta se numește revenire. Apoi bem apă în înghițituri mici.', s: { obiecte: rand([['rv', '🚶', 'mergem încet'], ['rs', '🌬️', 'respirăm adânc'], ['ap', '🥤', 'apă, puțin câte puțin']], 170, { m: 80 }) } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum alergăm și cum sărim în siguranță.', s: { obiecte: [], card: { titlu: '⭐ Alergare, obstacole și coardă', randuri: ['Mă încălzesc înainte', 'Printre jaloane: pași mici, privesc înainte', 'Peste obstacole: pășesc din alergare', 'Coarda: din încheieturi, sar mic, pe vârfuri', 'Doar afară sau la sală, departe de colegi'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne încălzim înainte. Printre jaloane facem pași mici și privim înainte, peste obstacole pășim din alergare. Coarda o rotim din încheieturi și sărim mic, pe vârfuri, doar afară sau la sală.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🐍 Alergarea printre jaloane, ca un șarpe, se numește...', 'Alergarea printre jaloane, ca un șarpe, cum se numește?', 'șerpuită', ['în linie dreaptă', 'pe loc']),
    b('Înainte de alergare și sărituri ne...', null, 'încălzim', ['odihnim', 'grăbim'], 'Încălzirea este mereu primul pas.'),
    b('La coardă sărim pe...', null, 'vârfuri', ['călcâie', 'genunchi']),
    // mediu
    e('Coarda o rotim din...', null, 'încheieturi', ['umeri', 'genunchi'], 'Coatele stau lângă corp, iar coarda se rotește din încheieturile mâinilor.'),
    e('Între obstacole facem...', null, 'același număr de pași', ['pași la întâmplare', 'o pauză'], 'Același număr de pași ne ține ritmul.'),
    e('După o săritură aterizăm cu genunchii...', null, 'ușor îndoiți', ['întinși', 'țepeni'], 'Genunchii ușor îndoiți fac aterizarea moale, ca un arc.'),
    // de gândire
    e('Coarda nu o punem niciodată...', null, 'în jurul gâtului', ['în sacul de sport', 'pe cuier'], 'Coarda în jurul gâtului este foarte periculoasă, chiar și în joacă.'),
    e('🪢 Marți: 6 sărituri la rând. Vineri: 14. Cu câte a progresat?', 'Marți, șase sărituri la rând. Vineri, paisprezece. Cu câte sărituri a progresat?', 8, [7, 20], 'Facem diferența: paisprezece minus șase.'),
  ];
}
