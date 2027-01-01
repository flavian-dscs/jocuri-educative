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
  // fetch nu lasă antetul Host; cu http.get, ca de la un robot care a venit pe altă adresă
  const cuGazda = (u, gazda) => new Promise((ok, nu) => require('node:http').get({ port: server.address().port, path: u, headers: { Host: gazda } }, (r) => { let d = ''; r.setEncoding('utf8'); r.on('data', (c) => (d += c)); r.on('end', () => ok(d)); }).on('error', nu));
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
    for (const p of ['/', '/despre', '/familie', '/incercati-gratuit', '/siguranta', '/termeni', '/confidentialitate']) {
      assert.ok(t.includes(`<loc>${root.replace('http:', 'https:')}${p}</loc>`), p);
      // fiecare pagină din sitemap chiar există (nu e pagina aplicației)
      const pg = await ia(p);
      assert.equal(pg.status, 200, p);
    }

    // nicio pagină din spatele contului, niciun link personal sau demo în sitemap
    for (const p of ['/api/', '/scoala/', '/platforma', '/gradinita/p/', '/after-school/p/', '/alatura-te/', '/invitatie/', '/demo']) assert.ok(!t.includes(`${baza}${p}`), p);
    // pe live, oricare ar fi adresa (fără www, adresa Render), linkurile sunt pe adresa canonică
    for (const gazda of ['jocuri.dscs.ro', 'www.jocuri.dscs.ro', 'skoolplay.onrender.com']) {
      const x = await cuGazda('/sitemap.xml', gazda);
      assert.ok(x.includes('<loc>https://www.jocuri.dscs.ro/familie</loc>'), gazda);
      const rb = await cuGazda('/robots.txt', gazda);
      assert.ok(rb.includes('\nSitemap: https://www.jocuri.dscs.ro/sitemap.xml\n'), gazda);
    }

    // pagina pentru acasă: titlul, descrierea, adresa canonică și imaginea de distribuire; codurile UTM fără cookie
    t = await (await ia('/familie')).text();
    assert.match(t, /<title>sKOOLplay pentru acasă: [^<]+<\/title>/);
    assert.match(t, /<meta name="description" content="[^"]{80,}"/);
    assert.match(t, /<link rel="canonical" href="https:\/\/www\.jocuri\.dscs\.ro\/familie">/);
    assert.match(t, /<meta property="og:title"/);
    assert.match(t, /<script src="\/js\/utm\.js"><\/script>/);
    for (const p of ['/siguranta', '/termeni', '/confidentialitate']) {
      const x = await (await ia(p)).text();
      assert.match(x, /<meta name="description"/, p);
      assert.ok(x.includes(`<link rel="canonical" href="https://www.jocuri.dscs.ro${p}">`), p);
    }
    // fără instrumente de urmărire pe paginile publice
    for (const p of ['/', '/despre', '/familie', '/siguranta']) {
      const x = await (await ia(p)).text();
      assert.doesNotMatch(x, /googletagmanager|google-analytics|gtag\(|fbq\(|connect\.facebook\.net|tiktok\.com\/i18n\/pixel/, p);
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
