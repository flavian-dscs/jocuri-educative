// Arte vizuale și abilități practice, clasa a III-a: croirea după tipar (ace cu gămălie, cretă de croitorie, foarfecă
// cu un adult), punctul peste margine la o pernuță din fetru cu levănțică, împletirea în trei fire. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-textile', titlu: 'Textile: croim, coasem și împletim', icon: '🪡', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-textile-croire-coasere'] };
export const CAPITOLE = ['Pornim', 'Tiparul și croirea', 'Coasem', 'Împletim', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja punctul înainte, punctul înapoi și cruciulița. Azi lucrăm ca niște croitori: tăiem materialul după tipar, coasem o pernuță parfumată și împletim o brățară.' },
  { c: 'B', poza: 'arata', t: 'Lucrăm cu fetru, un material gros și moale, care nu se destramă la margini. E foarte bun pentru început. Mai avem nevoie de un ac cu ureche mare, ață groasă, ace cu gămălie și o foarfecă de croitorie.', s: { obiecte: rand([['fetru', '🟥', 'fetru'], ['ac', '🪡', 'ac și ață'], ['foarfeca', '✂️', 'foarfecă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța mai întâi! Acele cu gămălie stau înfipte într-o pernuță de ace, nu împrăștiate pe masă. Cu foarfeca lucrăm doar când un adult e lângă noi, iar când nu tăiem, o lăsăm închisă.' },
  { c: 'B', q: { text: 'Unde ținem acele cu gămălie când nu le folosim?', var: ['înfipte în pernuță', 'pe masă', 'în buzunar'], corect: 'înfipte în pernuță', bine: 'Corect! În pernuță acele nu se pierd și nu înțeapă pe nimeni.', rau: 'Acele cu gămălie stau înfipte în pernuța de ace, ca să nu ne înțepăm.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Croirea înseamnă să tăiem materialul după un tipar. Tiparul este o formă decupată din hârtie: o inimă, o stea sau un cerc. El ne arată exact pe unde tăiem.', s: { obiecte: coloanaCuv([['c1', '1. Decupez tiparul din hârtie'], ['c2', '2. Îl prind pe fetru cu ace'], ['c3', '3. Conturez cu creta de croitorie'], ['c4', '4. Scot acele și tai pe contur']], 90) } },
  { c: 'B', poza: 'arata', t: 'Prindem tiparul pe material cu două sau trei ace cu gămălie, ca să nu alunece. Conturăm cu creta de croitorie sau cu o bucățică de săpun uscat. Apoi scoatem acele și tăiem pe linie.' },
  { c: 'C', poza: 'gandeste', t: 'Pentru pernuță îmi trebuie două inimi la fel. Le tai pe rând?' },
  { c: 'B', poza: 'bucuros', t: 'Poți să pui două bucăți de fetru una peste alta și să le tai odată. Așa ies două inimi exact la fel: fața și spatele pernuței.', s: { obiecte: [{ k: 'inima', e: '❤️', l: 'fața și spatele', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'Ce este tiparul?', var: ['o formă de hârtie', 'un fel de ac', 'un nod de ață'], corect: 'o formă de hârtie', bine: 'Bravo! Tiparul ne arată unde tăiem, ca forma să iasă exactă.', rau: 'Tiparul este forma de hârtie după care croim materialul.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Ca să unim cele două inimi, învățăm un punct nou: punctul peste margine. Acul intră mereu din aceeași parte, iar ața trece peste marginea materialului. Pe margine apar dungi mici, înclinate.', s: { obiecte: [{ k: 'punct', w: '/ / / / / / / / /', l: 'punctul peste margine', x: 312, y: 150, m: 44, c: '#b91c1c' }] } },
  { c: 'B', poza: 'arata', t: 'Facem împunsăturile la aceeași distanță de margine și la aceeași distanță una de alta. Tragem ața doar până se întinde, nu mai tare.' },
  { c: 'B', q: { text: 'Ce se întâmplă dacă tragem prea tare de ață?', var: ['marginea se încrețește', 'cusătura strălucește', 'fetrul se colorează'], corect: 'marginea se încrețește', bine: 'Exact! Ața prea strânsă adună materialul. O tragem doar până se întinde.', rau: 'Ața trasă prea tare încrețește marginea. O tragem doar până se întinde.' } },
  { c: 'B', poza: 'arata', t: 'Lăsăm o mică deschidere. Prin ea umplem pernuța cu vată și cu puțină levănțică uscată. Apoi coasem și deschiderea și facem un nod pe spate.' },
  { c: 'C', poza: 'bucuros', t: 'Pernuța mea miroase a levănțică! O pun în dulap, printre haine.' },
  { c: 'B', q: { text: 'De ce lăsăm o deschidere când coasem pernuța?', var: ['ca s-o umplem', 'ca să respire', 'ca să se rupă'], corect: 'ca s-o umplem', bine: 'Corect! Prin deschidere punem vata și levănțica, apoi o coasem.', rau: 'Lăsăm o deschidere ca să umplem pernuța, apoi o închidem cu câteva împunsături.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Împletirea unește fire fără ac. Luăm trei fire de lână, de culori diferite. Le legăm cu un nod la un capăt și lipim nodul de masă cu o bandă adezivă.', s: { obiecte: rand([['lana', '🧶', 'trei fire de lână'], ['banda', '📎', 'nodul prins de masă']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Firul din stânga trece peste cel din mijloc. Apoi firul din dreapta trece peste noul fir din mijloc. Repetăm, strângând ușor, până când împletitura înconjoară încheietura mâinii.' },
  { c: 'B', poza: 'arata', t: 'Facem un nod și la celălalt capăt, apoi legăm brățara la mâna unui prieten. Tot prin împletire se fac și funiile, șnururile sau coșurile de nuiele.' },
  { c: 'B', q: { text: 'Câte fire folosim pentru o cosiță simplă?', var: [3, 2, 5], corect: 3, bine: 'Bravo! Trei fire, puse pe rând peste cel din mijloc.', rau: 'Cosița simplă se face din trei fire, puse pe rând peste cel din mijloc.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: croim după tipar, prins cu ace și conturat cu creta. Unim două bucăți cu punctul peste margine și împletim trei fire în cosiță. Acele stau în pernuță, iar foarfeca o folosim doar cu un adult lângă noi.', s: { obiecte: [], card: { titlu: '⭐ Croim, coasem, împletim', randuri: ['Croiesc: tipar prins cu ace, conturat cu cretă', 'Cos marginile cu punctul peste margine', 'Împletesc trei fire, pe rând peste cel din mijloc', 'Acele în pernuță, foarfeca doar cu un adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Croim după tipar, conturat cu creta. Coasem marginile cu punctul peste margine. Cosița are trei fire. Acele stau în pernuță.' });
  return [
    e('Forma de hârtie după care tăiem materialul se numește...', null, 'tipar', ['ghem', 'nasture']),
    e('Tăierea materialului după tipar se numește...', null, 'croire', ['coasere', 'împletire']),
    e('Conturul tiparului pe material îl trasăm cu...', null, 'creta de croitorie', ['pixul cu gel', 'acuarela']),
    e('Punctul la care ața trece peste marginea materialului este punctul...', null, 'peste margine', ['înainte', 'în cruciuliță']),
    e('🧶 Pentru o cosiță simplă împletim...', 'Câte fire împletim pentru o cosiță simplă?', 'trei fire', ['un fir', 'zece fire']),
    e('📍 Acele cu gămălie le ținem...', 'Unde ținem acele cu gămălie?', 'în pernuța de ace', ['pe scaun', 'pe masă']),
  ];
}
