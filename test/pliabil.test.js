'use strict';
// 📱 Mesajul „Deschideți telefonul”: doar pe ecranul din față al pliabilelor (îngust și foarte lung),
// nu pe telefoanele obișnuite, tablete sau pliabilul deschis.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const COD = fs.readFileSync(path.join(__dirname, '../public/js/pliabil.js'), 'utf8');
function ingust(w, h) {
  const fereastra = { screen: { width: w, height: h }, navigator: { maxTouchPoints: 5 }, addEventListener() {}, sessionStorage: { getItem: () => '1' } };
  fereastra.window = fereastra;
  fereastra.top = fereastra;
  // sessionStorage spune „închis deja”, deci scriptul nu desenează nimic; doar își publică funcția de verificare
  const ctx = vm.createContext({ ...fereastra, document: { readyState: 'complete' } });
  ctx.window = ctx;
  ctx.top = ctx;
  vm.runInContext(COD.replace("if (sessionStorage.getItem(CHEIE)) return;", ''), ctx);
  return ctx.ecranPliabilInchis();
}

test('pliabil: mesajul doar pe ecranul din față, îngust și lung', () => {
  assert.equal(ingust(344, 882), true, 'Galaxy Z Fold 3–5 închis');
  assert.equal(ingust(369, 905), true, 'Galaxy Z Fold 6 închis');
  assert.equal(ingust(882, 344), true, 'și culcat');
  assert.equal(ingust(690, 829), false, 'Fold deschis');
  assert.equal(ingust(393, 852), false, 'iPhone 15');
  assert.equal(ingust(375, 667), false, 'iPhone SE');
  assert.equal(ingust(360, 800), false, 'Android 360');
  assert.equal(ingust(412, 915), false, 'Android mare');
  assert.equal(ingust(820, 1180), false, 'tabletă');
});
