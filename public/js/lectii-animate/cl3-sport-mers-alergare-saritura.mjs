// Educație fizică, clasa a III-a: Variantele corecte ale mersului (vârfuri, călcâie, fandat, pas adăugat), exercițiile
// din școala alergării (genunchii sus, călcâiele la șezută, pas săltat) și cele patru faze ale săriturii. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-mers-alergare-saritura', titlu: 'Mersul, alergarea și săritura: variante corecte', icon: '🦘', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-mers-alergare-saritura'] };
export const CAPITOLE = ['Pornim', 'Variantele mersului', 'Școala alergării', 'Săritura în patru faze', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const MERS = coloanaCuv([['m1', 'pe vârfuri și pe călcâie: tălpi puternice'], ['m2', 'fandat, cu pași mari: picioare puternice'], ['m3', 'cu pas adăugat lateral: pentru jocuri']], 110, { m: 22, bg: '#bbf7d0' }, 90);
const ALERG = coloanaCuv([['a1', 'cu genunchii sus'], ['a2', 'cu călcâiele la șezută'], ['a3', 'cu pas săltat']], 110, { m: 26, bg: '#bfdbfe' }, 90);
const FAZE = [['z1', '1. elanul'], ['z2', '2. bătaia'], ['z3', '3. zborul'], ['z4', '4. aterizarea']].map(([k, w], i) => et(k, w, 90 + i * 148, 120, '#fde68a', 19));
const FAZE_IMG = [['i1', '🏃'], ['i2', '🦶'], ['i3', '🦘'], ['i4', '🧎']].map(([k, e], i) => ({ k, e, m: 60, x: 90 + i * 148, y: 220 }));

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu, campionul săriturilor! Știi deja să alergi șerpuit și să sari coarda. Azi adunăm într-o lecție variantele corecte ale mersului, ale alergării și ale săriturii.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La mersul obișnuit, talpa atinge solul cu călcâiul și se desprinde de pe vârf, iar brațele se balansează în opoziție cu picioarele. Din el facem variante, fiecare cu rolul ei.', s: { obiecte: [{ k: 'mers', e: '🚶', m: 120, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Mersul pe vârfuri și pe călcâie întărește tălpile. Mersul fandat, cu pași mari și cu genunchiul din spate coborât aproape de sol, întărește picioarele. Mersul cu pas adăugat lateral ne pregătește pentru jocurile cu mingea.', s: { obiecte: MERS } },
  { c: 'B', q: { text: 'La mersul fandat, cum sunt pașii?', var: ['mari', 'mărunți', 'înapoi'], corect: 'mari', bine: 'Corect! Pași mari, cu genunchiul din spate coborât aproape de sol.', rau: 'Mersul fandat are pași mari, iar genunchiul din spate coboară aproape de sol.' }, s: { obiecte: cu(MERS, 'm2', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Și alergarea are variante de școală. Prima: alergarea cu genunchii sus. Genunchii urcă până la nivelul șoldului, pe loc sau înaintând încet.', s: { obiecte: cu(ALERG, 'a1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: alergarea cu călcâiele la șezută. Piciorul se îndoaie înapoi, iar călcâiul vine spre șezută. A treia: alergarea cu pas săltat, adică un pas și un mic salt, pe un picior, apoi pe celălalt.', s: { obiecte: cu(ALERG, ['a2', 'a3'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Acestea seamănă cu exercițiile de la încălzire!' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Se numesc exerciții din școala alergării. Le facem pe distanțe scurte, ca apoi să alergăm mai frumos și mai repede.', s: { obiecte: ALERG } },
  { c: 'B', q: { text: 'La alergarea cu genunchii sus, până unde urcă genunchii?', var: ['la nivelul șoldului', 'până la bărbie', 'deloc'], corect: 'la nivelul șoldului', bine: 'Bravo! Coapsa ajunge orizontală, la nivelul șoldului.', rau: 'Genunchii urcă până la nivelul șoldului, nu mai sus.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Orice săritură are patru faze, în această ordine: elanul, bătaia, zborul și aterizarea.', s: { obiecte: [...FAZE, ...FAZE_IMG] } },
  { c: 'B', poza: 'arata', t: 'Elanul este alergarea dinaintea săriturii, care ne dă viteză. Bătaia este desprinderea de pe sol, cu o apăsare puternică. Zborul este momentul în aer.', s: { obiecte: [...cu(FAZE, ['z1', 'z2', 'z3'], { lumina: true }), ...FAZE_IMG] } },
  { c: 'B', poza: 'arata', t: 'Aterizarea e cea mai importantă pentru siguranță. Venim pe ambele picioare, întâi pe vârfuri, apoi pe toată talpa, cu genunchii îndoiți, ca un arc. Așa genunchii nu se lovesc.', s: { obiecte: [...cu(FAZE, 'z4', { lumina: true }), ...FAZE_IMG, et('arc', 'genunchii îndoiți, ca un arc', 312, 330, '#bbf7d0', 22)] } },
  { c: 'B', q: { text: 'Care e ordinea fazelor săriturii?', var: ['elan, bătaie, zbor, aterizare', 'zbor, elan, aterizare, bătaie', 'bătaie, aterizare, zbor, elan'], corect: 'elan, bătaie, zbor, aterizare', bine: 'Corect! Întâi prindem viteză, apoi ne desprindem, zburăm și aterizăm.', rau: 'Ordinea este: elanul, bătaia, zborul, aterizarea.' } },
  { c: 'B', poza: 'arata', t: 'Săriturile au și ele variante: de pe un picior pe același picior, de pe un picior pe celălalt, adică pasul sărit, și de pe ambele picioare pe ambele. Cele de pe ambele picioare sunt cele mai sigure la început.', s: { obiecte: coloanaCuv([['s1', 'de pe un picior pe același picior'], ['s2', 'de pe un picior pe celălalt: pasul sărit'], ['s3', 'de pe ambele pe ambele']], 110, { m: 22, bg: '#fef9c3' }, 90) } },
  { c: 'C', poza: 'gandeste', t: 'Pot să sar de pe pat sau de pe scaun, ca să zbor mai mult?' },
  { c: 'B', poza: 'arata', t: 'Nu! Sărim doar de pe sol, pe iarbă sau pe saltea, niciodată de pe mobilă. În casă alegem doar sărituri mici, pe loc, pe un covor care nu alunecă.' },
  { c: 'B', q: { text: 'Cum aterizăm corect după o săritură?', var: ['cu genunchii îndoiți', 'cu picioarele întinse', 'pe un călcâi'], corect: 'cu genunchii îndoiți', bine: 'Bravo! Genunchii îndoiți amortizează aterizarea, ca un arc.', rau: 'Aterizăm pe ambele picioare, cu genunchii îndoiți, ca să nu ne lovim.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: fiecare variantă de mers și de alergare are rolul ei, iar săritura are patru faze și se termină cu o aterizare moale.', s: { obiecte: [], card: { titlu: '⭐ Mers, alergare, săritură', randuri: ['Mers pe vârfuri, pe călcâie, fandat, cu pas adăugat', 'Școala alergării: genunchii sus, călcâiele la șezută, pas săltat', 'Săritura: elan, bătaie, zbor, aterizare', 'Aterizăm pe ambele picioare, cu genunchii îndoiți'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mersul are variante pe vârfuri, pe călcâie, fandat și cu pas adăugat. Școala alergării are genunchii sus, călcâiele la șezută și pasul săltat. Săritura are patru faze: elan, bătaie, zbor, aterizare.' });
  return [
    e('Alergarea dinaintea săriturii se numește...', null, 'elan', ['zbor', 'aterizare']),
    e('Desprinderea de pe sol se numește...', null, 'bătaie', ['elan', 'repaus']),
    e('La alergarea cu călcâiele la șezută, călcâiul merge...', null, 'spre șezută', ['înainte', 'lateral']),
    e('👣 Mersul cu pas adăugat lateral ne pregătește pentru...', 'Mersul cu pas adăugat lateral ne pregătește pentru ce?', 'jocurile cu mingea', ['somn', 'înot']),
    e('De pe un picior pe celălalt se numește...', null, 'pas sărit', ['pas adăugat', 'fandare']),
    e('De unde nu sărim niciodată?', null, 'de pe mobilă', ['de pe sol', 'de pe iarbă']),
  ];
}
