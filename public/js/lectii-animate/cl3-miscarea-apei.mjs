// Științe ale naturii, clasa a III-a: Mișcarea apei pe suprafața Pământului – apa curge de sus în jos (izvor, pârâu, râu, fluviu, mare; afluent, vărsare), repede la munte și încet la câmpie, modelează pietrele și văile; valurile, fluxul și refluxul, curenții. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-miscarea-apei', titlu: 'Mișcarea apei: de la izvor la mare', icon: '🏞️', clasa: 3, materie: 'stiinte', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-stiinte-miscarea-apei'] };
export const CAPITOLE = ['Pornim', 'De la izvor la mare', 'Munte și câmpie', 'Valurile', 'Regula'];

const et = (k, w, x, y, bg = '#bfdbfe', m = 22) => ({ k, w, box: true, bg, m, x, y });
// drumul apei, în trepte, de sus (munte) în jos (mare)
const DRUM = [
  { k: 'mu', e: '⛰️', x: 80, y: 70, m: 80 },
  et('d1', 'izvorul', 190, 70), et('d2', 'pârâul', 290, 140), et('d3', 'râul', 380, 210), et('d4', 'fluviul', 460, 280),
  { k: 'ma', e: '🌊', l: 'marea', x: 560, y: 340, m: 70 },
  { k: 'sg', w: '↘', x: 140, y: 200, m: 70, c: '#2563eb' },
];
const RAU = [
  et('r1', 'izvorul: locul de unde pornește', 312, 60, '#bfdbfe'),
  et('r2', 'albia: drumul pe care curge', 312, 130, '#bfdbfe'),
  et('r3', 'malurile: marginile albiei', 312, 200, '#bfdbfe'),
  et('r4', 'afluentul: un râu care se varsă în altul', 312, 270, '#bbf7d0'),
  et('r5', 'vărsarea: locul unde se termină', 312, 340, '#bbf7d0'),
];
const MUNTE_CAMPIE = [
  { k: 'm1', e: '🏔️', x: 170, y: 110, m: 100 }, et('m1a', 'munte: pantă mare', 170, 230, '#fde68a'), et('m1b', 'apa curge repede', 170, 290, '#fecdd3'), et('m1c', 'cascade, vâltori', 170, 350, '#fecdd3'),
  { k: 'm2', e: '🌾', x: 454, y: 110, m: 100 }, et('m2a', 'câmpie: aproape netedă', 454, 230, '#fde68a'), et('m2b', 'apa curge încet', 454, 290, '#bbf7d0'), et('m2c', 'albia face curbe', 454, 350, '#bbf7d0'),
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Apa de pe Pământ nu stă niciodată locului. Curge în râuri, se leagănă în valuri, urcă și coboară la țărmul oceanului. Azi urmărim cum se mișcă.' },
  { c: 'C', poza: 'gandeste', t: 'De ce curge apa râului mereu în aceeași parte?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Pentru că apa curge întotdeauna de sus în jos, din locurile mai înalte spre cele mai joase. Pământul o trage în jos, ca pe orice corp. Așa pornește ea de la munte spre mare.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Apa iese din pământ printr-un izvor. Firul subțire de apă devine pârâu. Mai multe pâraie se unesc și formează un râu. Un râu foarte mare, care se varsă în mare, se numește fluviu.', s: { obiecte: cu(DRUM, ['d1', 'd2', 'd3', 'd4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Încotro curge întotdeauna apa?', var: ['de sus în jos', 'de jos în sus', 'în cerc'], corect: 'de sus în jos', bine: 'Bravo! Apa curge de pe locurile înalte spre cele joase.', rau: 'Apa nu poate urca singură. Ea curge de sus în jos, spre locurile mai joase.' }, s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Un râu are câteva părți cu nume. Locul de unde pornește este izvorul. Drumul pe care curge este albia, iar marginile ei sunt malurile. Locul unde se termină râul este vărsarea.', s: { obiecte: RAU } },
  { c: 'B', poza: 'arata', t: 'Un râu care se varsă în alt râu se numește afluent. Oltul, Siretul și Prutul sunt afluenți ai Dunării. Iar Dunărea, marele fluviu care trece prin țara noastră, se varsă în Marea Neagră.', s: { obiecte: cu(RAU, ['r4', 'r5'], { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește un râu care se varsă în alt râu?', var: ['afluent', 'izvor', 'mal'], corect: 'afluent', bine: 'Corect! Oltul este un afluent al Dunării.', rau: 'Izvorul e începutul, malul e marginea. Râul care se varsă în altul este afluent.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'La munte, panta e mare, iar apa curge repede și învolburată. Uneori cade de pe o stâncă înaltă: acolo se formează o cascadă. La câmpie, terenul e aproape neted, iar apa curge încet și face curbe largi.', s: { obiecte: MUNTE_CAMPIE } },
  { c: 'B', q: { text: 'Unde curge apa mai repede?', var: ['la munte', 'la câmpie', 'în lac'], corect: 'la munte', bine: 'Bravo! La munte panta e mare, așa că apa curge repede.', rau: 'Cu cât panta e mai mare, cu atât apa curge mai repede. Panta mare e la munte.' }, s: { obiecte: MUNTE_CAMPIE } },
  { c: 'C', poza: 'gandeste', t: 'De ce sunt pietrele din râu atât de rotunde și netede?' },
  { c: 'B', poza: 'arata', t: 'Pentru că apa le rostogolește mii de ani. Pietrele se lovesc și se freacă una de alta, iar colțurile li se tocesc. Tot apa care curge sapă încet văile dintre munți. Apa în mișcare are putere.', s: { obiecte: rand([['p1', '🪨', 'piatră colțuroasă'], ['p2', '➜', ''], ['p3', '⚪', 'pietricică rotundă']], 150, { m: 84 }) } },
  { c: 'B', poza: 'arata', t: 'Oamenii folosesc această putere. Pe vremuri, apa învârtea roțile morilor. Azi, la hidrocentrale, apa învârte turbine care produc curent electric.', s: { obiecte: rand([['h1', '🎡', 'roata morii'], ['h2', '⚡', 'hidrocentrala']], 150, { m: 100 }) } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și apa mărilor se mișcă. Vântul care suflă peste mare ridică valuri. Cu cât vântul e mai puternic, cu atât valurile sunt mai mari. Pe furtună, valurile pot fi mai înalte decât o casă.', s: { obiecte: rand([['v1', '🌬️', 'vântul'], ['v2', '🌊', 'valurile']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'La țărmul oceanelor, apa urcă și coboară de două ori pe zi. Când urcă, se numește flux, iar când se retrage, reflux. Asta se întâmplă din cauza Lunii, care trage ușor apa spre ea. În Marea Neagră, fluxul aproape nu se simte.', s: { obiecte: [{ k: 'lu', e: '🌙', x: 500, y: 70, m: 70 }, et('fx', 'fluxul: apa urcă', 220, 170, '#bfdbfe', 26), et('rf', 'refluxul: apa se retrage', 220, 260, '#e0f2fe', 26)] } },
  { c: 'B', q: { text: 'Ce ridică valurile mării?', var: ['vântul', 'peștii', 'nisipul'], corect: 'vântul', bine: 'Corect! Vântul împinge apa și formează valuri.', rau: 'Valurile sunt ridicate de vântul care suflă peste apă.' } },
  { c: 'B', poza: 'arata', t: 'Mai e o mișcare, pe care nu o vedem de pe plajă. În oceane, apa curge în benzi uriașe, ca niște râuri în mijlocul mării. Acestea sunt curenții oceanici, care duc apă caldă sau rece în alte părți ale lumii.' },
  { c: 'C', poza: 'bucuros', t: 'Deci apa curge în râuri, face valuri, urcă și coboară, și curge chiar și în ocean!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum se mișcă apa pe suprafața Pământului.', s: { obiecte: [], card: { titlu: '⭐ Mișcarea apei', randuri: ['Apa curge de sus în jos: izvor, pârâu, râu, fluviu, mare.', 'La munte curge repede, la câmpie încet; rotunjește pietrele și sapă văi.', 'Vântul ridică valuri; la ocean apa urcă și coboară: fluxul și refluxul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Apa curge de sus în jos, de la izvor spre mare. Vântul ridică valurile.') => ({ q, rostit: null, var: [corect, ...alte], corect, ajutor });
  return [
    e('Unde începe un râu?', 'la izvor', ['la vărsare', 'pe mal']),
    e('În ce mare se varsă Dunărea?', 'în Marea Neagră', ['în Marea Roșie', 'în Marea Moartă'], 'Dunărea se varsă în Marea Neagră, prin Delta Dunării.'),
    e('Cum se numesc marginile albiei unui râu?', 'maluri', ['izvoare', 'valuri'], 'Albia este drumul râului, iar marginile ei sunt malurile.'),
    e('Unde curge apa mai încet?', 'la câmpie', ['la munte', 'la cascadă'], 'La câmpie terenul e aproape neted, deci apa curge încet.'),
    e('Cum se numește urcarea apei la țărmul oceanului?', 'flux', ['reflux', 'cascadă'], 'Când apa urcă e flux, când se retrage e reflux.'),
    e('De ce sunt rotunde pietrele din râu?', 'le tocește apa', ['așa au crescut', 'le taie oamenii'], 'Apa le rostogolește, iar pietrele se freacă și își pierd colțurile.'),
  ];
}
