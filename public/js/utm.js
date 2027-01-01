// 📣 Codurile UTM din linkul pe care a venit omul (reclamă, postare): le ținem doar în această filă (sessionStorage,
// fără cookie, fără nimic trimis altcuiva) și le trimitem o singură dată, odată cu crearea contului (public/js/de-unde.js).
// Apoi le scoatem din adresă, ca linkul copiat mai departe să fie curat.
(function () {
  try {
    var q = new URLSearchParams(location.search);
    if (!q.get('utm_source')) return;
    var o = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(function (k) {
      var v = q.get(k);
      if (v) o[k] = v.slice(0, 60);
      q.delete(k);
    });
    if (q.get('utm_term')) q.delete('utm_term');
    if (q.get('fbclid')) q.delete('fbclid');
    sessionStorage.setItem('skp_utm', JSON.stringify(o));
    var rest = q.toString();
    history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
  } catch (e) {}
})();
