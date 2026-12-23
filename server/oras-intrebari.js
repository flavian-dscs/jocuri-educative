'use strict';
// 🏙️ Orașul sKOOLplay: întrebările meseriilor noi (cele din „De-a meseriile” vin din server/meserii.js).
// Fiecare meserie are câteva tipuri de sarcini: (r, clasa) → { scena, text, choices, corect }.
// Numerele rămân în programa clasei: pregătitoare până la 10, clasa I până la 20 (aici), a II-a până la 100,
// a III-a și a IV-a până la 1000; fără numere negative.

// ---------------------------------------------------------------- unelte pentru întrebări
const nr = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const amesteca = (l, r) => {
  const a = [...l];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const alege = (l, r) => l[Math.floor(r() * l.length)];
function sarcina(r, { scena, text, corect, gresite }) {
  const unice = [...new Set(amesteca([corect, ...gresite.filter((g) => String(g) !== String(corect))].slice(0, 4).map(String), r))];
  return { scena, text, choices: unice, corect: unice.indexOf(String(corect)) };
}
function aproape(r, x, cate = 2) {
  const out = new Set();
  for (let k = 0; out.size < cate && k < 50; k++) {
    const d = nr(r, 1, x > 20 ? 10 : 3) * (r() < 0.5 ? -1 : 1);
    if (x + d >= 0 && x + d !== x) out.add(x + d);
  }
  return [...out];
}
const emoji = (e, n) => Array.from({ length: n }, () => e).join(' ');
const de = (n) => (n >= 20 && (n % 100 === 0 || n % 100 >= 20) ? ' de' : '');
const cate = (n, unu, multe, fem = true) => (n === 1 ? `${fem ? 'o' : 'un'} ${unu}` : `${n}${de(n)} ${multe}`);
const lei = (n) => (n === 1 ? '1 leu' : `${n}${de(n)} lei`);
const cunoaste = (r, l) => {
  const [text, corect, ...gresite] = alege(l, r);
  return { text, corect, gresite };
};
// cât de mari pot fi numerele în întrebările meseriilor noi, pe clasă
const MAXIM = [10, 20, 100, 1000, 1000];

// ---------------------------------------------------------------- întrebările meseriilor noi
const ALFABET = 'A Ă Â B C D E F G H I Î J K L M N O P Q R S Ș T Ț U V W X Y Z'.split(' ');
const CARTI = ['Albinuța', 'Balena', 'Capra', 'Delfinul', 'Elefantul', 'Fluturele', 'Girafa', 'Iepurele', 'Leul', 'Melcul', 'Norul', 'Oaia', 'Pisica', 'Racul', 'Soarele', 'Tigrul', 'Ursul', 'Vulpea', 'Zebra'];
const SARCINI_NOI = {
  bibliotecar: [
    (r) => {
      const c = amesteca(CARTI, r).slice(0, 3);
      const prima = [...c].sort((a, b) => a.localeCompare(b, 'ro'))[0];
      return sarcina(r, { scena: '📚', text: `Pui cărțile pe raft în ordinea alfabetului. Care carte vine prima: ${c.join(', ')}?`, corect: prima, gresite: c.filter((x) => x !== prima) });
    },
    (r) => {
      const i = nr(r, 0, ALFABET.length - 2);
      return sarcina(r, { scena: '🔤', text: `Rafturile au litere. Ce literă vine după ${ALFABET[i]}?`, corect: ALFABET[i + 1], gresite: [ALFABET[Math.max(0, i - 1)], ALFABET[Math.min(ALFABET.length - 1, i + 2)]] });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('📕', n), text: 'Câte cărți duci la școală?', corect: n, gresite: aproape(r, n) });
      }
      const p = nr(r, 10, Math.max(12, MAXIM[g]));
      const k = nr(r, 1, p - 1);
      return sarcina(r, { scena: '📖', text: `Cartea are ${p}${de(p)} pagini. Copilul a citit ${k}. Câte pagini mai are de citit?`, corect: p - k, gresite: aproape(r, p - k) });
    },
    (r) => sarcina(r, { scena: '🤫', ...cunoaste(r, [
      ['Cum vorbim în bibliotecă?', '🤫 Încet, ca să nu-i deranjăm pe ceilalți', '📣 Tare, să ne audă toți', '🎤 Cântăm'],
      ['Ce faci cu o carte împrumutată de la bibliotecă?', '📅 O aduc înapoi la timp, întreagă', '✂️ Decupez pozele', '🗑️ O arunc după ce o citesc'],
      ['Cine a scris povestea?', '✍️ Autorul', '🖨️ Imprimanta', '📦 Poștașul'],
    ]) }),
  ],
  casier: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🪙', n), text: 'Câte monede ai în casă?', corect: n, gresite: aproape(r, n) });
      }
      const b = g === 1 ? [1, 5, 10] : [1, 5, 10, 50, 100];
      const a = alege(b, r);
      const c = alege(b, r);
      return sarcina(r, { scena: '💵', text: `Un client aduce o bancnotă de ${lei(a)} și una de ${lei(c)}. Câți lei are?`, corect: a + c, gresite: aproape(r, a + c) });
    },
    (r, g) => {
      const [mare, mic] = alege(g < 2 ? [[5, 1], [10, 5], [10, 1]] : [[10, 1], [50, 10], [100, 10], [100, 50], [500, 100]], r);
      const n = mare / mic;
      return sarcina(r, { scena: '🔄', text: `Schimbi o bancnotă de ${lei(mare)} în bancnote de ${lei(mic)}. Câte primești?`, corect: n, gresite: aproape(r, n) });
    },
    (r, g) => {
      const m = MAXIM[g];
      const pret = nr(r, 1, Math.max(2, Math.floor(m * 0.8)));
      const dat = alege([5, 10, 20, 50, 100, 200, 500, 1000].filter((x) => x > pret && x <= Math.max(10, m)), r) || pret + 1;
      return sarcina(r, { scena: '🧾', text: `Factura este de ${lei(pret)}. Clientul plătește cu ${lei(dat)}. Cât rest îi dai?`, corect: dat - pret, gresite: aproape(r, dat - pret) });
    },
    (r, g) => g >= 2
      ? sarcina(r, { scena: '🪙', ...cunoaste(r, [['Câți bani are un leu?', '100 de bani', '10 bani', '1000 de bani'], ['Care bancnotă valorează mai mult?', '500 de lei', '100 de lei', '50 de lei']]) })
      : sarcina(r, { scena: '💰', ...cunoaste(r, [['Unde ținem banii în siguranță?', '🏦 La bancă sau în pușculiță', '🌳 În copac', '🗑️ La gunoi'], ['Ce valorează mai mult?', '10 lei', '5 lei', '1 leu']]) }),
  ],
  farmacist: [
    (r, g) => {
      const h = nr(r, 1, 12);
      if (g < 2) return sarcina(r, { scena: '🕐', text: `Ceasul de pe raft arată ora ${h} fix. Unde stă limba mică?`, corect: `La ${h}`, gresite: [`La ${h % 12 + 1}`, `La ${(h + 5) % 12 + 1}`] });
      const p = alege([4, 6, 8, 12], r);
      const s = nr(r, 6, 10);
      return sarcina(r, { scena: '💊', text: `Siropul se ia la ora ${s} dimineața și din nou peste ${p} ore. La ce oră e a doua doză?`, corect: `La ora ${s + p}`, gresite: [`La ora ${s + p + 1}`, `La ora ${s + p - 2}`] });
    },
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 8);
        return sarcina(r, { scena: emoji('🧴', n), text: 'Câte sticluțe pui pe raft?', corect: n, gresite: aproape(r, n) });
      }
      const pe = g === 1 ? 2 : nr(r, 2, 5);
      const zile = g === 1 ? nr(r, 2, 5) : nr(r, 3, 7);
      return sarcina(r, { scena: '📋', text: `Rețeta spune: ${cate(pe, 'pastilă', 'pastile')} pe zi, ${zile} zile. Câte pastile pui în cutie?`, corect: pe * zile, gresite: aproape(r, pe * zile) });
    },
    (r) => sarcina(r, { scena: '⚠️', ...cunoaste(r, [
      ['Cine îți dă medicamentele?', '👩‍⚕️ Doctorul sau părinții', '🧒 Iau singur din dulap', '🐶 Cățelul'],
      ['Ai găsit niște pastile colorate. Ce faci?', '🙋 Le dau unui adult', '🍬 Le mănânc, par bomboane', '🎒 Le pun în ghiozdan'],
      ['Ce te ajută când răcești?', '🍵 Ceaiul cald și odihna', '🍦 Înghețata', '🏃 Alergatul în ploaie'],
    ]) }),
    (r, g) => {
      if (g < 2) {
        const d = nr(r, 7, 9);
        const acum = nr(r, d - 3, d - 1);
        return sarcina(r, { scena: '⏰', text: `Farmacia se deschide la ora ${d}. Acum e ora ${acum}. Câte ore mai așteaptă clienții?`, corect: d - acum, gresite: aproape(r, d - acum) });
      }
      const d = nr(r, 7, 9);
      const i = nr(r, 18, 22);
      return sarcina(r, { scena: '⏰', text: `Farmacia se deschide la ora ${d} și se închide la ora ${i}. Câte ore stă deschisă?`, corect: i - d, gresite: aproape(r, i - d) });
    },
  ],
  brutar: [
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🥖', n), text: 'Câte pâini au ieșit din cuptor?', corect: n, gresite: aproape(r, n) });
      }
      const m = MAXIM[g];
      const a = nr(r, 1, Math.floor(m * 0.5));
      const b = nr(r, 1, m - a);
      return sarcina(r, { scena: '🥐', text: `Ai copt ${cate(a, 'chiflă', 'chifle')} dimineața și ${cate(b, 'chiflă', 'chifle')} la prânz. Câte chifle ai copt?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 2) {
        const a = nr(r, 3, g === 0 ? 9 : 18);
        const b = nr(r, 1, a - 1);
        return sarcina(r, { scena: '🧺', text: `În coș sunt ${cate(a, 'pâine', 'pâini')}. Duci ${b} la magazin. Câte rămân?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      const pe = nr(r, 2, g === 2 ? 5 : 9);
      const tavi = nr(r, 2, g === 2 ? 5 : 9);
      return sarcina(r, { scena: '🍞', text: `Pui câte ${pe} pâini pe o tavă. Ai ${tavi} tăvi. Câte pâini coci?`, corect: pe * tavi, gresite: aproape(r, pe * tavi) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '⚖️', ...cunoaste(r, [['Câte grame are un kilogram de făină?', '1000 de grame', '100 de grame', '10 grame'], ['Un litru de lapte are câți mililitri?', '1000 de mililitri', '100 de mililitri', '10 mililitri']]) })
      : sarcina(r, { scena: '🌾', ...cunoaste(r, [['Din ce se face făina pentru pâine?', '🌾 Din grâu', '🍎 Din mere', '🪨 Din pietre'], ['Unde coace brutarul pâinea?', '🔥 În cuptor', '🧊 În frigider', '🛁 În cadă']]) }),
    (r) => sarcina(r, { scena: '🧼', ...cunoaste(r, [
      ['Ce face brutarul înainte să frământe aluatul?', '🧼 Se spală pe mâini', '⚽ Se joacă cu mingea', '😴 Doarme'],
      ['De ce poartă brutarul bonetă?', '👨‍🍳 Ca să nu cadă fire de păr în aluat', '☀️ Ca să nu-l bată soarele', '🎉 E o petrecere'],
    ]) }),
  ],
  ghid: [
    (r) => sarcina(r, { scena: '🦖', ...cunoaste(r, [
      ['Vizitatorii întreabă: au trăit oamenii pe vremea dinozaurilor?', 'Nu, dinozaurii au trăit cu mult înainte', 'Da, se jucau împreună', 'Da, oamenii îi țineau în curte'],
      ['Ce găsesc arheologii când sapă?', '🏺 Lucruri vechi, de demult', '📱 Telefoane noi', '🍕 Pizza'],
      ['Cum ne purtăm în muzeu?', '👀 Privim cu grijă, fără să atingem exponatele', '🏃 Alergăm printre vitrine', '✏️ Desenăm pe exponate'],
    ]) }),
    (r, g) => {
      if (g === 0) {
        const n = nr(r, 2, 9);
        return sarcina(r, { scena: emoji('🧒', n), text: 'Câți copii sunt în grupul tău de vizitatori?', corect: n, gresite: aproape(r, n) });
      }
      const m = MAXIM[g];
      const a = nr(r, 2, Math.floor(m * 0.5));
      const b = nr(r, 1, m - a);
      return sarcina(r, { scena: '🎟️', text: `Dimineața au venit ${a} vizitatori, iar după-amiază ${b}. Câți vizitatori au fost azi?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '🏛️', ...cunoaste(r, [['Din ce popoare se trag românii?', 'Din daci și romani', 'Din vikingi', 'Din egipteni'], ['Ce arată o hartă veche din muzeu?', '🗺️ Cum arătau țările demult', '🎮 Un joc video', '🍳 O rețetă']]) })
      : sarcina(r, { scena: '🪐', ...cunoaste(r, [['Care planetă e casa noastră?', '🌍 Pământul', '🔴 Marte', '🪐 Saturn'], ['Ce animal mare are trompă?', '🐘 Elefantul', '🦒 Girafa', '🐢 Broasca țestoasă']]) }),
    (r) => sarcina(r, { scena: '🖼️', ...cunoaste(r, [
      ['Ce face un ghid de muzeu?', '🗣️ Le povestește vizitatorilor despre exponate', '🚒 Stinge incendii', '✂️ Tunde oameni'],
      ['De ce păstrăm lucrurile vechi în muzeu?', '📜 Ca să aflăm cum se trăia demult', '🗑️ Ca să le aruncăm mai târziu', '💰 Ca să le vindem'],
    ]) }),
  ],
};

// ---------------------------------------------------------------- etapa 2: meseriile din cartiere
/** Pregătitoare: numără obiectele din imagine. */
const numara = (r, e, text) => {
  const n = nr(r, 2, 9);
  return sarcina(r, { scena: emoji(e, n), text, corect: n, gresite: aproape(r, n) });
};
/** Două numere care adunate rămân în programa clasei. */
const doua = (r, g) => {
  const m = MAXIM[g];
  const a = nr(r, 1, Math.max(1, Math.floor(m * 0.5)));
  const b = nr(r, 1, Math.max(1, m - a));
  return [a, b];
};
const scadere = (r, g) => {
  const m = MAXIM[g];
  const a = nr(r, 3, m);
  const b = nr(r, 1, a - 1);
  return [a, b];
};
/** Înmulțire potrivită (de la clasa a II-a: tabla până la 5, apoi până la 10). */
const ori = (r, g) => [nr(r, 2, g === 2 ? 5 : 9), nr(r, 2, g === 2 ? 5 : 9)];

Object.assign(SARCINI_NOI, {
  gradinar: [
    (r, g) => {
      if (g === 0) return numara(r, '🌷', 'Câte lalele ai plantat în grădină?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🌷🌹', text: `Ai plantat ${cate(a, 'lalea', 'lalele')} și ${cate(b, 'trandafir', 'trandafiri', false)}. Câte flori ai plantat?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r) => sarcina(r, { scena: '🌱', ...cunoaste(r, [
      ['De ce are nevoie o plantă ca să crească?', '💧☀️ De apă, lumină și aer', '🍫 De ciocolată', '🌑 De întuneric tot timpul'],
      ['Ce parte a plantei stă în pământ?', 'Rădăcina', 'Floarea', 'Fructul'],
      ['Cu ce uzi florile din grădină?', '🚿 Cu stropitoarea', '🔨 Cu ciocanul', '🧹 Cu mătura'],
      ['Ce floare apare prima, la sfârșitul iernii?', 'Ghiocelul', 'Floarea-soarelui', 'Crizantema'],
    ]) }),
    (r, g) => {
      if (g < 2) {
        const [a, b] = scadere(r, g);
        return sarcina(r, { scena: '💐', text: `Ai ${cate(a, 'floare', 'flori')} în seră. Dai ${b} pentru un buchet. Câte flori rămân?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      const [x, y] = ori(r, g);
      return sarcina(r, { scena: '🌻', text: `Plantezi ${x}${de(x)} rânduri cu câte ${y}${de(y)} flori-soarelui. Câte flori plantezi?`, corect: x * y, gresite: aproape(r, x * y) });
    },
    (r, g) => g >= 3
      ? sarcina(r, { scena: '🐝', ...cunoaste(r, [['Ce face planta cu lumina soarelui?', 'Își face hrana în frunze', 'Doarme', 'Se topește'], ['Cum ajută albinele florile?', 'Duc polenul de la o floare la alta', 'Le udă', 'Le taie frunzele']]) })
      : sarcina(r, { scena: '🍂', ...cunoaste(r, [['În ce anotimp cad frunzele din copaci?', '🍂 Toamna', '🌸 Primăvara', '☀️ Vara'], ['Din ce crește o plantă nouă?', '🌰 Dintr-o sămânță', '🪨 Dintr-o piatră', '🧦 Dintr-o șosetă']]) }),
  ],
  zoo: [
    (r) => sarcina(r, { scena: '🍽️', ...cunoaste(r, [
      ['Ce mănâncă ursul panda?', '🎋 Bambus', '🍖 Carne', '🍕 Pizza'],
      ['Ce mănâncă pinguinul?', '🐟 Pește', '🥕 Morcovi', '🍞 Pâine'],
      ['Ce mănâncă girafa?', '🌿 Frunze din copacii înalți', '🐟 Pește', '🍬 Bomboane'],
      ['Ce mănâncă leul?', '🍖 Carne', '🌿 Iarbă', '🍌 Banane'],
    ]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🐒', 'Câte maimuțe sunt în cușcă?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🦩', text: `Pe lac sunt ${a}${de(a)} flamingi. Mai vin ${b}. Câți flamingi sunt acum?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 2) return sarcina(r, { scena: '🦒', ...cunoaste(r, [['Câte picioare are o girafă?', '4', '2', '6'], ['Câte picioare are un struț?', '2', '4', '6'], ['Câte picioare are un păianjen?', '8', '6', '4']]) });
      const [x, y] = ori(r, g);
      return sarcina(r, { scena: '🐘', text: `Un elefant mănâncă ${x}${de(x)} baloți de fân pe zi. Câți baloți mănâncă în ${y}${de(y)} zile?`, corect: x * y, gresite: aproape(r, x * y) });
    },
    (r) => sarcina(r, { scena: '🌍', ...cunoaste(r, [
      ['Unde trăiește ursul polar?', '❄️ Pe gheața din nord', '🏜️ În deșert', '🌴 În junglă'],
      ['Care animal este cel mai înalt?', '🦒 Girafa', '🐘 Elefantul', '🐎 Calul'],
      ['Cum ne purtăm la grădina zoologică?', '🙂 Nu hrănim animalele și nu batem în geam', '📣 Strigăm la animale', '🪨 Aruncăm cu pietre'],
      ['Ce animal are o cocoașă (sau două) și trăiește în deșert?', '🐪 Cămila', '🐧 Pinguinul', '🐬 Delfinul'],
    ]) }),
  ],
  salvamar: [
    (r) => sarcina(r, { scena: '🛟', ...cunoaste(r, [
      ['Când intri în apă la lac sau la mare?', '🧑‍🧒 Doar cu un adult lângă tine', '🌙 Singur, noaptea', '🏃 Singur, oricând'],
      ['Ce înseamnă steagul roșu pe plajă?', '🚩 E periculos, nu intrăm în apă', '🎉 E o petrecere', '🍦 Se vinde înghețată'],
      ['Ce porți când mergi cu barca?', '🦺 Vesta de salvare', '🧣 Fularul', '🎒 Ghiozdanul'],
    ]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🏊', 'Câți copii înoată lângă mal?');
      const [a, b] = scadere(r, g);
      return sarcina(r, { scena: '🏖️', text: `În apă sunt ${a}${de(a)} copii. Ies ${b} ca să se odihnească. Câți copii mai sunt în apă?`, corect: a - b, gresite: aproape(r, a - b) });
    },
    (r, g) => {
      if (g < 2) return numara(r, '🛟', 'Câți colaci de salvare sunt pe mal?');
      const d = nr(r, 7, 10);
      const o = nr(r, 16, 19);
      return sarcina(r, { scena: '⏰', text: `Salvamarul păzește plaja de la ora ${d} la ora ${o}. Câte ore stă de pază?`, corect: o - d, gresite: aproape(r, o - d) });
    },
    (r) => sarcina(r, { scena: '☀️', ...cunoaste(r, [
      ['Vezi pe cineva care nu mai poate înota. Ce faci?', '📣 Strig după salvamar sau după un adult', '🏊 Sar singur după el', '🙈 Plec acasă'],
      ['De ce ne dăm cu cremă de soare?', '🧴 Ca să nu ne ardă soarele pielea', '🍰 E gustoasă', '🧊 Ca să ne fie frig'],
      ['Unde e bine să înotăm?', '🛟 Doar unde e salvamar', '🌊 Departe, unde sunt valuri mari', '🚤 Printre bărci'],
    ]) }),
  ],
  marinar: [
    (r, g) => g >= 2
      ? sarcina(r, { scena: '🚢', ...cunoaste(r, [['Cum se numește partea din față a vaporului?', 'Prova', 'Pupa', 'Catargul'], ['Ce arată busola?', '🧭 Unde este nordul', '⏰ Cât e ceasul', '🌡️ Cât de cald e']]) })
      : sarcina(r, { scena: '⚓', ...cunoaste(r, [['Ce aruncă marinarul în apă ca să nu plece vaporul?', '⚓ Ancora', '🎈 Un balon', '🧦 O șosetă'], ['Unde plutesc vapoarele?', '🌊 Pe apă', '☁️ Pe nori', '🛣️ Pe autostradă']]) }),
    (r, g) => {
      if (g === 0) return numara(r, '📦', 'Câte containere sunt pe vapor?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🚢📦', text: `Vaporul are ${a}${de(a)} containere roșii și ${b}${de(b)} albastre. Câte containere are în total?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 3) return sarcina(r, { scena: '🧭', ...cunoaste(r, [['Câte puncte cardinale sunt?', '4', '2', '6'], ['Pe ce parte răsare soarele?', 'La est', 'La vest', 'La sud']]) });
      const p = nr(r, 6, 10);
      const h = nr(r, 2, 8);
      return sarcina(r, { scena: '⛴️', text: `Vaporul pleacă din port la ora ${p} și merge ${h} ore. La ce oră ajunge?`, corect: `La ora ${p + h}`, gresite: [`La ora ${p + h + 1}`, `La ora ${p + h - 1}`] });
    },
    (r) => sarcina(r, { scena: '🌊', ...cunoaste(r, [
      ['La ce mare are România ieșire?', 'La Marea Neagră', 'La Marea Roșie', 'La Marea Albă'],
      ['Care este cel mai mare port al României, la Marea Neagră?', 'Constanța', 'Brașov', 'Cluj-Napoca'],
      ['Ce face farul noaptea?', '💡 Luminează ca vapoarele să vadă țărmul', '🎵 Cântă', '🍳 Gătește'],
    ]) }),
  ],
  meteorolog: [
    (r) => sarcina(r, { scena: '🌦️', ...cunoaste(r, [
      ['Ce arată termometrul?', '🌡️ Cât de cald sau de frig este', '⏰ Cât e ceasul', '🧭 Unde e nordul'],
      ['Din ce sunt făcuți norii?', '💧 Din picături foarte mici de apă', '🍬 Din vată de zahăr', '🪨 Din pietre'],
      ['Ce apare uneori pe cer când plouă și iese soarele?', '🌈 Curcubeul', '🌙 Luna plină', '⭐ O stea'],
    ]) }),
    (r, g) => {
      if (g === 0) return numara(r, '☀️', 'Câte zile cu soare au fost?');
      const p = nr(r, 1, 6);
      return sarcina(r, { scena: '📅', text: `Într-o săptămână a plouat ${cate(p, 'zi', 'zile')}. În celelalte zile a fost soare. Câte zile cu soare au fost?`, corect: 7 - p, gresite: aproape(r, 7 - p) });
    },
    (r, g) => {
      if (g < 2) return sarcina(r, { scena: '❄️', ...cunoaste(r, [['În ce anotimp cade zăpada?', '❄️ Iarna', '☀️ Vara', '🍂 Toamna'], ['Ce iei când plouă?', '☂️ Umbrela', '🕶️ Ochelarii de soare', '🩴 Șlapii']]) });
      const a = nr(r, 2, 15);
      const b = nr(r, 2, 12);
      return sarcina(r, { scena: '🌡️', text: `Dimineața erau ${a}${de(a)} grade. Până la prânz s-a încălzit cu ${b}${de(b)} grade. Câte grade erau la prânz?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => g >= 2
      ? sarcina(r, { scena: '🧊', ...cunoaste(r, [['Cum se numește apa care cade din nori ca niște bobițe de gheață?', 'Grindina', 'Roua', 'Ceața'], ['Ce lună vine după martie?', 'Aprilie', 'Februarie', 'Iunie']]) })
      : sarcina(r, { scena: '🗓️', ...cunoaste(r, [['Câte anotimpuri are un an?', '4', '2', '12'], ['Ce anotimp vine după iarnă?', '🌸 Primăvara', '☀️ Vara', '🍂 Toamna']]) }),
  ],
  reciclare: [
    (r) => sarcina(r, { scena: '♻️', ...cunoaste(r, [
      ['În ce coș pui sticla goală de apă, din plastic?', '🟡 Galben (plastic și metal)', '🔵 Albastru (hârtie)', '🟢 Verde (sticlă)'],
      ['Unde pui ziarele vechi și cutiile de carton?', '🔵 Albastru (hârtie și carton)', '🟡 Galben (plastic și metal)', '🟢 Verde (sticlă)'],
      ['Unde pui borcanul gol de sticlă?', '🟢 Verde (sticlă)', '🔵 Albastru (hârtie)', '🟡 Galben (plastic și metal)'],
      ['Unde pui doza goală de suc?', '🟡 Galben (plastic și metal)', '🟢 Verde (sticlă)', '🔵 Albastru (hârtie)'],
    ]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🥫', 'Câte doze ai strâns?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🧴🥫', text: `Ai strâns ${cate(a, 'sticlă', 'sticle')} de plastic și ${cate(b, 'doză', 'doze')}. Câte bucăți ai strâns?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r) => sarcina(r, { scena: '🌍', ...cunoaste(r, [
      ['De ce reciclăm?', '🌍 Ca să ocrotim natura și să refolosim materialele', '🗑️ Ca să umplem gropile de gunoi', '😴 Ca să ne plictisim'],
      ['Ce faci cât te speli pe dinți?', '🚰 Închid robinetul', '🌊 Las apa să curgă', '🛁 Umplu cada'],
      ['Ce faci când ieși ultimul dintr-o cameră?', '💡 Sting lumina', '📺 Pornesc televizorul', '🪟 Deschid geamul iarna'],
    ]) }),
    (r, g) => {
      if (g < 2) {
        const [a, b] = scadere(r, g);
        return sarcina(r, { scena: '🛍️', text: `În sac erau ${a}${de(a)} sticle. Ai pus ${b} în container. Câte au mai rămas în sac?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      const [x, y] = ori(r, g);
      return sarcina(r, { scena: '🛍️', text: `Ai ${x}${de(x)} saci cu câte ${y}${de(y)} doze în fiecare. Câte doze duci la reciclare?`, corect: x * y, gresite: aproape(r, x * y) });
    },
  ],
  morar: [
    (r) => sarcina(r, { scena: '🌾', ...cunoaste(r, [
      ['Ce face morarul la moară?', '🌾 Macină grâul și face făină', '🧵 Coase haine', '🐟 Prinde pești'],
      ['Ce se face din făină?', '🍞 Pâine, cozonac și clătite', '🧱 Cărămizi', '🧦 Șosete'],
      ['Ce învârtea pietrele morilor de demult?', '💧 Apa râului sau vântul', '⚡ Telefonul', '🐌 Melcii'],
    ]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🌾', 'Câți snopi de grâu au adus fermierii?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🛍️', text: `Dimineața ai măcinat ${a}${de(a)} saci de grâu, iar după-amiază ${b}. Câți saci ai măcinat?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 2) {
        const [a, b] = scadere(r, g);
        return sarcina(r, { scena: '🛍️', text: `În moară sunt ${a}${de(a)} saci de făină. Vin oamenii din sat și iau ${b}. Câți saci rămân?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      if (g >= 3 && r() < 0.5) return sarcina(r, { scena: '⚖️', text: 'Câte grame are un kilogram?', corect: '1000 de grame', gresite: ['100 de grame', '10 grame'] });
      const [x, y] = ori(r, g);
      return sarcina(r, { scena: '⚖️', text: `Un sac are ${x}${de(x)} kilograme de făină. Câte kilograme au ${y}${de(y)} saci?`, corect: x * y, gresite: aproape(r, x * y) });
    },
    (r) => sarcina(r, { scena: '🌽', ...cunoaste(r, [
      ['Din ce se face mămăliga?', '🌽 Din mălai (porumb măcinat)', '🍎 Din mere', '🥛 Din lapte'],
      ['Ce cereală crește în spice aurii și din ea se face pâinea?', '🌾 Grâul', '🥕 Morcovul', '🍇 Strugurele'],
    ]) }),
  ],
  cioban: [
    (r, g) => {
      if (g === 0) return numara(r, '🐑', 'Câte oi sunt la stână?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🐑🐑', text: `Ciobanul are ${cate(a, 'oaie', 'oi')} albe și ${cate(b, 'oaie', 'oi')} negre. Câte oi are?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r) => sarcina(r, { scena: '🧀', ...cunoaste(r, [
      ['Ce ne dau oile?', '🧶 Lână, lapte și brânză', '🥚 Ouă', '🍯 Miere'],
      ['Cine îl ajută pe cioban să păzească oile?', '🐕 Câinele ciobănesc', '🐈 Pisica', '🐓 Cocoșul'],
      ['Unde duce ciobanul oile vara?', '⛰️ Sus, pe pășunile de la munte', '🏙️ În oraș', '🏖️ La mare'],
    ]) }),
    (r, g) => {
      if (g < 2) {
        const [a, b] = scadere(r, g);
        return sarcina(r, { scena: '⛰️', text: `Pe deal păsc ${a}${de(a)} oi. Coboară ${b} la apă. Câte oi au rămas pe deal?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      const n = nr(r, 2, g === 2 ? 5 : 9);
      return sarcina(r, { scena: '🐑', text: `Câte picioare au ${n}${de(n)} oi?`, corect: 4 * n, gresite: aproape(r, 4 * n) });
    },
    (r, g) => sarcina(r, { scena: '🎶', ...cunoaste(r, g >= 2
      ? [['Cum se numește locul de la munte unde ciobanii fac brânza?', 'Stâna', 'Gara', 'Biblioteca'], ['Ce instrument din lemn cântă ciobanul?', 'Fluierul', 'Pianul', 'Tobele mari']]
      : [['Cum se numește puiul oii?', 'Mielul', 'Iedul', 'Vițelul'], ['Ce sunet face oaia?', 'Behehe', 'Mu', 'Ham-ham']]) }),
  ],
  olar: [
    (r, g) => sarcina(r, { scena: '🏺', ...cunoaste(r, g >= 3
      ? [['În ce localitate din România se face vestita ceramică cu cocoși și spirale?', 'Horezu', 'Constanța', 'Sinaia'], ['De ce pune olarul vasele în cuptor?', '🔥 Ca să se întărească', '❄️ Ca să se răcească', '💧 Ca să se ude']]
      : [['Din ce face olarul oalele?', '🟤 Din lut (argilă)', '🧈 Din unt', '🧊 Din gheață'], ['Pe ce învârte olarul lutul ca să-i dea formă?', '🌀 Pe roata olarului', '🚲 Pe bicicletă', '📺 Pe televizor']]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🏺', 'Câte ulcele a făcut olarul?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🍽️', text: `Olarul a făcut ${cate(a, 'farfurie', 'farfurii')} și ${cate(b, 'cană', 'căni')}. Câte vase a făcut?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 2) return sarcina(r, { scena: '⭕', ...cunoaste(r, [['Ce formă are gura unei oale, văzută de sus?', '⚪ Cerc', '🔺 Triunghi', '⬛ Pătrat'], ['Ce formă are o cărămidă?', 'Seamănă cu o cutie (paralelipiped)', 'E rotundă ca o minge', 'E ca un triunghi']]) });
      const [x, y] = ori(r, g);
      return sarcina(r, { scena: '🗄️', text: `Pui câte ${x}${de(x)} oale pe fiecare raft. Ai ${y}${de(y)} rafturi pline. Câte oale sunt?`, corect: x * y, gresite: aproape(r, x * y) });
    },
    (r, g) => {
      const [a, b] = scadere(r, Math.max(g, 0));
      return sarcina(r, { scena: '🧺', text: `Olarul duce ${a}${de(a)} vase la târg și vinde ${b}. Câte vase îi rămân?`, corect: a - b, gresite: aproape(r, a - b) });
    },
  ],
  apicultor: [
    (r, g) => sarcina(r, { scena: '🐝', ...cunoaste(r, g >= 2
      ? [['Cum se numește albina care depune ouăle în stup?', 'Matca (regina)', 'Trântorul', 'Lucrătoarea'], ['Câte picioare are o albină?', '6', '4', '8']]
      : [['Unde trăiesc albinele crescute de apicultor?', '🏠 În stup', '🌊 În lac', '🕳️ În pământ'], ['Ce fac albinele?', '🍯 Miere și ceară', '🥛 Lapte', '🧶 Lână']]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🍯', 'Câte borcane cu miere sunt pe masă?');
      const [a, b] = doua(r, g);
      return sarcina(r, { scena: '🍯', text: `Ai umplut ${a}${de(a)} borcane cu miere de salcâm și ${b} cu miere de tei. Câte borcane ai umplut?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r, g) => {
      if (g < 2) {
        const [a, b] = scadere(r, g);
        return sarcina(r, { scena: '🧺', text: `Ai ${a}${de(a)} borcane cu miere. Vinzi ${b} la târg. Câte borcane îți rămân?`, corect: a - b, gresite: aproape(r, a - b) });
      }
      const [x, y] = ori(r, g);
      return sarcina(r, { scena: '🐝', text: `Stupina are ${x}${de(x)} rânduri cu câte ${y}${de(y)} stupi. Câți stupi sunt?`, corect: x * y, gresite: aproape(r, x * y) });
    },
    (r, g) => sarcina(r, { scena: '🌸', ...cunoaste(r, g >= 2
      ? [['De ce sunt importante albinele pentru plante?', 'Duc polenul de la o floare la alta, ca să apară fructele', 'Mănâncă frunzele', 'Udă florile'], ['Din ce fac albinele mierea?', '🌸 Din nectarul florilor', '🍬 Din bomboane', '🍂 Din frunze uscate']]
      : [['O albină zboară lângă tine. Ce faci?', '🧘 Stau liniștit și nu dau din mâini', '👋 O lovesc', '🏃 Fug și țip'], ['De unde strâng albinele nectarul?', '🌸 Din flori', '🪨 Din pietre', '🚗 Din mașini']]) }),
  ],
  fierar: [
    (r) => sarcina(r, { scena: '🔥', ...cunoaste(r, [
      ['Ce face fierarul?', '🔨 Bate fierul înroșit în foc și îi dă formă', '🍰 Face prăjituri', '✂️ Tunde oaia'],
      ['Ce îi pune fierarul calului la copite?', '🧲 Potcoave', '👟 Adidași', '🧦 Șosete'],
      ['Pe ce bate fierarul fierul cu ciocanul?', 'Pe nicovală', 'Pe pernă', 'Pe zăpadă'],
      ['De ce poartă fierarul un șorț gros de piele?', 'Ca să se apere de scântei', 'Ca să fie elegant', 'Ca să-i fie frig'],
    ]) }),
    (r, g) => {
      if (g === 0) return numara(r, '🔩', 'Câte cuie a făcut fierarul?');
      const n = nr(r, 2, g === 1 ? 4 : g === 2 ? 5 : 9);
      return sarcina(r, { scena: '🐴', text: `Un cal are 4 copite. Câte potcoave trebuie pentru ${n}${de(n)} cai?`, corect: 4 * n, gresite: aproape(r, 4 * n) });
    },
    (r, g) => {
      const [a, b] = g === 0 ? [nr(r, 1, 5), nr(r, 1, 4)] : doua(r, g);
      return sarcina(r, { scena: '🔨', text: `Fierarul a făcut ${cate(a, 'cui', 'cuie', false)} dimineața și ${cate(b, 'cui', 'cuie', false)} seara. Câte cuie a făcut?`, corect: a + b, gresite: aproape(r, a + b) });
    },
    (r) => sarcina(r, { scena: '🧯', ...cunoaste(r, [
      ['Ce faci lângă focul din fierărie?', '🧍 Stau departe și ascult de adult', '✋ Ating fierul înroșit', '🏃 Alerg în jurul focului'],
      ['Din ce face fierarul o potcoavă?', '⚙️ Din fier', '🪵 Din lemn', '🧀 Din brânză'],
    ]) }),
  ],
});

module.exports = { SARCINI_NOI, amesteca, alege, nr };
