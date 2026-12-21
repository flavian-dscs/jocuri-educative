// Istorie, clasa a IV-a (varianta Integrală): Mircea cel Bătrân și Iancu de Hunedoara — toată lecția de la școală, spusă
// concis. Ce știm deja: Evul Mediu, cele trei țări, Imperiul Otoman, sultanul, tributul, aliații. Mircea cel Bătrân,
// urmaș al lui Basarab I, domn al Țării Românești (1386 – 1418): țara până la Marea Neagră, cu Dobrogea, titlul, oastea
// cea mare, cetatea Giurgiu, alianțe. Rovine (1395) și sultanul Baiazid Fulgerul; „Scrisoarea a III-a” de Mihai Eminescu;
// mănăstirea Cozia, ctitor și ctitorie. Iancu de Hunedoara: familie de români din Transilvania, corbul cu inel (Corvin),
// Castelul Corvinilor, voievod al Transilvaniei, guvernator al Ungariei; apărarea Belgradului (1456) de oastea sultanului
// Mahomed al II-lea, clopotele de la amiază; fiul său, Matia Corvin, rege al Ungariei, născut la Cluj. Exersăm: axa
// timpului, durata domniei, secolul, comparația. Capcane: „cel Bătrân”, poezia nu e cronică, Iancu nu a fost rege.
// Cum ni-i amintim azi. Fără descrieri de lupte. Varianta De bază: cl4-istorie-mircea-iancu. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-mircea-iancu-integral', baza: 'cl4-istorie-mircea-iancu', titlu: 'Mircea cel Bătrân și Iancu de Hunedoara', icon: '⚔️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-mircea-iancu'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Mircea cel Bătrân', 'Rovine și Cozia', 'Iancu de Hunedoara', 'Belgradul și Matia Corvin', 'Exersăm împreună', 'Capcane', 'Cum ni-i amintim azi', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 12 ? { cls: 'ingust' } : {}), x, y, m }); // etichetele lungi se rup pe două rânduri
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim și Ce știm deja
const START = [ob('s1', '👑', 'Mircea cel Bătrân', 160, 140, 100), ob('s2', '🏰', 'Iancu de Hunedoara', 464, 140, 100), et('s3', 'doi apărători din Evul Mediu', 312, 290, '#fde68a', 20)];
const EV = [et('e1', 'ANTICHITATEA', 140, 80, '#e5e7eb', 19), { k: 'e2', w: '➜', x: 290, y: 80, m: 36, c: '#86efac' }, et('e3', 'EVUL MEDIU', 440, 80, '#fde68a', 22), et('e4', 'în Evul Mediu se întemeiază Țara Românească și Moldova', 312, 200, '#fffbea', 17), et('e5', 'Basarab I, 1330 • Bogdan, 1359', 312, 260, '#fffbea', 18)];
const TARI = [et('t1', 'Transilvania', 250, 70, '#fde68a', 20), et('t2', 'Moldova', 480, 100, '#bbf7d0', 20), et('t3', 'Țara Românească', 300, 170, '#bfdbfe', 20), et('t4', '🌙 la sud de Dunăre: Imperiul Otoman', 312, 280, '#fecaca', 19)];
const CUVINTE = [et('w1', 'SULTAN: conducătorul Imperiului Otoman', 312, 80, '#ffffff', 19), et('w2', 'TRIBUT: bani ceruți în fiecare an de o țară mai puternică', 312, 160, '#ffffff', 17), et('w3', 'ALIAT: țară prietenă, care ajută', 312, 240, '#bbf7d0', 19)];

// Mircea
const MIRCEA = [ob('m1', '👑', 'Mircea cel Bătrân', 112, 130, 80), ob('m2', '⛰️', 'de la munți...', 312, 130, 80), ob('m3', '🌊', '...până la Marea Neagră', 512, 130, 80), et('m4', 'domn al Țării Românești: 1386 – 1418', 312, 290, '#fde68a', 20)];
const TITLU = [et('ti1', 'în titlul lui Mircea:', 312, 70, '#e5e7eb', 18), et('ti2', '„... și al Dobrogei ...', 312, 130, '#fffbea', 20), et('ti3', 'până la Marea cea Mare”', 312, 180, '#fffbea', 20), et('ti4', 'Marea cea Mare = Marea Neagră', 312, 280, '#bbf7d0', 20)];
const OASTE = [ob('a1', '🧑‍🌾', 'țăranii', 112, 130, 80), ob('a2', '🛡️', 'boierii', 312, 130, 80), ob('a3', '🏰', 'cetatea Giurgiu, la Dunăre', 512, 130, 80), et('a4', 'oastea cea mare: toți apără țara', 312, 290, '#bbf7d0', 20)];

// Rovine și Scrisoarea a III-a
const ROVINE = [ob('r1', '🌿', 'Rovine: loc mlăștinos', 160, 130, 90), ob('r2', '🌙', 'sultanul Baiazid Fulgerul', 464, 130, 90), et('r3', '1395: Mircea își apără țara cu mult curaj', 312, 290, '#fde68a', 19)];
const POEZIE = [ob('p1', '📜', 'Eminescu: „Scrisoarea a III-a”', 160, 110, 80), ob('p2', '💬', 'Mircea și Baiazid', 464, 110, 80), et('p3', '— Tu ești Mircea? — Da-mpărate!', 312, 240, '#fffbea', 19), et('p4', '„Eu? Îmi apăr sărăcia și nevoile și neamul...”', 312, 300, '#fffbea', 17)];
const COZIA = [ob('c1', '⛪', 'mănăstirea Cozia', 312, 120, 110), et('c2', 'ctitoria lui Mircea, pe Valea Oltului', 312, 250, '#bbf7d0', 20), et('c3', 'CTITOR: cel care ridică o biserică sau o mănăstire', 312, 310, '#fffbea', 17)];

// Iancu
const IANCU = [ob('i1', '🛡️', 'Iancu de Hunedoara', 160, 130, 90), ob('i2', '🏰', 'Castelul Corvinilor', 464, 130, 90), et('i3', 'familie de români din Transilvania', 312, 290, '#fde68a', 20)];
const CORB = [ob('k1', '🐦', 'corbul cu inel în cioc', 160, 130, 90), ob('k2', '📜', 'corb = corvus, în latină', 464, 130, 90), et('k3', 'de aici numele familiei: CORVIN', 312, 290, '#fde68a', 20)];
const FUNCTII = [ob('f1', '🛡️', 'voievod al Transilvaniei', 160, 130, 90), ob('f2', '📜', 'guvernator al Ungariei', 464, 130, 90), et('f3', 'a condus regatul cât regele era copil', 312, 290, '#fffbea', 19)];

// Belgradul și Matia Corvin
const BELGRAD = [ob('b1', '🏯', 'cetatea Belgradului, 1456', 160, 130, 90), ob('b2', '🌙', 'sultanul Mahomed al II-lea', 464, 130, 90), et('b3', 'o apărare vestită în toată Europa', 312, 290, '#bbf7d0', 20)];
const CLOPOTE = [ob('cl1', '🔔', 'clopotele de la amiază', 312, 130, 110), et('cl2', 'se spune: și în amintirea apărării Belgradului', 312, 290, '#fffbea', 18)];
const MATIA = [ob('mt1', '🛡️', 'Iancu', 112, 130, 80), { k: 'mt2', w: '➜', x: 212, y: 130, m: 40, c: '#86efac' }, ob('mt3', '👑', 'Matia Corvin, fiul lui', 312, 130, 80), ob('mt4', '🏠', 'născut la Cluj', 512, 130, 80), et('mt5', 'Matia a ajuns rege al Ungariei', 312, 290, '#fde68a', 20)];

// Exersăm: axa 1350 – 1500, pas de un sfert de secol
const X1 = 40, P1 = 90, x1 = (an) => Math.round(X1 + ((an - 1350) / 25) * P1);
const AXA = { k: 'axa', img: axaImg(['1350', '1375', '1400', '1425', '1450', '1475', '1500'], X1, P1), x: 312, y: 310, m: 624, h: 100 };
const M1 = (l = false) => pe('m86', '👑', '1386', x1(1386), l), RO = (l = false) => pe('rov', '🛡️', '1395', x1(1395), l, 150), M2 = (l = false) => pe('m18', '🏁', '1418', x1(1418), l), BE = (l = false) => pe('bel', '🏯', '1456', x1(1456), l);
const LEG = [et('l1', '1386: Mircea devine domn', 470, 36, '#fffbea', 15), et('l2', '1395: Rovine', 470, 70, '#fffbea', 15), et('l3', '1418: sfârșitul domniei lui Mircea', 430, 104, '#fffbea', 15)];
const LEGB = et('l4', '1456: apărarea Belgradului', 160, 104, '#fde68a', 15);
const COMP = [
  et('k0', 'Mircea          |          Iancu', 312, 40, '#ffffff', 19),
  et('k1', 'Țara Românească | Transilvania', 312, 100, '#fffbea', 18),
  et('k2', 'Rovine, 1395 | Belgrad, 1456', 312, 160, '#fffbea', 18),
  et('k3', 'Cozia | Castelul Corvinilor', 312, 220, '#fffbea', 18),
  et('k4', 'amândoi: curaj și apărarea țării', 312, 300, '#bbf7d0', 19),
];

// Capcane și Azi
const NUME = [ob('n1', '👴', '„cel Bătrân” ≠ bătrân', 160, 130, 90), ob('n2', '👑', 'un urmaș cu același nume', 464, 130, 90), et('n3', 'supranume dat mai târziu, ca să-i deosebim', 312, 290, '#fecaca', 18)];
const AZI = [ob('z1', '🏰', 'vizităm Castelul Corvinilor', 112, 130, 80), ob('z2', '⛪', 'mănăstirea Cozia', 312, 130, 80), ob('z3', '🏫', 'școli și străzi cu numele lor', 512, 130, 80), et('z4', 'cum ni-i amintim azi', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi parcurgem toată lecția despre doi mari apărători din Evul Mediu: Mircea cel Bătrân și Iancu de Hunedoara. Vom afla ce au făcut, ce s-a scris despre ei și de ce ni-i amintim și azi.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Ce înseamnă Evul Mediu?' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Evul Mediu este o perioadă lungă din istorie, care a urmat după Antichitate. În Evul Mediu s-au întemeiat Țara Românească și Moldova, cum am învățat la lecția despre Basarab și Bogdan.', s: { obiecte: EV } },
  { c: 'B', poza: 'arata', t: 'Românii trăiau atunci în trei țări: Țara Românească, Moldova și Transilvania. La sud de Dunăre se întindea Imperiul Otoman, o împărăție foarte puternică, care voia să-și lărgească stăpânirea.', s: { obiecte: TARI } },
  { c: 'B', q: { text: 'Unde se afla Imperiul Otoman față de Țara Românească?', var: ['la sud de Dunăre', 'la nord de Carpați', 'peste Oceanul Atlantic'], corect: 'la sud de Dunăre', bine: 'Corect! Imperiul Otoman se întindea la sud de Dunăre.', rau: 'Imperiul Otoman era chiar la sud, dincolo de Dunăre, foarte aproape de Țara Românească.' }, s: { obiecte: cu(TARI, 't4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Imperiul Otoman era condus de un sultan. El cerea țărilor mai mici tribut, adică bani plătiți în fiecare an. Ca să se apere, țările mici căutau aliați, adică țări prietene, care să le ajute.', s: { obiecte: CUVINTE } },
  { c: 'B', q: { text: 'Cine conducea Imperiul Otoman?', var: ['sultanul', 'voievodul', 'cnezul'], corect: 'sultanul', bine: 'Bravo! Imperiul Otoman era condus de sultani.', rau: 'Voievodul și cnezul erau conducători la noi. Imperiul Otoman era condus de un sultan.' }, s: { obiecte: cu(CUVINTE, 'w1', { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Țările noastre erau mult mai mici. Cum au reușit să se apere?' },

  // Mircea, domnul Țării Românești
  { cap: 2, c: 'B', poza: 'arata', t: 'Cu curaj, cu oameni uniți și cu conducători înțelepți. Mircea, un urmaș al lui Basarab întâi, a fost domn al Țării Românești din o mie trei sute optzeci și șase până în o mie patru sute optsprezece. A fost una dintre cele mai lungi domnii.', s: { obiecte: MIRCEA } },
  { c: 'B', poza: 'arata', t: 'Sub Mircea, țara s-a întins de la munți până la Marea Neagră, cu tot cu Dobrogea. În titlul lui scria că stăpânește până la Marea cea Mare, adică Marea Neagră.', s: { obiecte: TITLU } },
  { c: 'B', q: { text: 'Ce ținut de la Marea Neagră cuprindea țara lui Mircea?', var: ['Dobrogea', 'Maramureșul', 'Banatul'], corect: 'Dobrogea', bine: 'Corect! Cu Dobrogea, țara lui Mircea ajungea până la mare.', rau: 'Maramureșul și Banatul sunt departe de mare. Țara lui Mircea cuprindea Dobrogea.' }, s: { obiecte: cu(TITLU, 'ti2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mircea a avut o oaste numită oastea cea mare: când țara era în pericol, o apărau și boierii, și țăranii. A întărit cetățile de la Dunăre, ca Giurgiu, și a încheiat înțelegeri cu regii Poloniei și Ungariei, ca să se ajute între ei.', s: { obiecte: OASTE } },
  { c: 'B', q: { text: 'Cine făcea parte din oastea cea mare a lui Mircea?', var: ['și boierii, și țăranii', 'doar boierii', 'doar negustorii'], corect: 'și boierii, și țăranii', bine: 'Bravo! În oastea cea mare, și țăranii, și boierii apărau țara.', rau: 'Oastea cea mare îi cuprindea pe toți: și boierii, și țăranii.' }, s: { obiecte: cu(OASTE, ['a1', 'a2'], { lumina: true }) } },

  // Rovine și Scrisoarea a III-a
  { cap: 3, c: 'B', poza: 'arata', t: 'În o mie trei sute nouăzeci și cinci, sultanul Baiazid, numit Fulgerul pentru că se mișca repede cu oastea, a venit cu o oaste uriașă. La Rovine, un loc mlăștinos, oastea lui Mircea și-a apărat cu mult curaj țara, iar sultanul s-a retras peste Dunăre.', s: { obiecte: ROVINE } },
  { c: 'B', q: { text: 'Unde și-a apărat Mircea țara în 1395?', rostit: 'Unde și-a apărat Mircea țara în o mie trei sute nouăzeci și cinci?', var: ['la Rovine', 'la Belgrad', 'la Vaslui'], corect: 'la Rovine', bine: 'Corect! La Rovine, în fața oștii sultanului Baiazid.', rau: 'Belgradul e legat de Iancu, iar Vasluiul de Ștefan cel Mare. Mircea a fost la Rovine.' }, s: { obiecte: ROVINE } },
  { c: 'B', poza: 'arata', t: 'Peste aproape cinci sute de ani, poetul Mihai Eminescu a scris despre această întâlnire în Scrisoarea a treia. Sultanul îl întreabă: Tu ești Mircea? Iar Mircea răspunde simplu: Da, împărate! Sultanul se laudă cu oastea lui, iar Mircea îi spune liniștit că își apără sărăcia, nevoile și neamul.', s: { obiecte: POEZIE } },
  { c: 'C', poza: 'bucuros', t: 'Mircea nu s-a speriat de lăudăroșenia sultanului!' },
  { c: 'B', poza: 'arata', t: 'Exact. Poetul ni-l arată calm, înțelept și iubitor de țară. Mircea a ridicat și mănăstirea Cozia, pe Valea Oltului. Cel care ridică o biserică sau o mănăstire se numește ctitor, iar clădirea este ctitoria lui.', s: { obiecte: COZIA } },
  { c: 'B', q: { text: 'În ce poezie scrie Eminescu despre Mircea cel Bătrân?', var: ['Scrisoarea a III-a', 'Luceafărul', 'Somnoroase păsărele'], corect: 'Scrisoarea a III-a', bine: 'Corect! În Scrisoarea a treia, Eminescu scrie despre întâlnirea lui Mircea cu sultanul Baiazid.', rau: 'Luceafărul și Somnoroase păsărele sunt alte poezii ale lui Eminescu. Despre Mircea scrie în Scrisoarea a treia.' }, s: { obiecte: POEZIE } },
  { c: 'B', q: { text: 'Ce înseamnă „ctitor”?', rostit: 'Ce înseamnă ctitor?', var: ['cel care ridică o biserică sau o mănăstire', 'cel care scrie o cronică', 'un oștean din oastea cea mare'], corect: 'cel care ridică o biserică sau o mănăstire', bine: 'Bravo! Mircea este ctitorul mănăstirii Cozia.', rau: 'Cel care scrie cronici este cronicarul. Ctitorul este cel care ridică o biserică sau o mănăstire.' }, s: { obiecte: cu(COZIA, 'c3', { lumina: true }) } },

  // Iancu de Hunedoara
  { cap: 4, c: 'B', poza: 'arata', t: 'Iancu de Hunedoara se trăgea dintr-o familie de români din Transilvania. Tatăl lui primise de la regele Ungariei cetatea de la Hunedoara, pe care Iancu a mărit-o și a înfrumusețat-o. Azi o numim Castelul Corvinilor.', s: { obiecte: IANCU } },
  { c: 'B', poza: 'arata', t: 'Pe stema familiei era un corb cu un inel de aur în cioc. În latină, corbul se numește corvus. De aici vine numele familiei: Corvin.', s: { obiecte: CORB } },
  { c: 'B', q: { text: 'Ce pasăre se află pe stema familiei lui Iancu?', var: ['corbul', 'acvila', 'porumbelul'], corect: 'corbul', bine: 'Corect! Corbul, cu un inel în cioc. De la corvus vine numele Corvin.', rau: 'Acvila e pe stema Țării Românești. Pe stema familiei lui Iancu e un corb cu un inel în cioc.' }, s: { obiecte: CORB } },
  { c: 'B', poza: 'arata', t: 'Iancu a fost voievod al Transilvaniei. Mai târziu a devenit guvernator al Ungariei: a condus regatul în locul regelui, care era încă un copil. Toată viața a organizat oștiri ca să apere aceste ținuturi de Imperiul Otoman. A avut multe victorii, uneori a pierdut, dar nu a renunțat.', s: { obiecte: FUNCTII } },
  { c: 'B', q: { text: 'Ce a fost Iancu de Hunedoara?', var: ['voievod al Transilvaniei și guvernator al Ungariei', 'rege al Ungariei', 'domn al Moldovei'], corect: 'voievod al Transilvaniei și guvernator al Ungariei', bine: 'Bravo! Iancu a fost voievod și guvernator, dar nu rege.', rau: 'Iancu nu a fost rege și nici domn al Moldovei. A fost voievod al Transilvaniei și guvernator al Ungariei.' }, s: { obiecte: FUNCTII } },

  // Belgradul și Matia Corvin
  { cap: 5, c: 'B', poza: 'arata', t: 'În o mie patru sute cincizeci și șase, sultanul Mahomed al Doilea, cel care cucerise Constantinopolul cu trei ani înainte, a înconjurat cetatea Belgradului. Iancu a venit în ajutor, iar cetatea a fost apărată. Vestea a ajuns în toată Europa.', s: { obiecte: BELGRAD } },
  { c: 'B', poza: 'arata', t: 'Se spune că de atunci, în multe țări, clopotele bat la amiază și în amintirea acestei apărări.', s: { obiecte: CLOPOTE } },
  { c: 'B', q: { text: 'Ce cetate a apărat Iancu în 1456?', rostit: 'Ce cetate a apărat Iancu în o mie patru sute cincizeci și șase?', var: ['Belgradul', 'Giurgiu', 'Suceava'], corect: 'Belgradul', bine: 'Corect! Apărarea Belgradului a fost cea mai vestită faptă a lui Iancu.', rau: 'Giurgiu e cetatea lui Mircea, iar Suceava a lui Ștefan cel Mare. Iancu a apărat Belgradul.' }, s: { obiecte: BELGRAD } },
  { c: 'B', poza: 'arata', t: 'Fiul lui Iancu, Matia Corvin, s-a născut la Cluj. El a ajuns rege al Ungariei și a fost unul dintre cei mai cunoscuți regi ai ei. La Cluj i se poate vizita casa natală.', s: { obiecte: MATIA } },
  { c: 'B', q: { text: 'Cine a ajuns rege al Ungariei?', var: ['Matia Corvin, fiul lui Iancu', 'Iancu de Hunedoara', 'Mircea cel Bătrân'], corect: 'Matia Corvin, fiul lui Iancu', bine: 'Bravo! Iancu a fost voievod și guvernator, iar fiul lui, Matia, a fost rege.', rau: 'Iancu a fost voievod și guvernator, nu rege. Rege al Ungariei a ajuns fiul lui, Matia Corvin.' }, s: { obiecte: cu(MATIA, 'mt5', { lumina: true }) } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului. Aici, între două liniuțe vecine sunt douăzeci și cinci de ani, adică un sfert de secol. Mircea devine domn în o mie trei sute optzeci și șase și domnește până în o mie patru sute optsprezece.', s: { obiecte: [AXA, ...M1(true), ...RO(), ...M2(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani a domnit Mircea (1386 – 1418)?', rostit: 'Câți ani a domnit Mircea, de la o mie trei sute optzeci și șase până la o mie patru sute optsprezece?', var: [32, 42, 22], corect: 32, bine: 'Corect! O mie patru sute optsprezece minus o mie trei sute optzeci și șase fac treizeci și doi de ani.', rau: 'Scădem: o mie patru sute optsprezece minus o mie trei sute optzeci și șase fac treizeci și doi de ani.' }, s: { obiecte: [AXA, ...M1(true), ...RO(), ...M2(true), ...LEG] } },
  { c: 'C', poza: 'gandeste', t: 'Acum pun apărarea Belgradului, din o mie patru sute cincizeci și șase. E la dreapta, după domnia lui Mircea!', s: { obiecte: [AXA, ...M1(), ...RO(), ...M2(), ...BE(true), ...LEG, LEGB] } },
  { c: 'B', q: { text: 'Anul 1456 face parte din secolul:', rostit: 'Anul o mie patru sute cincizeci și șase face parte din secolul:', var: ['al cincisprezecelea', 'al paisprezecelea', 'al patrulea'], corect: 'al cincisprezecelea', bine: 'Bravo! Tăiem ultimele două cifre, rămâne paisprezece, adunăm unu: secolul al cincisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne paisprezece. Adunăm unu și obținem secolul al cincisprezecelea.' }, s: { obiecte: [AXA, ...M1(), ...RO(), ...M2(), ...BE(true), ...LEG, LEGB] } },
  { c: 'B', poza: 'arata', t: 'Acum îi comparăm, ca istoricii, într-un tabel. Ce îi deosebește: țara, fapta cea mai cunoscută, clădirea legată de ei. Ce îi aseamănă: curajul și grija pentru apărarea țării.', s: { obiecte: COMP } },
  { c: 'B', q: { text: 'Care clădire este legată de Iancu de Hunedoara?', var: ['Castelul Corvinilor', 'mănăstirea Cozia'], corect: 'Castelul Corvinilor', bine: 'Corect! Cozia e ctitoria lui Mircea, iar Castelul Corvinilor e al familiei lui Iancu.', rau: 'Cozia a fost ridicată de Mircea. De Iancu e legat Castelul Corvinilor.' }, s: { obiecte: cu(COMP, 'k3', { lumina: true }) } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: cel Bătrân nu înseamnă că Mircea era bătrân când a domnit. Supranumele i s-a dat mai târziu, ca să nu fie încurcat cu un urmaș care purta același nume.', s: { obiecte: NUME } },
  { c: 'B', q: { text: 'De ce i se spune lui Mircea „cel Bătrân”?', rostit: 'De ce i se spune lui Mircea cel Bătrân?', var: ['ca să nu fie încurcat cu un urmaș', 'pentru că a trăit o sută de ani', 'pentru că avea barbă albă'], corect: 'ca să nu fie încurcat cu un urmaș', bine: 'Bravo! Supranumele l-a deosebit de un urmaș cu același nume.', rau: 'Supranumele nu arată vârsta. L-a deosebit de un urmaș care se numea tot Mircea.' }, s: { obiecte: NUME } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: poezia nu este o cronică. Cuvintele din Scrisoarea a treia le-a scris Eminescu, cu sute de ani mai târziu. Ele arată ce simțea poetul despre Mircea, nu ce a spus Mircea chiar atunci. A treia capcană: Iancu nu a fost rege. Rege a fost fiul lui, Matia.', s: { obiecte: POEZIE } },
  { c: 'B', q: { text: 'Cuvintele lui Mircea din „Scrisoarea a III-a” sunt:', rostit: 'Cuvintele lui Mircea din Scrisoarea a treia sunt:', var: ['scrise de poet, mai târziu', 'notate chiar atunci de un cronicar'], corect: 'scrise de poet, mai târziu', bine: 'Bravo! Este o operă literară. Ne arată cum l-a văzut Eminescu pe Mircea.', rau: 'Poezia a fost scrisă de Eminescu cu sute de ani mai târziu. Cuvintele sunt ale poetului.' }, s: { obiecte: POEZIE } },

  // Cum ni-i amintim azi
  { cap: 8, c: 'B', poza: 'arata', t: 'Și azi îi putem întâlni pe Mircea și pe Iancu. Castelul Corvinilor și mănăstirea Cozia pot fi vizitate. Multe școli, străzi și piețe din țară le poartă numele.', s: { obiecte: AZI } },
  { c: 'C', poza: 'bucuros', t: 'Pe strada bunicii este o școală care poartă numele lui Mircea cel Bătrân!' },
  { c: 'B', q: { text: 'La Castelul Corvinilor, despre ce conducător îți amintește ghidul?', var: ['Iancu de Hunedoara', 'Mircea cel Bătrân', 'Dragoș'], corect: 'Iancu de Hunedoara', bine: 'Corect! Castelul de la Hunedoara a fost mărit de Iancu.', rau: 'Mircea e legat de Cozia, iar Dragoș de Moldova. Castelul Corvinilor e al lui Iancu de Hunedoara.' }, s: { obiecte: cu(AZI, 'z1', { lumina: true }) } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre Mircea cel Bătrân și Iancu de Hunedoara.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Imperiul Otoman, condus de sultan, cerea tribut țărilor mai mici.', 'Mircea cel Bătrân: domn al Țării Românești, 1386 – 1418; țara până la Marea Neagră, cu Dobrogea.', 'Oastea cea mare: boieri și țărani. Rovine, 1395: sultanul Baiazid se retrage.', 'Eminescu, „Scrisoarea a III-a”; Mircea, ctitorul mănăstirii Cozia.', 'Iancu de Hunedoara: voievod al Transilvaniei, guvernator al Ungariei; Castelul Corvinilor.', 'Belgrad, 1456: cetatea apărată; clopotele de la amiază.', 'Matia Corvin, fiul lui Iancu, rege al Ungariei. Poezia nu e cronică.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['Evul Mediu: perioada de după Antichitate', 'sultan: conducătorul Imperiului Otoman', 'tribut: bani ceruți în fiecare an de o țară mai puternică', 'ctitor: cel care ridică o biserică sau o mănăstire', 'guvernator: cel care conduce o țară în locul regelui'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'În Evul Mediu, Imperiul Otoman, condus de sultan, voia să-și lărgească stăpânirea și cerea tribut țărilor mai mici.',
    'Mircea cel Bătrân a fost domn al Țării Românești (1386 – 1418); țara lui ajungea până la Marea Neagră, cu Dobrogea.',
    'În oastea cea mare a lui Mircea luptau și boierii, și țăranii. La Rovine (1395), Mircea și-a apărat țara de sultanul Baiazid.',
    'Mihai Eminescu scrie despre Mircea în „Scrisoarea a III-a”. Mircea este ctitorul mănăstirii Cozia.',
    'Iancu de Hunedoara, dintr-o familie de români din Transilvania, a fost voievod al Transilvaniei și guvernator al Ungariei.',
    'În 1456, Iancu a apărat cetatea Belgradului; se spune că de atunci bat clopotele la amiază.',
    'Fiul lui Iancu, Matia Corvin, a fost rege al Ungariei. Castelul Corvinilor se află la Hunedoara.',
  ],
  cuvinte: [
    { cuvant: 'Evul Mediu', sens: 'perioada lungă de după Antichitate' },
    { cuvant: 'sultan', sens: 'conducătorul Imperiului Otoman' },
    { cuvant: 'tribut', sens: 'bani ceruți în fiecare an de o țară mai puternică' },
    { cuvant: 'ctitor', sens: 'cel care ridică o biserică sau o mănăstire' },
    { cuvant: 'guvernator', sens: 'cel care conduce o țară în locul regelui' },
  ],
  intrebari: [
    { q: 'Ce țară a condus Mircea cel Bătrân și ce ținut a adăugat la ea?', r: 'Țara Românească; Dobrogea, până la Marea Neagră.' },
    { q: 'Ce cetate a apărat Iancu de Hunedoara în 1456?', r: 'Cetatea Belgradului.' },
    { q: 'Cine a fost Matia Corvin?', r: 'Fiul lui Iancu de Hunedoara, rege al Ungariei.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mircea: Țara Românească, Rovine, Cozia. Iancu: Transilvania, Belgrad, Castelul Corvinilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Ce țară a condus Mircea cel Bătrân?', null, 'Țara Românească', ['Moldova', 'Transilvania'], 'Mircea a fost domn al Țării Românești.'),
    e('Unde se află Castelul Corvinilor?', null, 'la Hunedoara', ['la Suceava', 'la Constanța'], 'Castelul Corvinilor este la Hunedoara.'),
    e('Cine conducea Imperiul Otoman?', null, 'sultanul', ['voievodul', 'cnezul'], 'Imperiul Otoman era condus de sultani.'),
    e('Ce mănăstire a ridicat Mircea cel Bătrân?', null, 'Cozia', ['Putna', 'Voroneț'], 'Cozia este ctitoria lui Mircea, pe Valea Oltului.'),
    // mediu
    e('În ce an a fost apărat Belgradul de Iancu?', null, 1456, [1395, 1418], 'Belgradul a fost apărat în o mie patru sute cincizeci și șase.'),
    e('Ce ținut cuprindea țara lui Mircea, la Marea Neagră?', null, 'Dobrogea', ['Maramureșul', 'Banatul'], 'Țara lui Mircea ajungea până la mare, cu Dobrogea.'),
    e('Ce era „oastea cea mare”?', 'Ce era oastea cea mare?', 'oastea cu toți: boieri și țărani', ['o oaste de negustori', 'oastea sultanului'], 'În oastea cea mare apărau țara și boierii, și țăranii.'),
    e('Ce poet a scris despre Mircea și Baiazid?', null, 'Mihai Eminescu', ['Ion Creangă', 'Grigore Ureche'], 'Eminescu a scris despre ei în Scrisoarea a treia.'),
    e('De unde vine numele Corvin?', null, 'de la corbul de pe stema familiei', ['de la un oraș din Italia', 'de la un râu'], 'Corbul se numește corvus în latină.'),
    e('Cine a fost Matia Corvin?', null, 'fiul lui Iancu, rege al Ungariei', ['tatăl lui Mircea', 'un sultan otoman'], 'Matia, născut la Cluj, a ajuns rege al Ungariei.'),
    // de gândire
    e('Rovine (1395) și Belgrad (1456): câți ani între ele?', 'Rovine, din o mie trei sute nouăzeci și cinci, și Belgradul, din o mie patru sute cincizeci și șase: câți ani între ele?', 61, [51, 71], 'O mie patru sute cincizeci și șase minus o mie trei sute nouăzeci și cinci fac șaizeci și unu.'),
    e('De ce i se spune lui Mircea „cel Bătrân”?', 'De ce i se spune lui Mircea cel Bătrân?', 'ca să nu fie încurcat cu un urmaș', ['pentru că a trăit o sută de ani', 'pentru că avea barbă albă'], 'Supranumele l-a deosebit de un urmaș cu același nume.'),
    e('Dialogul din „Scrisoarea a III-a” este:', 'Dialogul din Scrisoarea a treia este:', 'imaginat de poet', ['notat de un cronicar', 'un document al sultanului'], 'Poezia e o operă literară, scrisă cu sute de ani mai târziu.'),
    e('Ce îi aseamănă pe Mircea și pe Iancu?', null, 'curajul în apărarea țării', ['au condus aceeași țară', 'au fost amândoi regi'], 'Amândoi și-au apărat cu curaj ținuturile de Imperiul Otoman.'),
  ];
}
