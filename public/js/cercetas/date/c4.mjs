// 🏕️ Cercetaș, clasa a IV-a: cerul nopții (Carul Mare, Steaua Polară, fazele Lunii), planul de tură și Salvamontul,
// harta de munte (curbe de nivel, scară, indicatoare), viperele și ursul, tabăra (focul și apa sunt treaba adultului).
export const TEME = [
  {
    tema: 'cerul',
    titlu: 'Cerul nopții',
    clip: 'stele',
    fise: [
      { titlu: 'Carul Mare', text: 'Carul Mare are șapte stele strălucitoare: patru fac „cutia” carului, trei fac „oiștea”. Se vede în aproape orice noapte senină.', scena: '@munte 👨 👧 carul-mare 🌙' },
      { titlu: 'Steaua Polară arată nordul', text: 'Prelungește de cam cinci ori distanța dintre cele două stele din spatele cutiei carului: ajungi la Steaua Polară. Sub ea e nordul.', scena: '@munte 🧒 carul-mare 🔭' },
      { titlu: 'Luna și Calea Lactee', text: 'Luna își schimbă înfățișarea (fazele) în aproape o lună: de la lună nouă la lună plină și înapoi. Calea Lactee se vede doar departe de luminile orașului.', scena: '@camp 👦 🌕 ⭐' },
    ],
    quiz: [
      { q: 'Câte stele strălucitoare are Carul Mare?', v: ['șapte', 'trei', 'douăzeci'], c: 0 },
      { q: 'Ce arată Steaua Polară?', v: ['nordul', 'sudul', 'ora exactă'], c: 0 },
      { q: 'În cât timp trece Luna prin toate fazele?', v: ['în aproape o lună', 'într-o oră', 'într-un an'], c: 0 },
      { q: 'Unde se vede bine Calea Lactee?', v: ['departe de luminile orașului', 'în centrul orașului', 'ziua, la prânz'], c: 0 },
    ],
  },
  {
    tema: 'siguranta',
    titlu: 'Planul de tură și Salvamontul',
    clip: 'plan-tura',
    fise: [
      { titlu: 'Cineva știe unde suntem', text: 'Înainte de drumeție, adulții spun cuiva care rămâne acasă pe ce traseu mergem și când ne întoarcem.', scena: '@casa 👩 👦 🗺️' },
      { titlu: 'Vremea și ora de întoarcere', text: 'Ne uităm la prognoza vremii și stabilim ora de întoarcere. Dacă se face târziu sau se strică vremea, ne întoarcem: muntele rămâne acolo și data viitoare.', scena: '@munte 👨 👧 ⛅' },
      { titlu: 'Salvamontul', text: 'Salvamontiștii sunt salvatorii de pe munte. Îi chemi sunând la 112. Spui unde ești: traseul, ultimul marcaj văzut, ce vezi în jur.', scena: '@munte 🧑 ⛑️ 📱' },
    ],
    quiz: [
      { q: 'Ce fac adulții înainte de drumeție?', v: ['spun cuiva traseul și ora de întoarcere', 'nu spun nimănui', 'pleacă fără hartă'], c: 0 },
      { q: 'Se strică vremea pe traseu. Ce faceți?', v: ['ne întoarcem', 'grăbim pasul spre vârf', 'ne despărțim'], c: 0 },
      { q: 'Cum chemi Salvamontul?', v: ['sunând la 112', 'strigând o dată', 'trimițând o poză unui prieten'], c: 0 },
      { q: 'Ce spui ca salvatorii să te găsească?', v: ['traseul, ultimul marcaj văzut, ce vezi în jur', 'culoarea preferată', 'ce ai mâncat'], c: 0 },
    ],
  },
  {
    tema: 'orientare',
    titlu: 'Harta de munte și indicatoarele',
    clip: 'marcaje',
    fise: [
      { titlu: 'Curbele de nivel', text: 'Pe harta de munte, liniile subțiri maronii unesc locurile de aceeași înălțime. Linii foarte apropiate înseamnă pantă abruptă; linii depărtate, teren lin.', scena: '@munte 👧 🗺️ 🏔️' },
      { titlu: 'Scara hărții', text: 'Scara spune cât de mult s-a micșorat locul. La scara 1:50.000, un centimetru pe hartă înseamnă 500 de metri în realitate.', scena: '@casa 👦 🗺️ 📏' },
      { titlu: 'Indicatorul de traseu', text: 'La plecare și la răscruci, indicatorul arată semnul traseului, locul unde ajungi și cât durează drumul, în ore, la pas liniștit.', scena: '@munte 👨 🧒 indicator' },
    ],
    quiz: [
      { q: 'Curbe de nivel foarte apropiate înseamnă…', v: ['pantă abruptă', 'teren lin', 'un lac'], c: 0 },
      { q: 'La scara 1:50.000, cât înseamnă 1 cm pe hartă?', v: ['500 de metri', '5 metri', '50 de kilometri'], c: 0 },
      { q: 'Ce arată indicatorul de traseu?', v: ['semnul, destinația și durata', 'doar numele pădurii', 'prognoza vremii'], c: 0 },
      { q: 'Cum se măsoară durata pe indicatoare?', v: ['în ore de mers liniștit', 'în kilometri pe secundă', 'în pași de alergare'], c: 0 },
    ],
  },
  {
    tema: 'animale',
    titlu: 'Viperele și ursul',
    clip: 'urs',
    fise: [
      { titlu: 'Viperele', text: 'Viperele sunt singurii șerpi veninoși din România. Stau pe pietre, la soare. Port bocanci, mă uit unde pun mâna și piciorul și nu întorc pietrele cu mâna.', scena: '@munte 👦 🐍 🪨' },
      { titlu: 'Dacă vezi un șarpe', text: 'Te oprești și te dai înapoi încet. Șarpele nu te urmărește. Dacă cineva e mușcat, stă liniștit, nemișcat, iar un adult sună imediat la 112.', scena: '@camp 👧 🐍 📱' },
      { titlu: 'Întâlnirea cu ursul', text: 'Nu fugi, nu urci în copac și nu te apropii. Grupul stă strâns, adulții vorbesc calm și vă retrageți încet, cu fața spre urs. Mâncarea și gunoiul nu rămân niciodată afară.', scena: '@munte 👨 🧒 👦 departe:🐻' },
    ],
    quiz: [
      { q: 'Care sunt singurii șerpi veninoși din România?', v: ['viperele', 'șerpii de casă', 'șerpii de apă'], c: 0 },
      { q: 'Cineva a fost mușcat de un șarpe. Ce se face?', v: ['stă liniștit, iar un adult sună la 112', 'aleargă la vale', 'nu spune nimănui'], c: 0 },
      { q: 'Întâlnești un urs. Ce faci?', v: ['nu fug și mă retrag încet cu grupul', 'fug cât pot de repede', 'mă apropii să fac o poză'], c: 0 },
      { q: 'Unde stau viperele la soare?', v: ['pe pietre', 'în vârful brazilor', 'în apă adâncă'], c: 0 },
    ],
  },
  {
    tema: 'tabara',
    titlu: 'Tabăra cercetașilor, cu un adult',
    clip: 'tabara',
    fise: [
      { titlu: 'Locul taberei', text: 'Adultul alege un loc drept, puțin mai sus, departe de albia pârâului (după ploaie apa crește repede) și nu sub crengi uscate. Tu ajuți la întinderea cortului.', scena: '@munte 👨 👦 ⛺' },
      { titlu: 'Focul: regulile adultului', text: 'Focul îl face doar un adult, doar unde este voie. Vara, pe secetă, în pădure nu se face foc deloc. Lângă focul făcut de adult stă mereu o găleată cu apă.', scena: '@padure 👩 🧒 🔥 🪣' },
      { titlu: 'Apa în tabără', text: 'În tabără bem apă adusă. Apa din izvor sau din pârâu se bea doar după ce un adult o fierbe sau o filtrează.', scena: '@lac 👨 👧 bidon' },
    ],
    quiz: [
      { q: 'De ce nu se pune cortul lângă pârâu?', v: ['apa poate crește repede după ploaie', 'e prea multă umbră', 'se aude apa'], c: 0 },
      { q: 'Vara, pe secetă, în pădure…', v: ['nu se face foc deloc', 'e voie oriunde', 'e voie, dacă bate vântul'], c: 0 },
      { q: 'Ce stă mereu lângă focul făcut de adult?', v: ['o găleată cu apă', 'o grămadă de frunze uscate', 'o sticlă goală'], c: 0 },
      { q: 'Când se bea apa din pârâu, în tabără?', v: ['doar după ce un adult o fierbe sau o filtrează', 'oricând, e curată', 'doar dacă e rece'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Seara stelelor',
  text: 'Într-o seară senină, departe de luminile puternice, căutați împreună Carul Mare și Steaua Polară.',
  pasi: ['Luați o pătură, haine groase și o lanternă (cu lumină roșie, dacă aveți: ochii se obișnuiesc mai ușor cu întunericul).', 'Găsiți Carul Mare, apoi „săriți” de cinci ori spre Steaua Polară.', 'Stați cu fața spre Steaua Polară: în fața voastră e nordul, în spate sudul.', 'Desenați acasă ce ați văzut și forma Lunii din seara aceea.'],
};
