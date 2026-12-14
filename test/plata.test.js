'use strict';
// Premium: încercarea gratuită de 7 zile, plata prin Stripe (simulată) și mesajele de la Stripe (webhook).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one } = require('../server/db');
const Pl = require('../server/plata');

test('Premium: proba, plata și webhook-ul Stripe', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  let cookie = '';
  const p = async (method, url, body) => {
    const res = await fetch(root + '/api/familie' + url, { method, headers: { 'Content-Type': 'application/json', cookie }, body: body && JSON.stringify(body) });
    const set = res.headers.get('set-cookie');
    if (set) cookie = set.split(';')[0];
    return { status: res.status, body: await res.json() };
  };
  const cereri = [];
  Pl.setTransport(async (metoda, cale, date) => {
    cereri.push({ metoda, cale, date });
    if (cale === '/checkout/sessions') return { url: 'https://checkout.stripe.com/c/pay/test' };
    if (cale === '/billing_portal/sessions') return { url: 'https://billing.stripe.com/p/test' };
    if (cale.startsWith('/subscriptions/')) return { id: 'sub_1', customer: 'cus_1', status: 'active', items: { data: [{ current_period_end: Math.floor(Date.now() / 1000) + 30 * 86400 }] } };
    throw new Error('neașteptat ' + cale);
  });
  const SECRET = 'whsec_test';
  const webhook = async (ev, secret = SECRET) => {
    const corp = JSON.stringify(ev);
    const t = Math.floor(Date.now() / 1000);
    const sig = crypto.createHmac('sha256', secret).update(`${t}.${corp}`).digest('hex');
    const res = await fetch(root + '/api/plata/webhook', { method: 'POST', headers: { 'Content-Type': 'application/json', 'Stripe-Signature': `t=${t},v1=${sig}` }, body: corp });
    return res.status;
  };
  try {
    await p('POST', '/inscriere', { email: 'mama@ex.ro', password: 'parola123', acord: true });
    let eu = (await p('GET', '/eu')).body.parinte;
    assert.equal(eu.premium, false);
    assert.equal(eu.plan.proba, true);
    assert.equal(eu.plan.preturi.luna.bani, 499, 'prețul de lansare: 4,99 lei/lună');
    assert.equal(eu.plan.preturi.an.bani, 4900, 'prețul de lansare: 49 lei/an');
    assert.equal(eu.plan.preturi.luna.intreg, 2900);
    assert.equal(eu.plan.plata, false);

    // fără cheile Stripe: plata nu pornește, dar proba merge
    assert.equal((await p('POST', '/plan/plata', { plan: 'luna' })).status, 503);
    const r = await p('POST', '/plan/proba', {});
    assert.equal(r.status, 200);
    const zile = (new Date(r.body.premium_until) - Date.now()) / 864e5;
    assert.ok(zile > 6.9 && zile < 7.1);
    eu = (await p('GET', '/eu')).body.parinte;
    assert.equal(eu.premium, true);
    assert.equal(eu.plan.proba, false);
    assert.equal((await p('POST', '/plan/proba', {})).status, 409, 'proba se poate folosi o singură dată');

    // cu cheile Stripe
    process.env.STRIPE_SECRET_KEY = 'sk_test_x';
    process.env.STRIPE_WEBHOOK_SECRET = SECRET;
    assert.equal((await p('POST', '/plan/plata', { plan: 'saptamana' })).status, 400);
    const pl = await p('POST', '/plan/plata', { plan: 'an' });
    assert.equal(pl.body.url, 'https://checkout.stripe.com/c/pay/test');
    const c = cereri.pop().date;
    assert.equal(c.mode, 'subscription');
    assert.equal(c.customer_email, 'mama@ex.ro');
    assert.equal(c.line_items[0].price_data.unit_amount, 4900);
    assert.equal(c.line_items[0].price_data.currency, 'ron');
    assert.equal(c.line_items[0].price_data.recurring.interval, 'year');
    const f = Pl.form(c);
    assert.equal(f.get('line_items[0][price_data][recurring][interval]'), 'year');
    assert.equal((await p('POST', '/plan/portal', {})).status, 404, 'fără abonament încă');

    // webhook: semnătura greșită e refuzată
    const parentId = one("SELECT id FROM parents WHERE email = 'mama@ex.ro'").id;
    const plata = { type: 'checkout.session.completed', data: { object: { client_reference_id: String(parentId), customer: 'cus_1', subscription: 'sub_1', metadata: { parent_id: String(parentId), plan: 'an' } } } };
    assert.equal(await webhook(plata, 'alt_secret'), 400);
    assert.equal(one('SELECT abonament FROM parents WHERE id = ?', parentId).abonament, null);
    // plata reușită
    assert.equal(await webhook(plata), 200);
    let row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.equal(row.abonament, 'active');
    assert.equal(row.abonament_plan, 'an');
    assert.equal(row.stripe_customer, 'cus_1');
    assert.ok((new Date(row.premium_until) - Date.now()) / 864e5 > 30, 'Premium până la capătul perioadei plătite + o zi');
    eu = (await p('GET', '/eu')).body.parinte;
    assert.deepEqual(eu.plan.abonament, { plan: 'an', anulat: false, stare: 'active' });
    assert.equal((await p('POST', '/plan/plata', { plan: 'luna' })).status, 409, 'nu se poate abona de două ori');
    assert.equal((await p('POST', '/plan/portal', {})).body.url, 'https://billing.stripe.com/p/test');

    // reînnoire: perioada se mută mai departe
    const peste = Math.floor(Date.now() / 1000) + 400 * 86400;
    assert.equal(await webhook({ type: 'customer.subscription.updated', data: { object: { id: 'sub_1', customer: 'cus_1', status: 'active', current_period_end: peste, metadata: {} } } }), 200);
    row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.ok(row.premium_until > new Date((peste) * 1000).toISOString());

    // anulare: Premium rămâne până la capătul perioadei
    const inainte = row.premium_until;
    await webhook({ type: 'customer.subscription.updated', data: { object: { id: 'sub_1', customer: 'cus_1', status: 'active', cancel_at_period_end: true, current_period_end: peste, metadata: {} } } });
    assert.equal((await p('GET', '/eu')).body.parinte.plan.abonament.anulat, true);
    await webhook({ type: 'customer.subscription.deleted', data: { object: { id: 'sub_1', customer: 'cus_1', status: 'canceled', metadata: {} } } });
    row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.equal(row.abonament, 'canceled');
    assert.equal(row.premium_until, inainte);
    eu = (await p('GET', '/eu')).body.parinte;
    assert.equal(eu.plan.abonament, null);
    assert.equal(eu.premium, true);
  } finally {
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.STRIPE_WEBHOOK_SECRET;
    Pl.setTransport(null);
    server.close();
  }
});
