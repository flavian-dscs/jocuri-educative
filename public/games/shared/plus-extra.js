/*
 * Mai multe exerciții la materiile opționale: educație rutieră, siguranță, ecologie, siguranță online,
 * cultură generală, șah, tradiții, sport. Lecțiile sunt aceleași la clasele I–IV. Exerciții originale.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  const S = L.sablon;
  const { pick, range } = L.util;
  const T = (id, ...a) => { for (const c of [1, 2, 3, 4]) L.extinde(`${c}-${id}`, ...a); };
  const da = (lista) => S.adevarat(lista.split(';').map((r) => [r.replace(/\s*[+-]$/, '').trim(), r.trim().endsWith('+')]).filter((r) => r[0]));
  const mare = (s) => s[0].toUpperCase() + s.slice(1);

  // ============================================================ EDUCAȚIE RUTIERĂ
  T('rutiera-traversarea', ...S.grupe({
    'corect': 'traversăm pe trecerea de pietoni;așteptăm la marginea trotuarului;ne uităm în stânga, apoi în dreapta;traversăm la omulețul verde;ținem un adult de mână;traversăm în linie dreaptă, fără să alergăm;ne asigurăm că mașinile s-au oprit;mergem pe trotuar;purtăm ceva reflectorizant seara;lăsăm telefonul deoparte când traversăm',
    'greșit': 'traversăm la omulețul roșu;ieșim în stradă după o minge;traversăm printre mașinile parcate;alergăm pe zebră;ne jucăm pe marginea drumului;traversăm prin curbă;mergem pe carosabil când avem trotuar;traversăm cu ochii în telefon;ne ascundem după un autobuz oprit și apoi traversăm;sărim peste parapet',
  }, { din: (v) => `Cum este să ${v}?`, care: (g) => `Ce este ${g} când traversăm?`, intrebareIntrus: 'Ce nu se potrivește cu celelalte?' }));
  T('rutiera-traversarea', ...S.perechi('roșu=stai pe loc;galben=atenție, culoarea se schimbă;verde=poți porni, după ce te asiguri', (a) => `La semaforul pentru mașini, ce înseamnă culoarea ${a}?`, (b) => `Ce culoare a semaforului înseamnă „${b}”?`));
  T('rutiera-traversarea', ...S.perechi('trotuarul=pietonii;carosabilul=mașinile;pista de biciclete=bicicliștii;trecerea de pietoni=pietonii care traversează;refugiul din mijlocul străzii=pietonii care așteaptă la jumătatea drumului', (a) => `Pentru cine este ${a}?`, null));
  T('rutiera-traversarea', da('Omulețul verde înseamnă că putem traversa după ce ne asigurăm. +;Când semaforul clipește verde, e bine să începem să traversăm în fugă. -;Trecerea de pietoni are dungi albe. +;Pietonul merge pe trotuar. +;Seara, șoferii ne văd mai bine dacă purtăm haine închise la culoare. -;O minge scăpată în stradă o recuperează un adult. +;Ne putem juca pe trotuar lângă bordură. -;Când nu e trotuar, mergem pe marginea stângă a drumului, cu fața spre mașini. +;Mașinile se pot opri pe loc, oricât de repede merg. -;Polițistul care dirijează circulația are întâietate față de semafor. +;Copiii mici traversează strada doar cu un adult. +;Pe autostradă pot merge pietoni. -'));

  T('rutiera-indicatoare', ...S.grupe({
    'triunghi cu margine roșie (avertizare)': 'atenție, copii;trecere de pietoni în apropiere;drum alunecos;curbă periculoasă;animale pe drum;lucrări pe drum;cale ferată în apropiere',
    'cerc cu margine roșie (interzicere)': 'accesul interzis;oprirea interzisă;accesul bicicletelor interzis;viteza maximă admisă;depășirea interzisă;accesul pietonilor interzis',
    'cerc albastru (obligare)': 'pistă obligatorie pentru biciclete;înainte obligatoriu;ocolire obligatorie;cărare obligatorie pentru pietoni;viraj obligatoriu la dreapta',
    'pătrat sau dreptunghi albastru (informare)': 'trecere pentru pietoni;parcare;spital;telefon;stație de autobuz;stradă fără ieșire',
  }, { din: (v) => `Ce formă are indicatorul „${v}”?`, care: (g) => `Care indicator este un ${g}?`, intrebareIntrus: 'Care indicator are altă formă decât celelalte?' }));
  T('rutiera-indicatoare', ...S.perechi('STOP=oprire obligatorie;Cedează trecerea=lași mașinile de pe drumul principal să treacă;Accesul interzis=nu ai voie să intri pe acea stradă;Trecere pentru pietoni=aici traversează pietonii;Atenție, copii=în apropiere este o școală sau un loc de joacă;Drum cu prioritate=ai prioritate la intersecții', (a) => `Ce înseamnă indicatorul „${a}”?`, (b) => `Ce indicator înseamnă: ${b}?`));
  T('rutiera-indicatoare', da('Indicatorul STOP are opt laturi. +;Indicatorul „Cedează trecerea” este un triunghi cu vârful în jos. +;Indicatoarele de obligare sunt roșii. -;Indicatoarele de avertizare ne anunță un pericol. +;Indicatoarele sunt doar pentru șoferi; pietonii nu trebuie să le cunoască. -;Indicatoarele de informare sunt adesea albastre. +;Indicatorul „Atenție, copii” îi îndeamnă pe șoferi să încetinească. +;Un cerc roșu cu o bicicletă înăuntru înseamnă „pistă pentru biciclete”. -;Marcajele de pe asfalt sunt și ele semne de circulație. +;Semaforul este tot un mijloc de a dirija circulația. +'));

  T('rutiera-bicicleta', ...S.grupe({
    'echipament obligatoriu sau util': 'casca;frânele bune;clopoțelul (claxonul);farul alb în față;lumina roșie în spate;catadioptrii;vesta reflectorizantă;cotierele și genunchierele',
    'nu ne ajută la siguranță': 'căștile cu muzică în urechi;telefonul în mână;sandalele desfăcute;o geantă mare atârnată de ghidon;un pasager pe portbagaj fără scaun;mersul fără mâini',
  }, { din: (v) => `${mare(v)} pe bicicletă:`, care: (g) => `Ce este ${g}?` }));
  T('rutiera-bicicleta', ...S.grupe({
    'în mașină': 'ne punem centura;copiii mici stau în scaunul special;stăm pe bancheta din spate;nu-l deranjăm pe șofer;coborâm pe partea dinspre trotuar;nu scoatem mâinile pe geam',
    'în autobuz': 'așteptăm în stație, departe de bordură;ne ținem de bară;oferim locul celor în vârstă;urcăm după ce coboară ceilalți;nu stăm lângă uși;ne pregătim din timp de coborâre',
  }, { din: (v) => `Unde este regula: „${v}”?`, care: (g) => `Ce regulă ținem ${g}?` }));
  T('rutiera-bicicleta', da('Casca ne protejează capul la o căzătură. +;Pe bicicletă putem lua un prieten pe ghidon. -;Arătăm cu mâna când vrem să virăm. +;Copiii mici merg cu bicicleta pe trotuar sau în parc, nu pe stradă. +;Noaptea, bicicleta are nevoie de lumini. +;Centura se pune doar pe drumuri lungi. -;Scaunul pentru copii se folosește până când copilul este destul de mare. +;Putem coborî din mașină pe partea dinspre stradă. -;Bicicliștii respectă și ei semaforul. +;Pe trotinetă nu e nevoie de cască. -'));

  // ============================================================ SIGURANȚĂ
  T('siguranta-urgente', ...S.grupe({
    'sunăm la 112': 'a izbucnit un incendiu;cineva a leșinat și nu se trezește;a avut loc un accident pe stradă;cineva se îneacă;miroase puternic a gaz;un om s-a lovit grav și sângerează tare',
    'nu sunăm la 112': 'nu ne găsim jucăria;vrem să glumim;ne plictisim;am uitat tema acasă;vrem să aflăm cât e ceasul;s-a terminat bateria tabletei',
  }, { din: (v) => `Ce facem dacă ${v}?`, care: (g) => `Când ${g}?` }));
  T('siguranta-urgente', ...S.perechi('pompierii=sting incendiile și salvează oamenii;ambulanța (medicii)=îngrijesc oamenii răniți sau bolnavi;poliția=ne ajută când suntem în pericol sau ne-am pierdut;salvamontul=salvează oamenii pe munte;salvamarul=îi salvează pe cei care se îneacă', (a) => `Ce fac ${a}?`, (b) => `Cine ${b}?`));
  T('siguranta-urgente', ...S.grupe({
    'adult de încredere': 'părinții;bunicii;învățătoarea;polițistul;medicul școlii;vânzătoarea de la casa magazinului',
    'necunoscut de care ne ferim': 'un om care ne cheamă în mașina lui;cineva care ne oferă dulciuri ca să mergem cu el;un străin care ne cere adresa;cineva care ne spune să nu le spunem părinților',
  }, { din: (v) => `Cine este ${v}?`, care: (g) => `Cine este un ${g}?` }));
  T('siguranta-urgente', da('Numărul 112 se sună gratuit. +;La 112 sunăm din joacă, ca să vedem cine răspunde. -;Când sunăm la 112, vorbim calm și răspundem la întrebări. +;Trebuie să știm numele nostru și adresa. +;Dacă ne pierdem, plecăm singuri să-i căutăm pe părinți. -;Nu deschidem ușa străinilor când suntem singuri acasă. +;Nu închidem primii telefonul la 112. +;Dacă un străin ne cheamă, mergem cu el. -;E bine să știm pe de rost numărul de telefon al unui părinte. +;Putem spune unui străin că suntem singuri acasă. -'));

  T('siguranta-cutremur-incendiu', ...S.grupe({
    'la cutremur': 'ne adăpostim sub bancă;ne protejăm capul cu mâinile;stăm departe de geamuri;nu fugim pe scări în timpul mișcării;ieșim calm după ce se oprește;ne ținem de piciorul mesei',
    'la incendiu': 'ieșim repede, fără să luăm lucruri;mergem aplecați, sub fum;acoperim nasul cu o cârpă udă;nu folosim liftul;atingem ușa înainte s-o deschidem;închidem ușile în urma noastră',
  }, { din: (v) => `Când facem așa: „${v}”?`, care: (g) => `Ce facem ${g}?` }));
  T('siguranta-cutremur-incendiu', ...S.grupe({
    'pot provoca un incendiu': 'chibriturile;bricheta;lumânările lăsate aprinse;aragazul pornit nesupravegheat;prizele cu prea multe aparate;artificiile;focul de tabără nestins',
    'ne ajută să stingem sau să anunțăm un incendiu': 'stingătorul;detectorul de fum;hidrantul;pătura antifoc;apelul la 112;nisipul',
  }, { din: (v) => `${mare(v)}:`, care: (g) => (g.startsWith('pot') ? 'Ce poate provoca un incendiu?' : 'Ce ne ajută să stingem sau să anunțăm un incendiu?') }));
  T('siguranta-cutremur-incendiu', da('Fumul urcă, de aceea mergem aplecați. +;În timpul cutremurului ieșim fugind pe scări. -;După cutremur ne adunăm în locul stabilit. +;Copiii nu se joacă cu chibrituri. +;Ne ascundem sub pat sau în dulap la incendiu. -;Detectorul de fum sună când simte fum. +;La incendiu ne întoarcem după jucăria preferată. -;Un rucsac de urgență poate avea apă, lanternă și trusă de prim ajutor. +;Stăm departe de geamuri la cutremur. +;În timpul cutremurului folosim liftul ca să ieșim mai repede. -'));

  T('siguranta-prim-ajutor', ...S.grupe({
    'în trusa de prim ajutor': 'plasturii;fașa;dezinfectantul;comprese sterile;foarfeca cu vârf rotunjit;mănușile;termometrul;pansamentul',
    'nu ține de prim ajutor': 'bomboanele;creioanele colorate;jucăriile;tableta;mingea;lipiciul',
  }, { din: (v) => `${mare(v)}:`, care: (g) => (g.startsWith('în') ? `Ce găsim ${g}?` : 'Ce nu ține de primul ajutor?') }));
  T('siguranta-prim-ajutor', ...S.perechi('o zgârietură=o spălăm și punem un plasture;o arsură mică=o ținem sub apă rece;sângerare din nas=aplecăm capul în față și strângem nasul;o înțepătură de albină=chemăm un adult să scoată acul și punem ceva rece;o lovitură cu umflătură=punem o compresă rece;o insolație=mergem la umbră și bem apă', (a) => `Ce facem la ${a}?`, (b) => `Când facem așa: ${b}?`));
  T('siguranta-prim-ajutor', da('Pe o arsură punem pastă de dinți. -;Înainte să ajutăm pe cineva, ne asigurăm că nu suntem în pericol. +;Când cineva e grav rănit, chemăm un adult sau sunăm la 112. +;Medicamentele le luăm singuri, fără să întrebăm. -;Mâinile curate previn infecțiile. +;La sângerare din nas lăsăm capul pe spate. -;Un plasture păstrează rana curată. +;Vara bem multă apă ca să nu ne fie rău. +;O rană se spală cu apă curată. +;Ne jucăm cu fașa din trusa de prim ajutor. -'));

  // ============================================================ ECOLOGIE
  T('ecologie-apa-energie', ...S.grupe({
    'economisim': 'închidem robinetul cât ne spălăm pe dinți;stingem lumina când ieșim;facem duș scurt;oprim televizorul când nu ne uităm;scoatem încărcătorul din priză;folosim becuri economice;udăm florile seara;închidem frigiderul repede;mergem pe jos sau cu bicicleta;uscăm rufele la soare',
    'risipim': 'lăsăm robinetul să curgă;ținem lumina aprinsă ziua;stăm mult sub duș;lăsăm televizorul pornit în cameră goală;ținem ușa frigiderului deschisă;încălzim camera cu geamul deschis;mergem cu mașina la doi pași;lăsăm aparatele în așteptare toată noaptea',
  }, { din: (v) => `Când ${v}…`, care: (g) => `Ce facem când ${g}?` }));
  T('ecologie-apa-energie', ...S.grupe({
    'sursă care nu se termină (regenerabilă)': 'soarele;vântul;apa râurilor;căldura din pământ;valurile mării',
    'sursă care se poate termina': 'cărbunele;petrolul;gazul natural',
  }, { din: (v) => `${mare(v)} este o…`, care: (g) => `Care este o ${g}?` }));
  T('ecologie-apa-energie', ...S.perechi('panoul solar=soare;turbina eoliană=vânt;hidrocentrala=apa care curge;centrala pe cărbune=cărbune', (a) => `Din ce face curent ${a}?`, (b) => `Ce produce curent din ${b}?`));
  T('ecologie-apa-energie', da('Apa dulce de pe Pământ este puțină. +;Un robinet care picură nu risipește nimic. -;Panourile solare transformă lumina în curent. +;Dacă stingem lumina, economisim energie. +;Cărbunele nu se termină niciodată. -;Apa de ploaie poate fi strânsă pentru grădină. +;Un duș scurt consumă mai puțină apă decât o baie în cadă. +;Becurile economice consumă mai mult curent. -;Mersul pe bicicletă nu poluează aerul. +;Încărcătorul lăsat în priză nu consumă deloc. -'));

  T('ecologie-natura', ...S.grupe({
    'animal ocrotit din România': 'zimbrul;râsul;capra neagră;ursul brun;pelicanul;lupul;vidra;acvila de munte;cocoșul de munte;nurca europeană',
    'plantă ocrotită din România': 'floarea de colț;bulbucul de munte;garofița Pietrei Craiului;sângele voinicului;tisa;smârdarul;papucul doamnei;bujorul de stepă',
  }, { din: (v) => `${mare(v)} este…`, care: (g) => `Care este o ${g === 'animal ocrotit din România' ? 'specie de animal ocrotit' : 'plantă ocrotită'} din România?` }));
  T('ecologie-natura', ...S.perechi('Delta Dunării=pelicanii și multe păsări de apă;Munții Retezat=capra neagră și flori de munte;Parcul Vânători-Neamț=zimbrii;Munții Rodnei=cocoșul de munte;Pădurile Carpaților=ursul brun și lupul', (a) => `Ce animale ocrotim în ${a}?`, (b) => `Unde trăiesc ${b}?`));
  T('ecologie-natura', ...S.grupe({
    'ocrotim natura': 'plantăm un copac;punem gunoiul la coș;facem căsuțe pentru păsări;mergem pe poteci marcate;strângem gunoaiele de pe malul râului;lăsăm florile sălbatice să crească',
    'facem rău naturii': 'rupem crengile copacilor;aprindem foc în pădure;aruncăm gunoi în râu;speriem animalele sălbatice;rupem flori ocrotite;facem zgomot mare în pădure',
  }, { din: (v) => `Când ${v}…`, care: (g) => `Ce facem când ${g}?` }));
  T('ecologie-natura', da('Un parc național ocrotește plantele și animalele. +;Putem lua acasă pui de animale sălbatice. -;Pădurile fac aerul mai curat. +;Floarea de colț poate fi culeasă fără grijă. -;Zimbrul este cel mai mare mamifer sălbatic din Europa. +;Hrănim animalele sălbatice din parc cu pâine și chipsuri. -;Gunoiul aruncat în natură poate răni animalele. +;Albinele ajută plantele să facă fructe. +;Un copac plantat azi ajută și copiii de mâine. +;Râurile se curăță singure de plastic. -'));

  // ============================================================ SIGURANȚĂ ONLINE
  T('online-datele', ...S.grupe({
    'nu spunem online': 'adresa de acasă;parola;numărul de telefon;școala la care învățăm;când plecăm în vacanță;numele complet;locul unde ne aflăm acum;datele cardului părinților;codul de la ușa blocului;fotografii cu casa noastră',
    'putem spune, cu grijă': 'culoarea preferată;jocul preferat;un desen făcut de noi, fără nume;ce carte ne-a plăcut;porecla din joc;animalul preferat',
  }, { din: (v) => `Pe internet, ${v}…`, care: (g) => `Ce ${g}?` }));
  T('online-datele', ...S.grupe({
    'parolă bună': 'are litere, cifre și semne;e lungă;nu o știe nimeni în afară de părinți;nu e numele nostru;e diferită pentru fiecare cont',
    'parolă slabă': '123456;numele nostru;data de naștere;cuvântul „parola”;numele cățelului;aceeași parolă peste tot',
  }, { din: (v) => `O parolă despre care știm: „${v}”. Ce fel de parolă este?`, care: (g) => `Ce se potrivește cu o ${g}?` }));
  T('online-datele', da('Parola o spunem doar părinților. +;Ne dăm parola celui mai bun prieten. -;Un străin de pe internet poate să nu fie cine spune că este. +;Fotografiile puse online pot fi văzute și copiate de alții. +;Dacă un joc ne cere adresa, o scriem repede. -;Înainte să instalăm ceva, întrebăm un adult. +;Ne întâlnim singuri cu cineva cunoscut doar online. -;Ce punem pe internet poate rămâne acolo multă vreme. +;Este bine să ne deconectăm de pe calculatorul școlii. +;O porecla în joc ne ajută să nu ne dăm numele adevărat. +'));

  T('online-comportament', ...S.grupe({
    'comportament potrivit online': 'scriem politicos;cerem voie înainte să postăm poza cuiva;spunem unui adult când ceva ne sperie;respectăm timpul stabilit pentru ecrane;blocăm pe cine ne jignește;verificăm o știre întrebând un adult;ne încurajăm colegii',
    'comportament nepotrivit online': 'jignim pe cineva în comentarii;râdem de poza unui coleg;trimitem mesaje urâte;răspândim zvonuri;stăm toată noaptea pe tabletă;deschidem linkuri de la necunoscuți;ne prefacem că suntem altcineva ca să păcălim',
  }, { din: (v) => `Când ${v}, acesta este un…`, care: (g) => `Ce este un ${g}?` }));
  T('online-comportament', ...S.perechi('primim un mesaj urât=nu răspundem și îi spunem unui adult;un joc ne cere bani=întrebăm părinții;vedem ceva care ne sperie=închidem și spunem unui adult;un coleg e jignit online=îl sprijinim și anunțăm un adult;apare o fereastră „Ai câștigat un premiu!”=nu dăm clic, e o păcăleală', (a) => `Ce facem dacă ${a}?`, null));
  T('online-comportament', da('Și online vorbim frumos, ca față în față. +;Dacă ne jignește cineva, îl jignim și noi. -;E bine să luăm pauze de la ecran. +;Orice citim pe internet este adevărat. -;Nu ne uităm la ecran înainte de culcare. +;Hărțuirea online doare la fel de mult ca în realitate. +;Putem posta poza unui coleg fără să-l întrebăm. -;Un mesaj „Ai câștigat un telefon!” este de obicei o păcăleală. +;Ne jucăm doar jocuri potrivite vârstei noastre. +;Păstrăm secret de părinți un mesaj care ne-a speriat. -'));

  // ============================================================ CULTURĂ GENERALĂ
  T('cultura-romani', ...S.perechi('Henri Coandă=motorul cu reacție;Traian Vuia=un avion care a decolat singur;Aurel Vlaicu=avioanele construite în România;Nicolae Paulescu=cercetări despre insulină;Ana Aslan=un medicament pentru bătrânețe;Constantin Brâncuși=sculptura „Coloana fără sfârșit”;George Enescu=„Rapsodia română”;Nadia Comăneci=primul 10 la gimnastică la Olimpiadă;Iuliu Hațieganu=dezvoltarea sportului la Cluj;Petrache Poenaru=stiloul cu rezervor;Ion Creangă=„Amintiri din copilărie”;Mihai Eminescu=poezia „Luceafărul”;Dumitru Prunariu=primul român în spațiu;Emil Racoviță=cercetarea Antarcticii;Grigore Antipa=muzeul de științele naturii;Victor Babeș=cercetări despre microbi;Elena Caragiani=prima femeie pilot din România;Smaranda Brăescu=recorduri cu parașuta;Hermann Oberth=pionier al rachetelor;Ciprian Porumbescu=„Balada” pentru vioară', (a) => `Pentru ce este cunoscut ${a}?`, (b) => `Cine este cunoscut pentru ${b}?`));
  T('cultura-romani', ...S.grupe({
    'invenții și științe': 'Henri Coandă;Traian Vuia;Aurel Vlaicu;Nicolae Paulescu;Petrache Poenaru;Emil Racoviță;Victor Babeș;Hermann Oberth',
    'arte și literatură': 'Constantin Brâncuși;George Enescu;Ion Creangă;Mihai Eminescu;Ciprian Porumbescu;Nicolae Grigorescu',
    'sport': 'Nadia Comăneci;Gheorghe Hagi;Simona Halep;Ivan Patzaichin;Ilie Năstase;Elisabeta Lipă',
  }, { din: (v) => `În ce domeniu a strălucit ${v}?`, care: (g) => `Cine a strălucit în domeniul: ${g}?` }));
  T('cultura-romani', da('Traian Vuia a zburat cu un avion construit de el. +;Brâncuși a fost un mare cântăreț. -;Dumitru Prunariu a zburat în spațiu. +;Nadia Comăneci a primit prima notă 10 la gimnastică la Olimpiadă. +;George Enescu a fost pictor. -;Emil Racoviță a fost în expediție în Antarctica. +;Ion Creangă a scris „Amintiri din copilărie”. +;Henri Coandă a inventat bicicleta. -;Aurel Vlaicu a construit avioane. +;Petrache Poenaru a inventat stiloul cu rezervor. +'));

  // ============================================================ ȘAH
  const PIESE = 'regele=♔;dama=♕;turnul=♖;nebunul=♗;calul=♘;pionul=♙';
  T('sah-piesele', ...S.perechi('regele=câte un câmp în orice direcție;dama=oricât, în linie dreaptă și pe diagonală;turnul=oricât, în linie dreaptă (orizontal și vertical);nebunul=oricât, doar pe diagonală;calul=în formă de L, și poate sări peste piese;pionul=înainte câte un câmp (prima dată poate două)', (a) => `Cum se mută ${a}?`, (b) => `Ce piesă se mută așa: ${b}?`));
  T('sah-piesele', ...S.perechi(PIESE.split(';').map((p) => { const [a, e] = p.split('='); return `${e}=${a}=${e}`; }).join(';'), () => 'Ce piesă de șah este aceasta?', null));
  T('sah-piesele', ...S.perechi('regele=1;dama=1;turnul=2;nebunul=2;calul=2;pionul=8', (a) => `La începutul partidei, câte piese ca ${a} are fiecare jucător?`, null));
  T('sah-piesele', ...S.perechi('pionul=1;calul=3;nebunul=3;turnul=5;dama=9', (a) => `Câți pioni valorează ${a}?`, null));
  T('sah-piesele', da('Tabla de șah are 64 de pătrățele. +;Fiecare jucător are 16 piese. +;Calul poate sări peste alte piese. +;Nebunul se mută în linie dreaptă. -;Pionul poate merge înapoi. -;Dama este cea mai puternică piesă. +;Regele se mută oricât vrea. -;Albul mută primul. +;Turnul se mută pe diagonală. -;Fiecare jucător are doi nebuni: unul pe câmpuri albe, unul pe câmpuri negre. +;La început, dama albă stă pe câmp alb. +;Pionul capturează pe diagonală. +'));
  T('sah-piesele', (rng, r, u) => {
    // câte câmpuri controlează calul / regele dintr-un colț, margine sau centru
    const loc = pick(rng, [['din colțul tablei', 2, 3], ['de pe marginea tablei, departe de colț', 4, 5], ['din centrul tablei', 8, 8]]);
    const cal = rng() < 0.5;
    const c = cal ? loc[1] : loc[2];
    return u.exercitiu('', '', `În câte câmpuri poate sări ${cal ? 'calul' : 'regele'} ${loc[0]}, dacă tabla e goală?`, String(c), [2, 3, 4, 5, 6, 8].filter((n) => n !== c).map(String), rng, { visual: cal ? '♘' : '♔' });
  }, 6);

  T('sah-reguli', ...S.grupe({
    'șah': 'regele este atacat, dar poate scăpa;regele este atacat și poate muta în alt loc;regele este atacat, dar putem pune o piesă între;regele este atacat, dar putem captura piesa care îl atacă',
    'mat': 'regele este atacat și nu poate scăpa în niciun fel;regele este atacat și partida s-a terminat',
    'pat': 'regele nu este atacat, dar jucătorul nu are nicio mutare permisă;partida se termină la egalitate pentru că jucătorul nu mai poate muta',
  }, { din: (v) => `Cum se numește situația în care ${v}?`, care: (g) => `Ce înseamnă „${g}”?` }));
  T('sah-reguli', ...S.perechi('remiză=partida se termină la egalitate;șah=regele este atacat;mat=regele nu mai poate scăpa;pat=jucătorul nu are mutări, dar regele nu e atacat;captură=o piesă o ia pe alta;deschidere=primele mutări din partidă', (a) => `Ce înseamnă „${a}”?`, (b) => `Cum se numește când ${b}?`));
  T('sah-reguli', da('Câștigă cel care dă mat regelui adversar. +;Regele poate fi capturat ca orice piesă. -;Când ești în șah, trebuie să-ți aperi regele. +;Patul înseamnă că a câștigat cel care a mutat ultimul. -;O partidă se poate termina la egalitate (remiză). +;Ai voie să-ți pui regele în șah. -;Doi regi nu pot sta unul lângă altul. +;La șah se mută pe rând, câte o mutare. +;Dacă atingi o piesă, de obicei trebuie s-o muți. +;Șahul se joacă de patru jucători. -;Matul cu dama și regele este un mat de bază. +;Cine pierde dama pierde automat partida. -;La sfârșitul partidei, jucătorii își strâng mâna. +;Remiza se poate obține și prin acordul ambilor jucători. +;Un pion poate da șah regelui. +'));
  T('sah-reguli', (rng, r, u) => {
    const P = [['pionul', 1], ['calul', 3], ['nebunul', 3], ['turnul', 5], ['dama', 9]];
    const a = pick(rng, P); const b = pick(rng, P.filter((p) => p[1] !== a[1]));
    const s = a[1] + b[1];
    return u.exercitiu('', '', `Câți pioni valorează împreună ${a[0]} și ${b[0]}?`, String(s), [s - 1, s + 1, s + 2, Math.abs(a[1] - b[1])].filter((n) => n > 0 && n !== s).map(String), rng, { visual: '♟' });
  }, 16);

  T('sah-speciale', ...S.perechi('rocada mică=regele se mută două câmpuri spre turnul apropiat;rocada mare=regele se mută două câmpuri spre turnul îndepărtat;transformarea=pionul ajuns pe ultimul rând devine altă piesă;en passant=un pion îl capturează pe altul care a sărit două câmpuri pe lângă el', (a) => `Ce este ${a}?`, (b) => `Cum se numește mutarea în care ${b}?`));
  T('sah-speciale', ...S.grupe({
    'putem face rocada': 'regele și turnul nu s-au mișcat încă;între rege și turn nu e nicio piesă;regele nu este în șah;câmpurile peste care trece regele nu sunt atacate',
    'nu putem face rocada': 'regele s-a mutat deja o dată;turnul s-a mișcat deja;regele este în șah;între rege și turn este un nebun;regele ar ajunge într-un câmp atacat',
  }, { din: (v) => `Dacă ${v}…`, care: (g) => `Când ${g}?` }));
  T('sah-speciale', ...S.perechi('damă=cea mai puternică, de aceea se alege cel mai des;cal=uneori, ca să dăm un șah neașteptat;turn=rar, când dama ar da pat;nebun=foarte rar', (a) => `Când transformăm pionul în ${a}?`, null));
  T('sah-speciale', da('La rocadă se mută două piese deodată. +;Rocada se poate face de mai multe ori într-o partidă. -;Pionul se poate transforma în rege. -;Pionul ajuns pe ultimul rând poate deveni damă, chiar dacă dama noastră mai e pe tablă. +;La rocadă, regele trece peste turn. -;Rocada ajută la protejarea regelui. +;După rocada mică, turnul stă lângă rege. +;Pionul se poate transforma și în cal. +;Nu ai voie să faci rocada cât timp ești în șah. +;La rocadă se mută întâi turnul, apoi regele. -;Un jucător poate avea două dame pe tablă. +;En passant se poate face oricând, mai târziu în partidă. -'));

  // ============================================================ TRADIȚII: IARNA
  T('traditii-iarna-natura', ...S.grupe({
    'doarme sau stă ascuns iarna': 'ursul;ariciul;liliacul;bursucul;broasca;șopârla;pârșul;marmota',
    'rămâne activ iarna': 'vulpea;lupul;căprioara;veverița;iepurele;mistrețul;vrabia;pițigoiul;cioara;bufnița',
    'pleacă în țările calde': 'barza;rândunica;cocorul;cucul;privighetoarea;prepelița',
  }, { din: (v) => `Ce face ${v} iarna?`, care: (g) => `Care animal ${g}?`, intrebareIntrus: 'Care animal petrece iarna altfel decât celelalte?' }));
  T('traditii-iarna-natura', ...S.grupe({
    'lucruri pe care le vedem iarna': 'zăpada;țurțurii;gheața pe lac;bruma;florile de gheață pe geam;viscolul;poleiul;brazii acoperiți de nea',
    'lucruri din alte anotimpuri': 'cireșele coapte;frunzele care cad;fluturii pe flori;macii înfloriți;rândunelele care se întorc;căpșunile;lanul de grâu copt',
  }, { din: (v) => `${mare(v)}:`, care: (g) => (g.includes('iarna') ? 'Ce vedem iarna?' : 'Ce nu vedem iarna, ci în alt anotimp?') }));
  T('traditii-iarna-natura', ...S.perechi('decembrie=prima lună de iarnă;ianuarie=a doua lună de iarnă;februarie=ultima lună de iarnă;21 decembrie=ziua cea mai scurtă din an;1 martie=începutul primăverii', (a) => `Ce este ${a}?`, (b) => `Ce este ${b}?`));
  T('traditii-iarna-natura', ...S.perechi('viscolul=vânt puternic cu zăpadă;poleiul=strat subțire de gheață pe drum;bruma=gheață fină pe iarbă, dimineața;chiciura=gheață pe crengi, ca niște ace;lapovița=ploaie amestecată cu zăpadă;ninsoarea=fulgi care cad din nori;gerul=frig foarte mare', (a) => `Ce este ${a}?`, (b) => `Cum se numește ${b}?`));
  T('traditii-iarna-natura', da('Iarna zilele sunt mai scurte decât vara. +;Toți copacii își păstrează frunzele iarna. -;Bradul rămâne verde și iarna. +;Zăpada ține de cald semințelor din pământ. +;Ursul mănâncă mult iarna. -;Veverița își face provizii toamna. +;Gheața este apă înghețată. +;Iarna păsările găsesc ușor insecte. -;Când se topește, zăpada devine apă. +;Iepurele are blana mai deasă iarna. +;Ghioceii apar la sfârșitul iernii. +;Rândunelele rămân la noi iarna. -'));
  T('traditii-iarna-natura', (rng, r, u) => {
    const t = range(-12, 6, rng);
    const d = range(2, 8, rng);
    const c = t + d;
    const f = (n) => (n < 0 ? `minus ${-n}` : String(n)) + ' grade';
    return u.exercitiu('', '', `Dimineața termometrul arăta ${f(t)}. Până la prânz s-a încălzit cu ${d} grade. Cât arată la prânz?`, f(c), [f(c + 1), f(c - 1), f(t - d), f(c + 2)], rng, { visual: '🌡', explicatie: `${f(t)} + ${d} grade = ${f(c)}.` });
  }, 40);

  T('traditii-iarna-joaca', ...S.grupe({
    'joacă sigură pe zăpadă': 'facem un om de zăpadă;ne dăm cu sania pe derdeluș, departe de stradă;construim un iglu mic cu un adult;facem îngerași în zăpadă;mergem la patinoar cu cască;aruncăm bulgări într-o țintă;ne încălzim după joacă cu un ceai',
    'joacă periculoasă iarna': 'mergem pe gheața unui lac;ne dăm cu sania spre stradă;mâncăm zăpadă sau țurțuri;stăm sub streșini cu țurțuri;ne agățăm de mașini cu sania;aruncăm bulgări cu gheață în ei;stăm ude ore întregi în frig',
  }, { din: (v) => `Când ${v}, joaca este…`, care: (g) => `Care este o ${g}?` }));
  T('traditii-iarna-joaca', ...S.grupe({
    'echipament de iarnă': 'căciula;fularul;mănușile;geaca groasă;cizmele;ciorapii groși;salopeta de schi',
    'echipament de vară': 'șlapii;pălăria de soare;costumul de baie;ochelarii de soare;tricoul subțire;pantalonii scurți',
  }, { din: (v) => `Când purtăm ${v}?`, care: (g) => `Ce face parte din ${g}?` }));
  T('traditii-iarna-joaca', ...S.perechi('schiul=schiuri și bețe;patinajul=patine;săniușul=sanie;snowboardul=o placă;bobul=o sanie mare pe pârtie de gheață;hocheiul pe gheață=crosă și puc', (a) => `Ce folosim la ${a}?`, (b) => `La ce sport de iarnă folosim ${b}?`));
  T('traditii-iarna-joaca', da('Pe gheața unui lac ne putem juca oricând. -;Mănușile ude le schimbăm cu altele uscate. +;Țurțurii pot cădea și ne pot răni. +;Zăpada este bună de mâncat. -;La patinoar e bine să purtăm cască. +;Bulgării se aruncă spre fața colegilor. -;Când ne e foarte frig, intrăm la căldură. +;Iarna soarele nu ne poate arde pielea pe munte. -;Pe derdeluș urcăm pe margine, nu pe mijloc. +;Ne dăm cu sania doar unde nu trec mașini. +;Când e polei, mergem cu pași mici. +;Iarna nu trebuie să bem apă. -'));
  T('traditii-iarna-joaca', (rng, r, u) => {
    const n = range(2, 9, rng); const k = range(2, 4, rng);
    const c = n * k;
    return u.exercitiu('', '', `${n} copii fac oameni de zăpadă. Fiecare om are ${k} bulgări. Câți bulgări au făcut în total?`, String(c), [c + k, c - k, n + k, c + 1].filter((x) => x > 0 && x !== c).map(String), rng, { visual: '⛄', explicatie: `${n} × ${k} = ${c}` });
  }, 24);

  // probleme de iarnă, după clasă
  const OBIECTE = [['globuri', '🎄'], ['bomboane', '🍬'], ['fulgi de hârtie', '❄', 1], ['cadouri', '🎁'], ['covrigi', '🥨', 1], ['steluțe', '⭐'], ['beculețe', '💡'], ['mandarine', '🍊']];
  // 20 de globuri, 101 globuri, 112 globuri
  const cu = (n, ob) => `${n} ${n % 100 === 0 || n % 100 >= 20 ? 'de ' : ''}${ob}`;
  const NUME = ['Ana', 'Mihai', 'Ioana', 'Andrei', 'Maria', 'Luca', 'Sofia', 'Radu', 'Elena', 'Matei'];
  const problemeIarna = (clasa) => (rng, r, u) => {
    const [ob, em, m] = pick(rng, OBIECTE); const nume = pick(rng, NUME); const cate = m ? 'Câți' : 'Câte';
    const max = [0, 10, 100, 1000, 10000][clasa];
    const f = Math.floor(rng() * (clasa === 1 ? 2 : 4));
    let q; let c;
    if (f === 0) { const a = range(1, Math.floor(max / 2), rng); const b = range(1, max - a, rng); c = a + b; q = `${nume} are ${cu(a, ob)} și mai primește ${b}. ${cate} ${ob} are acum?`; }
    else if (f === 1) { const a = range(2, max, rng); const b = range(1, a - 1, rng); c = a - b; q = `${nume} avea ${cu(a, ob)} și a dăruit ${b}. ${cate} ${ob} i-au rămas?`; }
    else if (f === 2) { const a = range(2, clasa === 2 ? 5 : 9, rng); const b = range(2, clasa === 2 ? 10 : clasa === 3 ? 10 : 99, rng); c = a * b; q = `Sunt ${a} cutii cu câte ${cu(b, ob)}. ${cate} ${ob} sunt în total?`; }
    else { const b = range(2, 9, rng); const cc = range(2, clasa === 2 ? 5 : clasa === 3 ? 10 : 50, rng); const a = b * cc; c = cc; q = `${nume} împarte ${cu(a, ob)} în mod egal la ${b} prieteni. ${cate} ${ob} primește fiecare?`; }
    const gr = [c + 1, c - 1, c + 10, c + 2, c - 2].filter((x) => x >= 0 && x !== c);
    return u.exercitiu('', '', q, String(c), gr.map(String), rng, { visual: em });
  };
  for (const c of [1, 2, 3, 4]) L.extinde(`${c}-traditii-iarna-probleme`, problemeIarna(c), 120);

  // ============================================================ TRADIȚII: PORT, MEȘTEȘUGURI, REGIUNI, MUZICĂ, BUCĂTĂRIE
  T('traditii-port', ...S.grupe({
    'port femeiesc': 'ia;catrința;fota;maramă;opregul;bundița cu flori;șorțul cusut',
    'port bărbătesc': 'cămașa lungă;ițarii;cușma;pălăria cu pană;brâul lat;cojocul;opincile',
  }, { din: (v) => `${mare(v)} face parte din…`, care: (g) => `Ce face parte din ${g}?` }));
  T('traditii-port', ...S.perechi('ia=bluză albă cusută cu motive colorate;catrința=fustă din două bucăți țesute, purtată peste cămașă;fota=fustă dintr-o singură bucată de țesătură, înfășurată;marama=văl subțire pentru cap;ițarii=pantaloni albi, strâmți, de lână;opincile=încălțăminte din piele, legată cu nojițe;cojocul=haină din piele de oaie;cușma=căciulă din blană de miel;brâul=cingătoare țesută în culori;bundița=vestă de piele, cusută', (a) => `Ce este ${a}?`, (b) => `Cum se numește ${b}?`));
  T('traditii-port', da('Ia este cămașa tradițională românească. +;Portul popular se poartă la sărbători și la hore. +;Opincile se fac din plastic. -;Fiecare zonă a țării are portul ei. +;Motivele cusute pe ie au fost alese la întâmplare. -;Ziua Universală a Iei se sărbătorește pe 24 iunie. +;Cojocul se poartă vara. -;Femeile măritate își acopereau capul cu maramă. +;Ițarii sunt făcuți din lână. +;Toate costumele populare sunt negre. -'));

  T('traditii-mestesuguri', ...S.perechi('olarul=oale și farfurii din lut;țesătoarea=covoare și ștergare;dulgherul=case și porți din lemn;fierarul=potcoave și unelte din fier;cojocarul=cojoace;cizmarul=cizme;rotarul=roți pentru căruțe;dogarul=butoaie;împletitorul de nuiele=coșuri;sculptorul în lemn=porți și linguri sculptate;iconarul=icoane pe sticlă;pielarul=curele și genți din piele', (a) => `Ce face ${a}?`, (b) => `Cine face ${b}?`));
  T('traditii-mestesuguri', ...S.perechi('olăritul=lut;țesutul=lână;cioplitul=lemn;fierăritul=fier;împletitul coșurilor=nuiele;încondeiatul ouălor=ceară și vopsea;pictura pe sticlă=sticlă', (a) => `Din ce material lucrează meșterul la ${a}?`, (b) => `Ce meșteșug folosește ${b}?`));
  T('traditii-mestesuguri', ...S.perechi('Horezu=ceramica cu cocoși;Corund=ceramica albastră și albă;Maramureș=porțile de lemn sculptate;Bucovina=ouăle încondeiate;Nicula=icoanele pe sticlă;Oltenia=covoarele cu flori', (a) => `Pentru ce meșteșug e cunoscută zona ${a}?`, (b) => `Unde se fac ${b}?`));
  T('traditii-mestesuguri', da('Ceramica de Horezu este ocrotită de UNESCO. +;Războiul de țesut este o armă. -;Lutul se arde în cuptor ca să devină tare. +;Ouăle încondeiate se fac de Crăciun. -;Porțile maramureșene sunt din lemn. +;Roata olarului se învârte. +;Covoarele se țes din plastic. -;Meșteșugurile se învățau de la părinți și bunici. +;Furca și fusul se foloseau la tors. +;Fierarul lucrează cu lut. -'));

  T('traditii-regiuni', ...S.perechi('Maramureș=bisericile de lemn și porțile sculptate;Bucovina=mănăstirile pictate pe dinafară;Dobrogea=Delta Dunării și Marea Neagră;Oltenia=ceramica de Horezu;Banat=Timișoara;Transilvania=cetățile săsești;Moldova=Iașiul și Palatul Culturii;Muntenia=București, capitala;Crișana=Oradea;Bărăgan=câmpia cu lanuri întinse', (a) => `Pentru ce e cunoscută regiunea ${a}?`, (b) => `În ce regiune găsim ${b}?`));
  T('traditii-regiuni', da('România are mai multe regiuni istorice. +;Delta Dunării este în Maramureș. -;Mănăstirile pictate sunt în Bucovina. +;Capitala României este București. +;Marea Neagră este în vestul țării. -;Fiecare regiune are tradiții proprii. +;Munții Carpați trec prin mijlocul țării. +;Transilvania este în sudul Dobrogei. -'));

  T('traditii-muzica-dansuri', ...S.grupe({
    'dans popular': 'hora;sârba;călușarii;bătuta;învârtita;brâul;ardeleana;hora Unirii',
    'cântec sau obicei cântat': 'colindul;doina;cântecul de leagăn;plugușorul;bocetul;strigăturile;balada',
    'instrument popular': 'naiul;fluierul;cobza;țambalul;buciumul;vioara lăutarilor;cimpoiul',
  }, { din: (v) => `${mare(v)} este…`, care: (g) => `Care este un ${g}?`, intrebareIntrus: 'Care nu se potrivește cu celelalte?' }));
  T('traditii-muzica-dansuri', da('Hora se dansează în cerc, ținându-ne de mână. +;Călușul este ocrotit de UNESCO. +;Doina este un dans foarte rapid. -;Lăutarii cântă la nunți și petreceri. +;Colindele se cântă vara. -;Strigăturile se spun în timpul dansului. +'));

  T('traditii-bucatarie', ...S.grupe({
    'mâncare tradițională românească': 'sarmalele;mămăliga;ciorba de perișoare;mititeii;cozonacul;plăcinta cu brânză;papanașii;zacusca;drobul;tochitura;salata de vinete;colivă',
    'mâncare din alte țări': 'pizza;sushi;hamburgerul;tacos;croissantul;paella',
  }, { din: (v) => `${mare(v)} este…`, care: (g) => `Care este o ${g}?` }));
  T('traditii-bucatarie', ...S.perechi('cozonacul=Crăciun și Paște;ouăle roșii=Paște;sarmalele=Crăciun și Anul Nou;mucenicii=9 martie;pasca=Paște;coliva=pomeniri;turtele cu miere=Moș Ajun', (a) => `Când se pregătesc, de obicei, ${a}?`, (b) => `Ce se pregătește de ${b}?`));
  T('traditii-bucatarie', ...S.perechi('mămăliga=mălai (făină de porumb);sarmalele=varză sau frunze de viță, cu carne și orez;papanașii=brânză dulce, cu smântână și dulceață;zacusca=vinete, ardei și ceapă;mititeii=carne tocată, la grătar;plăcinta=foi de aluat cu umplutură;cozonacul=aluat dulce cu nucă', (a) => `Din ce se face ${a}?`, (b) => `Ce preparat se face din ${b}?`));
  T('traditii-bucatarie', da('Mămăliga se face din mălai. +;Sarmalele se fac din ciocolată. -;Cozonacul se coace în cuptor. +;Mucenicii se fac pe 9 martie. +;Papanașii sunt o supă. -;Zacusca se pune în borcane pentru iarnă. +;Ciorba are adesea gust acrișor, de la borș. +;Pizza este o mâncare tradițională românească. -'));

  // ============================================================ SPORT
  T('sport-campioni', ...S.perechi('Nadia Comăneci=gimnastică;Simona Halep=tenis;Gheorghe Hagi=fotbal;Ivan Patzaichin=canoe;Elisabeta Lipă=canotaj;Ilie Năstase=tenis;Cristina Neagu=handbal;David Popovici=înot;Andreea Răducan=gimnastică;Iolanda Balaș=săritura în înălțime;Gabriela Szabo=atletism (alergare);Camelia Potec=înot;Ana-Maria Popescu=scrimă;Lia Manoliu=aruncarea discului;Horia Tecău=tenis (dublu)', (a) => `Ce sport a practicat (practică) ${a}?`, null));
  T('sport-campioni', ...S.grupe({
    'sport cu minge': 'fotbalul;baschetul;handbalul;voleiul;tenisul;rugby-ul;polo pe apă',
    'sport fără minge': 'înotul;gimnastica;atletismul;canotajul;scrima;schiul;patinajul;judo',
  }, { din: (v) => `${mare(v)} este un…`, care: (g) => `Care este un ${g}?` }));
  T('sport-campioni', da('Nadia Comăneci a primit nota 10 la Jocurile Olimpice. +;Simona Halep a jucat fotbal. -;Gheorghe Hagi a fost numit „Regele”. +;Jocurile Olimpice au loc la fiecare 4 ani. +;David Popovici este campion la înot. +;Medalia de aur e pentru locul al doilea. -;Ivan Patzaichin a vâslit în canoe. +;Iolanda Balaș a fost campioană la săritura în înălțime. +;Campionii se antrenează foarte mult. +;Elisabeta Lipă a câștigat medalii la canotaj. +;Un campion nu pierde niciodată. -;Fair-play înseamnă să joci cinstit. +'));

  T('sport-sanatate', ...S.grupe({
    'sănătos': 'facem mișcare în fiecare zi;bem apă după efort;ne încălzim înainte de sport;dormim suficient;mâncăm fructe și legume;ne spălăm pe mâini după joacă;mergem pe jos la școală;ne întindem mușchii după alergare;stăm drepți în bancă;ne jucăm afară, la aer curat',
    'nesănătos': 'stăm toată ziua pe tabletă;bem multe sucuri acidulate;sărim peste micul dejun;mâncăm doar dulciuri;ne culcăm foarte târziu;facem sport imediat după o masă mare;nu bem apă când e cald;purtăm pantofi strâmți la sport',
  }, { din: (v) => `Când ${v}, este…`, care: (g) => `Ce obicei este ${g}?` }));
  T('sport-sanatate', ...S.perechi('alergarea=inima și plămânii;înotul=tot corpul;sărirea corzii=picioarele și inima;gimnastica=flexibilitatea și echilibrul;mersul pe bicicletă=picioarele;cățăratul=brațele și forța', (a) => `Ce întărește, mai ales, ${a}?`, null));
  T('sport-sanatate', ...S.perechi('încălzirea=înainte de efort, ca să nu ne accidentăm;hidratarea=bem apă ca să nu ne deshidratăm;pulsul=bătăile inimii pe minut;odihna=refacerea corpului după efort;echipamentul=haine și încălțăminte potrivite sportului', (a) => `Ce înseamnă ${a}?`, null));
  T('sport-sanatate', da('Mișcarea ne face inima mai puternică. +;Înainte de sport facem încălzire. +;Apa e cea mai bună băutură după efort. +;Copiii au nevoie de cel puțin o oră de mișcare pe zi. +;Sportul ne face să dormim mai prost. -;După alergare, inima bate mai repede. +;Putem face sport cu stomacul foarte plin. -;Mișcarea ne ajută să fim veseli. +;Sucurile acidulate ne hidratează cel mai bine. -;Un copil sănătos doarme 9–11 ore pe noapte. +;Echipamentul de sport trebuie să fie comod. +;Dacă ne doare ceva tare la sport, continuăm oricum. -'));
  T('sport-sanatate', (rng, r, u) => {
    const m = range(2, 6, rng) * 5; const z = range(3, 7, rng); const c = m * z;
    return u.exercitiu('', '', `Un copil face ${m} minute de mișcare pe zi, ${z} zile pe săptămână. Câte minute de mișcare face într-o săptămână?`, String(c), [c + m, c - m, m + z, c + 10].filter((x) => x > 0 && x !== c).map(String), rng, { visual: '⏱', explicatie: `${z} × ${m} = ${c}` });
  }, 25);
})();
