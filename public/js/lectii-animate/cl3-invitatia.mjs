// Limba și literatura română, clasa a III-a: Invitația completă – adresarea, evenimentul, data, ora și locul,
// ce va fi acolo și ce să aducă invitatul, rugămintea de confirmare, încheierea și semnătura; invitația oficială
// (forma de politețe: Stimată doamnă…, Vă invităm); cum răspundem la o invitație (acceptăm sau refuzăm politicos).
// Continuă cl1-invitatia-felicitarea. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-invitatia', titlu: 'Invitația: totul ca invitatul să vină pregătit', icon: '💌', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-invitatia'] };
export const CAPITOLE = ['Pornim', 'Părțile invitației', 'Invitația oficială', 'Răspundem', 'Regula'];

const rd = (k, w, y, x = 340, m = 17) => ({ k, w, box: true, m, x, y });
const INV = [
  { k: 'ie', e: '🎈', x: 60, y: 200, m: 70 },
  rd('a1', 'Dragă Radu,', 35, 200),
  rd('a2', 'Te invit la petrecerea de ziua mea!', 80),
  rd('a3', 'Când: sâmbătă, 12 aprilie, la ora 16', 125),
  rd('a4', 'Unde: la locul de joacă din parc', 170),
  rd('a5', 'Vom avea jocuri, tort și o vânătoare de comori.', 215),
  rd('a6', 'Adu-ți pantofi de sport!', 260),
  rd('a7', 'Te rog să-mi spui până joi dacă poți veni.', 305),
  rd('a8', 'Te aștept cu drag, Ilinca', 355, 460),
];
const lum = (chei) => cu(INV, chei, { lumina: true });
const OFICIALA = [
  { k: 'oe', e: '🌷', x: 312, y: 50, m: 60 },
  rd('o1', 'Stimată doamnă directoare,', 115, 250, 20),
  rd('o2', 'Elevii clasei a III-a A vă invită la serbarea de primăvară,', 170, 312, 16),
  rd('o3', 'joi, 20 martie, la ora 12, în sala de festivități.', 210, 312, 16),
  rd('o4', 'Vă așteptăm cu drag!', 265, 312, 20),
  rd('o5', 'Elevii clasei a III-a A', 330, 440, 18),
];
const LIPSA = [
  rd('p1', 'Dragă Ioana,', 80, 200, 20),
  rd('p2', 'Te invit la ziua mea, sâmbătă, la ora 11.', 150, 312, 20),
  rd('p3', 'Te aștept!', 220, 312, 20),
  rd('p4', 'Mara', 290, 450, 20),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Din clasa întâi știi că prin invitație chemăm pe cineva la un eveniment. Azi scriem o invitație completă, după care invitatul nu mai are nicio întrebare.', s: { obiecte: [{ k: 'ie', e: '💌', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Adică pe lângă când și unde mai scriem și altceva?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Da! Uite invitația Ilincăi pentru colegul ei, Radu. Începe cu formula de adresare: Dragă Radu, urmată de virgulă. Apoi spune la ce îl invită: la petrecerea de ziua ei.', s: { obiecte: lum(['a1', 'a2']) } },
  { c: 'B', poza: 'arata', t: 'Urmează datele precise: ziua, data, ora și locul. Sâmbătă, doisprezece aprilie, la ora șaisprezece, la locul de joacă din parc.', s: { obiecte: lum(['a3', 'a4']) } },
  { c: 'B', poza: 'arata', t: 'Ilinca spune și ce vor face: jocuri, tort și o vânătoare de comori. Și ce să aducă Radu: pantofi de sport. Așa știe cum să se pregătească.', s: { obiecte: lum(['a5', 'a6']) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit cere un răspuns: Te rog să-mi spui până joi dacă poți veni. Aceasta este rugămintea de confirmare. Urmează încheierea și semnătura.', s: { obiecte: lum(['a7', 'a8']) } },
  { c: 'B', q: { text: 'De ce îi cere Ilinca lui Radu un răspuns până joi?', rostit: null, var: ['ca să știe câți vin', 'ca să-l certe', 'fără niciun motiv'], corect: 'ca să știe câți vin', bine: 'Bravo! Așa Ilinca știe câți invitați să aștepte și cât tort să pregătească.', rau: 'Confirmarea o ajută pe Ilinca să știe câți invitați vin.' }, s: { obiecte: INV } },
  { c: 'B', q: { text: 'Ce rând îl ajută pe Radu să vină pregătit pentru joacă?', rostit: null, var: ['Adu-ți pantofi de sport!', 'Dragă Radu,', 'Te aștept cu drag'], corect: 'Adu-ți pantofi de sport!', bine: 'Corect! Radu știe ce să aducă pentru vânătoarea de comori.', rau: 'Rândul Adu-ți pantofi de sport îi spune lui Radu ce să aducă.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele invitații sunt oficiale. Le trimitem unor adulți pe care îi respectăm, de exemplu doamnei directoare. Atunci folosim forma de politețe: Stimată doamnă directoare, Vă invităm, Vă așteptăm.', s: { obiecte: OFICIALA } },
  { c: 'B', poza: 'arata', t: 'Invitația oficială e scrisă îngrijit, fără glume și fără prescurtări. Semnează toți elevii clasei, pentru că toți o invită.', s: { obiecte: cu(OFICIALA, ['o1', 'o5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum începe invitația către doamna bibliotecară?', rostit: null, var: ['Stimată doamnă bibliotecară,', 'Salut, bibliotecara!', 'Hei, doamnă,'], corect: 'Stimată doamnă bibliotecară,', bine: 'Perfect! Este forma de politețe potrivită pentru un adult.', rau: 'Unui adult pe care îl respectăm îi scriem: Stimată doamnă bibliotecară.' } },
  { c: 'B', q: { text: 'Ce lipsește din invitația Marei?', rostit: null, var: ['locul', 'data și ora', 'semnătura'], corect: 'locul', bine: 'Bravo! Ioana știe când, dar nu știe unde să vină.', rau: 'Invitația spune ziua și ora și are semnătură. Lipsește locul: unde să vină Ioana?' }, s: { obiecte: LIPSA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când primim o invitație, e frumos să răspundem la timp. Dacă venim, mulțumim: Mulțumesc pentru invitație, vin cu drag!', s: { obiecte: [{ k: 'da', e: '👍', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Dacă nu putem veni, refuzăm politicos și spunem de ce: Îți mulțumesc pentru invitație, dar în acea zi plec la bunici. Îți doresc o petrecere minunată!' },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu răspund deloc?' },
  { c: 'B', poza: 'arata', t: 'Atunci gazda nu știe dacă să te aștepte. Răspunsul la o invitație este un semn de respect față de cel care te-a invitat.' },
  { c: 'B', q: { text: 'Cum refuzi politicos o invitație?', rostit: null, var: ['Mulțumesc, dar nu pot.', 'Nu vin, gata!', 'Nu răspund deloc.'], corect: 'Mulțumesc, dar nu pot.', bine: 'Corect! Mulțumești, spui că nu poți și, dacă vrei, explici de ce.', rau: 'Un refuz politicos începe cu o mulțumire: Mulțumesc, dar nu pot.' }, s: { obiecte: [] } },
  { c: 'C', poza: 'bucuros', t: 'Voi scrie o invitație pentru serbarea de Ziua Mamei!' },
  { c: 'B', poza: 'bucuros', t: 'Minunat! Nu uita: adresarea, evenimentul, data, ora și locul, ce va fi acolo și rugămintea de confirmare. Apoi semnezi și împodobești invitația cu un desen.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce cuprinde o invitație completă.', s: { obiecte: [], card: { titlu: '⭐ Invitația', randuri: ['Adresarea: Dragă… sau Stimată doamnă…', 'Evenimentul, data, ora și locul.', 'Ce va fi acolo și, la nevoie, ce să aducă invitatul.', 'Rugămintea de confirmare, încheierea și semnătura.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Invitația are adresare, eveniment, dată, oră, loc, rugămintea de confirmare, încheiere și semnătură.' });
  return [
    e('Ce rând cere un răspuns de la invitat?', null, 'Spune-mi dacă vii.', ['Dragă Radu,', 'Vom avea tort.']),
    e('Cui îi scriem: Vă invităm cu drag?', null, 'unui adult', ['unui frate mic', 'unui coleg']),
    e('Dragă Ana, te invit la ziua mea, în parc. Mara. Ce lipsește?', null, 'data și ora', ['locul', 'semnătura']),
    e('Primești o invitație și poți veni. Ce faci?', null, 'mulțumesc și confirm', ['nu spun nimic', 'aștept să mă sune']),
    e('Ce formulă de încheiere se potrivește?', null, 'Te aștept cu drag!', ['Dragă Radu,', 'Vom avea jocuri.']),
    e('Cum se numește invitația către doamna directoare?', null, 'invitație oficială', ['bilet de mulțumire', 'afiș']),
  ];
}
