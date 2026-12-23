/* Emoji de rezervă pentru tablele, tabletele și telefoanele mai vechi.
 *
 * Emoji-urile apărute după 2018 (🟢, 🦚, 🪙, 🧩 …) nu există pe ecranele vechi și apar ca pătrățele goale.
 * Scriptul verifică, o singură dată, ce emoji știe să deseneze ecranul; pe cele lipsă le înlocuiește
 * în pagină cu o imagine mică (Twemoji, CC-BY 4.0), păstrată pe serverul nostru în /img/emoji/.
 * Pe ecranele noi nu schimbă nimic.
 */
(function () {
  'use strict';
  const COD = {"♟️":"265f","♾️":"267e","🐈‍⬛":"1f408-200d-2b1b","🐻‍❄️":"1f43b-200d-2744-fe0f","👩‍🦰":"1f469-200d-1f9b0","😮‍💨":"1f62e-200d-1f4a8","🛗":"1f6d7","🛝":"1f6dd","🛼":"1f6fc","🟠":"1f7e0","🟡":"1f7e1","🟢":"1f7e2","🟣":"1f7e3","🟤":"1f7e4","🟥":"1f7e5","🟦":"1f7e6","🟧":"1f7e7","🟨":"1f7e8","🟩":"1f7e9","🟪":"1f7ea","🟫":"1f7eb","🟰":"1f7f0","🤍":"1f90d","🥏":"1f94f","🥬":"1f96c","🥭":"1f96d","🥱":"1f971","🥳":"1f973","🥵":"1f975","🥶":"1f976","🥼":"1f97c","🦘":"1f998","🦜":"1f99c","🦞":"1f99e","🦟":"1f99f","🦠":"1f9a0","🦢":"1f9a2","🦩":"1f9a9","🦫":"1f9ab","🦬":"1f9ac","🦴":"1f9b4","🦵":"1f9b5","🦶":"1f9b6","🦷":"1f9b7","🦸":"1f9b8","🦺":"1f9ba","🦾":"1f9be","🦿":"1f9bf","🧁":"1f9c1","🧂":"1f9c2","🧃":"1f9c3","🧄":"1f9c4","🧅":"1f9c5","🧊":"1f9ca","🧍":"1f9cd","🧍‍♀️":"1f9cd-200d-2640-fe0f","🧎":"1f9ce","🧑‍⚕️":"1f9d1-200d-2695-fe0f","🧑‍⚖️":"1f9d1-200d-2696-fe0f","🧑‍✈️":"1f9d1-200d-2708-fe0f","🧑‍🌾":"1f9d1-200d-1f33e","🧑‍🍳":"1f9d1-200d-1f373","🧑‍🎓":"1f9d1-200d-1f393","🧑‍🎨":"1f9d1-200d-1f3a8","🧑‍🏫":"1f9d1-200d-1f3eb","🧑‍🚀":"1f9d1-200d-1f680","🧑‍🚒":"1f9d1-200d-1f692","🧑‍🤝‍🧑":"1f9d1-200d-1f91d-200d-1f9d1","🧩":"1f9e9","🧪":"1f9ea","🧭":"1f9ed","🧮":"1f9ee","🧰":"1f9f0","🧱":"1f9f1","🧲":"1f9f2","🧴":"1f9f4","🧵":"1f9f5","🧶":"1f9f6","🧸":"1f9f8","🧺":"1f9fa","🧼":"1f9fc","🧾":"1f9fe","🩶":"1fa76","🩷":"1fa77","🩹":"1fa79","🩺":"1fa7a","🪀":"1fa80","🪁":"1fa81","🪆":"1fa86","🪇":"1fa87","🪈":"1fa88","🪐":"1fa90","🪑":"1fa91","🪓":"1fa93","🪕":"1fa95","🪗":"1fa97","🪙":"1fa99","🪚":"1fa9a","🪞":"1fa9e","🪟":"1fa9f","🪡":"1faa1","🪣":"1faa3","🪥":"1faa5","🪨":"1faa8","🪩":"1faa9","🪪":"1faaa","🪰":"1fab0","🪱":"1fab1","🪲":"1fab2","🪴":"1fab4","🪵":"1fab5","🪺":"1faba","🫀":"1fac0","🫁":"1fac1","🫐":"1fad0","🫑":"1fad1","🫓":"1fad3","🫙":"1fad9","🫛":"1fadb","🫣":"1fae3","🫧":"1fae7","🫰":"1faf0","🩵":"1fa75","🐦‍⬛":"1f426-200d-2b1b","🫏":"1facf","🛹":"1f6f9","🧽":"1f9fd","🧈":"1f9c8","🩳":"1fa73","🩴":"1fa74","🩱":"1fa71","🪜":"1fa9c","🧹":"1f9f9","🥾":"1f97e","🪂":"1fa82","🛞":"1f6de","♟":"265f","🦚":"1f99a","🥺":"1f97a","🧯":"1f9ef","🪶":"1fab6","🧑‍🦯":"1f9d1-200d-1f9af","🪢":"1faa2","🥿":"1f97f","🫨":"1fae8","🧬":"1f9ec","🧳":"1f9f3","🪹":"1fab9","🧇":"1f9c7","🛟":"1f6df","🐕‍🦺":"1f415-200d-1f9ba","👨‍🦯":"1f468-200d-1f9af","🪷":"1fab7","🪿":"1fabf","🛖":"1f6d6","🪖":"1fa96","🩸":"1fa78","🦭":"1f9ad","🫘":"1fad8","🧻":"1f9fb","🪏":"1fa8f","🛷":"1f6f7","🛸":"1f6f8","🛻":"1f6fb","🥍":"1f94d","🥎":"1f94e","🥯":"1f96f","🥷":"1f977","🥸":"1f978","🦙":"1f999","🦛":"1f99b","🦝":"1f99d","🦡":"1f9a1","🦤":"1f9a4","🦥":"1f9a5","🦦":"1f9a6","🦧":"1f9a7","🦨":"1f9a8","🦪":"1f9aa","🦹":"1f9b9","🦼":"1f9bc","🧌":"1f9cc","🧧":"1f9e7","🧨":"1f9e8","🧷":"1f9f7","🪄":"1fa84","🪔":"1fa94","🪘":"1fa98","🪛":"1fa9b","🪳":"1fab3","🪸":"1fab8","🪻":"1fabb","🪼":"1fabc","🫎":"1face","🫒":"1fad2","🫖":"1fad6","🫚":"1fada"};
  const DOSAR = '/img/emoji/';

  // ---------- ce emoji lipsesc pe acest ecran ----------
  function lipsa() {
    const c = document.createElement('canvas');
    c.width = c.height = 40;
    const x = c.getContext('2d', { willReadFrequently: true });
    if (!x) return [];
    x.font = '32px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
    x.textBaseline = 'top';
    x.fillStyle = '#000';
    const lat = x.measureText('😀').width || 32;
    const colorat = (e) => {
      x.clearRect(0, 0, 40, 40);
      x.fillText(e, 0, 0);
      const d = x.getImageData(0, 0, 40, 40).data;
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 50 && (Math.abs(d[i] - d[i + 1]) > 20 || Math.abs(d[i + 1] - d[i + 2]) > 20)) return true;
      return false;
    };
    return Object.keys(COD).filter((e) => !colorat(e) || x.measureText(e).width > lat * 1.4);
  }

  let RE = null;
  const SARIM = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'OPTION', 'SELECT', 'TITLE', 'CANVAS', 'svg']);
  function imagine(e) {
    const i = document.createElement('img');
    i.className = 'emoji-rezerva';
    i.alt = e;
    i.draggable = false;
    i.src = DOSAR + COD[e] + '.svg';
    return i;
  }
  function textul(n) {
    const s = n.nodeValue;
    if (!s || !RE.test(s)) return;
    RE.lastIndex = 0;
    const f = document.createDocumentFragment();
    let poz = 0;
    s.replace(RE, (e, i) => {
      if (i > poz) f.append(s.slice(poz, i));
      f.append(imagine(e));
      poz = i + e.length;
      return e;
    });
    if (poz < s.length) f.append(s.slice(poz));
    n.replaceWith(f);
  }
  function prin(rad) {
    if (!rad) return;
    if (rad.nodeType === 3) {
      if (!SARIM.has(rad.parentNode?.nodeName)) textul(rad);
      return;
    }
    if (rad.nodeType !== 1 && rad.nodeType !== 11) return;
    if (SARIM.has(rad.nodeName)) return;
    const w = document.createTreeWalker(rad, NodeFilter.SHOW_TEXT, {
      acceptNode: (t) => (t.parentNode && SARIM.has(t.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const de = [];
    while (w.nextNode()) if (RE.test(w.currentNode.nodeValue)) de.push(w.currentNode);
    de.forEach(textul);
  }

  function porneste() {
    let l;
    try {
      // ?emoji=imagini (sau localStorage „emoji:imagini” = 1): folosește imaginile pentru toate, ca test
      const forteaza = /[?&]emoji=imagini/.test(location.search) || localStorage.getItem('emoji:imagini') === '1';
      l = forteaza ? Object.keys(COD) : lipsa();
    } catch {
      return;
    }
    window.EmojiRezerva = { lipsa: l };
    if (!l.length) return;
    l.sort((a, b) => b.length - a.length);
    const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    // RE.test cu /g ține minte poziția; folosim o variantă fără /g pentru verificare
    const g = new RegExp(l.map(esc).join('|'), 'g');
    const t = new RegExp(g.source);
    RE = { test: (s) => t.test(s), set lastIndex(v) { g.lastIndex = v; }, [Symbol.replace]: (s, f) => s.replace(g, f) };
    const st = document.createElement('style');
    st.textContent = 'img.emoji-rezerva{display:inline-block;width:1.1em;height:1.1em;margin:0 .05em;vertical-align:-.15em;pointer-events:none}';
    document.head.append(st);
    prin(document.body);
    let coada = new Set();
    let programat = false;
    new MutationObserver((ms) => {
      for (const m of ms) {
        if (m.type === 'characterData') coada.add(m.target);
        else m.addedNodes.forEach((n) => coada.add(n));
      }
      if (!programat) {
        programat = true;
        requestAnimationFrame(() => {
          programat = false;
          const c = coada;
          coada = new Set();
          c.forEach((n) => n.isConnected && prin(n));
        });
      }
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.body) porneste();
  else document.addEventListener('DOMContentLoaded', porneste);

  // ---------- imaginile care nu se încarcă: niciodată „X”-ul de imagine ruptă ----------
  // Kooli și mascotele au ca rezervă tot poza lor: animația → poza mare a personajului (Kooli: kooli-512, păstrată și
  // fără internet) → poza lui Kooli. Orice altă imagine care nu se încarcă se ascunde (își păstrează locul) și
  // reapare singură dacă primește mai târziu o poză bună.
  const KOOLI = '/img/mascote/kooli-512.webp';
  function rezervaPentru(src) {
    const m = /\/img\/mascote\/(?:emotii\/)?([a-z]+)-[a-z0-9]+\.webp(?:[?#].*)?$/.exec(src);
    if (!m) return null;
    const mare = `/img/mascote/${m[1]}-512.webp`;
    if (!src.includes(mare)) return mare;
    return src.includes(KOOLI) ? null : KOOLI;
  }
  function imagineRupta(i) {
    const src = i.getAttribute('src') || '';
    if (!src || src.startsWith('data:') || i.classList.contains('emoji-rezerva')) return;
    const n = Number(i.dataset.rezerva || 0);
    const alta = n < 3 ? rezervaPentru(src) : null;
    if (alta) {
      i.dataset.rezerva = String(n + 1);
      i.src = alta;
      return;
    }
    i.dataset.rezervaAscunsa = '1';
    i.style.visibility = 'hidden';
  }
  document.addEventListener('error', (e) => e.target instanceof HTMLImageElement && imagineRupta(e.target), true);
  document.addEventListener('load', (e) => {
    const i = e.target;
    if (!(i instanceof HTMLImageElement) || !i.dataset.rezervaAscunsa) return;
    delete i.dataset.rezervaAscunsa;
    i.style.visibility = '';
  }, true);
  // cele care au căzut înainte să pornească scriptul
  const verificaDejaRupte = () => {
    // (fără SVG: unele browsere le dau lățimea 0 și când s-au încărcat bine)
    for (const i of document.images) if (i.complete && i.naturalWidth === 0 && i.getAttribute('src') && !/\.svg([?#]|$)/i.test(i.src)) imagineRupta(i);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', verificaDejaRupte);
  else verificaDejaRupte();
})();
