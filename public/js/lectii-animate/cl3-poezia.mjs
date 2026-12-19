// Limba și literatura română, clasa a III-a: poezii scurte – citim, simțim și ilustrăm o poezie: tablourile
// (fiecare strofă pictează o imagine: afară și înăuntru), cuvintele care pictează și cele care se aud,
// comparația, rima încrucișată (versul unu cu trei, doi cu patru), cine vorbește în poezie („eu”), sentimentul,
// ilustrarea (alegem tabloul și culorile potrivite) și recitarea expresivă. Merge mai departe de cl2-textul-liric.
// Poezie originală: „Iarna la fereastră”, de Bipo (două strofe, rimă încrucișată). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-poezia', titlu: 'Poezia: citim, simțim și ilustrăm', icon: '❄️', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-poezia'] };
export const CAPITOLE = ['Pornim', 'Tablourile', 'Rima', 'Simțim și ilustrăm', 'Regula'];

const VERSURI = [
  'Fulgii cad ușor pe stradă',
  'Ca o pânză de mătase,',
  'Toată curtea e zăpadă,',
  'Albă până lângă case.',
  'Lângă sobă, motănelul',
  'Toarce-ncet, cu ochii-nchiși,',
  'Iar pe geam, cu degețelul,',
  'Desenez brăduți aprinși.',
];
const POEZIA = [
  { k: 'titlu', w: 'Iarna la fereastră', x: 312, y: 26, m: 26, c: '#fde68a' },
  { k: 'autor', w: 'de Bipo', x: 312, y: 58, m: 17, c: '#e2e8f0' },
  ...VERSURI.map((w, i) => ({ k: `v${i}`, w, x: 312, y: 96 + i * 36 + (i > 3 ? 22 : 0), m: 21, c: '#fff' })),
];
const STROFA1 = ['v0', 'v1', 'v2', 'v3'];
const STROFA2 = ['v4', 'v5', 'v6', 'v7'];
const stropha = (chei) => cu(POEZIA, chei, { lumina: true, c: '#fde68a' });
// rima încrucișată: 1 cu 3, 2 cu 4
const pereche = (k, a, b, y, bg) => [
  { k: `${k}a`, w: a, box: true, bg, m: 26, x: 190, y },
  { k: `${k}b`, w: b, box: true, bg, m: 26, x: 434, y },
];
const RIME = [
  ...pereche('r1', 'stradă (1)', 'zăpadă (3)', 80, '#fde68a'),
  ...pereche('r2', 'mătase (2)', 'case (4)', 160, '#bfdbfe'),
  ...pereche('r3', 'motănelul (1)', 'degețelul (3)', 260, '#fde68a'),
  ...pereche('r4', 'ochii-nchiși (2)', 'aprinși (4)', 340, '#bfdbfe'),
];
const TABLOURI = [
  { k: 'ta', w: 'Afară', box: true, bg: '#e0f2fe', m: 24, x: 160, y: 60 },
  { k: 'tb', w: 'Înăuntru', box: true, bg: '#fed7aa', m: 24, x: 464, y: 60 },
  { k: 'ea', e: '❄️🏘️', x: 160, y: 180, m: 70 },
  { k: 'eb', e: '🔥🐈🎄', x: 464, y: 180, m: 60 },
  { k: 'ca', w: 'alb, albastru', box: true, bg: '#e0f2fe', m: 20, x: 160, y: 310 },
  { k: 'cb', w: 'galben, portocaliu', box: true, bg: '#fed7aa', m: 20, x: 464, y: 310 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Știi deja ce sunt versul, strofa și rima. Azi citim o poezie de iarnă ca un pictor: vedem tablourile din ea, le simțim și le desenăm.' },
  { c: 'B', poza: 'arata', t: 'Iarna la fereastră, de Bipo. Fulgii cad ușor pe stradă ca o pânză de mătase, toată curtea e zăpadă, albă până lângă case. Lângă sobă, motănelul toarce-ncet, cu ochii-nchiși, iar pe geam, cu degețelul, desenez brăduți aprinși.', s: { obiecte: POEZIA } },
  { c: 'C', poza: 'bucuros', t: 'Parcă aud cum toarce motanul! Și mi s-a făcut cald.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fiecare strofă pictează un tablou. Prima strofă ne arată ce e afară: fulgii cad, curtea e albă, zăpada ajunge până la case.', s: { obiecte: stropha(STROFA1) } },
  { c: 'B', poza: 'arata', t: 'A doua strofă ne mută înăuntru, lângă sobă: motănelul toarce cu ochii închiși, iar un copil desenează cu degetul pe geamul aburit.', s: { obiecte: stropha(STROFA2) } },
  { c: 'B', q: { text: 'Unde ne duce a doua strofă?', rostit: null, var: ['în casă, lângă sobă', 'în pădure', 'la școală'], corect: 'în casă, lângă sobă', bine: 'Bravo! A doua strofă e un tablou cald, din casă.', rau: 'Primul vers al strofei a doua spune: Lângă sobă, motănelul. Suntem în casă.' } },
  { c: 'B', poza: 'arata', t: 'Poezia are cuvinte care pictează, ca alb și mătase, și cuvinte pe care parcă le auzim, ca toarce. Are și o comparație: fulgii cad ca o pânză de mătase.', s: { obiecte: stropha(['v0', 'v1', 'v5']) } },
  { c: 'B', q: { text: 'Cu ce sunt comparați fulgii care cad?', rostit: null, var: ['o pânză de mătase', 'niște stele', 'o minge'], corect: 'o pânză de mătase', bine: 'Corect! Ninsoarea e moale și ușoară, ca mătasea.', rau: 'Al doilea vers: ca o pânză de mătase. Cuvântul ca arată comparația.' }, s: { obiecte: stropha(['v0', 'v1']) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ascultă rima. Aici, versul unu rimează cu versul trei: stradă și zăpadă. Versul doi rimează cu versul patru: mătase și case. Se numește rimă încrucișată.', s: { obiecte: RIME.filter((o) => o.k.startsWith('r1') || o.k.startsWith('r2')) } },
  { c: 'B', q: { text: 'Cu ce cuvânt rimează „motănelul”?', rostit: 'Cu ce cuvânt rimează cuvântul motănelul?', var: ['degețelul', 'aprinși', 'sobă'], corect: 'degețelul', bine: 'Bravo! Versul unu și versul trei din strofa a doua: motănelul și degețelul.', rau: 'Motănelul este în primul vers al strofei. Rimează cu versul trei: degețelul.' }, s: { obiecte: stropha(['v4', 'v6']) } },
  { c: 'C', poza: 'gandeste', t: 'Deci versurile rimează sărind peste unul: unu cu trei, doi cu patru!', s: { obiecte: RIME } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Cine vorbește în poezie? Un copil, care spune: desenez. Vorbește la persoana întâi, adică eu. Prin ochii lui vedem iarna și simțim ce simte el.', s: { obiecte: stropha(['v7']) } },
  { c: 'B', q: { text: 'Ce sentiment ne transmite poezia?', rostit: null, var: ['liniște și bucurie', 'frică', 'furie'], corect: 'liniște și bucurie', bine: 'Perfect! Afară e alb și liniștit, iar înăuntru e cald și vesel.', rau: 'Fulgii cad ușor, motanul toarce, copilul desenează brăduți. Poezia ne transmite liniște și bucurie.' } },
  { c: 'B', poza: 'arata', t: 'Ca să ilustrăm poezia, alegem un tablou și culorile potrivite. Pentru afară: alb și albastru, culori reci. Pentru lângă sobă: galben și portocaliu, culori calde.', s: { obiecte: TABLOURI } },
  { c: 'B', q: { text: 'Ce culori se potrivesc pentru tabloul de lângă sobă?', rostit: null, var: ['galben și portocaliu', 'negru și gri'], corect: 'galben și portocaliu', bine: 'Bravo! Culorile calde arată căldura focului.', rau: 'Lângă sobă e cald. Se potrivesc culorile calde: galben și portocaliu.' } },
  { c: 'B', poza: 'arata', t: 'Când recităm, folosim tonul potrivit: aici, încet și cald. Facem o mică pauză la sfârșitul versului și o pauză mai mare între strofe.', s: { obiecte: POEZIA } },
  { c: 'C', poza: 'bucuros', t: 'Acasă o să desenez tabloul de lângă sobă și o să recit poezia, încet și cald.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum citim, simțim și ilustrăm o poezie.', s: { obiecte: [], card: { titlu: '⭐ Poezia', randuri: ['Fiecare strofă poate picta un tablou.', 'Rima încrucișată: versul unu cu trei, doi cu patru.', 'Cine vorbește în poezie ne arată ce simte.', 'Ilustrăm cu culori potrivite sentimentului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Amintește-ți poezia Iarna la fereastră.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce tablou pictează prima strofă?', null, 'ninsoarea de afară', ['soba din casă', 'o zi de vară']),
    e('Unde stă motănelul?', null, 'lângă sobă', ['în zăpadă', 'pe acoperiș']),
    e('Ce desenează copilul pe geam?', null, 'brăduți', ['flori', 'mașini']),
    e('La rima încrucișată, versul unu rimează cu…', 'La rima încrucișată, versul unu rimează cu care vers?', 'versul trei', ['versul doi', 'versul patru'], 'Încrucișat: unu cu trei, doi cu patru.'),
    e('Ce cuvânt din poezie rimează cu „stradă”?', 'Ce cuvânt din poezie rimează cu stradă?', 'zăpadă', ['mătase', 'case']),
    e('Ce culori alegem pentru un tablou cu zăpadă?', null, 'alb și albastru', ['roșu și portocaliu', 'maro și negru'], 'Zăpada și frigul se pictează cu culori reci.'),
  ];
}
