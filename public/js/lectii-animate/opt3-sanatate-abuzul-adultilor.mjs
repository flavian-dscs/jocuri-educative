// Educație pentru sănătate (opțional), clasa a III-a: Abuzul adulților asupra copiilor – îl recunosc (corpul meu, secrete bune și rele) și cer ajutor (adulți de încredere, Telefonul Copilului). Profesor: Trusi.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-sanatate-abuzul-adultilor', titlu: 'Abuzul adulților asupra copiilor: îl recunosc și cer ajutor', icon: '🛡️', clasa: 3, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-sanatate-abuzul-adultilor'] };
export const CAPITOLE = ['Pornim', 'Grija adulților', 'Ce nu e în regulă', 'Corpul meu, secretele', 'Cer ajutor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const GRIJA = rand([['ma', '🍲', 'hrană'], ['ca', '🏠', 'casă'], ['sc', '🎒', 'școală'], ['dr', '💛', 'dragoste'], ['re', '📏', 'reguli']], 150, { m: 72 });
const ABUZ = coloanaCuv([['a1', '👋 lovit, rănit sau pedepsit dur'], ['a2', '💬 jignit, umilit, amenințat mereu'], ['a3', '🍽️ lăsat fără hrană sau îngrijire'], ['a4', '🚫 atins pe părțile intime']], 70, { m: 22, bg: '#fecdd3' }, 70);
const SECRETE = [
  et('s0', '🎁 surpriză bună', 170, 60, '#bbf7d0', 24), et('r0', '😟 secret rău', 454, 60, '#fecdd3', 24),
  et('s1', 'te face să zâmbești', 170, 140, '#ffffff'), et('r1', 'te face să te simți rău', 454, 140, '#ffffff'),
  et('s2', 'se află curând', 170, 210, '#ffffff'), et('r2', '„să nu spui nimănui, niciodată”', 454, 210, '#ffffff'),
  et('s3', 'ex.: cadoul pentru mama', 170, 280, '#ffffff'), et('r3', '→ îl spun unui adult', 454, 280, '#ffffff'),
];
const AJUTOR = [et('n', 'Nu e vina ta.', 312, 60, '#bbf7d0', 30), et('a', 'Nu te crede? Spune altui adult.', 312, 140, '#bfdbfe', 24), et('t', '📞 Telefonul Copilului: 116 111, gratuit', 312, 220, '#fde68a', 22), et('u', '⭐ Pericol: sun la 112', 312, 300, '#fecaca', 24)];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi. Azi vorbim despre ceva foarte important: cum ne ocrotim și cum cerem ajutor dacă un adult se poartă rău cu un copil.', s: { obiecte: [{ k: 'sc', e: '🛡️', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Dar adulții au mereu dreptate, nu? Trebuie să facem tot ce ne spun ei?' },
  { c: 'B', poza: 'arata', t: 'Cei mai mulți adulți au grijă de copii și îi ocrotesc. Dar dacă un adult îți cere ceva care te rănește sau te sperie, ai voie să spui NU și să ceri ajutor.', s: { obiecte: [{ k: 'ad', e: '🧑', x: 200, y: 150, m: 110 }, { k: 'co', e: '🧒', x: 424, y: 150, m: 90 }, et('nu', 'ai voie să spui NU', 312, 290, '#bbf7d0', 26)] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Adulții care au grijă de tine îți dau hrană, o casă, te trimit la școală și te iubesc. Ei îți pun și reguli, de exemplu ora de culcare.', s: { obiecte: GRIJA } },
  { c: 'B', poza: 'arata', t: 'Când un părinte îți spune NU la încă o oră pe tabletă sau te pune să-ți faci temele, nu e abuz. Regulile sunt pentru binele tău.', s: { obiecte: cu(GRIJA, 're', { lumina: true }) } },
  { c: 'B', q: { text: 'Mama nu te lasă să stai la televizor până noaptea târziu. Este abuz?', var: ['nu, e o regulă pentru binele meu', 'da, e abuz', 'da, trebuie să sun la urgențe'], corect: 'nu, e o regulă pentru binele meu', bine: 'Corect! Regulile pentru somn și sănătate arată grijă.', rau: 'O regulă pusă pentru sănătatea ta nu este abuz. E un semn de grijă.' }, s: { obiecte: GRIJA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Abuz înseamnă că un adult îi face rău unui copil. Iată ce nu este niciodată în regulă.', s: { obiecte: ABUZ, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Nu e în regulă ca un adult să lovească un copil sau să-l rănească. Nici să-l jignească, să-l umilească sau să-l amenințe mereu.', s: { obiecte: cu(ABUZ, ['a1', 'a2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nu e în regulă nici ca un copil să fie lăsat des fără mâncare, fără haine potrivite, fără îngrijire când e bolnav sau fără școală. Asta se numește neglijare.', s: { obiecte: cu(ABUZ, 'a3', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea NU este în regulă?', var: ['un adult jignește și amenință mereu un copil', 'un părinte îi cere copilului să-și facă patul', 'învățătoarea dă teme'], corect: 'un adult jignește și amenință mereu un copil', bine: 'Bravo! Jignirile și amenințările repetate fac rău.', rau: 'Patul făcut și temele sunt îndatoriri obișnuite. Jignirile și amenințările repetate nu sunt în regulă.' }, s: { obiecte: ABUZ } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Corpul tău îți aparține. Părțile acoperite de costumul de baie sunt părți intime. Nimeni nu are voie să le atingă, să le privească sau să-ți ceară să le arăți.', s: { obiecte: [{ k: 'cb', e: '🩱', x: 200, y: 150, m: 110 }, { k: 'sc', e: '🛡️', x: 424, y: 150, m: 110 }, et('ci', 'corpul meu îmi aparține', 312, 290, '#bfdbfe', 26)] } },
  { c: 'B', poza: 'arata', t: 'Doar medicul te poate consulta, cu un părinte alături, și îți explică ce face. Și nimeni nu are voie să-ți ceară să-i atingi corpul sau să-ți arate poze nepotrivite.', s: { obiecte: cu(ABUZ, 'a4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ascultă și de semnele corpului tău. Dacă simți un nod în stomac, inima îți bate tare sau vrei să pleci, poate fi un semn că ceva nu e în regulă.', s: { obiecte: rand([['st', '😣', 'nod în stomac'], ['in', '💓', 'inima bate tare'], ['pl', '🚶', 'vreau să plec']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă adultul îmi spune că e secretul nostru și că nu am voie să spun nimănui?' },
  { c: 'B', poza: 'arata', t: 'Există surprize bune, ca un cadou pentru ziua mamei. Ele te fac să zâmbești și se află curând. Dar un secret care îți face rău sau te sperie se spune mereu unui adult de încredere.', s: { obiecte: SECRETE } },
  { c: 'B', q: { text: 'Un adult îți spune: „Să nu spui nimănui ce s-a întâmplat, e secretul nostru.” Te simți rău. Ce faci?', var: ['spun unui adult de încredere', 'păstrez secretul', 'uit și tac'], corect: 'spun unui adult de încredere', bine: 'Corect! Secretele care te fac să te simți rău se spun mereu.', rau: 'Un secret care te face să te simți rău nu se păstrează. Îl spui unui adult de încredere.' }, s: { obiecte: cu(SECRETE, ['r0', 'r1', 'r2', 'r3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este o surpriză bună, pe care o poți păstra?', var: ['cadoul pregătit pentru ziua bunicii', 'un adult care te-a lovit', 'cineva care ți-a cerut poze'], corect: 'cadoul pregătit pentru ziua bunicii', bine: 'Bravo! Surpriza bună se află curând și aduce bucurie.', rau: 'Lovitul și cererile de poze nu sunt surprize. Pe acestea le spui unui adult. Cadoul pentru bunica e o surpriză bună.' }, s: { obiecte: SECRETE } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Dacă ți se întâmplă ceva ce nu e în regulă sau dacă i se întâmplă unui prieten, spune NU, pleacă dacă poți și vorbește cu un adult de încredere.', s: { obiecte: rand([['nu', '✋', 'spun NU'], ['pl', '🚶', 'plec'], ['sp', '💬', 'spun unui adult']], 150, { m: 95 }) } },
  { c: 'B', poza: 'arata', t: 'Adulți de încredere pot fi: un părinte, bunicii, învățătorul, consilierul școlar sau medicul. Nu e niciodată vina copilului, chiar dacă cineva spune altfel.', s: { obiecte: AJUTOR } },
  { c: 'B', poza: 'arata', t: 'Dacă primul adult nu te ascultă, spune altuia, până când cineva te ajută. Poți suna gratuit la Telefonul Copilului: unu-unu-șase, unu-unu-unu. Iar dacă ești în pericol chiar acum, sună la unu-unu-doi.', s: { obiecte: cu(AJUTOR, ['a', 't', 'u'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ai spus unui adult ce s-a întâmplat, dar nu te-a crezut. Ce faci?', var: ['spun altui adult de încredere', 'nu mai spun nimănui', 'cred că e vina mea'], corect: 'spun altui adult de încredere', bine: 'Bravo! Continui să ceri ajutor până te ajută cineva.', rau: 'Nu renunța și nu e vina ta. Spune altui adult de încredere sau sună la Telefonul Copilului.' }, s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'Al cui este corpul tău?', var: ['al meu', 'al oricui', 'al adulților'], corect: 'al meu', bine: 'Corect! Corpul tău îți aparține și ai dreptul să fie respectat.', rau: 'Corpul tău îți aparține doar ție. Nimeni nu are voie să-ți atingă părțile intime.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: desenează conturul palmei tale pe o foaie. Pe fiecare deget, scrie numele unui adult de încredere. Păstrează desenul. Așa știi mereu cui poți să-i spui.', s: { obiecte: [{ k: 'ma', e: '🖐️', x: 312, y: 140, m: 140 }, et('mi', 'mâna încrederii: 5 adulți', 312, 290, '#bbf7d0', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Am scris pe degete: mama, tata, bunica, doamna învățătoare și medicul de familie. Acum am o mână plină de ajutor!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: ai dreptul să fii în siguranță, iar a cere ajutor înseamnă curaj.', s: { obiecte: [], card: { titlu: '⭐ Sunt în siguranță', randuri: ['Corpul meu îmi aparține', 'Spun NU și plec dacă ceva nu e în regulă', 'Secretele care mă fac să mă simt rău le spun', 'Spun unui adult de încredere, iar dacă nu mă crede, altuia', 'Nu e niciodată vina copilului', 'Telefonul Copilului, gratuit: unu-unu-șase, unu-unu-unu', 'La pericol, sun la 112'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Corpul meu îmi aparține. Spun NU, plec și vorbesc cu un adult de încredere. Nu e vina copilului.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ora de culcare stabilită de părinți este...', 'o regulă pentru binele meu', ['un abuz', 'o pedeapsă nedreaptă'], 'Regulile pentru sănătate arată grijă.'),
    e('Când un adult îi face rău unui copil, se numește...', 'abuz', ['joacă', 'regulă']),
    e('Lăsarea unui copil fără hrană și îngrijire se numește...', 'neglijare', ['educație', 'vacanță']),
    e('Părțile acoperite de costumul de baie sunt...', 'părți intime', ['părți pentru oricine', 'nu au nume']),
    e('Un secret care te face să te simți rău...', 'îl spui unui adult de încredere', ['îl păstrezi mereu', 'îl uiți']),
    e('Cadoul pregătit pentru ziua mamei este...', 'o surpriză bună', ['un secret rău', 'un abuz']),
    e('Dacă un adult nu te crede, tu...', 'spui altui adult', ['renunți', 'taci'], 'Continui să ceri ajutor până te ajută cineva.'),
    e('Când un adult face rău unui copil, vina este...', 'a adultului, nu a copilului', ['a copilului', 'a nimănui']),
    e('Apelul la Telefonul Copilului este...', 'gratuit', ['foarte scump', 'doar pentru adulți'], 'Telefonul Copilului este gratuit.'),
    e('Dacă ești în pericol chiar acum, suni la...', '112', ['un prieten din joc', 'un coleg de clasă'], 'Numărul unic pentru urgențe este 112.'),
  ];
}
