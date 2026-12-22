// Opțional „Educație audiovizuală”, clasa a III-a: Sunetul: producere (vibrația), propagare, recepție (simțul auzului);
// sunete naturale și sunete construite (efecte sonore, ecou, reverb, muzică instrumentală, zgomote de film);
// instrumente de înregistrare și de redare a sunetului. Profesor: Scutu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-audiovizual-sunetul', titlu: 'Sunetul: naturale sau construite, cum se produce și cum îl înregistrăm', icon: '🔊', clasa: 3, materie: 'educatie-audiovizuala', mascota: 'scutu', catalog: null, joc: '/games/quiz-arena/', programa: ['3-educatie-audiovizuala-sunetul'] };
export const CAPITOLE = ['Pornim', 'Cum se produce', 'Cum ajunge la noi', 'Naturale și construite', 'Înregistrăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const DRUM = rand([['sursa', '🔔', 'vibrația'], ['aer', '〰️', 'aerul'], ['ureche', '👂', 'urechea'], ['creier', '🧠', 'creierul']], 150, { m: 80 });
const NATURALE = rand([['vant', '🌬️', 'vântul'], ['ploaie', '🌧️', 'ploaia'], ['frunze', '🍃', 'frunzele'], ['mare', '🌊', 'valurile'], ['pasari', '🐦', 'păsările']], 150, { m: 70 });
const CONSTRUITE = rand([['muzica', '🎻', 'muzică instrumentală'], ['pc', '💻', 'sunete făcute pe calculator'], ['ecou', '🔁', 'ecou și reverb']], 150, { m: 90 });
const APARATE = rand([['mic', '🎤', 'microfon'], ['rep', '📱', 'telefon sau reportofon'], ['dif', '🔈', 'difuzor'], ['casti', '🎧', 'căști']], 150, { m: 80 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Scutu. Închide ochii o clipă și ascultă. Ce auzi? Azi vorbim despre sunet.', s: { obiecte: [{ k: 'ureche', e: '👂', x: 312, y: 150, m: 140 }] } },
  { c: 'C', poza: 'gandeste', t: 'Aud ceasul și o mașină pe stradă. Dar ce este, de fapt, un sunet?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Sunetul se naște dintr-o vibrație, adică dintr-o mișcare foarte rapidă, înainte și înapoi. Când ciupești coarda unei chitare, ea vibrează și se aude.', s: { obiecte: [{ k: 'chitara', e: '🎸', x: 220, y: 150, m: 120 }, { k: 'vib', e: '〰️', x: 420, y: 150, m: 100, cls: 'pulseaza' }] } },
  { c: 'B', poza: 'arata', t: 'Pune mâna ușor pe gât și spune: aaa. Simți cum vibrează ceva? Acolo sunt corzile vocale. Ele vibrează când vorbim sau cântăm.', s: { obiecte: [{ k: 'voce', e: '🗣️', x: 312, y: 140, m: 130 }, et('aaa', 'aaa... simt vibrația', 312, 290, '#bbf7d0', 26)] } },
  { c: 'B', q: { text: 'Cum se produce un sunet?', var: ['printr-o vibrație', 'prin lumină', 'prin culoare'], corect: 'printr-o vibrație', bine: 'Corect! Orice sunet începe cu o vibrație.', rau: 'Lumina și culoarea sunt pentru ochi. Sunetul se naște dintr-o vibrație.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Vibrația pune în mișcare aerul din jur, ca cercurile care se fac pe apă când arunci o pietricică. Așa călătorește sunetul până la noi.', s: { obiecte: DRUM } },
  { c: 'B', poza: 'arata', t: 'Sunetul trece prin aer, dar și prin apă sau prin lucruri solide, ca masa sau peretele. Lipește urechea de bancă și bate ușor cu degetul în ea: vei auzi foarte clar!', s: { obiecte: rand([['a', '🌬️', 'aer'], ['apa', '💧', 'apă'], ['banca', '🪵', 'lemn']], 150, { m: 90 }) } },
  { c: 'C', poza: 'gandeste', t: 'Și în cosmos? Acolo se aude ceva?' },
  { c: 'B', poza: 'arata', t: 'În cosmos nu există aer, așa că sunetul nu are prin ce să călătorească. Acolo e liniște. De aceea astronauții vorbesc între ei prin stația radio.', s: { obiecte: [{ k: 'cosmos', e: '🌌', x: 200, y: 150, m: 110 }, { k: 'astro', e: '🧑‍🚀', x: 424, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Sunetul este primit de ureche. Intră în ureche și face să vibreze timpanul, o pieliță subțire. Apoi creierul ne spune ce am auzit. Acesta este simțul auzului.', s: { obiecte: cu(DRUM, ['ureche', 'creier'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce organ primește sunetele?', var: ['urechea', 'ochiul', 'nasul'], corect: 'urechea', bine: 'Bravo! Urechea primește sunetele, iar creierul le înțelege.', rau: 'Ochiul vede, nasul miroase. Sunetele le primește urechea.' }, s: { obiecte: DRUM } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Unele sunete sunt naturale. Le face natura: vântul, ploaia, foșnetul frunzelor, valurile mării, glasul păsărilor.', s: { obiecte: NATURALE } },
  { c: 'B', poza: 'arata', t: 'Altele sunt sunete construite, făcute de oameni: muzica instrumentală, sunetele create pe calculator sau efecte sonore ca ecoul.', s: { obiecte: CONSTRUITE } },
  { c: 'B', poza: 'arata', t: 'În filme, multe zgomote sunt construite într-un studio. Scârțâitul unei uși sau pașii amplificați ai unui uriaș sunt făcuți de artiști ai efectelor sonore, cu tot felul de obiecte.', s: { obiecte: rand([['usa', '🚪', 'ușa scârțâie'], ['pasi', '👣', 'pași amplificați']], 150, { m: 110 }) } },
  { c: 'B', poza: 'arata', t: 'Ecoul este sunetul care se întoarce la noi după ce lovește un perete sau un munte. Efectul numit reverb face sunetul să pară că răsună într-o sală mare sau într-o peșteră.', s: { obiecte: cu(CONSTRUITE, 'ecou', { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este un sunet natural?', var: ['foșnetul frunzelor', 'ușa care scârțâie în film', 'muzica de pe calculator'], corect: 'foșnetul frunzelor', bine: 'Corect! Foșnetul frunzelor îl face natura, cu ajutorul vântului.', rau: 'Ușa din film și muzica de pe calculator sunt construite de oameni. Frunzele foșnesc în natură.' }, s: { obiecte: NATURALE } },
  { c: 'B', q: { text: 'Pașii unui uriaș dintr-un desen animat sunt de obicei...', var: ['sunete construite în studio', 'pașii unui uriaș adevărat', 'glas de păsări'], corect: 'sunete construite în studio', bine: 'Bravo! Artiștii efectelor sonore construiesc pașii uriașului în studio.', rau: 'Uriașii din desene nu sunt reali. Pașii lor sunt sunete construite în studio.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Sunetul se poate înregistra. Microfonul prinde vibrațiile sunetului, iar reportofonul, telefonul sau calculatorul le păstrează.', s: { obiecte: cu(APARATE, ['mic', 'rep'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Demult, sunetul se înregistra pe discuri, apoi pe benzi magnetice și pe casete. Azi îl păstrăm digital, ca pe un fișier.', s: { obiecte: rand([['disc', '💿', 'discul'], ['cas', '📼', 'caseta'], ['fis', '💾', 'fișierul']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Ca să auzim din nou sunetul, îl redăm cu difuzoare sau cu căști. Cu căștile, ține volumul potrivit, nu foarte tare, ca să-ți protejezi urechile.', s: { obiecte: cu(APARATE, ['dif', 'casti'], { lumina: true }) } },
  { c: 'B', q: { text: 'Ce aparat prinde sunetul ca să-l înregistrăm?', var: ['microfonul', 'difuzorul', 'obiectivul'], corect: 'microfonul', bine: 'Perfect! Microfonul prinde sunetul, iar difuzorul îl redă.', rau: 'Difuzorul redă sunetul, iar obiectivul e la cameră. Sunetul îl prinde microfonul.' }, s: { obiecte: APARATE } },
  { c: 'B', poza: 'arata', t: 'Temă de ascultare: stai un minut în liniște în camera ta. Notează toate sunetele pe care le auzi. Apoi împarte-le în două coloane: naturale și construite.', s: { obiecte: [et('nat', '🌿 naturale', 180, 100, '#bbf7d0', 30), et('con', '🛠️ construite', 444, 100, '#bfdbfe', 30), et('l1', '🐦 ...', 180, 200, '#ffffff', 26), et('l2', '🎹 ...', 444, 200, '#ffffff', 26)] } },
  { c: 'C', poza: 'bucuros', t: 'Eu am auzit deja frigiderul, păsările și pe vecinul care cântă la pian!' },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte drumul sunetului și cum îl păstrăm.', s: { obiecte: [], card: { titlu: '⭐ Sunetul', randuri: ['〰️ Sunetul se naște dintr-o vibrație', '🌬️ Călătorește prin aer, apă și lucruri solide', '👂 Îl primim cu urechea, prin simțul auzului', '🌿 Sunete naturale și sunete construite', '🎤 Microfonul înregistrează, difuzorul redă'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Sunetul se naște dintr-o vibrație, călătorește prin aer și ajunge la ureche.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Sunetul se produce printr-o...', 'vibrație', ['culoare', 'umbră']),
    e('Unde NU poate călători sunetul?', 'în cosmos, unde nu e aer', ['prin aer', 'prin apă', 'prin perete'], 'Sunetul are nevoie de aer, apă sau lucruri solide ca să călătorească.'),
    e('Pielița din ureche care vibrează se numește...', 'timpan', ['obiectiv', 'peliculă']),
    e('Care sunet este natural?', 'valurile mării', ['muzica de pe calculator', 'efectul de reverb'], 'Sunetele naturale le face natura.'),
    e('Care sunet este construit?', 'efectul sonor dintr-un film', ['glasul păsărilor', 'ploaia'], 'Sunetele construite sunt făcute de oameni.'),
    e('Ecoul este...', 'sunetul care se întoarce', ['o culoare', 'o imagine'], 'Ecoul se întoarce după ce lovește un perete sau un munte.'),
    e('Cu ce înregistrăm sunetul?', 'cu microfonul', ['cu pensula', 'cu proiectorul'], 'Microfonul prinde sunetul.'),
    e('Cu ce redăm sunetul?', 'cu difuzorul sau căștile', ['cu microfonul', 'cu obiectivul'], 'Difuzoarele și căștile redau sunetul.'),
    e('Cum ascultăm muzica în căști?', 'la volum potrivit', ['cât mai tare', 'toată noaptea'], 'Volumul potrivit ne protejează urechile.'),
  ];
}
