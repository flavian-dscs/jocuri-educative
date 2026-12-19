// Comunicare în limba română, clasa a II-a (varianta Completă): biletul, pe larg – ce este biletul și când îl scriem
// (persoana nu e de față); părțile lui: adresarea cu virgulă, mesajul (pe rândul următor, cu literă mare), încheierea,
// semnătura, uneori ora sau ziua; biletul de informare (unde, cu cine, când), de solicitare (ce cerem și de ce, cu forma
// de politețe pentru adulți) și de mulțumire (pentru ce și cum ne-a ajutat); capcane: lipsa semnăturii, amestecul
// formelor tu și dumneavoastră, biletul neclar sau prea lung; aplicăm: scriem împreună un bilet de mulțumire.
// Varianta De bază: cl2-biletul. Bilete originale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl2-biletul-complet', baza: 'cl2-biletul', titlu: 'Biletul de informare, de solicitare, de mulțumire', icon: '📝', clasa: 2, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['2-romana-biletul'] };
export const CAPITOLE = ['Pornim', 'Părțile biletului', 'Trei feluri de bilete', 'Capcane', 'Scriem împreună', 'Regula'];

const GALBEN = '#fef9c3', ALBASTRU = '#e0f2fe', ROZ = '#fce7f3', VERDE = '#bbf7d0', ROSU = '#fecdd3';
// biletul de pe tablă: o iconiță în stânga, rândurile în dreapta; rândurile din `lumina` pulsează
const bilet = (ic, randuri, lumina = [], bg = GALBEN, dy = 62) => [
  { k: 'ic', e: ic, x: 70, y: 200, m: 76 },
  ...coloanaCuv(randuri.map((r, i) => [`b${i}`, r]), 200 - ((randuri.length - 1) * dy) / 2, { x: 360, m: 21, bg }, dy).map((o, i) => ({ ...o, lumina: [].concat(lumina).includes(i) })),
];
const INFORMARE = ['Bunico,', 'Am plecat cu Dan în parc.', 'Ne întoarcem la ora 5.', 'Te pupăm!', 'Sara'];
const ORA = { k: 'ora', w: 'luni, ora 3', box: true, bg: VERDE, m: 16, x: 545, y: 30 };
const NECLAR = ['Mamă,', 'Am plecat. Vin mai târziu.', 'Te pup!', 'Sara'];
const SOLICITARE = ['Domnule Popescu,', 'Mingea noastră a sărit', 'în curtea dumneavoastră.', 'Vă rugăm să ne-o dați înapoi.', 'Vă mulțumim! Tudor și Ana'];
const MULTUMIRE = ['Dragă Eliza,', 'Îți mulțumesc pentru carte!', 'Am citit-o în două seri.', 'Cu drag,', 'Luca'];
const AMESTEC = [
  { k: 'am1', w: 'Stimată doamnă, te rog...', box: true, bg: ROSU, tai: true, m: 24, x: 312, y: 130, l: 'amestecat' },
  { k: 'am2', w: 'Stimată doamnă, vă rog...', box: true, bg: VERDE, m: 24, x: 312, y: 260, l: 'politicos până la capăt' },
];
const FARA_SEMNATURA = bilet('🤔', ['Dragă Ioana,', 'Te rog să-mi aduci mâine', 'cartea cu povești.', 'Mulțumesc!', '...?'], 4, ALBASTRU);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm pe larg să scriem bilete: părțile biletului, cele trei feluri de bilete și cum scriem politicos.', s: { obiecte: rand([['bil', '📝', 'biletul'], ['inf', '📢', 'informăm'], ['sol', '🙏', 'cerem'], ['mul', '💛', 'mulțumim']], 170, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Dar de ce să scriu un bilet? Pot să spun pe loc ce vreau.' },
  { c: 'B', poza: 'arata', t: 'Pe loc, da, dacă persoana e lângă tine. Biletul îl scriem când ea nu este de față. Îl lăsăm la vedere, pe masă sau pe ușa frigiderului, ca să-l găsească ușor.', s: { obiecte: [{ k: 'bil', e: '📝', x: 230, y: 180, m: 100 }, { k: 'fr', e: '🧊', x: 400, y: 180, m: 100, l: 'pe ușa frigiderului' }] } },

  // Părțile biletului
  { cap: 1, c: 'B', poza: 'arata', t: 'Sara i-a lăsat un bilet bunicii. Prima parte este adresarea: cui îi scriem. După ea punem virgulă, iar mesajul începe pe rândul următor, cu literă mare.', s: { obiecte: bilet('📢', INFORMARE, 0) } },
  { c: 'B', poza: 'arata', t: 'A doua parte este mesajul. El e scurt și clar. Sara spune unde merge, cu cine și când se întoarce: la ora cinci.', s: { obiecte: bilet('📢', INFORMARE, [1, 2]) } },
  { c: 'B', poza: 'arata', t: 'A treia parte este încheierea, o formulă caldă de rămas-bun: Te pupăm! A patra este semnătura, adică numele celui care a scris.', s: { obiecte: bilet('📢', INFORMARE, [3, 4]) } },
  { c: 'B', q: { text: 'Ce parte a biletului este cuvântul Bunico?', rostit: null, var: ['adresarea', 'încheierea', 'semnătura'], corect: 'adresarea', bine: 'Bravo! Bunico arată cui îi scriem. Este adresarea, urmată de virgulă.', rau: 'Bunico arată cui îi scrie Sara. Aceasta este adresarea.' } },
  { c: 'B', poza: 'arata', t: 'Uneori scriem și ziua sau ora, într-un colț. Așa, cine găsește biletul știe când a fost scris: luni, la ora trei.', s: { obiecte: [...bilet('📢', INFORMARE), { ...ORA, lumina: true }] } },

  // Trei feluri de bilete
  { cap: 2, c: 'B', poza: 'arata', t: 'Biletul Sarei este un bilet de informare. El spune clar trei lucruri: unde suntem, cu cine și când ne întoarcem. Dacă lipsește unul, cine îl citește se îngrijorează.', s: { obiecte: bilet('📢', INFORMARE, [1, 2]) } },
  { c: 'B', q: { text: 'Ce nu află mama din acest bilet?', rostit: null, var: ['unde și când', 'cine a scris', 'cui îi scrie'], corect: 'unde și când', bine: 'Corect! Mama nu știe unde e Sara și nici când vine. Un bilet de informare trebuie să spună clar.', rau: 'Semnătura și adresarea există. Lipsește ce e mai important: unde a plecat Sara și când se întoarce.' }, s: { obiecte: bilet('🤔', NECLAR, 1) } },
  { c: 'B', poza: 'arata', t: 'Biletul de solicitare cere ceva. Spunem ce cerem și de ce. Tudor și Ana i-au scris vecinului lor, domnul Popescu: mingea lor a sărit în curtea lui.', s: { obiecte: bilet('🙏', SOLICITARE, [1, 2, 3], ALBASTRU, 60) } },
  { c: 'B', poza: 'arata', t: 'Domnului Popescu îi scriem cu forma de politețe: dumneavoastră, vă rugăm, vă mulțumim. Copiii mulțumesc de la început, încă înainte să primească mingea.', s: { obiecte: bilet('🙏', SOLICITARE, [0, 4], ALBASTRU, 60) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă îi scriu prietenului meu, Andrei, tot cu vă rog?' },
  { c: 'B', poza: 'bucuros', t: 'Nu. Unui prieten îi scrii cu te rog și îți mulțumesc. Forma vă rog o folosim pentru adulții pe care îi respectăm: vecinul, doamna învățătoare, bibliotecara.' },
  { c: 'B', q: { text: 'Îi scrii doamnei bibliotecare. Cum îi ceri cartea?', rostit: null, var: ['Vă rog frumos', 'Te rog frumos', 'Dă-mi acum'], corect: 'Vă rog frumos', bine: 'Bravo! Doamnei bibliotecare îi scriem politicos, cu vă rog.', rau: 'Te rog îi spunem unui prieten. Unui adult îi scriem vă rog.' } },
  { c: 'B', poza: 'arata', t: 'Biletul de mulțumire spune pentru ce mulțumim. E și mai frumos dacă spunem ce am făcut cu darul: Luca a citit cartea în două seri.', s: { obiecte: bilet('💛', MULTUMIRE, [1, 2], ROZ) } },
  { c: 'B', q: { text: 'Ce face biletul lui Luca mai frumos?', rostit: null, var: ['spune ce a făcut', 'e scris cu roșu', 'are multe desene'], corect: 'spune ce a făcut', bine: 'Corect! Luca spune că a citit cartea. Așa Eliza știe că darul ei i-a plăcut.', rau: 'Culoarea nu contează. Luca spune ce a făcut cu darul: a citit cartea în două seri.' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: biletul fără semnătură. Ioana găsește biletul, dar nu știe cine i l-a scris. Semnăm de fiecare dată!', s: { obiecte: FARA_SEMNATURA } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: amestecăm formele. Nu scriem Stimată doamnă, te rog. Dacă am început politicos, cu vă, continuăm tot așa până la capăt.', s: { obiecte: AMESTEC } },
  { c: 'B', q: { text: 'Ce încheiere se potrivește într-un bilet către doamna învățătoare?', rostit: null, var: ['Cu respect,', 'Te pup!', 'Pa, pa!'], corect: 'Cu respect,', bine: 'Perfect! Cu respect se potrivește pentru un adult pe care îl prețuim.', rau: 'Te pup și Pa, pa sunt pentru prieteni și familie. Doamnei învățătoare îi scriem: Cu respect.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: biletul prea lung. Biletul nu este o poveste. Scriem doar ce trebuie să afle cititorul, în două sau trei propoziții.', s: { obiecte: [{ k: 'scurt', e: '📝', x: 200, y: 180, m: 90, l: 'scurt și clar' }, { k: 'lung', e: '📜', x: 430, y: 180, m: 90, l: 'prea lung', tai: true }] } },
  { c: 'B', q: { text: 'Biletul spune: Am plecat la bunica, cu tata. Ce mai trebuie să scriem?', rostit: null, var: ['când ne întoarcem', 'ce culoare are casa', 'ce am mâncat'], corect: 'când ne întoarcem', bine: 'Bravo! Avem unde și cu cine. Mai trebuie spus când ne întoarcem.', rau: 'Culoarea casei nu ajută. Biletul de informare spune și când ne întoarcem.' } },

  // Scriem împreună
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum scriem împreună. Colega ta, Maria, ți-a împrumutat un creion albastru. I-l dai înapoi cu un bilet. Ce fel de bilet scrii?', s: { obiecte: [{ k: 'cr', e: '✏️', x: 540, y: 330, m: 70 }] } },
  { c: 'C', poza: 'bucuros', t: 'Unul de mulțumire! Încep cu adresarea: Dragă Maria, apoi virgulă.', s: { creta: ['Dragă Maria,'], cretaY: 90 } },
  { c: 'B', poza: 'arata', t: 'Foarte bine! Acum mesajul: pentru ce mulțumești și ce ai făcut cu creionul.' },
  { c: 'C', poza: 'bucuros', t: 'Îți mulțumesc pentru creion! Am colorat cu el cerul din desen.', s: { creta: ['Dragă Maria,', 'Îți mulțumesc pentru creion!', 'Am colorat cu el cerul din desen.'] } },
  { c: 'B', q: { text: 'Ce mai lipsește din biletul nostru?', rostit: null, var: ['încheierea și semnătura', 'adresarea', 'mesajul'], corect: 'încheierea și semnătura', bine: 'Corect! Mai scriem Cu drag și numele tău.', rau: 'Adresarea și mesajul sunt scrise. Lipsesc încheierea și semnătura.' } },
  { c: 'B', poza: 'bucuros', t: 'Adăugăm Cu drag, cu virgulă, și semnăm cu numele tău. Biletul este gata, iar Maria se va bucura!', s: { creta: ['Dragă Maria,', 'Îți mulțumesc pentru creion!', 'Am colorat cu el cerul din desen.', 'Cu drag,', 'numele tău'] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte cum scriem un bilet.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Biletul', randuri: ['Biletul este un mesaj scurt, pentru cineva care nu e de față.', 'Părțile: adresarea cu virgulă, mesajul, încheierea, semnătura.', 'De informare: unde, cu cine, când. De solicitare: ce cerem și de ce.', 'De mulțumire: pentru ce mulțumim și ce am făcut cu darul.', 'Adulților le scriem cu vă rog și vă mulțumesc, până la capăt.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Biletul are adresare, mesaj, încheiere și semnătură. Informăm, cerem sau mulțumim.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Care este prima parte a biletului?', null, 'adresarea', ['semnătura', 'încheierea'], 'Întâi scriem cui ne adresăm.'),
    b('Ai plecat la bazin. Ce bilet lași acasă?', null, 'de informare', ['de mulțumire', 'de solicitare']),
    b('Ce semn punem după adresare?', null, 'virgula', ['semnul întrebării', 'niciun semn'], 'De exemplu: Dragă Maria, apoi mesajul pe rândul următor.'),
    // mediu
    e('Vrei să-i ceri vecinei o scară. Ce bilet scrii?', null, 'de solicitare', ['de informare', 'de mulțumire']),
    e('Care adresare se potrivește pentru vecinul tău, domnul Ionescu?', null, 'Domnule Ionescu,', ['Ionescule,', 'Hei, vecine!'], 'Unui adult ne adresăm politicos.'),
    e('Ce trebuie să afle cineva dintr-un bilet de informare?', null, 'unde, cu cine, când', ['ce vreme e', 'ce ai mâncat'], 'Gândește-te ce ar întreba mama când găsește biletul.'),
    // de gândire
    e('Ce e greșit în biletul: Stimată doamnă, te rog să-mi dai cartea?', null, 'amestecă formele', ['lipsește adresarea', 'e prea lung'], 'Dacă începem cu Stimată doamnă, continuăm cu vă rog.'),
    e('Un bilet are adresare, mesaj și încheiere. Ce mai lipsește?', null, 'semnătura', ['titlul', 'desenul'], 'Cine citește biletul trebuie să știe cine l-a scris.'),
  ];
}
