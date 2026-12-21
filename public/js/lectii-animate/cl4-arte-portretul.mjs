// Arte vizuale și abilități practice, clasa a IV-a: portretul și autoportretul; construcția chipului (forma de ou, axa
// din mijloc, ochii la jumătatea capului, nasul, gura, urechile); același chip în trei tehnici (desen în creion cu linii
// și hașuri, pictură cu pete de culoare, colaj), plus fotografia și bustul; cum „citim” un portret (Mona Lisa, Leonardo
// da Vinci) și cum ne spunem părerea cu argumente; atelierul: autoportretul în oglindă, în două tehnici, cu foarfeca cu
// vârf rotunjit și lipici netoxic. Profesor: Penso.
import { FINAL, rand, coloanaCuv, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-arte-portretul', titlu: 'Portretul: același subiect, tehnici diferite', icon: '🧑‍🎨', clasa: 4, materie: 'arte', mascota: 'penso', catalog: null, joc: '/games/pictorii-isteti/', programa: ['4-arte-portretul'] };
export const CAPITOLE = ['Pornim', 'Chipul', 'Tehnici diferite', 'Părerea mea', 'Atelierul', 'Regula'];

const svg = (corp, w, h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${corp}</svg>`)}`;
const INCHIS = '#1f2937';
const et = (k, w, x, y, m = 20, bg = '#fef3c7') => ({ k, w, box: true, bg, c: INCHIS, m, x, y });

// același chip (200 × 240): capul ca un ou, ochii la jumătatea capului (y 115), nasul la y 150, gura la y 166
const HARTIE = '<rect width="200" height="240" rx="10" fill="#fdf6e3"/>';
const GHID = '<g stroke="#2563eb" stroke-width="2" stroke-dasharray="6 5"><line x1="100" y1="30" x2="100" y2="200"/><line x1="30" y1="115" x2="170" y2="115"/><line x1="40" y1="150" x2="160" y2="150"/><line x1="50" y1="166" x2="150" y2="166"/></g>';
const chipLinie = (ghid) => svg(
  HARTIE + (ghid ? GHID : '') +
    `<g fill="none" stroke="${INCHIS}" stroke-width="3" stroke-linecap="round">` +
    '<path d="M60 240 Q64 205 100 200 Q136 205 140 240"/><path d="M86 188 L86 204 M114 188 L114 204"/>' +
    '<ellipse cx="100" cy="115" rx="56" ry="75"/><path d="M45 100 Q50 38 100 38 Q150 38 155 100 Q130 70 100 72 Q70 70 45 100"/>' +
    '<ellipse cx="78" cy="115" rx="10" ry="6"/><ellipse cx="122" cy="115" rx="10" ry="6"/><path d="M66 102 Q78 96 90 102 M110 102 Q122 96 134 102"/>' +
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
const CHIP = (k, img, x, y = 165, m = 170) => ({ k, img, x, y, m, h: Math.round((m * 240) / 200) });
const TREI = [CHIP('linie', chipLinie(false), 110), CHIP('pictura', chipPictat(), 312), CHIP('colaj', chipColaj(), 514), et('l1', 'desen în creion', 110, 330), et('l2', 'pictură', 312, 330), et('l3', 'colaj', 514, 330)];

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Penso. Azi privim chipuri de oameni. Aflăm ce este un portret și vedem cum același chip poate arăta foarte diferit, după tehnica aleasă de artist.', s: { obiecte: rand([['tablou', '🖼️', 'portret'], ['pictor', '🧑‍🎨', 'artist'], ['oglinda', '🪞', 'autoportret']], 160, { m: 96 }) } },
  { c: 'C', poza: 'gandeste', t: 'Fotografia de pe permisul meu de bibliotecă e un portret?' },
  { c: 'B', poza: 'arata', t: 'Da, e un portret fotografic! Portretul este imaginea unei persoane, în care cel mai important este chipul ei. Când artistul se privește în oglindă și se desenează pe sine, lucrarea se numește autoportret.', s: { obiecte: [], creta: ['portret = imaginea unei persoane', 'autoportret = artistul se înfățișează pe sine'], cretaY: 130 } },
  { c: 'B', q: { text: 'Un pictor se pictează pe sine, privindu-se în oglindă. Cum se numește lucrarea?', var: ['autoportret', 'peisaj', 'natură statică'], corect: 'autoportret', bine: 'Corect! Când artistul se înfățișează pe sine, lucrarea este un autoportret.', rau: 'Peisajul arată natura, iar natura statică arată obiecte. Chipul artistului, făcut chiar de el, este un autoportret.' } },

  // Chipul
  { cap: 1, c: 'B', poza: 'arata', t: 'Înainte de tehnică, privim cum e făcut chipul. Capul are forma unui ou. Trasăm ușor o linie verticală prin mijloc: de o parte și de alta, ochii, sprâncenele și urechile stau la fel, ca în oglindă.', s: { creta: [], obiecte: [CHIP('ghid', chipLinie(true), 312, 175, 200)] } },
  { c: 'B', poza: 'arata', t: 'Ochii nu stau sus, lângă păr, ci cam la jumătatea capului. Nasul se termină la jumătatea drumului dintre ochi și bărbie. Gura stă puțin sub nas, iar urechile, între linia ochilor și partea de jos a nasului.', s: { obiecte: [CHIP('ghid', chipLinie(true), 230, 175, 200), et('g1', 'ochii: la jumătate', 470, 110, 18), et('g2', 'nasul: mai jos', 470, 170, 18), et('g3', 'gura: sub nas', 470, 230, 18)] } },
  { c: 'C', poza: 'gandeste', t: 'Eu desenam ochii foarte sus, aproape de păr. De aceea portretele mele aveau frunți mici!' },
  { c: 'B', poza: 'bucuros', t: 'Este o greșeală pe care o fac mulți. Verifică pe chipul tău, cu degetele: de la creștet la ochi e cam tot atâta cât de la ochi la bărbie.' },
  { c: 'B', q: { text: 'Unde stau ochii pe chip?', var: ['cam la jumătatea capului', 'sus, lângă păr', 'jos, lângă gură'], corect: 'cam la jumătatea capului', bine: 'Bravo! De la creștet până la ochi e cam cât de la ochi până la bărbie.', rau: 'Ochii stau cam la jumătatea capului. Dacă îi punem sus, fruntea pare prea mică.' } },

  // Tehnici diferite
  { cap: 2, c: 'B', poza: 'arata', t: 'Acum, același chip în trei tehnici. În desenul în creion folosim linia și hașura. Totul este în alb și negru, iar umbrele le facem cu linii dese, una lângă alta.', s: { obiecte: cu(TREI, 'linie', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În pictură lucrează culoarea. Pielea, părul, haina și fundalul devin pete de culoare. Culorile calde fac portretul vesel și apropiat, cele reci îl fac mai liniștit.', s: { obiecte: cu(TREI, 'pictura', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'În colaj, chipul este alcătuit din bucăți de hârtie colorată, tăiate sau rupte, apoi lipite. Formele sunt mai simple și colțuroase, iar portretul pare jucăuș.', s: { obiecte: cu(TREI, 'colaj', { lumina: true }) } },
  { c: 'B', poza: 'arata', t: 'Un portret poate fi și fotografiat, ori modelat în lut sau cioplit în piatră. Sculptura care arată capul și umerii unei persoane se numește bust. Același subiect, chipul, primește de fiecare dată alt aer.', s: { obiecte: rand([['foto', '📷', 'fotografie'], ['bust', '🗿', 'sculptură: bustul'], ['mozaic', '🧩', 'mozaic']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Ce tehnică folosește mai ales linia și hașura, în alb și negru?', var: ['desenul în creion', 'pictura cu guașă', 'colajul'], corect: 'desenul în creion', bine: 'Corect! În desenul în creion, linia conturează, iar hașura face umbrele.', rau: 'Pictura lucrează cu pete de culoare, colajul cu bucăți de hârtie. Linia și hașura sunt uneltele desenului în creion.' }, s: { obiecte: TREI } },
  { c: 'C', poza: 'bucuros', t: 'Deci același chip poate părea serios în creion și vesel în culori calde!' },

  // Părerea mea
  { cap: 3, c: 'B', poza: 'arata', t: 'Când privim un portret, ne punem câteva întrebări. Cine este? Ce exprimă chipul? Ce culori și ce tehnică a ales artistul? Ce simt eu când îl privesc?', s: { obiecte: coloanaCuv([['i1', 'Cine este?'], ['i2', 'Ce exprimă chipul?'], ['i3', 'Ce culori și ce tehnică?'], ['i4', 'Ce simt eu?']], 70, { m: 22, bg: '#fef3c7', c: INCHIS }, 62) } },
  { c: 'B', poza: 'arata', t: 'Un portret foarte cunoscut este Mona Lisa, pictată de Leonardo da Vinci acum peste cinci sute de ani. Oamenii au păreri diferite despre zâmbetul ei: unii îl văd blând, alții, misterios.', s: { obiecte: [{ k: 'ml', e: '🖼️', x: 312, y: 140, m: 120 }, et('mlt', 'Leonardo da Vinci, Mona Lisa', 312, 280, 20)] } },
  { c: 'B', poza: 'arata', t: 'Părerea ta contează, dacă o explici. Spune: îmi place, pentru că... sau mi se pare trist, pentru că... Apoi ascultă cu respect părerea colegilor, chiar dacă e alta decât a ta.', s: { obiecte: coloanaCuv([['p1', 'Îmi place, pentru că...'], ['p2', 'Mi se pare..., pentru că...']], 130, { m: 24, bg: '#bbf7d0', c: INCHIS }, 80) } },
  { c: 'B', q: { text: 'Care este un mod bun de a-ți spune părerea despre un portret?', var: ['Îmi place, pentru că zâmbetul pare cald.', 'E urât și gata.', 'Nu am nicio părere.'], corect: 'Îmi place, pentru că zâmbetul pare cald.', bine: 'Bravo! Ți-ai spus părerea și ai explicat-o.', rau: 'O părere bună are și un motiv: îmi place, pentru că... Așa ceilalți înțeleg ce ai văzut.' } },

  // Atelierul
  { cap: 4, c: 'B', poza: 'arata', t: 'Acum lucrăm! Așază o oglindă mică pe bancă și fă-ți autoportretul în creion. Întâi oul capului și linia din mijloc, apoi ochii la jumătate, nasul, gura și urechile. Părul și hașurile vin la final.', s: { obiecte: rand([['og', '🪞', 'oglindă mică'], ['cr', '✏️', 'creion'], ['gu', '🎨', 'guașă'], ['hartie', '📄', 'hârtie colorată']], 150, { m: 80 }) } },
  { c: 'B', poza: 'arata', t: 'Pe a doua foaie faci același chip în altă tehnică: pictură cu guașă sau colaj. La colaj tai cu foarfeca cu vârful rotunjit, ții degetele departe de lame și o porți închisă, cu vârful în jos. Lipiciul netoxic îl pui în strat subțire.', s: { obiecte: rand([['f', '✂️', 'vârf rotunjit'], ['l', '🧴', 'lipici netoxic, puțin'], ['m', '🧼', 'spălăm mâinile']], 150, { m: 90 }) } },
  { c: 'B', q: { text: 'Cum porți foarfeca atunci când te miști prin clasă?', var: ['închisă, cu vârful în jos', 'deschisă, cu vârful în sus', 'aruncată în buzunar'], corect: 'închisă, cu vârful în jos', bine: 'Corect! Așa nu poate răni pe nimeni dacă te împiedici.', rau: 'Foarfeca o purtăm închisă, cu vârful în jos, ca să nu rănim pe cineva.' } },
  { c: 'B', poza: 'bucuros', t: 'La final, pune cele două autoportrete unul lângă altul. Sunt același chip, dar fiecare spune altceva. Care seamănă mai mult cu felul tău de a fi?', s: { obiecte: [CHIP('a', chipLinie(false), 200, 170, 180), CHIP('b', chipPictat(), 424, 170, 180)] } },

  // Regula
  { cap: 5, c: 'B', poza: 'arata', t: 'Ține minte ce am aflat despre portret.', s: { obiecte: [], creta: [], card: { titlu: '⭐ Portretul', randuri: ['Portret: chipul unei persoane; autoportret: artistul pe sine', 'Ochii stau cam la jumătatea capului', 'Desen: linie și hașură · pictură: culoare · colaj: hârtie lipită', 'Același chip, altă tehnică: alt mesaj', 'Părerea mea: îmi place, pentru că...'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte) => ({ q, rostit, var: [corect, ...alte], corect, ajutor: 'Portretul arată chipul unei persoane. Ochii stau cam la jumătatea capului. În desen lucrează linia și hașura, în pictură culoarea, în colaj bucățile de hârtie lipite.' });
  return [
    e('Imaginea unei persoane, în care contează mai ales chipul, se numește...', null, 'portret', ['peisaj', 'natură statică']),
    e('🪞 Artistul care se desenează pe sine face un...', 'Ce face artistul care se desenează pe sine?', 'autoportret', ['peisaj', 'afiș']),
    e('Ochii stau pe chip...', null, 'cam la jumătatea capului', ['sus, lângă păr', 'lângă bărbie']),
    e('Chipul din bucăți de hârtie lipite este realizat în tehnica...', null, 'colajului', ['acuarelei', 'hașurii']),
    e('🗿 Sculptura care arată capul și umerii unei persoane este...', 'Cum se numește sculptura care arată capul și umerii unei persoane?', 'bustul', ['peisajul', 'macheta']),
    e('Cum îți spui părerea despre un portret?', null, 'Îmi place, pentru că...', ['E urât.', 'Nu contează.']),
  ];
}
