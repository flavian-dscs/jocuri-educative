// Opțional „Start în aventura cunoașterii Universului”, clasa a III-a: Drumul luminii – surse de lumină, propagarea
// în linie dreaptă, umbra, reflexia, refracția (lingurița „ruptă”), spectrul luminii și curcubeul. Profesor: Labo.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'opt3-univers-lumina-curcubeul', titlu: 'Drumul luminii: curcubeul, reflexia și refracția', icon: '🌈', clasa: 3, materie: 'aventura-universului', mascota: 'labo', catalog: null, joc: '/games/quiz-arena/', programa: ['3-aventura-universului-lumina-curcubeul'] };
export const CAPITOLE = ['Pornim', 'Drumul luminii', 'Reflexia', 'Refracția', 'Curcubeul', 'Regula'];

const SURSE = rand([['soare', '☀️', 'Soarele'], ['foc', '🔥', 'focul'], ['licurici', '🪲', 'licuricii'], ['bec', '💡', 'becul'], ['lanterna', '🔦', 'lanterna']], 160, { m: 80 });
const UMBRA = [{ k: 'lant', e: '🔦', x: 90, y: 160, m: 90 }, { k: 'raza', w: '────▶', x: 220, y: 160, m: 40, c: '#fef08a' }, { k: 'urs', e: '🧸', x: 350, y: 160, m: 100 }, { k: 'umbra', w: '▮▮', l: 'umbra', x: 500, y: 160, m: 90, c: '#334155' }];
const OGLINDA = [{ k: 'raza1', w: '↘', x: 220, y: 110, m: 80, c: '#fef08a' }, { k: 'oglinda', w: '▬▬▬▬', l: 'oglinda', x: 312, y: 250, m: 50, c: '#cbd5e1' }, { k: 'raza2', w: '↗', x: 400, y: 110, m: 80, c: '#fef08a' }];
const LINGURITA = [{ k: 'pahar', e: '🥛', x: 312, y: 170, m: 200 }, { k: 'lingura', e: '🥄', x: 330, y: 120, m: 110 }, { k: 'rupt', w: '?', x: 420, y: 170, m: 60, c: '#fca5a5' }];
const CULORI = [
  ['rosu', 'roșu', '#ef4444'], ['port', 'portocaliu', '#f97316'], ['galben', 'galben', '#facc15'], ['verde', 'verde', '#22c55e'],
  ['albastru', 'albastru', '#3b82f6'], ['indigo', 'indigo', '#4f46e5'], ['violet', 'violet', '#a855f7'],
].map(([k, w, bg], i) => ({ k, w, box: true, bg, c: '#ffffff', m: 20, x: 312, y: 30 + i * 46 }));
const PRISMA = [{ k: 'alba', w: 'lumină albă ──▶', x: 140, y: 180, m: 24, c: '#ffffff' }, { k: 'prisma', w: '▲', x: 312, y: 180, m: 120, c: '#bae6fd' }, ...CULORI.map((o, i) => ({ ...o, x: 500, y: 60 + i * 40, m: 16 }))];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Labo. Fără lumină n-am vedea nimic. Azi urmărim drumul luminii și aflăm cum se naște curcubeul.' },
  { c: 'C', poza: 'gandeste', t: 'Lumina vine de la Soare și de la becuri. Mai vine și de altundeva?' },
  { c: 'B', poza: 'arata', t: 'Lucrurile care produc lumină se numesc surse de lumină. Unele sunt naturale: Soarele, stelele, focul, licuricii. Altele sunt făcute de om: becul și lanterna.', s: { obiecte: SURSE } },
  { c: 'B', poza: 'arata', t: 'Luna nu este o sursă de lumină. Ea doar ne trimite înapoi lumina primită de la Soare.', s: { obiecte: [{ k: 'luna', e: '🌕', l: 'Luna: lumină primită', x: 312, y: 150, m: 140 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lumina călătorește în linie dreaptă. Când un obiect îi stă în cale, în spatele lui se formează umbra, pentru că lumina nu poate coti pe după el.', s: { obiecte: UMBRA } },
  { c: 'B', poza: 'arata', t: 'Lumina este cel mai rapid lucru din Univers. De la Soare până la Pământ, ea ajunge în puțin peste opt minute.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 110, y: 170, m: 110 }, { k: 'raza', w: '──────▶', x: 312, y: 170, m: 40, c: '#fef08a' }, { k: 'pam', e: '🌍', x: 514, y: 170, m: 90 }], creta: ['Soare → Pământ: cam 8 minute'], cretaY: 20 } },
  { c: 'B', q: { text: 'Cum călătorește lumina?', var: ['în linie dreaptă', 'în zigzag', 'doar în cerc'], corect: 'în linie dreaptă', bine: 'Bravo! De aceea se formează umbra în spatele obiectelor.', rau: 'Lumina merge în linie dreaptă. Nu poate coti, așa că în spatele obiectelor rămâne umbră.' }, s: { obiecte: UMBRA, creta: [] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Când lumina lovește un obiect, ea se întoarce, adică se reflectă. Noi vedem obiectele tocmai pentru că lumina se reflectă de pe ele și ne intră în ochi.', s: { obiecte: OGLINDA } },
  { c: 'B', poza: 'arata', t: 'O oglindă netedă reflectă lumina foarte bine, de aceea ne vedem în ea. Și apa liniștită a unui lac reflectă copacii și cerul, ca o oglindă.', s: { obiecte: [{ k: 'lac', e: '🏞️', l: 'lacul ca o oglindă', x: 312, y: 160, m: 160 }] } },
  { c: 'B', poza: 'arata', t: 'Încearcă: prinde o rază de soare cu o oglindă mică și plimb-o pe perete, ca pe un iepuraș de lumină. Ai grijă să nu trimiți lumina în ochii cuiva!', s: { obiecte: [{ k: 'og', e: '🪞', x: 200, y: 170, m: 110 }, { k: 'iepuras', e: '✨', l: 'iepurașul de lumină', x: 450, y: 130, m: 80 }] } },
  { c: 'B', q: { text: 'De ce ne vedem în oglindă?', var: ['oglinda reflectă lumina', 'oglinda produce lumină', 'oglinda înghite lumina'], corect: 'oglinda reflectă lumina', bine: 'Corect! Oglinda netedă trimite lumina înapoi spre ochii noștri.', rau: 'Oglinda nu produce lumină. Ea reflectă lumina care vine spre ea.' }, s: { obiecte: OGLINDA } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Când lumina trece din aer în apă sau în sticlă, își schimbă puțin drumul. Se frânge. Acest fenomen se numește refracție.' },
  { c: 'C', poza: 'gandeste', t: 'De aceea lingurița din paharul cu apă pare ruptă?' },
  { c: 'B', poza: 'arata', t: 'Exact! Pune o linguriță într-un pahar cu apă și privește din lateral. Pare ruptă la suprafața apei, deși e întreagă. Lumina își schimbă drumul când trece din apă în aer.', s: { obiecte: LINGURITA } },
  { c: 'B', poza: 'arata', t: 'Tot din cauza refracției, apa unui râu limpede pare mai puțin adâncă decât este de fapt. De aceea nu intrăm niciodată în apă fără un adult.', s: { obiecte: [{ k: 'rau', e: '🏞️', l: 'pare puțin adâncă', x: 312, y: 160, m: 150 }] } },
  { c: 'B', q: { text: 'Cum se numește frângerea luminii când trece din aer în apă?', var: ['refracție', 'reflexie', 'eclipsă'], corect: 'refracție', bine: 'Bravo! Refracția face ca lingurița să pară ruptă.', rau: 'Reflexia înseamnă că lumina se întoarce. Când lumina se frânge, trecând în apă, se numește refracție.' }, s: { obiecte: LINGURITA } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Lumina albă a Soarelui ascunde în ea mai multe culori. O prismă de sticlă o desface în culori. Culorile așezate în ordine formează spectrul luminii.', s: { obiecte: PRISMA } },
  { c: 'B', poza: 'arata', t: 'Culorile sunt: roșu, portocaliu, galben, verde, albastru, indigo și violet.', s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'Curcubeul apare când Soarele strălucește, iar în aer sunt picături de ploaie. Fiecare picătură se poartă ca o prismă mică: lumina intră, se frânge, se reflectă în ea și iese desfăcută în culori.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 110, y: 160, m: 100 }, { k: 'picatura', e: '💧', l: 'picătura', x: 312, y: 160, m: 100 }, { k: 'curcubeu', e: '🌈', x: 514, y: 160, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Ca să vezi un curcubeu, Soarele trebuie să fie în spatele tău, iar ploaia în fața ta. Curcubeul apare mai ales dimineața sau spre seară, când Soarele e mai jos pe cer.', s: { obiecte: [{ k: 'soare', e: '☀️', l: 'în spate', x: 90, y: 110, m: 90 }, { k: 'copil', e: '🧒', x: 260, y: 230, m: 100 }, { k: 'curcubeu', e: '🌈', l: 'ploaia în față', x: 480, y: 160, m: 150 }] } },
  { c: 'C', poza: 'gandeste', t: 'Pot să fac și eu un curcubeu?' },
  { c: 'B', poza: 'bucuros', t: 'Da! Într-o zi însorită, așază un pahar plin cu apă pe masă, lângă fereastră, în bătaia soarelui, și o foaie albă pe podea. Sau, afară, cu Soarele în spate, pulverizează apă fin în fața ta. Vei vedea un mic curcubeu!', s: { obiecte: [{ k: 'pahar', e: '🥛', x: 200, y: 160, m: 110 }, { k: 'curcubeu', e: '🌈', l: 'pe foaia albă', x: 440, y: 200, m: 110 }] } },
  { c: 'B', q: { text: 'Unde trebuie să fie Soarele ca să vezi curcubeul?', var: ['în spatele tău', 'în fața ta', 'sub pământ'], corect: 'în spatele tău', bine: 'Corect! Soarele în spate, ploaia în față, și curcubeul apare.', rau: 'Dacă privești spre Soare, nu vezi curcubeul. Soarele trebuie să fie în spatele tău.' } },
  { c: 'B', q: { text: 'Care culoare face parte din curcubeu?', var: ['verde', 'maro', 'negru'], corect: 'verde', bine: 'Bravo! Verdele este a patra culoare din curcubeu.', rau: 'Maroul și negrul nu sunt în curcubeu. Verdele este acolo, între galben și albastru.' }, s: { obiecte: CULORI } },
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte drumul luminii!', s: { obiecte: [], card: { titlu: '⭐ Drumul luminii', randuri: ['Lumina călătorește în linie dreaptă, foarte repede.', 'Reflexia: lumina se întoarce de pe o suprafață.', 'Refracția: lumina se frânge când trece în apă sau în sticlă.', 'Curcubeul: lumina Soarelui desfăcută în culori de picăturile de ploaie.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Lumina merge în linie dreaptă. Se reflectă de pe oglinzi și se frânge când trece în apă. Picăturile de ploaie o desfac în culori.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Care este o sursă naturală de lumină?', 'Soarele', ['becul', 'oglinda'], 'Soarele produce lumină singur. Becul e făcut de om, iar oglinda doar reflectă.'),
    e('Luna produce lumină?', 'nu, reflectă lumina Soarelui', ['da, ca o stea'], 'Luna ne trimite înapoi lumina primită de la Soare.'),
    e('Umbra se formează pentru că lumina merge...', 'în linie dreaptă', ['în zigzag', 'pe după obiecte']),
    e('Cât timp îi trebuie luminii ca să ajungă de la Soare la Pământ?', 'cam opt minute', ['o zi', 'un an'], 'Lumina este foarte rapidă: ajunge de la Soare la noi în cam opt minute.'),
    e('Când lumina se întoarce de pe o oglindă, are loc...', 'reflexia', ['refracția', 'eclipsa']),
    e('Lingurița din paharul cu apă pare ruptă din cauza...', 'refracției', ['reflexiei', 'umbrei']),
    e('Ce desface lumina albă în culori?', 'prisma', ['oglinda', 'umbra'], 'Prisma de sticlă și picăturile de ploaie desfac lumina albă în culori.'),
    e('Câte culori are curcubeul?', 'șapte', ['trei', 'zece'], 'Roșu, portocaliu, galben, verde, albastru, indigo, violet: șapte culori.'),
    e('Prima culoare din curcubeu, sus, este...', 'roșu', ['violet', 'verde'], 'Ordinea: roșu, portocaliu, galben, verde, albastru, indigo, violet.'),
    e('Ca să apară curcubeul, avem nevoie de Soare și de...', 'picături de ploaie', ['zăpadă', 'vânt']),
  ];
}
