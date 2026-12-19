// Limba și literatura română, clasa a IV-a (varianta Completă): textul descriptiv de tip portret, pe larg – termenii
// (textul descriptiv, portretul, trăsăturile fizice și morale, autoportretul); portretul scris față de fotografie;
// cum ne conduce autorul privirea; exagerarea care scoate în lumină un detaliu; portretul în mișcare (gesturi, vorbe,
// glas); cele două drumuri ale trăsăturilor morale (spuse direct de autor sau descoperite din fapte și vorbe); ochii
// autorului (rază de soare); portretul în versuri; fișa portretului (Cine este? Cum arată? Cum este? Ce simte
// autorul?); capcane: judecăm după înfățișare, confundăm ce simte autorul cu ce simte personajul, trecem peste
// detaliul care spune ceva, credem că omul are o singură trăsătură; aplicăm: autoportretul (persoana întâi, sincer)
// și concluzii despre persoana descrisă. Varianta De bază: cl4-portretul.
// Texte originale: „Doamna Veta, poștărița”, poezia „Frățiorul meu” și autoportretul Irinei, de Bipo. Profesor: Bipo.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-portretul-complet', baza: 'cl4-portretul', titlu: 'Textul descriptiv de tip portret', icon: '🖼️', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-portretul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const lumina = (lista, chei) => cu(lista, chei, { lumina: true, bg: '#fde68a' });
const FOTO = [
  { k: 'foto', e: '📷', x: 160, y: 110, m: 90 },
  { k: 'carte', e: '📖', x: 464, y: 110, m: 90 },
  { k: 'fw', w: 'fotografia: o clipă', l: 'doar cum arată', box: true, bg: '#e2e8f0', m: 20, x: 160, y: 250 },
  { k: 'cw', w: 'portretul scris', l: 'arată, mișcă, simte', box: true, bg: '#bbf7d0', m: 20, x: 464, y: 250 },
];
const TERMENI = coloanaCuv([
  ['m1', 'textul descriptiv: arată cum este cineva sau ceva'],
  ['m2', 'portretul: descrierea unei persoane'],
  ['m3', 'portretul fizic: trăsăturile care se văd'],
  ['m4', 'portretul moral: trăsăturile de caracter'],
], 80, { m: 19, bg: '#e0f2fe' }, 76);
const titlu = { k: 'tt', w: 'Doamna Veta, poștărița', x: 312, y: 34, m: 26, c: '#fde68a' };
const T1 = [titlu, ...coloanaCuv([
  ['v0', 'Dimineața, doamna Veta trece prin sat pe bicicletă.'],
  ['v1', 'E mărunțică și iute ca o vrabie,'],
  ['v2', 'cu obrajii roșii de vânt.'],
  ['v3', 'Sub basca albastră îi scapă câteva bucle cărunte.'],
  ['v4', 'Pe umăr poartă o geantă de piele, mai grea decât ea.'],
], 96, { m: 17 }, 52), { k: 'bic', e: '🚲', x: 312, y: 360, m: 50 }];
const T2 = [titlu, ...coloanaCuv([
  ['v5', 'Sună din clopoțel și strigă vesel: „Aveți scrisoare!”'],
  ['v6', 'Bunicii Maria, care nu mai vede bine,'],
  ['v7', 'îi citește scrisorile cu voce tare.'],
  ['v8', 'E răbdătoare și nu se plânge niciodată de ger.'],
  ['v9', 'Pentru mine, odată cu scrisorile,'],
  ['v10', 'doamna Veta aduce și o rază de soare.'],
], 90, { m: 17 }, 50)];
const MISCARE = [
  { k: 'g1', e: '🚲', x: 110, y: 110, m: 70 }, { k: 'g2', e: '🔔', x: 312, y: 110, m: 70 }, { k: 'g3', e: '🗣️', x: 514, y: 110, m: 70 },
  { k: 'h1', w: 'gesturi', l: 'trece pe bicicletă', box: true, bg: '#fde68a', m: 22, x: 110, y: 250 },
  { k: 'h2', w: 'mișcări', l: 'sună din clopoțel', box: true, bg: '#fde68a', m: 22, x: 312, y: 250 },
  { k: 'h3', w: 'vorbe, glas', l: 'strigă vesel', box: true, bg: '#fde68a', m: 22, x: 514, y: 250 },
];
const DRUMURI = [
  { k: 'u0', w: 'Cum aflu cum este?', m: 26, c: '#fde68a', x: 312, y: 50 },
  { k: 'u1', w: 'spus direct', l: 'E răbdătoare.', box: true, bg: '#bfdbfe', m: 24, x: 160, y: 160 },
  { k: 'u2', w: 'descoperit din fapte', l: 'citește scrisorile bunicii', box: true, bg: '#bbf7d0', m: 24, x: 464, y: 160 },
  { k: 'u3', e: '🗨️', x: 160, y: 300, m: 70 }, { k: 'u4', e: '🔍', x: 464, y: 300, m: 70 },
];
const FRATE = [
  { k: 'pt', w: 'Frățiorul meu', x: 312, y: 40, m: 26, c: '#fde68a' },
  { k: 'pa', w: 'de Bipo', x: 312, y: 72, m: 15, c: '#e2e8f0' },
  ...['Frățiorul meu cel mic', 'Nu se teme de nimic.', 'Are ochii ca alunele', 'Și obrajii ca merele.', 'Cade-n iarbă, nu se plânge,', 'Ci se scoală și ne-ajunge.'].map((w, i) => ({ k: `f${i}`, w, x: 312, y: 116 + i * 40 + (i > 1 ? 8 : 0) + (i > 3 ? 8 : 0), m: 21, c: '#fff' })),
];
const versuri = (chei) => cu(FRATE, chei, { lumina: true, c: '#fde68a' });
const FISA = [
  { k: 'q0', w: 'Fișa portretului', m: 24, c: '#fde68a', x: 312, y: 40 },
  ...coloanaCuv([['q1', 'Cine este?'], ['q2', 'Cum arată?'], ['q3', 'Cum este?'], ['q4', 'Ce simte autorul?']], 110, { m: 19, bg: '#bfdbfe' }, 72, 140),
  ...coloanaCuv([['a1', 'frățiorul cel mic'], ['a2', 'ochi ca alunele, obraji ca merele'], ['a3', 'curajos, nu renunță'], ['a4', 'drag și mândrie']], 110, { m: 18, bg: '#bbf7d0' }, 72, 430),
];
const capcana = (e, w, bg = '#fecdd3') => [{ k: 'cpe', e, x: 312, y: 110, m: 90 }, { k: 'cpw', w, box: true, bg, m: 19, x: 312, y: 260 }];
const AUTO = [
  { k: 'at', w: 'Eu, Irina', x: 312, y: 40, m: 26, c: '#fde68a' },
  ...coloanaCuv([
    ['a0', 'Mă numesc Irina și am zece ani.'],
    ['a1', 'Am părul castaniu, prins mereu în două codițe.'],
    ['a2', 'Pe nas am pistrui, ca firimiturile de scorțișoară.'],
    ['a3', 'Îmi place să construiesc rachete din cutii de carton.'],
    ['a4', 'Uneori mă grăbesc, dar termin tot ce încep.'],
  ], 100, { m: 17 }, 56),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi citim pe larg textul descriptiv de tip portret. Vom afla cum îl construiește autorul și ce putem descoperi noi, cititorii, dintr-un portret.' },
  { c: 'C', poza: 'gandeste', t: 'Un portret scris e ca o fotografie făcută din cuvinte?' },
  { c: 'B', poza: 'arata', t: 'Aproape. Fotografia prinde o singură clipă și arată doar cum arată cineva. Portretul scris ne arată și cum se mișcă omul, cum vorbește, cum este și ce simte autorul pentru el.', s: { obiecte: FOTO } },
  { c: 'B', poza: 'arata', t: 'Iată termenii lecției. Textul descriptiv ne arată cum este cineva sau ceva. Când descrie o persoană, se numește portret. Portretul fizic adună trăsăturile care se văd, iar portretul moral, trăsăturile de caracter.', s: { obiecte: TERMENI } },
  { c: 'B', q: { text: '„Are bucle cărunte.” Ce fel de trăsătură este?', rostit: 'Are bucle cărunte. Ce fel de trăsătură este?', var: ['fizică', 'morală'], corect: 'fizică', bine: 'Corect! Buclele cărunte se văd cu ochii, deci țin de portretul fizic.', rau: 'Buclele se văd cu ochii. Trăsăturile care se văd țin de portretul fizic.' }, s: { obiecte: cu(TERMENI, 'm3', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă portretul scris de mine: Doamna Veta, poștărița. Dimineața, doamna Veta trece prin sat pe bicicletă. E mărunțică și iute ca o vrabie, cu obrajii roșii de vânt.', s: { obiecte: lumina(T1, ['v0', 'v1', 'v2']) } },
  { c: 'B', poza: 'arata', t: 'Sub basca albastră îi scapă câteva bucle cărunte. Pe umăr poartă o geantă de piele, mai grea decât ea.', s: { obiecte: lumina(T1, ['v3', 'v4']) } },
  { c: 'B', poza: 'arata', t: 'Autorul ne conduce privirea. Întâi o vedem de departe, pe bicicletă. Apoi ne apropiem: obrajii, basca, buclele. La sfârșit vedem geanta grea de pe umăr.' },
  { c: 'B', q: { text: 'Cu ce o compară autorul pe doamna Veta?', rostit: null, var: ['cu o vrabie', 'cu o bicicletă', 'cu o geantă'], corect: 'cu o vrabie', bine: 'Bravo! Vrabia e mică și se mișcă repede. O singură comparație ne arată și mărimea poștăriței, și iuțeala ei.', rau: 'Caută cuvântul ca: iute ca o vrabie. Vrabia ne arată o femeie mică și iute.' }, s: { obiecte: lumina(T1, 'v1') } },
  { c: 'B', poza: 'arata', t: 'Ai observat geanta mai grea decât ea? E o mică exagerare. Autorul o folosește ca să vedem cât de mărunțică e poștărița și cât de mult duce în fiecare zi.', s: { obiecte: lumina(T1, 'v4') } },
  { c: 'B', poza: 'arata', t: 'Acum partea a doua. Sună din clopoțel și strigă vesel: Aveți scrisoare! Bunicii Maria, care nu mai vede bine, îi citește scrisorile cu voce tare.', s: { obiecte: lumina(T2, ['v5', 'v6', 'v7']) } },
  { c: 'B', poza: 'arata', t: 'Portretul s-a pus în mișcare. Nu mai vedem doar chipul, ci și gesturile, mișcările și glasul. Un portret în mișcare ne face să credem că omul e chiar lângă noi.', s: { obiecte: MISCARE } },
  { c: 'B', poza: 'arata', t: 'Ascultă finalul. E răbdătoare și nu se plânge niciodată de ger. Pentru mine, odată cu scrisorile, doamna Veta aduce și o rază de soare.', s: { obiecte: lumina(T2, ['v8', 'v9', 'v10']) } },
  { c: 'B', poza: 'arata', t: 'Trăsăturile morale ajung la noi pe două drumuri. Uneori autorul ni le spune direct: e răbdătoare. Alteori le descoperim singuri, din fapte și din vorbe: le citește scrisorile celor care nu mai văd bine.', s: { obiecte: DRUMURI } },
  { c: 'B', q: { text: 'Cum aflăm că doamna Veta e bună la suflet?', rostit: null, var: ['dintr-o faptă', 'autorul ne spune direct'], corect: 'dintr-o faptă', bine: 'Corect! Textul nu scrie cuvintele bună la suflet. Le-am descoperit din fapta ei: îi citește bunicii scrisorile.', rau: 'Caută în text cuvintele bună la suflet: nu sunt acolo. Le descoperim din fapta ei, scrisorile citite bunicii.' }, s: { obiecte: cu(DRUMURI, 'u2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și ultimul rând? O rază de soare nu se aduce în geantă. Autorul vrea să spună că doamna Veta aduce bucurie. Din astfel de cuvinte aflăm ce simte cel care scrie.', s: { obiecte: lumina(T2, ['v9', 'v10']) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Un portret poate fi scris și în versuri. Ascultă poezia mea, Frățiorul meu. Frățiorul meu cel mic nu se teme de nimic. Are ochii ca alunele și obrajii ca merele. Cade-n iarbă, nu se plânge, ci se scoală și ne-ajunge.', s: { obiecte: FRATE } },
  { c: 'C', poza: 'bucuros', t: 'E tot un portret! Îl văd: mic, cu ochi căprui și rotunzi și obraji roșii.' },
  { c: 'B', q: { text: 'Care vers face parte din portretul fizic?', rostit: null, var: ['Are ochii ca alunele', 'Nu se teme de nimic', 'Ci se scoală și ne-ajunge'], corect: 'Are ochii ca alunele', bine: 'Bravo! Ochii se văd: e o trăsătură fizică, iar comparația cu alunele ne arată ochi căprui și rotunzi.', rau: 'Celelalte două versuri spun cum este și ce face frățiorul. Ochii ca alunele se văd: sunt portret fizic.' }, s: { obiecte: versuri(['f2', 'f3']) } },
  { c: 'B', q: { text: 'Ce trăsătură arată ultimele două versuri?', rostit: null, var: ['nu renunță', 'e plângăcios', 'e leneș'], corect: 'nu renunță', bine: 'Corect! Cade, dar nu plânge și se ridică să ne prindă din urmă. Fapta ne arată un copil care nu renunță.', rau: 'Recitește: cade-n iarbă, nu se plânge, ci se scoală și ne-ajunge. Cine face așa nu renunță.' }, s: { obiecte: versuri(['f4', 'f5']) } },
  { c: 'C', poza: 'gandeste', t: 'Nu se teme de nimic este spus direct. Iar că nu renunță descopăr eu, din ce face.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Ca să nu pierdem nimic, adunăm totul în fișa portretului. Răspundem la patru întrebări: cine este, cum arată, cum este și ce simte autorul.', s: { obiecte: FISA } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: judecăm un om după înfățișare. Un vecin cu sprâncene groase și glas aspru poate fi cel mai săritor om din bloc. Caracterul îl aflăm din fapte, nu din chip.', s: { obiecte: capcana('🧔', 'Un chip încruntat nu ne spune cum este omul.') } },
  { c: 'B', q: { text: '„Domnul Pop e mereu încruntat, dar i-a reparat lui Radu bicicleta, fără să-i ceară nimic.” Cum este domnul Pop?', rostit: 'Domnul Pop e mereu încruntat, dar i-a reparat lui Radu bicicleta, fără să-i ceară nimic. Cum este domnul Pop?', var: ['săritor', 'rău', 'supărat pe toți'], corect: 'săritor', bine: 'Bravo! Încruntarea ține de chip. Fapta, adică bicicleta reparată fără plată, ne arată un om săritor.', rau: 'Încruntarea ține doar de chip. Fapta lui contează: a reparat bicicleta fără să ceară nimic. E un om săritor.' }, s: { obiecte: capcana('🚲', 'Domnul Pop e încruntat, dar repară bicicleta lui Radu.', '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: confundăm ce simte autorul cu ce simte personajul. Bucuria din ultimul rând e a celui care scrie, nu a poștăriței. Ne întrebăm mereu: cine simte asta?', s: { obiecte: capcana('☀️', 'Pentru mine, aduce o rază de soare.', '#fde68a') } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: trecem repede peste un detaliu care pare doar fizic. De multe ori, autorul l-a ales ca să ne spună ceva despre om.', s: { obiecte: capcana('🎨', 'Avea mâinile mereu pătate de vopsea.', '#bfdbfe') } },
  { c: 'B', q: { text: '„Avea mâinile mereu pătate de vopsea.” Ce aflăm despre acest om?', rostit: 'Avea mâinile mereu pătate de vopsea. Ce aflăm despre acest om?', var: ['îi place să picteze', 'e foarte înalt', 'e supărat'], corect: 'îi place să picteze', bine: 'Corect! Petele de vopsea sunt un detaliu fizic, dar ne spun că pictează des, deci îi place să picteze.', rau: 'Ne gândim de unde vin petele de vopsea: din pictat. Detaliul ne arată că îi place să picteze.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană: credem că un om are o singură trăsătură. Doamna Veta e și harnică, și răbdătoare, și veselă. Un portret bun ne arată mai multe fețe ale omului.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un autoportret, adică portretul pe care și-l face cineva singur. Îl scrie la persoana întâi: sunt, am, îmi place. Ascultă: Mă numesc Irina și am zece ani. Am părul castaniu, prins mereu în două codițe.', s: { obiecte: lumina(AUTO, ['a0', 'a1']) } },
  { c: 'B', poza: 'arata', t: 'Pe nas am pistrui, ca firimiturile de scorțișoară. Îmi place să construiesc rachete din cutii de carton. Uneori mă grăbesc, dar termin tot ce încep.', s: { obiecte: lumina(AUTO, ['a2', 'a3', 'a4']) } },
  { c: 'B', q: { text: 'De unde știm că textul este un autoportret?', rostit: null, var: ['Irina vorbește despre sine', 'are o comparație', 'are un titlu'], corect: 'Irina vorbește despre sine', bine: 'Bravo! Irina se descrie singură, la persoana întâi: mă numesc, am, îmi place. Acesta este autoportretul.', rau: 'Comparații și titluri au și alte texte. Aici Irina vorbește despre sine, la persoana întâi: este un autoportret.' } },
  { c: 'B', q: { text: 'Ce concluzie tragi despre Irina?', rostit: null, var: ['e creativă și perseverentă', 'e leneșă', 'nu-i place nimic'], corect: 'e creativă și perseverentă', bine: 'Corect! Rachetele din carton arată că e creativă. Iar faptul că termină tot ce începe arată că e perseverentă.', rau: 'Leagă faptele: construiește rachete din carton, deci e creativă. Termină tot ce începe, deci e perseverentă.' }, s: { obiecte: lumina(AUTO, ['a3', 'a4']) } },
  { c: 'B', poza: 'arata', t: 'Ai observat că Irina spune și un lucru pe care vrea să-l îndrepte? Uneori se grăbește. Un autoportret bun e sincer: nu ne arată doar ce e frumos.' },
  { c: 'C', poza: 'gandeste', t: 'Aș vrea să citesc și alte portrete. Unde le găsesc?' },
  { c: 'B', poza: 'bucuros', t: 'În povești și în cărțile pentru copii, autorii fac portrete personajelor. Data viitoare când citești, oprește-te la un portret și completează fișa lui.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce aflăm dintr-un text descriptiv de tip portret.', s: { obiecte: [], card: { titlu: '⭐ Textul descriptiv de tip portret', randuri: ['Portretul fizic: trăsăturile care se văd.', 'Portretul moral: spus direct sau descoperit din fapte.', 'Gesturile, vorbele și glasul pun portretul în mișcare.', 'Cuvintele alese arată ce simte autorul.', 'Autoportretul: cineva se descrie pe sine.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portretul fizic arată cum este omul la înfățișare, iar portretul moral arată caracterul lui.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Cum se numește textul descriptiv care prezintă o persoană?', null, 'portret', ['scrisoare', 'reclamă'], 'Descrierea unei persoane se numește portret.'),
    b('„Are pistrui pe nas.” Ce fel de trăsătură este?', 'Are pistrui pe nas. Ce fel de trăsătură este?', 'fizică', ['morală'], 'Pistruii se văd cu ochii.'),
    b('Ce arată portretul moral?', null, 'cum este persoana', ['cum arată persoana', 'unde locuiește persoana']),
    // mediu
    e('Cum se numește portretul în care cineva se descrie pe sine?', null, 'autoportret', ['fișă', 'reclamă'], 'Autoportretul se scrie la persoana întâi.'),
    e('„Le dă porumbeilor firimituri în fiecare dimineață.” Ce trăsătură descoperim?', 'Le dă porumbeilor firimituri în fiecare dimineață. Ce trăsătură descoperim?', 'e grijuliu', ['e înalt', 'e grăbit'], 'Trăsătura morală o descoperim din faptă.'),
    e('Care rând este dintr-un portret, nu dintr-o fișă?', null, 'Ochii ei sunt negri ca mura.', ['Vârsta: nouă ani.', 'Clasa a patra.'], 'Portretul alege cuvinte și comparații care ne fac să vedem omul.'),
    // de gândire
    e('„Avea glasul aspru, dar ochii i se umezeau la fiecare poveste tristă.” Ce concluzie tragi?', 'Avea glasul aspru, dar ochii i se umezeau la fiecare poveste tristă. Ce concluzie tragi?', 'e sensibil', ['e rău', 'e plictisit'], 'Nu judecăm după glas: ochii umezi ne arată sufletul omului.'),
    e('„Pentru mine, bunica e ca o pâine caldă.” Ce simte autorul?', 'Pentru mine, bunica e ca o pâine caldă. Ce simte autorul?', 'drag și căldură', ['teamă', 'plictiseală'], 'Comparația aleasă de autor arată ce simte el.'),
  ];
}
