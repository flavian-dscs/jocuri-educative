// Arte vizuale și abilități practice, clasa a IV-a (varianta Completă): portretul – de ce au pictat oamenii portrete,
// portret, autoportret (Van Gogh), modelul; încadrarea (bust, până la brâu, în picioare); poziția capului (din față, din
// profil, din trei sferturi); proporțiile chipului; mijloacele de expresie (linia, culoarea, lumina, fundalul, expresia
// feței); același chip în tehnici diferite (desen, pictură, colaj, fotografie, bust, mozaic); exersăm: citim trei
// portrete (descriem, simțim, explicăm), desenăm un portret în pași, chipurile din fructe ale lui Arcimboldo; capcane:
// ochii prea sus, gâtul-bețișor, chipul-emoticon desenat din memorie, părerea fără argument și râsul de chipul cuiva;
// aplicăm: chipurile de țărănci ale lui Nicolae Grigorescu, silueta din hârtie neagră, portretul colegului în două
// tehnici (cu acordul lui), galeria clasei. Varianta De bază: cl4-arte-portretul. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-portretul-complet', baza: 'cl4-arte-portretul', titlu: 'Portretul: același subiect, tehnici diferite', icon: '🧑‍🎨', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-portretul'] };
export const CAPITOLE = ['Pornim', 'Descoperim', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });

// același chip (200 × 240): capul ca un ou, ochii la jumătatea capului (y 115), nasul la y 150, gura la y 166
const HARTIE = '<rect width="200" height="240" rx="10" fill="#fdf6e3"/>';
const GHID = '<g stroke="#2563eb" stroke-width="2" stroke-dasharray="6 5"><line x1="100" y1="30" x2="100" y2="200"/><line x1="30" y1="115" x2="170" y2="115"/><line x1="40" y1="150" x2="160" y2="150"/><line x1="50" y1="166" x2="150" y2="166"/></g>';
const chipLinie = (ghid, ochi = 115, gat = true) => svg(
  HARTIE + (ghid ? GHID : '') +
    `<g fill="none" stroke="${INCHIS}" stroke-width="3" stroke-linecap="round">` +
    (gat ? '<path d="M60 240 Q64 205 100 200 Q136 205 140 240"/><path d="M86 188 L86 204 M114 188 L114 204"/>' : '<path d="M60 240 Q64 215 100 212 Q136 215 140 240"/><path d="M97 190 L97 212 M103 190 L103 212"/>') +
    '<ellipse cx="100" cy="115" rx="56" ry="75"/><path d="M45 100 Q50 38 100 38 Q150 38 155 100 Q130 70 100 72 Q70 70 45 100"/>' +
    `<ellipse cx="78" cy="${ochi}" rx="10" ry="6"/><ellipse cx="122" cy="${ochi}" rx="10" ry="6"/><path d="M66 ${ochi - 13} Q78 ${ochi - 19} 90 ${ochi - 13} M110 ${ochi - 13} Q122 ${ochi - 19} 134 ${ochi - 13}"/>` +
    '<path d="M100 120 L95 148 Q100 152 106 148"/><path d="M84 166 Q100 176 116 166"/>' +
    '<path d="M44 112 Q36 130 46 148 M156 112 Q164 130 154 148"/></g>' +
    (ghid ? '' : `<g stroke="${INCHIS}" stroke-width="1.5">${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="${132 + i * 4}" y1="${120 + i * 6}" x2="${140 + i * 4}" y2="${112 + i * 6}"/>`).join('')}</g>`),
  200, 240,
);
const chipPictat = () => svg(
  '<rect width="200" height="240" rx="10" fill="#93c5fd"/>' +
    '<path d="M50 240 Q60 200 100 198 Q140 200 150 240 Z" fill="#dc2626"/><rect x="86" y="182" width="28" height="22" fill="#f2c094"/>' +
    '<ellipse cx="100" cy="115" rx="56" ry="75" fill="#f6c79f"/><path d="M44 104 Q46 34 100 34 Q154 34 156 104 Q130 66 100 70 Q70 66 44 104 Z" fill="#7c2d12"/>' +
    '<ellipse cx="78" cy="115" rx="9" ry="6" fill="#fff"/><ellipse cx="122" cy="115" rx="9" ry="6" fill="#fff"/><circle cx="78" cy="115" r="4" fill="#065f46"/><circle cx="122" cy="115" r="4" fill="#065f46"/>' +
    '<path d="M95 146 Q100 152 106 146" stroke="#c2410c" stroke-width="3" fill="none"/><path d="M84 165 Q100 178 116 165 Z" fill="#e11d48"/>' +
    '<ellipse cx="70" cy="142" rx="9" ry="5" fill="#fb7185" opacity=".5"/><ellipse cx="130" cy="142" rx="9" ry="5" fill="#fb7185" opacity=".5"/>',
  200, 240,
);
const chipColaj = () => svg(
  '<rect width="200" height="240" rx="10" fill="#fde68a"/>' +
    '<polygon points="46,240 60,204 100,196 142,206 156,240" fill="#16a34a"/><polygon points="86,180 116,182 114,206 88,204" fill="#fdba74"/>' +
    '<polygon points="52,90 70,50 104,40 140,52 152,96 148,150 128,186 100,194 72,184 52,150" fill="#fdba74"/>' +
    '<polygon points="44,100 56,44 100,26 150,42 160,100 140,66 110,58 76,62" fill="#1e3a8a"/>' +
    '<polygon points="68,110 90,108 88,122 70,122" fill="#fff"/><polygon points="112,108 132,110 130,122 112,122" fill="#fff"/>' +
    '<rect x="75" y="111" width="8" height="8" fill="#111827"/><rect x="117" y="111" width="8" height="8" fill="#111827"/>' +
    '<polygon points="100,122 92,150 108,150" fill="#f97316"/><polygon points="82,162 118,160 100,178" fill="#dc2626"/>',
  200, 240,
);
// chipul din profil, ca o siluetă neagră (privește spre dreapta)
const profil = () => svg(
  HARTIE + `<path d="M70 30 C115 22 148 48 146 88 L158 112 L146 116 L148 128 L142 132 L145 142 C142 156 132 160 120 160 L118 184 C140 196 160 206 168 240 L30 240 C36 206 56 194 66 182 C46 160 38 118 42 88 C46 52 56 36 70 30 Z" fill="${INCHIS}"/>`,
  200, 240,
);
// încadrarea: un om întreg și trei rame (bust, până la brâu, în picioare)
const INCADRARE = svg(
  '<rect width="300" height="270" rx="10" fill="#fdf6e3"/>' +
    `<g fill="#f6c79f" stroke="${INCHIS}" stroke-width="2"><circle cx="150" cy="48" r="22"/></g>` +
    '<path d="M118 82 Q150 70 182 82 L188 160 L112 160 Z" fill="#2563eb"/><path d="M118 84 L96 150 M182 84 L204 150" stroke="#2563eb" stroke-width="12" stroke-linecap="round"/>' +
    '<path d="M124 160 L128 250 M176 160 L172 250" stroke="#334155" stroke-width="16" stroke-linecap="round"/>' +
    '<rect x="105" y="16" width="90" height="82" fill="none" stroke="#dc2626" stroke-width="4" stroke-dasharray="9 5"/>' +
    '<rect x="82" y="10" width="136" height="150" fill="none" stroke="#16a34a" stroke-width="4" stroke-dasharray="9 5"/>' +
    '<rect x="66" y="4" width="168" height="260" fill="none" stroke="#7c3aed" stroke-width="4" stroke-dasharray="9 5"/>',
  300, 270,
);
const CHIP = (k, img, x, y = 165, m = 170) => ({ k, img, x, y, m, h: Math.round((m * 240) / 200) });
const TREI = [CHIP('linie', chipLinie(false), 110), CHIP('pictura', chipPictat(), 312), CHIP('colaj', chipColaj(), 514), et('l1', 'desen în creion', 110, 330), et('l2', 'pictură', 312, 330), et('l3', 'colaj', 514, 330)];
const PASII_DESEN = ['1. oul capului și linia din mijloc', '2. liniile ajutătoare: ochi, nas, gură', '3. ochii, nasul, gura, urechile', '4. gâtul și umerii', '5. părul', '6. ștergem liniile ajutătoare, hașurăm umbrele'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi devenim cercetători de chipuri. Aflăm cum se construiește un portret, cum îl schimbă tehnica aleasă și cum îl citim, ca un adevărat iubitor de artă.', s: { obiecte: rand([['tablou', '🖼️', 'portret'], ['pictor', '🧑‍🎨', 'artist'], ['oglinda', '🪞', 'autoportret']], 160, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'De ce au pictat artiștii atâtea chipuri? Nu e mereu același lucru: doi ochi, un nas și o gură?' },
  { c: 'B', poza: 'arata', t: 'Nu există două chipuri la fel! Înainte să apară fotografia, oamenii își păstrau chipul în portrete pictate, desenate sau sculptate. Iar pictorul Vincent van Gogh a făcut foarte multe autoportrete: nu avea bani să plătească modele, așa că s-a pictat pe sine.', s: { obiecte: [], creta: ['portret = imaginea unei persoane', 'autoportret = artistul se înfățișează pe sine', 'model = persoana care pozează'], cretaY: 120 } },
  { c: 'B', q: { text: 'Cum se numește persoana care stă nemișcată ca să fie pictată?', var: ['model', 'spectator', 'ghid'], corect: 'model', bine: 'Corect! Modelul pozează, iar artistul îl privește și îl înfățișează.', rau: 'Persoana care pozează pentru artist se numește model. Spectatorul doar privește lucrarea.' } },

  // Descoperim
  { cap: 1, c: 'B', poza: 'arata', t: 'Întâi alegem încadrarea, adică ce intră în tablou. Portretul bust arată capul și umerii. Portretul până la brâu poate cuprinde și mâinile. Portretul în picioare arată tot omul.', s: { creta: [], obiecte: [{ k: 'inc', img: INCADRARE, x: 210, y: 175, m: 300, h: 270 }, et('b1', 'bust', 480, 100, 20, '#fecaca'), et('b2', 'până la brâu', 480, 170, 20, '#bbf7d0'), et('b3', 'în picioare', 480, 240, 20, '#ddd6fe')] } },
  { c: 'B', poza: 'arata', t: 'Apoi, poziția capului. Din față vedem ambii ochi, la fel de o parte și de alta. Din profil vedem chipul dintr-o parte: un singur ochi și conturul frunții, al nasului și al bărbiei. Între ele este poziția din trei sferturi, cu capul întors puțin.', s: { obiecte: [CHIP('fata', chipLinie(false), 180, 165, 180), CHIP('profil', profil(), 444, 165, 180), et('f1', 'din față', 180, 330), et('f2', 'din profil', 444, 330)] } },
  { c: 'B', q: { text: 'Ce vedem într-un portret din profil?', var: ['un singur ochi și conturul nasului', 'ambii ochi, la fel', 'doar ceafa'], corect: 'un singur ochi și conturul nasului', bine: 'Bravo! Din profil, chipul se vede dintr-o parte, iar conturul nasului și al bărbiei e foarte clar.', rau: 'Din profil privim chipul dintr-o parte. Vedem un singur ochi și conturul frunții, al nasului și al bărbiei.' } },
  { c: 'B', poza: 'arata', t: 'Acum, proporțiile chipului văzut din față. Capul are forma unui ou. Ochii stau cam la jumătatea capului. Nasul se termină la jumătatea drumului dintre ochi și bărbie, iar gura stă puțin sub nas. Urechile sunt între linia ochilor și partea de jos a nasului.', s: { obiecte: [CHIP('ghid', chipLinie(true), 230, 175, 200), et('g1', 'ochii: la jumătate', 470, 110, 18), et('g2', 'nasul: mai jos', 470, 170, 18), et('g3', 'gura: sub nas', 470, 230, 18)] } },
  { c: 'B', poza: 'arata', t: 'Artistul spune ceva despre model cu mijloacele de expresie. Linia poate fi blândă sau apăsată. Culoarea poate fi caldă sau rece. Lumina scoate în evidență chipul, iar fundalul poate fi simplu sau poate arăta locul în care trăiește omul.', s: { obiecte: coloanaCuv([['m1', 'linia: blândă sau apăsată'], ['m2', 'culoarea: caldă sau rece'], ['m3', 'lumina: scoate chipul în evidență'], ['m4', 'fundalul: simplu sau cu povestea locului']], 70, { m: 21, bg: '#fef3c7', c: INCHIS }, 66) } },
  { c: 'B', poza: 'arata', t: 'Și expresia feței contează. Sprâncenele ridicate și ochii mari arată mirare. Colțurile gurii ridicate arată bucurie. Sprâncenele apropiate arată că omul se gândește sau e îngrijorat.', s: { obiecte: rand([['v', '😊', 'bucurie'], ['m', '😮', 'mirare'], ['g', '🤔', 'gânduri']], 150, { m: 96 }) } },
  { c: 'B', q: { text: 'Ce arată cel mai repede bucuria pe un chip?', var: ['colțurile gurii ridicate', 'urechile', 'forma bărbiei'], corect: 'colțurile gurii ridicate', bine: 'Corect! Zâmbetul ridică colțurile gurii, iar ochii se strâng puțin.', rau: 'Bucuria se vede mai ales în zâmbet: colțurile gurii se ridică.' } },
  { c: 'B', poza: 'arata', t: 'Același subiect, chipul, poate fi lucrat în multe tehnici. Desenul în creion sau în cărbune folosește linia și hașura. Pictura folosește pete de culoare. Colajul folosește bucăți de hârtie lipite. Mai sunt fotografia, mozaicul și bustul sculptat.', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce tehnică folosește bucăți de hârtie colorată, tăiate și lipite?', var: ['colajul', 'desenul în cărbune', 'fotografia'], corect: 'colajul', bine: 'Bravo! În colaj, formele sunt tăiate sau rupte din hârtie și lipite pe suport.', rau: 'Bucățile de hârtie tăiate și lipite fac un colaj. Cărbunele desenează linii, iar fotografia surprinde imaginea cu aparatul.' }, s: { obiecte: cu(TREI, 'colaj', { lumina: true }) } },

  // Exersăm împreună
  { cap: 2, c: 'B', poza: 'arata', t: 'Citim împreună aceste trei portrete ale aceluiași chip. Întâi descriem ce vedem. Apoi spunem ce simțim. La sfârșit explicăm de ce.', s: { obiecte: TREI, creta: [] } },
  { c: 'C', poza: 'gandeste', t: 'În creion pare serios și gânditor. În pictură pare cald și prietenos. Iar în colaj pare că face o glumă!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Și ai motive: hașurile gri dau seriozitate, culorile calde ale picturii apropie chipul de noi, iar formele colțuroase și culorile vii ale colajului îl fac jucăuș.' },
  { c: 'B', q: { text: 'Vrei ca portretul bunicii să pară cald și prietenos. Ce fundal alegi?', var: ['în culori calde și luminoase', 'gri închis', 'negru'], corect: 'în culori calde și luminoase', bine: 'Bravo! Culorile calde și luminoase fac chipul apropiat și prietenos.', rau: 'Fundalul închis face portretul sever. Pentru un chip prietenos alegem culori calde și luminoase.' } },
  { c: 'B', poza: 'arata', t: 'Acum desenăm un portret în pași, de la mare la mic. Întâi forma capului și linia din mijloc, apoi liniile ajutătoare. Abia apoi ochii, nasul și gura, gâtul și părul. La final ștergem ușor liniile ajutătoare și hașurăm umbrele.', s: { obiecte: [CHIP('ghid', chipLinie(true), 130, 175, 190)], creta: PASII_DESEN, cretaY: 60 } },
  { c: 'B', q: { text: 'Ce desenăm primul într-un portret?', var: ['forma capului și linia din mijloc', 'genele', 'nasturii hainei'], corect: 'forma capului și linia din mijloc', bine: 'Corect! Lucrăm de la mare la mic: întâi forma mare, apoi detaliile.', rau: 'Detaliile vin la sfârșit. Începem cu forma capului, ca un ou, și cu linia din mijloc.' } },
  { c: 'B', poza: 'arata', t: 'Un pictor italian, Giuseppe Arcimboldo, a pictat acum câteva sute de ani chipuri alcătuite din fructe, legume și flori. O pară devenea nas, merele erau obraji, iar strugurii, păr. Și acestea sunt portrete, făcute ca un joc de imaginație.', s: { creta: [], obiecte: [...rand([['para', '🍐', 'nas'], ['mar', '🍎', 'obraz'], ['strugure', '🍇', 'păr'], ['floare', '🌸', 'ureche']], 130, { m: 80 }), et('arc', 'Arcimboldo: chipuri din fructe și flori', 312, 280, 20)] } },
  { c: 'C', poza: 'bucuros', t: 'Aș putea face un autoportret din frunze uscate și castane!' },

  // Capcane
  { cap: 3, c: 'B', poza: 'arata', t: 'Prima capcană: ochii desenați prea sus. Fruntea devine mică, iar chipul pare ciudat. Amintește-ți: ochii stau cam la jumătatea capului.', s: { obiecte: [CHIP('gresit', chipLinie(false, 82), 180, 165, 180), CHIP('bine', chipLinie(false), 444, 165, 180), et('x1', '✗ ochii prea sus', 180, 330, 18, '#fecaca'), et('x2', '✓ ochii la jumătate', 444, 330, 18, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: gâtul ca un bețișor. Gâtul este gros și puternic: pornește de sub urechi și se lărgește spre umeri.', s: { obiecte: [CHIP('gresit', chipLinie(false, 115, false), 180, 165, 180), CHIP('bine', chipLinie(false), 444, 165, 180), et('x1', '✗ gât-bețișor', 180, 330, 18, '#fecaca'), et('x2', '✓ gât puternic', 444, 330, 18, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A treia capcană: chipul desenat din memorie, cu ochi ca două puncte și gura ca o linie, ca un emoticon. Un portret seamănă cu modelul doar dacă îl privim des: forma ochilor, a sprâncenelor, a părului.', s: { obiecte: [{ k: 'emo', e: '🙂', x: 180, y: 150, m: 120, l: 'din memorie' }, CHIP('bine', chipLinie(false), 444, 165, 180)] } },
  { c: 'B', q: { text: 'Ce faci ca portretul să semene cu modelul?', var: ['îl privesc des pe model', 'desenez din memorie un zâmbet', 'copiez un emoticon'], corect: 'îl privesc des pe model', bine: 'Bravo! Artiștii privesc modelul mai mult decât foaia.', rau: 'Un chip desenat din memorie seamănă cu oricine. Privește des modelul ca să prinzi ce are doar el.' }, s: { obiecte: [] } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e despre purtare. Când un portret nu ne place, nu spunem doar că e urât, ci explicăm ce am schimba. Și nu râdem de chipul cuiva. Caricatura, portretul care exagerează în glumă, o facem doar cu acordul colegului, ca să râdem împreună cu el.', s: { obiecte: coloanaCuv([['a1', '✗ E urât!'], ['a2', '✓ Aș pune culori mai calde, pentru că...']], 130, { m: 22, bg: '#fef3c7', c: INCHIS }, 90) } },
  { c: 'B', q: { text: 'Portretul unui coleg nu-ți place. Ce spui?', var: ['Mi se pare prea întunecat. Aș adăuga lumină.', 'E cel mai urât desen.', 'Râd și nu spun nimic.'], corect: 'Mi se pare prea întunecat. Aș adăuga lumină.', bine: 'Corect! Ți-ai spus părerea cu blândețe și ai dat o idee bună.', rau: 'O părere sinceră se spune cu respect și cu o idee: ce ai schimba și de ce.' } },

  // Aplicăm
  { cap: 4, c: 'B', poza: 'arata', t: 'Pictorul român Nicolae Grigorescu a pictat multe chipuri de țărănci, cu cămăși albe și basmale, în culori luminoase. Privindu-le, simțim aerul curat al satului și blândețea oamenilor.', s: { obiecte: [{ k: 'g', e: '🖼️', x: 312, y: 140, m: 110 }, et('gt', 'Nicolae Grigorescu: chipuri de țărănci', 312, 280, 20)] } },
  { c: 'B', poza: 'arata', t: 'O tehnică veche și simplă este silueta. Un adult așază o lampă, iar umbra profilului cade pe o foaie prinsă pe perete. Un coleg îi trasează conturul, apoi îl decupăm din hârtie neagră și îl lipim pe un fond deschis.', s: { obiecte: [CHIP('profil', profil(), 312, 170, 190), et('st', 'silueta: profilul decupat', 312, 335, 18)] } },
  { c: 'B', poza: 'arata', t: 'Proiectul tău: portretul unui coleg în două tehnici. Lucrați în perechi: pe rând, unul e artist și celălalt model. Întâi întrebi colegul dacă e de acord să-i faci portretul. Prima lucrare e un desen în creion, a doua e o siluetă sau un colaj.', s: { obiecte: rand([['per', '🧑‍🤝‍🧑', 'în perechi'], ['cr', '✏️', 'desen'], ['fo', '✂️', 'siluetă sau colaj']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța la atelier: tăiem cu foarfeca cu vârful rotunjit, cu degetele departe de lame, și o purtăm închisă, cu vârful în jos. Punem lipici netoxic în strat subțire, nu ne atingem ochii cu mâinile lipicioase, iar la final ne spălăm pe mâini.', s: { obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['l', '🧴', 'lipici netoxic'], ['m', '🧼', 'mâini curate']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'Am făcut-o pe Ioana în creion, din față, și în siluetă neagră, din profil. Ea a spus că silueta îi place mai mult, pentru că i se vede nasul cârn!', s: { obiecte: [CHIP('a', chipLinie(false), 200, 170, 180), CHIP('b', profil(), 424, 170, 180)] } },
  { c: 'B', poza: 'arata', t: 'La final facem galeria clasei. Fiecare alege un portret făcut de un coleg și spune o părere: ce vede, ce simte și de ce. Așa învățăm să privim cu atenție și să vorbim frumos despre artă.' },
  { c: 'B', q: { text: 'De ce ai nevoie înainte să faci portretul unui coleg?', var: ['acordul lui', 'o fotografie făcută pe ascuns', 'nimic'], corect: 'acordul lui', bine: 'Corect! Chipul fiecăruia îi aparține. Îl întrebăm întâi dacă e de acord.', rau: 'Înainte de portret, îl întrebăm pe coleg dacă e de acord. Chipul lui îi aparține.' } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre portret.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Portretul', randuri: ['Portret, autoportret, model', 'Bust, până la brâu, în picioare · din față, din profil', 'Ochii stau cam la jumătatea capului', 'Același chip, altă tehnică: alt mesaj', 'Părerea mea: ce văd, ce simt și de ce'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portretul arată chipul unei persoane. Ochii stau cam la jumătatea capului. Tehnica aleasă schimbă mesajul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  const b = (...x) => ({ ...e(...x), nivel: 'baza' });
  return [
    // ușor
    b('Artistul care se pictează pe sine face un...', null, 'autoportret', ['peisaj', 'afiș'], 'Auto înseamnă „pe sine”.'),
    b('Portretul care arată capul și umerii se numește...', null, 'bust', ['în picioare', 'peisaj'], 'Bustul cuprinde capul și umerii.'),
    b('Persoana care pozează pentru artist este...', null, 'modelul', ['spectatorul', 'ghidul']),
    // mediu
    e('Într-un portret din profil vedem...', null, 'un singur ochi', ['ambii ochi', 'ceafa'], 'Din profil privim chipul dintr-o parte.'),
    e('Ochii stau pe chip...', null, 'cam la jumătatea capului', ['lângă păr', 'lângă bărbie']),
    e('Ce tehnică folosește linia și hașura, în alb și negru?', null, 'desenul în creion', ['colajul', 'pictura cu guașă'], 'Linia conturează, hașura face umbrele.'),
    // de gândire
    e('🎨 Vrei un portret vesel și prietenos. Ce culori alegi?', 'Vrei un portret vesel și prietenos. Ce culori alegi?', 'calde și luminoase', ['gri și negru', 'doar maro închis'], 'Culorile calde și luminoase apropie chipul de noi.'),
    e('Care părere despre un portret are și un argument?', null, 'Îmi place, pentru că privirea e blândă.', ['Îmi place.', 'Nu-mi place.'], 'O părere bună spune și de ce.'),
    e('🍐 Arcimboldo a făcut chipuri din...', 'Din ce a făcut Arcimboldo chipuri?', 'fructe, legume și flori', ['pietre prețioase', 'fotografii'], 'Pară-nas, mere-obraji, struguri-păr.'),
  ];
}
