/* Formatele noi de întrebări (Ș1, v139), făcute din banca existentă, fără o bancă nouă scrisă de mână:
 *
 *   ✅ Adevărat sau nu?    întrebarea din bancă, cu răspunsul bun sau cu o variantă greșită
 *   🔗 Unește perechile    4 întrebări scurte din aceeași lecție, cu răspunsurile amestecate (verificate: niciun răspuns
 *                          nu se potrivește la două întrebări)
 *   🔢 Ordonează           numere și șiruri cu pas (generate pe clasă); propoziții pe cuvinte (din bancă sau dintr-o listă mică)
 *   🧺 Sortează în coșuri  par / impar, mai mic / mai mare decât N; vocale / consoane; viețuitoare / obiecte; substantiv / verb;
 *                          categoriile pe care le poate scoate sigur din întrebările unei lecții
 *   📏 Dreapta numerelor   cursorul pe dreapta numerelor (matematică I–IV), cu o toleranță
 *   🔤 Scrie răspunsul     când răspunsul e un număr sau un singur cuvânt (fără diacritice și fără litere mari, la verificare)
 *
 * Fiecare exercițiu derivat are și forma „cu variante” (choices, correctIndex), ca să meargă în orice joc (Statuile,
 * Șarpele, Țară, țară), plus datele formatului nou (ex.format, ex.adevarat / ordonare / cosuri / dreapta / scrie).
 * Se încarcă la cerere, când pornește jocul (joc.js); în Node (test/formate-intrebari.test.js) doar partea fără ecran.
 * Expune window.JOCURI_FORMATE.
 */
(function () {
  'use strict';
  const W = typeof window !== 'undefined' ? window : globalThis;

  const TOATE = ['adevarat', 'perechi', 'ordonare', 'cosuri', 'dreapta', 'scrie'];
  /** Formatele care se pot juca și ca o alegere între variante (pentru jocurile în care mecanica e „alege”). */
  const CU_VARIANTE = ['adevarat', 'ordonare', 'cosuri', 'dreapta'];
  const NUME = {
    adevarat: '✅ Adevărat sau nu?',
    perechi: '🔗 Unește perechile',
    ordonare: '🔢 Ordonează',
    cosuri: '🧺 Sortează în coșuri',
    dreapta: '📏 Dreapta numerelor',
    scrie: '🔤 Scrie răspunsul',
  };
  /** Cât de des apare un format nou printre întrebările clasice, la „amestecate”. */
  const PONDERE = 0.4;

  // ---------- unelte ----------
  const alege = (rng, l) => l[Math.floor(rng() * l.length)];
  const amesteca = (rng, l) => {
    const r = [...l];
    for (let i = r.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [r[i], r[j]] = [r[j], r[i]];
    }
    return r;
  };
  const intre = (rng, a, b) => a + Math.floor(rng() * (b - a + 1));
  const fmt = (n) => Number(n).toLocaleString('ro-RO');
  const corectul = (ex) => String(ex.choices[ex.correctIndex]);

  /** Fără diacritice (ă â î ș ț, și formele vechi cu sedilă), pentru comparat. */
  const faraDiacritice = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC');
  /** Răspunsul scris, adus la o formă de comparat: fără diacritice, litere mici, fără ghilimele și punct la final. */
  function normalizeazaRaspuns(s) {
    let t = faraDiacritice(s).toLowerCase().replace(/[„”"«»“'’`]/g, '').replace(/\s+/g, ' ').trim().replace(/[.!?;:,]+$/, '').trim();
    // numerele: „1.000”, „1 000” și „1000” sunt același număr
    if (/^-?\d{1,3}([.\s]\d{3})+$/.test(t)) t = t.replace(/[.\s]/g, '');
    return t;
  }
  /** Răspunsul scris de copil e unul dintre cele bune? */
  // cuvântul fără articolul de la sfârșit e bun și el („urs” pentru „ursul”, „actor” pentru „actorul”)
  const ARTICOLE = ['ul', 'le', 'l', 'a', 'ua'];
  function potrivesteScris(scris, corecte) {
    const s = normalizeazaRaspuns(scris);
    if (!s) return false;
    return [].concat(corecte).some((c) => {
      const r = normalizeazaRaspuns(c);
      return r === s || (/^\p{L}{3,}$/u.test(s) && ARTICOLE.some((a) => r === s + a));
    });
  }

  // ---------- ce întrebări se pot transforma ----------
  // întrebările care au nevoie de variante ca să aibă un singur răspuns („Care număr este par?”, „Care cuvânt e scris corect?”)
  // („Care <ceva>” cere aproape mereu o alegere între variante; „Care este…”, „Care sunt…” nu; la fel „Which…” la limbile străine)
  const DEPINDE_DE_VARIANTE =
    /^care\s+(?!(este|e|sunt|era|erau|a|au|are|se|îți|își|ți)\s)|^ce\s+(cuvânt|cuvinte|variant|propoziți|grup|imagin|scriere|expresie)|dintre|acestea|următoar|de mai jos|de mai sus|ordine alfabetic|intrus|variant|alege|cel mai|cea mai|cei mai|cele mai|corect|greșit|(^|[^\p{L}])nu([^\p{L}]|$)|^(which|quel|quelle|quels|quelles|welche[rsnm]?|cuál|cuáles|quale|quali)\s/iu;
  /** Întrebarea fără emoji și semne la început („👧 Care nume…” → „Care nume…”). */
  const faraInceput = (p) => String(p).replace(/^[^\p{L}\p{N}„"«(]+/u, '').trim();
  // la răspunsul scris: întrebările la care mai multe cuvinte ar fi bune („un exemplu”, „același sens”)
  const MAI_MULTE_BUNE = /sens|sinonim|exemplu|poate|potriv|seamănă|asemăn|rim|descri|cum (este|e|sunt)|ce fel|emoți|simte|opus|choose/i;
  const ADEVARAT_FALS = /^(adevărat|fals|da|nu)$/i;

  /** O întrebare din bancă din care putem face formatele noi (are un singur răspuns bun, fără să vezi variantele). */
  function eligibila(ex) {
    if (!ex || typeof ex.prompt !== 'string' || !Array.isArray(ex.choices) || ex.choices.length < 2) return false;
    if (!(ex.correctIndex >= 0 && ex.correctIndex < ex.choices.length)) return false;
    if (ex.format || ex.potrivire || ex.piese || ex.kind === 'adevarat-fals' || ex.kind === 'potrivire') return false;
    if (ex.choices.some((c) => ADEVARAT_FALS.test(String(c).trim()))) return false;
    const p = ex.prompt.trim();
    if (!p || p.length > 170 || DEPINDE_DE_VARIANTE.test(faraInceput(p))) return false;
    const r = normalizeazaRaspuns(corectul(ex));
    if (!r || (r.length >= 2 && normalizeazaRaspuns(p).includes(r))) return false;
    return true;
  }
  /** Imaginea întrebării, dacă e parte din întrebare (nu doar decorul pus de vizual.js). */
  const vizualReal = (ex) => (ex.visual && !ex.vizualAutomat ? String(ex.visual) : '');

  /** Câmpurile pe care le păstrează exercițiul derivat (materia, lecția, banca), ca să ajungă în rapoarte la locul lor. */
  function baza(ex, format) {
    const o = { subject: ex.subject, topic: ex.topic, format, formatNume: NUME[format] };
    for (const k of ['lectie', 'banca', 'gen', 'prof', 'explicatie']) if (ex[k] != null) o[k] = ex[k];
    return o;
  }

  // ---------- ✅ Adevărat sau nu? ----------
  const GOL = /_{2,}|…|\.{3}|☐|□|▢|⬜|❓/;
  /** Întrebarea cu locul gol completat cu răspunsul propus („3 + 4 = ?” → „3 + 4 = 8”); null dacă nu are loc gol. */
  function completeaza(ex, propus) {
    const pune = (t) => {
      if (typeof t !== 'string' || !t) return null;
      // un spațiu când golul e lipit de un cuvânt („se numește...” → „se numește portofoliu”, nu „se numeșteportofoliu”)
      if (GOL.test(t)) return t.replace(GOL, (m, i) => `${/[\p{L}\p{N}]/u.test(t[i - 1] || '') ? ' ' : ''}${propus}${/[\p{L}\p{N}]/u.test(t[i + m.length] || '') ? ' ' : ''}`);
      // „= ?” și „5, 7, ?, 11”: semnul întrebării singur, între spații sau virgule (nu cel de la sfârșitul unei întrebări)
      if (/(^|[\s(,=])\?(?=[\s),]|$)/.test(t) && !/\p{L}{2,}\s*\?\s*$/u.test(t)) return t.replace(/(^|[\s(,=])\?(?=[\s),]|$)/, `$1${propus}`);
      return null;
    };
    const v = vizualReal(ex);
    if (v && GOL.test(v)) return { visual: pune(v), prompt: null };
    const p = pune(ex.prompt);
    return p ? { visual: v || null, prompt: p } : null;
  }
  // A-07: o purtare urâtă („îl lovesc”, „arunc lucruri”) nu se arată niciodată mare, ca „răspunsul propus”
  const PURTARE_URATA =
    /(^|[^\p{L}])(lov(esc|ești|ește|im|iți|it|ind|ea|ească|ire)|(îl|o|îi|îi|te|vă|ne|se) bat|bătai|împing|imping|mușc|musc|zgâri|scuip|țip|urlu|urlă|înjur|jign|insult|râd de|rad de|fur\b|fură|furăm|rup\b|rupe\b|rupem|îi rup|stric(ă|ăm|i\b|at)|arunc|trânt|mint\b|minți|mințim|bârf|chinu|tachin|amenin|pumn|pălmu|ucid|omor|răn(esc|ește|im|it)|bruta|batjocor|smulg|calc pe|trag de|exclud|alung|pârăsc)/iu;
  // întrebările despre ce faci / cum te porți: o variantă greșită arătată ca propunere ar fi tot o purtare urâtă
  const INTREBARE_DE_PURTARE =
    /^(ce|cum)\s+(faci|facem|faceți|face|fac|poți face|putem face|ar trebui|trebuie|e bine|este bine|spui|spunem|procedezi|procedăm|reacționezi|reacționăm|te porți|ne purtăm|se poartă)|ce faci\??$|ce facem\??$|(\s|^)(îl|o|îi|le|te) (lovești|împingi|mușți)\b/iu;
  const eUrata = (c) => PURTARE_URATA.test(String(c));
  function adevarat(ex, o = {}) {
    if (!eligibila(ex)) return null;
    const rng = o.rng || Math.random;
    const corect = corectul(ex);
    const toateGresite = ex.choices.map(String).filter((c, i) => i !== ex.correctIndex && normalizeazaRaspuns(c) !== normalizeazaRaspuns(corect));
    // la întrebările de purtare (sau când răspunsul bun însuși e o purtare urâtă, ca la „Îl lovești? — nu”) nu facem formatul
    if (toateGresite.some(eUrata) && (INTREBARE_DE_PURTARE.test(faraInceput(ex.prompt)) || eUrata(corect))) return null;
    const gresite = toateGresite.filter((c) => !eUrata(c));
    if (!gresite.length && toateGresite.length) return null;
    const eBun = !gresite.length || rng() < 0.5;
    const propus = eBun ? corect : alege(rng, gresite);
    const umplut = completeaza(ex, propus);
    const v = vizualReal(ex);
    const enunt = umplut ? umplut.prompt || ex.prompt : ex.prompt;
    const vizual = umplut ? umplut.visual : v;
    return {
      ...baza(ex, 'adevarat'),
      adevarat: { enunt, propus, umplut: !!umplut },
      visual: vizual || undefined,
      // forma cu variante (și pentru jocurile care afișează singure întrebarea)
      prompt: umplut ? `Adevărat sau nu? ${enunt}` : `Adevărat sau nu? ${ex.prompt} Răspunsul: ${propus}`,
      choices: ['Adevărat', 'Nu'],
      correctIndex: eBun ? 0 : 1,
      baza: ex,
      // ce se poate citi cu vocea înregistrată: doar textele exacte din bancă și cuvintele butoanelor
      vorbire: [v, ex.prompt, propus, 'Adevărat', 'Nu'].filter(Boolean),
    };
  }

  // ---------- 🔗 Unește perechile ----------
  const lungimeVizibila = (s) => [...String(s)].length;
  /** Întrebarea, scurtă, cum apare în coloana din stânga. */
  const textPereche = (q) => [vizualReal(q), q.prompt.trim()].filter(Boolean).join(' ');
  function scurta(q) {
    if (!eligibila(q)) return false;
    const v = vizualReal(q);
    if (v && lungimeVizibila(v) > 16) return false;
    return lungimeVizibila(textPereche(q)) <= 64 && lungimeVizibila(corectul(q)) <= 30;
  }
  /**
   * Perechile sunt bune doar dacă fiecare răspuns se potrivește la o singură întrebare: întrebări diferite, răspunsuri
   * diferite, iar niciun răspuns nu apare printre variantele altei întrebări (acolo ar putea fi și el „bun”).
   */
  function valideazaPerechi(lista) {
    if (!Array.isArray(lista) || lista.length < 2) return false;
    const N = normalizeazaRaspuns;
    const intrebari = lista.map((q) => N(textPereche(q)));
    const raspunsuri = lista.map((q) => N(corectul(q)));
    if (new Set(intrebari).size !== lista.length || new Set(raspunsuri).size !== lista.length) return false;
    for (let i = 0; i < lista.length; i++)
      for (let j = 0; j < lista.length; j++) {
        if (i === j) continue;
        if (lista[j].choices.some((c) => N(c) === raspunsuri[i])) return false;
        // răspunsul unei întrebări scris chiar în altă întrebare („Câte zile are o săptămână?” / „7 + 0 = ?”)
        if (raspunsuri[i].length >= 2 && intrebari[j].includes(raspunsuri[i])) return false;
      }
    return true;
  }
  function perechi(ex, o = {}) {
    if (!o.alte || !scurta(ex)) return null;
    const rng = o.rng || Math.random;
    const cate = o.cate || 4;
    const lista = [ex];
    for (let t = 0; t < 40 && lista.length < cate; t++) {
      let q;
      try {
        q = o.alte();
      } catch {
        q = null;
      }
      if (!q || !scurta(q) || q.subject !== ex.subject) continue;
      if (ex.topic && q.topic && q.topic !== ex.topic) continue;
      if (ex.banca && q.banca !== ex.banca) continue;
      if (valideazaPerechi([...lista, q])) lista.push(q);
    }
    if (lista.length < cate || !valideazaPerechi(lista)) return null;
    const p = lista.map((q) => [textPereche(q), corectul(q)]);
    const raspunsuri = amesteca(rng, p.map((x) => x[1]));
    return {
      ...baza(ex, 'perechi'),
      potrivire: { enunt: 'Unește fiecare întrebare cu răspunsul ei.', coloane: ['Întrebarea', 'Răspunsul'], perechi: p },
      prompt: `Ce se potrivește cu „${p[0][0]}”?`,
      choices: raspunsuri,
      correctIndex: raspunsuri.indexOf(p[0][1]),
      baza: ex,
      perechiDin: lista,
    };
  }

  // ---------- 🔢 Ordonează ----------
  /** Variantele „cu ordinea gata făcută”, pentru jocurile cu variante: ordinea bună și două amestecate. */
  function varianteOrdine(rng, piese, lipire) {
    const corect = piese.join(lipire);
    const alte = new Set();
    for (let t = 0; t < 40 && alte.size < 2; t++) {
      let p = amesteca(rng, piese);
      if (t < 6 && piese.length > 2) {
        // de cele mai multe ori, două piese vecine schimbate între ele (mai greu de văzut)
        p = [...piese];
        const i = intre(rng, 0, piese.length - 2);
        [p[i], p[i + 1]] = [p[i + 1], p[i]];
      }
      const s = p.join(lipire);
      if (s !== corect) alte.add(s);
    }
    const choices = amesteca(rng, [corect, ...alte]);
    return { choices, correctIndex: choices.indexOf(corect) };
  }
  const MAX_CLASA = { 0: [10, 20], 1: [20, 100], 2: [100, 1000], 3: [1000, 10000], 4: [10000, 1000000] };
  const PAS_CLASA = { 0: [1, 2], 1: [2, 5, 10], 2: [2, 5, 10, 50, 100], 3: [25, 50, 100, 250, 500], 4: [250, 500, 1000, 2500, 5000, 10000] };
  /** Numere de pus în ordine, pe măsura clasei (CP: 0–10 / 0–20; I: până la 100; II: 1000; III–IV: numere mai mari). */
  function ordonareNumere(o = {}) {
    const rng = o.rng || Math.random;
    const g = [0, 1, 2, 3, 4].includes(o.grade) ? o.grade : 2;
    const n = g === 0 ? 4 : g === 1 ? alege(rng, [4, 5]) : 5;
    const max = alege(rng, MAX_CLASA[g]);
    const cresc = g === 0 || rng() < 0.7;
    let numere;
    let fel;
    const r = rng();
    if (r < 0.4) {
      // un șir cu pas: 25, 50, 75… (amestecat; copilul îl pune la loc)
      const pas = alege(rng, PAS_CLASA[g].filter((p) => p * (n - 1) <= max));
      const start = pas * intre(rng, 0, Math.floor(max / pas) - (n - 1));
      numere = Array.from({ length: n }, (_, i) => start + i * pas);
      fel = 'sir';
    } else if (g >= 2 && r < 0.7) {
      // aceleași cifre, alt loc: 347, 374, 437, 473 (valoarea de poziție)
      const cifre = g === 2 ? 3 : g === 3 ? 4 : alege(rng, [4, 5]);
      const set = new Set();
      for (let t = 0; t < 60 && set.size < n; t++) {
        const c = amesteca(rng, [1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, cifre);
        const baza = set.size ? [...String([...set][0])].map(Number) : c;
        const x = Number(amesteca(rng, baza).join(''));
        if (String(x).length === cifre) set.add(x);
      }
      numere = [...set];
      fel = 'cifre';
    } else {
      const set = new Set();
      while (set.size < n) set.add(intre(rng, 0, max));
      numere = [...set];
      fel = 'numere';
    }
    if (numere.length < 3) return ordonareNumere({ ...o, rng });
    numere.sort((a, b) => (cresc ? a - b : b - a));
    const piese = numere.map(fmt);
    const enunt = cresc ? 'Pune numerele în ordine, de la cel mai mic la cel mai mare.' : 'Pune numerele în ordine, de la cel mai mare la cel mai mic.';
    return {
      subject: 'matematica',
      topic: fel === 'sir' ? 'Șiruri de numere' : 'Ordonarea numerelor',
      format: 'ordonare',
      formatNume: NUME.ordonare,
      ordonare: { enunt, piese, lipire: ', ', tip: 'numere', cresc, valori: numere },
      prompt: cresc ? 'Care este ordinea corectă, de la cel mai mic la cel mai mare?' : 'Care este ordinea corectă, de la cel mai mare la cel mai mic?',
      ...varianteOrdine(rng, piese, ' · '),
      vorbire: [enunt],
    };
  }

  // propoziții scurte scrise de noi, pe clase (când banca lecției nu are una)
  const PROPOZITII = {
    0: ['Pisica bea lapte.', 'Câinele latră tare.', 'Eu desenez flori.', 'Bunica face plăcinte.', 'Ploaia udă iarba.', 'Tata citește ziarul.', 'Ana are o minge.', 'Soarele încălzește pământul.'],
    1: ['Copiii se joacă afară.', 'Mihai udă florile dimineața.', 'Iepurașul mănâncă un morcov.', 'Noi mergem la școală.', 'Vântul suflă frunzele galbene.', 'Ioana are un ghiozdan nou.', 'Fluturele zboară peste flori.', 'Bunicul repară bicicleta mea.'],
    2: ['Elevii citesc o poveste frumoasă.', 'Toamna, frunzele cad din copaci.', 'Mama pregătește o supă caldă.', 'Andrei a desenat o casă mare.', 'Păsările își fac cuib în pom.', 'Vineri mergem la bibliotecă.', 'Sora mea învață să înoate.', 'Pe cer au apărut nori negri.'],
    3: ['Elevii clasei noastre au plantat zece copaci.', 'În fiecare dimineață, bunicul hrănește găinile.', 'Albinele adună nectar din florile de tei.', 'Vara aceasta vom merge la munte.', 'Profesoara ne-a citit o poveste nouă.', 'Râul curge liniștit printre dealuri.', 'Seara, familia mea joacă un joc.', 'Copiii au construit un om de zăpadă.'],
    4: ['Cercetașii au urcat pe munte până la cabană.', 'În laborator am observat celulele unei frunze.', 'Biblioteca școlii a primit cărți noi de aventuri.', 'Ploaia de ieri a umplut bălțile din curte.', 'Echipa noastră a pregătit un proiect despre apă.', 'Primăvara, berzele se întorc din țările calde.', 'Bunica mi-a arătat cum se coace pâinea.', 'Elevii au vizitat muzeul satului împreună.'],
  };
  // propoziții mai lungi (Flavian, 29.12: „și propoziții mai complexe”), tot cu literă mare la primul cuvânt și punct la ultimul
  const PROPOZITII_LUNGI = {
    0: ['Mama pune flori în vază.', 'Puiul mic bea apă rece.', 'Eu am o pisică albă.', 'Bunicul taie lemne mici.'],
    1: ['Copiii au făcut un castel din nisip.', 'Pisica doarme pe pernă lângă sobă.', 'Mâine mergem cu bunicii la pădure.', 'Ariciul a găsit trei mere în iarbă.'],
    2: ['Copiii au strâns frunzele galbene din curtea școlii.', 'Bunica mi-a dat un coș plin cu mere roșii.', 'După ploaie, pe cer a apărut un curcubeu.', 'Fratele meu a construit o casă din cuburi.'],
    3: ['În vacanța de vară am învățat să merg pe bicicletă.', 'Bunicul ne-a arătat cum se plantează un pom tânăr.', 'Toamna, păsările călătoare pleacă spre țările calde.', 'Colegii mei au pregătit o serbare pentru părinți.'],
    4: ['Am citit o carte despre animalele care trăiesc în deșert.', 'În excursie am văzut o cascadă înaltă și un lac limpede.', 'Elevii clasei a patra au scris o scrisoare pentru bunici.', 'Seara, ne uităm împreună la stelele de pe cerul senin.'],
  };
  for (const g of Object.keys(PROPOZITII_LUNGI)) PROPOZITII[g].push(...PROPOZITII_LUNGI[g]);
  /**
   * Propoziția se poate ordona fără îndoială: începe cu literă mare (numai primul cuvânt are literă mare, ca acesta să fie
   * indiciul începutului) și se termină cu punct, semnul întrebării sau al exclamării; fără ghilimele și paranteze.
   */
  const propozitieClara = (s) =>
    /^\p{Lu}/u.test(s) && /[.!?]$/.test(s) && !/[„”"«»():;]/.test(s) && s.split(' ').slice(1).every((c) => !/^\p{Lu}/u.test(c));
  const CUVINTE_CLASA = { 0: [3, 5], 1: [3, 7], 2: [4, 9], 3: [4, 10], 4: [4, 12] };
  /** O propoziție întreagă din întrebarea din bancă: „Ei ___ dus la munte.” + „s-au” → „Ei s-au dus la munte.” */
  function propozitieDinBanca(ex, grade) {
    if (!ex || ex.subject !== 'romana' || typeof ex.prompt !== 'string' || !Array.isArray(ex.choices)) return null;
    if (!/_{2,}|…/.test(ex.prompt) || (ex.prompt.match(/_{2,}|…/g) || []).length !== 1) return null;
    const r = corectul(ex).trim();
    if (!/^[\p{L}-]+$/u.test(r)) return null;
    const s = ex.prompt.replace(/_{2,}|…/, r).replace(/\s+/g, ' ').trim();
    if (!propozitieClara(s)) return null;
    const [min, max] = CUVINTE_CLASA[grade] || [4, 8];
    const n = s.split(' ').length;
    return n >= min && n <= max ? s : null;
  }
  /** „Începe cu cuvântul cu literă mare. Termină cu cuvântul cu punct.” (ca să fie mai ușor) */
  function indiciuPropozitie(s) {
    const semn = s.endsWith('?') ? 'semnul întrebării' : s.endsWith('!') ? 'semnul exclamării' : 'punct';
    return `💡 Începe cu cuvântul cu literă mare. Termină cu cuvântul cu ${semn}.`;
  }
  function ordonarePropozitie(o = {}) {
    const rng = o.rng || Math.random;
    const g = [0, 1, 2, 3, 4].includes(o.grade) ? o.grade : 2;
    // propozițiile din cărțile de citit (scripts/propozitii-carti.mjs), cam 6 din 10, dacă s-au încărcat; altfel lista noastră
    const carti = W.JOCURI_PROPOZITII_CARTI?.[g];
    const s = o.propozitie || (carti?.length && rng() < 0.6 ? alege(rng, carti) : alege(rng, PROPOZITII[g]));
    const piese = s.split(' ');
    if (piese.length < 3) return null;
    const enunt = 'Pune cuvintele în ordine, ca să faci propoziția.';
    return {
      subject: 'romana',
      topic: 'Propoziția',
      ...(o.ex ? baza(o.ex, 'ordonare') : { format: 'ordonare', formatNume: NUME.ordonare }),
      ordonare: { enunt, piese, lipire: ' ', tip: 'cuvinte', dinBanca: !!o.propozitie, indiciu: indiciuPropozitie(s) },
      prompt: 'Care este propoziția așezată corect?',
      ...varianteOrdine(rng, piese, ' '),
      vorbire: [enunt],
      ...(o.ex ? { baza: o.ex } : {}),
    };
  }
  /** Întrebările profesorului „Ordonează cuvintele / silabele” (kind propozitie / silabe) devin ordonare cu piese. */
  function ordonareProfesor(ex, o = {}) {
    if (!ex || !Array.isArray(ex.piese) || ex.piese.length < 2) return null;
    const rng = o.rng || Math.random;
    const lipire = typeof ex.lipire === 'string' ? ex.lipire : ' ';
    return {
      ...baza(ex, 'ordonare'),
      ordonare: { enunt: ex.prompt || 'Pune piesele în ordine.', piese: ex.piese.map(String), lipire, tip: lipire ? 'cuvinte' : 'silabe' },
      prompt: ex.prompt || 'Care este ordinea corectă?',
      ...varianteOrdine(rng, ex.piese.map(String), lipire),
      baza: ex,
      vorbire: [ex.prompt].filter(Boolean),
    };
  }
  /** Ordinea pusă de copil (textele, în ordine) e cea bună? Piesele la fel scrise se pot schimba între ele. */
  const verificaOrdine = (asezate, piese) => asezate.length === piese.length && asezate.every((p, i) => p === piese[i]);

  // ---------- 🧺 Sortează în coșuri ----------
  const VIETUITOARE = ['🐱 pisică', '🐶 câine', '🐦 pasăre', '🐟 pește', '🐞 buburuză', '🌻 floarea-soarelui', '🌳 copac', '🐴 cal', '🐝 albină', '🐸 broască', '🌵 cactus', '🦔 arici'];
  const OBIECTE = ['✏️ creion', '🪑 scaun', '⚽ minge', '🚗 mașină', '📖 carte', '☂️ umbrelă', '🔑 cheie', '🎒 ghiozdan', '🧸 ursuleț de pluș', '🥄 lingură', '⏰ ceas', '🪁 zmeu'];
  const SUBSTANTIVE = { 2: ['casă', 'copil', 'floare', 'carte', 'munte', 'pisică', 'prieten', 'masă', 'drum', 'zăpadă', 'creion', 'pădure'], 3: ['bibliotecă', 'învățătoare', 'curaj', 'prietenie', 'oraș', 'râu', 'fereastră', 'vacanță', 'grădină', 'caiet', 'iarnă', 'poveste'] };
  const VERBE = { 2: ['aleargă', 'citește', 'scrie', 'cântă', 'doarme', 'desenează', 'înoată', 'zboară', 'mănâncă', 'râde', 'ascultă', 'aruncă'], 3: ['construiește', 'explică', 'privește', 'călătorește', 'răspunde', 'pictează', 'repară', 'învață', 'ajută', 'culege', 'adună', 'vorbește'] };
  const VOCALE = ['A', 'Ă', 'Â', 'E', 'I', 'Î', 'O', 'U'];
  const CONSOANE = ['B', 'C', 'D', 'F', 'G', 'H', 'J', 'L', 'M', 'N', 'P', 'R', 'S', 'Ș', 'T', 'Ț', 'V', 'Z'];

  /** Coșurile: [numeA, numeB], piese [[text, 0 | 1], …]. Forma cu variante: o singură piesă, „în care coș merge?”. */
  function faCosuri(rng, { subject, topic, cosuri, piese, enunt, ex }) {
    const unice = [];
    const vazute = new Set();
    for (const p of piese) if (!vazute.has(p[0])) (vazute.add(p[0]), unice.push(p));
    if (unice.length < 4 || ![0, 1].every((k) => unice.filter((p) => p[1] === k).length >= 2)) return null;
    const amestecate = amesteca(rng, unice);
    const prima = amestecate[0];
    return {
      subject,
      topic,
      ...(ex ? baza(ex, 'cosuri') : { format: 'cosuri', formatNume: NUME.cosuri }),
      cosuri: { enunt: enunt || 'Pune fiecare piesă în coșul potrivit.', nume: cosuri, piese: amestecate },
      prompt: `În care coș merge „${prima[0]}”?`,
      choices: [...cosuri],
      correctIndex: prima[1],
      vorbire: [enunt].filter(Boolean),
      ...(ex ? { baza: ex } : {}),
    };
  }
  /** Câte două (sau trei) din fiecare coș, ca să nu fie un coș gol. */
  const dinFiecare = (rng, a, b, n) => [...amesteca(rng, a).slice(0, Math.ceil(n / 2)).map((t) => [t, 0]), ...amesteca(rng, b).slice(0, Math.floor(n / 2)).map((t) => [t, 1])];
  function cosuriMate(o = {}) {
    const rng = o.rng || Math.random;
    const g = [0, 1, 2, 3, 4].includes(o.grade) ? o.grade : 2;
    const n = g === 0 ? 4 : 6;
    const max = alege(rng, MAX_CLASA[g]);
    // pregătitoare: doar „mai mic / mai mare decât” (par și impar vin din clasa I)
    if (g === 0 || rng() < 0.45) {
      const N = g === 0 ? alege(rng, max === 10 ? [5] : [5, 10]) : Math.round(max / 2 / (max >= 1000 ? 100 : 10)) * (max >= 1000 ? 100 : 10) || 10;
      const aproape = Math.max(2, Math.round(max / 5));
      const mici = new Set();
      const mari = new Set();
      for (let t = 0; t < 200 && (mici.size < 4 || mari.size < 4); t++) {
        const x = intre(rng, Math.max(0, N - aproape), Math.min(max, N + aproape));
        if (x < N) mici.add(x);
        else if (x > N) mari.add(x);
      }
      return faCosuri(rng, { subject: 'matematica', topic: 'Compararea numerelor', cosuri: [`Mai mic decât ${fmt(N)}`, `Mai mare decât ${fmt(N)}`], piese: dinFiecare(rng, [...mici].map(fmt), [...mari].map(fmt), n), enunt: `Pune fiecare număr în coșul potrivit: mai mic sau mai mare decât ${fmt(N)}?` });
    }
    const pare = new Set();
    const impare = new Set();
    const sus = g === 1 ? alege(rng, [20, 100]) : max;
    for (let t = 0; t < 300 && (pare.size < 4 || impare.size < 4); t++) {
      const x = intre(rng, 0, sus);
      (x % 2 ? impare : pare).add(x);
    }
    return faCosuri(rng, { subject: 'matematica', topic: 'Numere pare și impare', cosuri: ['Numere pare', 'Numere impare'], piese: dinFiecare(rng, [...pare].map(fmt), [...impare].map(fmt), n), enunt: 'Pune fiecare număr în coșul potrivit: par sau impar?' });
  }
  function cosuriVietuitoare(o = {}) {
    const rng = o.rng || Math.random;
    return faCosuri(rng, { subject: o.subject || 'stiinte', topic: 'Viețuitoare și obiecte', cosuri: ['🐾 Viețuitoare', '🧸 Obiecte'], piese: dinFiecare(rng, VIETUITOARE, OBIECTE, o.grade === 0 ? 4 : 6), enunt: 'Ce este viu și ce nu? Pune fiecare imagine în coșul potrivit.' });
  }
  function cosuriRomana(o = {}) {
    const rng = o.rng || Math.random;
    const g = [0, 1, 2, 3, 4].includes(o.grade) ? o.grade : 2;
    if (g <= 1) {
      if (rng() < 0.5) return faCosuri(rng, { subject: 'romana', topic: 'Vocale și consoane', cosuri: ['Vocale', 'Consoane'], piese: dinFiecare(rng, VOCALE, CONSOANE, g === 0 ? 4 : 6), enunt: 'Pune fiecare literă în coșul potrivit: vocală sau consoană?' });
      return cosuriVietuitoare({ ...o, subject: 'romana' });
    }
    const k = g >= 3 && rng() < 0.6 ? 3 : 2;
    return faCosuri(rng, { subject: 'romana', topic: 'Părți de vorbire', cosuri: ['Substantive', 'Verbe'], piese: dinFiecare(rng, SUBSTANTIVE[k], VERBE[k], 6), enunt: 'Pune fiecare cuvânt în coșul potrivit: substantiv sau verb?' });
  }
  const CITAT = /„([^”]{1,24})”/;
  /**
   * Coșuri scoase din întrebările unei lecții, doar când e sigur: întrebarea are un cuvânt între ghilimele și același tipar
   * („Ce parte de vorbire este „…”?”), iar răspunsurile sunt doar 2–3 categorii, fiecare cu cel puțin 3 cuvinte, și niciun
   * cuvânt nu apare în două categorii.
   */
  function cosuriDinBanca(ex, o = {}) {
    if (!o.alte || !eligibila(ex) || !CITAT.test(ex.prompt)) return null;
    const rng = o.rng || Math.random;
    const tipar = (q) => q.prompt.replace(CITAT, '„…”');
    const t0 = tipar(ex);
    const pe = new Map(); // cuvânt → categorie
    const add = (q) => {
      if (!q || !eligibila(q) || tipar(q) !== t0 || q.subject !== ex.subject) return true;
      const w = q.prompt.match(CITAT)[1].trim();
      const c = corectul(q).trim();
      if (pe.has(w) && pe.get(w) !== c) return false;
      pe.set(w, c);
      return true;
    };
    add(ex);
    for (let t = 0; t < 40; t++) {
      let q;
      try {
        q = o.alte();
      } catch {
        q = null;
      }
      if (!add(q)) return null;
    }
    const cat = new Map();
    for (const [w, c] of pe) (cat.get(c) || cat.set(c, []).get(c)).push(w);
    if (cat.size < 2 || cat.size > 3) return null;
    const bune = [...cat.entries()].filter(([, l]) => l.length >= 3);
    if (bune.length < 2) return null;
    const [[a, la], [b, lb]] = amesteca(rng, bune).slice(0, 2);
    const ordonat = [a, b];
    return faCosuri(rng, { subject: ex.subject, topic: ex.topic, cosuri: ordonat, piese: dinFiecare(rng, la, lb, 6), enunt: `Pune fiecare piesă în coșul potrivit: ${a} sau ${b}?`, ex }); // A-13: un enunț ușor de citit
  }

  // ---------- 📏 Dreapta numerelor ----------
  const ZONE = [[0.08, 0.3], [0.4, 0.6], [0.7, 0.92]];
  function dreapta(o = {}) {
    const rng = o.rng || Math.random;
    const g = o.grade;
    if (![1, 2, 3, 4].includes(g)) return null;
    const max = alege(rng, MAX_CLASA[g]);
    const zona = intre(rng, 0, 2);
    const [a, b] = ZONE[zona];
    const rotunjire = max <= 100 ? 1 : max <= 1000 ? 10 : max <= 10000 ? 100 : 10000;
    let tinta = Math.round((max * (a + rng() * (b - a))) / rotunjire) * rotunjire;
    tinta = Math.min(Math.max(tinta, rotunjire), max - rotunjire);
    const toleranta = max * 0.05;
    const choices = ['aproape de 0', 'pe la mijloc', `aproape de ${fmt(max)}`];
    return {
      subject: 'matematica',
      topic: 'Dreapta numerelor',
      format: 'dreapta',
      formatNume: NUME.dreapta,
      dreapta: { min: 0, max, tinta, toleranta, pas: max <= 100 ? 1 : max / 1000, enunt: `Unde este ${fmt(tinta)}?` },
      prompt: `Pe dreapta numerelor de la 0 la ${fmt(max)}, unde este ${fmt(tinta)}?`,
      choices,
      correctIndex: zona,
      vorbire: [`Unde este ${fmt(tinta)}?`],
    };
  }
  /** Copilul a pus cursorul destul de aproape de număr (cel mult 5% din lungimea dreptei)? */
  const inToleranta = (valoare, d) => Number.isFinite(Number(valoare)) && Math.abs(Number(valoare) - d.tinta) <= d.toleranta;

  // ---------- 🔤 Scrie răspunsul ----------
  const NUMAR = /^\d{1,3}(\.\d{3})+$|^\d{1,7}$/;
  function scrie(ex, o = {}) {
    if (!ex || (!eligibila(ex) && !o.acceptate)) return null;
    if (!Array.isArray(ex.choices) || !(ex.correctIndex >= 0)) return null;
    const r = corectul(ex).trim();
    const numar = NUMAR.test(r);
    const cuvant = /^\p{L}{1,14}$/u.test(r);
    if (!numar && !cuvant) return null;
    // pregătitoare și clasa I: doar numere și o literă (scrisul pe tastatură vine mai târziu)
    if (cuvant && o.grade <= 1 && r.length > 1) return null;
    if (cuvant && !o.acceptate && MAI_MULTE_BUNE.test(ex.prompt)) return null;
    return {
      ...baza(ex, 'scrie'),
      scrie: { corecte: [r, ...(o.acceptate || [])], tip: numar ? 'numar' : 'cuvant', lungime: [...r].length },
      visual: ex.visual,
      vizualAutomat: ex.vizualAutomat,
      prompt: ex.prompt,
      choices: ex.choices,
      correctIndex: ex.correctIndex,
      baza: ex,
      vorbire: [vizualReal(ex), ex.prompt].filter(Boolean),
    };
  }

  // ---------- alegerea formatului ----------
  /**
   * Un format nou pentru o întrebare din bancă (sau null: rămâne clasică).
   * o = {grade, rng, permise:[formate], alte(): altă întrebare din aceeași lecție, ultim: formatul de dinainte,
   *      doarLectie: profesorul a ales lecții (atunci doar formate făcute din întrebările lecției), acceptate: [răspunsuri bune la scris]}
   */
  function deriva(ex, o = {}) {
    if (!ex || ex.format) return null;
    const rng = o.rng || Math.random;
    const g = [0, 1, 2, 3, 4].includes(o.grade) ? o.grade : 2;
    const permise = new Set(o.permise || TOATE);
    const fabrici = [];
    const pune = (f, fn) => permise.has(f) && fabrici.push([f, fn]);
    // întrebările profesorului „ordonează” se pot juca chiar ca ordonare
    if (ex.piese) pune('ordonare', () => ordonareProfesor(ex, { rng }));
    pune('adevarat', () => adevarat(ex, { rng }));
    if (o.alte) pune('perechi', () => perechi(ex, { rng, alte: o.alte }));
    pune('scrie', () => scrie(ex, { rng, grade: g, acceptate: o.acceptate }));
    const prop = propozitieDinBanca(ex, g);
    if (prop) pune('ordonare', () => ordonarePropozitie({ rng, grade: g, propozitie: prop, ex }));
    if (o.alte) pune('cosuri', () => cosuriDinBanca(ex, { rng, alte: o.alte }));
    if (!o.doarLectie) {
      if (ex.subject === 'matematica') {
        pune('ordonare', () => ordonareNumere({ rng, grade: g }));
        pune('cosuri', () => cosuriMate({ rng, grade: g }));
        if (g >= 1) pune('dreapta', () => dreapta({ rng, grade: g }));
      } else if (ex.subject === 'romana') {
        if (!prop) pune('ordonare', () => ordonarePropozitie({ rng, grade: g }));
        pune('cosuri', () => cosuriRomana({ rng, grade: g }));
      } else if (ex.subject === 'stiinte') pune('cosuri', () => cosuriVietuitoare({ rng, grade: g }));
    }
    // un format pe rând, ales la întâmplare; același format de două ori la rând doar dacă nu e altul
    const formate = amesteca(rng, [...new Set(fabrici.map((f) => f[0]))]);
    if (o.ultim && formate.length > 1 && formate[0] === o.ultim) formate.push(formate.shift());
    for (const f of formate)
      for (const [nume, fn] of amesteca(rng, fabrici.filter((x) => x[0] === f))) {
        let d = null;
        try {
          d = fn();
        } catch {
          d = null;
        }
        if (d && d.format === nume) return d;
      }
    return null;
  }

  /** Pentru raportul profesorului: ce s-a întrebat și ce era bine, pe scurt. */
  function rezumat(ex) {
    const N = ex.formatNume || NUME[ex.format] || '';
    if (ex.format === 'adevarat') return { prompt: `${N} ${ex.adevarat.umplut ? ex.adevarat.enunt : `${ex.baza?.prompt || ''} Răspunsul: ${ex.adevarat.propus}`}`.trim(), answer: ex.choices[ex.correctIndex] };
    if (ex.format === 'ordonare') return { prompt: `${N}: ${ex.ordonare.enunt}`, answer: ex.ordonare.piese.join(ex.ordonare.lipire === '' ? '' : ex.ordonare.tip === 'numere' ? ', ' : ' ') };
    if (ex.format === 'cosuri') return { prompt: `${N}: ${ex.cosuri.nume.join(' / ')}`, answer: ex.cosuri.nume.map((c, k) => `${c}: ${ex.cosuri.piese.filter((p) => p[1] === k).map((p) => p[0]).join(', ')}`).join('; ') };
    if (ex.format === 'dreapta') return { prompt: `${N}: ${ex.dreapta.enunt} (de la 0 la ${fmt(ex.dreapta.max)})`, answer: fmt(ex.dreapta.tinta) };
    if (ex.format === 'scrie') return { prompt: `${N}: ${ex.prompt}`, answer: ex.scrie.corecte[0] };
    return { prompt: ex.prompt, answer: ex.choices?.[ex.correctIndex] };
  }

  // ====================================================================== pe ecran
  // (doar în browser; motorul jocurilor dă uneltele: U = {el, ton, antet(ex), taste, opresteVocea, explicatie(nod, text)})
  let cuStil = false;
  function stil() {
    if (cuStil || typeof document === 'undefined') return;
    cuStil = true;
    const s = document.createElement('style');
    s.id = 'formate-stil';
    s.textContent = `
.f-eticheta { align-self: center; font-size: clamp(.72rem, 1.7vmin, 1rem); font-weight: 900; color: #5b3fd1; background: #f0ebff; border-radius: 999px; padding: 2px 12px; }
.intrebare.f-adevarat .variante { grid-template-columns: 1fr 1fr; }
.intrebare.f-adevarat .varianta:first-child:not(.corect):not(.gresit) { background: #ecfdf3; box-shadow: 0 4px 0 #9fdcb9; }
.intrebare.f-adevarat .varianta:last-child:not(.corect):not(.gresit) { background: #fff4e5; box-shadow: 0 4px 0 #f3c98b; }
.f-propus { align-self: center; max-width: 100%; font-size: clamp(1.05rem, 3.4vmin, 2.3rem); font-weight: 900; background: #fffbeb; border: 3px dashed #f5b301; border-radius: 16px; padding: 4px 16px; text-align: center; overflow-wrap: anywhere; }
.f-propus small { display: block; font-size: .5em; color: var(--muted); font-weight: 800; }
.f-zona { display: flex; flex-direction: column; gap: clamp(6px, 1.4vmin, 14px); min-height: 0; }
.f-rand, .f-bazin { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(5px, 1.2vmin, 12px); min-height: clamp(48px, 9vmin, 96px); padding: clamp(5px, 1vmin, 10px); border-radius: 16px; }
.f-rand { background: #eef4ff; border: 3px dashed #9dbcf0; align-content: center; }
.f-bazin { align-content: center; }
.f-indiciu { text-align: center; font-size: clamp(14px, 2.2vmin, 20px); opacity: .85; margin: 2px 0 6px; }
.f-piesa { position: relative; touch-action: none; min-width: clamp(44px, 7vmin, 90px); min-height: clamp(44px, 7.5vmin, 84px); border: 0; border-radius: 14px; background: #fff; box-shadow: 0 4px 0 #cfd6e3; font: inherit; font-weight: 900; font-size: clamp(1rem, 3.2vmin, 2.2rem); padding: 4px 12px; color: var(--text); cursor: grab; overflow-wrap: anywhere; }
.f-piesa.f-loc { background: transparent; box-shadow: none; border: 2px dashed #b9c6dc; color: transparent; pointer-events: none; }
.f-piesa.f-trag { z-index: 30; opacity: .92; box-shadow: 0 10px 24px #0f172a44; cursor: grabbing; transition: none; }
.f-piesa.activ { outline: 4px solid var(--albastru); animation: pulseaza-pot 1.2s infinite; }
.f-piesa.bine { background: var(--verde); color: #fff; box-shadow: 0 4px 0 #137a48; }
.f-piesa.rau { background: var(--rosu); color: #fff; box-shadow: 0 4px 0 #a02a2e; }
.f-piesa.scutura, .f-cos.scutura { animation: scutura .4s; }
.f-verifica { align-self: center; border: 0; border-radius: 16px; background: var(--verde); color: #fff; font: inherit; font-weight: 900; font-size: clamp(1rem, 3vmin, 1.9rem); padding: clamp(8px, 1.6vmin, 16px) clamp(18px, 4vmin, 40px); box-shadow: 0 5px 0 #137a48; cursor: pointer; min-height: 48px; }
.f-verifica:disabled { background: #b8c2d3; box-shadow: 0 5px 0 #98a3b8; cursor: default; }
.raspuns-dat .f-verifica, .raspuns-dat .f-tasta { display: none; }
.raspuns-dat .f-piesa, .raspuns-dat .f-cos, .raspuns-dat .f-glisor { pointer-events: none; }
.f-cosuri { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(6px, 1.4vmin, 16px); }
.f-cos { display: flex; flex-direction: column; align-items: center; gap: 6px; min-height: clamp(90px, 18vmin, 220px); border: 4px solid #c8d4ea; border-radius: 20px; background: #f7faff; padding: 6px; font: inherit; cursor: pointer; color: var(--text); }
.f-cos.peste { border-color: var(--albastru); background: #e3efff; }
.f-cos b { font-size: clamp(.95rem, 2.8vmin, 1.8rem); font-weight: 900; }
.f-cos .f-in { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; }
.f-cos .f-in span { background: var(--verde); color: #fff; border-radius: 10px; padding: 2px 8px; font-weight: 800; font-size: clamp(.8rem, 2.2vmin, 1.4rem); }
.f-cos .tasta { font-size: .7rem; color: #9aa3b2; font-weight: 700; }
.f-dreapta { position: relative; padding: 58px 0 clamp(64px, 9vmin, 90px); }
.f-linie { position: relative; margin: 0 clamp(22px, 3.5vmin, 34px); height: 6px; background: #334155; border-radius: 3px; }
.f-linie i { position: absolute; top: -9px; width: 3px; height: 24px; margin-left: -1.5px; background: #334155; border-radius: 2px; }
.f-linie i.mic { top: -5px; height: 16px; width: 2px; background: #64748b; }
.f-linie b { position: absolute; top: 20px; transform: translateX(-50%); font-size: clamp(.9rem, 2.6vmin, 1.6rem); font-weight: 900; white-space: nowrap; }
.f-linie .f-tinta { position: absolute; top: clamp(44px, 6.5vmin, 62px); transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; color: var(--verde); font-weight: 900; font-size: clamp(.9rem, 2.6vmin, 1.6rem); white-space: nowrap; line-height: 1; }
.f-linie .f-tinta::before { content: '▲'; font-size: 1.1em; }
.f-glisor { position: absolute; left: 0; right: 0; top: 6px; margin: 0; width: 100%; height: 52px; background: transparent; -webkit-appearance: none; appearance: none; touch-action: none; cursor: pointer; }
.f-glisor::-webkit-slider-runnable-track { height: 52px; background: transparent; }
.f-glisor::-moz-range-track { height: 52px; background: transparent; }
.f-glisor::-webkit-slider-thumb { -webkit-appearance: none; width: clamp(44px, 7vmin, 68px); height: 52px; border: 0; border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%; background: var(--albastru) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'%3E%3Cpath d='M10 18 3 6h14z' fill='%23fff'/%3E%3C/svg%3E") center / 50% no-repeat; box-shadow: 0 3px 8px #0f172a55; }
.f-glisor::-moz-range-thumb { width: clamp(44px, 7vmin, 68px); height: 50px; border: 0; border-radius: 50% 50% 50% 50% / 30% 30% 70% 70%; background: var(--albastru); box-shadow: 0 3px 8px #0f172a55; }
.f-glisor.neatins::-webkit-slider-thumb { background-color: #94a3b8; }
.f-scrie { display: flex; flex-direction: column; align-items: center; gap: clamp(6px, 1.2vmin, 12px); }
.f-camp { width: min(100%, 14em); text-align: center; font: inherit; font-weight: 900; font-size: clamp(1.4rem, 4.6vmin, 3rem); padding: 4px 10px; border: 4px solid #c8d4ea; border-radius: 16px; background: #fff; color: var(--text); -webkit-user-select: text; user-select: text; }
.f-camp:focus { outline: none; border-color: var(--albastru); }
.f-camp.bine { border-color: var(--verde); background: #ecfdf3; }
.f-camp.rau { border-color: var(--rosu); background: #ffe6e6; }
.f-taste { display: grid; gap: clamp(3px, .8vmin, 8px); }
.f-taste.cifre { grid-template-columns: repeat(6, minmax(0, 1fr)); width: min(100%, 26em); }
.f-taste.litere { grid-template-columns: repeat(11, minmax(0, 1fr)); width: min(100%, 40em); }
.f-tasta { min-height: clamp(40px, 6.4vmin, 72px); border: 0; border-radius: 12px; background: #fff; box-shadow: 0 3px 0 #cfd6e3; font: inherit; font-weight: 900; font-size: clamp(1rem, 2.8vmin, 1.8rem); color: var(--text); cursor: pointer; padding: 0; }
.f-tasta:active { transform: translateY(2px); box-shadow: 0 1px 0 #cfd6e3; }
.f-tasta.sterge { background: #fff4e5; }
.f-tasta.gata { background: var(--verde); color: #fff; box-shadow: 0 3px 0 #137a48; }
.f-solutie { text-align: center; font-weight: 800; color: #137a48; font-size: clamp(.9rem, 2.4vmin, 1.5rem); }
.intrebare.la-kooli .f-zona, .intrebare.la-distanta .f-zona { pointer-events: none; }
html.mare .f-piesa, html.mare .f-cos b, html.mare .f-propus, html.mare .f-camp, html.mare .f-tasta { zoom: 1.15; }
@media (max-width: 520px) { .f-taste.litere { grid-template-columns: repeat(8, minmax(0, 1fr)); } .f-cos { min-height: 80px; } }
@media (prefers-reduced-motion: reduce) { .f-piesa.activ { animation: none; } }
`;
    document.head.append(s);
  }

  /** Tragerea cu degetul sau cu mouse-ul (tabla interactivă): o atingere scurtă e „apăsare”, o mișcare e „tragere”. */
  function trage(piesa, { apasa, lasa, blocat }) {
    piesa.addEventListener('pointerdown', (e) => {
      if (blocat()) return;
      e.preventDefault();
      const x0 = e.clientX;
      const y0 = e.clientY;
      let mutat = false;
      let peste = null;
      try {
        piesa.setPointerCapture(e.pointerId);
      } catch {}
      const tintaLa = (ev) => document.elementsFromPoint(ev.clientX, ev.clientY).find((x) => x !== piesa && !piesa.contains(x) && x.closest?.('[data-tinta]'))?.closest('[data-tinta]') || null;
      const muta = (ev) => {
        const dx = ev.clientX - x0;
        const dy = ev.clientY - y0;
        if (!mutat && Math.hypot(dx, dy) > 12) (mutat = true), piesa.classList.add('f-trag');
        if (!mutat) return;
        piesa.style.transform = `translate(${dx}px, ${dy}px)`;
        const t = tintaLa(ev);
        if (t !== peste) (peste?.classList.remove('peste'), (peste = t), t?.classList.add('peste'));
      };
      const gata = (ev) => {
        piesa.removeEventListener('pointermove', muta);
        piesa.removeEventListener('pointerup', gata);
        piesa.removeEventListener('pointercancel', gata);
        peste?.classList.remove('peste');
        piesa.style.transform = '';
        piesa.classList.remove('f-trag');
        if (blocat()) return;
        if (!mutat) return apasa();
        if (ev.type === 'pointerup') lasa(tintaLa(ev), ev);
      };
      piesa.addEventListener('pointermove', muta);
      piesa.addEventListener('pointerup', gata);
      piesa.addEventListener('pointercancel', gata);
    });
  }

  /** Scheletul comun: antetul întrebării (materia, 🔊, 🚩, eticheta formatului), apoi conținutul. */
  function cadru(ex, U, clasa, ...continut) {
    const nod = U.el('div', { class: `intrebare f-intrebare ${clasa}` }, ...U.antet(ex), ...continut);
    nod.ex = ex;
    return nod;
  }
  /** Încheierea comună: o singură dată, cu soluția arătată, apoi onRaspuns. */
  function incheiere(nod, ex, opts, U, stare) {
    return (corect, solutie) => {
      if (stare.gata) return false;
      stare.gata = true;
      stare.elibereaza?.();
      U.opresteVocea();
      nod.classList.add('raspuns-dat');
      if (!corect && solutie) nod.append(U.el('div', { class: 'f-solutie' }, solutie));
      if (ex.explicatie && !opts.faraExplicatie) U.explicatie(nod, ex.explicatie);
      opts.onRaspuns?.(!!corect, corect ? ex.correctIndex : -1);
      return true;
    };
  }

  // ---- 🔢 ordonează: atingi piesele în ordine (sau le tragi în rând); o atingere pe o piesă din rând o scoate ----
  function randeazaOrdonare(ex, opts, U) {
    const D = ex.ordonare;
    const n = D.piese.length;
    let ordine = amesteca(Math.random, [...Array(n).keys()]);
    for (let t = 0; t < 10 && verificaOrdine(ordine.map((i) => D.piese[i]), D.piese); t++) ordine = amesteca(Math.random, ordine);
    let asezate = [];
    const stare = { gata: false };
    const rand = U.el('div', { class: 'f-rand', 'data-tinta': 'rand', 'aria-label': 'Ordinea ta' });
    const bazin = U.el('div', { class: 'f-bazin', 'data-tinta': 'bazin' });
    const verifica = U.el('button', { class: 'f-verifica', type: 'button', disabled: true, onclick: () => verificaAcum() }, '✔ Verifică');
    const blocat = () => stare.gata || nod.classList.contains('blocat');
    const piesa = (i, inRand) => {
      const b = U.el('button', { class: 'f-piesa', type: 'button', 'data-i': String(i) }, D.piese[i]);
      trage(b, {
        blocat,
        apasa: () => (inRand ? scoate(i) : pune(i)),
        lasa: (t, ev) => {
          if (t === rand) {
            const peste = document.elementsFromPoint(ev.clientX, ev.clientY).find((x) => x !== b && x.classList?.contains('f-piesa') && rand.contains(x) && x.dataset.i != null);
            const unde = peste ? asezate.indexOf(Number(peste.dataset.i)) : asezate.length;
            asezate = asezate.filter((x) => x !== i);
            asezate.splice(unde < 0 ? asezate.length : Math.min(unde, asezate.length), 0, i);
            U.ton(660, 0, 0.06, 'triangle');
            deseneaza();
          } else if (inRand) scoate(i);
        },
      });
      return b;
    };
    function pune(i) {
      if (asezate.includes(i)) return;
      asezate.push(i);
      U.ton(660, 0, 0.06, 'triangle');
      deseneaza();
    }
    function scoate(i) {
      asezate = asezate.filter((x) => x !== i);
      deseneaza();
    }
    function deseneaza() {
      rand.replaceChildren(...asezate.map((i) => piesa(i, true)), ...Array.from({ length: n - asezate.length }, () => U.el('span', { class: 'f-piesa f-loc' }, '·')));
      bazin.replaceChildren(...ordine.filter((i) => !asezate.includes(i)).map((i) => piesa(i, false)));
      verifica.disabled = asezate.length < n;
    }
    const nod = cadru(ex, U, 'f-ordonare', U.el('div', { class: 'enunt mediu' }, D.enunt), ...(D.indiciu ? [U.el('div', { class: 'f-indiciu' }, D.indiciu)] : []), U.el('div', { class: 'f-zona' }, rand, bazin, verifica));
    const inchide = incheiere(nod, ex, opts, U, stare);
    function arata(corect) {
      [...rand.querySelectorAll('.f-piesa[data-i]')].forEach((b, k) => b.classList.add(b.textContent === D.piese[k] ? 'bine' : 'rau'));
      inchide(corect, corect ? null : `Ordinea corectă: ${D.piese.join(D.tip === 'silabe' ? ' - ' : D.tip === 'numere' ? ', ' : ' ')}`);
    }
    function verificaAcum() {
      if (blocat() || asezate.length < n) return;
      const corect = verificaOrdine(asezate.map((i) => D.piese[i]), D.piese);
      corect ? U.ton(880, 0, 0.12, 'triangle') : U.ton(220, 0, 0.12, 'square', 0.06);
      arata(corect);
    }
    const solutie = (bine) => {
      // ordinea bună (sau, pentru Kooli care greșește, două piese schimbate)
      asezate = [...Array(n).keys()];
      if (!bine && n > 1) [asezate[0], asezate[1]] = [asezate[1], asezate[0]];
      deseneaza();
    };
    nod.expira = () => {
      if (stare.gata) return;
      solutie(false);
      arata(false);
    };
    nod.automat = (bine) => {
      if (stare.gata) return;
      solutie(bine);
      arata(!!bine && verificaOrdine(asezate.map((i) => D.piese[i]), D.piese));
    };
    nod.aplica = (d) => nod.automat(!!d?.corect);
    nod.elibereaza = () => {};
    deseneaza();
    return nod;
  }

  // ---- 🧺 sortează: piesa evidențiată merge în coșul atins (sau tragi orice piesă într-un coș) ----
  function randeazaCosuri(ex, opts, U) {
    const D = ex.cosuri;
    const stare = { gata: false };
    const pus = new Set();
    let activ = 0;
    let greseli = 0;
    const bazin = U.el('div', { class: 'f-bazin' });
    const inCos = [U.el('div', { class: 'f-in' }), U.el('div', { class: 'f-in' })];
    const taste = opts.taste || [];
    const cosuri = D.nume.map((nm, k) =>
      U.el('button', { class: 'f-cos', type: 'button', 'data-tinta': `cos${k}`, onclick: () => !blocat() && incearca(activ, k) }, taste[k] ? U.el('span', { class: 'tasta' }, taste[k]) : null, U.el('b', {}, nm), inCos[k]),
    );
    const blocat = () => stare.gata || nod.classList.contains('blocat');
    const butoane = D.piese.map(([t], i) => {
      const b = U.el('button', { class: 'f-piesa', type: 'button' }, t);
      trage(b, {
        blocat,
        apasa: () => ((activ = i), deseneaza()),
        lasa: (tinta) => {
          const k = cosuri.indexOf(tinta);
          if (k >= 0) incearca(i, k);
        },
      });
      return b;
    });
    const folosite = [];
    taste.slice(0, 2).forEach((k, j) => (U.taste.set(k, () => !blocat() && incearca(activ, j)), folosite.push(k)));
    stare.elibereaza = () => folosite.forEach((k) => U.taste.delete(k));
    function deseneaza() {
      if (pus.has(activ)) activ = D.piese.findIndex((_, i) => !pus.has(i));
      bazin.replaceChildren(...butoane.filter((_, i) => !pus.has(i)));
      butoane.forEach((b, i) => b.classList.toggle('activ', i === activ && !stare.gata));
    }
    function aseaza(i) {
      pus.add(i);
      inCos[D.piese[i][1]].append(U.el('span', {}, D.piese[i][0]));
    }
    function incearca(i, k) {
      if (blocat() || i < 0 || pus.has(i)) return;
      if (D.piese[i][1] === k) {
        aseaza(i);
        U.ton(740, 0, 0.09, 'triangle');
      } else {
        greseli++;
        for (const x of [cosuri[k], butoane[i]]) (x.classList.remove('scutura'), void x.offsetWidth, x.classList.add('scutura'));
        U.ton(220, 0, 0.12, 'square', 0.06);
        activ = i;
      }
      deseneaza();
      if (pus.size === D.piese.length) inchide(greseli === 0, greseli ? `Ai avut ${greseli === 1 ? 'o greșeală' : `${greseli} greșeli`}. Uită-te în coșuri!` : null);
    }
    const nod = cadru(ex, U, 'f-sorteaza', U.el('div', { class: 'enunt mediu' }, D.enunt), U.el('div', { class: 'f-zona' }, bazin, U.el('div', { class: 'f-cosuri' }, cosuri)));
    const inchide = incheiere(nod, ex, opts, U, stare);
    const toate = (corect) => {
      if (stare.gata) return;
      D.piese.forEach((_, i) => !pus.has(i) && aseaza(i));
      deseneaza();
      inchide(corect, corect ? null : 'Așa arată coșurile puse corect.');
    };
    nod.expira = () => toate(false);
    nod.automat = (bine) => toate(!!bine);
    nod.aplica = (d) => toate(!!d?.corect);
    nod.elibereaza = () => stare.elibereaza();
    deseneaza();
    return nod;
  }

  // ---- 📏 dreapta numerelor: tragi cursorul (sau atingi dreapta) unde crezi că e numărul, apoi „Gata” ----
  function randeazaDreapta(ex, opts, U) {
    const D = ex.dreapta;
    const stare = { gata: false };
    const procent = (v) => `${((v - D.min) / (D.max - D.min)) * 100}%`;
    const linie = U.el('div', { class: 'f-linie' });
    for (let k = 0; k <= 10; k++) linie.append(U.el('i', { class: k % 5 ? 'mic' : '', style: { left: `${k * 10}%` } }));
    for (const v of [D.min, (D.min + D.max) / 2, D.max]) linie.append(U.el('b', { style: { left: procent(v) } }, fmt(v)));
    const glisor = U.el('input', { class: 'f-glisor neatins', type: 'range', min: String(D.min), max: String(D.max), step: String(D.pas), value: String(D.min), 'aria-label': D.enunt });
    let atins = false;
    const gata = U.el('button', { class: 'f-verifica', type: 'button', disabled: true, onclick: () => confirma() }, '✔ Gata');
    const atinge = () => {
      if (stare.gata) return;
      atins = true;
      glisor.classList.remove('neatins');
      gata.disabled = false;
    };
    // și la capătul din stânga (valoarea nu se schimbă, deci nu vine „input”): o atingere a glisorului e un răspuns
    for (const ev of ['input', 'change', 'pointerup', 'keyup']) glisor.addEventListener(ev, atinge);
    const nod = cadru(ex, U, 'f-dreapta-nr', U.el('div', { class: 'enunt' }, D.enunt), U.el('div', { class: 'f-zona' }, U.el('div', { class: 'f-dreapta' }, linie, glisor), gata));
    const inchide = incheiere(nod, ex, opts, U, stare);
    function arata(v, corect) {
      glisor.value = String(v);
      // eticheta din mijloc se ascunde, ca să se vadă unde era numărul
      linie.querySelectorAll('b').forEach((b) => Math.abs(parseFloat(b.style.left) - parseFloat(procent(D.tinta))) < 12 && (b.style.visibility = 'hidden'));
      linie.append(U.el('span', { class: 'f-tinta', style: { left: procent(D.tinta) } }, fmt(D.tinta)));
      corect ? U.ton(880, 0, 0.12, 'triangle') : U.ton(220, 0, 0.12, 'square', 0.06);
      inchide(corect, corect ? null : `▲ ${fmt(D.tinta)} este aici. Cursorul tău arăta cam ${fmt(Math.round(v / D.pas) * D.pas)}.`);
    }
    function confirma() {
      if (stare.gata || nod.classList.contains('blocat') || !atins) return;
      const v = Number(glisor.value);
      arata(v, inToleranta(v, D));
    }
    nod.expira = () => !stare.gata && arata(Number(glisor.value), false);
    nod.automat = (bine) => {
      if (stare.gata) return;
      const v = bine ? D.tinta : Math.min(D.max, Math.max(D.min, D.tinta + (D.tinta > D.max / 2 ? -1 : 1) * D.max * 0.2));
      arata(v, inToleranta(v, D));
    };
    nod.aplica = (d) => nod.automat(!!d?.corect);
    nod.elibereaza = () => {};
    return nod;
  }

  // ---- 🔤 scrie răspunsul: tastatura de pe ecran (merge și cea adevărată) ----
  const LITERE = 'AĂÂBCDEFGHIÎJKLMNOPQRSȘTȚUVWXYZ'.split('');
  function randeazaScrie(ex, opts, U) {
    const D = ex.scrie;
    const stare = { gata: false };
    const camp = U.el('input', { class: 'f-camp', type: 'text', inputmode: 'none', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', maxlength: String(Math.max(8, D.lungime + 6)), 'aria-label': 'Răspunsul tău', placeholder: D.tip === 'numar' ? '?' : '…' });
    camp.addEventListener('keydown', (e) => e.key === 'Enter' && (e.preventDefault(), verifica()));
    const apasa = (t) => {
      if (stare.gata || nod.classList.contains('blocat')) return;
      if (t === '⌫') camp.value = [...camp.value].slice(0, -1).join('');
      else if ([...camp.value].length < Number(camp.maxLength || 20)) camp.value += t;
    };
    const taste = D.tip === 'numar' ? ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'] : LITERE;
    const tasta = (t, cls = '') => U.el('button', { class: `f-tasta ${cls}`, type: 'button', onpointerdown: (e) => (e.preventDefault(), t === '✔' ? verifica() : apasa(t)) }, t === '✔' ? '✔ Gata' : t);
    const tastatura = U.el(
      'div',
      { class: `f-taste ${D.tip === 'numar' ? 'cifre' : 'litere'}` },
      taste.map((t) => tasta(t)),
      tasta('⌫', 'sterge'),
      U.el('button', { class: 'f-tasta gata', type: 'button', 'aria-label': 'Gata', onpointerdown: (e) => (e.preventDefault(), verifica()) }, '✔'),
    );
    const nod = cadru(ex, U, 'f-scris', ex.visual ? U.el('div', { class: 'vizual' }, ex.visual) : null, U.el('div', { class: `enunt ${ex.prompt.length > 70 ? 'lung' : ex.prompt.length > 40 ? 'mediu' : ''}` }, ex.prompt), U.el('div', { class: 'f-zona f-scrie' }, camp, tastatura));
    const inchide = incheiere(nod, ex, opts, U, stare);
    function arata(corect) {
      camp.readOnly = true;
      camp.classList.add(corect ? 'bine' : 'rau');
      corect ? U.ton(880, 0, 0.12, 'triangle') : U.ton(220, 0, 0.12, 'square', 0.06);
      inchide(corect, corect ? null : `Răspunsul corect: ${D.corecte[0]}`);
    }
    function verifica() {
      if (stare.gata || nod.classList.contains('blocat') || !camp.value.trim()) return;
      arata(potrivesteScris(camp.value, D.corecte));
    }
    nod.expira = () => !stare.gata && arata(false);
    nod.automat = (bine) => {
      if (stare.gata) return;
      const gresit = ex.choices.find((c, i) => i !== ex.correctIndex) || '?';
      camp.value = bine ? D.corecte[0] : String(gresit);
      arata(!!bine);
    };
    nod.aplica = (d) => nod.automat(!!d?.corect);
    nod.elibereaza = () => {};
    nod.focusCamp = () => camp.focus({ preventScroll: true });
    return nod;
  }

  /** Întrebarea în formatul ei nou, pe ecran; null: formatul se joacă cu variante (Adevărat sau nu, perechile). */
  function randeaza(ex, opts, U) {
    stil();
    if (ex.format === 'ordonare') return randeazaOrdonare(ex, opts, U);
    if (ex.format === 'cosuri') return randeazaCosuri(ex, opts, U);
    if (ex.format === 'dreapta') return randeazaDreapta(ex, opts, U);
    if (ex.format === 'scrie') return randeazaScrie(ex, opts, U);
    return null;
  }

  // ---------- „Țară, țară, vrem ostași!” (pachetul compilat, cu variantele lui): formatele care se joacă cu variante ----------
  function pentruTaraTara() {
    const M = W.JOCURI_MATERII;
    if (!M || !M.filtreaza || M.filtreaza.__formate) return;
    let ultim = null;
    const clasic = () => {
      try {
        return W.localStorage?.getItem('jocuri:formate') === 'clasice';
      } catch {
        return false;
      }
    };
    const veche = M.filtreaza;
    M.filtreaza = function (lista, grade, subjects) {
      const gen = veche.call(this, lista, grade, subjects);
      if (clasic()) return gen;
      const doarLectie = (M.config?.().lectii || []).length > 0;
      return gen.map((g) => ({
        ...g,
        grades: g.grades,
        generate(gr, rng) {
          const ex = g.generate(gr, rng);
          if (!ex || rng() >= PONDERE) return ex;
          const d = deriva(ex, { grade: gr, rng, permise: CU_VARIANTE, alte: () => g.generate(gr, rng), ultim, doarLectie });
          if (d) ultim = d.format;
          return d || ex;
        },
      }));
    };
    M.filtreaza.__formate = true;
  }

  W.JOCURI_FORMATE = {
    TOATE,
    CU_VARIANTE,
    NUME,
    PONDERE,
    deriva,
    eligibila,
    adevarat,
    perechi,
    valideazaPerechi,
    ordonareNumere,
    ordonarePropozitie,
    ordonareProfesor,
    propozitieDinBanca,
    propozitieClara,
    verificaOrdine,
    cosuriMate,
    cosuriRomana,
    cosuriVietuitoare,
    cosuriDinBanca,
    dreapta,
    inToleranta,
    scrie,
    normalizeazaRaspuns,
    potrivesteScris,
    rezumat,
    randeaza,
    pentruTaraTara,
    PROPOZITII,
  };
})();
