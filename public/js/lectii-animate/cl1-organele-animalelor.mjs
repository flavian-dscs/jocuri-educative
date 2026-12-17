// Matematică și explorarea mediului, clasa I: Scheletul și organele animalelor (vertebrate și animale fără oase; plămâni și branhii). Profesor: Labo.
import { FINAL, rand } from './comun.mjs';

export const LECTIE = { id: 'cl1-organele-animalelor', titlu: 'Scheletul și organele animalelor', icon: '🐕', clasa: 1, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-matematica-scheletul-organele-animalelor'] };
export const CAPITOLE = ['Pornim', 'Scheletul', 'Fără oase', 'Organele', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a') => ({ k, w, box: true, m: 22, x, y, bg });
const VERT = rand([['v1', '🐕', 'câinele'], ['v2', '🐎', 'calul'], ['v3', '🐦', 'pasărea'], ['v4', '🐟', 'peștele'], ['v5', '🐸', 'broasca']], 150, { m: 72 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Știi deja că avem schelet și organe. Azi aflăm cum este la animale.' },
  { c: 'C', poza: 'gandeste', t: 'Și animalele au schelet, ca noi?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Multe au! Câinele, calul, păsările, peștii și broaștele au un schelet de oase în interiorul corpului.', s: { obiecte: VERT } },
  { c: 'B', poza: 'arata', t: 'Ca la noi, scheletul lor are o coloană vertebrală, de-a lungul spatelui. Animalele cu coloană vertebrală se numesc vertebrate.', s: { obiecte: VERT, creta: ['coloană vertebrală → vertebrate'], cretaY: 290 } },
  { c: 'B', poza: 'arata', t: 'Oscioarele subțiri din pește, pe care le scoatem cu grijă la masă, sunt chiar scheletul lui.', s: { obiecte: [{ k: 'v4', e: '🐟', l: 'peștele are oase subțiri', x: 312, y: 160, m: 150 }], creta: [] } },
  { c: 'B', q: { text: 'Cum se numesc animalele cu coloană vertebrală?', var: ['vertebrate', 'insecte', 'plante'], corect: 'vertebrate', bine: 'Bravo! Animalele cu coloană vertebrală sunt vertebrate.', rau: 'Coloana are vertebre, așa că aceste animale se numesc vertebrate.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Unele animale nu au deloc oase. Râma este moale. Melcul își poartă casa în spinare: o cochilie tare.', s: { obiecte: rand([['n1', '🪱', 'râma'], ['n2', '🐌', 'melcul']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Insectele, ca furnica sau gândacul, nu au oase înăuntru. Ele au pe dinafară o crustă tare, ca o armură.', s: { obiecte: rand([['n3', '🐜', 'furnica'], ['n4', '🐞', 'buburuza']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Care animal nu are oase?', var: ['râma', 'câinele', 'vrabia'], corect: 'râma', bine: 'Corect! Râma este moale, nu are oase.', rau: 'Câinele și vrabia au schelet. Râma nu are oase.' }, s: { obiecte: rand([['q1', '🪱', 'râma'], ['q2', '🐕', 'câinele'], ['q3', '🐦', 'vrabia']], 150, { m: 90 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Animalele au și organe: un creier, o inimă care pompează sângele și un stomac care digeră hrana.', s: { obiecte: rand([['o1', '🧠', 'creier'], ['o2', '🫀', 'inimă'], ['o3', '🍽️', 'stomac']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce organ pompează sângele la pisică?', var: ['inima', 'stomacul', 'coada'], corect: 'inima', bine: 'Bravo! Și la animale inima pompează sângele.', rau: 'Ca la noi, la pisică inima pompează sângele.' } },
  { c: 'B', poza: 'arata', t: 'Câinele, vaca și pasărea respiră cu plămâni, ca noi. Peștele respiră altfel: cu branhiile, care iau aerul din apă.', s: { obiecte: [{ k: 'b1', e: '🐕', x: 170, y: 130, m: 100 }, et('b2', '🫁 plămâni', 170, 260), { k: 'b3', e: '🐟', x: 454, y: 130, m: 100 }, et('b4', 'branhii', 454, 260, '#bfdbfe')] } },
  { c: 'B', q: { text: 'Cu ce respiră peștele?', var: ['cu branhiile', 'cu plămânii', 'cu coada'], corect: 'cu branhiile', bine: 'Corect! Branhiile iau aerul din apă.', rau: 'Peștele trăiește în apă și respiră cu branhiile.' } },
  { c: 'C', poza: 'gandeste', t: 'Dar delfinul trăiește și el în apă. Are branhii?' },
  { c: 'B', poza: 'arata', t: 'Nu! Delfinul și balena au plămâni. De aceea ies des la suprafața apei, ca să ia aer.', s: { obiecte: rand([['d1', '🐬', 'delfinul'], ['d2', '🐋', 'balena']], 150, { m: 110 }) } },
  { c: 'B', q: { text: 'Cu ce respiră delfinul?', var: ['cu plămânii', 'cu branhiile'], corect: 'cu plămânii', bine: 'Bravo! Delfinul iese la suprafață să respire cu plămânii.', rau: 'Delfinul are plămâni, de aceea iese din apă să ia aer.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: multe animale au schelet cu coloană vertebrală, altele nu au oase. Toate au organe care le țin în viață.', s: { obiecte: [], card: { titlu: '⭐ Scheletul animalelor', randuri: ['Vertebratele au coloană vertebrală.', 'Râma și melcul nu au oase.', 'Plămâni: câinele. Branhii: peștele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor: 'Vertebratele au coloană vertebrală. Peștii respiră cu branhii, celelalte vertebrate cu plămâni.' });
  return [
    e('Ce animal are coloană vertebrală?', 'calul', ['râma', 'melcul']),
    e('Ce animal nu are oase?', 'melcul', ['câinele', 'peștele']),
    e('Cu ce respiră peștele?', 'cu branhiile', ['cu plămânii', 'cu aripile']),
    e('Cu ce respiră câinele?', 'cu plămânii', ['cu branhiile', 'cu coada']),
    e('Ce are furnica pe dinafară?', 'o crustă tare', ['blană deasă', 'pene']),
    e('Ce organ digeră hrana la vacă?', 'stomacul', ['creierul', 'plămânul']),
  ];
}
