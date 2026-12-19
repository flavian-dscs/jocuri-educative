// Educație civică, clasa a III-a (varianta Completă): Cum ne purtăm cu plantele și animalele – toate cele șapte
// perechi de atitudini din programă: atenție/neatenție, grijă/nepăsare, delicatețe/brutalitate, compasiune/lipsă de
// compasiune, curaj/frică, respect/lipsă de respect, iubire/ură; frica e firească, dar nu e un motiv să faci rău;
// plante și animale ocrotite, rezervații și parcuri naționale; capcane: iubirea care strânge prea tare, „salvarea”
// puiului de căprioară, mila fără prudență (nu atingem animale necunoscute, nu le dăm mâncarea noastră fără un adult);
// aplicăm: ariciul bolnav, ajutat împreună cu un adult; mici fapte de grijă acasă și în clasă.
// Întâmplare originală: „Ariciul din grădina bunicilor”, de Bali. Profesor: Bali.
import { FINAL, rand, randCuv, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl3-civica-ocrotim-vietuitoare-complet', baza: 'cl3-civica-ocrotim-vietuitoare', titlu: 'Cum ne purtăm cu plantele și animalele', icon: '🐾', clasa: 3, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['3-civica-atitudini-plante-animale'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const SAPTE = [
  ...randCuv([['p1', 'atenție'], ['p2', 'grijă'], ['p3', 'curaj'], ['p4', 'respect']], 270, { m: 20, bg: '#bbf7d0' }),
  ...randCuv([['p5', 'delicatețe'], ['p6', 'compasiune'], ['p7', 'iubire']], 340, { m: 20, bg: '#bbf7d0' }),
];
const GRADINA = [
  { k: 'gard', e: '🌳🍂', x: 120, y: 150, m: 80 },
  { k: 'sofia', e: '👧', l: 'Sofia', x: 300, y: 150, m: 100 },
  { k: 'arici', e: '🦔', l: 'ziua, clătinându-se', x: 490, y: 190, m: 70 },
];
const PERECHE = (bun, rau, eb, er, lb, lr, def, bgRau = '#fecaca') => [
  { k: 'pb', w: bun, box: true, bg: '#bbf7d0', m: 26, x: 160, y: 60 },
  { k: 'pr', w: rau, box: true, bg: bgRau, m: 26, x: 464, y: 60 },
  { k: 'eb', e: eb, l: lb, x: 160, y: 190, m: 84 },
  { k: 'er', e: er, l: lr, x: 464, y: 190, m: 84 },
  { k: 'def', w: def, box: true, bg: '#fde68a', m: 20, x: 312, y: 335 },
];
const ATENTIE = PERECHE('atenție', 'neatenție', '🐌', '👣', 'ocolesc melcul', 'calc straturile', 'Atenția: observ viețuitoarele și ce le trebuie.');
const GRIJA = PERECHE('grijă', 'nepăsare', '🥣', '🥀', 'apă proaspătă zilnic', 'planta uitată', 'Grija: le îngrijesc zi de zi, nu doar când am chef.');
const DELICAT = PERECHE('delicatețe', 'brutalitate', '🐹', '💢', 'mângâi ușor', 'strâng, trag, lovesc', 'Delicatețea: ating și vorbesc blând.');
const COMPASIUNE = PERECHE('compasiune', 'lipsă de compasiune', '🤲', '😆', 'chem un adult', 'râd de cel rănit', 'Compasiunea: simt ce simte și vreau să ajut.');
const CURAJ = PERECHE('curaj', 'frică', '🗣️', '😨', 'spun unui adult', 'firească', 'Curajul: fac binele, chiar dacă mi-e frică.', '#fde68a');
const RESPECT = PERECHE('respect', 'lipsă de respect', '🏔️', '🌳', 'las floarea de colț', 'scrijelesc copacii', 'Respectul: las viețuitoarele în locul lor.');
const IUBIRE = PERECHE('iubire', 'ură', '❤️', '🪨', 'le apăr și le îngrijesc', 'lovesc ce mă sperie', 'Iubirea se vede în fapte de grijă.');
const FAPTE = coloanaCuv([
  ['f1', 'Ionuț închide poarta, ca să nu iasă câinele.'],
  ['f2', 'Ana smulge lalelele din parc pentru un buchet.'],
  ['f3', 'Dani mângâie hamsterul încet, cu un deget.'],
  ['f4', 'Bogdan aruncă cu bulgări după porumbei.'],
], 70, { m: 19 }, 80);
const FAPTE_NUMITE = coloanaCuv([
  ['f1', 'poarta închisă: grijă'],
  ['f2', 'lalelele smulse: lipsă de respect'],
  ['f3', 'hamsterul mângâiat: delicatețe'],
  ['f4', 'bulgării aruncați: brutalitate'],
], 70, { m: 22 }, 80).map((o) => ({ ...o, bg: ['f1', 'f3'].includes(o.k) ? '#bbf7d0' : '#fecaca' }));
const HAMSTER = [
  { k: 'ham', e: '🐹', l: 'doarme ziua, se sperie ușor', x: 312, y: 130, m: 120 },
  { k: 'cap1', w: 'Iubesc ce îi trebuie lui, nu doar ce vreau eu.', box: true, bg: '#fde68a', m: 20, x: 312, y: 310 },
];
const PUI = [
  { k: 'iarba', e: '🌿🌿', x: 200, y: 160, m: 80 },
  { k: 'pui', e: '🦌', l: 'puiul ascuns în iarbă', x: 400, y: 160, m: 100 },
  { k: 'cap2', w: 'Nu-l atingem. Mama lui se întoarce.', box: true, bg: '#fde68a', m: 22, x: 312, y: 310 },
];
const CAINE = [
  { k: 'caine', e: '🐕', l: 'câine fără stăpân', x: 170, y: 150, m: 100 },
  { k: 'adult', e: '🧑', l: 'chem un adult', x: 454, y: 150, m: 100 },
  { k: 'cap3', w: 'Compasiune, dar în siguranță.', box: true, bg: '#fde68a', m: 24, x: 312, y: 310 },
];
const MANCARE = rand([['paine', '🍞', 'nu pentru rațe'], ['ciocolata', '🍫', 'otravă pentru câini'], ['urs', '🐻', 'nu îl hrănim']], 160, { m: 90 });
const ARICI = [
  { k: 'bunic', e: '👴', l: 'bunicul', x: 130, y: 140, m: 100 },
  { k: 'arici', e: '🦔', l: 'bolnav?', x: 312, y: 150, m: 80 },
  { k: 'tel', e: '📞', l: 'centru pentru animale', x: 494, y: 140, m: 70 },
  { k: 'nu', w: 'Nu-l atingem: are țepi și poate avea căpușe.', box: true, bg: '#fecaca', m: 20, x: 312, y: 310 },
];
const ARICI2 = [
  { k: 'apa', e: '🥣', l: 'apă, nu lapte', x: 160, y: 150, m: 90 },
  { k: 'arici', e: '🦔', x: 312, y: 160, m: 80 },
  { k: 'manusi', e: '🧤', l: 'voluntarii, cu mănuși', x: 464, y: 150, m: 90 },
  { k: 'vindecat', w: 'După trei săptămâni: înapoi, vindecat!', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 310 },
];
const MICI_FAPTE = [
  { k: 'frunze', e: '🍂🍂', l: 'culcuș pentru arici', x: 120, y: 130, m: 70 },
  { k: 'casuta', e: '🐦', l: 'căsuță pentru păsări', x: 312, y: 130, m: 80 },
  { k: 'vas', e: '💧', l: 'apă vara, pe balcon', x: 504, y: 130, m: 80 },
  { k: 'tabel', w: 'Cine udă florile clasei săptămâna asta?', box: true, bg: '#bae6fd', m: 21, x: 312, y: 300 },
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi aflăm pe larg cum ne purtăm cu plantele și animalele. Le descoperim pe rând șapte atitudini bune, fiecare cu opusul ei.', s: { obiecte: [{ k: 'labuta', e: '🐾', x: 312, y: 130, m: 120 }, ...SAPTE] } },
  { c: 'B', poza: 'arata', t: 'Întâi, o întâmplare. Într-o după-amiază de octombrie, Sofia se juca în grădina bunicilor. Lângă gard a văzut un arici care mergea încet și se clătina, în plină zi.', s: { obiecte: GRADINA } },
  { c: 'C', poza: 'gandeste', t: 'Eu l-aș fi luat în brațe și i-aș fi dat niște lapte!' },
  { c: 'B', poza: 'arata', t: 'Mulți copii ar vrea asta, pentru că le pasă. Și Sofia a vrut, dar întâi l-a strigat pe bunicul. La sfârșit aflăm ce a făcut bunicul și de ce laptele nu era o idee bună.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Prima pereche: atenție sau neatenție. Cel atent observă viețuitoarele din jur. După ploaie, ocolește melcii de pe trotuar. Cel neatent calcă straturile de flori fără să-și dea seama.', s: { obiecte: ATENTIE } },
  { c: 'B', poza: 'arata', t: 'A doua pereche: grijă sau nepăsare. Grija înseamnă să îngrijești o ființă zi de zi, chiar și când ai altceva de făcut. Nepăsarea nu vrea să facă rău, dar planta uitată se usucă la fel.', s: { obiecte: GRIJA } },
  { c: 'B', q: { text: 'E caniculă, iar castronul cu apă al cățelului e gol. Ce faci?', var: ['îi pun apă proaspătă', 'las pe mâine', 'aștept să latre'], corect: 'îi pun apă proaspătă', bine: 'Bravo! Ai observat și ai făcut ceva imediat. Pe căldură, un animal fără apă se îmbolnăvește repede.', rau: 'Cățelul nu poate aștepta. Pe căldură are nevoie de apă proaspătă acum, nu mâine.' } },
  { c: 'B', poza: 'arata', t: 'A treia pereche: delicatețe sau brutalitate. Delicatețea înseamnă să atingi și să vorbești blând. Brutalitatea înseamnă să strângi, să tragi de coadă sau să lovești. Pentru un animal mic, o mână prea grea doare.', s: { obiecte: DELICAT } },
  { c: 'B', poza: 'arata', t: 'A patra pereche: compasiune sau lipsă de compasiune. Compasiunea înseamnă să simți ce simte o ființă care suferă și să vrei s-o ajuți. Cine râde de un câine care șchiopătează nu are compasiune.', s: { obiecte: COMPASIUNE } },
  { c: 'B', q: { text: 'Niște copii râd de un porumbel cu aripa rănită. Ce le lipsește?', var: ['compasiunea', 'curajul', 'atenția'], corect: 'compasiunea', bine: 'Corect! Cine are compasiune nu râde de suferință. Cheamă un adult, ca porumbelul să fie ajutat.', rau: 'Copiii au observat porumbelul, deci atenție au avut. Le lipsește compasiunea: nu simt ce simte pasărea rănită.' } },
  { c: 'B', poza: 'arata', t: 'A cincea pereche: curaj sau frică. Frica de unele animale e firească și chiar ne apără. Curajul nu înseamnă să atingi un câine necunoscut. Înseamnă să faci binele chiar dacă ți-e frică, de exemplu să spui unui adult că cineva chinuie un animal.', s: { obiecte: CURAJ } },
  { c: 'C', poza: 'gandeste', t: 'Mie mi-e frică de păianjeni. Uneori îmi vine să-i strivesc.' },
  { c: 'B', poza: 'arata', t: 'Nu e nicio rușine să-ți fie frică. Poți să te îndepărtezi sau să rogi un adult să-l scoată afară, cu un pahar și o foaie. Frica e în regulă, dar nu e un motiv să faci rău.' },
  { c: 'B', poza: 'arata', t: 'A șasea pereche: respect sau lipsă de respect. Respectul înseamnă să lași viețuitoarele să trăiască în locul lor: nu scrijelești copacii și nu culegi floarea de colț, ocrotită de lege. În rezervații și parcuri naționale, toate viețuitoarele sunt ocrotite.', s: { obiecte: RESPECT } },
  { c: 'B', poza: 'arata', t: 'Ultima pereche: iubire sau ură. Iubirea pentru viețuitoare se vede în fapte: le îngrijești, le aperi, le admiri. Ura e să faci rău unei ființe doar pentru că ți se pare urâtă sau te sperie. Nicio viețuitoare nu merită ura noastră.', s: { obiecte: IUBIRE } },
  { c: 'B', q: { text: 'Pe o potecă de munte, vezi un șarpe. Ce faci?', var: ['mă opresc lângă un adult', 'arunc cu pietre', 'încerc să-l prind'], corect: 'mă opresc lângă un adult', bine: 'Bravo! Unii șerpi sunt veninoși, așa că păstrăm distanța. Adultul vă arată pe unde să-l ocoliți, iar șarpele își vede de drum.', rau: 'Șarpele nu merită ură, dar nici nu-l atingem: unii șerpi sunt veninoși. Te oprești lângă un adult și îl ocoliți de departe.' } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt patru fapte. Spune-mi ce atitudine arată fiecare.', s: { obiecte: FAPTE } },
  { c: 'C', poza: 'gandeste', t: 'Poarta închisă arată grijă, iar hamsterul mângâiat încet arată delicatețe. Lalelele smulse și bulgării sunt fapte urâte.' },
  { c: 'B', poza: 'arata', t: 'Ai recunoscut bine faptele bune. Pe celelalte două le putem numi mai exact. Lalelele smulse din parc arată lipsă de respect, iar bulgării aruncați după porumbei arată brutalitate.', s: { obiecte: FAPTE_NUMITE } },
  { c: 'B', q: { text: 'Florin uită trei zile la rând să-și hrănească peștișorii. Ce arată?', var: ['nepăsare', 'delicatețe', 'curaj'], corect: 'nepăsare', bine: 'Corect! Florin nu vrea să le facă rău, dar peștișorii suferă din cauza nepăsării lui.', rau: 'Când uiți zile la rând de o ființă care depinde de tine, asta e nepăsare. Peștișorii suferă.' } },
  { c: 'B', q: { text: 'Ce atitudine arată un copil care ocolește un furnicar pe potecă?', var: ['atenție', 'frică', 'ură'], corect: 'atenție', bine: 'Bravo! A observat furnicarul și a avut grijă să nu-l strice. Asta e atenție.', rau: 'Copilul a observat furnicarul și l-a ocolit. Asta arată atenție față de viețuitoarele mici.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: iubirea care strânge prea tare. Unii copii își țin hamsterul în brațe ore întregi și îl trezesc ziua ca să se joace. Dar hamsterul doarme ziua și se sperie ușor. Iubirea adevărată ține cont de ce îi trebuie animalului.', s: { obiecte: HAMSTER } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: salvarea care face rău. Primăvara, unii oameni găsesc în iarbă un pui de căprioară singur și îl iau acasă. De fapt, mama lui l-a ascuns acolo și se întoarce să-l hrănească. Un pui atins sau luat poate rămâne fără mamă.', s: { obiecte: PUI } },
  { c: 'B', q: { text: 'Găsești în iarbă un pui de căprioară singur. Ce faci?', var: ['plec și spun unui adult', 'îl iau acasă', 'îl mângâi puțin'], corect: 'plec și spun unui adult', bine: 'Corect! Nu-l atingi și te îndepărtezi, ca mama lui să se poată întoarce. Dacă puiul pare rănit, adultul cere ajutorul unor specialiști.', rau: 'Puiul nu e abandonat: mama lui se întoarce. Nu-l atingem și nu-l luăm. Plecăm și îi spunem unui adult.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: mila fără prudență. Un câine fără stăpân pare trist și vrei să-l mângâi. Dar nu știi dacă e bolnav sau speriat, iar un câine speriat poate mușca. Compasiunea o arăți în siguranță: nu-l atingi și chemi un adult.', s: { obiecte: CAINE } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îi arunc doar ceva de mâncare, de departe?' },
  { c: 'B', poza: 'arata', t: 'Întrebi întâi un adult. Mâncarea noastră poate face rău animalelor: pâinea nu e bună pentru rațe, iar ciocolata e otravă pentru câini. Iar animalele sălbatice hrănite de oameni se apropie de case și ajung în pericol.', s: { obiecte: MANCARE } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum, ariciul Sofiei. Bunicul a spus: Nu-l atingem, are țepi și poate avea căpușe. Ariciul umblă de obicei noaptea, așa că unul care se clatină ziua poate fi bolnav. Apoi a sunat la un centru pentru animale sălbatice.', s: { obiecte: ARICI } },
  { c: 'B', poza: 'arata', t: 'Până au venit voluntarii, Sofia a pus lângă arici un castron puțin adânc, cu apă. Lapte nu, pentru că laptele îi face rău ariciului la burtă. Voluntarii l-au luat cu mănuși, iar după trei săptămâni l-au adus înapoi, vindecat.', s: { obiecte: ARICI2 } },
  { c: 'B', q: { text: 'Ce atitudini a arătat Sofia?', var: ['compasiune și prudență', 'brutalitate', 'nepăsare'], corect: 'compasiune și prudență', bine: 'Exact! I-a păsat de arici, dar nu l-a atins și a cerut ajutorul unui adult. Așa arată compasiunea în siguranță.', rau: 'Sofia nu a fost nici brutală, nici nepăsătoare. A avut compasiune și prudență: n-a atins ariciul și l-a chemat pe bunicul.' } },
  { c: 'B', poza: 'arata', t: 'Bunicul a mai făcut ceva: a lăsat în colțul grădinii o grămadă de frunze și crengi, unde ariciul își poate face culcuș pentru iarnă. Grija se arată și prin fapte mici: o căsuță pentru păsări sau un vas cu apă pe balcon, vara.', s: { obiecte: MICI_FAPTE } },
  { c: 'C', poza: 'bucuros', t: 'În clasă putem face un tabel cu cine udă florile în fiecare săptămână!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bună idee! Așa grija devine o obișnuință a întregii clase, nu doar a unui singur copil. Iar florile nu mai depind de cine își amintește de ele.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum ne purtăm cu plantele și animalele.', s: { obiecte: [], card: { titlu: '⭐ Cum ne purtăm cu viețuitoarele', randuri: ['Atenție și grijă: observ ce le trebuie și le îngrijesc zilnic.', 'Delicatețe, nu brutalitate: mă port blând și nu le rănesc.', 'Compasiune cu prudență: nu ating animale necunoscute și chem un adult.', 'Respect: las plantele și animalele sălbatice la locul lor.', 'Curaj și iubire: fac binele chiar dacă mi-e frică și nu urăsc nicio viețuitoare.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne purtăm cu viețuitoarele cu atenție, grijă, delicatețe, compasiune, curaj, respect și iubire.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este opusul delicateții?', null, 'brutalitatea', ['grija', 'atenția']),
    b('Ce faci cu o floare de colț văzută pe munte?', null, 'o admir și o las', ['o culeg', 'o rup']),
    b('Un câine necunoscut vine spre tine. Ce faci?', null, 'nu-l ating, chem un adult', ['îl mângâi', 'fug spre el'], 'Nu atingem animale necunoscute. Ne oprim lângă un adult.'),
    // mediu
    e('Care este opusul grijii?', null, 'nepăsarea', ['iubirea', 'curajul'], 'Grija înseamnă să îngrijești zi de zi. Opusul ei este nepăsarea.'),
    e('Ce înseamnă să ai compasiune?', null, 'simt ce simte și ajut', ['nu-mi pasă', 'râd de cel rănit'], 'Compasiunea înseamnă să simți suferința altei ființe și să vrei s-o ajuți.'),
    e('Ce e bine să-i dai unui arici?', null, 'apă', ['lapte', 'ciocolată'], 'Laptele îi face rău ariciului. Îi lăsăm doar apă, iar un adult cere ajutor.'),
    // de gândire
    e('Un copil se teme de păianjeni. Ce e bine să facă?', null, 'roagă un adult să-l scoată', ['îl strivește', 'îl prinde cu mâna'], 'Frica e firească, dar nu e un motiv să faci rău.'),
    e('Un pui de căprioară stă singur în iarbă. De ce nu-l luăm acasă?', null, 'mama lui se întoarce', ['e prea greu', 'nu are nume'], 'Mama ascunde puiul și se întoarce să-l hrănească. Nu-l atingem.'),
  ];
}
