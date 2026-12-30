'use strict';
// Abonamentul Premium al familiilor, plătit prin Stripe (card, Apple Pay, Google Pay), în lei.
// Prețul de lansare se poate schimba din Render fără cod: PRET_LUNA și PRET_AN (în bani, de ex. 499 = 4,99 lei).
// Cine se abonează la un preț îl păstrează cât timp abonamentul rămâne activ.
// Înainte de plată, fiecare familie poate încerca Premium 7 zile gratuit, o singură dată, fără card.
// ⭐ Premium se plătește PE COPIL (Flavian, 30.12.2026); părintele alege copiii Premium:
//  - cât ține promoția (PROMOTIE pornită, implicit): fiecare copil costă prețul promoțional întreg (PRET_LUNA / PRET_AN),
//    fără reduceri pentru frați (3 copii = 3 × 4,99 lei);
//  - după promoție (PROMOTIE=nu în Render): prețul standard (PRET_LUNA_INTREG / PRET_AN_INTREG) pe copil, cu reducerile
//    pentru frați: al doilea copil −25%, al treilea și următorii −40%.
// Zilele gratuite ale contului (bun venit, încercarea, codul after-school-ului, zilele date de noi) acoperă toți copiii.
const crypto = require('node:crypto');
const { one, all, run, log, tx } = require('./db');

const ZILE_PROBA = 7;
const STRIPE = 'https://api.stripe.com/v1';
const MAX_COPII = 8; // ca la POST /api/familie/copii
const REDUCERI = [0, 25, 40]; // %: primul copil, al doilea, al treilea și următorii (doar la prețul standard)
const ZILE_SCHIMBARE = 30; // copilul acoperit se poate înlocui cu altul o dată la 30 de zile (un loc liber se umple oricând)
const ACTIVE = ['active', 'trialing', 'past_due'];

const nr = (v, implicit) => (Number.isInteger(Number(v)) && Number(v) > 0 ? Number(v) : implicit);
function preturi() {
  return {
    luna: { bani: nr(process.env.PRET_LUNA, 499), intreg: nr(process.env.PRET_LUNA_INTREG, 2900), interval: 'month', nume: 'lunar' },
    an: { bani: nr(process.env.PRET_AN, 4900), intreg: nr(process.env.PRET_AN_INTREG, 19900), interval: 'year', nume: 'anual' },
  };
}
/** Promoția de lansare: pornită până când în Render se pune PROMOTIE=nu. */
const promotie = () => !['nu', '0', 'false'].includes(String(process.env.PROMOTIE || '').trim().toLowerCase());
/** Prețul fiecărui copil, în ordine (primul, al doilea, …, al optulea), în bani întregi, cu reducerea lui. */
function preturiCopii(plan) {
  const P = preturi()[plan];
  const promo = promotie();
  const baza = promo ? P.bani : P.intreg;
  return Array.from({ length: MAX_COPII }, (_, i) => {
    const reducere = promo ? 0 : REDUCERI[Math.min(i, REDUCERI.length - 1)];
    return { bani: Math.round((baza * (100 - reducere)) / 100), reducere };
  });
}
/** Cât costă n copii, pe lună sau pe an, în bani. */
const totalCopii = (plan, n) => preturiCopii(plan).slice(0, n).reduce((a, x) => a + x.bani, 0);
/** Rândurile din plata Stripe: în promoție un rând „pe copil” × n; altfel primul copil, al doilea (−25%), restul (−40%). */
function liniiPlata(plan, n) {
  const P = preturi()[plan];
  const pc = preturiCopii(plan);
  const linie = (quantity, bani, nume) => ({ quantity, price_data: { currency: 'ron', unit_amount: bani, recurring: { interval: P.interval }, product_data: { name: `sKOOLplay Premium, ${nume} (${P.nume})` } } });
  if (promotie()) return [linie(n, pc[0].bani, 'pe copil')];
  const l = [linie(1, pc[0].bani, 'primul copil')];
  if (n >= 2) l.push(linie(1, pc[1].bani, `al doilea copil, −${pc[1].reducere}%`));
  if (n >= 3) l.push(linie(n - 2, pc[2].bani, `al treilea copil și următorii, −${pc[2].reducere}%`));
  return l;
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
/** Copiii aleși (id-uri), verificați: din contul părintelui, fără dubluri, 1–8. */
function copiiAlesi(parent, lista) {
  const ids = [...new Set([].concat(lista ?? []).map(Number).filter((x) => Number.isInteger(x) && x > 0))];
  const din = new Set(all('SELECT f.student_id FROM family_children f JOIN students s ON s.id = f.student_id WHERE f.parent_id = ? AND s.active = 1', parent.id).map((r) => r.student_id));
  if (ids.some((id) => !din.has(id))) throw Object.assign(new Error('Alegeți doar copii din contul dumneavoastră.'), { status: 400, expose: true });
  return ids.slice(0, MAX_COPII);
}
async function pornestePlata(parent, plan, copii) {
  const n = copii.length;
  const meta = { parent_id: String(parent.id), plan, copii: copii.join(','), nr_copii: String(n), promotie: promotie() ? '1' : '0' };
  const date = {
    mode: 'subscription',
    client_reference_id: String(parent.id),
    success_url: `${adresa()}/familie?plata=ok`,
    cancel_url: `${adresa()}/familie?plata=anulata`,
    locale: 'ro',
    allow_promotion_codes: 'true',
    line_items: liniiPlata(plan, n),
    subscription_data: { metadata: meta },
    metadata: meta,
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
const idsDin = (text) => String(text || '').split(',').map(Number).filter((x) => Number.isInteger(x) && x > 0);
/**
 * Abonamentul plătit: până când e plătit (`abonament_pana`) și câți copii. Copiii acoperiți se scriu doar la plata
 * nouă (checkout), din metadata; reînnoirile nu-i schimbă (părintele poate înlocui un copil din aplicație).
 * nou = abonamentul înlocuiește unul vechi (alt număr de copii sau alt plan): data plătită e a celui nou.
 */
function aplicaAbonament(p, sub, { copii = null, nou = false } = {}) {
  const activ = ACTIVE.includes(sub.status);
  const sf = sfarsitPerioada(sub);
  // o zi în plus, ca reînnoirea să aibă timp să ajungă înainte să se oprească Premium
  const pana = activ && sf ? new Date(sf * 1000 + 864e5).toISOString() : null;
  // la anulare nu tăiem nimic: Premium rămâne până la capătul perioadei deja plătite
  const actual = p.abonament_pana || '';
  const nr = Number(sub.metadata?.nr_copii) || null;
  tx(() => {
    run(
      'UPDATE parents SET stripe_customer = COALESCE(?, stripe_customer), stripe_sub = ?, abonament = ?, abonament_plan = COALESCE(?, abonament_plan), abonament_anulat = ?, abonament_pana = ?, abonament_copii = COALESCE(?, abonament_copii) WHERE id = ?',
      sub.customer || null,
      sub.id,
      sub.status,
      sub.metadata?.plan || null,
      sub.cancel_at_period_end ? 1 : 0,
      pana && (nou || pana > actual) ? pana : p.abonament_pana,
      nr,
      p.id,
    );
    if (copii) {
      run('DELETE FROM premium_copii WHERE parent_id = ?', p.id);
      for (const id of copii) run('INSERT OR IGNORE INTO premium_copii (parent_id, student_id) SELECT parent_id, student_id FROM family_children WHERE parent_id = ? AND student_id = ?', p.id, id);
      run('UPDATE parents SET copii_schimbat_la = NULL WHERE id = ?', p.id);
    }
  });
}
/** Abonamentul vechi, înlocuit de unul nou: se oprește acum; partea neconsumată rămâne credit la Stripe, pentru plățile următoare. */
async function opresteVechi(subId, parentId) {
  try {
    await stripe('DELETE', `/subscriptions/${subId}`, { prorate: 'true', invoice_now: 'true' });
    log(null, null, 'abonament premium inlocuit', { parent: parentId, vechi: subId });
  } catch (e) {
    // nu pierdem plata nouă; abonamentul vechi trebuie oprit de mână din Stripe (îl vedem în jurnal)
    console.error('[stripe] abonamentul vechi nu s-a oprit', subId, e.message);
    log(null, null, 'abonament premium vechi NEOPRIT', { parent: parentId, vechi: subId });
  }
}

async function eveniment(ev) {
  const o = ev.data?.object || {};
  if (ev.type === 'checkout.session.completed') {
    const p = parinteDin(o);
    if (!p) return false;
    if (o.customer) run('UPDATE parents SET stripe_customer = ? WHERE id = ?', o.customer, p.id);
    if (o.subscription) {
      const sub = typeof o.subscription === 'object' ? o.subscription : await stripe('GET', `/subscriptions/${o.subscription}`);
      const meta = { ...(o.metadata || {}), ...(sub.metadata || {}) };
      const vechi = one('SELECT * FROM parents WHERE id = ?', p.id);
      // un abonament nou cât e activ altul (alt număr de copii sau alt plan): cel vechi se oprește
      const inlocuit = vechi.stripe_sub && vechi.stripe_sub !== sub.id && ACTIVE.includes(vechi.abonament) ? vechi.stripe_sub : null;
      // fără lista copiilor (plată dinainte de 30.12.2026): copiii acoperiți rămân cei de până acum
      aplicaAbonament(vechi, { ...sub, metadata: meta }, { copii: meta.copii ? idsDin(meta.copii) : null, nou: !!inlocuit });
      if (inlocuit) await opresteVechi(inlocuit, p.id);
    }
    log(null, null, 'abonament premium familie', { parent: p.id, plan: o.metadata?.plan, copii: o.metadata?.nr_copii });
    return true;
  }
  if (ev.type.startsWith('customer.subscription.')) {
    const p = parinteDin(o);
    if (!p) return false;
    // mesaj despre alt abonament decât cel de acum (de ex. cel vechi, înlocuit): nu schimbă nimic
    if (p.stripe_sub && o.id && o.id !== p.stripe_sub && ACTIVE.includes(p.abonament)) return true;
    aplicaAbonament(p, ev.type === 'customer.subscription.deleted' ? { ...o, status: 'canceled' } : o);
    return true;
  }
  return false;
}

/** Copiii acoperiți acum de abonamentul plătit al părintelui (doar cei încă în cont). */
const acoperiti = (parentId) => all('SELECT pc.student_id FROM premium_copii pc JOIN family_children f ON f.parent_id = pc.parent_id AND f.student_id = pc.student_id WHERE pc.parent_id = ?', parentId).map((r) => r.student_id);
/** De când se poate înlocui un copil acoperit cu altul (null = de acum). */
function schimbareDeLa(p) {
  if (!p.copii_schimbat_la) return null;
  const t = Date.parse(p.copii_schimbat_la) + ZILE_SCHIMBARE * 864e5;
  return t > Date.now() ? new Date(t).toISOString() : null;
}
/**
 * Părintele schimbă copiii acoperiți, cu același abonament (fără plată nouă): un loc liber se umple oricând,
 * iar un copil acoperit se înlocuiește cu altul o dată la 30 de zile. Pentru mai mulți copii: abonament nou.
 */
function schimbaCopii(p, lista) {
  const ab = stare(p).abonament;
  const gresit = (m) => Object.assign(new Error(m), { status: 400, expose: true });
  if (!ab) throw gresit('Nu aveți un abonament activ.');
  const ids = copiiAlesi(p, lista);
  if (ids.length > ab.copii) throw gresit(`Abonamentul este pentru ${ab.copii === 1 ? 'un copil' : `${ab.copii} copii`}. Pentru mai mulți copii, alegeți „Schimbă abonamentul”.`);
  const scosi = ab.acoperiti.filter((id) => !ids.includes(id));
  const deLa = schimbareDeLa(p);
  if (scosi.length && deLa) throw gresit(`Copilul acoperit se poate înlocui cu altul o dată la ${ZILE_SCHIMBARE} de zile. Următoarea schimbare se poate face de pe ${new Date(deLa).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', timeZone: 'Europe/Bucharest' })}.`);
  tx(() => {
    for (const id of scosi) run('DELETE FROM premium_copii WHERE parent_id = ? AND student_id = ?', p.id, id);
    for (const id of ids) run('INSERT OR IGNORE INTO premium_copii (parent_id, student_id) VALUES (?, ?)', p.id, id);
    if (scosi.length) run('UPDATE parents SET copii_schimbat_la = ? WHERE id = ?', new Date().toISOString(), p.id);
  });
  log(null, null, 'premium copii schimbati', { parent: p.id, copii: ids, scosi });
  return acoperiti(p.id);
}

/** Ce vede părintele despre plan. */
function stare(p) {
  const activ = p.abonament && ACTIVE.includes(p.abonament);
  const ac = activ ? acoperiti(p.id) : [];
  return {
    plata: configurat(),
    preturi: preturi(),
    // ⭐ pe copil: prețul fiecăruia, în ordine (primul, al doilea, …), lunar și anual; în promoție fără reduceri
    promotie: promotie(),
    pe_copil: { luna: preturiCopii('luna'), an: preturiCopii('an') },
    zile_schimbare: ZILE_SCHIMBARE,
    proba: !p.proba_folosita,
    zile_proba: ZILE_PROBA,
    // cele 7 zile de bun venit, cât țin: câte zile mai sunt (cu ziua de azi)
    bun_venit: p.proba_inscriere && !p.abonament && p.premium_until > new Date().toISOString()
      ? { pana: p.premium_until, zile: Math.max(1, Math.ceil((Date.parse(p.premium_until) - Date.now()) / 864e5)) }
      : null,
    abonament: activ
      ? { plan: p.abonament_plan, anulat: !!p.abonament_anulat, stare: p.abonament, pana: p.abonament_pana || null, copii: p.abonament_copii || Math.max(1, ac.length), acoperiti: ac, schimbare_de_la: schimbareDeLa(p) }
      : null,
  };
}

module.exports = { ZILE_PROBA, MAX_COPII, REDUCERI, preturi, promotie, preturiCopii, totalCopii, liniiPlata, configurat, setTransport, form, incepeProba, probaLaInscriere, copiiAlesi, pornestePlata, portal, semnaturaBuna, eveniment, stare, schimbaCopii, acoperiti };
