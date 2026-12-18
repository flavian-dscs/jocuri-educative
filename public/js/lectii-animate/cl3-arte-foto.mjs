// Arte vizuale și abilități practice, clasa a III-a: fotografia: forma (forme geometrice, unghiul de jos și de sus,
// regula treimilor), lumina (caldă, puternică, moale, laterală, contralumina și silueta), culoarea (calde, reci, contrast, alb-negru). Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-foto', titlu: 'Fotografia: forma, lumina și culoarea', icon: '📷', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-foto-forma-lumina-culoare'] };
export const CAPITOLE = ['Pornim', 'Forma', 'Lumina', 'Culoarea', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const lin = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 6"/>`;
// un peisaj cu liniile treimilor: copacul stă pe linia din dreapta, orizontul pe linia de jos
const TREIMI = svg(
  `<rect x="0" y="0" width="300" height="200" rx="10" fill="#7dd3fc"/><rect x="0" y="133" width="300" height="67" fill="#4ade80"/>` +
    `<circle cx="60" cy="45" r="18" fill="#fde047"/><rect x="194" y="95" width="12" height="45" fill="#92400e"/><circle cx="200" cy="80" r="32" fill="#16a34a"/>` +
    lin(100, 0, 100, 200) + lin(200, 0, 200, 200) + lin(0, 67, 300, 67) + lin(0, 133, 300, 133) +
    `<rect x="1.5" y="1.5" width="297" height="197" rx="10" fill="none" stroke="#fff" stroke-width="3"/>`,
  300, 200,
);

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Știi deja să încadrezi o poză și să alegi un prim-plan. Azi privim ca un fotograf: căutăm forme, prindem lumina și alegem culorile.' },
  { c: 'B', poza: 'arata', t: 'Regulile rămân aceleași: fotografiem oamenii doar cu acordul lor, folosim aparatul sau telefonul unui adult și nu privim niciodată direct spre soare.', s: { obiecte: rand([['aparat', '📷', 'aparatul unui adult'], ['acord', '🙋', 'cu acordul lor']], 150, { m: 100 }) } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Fotograful vede forme peste tot. Roata bicicletei e un cerc, acoperișul e un triunghi, fereastra e un dreptunghi. Când găsim o formă clară, o așezăm bine în cadru.', s: { obiecte: rand([['roata', '🚲', 'cerc'], ['acoperis', '🏠', 'triunghi'], ['geam', '🪟', 'dreptunghi']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Și unghiul din care fotografiem schimbă forma. Fotografiat de jos, un copac pare uriaș. Fotografiat de sus, un cățel pare mic. La nivelul ochilor lui, cățelul pare prietenul nostru.', s: { obiecte: coloanaCuv([['u1', 'de jos: pare mare și înalt'], ['u2', 'de sus: pare mic'], ['u3', 'la nivelul ochilor: firesc']], 110, {}, 75) } },
  { c: 'B', q: { text: 'Vrei ca turnul să pară foarte înalt. De unde îl fotografiezi?', var: ['de jos', 'de sus', 'din spatele lui'], corect: 'de jos', bine: 'Corect! Privit de jos, turnul se înalță spre cer.', rau: 'Fotografiat de jos, un lucru pare mai înalt și mai mare.' } },
  { c: 'B', poza: 'arata', t: 'Nu punem mereu subiectul fix în mijloc. Împărțim în gând ecranul în trei, pe lungime și pe lățime, ca tabla jocului X și O. Așezăm subiectul pe una dintre linii, iar poza devine mai vie.', s: { obiecte: [{ k: 'treimi', img: TREIMI, x: 312, y: 170, m: 330, h: 220 }] } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Lumina scrie fotografia. Dimineața devreme și seara, lumina soarelui este caldă, aurie, iar umbrele sunt lungi. La prânz, lumina e puternică și albă, iar umbrele sunt scurte și tari.', s: { obiecte: rand([['dim', '🌅', 'dimineața și seara'], ['pranz', '☀️', 'la prânz'], ['nori', '☁️', 'cer înnorat']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Când cerul e acoperit de nori, lumina e moale și nu face umbre tari. E foarte bună pentru portrete, pentru că pe față nu apar pete întunecate.' },
  { c: 'B', q: { text: 'Când sunt umbrele cele mai lungi?', var: ['dimineața și seara', 'la prânz', 'niciodată'], corect: 'dimineața și seara', bine: 'Bravo! Soarele e jos pe cer, așa că umbrele se întind lungi.', rau: 'Umbrele cele mai lungi apar dimineața și seara, când soarele e jos pe cer.' } },
  { c: 'B', poza: 'arata', t: 'Lumina care vine dintr-o parte scoate în evidență volumul și textura: crăpăturile scoarței, firele de lână, boabele de nisip. Lumina din față le aplatizează, iar lucrurile par plate.' },
  { c: 'C', poza: 'gandeste', t: 'Odată am fotografiat-o pe sora mea în fața ferestrei și a ieșit aproape neagră!' },
  { c: 'B', poza: 'bucuros', t: 'Aceea este contralumina: lumina vine din spatele subiectului. Uneori ne strică poza. Dar o putem folosi intenționat: un copac pe cerul apusului devine o siluetă întunecată, cu forma foarte clară.', s: { obiecte: [{ k: 'apus', e: '🌇', l: 'siluete în contralumină', x: 312, y: 150, m: 130 }] } },
  { c: 'B', q: { text: 'Lumina vine din spatele subiectului. Ce obținem?', var: ['o siluetă întunecată', 'o poză albă', 'culori mai vii'], corect: 'o siluetă întunecată', bine: 'Corect! În contralumină subiectul devine o siluetă întunecată.', rau: 'Când lumina vine din spate, subiectul iese ca o siluetă întunecată.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Culorile dau starea unei fotografii. Culorile calde, roșu, portocaliu și galben, par vesele și pline de energie. Culorile reci, albastru și verde, par liniștite.', s: { obiecte: rand([['c1', '🔴', 'calde'], ['c2', '🟠', 'calde'], ['c3', '🔵', 'reci'], ['c4', '🟢', 'reci']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Un subiect se vede mai bine pe un fond în contrast. O floare roșie strălucește între frunze verzi, iar o frunză galbenă iese în evidență pe cerul albastru.', s: { obiecte: rand([['flo', '🌹', 'roșu pe verde'], ['frunza', '🍂', 'galben pe albastru']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am găsit un fluture galben pe o ușă albastră și l-am fotografiat de aproape!' },
  { c: 'B', poza: 'arata', t: 'O fotografie alb-negru nu are culori. În ea rămân doar formele, luminile și umbrele. De aceea unii fotografi o aleg, ca privirea să cadă pe forme.' },
  { c: 'B', q: { text: 'Pe ce fond se vede cel mai bine o floare roșie?', var: ['pe frunze verzi', 'pe o pânză roșie', 'pe un perete roz'], corect: 'pe frunze verzi', bine: 'Bravo! Roșul și verdele fac un contrast puternic.', rau: 'Pe frunzele verzi floarea roșie iese în evidență. Pe un fond roșu s-ar pierde.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: căutăm forme și alegem unghiul, punem subiectul pe una dintre liniile treimilor, folosim lumina caldă de dimineața și de seara și alegem un fond în contrast.', s: { obiecte: [], card: { titlu: '⭐ Fotografia', randuri: ['Forma: de jos pare mare, de sus pare mic', 'Subiectul pe una dintre liniile treimilor', 'Lumina: caldă dimineața și seara, moale când e înnorat', 'Contralumina face siluete; fondul în contrast scoate subiectul'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'De jos lucrurile par mai mari. Lumina e caldă dimineața și seara, iar umbrele sunt scurte la prânz. Contralumina face siluete. Fondul în contrast scoate subiectul în evidență.' });
  return [
    e('📷 Fotografiat de jos, un copac pare...', 'Cum pare un copac fotografiat de jos?', 'mai înalt', ['mai mic', 'mai verde']),
    e('Umbrele sunt cele mai scurte...', null, 'la prânz', ['dimineața', 'seara']),
    e('🌅 Lumina caldă, aurie, o avem...', 'Când avem lumina caldă, aurie?', 'dimineața și seara', ['la prânz', 'noaptea']),
    e('Lumina care vine din spatele subiectului se numește...', null, 'contralumină', ['umbră', 'lumină laterală']),
    e('🌹 O floare roșie se vede cel mai bine pe un fond...', 'Pe ce fond se vede cel mai bine o floare roșie?', 'verde', ['roșu', 'roz']),
    e('Într-o fotografie alb-negru rămân doar...', null, 'forme, lumini, umbre', ['culorile', 'sunetele']),
  ];
}
