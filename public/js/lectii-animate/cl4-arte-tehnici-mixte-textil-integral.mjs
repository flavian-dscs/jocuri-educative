// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): tehnici mixte și pictura pe diferite suporturi —
// toată lecția de la școală, spusă concis. Ce știm deja: acuarela (transparentă), guașa (acoperitoare), creioanele
// colorate. Tehnica mixtă și suportul: acuarela ud pe ud și ud pe uscat, creioanele colorate pe uscat, creioanele
// acuarelabile, creionul cerat care respinge acuarela. Pictura pe textil: culori pentru textile, termofixarea făcută de
// adult, pânza de bumbac spălată, proba, cartonul din interior, transferul schiței. Alte suporturi: ceramică, sticlă
// (contur în relief, ca la vitralii), lemn șlefuit; cuptorul și lacul doar la adult; alegem suportul după mesaj. Exersăm
// („Pasărea pe creangă”, tricoul echipei), capcane, aplicăm (săculețul cu mesaj, felinarul din borcan cu lumânare
// electrică). Varianta De bază: cl4-arte-tehnici-mixte-textil. Profesor: Penso.
import { FINAL, rand, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-tehnici-mixte-textil-integral', baza: 'cl4-arte-tehnici-mixte-textil', titlu: 'Tehnici mixte și pictura pe textil', icon: '👕', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-tehnici-mixte-textil'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Tehnica mixtă', 'Pictura pe textil', 'Ceramică, sticlă, lemn', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });
const IMG = (k, img, x, y, m, h) => ({ k, img, x, y, m, h });

// fluturele în tehnică mixtă: întâi pete de acuarelă, apoi detaliile cu creioanele colorate
const fluture = (creion) => svg(
  '<defs><filter id="u"><feGaussianBlur stdDeviation="5"/></filter></defs><rect width="240" height="200" rx="10" fill="#fdfcf7"/>' +
    '<g filter="url(#u)" opacity=".75"><ellipse cx="78" cy="72" rx="52" ry="40" fill="#fb923c"/><ellipse cx="162" cy="72" rx="52" ry="40" fill="#fb923c"/>' +
    '<ellipse cx="88" cy="138" rx="36" ry="30" fill="#38bdf8"/><ellipse cx="152" cy="138" rx="36" ry="30" fill="#38bdf8"/><rect x="10" y="168" width="220" height="24" fill="#86efac"/></g>' +
    (creion
      ? `<g fill="none" stroke="${INCHIS}" stroke-width="2" stroke-linecap="round">` +
        '<path d="M118 70 C96 26 30 24 28 66 C26 100 70 112 116 100"/><path d="M122 70 C144 26 210 24 212 66 C214 100 170 112 124 100"/>' +
        '<path d="M116 104 C80 108 52 126 60 152 C68 174 104 166 116 128"/><path d="M124 104 C160 108 188 126 180 152 C172 174 136 166 124 128"/>' +
        '<path d="M116 80 L60 54 M116 86 L52 80 M124 80 L180 54 M124 86 L188 80 M116 116 L80 140 M124 116 L160 140"/>' +
        '<path d="M118 60 Q108 30 96 22 M122 60 Q132 30 144 22"/><path d="M30 186 l4 -14 M46 188 l3 -16 M190 188 l4 -14 M206 186 l3 -15"/></g>' +
        `<ellipse cx="120" cy="96" rx="6" ry="40" fill="#78350f"/>` + [[64, 60], [176, 60], [84, 144], [156, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#fef3c7" stroke="${INCHIS}" stroke-width="1.5"/>`).join('')
      : ''),
  240, 200,
);
// săculețul de pânză: cu cartonul în interior (punctat) și desenul pictat
const saculet = (pictat, carton = true) => svg(
  '<rect width="220" height="240" rx="10" fill="#e0f2fe"/>' +
    '<path d="M64 74 Q64 24 92 24 Q110 24 110 74 M110 74 Q110 24 128 24 Q156 24 156 74" fill="none" stroke="#e7e5e4" stroke-width="9"/>' +
    '<rect x="30" y="70" width="160" height="160" rx="6" fill="#fafaf9" stroke="#a8a29e" stroke-width="2"/>' +
    (carton ? '<rect x="40" y="80" width="140" height="140" fill="none" stroke="#b45309" stroke-width="3" stroke-dasharray="8 6"/>' : '') +
    (pictat
      ? '<rect x="104" y="150" width="12" height="40" fill="#92400e"/><circle cx="110" cy="132" r="34" fill="#16a34a"/><circle cx="92" cy="122" r="6" fill="#dc2626"/><circle cx="124" cy="140" r="6" fill="#dc2626"/><circle cx="114" cy="112" r="6" fill="#dc2626"/>' +
        `<text x="110" y="212" font-size="17" font-family="Arial" font-weight="700" fill="#1d4ed8" text-anchor="middle">Ocrotim natura</text>`
      : ''),
  220, 240,
);
const SUPORTURI = [
  { k: 'cer', e: '☕', l: 'ceramică', x: 100, y: 140, m: 80 }, { k: 'sti', e: '🫙', l: 'sticlă', x: 245, y: 140, m: 80 },
  { k: 'lemn', e: '📦', l: 'lemn', x: 390, y: 140, m: 80 }, { k: 'tex', e: '👕', l: 'textil', x: 530, y: 140, m: 80 },
];
// ud pe ud (pete moi, culorile se topesc) și ud pe uscat (margini clare)
const UD = svg(
  '<defs><filter id="m"><feGaussianBlur stdDeviation="9"/></filter></defs><rect width="360" height="150" rx="10" fill="#fdfcf7"/>' +
    '<g filter="url(#m)" opacity=".8"><ellipse cx="70" cy="75" rx="50" ry="40" fill="#38bdf8"/><ellipse cx="120" cy="80" rx="45" ry="38" fill="#a78bfa"/></g>' +
    '<g opacity=".75"><ellipse cx="240" cy="75" rx="45" ry="38" fill="#38bdf8"/><ellipse cx="300" cy="80" rx="40" ry="34" fill="#a78bfa"/></g>',
  360, 150,
);
// acuarela (transparentă: liniile de dedesubt se văd) și guașa (acoperitoare: le ascunde)
const TRANSPARENT = svg(
  '<rect width="360" height="150" rx="10" fill="#fdfcf7"/>' +
    [40, 210].map((x) => `<g stroke="${INCHIS}" stroke-width="3">${[0, 1, 2, 3, 4].map((i) => `<line x1="${x + i * 24}" y1="30" x2="${x + i * 24}" y2="120"/>`).join('')}</g>`).join('') +
    '<rect x="26" y="45" width="120" height="60" fill="#38bdf8" opacity=".45"/><rect x="196" y="45" width="120" height="60" fill="#2563eb"/>',
  360, 150,
);
// felinarul din borcan: sticlă pictată, cu contur în relief, și o lumânare electrică
const FELINAR = svg(
  '<rect width="200" height="220" rx="10" fill="#1e293b"/><ellipse cx="100" cy="140" rx="80" ry="70" fill="#fde68a" opacity=".18"/>' +
    '<rect x="50" y="40" width="100" height="20" rx="4" fill="#94a3b8"/><path d="M46 62 Q46 58 54 58 H146 Q154 58 154 62 V196 Q154 206 144 206 H56 Q46 206 46 196 Z" fill="#bae6fd" opacity=".35" stroke="#e2e8f0" stroke-width="3"/>' +
    '<g stroke="#111827" stroke-width="3"><path d="M60 110 L100 80 L140 110 L100 140 Z" fill="#f97316" opacity=".8"/><circle cx="76" cy="160" r="9" fill="#dc2626" opacity=".8"/><circle cx="124" cy="160" r="9" fill="#dc2626" opacity=".8"/><path d="M60 150 Q70 186 60 196 M140 150 Q130 186 140 196" fill="none"/></g>' +
    '<rect x="88" y="176" width="24" height="26" rx="3" fill="#f8fafc"/><ellipse cx="100" cy="170" rx="5" ry="8" fill="#facc15"/>',
  200, 220,
);
const ACUARELABILE = rand([['c', '🖍️', 'acuarelabile + apă'], ['ce', '🕯️', 'ceara respinge apa']], 150, { m: 100, cls: 'ingust' });

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm toată lecția despre tehnicile mixte și pictura pe diferite suporturi. Amestecăm tehnicile în aceeași lucrare și pictăm pe pânză, pe sticlă, pe lemn și pe ceramică.', s: { obiecte: rand([['acu', '🎨', 'acuarelă'], ['cr', '🖍️', 'creioane'], ['tr', '👕', 'pânză'], ['bo', '🫙', 'sticlă']], 150, { m: 80 }) } },
  { c: 'C', poza: 'gandeste', t: 'Credeam că o lucrare se face cu o singură tehnică: ori creion, ori acuarelă.' },
  { c: 'B', poza: 'bucuros', t: 'Nu neapărat! Dar întâi ne amintim ce știi despre culorile tale.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Acuarela este transparentă: o diluăm cu multă apă, iar prin ea se vede hârtia albă și ce e desenat dedesubt. Guașa este acoperitoare: e mai groasă și ascunde ce e sub ea.', s: { obiecte: [IMG('tr', TRANSPARENT, 312, 140, 480, 200), et('t1', 'acuarelă: transparentă', 170, 290, 18), et('t2', 'guașă: acoperitoare', 454, 290, 18)] } },
  { c: 'C', poza: 'bucuros', t: 'De aceea, cu guașa pot picta galben peste albastru și se vede galbenul!' },
  { c: 'B', poza: 'arata', t: 'Exact. Iar creioanele colorate desenează linii precise: contururi, hașuri și detalii mici. Ele lucrează bine pe hârtie uscată.', s: { obiecte: rand([['a', '💧', 'acuarelă'], ['g', '🎨', 'guașă'], ['c', '🖍️', 'creioane colorate']], 150, { m: 90, cls: 'ingust' }) } },
  { c: 'B', q: { text: 'Prin ce culoare se vede hârtia albă de dedesubt?', var: ['acuarela', 'guașa', 'negrul gros'], corect: 'acuarela', bine: 'Corect! Acuarela este transparentă.', rau: 'Guașa e acoperitoare și ascunde ce e sub ea. Prin acuarelă, care e transparentă, se vede hârtia.' }, s: { obiecte: [IMG('tr', TRANSPARENT, 312, 140, 480, 200), et('t1', 'acuarelă: transparentă', 170, 290, 18), et('t2', 'guașă: acoperitoare', 454, 290, 18)] } },

  // Tehnica mixtă
  { cap: 2, c: 'B', poza: 'arata', t: 'Când folosim două sau mai multe tehnici în aceeași lucrare, lucrăm într-o tehnică mixtă. Materialul pe care pictăm, hârtie, pânză, sticlă, lemn sau ceramică, se numește suport.', s: { obiecte: [], creta: ['tehnică mixtă = mai multe', 'tehnici într-o lucrare', 'suport = materialul pe care pictăm'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Cu acuarela putem lucra în două feluri. Pe hârtia udă, ud pe ud, culorile se topesc una în alta, în pete moi. Pe hârtia uscată, ud pe uscat, petele au margini clare.', s: { creta: [], obiecte: [IMG('ud', UD, 312, 150, 520, 217), et('u1', 'ud pe ud: pete moi', 180, 290, 18), et('u2', 'ud pe uscat: margini clare', 450, 290, 18)] } },
  { c: 'B', poza: 'arata', t: 'Cea mai cunoscută tehnică mixtă: întâi pictăm cu acuarela suprafețele mari, apoi lăsăm foaia să se usuce bine. Pe hârtia uscată desenăm cu creioanele colorate detaliile: contururi, nervuri, antene. Acuarela dă lumină, creionul dă precizie.', s: { obiecte: [IMG('f1', fluture(false), 165, 165, 270, 225), IMG('f2', fluture(true), 459, 165, 270, 225), et('p1', '1. acuarelă', 165, 300, 18), et('p2', '2. creioane, pe uscat', 459, 300, 18)] } },
  { c: 'B', poza: 'arata', t: 'Creioanele acuarelabile se topesc cu apa: colorezi cu ele, apoi treci cu o pensulă udă, și desenul devine ca o acuarelă. Creionul cerat face invers: ceara respinge apa, așa că liniile lui rămân vizibile sub acuarelă.', s: { obiecte: ACUARELABILE } },
  { c: 'C', poza: 'gandeste', t: 'Atunci pot scrie un mesaj secret cu creionul cerat alb, iar colegul îl descoperă când pictează peste el cu acuarelă!' },
  { c: 'B', q: { text: 'Ce tehnică dă pete moi, în care culorile se topesc una în alta?', var: ['acuarela ud pe ud', 'creionul pe hârtie uscată', 'hașura'], corect: 'acuarela ud pe ud', bine: 'Bravo! Pe hârtia udă, culorile curg una în alta.', rau: 'Creionul și hașura dau linii clare. Petele moi, care se topesc, le dă acuarela pe hârtia udă.' } },
  { c: 'B', q: { text: 'De ce rămân vizibile liniile de creion cerat sub acuarelă?', var: ['ceara respinge apa', 'ceara absoarbe culoarea', 'acuarela e acoperitoare'], corect: 'ceara respinge apa', bine: 'Corect! Acuarela alunecă de pe ceară și se așază doar în jurul ei.', rau: 'Acuarela nu e acoperitoare. Liniile rămân pentru că ceara respinge apa.' }, s: { obiecte: cu(ACUARELABILE, 'ce', { lumina: true }) } },

  // Pictura pe textil
  { cap: 3, c: 'B', poza: 'arata', t: 'Pe pânză, guașa obișnuită iese la spălare. Folosim culori pentru textile. Multe se fixează cu căldură: după uscare, un adult calcă lucrarea pe dos, cum scrie pe ambalaj. Fixarea culorii cu căldură se numește termofixare.', s: { obiecte: [], creta: ['culori pentru textile', 'termofixare = fixarea cu căldură', 'adultul calcă pe dos, după uscare'], cretaY: 120 } },
  { c: 'B', poza: 'arata', t: 'Alegem o pânză de bumbac, spălată înainte, ca să primească bine culoarea. Facem întâi o probă pe o bucățică. Punem un carton în interiorul tricoului sau al săculețului, ca pânza să fie întinsă și culoarea să nu treacă pe spate.', s: { creta: [], obiecte: [IMG('s0', saculet(false), 312, 175, 240, 262), et('cart', 'cartonul din interior', 520, 175, 18)] } },
  { c: 'B', poza: 'arata', t: 'Schița o facem întâi pe hârtie. Pe pânza subțire, punem desenul dedesubt și îl vedem prin ea, ca printr-o fereastră. Îl copiem ușor, cu creionul sau cu creta de croitorie. Apoi pictăm formele mari și, la final, detaliile.' },
  { c: 'B', q: { text: 'De ce facem o probă pe o bucățică de pânză?', var: ['ca să vedem cum se poartă culoarea', 'ca să stricăm pânza', 'ca să pierdem timpul'], corect: 'ca să vedem cum se poartă culoarea', bine: 'Corect! Proba ne arată dacă culoarea se întinde și cât de puternică iese.', rau: 'Proba ne ajută să vedem, înainte de lucrarea adevărată, cum se poartă culoarea pe pânză.' } },
  { c: 'B', q: { text: 'Ce este termofixarea?', var: ['fixarea culorii cu căldură', 'spălarea pânzei cu apă rece', 'lipirea cu lipici'], corect: 'fixarea culorii cu căldură', bine: 'Bravo! O face un adult, cu fierul de călcat, pe dos.', rau: '„Termo” înseamnă căldură. Termofixarea este fixarea culorii cu căldură, făcută de un adult.' } },

  // Ceramică, sticlă, lemn
  { cap: 4, c: 'B', poza: 'arata', t: 'Fiecare suport are culorile lui. Pe ceramică pictăm cu culori pentru ceramică. Pe sticlă folosim culori pentru sticlă și trasăm întâi un contur în relief, ca liniile de plumb ale vitraliilor. Conturul oprește culoarea să curgă.', s: { obiecte: SUPORTURI } },
  { c: 'B', poza: 'arata', t: 'Lemnul îl netezim întâi cu hârtie abrazivă, apoi îl pictăm. Unele culori se fixează la cuptor, iar lemnul pictat se poate lăcui: cuptorul și lacul le folosește doar adultul, într-o cameră aerisită.', s: { obiecte: cu(SUPORTURI, ['lemn', 'cer'], { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Alegem suportul după mesaj. Un tricou pictat arată că suntem o echipă. Sticla pictată lasă lumina să treacă, ca un felinar. Lemnul e trainic și păstrează amintiri. O cană pictată devine un cadou pe care îl folosim zilnic.', s: { obiecte: SUPORTURI } },
  { c: 'B', q: { text: 'Vrei o cutie trainică, în care să păstrezi amintiri. Ce suport alegi?', var: ['lemnul', 'hârtia subțire', 'sticla fragilă'], corect: 'lemnul', bine: 'Bravo! Lemnul este trainic și se poate picta frumos după ce îl netezim.', rau: 'Hârtia subțire se rupe, iar sticla se poate sparge. Pentru o cutie trainică alegem lemnul.' }, s: { obiecte: cu(SUPORTURI, 'lemn', { lumina: true }) } },
  { c: 'B', q: { text: 'Pe ce suport trasăm întâi un contur în relief, ca la vitralii?', var: ['pe sticlă', 'pe lemn', 'pe pânză'], corect: 'pe sticlă', bine: 'Corect! Conturul în relief ține culoarea pe loc, ca la vitralii.', rau: 'Vitraliile sunt ferestre din sticlă colorată. Conturul în relief îl trasăm pe sticlă.' }, s: { obiecte: cu(SUPORTURI, 'sti', { lumina: true }) } },

  // Exersăm împreună
  { cap: 5, c: 'B', poza: 'arata', t: 'Plănuim împreună o lucrare mixtă: Pasărea pe creangă. Întâi schița, foarte ușor. Udăm cerul și pictăm ud pe ud. Pasărea o pictăm cu pete, ud pe uscat. Lăsăm la uscat. La sfârșit, cu creioanele: penele, ochiul, scoarța crengii.', s: { obiecte: [], creta: ['1. schița, ușor', '2. cerul: ud pe ud', '3. pasărea: ud pe uscat', '4. uscare', '5. creioane: pene, ochi, scoarță'], cretaY: 70 } },
  { c: 'C', poza: 'gandeste', t: 'De ce pictăm cerul ud pe ud?' },
  { c: 'B', poza: 'bucuros', t: 'Pentru că cerul nu are margini! Culorile topite una în alta par aer și lumină. Pasărea are formă clară, de aceea o pictăm pe uscat și îi adăugăm detaliile cu creionul.' },
  { c: 'B', q: { text: 'Ce facem chiar înainte să desenăm penele cu creionul?', var: ['lăsăm acuarela să se usuce', 'udăm iar toată foaia', 'ștergem pasărea'], corect: 'lăsăm acuarela să se usuce', bine: 'Corect! Pe hârtia uscată, creionul desenează curat.', rau: 'Creionul lucrează bine doar pe hârtie uscată. Așteptăm să se usuce acuarela.' }, s: { creta: [] } },
  { c: 'B', poza: 'arata', t: 'Acum plănuim tricoul echipei clasei. Mesajul: suntem o echipă. Alegem un simbol simplu și numele echipei. Forme mari, contur clar și puține culori, ca desenul să se vadă de departe, de pe terenul de sport.', s: { obiecte: [{ k: 't', e: '👕', x: 312, y: 140, m: 130 }, et('tt', 'forme mari · contur clar · puține culori', 312, 290, 19)] } },
  { c: 'B', q: { text: 'Cum trebuie să fie desenul de pe tricoul echipei?', var: ['mare și clar, cu puține culori', 'foarte mic, cu multe detalii', 'doar în creion'], corect: 'mare și clar, cu puține culori', bine: 'Bravo! Așa se vede și se recunoaște de departe.', rau: 'Detaliile mici nu se văd de departe. Desenul de pe tricou trebuie să fie mare și clar, cu puține culori.' } },

  // Capcane
  { cap: 6, c: 'B', poza: 'arata', t: 'Prima capcană: desenăm cu creionul pe acuarela încă udă. Hârtia se înmoaie, creionul o zgârie și o poate rupe. Avem răbdare până se usucă.', s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: pictăm tricoul cu guașă obișnuită, pentru că e mai la îndemână. La prima spălare, desenul dispare. Pe pânză folosim doar culori pentru textile.' },
  { c: 'B', q: { text: 'Ai pictat un tricou cu guașă obișnuită. Ce se întâmplă la spălare?', var: ['culoarea iese', 'culoarea devine mai vie', 'nu se întâmplă nimic'], corect: 'culoarea iese', bine: 'Corect! Guașa nu se fixează pe pânză.', rau: 'Guașa nu se prinde de fibrele pânzei și iese la spălare. Pe textil folosim culori speciale.' } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: prea multă culoare pe pensulă. Pe pânză, culoarea curge de-a lungul firelor și se lățește peste contur. Luăm puțină culoare și pictăm de la mijlocul formei spre margine.' },
  { c: 'B', q: { text: 'Pe pânză, culoarea curge peste contur. Ce faci?', var: ['iau mai puțină culoare pe pensulă', 'pun mai multă apă', 'pictez mai repede'], corect: 'iau mai puțină culoare pe pensulă', bine: 'Bravo! Și pictez de la mijlocul formei spre margine.', rau: 'Apa și graba fac culoarea să curgă și mai mult. Luăm mai puțină culoare pe pensulă.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e la sticlă. Folosim doar borcane curate, cu margini netede, verificate de un adult. Dacă un borcan se sparge, nu atingem cioburile: chemăm imediat un adult.', s: { obiecte: [{ k: 'b', e: '🫙', x: 312, y: 150, m: 110, l: 'margini netede, verificate de adult' }] } },
  { c: 'B', q: { text: 'S-a spart un borcan pe masa de lucru. Ce faci?', var: ['chem un adult și nu ating cioburile', 'adun repede cioburile cu mâna', 'continui să pictez'], corect: 'chem un adult și nu ating cioburile', bine: 'Bravo! Cioburile taie. Le strânge un adult, cu grijă.', rau: 'Cioburile pot tăia mâna. Nu le atingem și chemăm imediat un adult.' }, s: { obiecte: [] } },

  // Aplicăm
  { cap: 7, c: 'B', poza: 'arata', t: 'Primul proiect: săculețul de pânză cu un mesaj despre natură. Facem schița, o copiem ușor pe pânză, punem cartonul înăuntru și pictăm cu puțină culoare, întâi formele mari, apoi detaliile. După uscare, un adult îl calcă pe dos.', s: { obiecte: [IMG('s1', saculet(true), 170, 175, 230, 251)], creta: ['1. schița pe hârtie', '2. o copiem pe pânză', '3. cartonul înăuntru', '4. forme mari, apoi detalii', '5. adultul calcă pe dos'], cretaY: 70 } },
  { c: 'B', poza: 'arata', t: 'Siguranța: purtăm șorț și acoperim masa. Folosim culori pentru textile potrivite pentru copii. Nu pictăm pe piele și nici pe hainele pe care le purtăm. Fierul de călcat și cuptorul le folosește doar adultul. Aerisim clasa și ne spălăm pe mâini.', s: { creta: [], obiecte: rand([['so', '🥼', 'șorț'], ['fi', '🔥', 'fier, cuptor: adultul'], ['ae', '🪟', 'aerisim'], ['m', '🧼', 'mâini curate']], 150, { m: 80, cls: 'ingust' }) } },
  { c: 'C', poza: 'bucuros', t: 'Pe săculețul meu am pictat un copac cu mere și am scris Ocrotim natura. Îl folosim la piață, în loc de pungi!', s: { obiecte: [IMG('s1', saculet(true, false), 312, 175, 240, 262)] } },
  { c: 'B', poza: 'arata', t: 'Al doilea proiect, cu un adult: felinarul din borcan. Trasăm pe sticlă conturul în relief, îl lăsăm să se usuce, apoi umplem formele cu culori pentru sticlă. Înăuntru punem doar o lumânare electrică, niciodată una aprinsă.', s: { obiecte: [IMG('fel', FELINAR, 312, 170, 230, 253)] } },
  { c: 'B', q: { text: 'Ce punem în felinarul din borcan?', var: ['o lumânare electrică', 'o lumânare aprinsă', 'chibrituri'], corect: 'o lumânare electrică', bine: 'Corect! Lumânarea electrică luminează frumos și nu poate aprinde nimic.', rau: 'Focul poate fi periculos. În felinar punem doar o lumânare electrică.' } },
  { c: 'B', poza: 'bucuros', t: 'La final facem o expoziție. Fiecare spune ce mesaj a ales, pe ce suport l-a pictat și de ce. Așa vedem că materialul face parte din mesaj.' },

  // Fișa lecției
  { cap: 8, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre tehnicile mixte și suporturi.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Tehnica mixtă: mai multe tehnici într-o lucrare.', 'Suportul: materialul pe care pictăm.', 'Acuarela e transparentă: ud pe ud, pete moi; ud pe uscat, margini clare.', 'Întâi acuarela; creioanele colorate pe hârtia uscată.', 'Creionul cerat respinge acuarela; acuarelabilele se topesc cu apa.', 'Pe pânză: culori pentru textile, carton înăuntru, puțină culoare; termofixarea o face adultul.', 'Sticlă: contur în relief; lemn: îl netezim; alegem suportul după mesaj.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['tehnică mixtă: mai multe tehnici într-o lucrare', 'suport: materialul pe care pictăm', 'transparent: lasă să se vadă ce e dedesubt', 'termofixare: fixarea culorii cu căldură', 'textil: pânză, țesătură', 'vitraliu: fereastră din bucăți de sticlă colorată'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Tehnica mixtă înseamnă să folosim două sau mai multe tehnici în aceeași lucrare. Suportul este materialul pe care pictăm.',
    'Acuarela este transparentă; guașa este acoperitoare.',
    'Acuarela pe hârtie udă (ud pe ud) dă pete moi; pe hârtie uscată (ud pe uscat) dă margini clare.',
    'Întâi pictăm cu acuarela suprafețele mari; după uscare, desenăm cu creioanele colorate detaliile. Creionul cerat respinge acuarela.',
    'Pe textil folosim culori pentru textile; punem un carton înăuntru și luăm puțină culoare. Termofixarea (fixarea cu căldură) o face un adult, călcând pe dos.',
    'Pe sticlă trasăm întâi un contur în relief, ca la vitralii; lemnul îl netezim cu hârtie abrazivă. Cuptorul, fierul de călcat și lacul le folosește doar adultul.',
    'Alegem suportul după mesaj: tricoul pentru echipă, sticla pentru lumină, lemnul pentru ceva trainic.',
  ],
  cuvinte: [
    { cuvant: 'tehnică mixtă', sens: 'mai multe tehnici folosite în aceeași lucrare' },
    { cuvant: 'suport', sens: 'materialul pe care pictăm: hârtie, pânză, sticlă, lemn, ceramică' },
    { cuvant: 'transparent', sens: 'care lasă să se vadă ce e dedesubt' },
    { cuvant: 'termofixare', sens: 'fixarea culorii pe pânză cu ajutorul căldurii' },
    { cuvant: 'textil', sens: 'pânză, țesătură' },
    { cuvant: 'vitraliu', sens: 'fereastră din bucăți de sticlă colorată, prinse în contururi' },
  ],
  intrebari: [
    { q: 'Ce este o tehnică mixtă?', r: 'Folosirea a două sau mai multe tehnici în aceeași lucrare (de exemplu acuarelă și creioane colorate).' },
    { q: 'Când desenăm cu creioanele colorate peste acuarelă?', r: 'După ce acuarela s-a uscat bine.' },
    { q: 'De ce nu pictăm un tricou cu guașă obișnuită?', r: 'Pentru că guașa iese la spălare; folosim culori pentru textile, fixate cu căldură de un adult.' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Tehnica mixtă folosește mai multe tehnici. Creioanele vin după ce acuarela s-a uscat. Pe pânză: culori pentru textile, fixate cu căldură de un adult.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Acuarela și creioanele colorate în aceeași lucrare formează o...', null, 'tehnică mixtă', ['natură statică', 'machetă']),
    e('Materialul pe care pictăm se numește...', null, 'suport', ['paletă', 'șevalet']),
    e('Culoarea prin care se vede hârtia albă este...', null, 'acuarela', ['guașa', 'negrul']),
    e('👕 Pe pânză pictăm cu...', 'Cu ce pictăm pe pânză?', 'culori pentru textile', ['guașă obișnuită', 'cretă'], 'Guașa iese la spălare.'),
    // mediu
    e('Pictând pe hârtie udă, culorile...', null, 'se topesc una în alta', ['au margini clare', 'nu se lipesc'], 'Ud pe ud: pete moi.'),
    e('Ceara creionului cerat...', null, 'respinge acuarela', ['absoarbe acuarela', 'topește hârtia']),
    e('De ce punem un carton în tricou?', null, 'ca să nu treacă culoarea pe spate', ['ca să fie mai cald', 'ca să se usuce mai greu']),
    e('Termofixarea o face...', null, 'un adult, cu fierul de călcat', ['copilul, singur', 'nimeni']),
    e('Lemnul, înainte să-l pictăm, îl...', null, 'netezim cu hârtie abrazivă', ['udăm cu apă', 'vopsim cu negru']),
    // de gândire
    e('🫙 Vrei un felinar prin care să treacă lumina. Ce suport alegi?', 'Vrei un felinar prin care să treacă lumina. Ce suport alegi?', 'sticla', ['lemnul', 'cartonul'], 'Sticla e transparentă.'),
    e('Pe pânză, culoarea curge peste contur. Ce faci?', null, 'iau mai puțină culoare pe pensulă', ['pun mai multă apă', 'pictez mai repede'], 'Pictăm de la mijlocul formei spre margine.'),
    e('Tricoul echipei trebuie să se vadă de departe. Cum îl pictezi?', null, 'forme mari, puține culori', ['detalii mici, multe culori', 'doar cu creionul'], 'Ce e mic nu se vede de departe.'),
    e('Vrei un cer fără margini, în care culorile să se topească. Cum pictezi?', null, 'ud pe ud', ['ud pe uscat', 'cu creionul colorat'], 'Pe hârtia udă, culorile curg una în alta.'),
  ];
}
