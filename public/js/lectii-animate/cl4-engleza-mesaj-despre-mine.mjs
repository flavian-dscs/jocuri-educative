// Limba modernă 1 (engleză), clasa a IV-a: un mesaj despre mine pentru un prieten nou – părțile mesajului: salutul
// (Hi, Sam!), numele și vârsta (My name is Dan. I’m ten.), cum arăt (I’ve got brown eyes and short hair.), ce îmi place
// (I love pizza and football.), întrebarea pentru prieten (What about you?) și încheierea (Write soon! Bye, Dan);
// siguranța: fără adresă, școală, telefon sau fotografii; mesajele se trimit doar cu învățătoarea sau cu părinții.
// Persoanele sunt inventate. Profesor: Feni.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-engleza-mesaj-despre-mine', titlu: 'All about me: un mesaj pentru un prieten nou', icon: '✉️', clasa: 4, materie: 'engleza', mascota: 'feni', limba: 'en', catalog: null, joc: '/games/quiz-arena/', programa: ['4-limba-moderna-mesaj-despre-mine'] };
// cuvintele străine din replici: se rostesc cu pronunția limbii (scripts/voci-lectie.mjs)
export const STRAINE = ['Hi, Sam! My name is Mihai. I’m nine. I love apples and drawing. What about you? Write soon!', 'I’ve got blue eyes and long hair. I love apples and drawing', 'My name is Dan. I’m ten. I’m from Romania', 'What about you? Write soon! Bye, Dan', 'I’ve got brown eyes and short hair', 'I’ve got brown eyes. I love pizza', 'I play football with my friends', 'I love pizza and football', 'I’ve got blue eyes', 'I’ve got long hair', 'My name is Romania', 'pizza and football', 'I love blue eyes', 'I love long hair', 'I’m from Romania', 'I’ve got Romania', 'What about you?', 'My name is Dan', 'My name is ten', 'I’m blue eyes', 'I’m long hair', 'All about me', 'I’ve got ten', 'Write soon!', 'Write soon', 'Bye, Sam!', 'Very good', 'Well done', 'Bye, Dan', 'Hi, Sam!', 'I’m tall', 'I’ve got', 'I’m ten', 'I love', 'Hello', 'Bye', 'I’m', 'Yes'];
export const CAPITOLE = ['Pornim', 'Cine sunt', 'Cum sunt', 'Încheiem', 'Regula'];

const ob = (k, e, l, x, y = 150, m = 90, alt = {}) => ({ k, e, ...(l ? { l } : {}), x, y, m, ...alt });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Hello, {nume}! Eu sunt Feni. Clasa ta are un proiect: copiii scriu mesaje în engleză unor elevi dintr-o școală din altă țară. Azi învățăm să scriem un mesaj despre noi.', s: { obiecte: [ob('scrisoare', '✉️', '', 220, 150, 120), ob('glob', '🌍', '', 420, 150, 100)], creta: [] } },
  { c: 'C', poza: 'bucuros', t: 'Prietenul meu nou se numește Sam și locuiește în Anglia! Ce să-i scriu?' },

  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu salutul și numele prietenului: Hi, Sam! Apoi ne prezentăm: My name is Dan. Spunem vârsta: I’m ten. Și țara: I’m from Romania.', s: { obiecte: [ob('dan', '👦', 'Dan', 560, 50, 50)], creta: ['Hi, Sam!', 'My name is Dan.', 'I’m ten.', 'I’m from Romania.'], cretaY: 70 } },
  { c: 'B', q: { text: 'Cum începe mesajul lui Dan?', var: ['Hi, Sam!', 'Bye, Sam!', 'Write soon!'], corect: 'Hi, Sam!', bine: 'Very good! Un mesaj începe cu salutul: Hi, Sam!', rau: 'La început salutăm: Hi, Sam! Bye și Write soon sunt pentru final.' } },
  { c: 'B', q: { text: 'Dan are zece ani. Ce scrie?', var: ['I’m ten.', 'I’ve got ten.', 'My name is ten.'], corect: 'I’m ten.', bine: 'Well done! Vârsta o spunem cu I’m: I’m ten.', rau: 'Pentru vârstă spunem I’m ten, adică am zece ani.' } },

  { cap: 2, c: 'B', poza: 'arata', t: 'Apoi spunem cum arătăm: I’ve got brown eyes and short hair. Am ochi căprui și păr scurt. I’m tall. Sunt înalt.', s: { obiecte: [ob('ochi', '👀', 'brown eyes', 200, 150, 90), ob('par', '💇‍♂️', 'short hair', 424, 150, 90)], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Spunem și ce ne place: I love pizza and football. Îmi plac pizza și fotbalul. Și ce facem în timpul liber: I play football with my friends.', s: { obiecte: [ob('pizza', '🍕', 'pizza', 200, 150, 90), ob('minge', '⚽', 'football', 424, 150, 90)] } },
  { c: 'B', q: { text: 'Cum scrii: am ochi albaștri?', rostit: 'Cum scrii în engleză: am ochi albaștri?', var: ['I’ve got blue eyes.', 'I’m blue eyes.', 'I love blue eyes.'], corect: 'I’ve got blue eyes.', bine: 'Yes! Ce avem spunem cu I’ve got: I’ve got blue eyes.', rau: 'Pentru ce avem, ochi sau păr, spunem I’ve got: I’ve got blue eyes.' } },

  { c: 'B', q: { text: 'Dan scrie: I love pizza and football. Ce îi place?', rostit: 'Dan scrie: I love pizza and football. Ce îi place?', var: ['pizza și fotbalul', 'pizza și înotul', 'merele și desenul'], corect: 'pizza și fotbalul', bine: 'Very good! I love înseamnă: îmi place foarte mult.', rau: 'pizza and football: pizza și fotbalul. I love înseamnă îmi place foarte mult.' } },
  { c: 'C', poza: 'bucuros', t: 'Eu aș scrie: I’ve got blue eyes and long hair. I love apples and drawing.' },
  { cap: 3, c: 'B', poza: 'arata', t: 'La final, îl întrebăm și pe prieten: What about you? Adică: și tu? Apoi încheiem: Write soon! Scrie-mi curând! Și semnăm: Bye, Dan.', s: { obiecte: [], creta: ['What about you?', 'Write soon!', 'Bye, Dan'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Uite tot mesajul lui Dan, de la început până la sfârșit.', s: { obiecte: [], creta: ['Hi, Sam! My name is Dan. I’m ten.', 'I’m from Romania. I’ve got brown eyes', 'and short hair. I love pizza and football.', 'What about you? Write soon!', 'Bye, Dan'], cretaY: 50 } },
  { c: 'B', poza: 'gandeste', t: 'Atenție! Într-un mesaj pentru un prieten nou nu scriem adresa, numele școlii, numărul de telefon și nu trimitem poze. Mesajele le trimitem doar cu învățătoarea sau cu părinții.', s: { obiecte: [ob('lacat', '🔒', '', 200, 140, 110), ob('prof', '👩‍🏫', 'cu învățătoarea', 424, 140, 100)], creta: [] } },
  { c: 'B', q: { text: 'Ce NU scrii în mesajul pentru un prieten nou?', var: ['adresa și numărul de telefon', 'ce mâncare îți place', 'câți ani ai'], corect: 'adresa și numărul de telefon', bine: 'Foarte bine! Adresa și telefonul rămân secrete.', rau: 'Poți spune ce îți place și câți ani ai. Adresa și telefonul nu le scrii.' } },
  { c: 'B', q: { text: 'Ce scrii la final, ca să-ți răspundă prietenul?', var: ['Write soon!', 'Hi, Sam!', 'I’m ten.'], corect: 'Write soon!', bine: 'Well done! Write soon! înseamnă: scrie-mi curând!', rau: 'La final îl rugăm să ne scrie: Write soon!' } },
  { c: 'C', poza: 'bucuros', t: 'Hi, Sam! My name is Mihai. I’m nine. I love apples and drawing. What about you? Write soon!' },

  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte părțile unui mesaj despre tine.', s: { obiecte: [], creta: [], card: { titlu: '⭐ All about me', randuri: ['Salutul: Hi, Sam!', 'Cine sunt: My name is Dan. I’m ten. I’m from Romania.', 'Cum sunt și ce îmi place: I’ve got brown eyes. I love pizza.', 'Finalul: What about you? Write soon! Bye, Dan', 'Fără adresă, școală, telefon sau poze.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Mesajul: salutul (Hi, Sam!), numele și vârsta (My name is Dan. I’m ten.), cum arăți (I’ve got brown eyes.), ce îți place (I love pizza.), întrebarea (What about you?) și finalul (Write soon! Bye). Fără adresă și telefon.' });
  return [
    e('Write soon! înseamnă...', 'Ce înseamnă Write soon!?', 'Scrie-mi curând!', ['Scrie frumos!', 'Pe curând, la școală!']),
    e('What about you? înseamnă...', 'Ce înseamnă What about you??', 'Și tu?', ['Cine ești?', 'Unde locuiești?']),
    e('Am păr lung:', 'Cum scrii: am păr lung?', 'I’ve got long hair.', ['I’m long hair.', 'I love long hair.']),
    e('Cu ce începe un mesaj?', null, 'cu salutul', ['cu semnătura', 'cu întrebarea pentru prieten']),
    e('Sunt din România:', 'Cum scrii: sunt din România?', 'I’m from Romania.', ['I’ve got Romania.', 'My name is Romania.']),
    e('Ce poți scrie unui prieten nou?', null, 'ce mâncare îți place', ['adresa ta', 'numărul tău de telefon']),
  ];
}
