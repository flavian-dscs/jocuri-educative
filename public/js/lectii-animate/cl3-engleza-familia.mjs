// Limba modernă 1 (engleză), clasa a III-a: Familia mea și exprimarea posesiei (mum, dad, brother, sister, grandma, grandpa, uncle, aunt; my, your, his, her; Tom's dad). Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-familia', titlu: 'My family: al meu, a mea', icon: '👨‍👩‍👧', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-familia-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['This is my family. My dad is Paul and my mum is Maria. I have got a sister. Her name is Lily. My grandpa has got a dog!', 'mum, dad, brother, sister, grandma, grandpa, aunt, uncle', 'Yes! This is my sister. Her name is Ioana.', 'I have got a sister. Her name is Lily.', 'This is my family. I love my family!', 'Is this your sister?', 'This is her brother', 'Her name is Lily.', 'This is your dad.', 'Is this your bag', 'This is my dad.', 'This is my mum.', 'This is my dad', 'Ana’s grandma', 'her brother', 'my brothers', 'your sister', 'Ana’s ball', 'ball’s Ana', 'her sister', 'his sister', 'My family', 'my sister', 'Tom’s dad', 'Tom’s mum', 'Very good', 'Well done', 'Ana ball', 'brother', 'grandma', 'grandpa', 'family', 'my dad', 'my mum', 'sister', 'Hello', 'uncle', 'aunt', 'your', 'dad', 'her', 'his', 'mum', 'Yes', 'my'];
export const CAPITOLE = ['Pornim', 'Family', 'My, your', "His, her, Tom's", 'Regula'];

const FAMILIA = rand([['mama', '👩', 'mum'], ['tata', '👨', 'dad'], ['frate', '👦', 'brother'], ['sora', '👧', 'sister']], 110, { m: 80 });
const BUNICII = rand([['bunica', '👵', 'grandma'], ['bunicul', '👴', 'grandpa'], ['matusa', '👩‍🦰', 'aunt'], ['unchiul', '🧔', 'uncle']], 260, { m: 70 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi vorbim despre familie, în engleză, și învățăm cum spunem al meu, a mea, al tău.' },
  { c: 'C', poza: 'bucuros', t: 'Eu am o soră mai mică și un bunic tare glumeț!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Familia se spune family. Mama este mum, tata este dad. Fratele se spune brother, iar sora, sister.', s: { obiecte: FAMILIA } },
  { c: 'B', poza: 'arata', t: 'Bunica este grandma, bunicul este grandpa. Sora mamei sau a tatei este mătușa, aunt. Iar fratele lor este unchiul, uncle.', s: { obiecte: [...FAMILIA.map((o) => ({ ...o, y: 90, m: 64 })), ...BUNICII] } },
  { c: 'B', q: { text: '👵 Grandma înseamnă...', rostit: 'Ce înseamnă grandma?', var: ['bunica', 'mătușa', 'mama'], corect: 'bunica', bine: 'Very good! grandma este bunica, iar grandpa este bunicul.', rau: 'grandma înseamnă bunica. Mătușa este aunt, iar mama este mum.' }, s: { obiecte: [{ k: 'bunica', e: '👵', x: 312, y: 150, m: 130 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'În română spunem mama mea, tatăl meu, frații mei. În engleză e mai simplu: un singur cuvânt, my. my mum, my dad, my brothers.', s: { obiecte: FAMILIA, creta: ['my mum, my dad', 'my brother, my sister'], cretaY: 260 } },
  { c: 'B', poza: 'arata', t: 'Al tău, a ta, ai tăi: tot un singur cuvânt, your. Is this your sister? Aceasta este sora ta?', s: { obiecte: [{ k: 'sora', e: '👧', x: 312, y: 120, m: 110 }], creta: ['Is this your sister?'], cretaY: 280 } },
  { c: 'C', poza: 'bucuros', t: 'Yes! This is my sister. Her name is Ioana.' },
  { c: 'B', q: { text: 'Cum spui: acesta este tatăl meu?', var: ['This is my dad.', 'This is your dad.', 'This is my mum.'], corect: 'This is my dad.', bine: 'Well done! my înseamnă al meu.', rau: 'my înseamnă al meu, iar tatăl este dad: This is my dad.' }, s: { obiecte: [{ k: 'tata', e: '👨', x: 312, y: 150, m: 130 }], creta: [] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când vorbim despre un băiat, spunem his, al lui: his sister, sora lui. Despre o fată spunem her, al ei: her brother, fratele ei.', s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 170, y: 120, m: 100 }, { k: 'ana', e: '👧', l: 'Ana', x: 454, y: 120, m: 100 }], creta: ['Tom → his sister', 'Ana → her brother'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'Mai e un truc: după un nume punem un apostrof și litera S. Tom’s dad înseamnă tatăl lui Tom. Ana’s grandma înseamnă bunica Anei.', s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 170, y: 110, m: 80 }, { k: 'tata', e: '👨', x: 260, y: 110, m: 80 }, { k: 'ana', e: '👧', l: 'Ana', x: 380, y: 110, m: 80 }, { k: 'bunica', e: '👵', x: 470, y: 110, m: 80 }], creta: ["Tom's dad", "Ana's grandma"], cretaY: 260 } },
  { c: 'B', q: { text: '⚽ Mingea Anei se spune...', rostit: 'Cum spui în engleză: mingea Anei?', var: ['Ana’s ball', 'Ana ball', 'ball’s Ana'], corect: 'Ana’s ball', bine: 'Yes! Numele, apostroful și litera S, apoi lucrul: Ana’s ball.', rau: 'Punem numele, apoi apostroful și S, apoi lucrul: Ana’s ball.' }, s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 230, y: 150, m: 110 }, { k: 'minge', e: '⚽', x: 400, y: 170, m: 80 }], creta: [] } },
  { c: 'B', q: { text: 'Vorbim despre Ana: This is ... brother.', rostit: 'Vorbim despre Ana și fratele ei. Alegi his sau her?', var: ['her', 'his'], corect: 'her', bine: 'Very good! Ana este o fată: This is her brother.', rau: 'Ana este o fată, deci spunem her: her brother, fratele ei.' }, s: { obiecte: [{ k: 'ana', e: '👧', l: 'Ana', x: 230, y: 150, m: 110 }, { k: 'frate', e: '👦', x: 400, y: 150, m: 110 }] } },
  { c: 'B', poza: 'arata', t: 'Tom a scris despre familia lui. Ascultă: This is my family. My dad is Paul and my mum is Maria. I have got a sister. Her name is Lily. My grandpa has got a dog!', s: { obiecte: [{ k: 'tom', e: '👦', l: 'Tom', x: 560, y: 60, m: 70 }], creta: ['This is my family.', 'My dad is Paul and my mum is Maria.', 'I have got a sister.', 'Her name is Lily.', 'My grandpa has got a dog!'], cretaY: 110 } },
  { c: 'B', q: { text: 'Cum o cheamă pe sora lui Tom?', var: ['Lily', 'Maria', 'Ana'], corect: 'Lily', bine: 'Well done! Her name is Lily. Maria este mama lui Tom.', rau: 'Tom scrie: I have got a sister. Her name is Lily. Maria este mama lui.' } },
  { c: 'C', poza: 'bucuros', t: 'This is my family. I love my family!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: my, al meu; your, al tău; his, al lui; her, al ei. Iar după un nume punem apostrof și S: Tom’s dad.', s: { creta: [], obiecte: [], card: { titlu: '⭐ My family', randuri: ['mum, dad, brother, sister, grandma, grandpa, aunt, uncle', 'my: al meu, a mea · your: al tău, a ta', 'his: al lui · her: al ei', 'Tom’s dad: tatăl lui Tom'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'My: al meu, a mea. Your: al tău, a ta. His: al lui, pentru un băiat. Her: al ei, pentru o fată. Tom’s dad: tatăl lui Tom. Uncle: unchiul, aunt: mătușa.' });
  return [
    e('Uncle înseamnă...', 'Ce înseamnă uncle?', 'unchiul', ['bunicul', 'fratele']),
    e('Cum spui: sora mea?', 'Cum spui în engleză: sora mea?', 'my sister', ['your sister', 'her sister']),
    e('Vorbim despre Tom: ... dog.', 'Vorbim despre Tom și câinele lui. Alegi his sau her?', 'his', ['her']),
    e('Tom’s mum înseamnă...', 'Ce înseamnă Tom’s mum?', 'mama lui Tom', ['Tom și mama', 'mama mea']),
    e('Is this your bag? înseamnă...', 'Ce înseamnă Is this your bag?', 'Aceasta e geanta ta?', ['Aceasta e geanta mea?', 'Unde e geanta?']),
    e('Aunt înseamnă...', 'Ce înseamnă aunt?', 'mătușa', ['mama', 'sora']),
  ];
}
