// Educație pentru sănătate (opțional), clasa I: Gripa și răceala – cum ne ferim de viroze. Profesor: Trusi.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-sanatate-gripa-viroze', titlu: 'Gripa și răceala: cum ne ferim de viroze', icon: '🤧', clasa: 1, materie: 'educatie-sanatate', mascota: 'trusi', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-sanatate-gripa-viroze'] };
export const CAPITOLE = ['Pornim', 'Ce sunt virozele', 'Cum se iau', 'Ne ferim', 'Regula'];

const r = (items, m = 80) => ({ obiecte: rand(items, 160, { m }) });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Trusi, trusa de prim ajutor. Iarna, mulți copii răcesc. Azi învățăm cum ne ferim de gripă și de răceală.', s: r([['z', '❄️', '']], 130) },
  { c: 'C', poza: 'gandeste', t: 'Hapciu! Și eu am fost răcit luna trecută.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Răceala și gripa sunt viroze. Le produc virusurile, niște microbi atât de mici încât nu le vedem.', s: r([['v', '🦠', 'virusuri']], 120) },
  { c: 'B', poza: 'arata', t: 'Când suntem răciți, de obicei ne curge nasul, strănutăm, tușim și ne doare puțin gâtul.', s: r([['n', '🤧', 'nasul curge'], ['t', '😷', 'tuse'], ['g', '😣', 'durere de gât']], 85) },
  { c: 'B', poza: 'arata', t: 'Gripa este mai puternică. Vine dintr-odată, cu febră mare, dureri de cap și de corp și multă oboseală.', s: r([['f', '🌡️', 'febră mare'], ['b', '🤒', 'dureri'], ['o', '🥱', 'oboseală']], 85) },
  { c: 'B', q: { text: 'Care este, de obicei, mai puternică?', var: ['gripa', 'răceala'], corect: 'gripa', bine: 'Corect! Gripa vine cu febră mare și multă oboseală.', rau: 'Răceala e de obicei mai ușoară. Gripa e mai puternică, cu febră mare.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Dar cum ajung virusurile la mine?' },
  { c: 'B', poza: 'arata', t: 'Când un om bolnav tușește sau strănută, din gură și din nas ies picături foarte mici cu virusuri. Ele zboară prin aer.', s: r([['s', '🤧', 'strănut'], ['p', '💨', 'picături în aer']], 110) },
  { c: 'B', poza: 'arata', t: 'Picăturile cad și pe mâini, pe mese sau pe clanțe. Dacă le atingem, apoi ne ducem mâna la nas, la gură sau la ochi, virusurile intră în corp.', s: r([['m', '🖐️', 'mâna'], ['c', '🚪', 'clanța'], ['f', '😶', 'nas, gură, ochi']], 85) },
  { c: 'B', q: { text: 'Cum se răspândesc virusurile?', var: ['prin tuse și strănut', 'prin lumina soarelui', 'prin citit'], corect: 'prin tuse și strănut', bine: 'Bravo! Picăturile de la tuse și strănut duc virusurile mai departe.', rau: 'Virusurile zboară în picăturile mici de la tuse și strănut.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Ne ferim așa: ne spălăm des pe mâini și nu ne atingem ochii, nasul și gura cu mâinile nespălate.', s: r([['s', '🧼', 'mâini spălate des'], ['f', '😶', 'nu ating fața']], 100) },
  { c: 'B', poza: 'arata', t: 'Când tușim sau strănutăm, ne acoperim gura și nasul cu un șervețel sau cu cotul, nu cu palma.', s: { obiecte: [{ k: 's', e: '🧻', l: 'șervețel', x: 200, y: 160, m: 90 }, { k: 'cot', w: '💪 în cot', box: true, bg: '#bbf7d0', m: 30, x: 424, y: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Șervețelul folosit îl aruncăm imediat la coș. Apoi ne spălăm pe mâini.', s: r([['s', '🧻', ''], ['c', '🗑️', 'la coș'], ['m', '🧼', '']], 90) },
  { c: 'B', q: { text: 'Strănuți. Cu ce îți acoperi nasul?', var: ['cu cotul sau cu un șervețel', 'cu palma, apoi dau mâna cu colegul', 'nu îl acopăr'], corect: 'cu cotul sau cu un șervețel', bine: 'Perfect! Așa virusurile nu ajung pe mâini și pe colegi.', rau: 'Dacă strănutăm în palmă, virusurile ajung pe tot ce atingem. Strănutăm în cot sau într-un șervețel.' } },
  { c: 'B', poza: 'arata', t: 'Aerisim des camera și clasa. Mâncăm fructe și legume, bem apă, dormim destul și ne îmbrăcăm potrivit vremii.', s: r([['f', '🪟', 'aer curat'], ['h', '🍊', 'fructe'], ['a', '💧', 'apă'], ['d', '😴', 'somn'], ['i', '🧣', 'haine potrivite']], 70) },
  { c: 'B', poza: 'arata', t: 'Medicul poate recomanda și vaccinul împotriva gripei. El ajută corpul să se apere de gripă.', s: r([['d', '👩‍⚕️', 'medicul'], ['v', '💉', 'vaccinul']], 110) },
  { c: 'B', q: { text: 'De ce aerisim clasa?', var: ['ca să intre aer curat', 'ca să intre praful', 'ca să plece colegii'], corect: 'ca să intre aer curat', bine: 'Corect! Aerul curat ne ajută să ne ferim de viroze.', rau: 'Când aerisim, aerul vechi iese, iar aerul curat intră. Așa ne ferim de viroze.' } },
  { c: 'B', poza: 'arata', t: 'Dacă te îmbolnăvești, rămâi acasă, te odihnești și bei multe lichide. Așa te vindeci și nu-i îmbolnăvești pe colegi. Medicamentele le iei doar de la un adult, cum a spus medicul.', s: r([['p', '🛏️', 'odihnă'], ['c', '🍵', 'lichide'], ['a', '🏠', 'acasă']], 90) },
  { c: 'B', q: { text: 'Ai gripă. Ce faci?', var: ['stau acasă și mă odihnesc', 'merg la școală și dau mâna cu toți', 'mă joc afară în frig'], corect: 'stau acasă și mă odihnesc', bine: 'Bravo! Odihna te ajută să te vindeci.', rau: 'Corpul bolnav are nevoie de odihnă. Stăm acasă, ca să ne vindecăm și să nu-i îmbolnăvim pe alții.' } },
  { c: 'B', poza: 'arata', t: 'Activitate: exersează cu un adult. Prefă-te că strănuți și acoperă-ți nasul cu cotul. Apoi arată-i cum te speli pe mâini, ca la carte.', s: { obiecte: [{ k: 'cot', w: '💪 în cot', box: true, bg: '#bbf7d0', m: 30, x: 200, y: 160 }, { k: 's', e: '🧼', l: 'ca la carte', x: 424, y: 160, m: 90 }] } },
  { c: 'C', poza: 'bucuros', t: 'Hapciu, în cot! Acum știu și eu.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum te ferești de viroze!', s: { obiecte: [], card: { titlu: '⭐ Mă feresc de viroze', randuri: ['Mâini spălate des', 'Tușesc și strănut în cot sau în șervețel', 'Aer curat, somn, apă, fructe', 'Bolnav? Stau acasă și mă odihnesc'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Mâini spălate, tuse în cot, aer curat. Când sunt bolnav, stau acasă și mă odihnesc.' });
  return [
    e('🦠 Gripa și răceala sunt produse de...', 'virusuri', ['bomboane', 'cărți']),
    e('🤧 Când strănutăm, ne acoperim cu...', 'cotul sau un șervețel', ['palma deschisă', 'nimic']),
    e('🧻 Șervețelul folosit îl...', 'arunc la coș', ['pun în buzunar', 'dau colegului']),
    e('🌡️ Gripa vine de obicei cu...', 'febră și oboseală', ['poftă mare de alergat', 'pistrui']),
    e('🪟 Camera o aerisim...', 'des', ['niciodată', 'o dată pe an']),
    e('Virusurile intră în corp prin...', 'nas, gură sau ochi', ['păr', 'unghii']),
    e('🍵 Când ești bolnav, bei...', 'multe lichide', ['nimic', 'foarte puțin']),
    e('💉 Vaccinul împotriva gripei ne ajută să...', 'ne apărăm de gripă', ['creștem mai înalți', 'vedem mai bine']),
    e('💊 Medicamentele le iau...', 'doar de la un adult', ['singur', 'de la colegi']),
  ];
}
