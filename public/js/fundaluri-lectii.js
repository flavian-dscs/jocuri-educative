// Fundalul lecțiilor animate, după materie: fiecare materie are „locul” ei, ca elevul să simtă din prima ce oră are.
// Scena are 1600 × 900. Locurile ocupate: tabla (x 470–1130, y 90–540), balonul profesorului (stânga sus, y ≈ 170–420),
// mascota (stânga jos), copilul (dreapta jos, x 1250–1455) și bara de jos (y > 835). Desenele stau pe margini și pe podea.

const svg = (corp) => `<svg viewBox="0 0 1600 900" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${corp}</svg>`;
const fiecare = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const CRETA = `font-family="Creta, 'Comic Sans MS', sans-serif" font-weight="700"`;

// ---------- pajiștea (materiile fără fundal propriu) ----------
const PAJISTE = svg(`
  <defs><linearGradient id="fp-cer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe6ff"/><stop offset="1" stop-color="#eaf7ff"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#fp-cer)"/>
  <circle cx="1450" cy="110" r="60" fill="#ffe37a"/><circle cx="1450" cy="110" r="84" fill="#ffe37a" opacity=".25"/>
  <g fill="#fff" opacity=".9" class="nori"><ellipse cx="240" cy="120" rx="80" ry="30"/><ellipse cx="290" cy="100" rx="60" ry="34"/><ellipse cx="1250" cy="200" rx="70" ry="24"/><ellipse cx="1290" cy="186" rx="50" ry="26"/></g>
  <path d="M0 560Q300 470 620 540T1250 520T1600 540V900H0Z" fill="#9bd77a"/>
  <path d="M0 640Q400 590 800 630T1600 620V900H0Z" fill="#7cc35e"/>
  <g><rect x="1320" y="380" width="26" height="170" fill="#8b5a2b"/><circle cx="1333" cy="350" r="80" fill="#5fb85a"/><circle cx="1290" cy="390" r="50" fill="#54ad50"/><circle cx="1380" cy="385" r="52" fill="#54ad50"/>
    <circle cx="1300" cy="340" r="9" fill="#e63946"/><circle cx="1360" cy="330" r="9" fill="#e63946"/><circle cx="1340" cy="392" r="9" fill="#e63946"/></g>
  <g><rect x="150" y="360" width="24" height="170" fill="#8b5a2b"/><circle cx="162" cy="330" r="74" fill="#5fb85a"/><circle cx="120" cy="368" r="46" fill="#54ad50"/></g>
  <g fill="#ff8fc0"><circle cx="420" cy="760" r="9"/><circle cx="1110" cy="800" r="9"/><circle cx="760" cy="820" r="9"/></g>
  <g fill="#ffd23f"><circle cx="420" cy="760" r="4"/><circle cx="1110" cy="800" r="4"/><circle cx="760" cy="820" r="4"/></g>`);

// ---------- Limba română: colțul de lectură, cu alfabetul pe ghirlandă și raftul cu cărți ----------
const ALFABET = ['A', 'Ă', 'Â', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Î', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'Ș', 'T', 'Ț', 'U', 'V'];
const CULORI_CARTI = ['#e63946', '#f4a261', '#2a9d8f', '#457b9d', '#8e5cc2', '#ffb703', '#ef6f9a', '#3a86ff', '#06a77d', '#c1121f'];
const raft = (y, start) => {
  let x = 1188, i = start, s = '';
  while (x < 1530) {
    const w = 22 + ((i * 7) % 16), h = 92 + ((i * 13) % 34), c = CULORI_CARTI[i % CULORI_CARTI.length];
    const inclinata = i % 9 === 4;
    s += `<g${inclinata ? ` transform="rotate(-12 ${x + w} ${y})"` : ''}><rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="3" fill="${c}"/><rect x="${x + 4}" y="${y - h + 14}" width="${w - 8}" height="5" fill="#fff" opacity=".55"/><rect x="${x + 4}" y="${y - 24}" width="${w - 8}" height="4" fill="#fff" opacity=".4"/></g>`;
    x += w + 3 + (inclinata ? 10 : 0);
    i++;
  }
  return s;
};
const ROMANA = svg(`
  <defs><linearGradient id="fr-perete" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6e0"/><stop offset="1" stop-color="#fde3b5"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#fr-perete)"/>
  <g opacity=".35" stroke="#f1c27d" stroke-width="3">${fiecare(17, (i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="640"/>`)}</g>
  <path d="M-10 26Q800 118 1610 26" fill="none" stroke="#8d5a2b" stroke-width="4"/>
  ${fiecare(ALFABET.length, (i) => {
    const x = 20 + i * 61.5, t = x / 1600, y = 26 + 4 * 46 * t * (1 - t) + 2;
    const c = CULORI_CARTI[i % CULORI_CARTI.length];
    return `<g><path d="M${x - 24} ${y}L${x + 24} ${y}L${x} ${y + 58}Z" fill="${c}"/><text x="${x}" y="${y + 30}" text-anchor="middle" font-size="26" fill="#fff" ${CRETA}>${ALFABET[i]}</text></g>`;
  })}
  <rect x="1160" y="150" width="400" height="500" rx="10" fill="#a0673a"/><rect x="1176" y="166" width="368" height="468" fill="#6e4222"/>
  ${[300, 450, 600].map((y, k) => `${raft(y, k * 11)}<rect x="1170" y="${y}" width="380" height="16" fill="#a0673a"/>`).join('')}
  <g transform="translate(1440 118)"><circle r="30" fill="#2a9d8f"/><path d="M-14 -2Q0 -30 14 -2Q0 10 -14 -2Z" fill="#06a77d"/><rect x="-22" y="8" width="44" height="26" rx="6" fill="#e76f51"/></g>
  <rect x="0" y="640" width="1600" height="260" fill="#d39a5f"/>
  <g stroke="#b97d44" stroke-width="3">${fiecare(5, (i) => `<line x1="0" y1="${690 + i * 50}" x2="1600" y2="${690 + i * 50}"/>`)}</g>
  <rect x="0" y="628" width="1600" height="16" fill="#a0673a"/>
  <ellipse cx="800" cy="790" rx="560" ry="70" fill="#e85d75" opacity=".75"/><ellipse cx="800" cy="790" rx="500" ry="52" fill="none" stroke="#ffd6a5" stroke-width="6" stroke-dasharray="18 14"/>
  <g transform="translate(40 640)"><rect x="0" y="-34" width="120" height="34" rx="4" fill="#457b9d"/><rect x="8" y="-64" width="104" height="30" rx="4" fill="#ffb703"/><rect x="-4" y="-92" width="112" height="28" rx="4" fill="#e63946"/></g>
  <g transform="translate(440 70) rotate(-10)" class="pluteste"><path d="M0 0Q30 -14 60 0V40Q30 26 0 40Z" fill="#fff" stroke="#457b9d" stroke-width="3"/><path d="M60 0Q90 -14 120 0V40Q90 26 60 40Z" fill="#fff" stroke="#457b9d" stroke-width="3"/><g stroke="#bcd" stroke-width="2"><line x1="10" y1="12" x2="50" y2="8"/><line x1="10" y1="22" x2="50" y2="18"/><line x1="70" y1="8" x2="110" y2="12"/><line x1="70" y1="18" x2="110" y2="22"/></g></g>`);

// ---------- Matematică: perete de caiet de mate, abacul, formele și rigla ----------
const MATEMATICA = svg(`
  <rect width="1600" height="900" fill="#f6fbff"/>
  <g stroke="#cfe3f7" stroke-width="2">${fiecare(41, (i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="650"/>`)}${fiecare(17, (i) => `<line x1="0" y1="${i * 40}" x2="1600" y2="${i * 40}"/>`)}</g>
  <line x1="1150" y1="0" x2="1150" y2="650" stroke="#f28b9b" stroke-width="4"/>
  <g ${CRETA} font-size="72" class="pluteste">
    <text x="40" y="120" fill="#3a86ff">1</text><text x="130" y="90" fill="#e63946">+</text><text x="215" y="135" fill="#06a77d">2</text><text x="310" y="100" fill="#8e5cc2">=</text><text x="395" y="140" fill="#f4a261">3</text>
  </g>
  <g ${CRETA} font-size="64"><text x="1200" y="560" fill="#8e5cc2">×</text><text x="1540" y="520" fill="#e63946">−</text><text x="1500" y="110" fill="#06a77d">÷</text></g>
  <g class="pluteste lent"><path d="M1215 120L1265 40L1315 120Z" fill="#ffb703"/><rect x="1350" y="50" width="70" height="70" rx="6" fill="#3a86ff"/><circle cx="1220" cy="190" r="0" fill="none"/></g>
  <g transform="translate(1180 180)">
    <rect x="0" y="0" width="360" height="270" rx="14" fill="#b5651d"/><rect x="18" y="18" width="324" height="234" rx="6" fill="#fff8ec"/>
    ${fiecare(5, (r) => `<line x1="18" y1="${50 + r * 44}" x2="342" y2="${50 + r * 44}" stroke="#8d5a2b" stroke-width="5"/>${fiecare(10, (k) => {
      const c = ['#e63946', '#ffb703', '#06a77d', '#3a86ff', '#8e5cc2'][r];
      const x = k < 5 - (r % 3) ? 42 + k * 27 : 340 - (10 - k) * 27;
      return `<circle cx="${x}" cy="${50 + r * 44}" r="13" fill="${c}"/><circle cx="${x - 4}" cy="${45 + r * 44}" r="4" fill="#fff" opacity=".5"/>`;
    })}`)}
  </g>
  <rect x="0" y="650" width="1600" height="250" fill="#cfe0f5"/>
  <g stroke="#b6cbe6" stroke-width="3">${fiecare(9, (i) => `<line x1="${i * 200}" y1="650" x2="${i * 200 - 140}" y2="900"/>`)}</g>
  <rect x="0" y="622" width="1600" height="40" fill="#ffd166"/>
  <g stroke="#8d5a2b" stroke-width="3">${fiecare(81, (i) => `<line x1="${i * 20}" y1="622" x2="${i * 20}" y2="${i % 5 === 0 ? 646 : 634}"/>`)}</g>
  <g ${CRETA} font-size="15" fill="#8d5a2b" text-anchor="middle">${fiecare(16, (i) => `<text x="${i * 100}" y="660">${i}</text>`)}</g>
  <g transform="translate(1475 850)"><rect x="0" y="-80" width="80" height="80" rx="8" fill="#e63946"/><text x="40" y="-24" text-anchor="middle" font-size="48" fill="#fff" ${CRETA}>5</text>
    <rect x="18" y="-160" width="80" height="80" rx="8" fill="#06a77d"/><text x="58" y="-104" text-anchor="middle" font-size="48" fill="#fff" ${CRETA}>7</text></g>
  <g transform="translate(30 640)"><path d="M0 0A70 70 0 0 1 140 0Z" fill="#a8dadc" opacity=".9" stroke="#457b9d" stroke-width="3"/><g stroke="#457b9d" stroke-width="2">${fiecare(9, (i) => {
    const a = Math.PI - (i * Math.PI) / 8;
    return `<line x1="${70 + 58 * Math.cos(a)}" y1="${-58 * Math.sin(a)}" x2="${70 + 70 * Math.cos(a)}" y2="${-70 * Math.sin(a)}"/>`;
  })}</g></g>`);

// ---------- Științe: laboratorul lui Labo, cu eprubete, microscop, glob și o fereastră spre natură ----------
const balon = (x, y, c, tip) => tip === 'rotund'
  ? `<g><path d="M${x - 10} ${y - 110}h20v40a46 46 0 1 1 -20 0z" fill="#fff" opacity=".7" stroke="#7fb8c4" stroke-width="3"/><path d="M${x - 40} ${y - 30}a42 42 0 0 0 80 0z" fill="${c}"/><circle class="bula" cx="${x - 8}" cy="${y - 40}" r="5" fill="#fff" opacity=".8"/><circle class="bula b2" cx="${x + 10}" cy="${y - 28}" r="4" fill="#fff" opacity=".8"/></g>`
  : `<g><path d="M${x - 12} ${y - 120}h24v40l34 70q6 10 -6 10h-80q-12 0 -6 -10l34 -70z" fill="#fff" opacity=".7" stroke="#7fb8c4" stroke-width="3"/><path d="M${x - 31} ${y - 40}h62l18 30q4 10 -6 10h-86q-10 0 -6 -10z" fill="${c}"/><circle class="bula" cx="${x}" cy="${y - 30}" r="5" fill="#fff" opacity=".8"/></g>`;
const STIINTE = svg(`
  <defs><linearGradient id="fs-perete" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6f7f3"/><stop offset="1" stop-color="#cdeee6"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#fs-perete)"/>
  <g transform="translate(1190 40)"><rect width="330" height="220" rx="12" fill="#fff"/><rect x="12" y="12" width="306" height="196" fill="#bfe6ff"/>
    <circle cx="260" cy="60" r="28" fill="#ffe37a"/><path d="M12 160Q100 110 190 150T318 140V208H12Z" fill="#7cc35e"/>
    <rect x="70" y="110" width="12" height="50" fill="#8b5a2b"/><circle cx="76" cy="100" r="30" fill="#4caf50"/>
    <rect x="160" y="12" width="10" height="196" fill="#fff"/><rect x="12" y="104" width="306" height="10" fill="#fff"/></g>
  <rect x="1170" y="400" width="420" height="14" rx="4" fill="#5b8c85"/>
  ${balon(1230, 400, '#ef476f', 'rotund')}${balon(1330, 400, '#06d6a0')}${balon(1440, 400, '#ffd166', 'rotund')}
  <g transform="translate(1520 400)"><rect x="-26" y="-56" width="52" height="56" rx="6" fill="#e07a5f"/><path d="M0 -56Q-30 -100 -8 -120Q6 -90 0 -56Q20 -110 36 -96Q24 -70 0 -56" fill="#4caf50"/></g>
  <g transform="translate(250 60)"><ellipse rx="90" ry="34" fill="none" stroke="#3a86ff" stroke-width="5"/><ellipse rx="90" ry="34" fill="none" stroke="#8e5cc2" stroke-width="5" transform="rotate(60)"/><ellipse rx="90" ry="34" fill="none" stroke="#06a77d" stroke-width="5" transform="rotate(-60)"/><circle r="16" fill="#ef476f"/>
    <circle cx="90" cy="0" r="8" fill="#3a86ff" class="pluteste"/></g>
  <g transform="translate(70 120)" class="pluteste lent"><circle r="34" fill="#f4a261"/><ellipse rx="58" ry="14" fill="none" stroke="#e76f51" stroke-width="6" transform="rotate(-18)"/></g>
  <g transform="translate(420 110)" class="pluteste"><path d="M0 -26L7 -8L26 -8L11 4L17 22L0 11L-17 22L-11 4L-26 -8L-7 -8Z" fill="#ffd166"/></g>
  <rect x="0" y="640" width="1600" height="260" fill="#a9d9cc"/>
  <g stroke="#8cc5b6" stroke-width="3">${fiecare(17, (i) => `<line x1="${i * 100}" y1="640" x2="${i * 100}" y2="900"/>`)}${fiecare(3, (i) => `<line x1="0" y1="${700 + i * 70}" x2="1600" y2="${700 + i * 70}"/>`)}</g>
  <rect x="0" y="628" width="1600" height="14" fill="#5b8c85"/>
  <g transform="translate(1530 640)"><rect x="-50" y="-10" width="100" height="10" rx="4" fill="#3d5a80"/><rect x="-10" y="-90" width="20" height="80" fill="#3d5a80"/><rect x="-36" y="-150" width="26" height="80" rx="6" fill="#98c1d9" transform="rotate(-25 -23 -110)"/><circle cx="18" cy="-60" r="10" fill="#e0fbfc" stroke="#3d5a80" stroke-width="4"/><rect x="-40" y="-40" width="60" height="8" rx="3" fill="#293241"/></g>
  <g transform="translate(70 640)"><circle cx="0" cy="-62" r="50" fill="#3a86ff"/><path d="M-30 -90q20 10 10 30t25 20q10 -20 30 -14q-6 -30 -30 -40q-10 14 -35 4z" fill="#06a77d"/><path d="M-50 -62a50 50 0 0 0 100 0" fill="none" stroke="#8d5a2b" stroke-width="6"/><rect x="-6" y="-12" width="12" height="12" fill="#8d5a2b"/><rect x="-30" y="-4" width="60" height="6" rx="3" fill="#8d5a2b"/></g>`);

// ---------- Dezvoltare personală: curcubeu, inimioare și dealuri blânde ----------
const inima = (x, y, s, c, cls = '') => `<path class="${cls}" transform="translate(${x} ${y}) scale(${s})" d="M0 10C-18 -6 -12 -24 0 -14C12 -24 18 -6 0 10Z" fill="${c}"/>`;
const fata = (x, y, c, gura) => `<g transform="translate(${x} ${y})"><circle r="30" fill="${c}"/><circle cx="-10" cy="-6" r="4" fill="#3d3d3d"/><circle cx="10" cy="-6" r="4" fill="#3d3d3d"/><path d="${gura}" fill="none" stroke="#3d3d3d" stroke-width="4" stroke-linecap="round"/></g>`;
const DEZVOLTARE = svg(`
  <defs><linearGradient id="fd-cer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fde2f3"/><stop offset="1" stop-color="#efe6ff"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#fd-cer)"/>
  <g fill="none" stroke-width="34" opacity=".75">${['#ff6b6b', '#ffa94d', '#ffd43b', '#69db7c', '#4dabf7', '#9775fa'].map((c, i) => `<path d="M${1000 + i * 34} 640A${400 - i * 34} ${400 - i * 34} 0 0 1 ${1800 - i * 34} 640" stroke="${c}"/>`).join('')}</g>
  <g fill="#fff"><ellipse cx="1220" cy="400" rx="90" ry="40"/><ellipse cx="1280" cy="380" rx="70" ry="44"/><ellipse cx="1560" cy="420" rx="80" ry="38"/></g>
  <path d="M-10 46Q260 110 520 40" fill="none" stroke="#c9a7eb" stroke-width="3"/>
  ${fata(90, 76, '#ffd43b', 'M-12 6Q0 18 12 6')}${fata(230, 92, '#a5d8ff', 'M-12 14Q0 4 12 14')}${fata(370, 76, '#ffc9c9', 'M-6 10a6 6 0 1 0 12 0a6 6 0 1 0 -12 0')}
  <g class="pluteste">${inima(1240, 110, 2.2, '#ff6b9a')}${inima(1400, 60, 1.6, '#ff8fab')}${inima(1520, 170, 2.6, '#f06595')}</g>
  <g class="pluteste lent">${inima(440, 140, 1.4, '#e599f7')}</g>
  <path d="M0 600Q320 520 640 590T1280 570T1600 590V900H0Z" fill="#b2f2bb"/>
  <path d="M0 670Q420 620 820 660T1600 650V900H0Z" fill="#8ce99a"/>
  ${fiecare(14, (i) => {
    const x = 60 + i * 115 + ((i * 37) % 40), y = 720 + ((i * 53) % 120);
    const c = ['#ff8fab', '#ffd43b', '#b197fc', '#74c0fc'][i % 4];
    return `<g transform="translate(${x} ${y})"><circle cx="-7" r="7" fill="${c}"/><circle cx="7" r="7" fill="${c}"/><circle cy="-7" r="7" fill="${c}"/><circle cy="7" r="7" fill="${c}"/><circle r="5" fill="#fff3bf"/></g>`;
  })}
  <g transform="translate(1190 250) scale(.8)" class="pluteste lent"><path d="M0 -70C-60 -120 -60 -10 0 20C60 -10 60 -120 0 -70Z" fill="#ff6b9a"/><path d="M-12 26h24l-4 26h-16z" fill="#c08457"/><line x1="-14" y1="14" x2="-10" y2="28" stroke="#888" stroke-width="2"/><line x1="14" y1="14" x2="10" y2="28" stroke="#888" stroke-width="2"/></g>`);

// ---------- Engleză: o stradă din Londra, cu turnul cu ceas, autobuzul roșu și cabina de telefon ----------
const ENGLEZA = svg(`
  <defs><linearGradient id="fe-cer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe8ff"/><stop offset="1" stop-color="#f3ecff"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#fe-cer)"/>
  <path d="M-10 30Q800 110 1610 30" fill="none" stroke="#6c757d" stroke-width="3"/>
  ${fiecare(27, (i) => {
    const x = 20 + i * 60, t = x / 1600, y = 30 + 4 * 40 * t * (1 - t);
    return `<path d="M${x - 22} ${y}L${x + 22} ${y}L${x} ${y + 46}Z" fill="${['#c8102e', '#ffffff', '#012169'][i % 3]}" stroke="#ddd" stroke-width="1"/>`;
  })}
  <g fill="#c3b8e6">${[[0, 430, 120], [130, 470, 90], [230, 410, 110], [350, 455, 120], [1140, 440, 110], [1420, 400, 70], [1500, 450, 110]].map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${620 - y}"/>`).join('')}</g>
  <g fill="#e9e2fb">${fiecare(12, (i) => `<rect x="${20 + (i % 4) * 26 + (i > 7 ? 230 : 0)}" y="${450 + Math.floor((i % 8) / 4) * 40}" width="14" height="20"/>`)}</g>
  <g transform="translate(1270 0)">
    <rect x="0" y="210" width="110" height="410" fill="#c9a66b"/><rect x="-8" y="170" width="126" height="44" fill="#b08850"/>
    <path d="M-8 170L55 60L118 170Z" fill="#8b6b3d"/><rect x="51" y="20" width="8" height="44" fill="#8b6b3d"/>
    <circle cx="55" cy="260" r="40" fill="#fff8e1" stroke="#5c4320" stroke-width="6"/><line x1="55" y1="260" x2="55" y2="232" stroke="#333" stroke-width="5" stroke-linecap="round"/><line x1="55" y1="260" x2="75" y2="268" stroke="#333" stroke-width="4" stroke-linecap="round"/>
    ${fiecare(6, (i) => `<rect x="${12 + (i % 3) * 32}" y="${340 + Math.floor(i / 3) * 90}" width="20" height="60" rx="10" fill="#8b6b3d"/>`)}
  </g>
  <rect x="0" y="620" width="1600" height="40" fill="#cfd4da"/><rect x="0" y="660" width="1600" height="240" fill="#8d99ae"/>
  <g fill="#fff">${fiecare(8, (i) => `<rect x="${i * 210 + 30}" y="772" width="110" height="14" rx="4"/>`)}</g>
  <g transform="translate(1290 470)">
    <rect x="0" y="0" width="290" height="190" rx="22" fill="#d62828"/><rect x="0" y="92" width="290" height="10" fill="#f7c948"/>
    ${fiecare(4, (i) => `<rect x="${18 + i * 66}" y="20" width="52" height="54" rx="8" fill="#cfe8ff"/><rect x="${18 + i * 66}" y="112" width="52" height="46" rx="8" fill="#cfe8ff"/>`)}
    <circle cx="60" cy="192" r="26" fill="#222"/><circle cx="60" cy="192" r="10" fill="#aaa"/><circle cx="230" cy="192" r="26" fill="#222"/><circle cx="230" cy="192" r="10" fill="#aaa"/>
  </g>
  <g transform="translate(24 400)">
    <rect x="0" y="0" width="86" height="240" rx="10" fill="#c8102e"/><rect x="6" y="-14" width="74" height="22" rx="8" fill="#a50d26"/>
    <rect x="12" y="28" width="62" height="16" fill="#fff"/><text x="43" y="41" text-anchor="middle" font-size="12" font-weight="900" font-family="sans-serif" fill="#c8102e">PHONE</text>
    ${fiecare(6, (i) => `<rect x="${14 + (i % 2) * 31}" y="${56 + Math.floor(i / 2) * 50}" width="26" height="42" fill="#e3f2ff"/>`)}
  </g>
  <g transform="translate(400 110)" class="pluteste"><rect x="-80" y="-34" width="160" height="62" rx="20" fill="#fff" stroke="#012169" stroke-width="3"/><path d="M-30 26L-44 50L-6 28Z" fill="#fff" stroke="#012169" stroke-width="3"/><text x="0" y="8" text-anchor="middle" font-size="34" fill="#012169" ${CRETA}>Hello!</text></g>`);

// ---------- Arte: atelierul lui Penso, cu șevalet, pete de culoare și desene la uscat ----------
const pata = (x, y, s, c) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -30C18 -34 30 -18 26 -2C40 4 30 26 12 22C8 38 -14 36 -16 22C-34 26 -40 6 -26 -4C-36 -20 -16 -36 0 -30Z" fill="${c}" opacity=".85"/>`;
const ARTE = svg(`
  <rect width="1600" height="900" fill="#fffaf0"/>
  ${['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#8e5cc2', '#f78c6b', '#ef476f', '#06d6a0'].map((c, i) => `<path d="M${i * 205} 0h${120 + (i % 3) * 30}v${30 + (i % 2) * 20}q-10 0 -14 18v40a12 12 0 0 1 -24 0v-40q-4 -18 -20 -18h-${40 + (i % 3) * 30}q-14 0 -14 30v20a10 10 0 0 1 -20 0v-${50 + (i % 2) * 20}z" fill="${c}" opacity=".85"/>`).join('')}
  ${pata(1220, 190, 1.6, '#ffd166')}${pata(1500, 300, 1.3, '#118ab2')}${pata(1180, 470, 1.1, '#ef476f')}${pata(1560, 520, 1, '#06d6a0')}${pata(420, 150, 1, '#f78c6b')}
  <path d="M10 130Q240 170 460 126" fill="none" stroke="#8d5a2b" stroke-width="3"/>
  ${[[60, 138, '#bde0fe', 'M10 50L30 24L50 50Z', '#ffafcc'], [190, 152, '#fff3b0', 'M30 34m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0', '#ffb703'], [320, 150, '#caffbf', 'M8 52Q30 10 52 52', '#2a9d8f']].map(([x, y, f, d, c], i) => `<g transform="translate(${x} ${y}) rotate(${(i - 1) * 4})"><rect x="0" y="0" width="60" height="64" fill="${f}" stroke="#ddd" stroke-width="2"/><path d="${d}" fill="${c}" stroke="${c}" stroke-width="3"/><rect x="24" y="-8" width="12" height="16" rx="2" fill="#a0673a"/></g>`).join('')}
  <rect x="0" y="640" width="1600" height="260" fill="#e2b27a"/>
  <g stroke="#c9945a" stroke-width="3">${fiecare(5, (i) => `<line x1="0" y1="${690 + i * 50}" x2="1600" y2="${690 + i * 50}"/>`)}</g>
  <rect x="0" y="628" width="1600" height="16" fill="#b5835a"/>
  ${pata(600, 760, 0.9, '#118ab2')}${pata(980, 820, 0.8, '#ef476f')}${pata(1120, 720, 0.6, '#ffd166')}
  <g transform="translate(1180 120)">
    <path d="M60 520L150 0L240 520" fill="none" stroke="#8d5a2b" stroke-width="14" stroke-linecap="round"/><line x1="150" y1="40" x2="150" y2="520" stroke="#8d5a2b" stroke-width="12"/>
    <rect x="40" y="330" width="220" height="16" rx="4" fill="#a0673a"/>
    <rect x="30" y="60" width="240" height="270" fill="#fff" stroke="#6e4222" stroke-width="8"/>
    <rect x="38" y="68" width="224" height="150" fill="#bde0fe"/><circle cx="210" cy="110" r="22" fill="#ffd166"/>
    <path d="M38 218Q110 160 170 200T262 190V322H38Z" fill="#95d5b2"/><path d="M38 260Q130 230 262 262V322H38Z" fill="#52b788"/>
    <path d="M90 160l12 -8l12 8" fill="none" stroke="#555" stroke-width="3"/>
  </g>
  <g transform="translate(40 640)"><rect x="0" y="-70" width="70" height="70" rx="8" fill="#118ab2"/>
    ${['#ef476f', '#ffd166', '#06d6a0', '#8e5cc2'].map((c, i) => `<g transform="rotate(${-18 + i * 12} ${35} -70)"><rect x="${22 + i * 8}" y="-160" width="7" height="96" rx="3" fill="#a0673a"/><path d="M${20 + i * 8} -160q5 -26 11 0z" fill="${c}"/></g>`).join('')}</g>
  <g transform="translate(260 770) rotate(-12)"><path d="M0 0C0 -60 140 -70 170 -20C190 14 140 10 130 30C122 50 60 60 30 46C0 34 0 20 0 0Z" fill="#f2c48d" stroke="#b5835a" stroke-width="3"/>
    ${['#ef476f', '#ffd166', '#06d6a0', '#118ab2', '#8e5cc2'].map((c, i) => `<circle cx="${30 + i * 26}" cy="${-22 + (i % 2) * 10}" r="11" fill="${c}"/>`).join('')}<circle cx="104" cy="22" r="10" fill="#fffaf0"/></g>`);

// ---------- Muzică: scena de concert, cu cortină, reflectoare și note care plutesc ----------
const nota = (x, y, c, dubla) => dubla
  ? `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="10" transform="rotate(-20)" fill="${c}"/><ellipse cx="44" cy="-10" rx="14" ry="10" transform="rotate(-20 44 -10)" fill="${c}"/><rect x="11" y="-64" width="5" height="62" fill="${c}"/><rect x="55" y="-74" width="5" height="62" fill="${c}"/><path d="M11 -64L60 -74V-62L11 -52Z" fill="${c}"/></g>`
  : `<g transform="translate(${x} ${y})"><ellipse cx="0" cy="0" rx="14" ry="10" transform="rotate(-20)" fill="${c}"/><rect x="11" y="-64" width="5" height="62" fill="${c}"/><path d="M16 -64q22 12 14 38q-2 -18 -14 -22z" fill="${c}"/></g>`;
const MUZICA = svg(`
  <defs>
    <linearGradient id="fm-perete" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4b3a8c"/><stop offset="1" stop-color="#7d5fc9"/></linearGradient>
    <linearGradient id="fm-raza" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6bf" stop-opacity=".55"/><stop offset="1" stop-color="#fff6bf" stop-opacity="0"/></linearGradient>
    <linearGradient id="fm-cortina" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9d0208"/><stop offset=".5" stop-color="#d00000"/><stop offset="1" stop-color="#9d0208"/></linearGradient>
  </defs>
  <rect width="1600" height="900" fill="url(#fm-perete)"/>
  <g fill="#fff" opacity=".6">${fiecare(18, (i) => `<circle cx="${(i * 173) % 1600}" cy="${30 + ((i * 97) % 300)}" r="${2 + (i % 3)}"/>`)}</g>
  <path d="M300 60L120 640H560Z" fill="url(#fm-raza)"/><path d="M1300 60L1060 640H1500Z" fill="url(#fm-raza)"/>
  <g transform="translate(1160 140)" stroke="#e9e3ff" stroke-width="3" opacity=".9">${fiecare(5, (i) => `<path d="M0 ${i * 18}Q110 ${i * 18 - 40} 220 ${i * 18}T440 ${i * 18}" fill="none"/>`)}</g>
  <g class="pluteste">${nota(1210, 190, '#ffd166')}${nota(1330, 150, '#ff8fab', true)}${nota(1470, 200, '#8ce99a')}</g>
  <g class="pluteste lent">${nota(1230, 330, '#74c0fc', true)}${nota(1420, 300, '#ffd166')}${nota(420, 140, '#ff8fab')}</g>
  <rect x="0" y="640" width="1600" height="260" fill="#c98b4f"/>
  <g stroke="#a86f3b" stroke-width="3">${fiecare(17, (i) => `<line x1="${i * 100}" y1="640" x2="${i * 100 - 60}" y2="900"/>`)}</g>
  <rect x="0" y="626" width="1600" height="18" fill="#7a4a1f"/>
  ${[0, 1].map((p) => {
    const x0 = p ? 1500 : 0, dir = p ? -1 : 1;
    return `<path d="M${x0 + (p ? 100 : 0)} 0V900${p ? 'L1460 900Q1520 600 1480 300Q1500 120 1500 0Z' : 'L140 900Q80 600 120 300Q100 120 100 0Z'}" fill="url(#fm-cortina)"/>
      <g stroke="#7a0006" stroke-width="5" opacity=".6">${fiecare(3, (i) => `<path d="M${x0 + (p ? 100 : 0) + dir * (24 + i * 26)} 0Q${x0 + (p ? 100 : 0) + dir * (14 + i * 26)} 450 ${x0 + (p ? 100 : 0) + dir * (30 + i * 28)} 900" fill="none"/>`)}</g>`;
  }).join('')}
  <path d="M0 0H1600V54${fiecare(16, (i) => `Q${1600 - i * 100 - 50} 100 ${1600 - (i + 1) * 100} 54`)}Z" fill="url(#fm-cortina)"/>
  <path d="M0 54${fiecare(16, (i) => `Q${i * 100 + 50} 100 ${(i + 1) * 100} 54`)}" fill="none" stroke="#ffd166" stroke-width="5"/>
  <g transform="translate(1500 640)"><ellipse cx="0" cy="-86" rx="58" ry="18" fill="#ffe8cc" stroke="#7a4a1f" stroke-width="4"/><path d="M-58 -86V-10A58 18 0 0 0 58 -10V-86" fill="#4dabf7" stroke="#1c4f82" stroke-width="4"/><path d="M-58 -70L-20 -14L20 -70L58 -14" fill="none" stroke="#ffd166" stroke-width="4"/><line x1="-30" y1="-150" x2="-6" y2="-96" stroke="#7a4a1f" stroke-width="6" stroke-linecap="round"/><line x1="40" y1="-146" x2="14" y2="-98" stroke="#7a4a1f" stroke-width="6" stroke-linecap="round"/></g>`);

// ---------- Educație fizică: stadionul lui Iepu, cu tribună, gazon, pistă, poartă și coș de baschet ----------
const SPORT = svg(`
  <defs><linearGradient id="fsp-cer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e3f4ff"/></linearGradient></defs>
  <rect width="1600" height="900" fill="url(#fsp-cer)"/>
  <circle cx="1460" cy="90" r="50" fill="#ffe37a"/><circle cx="1460" cy="90" r="72" fill="#ffe37a" opacity=".25"/>
  <g fill="#fff" opacity=".9"><ellipse cx="260" cy="90" rx="80" ry="26"/><ellipse cx="310" cy="74" rx="56" ry="30"/></g>
  <g transform="translate(1180 60)"><rect x="18" y="40" width="12" height="320" fill="#adb5bd"/><rect x="-10" y="0" width="68" height="46" rx="6" fill="#495057"/>${fiecare(6, (i) => `<circle cx="${4 + (i % 3) * 20}" cy="${14 + Math.floor(i / 3) * 18}" r="7" fill="#fff3bf"/>`)}</g>
  <path d="M0 330H1600V520H0Z" fill="#6c7a89"/>
  ${fiecare(4, (r) => `<rect x="0" y="${340 + r * 44}" width="1600" height="8" fill="#56636f"/>${fiecare(80, (i) => `<circle cx="${10 + i * 20 + (r % 2) * 10}" cy="${364 + r * 44}" r="8" fill="${['#ff6b6b', '#ffd43b', '#4dabf7', '#69db7c', '#f783ac', '#fff'][(i * 7 + r * 3) % 6]}"/>`)}`)}
  <rect x="0" y="318" width="1600" height="14" fill="#343a40"/>
  ${[60, 380, 1220, 1540].map((x, i) => `<line x1="${x}" y1="318" x2="${x}" y2="240" stroke="#495057" stroke-width="5"/><path d="M${x} 242h56l-12 18 12 18h-56z" fill="${['#e63946', '#ffd43b', '#4dabf7', '#06a77d'][i]}" class="steag"/>`).join('')}
  <rect x="0" y="520" width="1600" height="380" fill="#5cb85c"/>
  ${fiecare(8, (i) => `<rect x="${i * 200}" y="520" width="100" height="380" fill="#52a852"/>`)}
  <g stroke="#fff" stroke-width="6" fill="none" opacity=".9"><line x1="0" y1="560" x2="1600" y2="560"/><ellipse cx="800" cy="680" rx="200" ry="60"/><line x1="800" y1="560" x2="800" y2="760"/></g>
  <rect x="0" y="760" width="1600" height="140" fill="#d9534f"/>
  <g stroke="#fff" stroke-width="4">${fiecare(3, (i) => `<line x1="0" y1="${790 + i * 36}" x2="1600" y2="${790 + i * 36}"/>`)}</g>
  <g transform="translate(30 450)"><rect x="0" y="0" width="12" height="130" fill="#fff"/><rect x="0" y="0" width="300" height="12" fill="#fff"/><rect x="290" y="0" width="12" height="130" fill="#fff"/>
    <g stroke="#fff" stroke-width="2" opacity=".6">${fiecare(14, (i) => `<line x1="${12 + i * 20}" y1="12" x2="${12 + i * 20}" y2="130"/>`)}${fiecare(6, (i) => `<line x1="12" y1="${30 + i * 20}" x2="290" y2="${30 + i * 20}"/>`)}</g></g>
  <g transform="translate(1520 760)"><rect x="-8" y="-500" width="16" height="500" fill="#343a40"/><rect x="-110" y="-520" width="130" height="90" rx="6" fill="#fff" stroke="#343a40" stroke-width="5"/><rect x="-70" y="-494" width="50" height="38" fill="none" stroke="#e63946" stroke-width="4"/>
    <ellipse cx="-45" cy="-430" rx="36" ry="8" fill="none" stroke="#f76707" stroke-width="6"/><path d="M-80 -428L-66 -380M-45 -424V-378M-10 -428L-24 -380M-70 -404H-20" stroke="#fff" stroke-width="2"/></g>
  <g transform="translate(470 820)" class="pluteste"><circle r="26" fill="#f76707"/><path d="M-26 0H26M0 -26V26M-18 -18Q0 0 -18 18M18 -18Q0 0 18 18" stroke="#7a2e00" stroke-width="3" fill="none"/></g>`);

const FUNDALURI = {
  romana: ROMANA,
  matematica: MATEMATICA, logica: MATEMATICA, financiara: MATEMATICA,
  stiinte: STIINTE,
  dezvoltare: DEZVOLTARE,
  engleza: ENGLEZA,
  arte: ARTE,
  muzica: MUZICA,
  sport: SPORT, 'ora-de-fotbal': SPORT, minibaschet: SPORT, minihandbal: SPORT, 'viitorii-olimpioni': SPORT,
};

export const FUNDAL_PAJISTE = PAJISTE;
export const fundalMaterie = (materie) => FUNDALURI[materie] || PAJISTE;
