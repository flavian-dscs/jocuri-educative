// sKOOLplay ca aplicație instalată (Capacitor). În browser fișierul nu face nimic.
// - marchează pagina cu clasa „in-aplicatie” (ascundem ce nu are sens în aplicație: instalarea, Google etc.);
// - pe Android, WebView-ul nu are voce (speechSynthesis), așa că o legăm la vocea telefonului
//   prin pluginul TextToSpeech, păstrând aceeași interfață pe care o folosesc lecțiile și jocurile.
(function () {
  var ua = navigator.userAgent || '';
  if (ua.indexOf('sKOOLplayApp') < 0) return;
  var android = /Android/i.test(ua);
  window.APLICATIE = { platforma: android ? 'android' : 'ios' };
  document.documentElement.classList.add('in-aplicatie');
  if (!android) return; // pe iPhone/iPad vocea din WebView funcționează

  // ---------------------------------------------------------------- butonul „Înapoi” al telefonului
  // Închide întâi ce e deschis deasupra (o fereastră, panoul lui Kooli), apoi apasă butonul de întoarcere al
  // ecranului („← …”, „🏠 Acasă”), apoi pagina de dinainte. Pe primul ecran nu închide aplicația: o trimite în fundal.
  var vizibil = function (el) { return !!(el && el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden'); };
  var ESTE_INCHIDE = /^(✕|×|✖|❌|x)$|^(✕|×|✖)\s|închide|inchide|anulează|renunță/i;
  var ESTE_INAPOI = /^(←|⬅|◀)|^🏠\s*Acasă|^Înapoi\b/;
  var textul = function (b) { return String(b.innerText || b.textContent || '').trim(); };
  var butoane = function (zona) { return [].slice.call(zona.querySelectorAll('button, a[href], [role="button"]')).filter(vizibil); };
  window.APLICATIE.inapoi = function () {
    // 1) o pagină sau un joc își poate trata singur „Înapoi” (ev.preventDefault())
    var ev = new CustomEvent('skoolplay:inapoi', { cancelable: true });
    if (!window.dispatchEvent(ev)) return 'pagina';
    // 2) ce e deschis deasupra: ferestre, dialoguri, panouri
    var ferestre = [].slice.call(document.querySelectorAll('.modal-back, [role="dialog"], dialog[open], .ka-panou, .kooli-bula-mare')).filter(vizibil);
    var f = ferestre[ferestre.length - 1];
    if (f) {
      var x = butoane(f).filter(function (b) { return ESTE_INCHIDE.test(textul(b)) || /închide|inchide/i.test(b.getAttribute('aria-label') || b.title || ''); })[0];
      if (x) { x.click(); return 'fereastra'; }
      (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      return 'escape';
    }
    // 3) butonul de întoarcere al ecranului (primul de sus)
    var b = butoane(document).filter(function (el) {
      return ESTE_INAPOI.test(textul(el)) || /^Înapoi$/i.test(el.title || el.getAttribute('aria-label') || '') || el.classList.contains('btn-acasa');
    })[0];
    if (b) { b.click(); return 'buton'; }
    // 4) pagina de dinainte, 5) aplicația în fundal
    if (history.length > 1 && !/^\/familie\/?$/.test(location.pathname)) { history.back(); return 'istoric'; }
    var App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (App && App.minimizeApp) App.minimizeApp();
    return 'fundal';
  };
  (function leaga(incercari) {
    var App = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (!App || !App.addListener) return incercari > 0 && setTimeout(function () { leaga(incercari - 1); }, 100);
    App.addListener('backButton', function () { try { window.APLICATIE.inapoi(); } catch (e) {} });
  })(80);

  // pluginul apare când puntea Capacitor e gata (uneori după primele scripturi)
  var plugin = function () {
    var C = window.Capacitor;
    return C && C.Plugins && C.Plugins.TextToSpeech;
  };
  var asteaptaPlugin = function (ms) {
    return new Promise(function (ok) {
      var t0 = Date.now();
      (function incearca() {
        var p = plugin();
        if (p || Date.now() - t0 > ms) return ok(p || null);
        setTimeout(incearca, 50);
      })();
    });
  };

  // ---------------------------------------------------------------- vocile telefonului
  var voci = [];
  var ascultatori = { voiceschanged: [] };
  var sinteza = {
    speaking: false,
    pending: false,
    paused: false,
    onvoiceschanged: null,
    getVoices: function () { return voci.slice(); },
    addEventListener: function (tip, f) { (ascultatori[tip] = ascultatori[tip] || []).push(f); },
    removeEventListener: function (tip, f) { var l = ascultatori[tip] || []; var i = l.indexOf(f); if (i >= 0) l.splice(i, 1); },
  };
  asteaptaPlugin(8000).then(function (p) {
    if (!p) return;
    return p.getSupportedVoices().then(function (r) {
      voci = (r && r.voices || []).map(function (v, i) {
        return { name: v.name, lang: String(v.lang || '').replace('_', '-'), voiceURI: v.voiceURI || v.name, localService: !!v.localService, default: !!v.default, _index: i };
      });
      var ev = { type: 'voiceschanged' };
      if (typeof sinteza.onvoiceschanged === 'function') sinteza.onvoiceschanged(ev);
      (ascultatori.voiceschanged || []).slice().forEach(function (f) { try { f(ev); } catch (e) {} });
    });
  }).catch(function () {});

  // ---------------------------------------------------------------- rostirile
  function Rostire(text) {
    this.text = text == null ? '' : String(text);
    this.lang = '';
    this.voice = null;
    this.rate = 1;
    this.pitch = 1;
    this.volume = 1;
    this.onstart = this.onend = this.onerror = this.onboundary = this.onpause = this.onresume = null;
    this._asc = {};
  }
  Rostire.prototype.addEventListener = function (tip, f) { (this._asc[tip] = this._asc[tip] || []).push(f); };
  Rostire.prototype.removeEventListener = function (tip, f) { var l = this._asc[tip] || []; var i = l.indexOf(f); if (i >= 0) l.splice(i, 1); };
  function anunta(u, tip, extra) {
    var ev = { type: tip, utterance: u, target: u, charIndex: 0, elapsedTime: 0 };
    for (var k in extra || {}) ev[k] = extra[k];
    try { if (typeof u['on' + tip] === 'function') u['on' + tip](ev); } catch (e) { console.error(e); }
    (u._asc[tip] || []).slice().forEach(function (f) { try { f(ev); } catch (e) { console.error(e); } });
  }

  var coada = [];
  var curenta = null;
  var generatie = 0; // fiecare cancel() oprește tot ce era pornit înainte
  function stare() {
    sinteza.speaking = !!curenta;
    sinteza.pending = coada.length > 0;
  }
  function urmatoarea() {
    if (curenta || sinteza.paused) return stare();
    var u = coada.shift();
    if (!u) return stare();
    curenta = u;
    stare();
    var g = generatie;
    var text = u.text.trim();
    // rostirile goale sau fără volum (folosite ca să „trezească” vocea) se termină pe loc
    if (!text || u.volume === 0) {
      anunta(u, 'start');
      return setTimeout(function () { if (g !== generatie || curenta !== u) return; curenta = null; anunta(u, 'end'); urmatoarea(); }, 0);
    }
    asteaptaPlugin(4000).then(function (p) {
      if (g !== generatie || curenta !== u) return;
      if (!p) { curenta = null; anunta(u, 'error', { error: 'synthesis-unavailable' }); return urmatoarea(); }
      var o = { text: text, lang: (u.voice && u.voice.lang) || u.lang || 'ro-RO', rate: u.rate || 1, pitch: u.pitch || 1, volume: u.volume == null ? 1 : u.volume, queueStrategy: 0 };
      if (u.voice && typeof u.voice._index === 'number') o.voice = u.voice._index;
      anunta(u, 'start');
      p.speak(o).then(function () {
        if (g !== generatie || curenta !== u || sinteza.paused) return;
        curenta = null;
        anunta(u, 'end');
        urmatoarea();
      }, function (e) {
        if (g !== generatie || curenta !== u || sinteza.paused) return;
        curenta = null;
        anunta(u, 'error', { error: 'synthesis-failed', message: e && e.message });
        urmatoarea();
      });
    });
  }
  sinteza.speak = function (u) {
    if (!(u instanceof Rostire)) return;
    coada.push(u);
    urmatoarea();
  };
  sinteza.cancel = function () {
    generatie++;
    var u = curenta;
    coada = [];
    curenta = null;
    sinteza.paused = false;
    stare();
    var p = plugin();
    if (p) p.stop().catch(function () {});
    if (u) anunta(u, 'error', { error: 'interrupted' });
  };
  // pluginul nu știe „pauză”: oprim și reluăm propoziția de la început
  sinteza.pause = function () {
    if (!curenta || sinteza.paused) return;
    sinteza.paused = true;
    generatie++;
    coada.unshift(curenta);
    var u = curenta;
    curenta = null;
    var p = plugin();
    if (p) p.stop().catch(function () {});
    anunta(u, 'pause');
    stare();
  };
  sinteza.resume = function () {
    if (!sinteza.paused) return;
    sinteza.paused = false;
    if (coada[0]) anunta(coada[0], 'resume');
    urmatoarea();
  };

  try {
    Object.defineProperty(window, 'speechSynthesis', { value: sinteza, configurable: true, writable: true });
  } catch (e) {
    window.speechSynthesis = sinteza;
  }
  window.SpeechSynthesisUtterance = Rostire;
})();
