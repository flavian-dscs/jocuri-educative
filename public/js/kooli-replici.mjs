// Replicile lui Kooli în aplicația familiei, cu vocea lui energică. Kooli are două voci (băiat = M, fată = F,
// alese de copil la prima intrare; vezi server/kooli-voci.json), așa că fiecare replică e înregistrată de două ori:
// /audio/kooli/<M|F>/<cheie>.mp3, generate cu scripts/voci-kooli.mjs.
// În text, [prietenul tău|prietena ta] = forma pentru Kooli băiat | Kooli fată. „rostit” = cum se pronunță
// (de exemplu numele aplicației). Replicile nu au cuvinte care depind de genul copilului (singur/singură).
export const REPLICI = {
  'salut-prietene': { text: 'Bună, prietene!' },
  'salut-prietena': { text: 'Bună, prietenă!' },
  'alege-voce': { text: 'Hei! Eu pot vorbi în două feluri: ca un băiat sau ca o fată. Apasă pe fiecare ca să mă auzi. Când îți place, apasă pe butonul verde!' },
  'asa-vorbesc': { text: 'Așa vorbesc eu! Îți place? Hai să ne jucăm!' },
  prezentare: {
    text: 'Eu sunt Kooli! De azi sunt [prietenul tău|prietena ta] și te însoțesc peste tot în sKOOLplay. Împreună învățăm lucruri noi, ne jucăm și strângem steluțe! Nu trebuie să știi să citești: eu îți spun tot ce e de făcut. Când nu știi ce să faci, apasă pe mine și te ajut!',
    rostit: 'Eu sunt Kooli! De azi sunt [prietenul tău|prietena ta] și te însoțesc peste tot în Skul-plei. Împreună învățăm lucruri noi, ne jucăm și strângem steluțe! Nu trebuie să știi să citești: eu îți spun tot ce e de făcut. Când nu știi ce să faci, apasă pe mine și te ajut!',
  },
  citesti: { text: 'Spune-mi, știi deja să citești? Dacă știi, apasă pe carte. Dacă încă nu, apasă pe maimuțică. Nu-i nimic, te ajut eu!' },
  'test-citire': { text: 'Super! Hai să vedem cum citești! Citește cu voce tare ce scrie pe ecran. Când termini, apasă pe butonul verde.' },
  'citire-bravo': { text: 'Bravooo! Citești foarte frumos! De acum citești tu întrebările. Dacă ai nevoie, apeși pe difuzor și îți citesc eu.' },
  'citire-ajut': { text: 'Bravo! Citești tot mai bine! Te ajut eu și îți citesc întrebările cu voce tare.' },
  'nu-citeste': { text: 'Nicio grijă! Eu îți citesc tot ce scrie. Tu ascultă-mă și apasă pe răspunsuri!' },
  'tur-jocuri': { text: 'Uite! Aici sunt jocurile tale. Poți picta, poți construi și poți avea grijă de animăluțe!' },
  'tur-steluta': { text: 'Hai să începem! Vezi steluța care sclipește? Apasă pe ea!' },
  revenit: { text: 'Bine ai revenit!' },
  'ajutor-acasa': { text: 'Apasă pe steluța care sclipește ca să faci lecția de azi! După lecție, te poți juca și poți picta.' },
  'ajutor-atelier': { text: 'Alege un desen! Apoi alege o culoare și pictează cu degetul. Când termini, apasă pe butonul verde.' },
  'ajutor-pictez': { text: 'Alege o culoare de jos și pictează cu degetul! Bagheta magică te ajută să nu ieși din contur. Când termini, apasă pe butonul verde.' },
  'ajutor-lectie': { text: 'Ascultă întrebarea și apasă pe răspunsul bun! Când citesc răspunsurile, le colorez cu galben. Dacă vrei să o auzi din nou, apasă pe difuzor.' },
  'ajutor-cine': { text: 'Apasă pe poza ta ca să intri!' },
  'ajutor-lume': { text: 'Aici îți construiești insula! Ca să primești cuburi, apasă pe târnăcopul galben și răspunde la întrebări. Fiecare răspuns bun îți aduce trei cuburi!' },
  'lume-fara-cuburi': { text: 'Ai terminat cuburile! Apasă pe târnăcopul galben și răspunde la întrebări ca să primești altele!' },
  'stiu-citi': { text: 'Ai învățat să citești? Super! Hai să vedem cum citești acum!' },
  'nu-mai-citesc': { text: 'Bine! De acum îți citesc eu tot ce scrie.' },
  'alta-voce': { text: 'Vrei să vorbesc altfel? Alege vocea care îți place!' },
};

/** Textul replicii pentru vocea lui Kooli (M / F): [băiat|fată] → forma potrivită. */
export const pentruVoce = (t, voce) => String(t).replace(/\[([^|\]]*)\|([^\]]*)\]/g, (_, m, f) => (voce === 'F' ? f : m));

/** Propozițiile pentru proba de citit, pe clase (pregătitoare = 0). Scurte, cu cuvinte cunoscute. */
export const PROBA_CITIT = {
  0: 'Ana are un măr. Mărul este roșu.',
  1: 'Ana are un cățel mic. Cățelul se joacă cu mingea în curte.',
  2: 'Dimineața, Radu merge la școală cu sora lui. Pe drum, ei văd un cățel care se joacă în parc.',
  3: 'În vacanța de vară, Maria a plecat la bunici, la munte. Acolo a cules flori, a văzut veverițe și a învățat să facă pâine.',
  4: 'Toamna, frunzele copacilor se îngălbenesc și cad, iar păsările călătoare pleacă spre țările calde. Copiii adună castane și le folosesc la ora de abilități practice.',
};
