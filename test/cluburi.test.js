'use strict';
// 🎓 Cluburile after-school-ului (A2): kiturile pe săptămâni (toate șase cu 8 ședințe; un club pornit cu 6 rămâne cu 6), pornirea pentru
// o grupă sau pentru copii aleși, bifa „✓ Am făcut ședința”, săptămâna la care a ajuns clubul, mesajul către familii (prin
// anunțuri și notificări), rolurile (administratorul și animatorii; recepția, contabilitatea și alt after-school: 403),
// rândul de pe pagina familiei, diplomele (aceeași pentru toți, după ultima ședință) și demo-ul (șahul la săptămâna 3).
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp, ensureSuperadmin } = require('../server/index');
const { one, all, run } = require('../server/db');
const { hashPassword } = require('../server/auth');
const G = require('../server/gradinita');
const KC = require('../server/as-cluburi');
const { KITURI, KIT, PARTI } = require('../server/date/kituri-club');
const IDEI = new Set(require('../server/idei-after-school').ACTIVITATI.map((a) => a.id));

const fara = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const CLASAMENT = /\b(clasament\w*|castigator\w*|castigatoare|invingator\w*|campion\w*|podium\w*|medali\w*|primul loc|locul (i|1|intai)|cel mai bun|cei mai buni|cea mai buna|cel mai rapid|cei mai rapizi|punctaj\w*|scor\w*|premiul? (i|1|intai))\b/;

test('kiturile: toate șase au câte 8 ședințe complete; toate câmpurile, 45–60 de minute, fără sedilă, fără clasament', () => {
  assert.deepEqual(KITURI.map((k) => k.id), ['sah', 'exploratori', 'teatru', 'ingineri', 'bunici', 'piese']);
  assert.equal(KIT.sah.sedinte.length, 8);
  assert.ok(KIT.sah.complet);
  for (const k of KITURI) {
    assert.equal(k.sedinte.length, 8, `${k.id}: ${k.sedinte.length} ședințe`);
    assert.ok(k.complet, `${k.id}: complet`);
    // încheierea (a 8-a): pentru familii sau colegi, fără câștigători, aceeași diplomă pentru toți
    const fin = k.sedinte.at(-1);
    assert.match(fara(fin.scop), /toti primesc aceeasi diploma de participare/, `${k.id}: încheierea`);
    if (k.id !== 'sah') {
      assert.match(fara(fin.scop), /nu e un concurs/, `${k.id}: încheierea nu e concurs`);
      assert.match(fara(fin.scop), /familii/, `${k.id}: încheierea e pentru familii`);
      assert.ok(fin.materiale.some((m) => /diplomele de participare/.test(m)), `${k.id}: diplomele la încheiere`);
      // un club pornit cu 6 ședințe are primele 5 și încheierea: încheierea nu trimite la ședințele 6–7
      for (const s6 of k.sedinte.slice(5, 7)) assert.ok(!JSON.stringify(fin).includes(s6.titlu), `${k.id}: încheierea pomenește „${s6.titlu}”`);
    }
    assert.ok(k.emoji && k.emoji.length <= 4, `${k.id}.emoji`);
    for (const c of ['nume', 'scurt', 'pentru', 'durata', 'despre', 'sursa', 'diploma']) assert.ok(typeof k[c] === 'string' && k[c].length > 3, `${k.id}.${c}`);
    assert.ok(k.materiale.length >= 2, `${k.id}: materialele clubului`);
    assert.ok(/^a [a-zăîâșț]/.test(k.diploma) && /\.$/.test(k.diploma), `${k.id}: textul diplomei continuă „a participat…”`);
    k.sedinte.forEach((s, i) => {
      const u = `${k.id}/${s.nr}`;
      assert.equal(s.nr, i + 1, u);
      assert.ok(s.titlu?.length >= 4, `${u}.titlu`);
      for (const c of ['scop', 'fara_ecran', 'mici', 'mari', 'familie']) assert.ok(typeof s[c] === 'string' && s[c].length >= 10, `${u}.${c}`);
      assert.ok(s.materiale.length >= 1 && s.materiale.every((m) => m.length > 3), `${u}: materiale`);
      assert.deepEqual(s.plan.map((p) => p.parte), ['incalzire', 'activitate', 'joc', 'incheiere'], `${u}: planul`);
      for (const p of s.plan) assert.ok(PARTI[p.parte] && p.minute >= 5 && p.text.length >= 20, `${u}: ${p.parte}`);
      const minute = s.plan.reduce((n, p) => n + p.minute, 0);
      assert.ok(minute >= 45 && minute <= 60, `${u}: ${minute} de minute`);
      assert.ok(s.ecran && s.ecran.text.length >= 10, `${u}: ce e pe ecran`);
      assert.ok(s.familie.length <= 300, `${u}: mesajul pentru familii e scurt (${s.familie.length})`);
      for (const id of s.idei) assert.ok(IDEI.has(id), `${u}: ideea ${id} nu există`);
      assert.ok(/(ți|ați|eți|iți)(?![a-zăâîșț])|Acasă|dumneavoastră| vă /.test(s.familie), `${u}: mesajul se adresează familiei cu „dumneavoastră”`);
    });
    const text = JSON.stringify(k);
    assert.ok(!/[şţŞŢ]/.test(text), `${k.id}: diacritice cu sedilă`);
    assert.ok(!CLASAMENT.test(fara(text)), `${k.id}: cuvânt de clasament: ${fara(text).match(CLASAMENT)?.[0]}`);
    assert.ok(!/\b(sange|mort\w*|moarte|ucid\w*|arma\w*|craciun|paste|pastele)\b/.test(fara(text)), `${k.id}: cuvânt nepotrivit`);
    assert.ok(!/🤖/.test(text), `${k.id}: Kooli nu e robot`);
  }
  // șahul: lecțiile și problemele de pe ecran există; turneul final e fără clasament, cu diploma pentru toți
  const S = KIT.sah;
  assert.ok(S.sedinte.every((s) => s.ecran.arata), 'fiecare ședință de șah are ceva de deschis pe proiector');
  const final = S.sedinte.at(-1);
  assert.match(final.titlu, /turneu/i);
  assert.match(fara(final.scop), /toti primesc aceeasi diploma de participare/);
  assert.match(fara(final.scop), /nu se noteaza rezultatele/);
});

test('șahul pe proiector: lecțiile și problemele există în Școala de șah și au răspuns', async () => {
  const Sc = await import('../public/js/sah-scoala.mjs');
  const P = await import('../public/js/sah-probleme.mjs');
  const R = await import('../public/js/sah-reguli.mjs');
  for (const s of KIT.sah.sedinte) {
    const a = s.ecran.arata;
    for (const id of a.lectii || []) assert.ok(Sc.LECTIE[id], `${s.nr}: lecția ${id}`);
    if (a.probleme) assert.ok(P.PROBLEME[a.probleme.nivel - 1]?.length >= a.probleme.cate, `${s.nr}: problemele de nivel ${a.probleme.nivel}`);
    if (a.tip === 'probleme') assert.ok(a.probleme && !a.lectii, `${s.nr}: doar probleme`);
  }
  // fiecare problemă de pe nivelurile folosite are o mutare bună (pe care o arată „👀 Arată răspunsul”)
  const niveluri = new Set(KIT.sah.sedinte.map((s) => s.ecran.arata.probleme?.nivel).filter(Boolean));
  for (const n of niveluri) {
    for (const [fen, tip] of P.PROBLEME[n - 1].slice(0, 30)) {
      const pp = { tip, poz: { fen } };
      assert.ok(R.legale(Sc.pozitie(pp)).some((m) => Sc.verifica(pp, { de: m.de, la: m.la, promo: m.promo })), `nivelul ${n}: ${fen}`);
    }
  }
  // modulul de proiector e încărcat la nevoie și nu e în pornirea portalului
  const portal = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'portal.js'), 'utf8');
  assert.match(portal, /import\('\.\/cluburi\.js'\)/);
  assert.ok(!/from '\.\/cluburi/.test(portal));
  const cl = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', 'cluburi.js'), 'utf8');
  assert.match(cl, /import\('\.\/cluburi-ecran\.js'\)/);
  for (const f of ['cluburi.js', 'cluburi-ecran.js']) assert.ok(!/speechSynthesis|SpeechSynthesis/.test(fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'centru', f), 'utf8')), `${f}: fără voce sintetizată`);
});

test('cluburile: pornirea, bifa, săptămâna, mesajul către familii, rolurile, pagina familiei, diplomele, demo-ul', async () => {
  ensureSuperadmin();
  const server = createApp().listen(0);
  await new Promise((r) => server.once('listening', r));
  const root = `http://localhost:${server.address().port}`;
  const sesiune = () => {
    let cookie = '';
    return async (method, url, body) => {
      const res = await fetch(root + url, { method, headers: { 'Content-Type': 'application/json', cookie, 'X-Forwarded-For': `10.9.0.${Math.floor(Math.random() * 250)}` }, body: body && JSON.stringify(body) });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const text = await res.text();
      let json = null;
      try { json = JSON.parse(text); } catch {}
      return { status: res.status, body: json, text };
    };
  };
  const cont = (email, nume, orgId, rol) => {
    const id = Number(run("INSERT INTO users (email, name, password_hash, must_change_password, acord_la) VALUES (?, ?, ?, 0, datetime('now'))", email, nume, hashPassword('parola123')).lastInsertRowid);
    if (orgId) run('INSERT INTO org_members (org_id, user_id, role) VALUES (?, ?, ?)', orgId, id, rol);
    return id;
  };
  const intra = async (email) => { const s = sesiune(); assert.equal((await s('POST', '/api/auth/login', { email, password: 'parola123' })).status, 200); return s; };
  try {
    const orgId = Number(run("INSERT INTO organizations (name, type, demo) VALUES ('After-school Cluburi', 'after_school', 1)").lastInsertRowid);
    const alt = Number(run("INSERT INTO organizations (name, type, demo) VALUES ('Alt after-school', 'after_school', 1)").lastInsertRowid);
    const g = { id: orgId, tip: 'after_school' };
    const anim = cont('anim@kc.ro', 'Andreea Animator', orgId, 'profesor');
    const anim2 = cont('anim2@kc.ro', 'Bogdan Animator', orgId, 'profesor');
    cont('adm@kc.ro', 'Ana Administrator', orgId, 'director');
    cont('rec@kc.ro', 'Radu Recepție', orgId, 'secretariat');
    cont('ctb@kc.ro', 'Corina Contabil', orgId, 'contabilitate');
    cont('adm@alt.ro', 'Alt Administrator', alt, 'director');
    const gr = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(g, { nume: 'Grupa Șahiștilor', educatoare: [anim] }).id);
    const gr2 = one('SELECT * FROM gr_grupe WHERE id = ?', G.salveazaGrupa(g, { nume: 'Grupa a doua', educatoare: [anim2] }).id);
    const copii = ['Iustina', 'Zenovia', 'Ambrozie', 'Filofteia'].map((p, i) => G.adaugaCopil(g, gr, { prenume: p, nume: `Vartolomeu${i}`, clasa: i }));
    const strain = G.adaugaCopil(g, gr2, { prenume: 'Teodosie', nume: 'Străinul', clasa: 3 });

    const A = await intra('anim@kc.ro');
    const A2 = await intra('anim2@kc.ro');
    const ADM = await intra('adm@kc.ro');
    const REC = await intra('rec@kc.ro');
    const CTB = await intra('ctb@kc.ro');
    const ALT = await intra('adm@alt.ro');
    const url = `/api/after-school/${orgId}/kituri`;

    // lista: kiturile, grupele și copiii animatorului (doar ai grupei lui)
    let r = await A('GET', url);
    assert.equal(r.status, 200);
    assert.equal(r.body.kituri.length, 6);
    assert.deepEqual(r.body.grupe.map((x) => x.nume), ['Grupa Șahiștilor']);
    assert.ok(!r.body.copii.some((c) => c.nume.includes('Teodosie')));
    assert.equal(r.body.poate.din_optional, false);
    assert.equal((await A('GET', `${url}/fise/sah`)).body.kit.sedinte.length, 8);
    assert.equal((await A('GET', `${url}/fise/nu-exista`)).status, 404);

    // rolurile: recepția, contabilitatea și alt after-school nu au acces
    for (const S of [REC, CTB]) {
      assert.equal((await S('GET', url)).status, 403);
      assert.equal((await S('POST', url, { kit: 'sah', grupa_id: gr.id })).status, 403);
    }
    assert.equal((await ALT('GET', url)).status, 403);
    assert.equal((await sesiune()('GET', url)).status, 401);
    // grădinița nu are cluburi
    assert.equal((await ADM('GET', `/api/gradinita/${orgId}/kituri`)).status, 404);

    // pornirea: kitul și grupa trebuie să fie bune; animatorul nu pornește pentru grupa altuia
    assert.equal((await A('POST', url, { kit: 'nu-exista', grupa_id: gr.id })).status, 400);
    assert.equal((await A('POST', url, { kit: 'sah' })).status, 400);
    assert.equal((await A('POST', url, { kit: 'sah', grupa_id: gr2.id })).status, 403);
    assert.equal((await A('POST', url, { kit: 'sah', copii: [strain.id] })).status, 403, 'copil din altă grupă');
    r = await A('POST', url, { kit: 'sah', grupa_id: gr.id });
    assert.equal(r.status, 201);
    const id = r.body.id;
    assert.equal(r.body.club.saptamana, 1);
    assert.equal(r.body.club.copii, 4);
    assert.equal(r.body.sedinte.length, 8);
    assert.ok(r.body.kit.sedinte[0].idei[0].titlu, 'ideile vin cu titlul și pașii');

    // celălalt animator nu vede clubul; administratorul îl vede; alt after-school primește 403
    assert.equal((await A2('GET', `${url}/${id}`)).status, 403);
    assert.deepEqual((await A2('GET', url)).body.cluburi, []);
    assert.equal((await ADM('GET', `${url}/${id}`)).status, 200);
    assert.equal((await ALT('GET', `/api/after-school/${alt}/kituri/${id}`)).status, 404);
    assert.equal((await REC('PUT', `${url}/${id}/sedinte/1`, { facuta: true })).status, 403);
    assert.equal((await A2('PUT', `${url}/${id}/sedinte/1`, { facuta: true })).status, 403);

    // bifa și progresul: 1 și 2 făcute → săptămâna 3 din 8; debifarea întoarce
    assert.equal((await A('PUT', `${url}/${id}/sedinte/9`, { facuta: true })).status, 404);
    r = await A('PUT', `${url}/${id}/sedinte/1`, { facuta: true });
    assert.equal(r.status, 200);
    assert.ok(r.body.sedinte[0].facuta_la && r.body.sedinte[0].facuta_de === 'Andreea Animator');
    r = await A('PUT', `${url}/${id}/sedinte/2`, { facuta: true });
    assert.deepEqual([r.body.club.saptamana, r.body.club.facute, r.body.club.gata], [3, 2, false]);
    r = await A('PUT', `${url}/${id}/sedinte/2`, { facuta: false });
    assert.equal(r.body.club.saptamana, 2);
    r = await A('PUT', `${url}/${id}/sedinte/2`, { facuta: true });
    assert.equal(r.body.club.saptamana, 3);

    // diplomele: abia după ultima ședință
    assert.equal((await A('GET', `${url}/${id}/diploma`)).status, 400);

    // mesajul săptămânii: anunțul grupei (o singură dată pe ședință), cu notificările familiilor
    r = await A('POST', `${url}/${id}/sedinte/2/mesaj`, {});
    assert.equal(r.status, 200);
    assert.equal(r.body.sedinte[1].mesaj, KIT.sah.sedinte[1].familie);
    assert.equal((await A('POST', `${url}/${id}/sedinte/2/mesaj`, {})).status, 409);
    const anunt = one("SELECT * FROM gr_anunturi WHERE org_id = ? AND grupa_id = ? AND titlu LIKE '♟️ Clubul de șah%'", orgId, gr.id);
    assert.equal(anunt.titlu, '♟️ Clubul de șah · săptămâna 2 din 8');
    assert.equal(all("SELECT * FROM nf_notificari WHERE tip = 'anunt' AND titlu LIKE '%Clubul de șah%'").length, 4, 'notificarea fiecărei familii din grupă');

    // pagina familiei: rândul clubului și ultimul mesaj; copilul din altă grupă nu vede nimic
    let p = await sesiune()('GET', `/api/after-school/p/${copii[0].token}/as`);
    assert.equal(p.status, 200);
    assert.equal(p.body.cluburi.length, 1);
    const linie = p.body.cluburi[0];
    assert.equal(`${linie.emoji} ${linie.nume} · săptămâna ${linie.saptamana} din ${linie.total}`, '♟️ Clubul de șah · săptămâna 3 din 8');
    assert.equal(linie.mesaj.nr, 2);
    assert.equal(linie.mesaj.text, KIT.sah.sedinte[1].familie);
    for (const c of copii.slice(1)) assert.ok(!JSON.stringify(p.body.cluburi).includes(c.prenume), 'nimic despre alți copii');
    assert.deepEqual((await sesiune()('GET', `/api/after-school/p/${strain.token}/as`)).body.cluburi, []);
    assert.ok((await sesiune()('GET', `/api/after-school/p/${copii[0].token}`)).body.anunturi.some((a) => a.titlu === '♟️ Clubul de șah · săptămâna 2 din 8'));

    // club pentru copii aleși (din grupa animatorului): mesajul ajunge doar ca notificare la copiii aleși
    r = await A('POST', url, { kit: 'bunici', copii: [copii[0].id, copii[1].id] });
    assert.equal(r.status, 201);
    const id2 = r.body.id;
    assert.equal(r.body.club.copii, 2);
    assert.equal(r.body.club.grupa, null);
    assert.equal((await A2('GET', `${url}/${id2}`)).status, 403);
    r = await A('POST', `${url}/${id2}/sedinte/1/mesaj`, { text: 'Am învățat șotronul. Acasă: desenați unul cu cretă!' });
    assert.equal(r.status, 200);
    assert.equal(all("SELECT * FROM nf_notificari WHERE cheie LIKE ?", `club:${id2}:1:%`).length, 2);
    assert.equal((await A('POST', `${url}/${id2}/sedinte/2/mesaj`, { text: 'scurt' })).status, 400);
    p = await sesiune()('GET', `/api/after-school/p/${copii[1].token}/as`);
    assert.deepEqual(p.body.cluburi.map((c) => c.nume), ['Clubul de șah', 'Jocurile bunicilor']);
    assert.equal((await sesiune()('GET', `/api/after-school/p/${copii[2].token}/as`)).body.cluburi.length, 1);

    // din opțional: doar administratorul
    const optId = Number(run("INSERT INTO as_cluburi (org_id, nume, pret) VALUES (?, 'Șah', 12000)", orgId).lastInsertRowid);
    run('INSERT INTO as_club_copil (club_id, copil_id) VALUES (?, ?), (?, ?)', optId, copii[3].id, optId, strain.id);
    assert.equal((await A('POST', url, { kit: 'sah', din_optional: optId })).status, 403);
    r = await ADM('POST', url, { kit: 'sah', din_optional: optId, animator_id: anim2 });
    assert.equal(r.status, 201);
    assert.equal(r.body.club.copii, 2);
    assert.equal(r.body.club.optional.nume, 'Șah');
    assert.equal(r.body.club.animator, 'Bogdan Animator');
    assert.equal((await A2('GET', `${url}/${r.body.id}`)).status, 200, 'animatorul ales vede clubul');
    assert.equal((await A('POST', url, { kit: 'sah', grupa_id: gr.id, animator_id: anim2 })).status, 403, 'animatorul nu alege alt animator');

    // un club nou dintr-un kit care avea 6 ședințe are acum 8
    r = await A('POST', url, { kit: 'teatru', grupa_id: gr.id });
    assert.equal(r.status, 201);
    assert.deepEqual([r.body.club.total, r.body.sedinte.length, r.body.kit.sedinte.length], [8, 8, 8]);
    assert.equal(one('SELECT sedinte FROM as_kit_club WHERE id = ?', r.body.id).sedinte, 8);
    assert.equal((await A('DELETE', `${url}/${r.body.id}`)).status, 200);
    // cluburile pornite înainte de 8 ședințe (coloana goală): kiturile de 6 rămân la 6 (primele 5 și încheierea), șahul la 8
    const vechi = (kit) => Number(run('INSERT INTO as_kit_club (org_id, kit, grupa_id, animator_id, inceput, created_by) VALUES (?, ?, ?, ?, ?, ?)', orgId, kit, gr.id, anim, G.azi(), anim).lastInsertRowid);
    const v6 = vechi('teatru');
    const v8 = vechi('sah');
    KC.migreazaSedinte();
    KC.migreazaSedinte(); // de două ori: tot la fel
    assert.equal(one('SELECT sedinte FROM as_kit_club WHERE id = ?', v6).sedinte, 6);
    assert.equal(one('SELECT sedinte FROM as_kit_club WHERE id = ?', v8).sedinte, 8);
    r = await A('GET', `${url}/${v6}`);
    assert.deepEqual([r.body.club.total, r.body.club.din_kit, r.body.sedinte.length], [6, 8, 6]);
    assert.deepEqual(r.body.kit.sedinte.map((s) => s.titlu), [...KIT.teatru.sedinte.slice(0, 5), KIT.teatru.sedinte[7]].map((s) => s.titlu));
    assert.deepEqual(r.body.kit.sedinte.map((s) => s.nr), [1, 2, 3, 4, 5, 6]);
    assert.equal((await A('PUT', `${url}/${v6}/sedinte/7`, { facuta: true })).status, 404);
    for (let nr = 1; nr <= 5; nr++) await A('PUT', `${url}/${v6}/sedinte/${nr}`, { facuta: true });
    assert.equal((await A('GET', `${url}/${v6}/diploma`)).status, 400, 'diploma abia după încheiere');
    r = await A('POST', `${url}/${v6}/sedinte/6/mesaj`, {});
    assert.equal(r.status, 200);
    assert.ok(one("SELECT 1 AS x FROM gr_anunturi WHERE grupa_id = ? AND titlu = '🎭 Povești și teatru · săptămâna 6 din 6'", gr.id));
    r = await A('PUT', `${url}/${v6}/sedinte/6`, { facuta: true });
    assert.deepEqual([r.body.club.gata, r.body.club.facute, r.body.club.total], [true, 6, 6]);
    r = await A('GET', `${url}/${v6}/diploma`);
    assert.equal(r.status, 200);
    assert.equal(r.body.kit.saptamani, 6);
    assert.equal((await A('GET', `${url}/${v8}`)).body.club.total, 8);
    for (const v of [v6, v8]) assert.equal((await A('DELETE', `${url}/${v}`)).status, 200);

    // toate ședințele → s-a încheiat; diplomele: aceeași pentru toți, cu numele fiecăruia
    for (let nr = 3; nr <= 8; nr++) await A('PUT', `${url}/${id}/sedinte/${nr}`, { facuta: true });
    r = await A('GET', `${url}/${id}`);
    assert.deepEqual([r.body.club.gata, r.body.club.saptamana, r.body.club.facute], [true, 8, 8]);
    r = await A('GET', `${url}/${id}/diploma`);
    assert.equal(r.status, 200);
    assert.deepEqual(r.body.copii.sort(), copii.map((c) => `${c.prenume} ${c.nume}`).sort());
    assert.equal(r.body.kit.nume, 'Clubul de șah');
    assert.equal(r.body.kit.saptamani, 8);
    assert.equal(r.body.centru, 'After-school Cluburi');
    assert.ok(!CLASAMENT.test(fara(JSON.stringify(r.body))));
    assert.ok(!/loc|rang|puncte|rezultat/.test(Object.keys(r.body).join(' ')), 'diploma nu are nimic de clasament');
    assert.equal((await REC('GET', `${url}/${id}/diploma`)).status, 403);
    p = await sesiune()('GET', `/api/after-school/p/${copii[0].token}/as`);
    assert.equal(p.body.cluburi[0].gata, true);

    // oprirea: doar animatorul clubului sau administratorul; apoi nu se mai vede nici la familie
    assert.equal((await A2('DELETE', `${url}/${id}`)).status, 403);
    assert.equal((await A('DELETE', `${url}/${id}`)).status, 200);
    assert.equal((await A('GET', `${url}/${id}`)).status, 404);
    p = await sesiune()('GET', `/api/after-school/p/${copii[0].token}/as`);
    assert.deepEqual(p.body.cluburi.map((c) => c.nume), ['Jocurile bunicilor']);

    // 🧪 demo-ul: ♟️ Clubul de șah la „Grupa III–IV”, săptămâna 3 din 8, cu mesajul săptămânii 2
    const D = require('../server/demo-after-school');
    const admin = one("SELECT * FROM users WHERE email = 'admin@jocuri-educative.ro'");
    const org = D.refa(admin);
    D.refa(admin); // refăcut de două ori: tot un singur club
    const cl = all('SELECT * FROM as_kit_club WHERE org_id = ? AND activ = 1', org.id);
    assert.equal(cl.length, 1);
    assert.equal(cl[0].kit, 'sah');
    assert.equal(one('SELECT nume FROM gr_grupe WHERE id = ?', cl[0].grupa_id).nume, 'Grupa III–IV');
    assert.equal(one('SELECT nume FROM as_cluburi WHERE id = ?', cl[0].optional_id).nume, 'Șah');
    const pr = KC.progres(cl[0]);
    assert.deepEqual([pr.saptamana, pr.total, pr.facute, pr.ultim_mesaj.nr], [3, 8, 2, 2]);
    const c0 = one('SELECT * FROM gr_copii WHERE grupa_id = ? AND activ = 1 ORDER BY id LIMIT 1', cl[0].grupa_id);
    p = await sesiune()('GET', `/api/after-school/p/${c0.token}/as`);
    assert.equal(`${p.body.cluburi[0].emoji} ${p.body.cluburi[0].nume} · săptămâna ${p.body.cluburi[0].saptamana} din ${p.body.cluburi[0].total}`, '♟️ Clubul de șah · săptămâna 3 din 8');
    const c1 = one("SELECT c.* FROM gr_copii c JOIN gr_grupe g ON g.id = c.grupa_id WHERE c.org_id = ? AND g.nume = 'Grupa CP–II' LIMIT 1", org.id);
    assert.deepEqual((await sesiune()('GET', `/api/after-school/p/${c1.token}/as`)).body.cluburi, []);
  } finally {
    server.close();
  }
});
