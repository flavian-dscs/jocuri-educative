'use strict';
// Abonamentul Premium al familiilor, plătit prin Stripe (card, Apple Pay, Google Pay), în lei.
// Prețul de lansare se poate schimba din Render fără cod: PRET_LUNA și PRET_AN (în bani, de ex. 499 = 4,99 lei).
// Cine se abonează la un preț îl păstrează cât timp abonamentul rămâne activ.
// Înainte de plată, fiecare familie poate încerca Premium 7 zile gratuit, o singură dată, fără card.
const crypto = require('node:crypto');
const { one, run, log } = require('./db');

const ZILE_PROBA = 7;
const STRIPE = 'https://api.stripe.com/v1';

const nr = (v, implicit) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : implicit);
function preturi() {
  return {
    luna: { bani: nr(process.env.PRET_LUNA, 499), intreg: nr(process.env.PRET_LUNA_INTREG, 2900), interval: 'month', nume: 'lunar' },
    an: { bani: nr(process.env.PRET_AN, 4900), intreg: nr(process.env.PRET_AN_INTREG, 19900), interval: 'year', nume: 'anual' },
  };
}
const configurat = () => !!process.env.STRIPE_SECRET_KEY;
const adresa = () => (process.env.PUBLIC_URL || 'https://jocuri.dscs.ro').replace(/\/$/, '');

// ---------- legătura cu Stripe (înlocuibilă în teste) ----------
let transport = null;
function setTransport(fn) {
  transport = fn;
}
/** Transformă un obiect în formatul cerut de Stripe: a[b][0][c]=… */
function form(o, prefix = '', out = new URLSearchParams()) {
  for (const [k, v] of Object.entries(o)) {
    if (v == null) continue;
    const cheie = prefix ? `${prefix}[${k}]` : k;
    if (typeof v === 'object') form(v, cheie, out);
    else out.append(cheie, String(v));
  }
  return out;
}
async function stripe(metoda, cale, date) {
  if (transport) return transport(metoda, cale, date);
  const res = await fetch(STRIPE + cale, {
    method: metoda,
    headers: { Authorization: `Bearer ${process.env.STRIPE_SECRET_KEY}`, 'Content-Type': 'application/x-www-form-urlencoded' },
    body: date ? form(date).toString() : undefined,
  });
  const d = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error('[stripe]', res.status, d.error?.message);
    throw Object.assign(new Error('Plata nu a putut fi pornită acum. Încercați din nou peste puțin timp.'), { status: 502, expose: true });
  }
  return d;
}

// ---------- încercarea gratuită ----------
function incepeProba(parent) {
  if (parent.proba_folosita) return null;
  const acum = Date.now();
  const deLa = parent.premium_until && parent.premium_until > new Date(acum).toISOString() ? new Date(parent.premium_until).getTime() : acum;
  const pana = new Date(deLa + ZILE_PROBA * 864e5).toISOString();
  run('UPDATE parents SET premium_until = ?, proba_folosita = 1 WHERE id = ?', pana, parent.id);
  log(null, null, 'proba premium familie', { parent: parent.id });
  return pana;
}

/**
 * Contul nou primește singur 7 zile de Premium (când e pornită proba la înscriere, vezi familie.js).
 * Ține locul încercării cu buton: o familie are o singură dată cele 7 zile gratuite.
 */
function probaLaInscriere(parentId) {
  if (!require('./familie').probaLaInscriere()) return null;
  const pana = new Date(Date.now() + ZILE_PROBA * 864e5).toISOString();
  run('UPDATE parents SET premium_until = ?, proba_folosita = 1, proba_inscriere = 1 WHERE id = ?', pana, parentId);
  log(null, null, 'premium 7 zile la inscriere', { parent: parentId });
  return pana;
}

// ---------- plata ----------
async function pornestePlata(parent, plan) {
  const P = preturi()[plan];
  const date = {
    mode: 'subscription',
    client_reference_id: String(parent.id),
    success_url: `${adresa()}/familie?plata=ok`,
    cancel_url: `${adresa()}/familie?plata=anulata`,
    locale: 'ro',
    allow_promotion_codes: 'true',
    line_items: [{ quantity: 1, price_data: { currency: 'ron', unit_amount: P.bani, recurring: { interval: P.interval }, product_data: { name: `sKOOLplay Premium (${P.nume})` } } }],
    subscription_data: { metadata: { parent_id: String(parent.id), plan } },
    metadata: { parent_id: String(parent.id), plan },
  };
  if (parent.stripe_customer) date.customer = parent.stripe_customer;
  else date.customer_email = parent.email;
  const s = await stripe('POST', '/checkout/sessions', date);
  return s.url;
}

async function portal(parent) {
  if (!parent.stripe_customer) return null;
  const s = await stripe('POST', '/billing_portal/sessions', { customer: parent.stripe_customer, return_url: `${adresa()}/familie` });
  return s.url;
}

// ---------- mesajele de la Stripe (webhook) ----------
/** Verifică semnătura Stripe-Signature (t=…,v1=…), cu toleranță de 5 minute. */
function semnaturaBuna(corp, antet, secret = process.env.STRIPE_WEBHOOK_SECRET) {
  if (!secret || !antet) return false;
  const parti = Object.fromEntries(String(antet).split(',').map((x) => x.split('=')).filter((x) => x.length === 2).map(([k, v]) => [k.trim(), v]));
  const v1 = String(antet).split(',').filter((x) => x.trim().startsWith('v1=')).map((x) => x.trim().slice(3));
  const t = Number(parti.t);
  if (!t || !v1.length || Math.abs(Date.now() / 1000 - t) > 300) return false;
  const asteptat = crypto.createHmac('sha256', secret).update(`${t}.${corp}`).digest('hex');
  return v1.some((s) => s.length === asteptat.length && crypto.timingSafeEqual(Buffer.from(s), Buffer.from(asteptat)));
}

const sfarsitPerioada = (sub) => sub.current_period_end ?? sub.items?.data?.[0]?.current_period_end ?? null;
function parinteDin(obj) {
  const id = Number(obj.metadata?.parent_id || obj.client_reference_id);
  if (id) return one('SELECT * FROM parents WHERE id = ?', id);
  if (obj.customer) return one('SELECT * FROM parents WHERE stripe_customer = ?', obj.customer);
  return null;
}
function aplicaAbonament(p, sub) {
  const activ = ['active', 'trialing', 'past_due'].includes(sub.status);
  const sf = sfarsitPerioada(sub);
  // o zi în plus, ca reînnoirea să aibă timp să ajungă înainte să se oprească Premium
  const pana = activ && sf ? new Date(sf * 1000 + 864e5).toISOString() : null;
  // la anulare nu tăiem nimic: Premium rămâne până la capătul perioadei deja plătite
  const actual = p.premium_until || '';
  run(
    'UPDATE parents SET stripe_customer = COALESCE(?, stripe_customer), stripe_sub = ?, abonament = ?, abonament_plan = COALESCE(?, abonament_plan), abonament_anulat = ?, premium_until = ? WHERE id = ?',
    sub.customer || null,
    sub.id,
    sub.status,
    sub.metadata?.plan || null,
    sub.cancel_at_period_end ? 1 : 0,
    pana && pana > actual ? pana : p.premium_until,
    p.id,
  );
}

async function eveniment(ev) {
  const o = ev.data?.object || {};
  if (ev.type === 'checkout.session.completed') {
    const p = parinteDin(o);
    if (!p) return false;
    if (o.customer) run('UPDATE parents SET stripe_customer = ? WHERE id = ?', o.customer, p.id);
    if (o.subscription) {
      const sub = typeof o.subscription === 'object' ? o.subscription : await stripe('GET', `/subscriptions/${o.subscription}`);
      aplicaAbonament(one('SELECT * FROM parents WHERE id = ?', p.id), { ...sub, metadata: { ...(o.metadata || {}), ...(sub.metadata || {}) } });
    }
    log(null, null, 'abonament premium familie', { parent: p.id, plan: o.metadata?.plan });
    return true;
  }
  if (ev.type.startsWith('customer.subscription.')) {
    const p = parinteDin(o);
    if (!p) return false;
    aplicaAbonament(p, ev.type === 'customer.subscription.deleted' ? { ...o, status: 'canceled' } : o);
    return true;
  }
  return false;
}

/** Ce vede părintele despre plan. */
function stare(p) {
  return {
    plata: configurat(),
    preturi: preturi(),
    proba: !p.proba_folosita,
    zile_proba: ZILE_PROBA,
    // cele 7 zile de bun venit, cât țin: câte zile mai sunt (cu ziua de azi)
    bun_venit: p.proba_inscriere && !p.abonament && p.premium_until > new Date().toISOString()
      ? { pana: p.premium_until, zile: Math.max(1, Math.ceil((Date.parse(p.premium_until) - Date.now()) / 864e5)) }
      : null,
    abonament: p.abonament && ['active', 'trialing', 'past_due'].includes(p.abonament) ? { plan: p.abonament_plan, anulat: !!p.abonament_anulat, stare: p.abonament } : null,
  };
}

module.exports = { ZILE_PROBA, preturi, configurat, setTransport, form, incepeProba, probaLaInscriere, pornestePlata, portal, semnaturaBuna, eveniment, stare };
