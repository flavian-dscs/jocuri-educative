/*
 * Mai multe exerciții la limbile străine (engleză, franceză, germană, spaniolă, italiană), ca să nu se repete întrebările.
 * Fiecare listă de cuvinte dă cinci feluri de întrebări (ce înseamnă, cum se spune, imagine, scriere, literă lipsă).
 * Format: „cuvânt=traducere=emoji;…”. Exerciții originale.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const S = L.sablon;
  const { pick, range, shuffle } = L.util;
  const E = 'engleza';
  const en = (id, text) => L.extinde(id, ...S.vocab(text, E));

  // ============================================================ ENGLEZĂ
  en('1-engleza-salutul', 'hello=salut=👋;hi=bună=🙋;goodbye=la revedere=👋;bye=pa;good morning=bună dimineața=🌅;good afternoon=bună ziua=🌞;good evening=bună seara=🌆;good night=noapte bună=🌙;thank you=mulțumesc=🙏;thanks=mersi;please=te rog;sorry=îmi pare rău=😔;yes=da=✅;no=nu=❌;my name is…=numele meu este…;what’s your name?=cum te numești?;how are you?=ce mai faci?;I’m fine=sunt bine=🙂;nice to meet you=încântat de cunoștință=🤝;see you later=ne vedem mai târziu;see you tomorrow=ne vedem mâine;welcome=bine ai venit=🤗;excuse me=scuzați-mă;how old are you?=câți ani ai?;I am seven=am șapte ani;where are you from?=de unde ești?;I’m from Romania=sunt din România=🇷🇴;you’re welcome=cu plăcere;happy birthday=la mulți ani=🎂;boy=băiat=👦;girl=fată=👧;friend=prieten=🧑‍🤝‍🧑;name=nume=📛;teacher=învățătoare=🧑‍🏫;goodbye, teacher=la revedere, doamna învățătoare;good luck=baftă=🍀;well done=bravo=👏;stand up=ridică-te;sit down=stai jos=🪑;listen=ascultă=👂;look=privește=👀');
  L.extinde('1-engleza-salutul', [
    ['Răspunde: „How are you?”', 'I’m fine, thank you.', 'My name is Ana.|I’m seven.|Goodbye!', '🙂'],
    ['Răspunde: „What’s your name?”', 'My name is Mihai.', 'I’m fine.|I’m seven.|Thank you.', '📛'],
    ['Răspunde: „How old are you?”', 'I’m eight.', 'I’m fine.|My name is Ioana.|Good night!', '🎂'],
    ['Ce spui dimineața când intri în clasă?', 'Good morning!', 'Good night!|Goodbye!|Happy birthday!', '🌅'],
    ['Ce spui când pleci acasă?', 'Goodbye!', 'Hello!|Good morning!|Please!', '🏠'],
    ['Ce spui înainte de culcare?', 'Good night!', 'Good morning!|Hello!|Thank you!', '🛏️'],
    ['Cineva îți dă un cadou. Ce spui?', 'Thank you!', 'Sorry!|Goodbye!|Good night!', '🎁'],
    ['Ai călcat pe cineva pe picior din greșeală. Ce spui?', 'Sorry!', 'Thank you!|Hello!|Well done!', '😔'],
    ['Cineva îți spune „Thank you!”. Ce răspunzi?', 'You’re welcome!', 'Good night!|How are you?|Sorry!', '😊'],
    ['Cum îți prezinți prietenul? „This is … friend, Dan.”', 'my', 'I|you|me', '🧑‍🤝‍🧑'],
    ['Completează: „Nice to … you!”', 'meet', 'see|eat|sit', '🤝'],
    ['Completează: „I … from Romania.”', 'am', 'is|are|be', '🇷🇴'],
  ]);
  en('1-engleza-culorile', 'red=roșu=🔴;blue=albastru=🔵;green=verde=🟢;yellow=galben=🟡;black=negru=⚫;white=alb=⚪;orange=portocaliu=🟠;purple=mov=🟣;brown=maro=🟤;pink=roz=🩷;grey=gri=🐘;gold=auriu=🥇;silver=argintiu=🥈;colour=culoare=🎨;rainbow=curcubeu=🌈;light blue=bleu (albastru deschis)=🩵;dark=închis;light=deschis');
  L.extinde('1-engleza-culorile', ...S.perechi('the banana=yellow=🍌;the grass=green=🌿;the sky=blue=🌤️;the snow=white=❄️;the tomato=red=🍅;the orange=orange=🍊;the chocolate=brown=🍫;the pig=pink=🐷;the night=black=🌃;the elephant=grey=🐘;the lemon=yellow=🍋;the frog=green=🐸;the strawberry=red=🍓;the sea=blue=🌊;the milk=white=🥛;the carrot=orange=🥕;the bear=brown=🐻;the crow=black=🐦‍⬛;the grapes=purple=🍇;the flamingo=pink=🦩;the sun=yellow=☀️;the leaf=green=🍃;the cherry=red=🍒;the cloud=white=☁️;the pumpkin=orange=🎃', (a) => `What colour is ${a}?`, null));
  L.extinde('1-engleza-culorile', [
    ['red + yellow = ?', 'orange', 'green|purple|pink', '🎨', 'Roșu + galben = portocaliu.'],
    ['blue + yellow = ?', 'green', 'orange|brown|grey', '🎨', 'Albastru + galben = verde.'],
    ['red + blue = ?', 'purple', 'green|orange|yellow', '🎨', 'Roșu + albastru = mov.'],
    ['red + white = ?', 'pink', 'grey|green|brown', '🎨', 'Roșu + alb = roz.'],
    ['black + white = ?', 'grey', 'pink|orange|blue', '🎨', 'Negru + alb = gri.'],
    ['Câte culori are curcubeul? (How many colours?)', 'seven', 'five|three|ten', '🌈'],
  ]);

  const NR = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
  const RO = ['zero', 'unu', 'doi', 'trei', 'patru', 'cinci', 'șase', 'șapte', 'opt', 'nouă', 'zece', 'unsprezece', 'doisprezece', 'treisprezece', 'paisprezece', 'cincisprezece', 'șaisprezece', 'șaptesprezece', 'optsprezece', 'nouăsprezece', 'douăzeci'];
  const OBIECTE = [['🍎', 'apples'], ['⭐', 'stars'], ['🐱', 'cats'], ['🎈', 'balloons'], ['🐟', 'fish'], ['🚗', 'cars'], ['🌷', 'flowers'], ['🐶', 'dogs'], ['⚽', 'balls'], ['🦆', 'ducks']];
  const vecini = (n, min, max) => [n - 1, n + 1, n + 2, n - 2, n + 3].filter((x) => x >= min && x <= max && x !== n);
  function numere(min, max) {
    return (rng, recap, u) => {
      const n = range(min, max, rng);
      const alte = shuffle(rng, vecini(n, Math.max(0, min - 1), 20)).slice(0, 3);
      const f = Math.floor(rng() * 6);
      if (f === 0) return u.exercitiu(E, '', `Cum se scrie în engleză numărul ${n}?`, NR[n], alte.map((x) => NR[x]), rng);
      if (f === 1) return u.exercitiu(E, '', `Ce număr este „${NR[n]}”?`, String(n), alte.map(String), rng);
      if (f === 2) return u.exercitiu(E, '', `„${NR[n]}” înseamnă…`, RO[n], alte.map((x) => RO[x]), rng);
      if (f === 3 && n <= 12) {
        const [e, w] = OBIECTE[n % OBIECTE.length];
        return u.exercitiu(E, '', `How many ${w}? (Câte sunt?)`, NR[n], alte.map((x) => NR[x]), rng, { visual: e.repeat(n) });
      }
      if (f === 4 && n > min) {
        const a = range(Math.max(0, min - 10), n - 1, rng);
        return u.exercitiu(E, '', `${NR[a]} + ${NR[n - a]} = ?`, NR[n], alte.map((x) => NR[x]), rng, { explicatie: `${a} + ${n - a} = ${n}` });
      }
      const dupa = rng() < 0.5;
      if (dupa && n > 0) return u.exercitiu(E, '', `What number comes after ${NR[n - 1]}?`, NR[n], alte.filter((x) => x !== n - 1).map((x) => NR[x]).concat(NR[Math.min(20, n + 2)]), rng);
      if (n < 20) return u.exercitiu(E, '', `What number comes before ${NR[n + 1]}?`, NR[n], alte.filter((x) => x !== n + 1).map((x) => NR[x]).concat(NR[Math.max(0, n - 2)]), rng);
      return u.exercitiu(E, '', `Cum se scrie în engleză numărul ${n}?`, NR[n], alte.map((x) => NR[x]), rng);
    };
  }
  L.extinde('1-engleza-numerele-1-10', numere(1, 10), 70);
  L.extinde('1-engleza-numerele-1-10', ...S.vocab('one=unu=1️⃣;two=doi=2️⃣;three=trei=3️⃣;four=patru=4️⃣;five=cinci=5️⃣;six=șase=6️⃣;seven=șapte=7️⃣;eight=opt=8️⃣;nine=nouă=9️⃣;ten=zece=🔟;zero=zero=0️⃣;number=număr=🔢', E));
  L.extinde('2-engleza-numerele-11-20', numere(11, 20), 70);
  L.extinde('2-engleza-numerele-11-20', ...S.vocab('eleven=unsprezece;twelve=doisprezece;thirteen=treisprezece;fourteen=paisprezece;fifteen=cincisprezece;sixteen=șaisprezece;seventeen=șaptesprezece;eighteen=optsprezece;nineteen=nouăsprezece;twenty=douăzeci', E));

  en('1-engleza-animalele', 'cat=pisică=🐱;dog=câine=🐶;bird=pasăre=🐦;fish=pește=🐟;cow=vacă=🐄;horse=cal=🐴;pig=porc=🐷;duck=rață=🦆;sheep=oaie=🐑;rabbit=iepure=🐰;mouse=șoarece=🐭;lion=leu=🦁;tiger=tigru=🐯;elephant=elefant=🐘;monkey=maimuță=🐒;bear=urs=🐻;frog=broască=🐸;snake=șarpe=🐍;chicken=găină=🐔;bee=albină=🐝;butterfly=fluture=🦋;giraffe=girafă=🦒;zebra=zebră=🦓;fox=vulpe=🦊;wolf=lup=🐺;owl=bufniță=🦉;penguin=pinguin=🐧;dolphin=delfin=🐬;goat=capră=🐐;donkey=măgar=🫏;snail=melc=🐌;spider=păianjen=🕷️;crocodile=crocodil=🐊;camel=cămilă=🐫;parrot=papagal=🦜;whale=balenă=🐳;hedgehog=arici=🦔;squirrel=veveriță=🐿️');
  L.extinde('1-engleza-animalele', S.adevarat([
    ['A fish can swim.', true], ['A cow can fly.', false], ['A bird can fly.', true], ['A snake has legs.', false], ['A dog says „woof”.', true], ['A cat says „moo”.', false], ['An elephant is big.', true], ['A mouse is big.', false], ['A frog is green.', true], ['A penguin lives in the desert.', false],
  ]));
  en('1-engleza-jucariile', 'ball=minge=⚽;doll=păpușă=🪆;car=mașinuță=🚗;kite=zmeu=🪁;teddy bear=ursuleț de pluș=🧸;balloon=balon=🎈;train=trenuleț=🚂;robot=robot=🤖;drum=tobă=🥁;puzzle=puzzle=🧩;yo-yo=yo-yo=🪀;blocks=cuburi=🧱;plane=avion=✈️;boat=bărcuță=⛵;bike=bicicletă=🚲;scooter=trotinetă=🛴;skateboard=skateboard=🛹;guitar=chitară=🎸;dinosaur=dinozaur=🦖;rocket=rachetă=🚀;truck=camion=🚚;puppet=marionetă=🎭;swing=leagăn;slide=tobogan=🛝;crayons=creioane colorate=🖍;game=joc=🎲;toy=jucărie=🧸;box=cutie=📦;marbles=bile=🔮;top=titirez');
  L.extinde('1-engleza-jucariile', [
    ['Completează: „I have a red …” 🎈', 'balloon', 'robot|teddy bear|kite'],
    ['Completează: „My … can fly in the wind.” 🪁', 'kite', 'doll|drum|car'],
    ['Completează: „The … says choo-choo!” 🚂', 'train', 'ball|doll|bike'],
    ['Completează: „I play football with my …” ⚽', 'ball', 'doll|kite|drum'],
    ['Ce înseamnă „my favourite toy”?', 'jucăria mea preferată', 'jucăria ta|mingea mea|o jucărie nouă', '⭐'],
    ['„Where is the ball?” — „It’s … the box.”', 'in', 'is|on the|it', '📦'],
  ]);
  en('1-engleza-familia', 'mother=mamă=👩;father=tată=👨;mum=mami=👩;dad=tati=👨;sister=soră=👧;brother=frate=👦;baby=bebeluș=👶;grandmother=bunică=👵;grandfather=bunic=👴;grandma=buni (bunica)=👵;grandpa=bunicu=👴;aunt=mătușă;uncle=unchi;cousin=văr / verișoară;family=familie=👪;parents=părinți=👫;son=fiu;daughter=fiică;twins=gemeni=👯;friend=prieten=🧑‍🤝‍🧑;pet=animal de companie=🐕;home=acasă=🏠;love=dragoste=❤️;house=casă=🏠;child=copil=🧒;children=copii');
  L.extinde('1-engleza-familia', [
    ['Mama mamei mele este my…', 'grandmother', 'sister|aunt|cousin', '👵'],
    ['Tatăl tatălui meu este my…', 'grandfather', 'brother|uncle|father', '👴'],
    ['Fratele mamei mele este my…', 'uncle', 'father|cousin|grandpa', '👨'],
    ['Sora tatălui meu este my…', 'aunt', 'mother|sister|grandma', '👩'],
    ['Copilul unchiului meu este my…', 'cousin', 'brother|baby|son', '🧒'],
    ['Completează: „This is … mother.”', 'my', 'I|me|is', '👩'],
    ['Completează: „I … a brother.”', 'have', 'has|am|is', '👦'],
    ['Completează: „She … my sister.”', 'is', 'am|are|be', '👧'],
  ]);

  en('2-engleza-la-scoala', 'book=carte=📘;pen=pix=🖊️;pencil=creion=✏️;ruler=riglă=📏;schoolbag=ghiozdan=🎒;desk=bancă (pupitru);teacher=învățătoare=🧑‍🏫;pupil=elev=🧒;classroom=sala de clasă;notebook=caiet=📓;rubber=gumă de șters;scissors=foarfecă=✂️;glue=lipici;board=tablă;school=școală=🏫;chair=scaun=🪑;crayon=creion colorat=🖍️;sharpener=ascuțitoare;pencil case=penar;map=hartă=🗺️;computer=calculator=💻;paper=hârtie=📄;paint=vopsea (acuarelă)=🎨;brush=pensulă=🖌️;lesson=lecție;homework=temă pentru acasă=📝;clock=ceas=🕰️;bin=coș de gunoi=🗑️;window=fereastră=🪟;door=ușă=🚪');
  L.extinde('2-engleza-la-scoala', [
    ['„Open your book!” înseamnă…', 'Deschide cartea!', 'Închide cartea!|Citește cartea!|Ia cartea!', '📖'],
    ['„Close the door, please!” înseamnă…', 'Închide ușa, te rog!', 'Deschide ușa!|Bate la ușă!|Vino la ușă!', '🚪'],
    ['„Can I have a pencil, please?” înseamnă…', 'Pot să primesc un creion, te rog?', 'Am un creion.|Unde e creionul?|Ascute creionul!', '✏️'],
    ['Cu ce tăiem hârtia?', 'scissors', 'glue|ruler|rubber', '✂️'],
    ['Cu ce ștergem o greșeală de creion?', 'rubber', 'glue|pen|book', '🧽'],
    ['Cu ce tragem o linie dreaptă?', 'ruler', 'rubber|scissors|glue', '📏'],
    ['Unde ținem creioanele?', 'pencil case', 'bin|board|window', '🧰'],
    ['Completează: „There … ten pencils.”', 'are', 'is|am|be', '✏️'],
  ]);
  en('2-engleza-corpul', 'head=cap=🙂;eye=ochi=👁️;eyes=ochi (amândoi)=👀;ear=ureche=👂;nose=nas=👃;mouth=gură=👄;hand=mână=✋;leg=picior=🦵;arm=braț=💪;hair=păr=💇;tooth=dinte=🦷;teeth=dinți=😁;finger=deget=☝️;face=față=😊;foot=talpă (laba piciorului)=🦶;feet=tălpi;knee=genunchi;shoulder=umăr;neck=gât;back=spate;tummy=burtică;toe=deget de la picior;lips=buze=👄;tongue=limbă=👅;chin=bărbie;elbow=cot;cheek=obraz;body=corp=🧍;brain=creier=🧠;heart=inimă=❤️');
  L.extinde('2-engleza-corpul', [
    ['Cu ce vedem? We see with our…', 'eyes', 'ears|nose|feet', '👀'],
    ['Cu ce auzim? We hear with our…', 'ears', 'eyes|hands|teeth', '👂'],
    ['Cu ce mirosim? We smell with our…', 'nose', 'mouth|ears|knees', '👃'],
    ['Cu ce mergem? We walk with our…', 'legs', 'arms|ears|eyes', '🚶'],
    ['Câte degete ai la o mână? How many fingers?', 'five', 'four|ten|six', '🖐️'],
    ['„Touch your nose!” înseamnă…', 'Atinge-ți nasul!', 'Spală-te pe nas!|Arată nasul!|Suflă nasul!', '👃'],
    ['„Clap your hands!” înseamnă…', 'Bate din palme!', 'Spală-te pe mâini!|Ridică mâinile!|Dă mâna!', '👏'],
    ['„I have got two …” (ochi)', 'eyes', 'eye|nose|mouth', '👀'],
  ]);
  en('2-engleza-mancarea', 'apple=măr=🍎;banana=banană=🍌;bread=pâine=🍞;milk=lapte=🥛;water=apă=💧;cheese=brânză=🧀;egg=ou=🥚;cake=tort (prăjitură)=🎂;ice cream=înghețată=🍦;carrot=morcov=🥕;tomato=roșie=🍅;grapes=struguri=🍇;strawberry=căpșună=🍓;pizza=pizza=🍕;soup=supă=🍲;juice=suc=🧃;chocolate=ciocolată=🍫;honey=miere=🍯;potato=cartof=🥔;pear=pară=🍐;cherry=cireașă=🍒;lemon=lămâie=🍋;sandwich=sandviș=🥪;rice=orez=🍚;meat=carne=🥩;salad=salată=🥗;cookie=biscuit=🍪;butter=unt=🧈;tea=ceai=🍵;onion=ceapă=🧅;cucumber=castravete=🥒;peach=piersică=🍑;watermelon=pepene roșu=🍉;plum=prună;pancake=clătită=🥞;sweets=dulciuri=🍬;breakfast=micul dejun=🍳;lunch=prânz;dinner=cină=🍽️');
  L.extinde('2-engleza-mancarea', [
    ['„I’m hungry” înseamnă…', 'Mi-e foame.', 'Mi-e sete.|Sunt obosit.|Sunt fericit.', '😋'],
    ['„I’m thirsty” înseamnă…', 'Mi-e sete.', 'Mi-e foame.|Mi-e frig.|Mi-e somn.', '🥤'],
    ['„Do you like apples?” — „Yes, I …”', 'do', 'am|like|is', '🍎'],
    ['Care este o băutură (a drink)?', 'milk', 'bread|cheese|egg', '🥛'],
    ['Care este o legumă (a vegetable)?', 'carrot', 'banana|cake|milk', '🥕'],
    ['Care este un fruct (a fruit)?', 'pear', 'bread|soup|cheese', '🍐'],
  ]);
  en('2-engleza-hainele', 'hat=pălărie=👒;shirt=cămașă=👔;T-shirt=tricou=👕;dress=rochie=👗;shoes=pantofi=👞;socks=șosete=🧦;coat=palton=🧥;scarf=fular=🧣;gloves=mănuși=🧤;trousers=pantaloni=👖;boots=cizme=👢;cap=șapcă=🧢;skirt=fustă;jacket=geacă=🧥;jumper=pulover;shorts=pantaloni scurți=🩳;jeans=blugi=👖;pyjamas=pijama;sandals=sandale=🩴;belt=curea;swimsuit=costum de baie=🩱;trainers=adidași=👟;tie=cravată=👔;uniform=uniformă;clothes=haine;glasses=ochelari=👓;bag=geantă=👜;umbrella=umbrelă=☂️;raincoat=pelerină de ploaie;slippers=papuci de casă');
  L.extinde('2-engleza-hainele', [
    ['It’s cold. I wear my…', 'coat', 'shorts|sandals|swimsuit', '🥶'],
    ['It’s hot. I wear my…', 'shorts', 'scarf|gloves|coat', '☀️'],
    ['Ce porți pe cap? On my head I wear a…', 'hat', 'sock|shoe|glove', '👒'],
    ['Ce porți pe mâini iarna?', 'gloves', 'socks|boots|shorts', '🧤'],
    ['Ce porți la piscină?', 'swimsuit', 'coat|scarf|boots', '🏊'],
    ['Completează: „She is wearing a red …” 👗', 'dress', 'tie|cap|belt'],
  ]);

  const ZILE = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const ZILE_RO = ['luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă', 'duminică'];
  const LUNI = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const LUNI_RO = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];
  const ANOT = ['winter', 'spring', 'summer', 'autumn'];
  function ciclu(nume, ro, cuvant) {
    return (rng, recap, u) => {
      const k = nume.length;
      const i = Math.floor(rng() * k);
      const alte = (c) => shuffle(rng, nume.filter((x) => x !== c)).slice(0, 3);
      const f = Math.floor(rng() * 5);
      if (f === 0) { const c = nume[(i + 1) % k]; return u.exercitiu(E, '', `What ${cuvant} comes after ${nume[i]}?`, c, alte(c), rng); }
      if (f === 1) { const c = nume[(i + k - 1) % k]; return u.exercitiu(E, '', `What ${cuvant} comes before ${nume[i]}?`, c, alte(c), rng); }
      if (f === 2) { const c = nume[(i + 2) % k]; return u.exercitiu(E, '', `Dacă azi (today) este ${nume[i]}, poimâine este…`, c, alte(c), rng); }
      if (f === 3 && i > 0 && i < k - 1) { const c = nume[i]; return u.exercitiu(E, '', `Ce lipsește? ${nume[i - 1]}, ___, ${nume[i + 1]}`, c, alte(c), rng); }
      const c = nume[i];
      return u.exercitiu(E, '', `Ce ${cuvant === 'day' ? 'zi' : 'lună'} vine după „${ro[(i + k - 1) % k]}”? (în engleză)`, c, alte(c), rng);
    };
  }
  L.extinde('3-engleza-zilele', ciclu(ZILE, ZILE_RO, 'day'), 30);
  en('3-engleza-zilele', 'Monday=luni;Tuesday=marți;Wednesday=miercuri;Thursday=joi;Friday=vineri;Saturday=sâmbătă;Sunday=duminică;today=azi=📅;tomorrow=mâine;yesterday=ieri;week=săptămână=🗓️;weekend=sfârșit de săptămână=🎉;day=zi=☀️;morning=dimineață=🌅;evening=seară=🌆;night=noapte=🌙');
  L.extinde('3-engleza-zilele', [
    ['How many days are in a week?', 'seven', 'five|six|twelve', '🗓️'],
    ['Care sunt zilele de weekend?', 'Saturday and Sunday', 'Monday and Tuesday|Friday and Monday|Thursday and Friday', '🎉'],
    ['Care este prima zi de școală din săptămână?', 'Monday', 'Sunday|Friday|Saturday', '🏫'],
    ['Ce zi începe cu litera W?', 'Wednesday', 'Tuesday|Thursday|Friday', '🔤'],
    ['Zilele săptămânii în engleză se scriu cu…', 'literă mare', 'literă mică|cifre|majuscule peste tot', '🔠', 'În engleză, Monday, Tuesday… încep mereu cu literă mare.'],
  ]);
  L.extinde('3-engleza-lunile-anotimpurile', ciclu(LUNI, LUNI_RO, 'month'), 50);
  L.extinde('3-engleza-lunile-anotimpurile', ...S.perechi(LUNI.map((m, i) => `${m}=${ANOT[Math.floor(((i + 1) % 12) / 3)]}`).join(';'), (a) => `In what season is ${a}? (În ce anotimp?)`, null));
  en('3-engleza-lunile-anotimpurile', 'January=ianuarie;February=februarie;March=martie;April=aprilie;May=mai;June=iunie;July=iulie;August=august;September=septembrie;October=octombrie;November=noiembrie;December=decembrie;spring=primăvară=🌷;summer=vară=🏖️;autumn=toamnă=🍂;winter=iarnă=⛄;month=lună (a anului)=📆;year=an=🎆;season=anotimp=🌦️;birthday=zi de naștere=🎂');
  L.extinde('3-engleza-lunile-anotimpurile', [
    ['How many months are in a year?', 'twelve', 'ten|seven|four', '📆'],
    ['How many seasons are in a year?', 'four', 'two|three|twelve', '🌦️'],
    ['Crăciunul (Christmas) este în…', 'December', 'June|April|August', '🎄'],
    ['Ziua Copilului (1 iunie) este în…', 'June', 'July|January|May', '🧒'],
    ['În ce anotimp ninge? It snows in…', 'winter', 'summer|spring|autumn', '❄️'],
    ['În ce anotimp cad frunzele? Leaves fall in…', 'autumn', 'spring|summer|winter', '🍂'],
    ['În ce anotimp mergem la mare? We go to the seaside in…', 'summer', 'winter|autumn|March', '🏖️'],
    ['„When is your birthday?” — „It’s in …”', 'May', 'Monday|summer day|five', '🎂'],
  ]);
  en('3-engleza-vremea', 'sun=soare=☀️;rain=ploaie=🌧️;snow=zăpadă=❄️;wind=vânt=🌬️;cloud=nor=☁️;hot=fierbinte (foarte cald)=🔥;cold=frig=🥶;warm=cald=🌤️;cool=răcoare;rainbow=curcubeu=🌈;storm=furtună=⛈️;sunny=însorit=😎;rainy=ploios=☔;snowy=cu zăpadă=🌨️;windy=cu vânt=🍃;cloudy=înnorat=🌥️;foggy=cu ceață=🌫️;fog=ceață=🌫️;ice=gheață=🧊;thunder=tunet=⚡;lightning=fulger=🌩️;weather=vremea=🌦️;umbrella=umbrelă=☂️;snowman=om de zăpadă=⛄;temperature=temperatură=🌡️;sky=cer=🌌');
  L.extinde('3-engleza-vremea', ...S.perechi('It’s sunny.=Ia-ți ochelarii de soare!=😎;It’s rainy.=Ia-ți umbrela!=☔;It’s snowy.=Fă un om de zăpadă!=⛄;It’s cold.=Pune-ți fularul!=🧣;It’s windy.=Înalță zmeul!=🪁;It’s hot.=Bea multă apă!=💧', (a) => `„${a}” Ce sfat se potrivește?`, null));
  L.extinde('3-engleza-vremea', [
    ['„What’s the weather like?” înseamnă…', 'Cum e vremea?', 'Ce oră e?|Ce zi e azi?|Unde e soarele?', '🌦️'],
    ['„It’s raining” înseamnă…', 'Plouă.', 'Ninge.|E soare.|Bate vântul.', '🌧️'],
    ['„It’s snowing” înseamnă…', 'Ninge.', 'Plouă.|E cald.|E ceață.', '🌨️'],
  ]);
  en('3-engleza-casa', 'house=casă=🏠;flat=apartament=🏢;door=ușă=🚪;window=fereastră=🪟;bed=pat=🛏️;chair=scaun=🪑;table=masă;kitchen=bucătărie=🍳;bathroom=baie=🛁;bedroom=dormitor=🛏️;living room=sufragerie=🛋️;garden=grădină=🌻;lamp=lampă=💡;clock=ceas=🕰️;sofa=canapea=🛋️;roof=acoperiș;wall=perete=🧱;floor=podea;stairs=scări=🪜;fridge=frigider;cooker=aragaz;bath=cadă=🛁;shower=duș=🚿;mirror=oglindă=🪞;carpet=covor;wardrobe=dulap de haine;cupboard=dulap;sink=chiuvetă;garage=garaj;balcony=balcon;key=cheie=🔑;toilet=toaletă=🚽;room=cameră');
  L.extinde('3-engleza-casa', [
    ['Unde gătim? We cook in the…', 'kitchen', 'bedroom|garage|garden', '🍳'],
    ['Unde dormim? We sleep in the…', 'bedroom', 'kitchen|bathroom|garage', '😴'],
    ['Unde ne spălăm? We wash in the…', 'bathroom', 'living room|garden|kitchen', '🧼'],
    ['Unde ținem mașina? The car is in the…', 'garage', 'bedroom|bath|cupboard', '🚗'],
    ['„The cat is under the bed.” Unde e pisica?', 'sub pat', 'pe pat|lângă pat|în pat', '🐱'],
    ['„The book is on the table.” Unde e cartea?', 'pe masă', 'sub masă|lângă masă|în masă', '📘'],
    ['„The ball is in the box.” Unde e mingea?', 'în cutie', 'pe cutie|sub cutie|lângă cutie', '📦'],
    ['Completează: „There … a sofa in the living room.”', 'is', 'are|am|be', '🛋️'],
  ]);
  en('3-engleza-can', 'run=a alerga=🏃;jump=a sări=🦘;swim=a înota=🏊;sing=a cânta=🎤;dance=a dansa=💃;read=a citi=📖;write=a scrie=✍️;draw=a desena=🖍️;eat=a mânca=🍽️;drink=a bea=🥤;sleep=a dormi=😴;play=a se juca=🎮;walk=a merge pe jos=🚶;fly=a zbura=🕊️;climb=a se cățăra=🧗;listen=a asculta=🎧;speak=a vorbi=🗣️;ride a bike=a merge cu bicicleta=🚴;skate=a patina=⛸️;ski=a schia=⛷️;cook=a găti=🧑‍🍳;paint=a picta=🎨;count=a număra=🔢;kick=a lovi cu piciorul=⚽;throw=a arunca;catch=a prinde;cry=a plânge=😢;laugh=a râde=😂;smile=a zâmbi=😊;help=a ajuta=🤝');
  L.extinde('3-engleza-can', [
    ['„I can swim” înseamnă…', 'Eu pot să înot.', 'Eu nu pot să înot.|Eu înot acum.|El poate să înoate.', '🏊'],
    ['„I can’t fly” înseamnă…', 'Eu nu pot să zbor.', 'Eu pot să zbor.|Eu zbor acum.|Ea poate să zboare.', '🕊️'],
    ['„Can you dance?” — „Yes, I …”', 'can', 'can’t|do|am', '💃'],
    ['„Can a fish walk?” — „No, it …”', 'can’t', 'can|is|does', '🐟'],
    ['Ce poate face o pasăre? A bird can…', 'fly', 'swim and read|write|ski', '🐦'],
    ['Ce poate face un pește? A fish can…', 'swim', 'fly|run|climb', '🐟'],
    ['Ce poate face o maimuță foarte bine? A monkey can…', 'climb', 'swim|read|ski', '🐒'],
    ['Ce poate face un cangur? A kangaroo can…', 'jump', 'fly|write|swim', '🦘'],
  ]);

  // Ora: „It’s three o’clock / half past three / quarter past / quarter to”
  const ORE = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
  const CEAS = ['', '🕐', '🕑', '🕒', '🕓', '🕔', '🕕', '🕖', '🕗', '🕘', '🕙', '🕚', '🕛'];
  const JUM = ['', '🕜', '🕝', '🕞', '🕟', '🕠', '🕡', '🕢', '🕣', '🕤', '🕥', '🕦', '🕧'];
  const spune = (h, m) => (m === 0 ? `It’s ${ORE[h]} o’clock.` : m === 30 ? `It’s half past ${ORE[h]}.` : m === 15 ? `It’s quarter past ${ORE[h]}.` : `It’s quarter to ${ORE[h % 12 + 1]}.`);
  const cifre = (h, m) => `${h}:${String(m).padStart(2, '0')}`;
  L.extinde('4-engleza-ora', (rng, recap, u) => {
    const h = range(1, 12, rng);
    const m = pick(rng, [0, 30, 15, 45]);
    const alte = shuffle(rng, [[h, (m + 30) % 60], [h % 12 + 1, m], [h, (m + 15) % 60], [(h + 10) % 12 + 1, m]]).filter(([a, b]) => !(a === h && b === m));
    const f = rng();
    if (f < 0.4) return u.exercitiu(E, '', `What time is it? ${cifre(h, m)}`, spune(h, m), alte.map(([a, b]) => spune(a, b)), rng, { visual: m === 0 ? CEAS[h] : m === 30 ? JUM[h] : '🕰️' });
    if (f < 0.8) return u.exercitiu(E, '', `„${spune(h, m)}” Cât este ceasul?`, cifre(h, m), alte.map(([a, b]) => cifre(a, b)), rng);
    if (m === 0) return u.exercitiu(E, '', 'What time is it?', spune(h, 0), [spune(h % 12 + 1, 0), spune(h, 30), spune((h + 5) % 12 + 1, 0)], rng, { visual: CEAS[h] });
    return u.exercitiu(E, '', `„${spune(h, m)}” Cât este ceasul?`, cifre(h, m), alte.map(([a, b]) => cifre(a, b)), rng);
  }, 96);
  en('4-engleza-ora', 'clock=ceas de perete=🕰️;watch=ceas de mână=⌚;hour=oră=⏰;minute=minut=⏱️;time=timp (oră)=🕒;morning=dimineață=🌅;afternoon=după-amiază=🌞;evening=seară=🌆;night=noapte=🌙;noon=amiază (ora 12)=🕛;midnight=miezul nopții=🌌;early=devreme=🐓;late=târziu=🐢;half=jumătate=🌓;quarter=sfert;o’clock=fix (ora exactă)');
  en('4-engleza-rutina', 'wake up=a se trezi=⏰;get up=a se da jos din pat=🛏️;wash my face=a mă spăla pe față=🧼;brush my teeth=a mă spăla pe dinți=🪥;get dressed=a mă îmbrăca=👕;have breakfast=a lua micul dejun=🍳;go to school=a merge la școală=🏫;have lunch=a lua prânzul=🥪;do my homework=a-mi face temele=📝;play with friends=a mă juca cu prietenii=⚽;have dinner=a lua cina=🍽️;take a shower=a face duș=🚿;go to bed=a merge la culcare=😴;watch TV=a mă uita la televizor=📺;read a book=a citi o carte=📖;walk the dog=a plimba câinele=🐕;tidy my room=a-mi face ordine în cameră=🧹;help my mum=a o ajuta pe mama=🤝;feed the cat=a hrăni pisica=🐈;catch the bus=a prinde autobuzul=🚌;comb my hair=a mă pieptăna=💇;listen to music=a asculta muzică=🎧;go home=a merge acasă=🏠;every day=în fiecare zi=📅;always=întotdeauna;never=niciodată;sometimes=uneori;usually=de obicei');
  L.extinde('4-engleza-rutina', [
    ['Completează: „I … my teeth every morning.” 🪥', 'brush', 'have|go|watch'],
    ['Completează: „I … breakfast at 7 o’clock.” 🍳', 'have', 'brush|go|wash'],
    ['Completează: „I … to school by bus.” 🚌', 'go', 'have|do|play'],
    ['Completează: „I … my homework after lunch.” 📝', 'do', 'go|have|wake'],
    ['Completează: „I … to bed at nine.” 😴', 'go', 'do|brush|play'],
    ['Completează: „She … up at seven.” ⏰', 'gets', 'get|getting|got up'],
    ['Completează: „He … TV in the evening.” 📺', 'watches', 'watch|watching|look'],
    ['Ce faci prima dată dimineața?', 'I wake up.', 'I go to bed.|I have dinner.|I do my homework.', '🌅'],
    ['Ce faci ultima dată seara?', 'I go to bed.', 'I have breakfast.|I go to school.|I wake up.', '🌙'],
    ['Ordonează: „I / brush / my / teeth.”', 'I brush my teeth.', 'Brush I my teeth.|My teeth I brush.|I my brush teeth.', '🪥'],
  ]);
  en('4-engleza-meserii', 'doctor=doctor=🧑‍⚕️;farmer=fermier=🧑‍🌾;cook=bucătar=🧑‍🍳;pilot=pilot=🧑‍✈️;firefighter=pompier=🧑‍🚒;police officer=polițist=👮;painter=pictor=🧑‍🎨;singer=cântăreț=🎤;driver=șofer=🚕;nurse=asistentă medicală=💉;builder=constructor=👷;astronaut=astronaut=🧑‍🚀;teacher=învățător (profesor)=🧑‍🏫;vet=medic veterinar=🐾;dentist=dentist=🦷;baker=brutar=🥖;postman=poștaș=📬;hairdresser=coafor (frizer)=💇;waiter=chelner=🍽️;dancer=dansator=💃;actor=actor=🎭;writer=scriitor=✍️;scientist=om de știință=🔬;mechanic=mecanic=🔧;shop assistant=vânzător=🛍️;fisherman=pescar=🎣;clown=clovn=🤡;footballer=fotbalist=⚽;engineer=inginer=📐;job=meserie=💼');
  L.extinde('4-engleza-meserii', ...S.perechi('Who works in a hospital?=a doctor=🏥;Who flies a plane?=a pilot=✈️;Who puts out fires?=a firefighter=🔥;Who makes bread?=a baker=🍞;Who helps sick animals?=a vet=🐶;Who brings letters?=a postman=✉️;Who cuts hair?=a hairdresser=✂️;Who cooks in a restaurant?=a cook=🍳;Who grows vegetables on a farm?=a farmer=🚜;Who goes to space?=an astronaut=🚀;Who fixes cars?=a mechanic=🚗;Who looks after your teeth?=a dentist=🦷;Who builds houses?=a builder=🏗️;Who teaches children?=a teacher=🏫;Who catches fish?=a fisherman=🐟;Who serves food in a restaurant?=a waiter=🍽️', (a) => a, null));
  en('4-engleza-orasul', 'park=parc=🌳;shop=magazin=🏪;supermarket=supermarket=🛒;hospital=spital=🏥;library=bibliotecă=📚;zoo=grădină zoologică=🦁;cinema=cinematograf=🎬;museum=muzeu=🏛️;school=școală=🏫;church=biserică=⛪;post office=poștă=🏤;bank=bancă=🏦;bakery=brutărie=🥖;restaurant=restaurant=🍽️;street=stradă=🛣️;bridge=pod=🌉;station=gară=🚉;airport=aeroport=🛫;playground=loc de joacă=🛝;swimming pool=piscină=🏊;theatre=teatru=🎭;town=oraș=🏙️;village=sat=🏡;square=piață (scuar)=⛲;bus stop=stație de autobuz=🚏;traffic lights=semafor=🚦;pharmacy=farmacie=💊;café=cafenea=☕;hotel=hotel=🏨;market=piață (de legume)=🥬');
  L.extinde('4-engleza-orasul', [
    ['Unde împrumuți cărți? You borrow books at the…', 'library', 'bank|zoo|station', '📚'],
    ['Unde vezi un film? You watch a film at the…', 'cinema', 'pharmacy|bakery|bank', '🎬'],
    ['Unde cumperi medicamente? You buy medicine at the…', 'pharmacy', 'cinema|zoo|park', '💊'],
    ['Unde iei trenul? You take the train at the…', 'station', 'museum|library|café', '🚉'],
    ['„Turn left” înseamnă…', 'Fă la stânga.', 'Fă la dreapta.|Mergi înainte.|Oprește-te.', '⬅️'],
    ['„Turn right” înseamnă…', 'Fă la dreapta.', 'Fă la stânga.|Întoarce-te.|Traversează.', '➡️'],
    ['„Go straight on” înseamnă…', 'Mergi înainte.', 'Fă la stânga.|Oprește-te.|Mergi înapoi.', '⬆️'],
    ['„The bank is next to the park.” Unde e banca?', 'lângă parc', 'în parc|departe de parc|în spatele parcului', '🏦'],
    ['„The shop is opposite the school.” Unde e magazinul?', 'vizavi de școală', 'în școală|lângă școală|sub școală', '🏪'],
  ]);
  en('4-engleza-sport', 'football=fotbal=⚽;tennis=tenis=🎾;basketball=baschet=🏀;volleyball=volei=🏐;swimming=înot=🏊;running=alergare=🏃;cycling=ciclism=🚴;skiing=schi=⛷️;skating=patinaj=⛸️;gymnastics=gimnastică=🤸;handball=handbal=🤾;chess=șah=♟️;dancing=dans=💃;painting=pictură=🎨;reading=citit=📖;singing=cântat=🎤;fishing=pescuit=🎣;hiking=drumeție=🥾;karate=karate=🥋;judo=judo=🥋;horse riding=călărie=🏇;golf=golf=⛳;table tennis=tenis de masă=🏓;team=echipă=👥;goal=gol=🥅;win=a câștiga=🏆;lose=a pierde;match=meci=🏟;player=jucător=⛹️;hobby=pasiune (hobby)=❤️;rugby=rugby=🏉;boxing=box=🥊');
  L.extinde('4-engleza-sport', [
    ['„I like playing football” înseamnă…', 'Îmi place să joc fotbal.', 'Nu-mi place fotbalul.|Mă uit la fotbal.|Joc fotbal mâine.', '⚽'],
    ['„What’s your hobby?” înseamnă…', 'Care e pasiunea ta?', 'Ce sport faci azi?|Unde e mingea?|Cine a câștigat?', '❤️'],
    ['Ce sport faci în apă?', 'swimming', 'skiing|chess|tennis', '🏊'],
    ['Ce sport faci pe zăpadă?', 'skiing', 'swimming|golf|volleyball', '⛷️'],
    ['Ce sport se joacă cu o tablă și piese?', 'chess', 'football|judo|rugby', '♟️'],
    ['Completează: „I … tennis on Saturdays.”', 'play', 'go|do|plays', '🎾'],
    ['Completează: „We go … on Sundays.” 🏊', 'swimming', 'swim|football|swims'],
  ]);

  // ============================================ FRANCEZĂ, GERMANĂ, SPANIOLĂ ȘI ITALIANĂ (aceleași teme la toate clasele)
  // „română=franceză=germană=spaniolă=italiană=emoji” (emoji poate lipsi)
  const FD = {
    salut: 'salut=salut=hallo=hola=ciao=👋;bună dimineața=bonjour=guten Morgen=buenos días=buongiorno=🌅;bună ziua=bonjour=guten Tag=buenos días=buongiorno=☀️;bună seara=bonsoir=guten Abend=buenas tardes=buonasera=🌆;noapte bună=bonne nuit=gute Nacht=buenas noches=buonanotte=🌙;la revedere=au revoir=auf Wiedersehen=adiós=arrivederci=🖐️;pa=salut=tschüss=adiós=ciao=👋;pe mâine=à demain=bis morgen=hasta mañana=a domani;pe curând=à bientôt=bis bald=hasta pronto=a presto;mulțumesc=merci=danke=gracias=grazie=🙏;mulțumesc mult=merci beaucoup=danke schön=muchas gracias=grazie mille=💐;cu plăcere=de rien=bitte schön=de nada=prego=😊;te rog=s’il te plaît=bitte=por favor=per favore;da=oui=ja=sí=sì=✅;nu=non=nein=no=no=❌;scuze=pardon=Entschuldigung=perdón=scusa=😔;bine=bien=gut=bien=bene=👍;foarte bine=très bien=sehr gut=muy bien=molto bene=🌟;rău=mal=schlecht=mal=male=👎;doamnă=madame=Frau=señora=signora=👩;domnule=monsieur=Herr=señor=signore=👨;prieten=ami=Freund=amigo=amico=🧑‍🤝‍🧑;Ce mai faci?=Ça va ?=Wie geht’s?=¿Qué tal?=Come stai?=🙂;Cum te cheamă?=Comment tu t’appelles ?=Wie heißt du?=¿Cómo te llamas?=Come ti chiami?=📛;Mă numesc Ana.=Je m’appelle Ana.=Ich heiße Ana.=Me llamo Ana.=Mi chiamo Ana.=📛;Câți ani ai?=Quel âge as-tu ?=Wie alt bist du?=¿Cuántos años tienes?=Quanti anni hai?=🎂;Am opt ani.=J’ai huit ans.=Ich bin acht Jahre alt.=Tengo ocho años.=Ho otto anni.=🎂;De unde ești?=Tu es d’où ?=Woher kommst du?=¿De dónde eres?=Di dove sei?=🌍;Sunt din România.=Je suis de Roumanie.=Ich komme aus Rumänien.=Soy de Rumanía.=Vengo dalla Romania.=🇷🇴;La mulți ani!=Joyeux anniversaire !=Alles Gute zum Geburtstag!=¡Feliz cumpleaños!=Buon compleanno!=🎉;Bine ai venit!=Bienvenue !=Willkommen!=¡Bienvenido!=Benvenuto!=🤗;Poftă bună!=Bon appétit !=Guten Appetit!=¡Buen provecho!=Buon appetito!=🍽️;Încântat de cunoștință!=Enchanté !=Freut mich!=¡Encantado!=Piacere!=🤝',
    culori: 'roșu=rouge=rot=rojo=rosso=🔴;albastru=bleu=blau=azul=blu=🔵;verde=vert=grün=verde=verde=🟢;galben=jaune=gelb=amarillo=giallo=🟡;negru=noir=schwarz=negro=nero=⚫;alb=blanc=weiß=blanco=bianco=⚪;portocaliu=orange=orange=naranja=arancione=🟠;mov=violet=lila=morado=viola=🟣;maro=marron=braun=marrón=marrone=🟤;roz=rose=rosa=rosa=rosa=🩷;gri=gris=grau=gris=grigio=🐘;auriu=doré=golden=dorado=dorato=🥇;argintiu=argenté=silbern=plateado=argentato=🥈;culoare=la couleur=die Farbe=el color=il colore=🎨;curcubeu=l’arc-en-ciel=der Regenbogen=el arcoíris=l’arcobaleno=🌈;deschis=clair=hell=claro=chiaro;închis=foncé=dunkel=oscuro=scuro;colorat=coloré=bunt=colorido=colorato=🎨',
    familia: 'mamă=la mère=die Mutter=la madre=la madre=👩;tată=le père=der Vater=el padre=il padre=👨;mami=maman=Mama=mamá=mamma=👩;tati=papa=Papa=papá=papà=👨;soră=la sœur=die Schwester=la hermana=la sorella=👧;frate=le frère=der Bruder=el hermano=il fratello=👦;bunică=la grand-mère=die Großmutter=la abuela=la nonna=👵;bunic=le grand-père=der Großvater=el abuelo=il nonno=👴;buni (bunica)=mamie=Oma=abuelita=nonnina=👵;bunicu=papi=Opa=abuelito=nonnino=👴;bebeluș=le bébé=das Baby=el bebé=il bebè=👶;familie=la famille=die Familie=la familia=la famiglia=👪;părinți=les parents=die Eltern=los padres=i genitori=👫;mătușă=la tante=die Tante=la tía=la zia;unchi=l’oncle=der Onkel=el tío=lo zio;văr=le cousin=der Cousin=el primo=il cugino;verișoară=la cousine=die Cousine=la prima=la cugina;fiu=le fils=der Sohn=el hijo=il figlio;fiică=la fille=die Tochter=la hija=la figlia;copil=l’enfant=das Kind=el niño=il bambino=🧒;copii=les enfants=die Kinder=los niños=i bambini=👧;prieten=l’ami=der Freund=el amigo=l’amico=🧑‍🤝‍🧑;prietenă=l’amie=die Freundin=la amiga=l’amica=👭;băiat=le garçon=der Junge=el chico=il ragazzo=👦;fată=la fille=das Mädchen=la chica=la ragazza=👧;gemeni=les jumeaux=die Zwillinge=los gemelos=i gemelli=👯;casă=la maison=das Haus=la casa=la casa=🏠;câine=le chien=der Hund=el perro=il cane=🐶;pisică=le chat=die Katze=el gato=il gatto=🐱',
    corpul: 'cap=la tête=der Kopf=la cabeza=la testa=🙂;ochi=l’œil=das Auge=el ojo=l’occhio=👁️;ochii=les yeux=die Augen=los ojos=gli occhi=👀;ureche=l’oreille=das Ohr=la oreja=l’orecchio=👂;nas=le nez=die Nase=la nariz=il naso=👃;gură=la bouche=der Mund=la boca=la bocca=👄;mână=la main=die Hand=la mano=la mano=✋;picior=la jambe=das Bein=la pierna=la gamba=🦵;laba piciorului=le pied=der Fuß=el pie=il piede=🦶;dinte=la dent=der Zahn=el diente=il dente=🦷;deget=le doigt=der Finger=el dedo=il dito=☝️;braț=le bras=der Arm=el brazo=il braccio=💪;burtă=le ventre=der Bauch=la barriga=la pancia;păr=les cheveux=die Haare=el pelo=i capelli=💇;față=le visage=das Gesicht=la cara=il viso=😊;gât=le cou=der Hals=el cuello=il collo;umăr=l’épaule=die Schulter=el hombro=la spalla;genunchi=le genou=das Knie=la rodilla=il ginocchio;spate=le dos=der Rücken=la espalda=la schiena;limbă=la langue=die Zunge=la lengua=la lingua=👅;inimă=le cœur=das Herz=el corazón=il cuore=❤️;corp=le corps=der Körper=el cuerpo=il corpo=🧍;buze=les lèvres=die Lippen=los labios=le labbra=💋;obraz=la joue=die Wange=la mejilla=la guancia;cot=le coude=der Ellbogen=el codo=il gomito',
    mancare: 'măr=la pomme=der Apfel=la manzana=la mela=🍎;banană=la banane=die Banane=el plátano=la banana=🍌;pâine=le pain=das Brot=el pan=il pane=🍞;lapte=le lait=die Milch=la leche=il latte=🥛;apă=l’eau=das Wasser=el agua=l’acqua=💧;brânză=le fromage=der Käse=el queso=il formaggio=🧀;ou=l’œuf=das Ei=el huevo=l’uovo=🥚;prăjitură=le gâteau=der Kuchen=la tarta=la torta=🍰;înghețată=la glace=das Eis=el helado=il gelato=🍦;morcov=la carotte=die Karotte=la zanahoria=la carota=🥕;roșie=la tomate=die Tomate=el tomate=il pomodoro=🍅;căpșună=la fraise=die Erdbeere=la fresa=la fragola=🍓;pară=la poire=die Birne=la pera=la pera=🍐;lămâie=le citron=die Zitrone=el limón=il limone=🍋;ciocolată=le chocolat=die Schokolade=el chocolate=il cioccolato=🍫;supă=la soupe=die Suppe=la sopa=la zuppa=🍲;cartof=la pomme de terre=die Kartoffel=la patata=la patata=🥔;cireașă=la cerise=die Kirsche=la cereza=la ciliegia=🍒;suc=le jus=der Saft=el zumo=il succo=🧃;struguri=le raisin=die Trauben=las uvas=l’uva=🍇;portocală=l’orange=die Orange=la naranja=l’arancia=🍊;pepene=la pastèque=die Wassermelone=la sandía=l’anguria=🍉;piersică=la pêche=der Pfirsich=el melocotón=la pesca=🍑;carne=la viande=das Fleisch=la carne=la carne=🥩;pește=le poisson=der Fisch=el pescado=il pesce=🐟;orez=le riz=der Reis=el arroz=il riso=🍚;salată=la salade=der Salat=la ensalada=l’insalata=🥗;unt=le beurre=die Butter=la mantequilla=il burro=🧈;miere=le miel=der Honig=la miel=il miele=🍯;ceai=le thé=der Tee=el té=il tè=🍵;zahăr=le sucre=der Zucker=el azúcar=lo zucchero;sare=le sel=das Salz=la sal=il sale=🧂;biscuit=le biscuit=der Keks=la galleta=il biscotto=🍪;clătită=la crêpe=der Pfannkuchen=la tortita=la crespella=🥞;castravete=le concombre=die Gurke=el pepino=il cetriolo=🥒;ceapă=l’oignon=die Zwiebel=la cebolla=la cipolla=🧅;micul dejun=le petit-déjeuner=das Frühstück=el desayuno=la colazione=🍳',
    scoala: 'carte=le livre=das Buch=el libro=il libro=📘;pix=le stylo=der Kugelschreiber=el bolígrafo=la penna=🖊️;creion=le crayon=der Bleistift=el lápiz=la matita=✏️;riglă=la règle=das Lineal=la regla=il righello=📏;ghiozdan=le cartable=die Schultasche=la mochila=lo zaino=🎒;caiet=le cahier=das Heft=el cuaderno=il quaderno=📓;foarfecă=les ciseaux=die Schere=las tijeras=le forbici=✂️;gumă de șters=la gomme=der Radiergummi=la goma=la gomma;școală=l’école=die Schule=la escuela=la scuola=🏫;învățătoare=la maîtresse=die Lehrerin=la maestra=la maestra=🧑‍🏫;elev=l’élève=der Schüler=el alumno=l’alunno=🧒;tablă=le tableau=die Tafel=la pizarra=la lavagna;clasă=la classe=die Klasse=la clase=la classe;lipici=la colle=der Kleber=el pegamento=la colla;penar=la trousse=das Federmäppchen=el estuche=l’astuccio;masă=la table=der Tisch=la mesa=il tavolo;scaun=la chaise=der Stuhl=la silla=la sedia=🪑;ascuțitoare=le taille-crayon=der Spitzer=el sacapuntas=il temperamatite;creioane colorate=les crayons de couleur=die Buntstifte=los lápices de colores=le matite colorate=🖍️;pensulă=le pinceau=der Pinsel=el pincel=il pennello=🖌️;hartă=la carte=die Landkarte=el mapa=la mappa=🗺️;calculator=l’ordinateur=der Computer=el ordenador=il computer=💻;hârtie=le papier=das Papier=el papel=la carta=📄;ușă=la porte=die Tür=la puerta=la porta=🚪;fereastră=la fenêtre=das Fenster=la ventana=la finestra=🪟;lecție=la leçon=die Stunde=la lección=la lezione;temă=les devoirs=die Hausaufgaben=los deberes=i compiti=📝;pauză=la récréation=die Pause=el recreo=la ricreazione=🛎️;ceas=l’horloge=die Uhr=el reloj=l’orologio=🕰️;dulap=l’armoire=der Schrank=el armario=l’armadio',
    animale: 'cămilă=le chameau=das Kamel=el camello=il cammello=🐫;papagal=le perroquet=der Papagei=el loro=il pappagallo=🦜;balenă=la baleine=der Wal=la ballena=la balena=🐳;arici=le hérisson=der Igel=el erizo=il riccio=🦔;veveriță=l’écureuil=das Eichhörnchen=la ardilla=lo scoiattolo=🐿️;melc=l’escargot=die Schnecke=el caracol=la chiocciola=🐌;păianjen=l’araignée=die Spinne=la araña=il ragno=🕷️;capră=la chèvre=die Ziege=la cabra=la capra=🐐;delfin=le dauphin=der Delfin=el delfín=il delfino=🐬;pinguin=le pingouin=der Pinguin=el pingüino=il pinguino=🐧',
  };
  // întrebări de folosire, pe teme: [întrebarea, fr, fr greșite, de, de greșite, es, es greșite, it, it greșite, emoji]
  const FOLOSIRE = {
    salut: [
      ['Ce spui dimineața la școală?', 'Bonjour !', 'Bonne nuit !|Au revoir !|Merci !', 'Guten Morgen!', 'Gute Nacht!|Tschüss!|Danke!', '¡Buenos días!', '¡Buenas noches!|¡Adiós!|¡Gracias!', 'Buongiorno!', 'Buonanotte!|Arrivederci!|Grazie!', '🌅'],
      ['Ce spui când pleci?', 'Au revoir !', 'Bonjour !|Merci !|Bon appétit !', 'Auf Wiedersehen!', 'Hallo!|Danke!|Guten Appetit!', '¡Adiós!', '¡Hola!|¡Gracias!|¡Buen provecho!', 'Arrivederci!', 'Buongiorno!|Grazie!|Buon appetito!', '🖐️'],
      ['Ce spui seara, înainte de culcare?', 'Bonne nuit !', 'Bonjour !|Merci !|Salut !', 'Gute Nacht!', 'Guten Morgen!|Danke!|Hallo!', '¡Buenas noches!', '¡Buenos días!|¡Gracias!|¡Hola!', 'Buonanotte!', 'Buongiorno!|Grazie!|Prego!', '🌙'],
      ['Primești un cadou. Ce spui?', 'Merci !', 'Pardon !|Au revoir !|Non !', 'Danke!', 'Entschuldigung!|Tschüss!|Nein!', '¡Gracias!', '¡Perdón!|¡Adiós!|¡No!', 'Grazie!', 'Scusa!|Arrivederci!|No!', '🎁'],
      ['Cineva îți spune „mulțumesc”. Ce răspunzi?', 'De rien !', 'Bonsoir !|Ça va ?|Non !', 'Bitte schön!', 'Guten Abend!|Wie geht’s?|Nein!', '¡De nada!', '¡Buenas tardes!|¿Qué tal?|¡No!', 'Prego!', 'Buonasera!|Come stai?|No!', '😊'],
      ['Ai lovit pe cineva din greșeală. Ce spui?', 'Pardon !', 'Merci !|Bonjour !|Bravo !', 'Entschuldigung!', 'Danke!|Hallo!|Super!', '¡Perdón!', '¡Gracias!|¡Hola!|¡Bravo!', 'Scusa!', 'Grazie!|Ciao!|Bravo!', '😔'],
      ['Cum răspunzi la „Ce mai faci?”', 'Très bien, merci !', 'Je m’appelle Ana.|Au revoir !|J’ai huit ans.', 'Sehr gut, danke!', 'Ich heiße Ana.|Tschüss!|Ich bin acht.', '¡Muy bien, gracias!', 'Me llamo Ana.|¡Adiós!|Tengo ocho años.', 'Molto bene, grazie!', 'Mi chiamo Ana.|Arrivederci!|Ho otto anni.', '🙂'],
      ['Cum spui la masă înainte de a mânca?', 'Bon appétit !', 'Bonne nuit !|Pardon !|Salut !', 'Guten Appetit!', 'Gute Nacht!|Entschuldigung!|Hallo!', '¡Buen provecho!', '¡Buenas noches!|¡Perdón!|¡Hola!', 'Buon appetito!', 'Buonanotte!|Scusa!|Ciao!', '🍽️'],
    ],
    culori: [
      ['Ce culoare are banana?', 'jaune', 'bleu|vert|noir', 'gelb', 'blau|grün|schwarz', 'amarillo', 'azul|verde|negro', 'giallo', 'blu|verde|nero', '🍌'],
      ['Ce culoare are iarba?', 'vert', 'rouge|rose|gris', 'grün', 'rot|rosa|grau', 'verde', 'rojo|rosa|gris', 'verde', 'rosso|rosa|grigio', '🌿'],
      ['Ce culoare are cerul senin?', 'bleu', 'marron|jaune|noir', 'blau', 'braun|gelb|schwarz', 'azul', 'marrón|amarillo|negro', 'blu', 'marrone|giallo|nero', '🌤️'],
      ['Ce culoare are zăpada?', 'blanc', 'noir|vert|rouge', 'weiß', 'schwarz|grün|rot', 'blanco', 'negro|verde|rojo', 'bianco', 'nero|verde|rosso', '❄️'],
      ['Ce culoare are roșia coaptă?', 'rouge', 'bleu|violet|blanc', 'rot', 'blau|lila|weiß', 'rojo', 'azul|morado|blanco', 'rosso', 'blu|viola|bianco', '🍅'],
      ['Ce culoare are ciocolata?', 'marron', 'rose|blanc|bleu', 'braun', 'rosa|weiß|blau', 'marrón', 'rosa|blanco|azul', 'marrone', 'rosa|bianco|blu', '🍫'],
      ['Ce culoare are noaptea?', 'noir', 'jaune|blanc|orange', 'schwarz', 'gelb|weiß|orange', 'negro', 'amarillo|blanco|naranja', 'nero', 'giallo|bianco|arancione', '🌃'],
      ['Ce culoare are porcușorul?', 'rose', 'vert|bleu|noir', 'rosa', 'grün|blau|schwarz', 'rosa', 'verde|azul|negro', 'rosa', 'verde|blu|nero', '🐷'],
      ['Ce culoare are elefantul?', 'gris', 'rose|jaune|vert', 'grau', 'rosa|gelb|grün', 'gris', 'rosa|amarillo|verde', 'grigio', 'rosa|giallo|verde', '🐘'],
      ['Ce culoare are morcovul?', 'orange', 'bleu|blanc|violet', 'orange', 'blau|weiß|lila', 'naranja', 'azul|blanco|morado', 'arancione', 'blu|bianco|viola', '🥕'],
      ['Ce culoare are strugurele negru?', 'violet', 'jaune|vert|blanc', 'lila', 'gelb|grün|weiß', 'morado', 'amarillo|verde|blanco', 'viola', 'giallo|verde|bianco', '🍇'],
      ['Ce culoare are broasca?', 'vert', 'rouge|rose|blanc', 'grün', 'rot|rosa|weiß', 'verde', 'rojo|rosa|blanco', 'verde', 'rosso|rosa|bianco', '🐸'],
      ['roșu + galben = ?', 'orange', 'vert|violet|gris', 'orange', 'grün|lila|grau', 'naranja', 'verde|morado|gris', 'arancione', 'verde|viola|grigio', '🎨'],
      ['albastru + galben = ?', 'vert', 'orange|rose|marron', 'grün', 'orange|rosa|braun', 'verde', 'naranja|rosa|marrón', 'verde', 'arancione|rosa|marrone', '🎨'],
      ['roșu + albastru = ?', 'violet', 'vert|jaune|gris', 'lila', 'grün|gelb|grau', 'morado', 'verde|amarillo|gris', 'viola', 'verde|giallo|grigio', '🎨'],
      ['negru + alb = ?', 'gris', 'rose|orange|vert', 'grau', 'rosa|orange|grün', 'gris', 'rosa|naranja|verde', 'grigio', 'rosa|arancione|verde', '🎨'],
    ],
    familia: [
      ['Mama mamei mele este…', 'la grand-mère', 'la sœur|la tante|la cousine', 'die Großmutter', 'die Schwester|die Tante|die Cousine', 'la abuela', 'la hermana|la tía|la prima', 'la nonna', 'la sorella|la zia|la cugina', '👵'],
      ['Tatăl tatălui meu este…', 'le grand-père', 'le frère|l’oncle|le cousin', 'der Großvater', 'der Bruder|der Onkel|der Cousin', 'el abuelo', 'el hermano|el tío|el primo', 'il nonno', 'il fratello|lo zio|il cugino', '👴'],
      ['Fratele mamei mele este…', 'l’oncle', 'le père|le cousin|le grand-père', 'der Onkel', 'der Vater|der Cousin|der Großvater', 'el tío', 'el padre|el primo|el abuelo', 'lo zio', 'il padre|il cugino|il nonno', '👨'],
      ['Sora tatălui meu este…', 'la tante', 'la mère|la sœur|la grand-mère', 'die Tante', 'die Mutter|die Schwester|die Großmutter', 'la tía', 'la madre|la hermana|la abuela', 'la zia', 'la madre|la sorella|la nonna', '👩'],
      ['Mama și tata împreună sunt…', 'les parents', 'les enfants|les amis|les jumeaux', 'die Eltern', 'die Kinder|die Freunde|die Zwillinge', 'los padres', 'los niños|los amigos|los gemelos', 'i genitori', 'i bambini|gli amici|i gemelli', '👫'],
      ['Doi frați născuți în aceeași zi sunt…', 'les jumeaux', 'les parents|les cousins|les amis', 'die Zwillinge', 'die Eltern|die Cousins|die Freunde', 'los gemelos', 'los padres|los primos|los amigos', 'i gemelli', 'i genitori|i cugini|gli amici', '👯'],
    ],
    corpul: [
      ['Cu ce vedem?', 'les yeux', 'les oreilles|le nez|les pieds', 'die Augen', 'die Ohren|die Nase|die Füße', 'los ojos', 'las orejas|la nariz|los pies', 'gli occhi', 'le orecchie|il naso|i piedi', '👀'],
      ['Cu ce auzim?', 'les oreilles', 'les yeux|la bouche|les mains', 'die Ohren', 'die Augen|der Mund|die Hände', 'las orejas', 'los ojos|la boca|las manos', 'le orecchie', 'gli occhi|la bocca|le mani', '👂'],
      ['Cu ce mirosim?', 'le nez', 'la bouche|le dos|le genou', 'die Nase', 'der Mund|der Rücken|das Knie', 'la nariz', 'la boca|la espalda|la rodilla', 'il naso', 'la bocca|la schiena|il ginocchio', '👃'],
      ['Cu ce mâncăm?', 'la bouche', 'le nez|l’oreille|le pied', 'der Mund', 'die Nase|das Ohr|der Fuß', 'la boca', 'la nariz|la oreja|el pie', 'la bocca', 'il naso|l’orecchio|il piede', '👄'],
      ['Cu ce scriem?', 'la main', 'le pied|la tête|le dos', 'die Hand', 'der Fuß|der Kopf|der Rücken', 'la mano', 'el pie|la cabeza|la espalda', 'la mano', 'il piede|la testa|la schiena', '✍️'],
      ['Cu ce lovim mingea la fotbal?', 'le pied', 'la main|le nez|l’oreille', 'der Fuß', 'die Hand|die Nase|das Ohr', 'el pie', 'la mano|la nariz|la oreja', 'il piede', 'la mano|il naso|l’orecchio', '⚽'],
      ['Ce ne spălăm pe dinți?', 'les dents', 'les cheveux|les mains|les yeux', 'die Zähne', 'die Haare|die Hände|die Augen', 'los dientes', 'el pelo|las manos|los ojos', 'i denti', 'i capelli|le mani|gli occhi', '🪥'],
    ],
    mancare: [
      ['Ce bem dimineața, de la vacă?', 'le lait', 'le pain|la soupe|le sel', 'die Milch', 'das Brot|die Suppe|das Salz', 'la leche', 'el pan|la sopa|la sal', 'il latte', 'il pane|la zuppa|il sale', '🥛'],
      ['Ce fruct este galben și lung?', 'la banane', 'la pomme|la fraise|la cerise', 'die Banane', 'der Apfel|die Erdbeere|die Kirsche', 'el plátano', 'la manzana|la fresa|la cereza', 'la banana', 'la mela|la fragola|la ciliegia', '🍌'],
      ['Ce face albina?', 'le miel', 'le fromage|le pain|le jus', 'den Honig', 'den Käse|das Brot|den Saft', 'la miel', 'el queso|el pan|el zumo', 'il miele', 'il formaggio|il pane|il succo', '🐝'],
      ['Ce legumă iubesc iepurii?', 'la carotte', 'la glace|le gâteau|le chocolat', 'die Karotte', 'das Eis|der Kuchen|die Schokolade', 'la zanahoria', 'el helado|la tarta|el chocolate', 'la carota', 'il gelato|la torta|il cioccolato', '🐰'],
      ['Ce e rece și dulce, vara?', 'la glace', 'la soupe|le thé|le pain', 'das Eis', 'die Suppe|der Tee|das Brot', 'el helado', 'la sopa|el té|el pan', 'il gelato', 'la zuppa|il tè|il pane', '🍦'],
      ['Ce mâncăm la ziua de naștere?', 'le gâteau', 'le sel|le riz|l’oignon', 'der Kuchen', 'das Salz|der Reis|die Zwiebel', 'la tarta', 'la sal|el arroz|la cebolla', 'la torta', 'il sale|il riso|la cipolla', '🎂'],
      ['Ce fruct e acru și galben?', 'le citron', 'la fraise|la banane|la pêche', 'die Zitrone', 'die Erdbeere|die Banane|der Pfirsich', 'el limón', 'la fresa|el plátano|el melocotón', 'il limone', 'la fragola|la banana|la pesca', '🍋'],
    ],
    scoala: [
      ['Cu ce tăiem hârtia?', 'les ciseaux', 'la colle|la règle|la gomme', 'die Schere', 'der Kleber|das Lineal|der Radiergummi', 'las tijeras', 'el pegamento|la regla|la goma', 'le forbici', 'la colla|il righello|la gomma', '✂️'],
      ['Cu ce ștergem o greșeală?', 'la gomme', 'la colle|le stylo|le livre', 'der Radiergummi', 'der Kleber|der Kugelschreiber|das Buch', 'la goma', 'el pegamento|el bolígrafo|el libro', 'la gomma', 'la colla|la penna|il libro', '🧽'],
      ['Cu ce tragem o linie dreaptă?', 'la règle', 'la gomme|les ciseaux|la colle', 'das Lineal', 'der Radiergummi|die Schere|der Kleber', 'la regla', 'la goma|las tijeras|el pegamento', 'il righello', 'la gomma|le forbici|la colla', '📏'],
      ['Unde ținem creioanele?', 'la trousse', 'la fenêtre|la porte|la chaise', 'das Federmäppchen', 'das Fenster|die Tür|der Stuhl', 'el estuche', 'la ventana|la puerta|la silla', 'l’astuccio', 'la finestra|la porta|la sedia', '🧰'],
      ['Ce ducem în spate la școală?', 'le cartable', 'le tableau|la table|la fenêtre', 'die Schultasche', 'die Tafel|der Tisch|das Fenster', 'la mochila', 'la pizarra|la mesa|la ventana', 'lo zaino', 'la lavagna|il tavolo|la finestra', '🎒'],
      ['Pe ce scrie învățătoarea cu creta?', 'le tableau', 'le cahier|la gomme|la chaise', 'die Tafel', 'das Heft|der Radiergummi|der Stuhl', 'la pizarra', 'el cuaderno|la goma|la silla', 'la lavagna', 'il quaderno|la gomma|la sedia', '🧑‍🏫'],
    ],
  };
  const COD = { franceza: 1, germana: 2, spaniola: 3, italiana: 4 };
  for (const [materia, col] of Object.entries(COD)) {
    for (const [tema, text] of Object.entries(FD)) {
      const rand = text.split(';').map((r) => r.split('='));
      const vocab = rand.map((r) => [r[col], r[0], r[5] || ''].join('=')).join(';');
      for (const clasa of [1, 2, 3, 4]) {
        const id = `${clasa}-${materia}-${tema}`;
        if (!L.gaseste(id)) continue;
        L.extinde(id, ...S.vocab(vocab, materia));
        const f = FOLOSIRE[tema];
        if (f) L.extinde(id, f.map((r) => [r[0], r[2 * col - 1], r[2 * col], r[9]]));
      }
    }
  }
})();
