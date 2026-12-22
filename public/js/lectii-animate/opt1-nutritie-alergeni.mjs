// Educație nutrițională (opțional), clasa I: Alergenii alimentari – ce sunt și cum îi recunoaștem. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt1-nutritie-alergeni', titlu: 'Alergenii alimentari: ce sunt și cum îi recunoaștem', icon: '🥜', clasa: 1, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['1-educatie-nutritionala-alergeni'] };
export const CAPITOLE = ['Pornim', 'Alergenii', 'Semnele', 'Cum ne ajutăm', 'Regula'];

const ALERGENI = [
  { k: 'lapte', e: '🥛', l: 'lapte', x: 104, y: 150, m: 70 },
  { k: 'oua', e: '🥚', l: 'ouă', x: 208, y: 150, m: 70 },
  { k: 'alune', e: '🥜', l: 'alune', x: 312, y: 150, m: 70 },
  { k: 'gluten', e: '🌾', l: 'gluten (grâu)', x: 416, y: 150, m: 70 },
  { k: 'peste', e: '🐟', l: 'pește', x: 520, y: 150, m: 70 },
];
const SEMNE = [
  { k: 'piele', box: true, w: '🔴 pete roșii, mâncărime', bg: '#fff3e0', c: '#bf360c', x: 312, y: 70, m: 26 },
  { k: 'buze', box: true, w: '👄 buze umflate', bg: '#fff3e0', c: '#bf360c', x: 312, y: 135, m: 26 },
  { k: 'nas', box: true, w: '🤧 strănut, nas care curge', bg: '#fff3e0', c: '#bf360c', x: 312, y: 200, m: 26 },
  { k: 'burta', box: true, w: '🤢 durere de burtă', bg: '#fff3e0', c: '#bf360c', x: 312, y: 265, m: 26 },
  { k: 'resp', box: true, w: '😮‍💨 respirație grea', bg: '#ffebee', c: '#c62828', x: 312, y: 330, m: 26 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi vorbim despre ceva important: alergiile la mâncare.', s: { obiecte: [{ k: 'a', e: '🍽️', x: 312, y: 160, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Colega mea, Ana, nu are voie să mănânce alune. De ce?' },
  { c: 'B', poza: 'arata', t: 'Probabil Ana are o alergie. Asta înseamnă că un aliment bun pentru alți copii îi poate face ei rău. Corpul ei crede, din greșeală, că alunele sunt periculoase.', s: { obiecte: [{ k: 'alune', e: '🥜', x: 312, y: 160, m: 130 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Alimentele care pot da alergii se numesc alergeni. Cei mai cunoscuți sunt laptele, ouăle, alunele, glutenul și peștele.', s: { obiecte: ALERGENI } },
  { c: 'B', poza: 'arata', t: 'Glutenul se află în grâu. Deci se află și în pâine, în paste și în biscuiți făcuți din făină de grâu.', s: { obiecte: [...cu(ALERGENI, 'gluten', { lumina: true }), { k: 'paine', e: '🍞', x: 230, y: 290, m: 60 }, { k: 'paste', e: '🍝', x: 394, y: 290, m: 60 }] } },
  { c: 'B', poza: 'arata', t: 'Mai există și intoleranța. Atunci burta nu poate digera bine un aliment, de exemplu laptele, și pe copil îl doare burta.', s: { obiecte: [{ k: 'lapte', e: '🥛', x: 230, y: 160, m: 100 }, { k: 'burta', e: '🤢', x: 420, y: 160, m: 100 }] } },
  { c: 'B', q: { text: 'Ce este un alergen?', var: ['un aliment care poate da alergie unor copii', 'o jucărie', 'un fel de apă'], corect: 'un aliment care poate da alergie unor copii', bine: 'Bravo! Laptele, ouăle, alunele, glutenul și peștele sunt alergeni cunoscuți.', rau: 'Alergenul este un aliment care, la unii copii, poate da o alergie.' }, s: { obiecte: ALERGENI } },
  { c: 'B', q: { text: 'În ce se află glutenul?', var: ['în grâu', 'în apă', 'în mere'], corect: 'în grâu', bine: 'Corect! Glutenul e în grâu, deci și în pâinea de grâu.', rau: 'Glutenul se află în grâu, deci și în pâine și în paste.' }, s: { obiecte: cu(ALERGENI, 'gluten', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Cum recunoaștem o alergie? Pot apărea pete roșii pe piele și mâncărime. Buzele se pot umfla.', s: { obiecte: cu(SEMNE, ['piele', 'buze'], { lumina: true }).slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Copilul poate strănuta, îi poate curge nasul sau îl poate durea burta.', s: { obiecte: cu(SEMNE, ['nas', 'burta'], { lumina: true }).slice(0, 4) } },
  { c: 'B', poza: 'arata', t: 'Dacă un copil respiră greu după ce a mâncat, chemăm imediat un adult. Adulții știu ce trebuie făcut.', s: { obiecte: cu(SEMNE, 'resp', { lumina: true }) } },
  { c: 'B', q: { text: 'După ce a mâncat, un coleg are pete roșii și îi e greu să respire. Ce faci?', var: ['chem imediat un adult', 'nu spun nimic', 'îi mai dau o bucată'], corect: 'chem imediat un adult', bine: 'Bravo! Un adult știe cum să-l ajute repede.', rau: 'Când un copil nu se simte bine după masă, chemăm imediat un adult.' }, s: { obiecte: SEMNE } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Alergiile le descoperă medicul. Copiii cu alergii știu ce nu au voie să mănânce, iar părinții îi spun și doamnei învățătoare.', s: { obiecte: [{ k: 'medic', e: '🧑‍⚕️', x: 230, y: 160, m: 110 }, { k: 'inv', e: '👩‍🏫', x: 420, y: 160, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Noi îi putem ajuta. Nu dăm mâncare colegilor fără să întrebăm un adult. Și nu râdem de un coleg cu alergie: nu e vina lui.', s: { obiecte: rand([['intreb', '🙋', 'întreb un adult'], ['prieten', '🤝', 'sunt prieten']], 160, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Pe ambalaje scrie ce alergeni are mâncarea. Uneori scrie: poate conține urme de alune. Adulții citesc aceste rânduri.', s: { obiecte: [{ k: 'eticheta', box: true, w: '⚠️ poate conține urme de alune', bg: '#fff', c: '#333', x: 312, y: 150, m: 28 }] } },
  { c: 'C', poza: 'bucuros', t: 'Atunci, de acum o să o întreb pe învățătoare înainte să-i dau Anei din gustarea mea!' },
  { c: 'B', q: { text: 'Vrei să împarți biscuiții cu un coleg. Ce faci întâi?', var: ['întreb un adult dacă are voie', 'îi pun în gură repede', 'îi ascund'], corect: 'întreb un adult dacă are voie', bine: 'Perfect! Așa îl protejezi pe colegul tău.', rau: 'Întâi întrebăm un adult, pentru că unii copii au alergii.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, ia un ambalaj de biscuiți și roagă un adult să-ți citească ce alergeni are. Numără-i pe degete!', s: { obiecte: [{ k: 'cutie', e: '📦', x: 230, y: 160, m: 110 }, { k: 'lupa', e: '🔍', x: 420, y: 160, m: 100 }] } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce faci ca toți copiii să fie în siguranță la masă!', s: { obiecte: [], card: { titlu: '⭐ Alergenii', randuri: ['🥛🥚🥜🌾🐟 Pot da alergii unor copii', '🙋 Întreb un adult înainte să împart mâncarea', '🆘 Cineva nu se simte bine? Chem un adult!', '🤝 Îi ajut pe colegii cu alergii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, var: [corect, ...alte], corect, ajutor: 'Laptele, ouăle, alunele, glutenul și peștele pot da alergii. Întrebăm un adult și chemăm ajutor dacă cineva nu se simte bine.' });
  return [
    e('🥜 Alunele pot fi un...', 'alergen', ['medicament', 'pahar']),
    e('🌾 Glutenul se găsește în...', 'grâu', ['apă', 'morcovi']),
    e('Cine descoperă o alergie?', 'medicul', ['vânzătorul', 'colegul de bancă']),
    e('🔴 Un semn de alergie poate fi...', 'pete roșii pe piele', ['părul mai lung', 'un dinte nou']),
    e('🤝 Un coleg are alergie. Ce facem?', 'îl ajutăm, nu râdem de el', ['râdem de el', 'îi dăm alune']),
    e('🙋 Înainte să împart gustarea, eu...', 'întreb un adult', ['o arunc', 'o ascund']),
    e('📦 Unde scrie ce alergeni are mâncarea?', 'pe ambalaj', ['pe nori', 'pe tablă']),
    e('🆘 Un copil respiră greu după masă. Ce fac?', 'chem imediat un adult', ['aștept', 'plec']),
    e('Intoleranța la lapte poate da...', 'dureri de burtă', ['aripi', 'ochi albaștri']),
  ];
}
