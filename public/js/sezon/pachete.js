/*
 * 🗓️ Pachetele de sezon (Ș4 + G3): aceleași sărbători pentru școală, grădiniță și acasă, fiecare cu fereastra lui de date.
 * Până acum sezonul era doar decor (public/js/sezon.js: ninge, cad frunze, flori de 1 Martie); pachetele aduc conținut:
 *  - școala: întrebări pe clasă (CP–IV) în jocurile clasei, la Provocarea zilei și la teme (public/js/sezon/scoala.js);
 *  - grădinița: 2–3 zile de intercalat în anul grupei, cu Jocul grupei, Dimineața grupei și o stea pe Harta anului
 *    (public/js/sezon/gradinita.mjs);
 *  - acasă: runda de sezon la „⚡ Întrebări rapide” (6–10 ani), o activitate cu imagini în /mici și planșe în Atelier.
 * Fără sărbători religioase (hotărârea pentru ele rămâne la Flavian).
 *
 * Fișier comun: în browser îl citesc atât scripturile obișnuite, cât și modulele (import pentru efect: globalThis.SKOOL_SEZON),
 * iar serverul îl încarcă cu require (server/pachete-sezon.js).
 */
(function (g) {
  'use strict';
  const LUNI = ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'];

  // de / pana: [lună, zi] (fereastra în care pachetul e „al momentului”); zi: ziua sărbătorii, dacă are una fixă;
  // dupa: după a câta săptămână din anul grădiniței îl propunem (2026–2027, după calendarul școlar), zile: câte zile ține acolo.
  // Ordinea e a anului școlar (septembrie → iunie).
  const PACHETE = [
    { id: 'ziua-recoltei', nume: 'Ziua Recoltei', icon: '🍎', de: [9, 20], pana: [10, 25], zi: null, dupa: 5, zile: 2, culoare: '#d97706',
      despre: 'Toamna bogată: ce culegem din grădină, din livadă și de pe câmp, cămara pentru iarnă și mulțumirea pentru munca oamenilor.' },
    { id: '1-decembrie', nume: '1 Decembrie', icon: '🇷🇴', de: [11, 20], pana: [12, 3], zi: [12, 1], dupa: 10, zile: 2, culoare: '#1d4ed8',
      despre: 'Ziua Națională a României: steagul tricolor, harta țării, imnul și Marea Unire de la Alba Iulia, din 1918.' },
    { id: '24-ianuarie', nume: '24 Ianuarie', icon: '🤝', de: [1, 15], pana: [1, 26], zi: [1, 24], dupa: 16, zile: 2, culoare: '#7c3aed',
      despre: 'Unirea Principatelor (1859): Moldova și Țara Românească, cu domnitorul Alexandru Ioan Cuza, și hora „mână cu mână”.' },
    { id: 'martisor', nume: 'Mărțișorul', icon: '🌸', de: [2, 20], pana: [3, 10], zi: [3, 1], dupa: 21, zile: 3, culoare: '#e11d48',
      despre: 'Venirea primăverii: șnurul alb-roșu, florile care răsar, păsările care se întorc și natura care se trezește.' },
    { id: '8-martie', nume: '8 Martie', icon: '💐', de: [3, 2], pana: [3, 10], zi: [3, 8], dupa: 22, zile: 2, culoare: '#db2777',
      despre: 'Ziua în care le mulțumim mamelor, bunicilor și tuturor femeilor din viața noastră: felicitări, flori și fapte bune.' },
    { id: 'ziua-pamantului', nume: 'Ziua Pământului', icon: '🌍', de: [4, 14], pana: [4, 26], zi: [4, 22], dupa: 28, zile: 2, culoare: '#16a34a',
      despre: 'Planeta noastră și cum avem grijă de ea: apa, aerul, copacii, animalele și reciclarea.' },
    { id: '1-iunie', nume: '1 Iunie', icon: '🎈', de: [5, 24], pana: [6, 5], zi: [6, 1], dupa: 33, zile: 2, culoare: '#0891b2',
      despre: 'Ziua Copilului: drepturile copiilor, jocurile copilăriei, prietenia și bucuria de a fi împreună.' },
  ];
  const dupaId = new Map(PACHETE.map((p) => [p.id, p]));

  /** Luna și ziua dintr-o dată: 'AAAA-LL-ZZ' (fără fus orar) sau un obiect Date (ora locală). */
  function lunaZi(data) {
    if (typeof data === 'string' && /^\d{4}-\d{2}-\d{2}/.test(data)) return [Number(data.slice(5, 7)), Number(data.slice(8, 10))];
    const d = data instanceof Date ? data : new Date();
    return [d.getMonth() + 1, d.getDate()];
  }
  /** E data în fereastra pachetului? Fereastra poate trece peste Anul Nou (de exemplu 20 decembrie – 10 ianuarie). */
  function inFereastra(p, data) {
    const [l, z] = lunaZi(data);
    const zi = l * 100 + z;
    const a = p.de[0] * 100 + p.de[1];
    const b = p.pana[0] * 100 + p.pana[1];
    return a <= b ? zi >= a && zi <= b : zi >= a || zi <= b;
  }
  /** Pachetele „ale momentului” la data dată (pot fi două deodată: Mărțișorul și 8 Martie). */
  const active = (data) => PACHETE.filter((p) => inFereastra(p, data));
  const pachet = (id) => dupaId.get(id) || null;
  const data = ([l, z]) => `${z} ${LUNI[l - 1]}`;
  /** „20 februarie – 10 martie” */
  const perioada = (p) => `${data(p.de)} – ${data(p.pana)}`;
  /** Ziua sărbătorii („1 martie”), sau perioada, dacă nu are o zi fixă. */
  const ziua = (p) => (p.zi ? data(p.zi) : perioada(p));

  // Lecția din catalog a pachetului, pe clasă: aceeași formă ca lecțiile jocurilor (clasă-materie-nume).
  const MATERIE = 'traditii';
  const lectie = (p, grade) => `${grade}-${MATERIE}-sezon-${typeof p === 'string' ? p : p.id}`;
  /** Din id-ul lecției: { pachet, grade }, sau null dacă nu e lecția unui pachet. */
  function dinLectie(id) {
    const m = /^([0-4])-traditii-sezon-([a-z0-9-]+)$/.exec(String(id || ''));
    const p = m && pachet(m[2]);
    return p ? { pachet: p, grade: Number(m[1]) } : null;
  }

  const API = { PACHETE, LUNI, MATERIE, inFereastra, active, pachet, perioada, ziua, lectie, dinLectie, lunaZi };
  g.SKOOL_SEZON = API;
  if (typeof module === 'object' && module && module.exports) module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
