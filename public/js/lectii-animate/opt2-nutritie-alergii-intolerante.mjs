// Educație nutrițională (opțional), clasa a II-a: Alergii și intoleranțe – semnale de alarmă. Profesor: Labo.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-alergii-intolerante', titlu: 'Alergii și intoleranțe: semnale de alarmă', icon: '🚨', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-alergii-si-intolerante'] };
export const CAPITOLE = ['Pornim', 'Semnele alergiei', 'Semnele de la burtică', 'Intoleranțele', 'Cerem ajutor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const PIELE = coloanaCuv([['pete', '🔴 pete roșii, bubițe'], ['manc', '🤚 mâncărimi'], ['umfl', '😮 fața sau gâtul se umflă'], ['resp', '😮‍💨 respirație grea']], 70, { bg: '#fff3e0', c: '#bf360c', m: 25 }, 75);
const BURTA = coloanaCuv([['greata', '🤢 greață'], ['voma', '🤮 vărsături'], ['diaree', '🚽 diaree']], 90, { bg: '#fff3e0', c: '#bf360c', m: 26 }, 80);
const FARA = rand([['lactoza', '🥛', 'fără lactoză'], ['gluten', '🍞', 'fără gluten'], ['zahar', '🍬', 'fără zahăr adăugat']], 150, { m: 90 });
const AJUTOR = rand([['parinti', '👨‍👩‍👧', 'părinții'], ['inv', '🧑‍🏫', 'învățătoarea'], ['asist', '🧑‍⚕️', 'asistenta, medicul']], 150, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi învățăm să recunoaștem semnalele de alarmă pe care ni le dă corpul după ce mâncăm.', s: { obiecte: [{ k: 'alarma', e: '🚨', x: 312, y: 160, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Ce sunt semnalele de alarmă?' },
  { c: 'B', poza: 'arata', t: 'Sunt semne prin care corpul ne spune că un aliment nu îi face bine. La unii copii, un aliment obișnuit poate da o alergie.', s: { obiecte: rand([['alune', '🥜'], ['ou', '🥚'], ['lapte', '🥛'], ['peste', '🐟']], 150, { m: 80 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O alergie se poate vedea pe piele: pete roșii, bubițe și mâncărimi.', s: { obiecte: cu(PIELE, ['pete', 'manc'], { lumina: true }).slice(0, 2) } },
  { c: 'B', poza: 'arata', t: 'Uneori se umflă fața, buzele sau gâtul. Sau copilul respiră greu.', s: { obiecte: cu(PIELE, ['umfl', 'resp'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Respirația grea și umflarea feței sau a gâtului sunt semne foarte importante. Atunci chemăm imediat un adult. Adultul poate suna la unu-unu-doi.', s: { obiecte: [et('sos', '☎️ 112', 312, 130, '#fca5a5', 48), et('adult', 'chemăm imediat un adult', 312, 250, '#ffffff')] } },
  { c: 'B', q: { text: 'După masă, un coleg are fața umflată și respiră greu. Ce faci?', var: ['chem imediat un adult', 'aștept să treacă', 'plec la joacă'], corect: 'chem imediat un adult', bine: 'Bravo! Un adult știe cum să-l ajute repede.', rau: 'Fața umflată și respirația grea sunt semne importante. Chemăm imediat un adult.' }, s: { obiecte: PIELE } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Alte semne se simt la burtică: greața, adică senzația că ți-e rău și vrei să vomiți, dar și vărsăturile sau diareea.', s: { obiecte: BURTA } },
  { c: 'B', poza: 'arata', t: 'Și atunci îi spunem unui adult: părinților, doamnei învățătoare sau asistentei de la cabinetul școlii.', s: { obiecte: AJUTOR } },
  { c: 'B', q: { text: 'După masă te doare burta și ai greață. Cui îi spui?', var: ['unui adult', 'nimănui', 'unui coleg mai mic'], corect: 'unui adult', bine: 'Corect! Un adult te poate ajuta.', rau: 'Când nu ne simțim bine, îi spunem unui adult: părinților, învățătoarei sau asistentei.' }, s: { obiecte: AJUTOR } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Intoleranța este altceva decât alergia. La intoleranță, burtica nu poate digera bine un aliment, iar copilul are dureri de burtă.', s: { obiecte: [{ k: 'burta', e: '🤢', l: 'burtica nu digeră bine', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Cea mai cunoscută este intoleranța la lactoză, zahărul din lapte. Acești copii aleg lapte și iaurt fără lactoză.', s: { obiecte: cu(FARA, 'lactoza', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alți copii nu au voie să mănânce gluten, care se află în grâu. Ei aleg pâine și paste fără gluten.', s: { obiecte: cu(FARA, 'gluten', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'În magazin am văzut și produse fără zahăr adăugat.' },
  { c: 'B', poza: 'arata', t: 'Da. Unii copii trebuie să fie atenți la zahăr, la sfatul medicului. Și pentru toți copiii e bine să mâncăm mai puțin zahăr.', s: { obiecte: cu(FARA, 'zahar', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce lapte aleg copiii cu intoleranță la lactoză?', var: ['lapte fără lactoză', 'mai mult lapte obișnuit', 'lapte cu ciocolată'], corect: 'lapte fără lactoză', bine: 'Bravo! Așa burtica nu îi mai doare.', rau: 'Copiii cu intoleranță la lactoză aleg lapte și iaurt fără lactoză.' }, s: { obiecte: FARA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Doar medicul poate spune dacă un copil are o alergie sau o intoleranță. Noi nu ghicim singuri.', s: { obiecte: [{ k: 'medic', e: '🧑‍⚕️', x: 312, y: 150, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Nu dăm din mâncarea noastră unui coleg fără să întrebăm un adult. Și nu râdem de nimeni care are o alergie: nu e vina lui.', s: { obiecte: rand([['intreb', '🙋', 'întreb un adult'], ['prieten', '🤝', 'sunt prieten']], 150, { m: 100 }) } },
  { c: 'B', q: { text: 'Vrei să-i dai colegului din sandvișul tău. Ce faci întâi?', var: ['întreb un adult', 'i-l dau repede', 'îl ascund'], corect: 'întreb un adult', bine: 'Perfect! Așa îl protejezi pe colegul tău.', rau: 'Întâi întrebăm un adult, pentru că unii copii au alergii.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'Activitate: alcătuiește cu familia o listă cu adulții la care poți cere ajutor: acasă, la școală și la bunici.', s: { obiecte: rand([['acasa', '🏠', 'acasă'], ['scoala', '🏫', 'la școală'], ['bunici', '👵', 'la bunici']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Eu am scris: mama, tata, doamna învățătoare și asistenta!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte semnalele de alarmă!', s: { obiecte: [], card: { titlu: '⭐ Semnale de alarmă', randuri: ['Piele: pete, bubițe, mâncărimi', 'Față umflată, greu de respirat – adult, 112', 'Burtică: greață, vărsături, diaree', 'Fără lactoză, fără gluten – la sfatul medicului', 'Spun mereu unui adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'La orice semn că nu ne simțim bine după masă, spunem unui adult. Doar medicul pune diagnosticul.' });
  return [
    e('🔴 Petele roșii și mâncărimile pot fi semne de...', 'alergie', ['sete', 'somn']),
    e('😮‍💨 Un coleg respiră greu după masă. Chem...', 'imediat un adult', ['pe nimeni', 'un copil mai mic']),
    e('🤢 Greața se simte la...', 'burtică', ['genunchi', 'păr']),
    e('Lactoza este zahărul din...', 'lapte', ['mere', 'pâine']),
    e('🍞 Glutenul se află în...', 'grâu', ['apă', 'morcovi']),
    e('Copiii cu intoleranță la gluten aleg pâine...', 'fără gluten', ['cu mai mult gluten', 'cu ciocolată']),
    e('Cine spune dacă un copil are alergie?', 'medicul', ['colegul de bancă', 'vânzătorul']),
    e('Înainte să dăm mâncare unui coleg...', 'întrebăm un adult', ['o ascundem', 'o aruncăm']),
    e('Un coleg are o alergie. Noi...', 'îl ajutăm și nu râdem de el', ['râdem de el', 'îl lăsăm singur']),
  ];
}
