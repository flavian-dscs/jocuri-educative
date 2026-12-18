// Matematică și explorarea mediului, clasa I: Organele corpului: creierul (gândim, învățăm, simțim) și inima (pompează sângele). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-creierul-inima', titlu: 'Creierul și inima', icon: '🧠', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-creierul-inima'] };
export const CAPITOLE = ['Pornim', 'Creierul', 'Inima', 'Avem grijă', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi cunoaștem două organe foarte importante: creierul și inima.' },
  { c: 'C', poza: 'gandeste', t: 'Organe? Ce sunt acelea?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Organele sunt părți din interiorul corpului. Fiecare organ are o treabă a lui. Primul de azi este creierul.', s: { obiecte: rand([['o1', '🧠', 'creierul'], ['o2', '🫀', 'inima']], 160, { m: 120 }) } },
  { c: 'B', poza: 'arata', t: 'Creierul stă în cap, apărat de craniu. El este ca un șef: ne ajută să gândim, să învățăm și să ne amintim.', s: { obiecte: [{ k: 'o1', e: '🧠', l: 'creierul', x: 312, y: 160, m: 150, lumina: true }] } },
  { c: 'B', q: { text: 'Unde se află creierul?', var: ['în cap', 'în picior', 'în burtă'], corect: 'în cap', bine: 'Bravo! Creierul stă în cap, apărat de craniu.', rau: 'Creierul se află în cap, sub oasele craniului.' } },
  { c: 'B', poza: 'arata', t: 'Ochii, urechile și pielea trimit mesaje la creier. Creierul le înțelege și le spune mușchilor ce să facă.', s: { obiecte: [...rand([['s1', '👀', 'vedem'], ['s2', '👂', 'auzim'], ['s3', '✋', 'simțim']], 90, { m: 60 }), { k: 'sag', w: '⬇', x: 312, y: 175, m: 44 }, { k: 'o1', e: '🧠', l: 'creierul', x: 312, y: 260, m: 100 }] } },
  { c: 'B', q: { text: 'Cu ce organ gândim și învățăm?', var: ['creierul', 'inima', 'stomacul'], corect: 'creierul', bine: 'Corect! Creierul ne ajută să gândim și să învățăm.', rau: 'Gândim și învățăm cu creierul.' } },
  { c: 'C', poza: 'bucuros', t: 'Deci creierul meu lucrează și acum, când învăț!' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Inima se află în piept, puțin spre stânga. Este cam cât pumnul tău.', s: { obiecte: rand([['o2', '🫀', 'inima'], ['p', '✊', 'pumnul']], 160, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Inima este un mușchi care pompează sângele, fără oprire. Sângele curge prin vase de sânge și duce hrană și aer în tot corpul.', s: { obiecte: [{ k: 'o2', e: '🫀', l: 'inima', x: 312, y: 150, m: 130, lumina: true }, { k: 'sg', w: '🩸 sângele merge în tot corpul', box: true, m: 22, x: 312, y: 300, bg: '#fecdd3' }] } },
  { c: 'B', q: { text: 'Ce face inima?', var: ['pompează sângele', 'face hrana', 'ne ajută să vedem'], corect: 'pompează sângele', bine: 'Bravo! Inima pompează sângele în tot corpul.', rau: 'Inima este o pompă: trimite sângele în tot corpul.' } },
  { c: 'B', poza: 'arata', t: 'Când alergi, inima bate mai repede, ca să trimită mai mult sânge la mușchi. Când te odihnești, bate mai încet.', s: { obiecte: rand([['r1', '🏃', 'bate repede'], ['r2', '😴', 'bate încet']], 160, { m: 110 }) } },
  { c: 'B', q: { text: 'Când bate inima mai repede?', var: ['când alergăm', 'când dormim'], corect: 'când alergăm', bine: 'Corect! Când alergăm, inima bate mai repede.', rau: 'În somn inima bate încet. Când alergăm, bate repede.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Creierul are nevoie de somn, ca să se odihnească. Când mergem cu bicicleta sau cu trotineta, purtăm cască, să ne apărăm capul.', s: { obiecte: rand([['g1', '😴', 'somn'], ['g2', '⛑️', 'cască'], ['g3', '🚲', 'bicicletă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Inimii îi place mișcarea: alergatul, săritul, joaca afară. Îi plac și fructele și legumele.', s: { obiecte: rand([['h1', '⚽', 'joacă'], ['h2', '🍎', 'fructe'], ['h3', '🥦', 'legume']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce purtăm pe cap când mergem cu bicicleta?', var: ['casca', 'fularul', 'ochelarii'], corect: 'casca', bine: 'Bravo! Casca ne apără capul și creierul.', rau: 'Pe bicicletă purtăm cască, să ne apărăm capul.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: creierul ne ajută să gândim, iar inima pompează sângele. Avem grijă de amândouă!', s: { obiecte: [], card: { titlu: '⭐ Creierul și inima', randuri: ['🧠 Creierul: gândim, învățăm, ne amintim.', '🫀 Inima pompează sângele.', 'Somn, cască, mișcare!'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Creierul e în cap și ne ajută să gândim. Inima e în piept și pompează sângele.' });
  return [
    e('Unde se află creierul?', 'în cap', ['în picior', 'în mână']),
    e('Ce os protejează creierul?', 'craniul', ['coasta', 'genunchiul']),
    e('Unde se află inima?', 'în piept', ['în cap', 'în picior']),
    e('Ce pompează inima?', 'sângele', ['aerul', 'mâncarea']),
    e('Cât de mare este inima ta?', 'cât pumnul tău', ['cât un pepene', 'cât o furnică']),
    e('Ce organ ne ajută să ne amintim?', 'creierul', ['inima', 'stomacul']),
  ];
}
