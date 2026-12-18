// Limba și literatura română, clasa a III-a: Emailul – scrisoarea electronică: adresa de email (numele, semnul
// a rond, serviciul; fără spații), câmpurile Către și Subiect, mesajul (adresare, conținut, încheiere, nume),
// atașamentul și butonul Trimite; nu scriem totul cu majuscule; siguranța: scriem cu un adult din familie,
// doar persoanelor cunoscute, parola e secretă, emailurile de la necunoscuți le arătăm unui adult.
// Adresa de pe tablă e inventată (domeniul „exemplu.ro”). Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-emailul', titlu: 'Emailul: o scrisoare pe calculator', icon: '📧', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-emailul'] };
export const CAPITOLE = ['Pornim', 'Adresa de email', 'Scriem mesajul', 'În siguranță', 'Regula'];

const camp = (k, eticheta, w, y) => [
  { k: `${k}e`, w: eticheta, box: true, bg: '#e0f2fe', m: 16, x: 80, y },
  { k, w, box: true, m: 17, x: 360, y },
];
const rd = (k, w, y, x = 312) => ({ k, w, box: true, m: 16, x, y, bg: '#f8fafc' });
const EMAIL = [
  ...camp('cat', 'Către:', 'bunicul.ion@exemplu.ro', 35),
  ...camp('sub', 'Subiect:', 'Desenul meu de la concurs', 85),
  rd('m1', 'Dragă bunicule,', 140, 150),
  rd('m2', 'Îți trimit desenul cu care am luat premiul al doilea.', 180),
  rd('m3', 'L-am pictat cu acuarele, ca tine!', 220),
  rd('m4', 'Te îmbrățișez,', 265, 450),
  rd('m5', 'Sofia', 300, 450),
  { k: 'atas', w: '📎 desen.jpg', box: true, bg: '#fde68a', m: 16, x: 110, y: 360 },
  { k: 'trim', w: 'Trimite ➤', box: true, bg: '#86efac', m: 20, x: 520, y: 360 },
];
const lum = (chei) => cu(EMAIL, chei, { lumina: true });
const ADRESA = [
  { k: 'adr', w: 'bunicul.ion@exemplu.ro', box: true, bg: '#f8fafc', m: 34, x: 312, y: 120 },
  { k: 'p1', w: 'numele', box: true, bg: '#bfdbfe', m: 20, x: 150, y: 230 },
  { k: 'p2', w: '@ a rond', box: true, bg: '#fde68a', m: 20, x: 312, y: 230 },
  { k: 'p3', w: 'serviciul de email', box: true, bg: '#bbf7d0', m: 20, x: 480, y: 230 },
];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. O scrisoare pe hârtie ajunge în câteva zile. Un email ajunge în câteva secunde, oriunde în lume. Azi învățăm să scriem un email.', s: { obiecte: [{ k: 'ic', e: '💻✉️', x: 312, y: 170, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Email? Adică o scrisoare pe calculator?' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Exact: o scrisoare electronică, trimisă de pe calculator, tabletă sau telefon. Ca s-o trimitem, avem nevoie de adresa de email a celui care o primește.' },
  { c: 'B', poza: 'arata', t: 'O adresă de email are trei părți. Întâi un nume. Apoi semnul a rond, care arată ca un a încolăcit. La sfârșit, numele serviciului de email. Adresa se scrie legat, fără spații.', s: { obiecte: ADRESA } },
  { c: 'B', q: { text: 'Cum se scrie o adresă de email?', rostit: null, var: ['legat, fără spații', 'cu spații între cuvinte', 'cu litere de tipar mari'], corect: 'legat, fără spații', bine: 'Bravo! Dacă greșim un singur semn, emailul nu ajunge.', rau: 'Adresa de email se scrie legat, fără spații, exact cum ne-a fost dată.' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Uite emailul Sofiei pentru bunicul ei. În căsuța Către, scriem adresa destinatarului.', s: { obiecte: lum(['cate', 'cat']) } },
  { c: 'B', poza: 'arata', t: 'În căsuța Subiect scriem, în câteva cuvinte, despre ce este mesajul. Bunicul vede subiectul înainte să deschidă emailul.', s: { obiecte: lum(['sube', 'sub']) } },
  { c: 'B', q: { text: 'Îi trimiți doamnei învățătoare proiectul despre animale. Ce subiect alegi?', rostit: null, var: ['Proiectul despre animale', 'Salut', 'Ceva pentru tine'], corect: 'Proiectul despre animale', bine: 'Corect! Subiectul spune clar despre ce este emailul.', rau: 'Subiectul bun spune clar despre ce e vorba: Proiectul despre animale.' } },
  { c: 'B', poza: 'arata', t: 'Mesajul are aceleași părți ca o scrisoare: formula de adresare, conținutul, încheierea și numele. Dacă scriem unui adult pe care îl respectăm, folosim forma de politețe.', s: { obiecte: lum(['m1', 'm2', 'm3', 'm4', 'm5']) } },
  { c: 'B', poza: 'arata', t: 'Putem trimite și un atașament: un fișier prins de email, de exemplu fotografia unui desen. Apoi apăsăm Trimite, și gata!', s: { obiecte: lum(['atas', 'trim']) } },
  { c: 'B', q: { text: 'Cum se numește fișierul trimis împreună cu emailul?', rostit: null, var: ['atașament', 'subiect', 'timbru'], corect: 'atașament', bine: 'Bravo! Sofia a atașat fotografia desenului ei.', rau: 'Fișierul prins de email, ca fotografia desenului, se numește atașament.' }, s: { obiecte: EMAIL } },
  { c: 'B', poza: 'arata', t: 'Încă ceva: nu scriem tot mesajul cu majuscule. Pe internet, un text scris numai cu litere mari pare strigat.', s: { obiecte: [{ k: 'mj1', w: 'VINO MÂINE LA MINE!', box: true, bg: '#fecaca', m: 26, x: 312, y: 120, tai: true }, { k: 'mj2', w: 'Vino mâine la mine!', box: true, bg: '#bbf7d0', m: 26, x: 312, y: 240 }] } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și acum, siguranța. Scriem emailuri doar împreună cu un adult din familie și doar unor persoane pe care le cunoaștem.', s: { obiecte: [{ k: 'lac', e: '🔒', x: 312, y: 170, m: 130 }] } },
  { c: 'B', poza: 'arata', t: 'Parola emailului e secretă, ca o cheie: nu o spunem colegilor sau prietenilor. Dacă primim un email de la cineva necunoscut, nu îl deschidem și nu apăsăm pe nimic din el, ci îl arătăm unui adult.' },
  { c: 'B', q: { text: 'Primești un email de la un necunoscut, cu un link. Ce faci?', rostit: null, var: ['îl arăt unui adult', 'apăs pe link', 'răspund imediat'], corect: 'îl arăt unui adult', bine: 'Corect! Un adult din familie verifică dacă emailul e sigur.', rau: 'Nu apăsăm pe linkuri de la necunoscuți. Arătăm emailul unui adult din familie.' } },
  { c: 'B', q: { text: 'Ce faci cu parola emailului tău?', rostit: null, var: ['o păstrez secretă', 'o spun colegilor', 'o scriu pe tablă'], corect: 'o păstrez secretă', bine: 'Bravo! Parola o știi doar tu și părinții tăi.', rau: 'Parola e ca o cheie: o păstrăm secretă, o știu doar părinții.' } },
  { c: 'C', poza: 'bucuros', t: 'O să-i scriu un email verișoarei mele, cu mama lângă mine!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Verifică adresa, scrie un subiect clar, salută frumos, recitește mesajul și abia apoi apasă Trimite.' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum scriem un email.', s: { obiecte: [], card: { titlu: '⭐ Emailul', randuri: ['Adresa are un nume, semnul a rond și serviciul de email.', 'Completăm Către și Subiect, apoi scriem mesajul.', 'Mesajul: adresare, conținut, încheiere, nume.', 'Parola e secretă; emailurile de la necunoscuți le arătăm unui adult.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Emailul are Către, Subiect, mesajul și, uneori, un atașament.' });
  return [
    e('În ce căsuță scriem adresa celui care primește?', null, 'Către', ['Subiect', 'Atașament']),
    e('Ce scriem în căsuța Subiect?', null, 'despre ce e mesajul', ['parola', 'adresa noastră']),
    e('Ce semn are orice adresă de email?', null, 'a rond', ['semnul întrebării', 'linia de dialog']),
    e('Ce înseamnă un mesaj scris numai cu majuscule?', null, 'pare strigat', ['e mai politicos', 'e mai scurt']),
    e('Cui spui parola emailului?', null, 'doar părinților', ['colegilor', 'oricui o cere']),
    e('Cum îi scrii unui adult pe care îl respecți?', null, 'cu forma de politețe', ['numai cu majuscule', 'fără salut']),
  ];
}
