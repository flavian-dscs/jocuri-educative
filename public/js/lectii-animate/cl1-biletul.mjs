// Comunicare în limba română, clasa I: Biletul scris cu litere – cui îi scriem (formula de adresare),
// mesajul scurt și clar (una-două propoziții), semnătura. Citim, completăm și ordonăm bilete. Profesor: Bipo.
import { FINAL, coloanaCuv } from './comun.mjs';

export const LECTIE = { id: 'cl1-biletul', titlu: 'Scriem un bilet', icon: '📝', clasa: 1, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['1-romana-biletul'] };
export const CAPITOLE = ['Pornim', 'Părțile biletului', 'Un mesaj clar', 'Încearcă tu', 'Regula'];

// biletul de pe tablă: o hârtie galbenă cu rândurile lui; rândul `lumina` pulsează
const bilet = (randuri, lumina = null) => [
  { k: 'ic', e: '📝', x: 80, y: 200, m: 80 },
  ...coloanaCuv(randuri.map((r, i) => [`b${i}`, r]), 90, { x: 370, m: 26, bg: '#fef9c3' }, 75).map((o, i) => ({ ...o, lumina: lumina === i })),
];
const BILET = ['Mamă,', 'Am plecat cu Ioana în parc.', 'Mă întorc la ora 5.', 'Radu'];

export const PASI = [
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. În clasa pregătitoare făceam bilete cu desene. Acum știi să scrii, așa că scriem bilete cu litere!' },
  { c: 'C', poza: 'bucuros', t: 'Pot să las un bilet adevărat pe masă, ca cei mari!' },
  { cap: 1, c: 'B', poza: 'arata', t: 'Uite biletul lui Radu pentru mama lui. Întâi scriem cui îi scriem, urmat de virgulă: Mamă.', s: { obiecte: bilet(BILET, 0) } },
  { c: 'B', poza: 'arata', t: 'Apoi mesajul, pe rând nou, cu alineat. Spunem pe scurt ce s-a întâmplat: unde suntem, cu cine, când ne întoarcem.', s: { obiecte: bilet(BILET, 1) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, jos, în dreapta, semnăm: scriem numele nostru. Așa mama știe de la cine este biletul.', s: { obiecte: bilet(BILET, 3) } },
  { c: 'B', q: { text: 'Ce scriem la sfârșitul biletului?', rostit: null, var: ['numele nostru', 'titlul', 'data de naștere'], corect: 'numele nostru', bine: 'Bravo! Semnătura ne arată de la cine este biletul.', rau: 'La sfârșit semnăm, adică scriem numele nostru.' } },
  { c: 'B', q: { text: 'Cu ce cuvânt începe biletul lui Radu?', rostit: null, var: ['Mamă', 'Radu', 'parc'], corect: 'Mamă', bine: 'Corect! Biletul începe cu numele celui căruia îi scriem.', rau: 'Biletul începe cu cel căruia îi scriem: Mamă.' }, s: { obiecte: bilet(BILET) } },
  { cap: 2, c: 'B', poza: 'arata', t: 'Mesajul din bilet trebuie să fie scurt și clar. Ajung una sau două propoziții, care spun tot ce trebuie.' },
  { c: 'B', q: { text: 'Care mesaj e mai clar?', rostit: 'Care dintre aceste mesaje este mai clar?', var: ['Sunt la bunica.', 'Am plecat.', 'Bla, bla.'], corect: 'Sunt la bunica.', bine: 'Perfect! Mama află exact unde ești.', rau: 'Sunt la bunica spune exact unde ești. Am plecat nu spune unde.' }, s: { obiecte: [{ k: 'ic', e: '📝', x: 312, y: 150, m: 120 }] } },
  { c: 'B', poza: 'arata', t: 'Uneori biletul cere ceva. Atunci folosim cuvinte politicoase: te rog, mulțumesc.', s: { obiecte: bilet(['Tată,', 'Te rog, udă florile.', 'Mulțumesc!', 'Ilinca'], 1) } },
  { c: 'B', q: { text: 'Ce lipsește din bilet? Bunico, Am mâncat supa. Mulțumesc!', rostit: 'Ce lipsește din acest bilet: Bunico, am mâncat supa, mulțumesc!', var: ['semnătura', 'cui îi scriem', 'mesajul'], corect: 'semnătura', bine: 'Corect! Bunica nu știe cine i-a scris. Lipsește semnătura.', rau: 'Avem cui îi scriem și mesajul, dar lipsește numele de la sfârșit: semnătura.' }, s: { obiecte: bilet(['Bunico,', 'Am mâncat supa.', 'Mulțumesc!', '…?'], 3) } },
  { cap: 3, c: 'C', poza: 'gandeste', t: 'Pot să scriu și eu unul? Pentru frățiorul meu, să nu-mi ia mașinuța.' },
  { c: 'B', poza: 'bucuros', t: 'Sigur! Uite cum arată. Andrei, te rog, nu lua mașinuța mea roșie. Mulțumesc! Și semnezi cu numele tău.', s: { obiecte: bilet(['Andrei,', 'Te rog, nu lua mașinuța mea roșie.', 'Mulțumesc!', 'numele tău'], 3) } },
  { c: 'B', q: { text: 'Unde punem semnătura?', rostit: null, var: ['jos, în dreapta', 'sus, în stânga', 'în mijlocul mesajului'], corect: 'jos, în dreapta', bine: 'Bravo! Semnătura stă jos, în dreapta.', rau: 'Semnătura o punem la sfârșit, jos, în partea dreaptă.' } },
  { c: 'B', poza: 'arata', t: 'Acum scrie și tu un bilet pentru cineva din familie. Nu uita cele trei părți. Lasă-l la vedere, pe masă!' },
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte: biletul este un mesaj scurt, scris pentru cineva care nu e lângă noi.', s: { obiecte: [], card: { titlu: '⭐ Biletul', randuri: ['1. Cui îi scriem: Mamă,', '2. Mesajul: scurt și clar, cu alineat.', '3. Semnătura: numele nostru, jos, în dreapta.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Biletul are trei părți: cui îi scriem, mesajul scurt, semnătura.' });
  return [
    e('Câte părți are biletul?', null, 'trei', ['una', 'zece']),
    e('Cum este mesajul dintr-un bilet?', null, 'scurt și clar', ['lung', 'fără înțeles']),
    e('Ce scriem la începutul biletului?', null, 'cui îi scriem', ['numele nostru', 'o poezie']),
    e('Ce punem după „Mamă” la început?', 'Ce semn punem după cuvântul mamă, la începutul biletului?', 'virgulă', ['semnul întrebării', 'nimic']),
    e('Ce cuvinte politicoase punem într-un bilet care cere ceva?', null, 'te rog', ['lasă-mă', 'pleacă']),
    e('Cum se numește numele scris la sfârșit?', null, 'semnătura', ['titlul', 'data']),
  ];
}
