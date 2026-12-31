// 🏕️ Cercetaș, clasa a III-a: harta și busola, noduri simple și sigure, 112 și primul ajutor, detectivul naturii
// (urmele animalelor), „Lasă doar urme de pași”.
export const TEME = [
  {
    tema: 'orientare',
    titlu: 'Harta și busola',
    clip: 'busola',
    fise: [
      { titlu: 'Nordul e sus', text: 'Pe aproape toate hărțile, nordul este sus. Sudul e jos, estul în dreapta, vestul în stânga.', scena: '@munte 👧 🗺️ 🧭' },
      { titlu: 'Semnele hărții', text: 'Legenda hărții explică semnele: verdele e pădure, linia albastră e un râu, triunghiul e un vârf de munte, linia punctată e o potecă.', scena: '@munte 👦 🗺️ 🏔️' },
      { titlu: 'Cum ții busola', text: 'Ții busola drept, în palmă, departe de telefon și de lucruri de metal. Acul colorat arată spre nord.', scena: '@padure 🧒 🧭 🌲' },
    ],
    quiz: [
      { q: 'Unde e nordul pe aproape toate hărțile?', v: ['sus', 'jos', 'în stânga'], c: 0 },
      { q: 'Ce explică legenda hărții?', v: ['ce înseamnă semnele', 'povestea muntelui', 'cât costă harta'], c: 0 },
      { q: 'De ce ții busola departe de telefon?', v: ['metalul și magneții încurcă acul', 'telefonul se strică', 'nu e nevoie'], c: 0 },
      { q: 'Pe hartă, ce înseamnă de obicei o linie albastră?', v: ['un râu', 'un drum asfaltat', 'o graniță'], c: 0 },
    ],
  },
  {
    tema: 'noduri',
    titlu: 'Noduri simple și sigure',
    clip: 'noduri',
    fise: [
      { titlu: 'Nodul simplu', text: 'Faci un ochi cu sfoara și treci capătul prin el. Nodul simplu, pus la capătul sforii, nu o lasă să se destrame.', scena: '@casa 👧 🪢' },
      { titlu: 'Nodul drept', text: 'Leagă două capete de sfoară la fel de groase: dreapta peste stânga, apoi stânga peste dreapta. E bun pentru un pachet sau un bandaj.', scena: '@casa 👦 🪢 📦' },
      { titlu: 'Regula nodurilor', text: 'Sfoara nu se leagă niciodată în jurul gâtului, al nimănui. Nodurile le exersăm pe un scaun, pe un băț sau pe un pachet.', scena: '@casa 🧒 🪢 🪑' },
    ],
    quiz: [
      { q: 'La ce e bun nodul simplu de la capătul sforii?', v: ['nu lasă sfoara să se destrame', 'leagă două bărci', 'nu e bun la nimic'], c: 0 },
      { q: 'Cum faci nodul drept?', v: ['dreapta peste stânga, apoi stânga peste dreapta', 'de trei ori la fel', 'cu un singur capăt'], c: 0 },
      { q: 'Pe ce exersezi nodurile?', v: ['pe un scaun, pe un băț sau pe un pachet', 'în jurul gâtului', 'pe un animal'], c: 0 },
      { q: 'Nodul drept leagă bine două sfori…', v: ['la fel de groase', 'una foarte groasă, una foarte subțire', 'din materiale lichide'], c: 0 },
    ],
  },
  {
    tema: 'prim-ajutor',
    titlu: '112 și primul ajutor',
    clip: 'prim-ajutor',
    fise: [
      { titlu: 'Când suni la 112', text: 'Suni la 112 când cineva e rănit grav, nu răspunde sau nu respiră, când vezi un incendiu sau v-ați pierdut pe munte. La munte, prin 112 vin și salvamontiștii.', scena: '@munte 🧒 📱 ⛑️' },
      { titlu: 'Ce spui la telefon', text: 'Spui ce s-a întâmplat, unde ești și cine are nevoie de ajutor. Răspunzi la întrebări și nu închizi până nu îți spune operatorul.', scena: '@casa 👧 📱 🚑' },
      { titlu: 'O gleznă lovită', text: 'Ți-ai sucit glezna? Te oprești și te așezi. Spui unui adult. Adultul pune ceva rece, învelit într-un prosop, și te ajută să ții piciorul ridicat.', scena: '@munte 👨 👦 trusa' },
    ],
    quiz: [
      { q: 'Când suni la 112?', v: ['când cineva e rănit grav sau e în pericol', 'când vrei să afli ora', 'ca să faci o glumă'], c: 0 },
      { q: 'Ce spui întâi la 112?', v: ['ce s-a întâmplat și unde ești', 'ce ai mâncat azi', 'nimic, închizi repede'], c: 0 },
      { q: 'Cine închide primul convorbirea cu 112?', v: ['când îți spune operatorul', 'eu, imediat', 'nu contează'], c: 0 },
      { q: 'Ți-ai sucit glezna. Ce faci?', v: ['mă așez și spun unui adult', 'alerg mai departe', 'sar pe piciorul lovit'], c: 0 },
    ],
  },
  {
    tema: 'urme',
    titlu: 'Detectivul naturii',
    clip: 'urme',
    fise: [
      { titlu: 'Urme pe potecă', text: 'Vulpea lasă urme ca de câine, dar mai înguste și în linie dreaptă. Ursul lasă o labă lată, cu cinci degete. Căprioara și mistrețul au copite despicate.', scena: '@iarna 👧 🐾 🦊' },
      { titlu: 'Alte semne', text: 'Conuri roase, scoarță zgâriată, pene sau o gaură în pământ: sunt semne că pe acolo trăiesc animale.', scena: '@padure 👦 🪶 🐿️' },
      { titlu: 'Observăm de departe', text: 'Detectivul naturii stă liniștit, privește prin binoclu și notează în jurnal. Nu se apropie de animale și nu le deranjează puii.', scena: '@padure 🧒 binoclu 📔' },
    ],
    quiz: [
      { q: 'Cum arată urma ursului?', v: ['o labă lată, cu cinci degete', 'o copită despicată', 'ca o urmă de pasăre'], c: 0 },
      { q: 'Urmele vulpii seamănă cu ale…', v: ['câinelui, dar sunt mai înguste', 'calului', 'raței'], c: 0 },
      { q: 'Cum privește detectivul naturii animalele?', v: ['de departe, prin binoclu', 'le prinde ca să le vadă', 'le strigă să vină'], c: 0 },
      { q: 'Ce animale au copite despicate?', v: ['căprioara și mistrețul', 'vulpea și lupul', 'veverița și ariciul'], c: 0 },
    ],
  },
  {
    tema: 'natura',
    titlu: 'Lasă doar urme de pași',
    clip: 'natura',
    fise: [
      { titlu: 'Totul înapoi acasă', text: 'Ce aduci în natură duci înapoi acasă, chiar și cojile și resturile de mâncare. Ele atrag animalele și se descompun greu.', scena: '@munte 👧 🎒 🗑️' },
      { titlu: 'Nu hrănim animalele', text: 'Mâncarea noastră le face rău animalelor sălbatice și le învață să vină după oameni. Le privim, nu le hrănim.', scena: '@padure 👦 🦊 🌲' },
      { titlu: 'Plantele ocrotite', text: 'Floarea de colț este ocrotită de lege. În parcurile naturale și naționale nu culegem nimic: nici flori, nici pietre.', scena: '@munte 🧒 🌼 🏔️' },
    ],
    quiz: [
      { q: 'Ce faci cu resturile de mâncare în natură?', v: ['le duc acasă', 'le las pentru animale', 'le arunc în râu'], c: 0 },
      { q: 'De ce nu hrănim animalele sălbatice?', v: ['le face rău și le învață să vină după oameni', 'pentru că mâncarea e scumpă', 'pentru că nu le place'], c: 0 },
      { q: 'Ce culegi într-un parc național?', v: ['nimic', 'flori pentru acasă', 'pietre frumoase'], c: 0 },
      { q: 'Ce floare de munte este ocrotită de lege?', v: ['floarea de colț', 'păpădia', 'margareta'], c: 0 },
    ],
  },
];

export const WEEKEND = {
  titlu: 'Harta parcului',
  text: 'Desenați împreună harta unui parc sau a unei păduri de lângă casă, apoi folosiți-o.',
  pasi: ['Plimbați-vă prin parc cu o busolă (sau cu aplicația busolă a telefonului adultului).', 'Desenați: aleile, lacul, locul de joacă, copacii mari. Nordul e sus.', 'Faceți o legendă cu semnele voastre.', 'Unul ascunde o jucărie și o marchează pe hartă, celălalt o găsește. Mereu împreună, în locuri cunoscute.'],
};
