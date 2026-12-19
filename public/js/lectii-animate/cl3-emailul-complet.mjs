// Limba și literatura română, clasa a III-a: Emailul, pe larg – scrisoarea electronică față de scrisoarea pe hârtie;
// expeditorul și destinatarul; adresa de email (numele, semnul a rond, serviciul; legat, cu litere mici, fără
// diacritice); câmpurile De la, Către și Subiect (subiectul scurt și clar, văzut în lista Mesaje primite); corpul
// mesajului (adresare, conținut, încheiere, nume, pe rânduri separate); atașamentul; butonul Răspunde; capcane:
// o literă greșită în adresă, tonul nepotrivit (prieteni / adulți: Stimată doamnă…, Cu respect), majusculele și
// lipsa diacriticelor în mesaj, emailurile-capcană de la necunoscuți, datele personale; aplicăm: emailul către
// doamna învățătoare, cu proiectul atașat. Adresele de pe tablă sunt inventate (domeniul „exemplu.ro”). Profesor: Bipo.
import { FINAL, coloanaCuv, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-emailul-complet', baza: 'cl3-emailul', titlu: 'Emailul: o scrisoare pe calculator', icon: '📧', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-emailul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const camp = (k, eticheta, w, y) => [
  { k: `${k}e`, w: eticheta, box: true, bg: '#e0f2fe', m: 16, x: 75, y },
  { k, w, box: true, m: 16, x: 360, y },
];
const rd = (k, w, y, x = 312, extra = {}) => ({ k, w, box: true, m: 16, x, y, bg: '#f8fafc', ...extra });
const COMPARA = [
  { k: 'ch1', w: '✉️ Scrisoarea', m: 22, c: '#fde68a', x: 165, y: 45 },
  { k: 'ch2', w: '📧 Emailul', m: 22, c: '#fde68a', x: 460, y: 45 },
  ...[['plic cu adresa poștală', 'adresa de email'], ['timbru și poștaș', 'butonul Trimite'], ['ajunge în câteva zile', 'ajunge în câteva secunde'], ['nu are subiect', 'are Subiect']].flatMap(([a, b], i) => [
    { k: `ca${i}`, w: a, box: true, bg: '#fef3c7', m: 18, x: 165, y: 115 + i * 72 },
    { k: `cb${i}`, w: b, box: true, bg: '#e0f2fe', m: 18, x: 460, y: 115 + i * 72 },
  ]),
];
const ROLURI = rand([['ex', '👦', 'expeditorul: Ștefan'], ['ml', '📧', 'emailul'], ['de', '👧', 'destinatarul: Irina']], 170, { m: 90 });
const ADRESA = [
  { k: 'adr', w: 'stefan.ionescu@exemplu.ro', box: true, bg: '#f8fafc', m: 32, x: 312, y: 90 },
  { k: 'ap1', w: 'numele', box: true, bg: '#bfdbfe', m: 20, x: 140, y: 190 },
  { k: 'ap2', w: '@ a rond', box: true, bg: '#fde68a', m: 20, x: 330, y: 190 },
  { k: 'ap3', w: 'serviciul', box: true, bg: '#bbf7d0', m: 20, x: 500, y: 190 },
  { k: 'an', w: 'Ștefan → stefan: litere mici, fără diacritice, fără spații', box: true, bg: '#fef3c7', m: 17, x: 312, y: 300 },
];
const EMAIL = [
  ...camp('de', 'De la:', 'stefan.ionescu@exemplu.ro', 30),
  ...camp('cat', 'Către:', 'irina.ionescu@exemplu.ro', 72),
  ...camp('sub', 'Subiect:', 'Fotografii din excursie', 114),
  rd('m1', 'Dragă Irina,', 162, 130),
  rd('m2', 'Ieri am fost cu clasa la Peștera Urșilor.', 200),
  rd('m3', 'Ți-am atașat trei fotografii cu stalactite.', 238),
  rd('m4', 'Tu când vii la noi?', 276),
  rd('m5', 'Te pup, Ștefan', 318, 470),
  { k: 'atas', w: '📎 3 fotografii', box: true, bg: '#fde68a', m: 16, x: 110, y: 370 },
  { k: 'trim', w: 'Trimite ➤', box: true, bg: '#86efac', m: 20, x: 520, y: 370 },
];
const lum = (chei) => cu(EMAIL, chei, { lumina: true });
const INBOX = [
  { k: 'it', w: '📥 Mesaje primite', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([
    ['ib1', 'Bunica – Rețeta de cozonac'],
    ['ib2', 'Ștefan – Fotografii din excursie'],
    ['ib3', 'Vlad – Salut'],
    ['ib4', 'Sara – Ceva'],
  ], 110, { m: 20, bg: '#f8fafc' }, 70),
];
const RASPUNDE = [
  { k: 'it', w: '📥 Mesaje primite', m: 24, c: '#fde68a', x: 312, y: 40 },
  { k: 'ib2', w: 'Ștefan – Fotografii din excursie', box: true, bg: '#fde68a', m: 20, x: 312, y: 110 },
  { k: 'rb', w: '↩️ Răspunde', box: true, bg: '#86efac', m: 22, x: 312, y: 190 },
  ...camp('cat', 'Către:', 'stefan.ionescu@exemplu.ro', 270),
  ...camp('sub', 'Subiect:', 'Re: Fotografii din excursie', 320),
];
const BUNICA = (subiect, mesaj = false) => [
  { k: 'bc', e: '🍰', x: 312, y: 50, m: 50 },
  ...camp('cat', 'Către:', 'bunica.maria@exemplu.ro', 110),
  ...camp('sub', 'Subiect:', subiect, 155),
  ...(mesaj ? [
    rd('m1', 'Dragă bunico,', 210, 140, { bg: '#bbf7d0' }),
    rd('m2', 'Îți trimit rețeta de prăjitură desenată de mine.', 250, 312, { bg: '#bbf7d0' }),
    rd('m4', 'Te iubesc,', 300, 470),
    rd('m5', 'numele tău', 340, 470),
  ] : []),
];
const DOI = (k1, w1, k2, w2, m = 20) => [
  { k: k1, w: w1, box: true, tai: true, bg: '#fecaca', m, x: 312, y: 130 },
  { k: k2, w: w2, box: true, bg: '#bbf7d0', m, x: 312, y: 250 },
];
const TON = [
  { k: 'tt1', w: 'Prietenilor', m: 22, c: '#bfdbfe', x: 160, y: 50 },
  { k: 'tt2', w: 'Adulților', m: 22, c: '#bbf7d0', x: 464, y: 50 },
  ...coloanaCuv([['ta1', 'Salut, Irina!'], ['ta2', 'Te pup!']], 130, { m: 20, bg: '#e0f2fe' }, 110, 160),
  ...coloanaCuv([['tb1', 'Stimată doamnă învățătoare,'], ['tb2', 'Cu respect,']], 130, { m: 18, bg: '#dcfce7' }, 110, 464),
];
const CAPCANA = [
  { k: 'cz', e: '⚠️', x: 312, y: 50, m: 60 },
  ...camp('de', 'De la:', 'premii.gratis@exemplu.ro', 125),
  ...camp('sub', 'Subiect:', 'AI CÂȘTIGAT O TABLETĂ!!!', 175),
  rd('m1', 'Apasă aici și scrie parola ca s-o primești!', 240, 312, { bg: '#fecaca' }),
  { k: 'cv', w: 'Nu apăsăm. Arătăm emailul unui adult.', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 330 },
];
const PERSONALE = [
  { k: 'pt', w: '🔒 Nu scriem necunoscuților:', m: 24, c: '#fde68a', x: 312, y: 45 },
  ...coloanaCuv([['pp1', 'parola'], ['pp2', 'adresa de acasă'], ['pp3', 'numărul de telefon']], 120, { m: 22, bg: '#fecaca' }, 65),
  { k: 'pv', w: '👨‍👧 Scriem emailuri împreună cu un adult din familie.', box: true, bg: '#bbf7d0', m: 18, x: 312, y: 345 },
];
const PROIECT = [
  ...camp('cat', 'Către:', 'invatatoarea.3a@exemplu.ro', 30),
  ...camp('sub', 'Subiect:', 'Proiectul despre Peștera Urșilor', 72),
  rd('m1', 'Stimată doamnă învățătoare,', 122, 190),
  rd('m2', 'Vă trimit proiectul meu despre Peștera Urșilor.', 162),
  rd('m3', 'L-am făcut împreună cu tata, după excursie.', 200),
  rd('m4', 'Vă mulțumesc! Cu respect,', 245, 440),
  rd('m5', 'Ștefan Ionescu, clasa a III-a A', 285, 440),
  { k: 'atas', w: '📎 proiect-pestera.pdf', box: true, bg: '#fde68a', m: 16, x: 130, y: 350 },
  { k: 'trim', w: 'Trimite ➤', box: true, bg: '#86efac', m: 20, x: 520, y: 350 },
];
const lumP = (chei) => cu(PROIECT, chei, { lumina: true });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg emailul, adică scrisoarea electronică. Îl scriem pe calculator, pe tabletă sau pe telefon și ajunge în câteva secunde.', s: { obiecte: [{ k: 'ic', e: '💻✉️', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Seamănă cu o scrisoare pe hârtie?' },
  { c: 'B', poza: 'arata', t: 'Seamănă mult, dar are și diferențe. Scrisoarea are nevoie de plic, timbru și poștaș și ajunge în câteva zile. Emailul are nevoie de o adresă de email și de butonul Trimite. În plus, are un subiect.', s: { obiecte: COMPARA } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Doi termeni importanți. Expeditorul este cel care trimite emailul. Destinatarul este cel care îl primește. Azi Ștefan este expeditorul, iar verișoara lui, Irina, este destinatarul.', s: { obiecte: ROLURI } },
  { c: 'B', poza: 'arata', t: 'Adresa de email are trei părți, scrise legat: un nume, semnul a rond și serviciul de email. Atenție: adresa se scrie cu litere mici și fără diacritice. Ștefan devine stefan, fără virgulița de sub s.', s: { obiecte: ADRESA } },
  { c: 'B', q: { text: 'Ce greșeală are adresa de pe tablă?', rostit: null, var: ['are un spațiu', 'are litere mici', 'nu are greșeli'], corect: 'are un spațiu', bine: 'Bravo! Între ana și pop e un spațiu. Adresa se scrie legat, altfel emailul nu ajunge.', rau: 'Literele mici sunt corecte. Greșeala e spațiul dintre ana și pop: adresa se scrie legat.' }, s: { obiecte: [{ k: 'adr', w: 'ana pop@exemplu.ro', box: true, bg: '#fecaca', m: 32, x: 312, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Fereastra unui email nou are câteva căsuțe. De la arată adresa expeditorului și se completează singură. În Către scriem adresa destinatarului. În Subiect scriem, în câteva cuvinte, despre ce este mesajul.', s: { obiecte: lum(['dee', 'de', 'cate', 'cat', 'sube', 'sub']) } },
  { c: 'B', poza: 'arata', t: 'Subiectul este ca titlul unui text. Destinatarul îl vede în lista de mesaje primite, înainte să deschidă emailul. De aceea, subiectul e scurt și clar: Fotografii din excursie, nu Salut sau Ceva.', s: { obiecte: cu(INBOX, ['ib1', 'ib2'], { lumina: true, bg: '#bbf7d0' }).map((o) => (['ib3', 'ib4'].includes(o.k) ? { ...o, bg: '#fecaca' } : o)) } },
  { c: 'B', q: { text: 'Care subiect este cel mai clar pentru un email cu tema la matematică?', rostit: null, var: ['Tema la matematică', 'Salut!', 'Uite'], corect: 'Tema la matematică', bine: 'Corect! Doamna învățătoare știe despre ce e emailul fără să-l deschidă.', rau: 'Salut și Uite nu spun nimic despre mesaj. Subiectul clar este: Tema la matematică.' } },
  { c: 'B', poza: 'arata', t: 'Mesajul are părțile unei scrisori: formula de adresare, conținutul, formula de încheiere și numele. Le scriem pe rânduri separate, ca să se citească ușor.', s: { obiecte: lum(['m1', 'm2', 'm3', 'm4', 'm5']) } },
  { c: 'B', poza: 'arata', t: 'Atașamentul este un fișier prins de email: o fotografie, un desen, un proiect. Agrafa ne arată că emailul are atașament. Ștefan a atașat trei fotografii din peșteră.', s: { obiecte: lum(['m3', 'atas']) } },
  { c: 'B', q: { text: 'Ștefan a scris: Ți-am atașat trei fotografii. Ce verifică înainte să apese Trimite?', rostit: null, var: ['că sunt atașate', 'culoarea ecranului', 'ora exactă'], corect: 'că sunt atașate', bine: 'Bravo! Mulți uită să atașeze fișierul despre care scriu. Ne uităm după agrafă.', rau: 'Dacă scriem că atașăm ceva, verificăm că atașamentul chiar există: căutăm agrafa.' }, s: { obiecte: lum(['atas', 'trim']) } },
  { c: 'B', poza: 'arata', t: 'Irina găsește emailul în lista Mesaje primite. Ca să răspundă, apasă butonul Răspunde. Adresa lui Ștefan apare singură în căsuța Către, iar subiectul rămâne același.', s: { obiecte: RASPUNDE } },
  { c: 'B', q: { text: 'Irina vrea să-i scrie înapoi lui Ștefan. Ce buton apasă?', rostit: null, var: ['Răspunde', 'Șterge', 'Subiect'], corect: 'Răspunde', bine: 'Corect! Cu Răspunde nu mai trebuie să scrie adresa: se completează singură.', rau: 'Butonul Răspunde deschide un email nou, cu adresa lui Ștefan deja scrisă în Către.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum e rândul tău. Vrei să-i trimiți bunicii rețeta de prăjitură pe care ai desenat-o. Ce scrii în căsuța Subiect?', s: { obiecte: BUNICA('…') } },
  { c: 'C', poza: 'gandeste', t: 'Rețeta mea de prăjitură, pe care am desenat-o eu ieri după-amiază!' },
  { c: 'B', poza: 'arata', t: 'E clar, dar prea lung pentru un subiect. Păstrăm doar esențialul: Rețeta mea de prăjitură. Și cum începi mesajul pentru bunica?', s: { obiecte: BUNICA('Rețeta mea de prăjitură') } },
  { c: 'C', poza: 'gandeste', t: 'Dragă bunico, îți trimit rețeta de prăjitură desenată de mine.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Adresarea stă pe un rând, cu virgulă, iar conținutul pe rândul următor. La final scrii o încheiere caldă, Te iubesc, și numele tău. Bunica va ști sigur de la cine e!', s: { obiecte: BUNICA('Rețeta mea de prăjitură', true) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: o literă greșită în adresă. Dacă scriem ionesco în loc de ionescu, emailul nu ajunge sau ajunge la altcineva. Verificăm adresa literă cu literă.', s: { obiecte: DOI('w1', 'irina.ionesco@exemplu.ro', 'w2', 'irina.ionescu@exemplu.ro', 26) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: tonul nepotrivit. Prietenilor le scriem simplu: Salut, Irina! Te pup! Adulților le scriem cu forma de politețe: Stimată doamnă învățătoare, iar la final: Cu respect.', s: { obiecte: TON } },
  { c: 'B', q: { text: 'Cum încheiem un email către doamna învățătoare?', rostit: null, var: ['Cu respect,', 'Te pup!', 'Pa, pa!'], corect: 'Cu respect,', bine: 'Bravo! Cu respect este o încheiere potrivită pentru un adult. Sub ea scriem numele.', rau: 'Te pup și Pa, pa sunt pentru prieteni. Doamnei învățătoare îi scriem: Cu respect.' }, s: { obiecte: cu(TON, 'tb2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mesajul scris numai cu majuscule, fără diacritice și fără punctuație. Pe internet, majusculele par strigate. În mesaj scriem corect, ca într-o scrisoare, cu diacritice și cu semne de punctuație.', s: { obiecte: DOI('w1', 'VINO MAINE LA MINE LA FILM', 'w2', 'Vino mâine la mine, să vedem un film!', 22) } },
  { c: 'B', q: { text: 'Unde nu scriem cu diacritice?', rostit: null, var: ['în adresa de email', 'în mesaj', 'în subiect'], corect: 'în adresa de email', bine: 'Corect! Doar adresa se scrie fără diacritice. Mesajul și subiectul le scriem corect, cu ș, ț, ă, â și î.', rau: 'Mesajul și subiectul se scriu cu diacritice. Doar adresa de email se scrie fără ele.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană, cea mai importantă: emailurile-capcană. Un necunoscut scrie: Ai câștigat o tabletă! Apasă aici! Nu apăsăm pe nimic, nu deschidem atașamentul și arătăm emailul unui adult din familie.', s: { obiecte: CAPCANA } },
  { c: 'B', poza: 'arata', t: 'Nu scriem niciodată parola, adresa de acasă sau numărul de telefon unor persoane pe care nu le cunoaștem. Și scriem emailuri doar împreună cu un adult din familie.', s: { obiecte: PERSONALE } },
  { c: 'B', q: { text: 'Un email de la un necunoscut îți cere parola ca să-ți dea un premiu. Ce faci?', rostit: null, var: ['îl arăt unui adult', 'scriu parola', 'apăs pe link'], corect: 'îl arăt unui adult', bine: 'Bravo! Nimeni nu are nevoie de parola ta ca să-ți dea un premiu. Un adult te ajută să ștergi emailul.', rau: 'Parola nu o dăm nimănui. Emailul ciudat îl arătăm unui adult din familie.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un email adevărat, către doamna învățătoare. Ștefan îi trimite proiectul despre Peștera Urșilor. Urmărește cu mine fiecare parte.', s: { obiecte: lumP(['cate', 'cat', 'sube', 'sub']) } },
  { c: 'B', poza: 'arata', t: 'Ștefan folosește forma de politețe: Stimată doamnă învățătoare, Vă trimit, Vă mulțumesc. Semnează cu numele întreg și cu clasa. Înainte de Trimite, recitește mesajul și verifică atașamentul.', s: { obiecte: lumP(['m1', 'm2', 'm3', 'm4', 'm5', 'atas']) } },
  { c: 'B', q: { text: 'De ce scrie Ștefan și clasa lângă numele lui?', rostit: null, var: ['doamna are mulți elevi', 'ca să fie mai lung', 'din greșeală'], corect: 'doamna are mulți elevi', bine: 'Corect! Doamna primește multe emailuri. Cu numele întreg și clasa, știe imediat al cui e proiectul.', rau: 'Doamna învățătoare primește emailuri de la mulți elevi. Numele întreg și clasa o ajută să știe al cui e proiectul.' }, s: { obiecte: lumP('m5') } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare îi scriu bunicului, cu tata lângă mine. Verific adresa, scriu un subiect clar și recitesc înainte de Trimite!' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem un email.', s: { obiecte: [], card: { titlu: '⭐ Emailul', randuri: ['Expeditorul trimite emailul, destinatarul îl primește.', 'Adresa are un nume, semnul a rond și serviciul; se scrie legat, cu litere mici, fără diacritice.', 'Completăm Către și Subiect; mesajul are adresare, conținut, încheiere și nume.', 'Ton potrivit: simplu pentru prieteni, cu forma de politețe pentru adulți.', 'Recitim și verificăm atașamentul; emailurile ciudate le arătăm unui adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Emailul are Către, Subiect, mesajul și, uneori, un atașament. Îl scriem cu un adult din familie.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește cel care primește emailul?', null, 'destinatarul', ['expeditorul', 'poștașul'], 'Expeditorul trimite, destinatarul primește.'),
    b('În ce căsuță scriem despre ce este mesajul?', null, 'Subiect', ['Către', 'De la']),
    b('Ce ne arată agrafa de lângă un email?', null, 'are atașament', ['e important', 'e șters']),
    // mediu
    e('Ce buton apeși ca să-i scrii înapoi cuiva?', null, 'Răspunde', ['Șterge', 'Subiect'], 'Cu Răspunde, adresa se completează singură.'),
    e('Cum se scrie adresa de email?', null, 'fără diacritice', ['cu diacritice', 'cu spații'], 'Adresa se scrie legat, cu litere mici și fără diacritice.'),
    e('Cum îi scrii directoarei școlii la început?', null, 'Stimată doamnă directoare,', ['Salut!', 'Hei, ce faci?'], 'Adulților le scriem cu forma de politețe.'),
    // de gândire
    e('Ai scris: Vă trimit desenul meu. Ce verifici înainte de Trimite?', null, 'atașamentul', ['culoarea literelor', 'ora'], 'Dacă scriem că trimitem ceva, verificăm agrafa.'),
    e('Un necunoscut îți scrie: Ai câștigat un premiu, apasă aici! Ce faci?', null, 'îl arăt unui adult', ['apăs repede', 'îi răspund'], 'Nu apăsăm pe nimic din emailurile necunoscuților.'),
  ];
}
