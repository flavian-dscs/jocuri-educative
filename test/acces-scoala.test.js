'use strict';
// 🔒 Paginile școlii deschise după adresă de un rol fără drept arată „Nu aveți acces la această pagină” (cu butonul spre
// pagina de start), nu o pagină goală. Tabelul rolurilor din app.js ține pasul cu rutele, cu manualul și cu serverul.
process.env.DB_FILE = ':memory:';
process.env.ADMIN_PASSWORD = 'parola-admin';
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const app = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'app.js'), 'utf8');
const bloc = app.match(/const TOTI = (\[[^\]]*\]);\nconst ACCES_SCOALA = (\{[\s\S]*?\n\});/);
// eslint-disable-next-line no-new-func
const ACCES = bloc ? new Function(`const TOTI = ${bloc[1]}; return ${bloc[2]};`)() : null;
const ROLURI = ['director', 'profesor', 'secretariat', 'contabilitate', 'proiect'];
const SERVERUL_HOTARASTE = ['rapoarte']; // conducerea proiectului le vede și ea: hotărăște serverul (refuzul lui arată tot „Nu aveți acces”)

test('tabelul rolurilor acoperă toate paginile școlii din rute', () => {
  assert.ok(ACCES, 'ACCES_SCOALA nu se poate citi din app.js');
  const rute = [...app.matchAll(/^\s*\['\/scoala\/:orgId(?:\/([a-z-]+))?',/gm)].map((m) => m[1] || '');
  assert.ok(rute.length > 20, `rutele citite greșit: ${rute.length}`);
  const lipsa = rute.filter((p) => !(p in ACCES) && !SERVERUL_HOTARASTE.includes(p));
  assert.deepEqual(lipsa, [], `pagini ale școlii fără roluri: ${lipsa.join(', ')}`);
  for (const [p, r] of Object.entries(ACCES)) {
    assert.ok(rute.includes(p), `pagina ${p} nu există în rute`);
    assert.ok(r.length && r.every((x) => ROLURI.includes(x)), `${p}: roluri necunoscute`);
    assert.ok(r.includes('director'), `${p}: directorul vede toate paginile școlii`);
  }
});

test('manualul nu trimite un rol spre o pagină pe care nu o poate deschide', () => {
  const manual = require('../server/manual');
  const gresit = [];
  for (const a of manual.articole('scoala')) {
    for (const p of a.pagini) {
      const m = p.match(/^\/scoala\/:orgId(?:\/([a-z-]+))?$/);
      if (!m || !m[1] || !(m[1] in ACCES)) continue; // panoul școlii („Școala”): cine nu e director ajunge la pagina lui de start
      for (const r of a.roluri) if (ROLURI.includes(r) && !ACCES[m[1] || ''].includes(r)) gresit.push(`${a.id}: ${r} → ${p}`);
    }
  }
  assert.deepEqual(gresit, []);
});

test('meniul: fiecare link al unui rol duce la o pagină pe care rolul o poate deschide', () => {
  // meniul școlii pentru personal (secretariat, contabilitate, proiect) și pentru profesori, cum e scris în layout()
  const personal = { secretariat: ['birou', 'calendar-director', 'pontaj', 'documente-birou', 'registru', 'adeverinte-elevi', 'legatura', 'plata-cu-ora', 'alop', 'cab', 'opme', 'forexebug', 'salarii', 'documente'], contabilitate: ['birou', 'pontaj', 'documente-birou', 'plata-cu-ora', 'alop', 'cab', 'opme', 'forexebug', 'salarii', 'documente'], proiect: ['birou', 'pontaj', 'documente'] };
  const profesor = ['clasele-mele', 'jocuri', 'intrebari', 'primii', 'raport-invatare', 'pontaj', 'plata-cu-ora'];
  for (const [rol, pagini] of Object.entries({ ...personal, profesor })) for (const p of pagini) assert.ok(ACCES[p].includes(rol), `${rol} → ${p}`);
  // și invers: ce e doar al directorului nu e în meniul profesorului
  for (const p of ['profesori', 'clase', 'elevi', 'jurnal', 'raport-en', 'legatura', 'registru', 'alop']) assert.ok(!ACCES[p].includes('profesor'), p);
  // linkurile din meniu care sunt scrise doar pentru director (isAdmin) nu sunt deschise profesorului
  const doarAdmin = [...app.matchAll(/isAdmin \? (?:badgeLegatura\()?navLink\(`\$\{base\}\/([a-z-]+)`/g)].map((m) => m[1]);
  assert.ok(doarAdmin.length >= 8, `meniul citit greșit: ${doarAdmin.length}`);
  // excepții: biroul (profesorul vede licența și pontajul), Raportul ÎR (deschis din PRIMII echipei de proiect, chiar profesor)
  for (const p of doarAdmin) if (!['birou', 'raport-ir'].includes(p)) assert.ok(!ACCES[p].includes('profesor'), `meniul îl arată doar directorului: ${p}`);
});

test('pagina „Nu aveți acces”: la rolul fără drept și la orice refuz al serverului, cu drumul înapoi', () => {
  assert.match(app, /'🔒 Nu aveți acces la această pagină'/);
  assert.match(app, /'⬅ Înapoi la pagina mea'/);
  assert.match(app, /if \(acces && !acces\.voie\) return main\.append\(faraAcces\(\)\);/);
  assert.match(app, /if \(err\.status === 403\) return main\.replaceChildren\(faraAcces\(err\.message\)\);/);
});
