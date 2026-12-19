// Limba și literatura română, clasa a IV-a: îmi susțin părerea cu exemple din text – mesajul textului (ce ne
// învață); opinia despre mesaj („Cred că textul ne învață că…, pentru că în text…”); extragem din text elementele
// semnificative care o sprijină; citatul (cuvintele exacte, între ghilimele); alegem doar rândurile legate de opinie;
// același text, opinii diferite, fiecare cu dovezile ei. Merge mai departe de cl3-parerea-mea (acord și dezacord
// cu faptele personajelor). Text original: „Castorul și podul”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-opinia-cu-argumente', titlu: 'Îmi susțin părerea cu exemple din text', icon: '📌', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-opinia-cu-argumente'] };
export const CAPITOLE = ['Pornim', 'Mesajul și opinia', 'Dovezile din text', 'Cea mai bună dovadă', 'Regula'];

const AVOCAT = [
  { k: 'bal', e: '⚖️', x: 312, y: 100, m: 90 },
  { k: 'av1', w: 'Părerea mea', box: true, bg: '#fde68a', m: 24, x: 170, y: 250 },
  { k: 'av2', w: 'Dovezi din text', box: true, bg: '#bbf7d0', m: 24, x: 454, y: 250 },
  { k: 'av3', w: '+', m: 40, x: 312, y: 250, c: '#fde68a' },
];
const TEXT = [
  { k: 'titlu', w: 'Castorul și podul', x: 312, y: 34, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['r0', 'Pârâul crescuse după ploi și animalele nu mai puteau trece.'],
    ['r1', 'Castorul a început singur să adune bușteni pentru un pod.'],
    ['r2', 'Vulpea a râs: „Singur n-o să termini nici până la iarnă!”'],
    ['r3', 'Atunci ariciul a adus crengi, iar ursul a cărat bolovani.'],
    ['r4', 'Până seara, podul era gata și toți au trecut dincolo.'],
    ['r5', 'A trecut și vulpea, puțin rușinată, și a spus: „Mulțumesc!”'],
  ], 85, { m: 17 }, 54),
];
const lumina = (chei) => cu(TEXT, chei, { lumina: true, bg: '#fde68a' });
const MESAJ = [
  { k: 'ms1', e: '💡', x: 312, y: 90, m: 80 },
  { k: 'ms2', w: 'Mesajul: ce ne învață textul.', box: true, bg: '#fde68a', m: 24, x: 312, y: 210 },
  { k: 'ms3', w: 'Îl aflăm din faptele personajelor și din final.', box: true, bg: '#e0f2fe', m: 20, x: 312, y: 290 },
];
const FORMULA = [
  { k: 'fo1', w: 'Cred că textul ne învață că…', l: 'opinia mea', box: true, bg: '#fde68a', m: 26, x: 312, y: 110 },
  { k: 'fo2', w: 'pentru că în text…', l: 'dovada din text', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 250 },
];
const CITAT = [
  { k: 'ci1', w: 'Citatul: cuvintele exacte din text', box: true, bg: '#fde68a', m: 24, x: 312, y: 110 },
  { k: 'ci2', w: '„Până seara, podul era gata.”', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 230 },
  { k: 'ci3', w: 'între ghilimele, fără niciun cuvânt schimbat', m: 18, x: 312, y: 310 },
];
const NUORICE = [
  { k: 'n1', w: 'Opinia: împreună reușim mai mult.', box: true, bg: '#fde68a', m: 22, x: 312, y: 70 },
  { k: 'n2', w: 'ariciul a adus crengi, ursul a cărat bolovani', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 170 },
  { k: 'n3', w: 'podul a fost gata până seara', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 240 },
  { k: 'n4', w: 'pârâul crescuse după ploi', box: true, bg: '#fecdd3', tai: true, m: 18, x: 312, y: 320 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut ai spus dacă ești de acord cu faptele personajelor. Azi spunem ce credem despre mesajul unui text și ne susținem părerea cu exemple din text.' },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă să-mi susțin părerea?' },
  { c: 'B', poza: 'arata', t: 'Înseamnă să arăți că părerea ta are temei. Ca un avocat, care aduce dovezi în fața judecătorului. Dovezile noastre sunt fapte și cuvinte luate chiar din text.', s: { obiecte: AVOCAT } },
  { c: 'B', poza: 'arata', t: 'Ascultă un text scris de mine, Castorul și podul. Pârâul crescuse după ploi și animalele nu mai puteau trece. Castorul a început singur să adune bușteni pentru un pod. Vulpea a râs: Singur n-o să termini nici până la iarnă!', s: { obiecte: lumina(['r0', 'r1', 'r2']) } },
  { c: 'B', poza: 'arata', t: 'Atunci ariciul a adus crengi, iar ursul a cărat bolovani. Până seara, podul era gata și toți au trecut dincolo. A trecut și vulpea, puțin rușinată, și a spus: Mulțumesc!', s: { obiecte: lumina(['r3', 'r4', 'r5']) } },

  // Mesajul și opinia
  { cap: 1, c: 'B', poza: 'arata', t: 'Mesajul unui text este învățătura pe care autorul vrea să ne-o transmită. De obicei nu e scris direct. Îl descoperim din faptele personajelor și din felul în care se termină textul.', s: { obiecte: MESAJ } },
  { c: 'B', q: { text: 'Care pare să fie mesajul textului Castorul și podul?', rostit: null, var: ['împreună reușim mai mult', 'castorii sunt harnici la apă', 'vulpile sunt roșcate'], corect: 'împreună reușim mai mult', bine: 'Bravo! Singur, castorul ar fi lucrat până la iarnă. Cu ajutorul celorlalți, podul a fost gata într-o zi.', rau: 'Uită-te la final: cu ajutorul tuturor, podul a fost gata până seara. Textul ne învață că împreună reușim mai mult.' }, s: { obiecte: lumina(['r3', 'r4']) } },
  { c: 'B', poza: 'arata', t: 'Opinia este părerea mea. Despre mesaj, o spunem așa: Cred că textul ne învață că. Apoi adăugăm pentru că în text și dovada.', s: { obiecte: FORMULA } },
  { c: 'C', poza: 'gandeste', t: 'Cred că textul ne învață că împreună reușim mai mult, pentru că așa e mereu.' },
  { c: 'B', poza: 'arata', t: 'Opinia ta e bună, dar motivul nu vine din text. Așa e mereu nu este o dovadă. Căutăm în text rândurile care arată ce crezi.', s: { obiecte: cu(FORMULA, 'fo2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care motiv este o dovadă din text?', rostit: null, var: ['ursul a cărat bolovani', 'așa e mereu', 'așa zice toată lumea'], corect: 'ursul a cărat bolovani', bine: 'Corect! Acesta este un fapt din text, pe care oricine îl poate verifica.', rau: 'Așa e mereu și așa zice toată lumea nu sunt în text. Dovada este un fapt din text: ursul a cărat bolovani.' }, s: { obiecte: lumina('r3') } },

  // Dovezile din text
  { cap: 2, c: 'B', poza: 'arata', t: 'Din text extragem elementele semnificative, adică rândurile care chiar sprijină opinia. Iată două: ariciul a adus crengi, iar ursul a cărat bolovani. Până seara, podul era gata.', s: { obiecte: lumina(['r3', 'r4']) } },
  { c: 'C', poza: 'bucuros', t: 'Cred că textul ne învață că împreună reușim mai mult, pentru că în text ariciul și ursul l-au ajutat pe castor, iar podul s-a terminat până seara.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Acum opinia ta are dovezi. Când copiem exact cuvintele din text, facem un citat. În scris, citatul stă între ghilimele, ca pe tablă.', s: { obiecte: CITAT } },
  { c: 'B', q: { text: 'Ce este un citat?', rostit: null, var: ['cuvintele exacte din text', 'părerea mea despre text', 'titlul cărții'], corect: 'cuvintele exacte din text', bine: 'Bravo! Citatul redă exact cuvintele autorului, fără să schimbăm nimic.', rau: 'Citatul nu e părerea noastră. Este o bucată copiată exact din text, pusă între ghilimele.' } },

  // Cea mai bună dovadă
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu orice rând din text e o dovadă bună. Pârâul crescuse după ploi este adevărat, dar nu spune nimic despre ajutor. Alegem doar rândurile legate de opinia noastră.', s: { obiecte: NUORICE } },
  { c: 'B', q: { text: 'Care rând sprijină opinia: împreună reușim mai mult?', rostit: null, var: ['Podul era gata până seara.', 'Pârâul crescuse după ploi.', 'Animalele nu puteau trece.'], corect: 'Podul era gata până seara.', bine: 'Corect! Acest rând arată rezultatul muncii făcute împreună.', rau: 'Ploile și pârâul arată doar problema de la început. Rezultatul muncii împreună este: podul era gata până seara.' }, s: { obiecte: lumina('r4') } },
  { c: 'B', poza: 'arata', t: 'Același text poate avea mai multe învățături. Ilinca crede că textul ne învață să nu râdem de munca altora. Și ea are dovezi: vulpea a râs de castor, dar la final a trecut rușinată și a mulțumit.', s: { obiecte: lumina(['r2', 'r5']) } },
  { c: 'B', q: { text: 'Opinia Ilincăi: textul ne învață să nu râdem de munca altora. Ce dovadă o sprijină?', rostit: null, var: ['vulpea s-a rușinat la final', 'ursul a cărat bolovani', 'pârâul crescuse după ploi'], corect: 'vulpea s-a rușinat la final', bine: 'Bravo! Rușinea vulpii arată că a înțeles că n-a fost frumos să râdă de castor.', rau: 'Opinia Ilincăi e despre râsul vulpii. Dovada potrivită: la final, vulpea s-a rușinat și a mulțumit.' }, s: { obiecte: lumina('r5') } },
  { c: 'B', poza: 'arata', t: 'Ai văzut? Colegii pot avea opinii diferite despre același text. Fiecare opinie e bună, dacă e susținută cu dovezi din text. Ascultăm opiniile celorlalți și le comparăm dovezile.' },
  { c: 'B', q: { text: 'Ce face o opinie puternică?', rostit: null, var: ['are dovezi din text', 'e spusă mai tare', 'o au cei mai mulți'], corect: 'are dovezi din text', bine: 'Corect! Nu vocea tare și nici numărul celor care o cred fac o opinie puternică, ci dovezile.', rau: 'O opinie nu devine mai bună dacă strigi sau dacă o au mulți. Devine puternică atunci când are dovezi din text.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum îți susții părerea.', s: { obiecte: [], card: { titlu: '⭐ Îmi susțin părerea', randuri: ['Mesajul: ce ne învață textul.', 'Opinia: Cred că textul ne învață că…', 'O susțin cu dovezi: pentru că în text…', 'Aleg doar rândurile legate de opinie.', 'Citatul: cuvintele exacte, între ghilimele.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'O opinie puternică are dovezi luate din text.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce este mesajul unui text?', null, 'ce ne învață textul', ['numele autorului', 'primul rând'], 'Mesajul îl aflăm din faptele personajelor și din final.'),
    e('Cum începem o opinie despre mesajul textului?', null, 'Cred că textul ne învață', ['A fost odată', 'Titlul este']),
    e('Ce este un citat?', null, 'cuvintele exacte din text', ['părerea mea', 'un desen'], 'Citatul stă între ghilimele.'),
    e('Textul spune că Mihai l-a ajutat pe Dan la teme și că Mihai are părul creț. Ce rând arată că Mihai e un prieten bun?', null, 'l-a ajutat pe Dan la teme', ['are părul creț', 'amândouă'], 'Alegem doar rândul legat de opinie.'),
    e('Care motiv NU este o dovadă din text?', null, 'așa cred toți', ['vulpea a mulțumit', 'podul era gata']),
    e('Colegul are altă opinie, dar o susține cu dovezi din text. Ce crezi despre opinia lui?', null, 'este și ea bună', ['e sigur greșită', 'nu are voie'], 'Pot exista opinii diferite, fiecare cu dovezile ei.'),
  ];
}
