// Arte vizuale și abilități practice, clasa a III-a (varianta Completă): fotografia – regulile fotografului (doar cu
// acordul părinților și al celor fotografiați, nu publicăm poze cu alți copii, loc sigur, fără garduri și ziduri);
// subiectul și fundalul; unghiul: plonjeu (de sus) și contraplonjeu (de jos); liniile conducătoare și repetiția;
// direcția luminii (din față, dintr-o parte, din spate) și ora de aur; culorile complementare și fotografia monocromă;
// exersăm: alegem forma, fondul, lumina și locul în cadru, cu spațiu liber în direcția mișcării; capcane (fundalul
// încărcat, poza mișcată, degetul pe obiectiv, orizontul strâmb, blițul); aplicăm: o serie de patru fotografii cu o
// temă, alese împreună cu un adult și arătate doar la expoziția clasei. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-arte-foto-complet', baza: 'cl3-arte-foto', titlu: 'Fotografia: forma, lumina și culoarea', icon: '📷', clasa: 3, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['3-arte-foto-forma-lumina-culoare'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
// o alee care pornește de jos, din colțul pozei, și duce privirea spre căsuța de la orizont
const DRUM = svg(
  `<rect x="0" y="0" width="300" height="200" rx="10" fill="#bae6fd"/><rect x="0" y="95" width="300" height="105" fill="#86efac"/>` +
    `<path d="M40 200 L150 100 L162 100 L150 200 Z" fill="#d6a76c"/>` +
    `<rect x="148" y="78" width="26" height="20" fill="#fef3c7"/><path d="M144 80 L161 64 L178 80 Z" fill="#dc2626"/><rect x="158" y="86" width="7" height="12" fill="#92400e"/>` +
    `<circle cx="70" cy="80" r="16" fill="#16a34a"/><rect x="67" y="90" width="6" height="14" fill="#92400e"/>` +
    `<circle cx="240" cy="78" r="20" fill="#15803d"/><rect x="236" y="92" width="8" height="16" fill="#92400e"/>` +
    `<rect x="1.5" y="1.5" width="297" height="197" rx="10" fill="none" stroke="#fff" stroke-width="3"/>`,
  300, 200,
);

const REGULI = coloanaCuv([
  ['r1', '📱 Fotografiez doar cu acordul părinților'],
  ['r2', '🙋 Doar cu acordul celui fotografiat'],
  ['r3', '🚫 Nu public poze cu alți copii'],
  ['r4', '☀️ Nu privesc niciodată spre soare'],
], 80, { m: 22 }, 75);
const SUBIECT = [
  { k: 'subiect', e: '🌻', l: 'subiectul', x: 170, y: 150, m: 120 },
  { k: 'fundal', e: '🧱', l: 'fundalul, în spate', x: 454, y: 150, m: 90 },
];
const UNGHI = [
  { k: 'plon', w: 'plonjeu', l: 'de sus în jos: pare mic', box: true, bg: '#bfdbfe', m: 30, x: 170, y: 150 },
  { k: 'contra', w: 'contraplonjeu', l: 'de jos în sus: pare mare', box: true, bg: '#fde68a', m: 30, x: 454, y: 150 },
];
const REPETITIE = rand([['col', '🏛️', 'coloane'], ['tig', '🧱', 'cărămizi'], ['sca', '🪑', 'scaune']], 150, { m: 90 });
const LUMINA = coloanaCuv([
  ['l1', 'din față: totul pare plat'],
  ['l2', 'dintr-o parte: volum și textură'],
  ['l3', 'din spate: contralumină, siluetă'],
], 100, { m: 24 }, 90);
const COMPL = [
  { k: 'k1', w: 'roșu', box: true, bg: '#dc2626', c: '#ffffff', m: 26, x: 230, y: 90 },
  { k: 'k2', w: 'verde', box: true, bg: '#16a34a', c: '#ffffff', m: 26, x: 394, y: 90 },
  { k: 'k3', w: 'albastru', box: true, bg: '#2563eb', c: '#ffffff', m: 26, x: 210, y: 190 },
  { k: 'k4', w: 'portocaliu', box: true, bg: '#f97316', c: '#ffffff', m: 26, x: 414, y: 190 },
  { k: 'k5', w: 'galben', box: true, bg: '#facc15', c: '#1f2937', m: 26, x: 230, y: 290 },
  { k: 'k6', w: 'violet', box: true, bg: '#7c3aed', c: '#ffffff', m: 26, x: 394, y: 290 },
];
const BICI = coloanaCuv([
  ['b1', '⭕ Forma: roțile, întregi în cadru'],
  ['b2', '🟩 Fondul: un gard verde'],
  ['b3', '🌇 Lumina: după-amiaza, dintr-o parte'],
  ['b4', '➡️ Locul: pe o linie a treimilor'],
], 80, { m: 22 }, 75);
const CAPCANE = coloanaCuv([
  ['c1', 'stâlpul care iese din cap'],
  ['c2', 'poza mișcată'],
  ['c3', 'orizontul strâmb'],
  ['c4', 'degetul pe obiectiv'],
], 80, { m: 24, bg: '#fee2e2' }, 75);
const SERIE = coloanaCuv([
  ['s1', '1. O formă: frunza ca o inimă'],
  ['s2', '2. Lumină din lateral: scoarța copacului'],
  ['s3', '3. Complementare: un măr roșu în iarbă'],
  ['s4', '4. O siluetă: copacul la apus'],
], 80, { m: 22 }, 75);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi lucrăm ca fotografii adevărați. Învățăm cum alegem forma, lumina și culoarea, și facem o serie de fotografii cu o temă.' },
  { c: 'B', poza: 'arata', t: 'Întâi, regulile fotografului. Folosim telefonul sau aparatul doar cu acordul părinților. Pe o persoană o fotografiem doar dacă ne spune că este de acord.', s: { obiecte: cu(REGULI, ['r1', 'r2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Pozele cu alți copii nu le punem niciodată pe internet. Ele sunt ale lor și ale familiilor lor. Chiar și pozele noastre le arătăm altora numai dacă părinții sunt de acord.', s: { obiecte: cu(REGULI, 'r3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ai o poză reușită cu un coleg, de la serbare. O pui pe internet?', var: ['nu, nu o public', 'da, e frumoasă', 'da, dar fără nume'], corect: 'nu, nu o public', bine: 'Corect! Pozele cu alți copii nu se publică. I-o poți arăta colegului, ca amintire.', rau: 'Nu publicăm poze cu alți copii, nici frumoase, nici fără nume. Ele sunt ale lor și ale familiilor lor.' }, s: { obiecte: REGULI } },
  { c: 'B', poza: 'arata', t: 'Când fotografiem afară, stăm într-un loc sigur, departe de mașini, lângă adultul care ne însoțește. Nu ne urcăm pe garduri sau pe ziduri ca să prindem un unghi. Și nu privim niciodată spre soare.', s: { obiecte: cu(REGULI, 'r4', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice fotografie are un subiect: lucrul sau ființa care ne interesează cel mai mult. În spatele lui se află fundalul. O poză bună are un subiect clar și un fundal care nu îl încurcă.', s: { obiecte: SUBIECT } },
  { c: 'B', poza: 'arata', t: 'Unghiurile de fotografiere au nume. De sus în jos se numește plonjeu, ca o săritură în apă. De jos în sus se numește contraplonjeu.', s: { obiecte: UNGHI } },
  { c: 'B', poza: 'arata', t: 'În plonjeu, subiectul pare mic, ca un cățel văzut de sus. În contraplonjeu pare mare și puternic, ca un turn sau un stejar bătrân. Unghiul schimbă ce simțim privind poza.', s: { obiecte: cu(UNGHI, ['plon', 'contra'], { lumina: true }) } },
  { c: 'B', q: { text: 'Te apleci peste o floare mică și o fotografiezi de sus. Ce unghi folosești?', var: ['plonjeu', 'contraplonjeu', 'nivelul ochilor'], corect: 'plonjeu', bine: 'Bravo! De sus în jos înseamnă plonjeu. Floarea pare și mai mică și mai gingașă.', rau: 'Când fotografiem de sus în jos, unghiul se numește plonjeu. Contraplonjeul este de jos în sus.' }, s: { obiecte: UNGHI } },
  { c: 'B', poza: 'arata', t: 'Liniile conducătoare duc privirea spre subiect. Un drum, o alee, un gard sau o cale ferată pornesc de la marginea pozei și ajung la subiect. Ochiul le urmează fără să vrea.', s: { obiecte: [{ k: 'drum', img: DRUM, x: 312, y: 170, m: 330, h: 220 }] } },
  { c: 'B', q: { text: 'În poză, o alee pornește din colț și ajunge la o căsuță. Ce rol are aleea?', var: ['linie conducătoare', 'fundal încărcat', 'contralumină'], corect: 'linie conducătoare', bine: 'Corect! Aleea conduce privirea până la căsuță, adică la subiect.', rau: 'Aleea este o linie conducătoare. Privirea o urmează și ajunge la căsuță.' } },
  { c: 'B', poza: 'arata', t: 'Și repetiția face o poză frumoasă: un șir de coloane, cărămizile unui zid, scaunele dintr-o sală. Formele care se repetă dau ritm fotografiei, ca bătăile tobei într-un cântec.', s: { obiecte: REPETITIE } },
  { c: 'B', poza: 'arata', t: 'Lumina are și o direcție. Din față, luminează tot, dar lucrurile par plate. Dintr-o parte, apar umbre mici care arată volumul și textura. Din spate vine contralumina.', s: { obiecte: LUMINA } },
  { c: 'B', poza: 'arata', t: 'Fotografii iubesc ora de aur: cam o oră după răsărit și o oră înainte de apus. Soarele e jos, lumina e caldă și aurie, iar umbrele sunt lungi și moi.', s: { obiecte: [{ k: 'aur', e: '🌅', l: 'ora de aur', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Vrei să se vadă bine crăpăturile din scoarța copacului. De unde trebuie să vină lumina?', var: ['dintr-o parte', 'din față', 'din spatele copacului'], corect: 'dintr-o parte', bine: 'Bravo! Lumina laterală face umbre mici în fiecare crăpătură, iar textura se vede bine.', rau: 'Din față, scoarța pare plată, iar din spate copacul devine siluetă. Lumina dintr-o parte arată textura.' }, s: { obiecte: cu(LUMINA, 'l2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La culoare, cel mai puternic contrast îl fac culorile complementare: roșu cu verde, albastru cu portocaliu, galben cu violet. Așezate alături, se fac una pe alta să strălucească.', s: { obiecte: COMPL } },
  { c: 'B', poza: 'arata', t: 'Opusul este fotografia monocromă: o singură culoare, în mai multe nuanțe. O pădure în ceață, doar în verde și gri, pare liniștită și misterioasă.', s: { obiecte: [{ k: 'ceata', e: '🌫️', l: 'monocrom: o singură culoare', x: 312, y: 150, m: 140 }] } },
  { c: 'B', q: { text: 'Ce culoare face cel mai puternic contrast cu o barcă albastră?', var: ['portocaliul', 'albastrul deschis', 'bleumarinul'], corect: 'portocaliul', bine: 'Corect! Albastrul și portocaliul sunt culori complementare. Barca va străluci.', rau: 'Complementara albastrului este portocaliul. Nuanțele de albastru ar face o poză monocromă, fără contrast.' }, s: { obiecte: COMPL } },

  // Exersăm împreună
  { cap: 2, c: 'C', poza: 'gandeste', t: 'Vreau să fotografiez bicicleta mea roșie. Cum aleg totul?' },
  { c: 'B', poza: 'arata', t: 'Hai să alegem pas cu pas. Roțile sunt cercuri, deci le arătăm întregi. Ca fond, un gard verde, ca roșul să strălucească. Lumina, după-amiaza târziu, dintr-o parte.', s: { obiecte: cu(BICI, ['b1', 'b2', 'b3'], { lumina: true }) } },
  { c: 'B', q: { text: 'De ce alegem un gard verde ca fond pentru bicicleta roșie?', var: ['culori complementare', 'e mai aproape', 'e mai ieftin'], corect: 'culori complementare', bine: 'Bravo! Roșul și verdele sunt complementare, așa că bicicleta iese în evidență.', rau: 'Roșul și verdele sunt culori complementare. Pe fond verde, bicicleta roșie strălucește.' }, s: { obiecte: BICI } },
  { c: 'C', poza: 'gandeste', t: 'Și unde o pun în cadru? Fix în mijloc?' },
  { c: 'B', poza: 'arata', t: 'Încearcă regula treimilor. Pune bicicleta pe una dintre liniile verticale și lasă loc liber în partea spre care e întors ghidonul. Parcă bicicleta e pe cale să pornească la drum.', s: { obiecte: cu(BICI, 'b4', { lumina: true }) } },
  { c: 'B', q: { text: 'Ghidonul bicicletei e întors spre dreapta. Unde lași loc liber în cadru?', var: ['în dreapta', 'în stânga', 'deasupra'], corect: 'în dreapta', bine: 'Corect! Lăsăm spațiu liber în fața subiectului, în direcția în care pornește.', rau: 'Lăsăm loc liber în direcția spre care privește sau merge subiectul. Aici, în dreapta.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană este fundalul încărcat. Un stâlp sau un copac pare că iese din capul cuiva. Nu mutăm stâlpul, ne mutăm noi un pas la stânga sau la dreapta.', s: { obiecte: cu(CAPCANE, 'c1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'A doua capcană este poza mișcată. Ținem telefonul cu ambele mâini, cu coatele lipite de corp, și apăsăm ușor, fără să smucim. Verificăm și ca degetul să nu acopere obiectivul.', s: { obiecte: cu(CAPCANE, ['c2', 'c4'], { lumina: true }) } },
  { c: 'B', q: { text: 'Poza a ieșit neclară, mișcată. Ce faci data viitoare?', var: ['țin cu ambele mâini', 'apăs mai tare', 'alerg spre subiect'], corect: 'țin cu ambele mâini', bine: 'Bravo! Cu ambele mâini și cu coatele lipite de corp, aparatul stă nemișcat.', rau: 'Poza se mișcă atunci când mâna tremură. Ținem telefonul cu ambele mâini și apăsăm ușor.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană este orizontul strâmb. Marea sau câmpia par că alunecă din poză. Multe telefoane au pe ecran un caroiaj: ținem orizontul paralel cu una dintre linii.', s: { obiecte: cu(CAPCANE, 'c3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și blițul? Nu îl aprindem în ochii oamenilor sau ai animalelor, pentru că îi orbește o clipă. În multe muzee blițul este interzis, iar noi respectăm regula.' },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum un proiect: o serie de patru fotografii cu tema Toamna din curtea mea. Fiecare fotografie arată altceva din ce am învățat azi.', s: { obiecte: SERIE } },
  { c: 'B', poza: 'arata', t: 'Fotografiezi în curte sau în parc, cu un adult alături. La fiecare temă faci mai multe poze, apoi alegi cu adultul pe cea mai bună. Și alegerea face parte din munca fotografului.', s: { obiecte: cu(SERIE, ['s1', 's2', 's3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Pentru silueta copacului la apus, unde trebuie să fie soarele?', var: ['în spatele copacului', 'în spatele meu', 'deasupra mea'], corect: 'în spatele copacului', bine: 'Corect! Soarele din spatele copacului face contralumină, iar copacul iese o siluetă întunecată.', rau: 'Silueta apare în contralumină, când soarele e în spatele subiectului. Noi nu privim direct spre soare.' }, s: { obiecte: cu(SERIE, 's4', { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am ales cele patru poze și le-am tipărit cu tata. Le-am lipit pe un carton, cu un titlu, pentru expoziția clasei.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce face un fotograf bun.', s: { obiecte: [], card: { titlu: '⭐ Fotografia', randuri: ['Fotografiez doar cu acordul părinților și al celor din poză.', 'Nu public poze cu alți copii.', 'Plonjeu înseamnă de sus, contraplonjeu de jos, iar liniile conducătoare duc privirea.', 'Lumina dintr-o parte arată textura, iar ora de aur dă lumină caldă.', 'Culorile complementare fac cel mai puternic contrast.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Fotografiem doar cu acordul părinților și al celor din poză. Unghiul, lumina și culoarea schimbă fotografia.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Înainte să fotografiezi o persoană, îi ceri...', null, 'acordul', ['numele', 'telefonul'], 'Fotografiem o persoană doar dacă este de acord.'),
    b('📸 Ai o poză cu colegii de la excursie. Ce faci cu ea?', 'Ai o poză cu colegii de la excursie. Ce faci cu ea?', 'o păstrez, nu o public', ['o pun pe internet', 'o trimit oricui'], 'Pozele cu alți copii nu se publică.'),
    b('Lucrul sau ființa cea mai importantă din poză este...', null, 'subiectul', ['fundalul', 'rama'], 'Subiectul este ce ne interesează cel mai mult în fotografie.'),
    // mediu
    e('Fotografia făcută de jos în sus se numește...', null, 'contraplonjeu', ['plonjeu', 'prim-plan'], 'Plonjeu înseamnă de sus în jos, contraplonjeu de jos în sus.'),
    e('Culoarea complementară a roșului este...', null, 'verdele', ['portocaliul', 'rozul'], 'Perechile complementare: roșu cu verde, albastru cu portocaliu, galben cu violet.'),
    e('Un drum care duce privirea spre subiect este o...', null, 'linie conducătoare', ['umbră', 'pată'], 'Liniile conducătoare conduc privirea până la subiect.'),
    // de gândire
    e('În poză, din capul prietenului pare că iese un stâlp. Ce faci?', null, 'mă mut un pas', ['mut stâlpul', 'las așa'], 'Fundalul încărcat se repară schimbând locul din care fotografiem.'),
    e('O pădure în ceață, doar în verde și gri, este o fotografie...', null, 'monocromă', ['complementară', 'în contralumină'], 'Monocrom înseamnă o singură culoare, în mai multe nuanțe.'),
  ];
}
