// Arte vizuale și abilități practice, clasa a II-a: artiști români și lucrările lor, povestite în cuvinte:
// Nicolae Grigorescu, Ștefan Luchian, Ion Andreescu, Constantin Brâncuși (Târgu Jiu). Profesor: Penso.
import { FINAL, rand, coloanaCuv, nota } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-artisti-romani', titlu: 'Artiști români și lucrările lor', icon: '🖼️', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-artisti-romani'] };
export const CAPITOLE = ['Pornim', 'Grigorescu', 'Luchian și Andreescu', 'Brâncuși', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi vizităm un muzeu în care cunoaștem mari artiști români. Pe tablă nu vedem tablourile lor, așa că ți le povestesc eu.', s: { obiecte: [{ k: 'muzeu', e: '🏛️', x: 312, y: 150, m: 130 }] } },
  { c: 'C', poza: 'bucuros', t: 'Intrăm! Merg încet și vorbesc în șoaptă, ca la muzeu.' },
  { c: 'B', poza: 'bucuros', t: 'Exact așa! La muzeu privim lucrările de aproape, dar nu le atingem.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Primul pictor este Nicolae Grigorescu. El a pictat satul românesc: care cu boi pe drumuri de țară, țărănci la poartă, ciobănași și câmpuri cu flori.', s: { obiecte: rand([['car', '🐂', 'car cu boi'], ['taranca', '👩‍🌾', 'țărăncuță'], ['camp', '🌾', 'câmpuri']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'A pictat cu tușe rapide și cu multă lumină, ca într-o zi de vară. Chipul lui apare pe bancnota de zece lei.', s: { obiecte: [nota('n10', 10, 312, 150, 44)] } },
  { c: 'B', q: { text: 'Ce a pictat des Nicolae Grigorescu?', var: ['care cu boi', 'nave spațiale', 'zgârie-nori'], corect: 'care cu boi', bine: 'Corect! Grigorescu a pictat satul: care cu boi, țărănci, ciobănași.', rau: 'Grigorescu a pictat satul românesc, cu care cu boi și țărănci.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ștefan Luchian a iubit florile. Le-a pictat în vaze, cu pete vii de culoare: anemone, garoafe, lăcrămioare. Un tablou cunoscut al lui se numește „Anemone”.', s: { obiecte: rand([['vaza', '💐', 'flori în vază'], ['anemone', '🌺', 'anemone'], ['lacramioare', '🌼', 'flori de câmp']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce picta mereu flori?' },
  { c: 'B', poza: 'arata', t: 'Luchian a fost bolnav mulți ani, dar n-a încetat să picteze. Florile lui, pline de culoare, ne arată bucuria vieții.' },
  { c: 'B', poza: 'arata', t: 'Ion Andreescu a pictat peisaje de iarnă: păduri desfrunzite, câmpuri cu zăpadă, case liniștite. A folosit multe culori reci, albe și cenușii.', s: { obiecte: rand([['zapada', '❄️', 'zăpadă'], ['padure', '🌳', 'pădure desfrunzită'], ['casa', '🏠', 'casă liniștită']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Care pictor a iubit mult florile?', var: ['Ștefan Luchian', 'Ion Andreescu', 'Nicolae Grigorescu'], corect: 'Ștefan Luchian', bine: 'Bravo! Luchian a pictat flori pline de viață.', rau: 'Pictorul florilor este Ștefan Luchian.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Constantin Brâncuși a fost sculptor. S-a născut într-un sat din județul Gorj și a ajuns unul dintre cei mai mari sculptori ai lumii.', s: { obiecte: [{ k: 'dalta', e: '🪨', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'În orașul Târgu Jiu se află trei opere ale lui, pe care le poți vizita: Masa tăcerii, Poarta sărutului și Coloana infinitului.', s: { obiecte: coloanaCuv([['masa', 'Masa tăcerii'], ['poarta', 'Poarta sărutului'], ['coloana', 'Coloana infinitului']], 110, { m: 28 }, 80) } },
  { c: 'B', poza: 'arata', t: 'Masa tăcerii este o masă rotundă de piatră, cu douăsprezece scaune în jur. Coloana infinitului e făcută din aceeași formă, repetată una peste alta. Pare că urcă spre cer fără sfârșit.', s: { obiecte: [{ k: 'masa', w: 'Masa tăcerii', l: 'masă rotundă de piatră', box: true, m: 26, x: 170, y: 230 }, { k: 'coloana', w: 'Coloana infinitului', l: 'aceeași formă, repetată', box: true, m: 26, x: 454, y: 230 }, { k: 'sus', e: '⬆️', x: 454, y: 100, m: 70 }] } },
  { c: 'B', q: { text: 'Cum se numește coloana lui Brâncuși de la Târgu Jiu?', var: ['Coloana infinitului', 'Coloana florilor', 'Coloana iernii'], corect: 'Coloana infinitului', bine: 'Corect! Coloana infinitului pare că urcă la nesfârșit.', rau: 'Coloana lui Brâncuși se numește Coloana infinitului.' } },
  { c: 'B', q: { text: 'Ce fel de artist a fost Constantin Brâncuși?', var: ['sculptor', 'fotograf', 'cântăreț'], corect: 'sculptor', bine: 'Bravo! Brâncuși a făcut sculpturi din piatră, lemn și bronz.', rau: 'Brâncuși a fost sculptor: a făcut opere cu volum, din piatră, lemn și bronz.' } },
  { c: 'C', poza: 'bucuros', t: 'Vreau să văd Coloana de aproape, în Târgu Jiu!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte acești mari artiști români. Când îi vezi într-o carte sau la muzeu, îi vei recunoaște!', s: { obiecte: [], card: { titlu: '⭐ Artiști români', randuri: ['Grigorescu: care cu boi, țărănci, sate', 'Luchian: flori, tabloul „Anemone”', 'Andreescu: peisaje de iarnă', 'Brâncuși: sculptor, operele de la Târgu Jiu'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Grigorescu a pictat satul și carele cu boi, Luchian florile, Andreescu iarna, iar Brâncuși a fost sculptor, cu operele de la Târgu Jiu.' });
  return [
    e('🐂 Care pictor a pictat care cu boi și țărănci?', 'Care pictor a pictat care cu boi și țărănci?', 'Nicolae Grigorescu', ['Ștefan Luchian', 'Ion Andreescu']),
    e('Tabloul „Anemone” l-a pictat...', 'Cine a pictat tabloul Anemone?', 'Ștefan Luchian', ['Constantin Brâncuși', 'Ion Andreescu']),
    e('❄️ Ion Andreescu a pictat mai ales peisaje de...', 'Ion Andreescu a pictat mai ales peisaje din ce anotimp?', 'iarnă', ['vară', 'pe mare']),
    e('Masa tăcerii și Poarta sărutului se află în orașul...', null, 'Târgu Jiu', ['Constanța', 'Sibiu']),
    e('Constantin Brâncuși a fost...', null, 'sculptor', ['pictor de icoane', 'compozitor']),
    e('Chipul lui Nicolae Grigorescu apare pe bancnota de...', null, 'zece lei', ['un leu', 'cinci lei']),
  ];
}
