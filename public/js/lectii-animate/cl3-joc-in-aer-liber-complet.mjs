// Joc și mișcare, clasa a III-a (varianta Completă): jocul în aer liber doar în locuri sigure, departe de stradă,
// cu un adult care supraveghează; mișcarea ușoară, moderată și intensă, testul vorbirii, jocurile cu sărituri care
// întăresc oasele; regulile jocurilor tradiționale (șotronul, leapșa, de-a v-ați ascunselea,
// rațele și vânătorii) și locurile în care nu ne jucăm; vremea și furtuna; aplicăm: excursia (rucsacul, marcajele
// turistice, colegul de drum, rătăcirea, numărul unu-unu-doi, natura ocrotită) și planul unei zile libere. Profesor: Iepu.
import { FINAL, coloanaCuv, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl3-joc-in-aer-liber-complet', baza: 'cl3-joc-in-aer-liber', titlu: 'Jocuri în aer liber și în excursii', icon: '🌳', clasa: 3, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['3-joc-miscare-joc-in-aer-liber'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 22) => ({ k, w, box: true, bg, m, x, y });
const SIGUR = rand([['loc', '🏞️', 'loc sigur'], ['strada', '🚫', 'departe de stradă'], ['adult', '🧑‍🏫', 'un adult supraveghează']], 160, { m: 90 });
const INTENS = [
  et('u', 'Ușoară: mers la pas', 312, 90, '#dcfce7', 24),
  et('mo', 'Moderată: mers repede, bicicletă', 312, 180, '#fef9c3', 24),
  et('in', 'Intensă: leapșa, fotbal, coarda', 312, 270, '#fecaca', 24),
];
const VORBIRE = coloanaCuv([['v1', 'Pot vorbi, dar nu pot cânta: moderat'], ['v2', 'Spun doar câteva cuvinte: intens']], 140, { m: 22, bg: '#e0f2fe' }, 100);
// șotronul: 1, 2, 3 singure, 4-5 duble, 6 singur, 7-8 duble (desenat de jos în sus)
const sp = (k, w, x, y) => ({ k, w, box: true, bg: '#f1f5f9', m: 24, x, y });
const SOTRON = [
  sp('s1', '1', 312, 370), sp('s2', '2', 312, 320), sp('s3', '3', 312, 270),
  sp('s4', '4', 282, 220), sp('s5', '5', 342, 220), sp('s6', '6', 312, 170),
  sp('s7', '7', 282, 120), sp('s8', '8', 342, 120),
  { k: 'pi', e: '🪨', m: 34, x: 420, y: 370, l: 'piatra plată' },
  { k: 'cop', e: '🧒', m: 70, x: 150, y: 300 },
];
const LEAPSA = [{ k: 'l1', e: '🏃', m: 80, x: 180, y: 190, l: 'are leapșa' }, { k: 'l2', e: '🏃‍♀️', m: 80, x: 420, y: 150 }];
const ASCUNS = rand([['masina', '🚗', 'în mașini'], ['tomberon', '🗑️', 'în tomberoane'], ['apa', '🌊', 'lângă apă'], ['santier', '🚧', 'pe șantiere']], 170, { m: 70, tai: true });
const RATE = [
  et('teren', 'teren pentru rațe', 312, 200, '#e0f2fe', 22),
  ...[[240, 150], [380, 150], [312, 250], [220, 260], [400, 260]].map(([x, y], i) => ({ k: `r${i}`, e: '🦆', m: 44, x, y })),
  ...[160, 312, 464].map((x, i) => ({ k: `vs${i}`, e: '🧒', m: 44, x, y: 60, l: 'vânător' })),
  ...[160, 312, 464].map((x, i) => ({ k: `vj${i}`, e: '👧', m: 44, x, y: 350, l: 'vânător' })),
  { k: 'mg', e: '🟠', m: 30, x: 200, y: 90, l: 'minge moale' },
];
const LOCURI = [
  et('bun', 'Locuri bune', 160, 60, '#bbf7d0'),
  et('b1', 'curtea școlii', 160, 140, '#dcfce7'), et('b2', 'terenul de joacă', 160, 210, '#dcfce7'), et('b3', 'parcul, departe de stradă', 160, 280, '#dcfce7', 19),
  et('rau', 'Locuri interzise', 464, 60, '#fecaca'),
  et('n1', 'strada și parcarea', 464, 140, '#fee2e2'), et('n2', 'malul apei, gheața', 464, 210, '#fee2e2'), et('n3', 'șantierul, calea ferată', 464, 280, '#fee2e2', 19),
];
const VREME = [
  et('vara', 'VARA', 160, 60, '#fde68a', 24),
  ...[['palarie', '👒', 120], ['apa', '💧', 200]].map(([k, e, x]) => ({ k, e, m: 56, x, y: 150 })),
  et('pr', 'fără soare puternic la prânz', 160, 240, '#fef9c3', 18),
  et('iarna', 'IARNA', 464, 60, '#bfdbfe', 24),
  et('st1', 'strat lângă piele', 464, 140, '#dbeafe', 18), et('st2', 'strat care încălzește', 464, 200, '#dbeafe', 18), et('st3', 'strat contra vântului', 464, 260, '#dbeafe', 18),
];
const RUCSAC = rand([['apa', '💧', 'apă'], ['gustare', '🍎', 'gustare'], ['ploaie', '🧥', 'haină de ploaie'], ['sapca', '🧢', 'șapcă'], ['plasture', '🩹', 'plasture']], 170, { m: 64 });
const MARCAJE = [
  et('mt', 'Marcaje turistice, pe fond alb', 312, 60, '#fef9c3'),
  et('m1', 'bandă roșie', 130, 160, '#ffffff'), et('m2', 'cruce albastră', 312, 160, '#ffffff'), et('m3', 'triunghi galben', 494, 160, '#ffffff'),
  et('m4', 'punct roșu', 312, 240, '#ffffff'),
  { k: 'cop', e: '🌲', m: 70, x: 312, y: 330 },
];
const GRUP = coloanaCuv([['g1', 'Am un coleg de drum'], ['g2', 'Ne numărăm la fiecare oprire'], ['g3', 'Dacă mă rătăcesc, stau pe loc'], ['g4', 'Știu un număr de telefon al familiei']], 80, { m: 22 }, 72);
const NATURA = rand([['gunoi', '🗑️', 'luăm gunoiul cu noi'], ['floare', '🌼', 'nu rupem plante'], ['vulpe', '🦊', 'nu hrănim animalele']], 160, { m: 90 });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Știi deja că ne mișcăm cel puțin o oră pe zi și că ne jucăm departe de stradă. Azi aflăm cât de intens ne mișcăm, cum se joacă pe bune câteva jocuri vechi și cum ne pregătim de o excursie.', s: { obiecte: [{ k: 'p', e: '🌳', m: 130, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Afară nu avem pereți și saltele, dar avem mașini, vreme schimbătoare și locuri necunoscute. De aceea, jocul în aer liber are o regulă de aur: ne jucăm doar într-un loc sigur, departe de stradă, cu un adult care ne supraveghează.', s: { obiecte: SIGUR } },
  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mișcarea poate fi ușoară, moderată sau intensă. Mersul la pas e ușor. Mersul repede sau mersul pe bicicletă sunt moderate, iar leapșa, fotbalul sau săritul corzii sunt intense.', s: { obiecte: INTENS } },
  { c: 'B', poza: 'arata', t: 'Cum știm cât de intens ne mișcăm? Folosim testul vorbirii. Dacă poți vorbi, dar nu poți cânta, efortul e moderat. Dacă poți spune doar câteva cuvinte până tragi din nou aer, efortul e intens.', s: { obiecte: VORBIRE } },
  { c: 'B', q: { text: 'Alergi la leapșa și poți spune doar două cuvinte dintr-o suflare. Cum este efortul?', var: ['intens', 'ușor', 'moderat'], corect: 'intens', bine: 'Corect! Când abia poți vorbi, efortul e intens. Cea mai mare parte din ora zilnică de mișcare ar trebui să fie moderată sau intensă.', rau: 'Când poți spune doar câteva cuvinte dintr-o suflare, efortul e intens. La efortul moderat încă poți vorbi.' }, s: { obiecte: cu(VORBIRE, 'v2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Cel puțin trei zile pe săptămână ne trebuie și jocuri cu sărituri, ca șotronul sau coarda. Săriturile întăresc oasele și mușchii. Iar cele mai multe minute de mișcare le adunăm din joacă.', s: { obiecte: [{ k: 'p', e: '🦘', m: 110, x: 312, y: 150 }], creta: ['Sărituri: cel puțin 3 zile pe săptămână'], cretaY: 300 } },
  { c: 'B', poza: 'arata', t: 'Să jucăm corect un joc vechi: șotronul. Desenăm cu creta, pe asfalt, pătrate numerotate de la unu la opt. Unele sunt singure, altele stau câte două, alăturate.', s: { obiecte: SOTRON, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Aruncăm o piatră plată în pătratul unu și sărim peste el. În pătratele singure sărim pe un picior, iar în cele duble punem câte un picior în fiecare. La capăt ne întoarcem și venim înapoi.', s: { obiecte: cu(SOTRON, ['s1', 'pi'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pe drumul de întoarcere ne oprim în pătratul de dinainte și ridicăm piatra fără să punem jos celălalt picior, apoi ieșim din șotron. Pierdem rândul dacă piatra cade pe linie sau afară ori dacă noi călcăm pe linie. Apoi aruncăm piatra în pătratul doi, și tot așa.' },
  { c: 'B', q: { text: 'La șotron, piatra ta e în pătratul trei. Ce faci cu acest pătrat?', var: ['sar peste el', 'sar în el', 'calc pe linia lui'], corect: 'sar peste el', bine: 'Corect! În pătratul cu piatra nu călcăm. Sărim peste el, iar la întoarcere ridicăm piatra din pătratul de dinainte.', rau: 'Pătratul cu piatra îl sărim. Piatra o ridicăm la întoarcere, stând în pătratul de dinainte.' }, s: { obiecte: cu(SOTRON, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Leapșa e cel mai simplu joc de prins. Un copil are leapșa și îi fugărește pe ceilalți, iar pe cine atinge, acela primește leapșa. Atingem ușor, pe umăr sau pe spate, și stabilim dinainte granițele terenului.', s: { obiecte: LEAPSA } },
  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'La de-a v-ați ascunselea, un copil stă cu ochii închiși la un copac sau la un perete și numără cu voce tare. Ceilalți se ascund, apoi el îi caută. Cei găsiți încearcă să ajungă înaintea lui la locul unde a numărat.', s: { obiecte: [{ k: 'num', e: '🙈', m: 90, x: 200, y: 180, l: 'numără' }, { k: 'cop', e: '🌳', m: 110, x: 430, y: 170 }] } },
  { c: 'C', poza: 'gandeste', t: 'Atunci caut cea mai bună ascunzătoare, unde nu mă găsește nimeni!' },
  { c: 'B', poza: 'arata', t: 'Ascunzătoarea bună e în zona stabilită, unde adultul te poate vedea. Nu ne ascundem niciodată în mașini, în tomberoane, lângă apă, pe șantiere sau în locuri care se pot încuia.', s: { obiecte: ASCUNS } },
  { c: 'B', q: { text: 'Unde NU ne ascundem la de-a v-ați ascunselea?', rostit: 'Unde nu ne ascundem la de-a v-ați ascunselea?', var: ['într-o mașină parcată', 'după un copac din curte', 'după tobogan'], corect: 'într-o mașină parcată', bine: 'Corect! O mașină poate porni sau se poate încuia. Ne ascundem doar în zona stabilită, la vederea adultului.', rau: 'Copacul și toboganul din curte sunt bune. Într-o mașină nu ne ascundem: poate porni sau se poate încuia.' }, s: { obiecte: cu(ASCUNS, 'masina', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La rațele și vânătorii, rațele stau într-un teren desenat pe jos, iar vânătorii stau afară, pe două laturi opuse. Vânătorii își trimit mingea unii altora și încearcă să atingă rațele cu ea. Rața atinsă iese, iar când au ieșit toate, echipele schimbă rolurile.', s: { obiecte: RATE } },
  { c: 'B', poza: 'arata', t: 'În varianta școlii, vânătorii aruncă o minge moale și țintesc doar picioarele, niciodată capul. Rațele se feresc sărind sau fugind în altă parte, dar nu ies din teren.', s: { obiecte: cu(RATE, 'mg', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă o rață prinde mingea în mâini? Iese din joc?' },
  { c: 'B', poza: 'bucuros', t: 'Asta hotărâți înainte de joc. În unele locuri, rața care prinde mingea rămâne în joc. Regulile jocurilor de afară se stabilesc la început, între jucători, și apoi nu le mai schimbăm.' },
  { c: 'B', q: { text: 'Cu ce minge jucăm rațele și vânătorii la școală?', var: ['o minge moale', 'o minge grea', 'o minge tare de piele'], corect: 'o minge moale', bine: 'Bravo! O minge moale nu rănește, iar noi țintim doar picioarele.', rau: 'Folosim o minge moale și țintim doar picioarele, ca nimeni să nu se lovească.' } },
  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Acum, capcanele. Prima: alegem un loc nepotrivit. Nu ne jucăm pe stradă sau în parcare, pe malul apei sau pe gheață, pe un șantier sau lângă calea ferată.', s: { obiecte: LOCURI } },
  { c: 'B', q: { text: 'Unde e potrivit să jucăm leapșa?', var: ['în curtea școlii', 'în parcarea blocului', 'pe malul râului'], corect: 'în curtea școlii', bine: 'Corect! Curtea școlii e departe de stradă, iar un adult poate supraveghea jocul.', rau: 'Parcarea și malul râului sunt periculoase. Jucăm leapșa în curtea școlii sau pe terenul de joacă, cu un adult aproape.' }, s: { obiecte: cu(LOCURI, 'b1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua: alergăm după minge când fuge în stradă. Ne oprim pe trotuar și chemăm un adult. A treia: plecăm din locul stabilit fără să spunem unui adult.' },
  { c: 'B', poza: 'arata', t: 'A patra: uităm de vreme. Vara purtăm pălărie, bem apă înainte să ne fie sete și evităm soarele puternic de la prânz. Iarna ne îmbrăcăm în trei straturi: unul lângă piele, unul care încălzește și unul care oprește vântul.', s: { obiecte: VREME } },
  { c: 'B', poza: 'arata', t: 'Dacă se apropie o furtună și auzim tunete, oprim jocul și intrăm într-o clădire. Nu ne adăpostim sub un copac singuratic. Iar când simțim amețeală sau durere, ne oprim și spunem unui adult.' },
  { c: 'B', q: { text: 'Ne jucăm în parc și auzim tunete. Ce facem?', var: ['intrăm într-o clădire', 'stăm sub un copac', 'jucăm mai departe'], corect: 'intrăm într-o clădire', bine: 'Corect! La furtună, locul sigur e într-o clădire. Un copac singuratic poate atrage fulgerul.', rau: 'Nu stăm sub copac și nu jucăm mai departe. Oprim jocul și intrăm într-o clădire.' } },
  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ne pregătim de o excursie. În rucsac punem apă, o gustare, o haină de ploaie, o șapcă și un plasture. În picioare avem pantofi închiși și comozi, buni de mers.', s: { obiecte: RUCSAC } },
  { c: 'B', poza: 'arata', t: 'Pe munte mergem doar pe poteci marcate. Marcajele turistice sunt vopsite pe copaci și pe pietre, pe un fond alb: o bandă, o cruce, un triunghi sau un punct, colorate în roșu, albastru sau galben.', s: { obiecte: MARCAJE } },
  { c: 'B', q: { text: 'Ce ne arată marcajul turistic de pe copac?', var: ['poteca pe care mergem', 'unde e o comoară', 'că am ajuns acasă'], corect: 'poteca pe care mergem', bine: 'Bravo! Urmăm același marcaj de la plecare până la sosire și nu ieșim de pe potecă.', rau: 'Marcajul turistic arată poteca. Urmăm același semn, de exemplu banda roșie, de la plecare până la sosire.' }, s: { obiecte: cu(MARCAJE, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În excursie fiecare are un coleg de drum, iar la fiecare oprire ne numărăm. Dacă te rătăcești, rămâi pe loc, strigi și aștepți. Ține minte un număr de telefon al familiei, iar la o urgență adevărată un adult sună la unu-unu-doi.', s: { obiecte: GRUP } },
  { c: 'C', poza: 'bucuros', t: 'Clasa noastră are douăzeci și patru de copii. Douăzeci și patru împărțit la doi fac douăsprezece perechi de colegi de drum!', s: { obiecte: [{ k: 'per', e: '👫', m: 100, x: 312, y: 150 }], creta: ['24 de copii, câte 2 în pereche', '24 : 2 = 12 perechi'], cretaY: 270 } },
  { c: 'B', poza: 'arata', t: 'În natură lăsăm în urmă doar urme de pași. Luăm gunoiul cu noi, nu hrănim animalele sălbatice și nu rupem plante. Unele flori, ca floarea-de-colț, sunt ocrotite de lege și nu au voie să fie culese.', s: { obiecte: NATURA, creta: [] } },
  { c: 'B', poza: 'arata', t: 'Ultima problemă: planul unei zile libere. Mergem pe jos până în parc cincisprezece minute, jucăm leapșa douăzeci de minute, apoi șotron cincisprezece minute și ne întoarcem pe jos în cincisprezece minute.', s: { obiecte: [{ k: 'p', e: '🗓️', m: 90, x: 312, y: 120 }], creta: ['15 + 20 + 15 + 15 = ?'], cretaY: 270 } },
  { c: 'B', q: { text: 'Câte minute de mișcare adunăm în acea zi?', var: [65, 55, 50], corect: 65, bine: 'Corect! Cincisprezece plus douăzeci plus cincisprezece plus cincisprezece fac șaizeci și cinci de minute, mai mult de o oră. Iar șotronul a avut și sărituri.', rau: 'Adunăm pe rând: cincisprezece plus douăzeci fac treizeci și cinci, plus cincisprezece fac cincizeci, plus încă cincisprezece fac șaizeci și cinci de minute.' }, s: { obiecte: [{ k: 'p', e: '🗓️', m: 90, x: 312, y: 120 }], creta: ['15 + 20 + 15 + 15 = 65 de minute'], cretaY: 270 } },
  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte regulile jocului în aer liber.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Joacă în aer liber', randuri: ['Ne jucăm doar în locuri sigure, departe de stradă, cu un adult', 'Cel puțin o oră de mișcare pe zi, mai ales moderată sau intensă', 'Regulile jocului le stabilim înainte și le respectăm', 'Ne îmbrăcăm după vreme, iar la tunete intrăm într-o clădire', 'În excursie: coleg de drum, potecă marcată, natură curată'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Ne jucăm doar în locuri sigure, departe de stradă, iar un adult ne supraveghează. Ne mișcăm cel puțin o oră pe zi. În excursie avem un coleg de drum, mergem pe poteci marcate, iar dacă ne rătăcim, rămânem pe loc.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ne jucăm afară doar într-un loc sigur, departe de...', null, 'stradă', ['copaci', 'iarbă']),
    b('În excursie, dacă mă rătăcesc...', null, 'stau pe loc', ['alerg prin pădure', 'mă ascund']),
    b('Gunoaiele din excursie...', null, 'le luăm cu noi', ['le îngropăm', 'le aruncăm în râu']),
    // mediu
    e('Pot vorbi, dar nu pot cânta. Efortul este...', null, 'moderat', ['intens', 'nul'], 'Testul vorbirii: dacă poți vorbi, dar nu poți cânta, efortul e moderat. Dacă spui doar câteva cuvinte, e intens.'),
    e('La șotron, în pătratele duble...', null, 'pun câte un picior', ['sar pe un picior', 'stau în genunchi'], 'În pătratele singure sărim pe un picior, iar în cele duble punem câte un picior în fiecare.'),
    e('La rațele și vânătorii, vânătorii țintesc...', null, 'doar picioarele', ['capul', 'spatele'], 'Folosim o minge moale și țintim doar picioarele, ca să nu rănim pe nimeni.'),
    // de gândire
    e('Auzim tunete în timpul jocului din parc. Ce facem?', null, 'intrăm într-o clădire', ['ne ascundem sub copac', 'mai jucăm puțin'], 'La furtună oprim jocul și intrăm într-o clădire. Nu stăm sub un copac singuratic.'),
    e('Mergem 10 minute până în parc, ne jucăm 40 de minute și ne întoarcem în 10 minute. Câte minute de mișcare adunăm?', 'Mergem zece minute până în parc, ne jucăm patruzeci de minute și ne întoarcem în zece minute. Câte minute de mișcare adunăm?', 60, [50, 40], 'Zece plus patruzeci plus zece fac șaizeci de minute, adică exact o oră de mișcare.'),
  ];
}
