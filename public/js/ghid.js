// Ghidul de pornire: la prima intrare a fiecărui cont pe acest dispozitiv (și oricând, de la „❓ Ghid”).
// Pentru profesor e un tur prin ce contează la clasă: jocurile pe tablă (deschide unul), o lecție animată (chiar aici,
// într-o fereastră), planul zilei, cărțile, steluțele, temele și raportul. Merge cu același mecanism ca „👉 Arată-mi”:
// luminează butonul, iar omul îl poate apăsa. Pașii fără loc în contul cuiva (fără clasă, fără rol) se sar.
import { h } from './ui.js';
import { pornesteTur, turActiv } from './arata-mi.js';

const cheie = (userId) => `je:ghid:${userId}`;
export const ghidVazut = (userId) => localStorage.getItem(cheie(userId)) === '1';

/** Prima clasă din meniu (cea deschisă ultima dată), ca „/clasa/12”. */
const clasaDinMeniu = () => document.querySelector('.nav-clasa a.nav-link[href^="/clasa/"]')?.getAttribute('href')?.match(/^\/clasa\/\d+/)?.[0] || null;
const inMeniu = (sel) => !!document.querySelector(`.sidebar ${sel}`);

/** O lecție animată, chiar peste pagină: profesorul o încearcă și se întoarce în tur. */
export function vitrinaLectie(clasa, laInchidere) {
  const id = clasa?.split('/').pop();
  const inchide = () => {
    fundal.remove();
    removeEventListener('keydown', taste, true);
    laInchidere?.();
  };
  const taste = (e) => e.key === 'Escape' && (e.stopPropagation(), inchide());
  const fundal = h('div', { class: 'ghid-vitrina', role: 'dialog', 'aria-label': 'Lecție animată' },
    h('div', { class: 'ghid-vitrina-cutie' },
      h('div', { class: 'ghid-vitrina-bara' },
        h('b', {}, '🎬 Lecțiile animate ale clasei: alegeți una și apăsați ▶'),
        h('button', { class: 'btn btn-sm btn-primary', onclick: inchide }, '✕ Închide și continuă turul')),
      h('iframe', { src: `/lectie-animata.html?mod=predare${id ? `&clasa=${id}` : ''}`, title: 'Lecție animată', allow: 'autoplay; fullscreen' })));
  addEventListener('keydown', taste, true);
  (document.fullscreenElement || document.body).append(fundal);
  return { inchide };
}

function pasiGhid() {
  const clasa = clasaDinMeniu();
  const lectie = (tur) => vitrinaLectie(clasa, () => tur.mergi(1));
  const pasi = [
    {
      centru: true,
      titlu: '👋 Bun venit în sKOOLplay!',
      text: clasa
        ? 'În două minute vă arăt ce puteți face cu clasa: **lecții animate**, **jocuri pe tablă**, povești, steluțe și teme. Puteți apăsa chiar butoanele luminate sau „Mai departe”. Ghidul îl porniți oricând din nou de la **❓ Ghid**, sus.'
        : 'În două minute vă arăt unde sunt lucrurile importante. Ghidul îl porniți oricând din nou de la **❓ Ghid**, sus.',
    },
  ];
  if (clasa) {
    pasi.push(
      {
        adresa: clasa,
        nume: ['🏟️ Quiz Arena'],
        titlu: '🎮 Jocurile pe tablă',
        text: 'Pe pagina clasei sunt jocurile de echipă: **Quiz Arena**, **Escape Classroom**, **Edu Olympics**, **Țară, țară, vrem ostași!** și altele. Întrebările vin din lecțiile clasei. Apăsați **🏟️ Quiz Arena** ca să vedeți cum pornește un joc.',
      },
      {
        adresa: `${clasa}/joaca/quiz-arena`,
        nume: ['▶ Pornește jocul'],
        titlu: '▶ Un joc, în trei alegeri',
        text: 'Alegeți **nivelul**, **lecția predată azi** (sau un amestec din materii) și **echipele**: aplicația împarte singură clasa, iar dumneavoastră mutați un copil cu o atingere. Copiii răspund la tablă, primesc bănuți și XP, iar la final vedeți ce au greșit.',
        laApasare: (tur) => tur.mergi(1),
        indiciu: 'Jocul îl porniți după ghid. Acum apăsați „Mai departe →”.',
      },
      {
        adresa: clasa,
        selector: '.nav-clasa a[href^="/lectie-animata"]',
        titlu: '🎬 Lecțiile animate',
        text: 'Peste 1.100 de lecții animate, de la clasa pregătitoare la a IV-a, la toate materiile din programă, cu personaje și voce. Le proiectați pe tablă și mergeți în ritmul clasei; la final sunt exerciții. Apăsați **🎬 Lecții animate** ca să vedeți una chiar aici.',
        laApasare: lectie,
        butoane: (tur) => h('button', { class: 'btn btn-accent', onclick: () => lectie(tur) }, '▶ Vedeți o lecție acum'),
        indiciu: '',
      },
      {
        adresa: `${clasa}/azi`,
        nume: ['➕ Adaugă un pas'],
        titlu: '📋 Ce facem azi',
        text: 'Planul orei, pe tablă: copiii văd ce urmează. Puneți pașii zilei (o lecție animată, un joc, o poveste, o pauză de mișcare), iar un pas poate deschide direct lecția sau jocul.',
        apasa: false,
        indiciu: '',
      },
      {
        adresa: `${clasa}/povesti`,
        selector: '.carte-chenar',
        titlu: '📚 Cărți de citit',
        text: 'Cărți ilustrate, pe clase și pe niveluri (🟢 ușor, 🔵 normal, 🔴 greu), cu voce. Le citiți împreună pe tablă, apoi răspundeți la întrebări; răspunsurile corecte hrănesc mascota clasei.',
        apasa: false,
        indiciu: 'Atingeți o carte ca s-o deschideți, sau „Mai departe →”.',
      },
      {
        adresa: `${clasa}/stele`,
        nume: ['🌟 Steluță pentru toată clasa'],
        titlu: '⭐ Steluțele și mascota clasei',
        text: 'Alegeți motivul (ajută, ascultă, se străduiește…) și atingeți copilul. Steluțele se adună pentru toată clasa, spre ținta săptămânii, iar împreună cresc **🐣 mascota clasei**.',
        apasa: false,
        indiciu: '',
      },
      {
        selector: '.nav-clasa a[href$="/unelte"]',
        titlu: '🧰 Unelte pentru tablă',
        text: '**Roata cu nume** (alege un copil la întâmplare), **cronometrul**, **semaforul zgomotului** și **împărțirea în grupe**. Tot pe tablă: **✍️ Scriem literele** și **🎨 Atelierul de pictură**.',
      },
      {
        adresa: `${clasa}/teme`,
        nume: ['+ Temă nouă'],
        titlu: '📝 Teme pentru acasă',
        text: 'Alegeți lecția și primiți un link pentru părinți. Copiii rezolvă acasă, pe telefon sau calculator, fără cont, iar răspunsurile lor intră în raportul clasei.',
        apasa: false,
        indiciu: '',
      },
      {
        adresa: `${clasa}/raport`,
        selector: '.page-head h1',
        titlu: '📊 Ce le e greu',
        text: 'Din jocuri și teme, aplicația strânge răspunsurile: vedeți lecțiile și întrebările la care clasa greșește cel mai des, ca să știți ce reluați. Tot aici: biletul de ieșire, calificativele și exportul pe elev.',
        apasa: false,
        indiciu: '',
      },
    );
  }
  if (inMeniu('a[href$="/profesori"]')) pasi.push({ selector: '.sidebar a[href$="/profesori"]', titlu: '🎓 Profesorii școlii', text: 'Ca director, adăugați aici profesorii. Fiecare primește un email cu un link ca să-și aleagă parola.', apasa: false, indiciu: '' });
  if (!clasa && inMeniu('a[href$="/clase"]')) pasi.push({ selector: '.sidebar a[href$="/clase"]', titlu: '🏷️ Toate clasele', text: 'Clasele școlii, cu învățătorii și elevii lor. Deschideți o clasă ca să vedeți jocurile pe tablă, lecțiile animate, temele și rapoartele ei, ca profesorii.', apasa: false, indiciu: '' });
  if (inMeniu('a[href$="/raport-ir"]')) pasi.push({ selector: '.sidebar a[href$="/raport-ir"]', titlu: '📈 Raportul ÎR', text: 'Învățarea remedială la clasele CP–IV, pe toată școala: copiii în ÎR, grupele, planurile individualizate, orele ținute, prezența și progresul.', apasa: false, indiciu: '' });
  // grupurile din meniu: titlul se deschide în jos cu paginile lui (luminăm titlul, nu o pagină ascunsă în grup)
  if (inMeniu('[data-grup="birou"] .nav-grup-cap')) pasi.push({ selector: '.sidebar [data-grup="birou"] .nav-grup-cap', titlu: '🗂️ Biroul școlii', text: 'Apăsați titlul ca să se deschidă în jos: **🏠 Panoul biroului** (licența, cifrele școlii, personalul), **⏱️ Pontaj** și **🗄️ Documentele biroului**.', apasa: false, indiciu: '' });
  if (inMeniu('[data-grup="contabilitate"] .nav-grup-cap')) pasi.push({ selector: '.sidebar [data-grup="contabilitate"] .nav-grup-cap', titlu: '💼 Contabilitate', text: 'Tot ce ține de bani, într-un singur loc: plata cu ora, ALOP și CFP, bugetul și CAB, plățile (OPME), Forexebug, salariile (EduSAL) și rapoartele. Pe aceste pagini, aceleași module apar și ca file sus.', apasa: false, indiciu: '' });
  pasi.push(
    {
      selector: '.buton-cum-fac',
      titlu: '❔ Când nu știți cum se face ceva',
      text: 'Apăsați **❔ Cum fac?**: vedeți pașii pentru pagina pe care sunteți, iar **👉 Arată-mi** vă duce pe ecran, buton cu buton. Îl puteți întreba și pe Kooli, jos în dreapta. Tot sus: scrisul mai mare, „Ușor de citit” și „Contrast”, pentru tablă.',
      apasa: false,
      indiciu: '',
    },
    {
      centru: true,
      adresa: clasa,
      titlu: '🎉 Gata! Spor la ore!',
      text: clasa ? 'Începeți cu o lecție animată sau cu un joc. Jocurile merg pe tablă și dacă pică internetul.' : 'Pentru orice pas, aveți **📘 Manualul aplicației** în meniu, jos.',
      butoane: clasa
        ? (tur) => [
            h('button', { class: 'btn btn-accent', onclick: () => vitrinaLectie(clasa) }, '🎬 Deschide o lecție'),
            h('button', { class: 'btn btn-primary', onclick: () => tur.inchide() }, '🎮 La jocurile clasei'),
          ]
        : null,
    },
  );
  return pasi;
}

export function pornesteGhid(userId) {
  return pornesteTur(pasiGhid(), {
    antet: (i, n) => `🧭 Ghidul de pornire · ${i + 1} din ${n}`,
    eticheta: 'Ghidul de pornire',
    laInchidere: () => localStorage.setItem(cheie(userId), '1'),
  });
}

let asteaptaGhid = false;
/** La prima intrare: pornește singur după ce s-a încărcat meniul clasei. */
export function ghidLaPrimaIntrare(userId) {
  if (ghidVazut(userId) || turActiv()) return;
  // nu peste un joc pornit la tablă: ghidul apare la următoarea intrare, când nu se joacă
  // nici peste manual, o fereastră deschisă sau un clip: atunci așteaptă până se închid (cel mult câteva minute)
  const ocupat = () => location.pathname.startsWith('/manual') || document.querySelector('.modal-back, .ghid-vitrina, video, .play-stage');
  if (asteaptaGhid) return; // o singură așteptare, oricâte pagini se deschid între timp
  asteaptaGhid = true;
  let incercari = 0;
  const incearca = () => {
    if (ghidVazut(userId) || turActiv() || !document.querySelector('.sidebar')) return (asteaptaGhid = false);
    if (ocupat()) return ++incercari < 120 ? setTimeout(incearca, 3000) : (asteaptaGhid = false);
    asteaptaGhid = false;
    pornesteGhid(userId);
  };
  setTimeout(incearca, 1500);
}
