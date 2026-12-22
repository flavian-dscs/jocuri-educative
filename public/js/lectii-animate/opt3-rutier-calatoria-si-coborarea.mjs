// Opțional „Educație pentru prevenirea riscului rutier”, clasa a III-a: În timpul călătoriei și la coborâre
// (cum stăm și ne purtăm în vehicul, pregătirea coborârii, coborârea, traversarea după coborâre). Profesor: Semi.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-rutier-calatoria-si-coborarea', titlu: 'În timpul călătoriei și la coborâre', icon: '🚍', clasa: 3, materie: 'prevenirea-riscului-rutier', mascota: 'semi', catalog: null, joc: '/games/quiz-arena/', programa: ['3-prevenirea-riscului-rutier-calatoria-si-coborarea'] };
export const CAPITOLE = ['Pornim', 'În timpul călătoriei', 'Pregătim coborârea', 'Coborârea', 'După coborâre', 'Regula'];

const et = (k, w, x, y, bg = '#ffffff', m = 22, c = '#333') => ({ k, w, box: true, bg, c, m, x, y });
const ZEBRA = { k: 'zebra', box: true, w: '▮ ▮ ▮ ▮ ▮', bg: '#455a64', c: '#fff', x: 500, y: 200, m: 36 };
const IN_BUS = [et('s1', '💺 stau pe scaun', 312, 80, '#bfdbfe', 26), et('s2', '✊ sau mă țin de bară', 312, 170, '#bbf7d0', 26), et('s3', '🚫 nu mă plimb', 312, 260, '#fecdd3', 26)];
const DUPA = [{ k: 'bus', e: '🚌', x: 260, y: 160, m: 140 }, { k: 'copil', e: '🧒', x: 110, y: 270, m: 70 }, et('nu', '🚫 nu prin față sau prin spate', 260, 50, '#fecdd3', 20), ZEBRA];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Semi, semaforul cel prietenos. Azi suntem deja în autobuz. Învățăm cum ne purtăm în timpul călătoriei și cum coborâm în siguranță.', s: { obiecte: [{ k: 'bus', e: '🚌', x: 312, y: 170, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Am urcat și am validat biletul. Acum pot să mă plimb prin autobuz?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Nu. În timpul mersului stăm pe scaun sau în picioare, ținându-ne bine de bară. Nu ne plimbăm prin vehicul, pentru că la o frânare ne putem dezechilibra.', s: { obiecte: IN_BUS } },
  { c: 'B', poza: 'arata', t: 'Nu stăm pe treptele de la uși și nu ne sprijinim de uși. Ghiozdanul îl punem jos, lângă picioare, sau îl ținem în față.', s: { obiecte: [{ k: 'usa', e: '🚪', x: 180, y: 170, m: 110, tai: true }, { k: 'ghioz', e: '🎒', x: 430, y: 140, m: 90 }, et('gh', 'jos sau în față', 430, 260, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Autobuzul merge și toate locurile sunt ocupate. Ce faci?', var: ['mă țin bine de bară', 'stau pe treaptă', 'mă sprijin de ușă'], corect: 'mă țin bine de bară', bine: 'Bravo! Ținându-te de bară, rămâi în echilibru.', rau: 'Treapta și ușa nu sunt locuri sigure. Când nu ai loc pe scaun, te ții bine de bară.' }, s: { obiecte: IN_BUS } },
  { c: 'B', poza: 'arata', t: 'Vorbim încet, ca să nu-i deranjăm pe ceilalți călători. Nu vorbim cu șoferul în timpul mersului, ca să fie atent la drum.', s: { obiecte: [{ k: 'sofer', e: '🧑‍✈️', x: 180, y: 170, m: 110 }, et('drum', 'atent la drum', 180, 290, '#bfdbfe'), { k: 'liniste', e: '🤫', x: 440, y: 170, m: 110 }, et('incet', 'vorbim încet', 440, 290, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'Nu scoatem mâna sau capul pe geam și nu aruncăm nimic pe fereastră. Gunoaiele le păstrăm până la primul coș.', s: { obiecte: [{ k: 'mana', e: '🖐️', x: 180, y: 170, m: 100, tai: true }, { k: 'cos', e: '🗑️', x: 440, y: 170, m: 100 }] } },
  { c: 'B', q: { text: 'De ce nu vorbim cu șoferul în timpul mersului?', var: ['ca să fie atent la drum', 'pentru că e supărat', 'pentru că nu ne aude'], corect: 'ca să fie atent la drum', bine: 'Corect! Șoferul are grijă de toți călătorii, așa că are nevoie de atenție.', rau: 'Șoferul nu e supărat. Are nevoie să fie atent la drum, ca toți să ajungem cu bine.' } },
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Eu observ mereu prea târziu că trebuie să cobor!' },
  { c: 'B', poza: 'arata', t: 'Ca să știm unde coborâm, ascultăm anunțul stațiilor și urmărim afișajul. Sau numărăm stațiile împreună cu adultul cu care călătorim.', s: { obiecte: [{ k: 'anunt', e: '🔊', x: 180, y: 150, m: 100 }, et('af', 'Următoarea stație: Școala', 420, 150, '#111827', 22, '#facc15')] } },
  { c: 'B', poza: 'arata', t: 'Ne pregătim din timp, cu o stație înainte. Dacă e nevoie, apăsăm butonul de oprire. Ne apropiem de ușă împreună cu adultul, ținându-ne de bare.', s: { obiecte: [{ k: 'buton', e: '🔔', x: 180, y: 170, m: 100 }, et('stop', 'STOP', 180, 290, '#ef4444', 26, '#fff'), et('bare', '✊ mă țin de bare', 440, 170, '#bbf7d0', 24)] } },
  { c: 'B', q: { text: 'Cobori la stația următoare. Ce faci?', var: ['mă pregătesc din timp', 'mă ridic în ultima clipă', 'sar peste oameni'], corect: 'mă pregătesc din timp', bine: 'Perfect! Pregătindu-te din timp, cobori liniștit, fără grabă.', rau: 'În ultima clipă te grăbești și te poți dezechilibra. Ne pregătim cu o stație înainte.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu coborâm până când vehiculul nu s-a oprit de tot și ușile nu s-au deschis. Nu apăsăm butonul de urgență ca să coborâm mai repede.', s: { obiecte: [et('o1', '1. vehiculul s-a oprit', 312, 110, '#bbf7d0', 26), et('o2', '2. ușile s-au deschis', 312, 200, '#bbf7d0', 26), et('o3', '3. abia acum cobor', 312, 290, '#fde68a', 26)] } },
  { c: 'B', poza: 'arata', t: 'Coborâm atent: ne uităm la treaptă și la bordură și ne ținem de bară. Lângă stație pot trece bicicliști sau trotinete, așa că ne uităm în jur.', s: { obiecte: [{ k: 'trepte', e: '🪜', x: 180, y: 170, m: 100 }, { k: 'bici', e: '🚲', x: 440, y: 150, m: 90 }, et('jur', 'mă uit în jur', 440, 270, '#fde68a', 24)] } },
  { c: 'B', q: { text: 'Când cobori din autobuz?', var: ['după ce s-a oprit și s-au deschis ușile', 'cât timp încă merge încet', 'când apăs butonul de urgență'], corect: 'după ce s-a oprit și s-au deschis ușile', bine: 'Bravo! Așa cobori în siguranță.', rau: 'Cât timp vehiculul se mișcă, poți cădea. Cobori doar după oprire, când ușile s-au deschis.' } },
  { c: 'B', poza: 'arata', t: 'Unele stații de tramvai nu au refugiu, iar călătorii coboară direct pe stradă. Acolo mașinile trebuie să oprească, dar noi ne uităm foarte atent și coborâm doar împreună cu adultul.', s: { obiecte: [{ k: 'tram', e: '🚊', x: 200, y: 160, m: 120 }, { k: 'auto', e: '🚗', x: 470, y: 160, m: 90 }, et('opr', 'mașinile opresc', 470, 270, '#fde68a', 22)] } },
  { cap: 4, c: 'C', poza: 'gandeste', t: 'Am coborât. Școala mea e pe partea cealaltă a străzii. Cum ajung acolo?' },
  { c: 'B', poza: 'arata', t: 'Întâi ne îndepărtăm de vehicul și de bordură. Nu traversăm prin fața sau prin spatele lui, pentru că ne ascunde: șoferii nu ne văd.', s: { obiecte: DUPA } },
  { c: 'B', poza: 'arata', t: 'Așteptăm ca vehiculul să plece. Apoi mergem la cea mai apropiată trecere de pietoni. Acolo ne uităm la stânga, la dreapta și iar la stânga, și traversăm.', s: { obiecte: [{ k: 'copil', e: '🧒', x: 200, y: 200, m: 80 }, { ...ZEBRA, x: 420 }, et('st', '👀 stânga, dreapta, stânga', 312, 70, '#bfdbfe', 24)] } },
  { c: 'B', q: { text: 'Ai coborât și vrei să ajungi pe partea cealaltă a străzii. Unde traversezi?', var: ['pe cea mai apropiată trecere de pietoni', 'prin fața autobuzului', 'prin spatele autobuzului'], corect: 'pe cea mai apropiată trecere de pietoni', bine: 'Corect! După ce pleacă autobuzul, traversezi pe zebră.', rau: 'Autobuzul oprit te ascunde de mașini. Aștepți să plece și traversezi pe trecerea de pietoni.' }, s: { obiecte: DUPA } },
  { c: 'B', poza: 'arata', t: 'Activitate: acasă, jucați-vă de-a călătoria cu familia. Câteva scaune sunt autobuzul. Exersează: te ții de bară, apeși butonul de oprire, cobori după oprire și aștepți să plece autobuzul înainte să traversezi.', s: { obiecte: [{ k: 'scaune', e: '🪑', x: 200, y: 170, m: 100 }, { k: 'familie', e: '👨‍👩‍👧', x: 420, y: 170, m: 110 }] } },
  { c: 'C', poza: 'bucuros', t: 'Eu o să fiu călătorul, iar tata, șoferul. Îi arăt că știu să cobor corect!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile din timpul călătoriei și de la coborâre!', s: { obiecte: [], card: { titlu: '⭐ Călătoria și coborârea', randuri: ['Stau pe scaun sau mă țin de bară', 'Departe de uși, vorbesc încet', 'Mă pregătesc de coborâre din timp', 'Cobor după oprire, când ușile s-au deschis', 'Aștept să plece, apoi trec pe zebră'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'În vehicul stăm pe scaun sau ne ținem de bară. Coborâm după oprire și traversăm pe zebră după ce pleacă vehiculul.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('În timpul mersului, unde stăm?', 'pe scaun sau ținându-ne de bară', ['pe treaptă', 'lângă ușă, sprijiniți']),
    e('Unde ținem ghiozdanul în vehicul?', 'jos sau în față', ['pe scaunul de lângă', 'în ușă']),
    e('Cum vorbim în autobuz?', 'încet', ['foarte tare', 'cu șoferul, tot drumul']),
    e('Unde punem gunoaiele din călătorie?', 'le păstrăm până la un coș', ['pe geam', 'sub scaun']),
    e('Cum aflăm care este stația noastră?', 'ascultăm anunțul și urmărim afișajul', ['ghicim', 'întrebăm șoferul în timpul mersului']),
    e('Când ne pregătim de coborâre?', 'cu o stație înainte', ['după ce pleacă autobuzul', 'în ultima clipă']),
    e('Butonul de urgență îl apăsăm ca să coborâm mai repede?', 'nu, doar la urgențe', ['da, mereu', 'da, dacă suntem grăbiți']),
    e('Ce facem imediat după ce am coborât?', 'ne îndepărtăm de vehicul', ['traversăm prin fața lui', 'ne jucăm lângă roți']),
    e('Când traversăm după coborâre?', 'după ce pleacă autobuzul', ['imediat, prin spatele lui', 'cât timp autobuzul stă']),
    e('Unde traversăm strada după coborâre?', 'pe trecerea de pietoni', ['prin fața autobuzului', 'pe unde e mai scurt']),
  ];
}
