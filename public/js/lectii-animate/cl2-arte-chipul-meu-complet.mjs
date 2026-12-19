// Arte vizuale și abilități practice, clasa a II-a (varianta Completă): portretul și autoportretul; aplicații în oglindă:
// ovalul mare, ochii la jumătatea capului (între ochi încape încă un ochi), nasul, gura, urechile, gâtul; emoțiile pe
// chip (bucurie, tristețe, mirare, supărare, frică) la gură, sprâncene și ochi; ce exprimă liniile (curbe în sus, care
// coboară, în zigzag); culori calde și deschise, reci și închise; capcanele (ochii prea sus, capul mic într-un colț,
// gâtul uitat); aplicăm: autoportretul într-o zi senină și într-o zi ploioasă, lucrarea colectivă „Mai multe mâini, un
// singur portret” și autoanaliza. Varianta De bază: cl2-arte-chipul-meu. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-arte-chipul-meu-complet', baza: 'cl2-arte-chipul-meu', titlu: 'Chipul meu fericit, chipul meu trist', icon: '🙂', clasa: 2, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['2-arte-chipul-meu-emotii'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });

const PORTRET = [
  { k: 'mama', e: '👩', l: 'portret: chipul altcuiva', m: 110, x: 170, y: 150 },
  { k: 'oglinda', e: '🪞', l: 'autoportret: chipul meu', m: 110, x: 454, y: 150 },
];
const OGLINDA = [{ k: 'oglinda', e: '🪞', l: 'privim un pic, desenăm un pic', m: 110, x: 160, y: 150 }, { k: 'oval', w: '⬯', l: 'ovalul mare', m: 150, c: '#fcd34d', x: 440, y: 150 }];
const REGULI = coloanaCuv([
  ['o1', 'ochii: pe linia de la jumătatea capului'],
  ['o2', 'între ochi: încă un ochi'],
  ['o3', 'gura: între nas și bărbie, aproape de nas'],
  ['o4', 'urechile: între ochi și vârful nasului'],
], 80, { m: 21 }, 72);
const EMOTII = rand([['fericit', '😄', 'bucurie'], ['trist', '😢', 'tristețe'], ['mirat', '😮', 'mirare'], ['suparat', '😠', 'supărare'], ['speriat', '😨', 'frică']], 150, { m: 80 });
const FATA = coloanaCuv([['fg', 'gura'], ['fs', 'sprâncenele'], ['fo', 'ochii']], 110, { m: 26 }, 80);
const LINII = [
  et('l1', '◡ ◡ ◡', 120, 120, '#fef9c3', 34), et('l1t', 'curbe în sus: vesele', 120, 200, '#fef9c3', 20),
  et('l2', '╲ ╲ ╲', 312, 120, '#dbeafe', 34), et('l2t', 'care coboară: triste', 312, 200, '#dbeafe', 20),
  et('l3', '⋀⋀⋀⋀', 504, 120, '#fee2e2', 34), et('l3t', 'în zigzag: nervoase', 504, 200, '#fee2e2', 20),
];
const CAPCANE = coloanaCuv([['k1', 'ochii sus de tot: fruntea iese mică'], ['k2', 'capul mic, într-un colț al foii'], ['k3', 'gâtul uitat: capul lipit de umeri']], 110, { m: 21, bg: '#fee2e2' }, 80);
const SENIN = [{ k: 'fericit', e: '😄', m: 120, x: 260, y: 160 }, { k: 'soare', e: '🌞', l: 'galben, portocaliu, roz', m: 80, x: 470, y: 100 }];
const PLOAIE = [{ k: 'trist', e: '😢', m: 120, x: 260, y: 160 }, { k: 'nor', e: '🌧️', l: 'albastru, violet, gri', m: 80, x: 470, y: 100 }];
const COLECTIV = rand([['m1', '👀', 'cineva: ochii'], ['m2', '👄', 'altcineva: gura'], ['m3', '💇', 'altcineva: părul']], 120, { m: 80 });
const AUTO = coloanaCuv([['a1', 'Ce emoție arată chipul meu?'], ['a2', 'Ce mi-a ieșit bine?'], ['a3', 'Ce aș schimba data viitoare?']], 110, { m: 23, bg: '#ede9fe' }, 80);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi desenăm pe larg chipul tău, privind în oglindă. Vom vedea cum arată pe față bucuria, tristețea și alte emoții, și cum le pictăm.' },
  { c: 'B', poza: 'arata', t: 'Portretul este desenul sau pictura care arată chipul unei persoane. Când artistul se desenează pe sine, lucrarea se numește autoportret.', s: { obiecte: PORTRET } },
  { c: 'C', poza: 'gandeste', t: 'Atunci, dacă o desenez pe mama, ce fac?' },
  { c: 'B', poza: 'bucuros', t: 'Faci un portret: portretul mamei. Când te desenezi pe tine, privind în oglindă, faci un autoportret.' },
  { c: 'B', q: { text: 'Desenezi chipul bunicului. Ce lucrare faci?', var: ['portret', 'autoportret', 'peisaj'], corect: 'portret', bine: 'Corect! Chipul altei persoane îl desenăm într-un portret.', rau: 'Chipul bunicului este un portret. Autoportretul e doar atunci când te desenezi pe tine.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ne așezăm în fața oglinzii, cu foaia pe masă. Privim un pic, desenăm un pic. Întâi un oval mare, cât să umple aproape toată foaia.', s: { obiecte: OGLINDA } },
  { c: 'B', poza: 'arata', t: 'Trasăm ușor o linie la jumătatea ovalului. Pe ea stau ochii. Între cei doi ochi mai încape încă un ochi.', s: { obiecte: cu(REGULI, ['o1', 'o2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Nasul coboară de la ochi spre bărbie, cam până la jumătatea drumului. Gura stă între nas și bărbie, mai aproape de nas.', s: { obiecte: cu(REGULI, 'o3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urechile stau pe laturi, între linia ochilor și vârful nasului. La sfârșit adăugăm părul, gâtul și umerii.', s: { obiecte: cu(REGULI, 'o4', { lumina: true }) } },
  { c: 'B', q: { text: 'Unde desenăm urechile?', var: ['între ochi și nas', 'pe creștet', 'lângă bărbie'], corect: 'între ochi și nas', bine: 'Bravo! Urechile stau pe laturi, între linia ochilor și vârful nasului.', rau: 'Urechile nu stau nici sus, nici jos. Ele sunt pe laturi, între linia ochilor și vârful nasului.' } },
  { c: 'B', poza: 'arata', t: 'Emoțiile se văd mai ales la gură, la sprâncene și la ochi. Când ne bucurăm, colțurile gurii urcă, obrajii se ridică, iar ochii zâmbesc și ei.', s: { obiecte: [...coloanaCuv([['fg', 'gura'], ['fs', 'sprâncenele'], ['fo', 'ochii']], 110, { m: 26 }, 80, 170), { k: 'fericit', e: '😄', l: 'bucurie', m: 120, x: 460, y: 190 }] } },
  { c: 'B', poza: 'arata', t: 'Când suntem triști, colțurile gurii coboară, iar sprâncenele se lasă în jos spre margini. Uneori apare și o lacrimă.', s: { obiecte: [{ k: 'fericit', e: '😄', l: 'bucurie', m: 110, x: 190, y: 150 }, { k: 'trist', e: '😢', l: 'tristețe', m: 110, x: 434, y: 150 }] } },
  { c: 'B', poza: 'arata', t: 'Mirarea are gura rotundă și sprâncenele ridicate. Supărarea are sprâncenele încruntate, coborâte spre nas. Frica are ochii mari, larg deschiși.', s: { obiecte: EMOTII } },
  { c: 'B', q: { text: '😠 Cum arată sprâncenele unui chip supărat?', rostit: 'Cum arată sprâncenele unui chip supărat?', var: ['încruntate', 'ridicate sus', 'drepte și liniștite'], corect: 'încruntate', bine: 'Corect! Sprâncenele încruntate, coborâte spre nas, arată supărarea.', rau: 'La supărare, sprâncenele se încruntă și coboară spre nas. Sprâncenele ridicate arată mirarea.' }, s: { obiecte: cu(EMOTII, 'suparat', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'bucuros', t: 'Mă uit în oglindă și fac o față veselă. Văd că obrajii se ridică și ei!' },
  { c: 'B', poza: 'arata', t: 'Ai observat un detaliu important! Acum fă o față tristă și privește colțurile gurii. Desenează repede doar gura și sprâncenele, pentru fiecare emoție.', s: { obiecte: FATA } },
  { c: 'B', poza: 'arata', t: 'Și liniile spun ce simțim. Liniile curbe în sus par vesele. Liniile care coboară par triste. Liniile în zigzag par nervoase, ca supărarea.', s: { obiecte: LINII } },
  { c: 'B', q: { text: 'Ce linii alegi pentru părul unui chip supărat?', var: ['în zigzag', 'curbe în sus', 'puncte mici'], corect: 'în zigzag', bine: 'Bravo! Zigzagul pare nervos, ca supărarea.', rau: 'Liniile în zigzag par nervoase. Ele se potrivesc cu supărarea.' }, s: { obiecte: cu(LINII, ['l3', 'l3t'], { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ochii desenați sus de tot. Fruntea iese mică, iar chipul pare ciudat. Ne amintim: ochii stau la jumătatea capului.', s: { obiecte: cu(CAPCANE, 'k1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: capul mic, într-un colț al foii. Nu mai avem loc pentru detalii. Desenăm ovalul mare, în mijlocul foii.', s: { obiecte: cu(CAPCANE, 'k2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: uităm gâtul, iar capul pare lipit de umeri. Gâtul pornește de sub urechi și este destul de lat.', s: { obiecte: cu(CAPCANE, 'k3', { lumina: true }) } },
  { c: 'B', q: { text: 'Chipul tău a ieșit cu fruntea foarte mică. Ce ai greșit?', var: ['ochii sunt prea sus', 'gura e prea mare', 'părul e prea lung'], corect: 'ochii sunt prea sus', bine: 'Corect! Când coborâm ochii la jumătatea capului, fruntea are loc.', rau: 'Fruntea iese mică atunci când ochii sunt prea sus. Îi coborâm la jumătatea capului.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pictăm acum două autoportrete: unul într-o zi senină și unul într-o zi ploioasă. Pentru ziua senină alegem culori calde și deschise: galben, portocaliu, roz.', s: { obiecte: SENIN } },
  { c: 'B', poza: 'arata', t: 'Pentru ziua ploioasă alegem culori reci și mai închise: albastru, violet, gri. Pe fundal, liniile pot coborî ca picăturile de ploaie.', s: { obiecte: PLOAIE } },
  { c: 'B', q: { text: 'Ce culori alegi pentru autoportretul dintr-o zi ploioasă?', var: ['reci și închise', 'calde și deschise'], corect: 'reci și închise', bine: 'Bravo! Albastrul, violetul și griul se potrivesc cu o zi ploioasă.', rau: 'Ziua ploioasă o pictăm cu culori reci și închise: albastru, violet, gri.' } },
  { c: 'B', poza: 'arata', t: 'Acum o lucrare colectivă, adică făcută împreună: mai multe mâini, un singur portret. Fiecare copil desenează o parte: unul ochii, altul gura, altul părul.', s: { obiecte: COLECTIV } },
  { c: 'B', poza: 'arata', t: 'La sfârșit ne privim lucrările și ne punem trei întrebări. Când ne cercetăm singuri lucrarea, facem o autoanaliză.', s: { obiecte: AUTO } },
  { c: 'C', poza: 'gandeste', t: 'Mie mi-au ieșit bine ochii. Data viitoare fac gâtul mai lat.' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și ține minte: e firesc să simțim și bucurie, și tristețe. E bine să le recunoaștem și să vorbim despre ele cu cei dragi.', s: { obiecte: EMOTII } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am învățat despre chipul nostru și emoții.', s: { obiecte: [], card: { titlu: '⭐ Chipul meu', randuri: ['Autoportretul: mă desenez privind în oglindă.', 'Ochii stau la jumătatea capului.', 'Bucuria: gura în sus, culori calde.', 'Tristețea: gura în jos, culori reci.', 'La final îmi analizez lucrarea.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portretul arată chipul cuiva, autoportretul chipul tău. Gura, sprâncenele, ochii, liniile și culorile arată ce simțim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Desenul în care artistul se desenează pe sine se numește...', null, 'autoportret', ['peisaj', 'natură statică'], 'Autoportretul este chipul artistului, desenat de el însuși.'),
    b('😄 La un chip fericit, colțurile gurii sunt...', 'La un chip fericit, cum sunt colțurile gurii?', 'în sus', ['în jos', 'drepte'], 'Bucuria ridică colțurile gurii.'),
    b('Ca să ne vedem chipul când îl desenăm, folosim...', null, 'o oglindă', ['o lupă', 'o rolă'], 'În oglindă ne vedem chipul și emoțiile.'),
    // mediu
    e('Desenul care arată chipul altei persoane se numește...', null, 'portret', ['autoportret', 'peisaj'], 'Portretul arată chipul unei persoane. Dacă e chipul tău, e autoportret.'),
    e('😨 Ochii mari, larg deschiși, arată...', 'Ce emoție arată ochii mari, larg deschiși?', 'frica', ['bucuria', 'somnul'], 'Când ne speriem, ochii se deschid mult.'),
    e('Gura o desenăm între nas și...', null, 'bărbie', ['ochi', 'frunte'], 'Gura stă între nas și bărbie, mai aproape de nas.'),
    // de gândire
    e('Liniile în zigzag din jurul unui chip sugerează...', null, 'supărarea', ['liniștea', 'bucuria'], 'Zigzagul pare nervos, ca supărarea.'),
    e('Fiecare copil desenează o parte din același chip. Lucrarea este...', null, 'colectivă', ['de unul singur', 'în oglindă'], 'O lucrare colectivă o facem împreună, mai multe mâini pe aceeași foaie.'),
  ];
}
