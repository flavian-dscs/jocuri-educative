// 📣 Cele 10 clipuri de 30 de secunde pentru postările din planul de marketing (ianuarie 2027).
// Ca la clipurile manualului (scripts/clipuri-manual.mjs): pornește un server de test cu datele demo (bază de date
// temporară, fără chei de AI, voci, plăți sau email), intră cu contul potrivit și înregistrează aplicația adevărată cu
// Playwright, vertical (9:16, 720 × 1280, telefon ținut drept). Apoi ffmpeg pune peste ea textul postării, mare
// (cârligul sus, două-trei rânduri jos) și un final de 4 secunde cu sigla și numele sKOOLplay. Fără voce, fără fețe
// sau nume de copii adevărați (doar copiii inventați din demo), fără mesaje de vânzare către copii: vorbim părinților
// și învățătorilor. Textele postărilor, linkurile cu coduri UTM și ce arată fiecare clip: docs/reclame/clipuri-30s/postari.md.
//
//   node scripts/clipuri-reclame.mjs             → toate cele 10
//   node scripts/clipuri-reclame.mjs 02 07       → doar acestea (după număr sau nume)
//   opțiuni: --port <n>, --cadre <dosar> (câte un cadru din fiecare clip, pentru verificare)
import { spawn, execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdir, rm, writeFile, readdir, stat } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RADACINA = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
const exec = promisify(execFile);
const IESIRE = path.join(RADACINA, 'docs/reclame/clipuri-30s');
const LUCRU = process.env.CLIPURI_LUCRU || path.join(os.tmpdir(), 'clipuri-reclame');
const FONT = ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'];
const SIGLA = path.join(RADACINA, 'public/img/logo/skoolplay.webp');
const LIMITA_OCTETI = 3_000_000;
const DURATA_APP = 25.5; // secunde din aplicație; apoi 4,5 s de final = 30 s
const DURATA_FINAL = 4.5;
const W = 720;
const H = 1280;

// ---------------------------------------------------------------------------------------------- clipurile
// carlig: textul mare de sus (primele 4 s), rânduri separate cu \n. jos: [început, sfârșit, text] peste aplicație.
// final: rândul de sub siglă. cont: cu ce cont se înregistrează. orizontal: ecran de tablă (16:9) pus în cadrul vertical.
const CLIPURI = [
  {
    id: '01-lectia-pe-tabla',
    cont: 'profesor',
    orizontal: true,
    carlig: 'Lecția de mâine\ne deja făcută',
    jos: [[4, 11, 'O porniți pe tablă,\nca pe un film'], [11, 18.5, 'Se oprește la întrebări:\ncopiii răspund cu voce tare'], [18.5, 25.5, 'Lecții animate pentru CP–IV,\nfăcute după programă']],
    final: 'Încercați gratuit 45 de zile,\nfără card',
    async scenariu(p, u) {
      await p.goto(`${u.baza}/lectie-animata.html?mod=predare&clasa=${u.clasaId}`, { waitUntil: 'load' });
      await u.asteapta(1500);
      await u.sari(p, 'Am înțeles');
      u.porneste();
      await u.asteapta(1500);
      await u.atinge(p, p.getByText('Înmulțirea: adunăm de mai multe ori').first());
      await u.asteapta(2200);
      await u.sari(p, 'Am înțeles');
      await u.atinge(p, p.getByText('▶ Începe lecția').first());
    },
  },
  {
    id: '02-ghicitori',
    cont: 'parinte',
    carlig: '444 de ghicitori,\nde la 3 ani\nla clasa a IV-a',
    jos: [[4, 11, 'Copilul citește\nși alege sau scrie răspunsul'], [11, 18.5, 'Un indiciu\ncând se împotmolește'], [18.5, 25.5, 'Acasă pe telefon,\nla școală pe tablă']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await u.copilul(p, 'Sofia');
      u.porneste();
      await u.asteapta(1200);
      await u.atinge(p, p.getByText('Ghicește, scrie, ia bănuți').first(), { scroll: true });
      await u.asteapta(2500);
      await u.atinge(p, p.getByText('🔘 Alege').first());
      await u.asteapta(3000);
      await u.atinge(p, p.locator('button:below(:text("Ascultă"))').first());
      await u.asteapta(3500);
      await u.atinge(p, p.getByText('Altă ghicitoare').first());
      await u.asteapta(2500);
      await u.atinge(p, p.getByText('Indiciu').first());
      await u.asteapta(3000);
      await u.atinge(p, p.locator('button:below(:text("Ascultă"))').nth(1));
    },
  },
  {
    id: '03-cercetas',
    cont: 'parinte',
    carlig: 'Ce face copilul\ndacă se rătăcește\nîn pădure?',
    jos: [[4, 11, 'Cercetaș: siguranța în natură,\npe vârste'], [11, 18.5, 'Fișe cu desene\nși clipuri scurte cu Kooli'], [18.5, 25.5, 'Focul și cortul?\nDoar cu un adult']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await u.copilul(p, 'Sofia');
      u.porneste();
      await u.asteapta(1200);
      await u.atinge(p, p.getByText('Cum să fii în siguranță în natură').first(), { scroll: true });
      await u.asteapta(3000);
      // două teme, cu fișele lor una după alta (săgeata ›): marcajele, apoi cortul și focul (treaba adultului)
      for (const [k, tema] of ['Marcajele de pe potecă', 'Cortul și focul, cu un adult'].entries()) {
        if (k) { await u.inapoi(p); await u.asteapta(1500); }
        await u.atinge(p, p.getByText(tema).first(), { scroll: true });
        await u.asteapta(3200);
        for (let i = 0; i < 2; i++) {
          await u.atinge(p, p.locator('button').filter({ hasText: /^\s*›\s*$/ }).first());
          await u.asteapta(2600);
        }
      }
    },
  },
  {
    id: '04-scoala-jocurilor',
    cont: 'parinte',
    carlig: 'Domino, Sudoku, Moara:\nKooli îl învață regulile',
    jos: [[4, 11, 'Nouă jocuri clasice,\nexplicate pas cu pas'], [11, 18.5, 'Numără, potrivește,\ngândește înainte'], [18.5, 25.5, 'Și cu familia,\npe același telefon']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await u.copilul(p, 'Sofia');
      u.porneste();
      await u.asteapta(1200);
      await u.atinge(p, p.getByText('Domino, Sudoku, Moara').first(), { scroll: true });
      await u.asteapta(2500);
      await u.sari(p, 'Sar peste');
      await u.asteapta(1500);
      await u.atinge(p, p.getByText('Cum se joacă?').first());
      await u.asteapta(4000);
      // pașii lui Kooli; la „Atinge dubla!” copilul atinge piesa cu aceleași buline
      for (let i = 0; i < 5; i++) {
        const mai = p.getByText('Mai departe').first();
        if (!(await mai.isEnabled().catch(() => false))) {
          for (const b of await p.locator('button.dm-piesa').all()) {
            await u.atinge(p, b);
            await u.asteapta(900);
            if (await mai.isEnabled().catch(() => false)) break;
          }
        }
        await u.atinge(p, mai);
        await u.asteapta(2300);
      }
    },
  },
  {
    id: '05-codez-cu-kooli',
    cont: 'parinte',
    carlig: 'Programare\nde la grădiniță,\ncu blocuri-imagine',
    jos: [[4, 11, 'Mașinuța merge doar\ncum îi spune copilul'], [11, 18.5, '312 exerciții,\nde la 5 ani la clasa a IV-a'], [18.5, 25.5, 'Ordinea pașilor,\nrepetarea, condițiile']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await u.copilul(p, 'Sofia');
      u.porneste();
      await u.asteapta(1200);
      await u.atinge(p, p.getByText('Programezi mașinuța').first(), { scroll: true });
      await u.asteapta(2500);
      await u.sari(p, 'Sar peste');
      await u.asteapta(1000);
      await u.atinge(p, p.locator('button').filter({ hasText: 'Grădiniță' }).first());
      await u.asteapta(2200);
      await u.atinge(p, p.locator('button, a').filter({ hasText: 'Mașinuța merge' }).first());
      await u.asteapta(3000);
      // lecția lui Kooli, apoi primul exercițiu: blocurile și ▶
      for (let i = 0; i < 6; i++) {
        const bloc = p.locator('button').filter({ hasText: /Dreapta|Pornește/ }).first();
        if (i % 2 === 1 && (await bloc.isVisible().catch(() => false))) await u.atinge(p, bloc);
        else await u.atingeDacaE(p, p.locator('button').filter({ hasText: 'Mai departe' }).first());
        await u.asteapta(2300);
      }
    },
  },
  {
    id: '06-povesti-ilustrate',
    cont: 'parinte',
    carlig: 'Povești ilustrate\nca o carte,\nla fiecare clasă',
    jos: [[4, 11, 'Un desen pe fiecare pagină'], [11, 18.5, 'Ascultă, citește,\napoi răspunde la întrebări'], [18.5, 25.5, 'Fără reclame,\nfără străini']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await u.copilul(p, 'Sofia');
      u.porneste();
      await u.asteapta(1200);
      await u.atinge(p, p.getByText('Ascultă, citește, răspunde').first(), { scroll: true });
      await u.asteapta(2500);
      await u.atinge(p, p.getByText('Ariciul cu mere').first());
      await u.asteapta(4500);
      for (let i = 0; i < 4; i++) {
        await u.atingeDacaE(p, p.locator('button').filter({ hasText: /^\s*▶▶\s*$/ }).first());
        await u.asteapta(3800);
      }
    },
  },
  {
    id: '07-kooli-la-cei-mici',
    cont: 'mic',
    carlig: 'Pentru 3–6 ani:\ntotul e citit cu voce',
    jos: [[4, 11, 'Alege cu degetul,\nfără să știe să citească'], [11, 18.5, 'Povești, jocuri, numărat,\ncoduri, experimente'], [18.5, 25.5, 'Soarele coboară:\nminutele zilei le alegeți voi']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await p.goto(`${u.baza}/familie`, { waitUntil: 'load' });
      await u.asteapta(2000);
      await p.getByText(u.copil).first().click();
      await u.asteapta(3500);
      u.porneste();
      await u.asteapta(2500);
      const start = () => p.locator('button').filter({ hasText: /^\s*▶\s*$/ }).last();
      await u.atinge(p, p.locator('button').filter({ hasText: '🎪' }).first());
      await u.asteapta(3000);
      await u.atinge(p, start());
      await u.asteapta(2500);
      await u.atinge(p, p.locator('button').filter({ hasText: '🐸' }).first());
      await u.asteapta(3000);
      await u.atinge(p, start());
      await u.asteapta(3500);
      await u.atingeDacaE(p, p.locator('button').filter({ hasText: '➡️' }).first());
      await u.asteapta(3000);
    },
  },
  {
    id: '08-gradinita-seara',
    cont: 'gradinita',
    carlig: 'Ce a făcut copilul\nazi la grădiniță?',
    jos: [[4, 11, 'Raportul de seară\nde la educatoare'], [11, 18.5, 'Două întrebări pentru\ndrumul spre casă'], [18.5, 25.5, 'Meniul, anunțurile\nși albumul grupei']],
    final: 'sKOOLplay pentru grădinițe:\ncereți o prezentare',
    async scenariu(p, u) {
      await p.goto(`${u.baza}${u.linkParinte}`, { waitUntil: 'load' });
      await u.asteapta(2500);
      u.porneste();
      await u.asteapta(2500);
      await u.laCard(p, '#seara');
      await u.asteapta(7500);
      await u.deruleaza(p, 240); // „Pe drum spre casă, întrebați”
      await u.asteapta(7500);
      await u.laCard(p, '#anunturi');
      await u.asteapta(3500);
      await u.laCard(p, 'h2:has-text("Meniul săptămânii")');
    },
  },
  {
    id: '09-after-school-tabara',
    cont: 'after-school',
    carlig: 'After-school:\ntabăra, ziua copilului\nși plata, pe o pagină',
    jos: [[4, 11, 'Tabăra și programul\nde vacanță'], [11, 18.5, 'Raportul zilei\nde la animator'], [18.5, 25.5, 'Cât aveți de plată\nși din ce se compune']],
    final: 'sKOOLplay pentru after-school:\ncereți o prezentare',
    async scenariu(p, u) {
      await p.goto(`${u.baza}${u.linkParinte}`, { waitUntil: 'load' });
      await u.asteapta(2500);
      u.porneste();
      await u.asteapta(2500);
      await u.laCard(p, '#tabara');
      await u.asteapta(3000);
      await u.atingeDacaE(p, p.locator('#tabara summary').first());
      await u.asteapta(5000);
      await u.laCard(p, '#seara');
      await u.asteapta(7500);
      await u.laCard(p, '#plata');
      await u.asteapta(2000);
      await u.atingeDacaE(p, p.locator('#plata summary').first());
    },
  },
  {
    id: '10-gata-pentru-cp',
    cont: 'mic6',
    carlig: 'Gata pentru\nclasa pregătitoare:\n10 minute pe zi',
    jos: [[4, 11, '8 săptămâni,\n40 de activități scurte'], [11, 18.5, 'Părintele citește ideea zilei,\ncopilul o face'], [18.5, 25.5, 'Fiecare zi făcută:\nun abțibild nou']],
    final: 'Încercați gratuit\nsKOOLplay pentru acasă',
    async scenariu(p, u) {
      await p.goto(`${u.baza}/familie`, { waitUntil: 'load' });
      await u.asteapta(2000);
      await p.getByText(u.copil).first().click();
      await u.asteapta(3500);
      u.porneste();
      await u.asteapta(2500);
      await u.atinge(p, p.locator('button').filter({ hasText: '🎒' }).first());
      await u.asteapta(5000);
      await u.atinge(p, p.locator('button').filter({ hasText: '⭐' }).first());
      await u.asteapta(5000);
      await u.atingeDacaE(p, p.locator('button').filter({ hasText: '⭐' }).first());
      await u.asteapta(4000);
    },
  },
];

// ---------------------------------------------------------------------------------------------- serverul de test
const ADMIN = { email: 'admin@clipuri.local', parola: `admin-${process.pid}-${Date.now()}` };
const portLiber = () => new Promise((r) => { const s = net.createServer().listen(0, () => { const p = s.address().port; s.close(() => r(p)); }); });
const asteapta = (ms) => new Promise((r) => setTimeout(r, ms));

async function pornesteServer(port, db) {
  for (const f of [db, `${db}-wal`, `${db}-shm`]) await rm(f, { force: true });
  const env = {
    ...process.env, PORT: String(port), DB_FILE: db, SEED_DEMO: '1', ADMIN_EMAIL: ADMIN.email, ADMIN_PASSWORD: ADMIN.parola,
    ACASA_MICI: 'da', GRADINITA: 'da', AFTER_SCHOOL: 'da',
    ANTHROPIC_API_KEY: '', ELEVENLABS_API_KEY: '', STRIPE_SECRET_KEY: '', BREVO_API_KEY: '', VAPID_PRIVATE_KEY: '',
  };
  // CLIPURI_SERVER: altă cale spre aceeași copie (de ex. un link fără dosare ascunse în cale: express nu servește
  // fișiere dintr-o cale cu „/.ceva/”), pornită cu --preserve-symlinks
  const rad = process.env.CLIPURI_SERVER || RADACINA;
  const p = spawn(process.execPath, ['--preserve-symlinks', '--preserve-symlinks-main', '--disable-warning=ExperimentalWarning', path.join(rad, 'server/index.js')], { cwd: rad, env, stdio: ['ignore', 'pipe', 'pipe'] });
  let jurnal = '';
  p.stdout.on('data', (d) => (jurnal += d));
  p.stderr.on('data', (d) => (jurnal += d));
  const opreste = () => { try { p.kill(); } catch {} };
  process.on('exit', opreste);
  for (let i = 0; i < 100; i++) {
    if (p.exitCode != null) throw new Error(`serverul s-a oprit:\n${jurnal}`);
    if (jurnal.includes('Platforma rulează')) return opreste;
    await asteapta(200);
  }
  opreste();
  throw new Error(`serverul nu a pornit:\n${jurnal}`);
}

// ---------------------------------------------------------------------------------------------- conturile
async function intraAdmin(api, baza) {
  const r = await api.post(`${baza}/api/auth/login`, { data: { email: ADMIN.email, password: ADMIN.parola } });
  if (!r.ok()) throw new Error(`administrator: ${r.status()}`);
  await api.post(`${baza}/api/auth/acord`);
}
/** Starea de autentificare și datele de care are nevoie scenariul, pentru contul clipului. */
async function pregateste(cont, baza, db) {
  const { request } = require('playwright');
  const api = await request.newContext();
  const u = {};
  try {
    if (cont === 'profesor') {
      const r = await api.post(`${baza}/api/auth/login`, { data: { email: 'invatatoare@scoala-demo.ro', password: 'demo1234' } });
      if (!r.ok()) throw new Error(`profesor: ${r.status()}`);
      await api.post(`${baza}/api/auth/acord`);
      const { user, orgs } = await r.json();
      const clase = (await (await api.get(`${baza}/api/orgs/${orgs[0].id}/classes`)).json()).classes;
      Object.assign(u, { userId: user.id, clasaId: (clase.find((c) => c.homeroom_user_id === user.id) || clase[0]).id });
    } else if (cont === 'parinte') {
      await intraAdmin(api, baza);
      const d = await api.post(`${baza}/api/demo/intra`);
      if (!d.ok()) throw new Error(`școala demo: ${d.status()}`);
      const { conturi = [] } = await (await api.get(`${baza}/api/demo/stare`)).json();
      const p = conturi.find((x) => x.tip === 'parinte' && x.grade === 2) || conturi.find((x) => x.tip === 'parinte');
      const r = await api.post(`${baza}/api/demo/schimba`, { data: { tip: 'parinte', id: p.id } });
      if (!r.ok()) throw new Error(`părintele demo: ${r.status()}`);
    } else if (cont === 'mic' || cont === 'mic6') {
      // o familie nouă, cu un copil inventat de 4 sau 6 ani
      const email = `clip.${Date.now()}@exemplu.ro`;
      let r = await api.post(`${baza}/api/familie/inscriere`, { data: { email, name: 'Părinte', password: 'parola-clip-1', acord: true } });
      if (!r.ok()) throw new Error(`familia nouă: ${r.status()}`);
      await api.put(`${baza}/api/familie/pin`, { data: { pin: '4826' } });
      u.copil = cont === 'mic' ? 'Mara' : 'Tudor';
      r = await api.post(`${baza}/api/familie/copii`, { data: { first_name: u.copil, gender: cont === 'mic' ? 'F' : 'M', varsta: cont === 'mic' ? 4 : 6 } });
      if (!r.ok()) throw new Error(`copilul: ${r.status()} ${await r.text()}`);
      const { copil } = await r.json();
      if (cont === 'mic6') {
        await api.put(`${baza}/api/familie/copii/${copil.id}/mici/gata-cp`, { data: { pornit: true } });
        // primele trei activități, deja făcute: pe panoul din 🎒 sunt trei abțibilduri
        const { ACTIVITATI } = await import('../public/js/mici/gata-cp-date.mjs');
        for (const a of ACTIVITATI.slice(0, 3)) await api.post(`${baza}/api/familie/copii/${copil.id}/mici/gata-cp/facut`, { data: { id: a.id } });
      }
    } else if (cont === 'gradinita' || cont === 'after-school') {
      await intraAdmin(api, baza);
      const r = await api.post(`${baza}/api/${cont}/demo`);
      if (!r.ok()) throw new Error(`${cont} demo: ${r.status()}`);
      // pagina părintelui unui copil care are raportul de seară (linkul personal, fără cont)
      const baz = new DatabaseSync(db, { readOnly: true });
      const tip = cont === 'gradinita' ? 'gradinita' : 'after_school';
      const c = baz.prepare('SELECT c.token FROM gr_seara s JOIN gr_copii c ON c.id = s.copil_id JOIN organizations o ON o.id = s.org_id WHERE o.type = ? AND o.demo = 1 AND c.activ = 1 ORDER BY s.zi DESC, c.id LIMIT 1').get(tip);
      baz.close();
      if (!c) throw new Error(`${cont}: niciun copil cu raport de seară`);
      u.linkParinte = `/${cont}/p/${c.token}`;
      await api.dispose();
      return { stare: { cookies: [], origins: [] }, u };
    }
    const stare = await api.storageState();
    stare.cookies = stare.cookies.filter((c) => c.name !== 'je_demo'); // fără bara demo
    return { stare, u };
  } finally {
    await api.dispose().catch(() => {});
  }
}

// ---------------------------------------------------------------------------------------------- în pagină: degetul
function pregatestePagina(userId) {
  if (!/^https?:$/.test(location.protocol)) return;
  try {
    localStorage.setItem('noutati:vazut', '999');
    if (userId) localStorage.setItem(`je:ghid:${userId}`, '1');
  } catch {}
  for (const k of ['SpeechRecognition', 'webkitSpeechRecognition']) { try { Object.defineProperty(window, k, { value: undefined, configurable: true }); } catch {} }
  window.open = (u) => { if (u) location.href = u; return null; };
  const pune = () => {
    if (document.getElementById('clip-deget')) return;
    const st = document.createElement('style');
    st.textContent = `
      .demo-bara, .ghid-umbra, .f-asistent-bula { display: none !important; }
      #clip-deget { position: fixed; left: 50%; top: 110%; width: 44px; height: 44px; margin: -22px 0 0 -22px; border-radius: 50%;
        background: rgba(255, 213, 74, .55); border: 3px solid #fff; box-shadow: 0 2px 10px rgba(0,0,0,.35); z-index: 2147483647;
        pointer-events: none; transition: left .6s cubic-bezier(.45,.05,.3,1), top .6s cubic-bezier(.45,.05,.3,1), transform .15s; }
      #clip-deget.apasa { transform: scale(.7); background: rgba(255, 122, 26, .7); }`;
    const d = document.createElement('div');
    d.id = 'clip-deget';
    document.documentElement.append(st, d);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pune); else pune();
  // pe serverul de test vocile poveștilor (Cloudflare R2) nu se aud: fără anunțul „Vocea nu e disponibilă” în clip
  setInterval(() => {
    const are = (e) => /Vocea nu e disponibilă/.test(e.textContent);
    for (const e of document.querySelectorAll('div, p')) if (are(e) && ![...e.children].some(are) && e.offsetParent) e.style.visibility = 'hidden';
  }, 300);
}

function unelte(baza, u, t0, marcaj) {
  const unealta = {
    ...u,
    baza,
    asteapta,
    porneste: () => { if (marcaj.start == null) marcaj.start = (Date.now() - t0) / 1000; },
    async deget(p, x, y, apasa = false) {
      await p.evaluate(([x, y, apasa]) => {
        const d = document.getElementById('clip-deget');
        if (!d) return;
        d.style.left = `${x}px`;
        d.style.top = `${y}px`;
        if (apasa) { d.classList.add('apasa'); setTimeout(() => d.classList.remove('apasa'), 250); }
      }, [x, y, apasa]).catch(() => {});
    },
    /** Mută degetul pe element, îl apasă (cu scroll până la el, dacă e nevoie). */
    async atinge(p, loc, { scroll = false } = {}) {
      try {
        await loc.waitFor({ state: 'visible', timeout: 6000 });
        if (scroll) { await loc.evaluate((e) => e.scrollIntoView({ block: 'center', behavior: 'smooth' })); await asteapta(900); }
        else await loc.scrollIntoViewIfNeeded({ timeout: 2000 });
        const b = await loc.boundingBox();
        if (b) { await unealta.deget(p, b.x + b.width / 2, b.y + b.height / 2); await asteapta(700); await unealta.deget(p, b.x + b.width / 2, b.y + b.height / 2, true); }
        await loc.click({ timeout: 4000 });
        return true;
      } catch (e) {
        console.log(`    (nu am putut apăsa: ${String(e.message).split('\n')[0].slice(0, 140)})`);
        return false;
      }
    },
    async atingeDacaE(p, loc) {
      if (!(await loc.isVisible().catch(() => false))) return false;
      return unealta.atinge(p, loc);
    },
    async sari(p, text) {
      const b = p.getByText(text, { exact: true }).first();
      if (await b.isVisible().catch(() => false)) await b.click().catch(() => {});
    },
    async deruleaza(p, dy) {
      await p.evaluate((dy) => {
        const el = [...document.querySelectorAll('main, .f-pagina, .g-pagina, body')].find((e) => e.scrollHeight > e.clientHeight + 20 && getComputedStyle(e).overflowY !== 'visible') || document.scrollingElement;
        el.scrollBy({ top: dy, behavior: 'smooth' });
        window.scrollBy({ top: dy, behavior: 'smooth' });
      }, dy);
    },
    async laCard(p, selector) {
      const loc = p.locator(selector).first();
      if (!(await loc.count())) return console.log(`    (nu am găsit ${selector})`);
      await loc.evaluate((e) => e.scrollIntoView({ block: 'start', behavior: 'smooth' })).catch(() => {});
    },
    async inapoi(p) {
      const b = p.locator('button').filter({ hasText: /^\s*(←|⬅️?|🏠)\s*$/ }).first();
      if (await b.isVisible().catch(() => false)) return unealta.atinge(p, b);
      await p.goBack().catch(() => {});
    },
    /** Ecranul copilului demo (din profilul lui), cu lista jocurilor. */
    async copilul(p, nume) {
      await p.goto(`${baza}/familie`, { waitUntil: 'load' });
      await asteapta(2000);
      await p.getByText(nume).first().click();
      await asteapta(2500);
      // Kooli salută; bula nu acoperă jocurile
      await p.evaluate(() => document.querySelectorAll('.f-asistent-bula').forEach((e) => e.remove())).catch(() => {});
    },
  };
  return unealta;
}

// ---------------------------------------------------------------------------------------------- înregistrarea
async function inregistreaza(browser, baza, db, clip) {
  const { stare, u } = await pregateste(clip.cont, baza, db);
  const brut = path.join(LUCRU, `brut-${clip.id}`);
  await rm(brut, { recursive: true, force: true });
  await mkdir(brut, { recursive: true });
  // tabla (16:9): înregistrarea Playwright, 1280 × 720. Telefonul: Playwright nu mărește cadrele (le pune la 1×, în colț),
  // deci luăm direct cadrele Chromium (Page.startScreencast) la densitatea 2× a ecranului: 780 × 1386, apoi 720 × 1280.
  const vp = clip.orizontal ? { width: 1280, height: 720 } : { width: 390, height: 693 };
  const context = await browser.newContext({
    viewport: vp,
    deviceScaleFactor: clip.orizontal ? 1 : 2,
    ...(clip.orizontal ? { recordVideo: { dir: brut, size: { width: 1280, height: 720 } } } : {}),
    storageState: stare,
    locale: 'ro-RO',
    serviceWorkers: 'block',
    reducedMotion: 'reduce', // fără ninsoarea de sezon
    hasTouch: !clip.orizontal,
    isMobile: !clip.orizontal,
  });
  await context.addInitScript(pregatestePagina, u.userId || null);
  const p = await context.newPage();
  const t0 = Date.now();
  const cast = clip.orizontal ? null : await screencast(p, brut, t0);
  const marcaj = { start: null };
  const erori = [];
  p.on('pageerror', (e) => erori.push(e.message));
  p.on('dialog', (d) => d.dismiss().catch(() => {}));
  const un = unelte(baza, u, t0, marcaj);
  try {
    await clip.scenariu(p, un);
  } catch (e) {
    console.log(`    (scenariul s-a oprit: ${String(e.message).split('\n')[0]})`);
  }
  if (marcaj.start == null) marcaj.start = (Date.now() - t0) / 1000 - 2;
  // până la cele 25,5 s de aplicație
  const ramas = marcaj.start + DURATA_APP + 0.5 - (Date.now() - t0) / 1000;
  if (ramas > 0) await asteapta(ramas * 1000);
  if (erori.length) console.log(`    erori în pagină: ${erori.slice(0, 3).join(' · ')}`);
  if (cast) {
    const fisier = await cast.lista(marcaj.start, DURATA_APP);
    await context.close();
    return { fisier, start: 0, brut, concat: true };
  }
  const video = p.video();
  await context.close();
  return { fisier: await video.path(), start: marcaj.start, brut };
}

/** Cadrele ecranului, cu momentul fiecăruia; lista(start, durata) scrie lista pentru ffmpeg (concat, cu duratele). */
async function screencast(p, dosar, t0) {
  const cdp = await p.context().newCDPSession(p);
  const cadre = [];
  const scrieri = [];
  cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
    const f = path.join(dosar, `c${String(cadre.length).padStart(5, '0')}.jpg`);
    cadre.push({ f, t: metadata.timestamp - t0 / 1000 });
    scrieri.push(writeFile(f, Buffer.from(data, 'base64')));
    cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
  });
  await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 78, maxWidth: 780, maxHeight: 1386 });
  return {
    async lista(start, durata) {
      await cdp.send('Page.stopScreencast').catch(() => {});
      await Promise.all(scrieri);
      const sfarsit = start + durata;
      // ultimul cadru dinainte de start (ecranul de atunci), apoi cele din interval
      let i = cadre.findLastIndex((c) => c.t <= start);
      if (i < 0) i = 0;
      const ales = cadre.slice(i).filter((c) => c.t < sfarsit);
      const randuri = [];
      ales.forEach((c, k) => {
        const de = Math.max(k === 0 ? start : c.t, start);
        const pana = k + 1 < ales.length ? ales[k + 1].t : sfarsit;
        randuri.push(`file '${c.f}'`, `duration ${Math.max(0.001, pana - de).toFixed(3)}`);
      });
      randuri.push(`file '${ales.at(-1).f}'`); // ffmpeg: ultimul cadru se repetă, ca durata lui să conteze
      const lista = path.join(dosar, 'cadre.txt');
      await writeFile(lista, `${randuri.join('\n')}\n`);
      return lista;
    },
  };
}

// ---------------------------------------------------------------------------------------------- ffmpeg
const font = async () => { for (const f of FONT) if (await stat(f).catch(() => null)) return f; throw new Error('nu găsesc fontul DejaVu Sans Bold / Liberation Sans Bold'); };

/** Un bloc de rânduri centrate (fiecare rând e un drawtext, din fișier, ca diacriticele și ghilimelele să nu fie escape-uite). */
async function bloc(dosar, nume, text, { y, marime, t0, t1, fontFile, culoare = 'white', cutie = 'black@0.62' }) {
  const randuri = text.split('\n');
  // rândul cel mai lung încape în 680 px (DejaVu Sans Bold: ~0,62 din mărime pe literă); altfel literele se micșorează
  marime = Math.min(marime, Math.floor(680 / (Math.max(...randuri.map((r) => r.length)) * 0.62)));
  const inalt = Math.round(marime * 1.28);
  const filtre = [];
  for (let i = 0; i < randuri.length; i++) {
    const f = path.join(dosar, `${nume}-${i}.txt`);
    await writeFile(f, randuri[i]);
    const en = t1 != null ? `:enable='between(t,${t0},${t1})'` : '';
    filtre.push(`drawtext=fontfile='${fontFile}':textfile='${f}':fontsize=${marime}:fontcolor=${culoare}:box=1:boxcolor=${cutie}:boxborderw=14:x=(w-text_w)/2:y=${y + i * inalt}${en}`);
  }
  return filtre;
}

async function monteaza(clip, inreg, dosar) {
  const fontFile = await font();
  await mkdir(dosar, { recursive: true });
  const filtre = [];
  // cadrul aplicației: vertical direct; tabla (16:9) pe mijloc, pe fundal închis
  const baza = clip.orizontal
    ? `[0:v]trim=start=${inreg.start.toFixed(2)}:duration=${DURATA_APP},setpts=PTS-STARTPTS,fps=25,scale=${W}:-2,pad=${W}:${H}:0:(oh-ih)/2:color=0x1e2a4a,setsar=1`
    : `[0:v]fps=25,trim=duration=${DURATA_APP},setpts=PTS-STARTPTS,scale=${W}:${H}:flags=lanczos,setsar=1`;
  const carligY = clip.orizontal ? 150 : 96;
  filtre.push(...(await bloc(dosar, 'carlig', clip.carlig, { y: carligY, marime: 56, t0: 0, t1: clip.orizontal ? DURATA_APP : 4.2, fontFile, cutie: '0x1e2a4a@0.88' })));
  for (const [i, [a, b, t]] of clip.jos.entries()) {
    filtre.push(...(await bloc(dosar, `jos${i}`, t, { y: clip.orizontal ? 900 : 1075, marime: 42, t0: a, t1: b, fontFile })));
  }
  const app = `${baza},${filtre.join(',')}[app]`;
  // finalul: sigla și numele sKOOLplay, adresa și îndemnul (pentru adulți)
  const fin = [
    ...(await bloc(dosar, 'nume', 'sKOOLplay', { y: 760, marime: 84, fontFile, culoare: 'white', cutie: '0x1e2a4a@0' })),
    ...(await bloc(dosar, 'final', clip.final, { y: 900, marime: 40, fontFile, culoare: '0xffd54a', cutie: '0x1e2a4a@0' })),
    ...(await bloc(dosar, 'adresa', 'www.jocuri.dscs.ro', { y: 1110, marime: 38, fontFile, culoare: 'white', cutie: '0x1e2a4a@0' })),
  ];
  const finalF = `color=c=0x1e2a4a:s=${W}x${H}:r=25:d=${DURATA_FINAL}[fundal];[1:v]scale=420:-1[sigla];[fundal][sigla]overlay=(W-w)/2:250,${fin.join(',')},setsar=1,format=yuv420p[fin]`;
  const complex = `${app};${finalF};[app]format=yuv420p[a2];[a2][fin]concat=n=2:v=1:a=0[v]`;
  const iesire = path.join(IESIRE, `${clip.id}.mp4`);
  let crf = 30;
  for (let incercare = 0; incercare < 4; incercare++) {
    await exec('ffmpeg', ['-y', '-loglevel', 'error', ...(inreg.concat ? ['-f', 'concat', '-safe', '0'] : []), '-i', inreg.fisier, '-loop', '1', '-t', String(DURATA_FINAL), '-i', SIGLA, '-filter_complex', complex, '-map', '[v]',
      '-c:v', 'libx264', '-preset', 'slow', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-movflags', '+faststart', '-an', iesire], { maxBuffer: 1 << 24 });
    const m = (await stat(iesire)).size;
    if (m <= LIMITA_OCTETI) return { iesire, octeti: m };
    crf += 3;
  }
  return { iesire, octeti: (await stat(iesire)).size };
}

// ---------------------------------------------------------------------------------------------- pornirea
async function main() {
  const arg = process.argv.slice(2);
  const opt = (n) => { const i = arg.indexOf(n); return i >= 0 ? arg.splice(i, 2)[1] : null; };
  const port = Number(opt('--port')) || (await portLiber());
  const cadre = opt('--cadre');
  const alese = arg.length ? CLIPURI.filter((c) => arg.some((a) => c.id.startsWith(a) || c.id.includes(a))) : CLIPURI;
  if (!alese.length) throw new Error(`niciun clip pentru: ${arg.join(' ')}`);
  await mkdir(LUCRU, { recursive: true });
  await mkdir(IESIRE, { recursive: true });
  const db = path.join(LUCRU, 'reclame.db');
  const opreste = await pornesteServer(port, db);
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  const baza = `http://localhost:${port}`;
  try {
    for (const clip of alese) {
      console.log(`▶ ${clip.id}`);
      const inreg = await inregistreaza(browser, baza, db, clip);
      const { iesire, octeti } = await monteaza(clip, inreg, path.join(LUCRU, `text-${clip.id}`));
      await rm(inreg.brut, { recursive: true, force: true });
      console.log(`  ✓ ${path.relative(RADACINA, iesire)} · ${(octeti / 1e6).toFixed(2)} MB`);
      if (cadre) {
        await mkdir(cadre, { recursive: true });
        for (const t of [2, 8, 15, 22, 28]) await exec('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(t), '-i', iesire, '-frames:v', '1', path.join(cadre, `${clip.id}-${t}s.png`)]);
      }
    }
  } finally {
    await browser.close();
    opreste();
  }
  const toate = (await readdir(IESIRE)).filter((f) => f.endsWith('.mp4'));
  console.log(`Gata: ${toate.length} clipuri în ${path.relative(RADACINA, IESIRE)}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
