// Limba și literatura română, clasa a IV-a (varianta Completă): personajul, pe larg – termenii (faptele, motivul,
// sentimentele, trăsăturile); lanțul sentiment → faptă → trăsătură; semnele sentimentelor (gesturi, privire, voce,
// vorbe, ce spune povestitorul, comparația „tremura ca o frunză”); starea care trece și trăsătura care rămâne;
// harta personajului (Ce face / Ce simte / Cum este); aceeași faptă, motive diferite; capcane: starea luată drept
// trăsătură, judecata după o singură faptă (personajele au calități și defecte și se pot schimba), trăsătura fără
// dovadă; aplicăm pe un personaj nou, cu părerea argumentată și legătura cu viața noastră.
// Varianta De bază: cl4-personajul. Texte originale: „Ștafeta” și „Portofelul din stație”, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-personajul-complet', baza: 'cl4-personajul', titlu: 'Personajul: ce face, ce simte, cum este', icon: '🎭', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-personajul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const TERMENI = coloanaCuv([
  ['m1', '🏃 faptele: ce face personajul'],
  ['m2', '❓ motivul: de ce face asta'],
  ['m3', '💗 sentimentele: ce simte'],
  ['m4', '🌟 trăsăturile: cum este'],
], 80, { m: 22, bg: '#e0f2fe' }, 76);
const titlu = { k: 'tt', w: 'Ștafeta', x: 312, y: 34, m: 26, c: '#fde68a' };
const S1 = [titlu, ...coloanaCuv([
  ['v0', 'Victor era cel mai rapid alergător din clasă și știa asta.'],
  ['v1', '– Cu mine în echipă, câștigăm ușor! le spunea tuturor.'],
  ['v2', 'La ștafetă, Eliza a scăpat bastonul, iar echipa a ieșit ultima.'],
  ['v3', 'Victor și-a trântit șapca: – Din cauza ta am pierdut!'],
  ['v4', 'Eliza și-a plecat ochii, iar bărbia îi tremura.'],
], 90, { m: 16 }, 56)];
const S2 = [titlu, ...coloanaCuv([
  ['v5', 'Seara, Victor nu putea dormi.'],
  ['v5b', 'Se tot gândea la ochii triști ai Elizei.'],
  ['v6', 'A doua zi, i-a cerut iertare.'],
  ['v6b', 'Apoi au exersat împreună predarea bastonului.'],
  ['v7', 'La cursa următoare, echipa lor a ieșit a doua,'],
  ['v7b', 'iar Victor și Eliza au sărit în sus de bucurie.'],
], 84, { m: 17 }, 50)];
const LANT = [
  ...coloanaCuv([
    ['l1', '💗 ce simte: furie'],
    ['l2', '🏃 ce face: își trântește șapca, strigă'],
    ['l3', '🌟 cum este: se aprinde repede'],
  ], 70, { m: 21, bg: '#bbf7d0' }, 110),
  { k: 'la1', e: '⬇️', x: 312, y: 125, m: 30 }, { k: 'la2', e: '⬇️', x: 312, y: 235, m: 30 },
];
const SEMNE = [
  { k: 'ts', w: 'Semnele sentimentelor', box: true, bg: '#fbcfe8', m: 24, x: 312, y: 44 },
  { k: 's1', e: '🙌', l: 'gesturile', x: 104, y: 140, m: 56 },
  { k: 's2', e: '👀', l: 'privirea', x: 208, y: 140, m: 56 },
  { k: 's3', e: '🗣️', l: 'vocea', x: 312, y: 140, m: 56 },
  { k: 's4', e: '💬', l: 'vorbele', x: 416, y: 140, m: 56 },
  { k: 's5', e: '📖', l: 'povestitorul', x: 520, y: 140, m: 56 },
  { k: 'sc', w: 'comparația: tremura ca o frunză', box: true, bg: '#fde68a', m: 20, x: 312, y: 300 },
];
const STARE = [
  { k: 'h1', w: 'o stare', l: 'trece', box: true, bg: '#fbcfe8', m: 24, x: 160, y: 70 },
  { k: 'h2', w: 'o trăsătură', l: 'rămâne', box: true, bg: '#bbf7d0', m: 24, x: 464, y: 70 },
  { k: 'a1', w: 'furios după cursă', box: true, m: 19, x: 160, y: 190 },
  { k: 'a2', w: 'o seară', box: true, m: 19, x: 160, y: 260 },
  { k: 'b1', w: 'se laudă tuturor', box: true, m: 19, x: 464, y: 190 },
  { k: 'b2', w: 'mereu, nu doar o dată', box: true, m: 19, x: 464, y: 260 },
];
const HARTA = [
  { k: 'hc1', w: 'Ce face', box: true, bg: '#bfdbfe', m: 22, x: 110, y: 60 },
  { k: 'hc2', w: 'Ce simte', box: true, bg: '#fbcfe8', m: 22, x: 312, y: 60 },
  { k: 'hc3', w: 'Cum este', box: true, bg: '#bbf7d0', m: 22, x: 514, y: 60 },
  { k: 'he', e: '👧', l: 'Eliza', x: 312, y: 200, m: 80 },
];
const HARTA_ELIZA = [
  ...HARTA.filter((o) => o.k !== 'he'),
  ...coloanaCuv([['x1', 'scapă bastonul'], ['x2', 'exersează cu Victor'], ['x3', 'îl iartă']], 140, { m: 16 }, 70, 110),
  ...coloanaCuv([['y1', 'rușine'], ['y2', 'tristețe'], ['y3', 'bucurie, la final']], 140, { m: 16 }, 70, 312),
  ...coloanaCuv([['z1', 'perseverentă'], ['z2', 'iertătoare']], 140, { m: 16 }, 70, 514),
];
const MARUL = [
  { k: 'mr', e: '🍎', x: 312, y: 70, m: 70 },
  { k: 'mw', w: 'Andrei i-a dat colegului mărul lui.', box: true, bg: '#fde68a', m: 20, x: 312, y: 150 },
  { k: 'm1', w: 'colegul uitase pachetul', l: '➡️ generos', box: true, bg: '#bbf7d0', m: 18, x: 160, y: 270 },
  { k: 'm2', w: 'lui nu-i plac merele', l: '➡️ nu arată nimic', box: true, bg: '#fecdd3', m: 18, x: 464, y: 270 },
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 20, x: 312, y: 260 }];
const titluV = { k: 'tv', w: 'Portofelul din stație', x: 312, y: 36, m: 26, c: '#fde68a' };
const VETA = [titluV, ...coloanaCuv([
  ['p0', 'Bunica Veta a găsit un portofel pe banca din stație.'],
  ['p1', 'S-a uitat în jur, îngrijorată: cine l-o fi pierdut?'],
  ['p2', 'A așteptat o oră în frig, până a venit un domn, gâfâind.'],
  ['p3', 'Bunica i-a dat portofelul și n-a vrut nicio răsplată.'],
], 100, { m: 17 }, 62), { k: 'pe', e: '👛', x: 312, y: 340, m: 50 }];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi cercetăm pe larg un personaj, cu trei întrebări: ce face, ce simte și cum este. Așa înțelegem de ce se poartă cineva într-un anumit fel.' },
  { c: 'C', poza: 'gandeste', t: 'Adică ne uităm în mintea personajului?' },
  { c: 'B', poza: 'arata', t: 'Aproape! Textul ne lasă indicii, iar noi le citim. Iată termenii. Faptele sunt ce face personajul. Motivul este de ce face asta. Sentimentele sunt ce simte. Trăsăturile arată cum este.', s: { obiecte: TERMENI } },
  { c: 'B', poza: 'arata', t: 'Ascultă povestea Ștafeta. Victor era cel mai rapid alergător din clasă și știa asta. Cu mine în echipă, câștigăm ușor! le spunea tuturor.', s: { obiecte: lumina(S1, ['v0', 'v1']) } },
  { c: 'B', poza: 'arata', t: 'La ștafetă, Eliza a scăpat bastonul, iar echipa a ieșit ultima. Victor și-a trântit șapca: Din cauza ta am pierdut! Eliza și-a plecat ochii, iar bărbia îi tremura.', s: { obiecte: lumina(S1, ['v2', 'v3', 'v4']) } },
  { c: 'B', poza: 'arata', t: 'Seara, Victor nu putea dormi. Se tot gândea la ochii triști ai Elizei. A doua zi, i-a cerut iertare. Apoi au exersat împreună predarea bastonului.', s: { obiecte: lumina(S2, ['v5', 'v5b', 'v6', 'v6b']) } },
  { c: 'B', poza: 'arata', t: 'La cursa următoare, echipa lor a ieșit a doua, iar Victor și Eliza au sărit în sus de bucurie.', s: { obiecte: lumina(S2, ['v7', 'v7b']) } },
  { c: 'C', poza: 'bucuros', t: 'Victor a greșit, dar a știut să repare greșeala!' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Începem cu ce face. Victor se laudă, o învinuiește pe Eliza, apoi își cere iertare și exersează cu ea. Faptele lui de la sfârșit sunt altele decât cele de la început.', s: { obiecte: lumina(S1, ['v1', 'v3']) } },
  { c: 'B', poza: 'arata', t: 'Pentru fiecare faptă căutăm motivul. De ce își cere Victor iertare? Pentru că toată noaptea s-a gândit la ochii triști ai Elizei. A înțeles că a rănit-o.', s: { obiecte: lumina(S2, ['v5', 'v5b', 'v6']) } },
  { c: 'B', q: { text: 'De ce își trântește Victor șapca?', rostit: null, var: ['e furios că au pierdut', 'vrea să se joace', 'îi e prea cald'], corect: 'e furios că au pierdut', bine: 'Corect! Furia l-a făcut să arunce șapca și să strige. Sentimentul a dus la faptă.', rau: 'Se întâmplă chiar după ce echipa a ieșit ultima. Victor e furios, iar furia îl face să arunce șapca.' }, s: { obiecte: lumina(S1, 'v3') } },
  { c: 'B', poza: 'arata', t: 'Ai văzut legătura? Sentimentul duce la faptă, iar faptele ne arată trăsătura. Furia l-a făcut pe Victor să strige. Iar asta ne spune că se aprinde repede.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'Ce simte un personaj aflăm din mai multe semne: gesturile, privirea, vocea, vorbele lui și ce ne spune povestitorul. Uneori, povestitorul folosește o comparație: tremura ca o frunză.', s: { obiecte: SEMNE } },
  { c: 'B', q: { text: 'Eliza își pleacă ochii, iar bărbia îi tremură. Ce simte?', rostit: null, var: ['rușine și tristețe', 'bucurie', 'plictiseală'], corect: 'rușine și tristețe', bine: 'Bravo! Ochii plecați arată rușinea, iar bărbia care tremură arată că e gata să plângă.', rau: 'Privirea în pământ arată rușine, iar bărbia care tremură arată tristețe. Textul nu le numește, dar gesturile le arată.' }, s: { obiecte: lumina(S1, 'v4') } },
  { c: 'B', poza: 'arata', t: 'Acum cum este. Trăsăturile morale arată felul de a fi. La început, Victor este lăudăros. Apoi se dovedește cinstit: își recunoaște greșeala și o repară.', s: { obiecte: lumina(S2, ['v6', 'v6b']) } },
  { c: 'B', poza: 'arata', t: 'Ține minte diferența. O stare trece, o trăsătură rămâne. Furia lui Victor a ținut o seară: e o stare. Dar faptul că se laudă tuturor, mereu, arată o trăsătură.', s: { obiecte: STARE } },
  { c: 'B', q: { text: 'Care dintre acestea este o stare, nu o trăsătură?', rostit: null, var: ['furios după cursă', 'lăudăros', 'cinstit'], corect: 'furios după cursă', bine: 'Corect! Furia după cursă a trecut până a doua zi. Lăudăros și cinstit arată felul de a fi.', rau: 'Lăudăros și cinstit arată cum este Victor de obicei. Furia după cursă este o stare: a trecut.' }, s: { obiecte: STARE } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum facem împreună harta personajului pentru Eliza. Are trei coloane: ce face, ce simte și cum este. Spune-mi tu ce ai aflat.', s: { obiecte: HARTA } },
  { c: 'C', poza: 'gandeste', t: 'Eliza scapă bastonul și se simte rușinată și tristă. Cred că este stângace, pentru că a scăpat bastonul.' },
  { c: 'B', poza: 'arata', t: 'Bine pentru ce face și ce simte! Dar o singură scăpare nu arată o trăsătură: oricui i se poate întâmpla o dată. Uită-te la ce face apoi: exersează și îl iartă pe Victor. Deci e perseverentă și iertătoare.', s: { obiecte: HARTA_ELIZA } },
  { c: 'B', q: { text: 'Ce faptă arată că Eliza este iertătoare?', rostit: null, var: ['exersează cu Victor', 'scapă bastonul', 'își pleacă ochii'], corect: 'exersează cu Victor', bine: 'Bravo! Victor a certat-o, dar ea primește scuzele lui și lucrează cu el. Asta înseamnă să ierți.', rau: 'Scăpatul bastonului și ochii plecați nu arată iertarea. Eliza exersează cu Victor după ce el a certat-o: asta arată că iartă.' }, s: { obiecte: cu(HARTA_ELIZA, ['x2', 'x3', 'z2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Uneori, aceeași faptă are motive diferite. Andrei i-a dat colegului mărul lui. Dacă l-a dat pentru că colegul își uitase pachetul, e generos. Dacă l-a dat pentru că lui nu-i plac merele, fapta nu arată generozitate.', s: { obiecte: MARUL } },
  { c: 'B', q: { text: 'Ilinca a udat florile vecinei bolnave, ca să-i facă o bucurie. Ce arată motivul?', rostit: null, var: ['e grijulie', 'e leneșă', 'e grăbită'], corect: 'e grijulie', bine: 'Corect! Motivul, să-i facă o bucurie vecinei bolnave, arată că Ilinca e grijulie.', rau: 'Uită-te la motiv: a vrut să-i facă o bucurie unei vecine bolnave. Asta arată că e grijulie.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: starea luată drept trăsătură. Dacă un personaj e supărat o dată, nu înseamnă că e morocănos. O trăsătură se vede din fapte care se repetă.', s: { obiecte: capcana('😠', 'supărat o dată ≠ morocănos') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: judecăm după o singură faptă. Victor a strigat la Eliza, dar nu e un personaj rău. Personajele, ca oamenii, au și calități, și defecte și se pot schimba.', s: { obiecte: capcana('⚖️', 'calități și defecte', '#bbf7d0') } },
  { c: 'B', q: { text: 'Ce spunem cel mai corect despre Victor?', rostit: null, var: ['a greșit, dar a reparat', 'e un personaj rău', 'n-a greșit deloc'], corect: 'a greșit, dar a reparat', bine: 'Bravo! Ai privit tot personajul, nu doar o faptă. Victor a greșit, a înțeles și a reparat.', rau: 'Victor a greșit când a strigat, dar și-a cerut iertare și a exersat cu Eliza. A greșit, dar a reparat.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: trăsătura fără dovadă. Dacă spui doar că Victor e cinstit, fără o faptă din text, părerea ta nu are sprijin. Adaugă mereu pentru că și dovada.', s: { obiecte: capcana('🔎', 'Cred că …, pentru că … (dovada)', '#fde68a') } },
  { c: 'B', q: { text: 'Care părere are o dovadă din text?', rostit: null, var: ['e cinstit, pentru că și-a cerut iertare', 'e cinstit, așa cred eu', 'e cinstit, pentru că aleargă repede'], corect: 'e cinstit, pentru că și-a cerut iertare', bine: 'Corect! Cererea de iertare este o faptă din text care arată cinstea. Viteza nu are legătură cu cinstea.', rau: 'Așa cred eu nu e o dovadă, iar viteza nu arată cinstea. Dovada este fapta: și-a cerut iertare.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un personaj nou. Bunica Veta a găsit un portofel pe banca din stație. S-a uitat în jur, îngrijorată: cine l-o fi pierdut? A așteptat o oră în frig, până a venit un domn, gâfâind. Bunica i-a dat portofelul și n-a vrut nicio răsplată.', s: { obiecte: VETA } },
  { c: 'B', q: { text: 'Cum este bunica Veta?', rostit: null, var: ['cinstită și răbdătoare', 'grăbită și lacomă', 'fricoasă'], corect: 'cinstită și răbdătoare', bine: 'Bravo! A dat portofelul înapoi fără răsplată: e cinstită. A așteptat o oră în frig: e răbdătoare.', rau: 'Uită-te la fapte: dă portofelul înapoi fără răsplată și așteaptă o oră în frig. Este cinstită și răbdătoare.' }, s: { obiecte: lumina(VETA, ['p2', 'p3']) } },
  { c: 'C', poza: 'bucuros', t: 'Cred că bunica Veta este cinstită, pentru că a dat portofelul înapoi fără răsplată. Și eu am găsit odată o minge în parc și am dus-o la paznic.' },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai numit trăsătura, ai adus dovada și ai legat personajul de viața ta. Așa poți discuta despre orice personaj de carte.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum cercetăm un personaj.', s: { obiecte: [], card: { titlu: '⭐ Personajul: ce face, ce simte, cum este', randuri: ['Ce face: faptele și motivul lor.', 'Ce simte: gesturi, privire, voce, vorbe.', 'Sentimentul duce la faptă, fapta arată trăsătura.', 'O stare trece, o trăsătură rămâne.', 'Spun cum este, cu dovadă din text.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ce face: faptele și motivul. Ce simte: o stare. Cum este: o trăsătură, cu dovadă.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numesc acțiunile unui personaj?', null, 'faptele', ['trăsăturile', 'sentimentele']),
    b('Mihnea strânge din dinți și trântește ușa. Ce simte?', null, 'e furios', ['e liniștit', 'e fericit'], 'Gesturile ne arată ce simte personajul.'),
    b('Care cuvânt arată cum este un personaj?', null, 'harnic', ['obosit', 'speriat'], 'Trăsătura rămâne, starea trece.'),
    // mediu
    e('Ce este motivul unei fapte?', null, 'de ce o face personajul', ['unde o face', 'când o face']),
    e('Care dintre acestea este o stare care trece?', null, 'îngrijorat', ['cinstit', 'generos', 'curajos'], 'O stare ține puțin; o trăsătură arată felul de a fi.'),
    e('Teo tremura ca o frunză înainte să urce pe scenă. Ce simțea?', null, 'emoție mare', ['plictiseală', 'bucurie liniștită'], 'Comparația ne arată cât de tare simte personajul.'),
    // de gândire
    e('Radu a lăsat-o pe sora lui mai mică să câștige, ca să nu fie tristă. Ce arată motivul?', null, 'e grijuliu', ['e leneș', 'e lăudăros'], 'Motivul faptei ne arată trăsătura.'),
    e('Ana a uitat o dată tema. Ce putem spune corect?', null, 'a greșit o dată', ['e leneșă mereu', 'nu învață niciodată'], 'O singură faptă nu ajunge pentru o trăsătură.'),
  ];
}
