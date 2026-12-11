/*
 * Istorie (IV), Geografie (IV), Educație civică (III–IV).
 * Lecții după programa școlară; exerciții originale, cu explicații.
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;

  // =================================================================== ISTORIE — clasa a IV-a
  L.adauga('istorie', 4, 'Introducere în istorie', [
    ['izvoare-timp', 'Izvoarele istorice. Timpul istoric', [
      ['Ce este un izvor istoric?', 'o urmă din trecut care ne ajută să-l cunoaștem', 'un izvor de apă dintr-o pădure|o poveste inventată|o hartă a vremii'],
      ['Care este un izvor istoric scris?', 'o scrisoare veche', 'o monedă|un vas de lut|o sabie', '📜'],
      ['Care este un izvor istoric nescris?', 'o monedă veche', 'o cronică|o scrisoare|un document', '🪙'],
      ['Cine studiază trecutul oamenilor?', 'istoricii', 'medicii|bucătarii|pictorii', '🏛️'],
      ['Ce arată axa timpului?', 'ordinea în care s-au petrecut evenimentele', 'distanța dintre orașe|vremea de mâine|înălțimea munților'],
      ['În ce secol a fost anul 1918?', 'secolul XX', 'secolul XIX|secolul XXI|secolul XVIII', '', 'Anii 1901–2000 formează secolul XX.'],
    ]],
    ['familia-comunitatea', 'Familia și comunitatea în trecut', [
      ['Ce este arborele genealogic?', 'desenul care arată rudele unei familii', 'un copac din grădină|o hartă a satului|un calendar'],
      ['Cum se numesc părinții părinților noștri?', 'bunici', 'unchi|veri|frați', '👴'],
      ['Ce este o tradiție?', 'un obicei păstrat din generație în generație', 'o lege nouă|o invenție recentă|un joc pe calculator'],
      ['Ce obicei românesc este legat de 1 Martie?', 'dăruirea mărțișorului', 'colindatul|ouăle roșii|semănatul', '🎀'],
      ['Ce fac copiii în ajunul Crăciunului, după tradiție?', 'merg cu colindul', 'vopsesc ouă|dau mărțișoare|aprind artificii la Paști', '🎄'],
    ]],
  ]);
  L.adauga('istorie', 4, 'Antichitatea: daci și romani', [
    ['dacii', 'Geto-dacii. Burebista și Decebal', [
      ['Cine a fost primul mare rege care a unit triburile geto-dacilor?', 'Burebista', 'Decebal|Traian|Mircea cel Bătrân', '👑'],
      ['Care rege dac a luptat împotriva împăratului Traian?', 'Decebal', 'Burebista|Ștefan cel Mare|Cuza', '⚔️'],
      ['Care era capitala Daciei pe vremea lui Decebal?', 'Sarmizegetusa', 'Roma|București|Iași', '🏯'],
      ['Ce steag foloseau dacii în lupte?', 'balaurul dacic (cap de lup, corp de șarpe)', 'vulturul roman|tricolorul|leul', '🐺'],
      ['Ce ocupații aveau dacii?', 'agricultura, creșterea animalelor, mineritul', 'programarea calculatoarelor|zborul cu avionul|navigația spațială'],
    ]],
    ['romanii', 'Romanii. Formarea poporului român', [
      ['Ce împărat roman a cucerit Dacia?', 'Traian', 'Decebal|Burebista|Iulius Cezar', '🏛️'],
      ['Ce monument din Roma arată războaiele dintre daci și romani?', 'Columna lui Traian', 'Colosseumul|Turnul Eiffel|Arcul de Triumf din București'],
      ['În ce an s-a încheiat cucerirea Daciei de către romani?', '106', '1600|1918|1859', '', 'După două războaie (101–102 și 105–106), Dacia a devenit provincie romană.'],
      ['Din amestecul căror popoare s-a format poporul român?', 'dacii și romanii', 'grecii și turcii|slavii și ungurii|egiptenii și perșii'],
      ['Din ce limbă provine limba română?', 'din latină', 'din greacă|din engleză|din turcă', '🗣️', 'Româna este o limbă romanică, la fel ca italiana, franceza sau spaniola.'],
    ]],
  ]);
  L.adauga('istorie', 4, 'Evul Mediu: voievozi și domnitori', [
    ['voievozi', 'Domnitori români din Evul Mediu', [
      ['Cine a câștigat lupta de la Posada (1330)?', 'Basarab I', 'Ștefan cel Mare|Mihai Viteazul|Vlad Țepeș', '🛡️'],
      ['Care domnitor a construit Mănăstirea Putna?', 'Ștefan cel Mare', 'Mircea cel Bătrân|Mihai Viteazul|Cuza', '⛪'],
      ['Ce domnitor a câștigat bătălia de la Vaslui (1475)?', 'Ștefan cel Mare', 'Vlad Țepeș|Basarab I|Mihai Viteazul'],
      ['Ce domnitor a unit pentru prima dată Țara Românească, Transilvania și Moldova (1600)?', 'Mihai Viteazul', 'Ștefan cel Mare|Cuza|Burebista', '🤝'],
      ['Ce domnitor al Țării Românești a câștigat bătălia de la Rovine?', 'Mircea cel Bătrân', 'Mihai Viteazul|Ștefan cel Mare|Decebal'],
      ['Ce voievod a apărat Belgradul de turci în 1456?', 'Iancu de Hunedoara', 'Vlad Țepeș|Basarab I|Cuza'],
      ['Ce domnitor era cunoscut pentru severitatea cu care pedepsea hoții?', 'Vlad Țepeș', 'Mircea cel Bătrân|Ștefan cel Mare|Mihai Viteazul'],
    ]],
  ]);
  L.adauga('istorie', 4, 'Epoca modernă și România de azi', [
    ['uniri', 'Unirea Principatelor, Independența, Marea Unire', [
      ['În ce an s-a realizat Unirea Principatelor Moldova și Țara Românească?', '1859', '1918|1877|1600', '🤝'],
      ['Cine a fost primul domnitor al Principatelor Unite?', 'Alexandru Ioan Cuza', 'Carol I|Mihai Viteazul|Ștefan cel Mare'],
      ['În ce an și-a câștigat România independența?', '1877', '1859|1918|1989'],
      ['Ce zi sărbătorim ca Ziua Națională a României?', '1 Decembrie', '24 Ianuarie|1 Iunie|9 Mai', '🇷🇴', 'La 1 Decembrie 1918, la Alba Iulia, s-a hotărât unirea Transilvaniei cu România.'],
      ['În ce oraș s-a proclamat Marea Unire din 1918?', 'Alba Iulia', 'București|Iași|Cluj', '🏰'],
      ['Ce sărbătorim pe 24 Ianuarie?', 'Unirea Principatelor (Mica Unire)', 'Ziua Copilului|Ziua Națională|Ziua Europei'],
    ]],
    ['romania-azi', 'România și Uniunea Europeană', [
      ['Care este capitala României?', 'București', 'Cluj-Napoca|Iași|Timișoara', '🏙️'],
      ['Care sunt culorile drapelului României?', 'albastru, galben, roșu', 'roșu, alb, verde|alb, albastru, roșu|negru, roșu, galben', '🇷🇴'],
      ['Care este imnul național al României?', '„Deșteaptă-te, române!”', '„Hora Unirii”|„Mulți ani trăiască”|„Miorița”', '🎵'],
      ['Din ce an face parte România din Uniunea Europeană?', '2007', '1918|1989|2020', '🇪🇺'],
      ['Ce este Constituția?', 'legea fundamentală a statului', 'o carte de povești|un ziar|o hartă'],
    ]],
  ]);

  // =================================================================== GEOGRAFIE — clasa a IV-a
  L.adauga('geografie', 4, 'Orizontul local și harta', [
    ['orientare', 'Orientarea: punctele cardinale', [
      ['Câte puncte cardinale sunt?', '4', '2|6|8', '🧭', 'Nord, sud, est, vest.'],
      ['În ce parte răsare Soarele?', 'la est (răsărit)', 'la vest|la nord|la sud', '🌅'],
      ['În ce parte apune Soarele?', 'la vest (apus)', 'la est|la nord|la sud', '🌇'],
      ['Ce punct cardinal este opus nordului?', 'sudul', 'estul|vestul|nordul'],
      ['Ce arată acul busolei?', 'nordul', 'sudul|estul|ora exactă', '🧭'],
      ['Unde este nordul pe o hartă, de obicei?', 'sus', 'jos|în stânga|în dreapta', '🗺️'],
    ]],
    ['harta', 'Harta și semnele ei', [
      ['Ce culoare are marea pe hartă?', 'albastru', 'verde|maro|galben', '🌊'],
      ['Ce culoare au câmpiile pe harta fizică?', 'verde', 'maro închis|albastru|alb', '🟩', 'Câmpiile (joase) sunt verzi; dealurile, galben–portocaliu; munții, maro.'],
      ['Ce culoare au munții înalți pe harta fizică?', 'maro', 'verde|albastru|roz', '🟫'],
      ['Ce este legenda unei hărți?', 'explicația semnelor de pe hartă', 'o poveste veche|titlul hărții|numele autorului'],
      ['Ce reprezintă o linie albastră subțire pe hartă?', 'un râu', 'un drum|o graniță|o cale ferată'],
    ]],
  ]);
  L.adauga('geografie', 4, 'România: relief, ape, climă', [
    ['relief-romania', 'Relieful României', [
      ['Care sunt munții care traversează România ca un arc?', 'Munții Carpați', 'Munții Alpi|Munții Himalaya|Munții Urali', '⛰️'],
      ['Care este cel mai înalt vârf din România?', 'Moldoveanu', 'Omu|Ceahlău|Everest', '🏔️', 'Vârful Moldoveanu are 2.544 m și se află în Munții Făgăraș.'],
      ['Care este cea mai mare câmpie a României?', 'Câmpia Română', 'Câmpia de Vest|Câmpia Transilvaniei|Câmpia Dunării de Jos', '🌾'],
      ['Ce formă de relief se află în centrul arcului carpatic?', 'Depresiunea Colinară a Transilvaniei', 'Delta Dunării|Câmpia Română|Podișul Dobrogei'],
      ['Care este cea mai nouă formă de relief a României, formată de Dunăre?', 'Delta Dunării', 'Munții Carpați|Podișul Moldovei|Dealurile de Vest', '🦩'],
      ['Ce formă de relief este mai înaltă?', 'muntele', 'dealul|câmpia|podișul'],
    ]],
    ['ape-romania', 'Apele României', [
      ['Care este cel mai lung fluviu care trece prin România?', 'Dunărea', 'Mureș|Olt|Prut', '🌊'],
      ['În ce mare se varsă Dunărea?', 'Marea Neagră', 'Marea Mediterană|Marea Roșie|Oceanul Atlantic', '🌊'],
      ['Ce râu formează granița de est a României cu Republica Moldova?', 'Prutul', 'Oltul|Mureșul|Siretul'],
      ['Ce sunt lacurile glaciare?', 'lacuri formate în munți, în locul ghețarilor de demult', 'lacuri făcute de om pentru baraje|bălți după ploaie|lacuri din deșert', '🏞️'],
      ['Care este un lac de acumulare (baraj)?', 'Vidraru', 'Sfânta Ana|Bâlea|Razim', '🌉'],
    ]],
    ['clima-vegetatie', 'Clima, vegetația și animalele', [
      ['Ce fel de climă are România?', 'temperată, cu patru anotimpuri', 'tropicală, mereu caldă|polară, mereu rece|deșertică', '🌤️'],
      ['Ce vegetație găsim pe munții înalți?', 'pajiști alpine', 'păduri de stejar|stuf|lanuri de grâu', '🌼'],
      ['Ce animal ocrotit trăiește în Delta Dunării?', 'pelicanul', 'ursul polar|cămila|cangurul', '🦩'],
      ['Ce animal trăiește în pădurile din Carpați?', 'râsul', 'leul|zebra|pinguinul', '🐈'],
      ['Ce copaci cresc la altitudini mari, în munți?', 'coniferele (molid, brad)', 'stejarii|salcâmii|palmierii', '🌲'],
    ]],
  ]);
  L.adauga('geografie', 4, 'Populație, orașe, Europa', [
    ['orase-romania', 'Orașele României', [
      ['Care este cel mai mare oraș al României?', 'București', 'Cluj-Napoca|Constanța|Craiova', '🏙️'],
      ['Care este cel mai mare port la Marea Neagră din România?', 'Constanța', 'Galați|Brăila|Tulcea', '⚓'],
      ['Ce oraș este numit și „capitala Moldovei istorice”?', 'Iași', 'Cluj-Napoca|Sibiu|Oradea'],
      ['Ce oraș important se află în centrul Transilvaniei?', 'Cluj-Napoca', 'Constanța|Craiova|Galați'],
      ['Ce este un județ?', 'o unitate administrativă a țării', 'un munte|un râu|un oraș mic'],
      ['Câte județe are România (fără municipiul București)?', '41', '30|50|12', '', 'România are 41 de județe plus municipiul București.'],
    ]],
    ['europa', 'România în Europa', [
      ['Pe ce continent se află România?', 'Europa', 'Asia|Africa|America', '🌍'],
      ['Ce țară se învecinează cu România la sud, peste Dunăre?', 'Bulgaria', 'Ungaria|Ucraina|Polonia'],
      ['Ce țară se învecinează cu România la vest?', 'Ungaria', 'Bulgaria|Republica Moldova|Grecia'],
      ['Ce țară se învecinează cu România la est?', 'Republica Moldova', 'Serbia|Ungaria|Italia'],
      ['Care este cel mai lung fluviu din Uniunea Europeană care trece prin România?', 'Dunărea', 'Rinul|Sena|Tamisa'],
    ]],
  ]);

  // =================================================================== EDUCAȚIE CIVICĂ — III–IV
  L.adauga('civica', 3, 'Persoana și relațiile cu ceilalți', [
    ['persoana', 'Persoana. Trăsături morale', [
      ['Ce înseamnă să fii cinstit?', 'să spui adevărul și să nu iei ce nu e al tău', 'să minți ca să scapi|să copiezi la teste|să ascunzi greșelile altora'],
      ['Ce înseamnă să fii respectuos?', 'să-i tratezi pe ceilalți frumos', 'să-i întrerupi mereu|să râzi de ei|să-i ignori'],
      ['Care faptă arată generozitate?', 'împarți gustarea cu un coleg care și-a uitat-o', 'iei jucăria altui copil|refuzi să ajuți|te lauzi'],
      ['Ce faci dacă ai greșit față de un coleg?', 'îți ceri scuze', 'te prefaci că nu s-a întâmplat|dai vina pe altcineva|râzi'],
      ['Ce înseamnă să fii responsabil?', 'să faci ce ți-ai asumat', 'să lași totul pe mâine|să aștepți să facă alții|să uiți temele'],
    ]],
    ['relatii', 'Relațiile cu ceilalți. Prietenia', [
      ['Ce face un prieten adevărat?', 'te ajută când ai nevoie', 'te vorbește urât pe la spate|te lasă singur la greu|te minte'],
      ['Ce faci dacă vezi un coleg necăjit?', 'îl întrebi ce s-a întâmplat și îl ajuți', 'râzi de el|pleci|îl necăjești mai tare'],
      ['Cum rezolvăm o ceartă?', 'vorbim calm și ne ascultăm unul pe altul', 'ne batem|țipăm mai tare|nu mai vorbim niciodată'],
      ['Ce înseamnă toleranța?', 'să-i accepți pe cei diferiți de tine', 'să-i alungi pe cei diferiți|să râzi de ceilalți|să fii mereu de acord cu toți'],
    ]],
  ]);
  L.adauga('civica', 4, 'Grupurile și drepturile copilului', [
    ['grupuri', 'Grupurile din care facem parte', [
      ['Care este primul grup din care face parte un copil?', 'familia', 'clasa|echipa de fotbal|orașul', '👨‍👩‍👧'],
      ['Ce reguli are clasa?', 'reguli stabilite împreună pentru a învăța bine', 'nicio regulă|doar regulile unui elev|reguli secrete'],
      ['Ce este comunitatea locală?', 'oamenii care locuiesc în aceeași localitate', 'doar familia mea|o țară îndepărtată|o echipă de sport'],
      ['Cine conduce o localitate?', 'primarul', 'directorul școlii|medicul|poștașul', '🏛️'],
    ]],
    ['drepturi', 'Drepturile și îndatoririle copilului', [
      ['Care este un drept al copilului?', 'dreptul la educație', 'dreptul de a nu respecta pe nimeni|dreptul de a conduce mașina|dreptul de a vota', '📚'],
      ['Care este o îndatorire a elevului?', 'să învețe și să respecte regulile școlii', 'să lipsească de la ore|să strice băncile|să nu-și facă temele'],
      ['Ce document protejează drepturile copiilor în toată lumea?', 'Convenția ONU cu privire la drepturile copilului', 'Regulamentul unui joc|Cartea de bucate|Orarul clasei'],
      ['Când se sărbătorește Ziua Copilului?', '1 Iunie', '1 Decembrie|1 Martie|25 Decembrie', '🎈'],
      ['Ce faci dacă un copil este tratat urât?', 'spui unui adult de încredere', 'nu spui nimănui|te alături|râzi'],
    ]],
  ]);
})();
