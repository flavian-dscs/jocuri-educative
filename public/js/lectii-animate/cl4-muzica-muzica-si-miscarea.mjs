// Muzică și mișcare, clasa a IV-a: Muzica povestește – „Carnavalul animalelor”, de compozitorul francez Camille
// Saint-Saëns: leul (marș), elefantul (contrabasul, un vals greoi), lebăda (violoncelul, însoțit de pian), cucul
// (clarinetul); mișcarea pe muzică: grația lebedei și pașii greoi ai elefantului sau ai ursului; baletul (povestea spusă
// prin dans și muzică, fără cuvinte; poantele); „Spărgătorul de nuci”, de Piotr Ilici Ceaikovski (Clara, Țara Dulciurilor,
// Dansul Zânei Bomboanelor cu celesta); părerea noastră despre ce ascultăm. Profesor: Noti.
import { FINAL } from './comun.mjs';

export const LECTIE = { id: 'cl4-muzica-muzica-si-miscarea', titlu: 'Muzica povestește: Carnavalul animalelor și baletul', icon: '🦢', clasa: 4, materie: 'muzica', mascota: 'noti', catalog: null, joc: '/games/statuile/', programa: ['4-muzica-muzica-si-miscarea'] };
export const CAPITOLE = ['Pornim', 'Carnavalul animalelor', 'Ne mișcăm ca animalele', 'Baletul', 'Regula'];

const GALBEN = '#fde68a';
const ALBASTRU = '#bfdbfe';
const VERDE = '#bbf7d0';
const ROZ = '#fecaca';
const ob = (k, e, l, x, y = 150, m = 80) => ({ k, e, ...(l ? { l } : {}), x, y, m });
const et = (k, w, x, y, bg = GALBEN, m = 22) => ({ k, w, box: true, bg, m, x, y });
const ALBT = (k, w, x, y, m = 18) => ({ k, w, m, c: '#ffffff', x, y });
// O fișă: animalul, instrumentul, cum sună
const fisa = (emoji, nume, randuri, bg = GALBEN) => [ob('fe', emoji, '', 120, 160, 110), et('fn', nume, 120, 275, bg, 24), ...randuri.map((r, i) => ALBT(`fr${i}`, r, 420, 110 + i * 60, 20))];
const ANIMALE = [ob('a1', '🦁', 'leul', 90, 150, 70), ob('a2', '🐘', 'elefantul', 235, 150, 70), ob('a3', '🦢', 'lebăda', 380, 150, 70), ob('a4', '🐦', 'cucul', 525, 150, 70)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Noti. Știai că muzica poate spune o poveste fără niciun cuvânt? Azi ascultăm animale făcute din sunete și o poveste dansată.', s: { obiecte: ANIMALE } },
  { c: 'C', poza: 'gandeste', t: 'Cum poate muzica să arate un animal, dacă nu-l vedem?' },
  { c: 'B', poza: 'arata', t: 'Prin felul în care sună: înalt sau jos, repede sau rar, ușor sau greoi. Și prin instrumentul ales. Ascultă, închide ochii și imaginează-ți animalul.' },

  // Carnavalul animalelor
  { cap: 1, c: 'B', poza: 'arata', t: 'Compozitorul francez Camille Saint-Saëns a scris o lucrare amuzantă, Carnavalul animalelor. Fiecare parte arată alt animal. Prima este marșul regal al leului: leul pășește mândru, iar pianele și coardele îi imită răgetul.', s: { obiecte: fisa('🦁', 'leul', ['un marș mândru', 'pianele și coardele', 'răgetul: sunete care urcă și coboară']) } },
  { c: 'B', poza: 'arata', t: 'Elefantul este cântat de contrabas, cel mai jos instrument cu coarde și arcuș. Melodia lui este un vals, dar unul greoi și caraghios, ca un elefant care încearcă să danseze.', s: { obiecte: fisa('🐘', 'elefantul', ['contrabasul: sunete joase', 'un vals greoi', 'pași mari și rari'], ROZ) } },
  { c: 'B', poza: 'arata', t: 'Lebăda este cântată de violoncel, însoțit de pian. Melodia ei este lentă, lină și duioasă, ca o lebădă care alunecă pe apă.', s: { obiecte: fisa('🦢', 'lebăda', ['violoncelul și pianul', 'lent, lin, duios', 'plutește pe apă'], ALBASTRU) } },
  { c: 'B', q: { text: 'Ce instrument cântă elefantul?', var: ['contrabasul', 'flautul', 'vioara'], corect: 'contrabasul', bine: 'Corect! Sunetele joase ale contrabasului se potrivesc cu un animal mare și greu.', rau: 'Elefantul e mare și greu, așa că îl cântă un instrument mare, cu sunete joase: contrabasul.' } },
  { c: 'B', poza: 'arata', t: 'În pădure se aude cucul. Saint-Saëns l-a dat clarinetului, care repetă mereu aceleași două sunete: cu-cu, de sus în jos, peste acordurile liniștite ale pianelor.', s: { obiecte: fisa('🐦', 'cucul', ['clarinetul', 'două sunete: cu-cu', 'în pădure, liniștit'], VERDE) } },
  { c: 'B', q: { text: 'Cine a compus Carnavalul animalelor?', var: ['Camille Saint-Saëns', 'Ceaikovski', 'Iosif Ivanovici'], corect: 'Camille Saint-Saëns', bine: 'Bravo! Compozitorul francez Camille Saint-Saëns.', rau: 'Carnavalul animalelor a fost compus de francezul Camille Saint-Saëns.' } },

  // Ne mișcăm ca animalele
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum ne mișcăm pe muzică! Pe muzica lebedei, brațele devin aripi care se mișcă încet și lin, iar pașii sunt ușori, pe vârfuri.', s: { obiecte: [ob('l', '🦢', 'grațios, lin, ușor', 312, 160, 120)] } },
  { c: 'B', poza: 'arata', t: 'Pe muzica elefantului, pașii devin mari, grei și rari, ca ai unui elefant sau ai unui urs. Ne legănăm de pe un picior pe altul.', s: { obiecte: [ob('e', '🐘', 'greoi', 200, 160, 100), ob('u', '🐻', 'greoi', 424, 160, 100)] } },
  { c: 'C', poza: 'bucuros', t: 'Ca lebăda am plutit, iar ca elefantul am făcut bum, bum! Am râs toată clasa.' },
  { c: 'B', q: { text: 'Cum ne mișcăm pe muzica lebedei?', var: ['încet, lin, grațios', 'greu și apăsat', 'sărind repede'], corect: 'încet, lin, grațios', bine: 'Corect! Muzica lebedei e lentă și lină, la fel și mișcările noastre.', rau: 'Muzica lebedei e lentă și duioasă. Mișcările se potrivesc: încet, lin, grațios.' }, s: { obiecte: [ob('l', '🦢', '', 312, 160, 120)] } },

  // Baletul
  { cap: 3, c: 'B', poza: 'arata', t: 'Baletul este un spectacol în care povestea e spusă numai prin dans și muzică, fără cuvinte. Dansatorii se numesc balerini. Balerinele dansează adesea pe vârfuri, cu pantofi speciali numiți poante. Orchestra cântă în fața scenei.', s: { obiecte: [ob('b', '🩰', 'poantele', 200, 160, 100), et('bt', 'balet = dans + muzică, fără cuvinte', 430, 160, GALBEN, 18)] } },
  { c: 'B', poza: 'arata', t: 'Un balet foarte iubit este Spărgătorul de nuci, de compozitorul rus Piotr Ilici Ceaikovski. De Crăciun, fetița Clara primește un spărgător de nuci în formă de soldățel. Noaptea, jucăriile prind viață, iar spărgătorul devine un prinț care o duce în Țara Dulciurilor.', s: { obiecte: [ob('s1', '🎄', 'Crăciunul', 120, 150, 80), ob('s2', '💂', 'spărgătorul', 312, 150, 80), ob('s3', '🍬', 'Țara Dulciurilor', 504, 150, 80)] } },
  { c: 'B', poza: 'arata', t: 'În Țara Dulciurilor dansează Zâna Bomboanelor. Muzica ei e cântată de celestă, un instrument cu clape care sună ca niște clopoței fermecați.', s: { obiecte: [ob('z', '🧚', 'Zâna Bomboanelor', 200, 160, 100), et('cl', 'celesta: ca niște clopoței', 450, 160, ALBASTRU, 20)] } },
  { c: 'B', q: { text: 'Cum se spune povestea într-un balet?', var: ['prin dans și muzică', 'prin cuvinte rostite', 'prin desene pe scenă'], corect: 'prin dans și muzică', bine: 'Bravo! În balet nu se vorbește: totul se spune prin dans și muzică.', rau: 'Baletul nu are cuvinte. Povestea o spun dansatorii, prin mișcări, pe muzica orchestrei.' } },
  { c: 'B', poza: 'arata', t: 'Și acum, părerea ta! După ce asculți, spune ce ți-a plăcut și de ce. Poate muzica lebedei te-a liniștit, iar elefantul te-a făcut să râzi. Fiecare simte muzica în felul lui, iar toate părerile sunt bune.', s: { obiecte: [ob('p', '💬', 'Mi-a plăcut... pentru că...', 312, 160, 100)] } },
  { c: 'B', q: { text: 'Cine a compus baletul Spărgătorul de nuci?', var: ['Ceaikovski', 'Saint-Saëns', 'Ivanovici'], corect: 'Ceaikovski', bine: 'Corect! Compozitorul rus Piotr Ilici Ceaikovski.', rau: 'Spărgătorul de nuci este un balet al compozitorului rus Piotr Ilici Ceaikovski.' } },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum povestește muzica.', s: { obiecte: [], card: { titlu: '⭐ Muzica povestește', randuri: ['Carnavalul animalelor, de Camille Saint-Saëns.', 'Elefantul: contrabasul, greoi. Lebăda: violoncelul, lin.', 'Baletul spune povestea prin dans și muzică, fără cuvinte.', 'Spărgătorul de nuci, de Ceaikovski: Clara și Țara Dulciurilor.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Carnavalul animalelor e de Saint-Saëns: elefantul la contrabas, lebăda la violoncel. Spărgătorul de nuci e un balet de Ceaikovski.' });
  return [
    e('Lebăda din Carnavalul animalelor e cântată de...', null, 'violoncel', ['tobă', 'trompetă']),
    e('Muzica elefantului este...', null, 'joasă și greoaie', ['înaltă și ușoară', 'foarte rapidă']),
    e('Cucul este imitat de...', null, 'clarinet', ['contrabas', 'tobă']),
    e('Un spectacol cu dans și muzică, fără cuvinte, se numește...', null, 'balet', ['cor', 'colind']),
    e('Pantofii balerinelor pentru dansul pe vârfuri se numesc...', null, 'poante', ['opinci', 'patine']),
    e('În Spărgătorul de nuci, fetița se numește...', null, 'Clara', ['Ileana', 'Lebăda']),
    e('Muzica Zânei Bomboanelor e cântată de...', null, 'celestă', ['contrabas', 'tubă']),
  ];
}
