// Istorie, clasa a IV-a: Mircea cel Bătrân și Iancu de Hunedoara. Imperiul Otoman, o mare putere care voia să-și
// lărgească stăpânirea; Mircea cel Bătrân, domn al Țării Românești (1386 – 1418), țara de la munți până la Marea Neagră,
// Rovine (1395), dialogul cu sultanul Baiazid din „Scrisoarea a III-a” de Mihai Eminescu, mănăstirea Cozia; Iancu de
// Hunedoara, voievod al Transilvaniei, apărarea Belgradului (1456) și clopotele de la amiază, Castelul Corvinilor, fiul
// său Matia Corvin. Fără descrieri de lupte: curaj, apărare, pace. Profesor: Clepsi.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-istorie-mircea-iancu', titlu: 'Mircea cel Bătrân și Iancu de Hunedoara', icon: '⚔️', clasa: 4, materie: 'istorie', mascota: 'clepsi', catalog: null, joc: '/games/quiz-arena/', programa: ['4-istorie-mircea-iancu'] };
export const CAPITOLE = ['Pornim', 'Mircea cel Bătrân', 'Iancu de Hunedoara', 'Ce i-a unit', 'Regula'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), x, y, m });

const START = [ob('s1', '👑', 'Mircea cel Bătrân', 200, 140, 100), ob('s2', '🏰', 'Iancu de Hunedoara', 430, 140, 100), et('s3', 'doi apărători ai țărilor lor', 312, 290, '#fde68a', 20)];
const OTOMANI = [ob('o1', '🌙', 'Imperiul Otoman', 200, 130, 100), ob('o2', '➡️', 'voia să-și lărgească stăpânirea', 430, 130, 90), et('o3', 'condus de sultani', 312, 290, '#fecaca', 20)];
const MIRCEA = [ob('m1', '👑', 'Mircea cel Bătrân', 112, 130, 80), ob('m2', '⛰️', 'de la munți...', 312, 130, 80), ob('m3', '🌊', '...până la Marea Neagră', 512, 130, 80), et('m4', 'domn al Țării Românești: 1386 – 1418', 312, 290, '#fde68a', 20)];
const ROVINE = [ob('r1', '🛡️', 'Rovine, 1395', 200, 130, 100), ob('r2', '📜', 'Eminescu: Scrisoarea a III-a', 430, 130, 90), et('r3', '„Eu? Îmi apăr sărăcia și nevoile și neamul...”', 312, 290, '#fffbea', 17)];
const COZIA = [ob('c1', '⛪', 'mănăstirea Cozia', 312, 140, 120), et('c2', 'ctitoria lui Mircea, pe Valea Oltului', 312, 290, '#bbf7d0', 20)];
const IANCU = [ob('i1', '🛡️', 'Iancu de Hunedoara', 170, 130, 90), ob('i2', '🏰', 'Castelul Corvinilor', 460, 130, 90), et('i3', 'voievod al Transilvaniei', 312, 290, '#fde68a', 20)];
const BELGRAD = [ob('b1', '🏯', 'cetatea Belgradului, 1456', 200, 130, 100), ob('b2', '🔔', 'clopotele de la amiază', 430, 130, 100), et('b3', 'o apărare vestită în toată Europa', 312, 290, '#bbf7d0', 20)];
const UNIT = [ob('u1', '💪', 'curaj', 112, 130, 80), ob('u2', '🛡️', 'apărarea țării', 312, 130, 80), ob('u3', '🕊️', 'dorința de pace', 512, 130, 80), et('u4', 'ce au avut în comun', 312, 290, '#bbf7d0', 20)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Clepsi. Azi îi cunoaștem pe doi mari apărători din Evul Mediu: Mircea cel Bătrân, domn al Țării Românești, și Iancu de Hunedoara, voievod al Transilvaniei.', s: { obiecte: START } },
  { c: 'C', poza: 'gandeste', t: 'De cine trebuiau să-și apere țările?' },
  { c: 'B', poza: 'arata', t: 'Pe atunci, la sud de Dunăre se întindea Imperiul Otoman, o împărăție foarte puternică, condusă de sultani. Ea voia să-și lărgească stăpânirea și spre țările din jur.', s: { obiecte: OTOMANI } },
  { c: 'B', q: { text: 'Cum se numeau conducătorii Imperiului Otoman?', var: ['sultani', 'voievozi', 'cnezi'], corect: 'sultani', bine: 'Corect! Imperiul Otoman era condus de sultani.', rau: 'Voievozii și cnezii erau conducători de la noi. Imperiul Otoman era condus de sultani.' }, s: { obiecte: OTOMANI } },

  // Mircea cel Bătrân
  { cap: 1, c: 'B', poza: 'arata', t: 'Mircea a domnit în Țara Românească din o mie trei sute optzeci și șase până în o mie patru sute optsprezece. Sub el, țara se întindea de la munți până la Marea Neagră, cu tot cu Dobrogea.', s: { obiecte: MIRCEA } },
  { c: 'B', poza: 'arata', t: 'Numele de cel Bătrân nu înseamnă că era bătrân. I s-a dat mai târziu, ca să nu fie încurcat cu un urmaș care purta același nume.', s: { obiecte: cu(MIRCEA, 'm1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În o mie trei sute nouăzeci și cinci, sultanul Baiazid a venit cu o oaste mare. La Rovine, oastea lui Mircea și-a apărat cu mult curaj țara. Poetul Mihai Eminescu a scris despre această întâlnire în poezia Scrisoarea a treia.', s: { obiecte: ROVINE } },
  { c: 'B', poza: 'arata', t: 'În poezie, Mircea îi spune sultanului că nu vrea războiul, ci își apără doar sărăcia, nevoile și neamul. Adică își apără țara și oamenii, nimic mai mult.', s: { obiecte: cu(ROVINE, 'r3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Mircea a ridicat și mănăstirea Cozia, pe Valea Oltului. Cine ridică o biserică sau o mănăstire se numește ctitor.', s: { obiecte: COZIA } },
  { c: 'B', q: { text: 'Ce mare poet a scris despre Mircea cel Bătrân?', var: ['Mihai Eminescu', 'Ion Creangă', 'Grigore Ureche'], corect: 'Mihai Eminescu', bine: 'Bravo! Eminescu a scris despre Mircea în poezia Scrisoarea a treia.', rau: 'Ion Creangă a scris povești, iar Grigore Ureche a fost cronicar. Despre Mircea a scris Mihai Eminescu, în Scrisoarea a treia.' }, s: { obiecte: ROVINE } },

  // Iancu de Hunedoara
  { cap: 2, c: 'B', poza: 'arata', t: 'Iancu de Hunedoara a fost voievod al Transilvaniei, cam la o generație după Mircea. Familia lui avea un castel la Hunedoara, pe care Iancu l-a mărit și l-a înfrumusețat. Azi îl numim Castelul Corvinilor.', s: { obiecte: IANCU } },
  { c: 'B', poza: 'arata', t: 'Cea mai vestită faptă a lui a fost apărarea cetății Belgradului, în o mie patru sute cincizeci și șase. Oastea lui a apărat cetatea, iar vestea a ajuns în toată Europa.', s: { obiecte: BELGRAD } },
  { c: 'B', poza: 'arata', t: 'Se spune că de atunci, în multe țări, clopotele bisericilor bat la amiază și în amintirea acestei apărări. Iar fiul lui Iancu, Matia Corvin, a ajuns rege al Ungariei.', s: { obiecte: cu(BELGRAD, 'b2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce castel vestit este legat de Iancu de Hunedoara?', var: ['Castelul Corvinilor', 'Castelul Peleș', 'Castelul Bran'], corect: 'Castelul Corvinilor', bine: 'Corect! Castelul Corvinilor, de la Hunedoara, a fost mărit de Iancu.', rau: 'Peleșul a fost construit de regele Carol I, mult mai târziu. Castelul lui Iancu este Castelul Corvinilor, de la Hunedoara.' }, s: { obiecte: cu(IANCU, 'i2', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce cetate a apărat Iancu de Hunedoara în 1456?', rostit: 'Ce cetate a apărat Iancu de Hunedoara în o mie patru sute cincizeci și șase?', var: ['Belgradul', 'Suceava', 'Roma'], corect: 'Belgradul', bine: 'Bravo! Apărarea Belgradului a făcut cunoscut numele lui Iancu în toată Europa.', rau: 'Suceava era cetatea Moldovei. Iancu a apărat cetatea Belgradului.' }, s: { obiecte: BELGRAD } },

  // Ce i-a unit
  { cap: 3, c: 'B', poza: 'arata', t: 'Mircea și Iancu au trăit în țări diferite, dar au avut multe în comun: curajul, grija pentru apărarea țării și dorința ca oamenii lor să trăiască în pace.', s: { obiecte: UNIT } },
  { c: 'C', poza: 'bucuros', t: 'Deci nu au vrut să cucerească alte țări, ci să o apere pe a lor!' },
  { c: 'B', q: { text: 'Ce au avut în comun Mircea cel Bătrân și Iancu de Hunedoara?', var: ['au apărat cu curaj țara', 'au fost regi ai Ungariei', 'au descoperit America'], corect: 'au apărat cu curaj țara', bine: 'Corect! Amândoi și-au apărat cu curaj țările.', rau: 'Rege al Ungariei a fost Matia, fiul lui Iancu. Mircea și Iancu și-au apărat cu curaj țările.' }, s: { obiecte: UNIT } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre cei doi apărători.', s: { obiecte: [], card: { titlu: '⭐ Mircea cel Bătrân și Iancu de Hunedoara', randuri: ['Mircea: domn al Țării Românești, 1386 – 1418, ctitorul mănăstirii Cozia.', 'Rovine, 1395: Mircea își apără țara; Eminescu scrie despre el.', 'Iancu: voievod al Transilvaniei, Castelul Corvinilor.', 'Belgrad, 1456: Iancu apără cetatea; clopotele de la amiază.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Mircea cel Bătrân: Țara Românească. Iancu de Hunedoara: Transilvania.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('Ce țară a condus Mircea cel Bătrân?', null, 'Țara Românească', ['Moldova', 'Ungaria'], 'Mircea a fost domn al Țării Românești.'),
    e('Până unde se întindea țara lui Mircea?', null, 'până la Marea Neagră', ['până la Oceanul Atlantic', 'până la Marea Nordului'], 'Țara lui Mircea cuprindea și Dobrogea, până la Marea Neagră.'),
    e('Ce mănăstire a ctitorit Mircea cel Bătrân?', null, 'Cozia', ['Putna', 'Voroneț'], 'Cozia este pe Valea Oltului.'),
    e('Cine a fost Matia Corvin?', null, 'fiul lui Iancu, rege al Ungariei', ['fratele lui Mircea', 'un sultan'], 'Matia, fiul lui Iancu de Hunedoara, a ajuns rege al Ungariei.'),
    e('Cum se numea sultanul din vremea lui Mircea?', null, 'Baiazid', ['Basarab', 'Bogdan'], 'Baiazid a venit cu oastea în o mie trei sute nouăzeci și cinci.'),
    e('Ce înseamnă „ctitor”?', null, 'cel care ridică o biserică', ['un fel de soldat', 'un negustor'], 'Ctitorul ridică o biserică sau o mănăstire.'),
  ];
}
