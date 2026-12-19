// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): macheta după „Cei trei purceluși” – macheta ca
// model în mic, privit din toate părțile; regulile atelierului (foarfecă cu vârf rotund, lipici pentru copii, cuterul și
// pistolul de lipit doar la adult); planul: alegem scenele, schița văzută de sus; proporțiile cu purcelușul-măsură;
// îmbinările: lipire, bandă adezivă, crestături, clapete; acoperișul îndoit; exersăm: casa de cărămidă (zidul cu rândurile
// decalate), suportul personajelor; capcane (baza subțire, proporții uitate, prea mult lipici, cutii murdare sau tăioase);
// aplicăm: lucrul în echipă, detaliile din materiale refolosite, jucăm povestea. Varianta De bază: cl2-arte-macheta. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-macheta-complet', baza: 'cl2-arte-macheta', titlu: 'Macheta: căsuțele celor trei purceluși', icon: '🐷', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-macheta-poveste'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const REGULI = coloanaCuv([['r1', '✂️ Foarfecă cu vârf rotund'], ['r2', '🧴 Lipici pentru copii'], ['r3', '⚠️ Cuterul: doar adultul'], ['r4', '🔥 Pistolul de lipit: doar adultul'], ['r5', '🧼 La final: ordine și mâini spălate']], 80, { m: 24 }, 62);
const SCHITA = [
  { k: 'titluS', w: 'Schița, văzută de sus', x: 312, y: 40, m: 24 },
  { k: 'paie', w: 'casa de paie', box: true, m: 22, bg: '#fef9c3', x: 130, y: 130 },
  { k: 'lemne', w: 'casa de lemne', box: true, m: 22, bg: '#fde68a', x: 312, y: 130 },
  { k: 'caramida', w: 'casa de cărămidă', box: true, m: 22, bg: '#fecaca', x: 494, y: 130 },
  { k: 'drum', w: 'drumul', box: true, m: 22, bg: '#e5e7eb', x: 312, y: 230 },
  { k: 'copaci', e: '🌳🌳🌳', l: 'copacii', x: 312, y: 320, m: 44 },
];
const MARIMI = [
  { k: 'purcel', e: '🐷', l: 'purcelușul-măsură', x: 90, y: 250, m: 40 },
  { k: 'usa', e: '🚪', l: 'ușa', x: 210, y: 240, m: 56 },
  { k: 'casa', e: '🏠', l: 'casa', x: 350, y: 210, m: 110 },
  { k: 'copac', e: '🌳', l: 'copacul', x: 520, y: 190, m: 150 },
];
const IMBINARI = coloanaCuv([['m1', 'lipirea, cu lipici pentru copii'], ['m2', 'banda adezivă, pe dinăuntru'], ['m3', 'crestăturile, prinse una în alta'], ['m4', 'clapetele, îndoite și lipite']], 90, { m: 24 }, 72);
const CASA = coloanaCuv([['s1', '1. O cutie curată de carton'], ['s2', '2. Adultul decupează ușa și fereastra'], ['s3', '3. Lipim cărămizile de hârtie'], ['s4', '4. Lipim acoperișul îndoit']], 90, { m: 24 }, 72);
const CAPCANE = coloanaCuv([['g1', 'baza subțire, care se îndoaie'], ['g2', 'proporțiile uitate'], ['g3', 'prea mult lipici'], ['g4', 'cutii murdare sau tăioase']], 90, { m: 24, bg: '#fee2e2' }, 72);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi construim pe larg o machetă după povestea Cei trei purceluși. Aflăm cum o plănuim, cum prindem cartonul și cum lucrăm în siguranță.' },
  { c: 'B', poza: 'arata', t: 'Macheta este un model în mic al unui loc adevărat sau din poveste. Un desen îl vedem doar din față. Macheta o privim din toate părțile: din față, din lateral și de sus.', s: { obiecte: [{ k: 'desen', e: '🖼️', l: 'desenul: doar din față', x: 190, y: 150, m: 100 }, { k: 'macheta', e: '🏘️', l: 'macheta: din toate părțile', x: 434, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Din ce parte putem privi o machetă?', var: ['din toate părțile', 'doar din față', 'doar de sus'], corect: 'din toate părțile', bine: 'Corect! Macheta are volum, ca lucrurile adevărate. O putem înconjura și o privim din orice parte.', rau: 'Desenul îl vedem doar din față. Macheta o privim din toate părțile.' } },
  { c: 'B', poza: 'arata', t: 'Întâi, regulile atelierului. Tăiem cu foarfeca cu vârf rotund și o ducem cu vârful în jos. Folosim lipici pentru copii, fără miros puternic.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cuterul are o lamă foarte ascuțită. Îl folosește doar adultul, de exemplu ca să decupeze ușile și ferestrele. La fel și pistolul cu lipici fierbinte, care arde.', s: { obiecte: cu(REGULI, ['r3', 'r4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Trebuie decupată o fereastră în cutie, cu cuterul. Cine o face?', var: ['adultul', 'eu', 'colegul de bancă'], corect: 'adultul', bine: 'Corect! Cuterul e foarte ascuțit, așa că îl folosește doar adultul. Noi tăiem cu foarfeca cu vârf rotund.', rau: 'Cuterul are o lamă foarte ascuțită. Îl folosește doar adultul, iar noi folosim foarfeca cu vârf rotund.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'O machetă bună începe cu un plan. Recitim povestea și alegem ce punem pe ea: cele trei case, drumul, copacii, purcelușii și lupul.', s: { obiecte: rand([['paie', '🛖', 'casa de paie'], ['lemne', '🏠', 'casa de lemne'], ['caramida', '🏡', 'casa de cărămidă']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Apoi desenăm o schiță: baza machetei, văzută de sus. Pe ea arătăm locul fiecărei case, al drumului și al copacilor. Așa nu rămânem fără loc când construim.', s: { obiecte: SCHITA } },
  { c: 'B', q: { text: 'Ce desenăm înainte să construim macheta?', var: ['schița', 'afișul', 'un portret'], corect: 'schița', bine: 'Bravo! Schița este planul machetei. Ne arată unde stă fiecare lucru.', rau: 'Înainte să construim desenăm schița, adică planul machetei văzut de sus.' } },
  { c: 'B', poza: 'arata', t: 'Proporțiile înseamnă că lucrurile sunt mari sau mici unele față de altele, ca în realitate. Ca să le păstrăm, facem întâi un purceluș și măsurăm totul cu el.', s: { obiecte: cu(MARIMI, 'purcel', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ușa e puțin mai înaltă decât purcelușul. Casa are cam trei purceluși înălțime. Copacul e mai înalt decât casa, iar lupul e puțin mai mare decât un purceluș.', s: { obiecte: MARIMI } },
  { c: 'B', q: { text: 'Casa are cam trei purceluși înălțime. Copacul de lângă ea trebuie să fie...', var: ['mai înalt decât casa', 'cât un purceluș', 'mai mic decât ușa'], corect: 'mai înalt decât casa', bine: 'Corect! Și în realitate copacii sunt mai înalți decât casele.', rau: 'Păstrăm proporțiile ca în realitate: copacul este mai înalt decât casa.' } },
  { c: 'B', poza: 'arata', t: 'Acum îmbinările, adică felul în care prindem bucățile între ele. Prima este lipirea. Ținem bucățile apăsate câteva clipe și lăsăm lipiciul să se usuce.', s: { obiecte: cu(IMBINARI, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua este banda adezivă, pusă pe dinăuntru, unde nu se vede. A treia sunt crestăturile: facem câte o tăietură în două cartoane și le împingem una în alta. Ele stau în cruce, fără lipici.', s: { obiecte: cu(IMBINARI, ['m2', 'm3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acoperișul îl facem dintr-un dreptunghi de carton, îndoit în două. Pe margini lăsăm clapete, adică fâșii mici îndoite. Pe ele punem lipici și le lipim de pereți.', s: { obiecte: cu(IMBINARI, 'm4', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum prindem două cartoane în cruce, fără lipici?', var: ['cu crestături', 'cu apă', 'cu bandă udă'], corect: 'cu crestături', bine: 'Bravo! Tăieturile se prind una în alta, iar cartoanele stau singure în cruce.', rau: 'Facem câte o crestătură în fiecare carton și le împingem una în alta.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Construim împreună casa de cărămidă. Avem o cutie curată de ceai. Adultul decupează ușa și fereastra. Noi lipim pe pereți dreptunghiuri roșii de hârtie, cărămizile.', s: { obiecte: CASA } },
  { c: 'C', poza: 'gandeste', t: 'Am lipit cărămizile una exact sub alta, în coloane drepte.', s: { obiecte: [{ k: 'z1', e: '🧱🧱🧱🧱', x: 312, y: 110, m: 44 }, { k: 'z2', e: '🧱🧱🧱🧱', x: 312, y: 170, m: 44 }, { k: 'z3', e: '🧱🧱🧱🧱', x: 312, y: 230, m: 44 }] } },
  { c: 'B', poza: 'arata', t: 'Zidarii le așază altfel. Fiecare rând este mutat puțin, cu o jumătate de cărămidă. Așa zidul e mai puternic și arată adevărat. Mai încearcă un rând așa.', s: { obiecte: [{ k: 'z1', e: '🧱🧱🧱🧱', x: 312, y: 110, m: 44 }, { k: 'z2', e: '🧱🧱🧱🧱', x: 342, y: 170, m: 44, lumina: true }, { k: 'z3', e: '🧱🧱🧱🧱', x: 312, y: 230, m: 44 }] } },
  { c: 'C', poza: 'bucuros', t: 'Acum zidul meu arată ca unul adevărat! Și ușa e puțin mai mare decât purcelușul.' },
  { c: 'B', poza: 'arata', t: 'Personajele le desenăm pe carton și le decupăm cu foarfeca. Ca să stea în picioare, le lipim la spate un suport: o fâșie de carton îndoită ca litera L. Sau le înfigem într-o bilă de plastilină.', s: { obiecte: rand([['p1', '🐷', 'purceluș'], ['lup', '🐺', 'lupul'], ['p2', '🐷', 'purceluș']], 150, { m: 80 }) } },
  { c: 'B', q: { text: 'Purcelușul de carton cade mereu. Ce îi facem?', var: ['un suport', 'o pălărie', 'mai multă culoare'], corect: 'un suport', bine: 'Corect! Suportul îndoit sau bila de plastilină îl țin în picioare.', rau: 'Îi lipim la spate un suport de carton îndoit sau îl înfigem într-o bilă de plastilină.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: baza din carton subțire. Se îndoaie, iar casele se clatină. Alegem un carton gros, de exemplu capacul unei cutii mari.', s: { obiecte: cu(CAPCANE, 'g1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: proporțiile uitate. Dacă purcelușul e mai mare decât casa, povestea nu mai pare adevărată. Măsurăm mereu cu purcelușul-măsură.', s: { obiecte: cu(CAPCANE, 'g2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia: prea mult lipici. Cartonul se udă, se înmoaie, iar pereții se strâmbă. A patra: cutii murdare sau cu margini tăioase. Folosim doar cutii curate de carton, nu conserve și nu sticlă.', s: { obiecte: cu(CAPCANE, ['g3', 'g4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pereții casei s-au înmuiat și s-au strâmbat. De ce?', var: ['prea mult lipici', 'carton prea gros', 'culori prea vii'], corect: 'prea mult lipici', bine: 'Bravo! Lipiciul mult udă cartonul și îl înmoaie. Punem puțin și lăsăm să se usuce.', rau: 'Cartonul se înmoaie de la prea mult lipici. Punem puțin și ținem bucățile apăsate câteva clipe.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Macheta se face ușor în echipă. Împărțim sarcinile: un copil face baza, altul casele, altul personajele. La final le așezăm împreună, după schiță.', s: { obiecte: rand([['baza', '🟩', 'baza'], ['case', '🏠', 'casele'], ['pers', '🐷', 'personajele']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Pe baza pictată adăugăm detalii din materiale refolosite: copaci din tuburi de hârtie, un gard din bețe de înghețată, o fântână dintr-un capac. Lângă machetă punem o etichetă cu titlul poveștii.', s: { obiecte: rand([['tub', '🌳', 'copaci din tuburi'], ['gard', '🪵', 'gard din bețe'], ['fantana', '🪣', 'fântână din capac']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Acum jucăm povestea pe machetă: lupul suflă, dar casa de cărămidă rămâne în picioare!' },
  { c: 'B', poza: 'bucuros', t: 'La sfârșit punem capacul pe lipici, strângem resturile și păstrăm ce se mai poate refolosi. Apoi ne spălăm pe mâini.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre machetă.', s: { obiecte: [], card: { titlu: '⭐ Macheta după poveste', randuri: ['Macheta: o lume în mic', 'Fac întâi schița, apoi construiesc', 'Măsor cu purcelușul: păstrez proporțiile', 'Îmbin prin lipire, bandă și crestături', 'Foarfecă cu vârf rotund; cuterul doar la adult'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Facem întâi schița, păstrăm proporțiile și îmbinăm prin lipire, bandă sau crestături. Cuterul îl folosește doar adultul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('🏘️ O machetă o putem privi...', 'Din ce parte putem privi o machetă?', 'din toate părțile', ['doar din față', 'doar de sus'], 'Desenul îl vedem doar din față. Macheta o privim din toate părțile.'),
    b('Cuterul îl folosește...', null, 'doar adultul', ['orice copil', 'colegul de bancă'], 'Cuterul are o lamă foarte ascuțită. Îl folosește doar adultul.'),
    b('✂️ Foarfeca noastră are vârful...', 'Ce vârf are foarfeca noastră?', 'rotund', ['ascuțit', 'tăios'], 'Copiii taie cu foarfeca cu vârf rotund și o duc cu vârful în jos.'),
    // mediu
    e('Planul machetei, desenat de sus înainte de lucru, este...', null, 'schița', ['afișul', 'portretul'], 'Schița arată locul fiecărei case, al drumului și al copacilor.'),
    e('Ca să prindem două cartoane în cruce, fără lipici, facem...', null, 'crestături', ['pete de culoare', 'găuri rotunde'], 'Facem câte o tăietură în fiecare carton și le împingem una în alta.'),
    e('Ca personajul de carton să stea în picioare, îi facem...', null, 'un suport', ['o umbrelă', 'un acoperiș'], 'Lipim la spate o fâșie îndoită sau îl înfigem într-o bilă de plastilină.'),
    // de gândire
    e('🐷 Purcelușul nu încape pe ușa casei. Am uitat de...', 'Purcelușul nu încape pe ușa casei. Ce am uitat?', 'proporții', ['culori', 'lipici'], 'Măsurăm cu purcelușul: ușa trebuie să fie puțin mai înaltă decât el.'),
    e('Baza machetei se îndoaie și casele se clatină. Alegem un carton mai...', null, 'gros', ['subțire', 'ud'], 'Baza o facem din carton gros, de exemplu capacul unei cutii mari.'),
  ];
}
