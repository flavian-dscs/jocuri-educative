// Limba și literatura română, clasa a IV-a: sensul unui cuvânt aflat din context, într-un mesaj ASCULTAT – contextul
// înseamnă cuvintele din jur și situația (unde suntem, cine vorbește); a deduce = a afla gândind, pornind de la
// indicii; situații de zi cu zi (anunțul din gară, buletinul meteo, biblioteca); indiciul poate veni mai târziu, deci
// ascultăm până la capăt; contextul alege sensul potrivit (a marca); explicăm sensul cu vorbele noastre (un cuvânt
// cu același sens sau o explicație clară) și facem proba înlocuirii. Merge mai departe de cl3-sensul-cuvantului.
// Mesaje originale, de Bipo. Profesor: Bipo.
import { FINAL, cu } from './comun.mjs';

export const LECTIE = { id: 'cl4-sensul-din-context', titlu: 'Sensul unui cuvânt aflat din context', icon: '🔍', clasa: 4, materie: 'romana', mascota: 'bipo', catalog: null, joc: '/games/academia-cuvintelor/', programa: ['4-romana-sensul-din-context'] };
export const CAPITOLE = ['Pornim', 'Contextul', 'Ascultăm până la capăt', 'Explicăm sensul', 'Regula'];

// mesajul ascultat: un difuzor / un radio și unul sau două rânduri (separate cu „|”), apoi sensul găsit
const mesaj = (e, loc, w, sens = null) => ({
  obiecte: [
    { k: 'sursa', e, l: loc, x: 312, y: 55, m: 56 },
    ...w.split('|').map((r, i, t) => ({ k: `r${i}`, w: r.trim(), box: true, m: 20, x: 312, y: t.length === 1 ? 165 : 145 + i * 58 })),
    ...(sens ? [{ k: 'sens', w: sens, box: true, bg: '#bbf7d0', m: 22, x: 312, y: 315 }] : []),
  ],
});
const GARA = 'Trenul spre Brașov intră la linia a doua. | Vă rugăm să așteptați pe peron, departe de margine.';
const METEO = 'Mâine, cerul va fi noros. | După-amiază vor cădea averse: ploi scurte, dar puternice.';
const CANICULA = 'Afară era caniculă. Termometrul arăta 38 de grade, | iar oamenii căutau umbra sub copaci.';
const MARCAT = [
  { k: 'm1', w: 'Mingea a trecut de portar: am marcat!', box: true, m: 20, x: 312, y: 80 },
  { k: 'm1e', e: '⚽', x: 70, y: 80, m: 44 },
  { k: 'm2', w: 'Doamna învățătoare a marcat greșelile cu verde.', box: true, m: 20, x: 312, y: 200 },
  { k: 'm2e', e: '🖍️', x: 70, y: 200, m: 44 },
];
const MARCAT_SENS = [
  ...MARCAT,
  { k: 's1', w: 'a dat gol', box: true, bg: '#bbf7d0', m: 20, x: 200, y: 310 },
  { k: 's2', w: 'a însemnat, a arătat', box: true, bg: '#bbf7d0', m: 20, x: 440, y: 310 },
];
const BIBLIO = 'Cartea împrumutată se restituie | la bibliotecă în două săptămâni.';

export const PASI = [
  // Pornim
  { cap: 0, c: 'B', poza: 'saluta', t: 'Bună, {nume}! Eu sunt Bipo. Anul trecut am căutat indicii pentru sensul cuvintelor în textele citite. Azi mergem mai departe: aflăm sensul unui cuvânt dintr-un mesaj ascultat și îl explicăm cu vorbele noastre.' },
  { c: 'C', poza: 'gandeste', t: 'La gară am auzit un anunț cu un cuvânt necunoscut. Nu puteam să-l recitesc, ca într-o carte!' },
  { c: 'B', poza: 'arata', t: 'Așa e: când asculți, nu poți da pagina înapoi. Dar mesajul îți lasă tot indicii. Cuvintele din jur și situația în care ești formează împreună contextul cuvântului.', s: { obiecte: [{ k: 'ctx', w: 'CONTEXTUL', box: true, bg: '#fde68a', m: 30, x: 312, y: 90 }, { k: 'c1', w: 'cuvintele din jur', box: true, bg: '#e0f2fe', m: 22, x: 180, y: 220 }, { k: 'c2', w: 'situația: unde sunt, cine vorbește', box: true, bg: '#e0f2fe', m: 20, x: 430, y: 220 }, { k: 'em', e: '👂', x: 312, y: 330, m: 60 }] } },

  // Contextul
  { cap: 1, c: 'B', poza: 'arata', t: 'Ascultă anunțul din gară. Trenul spre Brașov intră la linia a doua. Vă rugăm să așteptați pe peron, departe de margine.', s: mesaj('📢', 'în gară', GARA) },
  { c: 'B', q: { text: 'Ce este peronul?', rostit: null, var: ['locul unde aștepți trenul', 'vagonul trenului', 'casa de bilete'], corect: 'locul unde aștepți trenul', bine: 'Bravo! Suntem în gară, trenul intră la linie, iar noi așteptăm pe peron. Peronul este locul de lângă linie, de unde urcăm în tren.', rau: 'Gândește-te la situație: suntem în gară și așteptăm trenul. Peronul este locul de lângă linie, de unde urcăm în tren.' } },
  { c: 'B', poza: 'bucuros', t: 'Ai dedus sensul. A deduce înseamnă a afla ceva gândind, pornind de la indicii. Indiciile au fost două: locul în care suntem și ce facem acolo.', s: mesaj('📢', 'în gară', GARA, 'peron = locul de unde urcăm în tren') },
  { c: 'B', poza: 'arata', t: 'Al doilea exemplu: buletinul meteo de la radio. Mâine, cerul va fi noros. După-amiază vor cădea averse: ploi scurte, dar puternice.', s: mesaj('📻', 'la radio', METEO) },
  { c: 'B', q: { text: 'Ce sunt aversele?', rostit: null, var: ['ploi scurte și puternice', 'vânturi reci', 'zile însorite'], corect: 'ploi scurte și puternice', bine: 'Corect! Explicația a venit chiar după cuvânt, după cele două puncte.', rau: 'Ascultă ce vine după cuvânt: ploi scurte, dar puternice. Acestea sunt aversele.' }, s: mesaj('📻', 'la radio', METEO, 'averse = ploi scurte și puternice') },
  { c: 'C', poza: 'gandeste', t: 'La radio se vorbește mereu despre vreme. Dacă știu unde sunt, știu la ce cuvinte să mă aștept!' },

  // Ascultăm până la capăt
  { cap: 2, c: 'B', poza: 'arata', t: 'Uneori, indiciul vine abia după cuvântul nou. De aceea ascultăm până la capăt. Afară era caniculă. Termometrul arăta treizeci și opt de grade, iar oamenii căutau umbra sub copaci.', s: mesaj('☀️', 'vara', CANICULA) },
  { c: 'B', q: { text: 'Ce este canicula?', rostit: null, var: ['căldură foarte mare', 'ploaie de vară', 'vânt puternic'], corect: 'căldură foarte mare', bine: 'Bravo! Treizeci și opt de grade și oameni care caută umbra: e o căldură foarte mare.', rau: 'Indiciile au venit după cuvânt: treizeci și opt de grade, oamenii caută umbra. Canicula este căldura foarte mare de vară.' }, s: mesaj('☀️', 'vara', CANICULA, 'caniculă = căldură foarte mare, vara') },
  { c: 'B', poza: 'arata', t: 'Contextul ne ajută și când un cuvânt are mai multe sensuri. Ascultă două propoziții cu același cuvânt. Mingea a trecut de portar: am marcat! Doamna învățătoare a marcat greșelile cu verde.', s: { obiecte: MARCAT } },
  { c: 'B', q: { text: 'Mingea a trecut de portar: am marcat! Ce înseamnă aici a marca?', rostit: null, var: ['a da gol', 'a însemna cu creionul', 'a pierde meciul'], corect: 'a da gol', bine: 'Corect! Mingea și portarul ne spun că suntem la un meci. Acolo, a marca înseamnă a da gol.', rau: 'Mingea și portarul sunt indiciile: suntem la un meci. Aici, a marca înseamnă a da gol.' }, s: { obiecte: cu(MARCAT, ['m1', 'm1e'], { lumina: true }) } },
  { c: 'C', poza: 'bucuros', t: 'Iar învățătoarea nu dă gol cu greșelile! Ea le însemnează, ca să le vedem.' },
  { c: 'B', poza: 'bucuros', t: 'Exact! Același cuvânt, două sensuri. Restul mesajului ne arată pe care îl alegem.', s: { obiecte: MARCAT_SENS } },

  // Explicăm sensul
  { cap: 3, c: 'B', poza: 'arata', t: 'Nu ajunge să înțelegem noi cuvântul. Trebuie să putem și explica sensul lui, ca să-l înțeleagă oricine. Ascultă un anunț din bibliotecă: Cartea împrumutată se restituie la bibliotecă în două săptămâni.', s: mesaj('📚', 'la bibliotecă', BIBLIO) },
  { c: 'B', poza: 'arata', t: 'Putem explica în două feluri. Printr-un cuvânt sau câteva cuvinte cu același sens: a restitui înseamnă a da înapoi. Sau printr-o explicație clară: peronul este locul de lângă linie, de unde urcăm în tren.', s: mesaj('📚', 'la bibliotecă', BIBLIO, 'a restitui = a da înapoi') },
  { c: 'B', q: { text: 'Care este cea mai bună explicație pentru a restitui?', rostit: null, var: ['a da înapoi', 'ceva de la bibliotecă', 'a citi repede'], corect: 'a da înapoi', bine: 'Bravo! Ceva de la bibliotecă e prea vag: nu spune ce înseamnă cuvântul. A da înapoi spune exact.', rau: 'O explicație bună spune exact ce înseamnă cuvântul. Ceva de la bibliotecă e prea vag. A restitui înseamnă a da înapoi.' } },
  { c: 'B', poza: 'arata', t: 'Apoi facem proba înlocuirii: punem explicația în locul cuvântului. Cartea împrumutată se dă înapoi la bibliotecă în două săptămâni. Propoziția are sens, deci explicația e bună!', s: mesaj('📚', 'la bibliotecă', 'Cartea împrumutată se dă înapoi | la bibliotecă în două săptămâni.', 'proba înlocuirii: are sens!') },
  { c: 'C', poza: 'gandeste', t: 'Încerc și eu cu canicula. Afară era o căldură foarte mare. Are sens!' },
  { c: 'B', poza: 'bucuros', t: 'Foarte bine! Ai dedus sensul din context, l-ai explicat și ai verificat explicația. Exact asta face un ascultător bun.' },

  // Regula
  { cap: 4, c: 'B', poza: 'arata', t: 'Ține minte cum aflăm și explicăm sensul unui cuvânt.', s: { obiecte: [], card: { titlu: '⭐ Sensul din context', randuri: ['Contextul: cuvintele din jur și situația.', 'Deducem sensul pornind de la indicii.', 'Ascultăm mesajul până la capăt.', 'Explicăm sensul cu vorbele noastre.', 'Proba: punem explicația în locul cuvântului.'] } } },
  FINAL,
];

export function exercitii() {
  const e = (q, rostit, corect, alte, ajutor = 'Gândește-te unde ești și ce spun cuvintele din jur.') => ({ q, rostit, var: [corect, ...alte], corect, ajutor });
  return [
    e('La bibliotecă: Cartea se aduce înapoi în termen de o săptămână. Ce înseamnă aici termen?', null, 'timpul până când o aduci', ['un cuvânt nou', 'un număr adunat'], 'Gândește-te la situație: ești la bibliotecă și împrumuți o carte.'),
    e('La radio: Din cauza ceții, vizibilitatea este redusă, iar șoferii văd doar puțin în față. Ce este vizibilitatea?', null, 'cât de departe se vede', ['cât de repede mergi', 'cât de frig este'], 'Ascultă până la capăt: șoferii văd doar puțin în față.'),
    e('Doctorul spune: Doza este o linguriță de sirop, de trei ori pe zi. Ce este doza?', null, 'cât iei o dată', ['gustul siropului', 'sticla de sirop']),
    e('La școală: Din cauza ploii, meciul s-a anulat și nu se mai joacă. Ce înseamnă s-a anulat?', null, 'nu mai are loc', ['s-a terminat egal', 's-a mutat afară'], 'Indiciul vine după cuvânt: nu se mai joacă.'),
    e('Care este cea mai bună explicație pentru peron?', null, 'locul de unde urci în tren', ['ceva de la gară', 'un fel de tren'], 'O explicație bună spune exact ce este, nu ceva vag.'),
    e('La matematică am învățat o operație nouă: împărțirea. Ce este aici operația?', null, 'un fel de calcul', ['o intervenție la spital', 'un joc de echipă'], 'Suntem la ora de matematică. Contextul alege sensul.'),
  ];
}
