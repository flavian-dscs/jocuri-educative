// Educație civică, clasa a IV-a (varianta Integrală): lecția întreagă despre bine și rău – ce știm deja (personajele bune
// și rele din basme, regulile clasei); valorile morale și perechile lor (bine – rău, cinste – necinste, respect – lipsă de
// respect); binele (ajută, e drept, nu rănește) și răul (rănește, strică, nedreptățește), față de oameni, animale, natură
// și lucruri, în fapte și în vorbe; intenția, urmările și conștiința; cum alegem binele: cele trei întrebări, regula de aur
// „Ce ție nu-ți place, altuia nu-i face” și proverbul „Cine sapă groapa altuia cade singur în ea”; exersăm: sortăm fapte;
// capcane: „fac toți”, „nu mă vede nimeni”, „e doar un rău mic”, „mi-a făcut și el”, „binele trebuie să fie mare”; aplicăm:
// cum se termină întâmplarea, dilema săptămânii. Programa: „Valori morale: bine/rău” (competența 2.1).
// Întâmplare originală: „Geamul spart”, de Bali. Variantele De bază și Completă: cl4-civica-bine-rau(-complet).
// Profesor: Bali.
import { FINAL, cu, rand } from './comun.mjs';

export const LECTIE = { id: 'cl4-civica-bine-rau-integral', baza: 'cl4-civica-bine-rau', titlu: 'Binele și răul', icon: '⚖️', clasa: 4, materie: 'civica', mascota: 'bali', catalog: null, joc: '/games/quiz-arena/', programa: ['4-civica-bine-rau'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce sunt valorile morale', 'Ce este binele, ce este răul', 'Gândul, urmările, conștiința', 'Cum alegem binele', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ob = (k, e, l, x, y = 150, m = 90) => ({ k, e, ...(l ? { l } : {}), ...(l && l.length > 14 ? { cls: 'ingust' } : {}), x, y, m });

const GEAM = [ob('g1', '⚽', 'mingea', 130, 140, 80), ob('g2', '🪟', 'geamul vecinului', 312, 140, 100), ob('g3', '👦👧', 'Andrei și Mara', 494, 140, 90)];
const BASME = [ob('b1', '🤴', 'Făt-Frumos: binele', 180, 140, 110), ob('b2', '🐉', 'zmeul: răul', 444, 140, 110), et('b3', 'În basme, binele învinge.', 312, 290, '#bbf7d0', 22)];
const VALORI = [et('v0', 'Valori morale', 312, 45, '#bbf7d0', 24),
  et('v1', 'binele', 160, 115, '#dcfce7', 20), et('v2', 'cinstea', 160, 175, '#dcfce7', 20), et('v3', 'respectul', 160, 235, '#dcfce7', 20),
  et('o1', 'răul', 464, 115, '#fee2e2', 20), et('o2', 'necinstea', 464, 175, '#fee2e2', 20), et('o3', 'lipsa de respect', 464, 235, '#fee2e2', 20),
  et('v4', 'Fiecare valoare are un opus.', 312, 310, '#e5e7eb', 19)];
const DOUA = [
  et('tb', 'BINELE', 160, 45, '#bbf7d0', 24), et('tr', 'RĂUL', 464, 45, '#fecaca', 24),
  et('b1', 'ajută', 160, 115, '#dcfce7', 20), et('b2', 'e drept', 160, 175, '#dcfce7', 20), et('b3', 'nu rănește pe nimeni', 160, 235, '#dcfce7', 20),
  et('r1', 'rănește', 464, 115, '#fee2e2', 20), et('r2', 'strică', 464, 175, '#fee2e2', 20), et('r3', 'e nedrept', 464, 235, '#fee2e2', 20),
];
const CUI = rand([['c1', '👵', 'oameni'], ['c2', '🐕', 'animale'], ['c3', '🌳', 'natură'], ['c4', '📚', 'lucruri']], 140, { m: 80 });
const VORBE = [ob('f1', '🤲', 'în fapte', 200, 130, 100), ob('f2', '🗣️', 'în vorbe', 424, 130, 100), et('f3', 'O vorbă urâtă poate răni ca o faptă.', 312, 280, '#fde68a', 21)];
const INTENTIE = [ob('i1', '💭', 'gândul', 130, 130, 90), ob('i2', '🗣️', 'vorba', 312, 130, 90), ob('i3', '🤲', 'fapta', 494, 130, 90), et('i4', 'Intenția: gândul din spatele faptei.', 312, 280, '#fde68a', 21)];
const URMARI = [et('u1', 'fapta', 120, 140, '#e5e7eb', 24), { k: 'u2', w: '➜', m: 44, x: 230, y: 140 }, et('u3', 'urmările ei', 360, 140, '#e5e7eb', 24), { k: 'u4', w: '➜', m: 44, x: 470, y: 140 }, ob('u5', '😊', 'sau 😢', 550, 140, 70),
  et('u6', 'Mă gândesc dinainte: ce urmează?', 312, 280, '#fde68a', 22)];
const CONSTIINTA = [ob('k1', '💗', 'conștiința', 312, 110, 100), et('k2', 'fac un rău ➜ mă mustră', 312, 230, '#fee2e2', 21), et('k3', 'fac un bine ➜ am liniște', 312, 295, '#dcfce7', 21)];
const INTREBARI = [
  et('q1', '1. Rănește sau strică ceva?', 312, 70, '#fde68a', 23),
  et('q2', '2. Mi-ar plăcea să mi se facă mie?', 312, 150, '#fde68a', 23),
  et('q3', '3. Aș face-o dacă m-ar vedea toți?', 312, 230, '#fde68a', 23),
  et('q4', 'Ce ție nu-ți place, altuia nu-i face.', 312, 310, '#bbf7d0', 21),
];
const SORT = [
  et('f1', 'Îi dau apă câinelui legat la soare.', 312, 60, '#e5e7eb', 20), et('f2', 'Rup crengile unui copac tânăr.', 312, 125, '#e5e7eb', 20),
  et('f3', 'Îi explic colegului nou regulile jocului.', 312, 190, '#e5e7eb', 20), et('f4', 'Spun o minciună despre un coleg.', 312, 255, '#e5e7eb', 20),
  et('f5', 'Sting lumina când ies din clasă.', 312, 320, '#e5e7eb', 20),
];
const SORTAT = cu(cu(SORT, ['f1', 'f3', 'f5'], { bg: '#bbf7d0' }), ['f2', 'f4'], { bg: '#fecaca' });
const CAPCANE = [
  { ...et('c1', 'Fac toți!', 160, 70, '#fecaca', 24), tai: true }, { ...et('c2', 'Nu mă vede nimeni!', 464, 70, '#fecaca', 24), tai: true },
  { ...et('c3', 'E doar un rău mic!', 160, 170, '#fecaca', 24), tai: true }, { ...et('c4', 'Mi-a făcut și el!', 464, 170, '#fecaca', 24), tai: true },
  et('c5', 'Răul rămâne rău.', 312, 280, '#bbf7d0', 26),
];
const MICI = rand([['m1', '👋', 'un salut'], ['m2', '🙏', 'un mulțumesc'], ['m3', '🤝', 'un ajutor mic'], ['m4', '😊', 'un zâmbet']], 150, { m: 80, cls: 'ingust' });
const DILEMA = ['Dilema săptămânii:', 'Colegii nu vor să-l primească', 'în joc pe un copil nou.', 'Ce e bine să faci?'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bali. Azi învățăm toată lecția despre bine și rău: ce sunt, cum le recunoaștem și cum alegem binele.', s: { obiecte: [ob('bal', '⚖️', '', 312, 160, 150)] } },
  { c: 'B', poza: 'arata', t: 'Încep cu o întâmplare. Andrei și Mara jucau fotbal în spatele blocului. Andrei a șutat prea tare, iar mingea a spart geamul unui vecin. Nu ieșise nimeni să vadă.', s: { obiecte: GEAM } },
  { c: 'C', poza: 'gandeste', t: 'Cred că Andrei voia să fugă. Nu-i văzuse nimeni! Dar ce era bine să facă?' },
  { c: 'B', poza: 'arata', t: 'Ținem minte întrebarea. La sfârșitul lecției vei ști {singur} ce să le spui.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi, ce știi deja. Din basme știi că există personaje bune și personaje rele. Făt-Frumos ajută, e curajos și drept. Zmeul strică și face rău. La sfârșit, binele învinge.', s: { obiecte: BASME } },
  { c: 'B', poza: 'arata', t: 'Mai știi regulile clasei: vorbim pe rând, ne ajutăm, nu jignim pe nimeni. Ele ne arată cum e bine să ne purtăm unii cu alții.', s: { obiecte: [], creta: ['Regulile clasei:', 'Vorbim pe rând.', 'Ne ajutăm.', 'Nu jignim pe nimeni.'], cretaY: 90 } },
  { c: 'B', q: { text: 'În basme, cine reprezintă de obicei binele?', var: ['Făt-Frumos', 'zmeul', 'Muma Pădurii'], corect: 'Făt-Frumos', bine: 'Corect! Făt-Frumos ajută și luptă pentru dreptate.', rau: 'Zmeul și Muma Pădurii sunt personaje rele. Binele este reprezentat de Făt-Frumos.' }, s: { creta: [], obiecte: BASME } },

  // Ce sunt valorile morale
  { cap: 2, c: 'B', poza: 'arata', t: 'Binele este o valoare morală. O valoare morală este un lucru bun, prețuit de oameni, după care își aleg purtarea: binele, cinstea, respectul, responsabilitatea.', s: { obiecte: VALORI } },
  { c: 'B', poza: 'arata', t: 'Fiecare valoare are un opus, o non-valoare. Binele are răul, cinstea are necinstea, respectul are lipsa de respect. Morala ne învață să le deosebim și să alegem valoarea, nu opusul ei.', s: { obiecte: cu(VALORI, ['v1', 'o1'], { lumina: true }) } },
  { c: 'B', q: { text: 'Care dintre acestea este o valoare morală?', var: ['cinstea', 'înălțimea', 'culoarea ochilor'], corect: 'cinstea', bine: 'Corect! Cinstea este o valoare morală, ca binele și respectul.', rau: 'Înălțimea și culoarea ochilor nu țin de purtare. Cinstea este o valoare morală.' }, s: { obiecte: VALORI } },
  { c: 'B', q: { text: 'Care este opusul binelui?', var: ['răul', 'cinstea', 'curajul'], corect: 'răul', bine: 'Bravo! Binele și răul formează o pereche de opuse.', rau: 'Cinstea și curajul sunt valori. Opusul binelui este răul.' } },

  // Ce este binele, ce este răul
  { cap: 3, c: 'B', poza: 'arata', t: 'Binele este ceea ce ajută, e drept și nu rănește pe nimeni. Răul este ceea ce rănește, strică sau nedreptățește pe cineva.', s: { obiecte: DOUA } },
  { c: 'B', poza: 'arata', t: 'Binele și răul îi privesc pe oameni, dar și animalele, natura și lucrurile. Îi dai apă unui câine însetat: e un bine. Rupi crengile unui copac: e un rău.', s: { obiecte: CUI } },
  { c: 'B', poza: 'arata', t: 'Binele și răul se văd în fapte, dar și în vorbe. Un cuvânt bun poate alina pe cineva. O vorbă urâtă poate răni la fel de tare ca o faptă.', s: { obiecte: VORBE } },
  { c: 'C', poza: 'gandeste', t: 'Deci și o glumă răutăcioasă poate fi un rău?' },
  { c: 'B', poza: 'arata', t: 'Da, dacă îl rănește pe cel despre care e. O glumă e bună doar când râde și el, nu când râd ceilalți de el.', s: { obiecte: cu(VORBE, 'f2', { lumina: true }) } },
  { c: 'B', q: { text: 'Care faptă este un bine?', var: ['îi duc vecinei bătrâne sacoșa', 'rup florile din grădina școlii', 'iau mingea unui copil mai mic'], corect: 'îi duc vecinei bătrâne sacoșa', bine: 'Corect! O ajuți și nu rănești pe nimeni.', rau: 'Să rupi flori sau să iei mingea altuia strică sau nedreptățește. Să ajuți vecina este un bine.' }, s: { obiecte: DOUA } },
  { c: 'B', q: { text: 'De ce este rău să râzi de cineva care a căzut?', var: ['pentru că îl rănești', 'pentru că râsul e interzis', 'nu e rău deloc'], corect: 'pentru că îl rănești', bine: 'Exact! Și vorbele, și râsul pot răni.', rau: 'Râsul nu e interzis, dar cel căzut se simte umilit. Îl rănești, deci e un rău.' } },
  { c: 'B', q: { text: 'Care faptă face rău naturii?', var: ['arunc ambalajul în pădure', 'ud florile din parc', 'plantez un pom'], corect: 'arunc ambalajul în pădure', bine: 'Corect! Gunoiul strică pădurea și le face rău animalelor.', rau: 'Să uzi și să plantezi ajută natura. Ambalajul aruncat în pădure îi face rău.' }, s: { obiecte: CUI } },

  // Gândul, urmările, conștiința
  { cap: 4, c: 'B', poza: 'arata', t: 'Orice faptă pornește dintr-un gând. Gândul din spatele faptei se numește intenție. Cine strică ceva intenționat, adică vrând să strice, face un rău cu voie.', s: { obiecte: INTENTIE } },
  { c: 'B', poza: 'arata', t: 'Andrei n-a spart geamul intenționat. N-a vrut răul. Dar geamul e tot spart, iar vecinului îi intră frigul în casă. Asta este o urmare a faptei.', s: { obiecte: cu(GEAM, 'g2', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Urmările sunt ce se întâmplă după o faptă. Unele aduc bucurie, altele aduc suferință. De aceea ne gândim dinainte: cine se va bucura și cine va suferi?', s: { obiecte: URMARI } },
  { c: 'B', poza: 'arata', t: 'Vocea dinăuntrul nostru care ne spune dacă facem bine sau rău se numește conștiință. Când facem un rău, ne mustră și ne simțim prost. Când facem bine, avem conștiința împăcată.', s: { obiecte: CONSTIINTA } },
  { c: 'B', q: { text: 'Cum se numește gândul din spatele unei fapte?', var: ['intenție', 'conștiință', 'regulă'], corect: 'intenție', bine: 'Bravo! Intenția arată dacă cineva a vrut binele sau răul.', rau: 'Conștiința e vocea care ne avertizează. Gândul din spatele faptei se numește intenție.' }, s: { obiecte: INTENTIE } },
  { c: 'B', q: { text: 'Cum se numește vocea dinăuntru care ne spune dacă facem bine sau rău?', var: ['conștiință', 'intenție', 'noroc'], corect: 'conștiință', bine: 'Corect! Conștiința ne mustră când greșim.', rau: 'Intenția este gândul din spatele faptei. Vocea dinăuntru se numește conștiință.' }, s: { obiecte: CONSTIINTA } },
  { c: 'B', q: { text: 'Ai stricat ceva fără să vrei. Ce e bine să faci?', var: ['recunosc și ajut să repar', 'ascund ce am stricat', 'dau vina pe altcineva'], corect: 'recunosc și ajut să repar', bine: 'Bravo! N-ai vrut răul, dar îi repari urmările.', rau: 'Ascunsul și vina pusă pe altul adaugă încă un rău. Recunoști și ajuți să repari.' } },

  // Cum alegem binele
  { cap: 5, c: 'B', poza: 'arata', t: 'Când nu știi ce să alegi, pune-ți trei întrebări. Rănește sau strică ceva? Mi-ar plăcea să mi se facă mie? Aș face-o și dacă m-ar vedea toată lumea?', s: { obiecte: INTREBARI } },
  { c: 'B', poza: 'arata', t: 'A doua întrebare este o regulă veche, numită regula de aur: Ce ție nu-ți place, altuia nu-i face. Spusă altfel: poartă-te cu ceilalți cum ai vrea să se poarte ei cu tine.', s: { obiecte: cu(INTREBARI, ['q2', 'q4'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Și un proverb ne învață ceva: Cine sapă groapa altuia cade singur în ea. Adică răul pe care îl pregătești altuia se întoarce adesea împotriva ta.', s: { obiecte: [ob('pr', '🕳️', 'Cine sapă groapa altuia cade singur în ea.', 312, 150, 110)] } },
  { c: 'B', q: { text: 'Ce spune regula de aur?', var: ['ce ție nu-ți place, altuia nu-i face', 'fă ce vrei tu', 'câștigă mereu'], corect: 'ce ție nu-ți place, altuia nu-i face', bine: 'Corect! Dacă nu ți-ar plăcea să ți se întâmple ție, nu-i faci nici altuia.', rau: 'Regula de aur nu e despre câștig. Ea spune: ce ție nu-ți place, altuia nu-i face.' }, s: { obiecte: INTREBARI } },
  { c: 'B', q: { text: 'Un coleg vrea să ascundă ghiozdanul altui copil, în glumă. Ce îi spui?', var: ['nu, nouă nu ne-ar plăcea', 'hai, ajut și eu', 'ascunde-l mai bine'], corect: 'nu, nouă nu ne-ar plăcea', bine: 'Bravo! Ai folosit regula de aur.', rau: 'Copilul ar căuta speriat ghiozdanul. Nouă nu ne-ar plăcea, deci nu-i facem nici lui.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Acum încerci tu. Pe tablă sunt cinci fapte. Care sunt bune și care sunt rele?', s: { obiecte: SORT } },
  { c: 'C', poza: 'gandeste', t: 'Apa pentru câine, regulile explicate și lumina stinsă sunt bune. Crengile rupte și minciuna despre coleg sunt rele.' },
  { c: 'B', poza: 'bucuros', t: 'Perfect! Și stinsul luminii e un bine mic: nu risipim curentul, care e al tuturor.', s: { obiecte: SORTAT } },
  { c: 'B', q: { text: 'Folosește a treia întrebare. Iei o bomboană din punga colegului când nu se uită. Ai face-o și la vedere?', var: ['nu, deci e un rău', 'da, e doar o bomboană'], corect: 'nu, deci e un rău', bine: 'Corect! Ce ascundem de ceilalți ne arată că știm că e rău.', rau: 'Dacă n-ai face-o în fața tuturor, înseamnă că e un rău, chiar dacă e doar o bomboană.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'gandeste', t: 'Acum, capcanele: scuzele pe care ni le spunem ca să facem un rău. Prima: Fac toți! Dar un rău nu devine bine pentru că îl fac mai mulți.', s: { obiecte: CAPCANE } },
  { c: 'B', poza: 'gandeste', t: 'A doua: Nu mă vede nimeni! Binele și răul nu depind de cine se uită. Conștiința te vede mereu. A treia: E doar un rău mic! Dar din multe hârtii aruncate se face o grămadă de gunoi.', s: { obiecte: cu(CAPCANE, ['c2', 'c3'], { lumina: true }) } },
  { c: 'B', q: { text: 'Toți colegii aruncă hârtii pe jos în curte. Devine un lucru bun?', var: ['nu, rămâne rău', 'da, dacă fac toți'], corect: 'nu, rămâne rău', bine: 'Corect! Un lucru rău nu devine bun pentru că îl fac mai mulți.', rau: 'Numărul celor care fac ceva nu schimbă răul în bine. Ce e rău rămâne rău.' } },
  { c: 'B', poza: 'gandeste', t: 'A patra: Mi-a făcut și el! Dacă răspunzi la rău cu rău, sunt două rele în loc de unul. Spui calm ce te-a supărat sau ceri ajutorul unui adult.', s: { obiecte: cu(CAPCANE, 'c4', { lumina: true }) } },
  { c: 'B', q: { text: 'Un coleg ți-a stricat desenul intenționat. Ce faci?', var: ['îi spun calm și anunț învățătoarea', 'îi stric și eu desenul', 'îl împing'], corect: 'îi spun calm și anunț învățătoarea', bine: 'Foarte bine! N-ai adăugat încă un rău, iar problema se poate rezolva.', rau: 'Dacă îi strici și tu desenul, sunt două rele în loc de unul. Spui calm ce te-a supărat și anunți învățătoarea.' } },
  { c: 'B', poza: 'arata', t: 'A cincea capcană: să crezi că binele trebuie să fie ceva mare. Un salut, un mulțumesc, un zâmbet sau un ajutor mic sunt și ele fapte bune.', s: { obiecte: MICI } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Înapoi la Andrei și Mara. Mara a spus: Hai să-i spunem vecinului. Și-au pus cele trei întrebări, apoi au sunat amândoi la ușa lui și au recunoscut.', s: { obiecte: GEAM } },
  { c: 'B', poza: 'bucuros', t: 'Vecinul le-a spus: Geamul se repară. Mă bucur că ați fost sinceri. Părinții lui Andrei au plătit geamul, iar Andrei l-a ajutat pe vecin să strângă frunzele din curte.', s: { obiecte: cu(GEAM, 'g3', { lumina: true }) } },
  { c: 'B', q: { text: 'Ce au făcut bine Andrei și Mara?', var: ['au recunoscut și au ajutat la reparat', 'au fugit repede', 'au dat vina pe alți copii'], corect: 'au recunoscut și au ajutat la reparat', bine: 'Corect! Un rău făcut fără voie s-a terminat cu bine.', rau: 'Fuga și vina pusă pe alții ar fi adăugat încă un rău. Ei au recunoscut și au ajutat la reparat.' } },
  { c: 'B', poza: 'arata', t: 'În clasă puteți avea o dilemă a săptămânii: o situație grea, despre care discutați împreună. Iată una.', s: { obiecte: [], creta: DILEMA, cretaY: 90 } },
  { c: 'B', q: { text: 'Colegii nu vor să-l primească în joc pe un copil nou. Ce e bine?', var: ['îl chem și îi explic regulile', 'tac și mă joc mai departe', 'râd de el'], corect: 'îl chem și îi explic regulile', bine: 'Bravo! Ai folosit regula de aur: și ție ți-ar plăcea să te primească.', rau: 'Dacă taci sau râzi, el rămâne singur și trist. Îl chemi în joc și îi explici regulile.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată înainte de test.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Binele este o valoare morală, iar răul este opusul ei.', 'Binele ajută, e drept și nu rănește. Răul rănește, strică, nedreptățește.', 'Le vedem în fapte și în vorbe, față de oameni, animale, natură, lucruri.', 'Intenția: gândul din spatele faptei. Mă gândesc și la urmări.', 'Conștiința: vocea dinăuntru care îmi spune dacă fac bine sau rău.', 'Regula de aur: Ce ție nu-ți place, altuia nu-i face.', 'Răul rămâne rău, chiar dacă îl fac toți. Nu răspund la rău cu rău.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { card: { titlu: '📒 Cuvinte noi', randuri: ['Valoare morală: un lucru bun, după care ne alegem purtarea.', 'Intenție: gândul, scopul din spatele unei fapte.', 'Urmare: ce se întâmplă după o faptă.', 'Conștiință: vocea dinăuntru care ne spune ce e bine și ce e rău.'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Binele este o valoare morală, iar răul este opusul ei. Valorile morale ne arată cum e bine să ne purtăm.',
    'Binele este ceea ce ajută, e drept și nu rănește pe nimeni.',
    'Răul este ceea ce rănește, strică sau nedreptățește pe cineva.',
    'Binele și răul se văd în fapte și în vorbe, față de oameni, animale, natură și lucruri.',
    'Contează intenția (gândul din spatele faptei) și urmările faptei. Ce stric fără voie, recunosc și repar.',
    'Conștiința este vocea dinăuntru care ne spune dacă facem bine sau rău.',
    'Regula de aur: „Ce ție nu-ți place, altuia nu-i face.”',
    'Un rău rămâne rău, chiar dacă îl fac toți sau nu mă vede nimeni. Nu răspund la rău cu rău.',
  ],
  cuvinte: [
    { cuvant: 'valoare morală', sens: 'un lucru bun, prețuit de oameni, după care ne alegem purtarea' },
    { cuvant: 'intenție', sens: 'gândul, scopul din spatele unei fapte' },
    { cuvant: 'urmare', sens: 'ce se întâmplă după o faptă (bucurie sau suferință)' },
    { cuvant: 'conștiință', sens: 'vocea dinăuntru care ne spune dacă facem bine sau rău' },
  ],
  intrebari: [
    { q: 'Ce este binele? Dar răul?', r: 'Binele ajută, e drept și nu rănește. Răul rănește, strică sau nedreptățește.' },
    { q: 'Care sunt cele trei întrebări care te ajută să alegi binele?', r: 'Rănește sau strică ceva? Mi-ar plăcea să mi se facă mie? Aș face-o dacă m-ar vedea toți?' },
    { q: 'Ce faci dacă ai stricat ceva fără să vrei?', r: 'Recunosc, îmi cer scuze și ajut să repar.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Binele ajută și nu rănește. Răul rănește, strică sau nedreptățește.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Binele este ceea ce...', null, 'ajută și nu rănește', ['strică', 'nedreptățește']),
    e('Care faptă este un rău?', null, 'scriu pe banca din parc', ['ud florile', 'ajut un coleg']),
    e('Care faptă este un bine?', null, 'dau apă unui animal însetat', ['rup crengile copacilor', 'mint un prieten']),
    e('Completează: Ce ție nu-ți place...', null, 'altuia nu-i face', ['fă-le altora', 'nu contează'], 'Este regula de aur.'),
    e('Care este opusul binelui?', null, 'răul', ['cinstea', 'respectul'], 'Binele este o valoare morală, iar răul este opusul ei.'),
    // mediu
    e('Vocea dinăuntru care ne spune dacă facem bine se numește...', null, 'conștiință', ['curaj', 'noroc'], 'Conștiința ne spune dacă facem bine sau rău.'),
    e('Gândul din spatele unei fapte se numește...', null, 'intenție', ['conștiință', 'urmare'], 'Intenția arată dacă cineva a vrut binele sau răul.'),
    e('Și vorbele pot face rău?', null, 'da, pot răni', ['nu, doar faptele'], 'Răul se vede în fapte, dar și în vorbe.'),
    e('Toți colegii aruncă hârtii pe jos. E bine?', null, 'nu, rămâne rău', ['da, dacă fac toți'], 'Un lucru rău nu devine bun pentru că îl fac mai mulți.'),
    e('Ce înseamnă „Cine sapă groapa altuia cade singur în ea”?', null, 'răul făcut altuia se întoarce asupra ta', ['e bine să sapi gropi', 'groapa e periculoasă'], 'Proverbul vorbește despre răul pregătit altora.'),
    // de gândire
    e('Ai spart din greșeală un pahar al prietenului. Ce faci?', null, 'recunosc și ajut să repar', ['ascund cioburile', 'spun că a fost altcineva'], 'N-ai vrut răul, dar e bine să recunoști și să repari.'),
    e('Cineva te-a împins în pauză. Ce e mai bine?', null, 'spun calm și anunț un adult', ['îl împing și eu', 'îi stric ghiozdanul'], 'Dacă răspunzi la rău cu rău, sunt două rele în loc de unul.'),
    e('Nimeni nu te vede. Poți lipi guma sub bancă?', null, 'nu, e rău și dacă nu mă vede nimeni', ['da, dacă nu mă vede nimeni'], 'Binele și răul nu depind de cine se uită.'),
    e('Care întrebare te ajută cel mai bine să alegi binele?', null, 'Mi-ar plăcea să mi se facă mie?', ['Cine câștigă mai mult?', 'Mă vede cineva?'], 'Asta e regula de aur.'),
  ];
}
