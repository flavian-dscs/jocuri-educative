// Articolele manualului: portalul after-school-ului (/after-school) și pagina părinților de la after-school.
// Manual separat (Flavian, 27.12.2026): nu e în manualul școlii și nici în al grădiniței. Se deschide din portal, cu
// butonul „❔ Cum fac?” (public/js/centru/portal.js), iar Kooli îl găsește. Butoanele sunt scrise exact ca pe ecranul
// after-school-ului (testul test/after-school.test.js le caută în portal, cu cuvintele din public/js/centru/cuvinte.js).
export default [
  {
    id: 'after-school-incep',
    titlu: 'Cum încep în portalul after-school-ului?',
    roluri: ['director', 'secretariat', 'profesor'],
    pagini: [],
    cuvinte: 'after school afterschool portal incep primii pasi animator administrator receptie grupa grupe cont intrare',
    pasi: [
      'Intrați la adresa portalului (/after-school) cu emailul și parola primite.',
      'Administratorul apasă **👥 Personalul** și invită animatorii (și, dacă e cazul, recepția și contabilitatea): numele, emailul, rolul, apoi **✉️ Trimite invitația**.',
      'Administratorul sau recepția apasă **🧩 Grupele și animatorii** și face grupele (de exemplu „Grupa CP–II” și „Grupa III–IV”).',
      'La fiecare grupă bifați animatorii, apoi apăsați **+ Fă grupa**.',
      'Deschideți grupa, fila **👧 Copiii**, și adăugați copiii, cu clasa și școala lor: cu mâna sau din Excel.',
      'Tipăriți **🎟️ Biletele pentru părinți (de tipărit)** și împărțiți-le familiilor: fiecare bilet are linkul și codul QR al paginii lor.',
      'De a doua zi, animatorul notează prezența la fila **📋 Prezența**.',
    ],
    note: [
      'Contul after-school-ului și al administratorului îl face administratorul platformei. Un cont scos din **👥 Personalul** (butonul **Scoate**) nu mai poate intra; îl aduceți înapoi cu **Readu**.',
      'Rolurile din portal: Administrator, Animator, Recepție și Contabilitate. Animatorul vede doar grupele la care e trecut; administratorul și recepția văd tot after-school-ul.',
      'Despre copil păstrăm doar prenumele, numele, clasa și școala. Nu cerem și nu păstrăm CNP-ul, data nașterii sau adresa.',
      'Portalul after-school-ului e separat de școală: nu vede catalogul, notele sau temele date de învățătoare, iar școala nu vede nimic din after-school.',
    ],
  },
  {
    id: 'after-school-copii',
    titlu: 'Cum adaug copiii grupei, cu clasa și școala lor?',
    roluri: ['director', 'secretariat'],
    pagini: [],
    cuvinte: 'copii adaug import excel lista inscriere clasa scoala cp clasa pregatitoare nume prenume cnp muta grupa',
    pasi: [
      'Deschideți grupa și fila **👧 Copiii**.',
      'La „+ Copil nou” scrieți prenumele și numele, alegeți clasa (de la clasa pregătitoare la clasa a IV-a), scrieți școala și apăsați **+ Adaugă**.',
      'Din Excel: selectați coloanele Nume, Prenume, Clasa și Școala, cu tot cu rândul de titlu, copiați-le și lipiți-le la „📥 Din Excel”.',
      'Apăsați **👀 Vezi ce se adaugă**, verificați lista, apoi butonul de adăugare de sub ea (de exemplu „✓ Adaugă 18 copii”).',
    ],
    note: [
      'Clasa se poate scrie „CP”, „pregătitoare”, „I”, „a II-a” sau „2”: portalul o înțelege.',
      'Dacă tabelul are CNP-uri sau date de naștere, ele nu se păstrează.',
      'Clasa, școala sau grupa unui copil se schimbă din butonul ✏️ de lângă numele lui. O grupă are cel mult 40 de copii.',
      'Când un copil pleacă, apăsați ✏️, apoi **🗑️ A plecat din after-school**: prezența, cererile și alergiile lui se șterg.',
    ],
  },
  {
    id: 'after-school-prezenta',
    titlu: 'Cum notez prezența copiilor la after-school?',
    roluri: ['profesor', 'director', 'secretariat'],
    pagini: [],
    cuvinte: 'prezenta absenta absent prezent condica zi copii lipseste motiv venit de la scoala',
    pasi: [
      'Deschideți grupa: se deschide fila **📋 Prezența**, cu ziua de azi.',
      'Apăsați **✓ Toți prezenți**.',
      'Atingeți numele copiilor care lipsesc: se trec absenți (✗). Alegeți motivul, dacă îl știți.',
      'Apăsați **💾 Salvează prezența**.',
    ],
    note: [
      'Copiii pentru care familia a anunțat absența din pagina ei sunt trecuți deja absenți, cu eticheta „anunțat de familie”.',
      'Cu ◀ și ▶ mergeți la zilele trecute (cel mult 60 de zile în urmă). Prezența nu se notează dinainte.',
      'Pe prima pagină vedeți la fiecare grupă dacă prezența de azi e notată.',
      'Prezența pe toată luna e la fila **📅 Pe lună**, cu **🖨️ Tipărește** și **⬇️ Pentru Excel**. E un tabel de lucru, nu un document oficial.',
    ],
  },
  {
    id: 'after-school-anunturi-cereri',
    titlu: 'Cum trimit anunțuri părinților și cum răspund la cererile lor?',
    roluri: ['profesor', 'director', 'secretariat'],
    pagini: [],
    cuvinte: 'anunt anunturi parinti mesaj cereri cerere absenta invoire cine il ia azi raspuns citit',
    pasi: [
      'Anunț: deschideți grupa și fila **📣 Anunțuri**, scrieți titlul și textul, apoi **📤 Trimite părinților**.',
      'Cereri: pe prima pagină grupa arată câte cereri noi are. Deschideți fila **✉️ Cereri** și citiți cererea.',
      'Dacă vreți, scrieți un răspuns pentru familie, apoi apăsați **✓ Rezolvată**, **👁 Am văzut** sau **Nu se poate**.',
    ],
    note: [
      'Bifați „Important” la un anunț ca să vedeți și cine nu l-a citit încă.',
      'Administratorul trimite un anunț pentru tot after-school-ul de pe prima pagină, la „📣 Anunț pentru tot after-school-ul”.',
      'La „Cine îl ia azi”, dați copilul doar persoanelor pe care familia le-a anunțat, după regulile after-school-ului.',
    ],
  },
  {
    id: 'after-school-meniu-alergii',
    titlu: 'Cum trec prânzul, gustarea și alergiile copiilor?',
    roluri: ['director', 'secretariat', 'profesor'],
    pagini: [],
    cuvinte: 'meniu pranz gustare mancare masa catering alergeni alergii lapte gluten oua alergie',
    pasi: [
      'Pe prima pagină apăsați **🍽️ Meniul săptămânii**.',
      'Administratorul sau recepția scrie prânzul și gustarea fiecărei zile și deschide „Alergeni…” ca să-i bifeze.',
      'Apăsați **💾 Salvează meniul**. Cu **📋 Copiază din săptămâna trecută** completați zilele goale.',
      'Alergiile unui copil le trece animatorul grupei (sau administratorul): fila **👧 Copiii**, butonul **⚠️ Alergii**, bifați alergenii și apăsați **💾 Salvează**.',
    ],
    note: [
      'Alergiile le văd doar administratorul și animatorii grupei.',
      'Când meniul zilei are un alergen la care un copil e alergic, pagina grupei arată sus „⚠️ Alergii la meniul de azi”.',
      'Părinții văd meniul pe pagina lor.',
    ],
  },
  {
    id: 'after-school-link-parinti',
    titlu: 'Cum ajung părinții la pagina lor de la after-school?',
    roluri: ['director', 'secretariat', 'profesor'],
    pagini: [],
    cuvinte: 'parinti link qr bilet pagina parintelui familie cod acces nou',
    pasi: [
      'Deschideți grupa și fila **👧 Copiii**.',
      'Apăsați **🎟️ Biletele pentru părinți (de tipărit)**, apoi **🖨️ Tipărește**: câte un bilet pe copil, cu linkul și codul QR.',
      'Sau, la un copil, apăsați **🔗 Linkul părintelui** și apoi **📋 Copiază**, ca să-l trimiteți familiei.',
    ],
    note: [
      'Părinții nu au nevoie de cont: deschid linkul și văd anunțurile, meniul, prezența copilului și vă trimit cereri.',
      'Linkul e personal. Dacă a ajuns la cine nu trebuie, apăsați **♻️ Link nou**: cel vechi nu mai merge.',
    ],
  },
  {
    id: 'after-school-pagina-parinte',
    titlu: 'Ce găsesc pe pagina de la after-school a copilului meu?',
    roluri: ['parinte'],
    pagini: [],
    cuvinte: 'parinte after school pagina anunturi meniu absenta invoire cine il ia azi animator cerere',
    pasi: [
      'Deschideți linkul primit de la after-school (sau scanați codul QR de pe bilet).',
      'La „📣 Anunțuri”, citiți anunțurile și apăsați **✓ Am citit**.',
      'La „✉️ Către animator”, alegeți ce vreți să trimiteți: anunț de absență, cerere de învoire, cine îl ia azi sau alt mesaj.',
      'Completați și apăsați **📤 Trimite**. Răspunsul apare sub cererea dumneavoastră.',
    ],
    note: [
      'Mai jos e meniul săptămânii (prânzul și gustarea), cu alergenii fiecărei mese.',
      'Nu dați linkul mai departe: este doar pentru familia copilului.',
    ],
  },
];
