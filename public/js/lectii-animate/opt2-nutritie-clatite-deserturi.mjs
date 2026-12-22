// Educație nutrițională (opțional), clasa a II-a: Clătite, brioșe și deserturi ușoare cu brânză sau iaurt. Profesor: Labo.
import { rand, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt2-nutritie-clatite-deserturi', titlu: 'Clătite, brioșe și deserturi ușoare cu brânză sau iaurt', icon: '🥞', clasa: 2, materie: 'educatie-nutritionala', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['2-educatie-nutritionala-clatite-si-deserturi'] };
export const CAPITOLE = ['Pornim', 'Clătitele', 'Brioșele și sufleul', 'Deserturi cu lapte', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 24) => ({ k, w, box: true, bg, m, x, y });
const ALUAT = rand([['oua', '🥚', 'ouă'], ['lapte', '🥛', 'lapte'], ['faina', '🌾', 'făină'], ['ulei', '🫒', 'puțin ulei']], 150, { m: 85 });
const UMPLUTURI = rand([['branza', '🧀', 'brânză dulce'], ['gem', '🍯', 'gem'], ['fructe', '🍓', 'fructe']], 150, { m: 90 });
const DESERT = rand([['placinta', '🥧', 'plăcintă cu brânză'], ['budinca', '🍮', 'budincă'], ['iaurt', '🥛', 'iaurt cu fructe']], 150, { m: 95 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Azi aflăm cum se fac câteva deserturi ușoare, cu ouă, lapte, brânză sau iaurt.', s: { obiecte: rand([['c', '🥞'], ['b', '🧁'], ['i', '🍮']], 160, { m: 110 }) } },
  { c: 'C', poza: 'gandeste', t: 'Deserturi? Mie îmi plac mult clătitele!' },
  { c: 'B', poza: 'arata', t: 'Și mie! În multe deserturi, ouăle țin aluatul legat, iar laptele îl face moale. Hai să vedem cum se fac.', s: { obiecte: rand([['oua', '🥚', 'leagă'], ['lapte', '🥛', 'înmoaie']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru clătite ne trebuie ouă, lapte, făină și puțin ulei.', s: { obiecte: ALUAT } },
  { c: 'B', poza: 'arata', t: 'Batem ouăle cu laptele, apoi adăugăm făina treptat și amestecăm până nu mai rămân cocoloașe.', s: { obiecte: [{ k: 'bol', e: '🥣', x: 230, y: 150, m: 110 }, { k: 'tel', e: '🥄', l: 'amestecăm', x: 420, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Clătitele se coc în tigaie, pe foc. Această parte o face un adult, pentru că tigaia este foarte fierbinte.', s: { obiecte: [{ k: 'tigaie', e: '🍳', x: 230, y: 150, m: 110 }, { k: 'adult', e: '🧑', l: 'doar un adult', x: 420, y: 150, m: 100 }] } },
  { c: 'B', q: { text: 'Cine coace clătitele pe foc?', var: ['un adult', 'copilul, singur', 'nimeni'], corect: 'un adult', bine: 'Corect! Tigaia fierbinte e treaba unui adult.', rau: 'Pe foc lucrează doar un adult. Copilul poate amesteca aluatul.' }, s: { obiecte: [{ k: 'tigaie', e: '🍳', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Clătitele le umplem cu brânză dulce, cu gem sau cu fructe proaspete. Cu fructe sunt și mai sănătoase!', s: { obiecte: cu(UMPLUTURI, 'fructe', { lumina: true }) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Brioșele sunt prăjituri mici, coapte în cuptor, în forme rotunde. Și aluatul lor are ouă.', s: { obiecte: [{ k: 'briose', e: '🧁', x: 230, y: 150, m: 110 }, { k: 'cuptor', e: '♨️', l: 'în cuptor', x: 420, y: 150, m: 90 }] } },
  { c: 'B', poza: 'arata', t: 'Sufleul este un desert pufos. Albușurile bătute spumă îl fac să crească în cuptor, ca un nor.', s: { obiecte: [et('alb', '🥚 albuș bătut spumă', 200, 150, '#ffffff'), { k: 'nor', e: '☁️', l: 'pufos', x: 450, y: 150, m: 110 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să gust din aluatul crud?' },
  { c: 'B', poza: 'arata', t: 'Mai bine nu! Aluatul are ouă crude. Gustăm doar după ce s-a copt bine.', s: { obiecte: [et('crud', '🥣 aluat crud – nu gustăm', 312, 120, '#fecdd3'), et('copt', '🧁 copt bine – da!', 312, 230, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ce face sufleul pufos?', var: ['albușurile bătute spumă', 'apa rece', 'sarea'], corect: 'albușurile bătute spumă', bine: 'Bravo! Spuma de albuș îl face să crească.', rau: 'Albușurile bătute spumă fac sufleul pufos.' }, s: { obiecte: [{ k: 'nor', e: '☁️', x: 312, y: 150, m: 120 }] } },
  { c: 'B', q: { text: 'De ce nu gustăm aluatul crud?', var: ['pentru că are ouă crude', 'pentru că e prea rece', 'pentru că e albastru'], corect: 'pentru că are ouă crude', bine: 'Corect! Ouăle trebuie să fie bine gătite.', rau: 'Aluatul crud are ouă crude. Gustăm doar după ce s-a copt.' }, s: { obiecte: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Din lapte, brânză și iaurt se fac deserturi ușoare. Plăcinta cu brânză dulce este un desert tradițional.', s: { obiecte: cu(DESERT, 'placinta', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Budinca se face din lapte fiert cu puțin amidon, până se îngroașă. Iar cel mai simplu desert este iaurtul cu fructe.', s: { obiecte: cu(DESERT, ['budinca', 'iaurt'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care este un desert ușor cu iaurt?', var: ['iaurt cu fructe', 'chipsuri', 'suc carbogazos'], corect: 'iaurt cu fructe', bine: 'Perfect! Ușor, gustos și sănătos.', rau: 'Chipsurile și sucul nu sunt deserturi cu iaurt. Iaurtul cu fructe este.' }, s: { obiecte: DESERT } },
  { c: 'B', poza: 'arata', t: 'Deserturile sunt bune, dar le mâncăm în porții mici, după masă, nu în locul ei.', s: { obiecte: [{ k: 'farfurie', e: '🍽️', l: 'întâi masa', x: 200, y: 150, m: 100 }, { k: 'desert', e: '🍮', l: 'apoi puțin desert', x: 424, y: 150, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Activitate: cu un adult, pune într-un pahar straturi de iaurt, fructe și fulgi de ovăz. Ai un desert făcut fără foc!', s: { obiecte: [et('s1', '🥣 fulgi de ovăz', 312, 90, '#fde68a'), et('s2', '🍓 fructe', 312, 170, '#fecdd3'), et('s3', '🥛 iaurt', 312, 250, '#ffffff')] } },
  { c: 'C', poza: 'bucuros', t: 'Eu pun căpșuni și banană!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce ai învățat azi!', s: { obiecte: [], card: { titlu: '⭐ Deserturi ușoare', randuri: ['Clătite: ouă, lapte, făină, puțin ulei', 'Pe foc și la cuptor – doar un adult', 'Aluatul crud nu îl gustăm', 'Iaurt cu fructe: desert ușor', 'Desertul – puțin, după masă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte) => ({ q, rostit: q.replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+/u, ''), var: [corect, ...alte], corect, ajutor: 'Clătitele au ouă, lapte și făină. Pe foc lucrează un adult. Deserturile le mâncăm puțin.' });
  return [
    e('🥞 În aluatul de clătite punem...', 'ouă, lapte și făină', ['apă și sare', 'doar zahăr']),
    e('🍳 Clătitele se coc...', 'în tigaie, de un adult', ['în frigider', 'la soare']),
    e('🧁 Brioșele se coc...', 'în cuptor', ['în congelator', 'în ghiozdan']),
    e('☁️ Sufleul crește datorită...', 'albușurilor bătute spumă', ['sării', 'apei reci']),
    e('Aluatul crud cu ouă...', 'nu îl gustăm', ['îl mâncăm tot', 'îl dăm colegilor']),
    e('🍮 Budinca se face din...', 'lapte', ['suc', 'ceai']),
    e('🥧 Plăcinta cu brânză dulce este un desert...', 'tradițional', ['din fructe de mare', 'fără brânză']),
    e('Cea mai sănătoasă umplutură pentru clătite este...', 'fructele proaspete', ['multă ciocolată', 'bomboanele']),
    e('Desertul îl mâncăm...', 'puțin, după masă', ['în locul mesei', 'mult, înainte de masă']),
  ];
}
