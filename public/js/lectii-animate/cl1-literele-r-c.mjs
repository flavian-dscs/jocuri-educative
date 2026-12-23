// Comunicare în limba română, clasa I: Literele R r și C c – de tipar și de mână, sunetul, silabe (ra, ru, ca, cu),
// cuvinte (rac, mac, arc, mere, mare) și propoziții doar cu literele învățate (m, a, n, u, e, i, r, c). Profesor: Bipo.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';
import * as G from './grafice.mjs';
import { tiparSiMana } from './scris-de-mana.mjs';

export const LECTIE = { id: 'cl1-literele-r-c', titlu: 'Literele R r și C c', icon: '🔤', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-literele-r-c'] };
export const CAPITOLE = ['Pornim', 'Litera R', 'Litera C', 'Citim', 'Regula'];

const GALBEN = '#fef9c3';
const tipar = (w, e, l) => [{ k: 'L', w, x: 210, y: 160, m: 120, c: GALBEN, l: 'de tipar' }, { k: 'p', e, l, x: 450, y: 160, m: 100 }];
const scris = (w, y = 170, m = 90) => [{ k: 'cit', w, box: true, m, x: 312, y }];
const PROPOZITII = [['p1', 'Ana are un rac.'], ['p2', 'Mama are mere.']];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm literele R și C. Cu ele citim despre un rac și despre mere!' },
  { c: 'C', poza: 'bucuros', t: 'Un rac? Abia aștept!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Aceasta este litera R. R mare de tipar are un bastonaș, o burtică rotundă sus și un picioruș aplecat. r mic e mai simplu: un bastonaș cu o rămurică sus.', s: { obiecte: tipar('R r', '🦞', 'rac') } },
  { c: 'B', poza: 'arata', t: 'Litera R ține locul sunetului r. Vârful limbii tremură, ca un motor mic: rrr! Îl auzim în rac, rață și trandafir.', s: { obiecte: rand([['p1', '🦞', 'rac'], ['p2', '🦆', 'rață'], ['p3', '🌹', 'trandafir']], 170, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'De mână, r mic urcă pe o linie aplecată, face sus un noduleț mic și coboară cu un bastonaș cu întoarcere jos. Litera R mare de mână o scriem înaltă, până în spațiul de sus.', s: { obiecte: [{ k: 'L', w: 'R r', mana: true, x: 312, y: 70, m: 70, c: GALBEN }, G.pe('mr', G.desen(G.bastonaseJos(), { liniatura: true }), 312, 200, 380, 'se termină cu bastonaș cu întoarcere jos')] } },
  { c: 'B', q: { text: 'Care cuvânt începe cu sunetul r?', rostit: 'Care cuvânt începe cu sunetul r: rață, mamă sau nas?', var: ['rață', 'mamă', 'nas'], corect: 'rață', bine: 'Bravo! Rață începe cu sunetul r.', rau: 'Spune rar: rață. Primul sunet este r.' }, s: { obiecte: tiparSiMana('L', 'R r', 312, 150, 120) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Aceasta este litera C. C mare și c mic de tipar arată la fel: un cerc deschis în dreapta. c mic e doar mai mic.', s: { obiecte: tipar('C c', '🐴', 'cal') } },
  { c: 'B', poza: 'arata', t: 'Litera C ține locul sunetului c din cal, cub și cuc. De mână, c mic este un semioval deschis spre dreapta. C mare de mână e tot un semioval, dar mai înalt.', s: { obiecte: [{ k: 'L', w: 'C c', mana: true, x: 312, y: 52, m: 56, c: GALBEN }, ...rand([['p1', '🐴', 'cal'], ['p2', '🧊', 'cub'], ['p3', '🐦', 'cuc']], 145, { m: 56 }), G.pe('mc', G.desen(G.semiovaleStanga(), { liniatura: true }), 312, 290, 340, 'semiovale')] } },
  { c: 'B', poza: 'arata', t: 'Atenție! Când după c vin e sau i, se citește altfel, ca în ceas sau cinci. Pe acestea le învățăm mai târziu, la grupurile ce și ci.', s: { obiecte: [...randCuv([['g1', 'ca'], ['g2', 'cu'], ['g3', 'ac']], 120, { m: 46 }), ...randCuv([['g4', 'ce'], ['g5', 'ci']], 260, { m: 46, bg: '#e2e8f0', l: 'mai târziu' })] } },
  { c: 'B', q: { text: '🐴 Cu ce literă începe cuvântul „cal”?', rostit: 'Cu ce literă începe cuvântul cal?', var: ['C', 'R', 'A'], corect: 'C', bine: 'Corect! Cal începe cu sunetul c, scris cu litera C.', rau: 'Spune rar: cal. Primul sunet este c.' }, s: { obiecte: [{ k: 'q1', e: '🐴', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum citim! Silabe noi: ra, re, ru, ca, cu. Și cuvinte scurte: rac, mac, arc.', s: { obiecte: [...randCuv([['s1', 'ra'], ['s2', 're'], ['s3', 'ru'], ['s4', 'ca'], ['s5', 'cu']], 120, { m: 46 }), ...randCuv([['c1', 'rac'], ['c2', 'mac'], ['c3', 'arc']], 260, { m: 46, bg: '#fde68a' })] } },
  { c: 'B', poza: 'arata', t: 'Lipim silabele și citim cuvinte mai lungi: a-re, me-re, ma-re.', s: { obiecte: [...randCuv([['c4', 'are'], ['c5', 'mere'], ['c6', 'mare']], 140, { m: 46 }), ...rand([['e5', '🍎', ''], ['e6', '🌊', '']], 270, { m: 60 }).map((o, i) => ({ ...o, x: [312, 468][i] }))] } },
  { c: 'C', poza: 'bucuros', t: 'Pot să încerc o propoziție? Ana are un rac!', s: { obiecte: [...coloanaCuv(PROPOZITII.slice(0, 1), 150, { m: 52 }), { k: 'rac', e: '🦞', x: 312, y: 280, m: 80 }] } },
  { c: 'B', poza: 'bucuros', t: 'Bravo, {nume}! Și încă una: Mama are mere. Ai citit doar cu literele învățate!', s: { obiecte: coloanaCuv(PROPOZITII, 130, { m: 52 }, 110) } },
  { c: 'B', q: { text: 'Ce are Ana?', rostit: 'Ana are un rac. Ce are Ana?', var: ['un rac', 'un nai', 'mere'], corect: 'un rac', bine: 'Corect! Ana are un rac.', rau: 'Citește din nou: Ana are un rac.' } },
  { c: 'B', q: { text: 'Ce cuvânt scrie pe tablă?', rostit: 'Citește: ce cuvânt scrie pe tablă?', var: ['mac', 'rac', 'arc'], corect: 'mac', bine: 'Bravo! Scrie mac, ca floarea roșie de pe câmp.', rau: 'Prima literă este m. Scrie mac.' }, s: { obiecte: scris('mac') } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte literele de azi.', s: { obiecte: [], card: { mana: 'R r   C c', titlu: '⭐ Literele R și C', randuri: ['R r: sunetul r, ca în rac.', 'C c: sunetul c, ca în cal, cub, cuc.', 'Citim: Ana are un rac. Mama are mere.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Spune cuvântul rar și ascultă sunetele.' });
  return [
    e('🦆 Cu ce literă începe „rață”?', 'Cu ce literă începe cuvântul rață?', 'R', ['C', 'N']),
    e('🧊 Cu ce literă începe „cub”?', 'Cu ce literă începe cuvântul cub?', 'C', ['R', 'U']),
    e('Ce silabă formăm din r și u?', 'Ce silabă formăm din sunetul r și sunetul u?', 'ru', ['ur', 'cu']),
    e('Lipește silabele: me-re. Ce cuvânt obții?', null, 'mere', ['mare', 'are']),
    e('Citește: „Mama are mere.” Ce are mama?', 'Mama are mere. Ce are mama?', 'mere', ['un rac', 'un arc']),
    e('Cu ce literă se termină „rac”?', 'Cu ce literă se termină cuvântul rac?', 'C', ['R', 'A']),
  ];
}
