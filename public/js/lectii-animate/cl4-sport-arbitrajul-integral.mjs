// Educație fizică, clasa a IV-a (varianta Completă / Integrală): toată lecția despre arbitraj, spusă concis.
// Ce știm deja (arbitrul imparțial, fluierul, semnele de la fotbal și baschet). Echipa de arbitraj și semnalele ei,
// auditive și vizuale. Scorerul: foaia de joc, numărul jucătorului arătat cu degetele, al cincilea fault, valoarea
// coșului. Cronometrorul: timpul de joc oprit la fluier, eliminarea de două minute de la handbal, cronometrarea la
// alergare (pornim când vedem semnalul: lumina ajunge mai repede decât sunetul; oprim când trunchiul trece linia).
// Tușierul (tușa, stegulețul ridicat, înclinat, fluturat) și starterul (Pe locuri, Gata, semnalul, startul greșit);
// stegulețul alb și roșu la sărituri și aruncări. Elevul în rolurile de arbitraj (CS 1.2): rotația rolurilor, regulile
// stabilite înainte, cum arbitrăm, decizia finală. Capcane. Aplicăm: un concurs și un meci arbitrate de elevi.
// Variantele: cl4-sport-arbitrajul (De bază) și -complet (Aprofundată). Programa: 4-educatie-fizica-arbitrajul.
// Profesor: Iepu.
import { FINAL, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sport-arbitrajul-integral', baza: 'cl4-sport-arbitrajul', titlu: 'Arbitrul, scorerul, cronometrorul, tușierul', icon: '🚩', clasa: 4, materie: 'sport', mascota: 'iepu', catalog: null, joc: '/games/ratele-si-vanatorii/', programa: ['4-educatie-fizica-arbitrajul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Echipa de arbitraj', 'Scorerul', 'Cronometrorul', 'Tușierul și starterul', 'Eu sunt arbitru', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const ob = (k, e, l, x, y, m = 70) => ({ k, e, l, x, y, m, cls: 'ingust' });
const et = (k, w, x, y, bg = '#fde68a', m = 20) => ({ k, w, box: true, bg, m, x, y });
const ECHIPA = [ob('arb', '🧑‍⚖️', 'arbitrul', 156, 90), ob('sc', '📋', 'scorerul', 312, 90), ob('cr', '⏱️', 'cronometrorul', 468, 90), ob('tu', '🚩', 'tușierul', 208, 240), ob('st', '🏁', 'starterul', 416, 240)];
const STIM = coloanaCuv([['k1', 'fluier scurt: oprim jocul'], ['k2', 'fotbal, brațele înainte: avantaj'], ['k3', '🟨 avertisment · 🟥 eliminare'], ['k4', 'baschet: pumnul sus = fault']], 80, { m: 21, bg: '#fef9c3' }, 66);
const FELURI = [ob('aud', '🔊', 'auditive: le auzim', 190, 110, 90), ob('viz', '👀', 'vizuale: le vedem', 434, 110, 90), et('a1', 'fluierul · semnalul sonor', 190, 250, '#e0f2fe', 18), et('v1', 'brațele · cartonașele · stegulețele', 434, 250, '#dcfce7', 18)];
const FOAIA = coloanaCuv([['f1', '📋 Foaia de joc'], ['f2', 'echipele și numerele jucătorilor'], ['f3', 'punctele fiecărei echipe'], ['f4', 'faulturile fiecărui jucător'], ['f5', 'minutele de întrerupere']], 60, { m: 21, bg: '#fef9c3' }, 62);
const NUMAR = [ob('arb', '🧑‍⚖️', 'arbitrul arată numărul', 170, 120, 90), et('nr', '✋ 7', 312, 120, '#fde68a', 30), ob('sc', '📋', 'scorerul îl notează', 454, 120, 90)];
const DEGETE = [et('d1', '☝️ 1 punct', 120, 140, '#e0f2fe', 22), et('d2', '✌️ 2 puncte', 312, 140, '#e0f2fe', 22), et('d3', '3 degete: 3 puncte', 504, 140, '#e0f2fe', 20), et('d4', 'aruncare liberă · coș obișnuit · de departe', 312, 250, '#f8fafc', 16)];
const PISTA = [ob('st', '🏁', 'starterul coboară brațul', 130, 130, 80), et('dr', '→ → → → →', 312, 130, '#f8fafc', 24), ob('cr', '⏱️', 'cronometrorul, la sosire', 494, 130, 80)];
const TUSA = coloanaCuv([['t1', '🚩 ridicat: mingea a ieșit'], ['t2', '🚩 înclinat: cine repune mingea'], ['t3', '🚩 fluturat: a văzut un fault']], 100, { m: 22, bg: '#dcfce7' }, 72);
const START = coloanaCuv([['s1', 'Pe locuri!'], ['s2', 'Gata!'], ['s3', 'semnalul: fluier și brațul coboară']], 90, { m: 22, bg: '#fde68a' }, 72);
const STEAGURI = [ob('alb', '🏳️', 'alb: încercare bună', 190, 130, 100), ob('ros', '🚩', 'roșu: încercare greșită', 434, 130, 100)];
const ARBITREZ = coloanaCuv([['a1', '1. Înainte: regulile, cu căpitanii'], ['a2', '2. Stau aproape de joc'], ['a3', '3. Fluier scurt și clar'], ['a4', '4. Arăt semnul, explic pe scurt'], ['a5', '5. Același fel cu toți']], 60, { m: 20, bg: '#e0f2fe' }, 62);
const GRESELI = coloanaCuv([['x1', '❌ pornesc ceasul când aud'], ['x2', '❌ notez la echipa greșită'], ['x3', '❌ dau startul când nu toți sunt gata'], ['x4', '❌ fluier fără să arăt semnul'], ['x5', '❌ țin cu prietenii']], 60, { m: 20, bg: '#fee2e2' }, 62);
const ROLURI = coloanaCuv([['r1', '🏁 Sara: starter'], ['r2', '⏱️ Tudor: cronometror'], ['r3', '📋 Bianca: scorer, notează timpii'], ['r4', '🧑‍⚖️ Andrei: arbitru la sosire']], 80, { m: 21, bg: '#e0f2fe' }, 66);

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Iepu. Azi parcurgem toată lecția despre arbitraj: cine face parte din echipa de arbitraj, ce semnale folosește fiecare și cum îndeplinești tu, la ora de sport, rolul de arbitru, scorer, cronometror, tușier sau starter.', s: { obiecte: ECHIPA } },
  { c: 'C', poza: 'gandeste', t: 'Eu credeam că la un meci e doar arbitrul cu fluierul.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Arbitrul e cel mai ușor de văzut, dar nu e singur. Întâi, să ne amintim ce știm. Arbitrul conduce jocul și este imparțial: nu ține cu nicio echipă.', s: { obiecte: [ob('arb', '🧑‍⚖️', 'arbitrul: imparțial', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Fluierul scurt oprește jocul. La fotbal, ambele brațe întinse înainte arată avantajul, cartonașul galben e un avertisment, iar cel roșu înseamnă eliminare. La baschet, pumnul ridicat arată un fault.', s: { obiecte: STIM } },
  { c: 'B', q: { text: 'Ce înseamnă că arbitrul este imparțial?', var: ['nu ține cu nicio echipă', 'fluieră foarte des', 'ține cu echipa gazdă'], corect: 'nu ține cu nicio echipă', bine: 'Corect! Le judecă la fel pe amândouă echipele.', rau: 'Imparțial înseamnă că nu ține cu nicio echipă și le judecă la fel.' } },
  { c: 'B', q: { text: 'La fotbal, arbitrul întinde ambele brațe înainte. Ce înseamnă?', var: ['avantaj', 'penalti', 'eliminare'], corect: 'avantaj', bine: 'Bravo! Jocul continuă, pentru că echipa faultată are o ocazie bună.', rau: 'Ambele brațe întinse înainte înseamnă avantaj: arbitrul lasă jocul să continue.' } },

  // Echipa de arbitraj
  { cap: 2, c: 'B', poza: 'arata', t: 'Terenul e mare și se întâmplă multe deodată. De aceea, într-o competiție lucrează o echipă de arbitraj. Arbitrul conduce jocul și ia decizia finală. Ceilalți îl ajută, fiecare cu sarcina lui.', s: { obiecte: cu(ECHIPA, 'arb', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Scorerul ține scorul. Cronometrorul măsoară timpul. Tușierul urmărește linia de margine. Starterul dă startul la alergări.', s: { obiecte: cu(ECHIPA, ['sc', 'cr', 'tu', 'st'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Toată echipa vorbește prin semnale. Pe cele auditive le auzim: fluierul și semnalul sonor de la baschet, la sfârșitul unei perioade. Pe cele vizuale le vedem: brațele, cartonașele și stegulețele.', s: { obiecte: FELURI } },
  { c: 'C', poza: 'gandeste', t: 'De ce semne? N-ar fi mai simplu să strige?' },
  { c: 'B', poza: 'arata', t: 'Pe teren e zgomot, iar jucătorii sunt departe. Fluierul se aude peste tot, iar un semn se vede de departe. Semnele oficiale sunt aceleași în multe țări, așa că le înțeleg toți.' },
  { c: 'B', q: { text: 'Stegulețul tușierului este un semnal...', var: ['vizual', 'auditiv'], corect: 'vizual', bine: 'Corect! Îl vedem, deci este vizual.', rau: 'Stegulețul nu se aude, se vede. Este un semnal vizual.' } },
  { c: 'B', q: { text: 'Cine ia decizia finală într-un joc?', var: ['arbitrul', 'tușierul', 'scorerul'], corect: 'arbitrul', bine: 'Bravo! Ajutoarele îi dau informații, iar decizia o ia arbitrul.', rau: 'Ajutoarele îl ajută pe arbitru să vadă și să numere, dar decizia finală o ia arbitrul.' } },

  // Scorerul
  { cap: 3, c: 'B', poza: 'arata', t: 'Scorerul stă la masa oficială și completează foaia de joc. Înainte de joc scrie echipele și numerele jucătorilor. În timpul jocului notează punctele, faulturile fiecărui jucător și minutele de întrerupere.', s: { obiecte: FOAIA } },
  { c: 'B', poza: 'arata', t: 'La baschet, după un fault, arbitrul se întoarce spre masă și arată cu degetele numărul de pe tricoul jucătorului care a greșit. Scorerul îl notează în dreptul acelui jucător.', s: { obiecte: NUMAR } },
  { c: 'B', poza: 'arata', t: 'Când un jucător ajunge la cinci faulturi, scorerul îl anunță pe arbitru. Jucătorul iese din joc, iar în locul lui intră un coechipier.', s: { obiecte: cu(FOAIA, 'f4', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Tot cu degetele, arbitrul arată cât valorează un coș. Un deget: un punct, de la aruncarea liberă. Două degete: două puncte, coșul obișnuit. Trei degete: aruncarea de trei puncte, de departe.', s: { obiecte: DEGETE } },
  { c: 'B', q: { text: 'Arbitrul ridică un deget după un coș. Ce notează scorerul?', var: ['un punct', 'trei puncte', 'un fault'], corect: 'un punct', bine: 'Corect! Un deget: un punct, de la aruncarea liberă.', rau: 'După un coș, degetele arată valoarea lui. Un deget înseamnă un punct.' } },
  { c: 'B', q: { text: 'Un jucător a ajuns la cinci faulturi. Ce face scorerul?', var: ['îl anunță pe arbitru', 'nu spune nimic', 'șterge un fault'], corect: 'îl anunță pe arbitru', bine: 'Bravo! Arbitrul oprește jocul, iar jucătorul iese.', rau: 'Scorerul numără faulturile. La al cincilea fault îl anunță pe arbitru, iar jucătorul iese din joc.' } },

  // Cronometrorul
  { cap: 4, c: 'B', poza: 'arata', t: 'Cronometrorul măsoară timpul de joc. La baschet, oprește ceasul la fiecare fluier al arbitrului și îl pornește din nou când jocul reîncepe. Așa se joacă exact timpul stabilit.', s: { obiecte: [ob('ceas', '⏱️', 'fluier: ceasul se oprește', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'La handbal, pentru un joc nesportiv, arbitrul poate ridica două degete spre jucător: eliminare pentru două minute. Cronometrorul măsoară cele două minute, apoi jucătorul se poate întoarce în joc.', s: { obiecte: [et('h2', '✌️ 2 minute afară', 312, 150, '#fde68a', 28)] } },
  { c: 'B', poza: 'arata', t: 'La alergare, cronometrorul stă la sosire. Pornește cronometrul când vede semnalul starterului: brațul care coboară. Îl oprește când trunchiul alergătorului trece linia de sosire. Capul sau brațul întins nu contează.', s: { obiecte: PISTA } },
  { c: 'C', poza: 'gandeste', t: 'De ce privește brațul? Nu e mai ușor să asculte fluierul?' },
  { c: 'B', poza: 'arata', t: 'Pentru că sunetul vine mai încet decât lumina. Brațul care coboară îl vezi imediat, dar fluierul se aude puțin mai târziu. Dacă ar porni ceasul la sunet, timpul ar ieși mai mic decât cel adevărat.' },
  { c: 'B', q: { text: 'Cronometrorul pornește ceasul când...', var: ['vede brațul starterului coborând', 'aude publicul', 'alergătorul e la jumătate'], corect: 'vede brațul starterului coborând', bine: 'Corect! Lumina ajunge la el imediat, sunetul puțin mai târziu.', rau: 'Cronometrorul pornește ceasul când vede semnalul, adică brațul care coboară.' } },
  { c: 'B', q: { text: 'Ce parte a corpului trebuie să treacă linia ca să se oprească ceasul?', var: ['trunchiul', 'brațul întins', 'capul'], corect: 'trunchiul', bine: 'Bravo! Contează trunchiul, adică pieptul și spatele.', rau: 'La sosire contează trunchiul alergătorului, nu capul sau brațul întins.' } },

  // Tușierul și starterul
  { cap: 5, c: 'B', poza: 'arata', t: 'Linia de margine a terenului se numește tușă. De aici vine numele tușierului: stă lângă tușă și urmărește mingea. La fotbal i se spune și arbitru asistent.', s: { obiecte: [ob('tu', '🚩', 'tușierul, lângă tușă', 312, 150, 110)] } },
  { c: 'B', poza: 'arata', t: 'Tușierul ridică stegulețul când mingea a ieșit, apoi îl înclină în direcția în care atacă echipa care repune mingea. Dacă a văzut un fault, flutură stegulețul. Arbitrul îl vede și decide.', s: { obiecte: TUSA } },
  { c: 'B', q: { text: 'Tușierul ridică stegulețul și îl ține nemișcat. Ce s-a întâmplat?', var: ['mingea a ieșit din teren', 's-a marcat un gol', 's-a terminat repriza'], corect: 'mingea a ieșit din teren', bine: 'Corect! Apoi înclină stegulețul spre echipa care repune mingea.', rau: 'Stegulețul ridicat arată că mingea a ieșit. Dacă l-ar flutura, ar arăta un fault.' } },
  { c: 'B', poza: 'arata', t: 'Starterul dă startul la alergări. La Pe locuri, alergătorii vin la linie. La Gata, stau nemișcați. Apoi starterul fluieră și coboară brațul în același timp.', s: { obiecte: START } },
  { c: 'B', poza: 'arata', t: 'Dacă un alergător pornește înainte de semnal, e start greșit. Starterul oprește cursa și o reia. Nu dă semnalul cât timp cineva încă se așază la linie.', s: { obiecte: cu(START, 's3', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'La sărituri și la aruncări, arbitrii au două stegulețe. Stegulețul alb arată o încercare bună, care se măsoară. Stegulețul roșu arată o încercare greșită, de exemplu când săritorul a călcat peste linia de bătaie.', s: { obiecte: STEAGURI } },
  { c: 'B', q: { text: 'La aruncarea mingii de oină, arbitrul ridică stegulețul alb. Ce înseamnă?', var: ['aruncarea e bună și se măsoară', 'aruncarea e greșită', 'urmează pauza'], corect: 'aruncarea e bună și se măsoară', bine: 'Bravo! Alb: încercare bună. Roșu: încercare greșită.', rau: 'Stegulețul alb arată o încercare bună, care se măsoară. Cel roșu arată o încercare greșită.' } },

  // Eu sunt arbitru
  { cap: 6, c: 'B', poza: 'arata', t: 'La ora de sport, rolurile de arbitraj se dau prin rotație: azi ești arbitru, data viitoare scorer, apoi cronometror sau tușier. Așa fiecare învață toate rolurile.', s: { obiecte: ECHIPA } },
  { c: 'B', poza: 'arata', t: 'Înainte de joc, arbitrul stabilește regulile împreună cu profesorul și cu căpitanii. În timpul jocului stă aproape de minge, fluieră scurt și clar, arată semnul și explică pe scurt. Judecă la fel ambele echipe.', s: { obiecte: ARBITREZ } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă un coleg se ceartă cu mine când sunt arbitru?' },
  { c: 'B', poza: 'arata', t: 'Rămâi calm și explici pe scurt decizia. Doar căpitanul poate întreba, politicos. Dacă cearta continuă, chemi profesorul. Arbitrul nu țipă și nu jignește pe nimeni.' },
  { c: 'B', q: { text: 'Ești arbitru, iar prietenul tău face un fault. Ce faci?', var: ['fluier și arăt faultul', 'mă prefac că n-am văzut', 'îl las de data asta'], corect: 'fluier și arăt faultul', bine: 'Corect! Arbitrul e imparțial și judecă la fel pe toți, chiar și pe prieteni.', rau: 'Un arbitru imparțial judecă la fel pe toți. Fluieri și arăți faultul, chiar dacă e prietenul tău.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Acum capcanele. Cronometrorul care pornește ceasul la sunet greșește timpul. Scorerul neatent notează coșul la echipa greșită. Starterul grăbit dă semnalul când nu toți sunt gata.', s: { obiecte: cu(GRESELI, ['x1', 'x2', 'x3'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Arbitrul care fluieră fără să arate semnul îi lasă pe toți să ghicească. Și nimeni din echipa de arbitraj nu ține cu prietenii.', s: { obiecte: cu(GRESELI, ['x4', 'x5'], { lumina: true }) } },
  { c: 'C', poza: 'gandeste', t: 'Și dacă scorerul greșește scorul?' },
  { c: 'B', q: { text: 'Ești scorer și observi că ai notat un coș la echipa greșită. Ce faci?', var: ['îl anunț pe arbitru și corectăm', 'nu spun nimic', 'șterg tot scorul'], corect: 'îl anunț pe arbitru și corectăm', bine: 'Bravo! Recunoaștem greșeala cinstit, iar arbitrul corectează scorul la prima oprire.', rau: 'Greșeala se recunoaște. Îl anunți pe arbitru, iar scorul se corectează la prima oprire a jocului.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Să organizăm o alergare de viteză arbitrată de elevi. Profesorul împarte rolurile: starter, cronometror, un scorer care notează timpii și un arbitru la sosire.', s: { obiecte: ROLURI } },
  { c: 'B', q: { text: 'Unde stă Tudor, cronometrorul?', var: ['la linia de sosire', 'lângă Sara, la start', 'în mijlocul pistei'], corect: 'la linia de sosire', bine: 'Corect! De la sosire vede brațul Sarei și oprește ceasul când alergătorul trece linia.', rau: 'Cronometrorul stă la sosire. De acolo vede semnalul de start și oprește ceasul la trecerea liniei.' } },
  { c: 'B', poza: 'arata', t: 'Acum un meci de minibaschet. Scorerul are pe foaie: Roșii, opt puncte, Albaștri, șase puncte. Albaștrii înscriu un coș de trei puncte, apoi Roșii un coș obișnuit.', s: { obiecte: [], creta: ['Roșii 8 – Albaștri 6', 'Albaștri: un coș de 3 puncte', 'Roșii: un coș obișnuit ✌️'], cretaY: 140 } },
  { c: 'B', q: { text: 'Care este acum scorul?', var: ['Roșii 10 – Albaștri 9', 'Roșii 9 – Albaștri 8', 'Roșii 8 – Albaștri 9'], corect: 'Roșii 10 – Albaștri 9', bine: 'Bravo! Albaștri: șase plus trei fac nouă. Roșii: opt plus doi fac zece.', rau: 'Albaștri: șase plus trei fac nouă. Roșii primesc două puncte pentru coșul obișnuit: opt plus doi fac zece.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, scorerul și cronometrorul îi spun profesorului scorul și timpul. Arbitrul anunță rezultatul, iar echipele își strâng mâna. Tu ai avut grijă ca jocul să fie corect pentru toți!', s: { creta: [], obiecte: [ob('fin', '🤝', 'echipele își strâng mâna', 312, 160, 110)] } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Citește-o încă o dată, ca să ții minte tot.', s: { obiecte: [], card: { titlu: '📒 Fișa lecției', randuri: ['Echipa de arbitraj: arbitrul, scorerul, cronometrorul, tușierul, starterul.', 'Semnale auditive: fluierul, semnalul sonor. Vizuale: brațele, cartonașele, stegulețele.', 'Scorerul completează foaia de joc: puncte, faulturi, întreruperi.', 'Cronometrorul pornește ceasul când vede semnalul și îl oprește când trunchiul trece linia.', 'Tușierul: stegulețul ridicat, înclinat sau fluturat.', 'Starterul: Pe locuri, Gata, semnalul. Steguleț alb: bun; roșu: greșit.', 'Arbitrul e imparțial și ia decizia finală.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele de ținut minte.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['scorer: cel care ține scorul', 'cronometror: cel care măsoară timpul', 'tușă: linia de margine a terenului', 'tușier: arbitrul de lângă tușă', 'starter: cel care dă startul', 'imparțial: care nu ține cu nimeni'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Echipa de arbitraj: arbitrul, scorerul, cronometrorul, tușierul și starterul. Decizia finală o ia arbitrul.',
    'Semnalele auditive le auzim (fluierul, semnalul sonor); semnalele vizuale le vedem (brațele, cartonașele, stegulețele).',
    'Scorerul completează foaia de joc: punctele, faulturile fiecărui jucător, minutele de întrerupere.',
    'La baschet, arbitrul arată scorerului numărul jucătorului și valoarea coșului (1, 2 sau 3 degete).',
    'Cronometrorul stă la sosire, pornește ceasul când vede semnalul starterului și îl oprește când trunchiul trece linia.',
    'Tușierul stă lângă tușă (linia de margine); ridică, înclină sau flutură stegulețul.',
    'Starterul: „Pe locuri!”, „Gata!”, semnalul. Pornirea înainte de semnal este start greșit.',
    'La sărituri și aruncări: stegulețul alb = încercare bună, stegulețul roșu = încercare greșită.',
  ],
  cuvinte: [
    { cuvant: 'scorer', sens: 'membrul echipei de arbitraj care ține scorul' },
    { cuvant: 'cronometror', sens: 'cel care măsoară timpul cu cronometrul' },
    { cuvant: 'tușă', sens: 'linia de margine a terenului' },
    { cuvant: 'tușier', sens: 'arbitrul de lângă linia de margine, cu steguleț' },
    { cuvant: 'starter', sens: 'cel care dă startul la alergări' },
    { cuvant: 'imparțial', sens: 'care nu ține cu nicio echipă' },
  ],
  intrebari: [
    { q: 'Ce face scorerul?', r: 'Completează foaia de joc: notează punctele, faulturile și minutele de întrerupere.' },
    { q: 'De ce pornește cronometrorul ceasul când vede semnalul, nu când îl aude?', r: 'Pentru că lumina ajunge mai repede decât sunetul; altfel timpul ar ieși mai mic.' },
    { q: 'Ce arată stegulețul roșu la săritura în lungime?', r: 'O încercare greșită, de exemplu când s-a călcat peste linia de bătaie.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Arbitrul conduce și ia decizia finală. Scorerul ține scorul, cronometrorul măsoară timpul, tușierul semnalizează cu stegulețul, iar starterul dă startul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Cine măsoară timpul?', null, 'cronometrorul', ['scorerul', 'tușierul']),
    b('Cine ține scorul?', null, 'scorerul', ['starterul', 'cronometrorul']),
    b('Tușa este...', null, 'linia de margine a terenului', ['linia de la mijloc', 'poarta']),
    b('Fluierul este un semnal...', null, 'auditiv', ['vizual'], 'Semnalele auditive le auzim, pe cele vizuale le vedem.'),
    // mediu
    e('Cine spune „Pe locuri! Gata!” și dă semnalul?', 'Cine spune Pe locuri, Gata, și dă semnalul?', 'starterul', ['arbitrul de la sosire', 'scorerul']),
    e('Tușierul flutură stegulețul. Ce arată?', null, 'un fault', ['mingea a ieșit', 'un gol'], 'Stegulețul ridicat arată că mingea a ieșit. Fluturat, arată un fault.'),
    e('Stegulețul roșu, la săritura în lungime, arată o încercare...', null, 'greșită', ['bună', 'de antrenament'], 'Alb: încercare bună. Roșu: încercare greșită.'),
    e('La baschet, la fiecare fluier al arbitrului, cronometrorul...', null, 'oprește ceasul', ['lasă ceasul să meargă', 'pornește o repriză nouă']),
    e('La handbal, arbitrul ridică două degete spre un jucător. Ce înseamnă?', null, 'eliminare pentru două minute', ['două puncte', 'două faulturi'], 'La handbal, două degete arătate spre jucător înseamnă eliminare pentru două minute.'),
    // de gândire
    e('De ce pornește cronometrorul ceasul când vede brațul starterului?', null, 'lumina ajunge mai repede decât sunetul', ['brațul e mai frumos', 'fluierul nu se aude deloc'], 'Brațul se vede imediat, fluierul se aude puțin mai târziu. Timpul măsurat la sunet ar ieși prea mic.'),
    e('Scor: 12 – 9. Echipa a doua înscrie o aruncare liberă. Scorul devine...', 'Scorul este doisprezece la nouă. Echipa a doua înscrie o aruncare liberă. Cât devine scorul?', '12 – 10', ['13 – 9', '12 – 11'], 'Aruncarea liberă valorează un punct: nouă plus unu fac zece.'),
    e('Alergătorul trece linia cu brațul întins, dar trunchiul e încă în urmă. Ceasul se oprește?', null, 'nu, abia când trece trunchiul', ['da, la brațul întins', 'da, la cap'], 'La sosire contează trunchiul, nu brațul sau capul.'),
    e('Ești arbitru, iar prietenul tău face fault. Ce faci?', null, 'fluier și arăt faultul', ['îl las să continue', 'ascund greșeala'], 'Arbitrul e imparțial: judecă la fel pe toți.'),
  ];
}
