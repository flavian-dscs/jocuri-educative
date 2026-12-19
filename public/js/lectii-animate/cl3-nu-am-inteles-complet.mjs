// Limba și literatura română, clasa a III-a (varianta Completă): „Mai spune o dată!” – mesajul, vorbitorul și
// ascultătorul; de ce nu înțelegem (locul: zgomotul; vorbitorul: prea repede, prea încet; mesajul: un cuvânt nou, o
// informație lipsă, prea multe informații deodată; noi: neatenția); a cere lămuriri (formule pentru prieteni și pentru
// adulți); întrebăm exact partea neînțeleasă, cerem informațiile pe rând și le notăm, cerem un exemplu; verificăm
// reformulând; capcane: dăm din cap fără să înțelegem, „Ce?”, întreruperea, cuvintele cu mai multe sensuri; aplicăm:
// ducem acasă un mesaj despre o excursie; când nu suntem înțeleși, explicăm altfel.
// Varianta De bază: cl3-nu-am-inteles. Situațiile sunt originale. Profesor: Bipo.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl3-nu-am-inteles-complet', baza: 'cl3-nu-am-inteles', titlu: 'Mai spune o dată! Când nu înțelegem un mesaj', icon: '👂', clasa: 3, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['3-romana-nu-am-inteles'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const scena = (e, w, m = 22, bg) => [{ k: 'em', e, x: 312, y: 130, m: 100 }, { k: 'fr', w, box: true, m, x: 312, y: 290, ...(bg ? { bg } : {}) }];
const LANT = [
  ...rand([['vb', '🗣️', 'vorbitorul'], ['ms', '💬', 'mesajul'], ['as', '👂', 'ascultătorul']], 170, { m: 90 }),
  { k: 'sa1', w: '→', m: 40, x: 208, y: 160 },
  { k: 'sa2', w: '→', m: 40, x: 416, y: 160 },
];
const MOTIVE = [
  { k: 'g1', w: 'locul', m: 20, c: '#fde68a', x: 110, y: 45 },
  { k: 'g2', w: 'vorbitorul', m: 20, c: '#fde68a', x: 312, y: 45 },
  { k: 'g3', w: 'mesajul', m: 20, c: '#fde68a', x: 514, y: 45 },
  { k: 'z1', w: '🔊 zgomot', box: true, m: 18, x: 110, y: 110 },
  { k: 'v1', w: '🐇 prea repede', box: true, m: 18, x: 312, y: 110 },
  { k: 'v2', w: '🤫 prea încet', box: true, m: 18, x: 312, y: 170 },
  { k: 'm1', w: '❓ cuvânt nou', box: true, m: 18, x: 514, y: 110 },
  { k: 'm2', w: '🧩 lipsește ceva', box: true, m: 18, x: 514, y: 170 },
  { k: 'm3', w: '📚 prea multe deodată', box: true, m: 18, x: 514, y: 230 },
];
const MOTIVE_NOI = [...MOTIVE, { k: 'g4', w: 'noi', m: 20, c: '#fde68a', x: 110, y: 230 }, { k: 'n1', w: '💭 gândul în altă parte', box: true, m: 18, x: 160, y: 300 }];
const CERERI = [
  { k: 'ch1', w: 'unui prieten', m: 20, c: '#fde68a', x: 312, y: 45 },
  { k: 'c1', w: 'Poți să repeți, te rog?', box: true, bg: '#bbf7d0', m: 22, x: 312, y: 100 },
  { k: 'c2', w: 'N-am auzit bine. Mai spui o dată?', box: true, bg: '#bbf7d0', m: 20, x: 312, y: 160 },
  { k: 'ch2', w: 'unui adult', m: 20, c: '#fde68a', x: 312, y: 225 },
  { k: 'c3', w: 'Vă rog, puteți repeta?', box: true, bg: '#bfdbfe', m: 22, x: 312, y: 280 },
  { k: 'c4', w: 'Nu am înțeles cuvântul… Ce înseamnă?', box: true, bg: '#bfdbfe', m: 20, x: 312, y: 340 },
];
const NOTITE = [
  { k: 'nt0', w: '📝 Antrenamentul', m: 24, c: '#fde68a', x: 312, y: 50 },
  ...coloanaCuv([['nt1', 'Când? joi, ora 17'], ['nt2', 'Unde? în sala mare'], ['nt3', 'Ce aduc? adidași albi, apă, prosop']], 120, { m: 22, bg: '#fef3c7' }, 75),
];
const EXCURSIE = [
  { k: 'ex0', w: 'Mesaj pentru părinți', m: 24, c: '#fde68a', x: 312, y: 45 },
  ...coloanaCuv([['ex1', 'Vineri plecăm la Grădina Botanică.'], ['ex2', 'Ne întâlnim la ora 8, în curtea școlii.'], ['ex3', 'Aduceți pelerină și apă.'], ['ex4', 'Ne întoarcem la ora …?']], 110, { m: 20 }, 68),
];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Azi învățăm ce facem când nu înțelegem un mesaj. Mesajul este ce vrea cineva să ne transmită: o veste, o rugăminte sau o explicație.', s: { obiecte: [{ k: 'em', e: '👂💬', x: 312, y: 170, m: 130 }] } },
  { c: 'C', poza: 'gandeste', t: 'Uneori dau din cap, deși nu am înțeles nimic. Mi-e rușine să întreb.' },
  { c: 'B', poza: 'arata', t: 'Ascultă ce i s-a întâmplat lui Radu. În pauză, doamna a spus: Mâine aduceți acuarelele. Era gălăgie, iar Radu a dat din cap. A doua zi, toți pictau, iar el nu avea acuarele.', s: { obiecte: scena('🎨😟', 'Mâine aduceți acuarelele!') } },
  { c: 'B', poza: 'arata', t: 'O singură întrebare l-ar fi ajutat. Să întrebi nu e o rușine: arată că vrei să faci lucrurile bine.' },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Orice mesaj are un vorbitor, care îl transmite, și un ascultător, care îl primește. Mesajul ajunge întreg doar când amândoi se ajută.', s: { obiecte: LANT } },
  { c: 'B', poza: 'arata', t: 'De ce nu înțelegem? Uneori din cauza locului: e zgomot. Alteori din cauza vorbitorului: vorbește prea repede sau prea încet.', s: { obiecte: cu(MOTIVE, ['g1', 'z1', 'g2', 'v1', 'v2'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alteori, mesajul are un cuvânt nou, îi lipsește o informație sau are prea multe informații deodată. Și uneori, motivul suntem chiar noi: ne gândim la altceva.', s: { obiecte: cu(MOTIVE_NOI, ['g3', 'm1', 'm2', 'm3', 'g4', 'n1'], { lumina: true }) } },
  { c: 'B', q: { text: 'În clasă e liniște și doamna vorbește clar. Tu nu ai înțeles, pentru că te gândeai la joc. Care este motivul?', rostit: null, var: ['gândul în altă parte', 'zgomotul', 'un cuvânt nou'], corect: 'gândul în altă parte', bine: 'Bravo! De data aceasta, motivul este la ascultător. Ca să înțelegem, ne întoarcem gândul la cel care vorbește.', rau: 'Era liniște și doamna vorbea clar. Motivul este că gândul tău era în altă parte.' }, s: { obiecte: cu(MOTIVE_NOI, 'n1', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Când nu înțelegem, cerem lămuriri. A cere lămuriri înseamnă a ruga pe cineva să ne explice mai clar.', s: { obiecte: [{ k: 'lm', w: 'a cere lămuriri', box: true, bg: '#fde68a', m: 34, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'Unui prieten îi spunem: Poți să repeți, te rog? Unui adult îi spunem: Vă rog, puteți repeta? Iar dacă un cuvânt e nou, îl numim și întrebăm ce înseamnă.', s: { obiecte: CERERI } },
  { c: 'B', q: { text: 'Vecinul de la etaj îți spune ceva, dar tocmai trece un camion. Ce îi spui?', rostit: null, var: ['Vă rog, puteți repeta?', 'Ce?', 'Poți să repeți, măi?'], corect: 'Vă rog, puteți repeta?', bine: 'Corect! Vecinul este un adult, așa că folosim vă rog și puteți.', rau: 'Vecinul este un adult. Îi spunem politicos: Vă rog, puteți repeta?' }, s: { obiecte: cu(CERERI, ['c3'], { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum exersăm. Bibliotecara îți spune: Cartea trebuie returnată în termen de două săptămâni. Tu nu cunoști cuvântul termen. Ce o întrebi?', s: { obiecte: scena('📚👩', 'Returnați cartea în termen de două săptămâni.', 19) } },
  { c: 'C', poza: 'gandeste', t: 'Vă rog, puteți repeta?' },
  { c: 'B', poza: 'arata', t: 'Ai întrebat politicos, bravo! Dar bibliotecara va repeta aceleași cuvinte, iar termen rămâne neclar. Întrebăm exact partea neînțeleasă: Ce înseamnă în termen de, vă rog? Ea explică: până cel târziu peste două săptămâni.', s: { obiecte: scena('📚👩', 'Ce înseamnă în termen de, vă rog?', 20, '#bbf7d0') } },
  { c: 'B', poza: 'arata', t: 'Când primim multe informații deodată, cerem să le aflăm pe rând: Îmi puteți spune pe rând, vă rog? Iar informațiile importante le notăm: când, unde, ce aducem.', s: { obiecte: NOTITE } },
  { c: 'B', q: { text: 'Antrenorul spune repede: Joi, la ora cinci, în sala mare, cu adidași albi, apă și prosop. Ce faci ca să nu uiți?', rostit: null, var: ['îmi notez pe rând', 'ghicesc mai târziu', 'nu fac nimic'], corect: 'îmi notez pe rând', bine: 'Bravo! Notițele scurte păstrează ziua, ora, locul și lucrurile de adus.', rau: 'Sunt prea multe informații ca să le ținem minte. Le cerem pe rând și le notăm.' }, s: { obiecte: NOTITE } },
  { c: 'B', poza: 'arata', t: 'Când o explicație e grea, cerem un exemplu: Puteți să-mi dați un exemplu? Mamiferul este animalul care își hrănește puii cu lapte. De exemplu: vaca, pisica, ursul.', s: { obiecte: rand([['x1', '🐄', 'vaca'], ['x2', '🐈', 'pisica'], ['x3', '🐻', 'ursul']], 180, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'La sfârșit, verificăm. Spunem mesajul cu vorbele noastre, iar asta se numește a reformula. Celălalt ne confirmă sau ne corectează.', s: { obiecte: [{ k: 'ver', w: 'Deci… Am înțeles bine?', box: true, bg: '#bbf7d0', m: 30, x: 312, y: 170 }] } },
  { c: 'B', q: { text: 'Doamna spune: Ne întâlnim la ora opt, la poarta mare. Cum verifici că ai înțeles?', rostit: null, var: ['Deci la opt, la poarta mare?', 'Da, da.', 'Bine.'], corect: 'Deci la opt, la poarta mare?', bine: 'Perfect! Ai reformulat mesajul. Dacă ai greșit ceva, doamna te corectează imediat.', rau: 'Da sau bine nu arată ce ai înțeles. Reformulăm: Deci la opt, la poarta mare?' } },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: dăm din cap, deși nu am înțeles. Celălalt crede că totul e clar și nu mai explică. Ca Radu, rămânem fără acuarele.', s: { obiecte: [{ k: 'cp1', w: 'Dau din cap, dar nu înțeleg.', box: true, tai: true, m: 24, x: 312, y: 170 }] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: întrebarea Ce? sau Ha? Sună nepoliticos, iar vorbitorul nu știe ce parte să repete. Întrebăm exact: La ce oră ați spus?', s: { obiecte: [{ k: 'cp1', w: 'Ce? Ha?', box: true, tai: true, m: 30, x: 180, y: 170 }, { k: 'cp2', w: 'La ce oră ați spus?', box: true, bg: '#bbf7d0', m: 24, x: 450, y: 170 }] } },
  { c: 'B', q: { text: 'Care întrebare îl ajută pe vorbitor să știe ce să repete?', rostit: null, var: ['În ce sală ați spus?', 'Ce?', 'Ha?'], corect: 'În ce sală ați spus?', bine: 'Bravo! Vorbitorul află exact ce informație ți-a scăpat și o repetă doar pe ea.', rau: 'La Ce? vorbitorul nu știe ce să repete. Întrebăm exact: În ce sală ați spus?' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: întrerupem în mijlocul frazei. Așteptăm să termine. Poate că răspunsul vine chiar în propoziția următoare.' },
  { c: 'B', poza: 'arata', t: 'A patra capcană: cuvintele cu mai multe sensuri. Bunica spune: Adu-mi broasca, s-a stricat. Broasca din lac sau broasca ușii, adică încuietoarea? Când nu e clar, întrebăm: Care broască?', s: { obiecte: rand([['b1', '🐸', 'broasca din lac'], ['b2', '🔒', 'broasca ușii']], 170, { m: 100 }) } },
  { c: 'B', q: { text: 'Tata spune: Ia cheia de pe masă. Pe masă sunt două chei. Ce faci?', rostit: null, var: ['întreb care cheie', 'iau una la întâmplare', 'le las acolo'], corect: 'întreb care cheie', bine: 'Corect! Mesajul nu e clar, deci cerem lămuriri: Care cheie, cea mică sau cea mare?', rau: 'Dacă ghicim, putem greși. Întrebăm: Care cheie, cea mică sau cea mare?' }, s: { obiecte: [{ k: 'ch', e: '🔑 🗝️', x: 312, y: 170, m: 110 }] } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum ducem un mesaj acasă. Doamna spune: Vineri plecăm la Grădina Botanică. Ne întâlnim la ora opt, în curtea școlii. Aduceți pelerină și apă.', s: { obiecte: EXCURSIE.filter((o) => o.k !== 'ex4') } },
  { c: 'C', poza: 'gandeste', t: 'Deci vineri, la opt, în curtea școlii, cu pelerină și apă. Dar la ce oră ne întoarcem, vă rog?', s: { obiecte: cu(EXCURSIE, 'ex4', { lumina: true, bg: '#fde68a' }) } },
  { c: 'B', poza: 'bucuros', t: 'Excelent! Ai reformulat mesajul și ai cerut exact informația care lipsea. Ne întoarcem la ora două. Acum mesajul ajunge întreg acasă.' },
  { c: 'B', q: { text: 'Acasă, mama te întreabă ce trebuie să aduci. Ce îi spui?', rostit: null, var: ['pelerină și apă', 'acuarele și pensule', 'o minge'], corect: 'pelerină și apă', bine: 'Bravo! Ai dus mesajul întreg, fără să pierzi nimic pe drum.', rau: 'Doamna a spus: Aduceți pelerină și apă.' }, s: { obiecte: cu(EXCURSIE, 'ex3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și când noi nu suntem înțeleși, nu ne supărăm. Repetăm mai rar sau explicăm altfel: cu alte cuvinte, cu un exemplu, cu un desen sau cu un gest. Apoi întrebăm: Vrei să mai spun o dată?' },
  { c: 'B', q: { text: 'Fratele mai mic nu știe ce este o pelerină. Cum îi explici?', rostit: null, var: ['o haină de ploaie', 'spun mai tare', 'las-o baltă'], corect: 'o haină de ploaie', bine: 'Perfect! Ai explicat cu alte cuvinte, pe care el le cunoaște.', rau: 'Dacă spunem mai tare același cuvânt, tot nu înțelege. Explicăm altfel: o haină de ploaie.' }, s: { obiecte: [{ k: 'pl', e: '🧥🌧️', x: 312, y: 170, m: 120 }] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce facem când nu înțelegem un mesaj.', s: { obiecte: [], card: { titlu: '⭐ Mai spune o dată!', randuri: ['Nu ne prefacem că am înțeles: cerem lămuriri, politicos.', 'Întrebăm exact ce nu am înțeles: un cuvânt, o oră, un loc.', 'Cerem să se vorbească mai rar, mai tare sau pe rând.', 'Verificăm: spunem mesajul cu vorbele noastre.', 'Când nu suntem înțeleși, explicăm altfel, cu un exemplu.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Cerem politicos lămuriri și întrebăm exact ce nu am înțeles.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...a) => ({ ...e(...a), nivel: 'baza' });
  return [
    // ușor
    b('Nu ai auzit ce a spus antrenorul. Ce spui?', null, 'Puteți repeta, vă rog?', ['Ce?', 'Las-o baltă.']),
    b('Cine primește un mesaj?', null, 'ascultătorul', ['vorbitorul', 'mesajul'], 'Vorbitorul transmite mesajul, ascultătorul îl primește.'),
    b('Cum se numește când rugăm pe cineva să ne explice mai clar?', null, 'a cere lămuriri', ['a întrerupe', 'a ghici']),
    // mediu
    e('Prietenul vorbește prea repede. Ce îi spui?', null, 'Poți să vorbești mai rar?', ['Taci!', 'Ha?']),
    e('Ai auzit: Ne vedem la bibliotecă. Ce informație lipsește?', null, 'ziua și ora', ['locul', 'nimic'], 'Știm locul, dar nu știm când.'),
    e('Bunica spune: Adu-mi broasca. Nu știi care. Ce faci?', null, 'întreb care broască', ['aduc una din lac', 'nu fac nimic'], 'Cuvântul are mai multe sensuri, deci cerem lămuriri.'),
    // de gândire
    e('Cum verifici mesajul: Joi, la ora trei, la bazin?', null, 'Deci joi, la trei, la bazin?', ['Bine.', 'Ce?'], 'Spunem mesajul cu vorbele noastre și așteptăm să fie confirmat.'),
    e('De ce e mai bună întrebarea La ce oră? decât Ce?', null, 'arată ce să repete', ['e mai scurtă', 'se aude mai tare'], 'Întrebarea exactă îi spune vorbitorului ce parte ne-a scăpat.'),
  ];
}
