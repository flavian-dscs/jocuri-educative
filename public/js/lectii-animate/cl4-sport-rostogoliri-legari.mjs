// Educație fizică, clasa a IV-a: rostogoliri înainte și înapoi și legarea elementelor acrobatice. Regula de aur
// (doar la ora de sport, pe saltea, cu profesorul); numele elementelor („din” poziția de plecare „în” poziția de
// sosire); rostogolirea înainte din ghemuit în ghemuit, din depărtat în ghemuit, din ghemuit în depărtat; rostogolirea
// înapoi din ghemuit în depărtat și din depărtat în ghemuit; legarea elementelor; ajutorul dat colegului. Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-rostogoliri-legari', titlu: 'Rostogoliri înainte și înapoi și legarea elementelor acrobatice', icon: '🔄', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/edu-olympics/', programa: ['4-educatie-fizica-rostogoliri-legari'] };
export const CAPITOLE = ['Pornim', 'Rostogolirile înainte', 'Rostogolirile înapoi', 'Legări și ajutor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const lum = (lista, chei) => cu(lista, chei, { lumina: true });

const SIGUR = [
  { k: 'saltea', e: '🟦', l: 'pe saltea', x: 140, y: 120, m: 90 },
  { k: 'prof', e: '🧑‍🏫', l: 'cu profesorul', x: 312, y: 120, m: 90 },
  { k: 'acasa', e: '🛏️', l: 'nu acasă, nu pe pat', cls: 'ingust', tai: true, x: 484, y: 120, m: 90 },
  et('regula', 'doar la ora de sport, după încălzire', 312, 300, '#fecdd3', 22),
];
const NUME = [
  et('n0', 'rostogolire înainte DIN depărtat ÎN ghemuit', 312, 60, '#ffffff', 20),
  { k: 'n1', e: '🧍', l: 'DIN: poziția de plecare', cls: 'ingust', m: 80, x: 160, y: 170 },
  { k: 'n2', e: '🏁', l: 'ÎN: poziția de sosire', cls: 'ingust', m: 80, x: 464, y: 170 },
  et('n3', 'ghemuit: genunchii la piept', 312, 270, '#bbf7d0', 20),
  et('n4', 'depărtat: în picioare, picioarele depărtate', 312, 325, '#fde68a', 20),
];
const INAINTE = coloanaCuv([['i1', 'din ghemuit în ghemuit: o știm'], ['i2', 'din depărtat: palmele între picioare'], ['i3', '... picioarele se strâng, ajung ghemuit'], ['i4', 'în depărtat: întind și depărtez picioarele'], ['i5', '... palmele împing între picioare']], 60, { m: 21, bg: '#bbf7d0' }, 64);
const INAPOI = coloanaCuv([['b1', 'palmele la urechi, degetele spre umeri'], ['b2', 'împing când șoldurile trec peste cap'], ['b3', 'în depărtat: întind și depărtez picioarele'], ['b4', 'din depărtat: mă așez, frânând cu palmele'], ['b5', '... rulez, strâng genunchii, ajung ghemuit']], 60, { m: 21, bg: '#e0f2fe' }, 64);
const LEGARE = coloanaCuv([['l1', 'sosirea unui element = plecarea următorului'], ['l2', 'înainte din ghemuit în depărtat'], ['l3', 'înapoi din depărtat în ghemuit'], ['l4', 'fără pauze și fără pași în plus']], 70, { m: 21, bg: '#fef9c3' }, 70);
const AJUTOR = [
  et('a0', 'colegul ajută din lateral, în genunchi', 312, 60, '#ffffff', 20),
  { k: 'a1', e: '🔄', l: 'înainte: mâna pe ceafă', cls: 'ingust', m: 80, x: 160, y: 170 },
  { k: 'a2', e: '🔙', l: 'înapoi: prinde de bazin', cls: 'ingust', m: 80, x: 464, y: 170 },
  et('a3', 'doar cum arată profesorul, blând', 312, 300, '#fecdd3', 21),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Anul trecut ai învățat rulările, rostogolirea înainte și rostogolirea înapoi din ghemuit. Azi le pornim și le terminăm în poziții noi, le legăm între ele și învățăm să ne ajutăm unii pe alții.', s: { obiecte: [{ k: 'd', e: '🔄', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Regula de aur: rostogolirile se fac doar la ora de sport, pe saltea, după încălzirea gâtului, a spatelui și a încheieturilor, cu profesorul lângă noi. Acasă nu le facem: nici pe pat, nici pe covor.', s: { obiecte: SIGUR } },
  { c: 'B', poza: 'arata', t: 'Numele fiecărei rostogoliri ne spune totul. După cuvântul „din” vine poziția de plecare, iar după „în”, poziția de sosire. Ghemuit înseamnă cu genunchii la piept. Depărtat înseamnă în picioare, cu picioarele întinse și depărtate.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'Rostogolire înainte din depărtat în ghemuit. Din ce poziție pornim?', var: ['din depărtat', 'din ghemuit', 'din culcat'], corect: 'din depărtat', bine: 'Corect! După „din” vine poziția de plecare.', rau: 'După cuvântul „din” vine poziția de plecare: depărtat. Ghemuit e poziția de sosire.' }, s: { obiecte: NUME } },

  { cap: 1, c: 'B', poza: 'arata', t: 'Rostogolirea înainte din ghemuit în ghemuit o știi: palmele pe saltea, bărbia în piept, împingem din picioare, salteaua ne atinge ceafa, apoi spatele rotund, și ajungem din nou în ghemuit.', s: { obiecte: lum(INAINTE, 'i1') } },
  { c: 'B', poza: 'arata', t: 'Din depărtat în ghemuit: din stând depărtat, aplecăm trunchiul și punem palmele pe saltea, între picioare. Bărbia în piept, ne rostogolim, iar în timpul rostogolirii strângem picioarele și ajungem în ghemuit.', s: { obiecte: lum(INAINTE, ['i2', 'i3']) } },
  { c: 'B', poza: 'arata', t: 'Din ghemuit în depărtat: ne rostogolim ca de obicei, dar la final întindem picioarele și le depărtăm. Palmele împing repede în saltea, între picioare, aproape de corp, și ne ridicăm în stând depărtat.', s: { obiecte: lum(INAINTE, ['i4', 'i5']) } },
  { c: 'B', q: { text: 'Rostogolire înainte în depărtat. Unde împing palmele la final?', var: ['între picioare, aproape de corp', 'departe, în fața picioarelor', 'nu împing deloc'], corect: 'între picioare, aproape de corp', bine: 'Bravo! Așa ne ridicăm în stând depărtat.', rau: 'La final, palmele împing în saltea între picioare, aproape de corp, ca să ne ridicăm în depărtat.' }, s: { obiecte: lum(INAINTE, 'i5') } },

  { cap: 2, c: 'B', poza: 'arata', t: 'La rostogolirea înapoi, palmele stau lângă urechi, cu degetele spre umeri. Când șoldurile trec peste cap, împingem puternic în palme, ca gâtul să nu ducă greutatea corpului.', s: { obiecte: lum(INAPOI, ['b1', 'b2']) } },
  { c: 'B', poza: 'arata', t: 'Din ghemuit în depărtat: când șoldurile trec peste cap, întindem picioarele și le depărtăm. Împingem în palme și ajungem în stând depărtat.', s: { obiecte: lum(INAPOI, 'b3') } },
  { c: 'B', poza: 'arata', t: 'Din depărtat în ghemuit: din stând depărtat, aplecăm trunchiul și ne așezăm încet pe saltea, frânând cu palmele. Rulăm înapoi pe spatele rotund, palmele vin lângă urechi, genunchii vin la piept, împingem și ajungem în ghemuit.', s: { obiecte: lum(INAPOI, ['b4', 'b5']) } },
  { c: 'C', poza: 'gandeste', t: 'Mi-e cam frică să mă las pe spate din picioare.' },
  { c: 'B', poza: 'arata', t: 'E firesc. Nu te arunci: cobori încet, iar palmele te frânează. Profesorul e lângă tine și te ajută la început, ținându-te de bazin.' },
  { c: 'B', q: { text: 'La rostogolirea înapoi, când împingem în palme?', var: ['când șoldurile trec peste cap', 'la început, din ghemuit', 'după ce ne ridicăm'], corect: 'când șoldurile trec peste cap', bine: 'Corect! Atunci împingerea ridică capul de pe saltea.', rau: 'Împingem exact când șoldurile trec peste cap. Așa gâtul nu duce greutatea.' }, s: { obiecte: lum(INAPOI, 'b2') } },

  { cap: 3, c: 'B', poza: 'arata', t: 'Legarea elementelor înseamnă că le facem unul după altul, fără pauze. Secretul: poziția de sosire a unui element este poziția de plecare a următorului. De exemplu, înainte din ghemuit în depărtat, apoi înapoi din depărtat în ghemuit.', s: { obiecte: LEGARE } },
  { c: 'B', q: { text: 'Ai terminat o rostogolire în depărtat. Ce element se leagă bine imediat?', var: ['înapoi din depărtat în ghemuit', 'înapoi din ghemuit în ghemuit', 'nimic, mă odihnesc'], corect: 'înapoi din depărtat în ghemuit', bine: 'Bravo! Pornește exact din poziția în care ai ajuns.', rau: 'Următorul element pornește din poziția în care ai ajuns: depărtat. Deci înapoi din depărtat în ghemuit.' }, s: { obiecte: LEGARE } },
  { c: 'B', poza: 'arata', t: 'La clasa a patra învățăm și să ne ajutăm colegii, doar după ce ne arată profesorul. Colegul care ajută stă lateral, în genunchi. La rostogolirea înainte, pune o mână pe ceafă, ca bărbia să rămână în piept. La rostogolirea înapoi, prinde de bazin și ridică ușor.', s: { obiecte: AJUTOR } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu sunt sigur că pot să-l ajut bine?' },
  { c: 'B', poza: 'arata', t: 'Spui profesorului. Ajutorul e blând: nu împingem și nu tragem brusc. Profesorul rămâne aproape și preia elementele grele.', s: { obiecte: lum(AJUTOR, 'a3') } },
  { c: 'B', q: { text: 'De unde îl ții pe colegul care se rostogolește înapoi?', var: ['de bazin', 'de cap', 'de mâini'], corect: 'de bazin', bine: 'Corect! Ridici ușor bazinul, ca să-i fie ușor gâtului.', rau: 'La rostogolirea înapoi, colegul e ținut de bazin și ridicat ușor. De cap nu tragem niciodată.' }, s: { obiecte: lum(AJUTOR, 'a2') } },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre rostogoliri și legări.', s: { obiecte: [], card: { titlu: '⭐ Rostogoliri și legări', randuri: ['Doar la ora de sport, pe saltea, cu profesorul', '„Din” = de unde pornesc, „în” = unde ajung', 'Bărbia în piept, spatele rotund', 'În depărtat: întind picioarele, împing în palme', 'Legare: sosirea unuia e plecarea următorului', 'Ajut colegul blând, cum arată profesorul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Rostogolirile se fac doar la ora de sport, pe saltea, cu profesorul. „Din” arată poziția de plecare, „în” poziția de sosire. Bărbia stă în piept, iar la rostogolirea înapoi împingem în palme.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('În numele „rostogolire din ghemuit în depărtat”, poziția de sosire este...', null, 'depărtat', ['ghemuit', 'culcat'], 'După „în” vine poziția de sosire.'),
    e('Ghemuit înseamnă...', null, 'genunchii la piept', ['picioarele depărtate', 'culcat pe burtă'], 'În ghemuit corpul e strâns, ca o minge.'),
    e('La toate rostogolirile, bărbia stă...', null, 'în piept', ['sus', 'într-o parte'], 'Bărbia în piept apără gâtul.'),
    e('Rostogolire înainte din depărtat: palmele se pun...', null, 'pe saltea, între picioare', ['pe genunchi', 'la urechi'], 'Aplecăm trunchiul și punem palmele între picioare.'),
    e('La rostogolirea înapoi, palmele stau...', null, 'lângă urechi', ['pe genunchi', 'pe burtă'], 'Lângă urechi, cu degetele spre umeri, gata să împingă.'),
    e('Legarea: poziția de sosire a unui element este...', null, 'poziția de plecare a următorului', ['o pauză lungă', 'salutul final'], 'Așa elementele curg unul după altul.'),
    e('Colegul care ajută la rostogolirea înapoi îl ține pe executant...', null, 'de bazin', ['de cap', 'de picioare, trăgând'], 'Ridică ușor bazinul, ca să-i fie ușor gâtului.'),
  ];
}
