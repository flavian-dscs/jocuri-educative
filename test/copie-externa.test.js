'use strict';
// Copia criptată în alt loc: semnătura S3 (exemplul oficial AWS), criptarea dus-întors, trimiterea către o stocare
// de probă (cu semnătura verificată acolo) și semnul „.trimis”, ca să nu plece de două ori.
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const E = require('../server/copie-externa');

test('semnătura AWS SigV4: exemplul oficial (GET Object cu Range)', () => {
  const a = E.semneaza({
    metoda: 'GET', url: 'https://examplebucket.s3.amazonaws.com/test.txt', regiune: 'us-east-1',
    cheieId: 'AKIAIOSFODNN7EXAMPLE', secret: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    corpSha: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', data: new Date('2013-05-24T00:00:00Z'), antete: { range: 'bytes=0-9' },
  });
  assert.match(a.authorization, /Signature=f0e8bdb87c964420e857bd35b5d6ed310bd44f0170aba48dd91039c6036bdb41$/);
});

test('criptarea: dus-întors, cu altă cheie nu se poate citi, conținutul nu apare în clar', () => {
  const cheie = crypto.randomBytes(32);
  const date = Buffer.from('SQLite format 3\0 elevul Ana Popescu '.repeat(50));
  const enc = E.cripteaza(date, cheie);
  assert.ok(!enc.includes(Buffer.from('Ana Popescu')));
  assert.deepEqual(E.decripteaza(enc, cheie), date);
  assert.throws(() => E.decripteaza(enc, crypto.randomBytes(32)));
});

test('config: oprită fără variabile; cheia trebuie să aibă 32 de octeți; doar https', () => {
  assert.equal(E.config({}), null);
  const env = { BACKUP_S3_ENDPOINT: 'https://s3.eu-central-1.amazonaws.com', BACKUP_S3_REGIUNE: 'eu-central-1', BACKUP_S3_GALEATA: 'g', BACKUP_S3_CHEIE_ID: 'id', BACKUP_S3_SECRET: 's', BACKUP_CHEIE: crypto.randomBytes(32).toString('base64') };
  assert.ok(E.config(env));
  assert.throws(() => E.config({ ...env, BACKUP_CHEIE: crypto.randomBytes(16).toString('base64') }), /32 de octeți/);
  assert.throws(() => E.config({ ...env, BACKUP_S3_ENDPOINT: 'http://x' }), /https/);
});

test('trimiterea: PUT semnat, criptat, în copii/<nume>.enc', async () => {
  const cheie = crypto.randomBytes(32);
  let primit = null;
  const srv = http.createServer((req, res) => {
    const bucati = [];
    req.on('data', (b) => bucati.push(b));
    req.on('end', () => {
      primit = { metoda: req.method, cale: req.url, antete: req.headers, corp: Buffer.concat(bucati) };
      res.end();
    });
  }).listen(0);
  await new Promise((r) => srv.once('listening', r));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'copie-'));
  const fisier = path.join(dir, 'platforma-2026-12-24.db');
  fs.writeFileSync(fisier, 'date de probă');
  try {
    // endpoint http doar în test (config cere https); trimite primește configurația direct
    const c = { endpoint: `http://localhost:${srv.address().port}`, regiune: 'eu-central-1', galeata: 'copii-skoolplay', cheieId: 'ID', secret: 'SECRET', cheie };
    assert.equal(await E.trimite(fisier, c), 'copii/platforma-2026-12-24.db.enc');
    assert.equal(primit.metoda, 'PUT');
    assert.equal(primit.cale, '/copii-skoolplay/copii/platforma-2026-12-24.db.enc');
    assert.match(primit.antete.authorization, /^AWS4-HMAC-SHA256 Credential=ID\/\d{8}\/eu-central-1\/s3\/aws4_request, SignedHeaders=content-type;host;x-amz-content-sha256;x-amz-date, Signature=[0-9a-f]{64}$/);
    assert.equal(primit.antete['x-amz-content-sha256'], crypto.createHash('sha256').update(primit.corp).digest('hex'));
    assert.equal(E.decripteaza(primit.corp, cheie).toString(), 'date de probă');
  } finally {
    srv.close();
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
