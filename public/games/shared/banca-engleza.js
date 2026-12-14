/*
 * Banca de limba engleză: un dicționar cu imagini, pe teme și clase.
 * Fiecare rând: engleză = română = emoji (emoji opțional).
 */
(function () {
  'use strict';
  const B = window.JOCURI_BANCA;
  const { pick, sample, ex, gen } = B.u;
  const S = 'engleza';

  // [tema, clasa de la care apare, cuvinte]
  const TEME = [
    ['Colours', 1, 'red=roșu=🔴;blue=albastru=🔵;green=verde=🟢;yellow=galben=🟡;black=negru=⚫;white=alb=⚪;orange=portocaliu=🟠;purple=mov=🟣;brown=maro=🟤;pink=roz=🩷;grey=gri'],
    ['Numbers', 1, 'one=unu=1️⃣;two=doi=2️⃣;three=trei=3️⃣;four=patru=4️⃣;five=cinci=5️⃣;six=șase=6️⃣;seven=șapte=7️⃣;eight=opt=8️⃣;nine=nouă=9️⃣;ten=zece=🔟'],
    ['Animals', 1, 'cat=pisică=🐱;dog=câine=🐶;bird=pasăre=🐦;fish=pește=🐟;cow=vacă=🐄;horse=cal=🐴;pig=porc=🐷;duck=rață=🦆;sheep=oaie=🐑;rabbit=iepure=🐰;mouse=șoarece=🐭;lion=leu=🦁;tiger=tigru=🐯;elephant=elefant=🐘;monkey=maimuță=🐒;bear=urs=🐻;frog=broască=🐸;snake=șarpe=🐍;chicken=găină=🐔;bee=albină=🐝;butterfly=fluture=🦋;giraffe=girafă=🦒;zebra=zebră=🦓;fox=vulpe=🦊;wolf=lup=🐺;owl=bufniță=🦉;penguin=pinguin=🐧;dolphin=delfin=🐬;turtle=broască țestoasă=🐢;spider=păianjen=🕷️'],
    ['Family', 1, 'mother=mamă=👩;father=tată=👨;sister=soră=👧;brother=frate=👦;baby=bebeluș=👶;grandmother=bunică=👵;grandfather=bunic=👴;family=familie=👪;friend=prieten=🧑‍🤝‍🧑'],
    ['Toys', 1, 'ball=minge=⚽;doll=păpușă=🪆;car=mașină=🚗;kite=zmeu=🪁;teddy bear=ursuleț de pluș=🧸;balloon=balon=🎈;train=tren=🚂;robot=robot=🤖;drum=tobă=🥁;puzzle=puzzle=🧩'],
    ['Greetings', 1, 'hello=salut=👋;goodbye=la revedere;thank you=mulțumesc=🙏;please=te rog;yes=da=✅;no=nu=❌;good morning=bună dimineața=🌅;good night=noapte bună=🌙;sorry=îmi pare rău'],
    ['Food', 2, 'apple=măr=🍎;banana=banană=🍌;bread=pâine=🍞;milk=lapte=🥛;water=apă=💧;cheese=brânză=🧀;egg=ou=🥚;cake=tort=🎂;ice cream=înghețată=🍦;carrot=morcov=🥕;tomato=roșie=🍅;grapes=struguri=🍇;strawberry=căpșună=🍓;pizza=pizza=🍕;soup=supă=🍲;juice=suc=🧃;chocolate=ciocolată=🍫;honey=miere=🍯;potato=cartof=🥔;pear=pară=🍐;cherry=cireașă=🍒;lemon=lămâie=🍋;sandwich=sandviș=🥪'],
    ['Body', 2, 'head=cap;eye=ochi=👁️;ear=ureche=👂;nose=nas=👃;mouth=gură=👄;hand=mână=✋;leg=picior=🦵;arm=braț=💪;hair=păr=💇;tooth=dinte=🦷;finger=deget=☝️;face=față'],
    ['Clothes', 2, 'hat=pălărie=👒;shirt=cămașă=👕;dress=rochie=👗;shoes=pantofi=👞;socks=șosete=🧦;coat=palton=🧥;scarf=fular=🧣;gloves=mănuși=🧤;trousers=pantaloni=👖;boots=cizme=👢;cap=șapcă=🧢'],
    ['School', 2, 'book=carte=📘;pen=pix=🖊️;pencil=creion=✏️;ruler=riglă=📏;bag=ghiozdan=🎒;desk=bancă (pupitru);teacher=învățător / profesor=🧑‍🏫;pupil=elev=🧒;classroom=clasă;notebook=caiet=📓;rubber=gumă de șters;scissors=foarfecă=✂️;glue=lipici;board=tablă;school=școală=🏫'],
    ['House', 2, 'house=casă=🏠;door=ușă=🚪;window=fereastră=🪟;bed=pat=🛏️;chair=scaun=🪑;table=masă;kitchen=bucătărie;bathroom=baie=🛁;garden=grădină=🌻;lamp=lampă=💡;clock=ceas=🕰️;sofa=canapea=🛋️'],
    ['Weather', 3, 'sun=soare=☀️;rain=ploaie=🌧️;snow=zăpadă=❄️;wind=vânt=🌬️;cloud=nor=☁️;hot=cald (fierbinte)=🔥;cold=frig=🥶;rainbow=curcubeu=🌈;storm=furtună=⛈️;sunny=însorit'],
    ['Days', 3, 'Monday=luni;Tuesday=marți;Wednesday=miercuri;Thursday=joi;Friday=vineri;Saturday=sâmbătă;Sunday=duminică'],
    ['Months', 3, 'January=ianuarie;February=februarie;March=martie;April=aprilie;May=mai;June=iunie;July=iulie;August=august;September=septembrie;October=octombrie;November=noiembrie;December=decembrie'],
    ['Seasons', 3, 'spring=primăvară=🌷;summer=vară=🏖️;autumn=toamnă=🍂;winter=iarnă=⛄'],
    ['Actions', 3, 'run=a alerga=🏃;jump=a sări=🦘;swim=a înota=🏊;sing=a cânta=🎤;dance=a dansa=💃;read=a citi=📖;write=a scrie=✍️;draw=a desena=🖍️;eat=a mânca=🍽️;drink=a bea=🥤;sleep=a dormi=😴;play=a se juca=🎮;walk=a merge pe jos=🚶;fly=a zbura;climb=a se cățăra=🧗;listen=a asculta;speak=a vorbi=🗣️'],
    ['Numbers 11–100', 3, 'eleven=unsprezece;twelve=doisprezece;thirteen=treisprezece;fifteen=cincisprezece;twenty=douăzeci;thirty=treizeci;forty=patruzeci;fifty=cincizeci;sixty=șaizeci;seventy=șaptezeci;eighty=optzeci;ninety=nouăzeci;one hundred=o sută'],
    ['Feelings', 3, 'happy=fericit=😀;sad=trist=😢;angry=supărat (furios)=😠;tired=obosit=🥱;hungry=flămând;scared=speriat=😨;surprised=surprins=😮;thirsty=însetat'],
    ['Places', 4, 'park=parc=🌳;shop=magazin=🏪;hospital=spital=🏥;library=bibliotecă=📚;zoo=grădină zoologică;beach=plajă;cinema=cinema=🎬;museum=muzeu=🏛️;farm=fermă=🚜;city=oraș=🏙️;village=sat=🏡;forest=pădure=🌲;mountain=munte=⛰️;river=râu=🏞️;sea=mare=🌊;bridge=pod=🌉'],
    ['Jobs', 4, 'doctor=doctor=🧑‍⚕️;farmer=fermier=🧑‍🌾;cook=bucătar=🧑‍🍳;pilot=pilot=🧑‍✈️;firefighter=pompier=🧑‍🚒;police officer=polițist=👮;painter=pictor=🧑‍🎨;singer=cântăreț;driver=șofer;nurse=asistentă medicală;builder=constructor=👷;astronaut=astronaut=🧑‍🚀'],
    ['Transport', 4, 'bus=autobuz=🚌;plane=avion=✈️;ship=vapor=🚢;bike=bicicletă=🚲;taxi=taxi=🚕;tram=tramvai=🚋;helicopter=elicopter=🚁;boat=barcă=⛵;rocket=rachetă=🚀;truck=camion=🚚'],
    ['Adjectives', 4, 'big=mare;small=mic;tall=înalt;short=scund;fast=rapid;slow=încet;old=bătrân (vechi);new=nou;young=tânăr;beautiful=frumos;clean=curat;dirty=murdar;strong=puternic;easy=ușor;difficult=greu;long=lung'],
  ];

  const CUVINTE = TEME.flatMap(([tema, clasa, text]) =>
    text.split(';').map((r) => {
      const [en, ro, emoji] = r.split('=');
      return { en, ro, emoji, tema, clasa };
    }),
  );
  const pentru = (grade) => CUVINTE.filter((c) => c.clasa <= grade);
  const dinTema = (c, grade) => pentru(grade).filter((x) => x.tema === c.tema && x.en !== c.en && x.ro !== c.ro);
  /** Distractori: întâi din aceeași temă, apoi din altele. */
  const altele = (rng, c, grade, camp) => {
    const tema = sample(rng, dinTema(c, grade), 3).map((x) => x[camp]);
    return tema.length >= 3 ? tema : [...tema, ...sample(rng, pentru(grade).filter((x) => x.en !== c.en), 3).map((x) => x[camp])];
  };

  gen('en-ce-este', S, 'Vocabular cu imagini', [1, 2, 3, 4], (rng, grade) => {
    const c = pick(rng, pentru(grade).filter((x) => x.emoji));
    return ex(S, c.tema, 'What is this? (Ce este?)', c.en, altele(rng, c, grade, 'en'), rng, { visual: c.emoji, explicatie: `${c.emoji} = „${c.en}” (${c.ro}).` });
  });
  gen('en-ro-en', S, 'Traduce în engleză', [1, 2, 3, 4], (rng, grade) => {
    const c = pick(rng, pentru(grade));
    return ex(S, c.tema, `Cum se spune în engleză „${c.ro}”?`, c.en, altele(rng, c, grade, 'en'), rng, { visual: c.emoji, explicatie: `„${c.ro}” = „${c.en}”.` });
  });
  gen('en-en-ro', S, 'Ce înseamnă?', [2, 3, 4], (rng, grade) => {
    const c = pick(rng, pentru(grade));
    return ex(S, c.tema, `Ce înseamnă cuvântul englezesc „${c.en}”?`, c.ro, altele(rng, c, grade, 'ro'), rng, { explicatie: `„${c.en}” = „${c.ro}”.` });
  });
  // grupe în care un cuvânt ar putea intra la fel de bine (car: Toys / Transport; orange: Colours / Food; happy: Feelings / Adjectives)
  const VECINE = [['Toys', 'Transport'], ['Colours', 'Food'], ['Adjectives', 'Feelings'], ['Adjectives', 'Weather'], ['Adjectives', 'Colours'], ['Places', 'House'], ['Places', 'School'], ['Jobs', 'School'], ['Numbers', 'Numbers 11–100'], ['Feelings', 'Weather'], ['Family', 'School'], ['Animals', 'Food'], ['Animals', 'Toys']];
  const inrudite = (a, b) => VECINE.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  gen('en-tema', S, 'Teme', [2, 3, 4], (rng, grade) => {
    const teme = [...new Set(pentru(grade).map((c) => c.tema))];
    const t = pick(rng, teme);
    const c = pick(rng, pentru(grade).filter((x) => x.tema === t));
    const alte = sample(rng, pentru(grade).filter((x) => x.tema !== t && !inrudite(t, x.tema)), 3).map((x) => x.en);
    return ex(S, t, `Which word is from the group „${t}”?`, c.en, alte, rng, { explicatie: `„${c.en}” (${c.ro}) este din grupa „${t}”.` });
  });
  // ordinea zilelor și a lunilor
  const ZILE = TEME.find((t) => t[0] === 'Days')[2].split(';').map((r) => r.split('=')[0]);
  const LUNI = TEME.find((t) => t[0] === 'Months')[2].split(';').map((r) => r.split('=')[0]);
  gen('en-urmatorul', S, 'Days and months', [3, 4], (rng) => {
    const [lista, ce] = pick(rng, [[ZILE, 'day'], [LUNI, 'month']]);
    const i = Math.floor(rng() * lista.length);
    const urm = lista[(i + 1) % lista.length];
    return ex(S, 'Days and months', `What ${ce} comes after ${lista[i]}?`, urm, sample(rng, lista.filter((x) => x !== urm && x !== lista[i]), 3), rng, { explicatie: `${lista[i]} → ${urm}.` });
  });

  // ---------- Numerele și socotelile în engleză ----------
  const { range } = B.u;
  const NR = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const ZECI = { 20: 'twenty', 30: 'thirty', 40: 'forty', 50: 'fifty', 60: 'sixty', 70: 'seventy', 80: 'eighty', 90: 'ninety', 100: 'one hundred' };
  const inEngleza = (n) => (n <= 20 ? NR[n] : ZECI[n] || `${ZECI[n - (n % 10)]}-${NR[n % 10]}`);
  const maxNr = (grade) => [10, 20, 100, 100][grade - 1];
  /** Numere ușor de confundat cu n: vecinii, ±10 și perechile „-teen / -ty” (14 / 40). */
  const confundate = (rng, n, max) => {
    const c = [n - 1, n + 1, n - 2, n + 2, n + 10, n - 10];
    if (n >= 13 && n <= 19) c.push((n - 10) * 10);
    if (n >= 30 && n <= 90 && n % 10 === 0) c.push(n / 10 + 10);
    return sample(rng, [...new Set(c)].filter((x) => x >= 0 && x <= max && x !== n), 3);
  };
  gen('en-numar-cuvant', S, 'Numbers', [1, 2, 3, 4], (rng, grade) => {
    const n = range(grade === 1 ? 1 : 0, maxNr(grade), rng);
    return ex(S, 'Numbers', `How do you say ${n} in English?`, inEngleza(n), confundate(rng, n, maxNr(grade)).map(inEngleza), rng, { explicatie: `${n} = „${inEngleza(n)}”.` });
  });
  gen('en-cuvant-numar', S, 'Numbers', [1, 2, 3, 4], (rng, grade) => {
    const n = range(grade === 1 ? 1 : 0, maxNr(grade), rng);
    return ex(S, 'Numbers', `What number is „${inEngleza(n)}”?`, n, confundate(rng, n, maxNr(grade)), rng, { explicatie: `„${inEngleza(n)}” = ${n}.` });
  });
  gen('en-socoteli', S, 'Numbers', [1, 2, 3, 4], (rng, grade) => {
    const max = grade === 1 ? 10 : 20;
    const minus = grade >= 3 && rng() < 0.4;
    let a = range(1, max - 1, rng);
    let b = range(1, max - a, rng);
    if (minus) [a, b] = [a + b, b];
    const r = minus ? a - b : a + b;
    const semn = minus ? 'minus' : 'plus';
    return ex(S, 'Numbers', `${inEngleza(a)} ${semn} ${inEngleza(b)} = ?`, inEngleza(r), confundate(rng, r, max).map(inEngleza), rng, { visual: '🧮', explicatie: `${a} ${minus ? '−' : '+'} ${b} = ${r} („${inEngleza(r)}”).` });
  });
  const NUMARABILE = [['🍎', 'apples'], ['🐱', 'cats'], ['🐶', 'dogs'], ['⭐', 'stars'], ['🎈', 'balloons'], ['🐟', 'fish'], ['🌸', 'flowers'], ['🚗', 'cars'], ['⚽', 'balls'], ['🐦', 'birds'], ['🍌', 'bananas'], ['🐞', 'ladybirds'], ['✏️', 'pencils'], ['🍓', 'strawberries'], ['🐰', 'rabbits'], ['🦆', 'ducks'], ['🍪', 'cookies'], ['🐝', 'bees']];
  gen('en-cate', S, 'Numbers', [1, 2], (rng) => {
    const [em, nume] = pick(rng, NUMARABILE);
    const n = range(2, 8, rng);
    return ex(S, 'Numbers', `How many ${nume}?`, NR[n], confundate(rng, n, 10).map((x) => NR[x]), rng, { visual: em.repeat(n), explicatie: `Sunt ${n}: „${NR[n]} ${nume}”.` });
  });
  // obiecte cu o culoare clară (folosite și la arte vizuale)
  const RO_CULORI = { red: 'roșu', yellow: 'galben', green: 'verde', blue: 'albastru', orange: 'portocaliu', purple: 'mov', brown: 'maro', pink: 'roz', white: 'alb', grey: 'gri', black: 'negru' };
  const COLORATE = ('🍌:yellow 🍋:yellow 🌽:yellow 🐥:yellow 🌻:yellow 🧀:yellow 🍓:red 🍒:red 🍅:red 🚒:red 🌹:red 🦞:red 🥦:green 🥒:green 🐸:green 🍀:green 🌲:green 🥬:green 🦖:green ' +
    '🫐:blue 🐋:blue 💧:blue 🥕:orange 🎃:orange 🍊:orange 🦊:orange 🐅:orange 🍇:purple 🍆:purple 🐻:brown 🍫:brown 🌰:brown 🥔:brown 🐷:pink 🦩:pink 🌸:pink ' +
    '☁️:white ⛄:white 🥛:white 🦢:white 🐘:grey 🐺:grey 🐨:grey 🎱:black 🐈‍⬛:black 🎩:black')
    .split(' ')
    .map((x) => x.split(':'));
  B.date.COLORATE = COLORATE.map(([em, en]) => [em, en, RO_CULORI[en]]);
  gen('en-culoare', S, 'Colours', [1, 2, 3, 4], (rng) => {
    const [em, c] = pick(rng, COLORATE);
    return ex(S, 'Colours', 'What colour is it?', c, Object.keys(RO_CULORI), rng, { visual: em, explicatie: `${em} is ${c} (${RO_CULORI[c]}).` });
  });


  // ---------- Match the words (Unește coloana A cu coloana B) ----------
  B.u.potrivire('pt-en-cuvinte', S, 'Match the words', [1, 2, 3, 4], (grade) => pentru(grade).filter((c) => c.en.toLowerCase() !== c.ro.toLowerCase()).map((c) => [c.en, c.ro]), [], {
    enunt: 'Match! Unește cuvântul englezesc cu traducerea lui.',
    coloane: ['English', 'Română'],
    intrebare: (a) => `Ce înseamnă „${a}”?`,
  });
  B.u.potrivire('pt-en-opuse', S, 'Opposites', [3, 4], [['big', 'small'], ['hot', 'cold'], ['happy', 'sad'], ['fast', 'slow'], ['up', 'down'], ['day', 'night'], ['open', 'closed'], ['old', 'young'], ['good', 'bad'], ['long', 'short'], ['black', 'white'], ['yes', 'no'], ['in', 'out'], ['full', 'empty']], [], {
    enunt: 'Match the opposites! (Unește cuvintele cu înțeles opus.)',
    coloane: ['Word', 'Opposite'],
    intrebare: (a) => `What is the opposite of „${a}”?`,
  });

})();
