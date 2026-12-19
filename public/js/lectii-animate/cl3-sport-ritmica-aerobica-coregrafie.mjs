// Educație fizică, clasa a III-a: Gimnastică ritmică (mingea, cercul, panglica, coarda, cu ambele mâini) și aerobică pe muzică: pași noi, impact mic și mare, fraza muzicală de treizeci și doi de timpi, o coregrafie și revenirea. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-sport-ritmica-aerobica-coregrafie', titlu: 'Ritmică și aerobică: obiecte, pași și coregrafie', icon: '🎀', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-educatie-fizica-gimnastica-ritmica-aerobica'] };
export const CAPITOLE = ['Pornim', 'Ritmica cu obiecte', 'Pași de aerobică', 'Coregrafia noastră', 'Regula'];

const OBIECTE = rand([['m', '🔵', 'mingea'], ['c', '⭕', 'cercul'], ['p', '🎀', 'panglica'], ['co', '🪢', 'coarda']], 140, { m: 80 });
const PASII = coloanaCuv([['a1', 'Mers înainte și înapoi'], ['a2', 'Călcâiul la șezut'], ['a3', 'Săritura cu depărtare']], 110);
const COREO = coloanaCuv([['c1', '8 timpi: mers pe loc'], ['c2', '8 timpi: pas lateral'], ['c3', '8 timpi: călcâiul la șezut'], ['c4', '8 timpi: sărituri cu depărtare']], 80, { m: 24 }, 62);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Ai numărat timpii până la opt, ai învățat pasul V, pasul încrucișat și hora. Azi lucrăm cu obiectele gimnasticii ritmice și facem o coregrafie de aerobică pe muzică.', s: { obiecte: [{ k: 'd', e: '🎀', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ne încălzim ușor și alegem un loc liber, fără mobilă în jur. Acasă folosim obiecte ușoare: o minge moale, o eșarfă în loc de panglică, o coardă. Cercul îl folosim de obicei la sală.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'La ritmică, mingea nu se strânge cu degetele: stă în palma deschisă. O rostogolim pe brațe, de la o palmă la cealaltă, o aruncăm puțin în sus și o prindem moale, însoțind-o în jos.', s: { obiecte: cu(OBIECTE, 'm', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cercul îl rostogolim pe podea și alergăm lângă el, îl rotim în jurul mâinii, apoi sărim prin el ca printr-o coardă. Panglica desenează șerpi și spirale, fără să se încurce, iar coarda o rotim și sărim peste ea.', s: { obiecte: cu(OBIECTE, ['c', 'p', 'co'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Gimnastele lucrează cu ambele mâini. De aceea, orice mișcare cu obiectul o facem întâi cu mâna dreaptă, apoi cu stânga. Așa devenim ambidextri, adică pricepuți cu ambele mâini.', s: { obiecte: OBIECTE, creta: ['dreapta + stânga = ambidextru'], cretaY: 290 } },
  { c: 'B', q: { text: 'Cum ține gimnasta mingea la ritmică?', var: ['în palma deschisă', 'strânsă cu degetele', 'sub braț'], corect: 'în palma deschisă', bine: 'Bravo! Mingea stă moale în palma deschisă.', rau: 'La ritmică, mingea stă în palma deschisă, nu strânsă cu degetele.' } },
  { c: 'C', poza: 'bucuros', t: 'Cu eșarfa pot să fac spirale cu dreapta și apoi cu stânga!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'La aerobică învățăm pași noi. Primul: mersul înainte și înapoi, patru timpi înainte, patru timpi înapoi. Al doilea: ducem pe rând călcâiul spre șezut, iar brațele trag spre piept.', s: { creta: [], obiecte: cu(PASII, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Al treilea: săritura cu depărtare. Sărim depărtând picioarele și ducem brațele lateral, sus, apoi sărim la loc, cu picioarele apropiate. Aterizăm moale, pe vârfuri, apoi pe toată talpa.', s: { obiecte: cu(PASII, 'a3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pașii fără săritură, ca pasul lateral, au impact mic: sunt blânzi cu genunchii. Pașii cu săritură au impact mare: ridică repede pulsul. Un program bun îi alternează.', s: { obiecte: rand([['mic', '🚶', 'impact mic'], ['mare', '🤾', 'impact mare']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Care pas are impact mare?', var: ['săritura cu depărtare', 'pasul lateral', 'mersul pe loc'], corect: 'săritura cu depărtare', bine: 'Corect! Pasul cu săritură ridică repede pulsul.', rau: 'Impactul mare îl au pașii cu săritură, ca săritura cu depărtare.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Muzica de aerobică se împarte în fraze. O frază are patru grupe de câte opt timpi, adică treizeci și doi de timpi. Schimbăm pasul la început de grupă, niciodată la mijloc.', s: { obiecte: [], creta: ['4 × 8 = 32 de timpi'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Coregrafia noastră, pe o frază: opt timpi mers pe loc, opt timpi pas lateral, opt timpi călcâiul la șezut, opt timpi sărituri cu depărtare. Apoi o luăm de la capăt.', s: { obiecte: COREO } },
  { c: 'C', poza: 'gandeste', t: 'Cum știm toți când schimbăm pasul?' },
  { c: 'B', poza: 'arata', t: 'Ascultăm muzica și numărăm în gând. Pe timpii cinci, șase, șapte, opt, conducătorul grupei strigă numele pasului următor. Așa toată grupa schimbă deodată.', s: { obiecte: cu(COREO, 'c2', { lumina: true }) } },
  { c: 'B', q: { text: 'Câți timpi are o frază muzicală la aerobică?', var: [32, 8, 16], corect: 32, bine: 'Bravo! Patru grupe de câte opt timpi fac treizeci și doi.', rau: 'O frază are patru grupe de câte opt timpi, adică treizeci și doi de timpi.' }, s: { creta: [] } },
  { c: 'B', q: { text: 'Când schimbăm pasul în coregrafie?', var: ['la început de grupă', 'la mijlocul grupei', 'când vrea fiecare'], corect: 'la început de grupă', bine: 'Corect! Toată grupa schimbă deodată, la început de grupă.', rau: 'Schimbăm pasul la începutul unei grupe de opt timpi, toți deodată.' } },
  { c: 'B', poza: 'arata', t: 'La final urmează revenirea: muzică lentă, mers pe loc, respirații adânci și întinderi ușoare. Inima se liniștește treptat.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: la ritmică lucrăm cu obiectul cu ambele mâini, la aerobică alternăm pașii ușori cu cei cu săritură, iar coregrafia o legăm pe fraze de treizeci și doi de timpi.', s: { obiecte: [], card: { titlu: '⭐ Ritmică și aerobică', randuri: ['Ritmica: mingea în palma deschisă', 'Lucrez cu dreapta și cu stânga', 'Impact mic și impact mare, alternat', 'O frază: 4 × 8 = 32 de timpi', 'Schimb pasul la început de grupă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'La ritmică lucrăm cu ambele mâini. Pașii cu săritură au impact mare, cei fără săritură impact mic. O frază muzicală are patru grupe de câte opt timpi. La final ne liniștim pe muzică lentă.' });
  return [
    e('Cine e priceput cu ambele mâini este...', null, 'ambidextru', ['stângaci', 'grăbit']),
    e('Panglica desenează în aer...', null, 'spirale', ['pătrate', 'cifre']),
    e('Pasul lateral are impact...', null, 'mic', ['mare']),
    e('4 × 8 = ? timpi într-o frază', 'Patru grupe de câte opt timpi. Câți timpi are fraza?', 32, [24, 16]),
    e('La revenire, muzica este...', null, 'lentă', ['foarte rapidă', 'tare']),
    e('La săritura cu depărtare aterizăm...', null, 'moale, pe vârfuri', ['pe călcâie', 'cu genunchii întinși']),
  ];
}
