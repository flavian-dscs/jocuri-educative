'use strict';
// 🎲 Jocul „după teme” la after-school: pornește dintr-un buton, fără pregătire. Grupa e amestecată (CP–IV), așa că
// fiecare copil răspunde la o întrebare de clasa lui, iar steluțele merg la echipă (nu la copil: fără clasamente).
// Întrebările vin din lecțiile animate (aceleași ca la școală și acasă), pe materiile temelor de azi.
// După 15 minute pe tabletă, un joc fără ecran pentru toată grupa. Nu se salvează nici scoruri, nici răspunsuri (doar câte runde a jucat grupa pe zi: as_joc_runde).
const { all } = require('./db');
const G = require('./gradinita');
const LA = require('./lectii-animate');

LA.incarca();

const MINUTE = 15; // cât ține jocul pe tabletă (părinții se tem de ecran)
const PE_CLASA = 40; // câte întrebări se trimit pentru o clasă (destul pentru 15 minute)
const ECHIPE = [['vulpite', '🦊 Vulpițele'], ['bufnite', '🦉 Bufnițele'], ['ursuleti', '🐻 Ursuleții'], ['albinute', '🐝 Albinuțele']];
const MATERII = {
  teme: 'Din temele de azi',
  matematica: 'Matematică',
  romana: 'Limba română',
  stiinte: 'Științe',
  amestecat: 'Amestecat',
};
// materiile din fila „📚 Temele” → materiile lecțiilor (la CP–II, „Matematică și explorarea mediului” are și științe)
const DIN_TEMA = {
  romana: ['romana'], lectura: ['romana'], matematica: ['matematica'], stiinte: ['stiinte'], limba_moderna: ['engleza'],
  istorie: ['istorie'], geografie: ['geografie'], civica: ['civica'],
};
const DE_BAZA = ['matematica', 'romana'];
const TOATE = ['matematica', 'romana', 'stiinte', 'engleza', 'istorie', 'geografie', 'civica'];

/** Jocuri fără ecran, pentru o grupă cu vârste amestecate: fără materiale (cel mult o minge), cu varianta pentru cei mici. */
const FARA_ECRAN = [
  { titlu: 'Lanțul cuvintelor', cum: 'În cerc, fiecare spune un cuvânt care începe cu ultimul sunet al cuvântului de dinainte (casă → arici → iepure…).', mici: 'Cei de la CP și clasa I pot spune orice cuvânt care începe cu același sunet.' },
  { titlu: 'Numărăm și batem din palme', cum: 'Numărăm pe rând, în cerc. La fiecare număr din 3 în 3 (3, 6, 9…), în loc să-l spunem, batem din palme. Cine greșește începe din nou de la 1.', mici: 'Cei mici numără doar până la 20, iar „bătaia din palme” vine la 5 și 10.' },
  { titlu: 'Adevărat sau fals, din mișcare', cum: 'Animatorul spune o propoziție. Dacă e adevărată, toți sar o dată; dacă e falsă, se ghemuiesc. Apoi un copil spune propoziția următoare.', mici: 'Pentru cei mici, propoziții despre culori, animale și anotimpuri.' },
  { titlu: 'Ghicește ce sunt', cum: 'Un copil mimează, fără cuvinte, un animal, o meserie sau un sport. Ceilalți ghicesc. Cine ghicește mimează următorul.', mici: 'Cei mici pot alege din trei variante spuse la ureche de animator.' },
  { titlu: 'Povestea în lanț', cum: 'Animatorul începe o poveste cu o propoziție. Fiecare copil adaugă una. Ultimul copil găsește finalul.', mici: 'Cei mici pot adăuga doar un personaj sau un loc („…și a venit un arici”).' },
  { titlu: 'Am fost la piață', cum: 'Primul spune „Am fost la piață și am cumpărat mere.” Următorul repetă și mai adaugă un lucru. Lista crește cu fiecare copil.', mici: 'Echipele se pot ajuta: un mare și un mic spun lista împreună.' },
  { titlu: 'Ce s-a schimbat?', cum: 'Un copil se uită bine la grupă, apoi se întoarce cu spatele. Ceilalți schimbă un singur lucru (locul, o mânecă suflecată). El ghicește ce s-a schimbat.', mici: 'Pentru cei mici, schimbarea e mai mare (doi copii își schimbă locurile).' },
  { titlu: 'Literele din corp', cum: 'Pe echipe: o echipă formează cu trupurile o literă sau o cifră, întinși pe jos sau în picioare. Cealaltă echipă ghicește.', mici: 'Cei mici aleg cifre și litere simple: O, I, L, T, 1, 7.' },
  { titlu: 'Mingea cu întrebări', cum: 'Copiii stau în cerc și își pasează o minge. Cine o prinde spune un cuvânt din categoria aleasă (fructe, animale, orașe). Nu se repetă cuvintele.', mici: 'Cei mici pot spune și o culoare sau un animal, orice categorie ar fi.' },
  { titlu: 'Statuile', cum: 'Animatorul fredonează un cântec și copiii se mișcă. Când se oprește, toți îngheață. Cine se mișcă primul spune o glumă sau o ghicitoare, apoi jocul continuă.', mici: 'Nimeni nu iese din joc: toți rămân până la final.' },
];

const amesteca = (a) => {
  const x = [...a];
  for (let i = x.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [x[i], x[j]] = [x[j], x[i]];
  }
  return x;
};

/** Materiile lecțiilor pentru o clasă: ale temelor notate azi la copiii din clasa aceea, altfel matematica și româna. */
function materiiClasei(alegere, clasa, temeAzi) {
  if (alegere === 'amestecat') return TOATE;
  if (alegere !== 'teme') return [alegere];
  const m = new Set();
  for (const t of temeAzi) if (t.clasa === clasa) for (const x of DIN_TEMA[t.materie] || []) m.add(x);
  return m.size ? [...m] : DE_BAZA;
}

/** Întrebările pentru o clasă: din exercițiile lecțiilor De bază ale clasei, pe materiile date, fără cele care au nevoie de sunet sau de scena lecției. */
function intrebariClasa(clasa, materii) {
  const lectii = LA.toate().filter((l) => l.clasa === clasa && materii.includes(l.materie));
  const toate = lectii.flatMap((l) => LA.intrebari(l.id, 'baza')).filter((q) => !q.sunet && !q.din_pas && q.prompt.length <= 160); // fără întrebările din pașii lecției, care cer scena desenului (testarea v139)
  return amesteca(toate).slice(0, PE_CLASA).map((q) => {
    const ordine = amesteca(q.choices.map((_, i) => i));
    return { prompt: q.prompt, choices: ordine.map((i) => q.choices[i]), corect: ordine.indexOf(q.corect), materie: LA.materie(q.materie) };
  });
}

/** Ce trebuie jocului pentru o grupă: clasele copiilor, întrebările fiecărei clase, echipele și jocurile fără ecran. */
async function pentruGrupa(gr, materie) {
  await LA.incarca();
  const alegere = MATERII[materie] ? materie : 'teme';
  const copii = G.copiiGrupei(gr.id);
  const zi = G.azi();
  const temeAzi = all(`SELECT c.clasa, t.materie FROM as_teme t JOIN gr_copii c ON c.id = t.copil_id
                        WHERE c.grupa_id = ? AND c.activ = 1 AND t.zi = ? AND t.materie != 'toate'`, gr.id, zi);
  const clase = [...new Set(copii.map((c) => c.clasa).filter((c) => Number.isInteger(c) && c >= 0 && c <= 4))].sort((a, b) => a - b);
  const deTrimis = clase.length ? clase : [0, 1, 2, 3, 4]; // copii fără clasă: toate clasele, alege animatorul
  return {
    minute: MINUTE,
    materie: alegere,
    materii: MATERII,
    teme_azi: temeAzi.length > 0,
    echipe: ECHIPE.map(([id, nume]) => ({ id, nume })),
    clase: deTrimis.map((c) => {
      const materii = materiiClasei(alegere, c, temeAzi);
      return { clasa: c, clasa_text: G.CLASE[c], copii: copii.filter((x) => x.clasa === c).length, materii: materii.map(LA.materie), intrebari: intrebariClasa(c, materii) };
    }),
    fara_ecran: amesteca(FARA_ECRAN),
  };
}

module.exports = { MINUTE, ECHIPE, MATERII, FARA_ECRAN, materiiClasei, intrebariClasa, pentruGrupa };
