// Educație fizică, clasa a II-a: În echipă: comunicăm (cu vorbe și semne), stabilim împreună regulile întrecerii și luăm decizii corecte, căpitanul conduce și ascultă, ne cunoaștem emoțiile, gestionăm dezamăgirea și felicităm învingătorii. Profesor: Iepu.
import { rand, coloanaCuv, cu, FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl2-sport-echipa', titlu: 'În echipă: comunicăm, decidem, felicităm', icon: '🤝', clasa: 2, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/sotron/', programa: ['2-educatie-fizica-echipa-decizii-emotii'] };
export const CAPITOLE = ['Pornim', 'Comunicăm', 'Decidem împreună', 'Emoțiile', 'Regula'];

const VORBE = coloanaCuv([['v1', 'Aici!'], ['v2', 'Bravo, bună pasă!'], ['v3', 'Nu-i nimic, încearcă din nou!']], 110);
const REGULI = coloanaCuv([['r1', 'De unde pornim?'], ['r2', 'Până unde alergăm?'], ['r3', 'Cum câștigăm?']], 110);
const EMOTII = rand([['bucurie', '😄', 'bucurie'], ['dez', '😞', 'dezamăgire'], ['furie', '😠', 'furie']], 140, { m: 90 });

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja ce roluri avem într-o echipă și ce înseamnă fair-play. Azi învățăm cum vorbim între noi, cum luăm decizii împreună și ce facem cu emoțiile după joc.', s: { obiecte: [{ k: 'd', e: '🤝', x: 312, y: 150, m: 120 }] } },
  { cap: 1, c: 'B', poza: 'arata', t: 'O echipă bună vorbește. Când vrem mingea, strigăm scurt: Aici! Sau spunem numele colegului căruia îi pasăm.', s: { obiecte: cu(VORBE, 'v1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Ne înțelegem și fără cuvinte: o mână ridicată înseamnă dă-mi mingea, iar un braț întins spre poartă înseamnă: acolo aruncăm.', s: { obiecte: rand([['mana', '✋', 'dă-mi mingea'], ['brat', '👉', 'spre poartă']], 150, { m: 100 }) } },
  { c: 'B', poza: 'arata', t: 'Și ne încurajăm: Bravo! Bună pasă! Niciodată nu certăm un coleg care a greșit.', s: { obiecte: cu(VORBE, 'v2', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg a ratat golul?' },
  { c: 'B', poza: 'bucuros', t: 'Îi spunem: Nu-i nimic, încearcă din nou! Toți greșim uneori, iar o vorbă bună îl ajută să joace mai bine.', s: { obiecte: cu(VORBE, 'v3', { lumina: true }) } },
  { c: 'B', q: { text: 'Colegul a ratat o pasă. Ce îi spunem?', var: ['nu-i nimic, încearcă', 'iar ai greșit', 'nu mai juca'], corect: 'nu-i nimic, încearcă', bine: 'Corect! O vorbă bună dă curaj.', rau: 'Îl încurajăm: Nu-i nimic, încearcă din nou!' } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Înainte de o întrecere, stabilim împreună regulile: de unde pornim, până unde alergăm și cum câștigăm. Le spunem cu voce tare, ca să le știe toți.', s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Când nu suntem de acord, fiecare își spune părerea pe rând, apoi echipa votează. Căpitanul conduce echipa, dar ascultă și el ideile colegilor.', s: { obiecte: [{ k: 'vot', e: '🙋', x: 312, y: 150, m: 110, l: 'votăm' }] } },
  { c: 'B', q: { text: 'Echipa nu se înțelege ce plan să aleagă. Ce facem?', var: ['votăm împreună', 'ne certăm', 'renunțăm la joc'], corect: 'votăm împreună', bine: 'Bravo! Fiecare spune ce crede, apoi votăm.', rau: 'Ne spunem părerea pe rând, apoi votăm împreună.' } },
  { c: 'B', poza: 'arata', t: 'O decizie bună se ia și repede, în joc: dacă un coleg e liber și mai aproape de poartă, îi pasăm lui, chiar dacă ne-ar plăcea să aruncăm noi.' },
  { c: 'B', q: { text: 'Un coleg e liber, chiar lângă poartă. Ce faci?', var: ['îi pasez mingea', 'arunc eu de departe', 'țin mingea'], corect: 'îi pasez mingea', bine: 'Corect! Așa câștigă toată echipa.', rau: 'Îi pasăm colegului liber: el are mai multe șanse să marcheze.' } },
  { cap: 3, c: 'B', poza: 'arata', t: 'După joc simțim emoții: bucurie când câștigăm, dezamăgire sau furie când pierdem. Toate emoțiile sunt firești. Contează ce facem cu ele.', s: { obiecte: EMOTII } },
  { c: 'C', poza: 'gandeste', t: 'Am pierdut și mi-e tare greu. Ce pot face?', s: { obiecte: cu(EMOTII, 'dez', { lumina: true }) } },
  { c: 'B', poza: 'bucuros', t: 'Respiră adânc de trei ori și spune în cuvinte ce simți, unui coleg sau profesorului. Apoi gândește-te ce poți face mai bine data viitoare.', s: { obiecte: coloanaCuv([['p1', '1. Respir adânc'], ['p2', '2. Spun ce simt'], ['p3', '3. Mă gândesc ce fac mai bine']], 110) } },
  { c: 'B', poza: 'arata', t: 'Apoi mergem și felicităm echipa care a câștigat: Ați jucat bine! Iar când câștigăm noi, nu râdem de cei care au pierdut. Asta înseamnă spirit sportiv.' },
  { c: 'B', q: { text: 'Echipa ta a pierdut. Ce faci la final?', var: ['felicit învingătorii', 'plec fără să salut', 'arunc cu mingea'], corect: 'felicit învingătorii', bine: 'Minunat! Asta înseamnă spirit sportiv.', rau: 'Felicităm învingătorii și le strângem mâna, chiar dacă am pierdut.' } },
  { c: 'B', q: { text: 'Echipa ta a câștigat. Ce faci?', var: ['strâng mâna adversarilor', 'râd de ei', 'strig la ei'], corect: 'strâng mâna adversarilor', bine: 'Bravo! Ne bucurăm fără să-i supărăm pe ceilalți.', rau: 'Ne bucurăm, dar strângem mâna adversarilor și nu râdem de ei.' } },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: comunicăm cu vorbe bune, stabilim regulile și luăm decizii împreună, ne liniștim când pierdem și felicităm învingătorii.', s: { obiecte: [], card: { titlu: '⭐ Împreună, ca o echipă', randuri: ['Comunicăm: Aici! Bravo! Nu-i nimic!', 'Stabilim regulile și votăm împreună', 'Când pierd: respir și spun ce simt', 'Felicităm învingătorii'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'În echipă vorbim scurt și frumos, stabilim regulile împreună și votăm când nu suntem de acord. Când pierdem respirăm adânc și spunem ce simțim, apoi felicităm învingătorii.' });
  return [
    e('Vreau mingea. Strig scurt...', null, 'Aici!', ['Pleacă!', 'Nu!']),
    e('✋ O mână ridicată în joc înseamnă...', 'Ce înseamnă o mână ridicată în joc?', 'dă-mi mingea', ['mă doare', 'stop joc']),
    e('Regulile întrecerii le stabilim...', null, 'împreună', ['după ce începe', 'fiecare altfel']),
    e('Când echipa nu se înțelege, noi...', null, 'votăm', ['ne certăm', 'plecăm']),
    e('😞 Am pierdut. Mai întâi...', 'Am pierdut. Ce fac mai întâi?', 'respir adânc', ['strig la colegi', 'arunc mingea']),
    e('La final, învingătorii îi...', null, 'felicităm', ['certăm', 'ignorăm']),
  ];
}
