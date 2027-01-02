// ❓ „Cum se joacă”: prezentarea de la prima deschidere a fiecărui joc (cerută de Flavian: copilul trebuie să știe
// ce are de făcut, cum se mișcă, ce învață și de ce). Sursa unică: textele de aici le arată public/js/tutorial.mjs,
// le citește Kooli (doar cu vocea înregistrată, niciodată vocea dispozitivului) și le adună pentru înregistrare
// scripts/voci-texte.mjs (`colecteaza tutoriale`). Lista jocurilor și unde se deschid: docs/tutoriale-jocuri.md.
//
// Fiecare joc: { titlu, icon, poveste, scop, cum, taste?, inveti, pasi? }
//  - poveste: o propoziție-cârlig (cine are nevoie de ajutorul tău); fără violență, fără vânzare, fără „nu rata ziua”;
//  - scop: 🎯 ce ai de făcut (ce înseamnă să câștigi);
//  - cum: 🕹️ cum te miști / cum joci pe telefon (atingi, tragi, joystick); taste: pe calculator (dacă e altfel);
//  - inveti: 🧠 ce înveți, cinstit și concret;
//  - pasi: 2–4 pași arătați pe ecran ({ ic, text, tinta?: selector CSS al butonului adevărat de luminat });
//  - mic: true la jocurile celor de 3–6 ani (propoziții și mai scurte, imagini mari: `poze`).
// Scriem cu „tu”, propoziții scurte, pentru copii de 6–10 ani (la cei mici: 3–6 ani).

const T = {
  // ============================================================== 🎲 Jocurile clasei (public/games/*, acasă și la școală)
  'academia-cuvintelor': {
    titlu: 'Academia Cuvintelor', icon: '🎓',
    poveste: 'Bipo a ascuns niște cuvinte și te roagă să le găsești.',
    scop: 'Răspunde bine la întrebări și descoperi cuvântul ascuns, literă cu literă.',
    cum: 'Atingi răspunsul pe care îl crezi bun.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi limba română: litere, silabe și cuvinte.',
    pasi: [
      { ic: '🔤', text: 'Sus vezi ghicitoarea și liniuțele cuvântului.' },
      { ic: '✅', text: 'Un răspuns bun îți arată o literă nouă.' },
      { ic: '🏆', text: 'Cine descoperă primul cuvintele câștigă.' },
    ],
  },
  'atelierul-logicii': {
    titlu: 'Atelierul de Logică', icon: '🤖',
    poveste: 'Un roboțel are nevoie de piese ca să pornească.',
    scop: 'Rezolvă probleme de logică și construiește robotul întreg.',
    cum: 'Te uiți la șir sau la balanță și atingi răspunsul bun.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Înveți să vezi modele, să găsești intrusul și să gândești pas cu pas.',
    pasi: [
      { ic: '🔍', text: 'Privește atent: ce se repetă? Ce nu se potrivește?' },
      { ic: '🔩', text: 'Fiecare răspuns bun adaugă o piesă la robot.' },
      { ic: '💡', text: 'Ai greșit? Citește explicația, apoi mergi mai departe.' },
    ],
  },
  'edu-olympics': {
    titlu: 'Edu Olympics', icon: '🏅',
    poveste: 'Iepu te-a înscris la Olimpiada isteților.',
    scop: 'Câștigă medalii la sprint, la săritură și la aruncarea suliței.',
    cum: 'Răspunzi corect și repede: așa alergi, sari și arunci.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi ce ai învățat la școală și înveți să rămâi calm când e grabă.',
    pasi: [
      { ic: '🏃', text: 'La sprint, fiecare răspuns bun e un pas spre linia de sosire.' },
      { ic: '🤸', text: 'La săritură, stacheta urcă. Răspunde bine ca s-o treci.' },
      { ic: '🥇', text: 'La fiecare probă primești o medalie.' },
    ],
  },
  elasticul: {
    titlu: 'Elasticul', icon: '🤸',
    poveste: 'Copiii din curte te-au chemat la elastic.',
    scop: 'Sari elasticul de la glezne până la gât.',
    cum: 'Răspunzi bine de două ori la rând și elasticul urcă.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi răspunsurile sigure, fără grabă, la materiile alese.',
    pasi: [
      { ic: '✌️', text: 'Două răspunsuri bune la rând: treci mai sus.' },
      { ic: '🔁', text: 'Te-ai încurcat? O iei de la capăt la aceeași înălțime.' },
    ],
  },
  'escape-classroom': {
    titlu: 'Escape Classroom', icon: '🚪',
    poveste: 'Ușa clasei s-a încuiat cu trei lacăte.',
    scop: 'Aflați codurile și deschideți toate lacătele.',
    cum: 'Discutați împreună și atingeți răspunsul ales.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Înveți să lucrezi în echipă și să explici de ce crezi că un răspuns e bun.',
    pasi: [
      { ic: '🔢', text: 'Fiecare răspuns bun dezvăluie o cifră din cod.' },
      { ic: '🔓', text: 'Trei lacăte deschise și ați evadat!' },
    ],
  },
  fazan: {
    titlu: 'Fazan', icon: '🐓',
    poveste: 'Cocoșul Fazan vrea să vadă cine e cel mai atent.',
    scop: 'Nu aduna literele F, A, Z, A, N.',
    cum: 'Pe rând, fiecare atinge răspunsul la întrebarea lui.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi cuvintele și materiile alese și înveți să aștepți rândul tău.',
    pasi: [
      { ic: '⏳', text: 'Ai câteva secunde pentru fiecare întrebare.' },
      { ic: '🔤', text: 'Răspuns greșit: primești o literă din FAZAN.' },
    ],
  },
  'matematica-aventurilor': {
    titlu: 'Matematica Aventurilor', icon: '💰',
    poveste: 'Cifo a desenat o hartă spre o comoară ascunsă.',
    scop: 'Ajungi primul la comoara 💎.',
    cum: 'Fiecare calcul bun te duce un pas pe hartă.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi socotitul: adunări, scăderi, înmulțiri, pe clasa ta.',
    pasi: [
      { ic: '🌀', text: 'Pe portal, un răspuns bun te mută doi pași.' },
      { ic: '🕳️', text: 'Pe capcană, o greșeală te trage un pas înapoi.' },
    ],
  },
  'nu-te-supara-frate': {
    titlu: 'Nu te supăra, frate!', icon: '🎲',
    poveste: 'Pionii tăi vor să ajungă acasă înainte de seară.',
    scop: 'Adu-ți primul ambii pioni acasă.',
    cum: 'Răspunzi bine, dai cu zarul, apoi atingi pionul pe care îl muți.',
    taste: 'Pe calculator dai clic pe răspuns și pe pion.',
    inveti: 'Numeri pe tablă, exersezi materiile alese și înveți să pierzi frumos.',
    pasi: [
      { ic: '✅', text: 'Doar după un răspuns bun dai cu zarul.' },
      { ic: '🎲', text: 'Muți atâtea locuri câte arată zarul.' },
      { ic: '6️⃣', text: 'Ai dat 6? Mai răspunzi o dată!' },
    ],
  },
  'pictorii-isteti': {
    titlu: 'Pictorii isteți', icon: '🎨',
    poveste: 'Penso are o planșă albă și te roagă s-o picteze împreună cu tine.',
    scop: 'Termină primul tot desenul.',
    cum: 'Atingi răspunsul bun și pensula pictează singură o bucată.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi materiile alese și vezi cum fiecare răspuns bun face ceva frumos.',
    pasi: [
      { ic: '🖌️', text: 'Un răspuns bun pictează o bucată din desen.' },
      { ic: '🖼️', text: 'Toate bucățile pictate: tabloul e gata!' },
    ],
  },
  'quiz-arena': {
    titlu: 'Quiz Arena', icon: '🏟️',
    poveste: 'În arenă, publicul așteaptă cel mai isteț concurent.',
    scop: 'Strânge cele mai multe puncte în toate rundele.',
    cum: 'Citești întrebarea și atingi o singură dată răspunsul.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi materiile alese și înveți să te gândești înainte să apeși.',
    pasi: [
      { ic: '⚡', text: 'Primul răspuns bun ia cele mai multe puncte.' },
      { ic: '🤔', text: 'Ai o singură încercare pe rundă: gândește-te întâi.' },
    ],
  },
  'ratele-si-vanatorii': {
    titlu: 'Rațele și vânătorii', icon: '🦆',
    poveste: 'Rățușca ta vrea să sară peste mingi, ca la joaca din curte.',
    scop: 'Ajută rața să sară peste 10 mingi.',
    cum: 'Când zboară mingea, atingi repede răspunsul bun și rața sare.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi răspunsurile rapide la materiile alese.',
    pasi: [
      { ic: '⚽', text: 'Mingea zboară cât timp te gândești.' },
      { ic: '❤️', text: 'Rața are 3 vieți. Ai grijă de ele!' },
    ],
  },
  sarpele: {
    titlu: 'Șarpele', icon: '🐍',
    poveste: 'Șarpele tău e flămând și mănâncă doar fructul cu răspunsul bun.',
    scop: 'Strânge 10 puncte, adică 10 fructe cu răspunsul corect.',
    cum: 'Conduci șarpele cu săgețile de lângă tablă.',
    taste: 'Pe calculator: săgețile sau tastele W A S D.',
    inveti: 'Citești întrebarea, alegi răspunsul și îți plănuiești drumul.',
    pasi: [
      { ic: '❓', text: 'Sus e întrebarea. Fiecare fruct e un răspuns: A, B, C sau D.' },
      { ic: '⬅️', text: 'Apasă săgețile ca să schimbi direcția.' },
      { ic: '🍎', text: 'Fructul bun te face mai lung. Cel greșit, mai scurt.' },
    ],
  },
  sotron: {
    titlu: 'Șotron', icon: '👣',
    poveste: 'Pe asfalt e desenat un șotron care duce până la Cer.',
    scop: 'Sari din căsuță în căsuță până la CER.',
    cum: 'Fiecare răspuns bun aruncă piatra în căsuța următoare.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi materiile alese și numărul căsuțelor, pas cu pas.',
    pasi: [
      { ic: '🪨', text: 'Răspuns bun: piatra cade în căsuța următoare.' },
      { ic: '☁️', text: 'Primul care ajunge la CER câștigă.' },
    ],
  },
  spanzuratoarea: {
    titlu: 'Ghicește cuvântul', icon: '🔤',
    poveste: 'Un om de zăpadă vrea să afle cuvântul tainic.',
    scop: 'Ghicește cuvântul literă cu literă.',
    cum: 'Atingi pe rând câte o literă de pe tastatura de pe ecran.',
    taste: 'Pe calculator poți scrie litera cu tastatura.',
    inveti: 'Exersezi scrierea corectă a cuvintelor din lecții.',
    pasi: [
      { ic: '💡', text: 'Indiciul de sus îți spune ce cuvânt cauți.' },
      { ic: '⛄', text: 'O literă greșită îi adaugă o bucată omului de zăpadă.' },
    ],
  },
  statuile: {
    titlu: 'Statuile', icon: '🗿',
    poveste: 'Muzica pornește, iar statuile prind viață.',
    scop: 'Îngheață în poza răspunsului bun când se oprește muzica.',
    cum: 'Dansezi cât e verde. La roșu, stai nemișcat în poza aleasă.',
    inveti: 'Te miști, asculți atent și exersezi materiile alese.',
    pasi: [
      { ic: '💚', text: 'Verde și muzică: dansează!' },
      { ic: '🔴', text: 'Roșu: STATUI! Alege poza răspunsului bun.' },
    ],
  },
  'tara-tara': {
    titlu: 'Țară, țară, vrem ostași!', icon: '⚔️',
    poveste: 'Două echipe se cheamă la întrecere, ca în curtea școlii.',
    scop: 'Răspunde corect înaintea celuilalt și câștigă runda pentru echipa ta.',
    cum: 'Atingi repede răspunsul bun pe jumătatea ta de ecran.',
    taste: 'Pe calculator dai clic pe răspuns.',
    inveti: 'Exersezi toate materiile clasei tale, cu viteză și atenție.',
    pasi: [
      { ic: '🆚', text: 'Fiecare are jumătatea lui de ecran.' },
      { ic: '⚡', text: 'Cine răspunde primul corect ia punctul.' },
    ],
  },
  'tari-orase': {
    titlu: 'Țări, orașe, ape, munți', icon: '🗺️',
    poveste: 'Globi a ales o literă și pornește cronometrul.',
    scop: 'Completează toate categoriile cu litera aleasă și strigă STOP!',
    cum: 'Pentru fiecare categorie atingi cuvântul care începe cu litera.',
    taste: 'Pe calculator dai clic pe cuvânt.',
    inveti: 'Înveți nume de țări, orașe, ape, munți, animale și plante.',
    pasi: [
      { ic: '🔠', text: 'Sus vezi litera rundei.' },
      { ic: '⚠️', text: 'Atenție la capcane: unele cuvinte au altă literă!' },
    ],
  },
  vapoare: {
    titlu: 'Vapoare', icon: '🚢',
    poveste: 'Pe marea celuilalt se ascund patru vapoare.',
    scop: 'Scufundă primul toate vapoarele celuilalt.',
    cum: 'Atingi o căsuță de pe marea lui, apoi răspunzi la întrebare.',
    taste: 'Pe calculator dai clic pe căsuță și pe răspuns.',
    inveti: 'Înveți coordonatele (literă și cifră, ca C4) și exersezi materiile alese.',
    pasi: [
      { ic: '🎯', text: 'Alege o căsuță, de exemplu C4.' },
      { ic: '🔥', text: 'Răspuns bun: tragi! Focul 🔥 înseamnă lovit, picătura 💦 înseamnă apă.' },
    ],
  },
  'x-si-0': {
    titlu: 'X și 0', icon: '❌',
    poveste: 'Ca pe ultima pagină a caietului, dar cu întrebări.',
    scop: 'Fă primul o linie de 3 semne.',
    cum: 'Atingi o căsuță liberă, apoi răspunzi corect ca s-o câștigi.',
    taste: 'Pe calculator dai clic pe căsuță și pe răspuns.',
    inveti: 'Gândești strategic și exersezi materiile alese.',
    pasi: [
      { ic: '⬜', text: 'Alege o căsuță liberă.' },
      { ic: '✅', text: 'Răspuns bun: semnul tău rămâne acolo.' },
      { ic: '➖', text: 'Trei semne pe o linie și ai câștigat.' },
    ],
  },

  // ============================================================== 🏠 Jocurile aplicației pentru acasă (familie.js)
  oras: {
    titlu: 'Orașul sKOOLplay', icon: '🏙️',
    poveste: 'Oamenii din oraș au nevoie de ajutor: brutarul, poștașul, doctorul și mulți alții.',
    scop: 'Lucrezi în meserii, faci misiuni și aduni stele ⭐ pentru oraș.',
    cum: 'Ții joystick-ul în sus ca să mergi și îl tragi în lateral ca să cotești. Oprești în cercul galben din fața unei clădiri.',
    taste: 'Pe calculator: săgețile sau W A S D. M deschide harta, J lista de misiuni.',
    inveti: 'Te orientezi pe hartă, înveți regulile de circulație și răspunzi la întrebări pe măsura clasei tale.',
    pasi: [
      { ic: '🎯', text: 'Aici scrie mereu ce ai de făcut acum și de ce.', tinta: '.oras-scop' },
      { ic: '🕹️', text: 'Cu joystick-ul conduci mașina (pe calculator, cu săgețile).', tinta: '.lume-joy' },
      { ic: '🧡', text: 'Săgeata portocalie de deasupra mașinii îți arată drumul. Harta mică arată unde ești.', tinta: '.om-harta' },
      { ic: '📋', text: 'Aici alegi o misiune: un colet, un pasager, o cursă…', tinta: '.om-btn' },
    ],
  },
  lume: {
    titlu: 'Lumea Cuburilor', icon: '🏗️',
    poveste: 'Ai o insulă doar a ta, care așteaptă să fie construită.',
    scop: 'Construiește-ți insula cub cu cub și rezolvă provocările de construcție.',
    cum: 'La „Construiește” rotești macheta cu degetul și atingi ca să pui sau să sapi. La „Explorează” mergi cu joystick-ul.',
    taste: 'Pe calculator: W A S D sau săgețile, Space ca să sari, clic ca să pui sau să sapi.',
    inveti: 'Înveți forme, simetrie și să plănuiești o construcție. Cuburile noi le câștigi răspunzând la întrebări.',
    pasi: [
      { ic: '🧱', text: 'Alege un cub de jos și atinge locul unde îl pui.' },
      { ic: '⛏️', text: 'Cuburi noi aduci din mină, cu răspunsuri bune.' },
      { ic: '📜', text: 'Provocările îți dau idei de construit.' },
    ],
  },
  mina: {
    titlu: 'Mina din Lumea Cuburilor', icon: '⛏️',
    poveste: 'Adânc în mină sunt cuburi rare pentru insula ta.',
    scop: 'Sapă cuburi noi răspunzând bine la întrebări.',
    cum: 'Citești întrebarea și atingi răspunsul bun. Fiecare răspuns bun sapă un cub.',
    inveti: 'Exersezi lecțiile clasei tale.',
  },
  traseu: {
    titlu: 'Traseul cu obstacole', icon: '🏃',
    poveste: 'Sub platforme e lavă, iar drapelul de la capăt te așteaptă.',
    scop: 'Ajungi la capătul traseului fără să cazi în lavă.',
    cum: 'Mergi cu joystick-ul și sari cu butonul ⤒. Tragi cu degetul ca să rotești camera.',
    taste: 'Pe calculator: săgețile sau W A S D, Space ca să sari.',
    inveti: 'Îți antrenezi atenția și răbdarea. La fiecare steguleț 🚩 răspunzi la o întrebare.',
    pasi: [
      { ic: '🕹️', text: 'Joystick-ul te duce înainte și în lateral (pe calculator, săgețile).', tinta: '.lume-joy' },
      { ic: '⤒', text: 'Cu butonul ⤒ sari (pe calculator, cu Space).', tinta: '.lume-sari' },
      { ic: '🚩', text: 'La drapel răspunzi la o întrebare. Dacă aluneci, revii la ultimul drapel.' },
    ],
  },
  'traseu-meu': {
    titlu: 'Traseul meu', icon: '🛠️',
    poveste: 'Prietenii tăi caută un traseu nou și greu.',
    scop: 'Construiește un traseu și joacă-l cu prietenii.',
    cum: 'Alegi o piesă și atingi locul unde o pui. Apoi îl încerci tu primul.',
    inveti: 'Înveți să proiectezi ceva și să-l verifici până merge.',
  },
  sah: {
    titlu: 'Școala de șah', icon: '♟️',
    poveste: 'Poni, căluțul de șah, deschide școala, iar Kooli vine la ore cu tine.',
    scop: 'Înveți piesele pas cu pas și iei centurile, de la albă la neagră.',
    cum: 'Atingi o piesă, apoi atingi căsuța unde o muți.',
    taste: 'Pe calculator dai clic pe piesă și pe căsuță.',
    inveti: 'Înveți să gândești înainte să muți și să vezi ce face celălalt.',
    pasi: [
      { ic: '📚', text: 'Începi cu prima lecție a treptei tale.' },
      { ic: '👆', text: 'Atingi piesa, apoi locul unde merge.' },
      { ic: '🥋', text: 'Lecțiile terminate îți aduc centura următoare.' },
    ],
  },
  culori: {
    titlu: 'Bătălia Culorilor', icon: '💦',
    poveste: 'Parcul e plin de noroi și de monștri din baloane care vor doar să se joace.',
    scop: 'Curăță parcul cu stropitoarea și spală toate petele.',
    cum: 'Mergi cu joystick-ul, ochești cu ținta din mijloc și atingi butonul de stropit.',
    taste: 'Pe calculator: W A S D ca să mergi, mouse-ul ca să ochești, clic ca să stropești.',
    inveti: 'La Laboratorul lui Labo răspunzi la întrebări și câștigi stropitori noi. În parc îți antrenezi reflexele.',
    pasi: [
      { ic: '🧪', text: 'La laborator răspunzi la întrebări și câștigi bănuți.' },
      { ic: '💦', text: 'În parc, ținta stropită se spală și pleacă fericită.' },
    ],
  },
  cartile: {
    titlu: 'Cărțile lui Kooli', icon: '🃏',
    poveste: 'Kooli, Bipo și Sclipi te așteaptă la masa cu cărți.',
    scop: 'Joci Război, Macao, Șeptică sau Patru culori și încerci să câștigi partida.',
    cum: 'Atingi cartea pe care o pui jos. Kooli îți explică regulile pas cu pas.',
    inveti: 'Compari, aduni și numeri punctele. Înveți reguli și răbdarea de a aștepta rândul.',
    pasi: [
      { ic: '📜', text: 'Alege un joc. Prima dată îți arată regulile.' },
      { ic: '🔢', text: 'La fiecare rundă spui cine câștigă sau câte cărți iei.' },
    ],
  },
  'scoala-jocuri': {
    titlu: 'Școala jocurilor', icon: '🎓',
    poveste: 'Kooli știe jocurile pe care le joacă bunicii și vrea să te învețe și pe tine.',
    scop: 'Înveți domino și Sudoku, apoi joci cu Kooli și iei insigna fiecărui joc.',
    cum: 'La domino potrivești piesele, iar la Sudoku pui numerele care lipsesc.',
    inveti: 'Numeri, potrivești și gândești pas cu pas.',
    pasi: [
      { ic: '📜', text: 'Începi cu „Cum se joacă?”: lecțiile pas cu pas.' },
      { ic: '🁫', text: 'Apoi joci cu Kooli, nivel cu nivel.' },
    ],
  },
  kooliland: {
    titlu: 'Kooliland', icon: '🏝️',
    poveste: 'Pe insulele din Kooliland, fiecare Kooli își caută locul lui.',
    scop: 'Pui câte un Kooli pe fiecare rând, pe fiecare coloană și în fiecare zonă colorată.',
    cum: 'Atingi o căsuță o dată pentru ✕ și încă o dată pentru Kooli. Doi Kooli nu se ating, nici pe colț.',
    inveti: 'Logică și atenție: tragi concluzii pas cu pas, fără să ghicești.',
    pasi: [
      { ic: '📜', text: 'Începi cu „Cum se joacă?”: câte o lecție pentru fiecare regulă.' },
      { ic: '💡', text: 'Dacă te încurci, „Ajutor cu Kooli” îți arată pasul următor și de ce.' },
    ],
  },
  codare: {
    titlu: 'Codez cu Kooli', icon: '🧩',
    poveste: 'Mașinuța, roboțelul și creionul lui Kooli fac doar ce le spui tu, cu blocuri.',
    scop: 'Pui blocurile în ordine, ca mașinuța să ajungă la garaj și roboțelul să danseze.',
    cum: 'Atingi un bloc ca să intre în program, apoi apeși ▶ Pornește și vezi ce se întâmplă.',
    inveti: 'Înveți să programezi pas cu pas: ordinea comenzilor, repetarea, condițiile și blocurile tale.',
    pasi: [
      { ic: '📖', text: 'Fiecare capitol începe cu o lecție scurtă: Kooli îți arată blocul nou.' },
      { ic: '🧩', text: 'Atinge blocurile ca să faci programul. Linia galbenă arată unde intră următorul.' },
      { ic: '▶️', text: 'Apasă Pornește. Dacă nu merge, schimbă un bloc și încearcă iar.' },
    ],
  },
  gradina: {
    titlu: 'Grădina mea', icon: '🌱',
    poveste: 'Frunzi are semințe noi și te roagă să ai grijă de ele.',
    scop: 'Crește plantele lunii până le culegi.',
    cum: 'Alegi un strat și uzi cu răspunsuri bune. Apoi culegi ce a crescut.',
    inveti: 'Înveți cum cresc plantele și exersezi lecțiile clasei tale.',
    pasi: [
      { ic: '🌰', text: 'Pune o sămânță într-un strat gol.' },
      { ic: '💧', text: 'Fiecare răspuns bun udă planta.' },
      { ic: '🧺', text: 'Când e gata, o culegi.' },
    ],
  },
  sporturi: {
    titlu: 'Ești arbitru!', icon: '🏅',
    poveste: 'Iepu are nevoie de un arbitru corect la meci.',
    scop: 'Afli regulile sporturilor și decizi corect ce se întâmplă în meci.',
    cum: 'Citești cartonașele cu reguli, apoi atingi decizia ta pentru fiecare fază.',
    inveti: 'Înveți regulile sporturilor și ce înseamnă un joc cinstit.',
  },
  meserii: {
    titlu: 'De-a meseriile', icon: '👷',
    poveste: 'Doctorul, pompierul și pilotul au nevoie de un ajutor isteț.',
    scop: 'Alege o meserie și fă o tură de lucru până la capăt.',
    cum: 'Atingi meseria, apoi rezolvi sarcinile una câte una.',
    inveti: 'Afli ce fac oamenii la muncă și exersezi lecțiile în situații adevărate.',
  },
  animale: {
    titlu: 'Animăluțele mele', icon: '🥚',
    poveste: 'Un ou așteaptă căldura ta ca să clocească.',
    scop: 'Clocește un animăluț și ai grijă de el să crească.',
    cum: 'Alegi un ou, apoi îl hrănești și te joci cu animăluțul.',
    inveti: 'Înveți să ai grijă de cineva în fiecare zi. Hrana o câștigi la lecții.',
  },
  magazin: {
    titlu: 'Magazinul meu', icon: '🏪',
    poveste: 'Clienții intră în magazinul tău și au nevoie de rest.',
    scop: 'Servește clienții și dă-le restul corect.',
    cum: 'Atingi bancnotele și monedele ca să dai restul, apoi confirmi.',
    inveti: 'Înveți banii: lei și bani, adunarea și scăderea.',
  },
  piese: {
    titlu: 'Piese de construit', icon: '🔧',
    poveste: 'Inginerii orașului au nevoie de cineva care citește bine un plan.',
    scop: 'Construiește pas cu pas după plan sau inventează o construcție a ta.',
    cum: 'Tragi piesa din tavă pe masă. O atingi ca s-o rotești.',
    taste: 'Pe calculator tragi cu mouse-ul.',
    inveti: 'Citești un plan, numeri piese și înveți cum se țin lucrurile unele pe altele.',
  },
  atelier: {
    titlu: 'Atelierul de pictură', icon: '🎨',
    poveste: 'Planșele albe așteaptă culorile tale.',
    scop: 'Pictează o planșă și păstreaz-o în „Picturile mele”.',
    cum: 'Alegi o culoare, apoi pictezi cu degetul. Pensula cuminte nu iese din contur.',
    taste: 'Pe calculator pictezi cu mouse-ul.',
    inveti: 'Înveți culorile, răbdarea și mâna sigură. Cu „Pictez cu întrebări” exersezi și lecțiile.',
  },
  muzeu: {
    titlu: 'Muzeul meu', icon: '🏛️',
    poveste: 'Kooli te așteaptă la intrarea în muzeu, iar dinozaurii au povești de spus.',
    scop: 'Vizitează sălile, ascultă povestea exponatelor și răspunde la întrebări.',
    cum: 'Atingi o sală, apoi un exponat ca să-i afli povestea.',
    inveti: 'Afli lucruri adevărate despre dinozauri, animale, plante, roci și spațiu.',
  },
  scriem: {
    titlu: 'Scriem', icon: '✍️',
    poveste: 'Literele mari vor să fie scrise frumos.',
    scop: 'Urmărește litera cu degetul, apoi apasă „Verifică”.',
    cum: 'Tragi cu degetul pe linia literei, de la punctul de start.',
    taste: 'Pe calculator scrii cu mouse-ul.',
    inveti: 'Înveți să scrii literele și cifrele de mână.',
  },
  rapide: {
    titlu: 'Întrebări rapide', icon: '⚡',
    poveste: 'Kooli a pregătit întrebări din lecțiile tale.',
    scop: 'Răspunde la cât mai multe întrebări bune.',
    cum: 'Citești întrebarea și atingi răspunsul. Difuzorul 🔊 o citește cu voce tare.',
    inveti: 'Repeți lecțiile clasei tale.',
  },
  'kooli-intrebari': {
    titlu: 'Întrebări cu Kooli', icon: '🔥',
    poveste: 'Kooli vrea să se întreacă prietenește cu tine.',
    scop: 'Răspunde mai bine decât Kooli și treci la nivelul următor.',
    cum: 'Atingi răspunsul bun cât mai repede.',
    inveti: 'Repeți lecțiile și înveți să câștigi și să pierzi frumos.',
  },
  duel: {
    titlu: 'Duel', icon: '⚔️',
    poveste: 'Un prieten sau un părinte te provoacă la un duel prietenos.',
    scop: 'Răspunde corect și repede la mai multe întrebări decât celălalt.',
    cum: 'Fiecare pe telefonul lui atinge răspunsul bun.',
    inveti: 'Repeți lecțiile din domeniul ales și înveți să joci cinstit.',
  },

  // ============================================================== 🧸 Acasă, 3–6 ani (/mici)
  'mici-gandesc': { mic: true, titlu: 'Gândesc', icon: '🧩', poze: '🔵🔺🟩', poveste: 'Kooli are ghicitori pentru tine.', scop: 'Atinge poza bună.', cum: 'Asculți și atingi.', inveti: 'Forme, culori, mare și mic.' },
  'mici-numaram': { mic: true, titlu: 'Numărăm', icon: '🔢', poze: '🍎🍎🍎', poveste: 'Kooli vrea să numere cu tine.', scop: 'Numără și atinge cifra.', cum: 'Atingi fiecare lucru, apoi cifra.', inveti: 'Numărăm până la 10.' },
  'mici-animale': { mic: true, titlu: 'Animale', icon: '🐾', poze: '🐶🐮🦖', poveste: 'Animalele vor să te salute.', scop: 'Atinge un animal și ascultă-l.', cum: 'Atingi poza.', inveti: 'Numele și glasul animalelor.' },
  'mici-povesti': { mic: true, titlu: 'Povești', icon: '📖', poze: '📖👂', poveste: 'Kooli îți citește o carte.', scop: 'Ascultă povestea.', cum: 'Atingi cartea. Paginile se dau singure.', inveti: 'Asculți și înțelegi o poveste.' },
  'mici-colorez': { mic: true, titlu: 'Colorăm', icon: '🎨', poze: '🖌️🌈', poveste: 'Planșa e albă și așteaptă culori.', scop: 'Colorează planșa.', cum: 'Atingi o culoare, apoi desenul.', inveti: 'Culorile și mâna sigură.' },
  'mici-joaca': { mic: true, titlu: 'Joacă', icon: '🎪', poze: '🧩🥁🐸', poveste: 'Kooli are șapte jocuri pentru tine.', scop: 'Alege un joc.', cum: 'Atingi o poză mare.', inveti: 'Joaca te face isteț.' },
  'mici-atelier': { mic: true, titlu: 'Construim', icon: '🧱', poze: '🧱🏠🚂', poveste: 'Iepurașul visează o căsuță.', scop: 'Construiește cu piese mari.', cum: 'Tragi piesa cu degetul.', inveti: 'Forme, echilibru, răbdare.' },
  'mici-cercetas': { mic: true, titlu: 'Cercetaș', icon: '🏕️', poze: '🏕️🌲🧭', poveste: 'Kooli pleacă în pădure, ca un cercetaș.', scop: 'Învață cum să fii în siguranță afară.', cum: 'Privești desenele și atingi răspunsul.', inveti: 'Siguranța afară și grija de natură.' },
  'mici-experimente': { mic: true, titlu: 'Experimente', icon: '🧪', poze: '🧪💧🧊', poveste: 'Labo are un experiment pentru tine.', scop: 'Ghicește ce se va întâmpla.', cum: 'Tragi lucrurile în pahar.', inveti: 'Apa, gheața, culorile.' },
  'mici-codare': { mic: true, titlu: 'Codăm', icon: '🚗', poze: '🚗➡️🏠', poveste: 'Mașinuța vrea să ajungă acasă.', scop: 'Arată-i drumul cu săgeți.', cum: 'Atingi săgețile și pornești.', inveti: 'Ordinea pașilor.' },
  'mici-joaca-puzzle': { mic: true, titlu: 'Puzzle-ul care sună', icon: '🧩', poze: '🧩🔔', poveste: 'Poza s-a rupt în bucăți.', scop: 'Pune bucățile la loc.', cum: 'Tragi bucata la locul ei.', inveti: 'Forme și atenție.' },
  'mici-joaca-umbra': { mic: true, titlu: 'Umbra cui e?', icon: '🌑', poze: '🌑🐘', poveste: 'O umbră s-a pierdut.', scop: 'Găsește a cui e umbra.', cum: 'Atingi poza.', inveti: 'Privești forma.' },
  'mici-joaca-perechi': { mic: true, titlu: 'Perechi cu sunet', icon: '🃏', poze: '🃏🃏', poveste: 'Pozele s-au ascuns sub cartonașe.', scop: 'Găsește perechile.', cum: 'Atingi două cartonașe.', inveti: 'Ții minte.' },
  'mici-joaca-orchestra': { mic: true, titlu: 'Orchestra', icon: '🥁', poze: '🥁🎺🎹', poveste: 'Orchestra are nevoie de tine.', scop: 'Cântă cu instrumentele.', cum: 'Atingi un instrument.', inveti: 'Ritm și sunete.' },
  'mici-joaca-miscare': { mic: true, titlu: 'Mișcă-te ca…', icon: '🐸', poze: '🐸🦩🐻', poveste: 'Animalele te invită la dans.', scop: 'Mișcă-te ca animalul.', cum: 'Te ridici și te miști.', inveti: 'Mișcare și echilibru.' },
  'mici-joaca-statui': { mic: true, titlu: 'Statuile', icon: '🗿', poze: '🎵🗿', poveste: 'Muzica pornește și se oprește.', scop: 'Când tace muzica, îngheți.', cum: 'Dansezi, apoi stai nemișcat.', inveti: 'Asculți și te oprești.' },
  'mici-joaca-misiuni': { mic: true, titlu: 'Misiuni prin casă', icon: '🔍', poze: '🔍🧸', poveste: 'Kooli caută ceva prin casă.', scop: 'Adu ce cere Kooli.', cum: 'Cauți prin casă, apoi atingi bifa ✓.', inveti: 'Culori, forme și lucruri din casă.' },
};

export const TUTORIALE = T;
export const PARTI = ['scop', 'cum', 'inveti', 'poveste'];

const faraEmoji = (t) => String(t ?? '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D|[\u{1F1E6}-\u{1F1FF}]|[⤒⬜➖]/gu, ' ').replace(/\s+/g, ' ').replace(/\s+([.,!?])/g, '$1').trim();

/**
 * Ce spune Kooli la prezentarea unui joc (o singură sursă: o arată și o citește tutorial.mjs, o colectează voci-texte.mjs).
 * Flavian (31.12.2026): copiii care nu știu să citească trebuie să afle totul de la Kooli, deci spune toate părțile
 * cardului, cu „cum joci” cu tot (tastele de pe calculator nu, sunt pentru adulți).
 */
export function deSpus(id) {
  const t = T[id];
  if (!t) return '';
  return faraEmoji(t.mic ? `${t.poveste} ${t.scop} ${t.cum}` : `${t.poveste} ${t.scop} ${t.cum} ${t.inveti}`);
}
/** Ce spune Kooli la un pas arătat pe ecran (bula de lângă butonul luminat). */
export const pasSpus = (pas) => faraEmoji(pas?.text);
/** Toate textele de înregistrat: cardul fiecărui joc și fiecare pas, o dată. */
export const texteDeInregistrat = () => [
  ...new Set(Object.keys(T).flatMap((id) => [deSpus(id), ...(T[id].pasi || []).map(pasSpus)]).filter(Boolean)),
];
