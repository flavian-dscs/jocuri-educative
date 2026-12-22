// Secțiunea PRIMII: pentru echipa de proiect și învățători. Deocamdată: rezumatul finanțării și ce face deja platforma.
// Urmează (după detaliile de la echipă): progresul elevilor și al activităților, documentele proiectului, raportarea.
import { h, card, pageHead } from '../ui.js';

const li = (...x) => h('li', {}, ...x);
const fapt = (val, et) => h('div', {}, h('b', {}, val), h('span', {}, et));

export function primiiPagina({ params }) {
  const b = `/scoala/${params.orgId}`;
  return h('div', { class: 'stack primii' },
    pageHead('🎯 PRIMII', {
      crumbs: [{ label: 'Școala', href: b }, { label: 'PRIMII' }],
      sub: 'Programul pentru Reușita Învățământului primar prin Măsuri Integrate de Intervenție. Aici, echipa de proiect și învățătorii vor urmări progresul elevilor și al activităților, documentele proiectului și raportarea.',
    }),
    h('div', { class: 'lit-rezultat' },
      fapt('7.408,19 lei', 'pe elev, pe an școlar (cost unitar standard)'),
      fapt('3 ani școlari', '2026–2027, 2027–2028, 2028–2029'),
      fapt('≈ 50.000 de elevi', 'în cel puțin 350 de școli'),
      fapt('30 octombrie', 'fișa MATE aplicată tuturor elevilor; începe lucrul cu elevii')),
    card('Pe scurt: ce este PRIMII', h('div', { class: 'stack' },
      h('p', {}, 'Proiect necompetitiv al Ministerului Educației și Cercetării, finanțat din Fondul Social European Plus prin Programul Educație și Ocupare 2021–2027 (Prioritatea 6, obiectivul ESO4.6). Se derulează între 28 septembrie 2026 și 31 decembrie 2029 și continuă, la ciclul primar, logica Programului Național pentru Reducerea Abandonului Școlar.'),
      h('p', {}, 'Școlile primesc granturi pentru a preveni abandonul și eșecul școlar. Pot aplica școlile de stat cu nivel primar din lista predefinită (risc mare sau foarte mare, după Indexul Național de Vulnerabilitate Școlară), cu cel puțin 60 de elevi în ciclul primar, care aplică Mecanismul de Avertizare Timpurie în Educație (MATE) și modulul MATE din SIIIR.'),
      h('p', {}, h('b', {}, 'Grupul-țintă: '), 'toți elevii din ciclul primar (CP – a IV-a). Toți primesc măsuri de prevenire; elevii identificați în risc prin fișa de observare MATE primesc în plus măsuri de intervenție, pe baza unui plan de servicii educaționale.'))),
    card('Activitățile (toate categoriile sunt obligatorii)', h('ul', { class: 'primii-lista' },
      li(h('b', {}, '„Școala după Școală” și sprijin individualizat: '), 'activități remediale, accelerarea învățării (literație, numerație), îndrumare la teme, recuperare, activități digitale în școală, competențe socio-emoționale, climat incluziv și prevenirea bullyingului, sprijin lingvistic, educație interculturală.'),
      li(h('b', {}, 'Extracurricular: '), 'excursii, tabere, vizite, activități culturale și artistice, educație în aer liber.'),
      li(h('b', {}, 'Bunuri și servicii pentru elevi: '), 'materiale didactice, rechizite, pachete socio-educaționale, platforme și softuri educaționale, instrumente de evaluare.'),
      li(h('b', {}, 'Hrană: '), 'zilnic, pentru elevii care participă la activități (cuantumul din programul „Masă sănătoasă”).'),
      li(h('b', {}, 'Consiliere, terapie și părinți: '), 'consiliere psihologică, logopedie, educație parentală, informarea părinților (inclusiv despre platforme educaționale și siguranța online), transport, colaborarea cu mediatorul școlar.'))),
    card('Banii și raportarea', h('div', { class: 'stack' },
      h('p', {}, 'Finanțarea se face numai prin cost unitar: 7.408,19 lei × numărul de elevi care au primit pachetul integrat de activități ', h('b', {}, 'și'), ' au finalizat anul școlar. Nu se depun facturi la rambursare, dar toate documentele se păstrează la școală pentru verificări (5 ani). Costul unitar acoperă: salariile personalului din activități, excursiile și taberele, bunurile și serviciile pentru elevi, hrana și cheltuielile administrative (15% din cheltuielile cu personalul).'),
      h('p', {}, h('b', {}, 'Ce trimite școala, în fiecare an: '), 'situația nominală din SIIIR (elevii care au beneficiat și au finalizat anul) și raportul anual pe elev: rezultatul screeningului MATE, măsurile decise (prevenire sau intervenție), activitățile la care a participat (marcate cu tag-uri standard), frecvența și rezultatele observate. Plus rapoarte trimestriale de progres.'),
      h('p', {}, h('b', {}, 'Dosarul fiecărui elev: '), 'formularul de grup-țintă (completat cu părintele), fișa de observare MATE, planul de servicii educaționale (pentru elevii în risc) și dovezile participării: liste de prezență, registre de distribuire, rapoarte de activitate, documentele excursiilor și taberelor.'),
      h('p', {}, h('b', {}, 'Indicatorul obligatoriu: '), 'numărul de elevi care beneficiază de intervenții integrate; dacă nu e atins, finanțarea scade proporțional. Indicatori suplimentari: planurile de servicii educaționale, participanții la „Școala după Școală”, părinții consiliați, promovabilitatea, tranziția în clasa a V-a, absenteismul.'))),
    card('Ce face deja platforma pentru PRIMII', h('ul', { class: 'primii-lista' },
      li(h('b', {}, '🧩 Ore remediale: '), 'evaluarea inițială pe competențe, grupele, ora de 45 de minute gata pregătită, catalogul de prezență pe lună și fișa de progres a fiecărui copil (dovezi pentru dosarul elevului și pentru raportul anual).'),
      li(h('b', {}, '📖 Literație: '), 'proba de citire fluentă, înțelegerea textului pe trei niveluri, sunete și silabe, texte din viața de zi cu zi (accelerarea învățării: literație).'),
      li(h('b', {}, '🎮 Activități digitale în școală: '), 'lecții animate, jocuri și teme pe toată programa CP – a IV-a, cu rezultate pe copil.'),
      li(h('b', {}, '🏠 Acasă, cu părinții: '), 'contul copilului, poveștile, timpul de ecran ales de părinte (sprijină informarea părinților despre platforme și siguranța online).'))),
    card('Ce urmează în această secțiune', h('div', { class: 'stack' },
      h('ul', { class: 'primii-lista' },
        li('Progresul elevilor din grupul-țintă și al activităților făcute de fiecare învățător, pe categoriile proiectului.'),
        li('Documentele proiectului încărcate de echipă: graficul activităților, bugetul și celelalte.'),
        li('Raportarea: rapoartele trimestriale și anuale, situațiile de prezență, dosarul elevului.'),
        li('Mai târziu: analiza documentelor încărcate cu ajutorul inteligenței artificiale și sprijin la planificarea activităților.')),
      h('p', { class: 'muted small' }, 'Sursa: anunțul de lansare a apelului de selecție (28 septembrie 2026), modelul cererii de finanțare și documentul „Întrebări și răspunsuri” al Ministerului Educației și Cercetării (edu.ro/primii). Formularele finale de raportare și nomenclatorul tag-urilor vor fi comunicate de minister după semnarea acordurilor de finanțare.'))),
  );
}
