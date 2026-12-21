// Geografie, clasa a IV-a (varianta Integrală): Orizontul local – relief, ape, vegetație — toată lecția, spusă concis.
// Ce știm deja: orizontul local și linia orizontului; culorile hărții fizice. Formele de relief (munte, deal, podiș,
// câmpie), părțile unei înălțimi (vârful, versanții, baza), altitudinea. Văi și depresiuni; de ce sunt acolo localități.
// Apele curgătoare: izvor, pârâu, râu, fluviu; albia, malurile, lunca, afluentul, confluența, gura de vărsare; apele mari
// de primăvară și digurile. Lacuri naturale și făcute de om (iaz, lac de baraj), bălți; apele subterane (fântâni, izvoare,
// ape minerale); ocrotirea apelor. Vegetația naturală (păduri de foioase și de conifere, pajiști, stufărișuri) și cultivată
// (lanuri, livezi, vii, grădini); legătura cu relieful. Exersăm pe peisajul Văii Florilor (inventat), capcane (malul
// stâng și drept, podișul, dealul), fișa de observare. Varianta De bază: cl4-geografie-relief-ape-vegetatie-local.
// Profesor: Globi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-geografie-relief-ape-vegetatie-local-integral', baza: 'cl4-geografie-relief-ape-vegetatie-local', titlu: 'Orizontul local: relief, ape, vegetație', icon: '⛰️', clasa: 4, materie: 'geografie', mascota: 'globi', catalog: null, joc: '/games/tari-orase/', programa: ['4-geografie-relief-ape-vegetatie-local'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Formele de relief', 'Văi și depresiuni', 'Apele curgătoare', 'Lacuri și ape subterane', 'Vegetația', 'Exersăm și capcane', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 16, fill = '#1f2937') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const sag = (k, x, y) => ({ k, w: '➜', x, y, m: 28, c: '#bfdbfe' });

// peisajul Văii Florilor, văzut din față (desen 600 × 300)
const copaci = [[420, 170], [450, 150], [480, 140], [510, 134], [540, 131], [570, 131], [455, 185], [500, 170], [545, 165]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="17" fill="#15803d"/>`).join('');
const PEISAJ = { k: 'peisaj', img: svg(`<rect width="600" height="300" fill="#bae6fd"/><polygon points="0,190 60,60 120,140 170,40 250,190" fill="#94a3b8"/><polygon points="60,60 73,86 47,86" fill="#ffffff"/><polygon points="170,40 185,68 155,68" fill="#ffffff"/><rect y="188" width="600" height="112" fill="#86efac"/><polygon points="0,195 245,195 265,300 0,300" fill="#facc15"/>${[215, 235, 255, 275].map((y) => `<line x1="0" y1="${y}" x2="${250 + (y - 195) / 5}" y2="${y}" stroke="#ca8a04" stroke-width="2"/>`).join('')}<path d="M330 300 Q 440 90 600 118 L600 300 Z" fill="#4ade80"/>${copaci}<polygon points="262,300 340,300 304,192 298,192" fill="#3b82f6"/>`, 600, 300), x: 312, y: 180, m: 600, h: 300 };
const ETIC = [
  et('munte', '⛰️ munți', 120, 50, '#e5e7eb', 18), et('deal', 'deal', 510, 105, '#bbf7d0', 18), et('vale', 'vale cu râu', 300, 205, '#bfdbfe', 18),
  et('campie', 'câmpie cu grâu', 110, 300, '#fef08a', 18), et('padure', 'pădure', 515, 200, '#86efac', 18), et('pajiste', 'pajiște', 395, 320, '#dcfce7', 18),
];
const START = [ob('s1', '🔎', '', 312, 150, 120), et('s2', 'Relief, ape, vegetație', 312, 290, '#fde68a', 26)];
const ORIZONT = [ob('o1', '👀', '', 312, 110, 80), et('o2', 'orizontul local: tot ce vedem în jurul localității', 312, 220, '#fde68a', 19), et('o3', '— — — linia orizontului — — —', 312, 290, '#bfdbfe', 18)];
const HARTA_FIZ = [et('c1', 'maro: munți', 312, 70, '#d6a36b', 22), et('c2', 'galben: dealuri și podișuri', 312, 140, '#fde047', 22), et('c3', 'verde: câmpii', 312, 210, '#86efac', 22), et('c4', 'albastru: ape', 312, 280, '#93c5fd', 22)];
const FORME = [ob('f1', '🏔️', 'munte: înalt, cu vârfuri', 105, 110, 60), ob('f2', '⛰️', 'deal: mai jos, rotunjit', 312, 110, 60), ob('f3', '🌾', 'câmpie: joasă și netedă', 519, 110, 60), ob('f4', '🟫', 'podiș: înalt, dar neted', 312, 260, 60)];
// o înălțime văzută din față: vârful, versanții, baza (desen 600 × 260)
const INALT = { k: 'inalt', img: svg(`<rect width="600" height="260" fill="#bae6fd"/><rect y="220" width="600" height="40" fill="#60a5fa"/>${txt(500, 248, 'nivelul mării', 15, '#ffffff')}<polygon points="80,220 300,50 520,220" fill="#a3a3a3"/><circle cx="300" cy="50" r="7" fill="#dc2626"/>${txt(300, 36, 'vârful', 18)}${txt(160, 130, 'versant', 17)}${txt(440, 130, 'versant', 17)}${txt(300, 210, 'baza (poalele)', 17)}<line x1="560" y1="220" x2="560" y2="50" stroke="#1f2937" stroke-width="3"/><line x1="300" y1="50" x2="560" y2="50" stroke="#1f2937" stroke-width="2" stroke-dasharray="6 5"/>${txt(560, 40, 'altitudine', 15)}`, 600, 260), x: 312, y: 170, m: 600, h: 260 };
const VALE = [ob('v1', '🏞️', 'valea: pe aici curge apa', 160, 130, 76), ob('v2', '🏘️', 'depresiunea: loc jos, între înălțimi', 464, 130, 76), et('v3', 'adăpost, apă, teren neted → sate și orașe', 312, 280, '#fde68a', 19)];
const APE = [ob('a1', '💧', 'izvorul', 80, 130, 54), sag('s1', 158, 130), ob('a2', '🌊', 'pârâul', 236, 130, 54), sag('s2', 314, 130), ob('a3', '🏞️', 'râul', 392, 130, 54), sag('s3', 470, 130), ob('a4', '🌀', 'fluviul', 548, 130, 54), et('a5', 'fluviul se varsă în mare: Dunărea e un fluviu', 312, 270, '#bfdbfe', 18)];
// râul văzut de sus: curge de la vest la est și se varsă în râul mare (desen 600 × 280)
const RAU = [{ k: 'rau', img: svg(`<rect width="600" height="280" fill="#bbf7d0"/><path d="M150 120 C 230 100, 300 160, 380 140 S 500 130, 560 140" fill="none" stroke="#a3e635" stroke-width="70" opacity="0.6"/><rect x="555" y="0" width="45" height="280" fill="#2563eb"/><path d="M40 140 C 120 90, 200 170, 300 140 S 460 120, 560 140" fill="none" stroke="#3b82f6" stroke-width="12"/><path d="M380 10 C 360 60, 400 100, 395 138" fill="none" stroke="#3b82f6" stroke-width="8"/><circle cx="40" cy="140" r="10" fill="#0ea5e9" stroke="#1e3a8a" stroke-width="3"/>${txt(45, 172, 'izvorul')}${txt(320, 26, 'afluentul')}${txt(250, 80, 'mal stâng')}${txt(250, 210, 'mal drept')}${txt(470, 250, 'gura de vărsare →', 15)}${txt(578, 40, 'râul', 13, '#ffffff')}${txt(578, 56, 'mare', 13, '#ffffff')}${txt(160, 250, '→ sensul curgerii', 16, '#1d4ed8')}`, 600, 280), x: 312, y: 180, m: 600, h: 280 }, et('conf', 'confluența', 470, 205, '#fef3c7', 14)];
const APE_MARI = [ob('m1', '❄️', 'zăpada se topește', 112, 120, 60), ob('m2', '🌧️', 'ploi multe', 312, 120, 60), ob('m3', '🧱', 'digurile apără', 512, 120, 60), et('m4', 'primăvara: ape mari, care pot inunda lunca', 312, 270, '#bfdbfe', 19)];
const LACURI = [ob('l1', '🏞️', 'lac natural', 110, 120, 64), ob('l2', '🐟', 'iaz: făcut de om', 312, 120, 64), ob('l3', '🧱', 'lac de baraj', 514, 120, 64), et('l4', 'balta: apă puțin adâncă, cu stuf', 312, 270, '#bbf7d0', 19)];
const SUBTERANE = [ob('u1', '🌧️', 'apa ploii intră în pământ', 112, 120, 60), ob('u2', '🪣', 'fântâna', 312, 120, 60), ob('u3', '💧', 'izvorul', 512, 120, 60), et('u4', 'unele izvoare dau ape minerale', 312, 260, '#bfdbfe', 19), et('u5', '🚯 nu aruncăm gunoaie în ape', 312, 315, '#fecaca', 19)];
const VEG = [et('n0', 'NATURALĂ (crește singură)', 160, 40, '#bbf7d0', 18), ob('n1', '🌳', 'păduri', 90, 140, 54), ob('n2', '🌼', 'pajiști', 230, 140, 54), ob('n3', '🎋', 'stufăriș', 160, 260, 54),
  et('c0', 'CULTIVATĂ (de oameni)', 464, 40, '#fde68a', 18), ob('c1', '🌾', 'lanuri', 394, 140, 54), ob('c2', '🍎', 'livezi', 534, 140, 54), ob('c3', '🍇', 'vii, grădini', 464, 260, 54)];
const PADURI = [ob('p1', '🌳', 'foioase: stejar, fag', 200, 120, 80), ob('p2', '🌲', 'conifere: brad, molid', 424, 120, 80), et('p3', 'foioasele își pierd frunzele toamna', 312, 250, '#fde68a', 19), et('p4', 'coniferele au ace, verzi și iarna', 312, 305, '#bbf7d0', 19)];
const ETAJE = [ob('e1', '🌾', 'câmpie: lanuri', 112, 130, 60), ob('e2', '🍇', 'deal: stejar, fag, livezi, vii', 312, 130, 60), ob('e3', '🌲', 'munte: fag, brad, molid, sus pajiști', 512, 130, 60), et('e4', 'vegetația se schimbă după relief', 312, 280, '#fde68a', 20)];
const OBS = [et('t', 'Fișa mea de observare', 312, 40, '#e0f2fe', 22), et('r1', 'Relieful: …', 312, 100, '#ffffff', 20), et('r2', 'Apele: …', 312, 160, '#ffffff', 20), et('r3', 'Vegetația: …', 312, 220, '#ffffff', 20), et('r4', 'Ce am văzut nou: …', 312, 280, '#ffffff', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Globi. Azi parcurgem toată lecția despre natura orizontului local: formele de relief, apele și plantele, și cum se leagă ele între ele.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Dar la mine e câmpie, iar la verișoara mea sunt munți. Ce învățăm amândoi la fel?' },
  { c: 'B', poza: 'bucuros', t: 'Aceleași cuvinte și aceleași întrebări de cercetător. Răspunsurile diferă, pentru că fiecare are alt orizont local. Noi exersăm pe Valea Florilor, o localitate inventată.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Orizontul local cuprinde tot ce vedem în jurul localității, până la linia orizontului, acolo unde cerul pare că atinge pământul. Îl cercetăm prin observare, la fața locului.', s: { obiecte: ORIZONT } },
  { c: 'B', q: { text: 'Cum se numește linia unde cerul pare că atinge pământul?', var: ['linia orizontului', 'linia de plutire', 'granița'], corect: 'linia orizontului', bine: 'Corect! Până la ea se întinde tot ce vedem în jur.', rau: 'Granița desparte două țări. Linia unde cerul pare că atinge pământul este linia orizontului.' }, s: { obiecte: ORIZONT } },
  { c: 'B', poza: 'arata', t: 'Pe harta fizică ai văzut culorile reliefului: maro pentru munți, galben pentru dealuri și podișuri, verde pentru câmpii. Apele sunt albastre.', s: { obiecte: HARTA_FIZ } },
  { c: 'B', q: { text: 'Pe harta fizică, ce culoare au câmpiile?', var: ['verde', 'maro', 'galben'], corect: 'verde', bine: 'Bravo! Verdele arată locurile cele mai joase.', rau: 'Maro sunt munții, galben dealurile și podișurile. Câmpiile sunt verzi.' }, s: { obiecte: HARTA_FIZ } },

  // Formele de relief
  { cap: 2, c: 'B', poza: 'arata', t: 'Relieful înseamnă formele suprafeței pământului: înălțimi și adâncituri. În Valea Florilor vedem munți în depărtare, un deal cu pădure, o vale cu un râu și o câmpie cultivată.', s: { obiecte: [PEISAJ, ...ETIC] } },
  { c: 'B', poza: 'arata', t: 'Munții sunt cei mai înalți, cu vârfuri, stânci și pante abrupte. Dealurile sunt mai joase, cu vârfuri rotunjite și pante domoale. Câmpiile sunt joase și netede. Podișurile sunt mai înalte decât câmpiile, dar netede pe deasupra și tăiate de văi.', s: { obiecte: FORME } },
  { c: 'B', poza: 'arata', t: 'O înălțime are trei părți: vârful, sus; versanții, adică pantele ei; și baza, numită și poale. Înălțimea unui loc față de nivelul mării se numește altitudine.', s: { obiecte: [INALT] } },
  { c: 'B', q: { text: 'Ce formă de relief este joasă și netedă?', var: ['câmpia', 'muntele', 'dealul'], corect: 'câmpia', bine: 'Corect! Câmpia e cea mai joasă și cea mai netedă.', rau: 'Muntele e cel mai înalt, iar dealul e rotunjit. Forma joasă și netedă e câmpia.' }, s: { obiecte: FORME } },
  { c: 'B', q: { text: 'Cum se numește panta unei înălțimi?', var: ['versant', 'vârf', 'bază'], corect: 'versant', bine: 'Bravo! Versanții coboară de la vârf până la bază.', rau: 'Vârful e sus, baza e jos. Panta dintre ele se numește versant.' }, s: { obiecte: [INALT] } },

  // Văi și depresiuni
  { cap: 3, c: 'B', poza: 'arata', t: 'Valea este o adâncitură lungă prin care curge o apă. Are și ea versanți, de o parte și de alta. Depresiunea este un loc mai jos, înconjurat din toate părțile de dealuri sau munți.', s: { obiecte: VALE } },
  { c: 'B', poza: 'arata', t: 'Multe sate și orașe sunt așezate în văi și în depresiuni. Acolo e adăpost de vânt, e apă aproape, iar terenul e mai neted, bun pentru case, grădini și drumuri.', s: { obiecte: cu(VALE, 'v3', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Satul bunicilor e chiar așa: jos, înconjurat de dealuri. Deci e într-o depresiune!' },
  { c: 'B', q: { text: 'Cum se numește un loc jos, înconjurat de dealuri sau munți?', var: ['depresiune', 'podiș', 'vârf'], corect: 'depresiune', bine: 'Corect! Depresiunea e un loc jos, adăpostit între înălțimi.', rau: 'Podișul e înalt și neted, iar vârful e cel mai înalt punct. Locul jos, între înălțimi, e depresiunea.' }, s: { obiecte: VALE } },
  { c: 'B', q: { text: 'De ce sunt multe sate așezate pe văi?', var: ['au apă aproape și teren mai neted', 'acolo nu plouă niciodată', 'acolo sunt cele mai înalte vârfuri'], corect: 'au apă aproape și teren mai neted', bine: 'Bravo! Apa și terenul neted îi ajută pe oameni.', rau: 'Pe văi curge o apă, iar terenul de lângă ea e mai neted. De aceea oamenii s-au așezat acolo.' } },

  // Apele curgătoare
  { cap: 4, c: 'B', poza: 'arata', t: 'Apa care iese din pământ formează un izvor. Din izvor pornește un pârâu, o apă mică. Mai multe pârâuri formează un râu. Un râu foarte mare, care se varsă în mare, se numește fluviu. Dunărea este un fluviu.', s: { obiecte: APE } },
  { c: 'B', poza: 'arata', t: 'Acum privim un râu de sus. El curge pe un șanț numit albie. Pe drum primește alte ape, numite afluenți. Locul unde două ape se unesc este confluența. La sfârșit, la gura de vărsare, râul se varsă în altă apă.', s: { obiecte: RAU } },
  { c: 'B', poza: 'arata', t: 'De o parte și de alta a albiei sunt malurile. Locul jos și neted de lângă râu se numește luncă. În luncă cresc sălcii, plopi și iarbă grasă.' },
  { c: 'B', poza: 'arata', t: 'Primăvara, când se topește zăpada și plouă mult, apele cresc. Râul se poate revărsa peste luncă. De aceea oamenii construiesc diguri, adică maluri înalte de pământ, care țin apa în albie.', s: { obiecte: APE_MARI } },
  { c: 'B', q: { text: 'Cum se numește un râu care se varsă în alt râu?', var: ['afluent', 'izvor', 'luncă'], corect: 'afluent', bine: 'Corect! Afluentul își aduce apa în râul mai mare.', rau: 'Izvorul e locul de unde pornește râul, iar lunca e terenul de lângă el. Râul care se varsă în altul e un afluent.' }, s: { obiecte: RAU } },
  { c: 'B', q: { text: 'Cum se numește terenul jos și neted de lângă râu?', var: ['lunca', 'albia', 'vârful'], corect: 'lunca', bine: 'Bravo! Lunca se poate inunda când apele sunt mari.', rau: 'Albia e șanțul prin care curge apa. Terenul jos și neted de lângă râu e lunca.' } },
  { c: 'B', q: { text: 'De ce cresc apele râurilor primăvara?', var: ['se topește zăpada și plouă mult', 'se usucă izvoarele', 'cresc copacii'], corect: 'se topește zăpada și plouă mult', bine: 'Corect! Apa din zăpada topită și din ploi ajunge în râuri.', rau: 'Primăvara, zăpada se topește și plouă des. Toată apa aceasta ajunge în râuri.' }, s: { obiecte: APE_MARI } },

  // Lacuri și ape subterane
  { cap: 5, c: 'B', poza: 'arata', t: 'Lacurile pot fi naturale sau făcute de oameni. Iazurile sunt lacuri mici, făcute pentru pești sau pentru udat culturile. Lacurile de baraj se formează în spatele unui zid mare, construit pe un râu. Bălțile sunt ape puțin adânci, cu stuf.', s: { obiecte: LACURI } },
  { c: 'B', poza: 'arata', t: 'O parte din apa ploilor intră în pământ și formează apele subterane. Oamenii le scot prin fântâni. Uneori ies singure la suprafață, prin izvoare. Unele izvoare dau ape minerale. Apele trebuie păstrate curate: nu aruncăm gunoaie în ele.', s: { obiecte: SUBTERANE } },
  { c: 'C', poza: 'gandeste', t: 'Am băut apă dintr-un izvor, la munte. Avea bule mici și un gust ușor acrișor!' },
  { c: 'B', poza: 'bucuros', t: 'Era, probabil, apă minerală. Apa trece prin pământ și prin roci și ia din ele minerale. De aceea are alt gust.' },
  { c: 'B', q: { text: 'Un lac mic, făcut de oameni pentru pești, se numește:', var: ['iaz', 'izvor', 'fluviu'], corect: 'iaz', bine: 'Bravo! Iazul e un lac mic, făcut de om.', rau: 'Izvorul e apa care iese din pământ, iar fluviul e un râu foarte mare. Lacul mic făcut de om e iazul.' }, s: { obiecte: LACURI } },
  { c: 'B', q: { text: 'De unde ia apă fântâna?', var: ['din apele subterane', 'din nori, direct', 'din mare'], corect: 'din apele subterane', bine: 'Corect! Fântâna ajunge până la apa din pământ.', rau: 'Fântâna e săpată în pământ, până la apele subterane.' }, s: { obiecte: SUBTERANE } },

  // Vegetația
  { cap: 6, c: 'B', poza: 'arata', t: 'Plantele dintr-un loc formează vegetația. Ea poate fi naturală, care crește singură: pădurile, pajiștile, stufărișurile. Sau poate fi cultivată de oameni: lanurile, livezile, viile și grădinile.', s: { obiecte: VEG } },
  { c: 'B', poza: 'arata', t: 'Pădurile pot fi de foioase, ca stejarul și fagul, care își pierd frunzele toamna. Sau pot fi de conifere, ca bradul și molidul, care au ace și rămân verzi și iarna.', s: { obiecte: PADURI } },
  { c: 'B', poza: 'arata', t: 'Vegetația se schimbă după relief. La câmpie, cea mai mare parte e cultivată: grâu, porumb, floarea-soarelui. La deal sunt păduri de stejar și fag, livezi și vii. La munte, pădurile de fag lasă loc, mai sus, celor de brad și molid, iar sus de tot sunt pajiști.', s: { obiecte: ETAJE } },
  { c: 'B', q: { text: 'Care dintre acestea este vegetație cultivată?', var: ['livada de meri', 'pădurea de fag', 'pajiștea de pe deal'], corect: 'livada de meri', bine: 'Corect! Merii au fost plantați și sunt îngrijiți de oameni.', rau: 'Pădurea și pajiștea cresc singure. Livada a fost plantată de oameni.' }, s: { obiecte: VEG } },
  { c: 'B', q: { text: 'Care copac este un conifer?', var: ['bradul', 'stejarul', 'fagul'], corect: 'bradul', bine: 'Bravo! Bradul are ace și e verde tot anul.', rau: 'Stejarul și fagul își pierd frunzele toamna: sunt foioase. Bradul, cu ace, e conifer.' }, s: { obiecte: PADURI } },
  { c: 'B', q: { text: 'Ce vegetație găsim sus de tot pe munți înalți?', var: ['pajiști', 'lanuri de grâu', 'vii'], corect: 'pajiști', bine: 'Corect! Sus e prea frig pentru copaci, dar cresc ierburi și flori.', rau: 'Grâul și viile sunt la câmpie și la deal. Sus de tot, pe munți, sunt pajiști.' }, s: { obiecte: ETAJE } },

  // Exersăm și capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum legăm totul. În Valea Florilor, pădurea e pe deal, unde terenul e în pantă. Pe câmpia netedă, oamenii au făcut lanuri. Iar în luncă, lângă râu, cresc sălcii și iarbă.', s: { obiecte: [PEISAJ, ...ETIC] } },
  { c: 'B', q: { text: 'De ce sunt lanurile pe câmpie, nu pe deal?', var: ['câmpia e netedă și ușor de lucrat', 'pe deal nu plouă', 'pe câmpie nu e soare'], corect: 'câmpia e netedă și ușor de lucrat', bine: 'Bravo! Pe teren neted, utilajele agricole lucrează ușor.', rau: 'Plouă și e soare și pe deal, și pe câmpie. Lanurile sunt pe câmpie pentru că terenul e neted.' }, s: { obiecte: cu([PEISAJ, ...ETIC], 'campie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Prima capcană: malurile. Malul stâng și malul drept se stabilesc privind în sensul în care curge apa. Aici apa curge spre est. Privind spre est, malul de nord e în stânga: el este malul stâng.', s: { obiecte: RAU } },
  { c: 'B', q: { text: 'Afluentul vine din nord. Pe ce mal al râului intră?', var: ['pe malul stâng', 'pe malul drept'], corect: 'pe malul stâng', bine: 'Corect! Privind în sensul curgerii, spre est, nordul e în stânga.', rau: 'Ne întoarcem cu fața în sensul curgerii, spre est. Nordul e atunci în stânga, deci afluentul intră pe malul stâng.' }, s: { obiecte: RAU } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: podișul nu e o câmpie, deși e neted. E mai înalt, iar râurile i-au săpat văi adânci. Și un deal înalt nu devine munte: munții au stânci, pante abrupte și păduri de brad.', s: { obiecte: FORME } },
  { c: 'B', q: { text: 'Un teren neted, mai înalt decât câmpia, tăiat de văi adânci, este:', var: ['un podiș', 'o luncă', 'o depresiune'], corect: 'un podiș', bine: 'Bravo! Podișul e înalt, dar neted, tăiat de văi.', rau: 'Lunca e joasă, lângă râu, iar depresiunea e un loc jos. Terenul neted și înalt, tăiat de văi, e podișul.' }, s: { obiecte: cu(FORME, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum ești cercetător în orizontul tău, {nume}. Completează o fișă de observare: ce relief vezi, ce ape sunt, ce plante cresc singure și ce cultivă oamenii. Numele râului și al dealurilor le afli de la părinți sau de pe hartă. Lângă ape mergi doar cu un adult.', s: { obiecte: OBS } },
  { c: 'C', poza: 'bucuros', t: 'Fișa mea: relieful, câmpie. Apele, un râu cu sălcii și un iaz. Vegetația, lanuri de porumb și o pădure mică de salcâmi!' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre relieful, apele și vegetația orizontului local.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Relieful: munți, dealuri, podișuri, câmpii; văi și depresiuni.', 'O înălțime are vârf, versanți și bază; altitudinea se măsoară de la nivelul mării.', 'Izvor, pârâu, râu, fluviu; albia, malurile, lunca, afluentul, gura de vărsare.', 'Malul stâng și malul drept: privim în sensul curgerii.', 'Lacuri naturale și făcute de om (iaz, lac de baraj); ape subterane: fântâni, izvoare.', 'Vegetația naturală (păduri, pajiști) și cultivată (lanuri, livezi, vii).', 'Vegetația se schimbă după relief: câmpie, deal, munte.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['relief: formele suprafeței pământului', 'versant: panta unei înălțimi', 'albie: șanțul prin care curge râul', 'afluent: râu care se varsă în alt râu', 'luncă: teren jos și neted de lângă râu', 'confluență: locul unde se unesc două ape'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Relieful înseamnă formele suprafeței pământului: munți (cei mai înalți), dealuri (rotunjite), podișuri (înalte, dar netede), câmpii (joase și netede), văi și depresiuni.',
    'O înălțime are vârf, versanți și bază. Altitudinea este înălțimea față de nivelul mării.',
    'Apele curgătoare: izvor, pârâu, râu, fluviu (Dunărea). Râul curge prin albie, între maluri; primește afluenți și se termină la gura de vărsare.',
    'Malul stâng și malul drept se stabilesc privind în sensul în care curge apa. Lunca este terenul jos și neted de lângă râu.',
    'Lacurile pot fi naturale sau făcute de om (iazuri, lacuri de baraj). Apele subterane le scoatem prin fântâni; ies la suprafață prin izvoare.',
    'Vegetația poate fi naturală (păduri de foioase și de conifere, pajiști, stufărișuri) sau cultivată (lanuri, livezi, vii, grădini).',
    'Vegetația depinde de relief: câmpia e mai ales cultivată; la deal sunt păduri de stejar și fag, livezi, vii; la munte, păduri de fag, brad și molid, iar sus, pajiști.',
  ],
  cuvinte: [
    { cuvant: 'relief', sens: 'formele suprafeței pământului' },
    { cuvant: 'versant', sens: 'panta unei înălțimi sau a unei văi' },
    { cuvant: 'albie', sens: 'șanțul prin care curge râul' },
    { cuvant: 'afluent', sens: 'râu care se varsă în alt râu' },
    { cuvant: 'luncă', sens: 'teren jos și neted de lângă râu' },
    { cuvant: 'confluență', sens: 'locul unde se unesc două ape' },
  ],
  intrebari: [
    { q: 'Prin ce se deosebește podișul de câmpie?', r: 'Podișul este mai înalt și este tăiat de văi adânci; amândouă sunt netede.' },
    { q: 'Cum aflăm care este malul stâng al unui râu?', r: 'Privim în sensul în care curge apa: malul din stânga noastră este malul stâng.' },
    { q: 'Dă un exemplu de vegetație naturală și unul de vegetație cultivată.', r: 'Naturală: pădurea, pajiștea. Cultivată: lanul de grâu, livada, via.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Râul: izvor, albie, gura de vărsare. Malurile se stabilesc privind în sensul curgerii.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce formă de relief este cea mai înaltă?', null, 'muntele', ['dealul', 'câmpia'], 'Munții sunt cei mai înalți, cu vârfuri și stânci.'),
    e('De unde pornește un râu?', null, 'din izvor', ['din vărsare', 'din luncă'], 'Râul pornește dintr-un izvor.'),
    e('Pădurea este vegetație:', null, 'naturală', ['cultivată', 'de apă'], 'Pădurea crește singură; lanurile le cultivă oamenii.'),
    e('Dunărea este:', null, 'un fluviu', ['un pârâu', 'un iaz'], 'Dunărea este un râu foarte mare, care se varsă în mare: un fluviu.'),
    // mediu
    e('Terenul neted și jos de lângă râu, care se inundă la ape mari:', null, 'lunca', ['podișul', 'vârful'], 'Lunca este lângă râu.'),
    e('Un lac făcut de om în spatele unui zid pe râu este:', null, 'un lac de baraj', ['un izvor', 'o luncă'], 'Zidul construit pe râu se numește baraj.'),
    e('Locul în care un râu se termină în altă apă:', null, 'gura de vărsare', ['izvorul', 'albia'], 'Râul se varsă în altă apă la gura de vărsare.'),
    e('Înălțimea unui loc față de nivelul mării se numește:', null, 'altitudine', ['versant', 'luncă'], 'Altitudinea se măsoară de la nivelul mării.'),
    e('Care copac își pierde frunzele toamna?', null, 'stejarul', ['bradul', 'molidul'], 'Stejarul și fagul sunt foioase; bradul și molidul sunt conifere.'),
    // de gândire
    e('Un râu curge spre sud. Malul dinspre est este:', null, 'malul stâng', ['malul drept'], 'Privind spre sud, estul e în stânga ta.'),
    e('Pe un teren în pantă, pe deal, oamenii lasă mai des:', null, 'pădurea sau livada', ['lanuri mari de grâu', 'stufăriș'], 'Lanurile mari sunt pe câmpie, unde terenul e neted.'),
    e('De ce se construiesc diguri pe malurile râurilor?', null, 'ca apele mari să nu inunde lunca', ['ca peștii să nu plece', 'ca râul să curgă invers'], 'Digurile țin apa în albie când apele cresc.'),
    e('Un teren neted și înalt, tăiat de văi adânci, este:', null, 'un podiș', ['o câmpie', 'o luncă'], 'Câmpia e joasă; podișul e înalt, dar neted.'),
  ];
}
