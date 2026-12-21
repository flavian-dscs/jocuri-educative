// Istorie, clasa a IV-a (varianta Completă): Mircea cel Bătrân și Iancu de Hunedoara, pe larg. Țările Române în Evul
// Mediu și Imperiul Otoman; Mircea cel Bătrân (1386 – 1418): țara până la Marea Neagră, cu Dobrogea, oastea cea mare,
// Rovine (1395), sultanul Baiazid, „Scrisoarea a III-a” de Eminescu (poezia nu e cronică), mănăstirea Cozia, ctitorul;
// Iancu de Hunedoara: dintr-o familie de români din Transilvania, voievod al Transilvaniei și guvernator al Ungariei,
// Castelul Corvinilor, apărarea Belgradului (1456), clopotele de la amiază, fiul său Matia Corvin, rege al Ungariei;
// exersăm: axa timpului (1386, 1395, 1418, 1456), durata domniei, secolul, comparația; capcane: „cel Bătrân”, Iancu nu a
// fost rege, poezia nu e cronică; aplicăm: locuri și nume care ni-i amintesc azi. Fără descrieri de lupte.
// Varianta De bază: cl4-istorie-mircea-iancu. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-mircea-iancu-complet', baza: 'cl4-istorie-mircea-iancu', titlu: 'Mircea cel Bătrân și Iancu de Hunedoara', icon: '⚔️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-mircea-iancu'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const txt = (x, y, t, m = 17, fill = '#fde68a') => `<text x="${x}" y="${y}" font-size="${m}" font-family="Arial" font-weight="700" fill="${fill}" text-anchor="middle">${t}</text>`;
const axaImg = (etichete, X0, PAS) => svg(`<line x1="12" y1="30" x2="604" y2="30" stroke="#fff8dc" stroke-width="5"/><polygon points="604,19 622,30 604,41" fill="#fff8dc"/>${etichete.map((t, i) => `<line x1="${X0 + i * PAS}" y1="16" x2="${X0 + i * PAS}" y2="44" stroke="#fff8dc" stroke-width="3"/>${txt(X0 + i * PAS, 66, t)}`).join('')}`, 624, 100);
const pe = (k, e, l, x, lum = false, y = 205) => [{ k, e, m: 34, l, x, y, lumina: lum }, { k: `${k}-s`, w: '│', m: 24, c: '#fde68a', x, y: 262 }];

// Pornim
const START = [ob('s1', '👑', 'Mircea cel Bătrân', 200, 140, 100), ob('s2', '🏰', 'Iancu de Hunedoara', 430, 140, 100), et('s3', 'doi apărători din Evul Mediu', 312, 290, '#fde68a', 20)];
const TARI = [et('t1', 'Transilvania', 250, 70, '#fde68a', 20), et('t2', 'Moldova', 480, 100, '#bbf7d0', 20), et('t3', 'Țara Românească', 300, 170, '#bfdbfe', 20), et('t4', '🌙 la sud de Dunăre: Imperiul Otoman', 312, 280, '#fecaca', 19)];

// Descoperim
const MIRCEA = [ob('m1', '👑', 'Mircea cel Bătrân', 112, 130, 80), ob('m2', '⛰️', 'de la munți...', 312, 130, 80), ob('m3', '🌊', '...până la Marea Neagră', 512, 130, 80), et('m4', 'domn al Țării Românești: 1386 – 1418', 312, 290, '#fde68a', 20)];
const OASTE = [ob('a1', '🧑‍🌾', 'țăranii', 170, 130, 90), ob('a2', '🛡️', 'boierii', 460, 130, 90), et('a3', 'oastea cea mare: toți apără țara', 312, 290, '#bbf7d0', 20)];
const ROVINE = [ob('r1', '🛡️', 'Rovine, 1395', 200, 130, 100), ob('r2', '🌙', 'sultanul Baiazid', 430, 130, 100), et('r3', 'Mircea își apără țara cu mult curaj', 312, 290, '#fde68a', 20)];
const POEZIE = [ob('p1', '📜', 'Eminescu: Scrisoarea a III-a', 170, 120, 90), ob('p2', '💬', 'dialogul Mircea – Baiazid', 460, 120, 90), et('p3', '„Eu? Îmi apăr sărăcia și nevoile și neamul...”', 312, 290, '#fffbea', 17)];
const COZIA = [ob('c1', '⛪', 'mănăstirea Cozia', 312, 140, 120), et('c2', 'ctitoria lui Mircea, pe Valea Oltului', 312, 290, '#bbf7d0', 20)];
const IANCU = [ob('i1', '🛡️', 'Iancu de Hunedoara', 112, 130, 80), ob('i2', '🏰', 'Castelul Corvinilor', 312, 130, 80), ob('i3', '📜', 'guvernator al Ungariei', 512, 130, 80), et('i4', 'voievod al Transilvaniei', 312, 290, '#fde68a', 20)];
const BELGRAD = [ob('b1', '🏯', 'cetatea Belgradului, 1456', 200, 130, 100), ob('b2', '🔔', 'clopotele de la amiază', 430, 130, 100), et('b3', 'o apărare vestită în toată Europa', 312, 290, '#bbf7d0', 20)];
const MATIA = [ob('mt1', '🛡️', 'Iancu', 170, 130, 90), { k: 'mt2', w: '➜', x: 312, y: 130, m: 40, c: '#86efac' }, ob('mt3', '👑', 'Matia Corvin, fiul lui', 460, 130, 90), et('mt4', 'Matia a ajuns rege al Ungariei', 312, 290, '#fde68a', 20)];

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

// Capcane și Aplicăm
const NUME = [ob('n1', '👴', '„cel Bătrân” ≠ bătrân', 170, 130, 90), ob('n2', '👑', 'Mircea, un urmaș cu același nume', 460, 130, 90), et('n3', 'supranume dat mai târziu, ca să-i deosebim', 312, 290, '#fecaca', 18)];
const AZI = [ob('z1', '🏰', 'vizităm Castelul Corvinilor', 112, 130, 80), ob('z2', '⛪', 'mănăstirea Cozia', 312, 130, 80), ob('z3', '🏫', 'școli și străzi cu numele lor', 512, 130, 80), et('z4', 'cum ni-i amintim azi', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îi cunoaștem pe doi mari apărători din Evul Mediu: Mircea cel Bătrân și Iancu de Hunedoara. Vom afla ce au făcut, ce s-a scris despre ei și de ce ni-i amintim și azi.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'În Evul Mediu, românii trăiau în trei țări: Țara Românească, Moldova și Transilvania. La sud de Dunăre se întindea Imperiul Otoman, o împărăție foarte puternică, condusă de sultani, care voia să-și lărgească stăpânirea.', s: { obiecte: TARI } },
  { c: 'C', poza: 'gandeste', t: 'Și țările noastre erau mult mai mici. Cum au reușit să se apere?' },
  { c: 'B', poza: 'arata', t: 'Cu curaj, cu oameni uniți și cu conducători înțelepți. Mircea și Iancu sunt doi dintre ei.' },
  { c: 'B', q: { text: 'Unde se afla Imperiul Otoman față de Țara Românească?', var: ['la sud de Dunăre', 'la nord de Carpați', 'peste Oceanul Atlantic'], corect: 'la sud de Dunăre', bine: 'Corect! Imperiul Otoman se întindea la sud de Dunăre.', rau: 'Imperiul Otoman era chiar la sud, dincolo de Dunăre, foarte aproape de Țara Românească.' }, s: { obiecte: cu(TARI, 't4', { lumina: true }) } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Mircea a domnit în Țara Românească din o mie trei sute optzeci și șase până în o mie patru sute optsprezece. Sub el, țara se întindea de la munți până la Marea Neagră, cu tot cu Dobrogea.', s: { obiecte: MIRCEA } },
  { c: 'B', poza: 'arata', t: 'Mircea a avut o oaste numită oastea cea mare. În ea nu luptau doar boierii, ci și țăranii. Când țara era în pericol, toți o apărau împreună.', s: { obiecte: OASTE } },
  { c: 'B', q: { text: 'Cine făcea parte din oastea cea mare a lui Mircea?', var: ['și boierii, și țăranii', 'doar boierii', 'doar negustorii'], corect: 'și boierii, și țăranii', bine: 'Bravo! În oastea cea mare, și țăranii, și boierii apărau țara.', rau: 'Oastea cea mare îi cuprindea pe toți: și boierii, și țăranii.' }, s: { obiecte: OASTE } },
  { c: 'B', poza: 'arata', t: 'În o mie trei sute nouăzeci și cinci, sultanul Baiazid a venit cu o oaste uriașă. La Rovine, oastea lui Mircea și-a apărat cu mult curaj țara, iar sultanul s-a retras peste Dunăre.', s: { obiecte: ROVINE } },
  { c: 'B', poza: 'arata', t: 'Peste aproape cinci sute de ani, poetul Mihai Eminescu a scris despre această întâlnire în Scrisoarea a treia. În poezie, sultanul se laudă cu oastea lui, iar Mircea îi răspunde liniștit că își apără doar sărăcia, nevoile și neamul.', s: { obiecte: POEZIE } },
  { c: 'B', poza: 'arata', t: 'Mircea a ridicat și mănăstirea Cozia, pe Valea Oltului. Cel care ridică o biserică sau o mănăstire se numește ctitor, iar clădirea este ctitoria lui.', s: { obiecte: COZIA } },
  { c: 'B', q: { text: 'În ce poezie scrie Eminescu despre Mircea cel Bătrân?', var: ['Scrisoarea a treia', 'Luceafărul', 'Somnoroase păsărele'], corect: 'Scrisoarea a treia', bine: 'Corect! În Scrisoarea a treia, Eminescu scrie despre întâlnirea lui Mircea cu sultanul Baiazid.', rau: 'Luceafărul și Somnoroase păsărele sunt alte poezii ale lui Eminescu. Despre Mircea scrie în Scrisoarea a treia.' }, s: { obiecte: POEZIE } },
  { c: 'B', poza: 'arata', t: 'Iancu de Hunedoara se trăgea dintr-o familie de români din Transilvania. A fost voievod al Transilvaniei, iar o vreme a condus chiar regatul Ungariei, ca guvernator. Familia lui avea castelul de la Hunedoara, pe care Iancu l-a mărit: azi îl numim Castelul Corvinilor.', s: { obiecte: IANCU } },
  { c: 'B', poza: 'arata', t: 'Cea mai vestită faptă a lui a fost apărarea cetății Belgradului, în o mie patru sute cincizeci și șase. Oastea lui a apărat cetatea, iar vestea a ajuns în toată Europa. Se spune că de atunci, în multe țări, clopotele bat la amiază și în amintirea acestei apărări.', s: { obiecte: BELGRAD } },
  { c: 'B', poza: 'arata', t: 'Fiul lui Iancu, Matia Corvin, a ajuns rege al Ungariei și a fost unul dintre cei mai cunoscuți regi ai ei.', s: { obiecte: MATIA } },
  { c: 'B', q: { text: 'Cine a ajuns rege al Ungariei?', var: ['Matia Corvin, fiul lui Iancu', 'Iancu de Hunedoara', 'Mircea cel Bătrân'], corect: 'Matia Corvin, fiul lui Iancu', bine: 'Bravo! Iancu a fost voievod și guvernator, iar fiul lui, Matia, a fost rege.', rau: 'Iancu a fost voievod și guvernator, nu rege. Rege al Ungariei a ajuns fiul lui, Matia Corvin.' }, s: { obiecte: MATIA } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Așezăm faptele pe axa timpului. Aici, între două liniuțe vecine sunt douăzeci și cinci de ani, adică un sfert de secol. Mircea devine domn în o mie trei sute optzeci și șase și domnește până în o mie patru sute optsprezece.', s: { obiecte: [AXA, ...M1(true), ...RO(), ...M2(true), ...LEG] } },
  { c: 'B', q: { text: 'Câți ani a domnit Mircea (1386 – 1418)?', rostit: 'Câți ani a domnit Mircea, de la o mie trei sute optzeci și șase până la o mie patru sute optsprezece?', var: [32, 42, 22], corect: 32, bine: 'Corect! O mie patru sute optsprezece minus o mie trei sute optzeci și șase fac treizeci și doi de ani. O domnie foarte lungă!', rau: 'Scădem: o mie patru sute optsprezece minus o mie trei sute optzeci și șase fac treizeci și doi de ani.' } },
  { c: 'C', poza: 'gandeste', t: 'Acum pun apărarea Belgradului, din o mie patru sute cincizeci și șase. E la dreapta, după domnia lui Mircea!', s: { obiecte: [AXA, ...M1(), ...RO(), ...M2(), ...BE(true), ...LEG, LEGB] } },
  { c: 'B', q: { text: 'Anul 1456 face parte din secolul:', rostit: 'Anul o mie patru sute cincizeci și șase face parte din secolul:', var: ['al cincisprezecelea', 'al paisprezecelea', 'al patrulea'], corect: 'al cincisprezecelea', bine: 'Bravo! Tăiem ultimele două cifre, rămâne paisprezece, adunăm unu: secolul al cincisprezecelea.', rau: 'Tăiem ultimele două cifre: rămâne paisprezece. Adunăm unu și obținem secolul al cincisprezecelea.' }, s: { obiecte: [AXA, ...M1(), ...RO(), ...M2(), ...BE(true), ...LEG, LEGB] } },
  { c: 'B', poza: 'arata', t: 'Acum îi comparăm, ca istoricii, într-un tabel. Ce îi deosebește: țara, locul faptei celei mai cunoscute, clădirea legată de ei. Ce îi aseamănă: curajul și grija pentru apărarea țării.', s: { obiecte: COMP } },
  { c: 'B', q: { text: 'Care clădire este legată de Iancu de Hunedoara?', var: ['Castelul Corvinilor', 'mănăstirea Cozia'], corect: 'Castelul Corvinilor', bine: 'Corect! Cozia e ctitoria lui Mircea, iar Castelul Corvinilor e al familiei lui Iancu.', rau: 'Cozia a fost ridicată de Mircea. De Iancu e legat Castelul Corvinilor.' }, s: { obiecte: cu(COMP, 'k3', { lumina: true }) } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: cel Bătrân nu înseamnă că Mircea era bătrân. Supranumele i s-a dat mai târziu, ca să nu fie încurcat cu un urmaș care purta același nume.', s: { obiecte: NUME } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: poezia nu este o cronică. Cuvintele din Scrisoarea a treia le-a scris Eminescu, cu sute de ani mai târziu. Ele arată ce simțea poetul despre Mircea, nu ce a spus Mircea chiar atunci.', s: { obiecte: POEZIE } },
  { c: 'B', q: { text: 'Cuvintele lui Mircea din Scrisoarea a treia sunt:', var: ['scrise de poet, mai târziu', 'notate chiar atunci de un cronicar'], corect: 'scrise de poet, mai târziu', bine: 'Bravo! Este o operă literară. Ne arată cum l-a văzut Eminescu pe Mircea.', rau: 'Poezia a fost scrisă de Eminescu cu sute de ani mai târziu. Cuvintele sunt ale poetului.' }, s: { obiecte: POEZIE } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: Iancu de Hunedoara nu a fost rege. A fost voievod al Transilvaniei și guvernator al Ungariei. Rege a ajuns fiul lui, Matia.', s: { obiecte: MATIA } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Și azi îi putem întâlni pe Mircea și pe Iancu. Castelul Corvinilor și mănăstirea Cozia pot fi vizitate. Multe școli, străzi și piețe din țară le poartă numele.', s: { obiecte: AZI } },
  { c: 'C', poza: 'bucuros', t: 'Pe strada bunicii este o școală care poartă numele lui Mircea cel Bătrân!' },
  { c: 'B', q: { text: 'La Castelul Corvinilor, despre ce voievod îți amintește ghidul?', var: ['Iancu de Hunedoara', 'Mircea cel Bătrân', 'Dragoș'], corect: 'Iancu de Hunedoara', bine: 'Corect! Castelul de la Hunedoara a fost mărit de Iancu.', rau: 'Mircea e legat de Cozia, iar Dragoș de Moldova. Castelul Corvinilor e al lui Iancu de Hunedoara.' }, s: { obiecte: cu(AZI, 'z1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Data viitoare când treci pe o stradă cu numele unui voievod, oprește-te o clipă și amintește-ți ce a făcut. Așa păstrăm vie istoria.' },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei doi apărători.', s: { obiecte: [], card: { titlu: '⭐ Mircea cel Bătrân și Iancu de Hunedoara', randuri: ['Mircea: domn al Țării Românești, 1386 – 1418; oastea cea mare.', 'Rovine, 1395; Eminescu: Scrisoarea a treia; ctitor al Coziei.', 'Iancu: voievod al Transilvaniei, guvernator al Ungariei.', 'Belgrad, 1456; Castelul Corvinilor; fiul său, Matia, rege.', 'Poezia nu e cronică: arată ce simte poetul.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mircea: Țara Românească, Rovine, Cozia. Iancu: Transilvania, Belgrad, Castelul Corvinilor.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Ce țară a condus Mircea cel Bătrân?', null, 'Țara Românească', ['Moldova', 'Transilvania'], 'Mircea a fost domn al Țării Românești.'),
    b('Unde se află Castelul Corvinilor?', null, 'la Hunedoara', ['la Suceava', 'la Constanța'], 'Castelul Corvinilor este la Hunedoara.'),
    b('Cine conducea Imperiul Otoman?', null, 'sultanul', ['voievodul', 'cnezul'], 'Imperiul Otoman era condus de sultani.'),
    // mediu
    e('În ce an a fost apărat Belgradul de Iancu?', null, 1456, [1395, 1418], 'Belgradul a fost apărat în o mie patru sute cincizeci și șase.'),
    e('Ce ținut cuprindea țara lui Mircea, la Marea Neagră?', null, 'Dobrogea', ['Maramureșul', 'Banatul'], 'Țara lui Mircea ajungea până la mare, cu Dobrogea.'),
    e('Ce era „oastea cea mare”?', null, 'oastea cu toți: boieri și țărani', ['o oaste de negustori', 'oastea sultanului'], 'În oastea cea mare apărau țara și boierii, și țăranii.'),
    // de gândire
    e('Rovine (1395) și Belgrad (1456): câți ani între ele?', 'Rovine, din o mie trei sute nouăzeci și cinci, și Belgradul, din o mie patru sute cincizeci și șase: câți ani între ele?', 61, [51, 71], 'O mie patru sute cincizeci și șase minus o mie trei sute nouăzeci și cinci fac șaizeci și unu.'),
    e('De ce i se spune lui Mircea „cel Bătrân”?', null, 'ca să nu fie încurcat cu un urmaș', ['pentru că a trăit o sută de ani', 'pentru că avea barbă albă'], 'Supranumele l-a deosebit de un urmaș cu același nume.'),
  ];
}
