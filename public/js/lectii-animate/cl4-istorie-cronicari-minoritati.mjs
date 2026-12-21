// Istorie, clasa a IV-a: Istorici și cronicari despre personalități ale minorităților. Cronicarul (scrie întâmplările,
// an după an: Grigore Ureche, Miron Costin, Ion Neculce) și istoricul (cercetează și compară sursele); Dimitrie Cantemir
// descrie în „Descrierea Moldovei” și celelalte neamuri care trăiau în Moldova; personalități: Matia Corvin (născut la
// Cluj, fiul lui Iancu de Hunedoara, rege al Ungariei, „Matia cel Drept”, istoricul Antonio Bonfini, statuia din Cluj),
// Johannes Honterus (sas din Brașov: școala, tipografia, harta Transilvaniei), Samuel von Brukenthal (sas, guvernator al
// Transilvaniei, colecțiile din Sibiu, muzeul deschis în 1817). Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-cronicari-minoritati', titlu: 'Istorici și cronicari despre personalități ale minorităților', icon: '📜', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-cronicari-minoritati'] };
export const CAPITOLE = ['Pornim', 'Cronicari și istorici', 'Matia Corvin', 'Honterus și Brukenthal', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '📜', 'cronici vechi', 200, 140, 100), ob('s2', '🤝', 'oameni din mai multe popoare', 430, 140, 100), et('s3', 'o istorie scrisă de toți și despre toți', 312, 290, '#fde68a', 20)];
const CRON_IST = [ob('c1', '✍️', 'CRONICARUL: scrie întâmplările, an după an', 170, 130, 90), ob('c2', '🔎', 'ISTORICUL: cercetează și compară sursele', 460, 130, 90), et('c3', 'amândoi ne ajută să cunoaștem trecutul', 312, 290, '#bbf7d0', 19)];
const CRONICARI = [ob('r1', '📖', 'Grigore Ureche', 112, 130, 80), ob('r2', '📖', 'Miron Costin', 312, 130, 80), ob('r3', '📖', 'Ion Neculce', 512, 130, 80), et('r4', 'cronicari ai Moldovei', 312, 290, '#fde68a', 22)];
const CANTEMIR = [ob('d1', '📚', 'Dimitrie Cantemir', 170, 130, 90), ob('d2', '🗺️', '„Descrierea Moldovei”', 460, 130, 90), et('d3', 'descrie și neamurile care trăiau în Moldova', 312, 290, '#fffbea', 19)];
const MATIA = [ob('m1', '🏠', 'născut la Cluj', 112, 130, 80), ob('m2', '🛡️', 'fiul lui Iancu de Hunedoara', 312, 130, 80), ob('m3', '👑', 'rege al Ungariei', 512, 130, 80), et('m4', 'Matia Corvin, „Matia cel Drept”', 312, 290, '#fde68a', 21)];
const MATIA2 = [ob('n1', '📜', 'Antonio Bonfini, istoric', 112, 130, 80), ob('n2', '📚', 'o bibliotecă vestită', 312, 130, 80), ob('n3', '🗽', 'statuia din Cluj', 512, 130, 80), et('n4', 'cinstit mai ales de maghiari, dar și de români', 312, 290, '#bbf7d0', 18)];
const HONTERUS = [ob('h1', '🏫', 'o școală', 112, 130, 80), ob('h2', '🖨️', 'o tipografie', 312, 130, 80), ob('h3', '🗺️', 'harta Transilvaniei', 512, 130, 80), et('h4', 'Johannes Honterus, sas din Brașov', 312, 290, '#fde68a', 21)];
const BRUK = [ob('b1', '🖼️', 'tablouri', 112, 130, 80), ob('b2', '📚', 'cărți', 312, 130, 80), ob('b3', '🪙', 'monede', 512, 130, 80), et('b4', 'Muzeul Brukenthal, Sibiu: deschis în 1817', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Știi deja că în țara noastră trăiesc, alături de români, și oameni din alte popoare: maghiari, germani, turci, evrei și mulți alții. Azi aflăm despre câteva personalități ale lor și despre cei care au scris despre ele.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'Personalitate înseamnă un om foarte cunoscut?' },
  { c: 'B', poza: 'arata', t: 'Da: un om care a făcut ceva important pentru ceilalți și de care ne amintim. Iar ca să ne amintim de el, cineva trebuie să scrie despre faptele lui.' },

  // Cronicari și istorici
  { cap: 1, c: 'B', poza: 'arata', t: 'Pe vremuri scriau cronicarii. Cronicarul nota întâmplările importante, an după an. Istoricul, în schimb, cercetează trecutul: citește multe surse, le compară și caută adevărul.', s: { obiecte: CRON_IST } },
  { c: 'B', poza: 'arata', t: 'În Moldova au fost cronicari vestiți: Grigore Ureche, Miron Costin și Ion Neculce. Ei au scris letopisețe, adică istorii ale țării, în limba română.', s: { obiecte: CRONICARI } },
  { c: 'B', poza: 'arata', t: 'Dimitrie Cantemir, domn al Moldovei și mare învățat, a scris Descrierea Moldovei. Acolo vorbește nu doar despre moldoveni, ci și despre celelalte neamuri care trăiau în țară: greci, armeni, evrei, unguri și alții.', s: { obiecte: CANTEMIR } },
  { c: 'B', q: { text: 'Ce face un istoric?', var: ['cercetează și compară sursele', 'construiește cetăți', 'conduce oastea'], corect: 'cercetează și compară sursele', bine: 'Corect! Istoricul citește multe surse și le compară, ca să afle adevărul.', rau: 'Istoricul nu construiește cetăți. El cercetează trecutul, citind și comparând sursele.' }, s: { obiecte: CRON_IST } },

  // Matia Corvin
  { cap: 2, c: 'B', poza: 'arata', t: 'Prima personalitate: Matia Corvin. S-a născut la Cluj și era fiul lui Iancu de Hunedoara. A ajuns rege al Ungariei și a domnit mult timp, în secolul al cincisprezecelea.', s: { obiecte: MATIA } },
  { c: 'B', poza: 'arata', t: 'În poveștile populare maghiare, el este Matia cel Drept, regele care se îmbrăca în haine simple și umbla printre oameni, ca să vadă dacă sunt tratați cinstit. Un istoric italian de la curtea lui, Antonio Bonfini, a scris despre viața lui.', s: { obiecte: MATIA2 } },
  { c: 'B', poza: 'arata', t: 'Matia a strâns una dintre cele mai frumoase biblioteci ale vremii. Azi, la Cluj, o statuie mare îl înfățișează călare. El este cinstit mai ales de maghiari, dar și de români, pentru că este fiul lui Iancu.', s: { obiecte: cu(MATIA2, 'n3', { lumina: true }) } },
  { c: 'B', q: { text: 'În ce oraș s-a născut Matia Corvin?', var: ['Cluj', 'Brașov', 'Sibiu'], corect: 'Cluj', bine: 'Bravo! Matia s-a născut la Cluj, unde azi are o statuie mare.', rau: 'Brașovul e orașul lui Honterus, iar Sibiul, al lui Brukenthal. Matia s-a născut la Cluj.' }, s: { obiecte: cu(MATIA, 'm1', { lumina: true }) } },

  // Honterus și Brukenthal
  { cap: 3, c: 'B', poza: 'arata', t: 'Johannes Honterus a fost un sas din Brașov, un om foarte învățat. A deschis o școală și o tipografie, ca să se tipărească acolo cărți. A desenat și o hartă a Transilvaniei. Statuia lui stă lângă Biserica Neagră.', s: { obiecte: HONTERUS } },
  { c: 'B', poza: 'arata', t: 'Samuel von Brukenthal, tot sas, a fost guvernator al Transilvaniei. A strâns în palatul lui din Sibiu tablouri, cărți și monede. Colecțiile lui au devenit Muzeul Brukenthal, deschis pentru public în o mie opt sute șaptesprezece, unul dintre cele mai vechi muzee din țară.', s: { obiecte: BRUK } },
  { c: 'C', poza: 'bucuros', t: 'Am fost la Muzeul Brukenthal cu clasa! Erau niște tablouri uriașe.' },
  { c: 'B', q: { text: 'Ce a deschis Honterus la Brașov?', var: ['o școală și o tipografie', 'un castel', 'un port'], corect: 'o școală și o tipografie', bine: 'Corect! Honterus a vrut ca oamenii să învețe și să aibă cărți.', rau: 'Honterus nu a construit castele sau porturi. A deschis o școală și o tipografie.' }, s: { obiecte: HONTERUS } },
  { c: 'B', q: { text: 'Ce a devenit palatul lui Brukenthal din Sibiu?', var: ['un muzeu', 'o cetate', 'o tipografie'], corect: 'un muzeu', bine: 'Bravo! Colecțiile lui au devenit Muzeul Brukenthal.', rau: 'Palatul lui Brukenthal, cu tablourile și cărțile lui, a devenit muzeu.' }, s: { obiecte: BRUK } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat.', s: { obiecte: [], card: { titlu: '⭐ Personalități ale minorităților', randuri: ['Cronicarul scrie întâmplările; istoricul compară sursele.', 'Cantemir descrie și neamurile care trăiau în Moldova.', 'Matia Corvin: născut la Cluj, fiul lui Iancu, rege al Ungariei.', 'Honterus, Brașov: școala, tipografia, harta. Brukenthal: muzeul din Sibiu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Matia: Cluj. Honterus: Brașov. Brukenthal: Sibiu.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Al cui fiu a fost Matia Corvin?', null, 'al lui Iancu de Hunedoara', ['al lui Ștefan cel Mare', 'al lui Mircea cel Bătrân'], 'Matia era fiul lui Iancu de Hunedoara.'),
    e('Ce popor erau Honterus și Brukenthal?', null, 'sași', ['secui', 'turci'], 'Amândoi erau sași din Transilvania.'),
    e('Ce a scris Dimitrie Cantemir?', null, 'Descrierea Moldovei', ['Milionul', 'Faptele ungurilor'], 'Cantemir a scris Descrierea Moldovei.'),
    e('Cine a fost Grigore Ureche?', null, 'un cronicar al Moldovei', ['un rege', 'un navigator'], 'Grigore Ureche a scris letopisețul Moldovei.'),
    e('Lângă ce clădire stă statuia lui Honterus?', null, 'Biserica Neagră', ['Castelul Peleș', 'Turnul cu Ceas'], 'Statuia lui Honterus e lângă Biserica Neagră din Brașov.'),
    e('Ce făcea cronicarul?', null, 'nota întâmplările, an după an', ['picta biserici', 'conducea satul'], 'Cronicarul nota întâmplările importante, an după an.'),
  ];
}
