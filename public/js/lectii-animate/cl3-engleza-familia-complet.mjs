// Limba modernă 1 (engleză), clasa a III-a, varianta Completă: familia – mum/mother, dad/father, parents, grandma/grandmother,
// grandpa/grandfather, grandparents, aunt, uncle, cousin, baby brother/sister; posesia: my, your, his, her (alegem după cel
// care are, nu după lucrul avut), Tom’s dad; capcanele: my nu se schimbă, ordinea Tom’s dad, grandma/grandpa; aplicăm:
// Who is this? This is my cousin. Have you got a brother? Yes, I have. / No, I haven’t.; mesajul original al lui Lily
// despre familia ei. Profesor: Feni.
import { rand, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl3-engleza-familia-complet', baza: 'cl3-engleza-familia', titlu: 'My family: al meu, a mea', icon: '👨‍👩‍👧', clasa: 3, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['3-limba-moderna-familia-mea'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['My mother is Emma and my father is Paul', 'I have got a mum, a dad and a cousin', 'my: my dad, my mum, my brothers', 'I have got a baby brother, Leo', 'My mum, my dad, my parents', 'I have got a baby brother', 'mum, dad, brother, sister', 'His mum is my aunt Sara', 'Have you got a brother', 'Have you got a sister', 'This is my family', 'Ben is my cousin', 'Grandma, grandpa', 'I love my family', 'This is my uncle', 'my grandparents', 'No, I haven’t', 'baby brother', 'grandparents', 'my aunt Sara', 'your brother', 'your parents', 'aunt, uncle', 'baby sister', 'dad, father', 'grandfather', 'grandmother', 'her brother', 'His brother', 'Mum, mother', 'Who is this', 'Yes, I have', 'your cousin', 'Ana’s bike', 'her cousin', 'His sister', 'my parents', 'Tom’s aunt', 'your uncle', 'My family', 'Tom’s dad', 'Very good', 'Well done', 'Yes, I am', 'your aunt', 'bike Ana', 'He’s ten', 'I’m Lily', 'My, your', 'brother', 'cousins', 'dad Tom', 'grandma', 'grandpa', 'his mum', 'my bike', 'parents', 'cousin', 'family', 'father', 'mother', 'sister', 'Hello', 'uncle', 'aunt', 'your', 'dad', 'her', 'his', 'mum', 'Yes', 'Hi', 'my'];
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const FAMILIA = rand([['mama', '👩', 'mum'], ['tata', '👨', 'dad'], ['frate', '👦', 'brother'], ['sora', '👧', 'sister']], 110, { m: 80 });
const persoana = (k, e, l, x, y, m = 100) => ({ k, e, l, x, y, m });
// mesajul lui Lily (text original)
const LILY = ["Hi! I'm Lily.", 'My mother is Emma and my father is Paul.', 'I have got a baby brother, Leo.', "Ben is my cousin. He's ten.", 'His mum is my aunt Sara.'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Azi facem lecția mare despre familie: aflăm cum se numesc toți membrii ei și cum spunem al cui este ceva.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', x: 312, y: 150, m: 140 }], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Știu deja câteva: mum, dad, brother, sister!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Cu aceste cuvinte îți poți prezenta familia unui prieten din altă țară. Azi adăugăm bunicii, unchii, verii și cuvintele din cărți pentru mama și tata.', s: { obiecte: [{ k: 'fam', e: '👨‍👩‍👧‍👦', x: 200, y: 150, m: 110 }, { k: 'glob', e: '🌍', l: 'un prieten', x: 440, y: 150, m: 100 }], creta: [] } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Familia se spune family. Mama este mum, tata este dad, fratele este brother, iar sora este sister.', s: { obiecte: FAMILIA, creta: ['family'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Mum și dad sunt cuvintele de acasă. În cărți și la școală găsești și mother, mama, și father, tata. Împreună, mama și tata sunt parents, părinții.', s: { obiecte: FAMILIA.slice(0, 2).map((o, i) => ({ ...o, x: 200 + i * 224, y: 100 })), creta: ['mum = mother', 'dad = father', 'mum + dad = parents'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Bunica este grandma, iar bunicul este grandpa. Împreună, bunicii sunt grandparents. În cărți găsești și grandmother și grandfather.', s: { obiecte: [persoana('bunica', '👵', 'grandma', 200, 100), persoana('bunicul', '👴', 'grandpa', 424, 100)], creta: ['grandma = grandmother', 'grandpa = grandfather', 'grandma + grandpa = grandparents'], cretaY: 200 } },
  { c: 'B', poza: 'arata', t: 'Fratele mamei sau al tatei este uncle, unchiul. Sora lor este aunt, mătușa. Iar copiii lor sunt verii tăi: cousin.', s: { obiecte: rand([['unchiul', '🧔', 'uncle'], ['matusa', '👩‍🦰', 'aunt'], ['var', '🧒', 'cousin']], 140, { m: 100 }), creta: [] } },
  { c: 'B', poza: 'arata', t: 'Un cuvânt ușor: cousin înseamnă și văr, și verișoară. Iar fratele sau sora cea mică, încă bebeluș, este baby brother sau baby sister.', s: { obiecte: [persoana('var', '🧒', 'cousin', 170, 110), persoana('bebe', '👶', 'baby', 454, 110)], creta: ['cousin: văr, verișoară', 'baby brother, baby sister'], cretaY: 240 } },
  { c: 'B', q: { text: '👵👴 Grandparents înseamnă...', rostit: 'Ce înseamnă grandparents?', var: ['bunicii', 'părinții', 'verii'], corect: 'bunicii', bine: 'Very good! grandma și grandpa, împreună, sunt grandparents, bunicii.', rau: 'grandparents sunt bunicii. Părinții sunt parents, iar verii sunt cousins.' }, s: { obiecte: [persoana('bunica', '👵', '', 230, 150, 120), persoana('bunicul', '👴', '', 394, 150, 120)], creta: [] } },
  { c: 'B', q: { text: 'Father înseamnă...', rostit: 'Ce înseamnă father?', var: ['tata', 'bunicul', 'unchiul'], corect: 'tata', bine: 'Well done! father și dad înseamnă amândouă tata.', rau: 'father este tata, la fel ca dad. Bunicul este grandpa, iar unchiul este uncle.' }, s: { obiecte: [persoana('tata', '👨', '', 312, 150, 130)], creta: [] } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum spunem al cui este. Pentru al meu, a mea sau ai mei, engleza are un singur cuvânt: my. My mum, my dad, my parents.', s: { obiecte: FAMILIA, creta: ['my mum, my dad', 'my parents'], cretaY: 250 } },
  { c: 'B', poza: 'arata', t: 'Pentru al tău, a ta, ai tăi spunem your. Când e vorba de un băiat spunem his, al lui. Când e vorba de o fată spunem her, al ei.', s: { obiecte: [persoana('tom', '👦', 'Tom', 170, 100), persoana('ana', '👧', 'Ana', 454, 100)], creta: ['your: al tău, a ta', 'Tom → his: al lui', 'Ana → her: al ei'], cretaY: 210 } },
  { c: 'B', poza: 'arata', t: 'Acum încearcă tu. Tom are o soră. Cum spui în engleză: sora lui?', s: { obiecte: [persoana('tom', '👦', 'Tom', 230, 150, 110), persoana('sora', '👧', '?', 400, 150, 110)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'His sister! Pentru că Tom este băiat.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Acum altceva: Ana are un frate. Cum spui: fratele ei?', s: { obiecte: [persoana('ana', '👧', 'Ana', 230, 150, 110), persoana('frate', '👦', '?', 400, 150, 110)], creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'His brother!' },
  { c: 'B', poza: 'arata', t: 'Aici e o capcană! Fratele este băiat, dar e fratele Anei. Ne uităm la Ana, care este fată, deci spunem her brother.', s: { obiecte: [persoana('ana', '👧', 'Ana', 230, 120, 110), persoana('frate', '👦', '', 400, 120, 110)], creta: ['her brother ✓', 'his brother ✗'], cretaY: 250 } },
  { c: 'B', q: { text: 'Vorbim despre Tom: ... mum.', rostit: 'Vorbim despre Tom și mama lui. Alegi his sau her?', var: ['his', 'her'], corect: 'his', bine: 'Very good! Mama este femeie, dar e mama lui Tom, deci spunem his mum.', rau: 'Ne uităm la Tom, care este băiat: his mum, mama lui.' }, s: { obiecte: [persoana('tom', '👦', 'Tom', 230, 150, 110), persoana('mama', '👩', '', 400, 150, 110)], creta: [] } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: my nu se schimbă niciodată. În română spunem tatăl meu, mama mea, frații mei. În engleză e mereu my: my dad, my mum, my brothers.', s: { obiecte: [], creta: ['tatăl meu → my dad', 'mama mea → my mum', 'frații mei → my brothers'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: după nume punem apostrof și litera S, iar persoana vine după. Tom’s dad înseamnă tatăl lui Tom. Nu spunem dad Tom.', s: { obiecte: [persoana('tom', '👦', 'Tom', 230, 100, 90), persoana('tata', '👨', 'dad', 400, 100, 90)], creta: ["Tom's dad ✓", 'dad Tom ✗'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: două cuvinte care seamănă. Grandma se termină ca mama, deci este bunica. Grandpa se termină ca papa, deci este bunicul.', s: { obiecte: [persoana('bunica', '👵', 'grand-MA', 200, 130, 110), persoana('bunicul', '👴', 'grand-PA', 424, 130, 110)], creta: [] } },
  { c: 'B', q: { text: '🚲 Bicicleta Anei se spune...', rostit: 'Cum spui în engleză: bicicleta Anei?', var: ['Ana’s bike', 'bike Ana', 'my bike'], corect: 'Ana’s bike', bine: 'Yes! Întâi numele, apoi apostroful și litera S, apoi lucrul: Ana’s bike.', rau: 'Punem numele, apostroful și litera S, apoi lucrul: Ana’s bike.' }, s: { obiecte: [persoana('ana', '👧', 'Ana', 230, 150, 110), { k: 'bici', e: '🚲', x: 410, y: 170, m: 90 }], creta: [] } },
  { c: 'B', q: { text: 'Maria și verișorul ei: This is ... cousin.', rostit: 'Vorbim despre Maria și verișorul ei, un băiat. Alegi his sau her?', var: ['her', 'his'], corect: 'her', bine: 'Yes! Verișorul este băiat, dar e al Mariei. Maria este fată, deci her cousin.', rau: 'Ne uităm la Maria, care este fată, nu la verișor: her cousin.' }, s: { obiecte: [persoana('ana', '👧', 'Maria', 230, 150, 110), persoana('var', '🧒', 'cousin', 400, 150, 110)], creta: [] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Ca să întrebi cine este cineva, spui: Who is this? Cine este acesta? Răspunsul: This is my uncle. Acesta este unchiul meu.', s: { obiecte: [{ k: 'poza', e: '🖼️', x: 312, y: 100, m: 110 }], creta: ['Who is this?', 'This is my uncle.'], cretaY: 230 } },
  { c: 'B', poza: 'arata', t: 'Despre frați întrebi: Have you got a brother? Ai un frate? Răspunzi scurt: Yes, I have. sau No, I haven’t.', s: { obiecte: [persoana('frate', '👦', '?', 312, 90, 90)], creta: ['Have you got a brother?', 'Yes, I have.', "No, I haven't."], cretaY: 190 } },
  { c: 'C', poza: 'bucuros', t: 'Yes, I have! I have got a baby brother.' },
  { c: 'B', poza: 'arata', t: 'Lily și-a prezentat familia într-un mesaj. Ascultă începutul: Hi! I’m Lily. My mother is Emma and my father is Paul. I have got a baby brother, Leo.', s: { obiecte: [{ k: 'lily', e: '👧', l: 'Lily', x: 560, y: 60, m: 70 }], creta: LILY.slice(0, 3), cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Și continuarea: Ben is my cousin. He’s ten. His mum is my aunt Sara.', s: { creta: LILY, cretaY: 90 } },
  { c: 'B', q: { text: 'Cum îl cheamă pe fratele lui Lily?', var: ['Leo', 'Ben', 'Paul'], corect: 'Leo', bine: 'Very good! I have got a baby brother, Leo. Ben este verișorul ei.', rau: 'Lily scrie: I have got a baby brother, Leo. Ben este verișorul, iar Paul este tatăl.' } },
  { c: 'B', q: { text: 'Cine este Sara pentru Lily?', var: ['mătușa', 'mama', 'sora'], corect: 'mătușa', bine: 'Well done! Lily scrie my aunt Sara, adică mătușa Sara. Ea este mama lui Ben.', rau: 'Lily scrie my aunt Sara. aunt înseamnă mătușa.' } },
  { c: 'B', q: { text: 'His mum is my aunt Sara. A cui este mama?', rostit: 'Lily scrie: His mum is my aunt Sara. A cui este mama?', var: ['a lui Ben', 'a lui Leo', 'a lui Paul'], corect: 'a lui Ben', bine: 'Yes! Propoziția de dinainte vorbește despre Ben, deci his mum înseamnă mama lui Ben.', rau: 'Înainte, Lily vorbește despre Ben, iar his înseamnă al lui. Deci e mama lui Ben.' } },
  { c: 'C', poza: 'bucuros', t: 'This is my family. I have got a mum, a dad and a cousin. I love my family!', s: { obiecte: FAMILIA, creta: [] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte: alegem his sau her după cel care are ceva, nu după lucrul pe care îl are. Iar după un nume punem apostrof și S.', s: { obiecte: [], creta: [], card: { titlu: '⭐ My family', randuri: ['mum, mother: mama · dad, father: tata · parents: părinții', 'grandma, grandpa · aunt, uncle · cousin: văr, verișoară', 'my, your · his: al lui · her: al ei', 'Tom’s dad: tatăl lui Tom', 'Have you got a brother? Yes, I have. No, I haven’t.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mother, father: mama, tata. Parents: părinții. Aunt, uncle: mătușa, unchiul. Cousin: văr, verișoară. His: al lui, pentru un băiat. Her: al ei, pentru o fată.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Mother înseamnă...', 'Ce înseamnă mother?', 'mama', ['mătușa', 'bunica']),
    b('Cousin înseamnă...', 'Ce înseamnă cousin?', 'văr sau verișoară', ['unchi', 'frate']),
    b('Cum spui: părinții mei?', null, 'my parents', ['your parents', 'my grandparents']),
    // mediu
    e('Vorbim despre Ana: ... dad.', 'Vorbim despre Ana și tatăl ei. Alegi his sau her?', 'her', ['his'], 'Ne uităm la cel care are: Ana este fată, deci her dad.'),
    e('Tom’s aunt înseamnă...', 'Ce înseamnă Tom’s aunt?', 'mătușa lui Tom', ['unchiul lui Tom', 'mama lui Tom'], 'Tom’s înseamnă al lui Tom, iar aunt este mătușa.'),
    e('Have you got a sister? Tu ai o soră.', 'Have you got a sister? Tu ai o soră. Ce răspunzi?', 'Yes, I have.', ['No, I haven’t.', 'Yes, I am.'], 'Dacă ai, spui Yes, I have. Dacă nu ai, spui No, I haven’t.'),
    // de gândire
    e('Fratele tatălui tău este...', null, 'your uncle', ['your aunt', 'your cousin'], 'Fratele mamei sau al tatei este unchiul: uncle.'),
    e('Copilul mătușii tale este...', null, 'your cousin', ['your brother', 'your uncle'], 'Copiii mătușii și ai unchiului sunt verii tăi: cousin.'),
  ];
}
