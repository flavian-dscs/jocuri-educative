// Arte vizuale și abilități practice, clasa I: fotografii și filme scurte, cu aparatul unui adult:
// acordul persoanelor, încadrarea, aproape și departe, lumina, filmul scurt și carnețelul animat. Profesor: Penso.
import { FINAL, rand, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-arte-foto-film', titlu: 'Fotografii și filme scurte', icon: '🎥', clasa: 1, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['1-arte-fotografii-filme-scurte'] };
export const CAPITOLE = ['Pornim', 'Încadrăm', 'Lumina', 'Filmul scurt', 'Regula'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Anul trecut am aflat ce sunt fotografia și filmul. Azi învățăm să le facem frumos, cu telefonul sau aparatul unui adult.' },
  { c: 'B', poza: 'arata', t: 'Întâi regulile. Fotografiem sau filmăm o persoană doar dacă este de acord. Pozele cu copii nu se pun pe internet fără voia părinților lor.', s: { obiecte: coloanaCuv([['r1', '✋ Întreb: ești de acord?'], ['r2', '🔒 Nu public poze cu copii'], ['r3', '👨‍👩‍👧 fără voia părinților']], 110) } },
  { c: 'B', q: { text: 'Putem pune pe internet poza unui coleg?', var: ['doar cu voia părinților', 'oricând', 'da, fără să întrebăm'], corect: 'doar cu voia părinților', bine: 'Corect! Pozele cu copii se arată altora doar dacă părinții sunt de acord.', rau: 'Poza unui copil nu se publică fără voia părinților lui.' } },
  { cap: 1, c: 'B', poza: 'arata', t: 'Încadrarea: înainte să apăsăm, privim ecranul și alegem ce intră în poză. Avem grijă să nu tăiem capul sau picioarele cuiva!', s: { obiecte: rand([['aparat', '📷'], ['rama', '🖼️']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Ne apropiem ca să prindem un detaliu: o floare, o buburuză. Ne depărtăm ca să prindem tot peisajul, cu munți și cer.', s: { obiecte: [{ k: 'floare', e: '🌼', l: 'aproape', x: 180, y: 150, m: 110 }, { k: 'peisaj', e: '🏞️', l: 'departe', x: 444, y: 150, m: 110 }] } },
  { c: 'B', q: { text: 'Vrem să fotografiem o buburuză pe o frunză. Ce facem?', var: ['ne apropiem', 'ne depărtăm mult', 'închidem ochii'], corect: 'ne apropiem', bine: 'Bravo! Aproape de buburuză vedem toate detaliile.', rau: 'Pentru un lucru mic ne apropiem.' }, s: { obiecte: [{ k: 'buburuza', e: '🐞', x: 312, y: 150, m: 120 }] } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă poza iese încețoșată?' },
  { c: 'B', poza: 'bucuros', t: 'Ținem aparatul nemișcat, cu ambele mâini, și ștergem ușor lentila cu o cârpă moale. Apoi mai încercăm o dată, cu răbdare.' },
  { cap: 2, c: 'B', poza: 'arata', t: 'Fără lumină, poza iese întunecată. Cele mai frumoase poze le facem afară, ziua, sau lângă o fereastră.', s: { obiecte: rand([['soare', '☀️'], ['fereastra', '🪟']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Nu fotografiem cu fața spre soare: persoana din poză iese neagră, ca o umbră. Soarele trebuie să fie în spatele nostru. Și nu ne uităm niciodată direct la soare!' },
  { c: 'B', q: { text: 'Unde trebuie să fie soarele când fotografiem?', var: ['în spatele nostru', 'în fața aparatului', 'chiar în poză'], corect: 'în spatele nostru', bine: 'Corect! Așa lumina cade frumos pe ce fotografiem.', rau: 'Soarele trebuie să fie în spatele nostru, nu în fața aparatului.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'Un film scurt durează doar câteva secunde. Filmăm un pește în acvariu sau frunzele care cad, ținând aparatul nemișcat și fără să alergăm.', s: { obiecte: rand([['peste', '🐠'], ['frunze', '🍂']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Putem face și un film din desene! Pe colțul fiecărei pagini dintr-un carnețel desenăm o minge, de fiecare dată puțin mai jos. Răsfoim repede și mingea sare!', s: { obiecte: rand([['carnet', '📒'], ['minge', '⚽']], 150, { m: 100 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut un carnețel în care o floare crește!' },
  { c: 'B', q: { text: 'Ce vedem când răsfoim repede carnețelul cu desene?', var: ['desenul se mișcă', 'paginile se rup', 'nimic'], corect: 'desenul se mișcă', bine: 'Bravo! Desenele care se schimbă repede par să se miște, ca în film.', rau: 'Când răsfoim repede, desenul pare că se mișcă.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: cerem voie înainte să fotografiem pe cineva, alegem ce intră în poză și ținem lumina în spatele nostru.', s: { obiecte: [], card: { titlu: '⭐ Foto și film', randuri: ['Cer voie · nu public poze cu copii', 'Încadrez: aproape sau departe', 'Lumina vine din spatele meu'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Cerem voie, încadrăm, ne apropiem pentru detalii și ne depărtăm pentru peisaj. Soarele stă în spatele nostru.' });
  return [
    e('📷 Înainte să fotografiem un coleg, îl...', 'Ce facem înainte să fotografiem un coleg?', 'întrebăm', ['speriem', 'ignorăm']),
    e('Ca să prindem tot peisajul, ne...', null, 'depărtăm', ['apropiem', 'ascundem']),
    e('☀️ Când fotografiem, soarele trebuie să fie...', 'Când fotografiem, unde trebuie să fie soarele?', 'în spatele nostru', ['în fața noastră', 'în poză']),
    e('Ca poza să nu iasă mișcată, ținem aparatul...', null, 'nemișcat', ['strâmb', 'cu un deget']),
    e('Poza unui copil o punem pe internet...', null, 'doar cu voia părinților', ['oricând', 'în fiecare zi']),
    e('📒 Un carnețel cu desene, răsfoit repede, arată ca...', 'Un carnețel cu desene, răsfoit repede, arată ca ce?', 'un film', ['o hartă', 'o fotografie']),
  ];
}
