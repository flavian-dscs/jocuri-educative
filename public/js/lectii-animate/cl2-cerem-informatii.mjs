// Comunicare în limba română, clasa a II-a: cerem informații cu întrebări clare și politicoase (unde, când, cât, cum),
// dăm răspunsuri complete și precise (și indicații de drum), cerem lămuriri; numărul de urgență 112 și ce nu
// spunem necunoscuților. Profesor: Bipo.
import { FINAL, randCuv, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-cerem-informatii', titlu: 'Cerem și dăm informații', icon: '❓', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-cerem-dam-informatii'] };
export const CAPITOLE = ['Pornim', 'Întrebarea clară', 'Răspunsul precis', 'Informații importante', 'Regula'];

const scena = (e, w, m = 26) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 280 }];
const CUVINTE = randCuv([['c1', 'Unde?'], ['c2', 'Când?'], ['c3', 'Cât?'], ['c4', 'Cum?'], ['c5', 'Cine?']], 200, { m: 28, bg: '#fde68a' });
const DRUM = coloanaCuv([
  ['d1', '1. Mergi pe hol până la capăt.'],
  ['d2', '2. Urci scările la etajul 1.'],
  ['d3', '3. Biblioteca e prima ușă la dreapta.'],
], 130, { m: 22 }, 80);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm să cerem o informație, adică să aflăm ceva ce nu știm. Și să dăm informații clare, ca să fim înțeleși.' },
  { c: 'C', poza: 'gandeste', t: 'Adică să întreb unde este ceva sau când începe ceva?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact! O întrebare clară începe cu cuvântul potrivit. Unde cere un loc, când cere un timp, cât cere o cantitate sau un preț.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Vrei să afli la ce oră începe filmul. Cu ce cuvânt întrebi?', var: ['Când?', 'Unde?', 'Cine?'], corect: 'Când?', bine: 'Bravo! Când cere timpul: Când începe filmul?', rau: 'Ora este un timp, deci întrebăm cu: Când începe filmul?' }, s: { obiecte: cu(CUVINTE, 'c2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Unui adult îi cerem întâi atenția, politicos. Apoi punem întrebarea: Mă scuzați, puteți să-mi spuneți unde este biblioteca?', s: { obiecte: scena('📚', 'Mă scuzați, unde este biblioteca?', 22) } },
  { c: 'B', q: { text: 'Care întrebare e clară și politicoasă?', var: ['Mă scuzați, cât costă?', 'Hei, cât e?', 'Cât?'], corect: 'Mă scuzați, cât costă?', bine: 'Corect! Am cerut atenția politicos și am întrebat clar.', rau: 'Începem cu Mă scuzați, apoi întrebăm clar: cât costă?' }, s: { obiecte: scena('🛒', 'La magazin') } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când dăm o informație, răspundem precis. La întrebarea: Unde e mingea? răspunsul Acolo nu ajută. Spunem: Mingea e în dulap, pe raftul de jos.', s: { obiecte: [{ k: 'em', e: '⚽', x: 312, y: 90, m: 90 }, { k: 'r1', w: 'Acolo.', box: true, tai: true, m: 26, x: 312, y: 200 }, { k: 'r2', w: 'Mingea e în dulap, pe raftul de jos.', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 290 }] } },
  { c: 'B', poza: 'arata', t: 'Când cineva întreabă drumul, spunem pașii în ordine. Mergi pe hol până la capăt. Urci scările la etajul întâi. Biblioteca e prima ușă la dreapta.', s: { obiecte: DRUM } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă nu am înțeles tot drumul?', s: { obiecte: cu(DRUM, 'd2', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Atunci ceri o lămurire: Puteți repeta, vă rog? La care etaj urc? Nu e nicio rușine să întrebi din nou.', s: { obiecte: scena('🔁', 'Puteți repeta, vă rog?') } },
  { c: 'B', q: { text: 'Colegul întreabă: Unde e foarfeca? Ce răspuns e precis?', var: ['În penarul meu.', 'Pe acolo.', 'Nu știu, caută.'], corect: 'În penarul meu.', bine: 'Perfect! Colegul știe exact unde să caute.', rau: 'Un răspuns precis spune locul exact: În penarul meu.' }, s: { obiecte: [{ k: 'em', e: '✂️', x: 312, y: 160, m: 130 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele informații sunt foarte importante. Numărul de urgență este unu, unu, doi. Îl sunăm doar când e un pericol adevărat: un incendiu, un accident sau cineva care a leșinat.', s: { obiecte: [{ k: 'em', e: '🚒🚑🚓', x: 312, y: 120, m: 80 }, { k: 'fr', w: '📞 112', box: true, bg: '#fecdd3', m: 44, x: 312, y: 280 }] } },
  { c: 'B', poza: 'arata', t: 'La unu, unu, doi vorbim calm. Spunem ce s-a întâmplat și unde suntem, apoi răspundem la întrebări. Nu închidem până nu ne spune operatorul.', s: { obiecte: [{ k: 'em', e: '🧑‍💼🎧', x: 312, y: 120, m: 90 }, { k: 'fr', w: 'Ce s-a întâmplat? Unde?', box: true, m: 26, x: 312, y: 280 }] } },
  { c: 'B', q: { text: 'Când sunăm la 112?', rostit: 'Când sunăm la unu, unu, doi?', var: ['la un incendiu', 'ca să glumim', 'când ne plictisim'], corect: 'la un incendiu', bine: 'Bravo! Sunăm doar când e un pericol adevărat.', rau: 'Numărul de urgență nu e pentru glume. Îl sunăm la un pericol adevărat, cum e un incendiu.' } },
  { c: 'B', poza: 'arata', t: 'Sunt și informații pe care nu le dăm necunoscuților: unde locuim, parolele sau când suntem singuri acasă. Spunem politicos: Nu pot să vă spun. Vorbiți cu părinții mei.', s: { obiecte: scena('🔒', 'Nu pot să vă spun.') } },
  { c: 'B', q: { text: 'Un necunoscut te întreabă pe stradă unde locuiești. Ce faci?', var: ['nu îi spun', 'îi spun adresa', 'îl duc acolo'], corect: 'nu îi spun', bine: 'Bravo! Nu spunem adresa necunoscuților și mergem la un adult de încredere.', rau: 'Adresa nu o spunem necunoscuților. Mergem la un adult de încredere.' }, s: { obiecte: [{ k: 'em', e: '🧍❓', x: 312, y: 160, m: 110 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum cerem și cum dăm informații.', s: { obiecte: [], card: { titlu: '⭐ Cerem și dăm informații', randuri: ['Întrebăm clar: Unde? Când? Cât? Cum?', 'Răspundem precis și cerem lămuriri.', 'Urgență: 112. Adresa nu o spunem străinilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Întrebăm clar și politicos, iar răspundem precis.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce cuvânt cere un loc?', null, 'Unde?', ['Când?', 'Cât?'], 'Unde cere un loc: Unde este școala?'),
    e('Ce cuvânt cere un preț?', null, 'Cât?', ['Cine?', 'Unde?'], 'Cât cere o cantitate sau un preț: Cât costă?'),
    e('Care este numărul de urgență?', null, '112', ['211', '121'], 'Numărul de urgență este unu, unu, doi.'),
    e('Nu ai înțeles răspunsul. Ce spui?', null, 'Puteți repeta, vă rog?', ['Gata, am plecat.', 'Nu-mi pasă.']),
    e('Unde e cartea? Ce răspuns e precis?', null, 'Pe masa din sufragerie.', ['Undeva.', 'Pe acolo.']),
    e('Cui NU îi spui unde locuiești?', 'Cui nu îi spui unde locuiești?', 'unui necunoscut', ['bunicii', 'mamei'], 'Adresa nu o spunem necunoscuților.'),
  ];
}
