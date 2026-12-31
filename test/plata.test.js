'use strict';
// Premium: încercarea gratuită de 7 zile, plata prin Stripe (simulată) și mesajele de la Stripe (webhook).
// ⭐ Premium pe copil (30.12.2026): părintele alege copiii; în promoție fiecare copil la prețul promoțional,
// după promoție prețul standard cu −25% la al doilea copil și −40% de la al treilea.
process.env.DB_FILE = ':memory:';
delete process.env.PROMOTIE;
process.env.ADMIN_PASSWORD = 'parola-admin';

const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, run } = require('../server/db');
const Pl = require('../server/plata');
const F = require('../server/familie');

test('prețul pe copil: în promoție fără reduceri, după promoție −25% / −40%', () => {
  const sume = (plan) => [1, 2, 3, 4].map((n) => Pl.totalCopii(plan, n));
  assert.equal(Pl.promotie(), true, 'promoția e pornită implicit');
  assert.deepEqual(sume('luna'), [499, 998, 1497, 1996], 'promoție: 4,99 lei pe lună pentru fiecare copil');
  assert.deepEqual(sume('an'), [4900, 9800, 14700, 19600], 'promoție: 49 lei pe an pentru fiecare copil');
  assert.deepEqual(Pl.liniiPlata('luna', 3).map((l) => [l.quantity, l.price_data.unit_amount]), [[3, 499]]);
  process.env.PROMOTIE = 'nu';
  try {
    assert.equal(Pl.promotie(), false);
    assert.deepEqual(sume('luna'), [2900, 5075, 6815, 8555], 'standard: 29 lei, al doilea 21,75 lei, apoi 17,40 lei');
    assert.deepEqual(sume('an'), [19900, 34825, 46765, 58705], 'standard: 199 lei, al doilea 149,25 lei, apoi 119,40 lei');
    assert.deepEqual(Pl.preturiCopii('luna').slice(0, 4).map((x) => x.reducere), [0, 25, 40, 40]);
    const linii = (plan, n) => Pl.liniiPlata(plan, n).map((l) => [l.quantity, l.price_data.unit_amount, l.price_data.recurring.interval]);
    assert.deepEqual(linii('luna', 1), [[1, 2900, 'month']]);
    assert.deepEqual(linii('luna', 2), [[1, 2900, 'month'], [1, 2175, 'month']]);
    assert.deepEqual(linii('an', 3), [[1, 19900, 'year'], [1, 14925, 'year'], [1, 11940, 'year']]);
    assert.deepEqual(linii('an', 4), [[1, 19900, 'year'], [1, 14925, 'year'], [2, 11940, 'year']]);
    assert.match(Pl.liniiPlata('luna', 4)[1].price_data.product_data.name, /al doilea copil, −25%/);
    assert.match(Pl.liniiPlata('luna', 4)[2].price_data.product_data.name, /al treilea copil și următorii, −40%/);
  } finally {
    delete process.env.PROMOTIE;
  }
});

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
    if (cale.startsWith('/subscriptions/') && metoda === 'DELETE') return { id: cale.split('/')[2], status: 'canceled' };
    if (cale.startsWith('/subscriptions/')) return { id: cale.split('/')[2], customer: 'cus_1', status: 'active', items: { data: [{ current_period_end: Math.floor(Date.now() / 1000) + 30 * 86400 }] } };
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
    const copii = [];
    for (const [first_name, gender] of [['Ana', 'F'], ['Bogdan', 'M'], ['Cezar', 'M'], ['Dana', 'F']]) copii.push((await p('POST', '/copii', { first_name, gender, grade: 2 })).body.copil.id);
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
    assert.ok(copii.every((id) => F.premiumCopil(id)), 'zilele gratuite ale contului acoperă toți copiii');
    assert.equal((await p('POST', '/plan/proba', {})).status, 409, 'proba se poate folosi o singură dată');

    // cu cheile Stripe
    process.env.STRIPE_SECRET_KEY = 'sk_test_x';
    process.env.STRIPE_WEBHOOK_SECRET = SECRET;
    assert.equal((await p('POST', '/plan/plata', { plan: 'saptamana', copii: [copii[0]] })).status, 400);
    assert.equal((await p('POST', '/plan/plata', { plan: 'an' })).status, 400, 'fără copii aleși nu pornește plata');
    assert.equal((await p('POST', '/plan/plata', { plan: 'an', copii: [999999] })).status, 400, 'doar copiii din cont');
    // în promoție: 3 copii = 3 × 4,99 lei, un singur rând „pe copil”
    await p('POST', '/plan/plata', { plan: 'luna', copii: copii.slice(0, 3) });
    const c3 = cereri.pop().date;
    assert.deepEqual(c3.line_items.map((l) => [l.quantity, l.price_data.unit_amount]), [[3, 499]]);
    assert.equal(c3.metadata.copii, copii.slice(0, 3).join(','));
    assert.equal(c3.metadata.nr_copii, '3');
    assert.equal(c3.subscription_data.metadata.copii, c3.metadata.copii);
    // după promoție: 4 copii lunar = 29 + 21,75 + 2 × 17,40 lei
    process.env.PROMOTIE = 'nu';
    await p('POST', '/plan/plata', { plan: 'luna', copii });
    delete process.env.PROMOTIE;
    const c4 = cereri.pop().date;
    assert.deepEqual(c4.line_items.map((l) => [l.quantity, l.price_data.unit_amount]), [[1, 2900], [1, 2175], [2, 1740]]);
    assert.equal(c4.metadata.promotie, '0');
    const pl = await p('POST', '/plan/plata', { plan: 'an', copii: [copii[0]] });
    assert.equal(pl.body.url, 'https://checkout.stripe.com/c/pay/test');
    const c = cereri.pop().date;
    assert.equal(c.mode, 'subscription');
    assert.equal(c.customer_email, 'mama@ex.ro');
    assert.equal(c.line_items.length, 1);
    assert.equal(c.line_items[0].quantity, 1);
    assert.equal(c.line_items[0].price_data.unit_amount, 4900);
    assert.equal(c.line_items[0].price_data.currency, 'ron');
    assert.equal(c.line_items[0].price_data.recurring.interval, 'year');
    const f = Pl.form(c);
    assert.equal(f.get('line_items[0][price_data][recurring][interval]'), 'year');
    assert.equal((await p('POST', '/plan/portal', {})).status, 404, 'fără abonament încă');

    // webhook: semnătura greșită e refuzată
    const parentId = one("SELECT id FROM parents WHERE email = 'mama@ex.ro'").id;
    const plata = { type: 'checkout.session.completed', data: { object: { client_reference_id: String(parentId), customer: 'cus_1', subscription: 'sub_1', metadata: { parent_id: String(parentId), plan: 'an', copii: String(copii[0]), nr_copii: '1' } } } };
    assert.equal(await webhook(plata, 'alt_secret'), 400);
    assert.equal(one('SELECT abonament FROM parents WHERE id = ?', parentId).abonament, null);
    // plata reușită
    assert.equal(await webhook(plata), 200);
    let row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.equal(row.abonament, 'active');
    assert.equal(row.abonament_plan, 'an');
    assert.equal(row.stripe_customer, 'cus_1');
    assert.equal(row.abonament_copii, 1);
    assert.ok((new Date(row.abonament_pana) - Date.now()) / 864e5 > 30, 'Premium până la capătul perioadei plătite + o zi');
    // ⭐ doar copilul plătit are Premium (fără zilele gratuite ale contului)
    run('UPDATE parents SET premium_until = NULL WHERE id = ?', parentId);
    assert.equal(F.premiumCopil(copii[0]), true);
    assert.equal(F.premiumCopil(copii[1]), false, 'al doilea copil nu e plătit');
    let toti = await p('GET', '/eu');
    assert.deepEqual(toti.body.copii.map((x) => x.premium), [true, false, false, false]);
    eu = toti.body.parinte;
    assert.equal(eu.premium, true, 'contul are Premium (pentru copilul plătit)');
    assert.deepEqual({ ...eu.plan.abonament, pana: null }, { plan: 'an', anulat: false, stare: 'active', pana: null, copii: 1, acoperiti: [copii[0]], schimbare_de_la: null });
    assert.equal((await p('POST', '/plan/plata', { plan: 'an', copii: [copii[1]] })).status, 409, 'același număr de copii: se schimbă copilul, nu abonamentul');
    assert.equal((await p('POST', '/plan/portal', {})).body.url, 'https://billing.stripe.com/p/test');
    // alt copil acoperit, fără plată: o dată la 30 de zile
    assert.equal((await p('PUT', '/plan/copii', { copii: [copii[0], copii[1]] })).status, 400, 'abonamentul e pentru un copil');
    let sc = await p('PUT', '/plan/copii', { copii: [copii[1]] });
    assert.equal(sc.status, 200);
    assert.deepEqual(sc.body.acoperiti, [copii[1]]);
    assert.equal(F.premiumCopil(copii[0]), false);
    assert.equal(F.premiumCopil(copii[1]), true);
    sc = await p('PUT', '/plan/copii', { copii: [copii[0]] });
    assert.equal(sc.status, 400, 'a doua înlocuire abia peste 30 de zile');
    assert.match(sc.body.error, /o dată la 30 de zile/);
    assert.ok((await p('GET', '/eu')).body.parinte.plan.abonament.schimbare_de_la);
    // alt număr de copii: plată nouă, iar abonamentul vechi se oprește singur (partea neconsumată rămâne credit)
    assert.equal((await p('POST', '/plan/plata', { plan: 'an', copii: [copii[0], copii[1]] })).status, 200);
    const plata2 = { type: 'checkout.session.completed', data: { object: { client_reference_id: String(parentId), customer: 'cus_1', subscription: 'sub_2', metadata: { parent_id: String(parentId), plan: 'an', copii: `${copii[0]},${copii[1]}`, nr_copii: '2' } } } };
    assert.equal(await webhook(plata2), 200);
    const oprit = cereri.find((x) => x.metoda === 'DELETE');
    assert.equal(oprit.cale, '/subscriptions/sub_1');
    assert.deepEqual(oprit.date, { prorate: 'true', invoice_now: 'true' });
    row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.equal(row.stripe_sub, 'sub_2');
    assert.equal(row.abonament_copii, 2);
    assert.equal(row.copii_schimbat_la, null, 'abonamentul nou pornește fără termenul de înlocuire');
    assert.deepEqual([0, 1, 2].map((i) => F.premiumCopil(copii[i])), [true, true, false]);
    // mesajul Stripe despre abonamentul vechi, oprit: nu strică nimic
    assert.equal(await webhook({ type: 'customer.subscription.deleted', data: { object: { id: 'sub_1', customer: 'cus_1', status: 'canceled', metadata: { parent_id: String(parentId) } } } }), 200);
    row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.equal(row.stripe_sub, 'sub_2');
    assert.equal(row.abonament, 'active');
    // același mesaj de plată, trimis a doua oară de Stripe: nu oprește nimic în plus
    const opriri = cereri.filter((x) => x.metoda === 'DELETE').length;
    assert.equal(await webhook(plata2), 200);
    assert.equal(cereri.filter((x) => x.metoda === 'DELETE').length, opriri);

    // reînnoire: perioada se mută mai departe
    const peste = Math.floor(Date.now() / 1000) + 400 * 86400;
    assert.equal(await webhook({ type: 'customer.subscription.updated', data: { object: { id: 'sub_2', customer: 'cus_1', status: 'active', current_period_end: peste, metadata: {} } } }), 200);
    row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.ok(row.abonament_pana > new Date((peste) * 1000).toISOString());
    assert.deepEqual([0, 1].map((i) => F.premiumCopil(copii[i])), [true, true], 'reînnoirea nu schimbă copiii acoperiți');

    // anulare: Premium rămâne până la capătul perioadei
    const inainte = row.abonament_pana;
    await webhook({ type: 'customer.subscription.updated', data: { object: { id: 'sub_2', customer: 'cus_1', status: 'active', cancel_at_period_end: true, current_period_end: peste, metadata: {} } } });
    assert.equal((await p('GET', '/eu')).body.parinte.plan.abonament.anulat, true);
    await webhook({ type: 'customer.subscription.deleted', data: { object: { id: 'sub_2', customer: 'cus_1', status: 'canceled', metadata: {} } } });
    row = one('SELECT * FROM parents WHERE id = ?', parentId);
    assert.equal(row.abonament, 'canceled');
    assert.equal(row.abonament_pana, inainte);
    eu = (await p('GET', '/eu')).body.parinte;
    assert.equal(eu.plan.abonament, null);
    assert.equal(eu.premium, true);
    assert.equal(F.premiumCopil(copii[0]), true, 'copilul plătit păstrează Premium până la capătul perioadei');
    assert.equal(F.premiumCopil(copii[2]), false);
  } finally {
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.STRIPE_WEBHOOK_SECRET;
    Pl.setTransport(null);
    server.close();
  }
});
