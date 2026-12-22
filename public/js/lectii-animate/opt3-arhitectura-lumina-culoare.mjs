// Opțional „De-a arhitectura”, clasa a III-a: Lumina, umbra și culoarea clădirilor – lumina naturală și ferestrele, umbrele
// pe fațadă (balcoane, streașină, cum se schimbă în timpul zilei; observare și desen), culorile și materialele clădirilor. Profesor: Penso.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'opt3-arhitectura-lumina-culoare', titlu: 'Lumina, umbra și culoarea clădirilor', icon: '🌗', clasa: 3, materie: 'de-a-arhitectura', mascota: 'penso', catalog: null, joc: '/games/quiz-arena/', programa: ['3-de-a-arhitectura-lumina-umbra-culoarea'] };
export const CAPITOLE = ['Pornim', 'Lumina și umbra', 'Umbrele pe fațadă', 'Culorile clădirilor', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const ZIUA = [
  { k: 'dim', e: '🌅', l: 'dimineața', x: 110, y: 110, m: 80 }, et('d2', 'umbră lungă', 110, 210, '#bfdbfe', 20),
  { k: 'amz', e: '☀️', l: 'la amiază', x: 312, y: 110, m: 80 }, et('a2', 'umbră scurtă', 312, 210, '#fde68a', 20),
  { k: 'sea', e: '🌇', l: 'seara', x: 514, y: 110, m: 80 }, et('s2', 'umbră lungă', 514, 210, '#bfdbfe', 20),
];
const FATADA = [{ k: 'cl', e: '🏢', x: 220, y: 160, m: 180 }, et('f1', 'balconul face umbră', 470, 110, '#e2e8f0', 22), et('f2', 'streașina face umbră', 470, 200, '#e2e8f0', 22)];
const CULORI = [et('desc', 'culori deschise', 170, 80, '#ffffff', 26), { k: 'alb', w: '🏠', box: true, bg: '#ffffff', l: 'mai răcoroasă', x: 170, y: 200, m: 90 }, et('inch', 'culori închise', 454, 80, '#475569', 26), { k: 'neg', w: '🏠', box: true, bg: '#1f2937', l: 'se încălzește', x: 454, y: 200, m: 90 }];
const MATERIALE = [{ k: 'car', e: '🧱', l: 'cărămidă roșiatică', x: 110, y: 150, m: 80 }, { k: 'pi', e: '🪨', l: 'piatră gri', x: 260, y: 150, m: 80 }, { k: 'le', e: '🪵', l: 'lemn maro', x: 400, y: 150, m: 80 }, { k: 'var', e: '⬜', l: 'var alb', x: 530, y: 150, m: 70 }];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Ca pictor, iubesc lumina și culorile. Azi aflăm cum se joacă lumina, umbra și culoarea pe clădiri.' },
  { c: 'C', poza: 'gandeste', t: 'Clădirile au și ele umbre, ca oamenii?' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Orice lucru care stă în calea luminii are o umbră. Iar arhitecții se gândesc la lumină și la umbră când desenează clădirile.' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Lumina Soarelui intră în case prin ferestre. O cameră luminoasă e mai veselă și mai sănătoasă. De aceea, arhitectul așază ferestrele cu grijă.', s: { obiecte: [{ k: 'soare', e: '☀️', x: 140, y: 110, m: 100 }, { k: 'fer', e: '🪟', x: 340, y: 170, m: 130 }, { k: 'cam', e: '🛋️', x: 500, y: 250, m: 80 }] } },
  { c: 'B', poza: 'arata', t: 'În țara noastră, camerele cu ferestre spre sud primesc cel mai mult soare. Cele spre nord sunt mai răcoroase și au o lumină mai blândă.', s: { obiecte: [et('sud', 'spre sud: mult soare', 312, 120, '#fde68a', 28), et('nord', 'spre nord: lumină blândă', 312, 230, '#bfdbfe', 28)] } },
  { c: 'C', poza: 'gandeste', t: 'Și seara, când nu mai e soare?' },
  { c: 'B', poza: 'arata', t: 'Atunci aprindem luminile din case și felinarele de pe stradă. Seara, ferestrele luminate schimbă cu totul înfățișarea unei clădiri.', s: { obiecte: [{ k: 'luna', e: '🌙', x: 130, y: 100, m: 80 }, { k: 'cl', e: '🏘️', x: 330, y: 180, m: 160 }, { k: 'fel', e: '💡', l: 'felinar', x: 520, y: 200, m: 70 }] } },
  { c: 'B', poza: 'arata', t: 'Umbrele se schimbă în timpul zilei. Dimineața și seara, când Soarele e jos, umbrele sunt lungi. La amiază, când Soarele e sus, umbrele sunt cele mai scurte.', s: { obiecte: ZIUA } },
  { c: 'B', q: { text: 'Când sunt umbrele cele mai scurte?', var: ['la amiază', 'dimineața', 'seara'], corect: 'la amiază', bine: 'Corect! La amiază, Soarele e cel mai sus pe cer, iar umbrele sunt scurte.', rau: 'Dimineața și seara, Soarele e jos și umbrele sunt lungi. Cele mai scurte sunt la amiază.' }, s: { obiecte: ZIUA } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Pe fațada unei clădiri, balcoanele, streașina acoperișului și ornamentele fac umbre. Umbrele scot în evidență formele. Fără ele, fațada ar părea plată, ca o foaie.', s: { obiecte: FATADA } },
  { c: 'B', poza: 'arata', t: 'Streașina este partea acoperișului care iese în afara zidului. Vara, când Soarele e sus, ea face umbră și ține casa răcoroasă. Iarna, Soarele e mai jos și razele lui intră pe sub ea, în casă.', s: { obiecte: [{ k: 'casa', e: '🏠', x: 312, y: 190, m: 180 }, et('vara', 'vara: umbră', 130, 80, '#fde68a', 22), et('iarna', 'iarna: soare în casă', 490, 80, '#bfdbfe', 22)] } },
  { c: 'B', q: { text: 'La ce ajută streașina vara?', var: ['face umbră și ține casa răcoroasă', 'aduce ploaia în casă', 'încălzește pereții'], corect: 'face umbră și ține casa răcoroasă', bine: 'Bravo! Streașina e ca un cozoroc pentru casă.', rau: 'Streașina ține ploaia departe de zid. Vara face umbră și ține casa răcoroasă.' } },
  { c: 'B', poza: 'arata', t: 'Acum, o activitate de observator. Alege o clădire pe care o vezi bine, de exemplu școala. Desenează-i fațada dimineața, cu umbrele ei. Apoi desenează-o din nou după-amiază, din același loc.', s: { obiecte: [{ k: 'sc', e: '🏫', x: 200, y: 160, m: 130 }, { k: 'cr', e: '✏️', x: 430, y: 160, m: 100 }], creta: [] } },
  { c: 'B', poza: 'arata', t: 'Compară cele două desene. Unde s-au mutat umbrele? Sunt mai lungi sau mai scurte? Și nu uita: nu privim niciodată direct spre Soare, ca să ne ocrotim ochii.' },
  { c: 'C', poza: 'gandeste', t: 'Dimineața umbra balconului cade într-o parte, iar după-amiază cade în partea cealaltă. Soarele s-a mutat pe cer!' },
  { c: 'B', q: { text: 'De ce se mută umbrele pe fațadă în timpul zilei?', var: ['pentru că Soarele își schimbă locul pe cer', 'pentru că se mișcă clădirea', 'pentru că bate vântul'], corect: 'pentru că Soarele își schimbă locul pe cer', bine: 'Perfect! Soarele răsare la est și apune la vest, iar umbrele se mută odată cu el.', rau: 'Clădirea stă pe loc, iar vântul nu mută umbrele. Ele se mută pentru că Soarele își schimbă locul pe cer.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Și culoarea contează. Culorile deschise, ca albul, trimit înapoi lumina Soarelui, iar casa se încălzește mai puțin. Culorile închise păstrează căldura.', s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'De aceea, în multe locuri calde de lângă mare, casele sunt văruite în alb. Și la noi, la sat, multe case vechi au pereții văruiți.' },
  { c: 'B', q: { text: 'Ce casă se încălzește mai puțin vara, la soare?', var: ['casa albă', 'casa neagră'], corect: 'casa albă', bine: 'Corect! Culorile deschise trimit înapoi lumina, iar casa rămâne mai răcoroasă.', rau: 'Culorile închise păstrează căldura. Casa albă se încălzește mai puțin.' }, s: { obiecte: CULORI } },
  { c: 'B', poza: 'arata', t: 'Multe clădiri își primesc culoarea chiar de la materialul din care sunt făcute: cărămida roșiatică, piatra gri, lemnul maro sau varul alb.', s: { obiecte: MATERIALE } },
  { c: 'B', poza: 'arata', t: 'Pe o stradă frumoasă, culorile clădirilor se potrivesc între ele, ca petele de culoare dintr-un tablou bun. Nicio casă nu sare prea tare în ochi.' },
  { c: 'B', q: { text: 'De unde își ia culoarea o casă din cărămidă nevopsită?', var: ['chiar de la cărămidă', 'de la nori', 'de la umbra copacilor'], corect: 'chiar de la cărămidă', bine: 'Corect! Cărămida îi dă culoarea roșiatică.', rau: 'Norii și umbrele nu colorează zidurile. Culoarea vine chiar de la cărămidă.' }, s: { obiecte: MATERIALE } },
  { c: 'C', poza: 'bucuros', t: 'Data viitoare, pe stradă, mă uit și la umbre, și la culori. Și număr câte case sunt din cărămidă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce face lumina pe clădiri!', s: { obiecte: [], creta: [], card: { titlu: '⭐ Lumina și culoarea', randuri: ['Umbrele scot în evidență formele clădirii.', 'Umbrele se mută odată cu Soarele: lungi dimineața și seara, scurte la amiază.', 'Culorile deschise țin casa mai răcoroasă.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, corect, alte, ajutor = 'Umbrele se mută odată cu Soarele. Culorile deschise țin casa mai răcoroasă.') => ({ q, var: [corect, ...alte], corect, ajutor });
  return [
    e('Pe unde intră lumina Soarelui în casă?', 'pe fereastră', ['prin zid', 'prin acoperiș']),
    e('Dimineața, umbrele sunt...', 'lungi', ['cele mai scurte', 'albastre'], 'Dimineața Soarele e jos și umbrele sunt lungi.'),
    e('Ce face umbră pe fațadă?', 'balconul', ['geamul curat', 'lumina'], 'Balcoanele, streașina și ornamentele fac umbre.'),
    e('Streașina este partea acoperișului care...', 'iese în afara zidului', ['stă sub podea', 'e lângă ușă'], 'Streașina iese în afara zidului și face umbră.'),
    e('Fără umbre, o fațadă ar părea...', 'plată', ['mai înaltă', 'mai veche'], 'Umbrele scot în evidență formele.'),
    e('Ce culoare ține casa mai răcoroasă?', 'albul', ['negrul', 'maroul închis']),
    e('Cărămida dă unei clădiri o culoare...', 'roșiatică', ['verde', 'albastră'], 'Multe clădiri își primesc culoarea de la material.'),
    e('În țara noastră, cel mai mult soare intră prin ferestrele spre...', 'sud', ['nord', 'pământ'], 'Ferestrele spre sud primesc cel mai mult soare.'),
    e('Când observi umbrele, ce trebuie să ții minte?', 'nu privim direct spre Soare', ['desenăm doar noaptea', 'închidem ochii tot timpul'], 'Ne ocrotim ochii: nu privim niciodată direct spre Soare.'),
  ];
}
