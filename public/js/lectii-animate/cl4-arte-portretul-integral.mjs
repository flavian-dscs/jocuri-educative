// Arte vizuale și abilități practice, clasa a IV-a (varianta Integrală): portretul — toată lecția de la școală, spusă concis.
// Ce știm deja: genurile (peisaj, natură statică, portret), culorile calde și reci, tehnicile. Ce este portretul: portret,
// model, autoportret (Van Gogh), de ce s-au făcut portrete; portret individual, de grup, caricatura. Cum construim chipul:
// încadrarea (bust, până la brâu, în picioare), poziția capului (din față, din profil, din trei sferturi), proporțiile,
// expresia feței. Mijloace de expresie (linia, culoarea, lumina, fundalul) și tehnici (desen, pictură, colaj, fotografie,
// bust sculptat, mozaic): același subiect, alt mesaj. Citim un portret (descriem, observăm, simțim, explicăm): Mona Lisa,
// chipurile de țărănci ale lui Nicolae Grigorescu, Arcimboldo; părerea cu argumente. Exersăm, capcane, aplicăm
// (autoportretul în două tehnici, galeria clasei). Varianta De bază: cl4-arte-portretul. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-portretul-integral', baza: 'cl4-arte-portretul', titlu: 'Portretul: același subiect, tehnici diferite', icon: '🧑‍🎨', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-portretul'] };
export const CAPITOLE = ['Pornim', 'Ce știm deja', 'Ce este portretul', 'Cum construim chipul', 'Mijloace și tehnici', 'Citim un portret', 'Exersăm împreună', 'Capcane', 'Aplicăm', 'Fișa lecției'];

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
const GENURI = rand([['peis', '🏞️', 'peisaj'], ['nat', '🍎', 'natură statică'], ['port', '🧑', 'portret']], 150, { m: 96, cls: 'ingust' });
const FELURI = rand([['ind', '🧑', 'individual'], ['grup', '👨‍👩‍👧', 'de grup'], ['car', '🤪', 'caricatură']], 150, { m: 96 });
const POZITII = [CHIP('fata', chipLinie(false), 180, 165, 180), CHIP('profil', profil(), 444, 165, 180), et('f1', 'din față', 180, 330), et('f2', 'din profil', 444, 330)];
const PROPORTII = [CHIP('ghid', chipLinie(true), 210, 175, 200), et('g1', 'capul: ca un ou', 470, 70, 18), et('g2', 'ochii: la jumătate', 470, 130, 18), et('g3', 'nasul: mai jos', 470, 190, 18), et('g4', 'gura: sub nas', 470, 250, 18), et('g5', 'gâtul: gros, spre umeri', 470, 310, 18)];
const EXPRESII = rand([['v', '😊', 'bucurie'], ['m', '😮', 'mirare'], ['t', '😢', 'tristețe'], ['g', '🤔', 'gânduri']], 150, { m: 88 });
const MIJLOACE = coloanaCuv([['m1', 'linia: blândă sau apăsată'], ['m2', 'culoarea: caldă sau rece'], ['m3', 'lumina și umbra: scot chipul în evidență'], ['m4', 'fundalul: simplu sau cu povestea omului']], 70, { m: 20, bg: '#fef3c7', c: INCHIS }, 66);
const ALTE_TEHNICI = rand([['foto', '📷', 'fotografie'], ['bust', '🗿', 'bust sculptat'], ['moz', '🧩', 'mozaic']], 150, { m: 96 });
const PASI_CITIRE = ['1. descriu: cine e, cum e încadrat', '2. observ: tehnica, culorile, fundalul', '3. simt: ce exprimă chipul', '4. explic: de ce, cu argumente'];
const PASII_DESEN = ['1. oul capului și linia din mijloc', '2. liniile pentru ochi, nas, gură', '3. ochii, nasul, gura, urechile', '4. gâtul și umerii', '5. părul', '6. ștergem ajutătoarele, hașurăm'];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi învățăm toată lecția despre portret: ce este, cum se construiește un chip, cum îl schimbă tehnica aleasă și cum citim un portret, ca să ne spunem părerea.', s: { obiecte: rand([['tablou', '🖼️', 'portret'], ['pictor', '🧑‍🎨', 'artist'], ['oglinda', '🪞', 'autoportret']], 160, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'Fotografia de pe carnetul meu de elev e tot un portret?' },
  { c: 'B', poza: 'bucuros', t: 'Da, e un portret fotografic! Dar hai să pornim de la ce știi deja.' },

  // Ce știm deja
  { cap: 1, c: 'B', poza: 'arata', t: 'Artiștii aleg subiecte diferite. Peisajul arată natura. Natura statică arată obiecte așezate, ca fructele dintr-un coș. Portretul arată oameni.', s: { obiecte: GENURI } },
  { c: 'B', poza: 'arata', t: 'Mai știi că galbenul, portocaliul și roșul sunt culori calde, vesele și apropiate. Albastrul, verdele și violetul sunt reci, mai liniștite. Iar tehnicile pe care le-ai folosit sunt desenul, pictura și colajul.', s: { obiecte: [], creta: ['calde: galben, portocaliu, roșu', 'reci: albastru, verde, violet', 'tehnici: desen, pictură, colaj'], cretaY: 110 } },
  { c: 'B', q: { text: 'Ce gen de lucrare arată chipul unei persoane?', var: ['portretul', 'peisajul', 'natura statică'], corect: 'portretul', bine: 'Corect! Portretul are în centru omul și chipul lui.', rau: 'Peisajul arată natura, iar natura statică arată obiecte. Chipul unei persoane îl arată portretul.' }, s: { creta: [], obiecte: cu(GENURI, 'port', { lumina: true }) } },

  // Ce este portretul
  { cap: 2, c: 'B', poza: 'arata', t: 'Portretul este imaginea unei persoane, în care cel mai important este chipul ei. Persoana care pozează pentru artist se numește model. Când artistul se privește în oglindă și se înfățișează pe sine, lucrarea se numește autoportret.', s: { obiecte: [], creta: ['portret = imaginea unei persoane', 'model = persoana care pozează', 'autoportret = artistul pe sine'], cretaY: 110 } },
  { c: 'B', poza: 'arata', t: 'Înainte să apară fotografia, oamenii își păstrau chipul doar în portrete pictate, desenate sau sculptate. Iar pictorul Vincent van Gogh a făcut foarte multe autoportrete: nu avea bani să plătească modele, așa că se picta pe sine, privindu-se în oglindă.' },
  { c: 'B', poza: 'arata', t: 'Portretul poate fi individual, cu o singură persoană, sau de grup, cu mai multe, ca o familie sau o clasă. Caricatura este un portret care exagerează în glumă o trăsătură, de exemplu un nas lung sau niște urechi mari.', s: { creta: [], obiecte: FELURI } },
  { c: 'B', q: { text: 'Cum se numește lucrarea în care artistul se înfățișează pe sine?', var: ['autoportret', 'portret de grup', 'peisaj'], corect: 'autoportret', bine: 'Bravo! „Auto” înseamnă „pe sine”.', rau: 'În autoportret, artistul se înfățișează pe sine, privindu-se în oglindă.' } },
  { c: 'B', q: { text: 'Fotografia întregii clase, la serbare, este un portret...', var: ['de grup', 'individual', 'autoportret'], corect: 'de grup', bine: 'Corect! Mai multe persoane într-o singură imagine fac un portret de grup.', rau: 'Când în imagine sunt mai multe persoane, portretul este de grup.' }, s: { obiecte: cu(FELURI, 'grup', { lumina: true }) } },

  // Cum construim chipul
  { cap: 3, c: 'B', poza: 'arata', t: 'Întâi alegem încadrarea, adică ce intră în tablou. Portretul bust arată capul și umerii. Portretul până la brâu cuprinde și mâinile. Portretul în picioare arată tot omul.', s: { obiecte: [{ k: 'inc', img: INCADRARE, x: 210, y: 175, m: 300, h: 270 }, et('b1', 'bust', 480, 100, 20, '#fecaca'), et('b2', 'până la brâu', 480, 170, 20, '#bbf7d0'), et('b3', 'în picioare', 480, 240, 20, '#ddd6fe')] } },
  { c: 'B', poza: 'arata', t: 'Apoi, poziția capului. Din față vedem ambii ochi, la fel de o parte și de alta. Din profil vedem chipul dintr-o parte: un singur ochi și conturul frunții, al nasului și al bărbiei. Între ele este poziția din trei sferturi, cu capul întors puțin.', s: { obiecte: POZITII } },
  { c: 'B', q: { text: 'Ce vedem într-un portret din profil?', var: ['un singur ochi și conturul nasului', 'ambii ochi, la fel', 'doar ceafa'], corect: 'un singur ochi și conturul nasului', bine: 'Bravo! Din profil, conturul nasului și al bărbiei se vede foarte clar.', rau: 'Din profil privim chipul dintr-o parte: vedem un singur ochi și conturul frunții, al nasului și al bărbiei.' }, s: { obiecte: cu(POZITII, 'profil', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Acum proporțiile chipului văzut din față. Capul are forma unui ou. O linie verticală prin mijloc ne arată că ochii, sprâncenele și urechile stau la fel de o parte și de alta. Ochii nu stau sus, lângă păr, ci cam la jumătatea capului.', s: { obiecte: PROPORTII } },
  { c: 'B', poza: 'arata', t: 'Nasul se termină la jumătatea drumului dintre ochi și bărbie, iar gura stă puțin sub nas. Urechile sunt între linia ochilor și partea de jos a nasului. Gâtul pornește de sub urechi și se lărgește spre umeri.', s: { obiecte: cu(PROPORTII, ['g3', 'g4', 'g5'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Am verificat pe chipul meu, cu degetele: de la creștet la ochi e cam tot atât cât de la ochi la bărbie!' },
  { c: 'B', poza: 'arata', t: 'Chipul spune și ce simte omul. Colțurile gurii ridicate arată bucurie. Sprâncenele ridicate și ochii mari arată mirare. Colțurile gurii lăsate în jos arată tristețe, iar sprâncenele apropiate arată că omul se gândește.', s: { obiecte: EXPRESII } },
  { c: 'B', q: { text: 'Unde stau ochii pe un chip văzut din față?', var: ['cam la jumătatea capului', 'sus, lângă păr', 'lângă bărbie'], corect: 'cam la jumătatea capului', bine: 'Corect! Deasupra ochilor rămâne loc pentru frunte și păr.', rau: 'Mulți desenează ochii prea sus. De fapt, ochii stau cam la jumătatea capului.' }, s: { obiecte: cu(PROPORTII, 'g2', { lumina: true }) } },
  { c: 'B', q: { text: 'Sprâncenele ridicate și ochii mari arată...', var: ['mirare', 'somn', 'tristețe'], corect: 'mirare', bine: 'Bravo! Așa arată un chip mirat.', rau: 'Tristețea lasă colțurile gurii în jos. Sprâncenele ridicate și ochii mari arată mirare.' }, s: { obiecte: cu(EXPRESII, 'm', { lumina: true }) } },

  // Mijloace și tehnici
  { cap: 4, c: 'B', poza: 'arata', t: 'Artistul spune ceva despre model cu mijloacele de expresie. Linia poate fi blândă sau apăsată. Culorile calde fac chipul vesel și apropiat, cele reci îl fac liniștit sau serios. Lumina scoate chipul în evidență. Fundalul poate fi simplu sau poate arăta locul și ocupația omului.', s: { obiecte: MIJLOACE } },
  { c: 'B', q: { text: 'Vrei ca portretul bunicii să pară cald și prietenos. Ce fundal alegi?', var: ['în culori calde și luminoase', 'gri închis', 'negru'], corect: 'în culori calde și luminoase', bine: 'Bravo! Culorile calde și luminoase apropie chipul de noi.', rau: 'Un fundal închis face portretul sever. Pentru un chip prietenos alegem culori calde și luminoase.' } },
  { c: 'B', poza: 'arata', t: 'Același subiect, chipul, se poate lucra în tehnici diferite. Desenul în creion sau în cărbune folosește linia și hașura, în alb și negru. Pictura folosește pete de culoare. Colajul folosește bucăți de hârtie colorată, tăiate sau rupte, apoi lipite.', s: { obiecte: TREI } },
  { c: 'B', poza: 'arata', t: 'Mai sunt și alte tehnici. Fotografia surprinde chipul cu aparatul. Sculptorul modelează chipul în lut sau îl cioplește în piatră: sculptura care arată capul și umerii se numește bust. Mozaicul alcătuiește chipul din bucățele mici de piatră colorată sau de sticlă.', s: { obiecte: ALTE_TEHNICI } },
  { c: 'C', poza: 'gandeste', t: 'Deci același chip pare serios în creion, cald în pictură și jucăuș în colaj?', s: { obiecte: TREI } },
  { c: 'B', q: { text: 'Ce tehnică folosește bucăți de hârtie colorată, tăiate și lipite?', var: ['colajul', 'desenul în cărbune', 'fotografia'], corect: 'colajul', bine: 'Exact! Fiecare tehnică dă chipului alt aer. În colaj, formele sunt tăiate sau rupte și lipite.', rau: 'Bucățile de hârtie tăiate și lipite fac un colaj. Cărbunele desenează linii, iar fotografia folosește aparatul.' }, s: { obiecte: cu(TREI, 'colaj', { lumina: true }) } },
  { c: 'B', q: { text: 'Cum se numește sculptura care arată capul și umerii unei persoane?', var: ['bust', 'mozaic', 'colaj'], corect: 'bust', bine: 'Corect! Bustul poate fi din piatră, din bronz sau din lut.', rau: 'Mozaicul e făcut din bucățele mici, colajul din hârtie lipită. Sculptura cu capul și umerii se numește bust.' }, s: { obiecte: cu(ALTE_TEHNICI, 'bust', { lumina: true }) } },

  // Citim un portret
  { cap: 5, c: 'B', poza: 'arata', t: 'Când citim un portret, urmăm patru pași. Descriem ce vedem: cine este, cum e încadrat. Observăm tehnica, culorile și fundalul. Spunem ce exprimă chipul și ce simțim noi. La sfârșit explicăm de ce, cu argumente.', s: { obiecte: [], creta: PASI_CITIRE, cretaY: 80 } },
  { c: 'B', poza: 'arata', t: 'Un portret foarte cunoscut este Mona Lisa, pictată de Leonardo da Vinci acum peste cinci sute de ani. E un portret până la brâu, cu mâinile așezate una peste alta și capul întors puțin, din trei sferturi. În fundal se vede un peisaj. Unii văd zâmbetul ei blând, alții, misterios.', s: { creta: [], obiecte: [{ k: 'ml', e: '🖼️', x: 312, y: 130, m: 110 }, et('mlt', 'Leonardo da Vinci: Mona Lisa', 312, 270, 20)] } },
  { c: 'B', poza: 'arata', t: 'Pictorul român Nicolae Grigorescu a pictat multe chipuri de țărănci, cu cămăși albe și basmale, în culori luminoase. Iar pictorul italian Giuseppe Arcimboldo a făcut, acum câteva sute de ani, chipuri din fructe, legume și flori: o pară era nasul, merele, obrajii.', s: { obiecte: [{ k: 'g', e: '👩‍🌾', x: 160, y: 130, m: 90 }, et('gt', 'Grigorescu: țărănci', 160, 240, 18), { k: 'a', e: '🍐', x: 464, y: 130, m: 90 }, et('at', 'Arcimboldo: chipuri din fructe', 464, 240, 18)] } },
  { c: 'B', poza: 'arata', t: 'Părerea ta contează când o explici. Nu spunem doar îmi place sau nu-mi place. Spunem: îmi place, pentru că privirea e blândă. Ascultăm cu respect și părerile colegilor, chiar dacă sunt altfel decât a noastră.', s: { obiecte: coloanaCuv([['o1', '✗ Îmi place.'], ['o2', '✓ Îmi place, pentru că privirea e blândă.']], 130, { m: 22, bg: '#fef3c7', c: INCHIS }, 90) } },
  { c: 'B', q: { text: 'Cine a pictat Mona Lisa?', var: ['Leonardo da Vinci', 'Vincent van Gogh', 'Nicolae Grigorescu'], corect: 'Leonardo da Vinci', bine: 'Corect! Leonardo da Vinci a pictat-o acum peste cinci sute de ani.', rau: 'Van Gogh e cunoscut pentru autoportrete, iar Grigorescu pentru țărănci. Mona Lisa este pictată de Leonardo da Vinci.' }, s: { obiecte: [{ k: 'ml', e: '🖼️', x: 312, y: 130, m: 110 }, et('mlt', 'Leonardo da Vinci: Mona Lisa', 312, 270, 20)] } },
  { c: 'B', q: { text: 'Care părere despre un portret are și un argument?', var: ['Mi se pare trist, pentru că are culori reci.', 'Mi se pare trist.', 'Nu știu.'], corect: 'Mi se pare trist, pentru că are culori reci.', bine: 'Bravo! Ai spus ce simți și ai explicat de ce.', rau: 'O părere bună spune și de ce: „pentru că are culori reci”.' } },

  // Exersăm împreună
  { cap: 6, c: 'B', poza: 'arata', t: 'Citim împreună aceste trei portrete ale aceluiași chip. Descrie, spune ce simți și explică.', s: { obiecte: TREI } },
  { c: 'C', poza: 'gandeste', t: 'În creion pare serios, pentru că totul e gri, cu hașuri. În pictură pare prietenos, din cauza culorilor calde. Iar în colaj pare că face o glumă, cu formele lui colțuroase!' },
  { c: 'B', poza: 'arata', t: 'Foarte bine, ai dat argumente! Acum desenăm un portret în pași, de la mare la mic. Întâi forma capului și linia din mijloc, apoi liniile ajutătoare. Abia apoi ochii, nasul, gura, gâtul și părul. La final ștergem ușor liniile ajutătoare și hașurăm umbrele.', s: { obiecte: [CHIP('ghid', chipLinie(true), 130, 175, 190)], creta: PASII_DESEN, cretaY: 60 } },
  { c: 'B', q: { text: 'Ce desenăm primul într-un portret?', var: ['forma capului și linia din mijloc', 'genele', 'nasturii hainei'], corect: 'forma capului și linia din mijloc', bine: 'Corect! Lucrăm de la mare la mic: întâi forma mare, apoi detaliile.', rau: 'Detaliile vin la sfârșit. Începem cu forma capului, ca un ou, și cu linia din mijloc.' } },

  // Capcane
  { cap: 7, c: 'B', poza: 'arata', t: 'Prima capcană: ochii desenați prea sus. Fruntea devine mică, iar chipul pare ciudat. Amintește-ți: ochii stau cam la jumătatea capului.', s: { creta: [], obiecte: [CHIP('gresit', chipLinie(false, 82), 180, 165, 180), CHIP('bine', chipLinie(false), 444, 165, 180), et('x1', '✗ ochii prea sus', 180, 330, 18, '#fecaca'), et('x2', '✓ ochii la jumătate', 444, 330, 18, '#bbf7d0')] } },
  { c: 'B', poza: 'arata', t: 'A doua capcană: gâtul ca un bețișor. Gâtul e gros și puternic. A treia: chipul desenat din memorie, cu ochi ca două puncte și gura ca o linie, ca un emoticon. Un portret seamănă cu modelul doar dacă îl privim des.', s: { obiecte: [CHIP('gresit', chipLinie(false, 115, false), 180, 165, 180), CHIP('bine', chipLinie(false), 444, 165, 180), et('x1', '✗ gât-bețișor', 180, 330, 18, '#fecaca'), et('x2', '✓ gât puternic', 444, 330, 18, '#bbf7d0')] } },
  { c: 'B', q: { text: 'Ce faci ca portretul să semene cu modelul?', var: ['îl privesc des pe model', 'desenez din memorie un zâmbet', 'copiez un emoticon'], corect: 'îl privesc des pe model', bine: 'Bravo! Artiștii privesc modelul mai mult decât foaia.', rau: 'Un chip desenat din memorie seamănă cu oricine. Privește des modelul ca să prinzi ce are doar el.' } },
  { c: 'B', poza: 'arata', t: 'A patra capcană e despre purtare. Nu râdem de chipul cuiva. Caricatura unui coleg o facem doar cu acordul lui, ca să râdem împreună cu el, nu de el. Și când un portret nu ne place, spunem cu blândețe ce am schimba.', s: { obiecte: [] } },
  { c: 'B', q: { text: 'Portretul unui coleg nu-ți place. Ce spui?', var: ['Mi se pare prea întunecat. Aș adăuga lumină.', 'E cel mai urât desen.', 'Râd și nu spun nimic.'], corect: 'Mi se pare prea întunecat. Aș adăuga lumină.', bine: 'Corect! Ți-ai spus părerea cu blândețe și ai dat o idee bună.', rau: 'O părere sinceră se spune cu respect și cu o idee: ce ai schimba și de ce.' } },

  // Aplicăm
  { cap: 8, c: 'B', poza: 'arata', t: 'Proiectul tău: autoportretul în două tehnici. Așază o oglindă mică pe bancă. Pe prima foaie te desenezi în creion, în pași, de la mare la mic. Pe a doua faci același chip în altă tehnică: pictură cu guașă sau colaj.', s: { obiecte: rand([['og', '🪞', 'oglinda'], ['cr', '✏️', 'creion'], ['gu', '🎨', 'guașă sau colaj']], 150, { m: 90 }) } },
  { c: 'B', poza: 'arata', t: 'Siguranța la atelier: tăiem cu foarfeca cu vârful rotunjit, cu degetele departe de lame, și o purtăm închisă, cu vârful în jos. Punem lipici netoxic în strat subțire, iar la final ne spălăm pe mâini.', s: { obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['l', '🧴', 'lipici netoxic'], ['m', '🧼', 'mâini curate']], 150, { m: 90 }) } },
  { c: 'C', poza: 'bucuros', t: 'În creion am ieșit serios, ca un cercetător. În colaj am ieșit vesel, cu părul din hârtie portocalie!', s: { obiecte: [CHIP('a', chipLinie(false), 200, 170, 180), CHIP('b', chipColaj(), 424, 170, 180)] } },
  { c: 'B', poza: 'arata', t: 'La final facem galeria clasei. Fiecare alege un portret făcut de un coleg și spune ce vede, ce simte și de ce. Dacă vrei să faci portretul unui coleg, întâi îl întrebi dacă e de acord.' },
  { c: 'B', q: { text: 'De ce ai nevoie înainte să faci portretul unui coleg?', var: ['acordul lui', 'o fotografie făcută pe ascuns', 'nimic'], corect: 'acordul lui', bine: 'Corect! Chipul fiecăruia îi aparține.', rau: 'Înainte de portret, îl întrebăm pe coleg dacă e de acord. Chipul lui îi aparține.' } },

  // Fișa lecției
  { cap: 9, c: 'B', poza: 'arata', t: 'Iată fișa lecției. Ea cuprinde tot ce trebuie să știi despre portret.', s: { obiecte: [], creta: [], card: { titlu: '📒 Fișa lecției', randuri: ['Portretul: imaginea unei persoane; modelul pozează; autoportretul: artistul pe sine.', 'Portret individual, de grup; caricatura exagerează în glumă.', 'Încadrare: bust, până la brâu, în picioare. Capul: din față, din profil, din trei sferturi.', 'Capul ca un ou; ochii cam la jumătatea capului; gura sub nas.', 'Mijloace de expresie: linia, culoarea, lumina, fundalul, expresia feței.', 'Același chip, altă tehnică: desen, pictură, colaj, fotografie, bust, mozaic.', 'Citim un portret: descriu, observ, simt, explic de ce.'] } } },
  { c: 'B', poza: 'bucuros', t: 'Și cuvintele noi ale lecției.', s: { obiecte: [], card: { titlu: '📚 Cuvinte noi', randuri: ['portret: imaginea unei persoane', 'autoportret: artistul se înfățișează pe sine', 'model: persoana care pozează', 'bust: capul și umerii unei persoane', 'caricatură: portret care exagerează în glumă', 'profil: chipul văzut dintr-o parte'] } } },
  FINAL,
];

export const FISA = {
  idei: [
    'Portretul este imaginea unei persoane, în care cel mai important este chipul. Persoana care pozează se numește model.',
    'Autoportretul este portretul în care artistul se înfățișează pe sine (Vincent van Gogh a pictat multe autoportrete).',
    'Portretul poate fi individual sau de grup. Caricatura exagerează în glumă o trăsătură (o facem doar cu acordul colegului).',
    'Încadrarea: bust (capul și umerii), până la brâu, în picioare. Poziția capului: din față, din profil, din trei sferturi.',
    'Capul are forma unui ou; ochii stau cam la jumătatea capului; nasul se termină la jumătatea drumului spre bărbie; gura stă sub nas.',
    'Mijloace de expresie: linia, culoarea (caldă sau rece), lumina, fundalul, expresia feței. Același chip, în altă tehnică, transmite alt mesaj.',
    'Citim un portret în patru pași: descriem, observăm tehnica și culorile, spunem ce simțim, explicăm de ce.',
  ],
  cuvinte: [
    { cuvant: 'portret', sens: 'imaginea unei persoane, mai ales a chipului ei' },
    { cuvant: 'autoportret', sens: 'portretul artistului făcut de el însuși' },
    { cuvant: 'model', sens: 'persoana care pozează pentru artist' },
    { cuvant: 'bust', sens: 'portret (sau sculptură) cu capul și umerii' },
    { cuvant: 'caricatură', sens: 'portret care exagerează în glumă o trăsătură' },
    { cuvant: 'profil', sens: 'chipul văzut dintr-o parte' },
  ],
  intrebari: [
    { q: 'Ce este un autoportret?', r: 'Portretul în care artistul se înfățișează pe sine, de obicei privindu-se în oglindă.' },
    { q: 'Unde stau ochii pe un chip văzut din față?', r: 'Cam la jumătatea capului.' },
    { q: 'Cum îți spui părerea despre un portret?', r: 'Spun ce văd, ce simt și explic de ce, cu un argument (de exemplu: „pentru că are culori calde”).' },
  ],
};

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Portretul arată chipul unei persoane. Ochii stau cam la jumătatea capului. Tehnica aleasă schimbă mesajul.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    // ușor
    e('Artistul care se pictează pe sine face un...', null, 'autoportret', ['peisaj', 'afiș'], 'Auto înseamnă „pe sine”.'),
    e('Persoana care pozează pentru artist este...', null, 'modelul', ['spectatorul', 'ghidul']),
    e('Portretul care arată capul și umerii se numește...', null, 'bust', ['în picioare', 'peisaj'], 'Bustul cuprinde capul și umerii.'),
    e('O fotografie cu toată familia este un portret...', null, 'de grup', ['individual', 'autoportret'], 'Mai multe persoane: portret de grup.'),
    // mediu
    e('Într-un portret din profil vedem...', null, 'un singur ochi', ['ambii ochi', 'ceafa'], 'Din profil privim chipul dintr-o parte.'),
    e('Ochii stau pe chip...', null, 'cam la jumătatea capului', ['lângă păr', 'lângă bărbie']),
    e('Ce tehnică folosește linia și hașura, în alb și negru?', null, 'desenul în creion', ['colajul', 'pictura cu guașă'], 'Linia conturează, hașura face umbrele.'),
    e('Portretul care exagerează în glumă o trăsătură este...', null, 'caricatura', ['bustul', 'mozaicul']),
    e('Cine a pictat Mona Lisa?', null, 'Leonardo da Vinci', ['Nicolae Grigorescu', 'Vincent van Gogh']),
    // de gândire
    e('🎨 Vrei un portret vesel și prietenos. Ce culori alegi?', 'Vrei un portret vesel și prietenos. Ce culori alegi?', 'calde și luminoase', ['gri și negru', 'doar maro închis'], 'Culorile calde și luminoase apropie chipul de noi.'),
    e('Care părere despre un portret are și un argument?', null, 'Îmi place, pentru că privirea e blândă.', ['Îmi place.', 'Nu-mi place.'], 'O părere bună spune și de ce.'),
    e('Același chip, în creion și în colaj, transmite...', null, 'stări diferite', ['exact același lucru', 'nimic'], 'Tehnica și culorile schimbă mesajul.'),
    e('Vrei să faci caricatura unui coleg. Ce faci întâi?', null, 'îl întreb dacă e de acord', ['o fac pe ascuns', 'o arăt tuturor fără să-i spun'], 'Râdem împreună cu el, nu de el.'),
  ];
}
