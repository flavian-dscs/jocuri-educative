// Limba și literatura română, clasa a III-a: Cartea poștală (vederea) – fața cu imaginea și fața pe care scriem:
// în stânga locul și data, adresarea, mesajul scurt, încheierea, semnătura; în dreapta timbrul (sus) și adresa
// destinatarului (numele, strada și numărul, localitatea, județul, codul poștal). Fiind fără plic, nu scriem
// secrete. Adresa de pe tablă este inventată. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-cartea-postala', titlu: 'Cartea poștală: salutări din vacanță', icon: '📮', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-cartea-postala'] };
export const CAPITOLE = ['Pornim', 'Fața cu imaginea', 'Mesajul', 'Timbrul și adresa', 'Regula'];

const st = (k, w, y, x = 160) => ({ k, w, box: true, m: 15, x, y });
const dr = (k, w, y) => ({ k, w, box: true, m: 15, x: 465, y, bg: '#f1f5f9' });
const SPATE = [
  { k: 'tm', w: 'mesajul', m: 16, c: '#fde68a', x: 160, y: 22 },
  { k: 'ta', w: 'adresa', m: 16, c: '#fde68a', x: 465, y: 22 },
  st('m0', 'Constanța, 10 iulie', 60, 200),
  st('m1', 'Dragă bunico,', 100, 120),
  st('m2', 'Sunt la mare cu părinții.', 140),
  st('m3', 'Am făcut castele din nisip', 175),
  st('m4', 'și am văzut delfini!', 210),
  st('m5', 'Mi-e dor de tine.', 245),
  st('m6', 'Te îmbrățișez,', 290, 190),
  st('m7', 'Luca', 325, 220),
  { k: 'tim', w: 'TIMBRU', box: true, bg: '#fecaca', m: 16, x: 545, y: 75 },
  dr('d1', 'Elena Pop', 175),
  dr('d2', 'Strada Teilor nr. 5', 215),
  dr('d3', 'Satul Livezi, județul Argeș', 255),
  dr('d4', 'Cod poștal 123456', 295),
];
const lum = (chei) => cu(SPATE, chei, { lumina: true });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Când pleci în vacanță, cum le arăți celor dragi locul frumos în care ești? Azi scriem o carte poștală.', s: { obiecte: [{ k: 'post', e: '📮', x: 312, y: 170, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Eu le trimit o fotografie pe telefon. Ce este o carte poștală?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Este un cartonaș dreptunghiular. Pe o față are o imagine, adesea cu locul în care ne aflăm: marea, munții sau un oraș. De aceea i se mai spune și vedere.', s: { obiecte: [{ k: 'img', e: '🏖️', x: 312, y: 150, m: 150 }, { k: 'imgw', w: 'Salutări de la mare!', box: true, bg: '#bfdbfe', m: 26, x: 312, y: 300 }] } },
  { c: 'B', poza: 'arata', t: 'Cartea poștală se trimite prin poștă, fără plic. Ajunge la omul drag și rămâne o amintire pe care o poate păstra ani întregi.' },
  { c: 'B', q: { text: 'Ce găsim pe o față a cărții poștale?', rostit: null, var: ['o imagine', 'un plic', 'un cuprins'], corect: 'o imagine', bine: 'Bravo! De aceea cartea poștală se mai numește vedere.', rau: 'Pe o față a cărții poștale este o imagine, de obicei cu locul vizitat.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe cealaltă față scriem. Ea este împărțită în două. În stânga scriem mesajul. Sus, locul și data: Constanța, zece iulie.', s: { obiecte: lum(['m0']) } },
  { c: 'B', poza: 'arata', t: 'Urmează adresarea, Dragă bunico, și câteva rânduri despre vacanță. Locul e mic, așa că scriem pe scurt doar ce e mai frumos: castelele din nisip și delfinii.', s: { obiecte: lum(['m1', 'm2', 'm3', 'm4', 'm5']) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, o încheiere, Te îmbrățișez, și semnătura: Luca.', s: { obiecte: lum(['m6', 'm7']) } },
  { c: 'B', q: { text: 'De ce scriem pe scurt pe cartea poștală?', rostit: null, var: ['locul e mic', 'e mai frumos așa', 'nu avem ce spune'], corect: 'locul e mic', bine: 'Corect! Pe jumătate de cartonaș încap doar câteva rânduri.', rau: 'Mesajul ocupă doar jumătatea din stânga, deci locul e mic. Alegem ce e mai frumos.' }, s: { obiecte: SPATE } },
  { c: 'C', poza: 'gandeste', t: 'Pot să scriu și un secret pentru bunica?' },
  { c: 'B', poza: 'arata', t: 'Mai bine nu. Cartea poștală nu are plic, deci oricine o ține în mână o poate citi. Secretele le scriem într-o scrisoare, pe care o punem în plic.' },
  { c: 'B', q: { text: 'Ce nu scriem pe o carte poștală?', rostit: null, var: ['un secret', 'o urare', 'data'], corect: 'un secret', bine: 'Bravo! Fără plic, oricine poate citi ce scrie pe ea.', rau: 'Cartea poștală se poate citi de oricine o ține în mână. Secretele nu au loc pe ea.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'În partea dreaptă, sus, lipim timbrul. Fără timbru, poștașul nu duce cartea poștală.', s: { obiecte: lum(['tim']) } },
  { c: 'B', poza: 'arata', t: 'Sub timbru scriem adresa destinatarului, adică a celui care primește. Mai întâi numele, apoi strada și numărul, apoi localitatea și județul, și la sfârșit codul poștal.', s: { obiecte: lum(['d1', 'd2', 'd3', 'd4']) } },
  { c: 'B', q: { text: 'Unde lipim timbrul?', rostit: null, var: ['sus, în dreapta', 'jos, în stânga', 'pe imagine'], corect: 'sus, în dreapta', bine: 'Corect! Timbrul stă în colțul din dreapta sus, deasupra adresei.', rau: 'Timbrul se lipește sus, în dreapta, deasupra adresei.' }, s: { obiecte: SPATE } },
  { c: 'B', q: { text: 'Ce scriem mai întâi în adresă?', rostit: null, var: ['numele destinatarului', 'codul poștal', 'județul'], corect: 'numele destinatarului', bine: 'Bravo! Poștașul trebuie să știe întâi cui îi aduce vederea.', rau: 'Adresa începe cu numele celui care primește. Codul poștal vine la sfârșit.' } },
  { c: 'C', poza: 'bucuros', t: 'Când merg la munte, îi trimit și bunicului o vedere!' },
  { c: 'B', poza: 'bucuros', t: 'Ce idee frumoasă! O carte poștală scrisă de mână e un dar mic, dar foarte drag. Verifică adresa înainte s-o pui în cutia poștală.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem o carte poștală.', s: { obiecte: [], card: { titlu: '⭐ Cartea poștală', randuri: ['Pe o față are o imagine, pe cealaltă scriem.', 'În stânga: locul, data, adresarea, mesajul scurt, semnătura.', 'În dreapta: timbrul sus și adresa destinatarului.', 'Nu are plic, deci nu scriem secrete.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În stânga scriem mesajul, în dreapta lipim timbrul și scriem adresa.' });
  return [
    e('Cum se mai numește cartea poștală?', null, 'vedere', ['plic', 'afiș']),
    e('Unde scriem mesajul pe cartea poștală?', null, 'în stânga', ['în dreapta', 'pe imagine']),
    e('Cum se numește cel care primește cartea poștală?', null, 'destinatarul', ['poștașul', 'expeditorul']),
    e('Ce scriem sus, înainte de adresare?', null, 'locul și data', ['semnătura', 'timbrul']),
    e('Ce se scrie la sfârșitul adresei?', null, 'codul poștal', ['numele', 'strada']),
    e('Vrei să-i spui prietenei un secret. Ce trimiți?', null, 'o scrisoare în plic', ['o carte poștală', 'un afiș']),
  ];
}
