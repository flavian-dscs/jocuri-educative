// 🌐 Limba ecranului (localStorage „jocuri:limba”; implicit română: atunci nu aduce nimic). Vezi docs/limbi.md.
(function () {
  var c = 'ro', d = document.documentElement, L = function () { return import('/js/limba/limba.js'); };
  try { c = localStorage.getItem('jocuri:limba') || 'ro'; } catch (e) {}
  if (!/^[a-z]{2}$/.test(c)) c = 'ro';
  d.lang = c;
  window.Limba = {
    cod: c,
    // selectorul limbii (locul lui apare imediat, selectorul vine la nevoie) și limba din cont
    loc: function (k, s) { var e = document.createElement('div'); e.className = k; L().then(function (m) { e.append(m.selectorLimba({ salveaza: s })); }); return e; },
    cont: function (x, s) { if ((x || 'ro') !== c) L().then(function (m) { m.potrivesteContul(x, s); }); },
  };
  if (c === 'ro') return;
  var gata = function () { d.classList.remove('limba-asteapta'); }, s = document.createElement('style');
  d.classList.add('limba-asteapta'); // până vine dicționarul: fără o clipă de română
  s.textContent = 'html.limba-asteapta body{visibility:hidden}';
  document.head.appendChild(s);
  setTimeout(gata, 1500);
  import('/js/limba/traducere.js').then(function (m) { return m.pornesteLimba(c); }).catch(gata);
})();
