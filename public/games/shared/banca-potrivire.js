/*
 * Exerciții „Unește coloana A cu coloana B” (termen – definiție, calcul – rezultat…) la toate materiile.
 * Fiecare rând: [clasa de la care apare, termen, definiție]. Alte potriviri, făcute din tabelele
 * existente (sinonime, capitale, ani…), sunt la sfârșitul fișierelor banca-*.js.
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { range, potrivire } = B.u;
  /** Din [clasa, termen, definiție] păstrează rândurile potrivite clasei. */
  const dela = (rows) => (grade) => rows.filter((r) => r[0] <= grade).map((r) => [r[1], r[2]]);
  const def = (id, subject, topic, grades, rows, lectii, opts = {}) => potrivire(id, subject, topic, grades, dela(rows), lectii, { intrebare: (a) => `Ce înseamnă „${a}”?`, ...opts });

  // =================================================================== MATEMATICĂ
  const MT = 'matematica';
  def('pt-mat-termeni', MT, 'Termenii operațiilor', [1, 2, 3, 4], [
    [1, 'suma', 'rezultatul adunării'], [1, 'diferența', 'rezultatul scăderii'], [1, 'termenii', 'numerele care se adună'], [1, 'descăzutul', 'numărul din care se scade'], [1, 'scăzătorul', 'numărul care se scade'],
    [2, 'produsul', 'rezultatul înmulțirii'], [2, 'factorii', 'numerele care se înmulțesc'], [2, 'dublul', 'numărul luat de 2 ori'], [2, 'jumătatea', 'numărul împărțit la 2'],
    [3, 'câtul', 'rezultatul împărțirii'], [3, 'deîmpărțitul', 'numărul care se împarte'], [3, 'împărțitorul', 'numărul la care se împarte'], [3, 'triplul', 'numărul luat de 3 ori'], [3, 'sfertul', 'numărul împărțit la 4'], [3, 'restul', 'ce rămâne după o împărțire care nu se face exact'],
  ], [], { enunt: 'Unește fiecare termen cu ce înseamnă.' });
  def('pt-mat-figuri', MT, 'Figuri și corpuri geometrice', [1, 2, 3, 4], [
    [1, 'triunghiul', 'are 3 laturi și 3 colțuri'], [1, 'pătratul', 'are 4 laturi egale și 4 colțuri drepte'], [1, 'dreptunghiul', 'are 4 colțuri drepte și laturile opuse egale'], [1, 'cercul', 'este rotund, fără laturi și fără colțuri'],
    [1, 'sfera', 'corp rotund ca o minge'], [1, 'cubul', 'corp cu 6 fețe pătrate, ca un zar'], [2, 'cilindrul', 'corp ca o conservă sau ca un creion rotund'], [2, 'conul', 'corp ca o pâlnie sau ca o căciulă de clovn'],
    [2, 'cuboidul (paralelipipedul)', 'corp ca o cutie de pantofi'], [2, 'segmentul', 'bucată de linie dreaptă, între două puncte'], [3, 'perimetrul', 'suma lungimilor tuturor laturilor'], [3, 'unghiul drept', 'unghiul cât un colț de caiet'],
  ], [], { enunt: 'Unește fiecare figură cu descrierea ei.', intrebare: (a) => `Care este descrierea potrivită pentru „${a}”?` });
  def('pt-mat-unitati', MT, 'Unități de măsură', [2, 3, 4], [
    [2, 'metrul', 'măsoară lungimea'], [2, 'kilogramul', 'măsoară masa (cât de greu e ceva)'], [2, 'litrul', 'măsoară cât lichid încape'], [2, 'ora', 'măsoară timpul'], [2, 'leul', 'unitatea banilor noștri'], [3, 'gradul Celsius', 'măsoară temperatura'],
  ], [], { enunt: 'Unește fiecare unitate cu ce măsoară.', coloane: ['Unitatea', 'Ce măsoară'], intrebare: (a) => `Ce măsoară ${a}?` });
  potrivire('pt-mat-transformari', MT, 'Unități de măsură', [2, 3, 4], dela([
    [2, '1 metru', '100 de centimetri'], [2, '1 oră', '60 de minute'], [2, '1 zi', '24 de ore'], [2, '1 săptămână', '7 zile'], [2, '1 an', '12 luni'], [2, '1 leu', '100 de bani'],
    [3, '1 minut', '60 de secunde'], [3, '1 kilogram', '1 000 de grame'], [3, '1 litru', '1 000 de mililitri'], [3, '1 kilometru', '1 000 de metri'], [3, '1 decimetru', '10 centimetri'], [3, '1 centimetru', '10 milimetri'],
    [4, '1 deceniu', '10 ani'], [4, '1 secol', '100 de ani'], [4, '1 mileniu', '1 000 de ani'], [4, '1 tonă', '1 000 de kilograme'],
  ]), [], { enunt: 'Unește mărimile egale.', coloane: ['', 'este egal cu'], intrebare: (a) => `Cât înseamnă ${a}?` });
  /** Calcule potrivite clasei; rezultatele trebuie să fie diferite. */
  const calcul = (grade, rng) => {
    const out = [];
    for (let t = 0; t < 60 && out.length < 12; t++) {
      const tip = grade === 1 ? range(0, 1, rng) : grade === 2 ? range(0, 2, rng) : range(0, 3, rng);
      const max = [20, 100, 1000, 10000][grade - 1];
      let a, b, txt, r;
      if (tip === 0) (a = range(1, max / 2, rng)), (b = range(1, max - a, rng)), (txt = `${a} + ${b}`), (r = a + b);
      else if (tip === 1) (a = range(2, max, rng)), (b = range(1, a - 1, rng)), (txt = `${a} − ${b}`), (r = a - b);
      else if (tip === 2) (a = range(2, grade <= 3 ? 10 : 20, rng)), (b = range(2, 10, rng)), (txt = `${a} × ${b}`), (r = a * b);
      else (b = range(2, 10, rng)), (r = range(2, 10, rng)), (txt = `${b * r} : ${b}`);
      if (!out.some((p) => p[1] === String(r))) out.push([txt, String(r)]);
    }
    return out;
  };
  potrivire('pt-mat-calcule', MT, 'Calcule', [1, 2, 3, 4], calcul, [], { enunt: 'Unește fiecare calcul cu rezultatul lui.', coloane: ['Calcul', 'Rezultat'], intrebare: (a) => `Cât face ${a}?` });
  const UNITATI = ['', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece'];
  const ZECI = ['', '', 'douăzeci', 'treizeci', 'patruzeci', 'cincizeci', 'șaizeci', 'șaptezeci', 'optzeci', 'nouăzeci'];
  const inLitere = (n) => (n < 20 ? UNITATI[n] : ZECI[Math.floor(n / 10)] + (n % 10 ? ` și ${n % 10 === 2 ? 'doi' : UNITATI[n % 10]}` : ''));
  potrivire('pt-mat-litere', MT, 'Numerele', [1, 2], (grade, rng) => Array.from({ length: 12 }, () => range(1, grade === 1 ? 20 : 99, rng)).map((n) => [inLitere(n), String(n)]), [], {
    enunt: 'Unește numărul scris cu litere cu cifrele lui.',
    coloane: ['Cu litere', 'Cu cifre'],
    intrebare: (a) => `Cum se scrie cu cifre „${a}”?`,
  });
  const ROMANE = [[1, 'I'], [2, 'II'], [3, 'III'], [4, 'IV'], [5, 'V'], [6, 'VI'], [7, 'VII'], [8, 'VIII'], [9, 'IX'], [10, 'X'], [11, 'XI'], [12, 'XII'], [14, 'XIV'], [15, 'XV'], [19, 'XIX'], [20, 'XX'], [21, 'XXI'], [24, 'XXIV'], [29, 'XXIX'], [30, 'XXX'], [40, 'XL'], [50, 'L'], [90, 'XC'], [100, 'C']];
  potrivire('pt-mat-romane', MT, 'Cifrele romane', [3, 4], (grade) => ROMANE.filter((x) => grade === 4 || x[0] <= 30).map(([n, r]) => [r, String(n)]), [], {
    enunt: 'Unește numărul scris cu cifre romane cu valoarea lui.',
    coloane: ['Cifre romane', 'Valoarea'],
    intrebare: (a) => `Ce număr este ${a}?`,
  });

  // =================================================================== LIMBA ROMÂNĂ
  const RO = 'romana';
  def('pt-ro-gramatica', RO, 'Cuvinte despre limbă', [1, 2, 3, 4], [
    [1, 'silaba', 'parte din cuvânt rostită dintr-o singură deschidere a gurii'], [1, 'alfabetul', 'toate literele, în ordinea lor'], [1, 'vocalele', 'sunetele a, e, i, o, u, ă, î (â)'], [1, 'consoanele', 'sunetele care nu pot forma singure o silabă'], [1, 'propoziția', 'grup de cuvinte care spune o idee'],
    [2, 'sinonimele', 'cuvinte cu înțeles asemănător'], [2, 'antonimele', 'cuvinte cu înțeles opus'], [2, 'substantivul', 'denumește ființe, lucruri sau fenomene'], [2, 'verbul', 'arată ce face cineva (acțiunea)'],
    [3, 'adjectivul', 'arată cum este cineva sau ceva (însușirea)'], [3, 'omonimele', 'cuvinte care se scriu la fel, dar au înțelesuri diferite'], [4, 'pronumele', 'ține locul unui substantiv'], [4, 'numeralul', 'arată numărul sau ordinea'],
  ], ['2-romana-sinonime', '2-romana-antonime']);
  def('pt-ro-literatura', RO, 'Textul', [2, 3, 4], [
    [2, 'titlul', 'numele textului'], [2, 'autorul', 'cel care a scris textul'], [2, 'personajul', 'cel care ia parte la întâmplări'], [2, 'versul', 'un rând dintr-o poezie'], [2, 'strofa', 'un grup de versuri dintr-o poezie'],
    [2, 'alineatul', 'rândul nou, început puțin mai la dreapta'], [2, 'dialogul', 'convorbirea dintre personaje'], [2, 'ghicitoarea', 'text scurt în care trebuie să descoperi ceva ascuns'],
    [3, 'rima', 'potrivirea sunetelor de la sfârșitul versurilor'], [3, 'basmul', 'poveste cu personaje fantastice, în care binele învinge'], [3, 'proverbul', 'vorbă înțeleaptă și scurtă, din popor'],
    [3, 'introducerea', 'partea de început a unei compuneri'], [3, 'cuprinsul', 'partea din mijloc, cu întâmplările'], [3, 'încheierea', 'partea de final a unei compuneri'], [4, 'fabula', 'scurtă poveste, adesea cu animale, care ne învață ceva'], [4, 'naratorul', 'cel care povestește întâmplările'],
  ], []);
  potrivire('pt-ro-punctuatie', RO, 'Semnele de punctuație', [1, 2, 3, 4], dela([
    [1, '.  (punctul)', 'la sfârșitul unei propoziții care comunică ceva'], [1, '?  (semnul întrebării)', 'după o întrebare'], [1, '!  (semnul exclamării)', 'după o emoție puternică sau un îndemn'],
    [2, ',  (virgula)', 'între cuvintele dintr-o enumerare'], [2, '—  (linia de dialog)', 'la începutul vorbelor unui personaj'], [2, ':  (două puncte)', 'înainte de vorbele unui personaj sau de o enumerare'], [2, '-  (cratima)', 'leagă cuvinte rostite împreună, ca în „s-a” sau „într-o”'],
    [3, '„ ”  (ghilimelele)', 'încadrează un titlu sau cuvintele spuse de cineva'],
  ]), [], { enunt: 'Unește fiecare semn cu locul unde îl folosim.', coloane: ['Semnul', 'Când îl folosim'], intrebare: (a) => `Când folosim ${a}?` });

  // =================================================================== ȘTIINȚE
  const ST = 'stiinte';
  def('pt-st-plante', ST, 'Părțile plantei', [1, 2, 3, 4], [
    [1, 'rădăcina', 'ține planta în pământ și ia apa'], [1, 'tulpina', 'susține planta și duce apa spre frunze'], [1, 'frunza', 'face hrana plantei, cu ajutorul luminii'], [1, 'floarea', 'din ea se formează fructul'], [1, 'fructul', 'păstrează semințele'], [1, 'sămânța', 'din ea crește o plantă nouă'],
  ], ['1-explorare-plantele-1', '2-explorare-plante-2', '3-stiinte-ciclul-plantelor'], { enunt: 'Unește fiecare parte a plantei cu rolul ei.', coloane: ['Partea', 'Rolul'], intrebare: (a) => `Ce rol are ${a}?` });
  def('pt-st-hrana', ST, 'Hrana animalelor', [2, 3, 4], [
    [2, 'erbivorele', 'animalele care mănâncă plante'], [2, 'carnivorele', 'animalele care mănâncă alte animale'], [2, 'omnivorele', 'animalele care mănâncă și plante, și animale'], [4, 'producătorii', 'plantele, care își fac singure hrana'], [4, 'lanțul trofic', 'șirul „cine pe cine mănâncă”'],
  ], ['2-explorare-animale-2', '4-stiinte-lanturi-trofice']);
  potrivire('pt-st-simturi', ST, 'Simțurile', [1, 2], [['ochii', 'văzul'], ['urechile', 'auzul'], ['nasul', 'mirosul'], ['limba', 'gustul'], ['pielea', 'pipăitul']], ['1-explorare-corpul-1'], {
    enunt: 'Unește fiecare organ cu simțul lui.',
    coloane: ['Organul', 'Simțul'],
    intrebare: (a) => `Pentru ce simț folosim ${a}?`,
  });
  def('pt-st-organe', ST, 'Corpul omenesc', [3, 4], [
    [3, 'inima', 'pompează sângele prin tot corpul'], [3, 'plămânii', 'ne ajută să respirăm'], [3, 'stomacul', 'digeră hrana'], [3, 'creierul', 'conduce tot corpul și ne ajută să gândim'], [3, 'scheletul', 'susține corpul; e format din oase'],
    [3, 'mușchii', 'ne ajută să ne mișcăm'], [4, 'rinichii', 'curăță sângele'], [3, 'pielea', 'acoperă și apără corpul'], [4, 'intestinele', 'preiau din hrană ce e bun pentru corp'],
  ], ['3-stiinte-organe-3', '3-stiinte-schelet-muschi', '4-stiinte-sisteme-4'], { enunt: 'Unește fiecare organ cu rolul lui.', coloane: ['Organul', 'Rolul'], intrebare: (a) => `Ce rol are ${a}?` });
  def('pt-st-apa', ST, 'Stările apei', [2, 3, 4], [
    [2, 'topirea', 'gheața se transformă în apă'], [2, 'înghețarea', 'apa se transformă în gheață'], [2, 'evaporarea', 'apa se transformă în vapori'], [3, 'condensarea', 'vaporii se transformă în picături de apă'], [3, 'fierberea', 'apa face bule și se transformă repede în vapori'],
  ], ['2-explorare-apa-2', '4-stiinte-transformari']);
  def('pt-st-cer', ST, 'Soarele, Pământul și Luna', [1, 2, 3, 4], [
    [1, 'Soarele', 'steaua care ne dă lumină și căldură'], [1, 'Pământul', 'planeta pe care trăim'], [1, 'Luna', 'se învârte în jurul Pământului și o vedem noaptea'], [1, 'ziua', 'când partea noastră de Pământ e luminată de Soare'], [1, 'noaptea', 'când partea noastră de Pământ nu e luminată de Soare'],
    [3, 'Sistemul Solar', 'Soarele împreună cu planetele care se rotesc în jurul lui'], [3, 'anul', 'timpul în care Pământul face un ocol complet în jurul Soarelui'],
  ], ['1-explorare-soarele-pamantul', '3-stiinte-pamantul-3']);
  def('pt-st-instrumente', ST, 'Instrumente de măsură', [2, 3, 4], [
    [2, 'termometrul', 'măsoară temperatura'], [2, 'rigla', 'măsoară lungimea'], [2, 'cântarul', 'măsoară masa'], [2, 'ceasul', 'măsoară timpul'], [2, 'lupa', 'arată mai mari lucrurile mici'], [3, 'magnetul', 'atrage obiectele din fier'], [3, 'busola', 'arată unde este nordul'],
  ], ['2-explorare-magnet-lumina', '3-stiinte-forte-miscare'], { enunt: 'Unește fiecare instrument cu folosul lui.', coloane: ['Instrumentul', 'La ce folosește'], intrebare: (a) => `La ce folosește ${a}?` });

  // =================================================================== ISTORIE
  def('pt-is-termeni', 'istorie', 'Cuvinte din istorie', [3, 4], [
    [3, 'izvoarele istorice', 'urmele care ne ajută să cunoaștem trecutul'], [3, 'arheologul', 'cercetează urmele vechi găsite în pământ'], [3, 'muzeul', 'locul unde se păstrează obiecte vechi'], [3, 'deceniul', '10 ani'], [3, 'secolul', '100 de ani'], [3, 'mileniul', '1 000 de ani'],
    [3, 'arborele genealogic', 'desenul cu rudele unei familii, pe generații'], [3, 'axa timpului', 'linia pe care așezăm întâmplările în ordine'], [4, 'cronica', 'scriere veche despre întâmplările vremii'],
    [4, 'voievodul', 'conducătorul unei țări românești în Evul Mediu'], [4, 'cetatea', 'loc întărit cu ziduri, pentru apărare'], [4, 'legenda', 'povestire despre începuturi, în care adevărul se amestecă cu imaginația'],
  ], ['4-istorie-izvoare-timp', '4-istorie-familia-comunitatea', '4-istorie-voievozi']);

  // =================================================================== GEOGRAFIE
  def('pt-ge-termeni', 'geografie', 'Cuvinte din geografie', [3, 4], [
    [3, 'muntele', 'formă de relief foarte înaltă, cu vârfuri'], [3, 'dealul', 'formă de relief mai joasă decât muntele, cu pante line'], [3, 'câmpia', 'formă de relief joasă și netedă'], [3, 'podișul', 'formă de relief înaltă, dar netedă pe deasupra'],
    [3, 'valea', 'loc mai jos, pe unde curge de obicei un râu'], [3, 'izvorul', 'locul de unde pornește un râu'], [3, 'lacul', 'apă care stă într-o adâncitură a terenului'], [3, 'harta', 'desenul micșorat al unui loc, văzut de sus'],
    [3, 'busola', 'instrumentul care arată nordul'], [3, 'orizontul', 'linia unde cerul pare că se unește cu pământul'], [4, 'afluentul', 'râul care se varsă în alt râu'], [4, 'fluviul', 'râu mare care se varsă în mare'],
    [4, 'delta', 'locul unde un fluviu se desparte în brațe înainte să se verse în mare'], [4, 'legenda hărții', 'explică semnele și culorile de pe hartă'],
  ], ['4-geografie-orientare', '4-geografie-harta', '4-geografie-relief-romania', '4-geografie-ape-romania']);

  // =================================================================== EDUCAȚIE CIVICĂ
  def('pt-ci-termeni', 'civica', 'Cuvinte despre noi și ceilalți', [3, 4], [
    [3, 'cinstea', 'să spui adevărul și să nu iei ce nu e al tău'], [3, 'curajul', 'să faci ce e corect chiar dacă ți-e teamă'], [3, 'generozitatea', 'să dăruiești din ce ai'], [3, 'responsabilitatea', 'să-ți îndeplinești datoriile'],
    [3, 'toleranța', 'să-i accepți pe cei diferiți de tine'], [3, 'politețea', 'să vorbești frumos și să-i respecți pe ceilalți'], [3, 'hărnicia', 'să muncești cu drag și cu spor'], [3, 'punctualitatea', 'să ajungi la timp'],
    [4, 'dreptul', 'ceea ce ți se cuvine'], [4, 'îndatorirea', 'ceea ce trebuie să faci tu'], [4, 'cetățeanul', 'persoana care aparține unui stat'], [4, 'comunitatea', 'oamenii care trăiesc în același loc'], [4, 'regula', 'înțelegere despre cum ne purtăm'],
  ], ['3-civica-persoana', '3-civica-relatii', '4-civica-drepturi', '4-civica-grupuri']);

  // =================================================================== MUZICĂ ȘI ARTE
  def('pt-mu-termeni', 'muzica', 'Cuvinte din muzică', [1, 2, 3, 4], [
    [1, 'corul', 'grup de oameni care cântă împreună'], [1, 'orchestra', 'grup de muzicieni care cântă la instrumente'], [1, 'dirijorul', 'conduce corul sau orchestra'], [1, 'solistul', 'cântă singur'], [1, 'refrenul', 'partea din cântec care se repetă'],
    [2, 'melodia', 'șirul de sunete care formează cântecul'], [2, 'ritmul', 'felul în care se urmează sunetele lungi și scurte'], [2, 'pauza', 'momentul de liniște din muzică'], [3, 'portativul', 'cele 5 linii pe care se scriu notele'], [3, 'tempoul', 'viteza cu care se cântă'],
  ], []);
  potrivire('pt-mu-durate', 'muzica', 'Durata notelor', [3, 4], [['nota întreagă', '4 timpi'], ['doimea', '2 timpi'], ['pătrimea', '1 timp'], ['optimea', 'o jumătate de timp']], [], {
    enunt: 'Unește fiecare notă cu durata ei.',
    coloane: ['Nota', 'Durata'],
    intrebare: (a) => `Cât durează ${a}?`,
  });
  def('pt-ar-termeni', 'arte', 'Cuvinte din arte', [1, 2, 3, 4], [
    [1, 'punctul', 'cel mai mic semn lăsat de creion pe hârtie'], [1, 'linia', 'urma lăsată de un punct care se mișcă'], [1, 'colajul', 'imagine făcută din bucăți lipite'], [1, 'modelajul', 'obiecte făcute din plastilină sau lut'],
    [2, 'pata', 'suprafață colorată, cu margini libere'], [2, 'paleta', 'placa pe care amestecăm culorile'], [2, 'acuarela', 'vopsea care se subțiază cu apă'], [2, 'culorile primare', 'roșu, galben și albastru'], [2, 'culorile secundare', 'portocaliu, verde și violet'],
    [3, 'șevaletul', 'suportul pe care stă tabloul când pictăm'], [3, 'portretul', 'pictura care arată chipul unei persoane'], [3, 'peisajul', 'pictura care arată natura'],
  ], []);
})();
