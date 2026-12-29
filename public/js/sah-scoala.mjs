// ♟️ Școala de șah: treptele (cu centurile lor), lecțiile, colecția de table și piese și verificarea răspunsurilor.
// Același fișier e folosit în aplicație (ca să arate lecția) și pe server (ca să verifice ce a făcut copilul).
//
// O lecție e o listă de pași. Pașii fără `tip` (sau cu tip 'arata') sunt explicațiile lui Poni; ceilalți sunt
// sarcini pe care copilul le rezolvă pe tablă:
//  casuta     atinge căsuța `tinta`
//  atinge     atinge toate căsuțele unde poate merge piesa de pe `piesa`
//  du         du piesa la steluță (`tinta`) în cel mult `max` mutări (doar copilul mută)
//  ia         ia toate piesele negre în cel mult `max` mutări (doar copilul mută)
//  kooli      Kooli face o mutare (sau spune ceva); copilul zice dacă e bine. Răspunsul bun: `corect`, iar dacă
//             lipsește, dacă mutarea e voie. `dece` explică.
//  alege      o întrebare cu variante (`corect` = indexul variantei bune)
//  sah        dă șah regelui negru într-o mutare
//  scapa      scapă de șah (`cum`: 'rege' mutând regele, 'ia' luând piesa care dă șah, 'acopera' punând o piesă între)
//  mat        dă mat într-o mutare
//  sigur      ia o piesă neagră fără ca piesa ta să poată fi luată
//  rocada     fă rocada (`parte`: 'mica' sau 'mare')
//  transforma du pionul pe ultimul rând și transformă-l (`in`: piesa cerută; `siSah`: piesa nouă dă șah)
//  trecere    ia pionul negru în trecere
//  salveaza   piesa de pe `piesa` e atacată: mut-o pe o căsuță unde nu o poate lua nimeni
//  furculita  mută o piesă ca să atace deodată două piese negre (regele sau piese, nu pioni)
//  tintuire   țintuiește o piesă neagră (de rege sau de o piesă mai valoroasă), cu piesa ta în siguranță
//  frigare    atacă regele sau o piesă mare care are în spate altă piesă, cu piesa ta în siguranță
//  mat2       mat în 2 mutări: răspunsul e [prima mutare, matul]; între ele, negrul se apără (T.aparare)
//  prinde     regula pătratului: mută regele ca să prinzi pionul negru
//  alearga    pionul care aleargă: mutarea după care regele negru nu-l mai prinde
// Poziția fiecărui pas: `fen` (+ `ep`, `rocada`, `tura`); dacă lipsește, rămâne cea de la pasul de dinainte.
import * as R from './sah-reguli.mjs';
import * as T from './sah-tactici.mjs';

const T4 = '4/4/4/4';
const T6 = '6/6/6/6/6/6';
const T8 = '8/8/8/8/8/8/8/8';
const START = R.START_8;

export const TREPTE = [
  {
    id: 'alba', centura: 'Centura albă', culoare: '#f8fafc', margine: '#94a3b8', titlu: 'Tabla și primele piese', tabla: '4×4',
    lectii: [
      {
        id: 'tabla', titlu: 'Tabla de șah', icon: '🏁',
        pasi: [
          { fen: T4, t: 'Salut, {nume}! Eu sunt Poni, profesorul tău de șah. Kooli învață și el, alături de tine. Începem cu tabla!' },
          { t: 'Tabla de șah e făcută din căsuțe închise și deschise la culoare, puse pe rând. Noi începem cu o tablă mică, de 4 pe 4.' },
          { lumineaza: ['a1', 'b1', 'c1', 'd1'], t: 'Fiecare coloană are o literă: a, b, c, d. Uite rândul de jos: a1, b1, c1, d1.' },
          { lumineaza: ['a1', 'a2', 'a3', 'a4'], t: 'Fiecare rând are un număr. Coloana a are căsuțele a1, a2, a3 și a4.' },
          { tip: 'casuta', tinta: 'b3', t: 'Atinge căsuța b3: coloana b, rândul 3.' },
          { tip: 'casuta', tinta: 'd1', t: 'Acum atinge căsuța d1.' },
          { tip: 'kooli', lumineaza: ['a1'], corect: false, t: 'Kooli zice că acolo unde e lumina e căsuța d4. Are dreptate?', dece: 'Nu are! Lumina e pe a1: coloana a, rândul 1.' },
          { fen: T8, t: 'Tabla adevărată e mare: 8 coloane, de la a la h, și 8 rânduri. Ajungem și la ea!' },
          { tip: 'casuta', tinta: 'e4', t: 'Atinge căsuța e4 pe tabla mare.' },
        ],
      },
      {
        id: 'turnul', titlu: 'Turnul', icon: '🏰',
        pasi: [
          { fen: '4/4/1R2/4', mutariDin: 'b2', t: 'Acesta e turnul. Turnul merge drept: înainte, înapoi, la stânga sau la dreapta. Câte căsuțe vrea!' },
          { fen: '4/4/R3/R3', mutariDin: 'a1', t: 'Turnul nu sare peste alte piese. Turnul de jos nu poate urca: îl oprește turnul de deasupra.' },
          { tip: 'atinge', fen: '4/2R1/4/4', piesa: 'c3', t: 'Atinge toate căsuțele unde poate merge turnul.' },
          { tip: 'du', fen: '4/4/4/R3', tinta: 'd4', max: 2, t: 'Du turnul la steluță în 2 mutări.' },
          { fen: '1p2/4/4/1R2', mutariDin: 'b1', t: 'Turnul ia o piesă a adversarului mutându-se pe căsuța ei. Piesa luată iese de pe tablă și merge la odihnă.' },
          { tip: 'ia', fen: '4/p2p/4/R3', max: 2, t: 'Ia amândoi pionii negri în 2 mutări.' },
          { tip: 'kooli', fen: '4/4/4/R3', mutare: ['a1', 'c3'], t: 'Kooli mută turnul de pe a1 pe c3. E bine?', dece: 'Greșit! Turnul merge doar drept, nu pe diagonală.' },
          { tip: 'kooli', fen: '4/4/4/R3', mutare: ['a1', 'a4'], t: 'Acum Kooli mută turnul de pe a1 pe a4. E bine?', dece: 'Bine! Turnul a mers drept în sus.' },
        ],
      },
      {
        id: 'nebunul', titlu: 'Nebunul', icon: '⛪',
        pasi: [
          { fen: '4/4/1B2/4', mutariDin: 'b2', t: 'Acesta e nebunul. Nebunul merge pe diagonală, oricâte căsuțe.' },
          { lumineaza: ['a1', 'b2', 'c3', 'd4', 'a3', 'c1'], t: 'Nebunul stă mereu pe căsuțe de aceeași culoare. Cel care pornește de pe o căsuță închisă rămâne pe căsuțe închise toată partida.' },
          { tip: 'atinge', fen: '4/4/2B1/4', piesa: 'c2', t: 'Atinge toate căsuțele unde poate merge nebunul.' },
          { tip: 'du', fen: '4/4/4/B3', tinta: 'c1', max: 2, t: 'Du nebunul la steluță în 2 mutări.' },
          { tip: 'ia', fen: '1p2/2p1/4/B3', max: 2, t: 'Ia amândoi pionii negri în 2 mutări.' },
          { tip: 'kooli', fen: '4/4/4/B3', mutare: ['a1', 'a3'], t: 'Kooli mută nebunul de pe a1 pe a3. E bine?', dece: 'Greșit! Nebunul nu merge drept, doar pe diagonală.' },
          { tip: 'kooli', fen: '4/4/4/B3', stea: 'b1', corect: false, t: 'Kooli zice că nebunul poate ajunge la steluță, dacă face destule mutări. Are dreptate?', dece: 'Nu are! Steluța e pe o căsuță deschisă, iar nebunul nostru stă pe căsuțe închise. Nu își schimbă niciodată culoarea.' },
        ],
      },
      {
        id: 'regina', titlu: 'Regina', icon: '👸',
        pasi: [
          { fen: '4/4/1Q2/4', mutariDin: 'b2', t: 'Aceasta e regina, cea mai puternică piesă. Merge și ca turnul, și ca nebunul.' },
          { tip: 'atinge', fen: '4/1Q2/4/4', piesa: 'b3', t: 'Atinge toate căsuțele unde poate merge regina.' },
          { tip: 'du', fen: '4/4/4/Q3', tinta: 'd3', max: 2, t: 'Du regina la steluță în 2 mutări.' },
          { tip: 'ia', fen: '4/2p1/4/Q1p1', max: 2, t: 'Ia amândoi pionii negri în 2 mutări.' },
          { tip: 'ia', fen: 'p2p/4/4/p2Q', max: 3, t: 'Ia toți cei trei pioni în 3 mutări.' },
          { tip: 'kooli', fen: '4/4/4/Q3', mutare: ['a1', 'b3'], t: 'Kooli mută regina de pe a1 pe b3. E bine?', dece: 'Greșit! Regina merge drept sau pe diagonală, dar nu sare ca un cal.' },
        ],
      },
      {
        id: 'regele', titlu: 'Regele', icon: '🤴',
        pasi: [
          { fen: '4/4/1K2/4', mutariDin: 'b2', t: 'Acesta e regele. Regele merge doar o căsuță, în orice parte.' },
          { t: 'Regele e cea mai importantă piesă. Dacă e prins, partida s-a terminat. De aceea îl păzim mereu!' },
          { tip: 'atinge', fen: '4/4/4/K3', piesa: 'a1', t: 'Atinge toate căsuțele unde poate merge regele.' },
          { tip: 'du', fen: '4/4/4/K3', tinta: 'd4', max: 3, t: 'Du regele la steluță în 3 mutări. Regele merge încet!' },
          { tip: 'ia', fen: '4/1p2/1p2/K3', max: 2, t: 'Ia amândoi pionii negri în 2 mutări.' },
          { tip: 'kooli', fen: '4/4/4/K3', mutare: ['a1', 'a3'], t: 'Kooli mută regele de pe a1 pe a3. E bine?', dece: 'Greșit! Regele merge doar o căsuță.' },
        ],
      },
    ],
  },
  {
    id: 'galbena', centura: 'Centura galbenă', culoare: '#facc15', margine: '#a16207', titlu: 'Calul și pionul', tabla: '6×6',
    lectii: [
      {
        id: 'calul', titlu: 'Calul', icon: '🐴',
        pasi: [
          { fen: '6/6/6/2N3/6/6', mutariDin: 'c3', t: 'Acesta e calul. Calul sare în formă de L: două căsuțe drept, apoi una într-o parte.' },
          { fen: '6/6/6/6/RRR3/RNR3', mutariDin: 'b1', t: 'Calul e singura piesă care sare peste altele! Uite: e înconjurat, dar tot poate sări.' },
          { tip: 'atinge', fen: '6/6/3N2/6/6/6', piesa: 'd4', t: 'Atinge toate căsuțele unde poate sări calul.' },
          { tip: 'du', fen: '6/6/6/6/6/N5', tinta: 'c5', max: 2, t: 'Du calul la steluță în 2 sărituri.' },
          { tip: 'ia', fen: '6/6/4p1/2p3/6/1N4', max: 2, t: 'Ia amândoi pionii negri în 2 sărituri.' },
          { tip: 'kooli', fen: '6/6/6/6/6/1N4', mutare: ['b1', 'b3'], t: 'Kooli mută calul de pe b1 pe b3. E bine?', dece: 'Greșit! Calul nu merge drept: sare în formă de L.' },
        ],
      },
      {
        id: 'pionul', titlu: 'Pionul', icon: '♟️',
        pasi: [
          { fen: '6/6/6/6/2P3/6', mutariDin: 'c2', t: 'Acesta e pionul. Merge doar înainte, câte o căsuță. La prima lui mutare poate sări două căsuțe.' },
          { fen: '6/6/2P3/6/6/6', mutariDin: 'c4', t: 'Pionul nu merge niciodată înapoi.' },
          { fen: '6/6/1p1p2/2P3/6/6', mutariDin: 'c3', t: 'Pionul ia altfel decât merge: pe diagonală, o căsuță înainte.' },
          { fen: '6/6/6/2p3/2P3/6', mutariDin: 'c2', t: 'Dacă în fața pionului stă o piesă, pionul se oprește. Nu o poate lua înainte!' },
          { tip: 'atinge', fen: '6/6/6/2p3/3P2/6', piesa: 'd2', t: 'Atinge toate căsuțele unde poate merge pionul.' },
          { tip: 'du', fen: '6/6/6/6/1P4/6', tinta: 'b5', max: 2, t: 'Du pionul la steluță în 2 mutări. Amintește-ți săritura de la început!' },
          { tip: 'ia', fen: '6/6/4p1/3p2/2P3/6', max: 2, t: 'Ia amândoi pionii negri în 2 mutări.' },
          { tip: 'kooli', fen: '6/6/6/2p3/2P3/6', mutare: ['c2', 'c3'], t: 'Kooli ia pionul negru din fața lui. E bine?', dece: 'Greșit! Pionul nu ia înainte, ia doar pe diagonală.' },
          { tip: 'kooli', fen: '6/6/2P3/6/6/6', mutare: ['c4', 'c3'], t: 'Kooli mută pionul înapoi, pe c3. E bine?', dece: 'Greșit! Pionul nu merge niciodată înapoi.' },
        ],
      },
      {
        id: 'razboiul', titlu: 'Războiul pionilor', icon: '🏁',
        pasi: [
          { fen: '6/pppppp/6/6/PPPPPP/6', t: 'În Războiul pionilor joacă doar pionii. Câștigă cine duce primul un pion pe ultimul rând sau cine ia toți pionii celuilalt.' },
          { fen: '6/p5/6/4P1/6/6', lumineaza: ['e4', 'e5', 'e6'], t: 'Pionul alb de pe e3 nu mai are niciun pion negru în față, nici pe coloanele de lângă. E un pion liber: pe el trebuie să-l duci înainte!' },
          { tip: 'ia', fen: '6/6/3p2/2P3/6/6', max: 1, t: 'Ia pionul negru.' },
          { tip: 'kooli', fen: '6/6/3p2/6/2P3/6', corect: false, t: 'Kooli zice că pionul alb de pe c2 e liber. Are dreptate?', dece: 'Nu e liber: pionul negru de pe d4 e pe coloana de lângă și îl poate lua când trece pe lângă el.' },
          { tip: 'alege', t: 'Cine câștigă Războiul pionilor?', variante: ['Cine duce primul un pion pe ultimul rând', 'Cine face mai multe mutări', 'Cine mută pionii înapoi'], corect: 0 },
          { tip: 'du', fen: '6/6/6/6/3P2/6', tinta: 'd6', max: 3, t: 'Du pionul pe ultimul rând în 3 mutări. Așa câștigi!' },
          { t: 'Bravo! Acum poți juca Războiul pionilor cu Kooli. Îl găsești în Școala de șah.' },
        ],
      },
      {
        id: 'tabla-mare', titlu: 'Toate piesele pe tabla mare', icon: '♔',
        pasi: [
          { fen: R.START_8, t: 'Pe tabla mare, fiecare jucător are 16 piese: 8 pioni, 2 turnuri, 2 cai, 2 nebuni, o regină și un rege.' },
          { lumineaza: ['a1', 'h1', 'a8', 'h8'], t: 'Turnurile stau în colțuri.' },
          { lumineaza: ['b1', 'g1', 'c1', 'f1'], t: 'Lângă turnuri stau caii, apoi nebunii.' },
          { lumineaza: ['d1', 'd8'], t: 'Regina stă pe căsuța de culoarea ei: regina albă pe o căsuță deschisă, regina neagră pe una închisă.' },
          { t: 'Albul mută primul. Apoi jucătorii mută pe rând, câte o piesă.' },
          { tip: 'casuta', tinta: 'e1', t: 'Atinge regele alb.' },
          { tip: 'casuta', tinta: 'h1', t: 'Atinge turnul alb din colțul din dreapta jos.' },
          { tip: 'alege', t: 'Câte piese are fiecare jucător la începutul partidei?', variante: ['8', '16', '32'], corect: 1 },
          { tip: 'kooli', fen: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBKQBNR', corect: false, t: 'Kooli a așezat piesele albe. E bine?', dece: 'Nu! Kooli a încurcat regele cu regina. Regina albă stă pe d1, pe căsuța deschisă.' },
        ],
      },
    ],
  },
  {
    id: 'portocalie', centura: 'Centura portocalie', culoare: '#fb923c', margine: '#c2410c', titlu: 'Șah și mat', tabla: '8×8',
    lectii: [
      {
        id: 'valoarea', titlu: 'Cât valorează piesele', icon: '⚖️',
        pasi: [
          { fen: '8/8/8/8/8/8/8/1PNBRQ2', t: 'Piesele nu valorează la fel. Pionul: 1 punct. Calul și nebunul: 3. Turnul: 5. Regina: 9.' },
          { t: 'Regele nu are puncte: el e toată partida! Dacă e prins, s-a terminat.' },
          { tip: 'alege', t: 'Ce valorează mai mult?', variante: ['Un turn', 'Un cal'], corect: 0 },
          { tip: 'alege', t: 'Ce valorează mai mult?', variante: ['Regina (9 puncte)', 'Două turnuri (5 + 5 puncte)'], corect: 1 },
          { fen: '8/8/4p3/3p4/n7/8/8/3Q4', t: 'O piesă e în siguranță dacă, după ce ai mutat, adversarul nu o poate lua.' },
          { tip: 'sigur', t: 'Ia o piesă neagră fără să-ți pierzi regina.' },
          { tip: 'kooli', mutare: ['d1', 'd5'], corect: false, t: 'Kooli ia pionul de pe d5 cu regina. E o mutare bună?', dece: 'Mutarea e voie, dar nu e bună: pionul de pe e6 îi ia regina. Kooli dă 9 puncte pe 1!' },
          { tip: 'sigur', fen: '8/8/2n5/b7/8/8/8/R6p', t: 'Ia o piesă neagră fără să-ți pierzi turnul.' },
        ],
      },
      {
        id: 'sahul', titlu: 'Șahul', icon: '⚠️',
        pasi: [
          { fen: '4k3/8/8/8/8/8/8/4R1K1', lumineaza: ['e8'], sageti: [['e1', 'e8']], t: 'Când o piesă atacă regele, spunem că regele e în șah. Regele în șah trebuie salvat imediat!' },
          { t: 'Regele nu are voie să meargă pe o căsuță atacată și nici să rămână în șah.' },
          { tip: 'sah', fen: '4k3/8/8/8/8/8/8/R5K1', t: 'Dă șah regelui negru cu turnul.' },
          { tip: 'sah', fen: '4k3/8/8/8/4N3/8/8/6K1', t: 'Dă șah regelui negru cu calul.' },
          { tip: 'sah', fen: '4k3/8/8/8/8/8/4B3/6K1', t: 'Dă șah regelui negru cu nebunul.' },
          { tip: 'kooli', fen: '4k3/8/8/8/8/8/8/3R2K1', corect: false, t: 'Kooli zice că regele negru e în șah. Are dreptate?', dece: 'Nu e în șah: turnul de pe d1 atacă coloana d, iar regele stă pe e8.' },
          { tip: 'kooli', fen: '4k3/8/8/8/B7/8/8/6K1', corect: true, t: 'Acum Kooli zice că regele negru e în șah. Are dreptate?', dece: 'Da! Nebunul de pe a4 atacă regele pe diagonală.' },
        ],
      },
      {
        id: 'scapa', titlu: 'Cum scapi de șah', icon: '🛡️',
        pasi: [
          { fen: '4r3/8/8/8/8/8/8/4K3', t: 'Regele tău e în șah! Ai trei feluri de a scăpa: muți regele, iei piesa care dă șah sau pui o piesă între ele.' },
          { tip: 'scapa', cum: 'rege', t: 'Mută regele ca să scape de șah.' },
          { tip: 'scapa', fen: 'R5r1/8/8/8/8/8/8/6K1', cum: 'ia', t: 'Ia piesa care dă șah.' },
          { tip: 'scapa', fen: '4r3/8/8/8/R7/8/8/4K3', cum: 'acopera', t: 'Pune o piesă între turnul negru și regele tău.' },
          { tip: 'kooli', fen: '4r3/8/8/8/8/8/8/4K3', mutare: ['e1', 'e2'], t: 'Kooli mută regele pe e2. E bine?', dece: 'Greșit! Pe e2 regele e tot pe coloana turnului, deci tot în șah.' },
          { tip: 'scapa', fen: '8/8/8/8/8/3n4/8/4K3', t: 'Calul dă șah. Scapă cum vrei!' },
        ],
      },
      {
        id: 'matul', titlu: 'Șah mat', icon: '🏆',
        pasi: [
          { fen: '3R2k1/5ppp/8/8/8/8/8/6K1', tura: 'b', lumineaza: ['g8'], t: 'Șah mat înseamnă: regele e în șah și nu mai are nicio scăpare. Cine dă mat câștigă partida!' },
          { t: 'Aici regele negru e atacat de turn, iar pionii lui îi închid drumul. E mat!' },
          { tip: 'mat', fen: '6k1/5ppp/8/8/8/8/8/R5K1', t: 'Dă mat într-o mutare.' },
          { tip: 'mat', fen: '7k/R7/8/8/8/8/8/1R4K1', t: 'Dă mat cu turnurile, într-o mutare.' },
          { tip: 'mat', fen: 'k7/8/1K6/8/8/8/8/7Q', t: 'Dă mat cu regina, într-o mutare.' },
          { tip: 'kooli', fen: '4k3/8/8/8/8/8/8/4R1K1', tura: 'b', corect: false, t: 'Kooli zice: e mat! Are dreptate?', dece: 'Nu e mat: regele negru poate fugi pe d7, d8, f7 sau f8.' },
          { tip: 'kooli', fen: '3R2k1/5ppp/8/8/8/8/8/6K1', tura: 'b', corect: true, t: 'Acum Kooli zice că e mat. Are dreptate?', dece: 'Da! Regele e în șah și nu are unde fugi. E mat!' },
        ],
      },
    ],
  },
  {
    id: 'verde', centura: 'Centura verde', culoare: '#22c55e', margine: '#15803d', titlu: 'Regulile speciale', tabla: '8×8',
    lectii: [
      {
        id: 'rocada', titlu: 'Rocada', icon: '🏯',
        pasi: [
          { fen: 'r3k2r/8/8/8/8/8/8/R3K2R', rocada: 'KQkq', arataMutare: ['e1', 'g1'], t: 'Rocada e o mutare specială: regele merge două căsuțe spre turn, iar turnul sare peste rege. Așa pui regele la adăpost.' },
          { t: 'Rocada e voie doar dacă regele și turnul nu au mai mutat, nu e nicio piesă între ele, iar regele nu e în șah și nu trece printr-o căsuță atacată.' },
          { tip: 'rocada', fen: '4k3/8/8/8/8/8/5PPP/4K2R', rocada: 'K', parte: 'mica', t: 'Fă rocada mică: atinge regele, apoi căsuța unde ajunge, două căsuțe spre dreapta.' },
          { tip: 'rocada', fen: '4k3/8/8/8/8/8/PPP5/R3K3', rocada: 'Q', parte: 'mare', t: 'Fă rocada mare, spre turnul din stânga.' },
          { tip: 'kooli', fen: '4r1k1/8/8/8/8/8/8/4K2R', rocada: 'K', mutare: ['e1', 'g1'], t: 'Kooli face rocada. E bine?', dece: 'Greșit! Regele e în șah, iar când ești în șah nu ai voie să faci rocada.' },
          { tip: 'kooli', fen: '5rk1/8/8/8/8/8/8/4K2R', rocada: 'K', mutare: ['e1', 'g1'], t: 'Acum Kooli face rocada aici. E bine?', dece: 'Greșit! Regele ar trece prin f1, iar căsuța f1 e atacată de turnul negru.' },
          { tip: 'kooli', fen: '4k3/8/8/8/8/8/8/R3K3', rocada: 'Q', mutare: ['e1', 'c1'], t: 'Kooli face rocada mare. E bine?', dece: 'Bine! Nicio piesă între ei, nimic atacat: rocada e voie.' },
        ],
      },
      {
        id: 'transformarea', titlu: 'Transformarea pionului', icon: '✨',
        pasi: [
          { fen: '8/4P3/8/8/8/8/8/8', mutariDin: 'e7', t: 'Când pionul ajunge pe ultimul rând, se transformă în ce piesă vrei: regină, turn, nebun sau cal.' },
          { t: 'De obicei alegem regina, pentru că e cea mai puternică. Dar uneori calul e mai bun!' },
          { tip: 'transforma', fen: '8/1P6/8/8/8/8/8/8', in: 'Q', t: 'Du pionul pe ultimul rând și transformă-l în regină.' },
          { tip: 'transforma', fen: '8/4P1k1/8/8/8/8/8/K7', siSah: true, t: 'Transformă pionul într-o piesă care dă șah regelui negru.' },
          { tip: 'kooli', fen: '8/4P3/8/8/8/8/8/8', corect: false, t: 'Kooli zice că pionul ajuns pe ultimul rând se poate face rege. Are dreptate?', dece: 'Nu! Regele e unul singur. Pionul se poate face regină, turn, nebun sau cal.' },
        ],
      },
      {
        id: 'trecerea', titlu: 'Luarea în trecere', icon: '↗️',
        pasi: [
          { fen: '8/8/8/3pP3/8/8/8/8', ep: 'd6', mutariDin: 'e5', t: 'Pionul negru tocmai a sărit două căsuțe și a ajuns lângă pionul tău. Îl poți lua ca și cum ar fi mers o singură căsuță!' },
          { t: 'Se numește luarea în trecere. E voie doar la mutarea imediat următoare, altfel ocazia trece.' },
          { tip: 'trecere', fen: '8/8/8/3pP3/8/8/8/8', ep: 'd6', t: 'Pionul negru tocmai a sărit de pe d7 pe d5. Ia-l în trecere!' },
          { tip: 'trecere', fen: '8/8/8/5Pp1/8/8/8/8', ep: 'g6', t: 'Pionul negru tocmai a sărit de pe g7 pe g5. Ia-l în trecere!' },
          { tip: 'kooli', fen: '8/8/8/3pP3/8/8/8/8', mutare: ['e5', 'd6'], t: 'Pionul negru a sărit pe d5 acum câteva mutări. Kooli îl ia acum în trecere. E bine?', dece: 'Greșit! Luarea în trecere e voie doar imediat după săritură.' },
        ],
      },
      {
        id: 'remiza', titlu: 'Patul și remiza', icon: '🤝',
        pasi: [
          { fen: 'k7/2Q5/1K6/8/8/8/8/8', tura: 'b', lumineaza: ['a8'], t: 'Pat înseamnă: nu ești în șah, dar nu mai ai nicio mutare voie. Patul e remiză: nimeni nu câștigă.' },
          { t: 'E tot remiză când au rămas doar cei doi regi sau când jucătorii se înțeleg că e remiză.' },
          { tip: 'kooli', fen: 'k7/2Q5/1K6/8/8/8/8/8', tura: 'b', corect: false, t: 'Kooli zice: negrul a pierdut, e mat! Are dreptate?', dece: 'Nu e mat, e pat! Regele negru nu e în șah, dar nu mai poate muta nicăieri. E remiză.' },
          { tip: 'mat', fen: 'k7/8/1K6/8/8/8/8/2Q5', t: 'Dă mat, dar ai grijă să nu faci pat!' },
          { tip: 'kooli', fen: '8/8/8/3k4/8/8/4K3/8', corect: true, t: 'Kooli zice: când rămân doar cei doi regi, e remiză. Are dreptate?', dece: 'Corect! Doi regi singuri nu își pot da mat.' },
          { tip: 'alege', t: 'Ce e patul?', variante: ['Un fel de mat', 'Remiză: nu ești în șah, dar nu poți muta', 'O mutare a calului'], corect: 1 },
        ],
      },
    ],
  },
  {
    id: 'albastra', centura: 'Centura albastră', culoare: '#3b82f6', margine: '#1d4ed8', titlu: 'Primele strategii', tabla: '8×8',
    lectii: [
      {
        id: 'centrul', titlu: 'Centrul tablei', icon: '🎯',
        pasi: [
          { fen: START, rocada: 'KQkq', lumineaza: ['d4', 'e4', 'd5', 'e5'], t: 'Acum știi toate regulile, {nume}! De aici învățăm cum să joci bine. Primul secret: cele patru căsuțe din mijloc se numesc centrul.' },
          { t: 'Cine are centrul are loc de joacă pentru piese. De aceea, partida începe de obicei cu un pion din mijloc: e4 sau d4.' },
          { tip: 'alege', t: 'Care e o primă mutare bună?', variante: ['Pionul de pe e2 pe e4', 'Pionul de pe h2 pe h3', 'Calul de pe b1 pe a3'], corect: 0 },
          { tip: 'atinge', fen: '8/8/8/8/3N4/8/8/8', piesa: 'd4', t: 'Calul din centru e foarte puternic. Atinge toate căsuțele unde poate sări calul de pe d4.' },
          { tip: 'atinge', fen: '8/8/8/8/8/8/8/N7', piesa: 'a1', t: 'Acum calul e în colț. Atinge căsuțele unde poate sări de aici.' },
          { tip: 'alege', t: 'Unde e calul mai puternic?', variante: ['În colț: are doar 2 mutări', 'În centru: are 8 mutări'], corect: 1 },
          { tip: 'kooli', fen: START, rocada: 'KQkq', mutare: ['a2', 'a3'], corect: false, t: 'Kooli începe partida cu pionul de pe a2 pe a3. E o mutare bună?', dece: 'Mutarea e voie, dar nu ajută: pionul de pe margine nu se luptă pentru centru. Mai bine e4 sau d4!' },
          { tip: 'kooli', mutare: ['d2', 'd4'], corect: true, t: 'Acum Kooli începe cu pionul de pe d2 pe d4. E bine?', dece: 'Bine! Pionul ocupă centrul și le face loc nebunului și reginei.' },
        ],
      },
      {
        id: 'dezvoltarea', titlu: 'Scoate piesele', icon: '🐎',
        pasi: [
          { fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR', rocada: 'KQkq', t: 'La început, piesele stau închise în spatele pionilor. Trebuie scoase la joc: întâi caii și nebunii.' },
          { t: 'Spunem că „dezvolți” piesele. O piesă scoasă la joc ajută; una rămasă acasă doar așteaptă.' },
          { tip: 'du', tinta: 'f3', max: 1, t: 'Scoate calul de pe g1 spre centru, pe steluță.' },
          { tip: 'du', fen: 'rnbqkb1r/ppp1pppp/5n2/3p4/3P4/5N2/PPP1PPPP/RNBQKB1R', rocada: 'KQkq', tinta: 'f4', max: 1, t: 'Bravo! Acum scoate nebunul de pe c1 pe steluță.' },
          { tip: 'kooli', fen: 'rnbqkbnr/ppp1pppp/8/3p4/3P4/8/PPP1PPPP/RNBQKBNR', rocada: 'KQkq', mutare: ['d1', 'd3'], corect: false, t: 'Kooli scoate regina chiar de la început. E o idee bună?', dece: 'Nu prea: regina ieșită devreme e alungată de caii și nebunii adversarului și pierzi timp. Întâi caii și nebunii!' },
          { tip: 'alege', t: 'Ce scoți întâi la începutul partidei?', variante: ['Caii și nebunii', 'Regina', 'Turnurile'], corect: 0 },
          { tip: 'rocada', fen: 'r1bqk2r/pppp1ppp/2n2n2/2b1p3/2B1P3/5N2/PPPP1PPP/RNBQK2R', rocada: 'KQkq', parte: 'mica', t: 'Ai scos calul și nebunul. Acum pune regele la adăpost: fă rocada mică!' },
          { t: 'Asta e o deschidere bună: un pion în centru, caii și nebunii scoși, regele la adăpost după rocadă.' },
        ],
      },
      {
        id: 'apararea', titlu: 'Ai grijă de piese', icon: '🛡️',
        pasi: [
          { fen: '8/8/1b5r/3p4/4N3/8/8/8', lumineaza: ['e4'], sageti: [['d5', 'e4']], t: 'Înainte de fiecare mutare, întreabă-te: ce atacă adversarul? Aici pionul negru îți atacă calul.' },
          { tip: 'salveaza', piesa: 'e4', t: 'Mută calul pe o căsuță unde nu-l poate lua nimeni. Atenție la nebun și la turn!' },
          { tip: 'kooli', mutare: ['e4', 'f6'], corect: false, t: 'Kooli fuge cu calul pe f6. E bine?', dece: 'Nu e bine: pe f6, turnul negru ia calul.' },
          { tip: 'salveaza', fen: '8/8/8/8/2n3b1/8/3Q4/8', piesa: 'd2', lumineaza: ['d2'], t: 'Calul negru îți atacă regina! Mut-o într-un loc sigur.' },
          { tip: 'alege', t: 'Turnul tău e atacat de un pion. Ce faci?', variante: ['Îl muți într-un loc sigur', 'Îl las acolo, poate nu-l ia', 'Mut un pion de pe margine'], corect: 0 },
          { tip: 'sigur', fen: '8/8/2p5/3n4/8/8/8/b2R4', t: 'Și tu poți căuta piesele lăsate neapărate! Ia o piesă neagră fără să-ți pierzi turnul.' },
        ],
      },
      {
        id: 'furculita', titlu: 'Furculița', icon: '🍴',
        pasi: [
          { fen: 'r3k3/2N5/8/8/8/8/8/4K3', tura: 'b', lumineaza: ['a8', 'e8'], sageti: [['c7', 'a8'], ['c7', 'e8']], t: 'Calul de pe c7 atacă deodată regele și turnul. Se numește furculiță! Regele trebuie să fugă, iar calul ia turnul.' },
          { tip: 'furculita', fen: 'r3k3/8/8/1N6/8/8/8/4K3', t: 'Fă și tu o furculiță cu calul: atacă deodată regele și turnul negru.' },
          { tip: 'furculita', fen: 'k1r3q1/8/8/5N2/8/8/8/K7', t: 'Acum atacă deodată turnul și regina neagră.' },
          { tip: 'furculita', fen: '8/8/8/2n1r3/8/3P4/8/8', t: 'Și pionul poate face furculiță! Atacă deodată calul și turnul.' },
          { tip: 'furculita', fen: 'n5k1/8/8/8/8/8/8/3QK3', t: 'Regina face furculițe minunate. Dă șah și atacă în același timp calul negru.' },
          { tip: 'alege', t: 'Ce e o furculiță?', variante: ['O mutare a regelui', 'O piesă care atacă două piese deodată', 'Când pionul ajunge la capăt'], corect: 1 },
        ],
      },
      {
        id: 'capcane', titlu: 'Capcane de mat', icon: '🪤',
        pasi: [
          { fen: 'r1bqkb1r/pppp1Qpp/2n2n2/4p3/2B1P3/8/PPPP1PPP/RNB1K1NR', tura: 'b', lumineaza: ['f7', 'e8'], t: 'Asta e „matul ciobanului”: regina, ajutată de nebun, ia pionul de pe f7 și dă mat. Se întâmplă des la începători!' },
          { tip: 'mat', fen: 'r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR', rocada: 'KQkq', t: 'Negrul nu a fost atent. Dă și tu matul ciobanului!' },
          { tip: 'kooli', fen: 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR', tura: 'b', mutare: ['g8', 'f6'], corect: false, t: 'Acum Kooli are negrele. Ca să atace regina, scoate calul pe f6. E bine?', dece: 'Greșit! Regina ia pionul de pe f7 și e mat. Regina și nebunul țintesc amândoi f7.' },
          { tip: 'kooli', mutare: ['g7', 'g6'], corect: true, t: 'Altă încercare: Kooli mută pionul pe g6. E bine?', dece: 'Bine! Pionul alungă regina și închide drumul spre f7.' },
          { fen: '6k1/5ppp/8/8/8/8/5PPP/6K1', lumineaza: ['f7', 'g7', 'h7'], t: 'Altă capcană: regele închis de propriii pioni, pe ultimul rând. Un turn sau o regină pe rândul lui dă mat!' },
          { tip: 'mat', fen: '6k1/5ppp/8/8/8/8/5PPP/4R1K1', t: 'Dă mat pe ultimul rând.' },
          { tip: 'mat', fen: '1k6/7R/8/8/8/8/8/6RK', t: 'Și cu două turnuri, ca pe o scară: unul închide un rând, celălalt dă mat.' },
          { tip: 'alege', t: 'Cum îți aperi regele de matul pe ultimul rând?', variante: ['Muți un pion din fața regelui, ca să aibă loc de fugă', 'Ții regele în mijlocul tablei', 'Nu muți niciodată turnurile'], corect: 0 },
          { t: 'Ai învățat primele strategii! Acum le poți încerca în partidele cu Poni: ocupă centrul, scoate piesele, fă rocada și ai grijă de piese.' },
        ],
      },
    ],
  },  // ---------------------------------------------------------------- centurile 6–8: lecții de citit
  // (citire: true) copiii de II–IV le citesc singuri; la CP–I, aplicația îi roagă pe părinți să le citească cu voce tare.
  // Poni le spune doar acolo unde are propoziția înregistrată; niciodată cu vocea dispozitivului.
  {
    id: 'mov', centura: 'Centura mov', culoare: '#a855f7', margine: '#7e22ce', titlu: 'Tactici', tabla: '8×8', citire: true,
    lectii: [
      {
        id: 'tintuirea', titlu: 'Țintuirea', icon: '📌',
        pasi: [
          { fen: '4k3/8/2n5/1B6/8/8/8/4K3', lumineaza: ['c6', 'e8'], sageti: [['b5', 'e8']], t: 'Nebunul de pe b5 atacă calul negru. În spatele calului stă regele. Dacă se mută calul, regele rămâne în șah, deci calul nu are voie să plece. Spunem că e țintuit!' },
          { t: 'Piesa țintuită de rege nu se poate mișca deloc. Piesa țintuită de o piesă mai valoroasă se poate mișca, dar atunci pierde piesa din spatele ei.' },
          { tip: 'tintuire', fen: '4k3/8/2n5/8/8/8/8/4KB2', t: 'Țintuiește calul negru de regele lui, cu nebunul.' },
          { tip: 'tintuire', fen: '4k3/8/8/4n3/8/8/8/R5K1', t: 'Acum țintuiește calul cu turnul: pune turnul pe aceeași coloană cu calul și cu regele.' },
          { tip: 'kooli', fen: '4k3/8/2n5/1B6/8/8/8/4K3', tura: 'b', mutare: ['c6', 'd4'], t: 'Kooli are negrele și vrea să mute calul țintuit pe d4. E voie?', dece: 'Nu e voie! Dacă pleacă, nebunul dă șah regelui. Piesa țintuită de rege nu se poate mișca.' },
          { tip: 'tintuire', fen: '3q2k1/8/8/3n4/8/8/7K/1R6', t: 'Țintuiește calul de regina neagră. Dacă se mută calul, îi iei regina!' },
          { tip: 'alege', t: 'Ce e o piesă țintuită?', variante: ['O piesă care nu se poate mișca fără să lase în urmă ceva mai valoros', 'O piesă care a ajuns pe ultimul rând', 'O piesă care dă șah'], corect: 0 },
        ],
      },
      {
        id: 'frigarea', titlu: 'Frigarea', icon: '🍢',
        pasi: [
          { fen: '4q3/8/4k3/8/8/8/8/4R1K1', tura: 'b', lumineaza: ['e6', 'e8'], sageti: [['e1', 'e8']], t: 'Turnul dă șah regelui. Regele trebuie să fugă, iar turnul ia regina din spatele lui. Se numește frigare, ca bucățile înșirate pe un băț!' },
          { t: 'La frigare, piesa din față e mai valoroasă decât cea din spate. La țintuire e invers: în față stă piesa mai ieftină.' },
          { tip: 'frigare', fen: '4q3/8/4k3/8/8/8/8/R5K1', t: 'Fă o frigare cu turnul: dă șah regelui, iar în spatele lui să fie regina.' },
          { tip: 'kooli', mutare: ['a1', 'a6'], corect: false, t: 'Kooli dă șah cu turnul pe a6. E o frigare?', dece: 'Nu e! Pe rândul 6, în spatele regelui nu e nimic. Pe coloana e, în spatele regelui stă regina: acolo e frigarea.' },
          { tip: 'frigare', fen: '8/1q6/8/3k4/8/8/8/3B3K', t: 'Și nebunul face frigări! Dă șah regelui, iar în spatele lui să fie regina.' },
          { tip: 'alege', t: 'La frigare, ce piesă stă în față?', variante: ['Cea mai valoroasă: regele sau regina', 'Cea mai ieftină', 'Un pion'], corect: 0 },
        ],
      },
      {
        id: 'atacul-dublu', titlu: 'Atacul dublu', icon: '⚔️',
        pasi: [
          { fen: 'r3k3/8/8/8/4Q3/8/8/4K3', tura: 'b', lumineaza: ['a8', 'e8'], sageti: [['e4', 'a8'], ['e4', 'e8']], t: 'Ai învățat furculița calului. Orice piesă poate ataca două piese deodată: se numește atac dublu. Aici regina dă șah și atacă și turnul.' },
          { t: 'Adversarul nu le poate salva pe amândouă. Cel mai bun atac dublu începe cu șah: regele trebuie salvat primul.' },
          { tip: 'furculita', fen: 'r3k3/8/8/8/8/8/8/4K2Q', t: 'Fă un atac dublu cu regina: dă șah și atacă turnul în același timp.' },
          { tip: 'furculita', fen: 'r5k1/7n/8/8/8/8/2B5/6K1', t: 'Și nebunul face atacuri duble! Atacă deodată turnul și calul negru.' },
          { tip: 'kooli', mutare: ['c2', 'd3'], corect: false, t: 'Kooli mută nebunul pe d3. E un atac dublu?', dece: 'Nu! De pe d3 nebunul atacă doar calul. De pe e4 le atacă pe amândouă: turnul și calul.' },
          { tip: 'alege', t: 'Care piese pot face un atac dublu?', variante: ['Orice piesă, chiar și pionul', 'Doar calul', 'Doar regina'], corect: 0 },
        ],
      },
      {
        id: 'neaparata', titlu: 'Piesa neapărată', icon: '🎁',
        pasi: [
          { fen: '6k1/8/4p1p1/3n3r/b7/8/8/K2Q4', lumineaza: ['d5', 'h5', 'a4'], t: 'O piesă e apărată dacă, după ce o iei, adversarul îți poate lua piesa înapoi. Piesa pe care nu o apără nimeni e un cadou!' },
          { lumineaza: ['e6', 'g6'], t: 'Aici calul e apărat de pionul de pe e6, iar turnul de pionul de pe g6. Nebunul de pe a4 nu are pe nimeni.' },
          { tip: 'sigur', t: 'Ia piesa neagră pe care nu o apără nimeni.' },
          { tip: 'kooli', mutare: ['d1', 'd5'], corect: false, t: 'Kooli ia calul de pe d5 cu regina. E o mutare bună?', dece: 'Nu e bună: pionul de pe e6 îi ia regina. Calul era apărat!' },
          { tip: 'sigur', fen: '2r3k1/1b3ppp/1n6/8/8/5B2/8/2R3K1', t: 'Ai grijă la capcane! Ia o piesă neagră fără să-ți pierzi piesa.' },
          { tip: 'alege', t: 'Înainte să iei o piesă, ce te întrebi?', variante: ['Cine o apără? Îmi pot pierde piesa?', 'Ce culoare are căsuța?', 'Câte mutări am făcut?'], corect: 0 },
          { t: 'Ai învățat patru tactici: țintuirea, frigarea, atacul dublu și piesa neapărată. Le găsești în fiecare zi la problemele nivelului „Tactici”.' },
        ],
      },
    ],
  },
  {
    id: 'maro', centura: 'Centura maro', culoare: '#92400e', margine: '#451a03', titlu: 'Mat în 2', tabla: '8×8', citire: true,
    lectii: [
      {
        id: 'mat-in-doi', titlu: 'Matul în două mutări', icon: '🪜',
        pasi: [
          { fen: '7k/8/8/8/8/8/R7/1R5K', lumineaza: ['h8'], t: 'Uneori nu poți da mat dintr-o mutare. Atunci faci întâi o mutare care pregătește matul. Negrul răspunde, iar tu dai mat, oricum s-ar fi apărat.' },
          { lumineaza: ['a7', 'b7', 'c7', 'd7', 'e7', 'f7', 'g7', 'h7'], t: 'Cu două turnuri e ca o scară: un turn închide rândul 7, iar celălalt dă mat pe rândul 8.' },
          { tip: 'mat2', t: 'Dă mat în 2 mutări cu turnurile.' },
          { tip: 'kooli', mutare: ['b1', 'b8'], corect: false, t: 'Kooli dă șah cu turnul pe b8 și zice că e mat. Are dreptate?', dece: 'Nu e mat: regele negru fuge pe h7 sau pe g7. Întâi închide rândul 7 cu celălalt turn!' },
          { tip: 'mat2', fen: 'R6K/3R4/7k/8/8/8/8/8', t: 'Încă o scară cu turnurile. Atenție: regele negru stă pe coloana h, iar matul îl dai pe coloană!' },
          { tip: 'alege', t: 'La matul în 2, ce face prima ta mutare?', variante: ['Pregătește matul, oricum s-ar apăra negrul', 'Dă mereu șah', 'Ia piesa cea mai mare'], corect: 0 },
        ],
      },
      {
        id: 'sah-apoi-mat', titlu: 'Șah, apoi mat', icon: '⚡',
        pasi: [
          { fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1', lumineaza: ['d8', 'e8'], t: 'Cea mai sigură primă mutare e un șah: negrul are puține răspunsuri și le poți număra pe toate.' },
          { t: 'Aici turnul negru apără rândul 8. Dacă îl atragi pe e8 cu un șah, celălalt turn al tău dă mat.' },
          { tip: 'mat2', t: 'Dă mat în 2 mutări: întâi șah cu turnul din față.' },
          { tip: 'kooli', fen: '3r2k1/5ppp/8/8/8/8/4RPPP/4R1K1', mutare: ['e1', 'e8'], t: 'Kooli dă șah cu turnul din spate, de pe e1. E voie?', dece: 'Nu e voie! Turnul de pe e1 nu poate sări peste turnul tău de pe e2.' },
          { tip: 'mat2', fen: '7k/8/5K2/8/3r4/8/8/2Q5', t: 'Dă mat în 2 mutări cu regina: întâi șah, apoi mat. Regele tău o apără pe regină.' },
          { tip: 'alege', t: 'De ce e bine să începi cu un șah?', variante: ['Negrul are puține răspunsuri, iar tu le poți verifica pe toate', 'Pentru că șahul e mereu mat', 'Ca să mute negrul de două ori'], corect: 0 },
        ],
      },
      {
        id: 'mutarea-linistita', titlu: 'Mutarea liniștită', icon: '🤫',
        pasi: [
          { fen: 'k7/8/2K5/8/8/8/8/1R6', lumineaza: ['a8', 'b7', 'b8'], t: 'Uneori prima mutare nu e șah. E o mutare liniștită, care îi ia regelui negru ultimele căsuțe libere.' },
          { tip: 'mat2', t: 'Fă o mutare liniștită cu regele, apoi dă mat cu turnul.' },
          { tip: 'kooli', fen: 'k7/8/2K5/8/8/8/8/1R6', mutare: ['b1', 'b7'], corect: false, t: 'Kooli mută turnul pe b7. E o mutare bună?', dece: 'Nu e bună: regele negru îi ia turnul, pentru că pe b7 nu îl apără nimeni.' },
          { tip: 'mat2', fen: '7k/8/5K2/8/8/8/8/R7', t: 'Adu regele aproape, apoi dă mat cu turnul.' },
          { tip: 'alege', t: 'Ce face mutarea liniștită?', variante: ['Îi ia regelui negru căsuțele de fugă', 'Dă șah', 'Ia o piesă'], corect: 0 },
          { t: 'Bravo! La nivelul „Mat în 2” al problemelor zilei te așteaptă câte trei maturi noi în fiecare zi.' },
        ],
      },
    ],
  },
  {
    id: 'neagra', centura: 'Centura neagră', culoare: '#1f2937', margine: '#000000', titlu: 'Finaluri', tabla: '8×8', citire: true,
    lectii: [
      {
        id: 'regina-rege', titlu: 'Regina și regele contra regelui', icon: '👑',
        pasi: [
          { fen: 'k7/8/1K6/8/8/8/8/7Q', lumineaza: ['a8'], t: 'La finalul partidei rămân uneori puține piese. Cu regina și regele dai mat regelui singur: regina îl închide pe margine, iar regele tău vine să ajute.' },
          { tip: 'mat', t: 'Dă mat într-o mutare.' },
          { tip: 'kooli', fen: 'k7/8/1K6/8/8/8/8/2Q5', mutare: ['c1', 'c7'], corect: false, t: 'Kooli mută regina pe c7. E mat?', dece: 'Nu e mat, e pat! Regele negru nu e în șah, dar nu mai are nicio mutare. E remiză.' },
          { tip: 'mat2', fen: 'k7/8/2K5/8/8/8/8/7Q', t: 'Dă mat în 2 mutări. Atenție să nu faci pat!' },
          { tip: 'alege', t: 'La ce trebuie să fii atent în finalul cu regina?', variante: ['Să nu faci pat: până la mat, regele negru trebuie să aibă o mutare', 'Să muți doar regele', 'Să dai șah la fiecare mutare'], corect: 0 },
        ],
      },
      {
        id: 'turn-rege', titlu: 'Turnul și regele contra regelui', icon: '🏰',
        pasi: [
          { fen: '6k1/8/6K1/8/8/8/8/R7', lumineaza: ['g6', 'g8'], t: 'Cu turnul e mai greu decât cu regina. Regele tău stă în fața regelui negru, iar turnul dă mat pe marginea tablei.' },
          { tip: 'mat', t: 'Dă mat cu turnul.' },
          { tip: 'kooli', mutare: ['a1', 'a7'], corect: false, t: 'Kooli mută turnul pe a7 și zice că e mat. Are dreptate?', dece: 'Nu e mat: regele negru nu e în șah. Turnul dă mat de pe a8, pe rândul regelui.' },
          { tip: 'mat2', fen: '2k5/8/3K4/8/8/8/8/7R', t: 'Dă mat în 2 mutări: întâi închide-i regelui negru drumul spre stânga.' },
          { tip: 'alege', t: 'În finalul cu turnul, unde dai matul?', variante: ['Pe marginea tablei, cu regele tău în fața regelui negru', 'În mijlocul tablei', 'Cu turnul lipit de regele negru, fără ajutor'], corect: 0 },
        ],
      },
      {
        id: 'patratul', titlu: 'Pionul care aleargă', icon: '🟪',
        pasi: [
          { fen: '8/8/8/7k/1P6/8/8/8', lumineaza: ['b4', 'c4', 'd4', 'e4', 'f4', 'b5', 'c5', 'd5', 'e5', 'f5', 'b6', 'c6', 'd6', 'e6', 'f6', 'b7', 'c7', 'd7', 'e7', 'f7', 'b8', 'c8', 'd8', 'e8', 'f8'], t: 'Pionul alb aleargă spre capăt. Desenează în gând un pătrat: de la pion până la căsuța unde se transformă, apoi tot atâtea căsuțe într-o parte. E pătratul pionului.' },
          { t: 'Dacă regele negru poate intra în pătrat, prinde pionul. Dacă nu poate, pionul ajunge regină!' },
          { tip: 'kooli', fen: '8/8/8/7k/1P6/8/8/8', tura: 'b', corect: false, t: 'Kooli are regele negru și zice că prinde pionul. Are dreptate?', dece: 'Nu are: regele negru nu poate intra în pătratul pionului, de la b4 la f8. Pionul ajunge regină!' },
          { tip: 'alearga', fen: '8/8/8/8/7k/8/1P6/8', t: 'Fugi cu pionul: alege mutarea după care regele negru nu mai poate intra în pătrat.' },
          { tip: 'prinde', fen: '8/8/8/p7/8/8/5K2/8', t: 'Acum pionul negru aleargă. Mută regele tău în pătratul lui, ca să-l prinzi!' },
          { tip: 'alege', t: 'Regele intră în pătratul pionului. Ce se întâmplă?', variante: ['Prinde pionul', 'Pionul ajunge regină', 'E mat'], corect: 0 },
          { t: 'Felicitări! Ai terminat toate lecțiile Școlii de șah. Acum joacă partide cu Poni și rezolvă problemele zilei.' },
        ],
      },
    ],
  },
];

// treptele care urmează
export const TREPTE_VIITOARE = [];
/** Treptele cu lecții de citit (fără voce): pentru CP–I, aplicația îi roagă pe părinți să le citească cu voce tare. */
export const deCitit = (treapta) => !!TREPTE.find((t) => t.id === treapta)?.citire;

export const LECTII = TREPTE.flatMap((t) => t.lectii.map((l) => ({ ...l, treapta: t.id })));
export const LECTIE = Object.fromEntries(LECTII.map((l) => [l.id, l]));
export const SARCINI = new Set(['casuta', 'atinge', 'du', 'ia', 'kooli', 'alege', 'sah', 'scapa', 'mat', 'sigur', 'rocada', 'transforma', 'trecere', 'salveaza', 'furculita', 'tintuire', 'frigare', 'mat2', 'prinde', 'alearga']);
export const eSarcina = (p) => SARCINI.has(p.tip);

/** Pașii lecției cu poziția fiecăruia (moștenită de la pasul de dinainte, dacă lipsește). */
export function pasiCuPozitie(lectie) {
  // înainte de lecția despre transformare, pionul ajuns pe ultimul rând rămâne pion
  const faraPromo = TREPTE.findIndex((t) => t.id === lectie.treapta) < TREPTE.findIndex((t) => t.id === 'verde');
  let ult = { fen: T4, faraPromo };
  return lectie.pasi.map((p) => {
    if (p.fen) ult = { fen: p.fen, ep: p.ep, rocada: p.rocada, tura: p.tura, faraPromo };
    return { ...p, poz: ult };
  });
}
export const pozitie = (pp) => R.din(pp.poz.fen, { tura: pp.poz.tura || 'w', rocada: pp.poz.rocada || '', ep: pp.poz.ep || null, faraPromo: !!pp.poz.faraPromo });

const mutareDin = (poz, m, opt) => (m && typeof m === 'object' ? R.gaseste(poz, m.de, m.la, m.promo, opt) : null);

/** Răspunsul copilului la sarcina pp e bun? (pp = pas cu poziție, din pasiCuPozitie) */
export function verifica(pp, r) {
  const poz = pozitie(pp);
  const negre = (p) => p.b.some((x) => R.culoare(x) === 'b');
  switch (pp.tip) {
    case 'casuta':
      return r === pp.tinta;
    case 'alege':
      return r === pp.corect;
    case 'kooli': {
      const bun = pp.corect ?? !!R.gaseste(poz, pp.mutare[0], pp.mutare[1]);
      return r === bun;
    }
    case 'atinge': {
      if (!Array.isArray(r)) return false;
      const trebuie = new Set(R.legale(poz, R.idx(poz, pp.piesa), { pastreaza: true }).map((m) => R.nume(poz, m.la)));
      const ales = new Set(r);
      return ales.size === trebuie.size && [...trebuie].every((s) => ales.has(s));
    }
    case 'mat2':
      return mat2(poz, r).stare === 'mat';
    case 'du':
    case 'ia': {
      if (!Array.isArray(r) || !r.length || r.length > pp.max) return false;
      let p = poz;
      for (const x of r) {
        const m = mutareDin(p, x, { pastreaza: true });
        if (!m) return false;
        p = R.muta(p, m, { pastreaza: true });
      }
      if (pp.tip === 'ia') return !negre(p);
      return R.culoare(p.b[R.idx(p, pp.tinta)]) === 'w';
    }
    default: {
      // sarcinile cu o singură mutare
      const m = mutareDin(poz, r);
      if (!m) return false;
      const dupa = R.muta(poz, m);
      switch (pp.tip) {
        case 'sah':
          return R.inSah(dupa, 'b');
        case 'mat':
          return R.stare(dupa) === 'mat';
        case 'scapa': {
          if (!R.inSah(poz, 'w')) return false;
          if (pp.cum === 'rege') return poz.b[m.de] === 'K';
          if (pp.cum === 'ia') return !!m.ia && poz.b[m.de] !== 'K';
          if (pp.cum === 'acopera') return !m.ia && poz.b[m.de] !== 'K';
          return true;
        }
        case 'sigur':
          return !!m.ia && !R.atacata(dupa, m.la, 'b');
        case 'rocada':
          return !!m.rocada && (!pp.parte || m.rocada === pp.parte);
        case 'transforma':
          return !!m.promo && (!pp.in || m.promo === pp.in) && (!pp.siSah || R.inSah(dupa, 'b'));
        case 'trecere':
          return !!m.ep;
        case 'salveaza':
          return m.de === R.idx(poz, pp.piesa) && !R.atacata(dupa, m.la, 'b');
        case 'furculita':
          return R.ataca(dupa, m.la).filter((j) => R.culoare(dupa.b[j]) === 'b' && R.tip(dupa.b[j]) !== 'P').length >= 2;
        case 'tintuire':
        case 'frigare':
        case 'prinde':
        case 'alearga':
          return T.accepta(pp.tip, poz, m);
        default:
          return false;
      }
    }
  }
}

/**
 * Matul în 2, pas cu pas: mutari = [prima] sau [prima, a doua] (ca { de, la, promo }). Întoarce
 * { stare: 'gresit' | 'cheie' | 'mat' | 'nu-mat', aparare (răspunsul negrului, după o primă mutare bună), dupa (poziția
 * după răspuns), respins (răspunsul care strică matul, după o primă mutare greșită) }.
 */
export function mat2(poz, mutari) {
  if (!Array.isArray(mutari) || !mutari.length || mutari.length > 2) return { stare: 'gresit' };
  const m1 = mutareDin(poz, mutari[0]);
  if (!m1) return { stare: 'gresit' };
  const r = T.respingere(poz, m1);
  if (r) return { stare: 'gresit', respins: r.mutare || null, pat: !!r.pat, mat: !!r.mat };
  const d = R.muta(poz, m1);
  const a = T.aparare(d);
  const dupa = R.muta(d, a);
  if (mutari.length === 1) return { stare: 'cheie', aparare: a, dupa: dupa };
  const m2 = mutareDin(dupa, mutari[1]);
  return { stare: m2 && R.stare(R.muta(dupa, m2)) === 'mat' ? 'mat' : 'nu-mat', aparare: a, dupa };
}

/** Steluțele lecției, după greșeli: 0–1 → 3, 2–3 → 2, altfel 1. */
export const stele = (greseli) => (greseli <= 1 ? 3 : greseli <= 3 ? 2 : 1);

// ---------------------------------------------------------------- 🎨 Colecția: table și seturi de piese
export const TABLE = [
  { id: 'clasica', nume: 'Clasică', pret: 0, a: '#eeeed2', b: '#769656' },
  { id: 'lemn', nume: 'Lemn', pret: 15, a: '#f0d9b5', b: '#b58863' },
  { id: 'ocean', nume: 'Ocean', pret: 15, a: '#e0f2fe', b: '#3b82f6' },
  { id: 'padure', nume: 'Pădure', pret: 15, a: '#ecfccb', b: '#4d7c0f' },
  { id: 'bomboane', nume: 'Bomboane', pret: 15, a: '#fce7f3', b: '#db2777' },
  { id: 'gheata', nume: 'Gheață', pret: 20, a: '#f0f9ff', b: '#7dd3fc' },
  { id: 'vulcan', nume: 'Vulcan', pret: 20, a: '#fed7aa', b: '#c2410c' },
  { id: 'noapte', nume: 'Noapte cu stele', pret: 25, a: '#c7d2fe', b: '#4338ca' },
];
export const SETURI = [
  { id: 'clasic', nume: 'Clasic', pret: 0, alb: ['#ffffff', '#1f2937'], negru: ['#27272a', '#000000'] },
  { id: 'lemn', nume: 'Lemn', pret: 15, alb: ['#fde68a', '#78350f'], negru: ['#7c2d12', '#431407'] },
  { id: 'rubin', nume: 'Rubin și safir', pret: 20, alb: ['#fca5a5', '#7f1d1d'], negru: ['#1e40af', '#172554'] },
  { id: 'bomboane', nume: 'Bomboane', pret: 20, alb: ['#fbcfe8', '#9d174d'], negru: ['#14b8a6', '#134e4a'] },
  { id: 'aur', nume: 'Aur și argint', pret: 25, alb: ['#fcd34d', '#78350f'], negru: ['#94a3b8', '#1e293b'] },
  { id: 'cristal', nume: 'Cristal', pret: 25, alb: ['#ecfeff', '#0e7490'], negru: ['#a78bfa', '#3b0764'] },
];
