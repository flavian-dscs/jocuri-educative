'use strict';
// 🔎 Paginile publice pentru motoarele de căutare: robots.txt, sitemap.xml, pagina „Despre”, descrierea paginii principale,
// 404 adevărat pentru fișierele care nu există. Rulare: npm test
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('../server/index');

test('robots.txt, sitemap.xml și paginile publice', async () => {
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const ia = (u, h = {}) => fetch(root + u, { headers: h, redirect: 'manual' });
  try {
    let r = await ia('/robots.txt', { 'X-Forwarded-Proto': 'https' });
    assert.equal(r.status, 200);
    assert.match(r.headers.get('content-type'), /text\/plain/);
    let t = await r.text();
    assert.match(t, /^User-agent: \*/m);
    assert.match(t, /^Disallow: \/api\/$/m);
    assert.match(t, /^Disallow: \/scoala\/$/m);
    assert.match(t, /^Allow: \/despre\$$/m);
    const baza = root.replace('http:', 'https:');
    assert.ok(t.includes(`\nSitemap: ${baza}/sitemap.xml\n`), 'adresa pe care a venit cererea, cu https în spatele proxy-ului');

    r = await ia('/sitemap.xml', { 'X-Forwarded-Proto': 'https' });
    assert.equal(r.status, 200);
    assert.match(r.headers.get('content-type'), /xml/);
    t = await r.text();
    assert.match(t, /^<\?xml/);
    for (const p of ['/', '/despre', '/familie', '/siguranta', '/termeni', '/confidentialitate']) {
      assert.ok(t.includes(`<loc>${root.replace('http:', 'https:')}${p}</loc>`), p);
      // fiecare pagină din sitemap chiar există (nu e pagina aplicației)
      const pg = await ia(p);
      assert.equal(pg.status, 200, p);
    }

    r = await ia('/despre');
    t = await r.text();
    assert.match(t, /<meta name="description"/);
    assert.match(t, /application\/ld\+json/);
    assert.match(t, /Pentru învățători/);

    t = await (await ia('/')).text();
    assert.match(t, /<meta name="description"/);
    assert.match(t, /<noscript>[\s\S]*href="\/despre"/);

    // un fișier care nu există: 404, nu pagina aplicației
    for (const u of ['/ads.txt', '/wp-login.php', '/nu-exista.xml']) assert.equal((await ia(u)).status, 404, u);
    // paginile aplicației merg în continuare
    assert.equal((await ia('/scoala/1/birou')).status, 200);
  } finally {
    server.close();
  }
});
