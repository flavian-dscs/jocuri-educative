'use strict';
// Baza de date SQLite (modulul node:sqlite inclus în Node.js 22+).
const fs = require('node:fs');
const path = require('node:path');
const { DatabaseSync } = require('node:sqlite');

const DB_FILE = process.env.DB_FILE || path.join(__dirname, '..', 'data', 'platforma.db');

const SCHEMA = `
CREATE TABLE IF NOT EXISTS users (
  id            INTEGER PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  name          TEXT NOT NULL,
  phone         TEXT,
  password_hash TEXT NOT NULL,
  is_superadmin INTEGER NOT NULL DEFAULT 0,
  must_change_password INTEGER NOT NULL DEFAULT 1,
  active        INTEGER NOT NULL DEFAULT 1,
  last_login_at TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token      TEXT PRIMARY KEY,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS organizations (
  id         INTEGER PRIMARY KEY,
  name       TEXT NOT NULL,
  type       TEXT NOT NULL DEFAULT 'scoala',
  city       TEXT,
  county     TEXT,
  address    TEXT,
  phone      TEXT,
  email      TEXT,
  cui        TEXT,
  notes      TEXT,
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS licenses (
  id           INTEGER PRIMARY KEY,
  org_id       INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  plan         TEXT NOT NULL DEFAULT 'standard',
  max_students INTEGER NOT NULL DEFAULT 300,
  max_teachers INTEGER NOT NULL DEFAULT 30,
  starts_on    TEXT NOT NULL,
  ends_on      TEXT NOT NULL,
  status       TEXT NOT NULL DEFAULT 'activa',
  price        REAL,
  notes        TEXT,
  created_by   INTEGER REFERENCES users(id),
  created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS org_members (
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  -- secretariat, contabilitate, proiect: personalul fără acces la clase, elevi, jocuri și lecții (nu intră în licență)
  role       TEXT NOT NULL CHECK (role IN ('director','profesor','secretariat','contabilitate','proiect')),
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, user_id)
);

CREATE TABLE IF NOT EXISTS classes (
  id               INTEGER PRIMARY KEY,
  org_id           INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  grade            INTEGER NOT NULL CHECK (grade BETWEEN 0 AND 12),
  letter           TEXT NOT NULL DEFAULT '',
  school_year      TEXT NOT NULL,
  homeroom_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  active           INTEGER NOT NULL DEFAULT 1,
  created_at       TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS class_teachers (
  class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject    TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (class_id, user_id)
);

CREATE TABLE IF NOT EXISTS students (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  first_name TEXT NOT NULL,
  last_name  TEXT NOT NULL,
  gender     TEXT NOT NULL CHECK (gender IN ('F','M')),
  username   TEXT NOT NULL UNIQUE,
  xp         INTEGER NOT NULL DEFAULT 0,
  coins      INTEGER NOT NULL DEFAULT 0,
  active     INTEGER NOT NULL DEFAULT 1,
  created_by INTEGER REFERENCES users(id),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS game_sessions (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  game_id    TEXT NOT NULL,
  started_at TEXT NOT NULL DEFAULT (datetime('now')),
  ended_at   TEXT
);

CREATE TABLE IF NOT EXISTS game_results (
  id          INTEGER PRIMARY KEY,
  session_id  INTEGER NOT NULL REFERENCES game_sessions(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  correct     INTEGER NOT NULL DEFAULT 0,
  won         INTEGER NOT NULL DEFAULT 0,
  xp          INTEGER NOT NULL DEFAULT 0,
  coins       INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS student_stickers (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  sticker_id TEXT NOT NULL,
  count      INTEGER NOT NULL DEFAULT 0,
  first_at   TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, sticker_id)
);

CREATE TABLE IF NOT EXISTS sticker_events (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  kind       TEXT NOT NULL CHECK (kind IN ('plic','schimb','pagina')),
  detail     TEXT,
  coins      INTEGER NOT NULL DEFAULT 0,
  xp         INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS questions (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  grade       INTEGER NOT NULL CHECK (grade BETWEEN 0 AND 4),
  subject     TEXT NOT NULL,
  topic       TEXT,
  kind        TEXT NOT NULL,
  prompt      TEXT NOT NULL,
  answer      TEXT NOT NULL,
  wrong       TEXT NOT NULL DEFAULT '[]',
  visual      TEXT,
  explanation TEXT,
  level       TEXT NOT NULL DEFAULT 'normal',
  lesson      TEXT,
  active      INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS activity_log (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER REFERENCES organizations(id) ON DELETE SET NULL,
  user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  action     TEXT NOT NULL,
  details    TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

-- fiecare răspuns dat într-un joc sau la o temă (pentru raportul învățătorului și repetarea greșelilor)
CREATE TABLE IF NOT EXISTS answers (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id    INTEGER REFERENCES classes(id) ON DELETE CASCADE,
  student_id  INTEGER REFERENCES students(id) ON DELETE CASCADE,
  session_id  INTEGER REFERENCES game_sessions(id) ON DELETE SET NULL,
  homework_id INTEGER REFERENCES homework(id) ON DELETE SET NULL,
  subject     TEXT NOT NULL,
  topic       TEXT,
  lesson      TEXT,
  cheie       TEXT NOT NULL,
  prompt      TEXT NOT NULL,
  answer      TEXT NOT NULL DEFAULT '',
  correct     INTEGER NOT NULL DEFAULT 0,
  exercise    TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);

-- teme pentru acasă: elevii le deschid cu un link, fără cont
CREATE TABLE IF NOT EXISTS homework (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  code       TEXT NOT NULL UNIQUE,
  title      TEXT NOT NULL,
  grade      INTEGER NOT NULL,
  lessons    TEXT NOT NULL DEFAULT '[]',
  subjects   TEXT NOT NULL DEFAULT '[]',
  level      TEXT NOT NULL DEFAULT 'normal',
  count      INTEGER NOT NULL DEFAULT 10,
  due_on     TEXT,
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS homework_results (
  homework_id  INTEGER NOT NULL REFERENCES homework(id) ON DELETE CASCADE,
  student_id   INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  correct      INTEGER NOT NULL DEFAULT 0,
  total        INTEGER NOT NULL DEFAULT 0,
  best_correct INTEGER NOT NULL DEFAULT 0,
  attempts     INTEGER NOT NULL DEFAULT 0,
  xp           INTEGER NOT NULL DEFAULT 0,
  coins        INTEGER NOT NULL DEFAULT 0,
  first_at     TEXT NOT NULL DEFAULT (datetime('now')),
  last_at      TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (homework_id, student_id)
);

-- fiecare încercare la o temă (și „Repară greșelile”), ca învățătorul să vadă: 8/10 prima dată, apoi 2/2
CREATE TABLE IF NOT EXISTS homework_attempts (
  id          INTEGER PRIMARY KEY,
  homework_id INTEGER NOT NULL REFERENCES homework(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  kind        TEXT NOT NULL DEFAULT 'tema',
  correct     INTEGER NOT NULL DEFAULT 0,
  total       INTEGER NOT NULL DEFAULT 0,
  details     TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_homework_attempts ON homework_attempts(homework_id, student_id);

-- picturile din „Atelierul de pictură”: fiecare elev își are galeria; se pot trimite părinților
CREATE TABLE IF NOT EXISTS student_desene (
  id          INTEGER PRIMARY KEY,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id    INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  desen       TEXT NOT NULL,
  titlu       TEXT NOT NULL,
  mime        TEXT NOT NULL DEFAULT 'image/jpeg',
  imagine     BLOB NOT NULL,
  trimis      INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_student_desene ON student_desene(student_id, id);
CREATE INDEX IF NOT EXISTS idx_student_desene_clasa ON student_desene(class_id, id);
-- Kooli, prietenul copilului acasă: turul de la prima intrare și dacă știe să citească
CREATE TABLE IF NOT EXISTS kooli_copil (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  intro_la    TEXT,
  citeste     INTEGER,
  cuvinte_min INTEGER
);
-- salutul lui Kooli pe nume („Bună, Mara!”), generat o singură dată pentru fiecare frază
CREATE TABLE IF NOT EXISTS voce_nume (
  text        TEXT PRIMARY KEY,
  mp3         BLOB NOT NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
-- tot ce citește Kooli cu vocea lui (întrebările, variantele, salutul pe nume), generat o singură dată pe voce
CREATE TABLE IF NOT EXISTS voce_text (
  voce TEXT NOT NULL,
  text TEXT NOT NULL,
  mp3 BLOB NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (voce, text)
);
-- bănuții din Atelierul de pictură de acasă, pe zi (cu plafon)
CREATE TABLE IF NOT EXISTS atelier_bani (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi          TEXT NOT NULL,
  bani        INTEGER NOT NULL DEFAULT 0,
  picturi     INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi)
);

-- recapitularea lecțiilor: după 1 zi, 1 săptămână, 1 lună (pasul crește doar dacă clasa a știut)
CREATE TABLE IF NOT EXISTS recaps (
  id          INTEGER PRIMARY KEY,
  class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  lesson      TEXT NOT NULL,
  taught_on   TEXT NOT NULL,
  step        INTEGER NOT NULL DEFAULT 0,
  due_on      TEXT,
  last_on     TEXT,
  last_result TEXT,
  source      TEXT NOT NULL DEFAULT 'auto',
  UNIQUE (class_id, lesson)
);

-- provocarea zilnică acasă: câte un rând pe elev și zi (doar luni–vineri)
CREATE TABLE IF NOT EXISTS daily (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  day        TEXT NOT NULL,
  correct    INTEGER NOT NULL DEFAULT 0,
  total      INTEGER NOT NULL DEFAULT 0,
  xp         INTEGER NOT NULL DEFAULT 0,
  coins      INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, day)
);

-- raportul săptămânal pentru părinți: mesajul învățătorului (student_id 0 = pentru toată clasa)
CREATE TABLE IF NOT EXISTS weekly_notes (
  class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  week       TEXT NOT NULL,
  student_id INTEGER NOT NULL DEFAULT 0,
  text       TEXT NOT NULL DEFAULT '',
  PRIMARY KEY (class_id, week, student_id)
);

-- diplomele: automate (unitate învățată, serie la provocare, pagină de album) sau date de învățător
CREATE TABLE IF NOT EXISTS diplomas (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  kind       TEXT NOT NULL CHECK (kind IN ('unitate','serie','album','manual')),
  key        TEXT NOT NULL,
  emoji      TEXT NOT NULL DEFAULT '🏆',
  title      TEXT NOT NULL,
  text       TEXT NOT NULL DEFAULT '',
  model      INTEGER,
  awarded_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (student_id, key)
);
CREATE INDEX IF NOT EXISTS idx_diplomas_class ON diplomas(class_id, created_at);

-- harta greșelilor și raportul clasei: grupează pe lecții și elevi doar din index, fără să citească rândurile.
-- Începe cu (class_id, created_at), deci ține și locul vechiului idx_answers_class (scos: un index în minus la fiecare răspuns salvat).
CREATE INDEX IF NOT EXISTS idx_answers_harta ON answers(class_id, created_at, lesson, student_id, correct);
DROP INDEX IF EXISTS idx_answers_class;
CREATE INDEX IF NOT EXISTS idx_answers_student ON answers(student_id, cheie);
-- fișa elevului, rapoartele pe perioadă și drumul de acasă: răspunsurile unui copil pe o perioadă, citite doar din index
CREATE INDEX IF NOT EXISTS idx_answers_elev_timp ON answers(student_id, created_at, subject, lesson, correct);
-- rezultatele unei teme (remediere, literație): fără el, fiecare temă citea tot tabelul de răspunsuri
CREATE INDEX IF NOT EXISTS idx_answers_tema ON answers(homework_id, student_id) WHERE homework_id IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_homework_class ON homework(class_id, created_at);
CREATE INDEX IF NOT EXISTS idx_licenses_org ON licenses(org_id);
CREATE INDEX IF NOT EXISTS idx_members_user ON org_members(user_id);
-- aplicația pentru familii (B2C): contul părintelui, copiii lui și drumul lecțiilor
CREATE TABLE IF NOT EXISTS parents (
  id            INTEGER PRIMARY KEY,
  email         TEXT NOT NULL UNIQUE,
  name          TEXT NOT NULL DEFAULT '',
  password_hash TEXT,
  google_sub    TEXT UNIQUE,
  pin_hash      TEXT,
  premium_until TEXT,
  created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS parent_sessions (
  token        TEXT PRIMARY KEY,
  parent_id    INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  expires_at   TEXT NOT NULL,
  parinte_pana TEXT
);
CREATE TABLE IF NOT EXISTS family_children (
  parent_id  INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (parent_id, student_id)
);
-- ⭐ Premium pe copil (Flavian, 30.12.2026): copiii acoperiți de abonamentul plătit al unui părinte
CREATE TABLE IF NOT EXISTS premium_copii (
  parent_id  INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  de_la      TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (parent_id, student_id)
);
-- 📱 un profil de copil (acasă) e deschis pe un singur dispozitiv o dată: ultimul dispozitiv care l-a deschis
CREATE TABLE IF NOT EXISTS dispozitiv_copil (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  dispozitiv TEXT NOT NULL,
  vazut      INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS drum (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson     TEXT NOT NULL,
  facuta     INTEGER NOT NULL DEFAULT 0,
  sarita     INTEGER NOT NULL DEFAULT 0,
  deblocata  INTEGER NOT NULL DEFAULT 0,
  at         TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, lesson)
);
CREATE TABLE IF NOT EXISTS timp_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  day        TEXT NOT NULL,
  sec        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, day)
);
-- după fiecare lecție: mesajul pentru părinte, punctele de discuție (scrise o dată pe lecție) și fișa
CREATE TABLE IF NOT EXISTS notificari (
  id         INTEGER PRIMARY KEY,
  parent_id  INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
  kind       TEXT NOT NULL,
  title      TEXT NOT NULL,
  data       TEXT NOT NULL DEFAULT '{}',
  citita     INTEGER NOT NULL DEFAULT 0,
  emailed    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_notificari_parent ON notificari(parent_id, id);
CREATE TABLE IF NOT EXISTS discutii (
  lesson     TEXT PRIMARY KEY,
  items      TEXT NOT NULL,
  sursa      TEXT NOT NULL DEFAULT 'ai',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS fise_familie (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  lesson     TEXT NOT NULL,
  deschisa   INTEGER NOT NULL DEFAULT 0,
  gratuita   INTEGER NOT NULL DEFAULT 0,
  deschisa_la TEXT,
  correct    INTEGER,
  total      INTEGER,
  done_at    TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (student_id, lesson)
);
-- notificările pe telefon (Web Push) și setările păstrate de server (de ex. cheile VAPID)
-- comunitatea din aplicația pentru familii: prieteni aprobați de părinți, reacții, liga săptămânală, provocări
CREATE TABLE IF NOT EXISTS prietenii (
  id         INTEGER PRIMARY KEY,
  din        INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  spre       INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  stare      TEXT NOT NULL DEFAULT 'cerere' CHECK (stare IN ('cerere','prieteni')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (din, spre)
);
CREATE TABLE IF NOT EXISTS reactii (
  id         INTEGER PRIMARY KEY,
  din        INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  spre       INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  tip        TEXT NOT NULL,
  zi         TEXT NOT NULL,
  vazuta     INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (din, spre, zi)
);
CREATE TABLE IF NOT EXISTS liga_grupe (
  id         INTEGER PRIMARY KEY,
  saptamana  TEXT NOT NULL,
  nivel      INTEGER NOT NULL,
  grade      INTEGER NOT NULL,
  incheiata  INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS liga_membri (
  grupa      INTEGER NOT NULL REFERENCES liga_grupe(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  saptamana  TEXT NOT NULL,
  xp         INTEGER NOT NULL DEFAULT 0,
  lectii     INTEGER NOT NULL DEFAULT 0,
  loc        INTEGER,
  rezultat   TEXT,
  vazut      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (saptamana, student_id)
);
CREATE INDEX IF NOT EXISTS idx_liga_membri_grupa ON liga_membri(grupa);
CREATE TABLE IF NOT EXISTS provocari (
  id         INTEGER PRIMARY KEY,
  din        INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  spre       INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  saptamana  TEXT NOT NULL,
  stare      TEXT NOT NULL DEFAULT 'propusa' CHECK (stare IN ('propusa','acceptata','refuzata','incheiata')),
  castigator INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE (din, spre, saptamana)
);
-- duelul cu prietenul, acasă: cel care provoacă alege domeniul, amândoi răspund la aceleași întrebări
CREATE TABLE IF NOT EXISTS dueluri (
  id         INTEGER PRIMARY KEY,
  a          INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  b          INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  clasa      INTEGER NOT NULL,
  materie    TEXT NOT NULL,
  intrebari  TEXT NOT NULL,
  stare      TEXT NOT NULL DEFAULT 'pregatit' CHECK (stare IN ('pregatit','asteapta','gata','refuzat','expirat')),
  rasp_a     TEXT, scor_a INTEGER, timp_a INTEGER, start_a TEXT, a_jucat_la TEXT,
  rasp_b     TEXT, scor_b INTEGER, timp_b INTEGER, start_b TEXT,
  castigator INTEGER,
  vazut_a    INTEGER NOT NULL DEFAULT 0,
  vazut_b    INTEGER NOT NULL DEFAULT 0,
  gata_la    TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_dueluri_a ON dueluri(a, stare);
CREATE INDEX IF NOT EXISTS idx_dueluri_b ON dueluri(b, stare);
-- duelul LIVE: amândoi joacă deodată, după ce prietenul acceptă invitația (deschis_la: ms, ceasul serverului)
CREATE TABLE IF NOT EXISTS dueluri_live (
  id          INTEGER PRIMARY KEY,
  a           INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  b           INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  clasa       INTEGER NOT NULL,
  materie     TEXT NOT NULL,
  intrebari   TEXT NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'invitat' CHECK (stare IN ('invitat','joc','gata','refuzat','anulat','expirat')),
  i           INTEGER NOT NULL DEFAULT 0,
  deschis_la  INTEGER,
  rasp_a      TEXT, scor_a INTEGER, timp_a INTEGER,
  rasp_b      TEXT, scor_b INTEGER, timp_b INTEGER,
  castigator  INTEGER,
  terminat_la INTEGER,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_dueluri_live_a ON dueluri_live(a, stare);
CREATE INDEX IF NOT EXISTS idx_dueluri_live_b ON dueluri_live(b, stare);
-- duelul LIVE părinte–copil, fiecare pe telefonul lui, în același cont de familie (a = copilul, b = părintele):
-- nu intră în dueluri/dueluri_live, deci nici în scorurile și insignele dintre prieteni. Telefonul părintelui
-- se recunoaște după un token al duelului (aici doar amprenta lui, sha256), primit când trimite sau acceptă invitația.
CREATE TABLE IF NOT EXISTS dueluri_parinte (
  id          INTEGER PRIMARY KEY,
  parent_id   INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  de_la       TEXT NOT NULL CHECK (de_la IN ('parinte','copil')),
  cine        TEXT,
  token       TEXT,
  clasa       INTEGER NOT NULL,
  materie     TEXT NOT NULL,
  intrebari   TEXT NOT NULL,
  stare       TEXT NOT NULL DEFAULT 'invitat' CHECK (stare IN ('invitat','joc','gata','refuzat','anulat','expirat')),
  i           INTEGER NOT NULL DEFAULT 0,
  deschis_la  INTEGER,
  rasp_a      TEXT, scor_a INTEGER, timp_a INTEGER,
  rasp_b      TEXT, scor_b INTEGER, timp_b INTEGER,
  castigator  TEXT,
  terminat_la INTEGER,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_dueluri_parinte ON dueluri_parinte(parent_id, stare);
CREATE INDEX IF NOT EXISTS idx_dueluri_parinte_copil ON dueluri_parinte(student_id, stare);
-- „De-a meseriile”: cele mai multe stele pe meserie și turele cu bănuți de azi
CREATE TABLE IF NOT EXISTS meserii (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  meserie    TEXT NOT NULL,
  stele      INTEGER NOT NULL DEFAULT 0,
  ture       INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, meserie)
);
-- cele 10 niveluri ale fiecărei meserii: cele mai multe stele la fiecare nivel (nivelul următor se deschide cu cel puțin 2)
CREATE TABLE IF NOT EXISTS meserii_nivele (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  meserie    TEXT NOT NULL,
  nivel      INTEGER NOT NULL,
  stele      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, meserie, nivel)
);
CREATE TABLE IF NOT EXISTS meserii_zi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  n          INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (student_id, zi)
);
CREATE TABLE IF NOT EXISTS insigne (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  cod        TEXT NOT NULL,
  titlu      TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- chatul între prieteni (aplicația pentru familii): doar prieteni aprobați, filtrat, citit de părinți
CREATE TABLE IF NOT EXISTS mesaje (
  id         INTEGER PRIMARY KEY,
  din        INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  spre       INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  text       TEXT NOT NULL,
  stare      TEXT NOT NULL DEFAULT 'trimis' CHECK (stare IN ('trimis','blocat')),
  motiv      TEXT,
  citit      INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_mesaje_pereche ON mesaje(din, spre, id);
CREATE INDEX IF NOT EXISTS idx_mesaje_spre ON mesaje(spre, citit);
CREATE TABLE IF NOT EXISTS raportari (
  id          INTEGER PRIMARY KEY,
  mesaj_id    INTEGER NOT NULL REFERENCES mesaje(id) ON DELETE CASCADE,
  de_la       INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  stare       TEXT NOT NULL DEFAULT 'deschisa' CHECK (stare IN ('deschisa','rezolvata')),
  decizie     TEXT,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  rezolvat_la TEXT,
  UNIQUE (mesaj_id)
);
-- concursul național (aplicația pentru familii)
CREATE TABLE IF NOT EXISTS concursuri (
  id          INTEGER PRIMARY KEY,
  nume        TEXT NOT NULL,
  calif_start TEXT NOT NULL,
  calif_end   TEXT NOT NULL,
  semi_at     TEXT NOT NULL,
  finala_at   TEXT NOT NULL,
  regulament  TEXT,
  finalizat   INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS concurs_parteneri (
  id         INTEGER PRIMARY KEY,
  concurs_id INTEGER NOT NULL REFERENCES concursuri(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  premiu     TEXT,
  link       TEXT,
  logo       TEXT
);
CREATE TABLE IF NOT EXISTS concurs_inscrieri (
  concurs_id   INTEGER NOT NULL REFERENCES concursuri(id) ON DELETE CASCADE,
  student_id   INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  parent_id    INTEGER REFERENCES parents(id) ON DELETE SET NULL,
  grade        INTEGER NOT NULL,
  oras         TEXT NOT NULL,
  descalificat INTEGER NOT NULL DEFAULT 0,
  nume_complet TEXT,
  telefon      TEXT,
  adresa       TEXT,
  contact_la   TEXT,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (concurs_id, student_id)
);
CREATE TABLE IF NOT EXISTS concurs_incercari (
  id         INTEGER PRIMARY KEY,
  concurs_id INTEGER NOT NULL REFERENCES concursuri(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  faza       TEXT NOT NULL CHECK (faza IN ('calificare','semifinala','finala','antrenament')),
  zi         TEXT NOT NULL,
  intrebari  TEXT NOT NULL,
  raspunsuri TEXT NOT NULL DEFAULT '{}',
  corecte    INTEGER NOT NULL DEFAULT 0,
  timp_ms    INTEGER,
  started_at TEXT NOT NULL,
  ends_at    TEXT NOT NULL,
  gata_at    TEXT,
  suspect    INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS concurs_seturi (
  concurs_id INTEGER NOT NULL REFERENCES concursuri(id) ON DELETE CASCADE,
  faza       TEXT NOT NULL,
  grade      INTEGER NOT NULL,
  intrebari  TEXT NOT NULL,
  PRIMARY KEY (concurs_id, faza, grade)
);
CREATE INDEX IF NOT EXISTS idx_concurs_incercari ON concurs_incercari(concurs_id, faza, student_id);
CREATE TABLE IF NOT EXISTS avatar_obiecte (
  student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  obiect      TEXT NOT NULL,
  cumparat_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (student_id, obiect)
);

CREATE TABLE IF NOT EXISTS lumi (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  blocuri    TEXT NOT NULL,
  inventar   TEXT NOT NULL DEFAULT '{}',
  inimi      INTEGER NOT NULL DEFAULT 0,
  serie      INTEGER NOT NULL DEFAULT 0,
  mina_zi    TEXT,
  mina_n     INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS lume_inimi (
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  de_la      INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  PRIMARY KEY (student_id, de_la, zi)
);

CREATE TABLE IF NOT EXISTS traseu_ture (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  saptamana  TEXT NOT NULL,
  nivel      TEXT NOT NULL,
  start_at   INTEGER NOT NULL,
  puncte     INTEGER NOT NULL DEFAULT 0,
  timp_ms    INTEGER,
  zi         TEXT,
  bani       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_traseu ON traseu_ture(saptamana, nivel, timp_ms);

-- „Traseul meu”: traseele construite de copii (piesele, în ordine) și jocul prietenilor pe ele
CREATE TABLE IF NOT EXISTS trasee_copii (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  nume_a     INTEGER NOT NULL DEFAULT 0,
  nume_b     INTEGER NOT NULL DEFAULT 0,
  piese      TEXT NOT NULL,
  versiune   INTEGER NOT NULL DEFAULT 1,
  verificat  INTEGER NOT NULL DEFAULT 0,
  publicat   INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_trasee_copii ON trasee_copii(student_id, publicat);
CREATE TABLE IF NOT EXISTS trasee_copii_ture (
  id         INTEGER PRIMARY KEY,
  traseu_id  INTEGER NOT NULL REFERENCES trasee_copii(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  versiune   INTEGER NOT NULL,
  start_at   INTEGER NOT NULL,
  puncte     INTEGER NOT NULL DEFAULT 0,
  timp_ms    INTEGER,
  zi         TEXT,
  bani       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS idx_trasee_copii_ture ON trasee_copii_ture(traseu_id, timp_ms);
CREATE TABLE IF NOT EXISTS lectie_joc (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  lectie     TEXT,
  pana       INTEGER NOT NULL DEFAULT 0,
  zi         TEXT,
  corecte_zi INTEGER NOT NULL DEFAULT 0,
  cuburi_tot INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS trasee_copii_stele (
  traseu_id  INTEGER NOT NULL REFERENCES trasee_copii(id) ON DELETE CASCADE,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  stele      INTEGER NOT NULL,
  PRIMARY KEY (traseu_id, student_id)
);

CREATE TABLE IF NOT EXISTS animale (
  id         INTEGER PRIMARY KEY,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  specie     TEXT NOT NULL,
  xp         INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS magazin (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  tema       TEXT NOT NULL DEFAULT 'cofetarie',
  lei        INTEGER NOT NULL DEFAULT 0,
  stele      INTEGER NOT NULL DEFAULT 0,
  deblocate  TEXT NOT NULL DEFAULT '[]',
  zi         TEXT,
  clienti_n  INTEGER NOT NULL DEFAULT 0,
  corecti_n  INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS push_subs (
  id         INTEGER PRIMARY KEY,
  parent_id  INTEGER NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  endpoint   TEXT NOT NULL UNIQUE,
  p256dh     TEXT NOT NULL,
  auth       TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
-- întrebări raportate ca greșite de cei care joacă (le vede administratorul platformei)
CREATE TABLE IF NOT EXISTS intrebari_raportate (
  id          INTEGER PRIMARY KEY,
  cheie       TEXT NOT NULL,
  prompt      TEXT NOT NULL,
  visual      TEXT,
  choices     TEXT NOT NULL DEFAULT '[]',
  corect      TEXT,
  subject     TEXT,
  topic       TEXT,
  lectie      TEXT,
  gen         TEXT,
  motiv       TEXT NOT NULL,
  comentariu  TEXT,
  sursa       TEXT,
  user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
  stare       TEXT NOT NULL DEFAULT 'noua' CHECK (stare IN ('noua','rezolvata','ignorata')),
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  rezolvat_la TEXT
);
CREATE INDEX IF NOT EXISTS idx_intrebari_raportate ON intrebari_raportate(stare, id);
CREATE TABLE IF NOT EXISTS config (
  k TEXT PRIMARY KEY,
  v TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_classes_org ON classes(org_id);
CREATE INDEX IF NOT EXISTS idx_students_class ON students(class_id);
CREATE INDEX IF NOT EXISTS idx_students_org ON students(org_id);
CREATE INDEX IF NOT EXISTS idx_sessions_org ON game_sessions(org_id, started_at);
CREATE INDEX IF NOT EXISTS idx_results_student ON game_results(student_id);
-- învățarea remedială (ÎR): grupele, ședințele (cu prezența) și datele fiecărui copil (acordul părintelui, obiective, observații)
CREATE TABLE IF NOT EXISTS ir_grupe (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
  nume       TEXT NOT NULL,
  materie    TEXT NOT NULL DEFAULT 'ambele',
  zile       TEXT NOT NULL DEFAULT '[]',
  ora        TEXT,
  elevi      TEXT NOT NULL DEFAULT '[]',
  active     INTEGER NOT NULL DEFAULT 1,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS ir_sedinte (
  grupa_id   INTEGER NOT NULL REFERENCES ir_grupe(id) ON DELETE CASCADE,
  zi         TEXT NOT NULL,
  materie    TEXT,
  lectie     TEXT,
  tema       TEXT NOT NULL DEFAULT '',
  inscrisi   TEXT NOT NULL DEFAULT '[]',
  prezenti   TEXT NOT NULL DEFAULT '[]',
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (grupa_id, zi)
);
CREATE TABLE IF NOT EXISTS ir_elevi (
  student_id INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE CASCADE,
  acord_la   TEXT,
  retras_la  TEXT,
  obiective  TEXT NOT NULL DEFAULT '',
  observatii TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_ir_grupe_clasa ON ir_grupe(class_id, active);
-- ÎR: planul individualizat de învățare (PII) al copilului
CREATE TABLE IF NOT EXISTS ir_pii (
  student_id  INTEGER PRIMARY KEY REFERENCES students(id) ON DELETE CASCADE,
  class_id    INTEGER REFERENCES classes(id) ON DELETE CASCADE,
  inceput     TEXT NOT NULL,
  revizuire   TEXT,
  obiective   TEXT NOT NULL DEFAULT '[]',
  sprijin     TEXT NOT NULL DEFAULT '',
  familie     TEXT NOT NULL DEFAULT '',
  responsabil TEXT NOT NULL DEFAULT '',
  updated_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
);
-- literație: probele de citire fluentă (un minut, învățătorul bifează greșelile)
CREATE TABLE IF NOT EXISTS lectura_fluenta (
  id         INTEGER PRIMARY KEY,
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id   INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  zi         TEXT NOT NULL,
  text_id    TEXT,
  titlu      TEXT NOT NULL DEFAULT '',
  nivel      INTEGER,
  cuvinte    INTEGER NOT NULL,
  citite     INTEGER NOT NULL,
  gresite    INTEGER NOT NULL,
  secunde    INTEGER NOT NULL,
  cpm        INTEGER NOT NULL,
  acuratete  INTEGER NOT NULL,
  greseli    TEXT NOT NULL DEFAULT '[]',
  nota       TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE INDEX IF NOT EXISTS idx_fluenta_elev ON lectura_fluenta(student_id, zi);
-- PRIMII: echipa de proiect a școlii (un om poate avea mai multe roluri; pot fi și învățători)
CREATE TABLE IF NOT EXISTS primii_echipa (
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  rol        TEXT NOT NULL,
  created_by INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, user_id, rol)
);
-- PRIMII: documentele proiectului (grafic, buget, decizii, procese-verbale…), Excel / Word / PDF
CREATE TABLE IF NOT EXISTS primii_documente (
  id          INTEGER PRIMARY KEY,
  org_id      INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  categorie   TEXT NOT NULL,
  titlu       TEXT NOT NULL,
  nume        TEXT NOT NULL,
  mime        TEXT NOT NULL,
  marime      INTEGER NOT NULL,
  continut    BLOB NOT NULL,
  created_by  INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at  TEXT NOT NULL DEFAULT (datetime('now')),
  sters_la    TEXT
);
CREATE INDEX IF NOT EXISTS idx_primii_doc_org ON primii_documente(org_id, sters_la, id);
-- PRIMII: cererile de documente: școala trimite modelul (draftul) și ce trebuie să iasă; echipa platformei încarcă
-- documentul gata (mai târziu, generat cu Claude: server/primii-generare.js)
CREATE TABLE IF NOT EXISTS primii_cereri (
  id            INTEGER PRIMARY KEY,
  org_id        INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  titlu         TEXT NOT NULL,
  nota          TEXT NOT NULL DEFAULT '',
  nume          TEXT NOT NULL,
  mime          TEXT NOT NULL,
  marime        INTEGER NOT NULL,
  continut      BLOB NOT NULL,
  stare         TEXT NOT NULL DEFAULT 'trimis',
  raspuns       TEXT NOT NULL DEFAULT '',
  rez_nume      TEXT,
  rez_mime      TEXT,
  rez_marime    INTEGER NOT NULL DEFAULT 0,
  rez_continut  BLOB,
  rez_by        INTEGER REFERENCES users(id) ON DELETE SET NULL,
  rez_at        TEXT,
  created_by    INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at    TEXT NOT NULL DEFAULT (datetime('now')),
  actualizat_la TEXT,
  sters_la      TEXT
);
CREATE INDEX IF NOT EXISTS idx_primii_cereri_org ON primii_cereri(org_id, sters_la, id);
-- PRIMII: activitățile cu elevii (tag-urile proiectului) și structura arondată a fiecărei clase
CREATE TABLE IF NOT EXISTS primii_activitati (
  id           INTEGER PRIMARY KEY,
  org_id       INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  class_id     INTEGER REFERENCES classes(id) ON DELETE SET NULL,
  tag          TEXT NOT NULL,
  titlu        TEXT NOT NULL,
  zi           TEXT NOT NULL,
  minute       INTEGER NOT NULL DEFAULT 0,
  participanti TEXT NOT NULL DEFAULT '[]',
  parinti      INTEGER NOT NULL DEFAULT 0,
  responsabil  TEXT NOT NULL DEFAULT '',
  note         TEXT NOT NULL DEFAULT '',
  created_by   INTEGER REFERENCES users(id) ON DELETE SET NULL,
  created_at   TEXT NOT NULL DEFAULT (datetime('now')),
  sters_la     TEXT
);
CREATE INDEX IF NOT EXISTS idx_primii_act ON primii_activitati(org_id, sters_la, zi);
CREATE TABLE IF NOT EXISTS primii_structuri (
  class_id   INTEGER PRIMARY KEY REFERENCES classes(id) ON DELETE CASCADE,
  structura  TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_results_session ON game_results(session_id);
CREATE INDEX IF NOT EXISTS idx_sticker_events ON sticker_events(student_id, kind);
CREATE INDEX IF NOT EXISTS idx_questions_org ON questions(org_id, grade, subject);
CREATE INDEX IF NOT EXISTS idx_log_org ON activity_log(org_id, created_at);
`;

function open(file = DB_FILE) {
  if (file !== ':memory:') fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new DatabaseSync(file);
  // synchronous = NORMAL: în modul WAL baza rămâne mereu întreagă; doar ultimele scrieri dinaintea unei căderi de curent
  // pot lipsi. Fără el, fiecare scriere așteaptă discul (fsync), iar serverul stă pe loc la fiecare răspuns salvat.
  db.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000; PRAGMA synchronous = NORMAL;');
  // jurnalul WAL nu rămâne mare pe disc după scrieri multe (de ex. crearea școlii demo); tabelele temporare în memorie;
  // 32 MB de cache pentru pagini (sigur pe planul cu 512 MB RAM). Măsurat în ORT: −12% pe interogările paginilor.
  db.exec('PRAGMA journal_size_limit = 67108864; PRAGMA temp_store = MEMORY; PRAGMA cache_size = -32000;');
  db.exec(SCHEMA);
  // rolurile noi (secretariat, contabilitate, personal de proiect): tabela veche avea CHECK doar pentru director/profesor
  if (!(db.prepare("SELECT sql FROM sqlite_master WHERE name = 'org_members'").get()?.sql || '').includes('secretariat')) {
    db.exec('PRAGMA foreign_keys = OFF');
    db.exec(`BEGIN;
CREATE TABLE org_members_nou (
  org_id     INTEGER NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role       TEXT NOT NULL CHECK (role IN ('director','profesor','secretariat','contabilitate','proiect')),
  active     INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  PRIMARY KEY (org_id, user_id)
);
INSERT INTO org_members_nou (org_id, user_id, role, active, created_at) SELECT org_id, user_id, role, active, created_at FROM org_members;
DROP TABLE org_members;
ALTER TABLE org_members_nou RENAME TO org_members;
CREATE INDEX IF NOT EXISTS idx_members_user ON org_members(user_id);
COMMIT;`);
    db.exec('PRAGMA foreign_keys = ON');
  }
  // meseriile jucate înainte de niveluri: stelele de atunci devin stelele nivelului 1
  db.exec('INSERT OR IGNORE INTO meserii_nivele (student_id, meserie, nivel, stele) SELECT student_id, meserie, 1, stele FROM meserii WHERE stele > 0 AND student_id IN (SELECT id FROM students)');
  // bazele create înainte de coloana „lesson” (lecția din programă) o primesc acum
  if (!db.prepare('PRAGMA table_info(questions)').all().some((c) => c.name === 'lesson')) db.exec('ALTER TABLE questions ADD COLUMN lesson TEXT');
  // linkul secret prin care părinții văd progresul copilului
  if (!db.prepare('PRAGMA table_info(students)').all().some((c) => c.name === 'parent_token')) db.exec('ALTER TABLE students ADD COLUMN parent_token TEXT');
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_students_parent ON students(parent_token)');
  // biletul de ieșire: o „temă” scurtă, cu aceleași întrebări pentru toți, dată la finalul orei
  const coloane = (t) => db.prepare(`PRAGMA table_info(${t})`).all().map((c) => c.name);
  const hw = coloane('homework');
  for (const [c, def] of [
    ['kind', "TEXT NOT NULL DEFAULT 'tema'"],
    ['show_answers', 'INTEGER NOT NULL DEFAULT 1'],
    ['feedback', 'INTEGER NOT NULL DEFAULT 0'],
    ['fixed', 'TEXT'],
    ['only_students', "TEXT NOT NULL DEFAULT '[]'"],
    ['recall', 'INTEGER NOT NULL DEFAULT 0'],
    ['closes_at', 'TEXT'],
    ['options', "TEXT NOT NULL DEFAULT '{}'"], // fișa de lucru: variante, nume, răspunsuri, reflecție…
  ]) if (!hw.includes(c)) db.exec(`ALTER TABLE homework ADD COLUMN ${c} ${def}`);
  // provocarea zilnică: codul clasei, linkurile personale, lecțiile alese și setarea școlii pentru serii
  const cl = coloane('classes');
  for (const [c, def] of [
    ['zi_code', 'TEXT'],
    ['zi_mod', "TEXT NOT NULL DEFAULT 'comun'"],
    ['zi_lessons', "TEXT NOT NULL DEFAULT '[]'"],
    ['zi_week', 'TEXT'],
  ]) if (!cl.includes(c)) db.exec(`ALTER TABLE classes ADD COLUMN ${c} ${def}`);
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_classes_zi ON classes(zi_code)');
  if (!coloane('classes').includes('diploma_model')) db.exec('ALTER TABLE classes ADD COLUMN diploma_model INTEGER NOT NULL DEFAULT 1');
  if (!coloane('classes').includes('rap_comparatie')) db.exec('ALTER TABLE classes ADD COLUMN rap_comparatie INTEGER NOT NULL DEFAULT 0');
  // 🏆 clasamentul clasei (primii 10 după XP): oprit, până îl pornește învățătorul (Flavian, 29.12.2026)
  if (!coloane('classes').includes('clasament')) db.exec('ALTER TABLE classes ADD COLUMN clasament INTEGER NOT NULL DEFAULT 0');
  if (!coloane('students').includes('zi_token')) db.exec('ALTER TABLE students ADD COLUMN zi_token TEXT');
  if (!coloane('students').includes('tinuta')) db.exec('ALTER TABLE students ADD COLUMN tinuta TEXT');
  for (const [c, def] of [['animal_ales', 'INTEGER'], ['ou_caldura', 'INTEGER NOT NULL DEFAULT 0'], ['hrana_zi', 'TEXT'], ['hrana_n', 'INTEGER NOT NULL DEFAULT 0']]) {
    if (!coloane('students').includes(c)) db.exec(`ALTER TABLE students ADD COLUMN ${c} ${def}`);
  }
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_students_zi ON students(zi_token)');
  if (!coloane('organizations').includes('zi_clasament')) db.exec('ALTER TABLE organizations ADD COLUMN zi_clasament INTEGER NOT NULL DEFAULT 1');
  // 🕯️ sărbătorile religioase (Paște, Crăciun, colinde) și poveștile din Biblie, la școală: pornite de la început; directorul le poate opri
  if (!coloane('organizations').includes('sarbatori_religioase')) db.exec('ALTER TABLE organizations ADD COLUMN sarbatori_religioase INTEGER NOT NULL DEFAULT 1');
  for (const [c, def] of [['email_pref', "TEXT NOT NULL DEFAULT 'seara'"], ['rezumat_la', 'TEXT']]) if (!coloane('parents').includes(c)) db.exec(`ALTER TABLE parents ADD COLUMN ${c} ${def}`);
  for (const [c, def] of [['proba_folosita', 'INTEGER NOT NULL DEFAULT 0'], ['proba_inscriere', 'INTEGER NOT NULL DEFAULT 0'], ['stripe_customer', 'TEXT'], ['stripe_sub', 'TEXT'], ['abonament', 'TEXT'], ['abonament_plan', 'TEXT'], ['abonament_anulat', 'INTEGER NOT NULL DEFAULT 0'], ['abonament_pana', 'TEXT'], ['abonament_copii', 'INTEGER'], ['copii_schimbat_la', 'TEXT']])
    if (!coloane('parents').includes(c)) db.exec(`ALTER TABLE parents ADD COLUMN ${c} ${def}`);
  // ⭐ Premium pe copil (30.12.2026): abonamentele plătite dinainte acopereau toată familia; le păstrăm așa pentru copiii
  // din cont la trecere (prețul și ce acoperă rămân cât timp abonamentul e activ). Data plătită trece în abonament_pana.
  for (const p of db.prepare("SELECT id, premium_until FROM parents WHERE abonament IN ('active','trialing','past_due') AND abonament_pana IS NULL").all()) {
    db.prepare('UPDATE parents SET abonament_pana = ?, abonament_copii = MAX(1, (SELECT COUNT(*) FROM family_children WHERE parent_id = ?)) WHERE id = ?').run(p.premium_until, p.id, p.id);
    db.prepare('INSERT OR IGNORE INTO premium_copii (parent_id, student_id) SELECT parent_id, student_id FROM family_children WHERE parent_id = ?').run(p.id);
  }
  if (!coloane('students').includes('cod_prieten')) {
    db.exec('ALTER TABLE students ADD COLUMN cod_prieten TEXT');
    db.exec('CREATE UNIQUE INDEX IF NOT EXISTS idx_students_cod_prieten ON students(cod_prieten)');
  }
  // Jocurile favorite ale fiecărui profesor (listă JSON de id-uri), ca să le găsească repede pe tabla interactivă.
  if (!coloane('users').includes('jocuri_favorite')) db.exec("ALTER TABLE users ADD COLUMN jocuri_favorite TEXT NOT NULL DEFAULT '[]'");
  if (!coloane('kooli_copil').includes('voce')) db.exec('ALTER TABLE kooli_copil ADD COLUMN voce TEXT');
  // clipurile lui Kooli de dinainte de „v2” (cifrele citite greșit): se generează din nou, la cerere
  db.exec("DELETE FROM voce_text WHERE text NOT LIKE 'v2|%'");
  if (!coloane('students').includes('chat_oprit')) db.exec('ALTER TABLE students ADD COLUMN chat_oprit INTEGER NOT NULL DEFAULT 0');
  if (!coloane('prietenii').includes('chat_blocat')) db.exec('ALTER TABLE prietenii ADD COLUMN chat_blocat INTEGER NOT NULL DEFAULT 0');
  if (!coloane('students').includes('liga')) db.exec('ALTER TABLE students ADD COLUMN liga INTEGER NOT NULL DEFAULT 0');
  if (!coloane('parents').includes('push_lectii')) db.exec('ALTER TABLE parents ADD COLUMN push_lectii INTEGER NOT NULL DEFAULT 1');
  for (const [c, def] of [['memento_ora', 'INTEGER'], ['memento_la', 'TEXT']]) if (!coloane('family_children').includes(c)) db.exec(`ALTER TABLE family_children ADD COLUMN ${c} ${def}`);
  if (!coloane('students').includes('grade')) db.exec('ALTER TABLE students ADD COLUMN grade INTEGER'); // copiii din aplicația pentru familii, fără clasă
  // copiii de 3–6 ani din aplicația familiei (Acasă 3–6 ani): nivel = 'gradinita' + vârsta (fără data nașterii); vezi server/produse.js
  for (const [c, def] of [['nivel', 'TEXT'], ['varsta', 'INTEGER']]) if (!coloane('students').includes(c)) db.exec(`ALTER TABLE students ADD COLUMN ${c} ${def}`);
  // 🎂 ziua de naștere, opțională, FĂRĂ an ('LL-ZZ'); 🌱 „a crescut?” (de la 1 septembrie): ziua în care părintele
  // a pus ultima dată clasa sau vârsta și anii școlari deja răspunși (vezi server/crestere-copil.js; Flavian, 30.12.2026)
  for (const c of ['zi_nastere', 'profil_la', 'crestere_gata']) if (!coloane('students').includes(c)) db.exec(`ALTER TABLE students ADD COLUMN ${c} TEXT`);
  const hr = coloane('homework_results');
  if (!hr.includes('choices')) db.exec('ALTER TABLE homework_results ADD COLUMN choices TEXT');
  if (!hr.includes('feedback')) db.exec('ALTER TABLE homework_results ADD COLUMN feedback TEXT');
  // Linkurile din emailuri pentru parola uitată și invitații (păstrăm doar amprenta SHA-256 a codului).
  db.exec(`CREATE TABLE IF NOT EXISTS reset_tokens (
    token_hash TEXT PRIMARY KEY,
    tip        TEXT NOT NULL CHECK (tip IN ('profesor','parinte')),
    cont_id    INTEGER NOT NULL,
    motiv      TEXT NOT NULL DEFAULT 'resetare',
    expires_at TEXT NOT NULL,
    folosit_la TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  // mascota clasei (progresul se calculează din răspunsuri, de la created_at)
  db.exec(`CREATE TABLE IF NOT EXISTS class_mascota (
    class_id   INTEGER PRIMARY KEY REFERENCES classes(id) ON DELETE CASCADE,
    specie     TEXT NOT NULL,
    nume       TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  // steluțele clasei (purtare, ajutor, curaj), date de învățător de pe tablă
  db.exec(`CREATE TABLE IF NOT EXISTS class_stele (
    id         INTEGER PRIMARY KEY,
    class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    motiv      TEXT NOT NULL,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec('CREATE INDEX IF NOT EXISTS idx_class_stele ON class_stele(class_id, created_at)');
  db.exec('CREATE INDEX IF NOT EXISTS idx_class_stele_elev ON class_stele(student_id)');
  db.exec(`CREATE TABLE IF NOT EXISTS class_stele_tinta (
    class_id INTEGER PRIMARY KEY REFERENCES classes(id) ON DELETE CASCADE,
    tinta    INTEGER NOT NULL,
    premiu   TEXT NOT NULL DEFAULT ''
  )`);
  // „Ce facem azi”: planul zilei, pe tablă (o listă de pași pentru fiecare clasă și zi)
  db.exec(`CREATE TABLE IF NOT EXISTS class_plan (
    class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    zi         TEXT NOT NULL,
    pasi       TEXT NOT NULL DEFAULT '[]',
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (class_id, zi)
  )`);
  // lecțiile animate predate la clasă (Modul Predare): ce lecție, când și cine a predat-o
  db.exec(`CREATE TABLE IF NOT EXISTS class_lectii_predate (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id   INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    lectie     TEXT NOT NULL,
    user_id    INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec('CREATE INDEX IF NOT EXISTS idx_lectii_predate ON class_lectii_predate(class_id, lectie)');
  // steluțele câștigate în aplicația familiei (lecții, fișe, lecții animate): din ele crește Promisiunea
  db.exec(`CREATE TABLE IF NOT EXISTS stele_copil (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    n          INTEGER NOT NULL,
    sursa      TEXT NOT NULL,
    ref        TEXT NOT NULL DEFAULT '',
    zi         TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec('CREATE INDEX IF NOT EXISTS idx_stele_copil ON stele_copil(student_id, zi)');
  // Promisiunea: obiectivul pus de părinte („300 de steluțe → bicicleta”); numără steluțele de după de_la
  db.exec(`CREATE TABLE IF NOT EXISTS promisiuni (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    parent_id  INTEGER REFERENCES parents(id) ON DELETE SET NULL,
    tinta      INTEGER NOT NULL,
    premiu     TEXT NOT NULL,
    emoji      TEXT NOT NULL DEFAULT '🎁',
    de_la      INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    atinsa_la  TEXT,
    primita_la TEXT,
    anulata_la TEXT
  )`);
  db.exec('CREATE INDEX IF NOT EXISTS idx_promisiuni ON promisiuni(student_id, id)');
  if (!coloane('parents').includes('raport_sapt_la')) db.exec('ALTER TABLE parents ADD COLUMN raport_sapt_la TEXT'); // lunea ultimului raport săptămânal trimis
  // calificativele: la fiecare test de unitate (homework_id) și pe o perioadă (modul / an școlar), puse de învățător
  db.exec(`CREATE TABLE IF NOT EXISTS calificative (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    class_id    INTEGER NOT NULL REFERENCES classes(id) ON DELETE CASCADE,
    student_id  INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    subject     TEXT NOT NULL,
    homework_id INTEGER REFERENCES homework(id) ON DELETE CASCADE,
    perioada    TEXT,
    calificativ TEXT NOT NULL CHECK (calificativ IN ('FB', 'B', 'S', 'I')),
    user_id     INTEGER REFERENCES users(id) ON DELETE SET NULL,
    updated_at  TEXT NOT NULL DEFAULT (datetime('now'))
  )`);
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS ux_calificative_test ON calificative(student_id, homework_id) WHERE homework_id IS NOT NULL');
  db.exec('CREATE UNIQUE INDEX IF NOT EXISTS ux_calificative_perioada ON calificative(student_id, subject, perioada) WHERE perioada IS NOT NULL');
  db.exec('CREATE INDEX IF NOT EXISTS idx_calificative_clasa ON calificative(class_id, subject)');
  // întrebări împărtășite cu învățătorii din alte școli (❤️ și copiere în școala ta)
  if (!coloane('questions').includes('shared_at')) db.exec('ALTER TABLE questions ADD COLUMN shared_at TEXT');
  if (!coloane('questions').includes('copiata_din')) db.exec('ALTER TABLE questions ADD COLUMN copiata_din INTEGER');
  // întrebările clasei pregătitoare (grade 0, decizia lui Flavian, 26.12.2026): bazele vechi aveau CHECK doar pentru I–IV.
  // Refacem tabela din propria ei definiție (cu toate coloanele adăugate între timp), doar cu regula clasei schimbată.
  {
    const veche = db.prepare("SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'questions'").get()?.sql || '';
    if (/grade BETWEEN 1 AND 4/.test(veche)) {
      const noua = veche.replace(/grade BETWEEN 1 AND 4/, 'grade BETWEEN 0 AND 4').replace(/^CREATE TABLE\s+"?questions"?/, 'CREATE TABLE questions_nou');
      const indecsi = db.prepare("SELECT sql FROM sqlite_master WHERE type = 'index' AND tbl_name = 'questions' AND sql IS NOT NULL").all().map((r) => r.sql);
      db.exec('PRAGMA foreign_keys = OFF');
      try {
        db.exec('BEGIN');
        db.exec(noua);
        db.exec('INSERT INTO questions_nou SELECT * FROM questions');
        db.exec('DROP TABLE questions');
        db.exec('ALTER TABLE questions_nou RENAME TO questions');
        for (const x of indecsi) db.exec(x);
        db.exec('COMMIT');
      } catch (e) {
        db.exec('ROLLBACK');
        throw e;
      } finally {
        db.exec('PRAGMA foreign_keys = ON');
      }
    }
  }
  db.exec(`CREATE TABLE IF NOT EXISTS question_likes (
    question_id INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    user_id     INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    created_at  TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (question_id, user_id)
  )`);
  // acordul cu Termenii și Politica de confidențialitate (data la care a fost dat)
  if (!coloane('parents').includes('acord_la')) db.exec('ALTER TABLE parents ADD COLUMN acord_la TEXT');
  if (!coloane('users').includes('acord_la')) db.exec('ALTER TABLE users ADD COLUMN acord_la TEXT');
  if (!coloane('organizations').includes('vacanta_mobila')) db.exec('ALTER TABLE organizations ADD COLUMN vacanta_mobila TEXT'); // lunea vacanței intersemestriale (calendar.js)
  // lecțiile animate în două variante (de la clasa a II-a): cel mai mare nivel terminat (1 = De bază, 2 = Completă)
  db.exec(`CREATE TABLE IF NOT EXISTS animata_nivel (
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    lectie     TEXT NOT NULL,
    nivel      INTEGER NOT NULL,
    at         TEXT NOT NULL DEFAULT (datetime('now')),
    PRIMARY KEY (student_id, lectie)
  )`);
  if (!coloane('lectie_joc').includes('nivel')) db.exec("ALTER TABLE lectie_joc ADD COLUMN nivel TEXT NOT NULL DEFAULT 'baza'");
  // recompense fără noroc: comoara lecției dă bănuți (totalul lor); Mina dă cuburile într-o ordine fixă (câte a săpat)
  if (!coloane('lectie_joc').includes('banuti_tot')) db.exec('ALTER TABLE lectie_joc ADD COLUMN banuti_tot INTEGER NOT NULL DEFAULT 0');
  if (!coloane('lumi').includes('mina_tot')) db.exec('ALTER TABLE lumi ADD COLUMN mina_tot INTEGER NOT NULL DEFAULT 0');
  if (!coloane('lumi').includes('puse')) db.exec('ALTER TABLE lumi ADD COLUMN puse INTEGER NOT NULL DEFAULT 0'); // cuburi așezate (abțibildurile din jocuri)
  // Lumea Cuburilor: provocările de construcție făcute ({ id: { zi, x, y, z } }) și comoara zilei ({ zi, x, y, z, gasita })
  if (!coloane('lumi').includes('provocari')) db.exec("ALTER TABLE lumi ADD COLUMN provocari TEXT NOT NULL DEFAULT '{}'");
  if (!coloane('lumi').includes('comoara')) db.exec('ALTER TABLE lumi ADD COLUMN comoara TEXT');
  // lecțiile animate: bănuții pentru efort (greșelile reparate la a doua încercare), o dată pe zi pe lecție
  db.exec(`CREATE TABLE IF NOT EXISTS animata_efort (
    student_id INTEGER NOT NULL REFERENCES students(id) ON DELETE CASCADE,
    lectie     TEXT NOT NULL,
    zi         TEXT NOT NULL,
    banuti     INTEGER NOT NULL,
    PRIMARY KEY (student_id, lectie, zi)
  )`);
  if (!coloane('class_lectii_predate').includes('nivel')) db.exec("ALTER TABLE class_lectii_predate ADD COLUMN nivel TEXT NOT NULL DEFAULT 'baza'");
  // școala demo pentru prezentări (server/demo-scoala.js) și sesiunile deschise în ea de administratorul platformei
  if (!coloane('organizations').includes('demo')) db.exec('ALTER TABLE organizations ADD COLUMN demo INTEGER NOT NULL DEFAULT 0');
  if (!coloane('sessions').includes('demo_admin')) db.exec('ALTER TABLE sessions ADD COLUMN demo_admin INTEGER');
  // 🌐 limba aplicației aleasă de om (ro, en, fr, hu; NULL = încă nealeasă: rămâne cea a dispozitivului)
  if (!coloane('users').includes('limba')) db.exec('ALTER TABLE users ADD COLUMN limba TEXT');
  if (!coloane('parents').includes('limba')) db.exec('ALTER TABLE parents ADD COLUMN limba TEXT');
  // 📣 de unde vine contul nou (server/sursa-cont.js): codurile UTM din linkul reclamei (doar cele din adresă, fără cookie)
  // și răspunsul la „De unde ați aflat de noi?” (opțional); le vede doar administratorul platformei, numărate
  for (const t of ['parents', 'users']) {
    for (const c of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'aflat_de_la', 'aflat_text']) if (!coloane(t).includes(c)) db.exec(`ALTER TABLE ${t} ADD COLUMN ${c} TEXT`);
  }
  // ⚡ indexuri măsurate în testarea dinaintea lansării (ORT, zona G), pe o bază de 51 de școli, 12.578 de elevi și
  // 2,2 milioane de răspunsuri. Între paranteze: interogarea ajutată și timpul înainte → după.
  db.exec(`
    -- meniul fiecărei pagini (lista claselor, ultimul joc), panoul școlii, pagina clasei (8 → 0,08 ms)
    CREATE INDEX IF NOT EXISTS idx_sessions_class ON game_sessions(class_id, started_at);
    -- mascota clasei la sfârșitul fiecărui joc pe tablă (459 → 0,01 ms)
    CREATE INDEX IF NOT EXISTS idx_answers_sesiune ON answers(session_id) WHERE session_id IS NOT NULL;
    -- după fiecare lecție acasă și raportul săptămânal pentru părinți (112 → 0,002 ms; raportul: 447 s → 7 s)
    CREATE INDEX IF NOT EXISTS idx_notificari_copil ON notificari(student_id, kind, created_at);
    -- părinții unui copil (la fiecare lecție acasă) și ștergerea copilului
    CREATE INDEX IF NOT EXISTS idx_family_copil ON family_children(student_id);
    -- rezumatul de seară trimis părinților (71 → 1,7 ms)
    CREATE INDEX IF NOT EXISTS idx_notificari_netrimise ON notificari(parent_id) WHERE emailed = 0;
    -- săptămâna copilului, legătura cu părinții (13 → 0,01 ms pe fiecare elev)
    CREATE INDEX IF NOT EXISTS idx_hw_results_elev ON homework_results(student_id);
    -- calificativele unui test (raportul învățării, evaluarea) și ștergerea unui test sau a unui copil
    CREATE INDEX IF NOT EXISTS idx_calificative_test ON calificative(homework_id) WHERE homework_id IS NOT NULL;
    CREATE INDEX IF NOT EXISTS idx_calificative_elev ON calificative(student_id);
    -- raportul învățării pe profesor și adeverința profesorului (13 → 0,01 ms)
    CREATE INDEX IF NOT EXISTS idx_homework_autor ON homework(created_by, created_at);
    CREATE INDEX IF NOT EXISTS idx_homework_org ON homework(org_id, created_at);
    CREATE INDEX IF NOT EXISTS idx_class_stele_autor ON class_stele(user_id, created_at);
    -- fluența citirii pe clasă (remediere)
    CREATE INDEX IF NOT EXISTS idx_fluenta_clasa ON lectura_fluenta(class_id, zi);
    -- sesiunile expirate se șterg zilnic
    CREATE INDEX IF NOT EXISTS idx_sessions_expira ON sessions(expires_at);
  `);
  return db;
}

const db = open();

/** Rulează fn într-o tranzacție; anulează totul dacă apare o eroare. */
function tx(fn) {
  // deja într-o tranzacție (o funcție care o folosește e chemată din alta): face parte din ea
  if (db.isTransaction) return fn();
  db.exec('BEGIN');
  try {
    const result = fn();
    db.exec('COMMIT');
    return result;
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

// Interogările pregătite o dată și refolosite (pregătirea costă de câteva ori mai mult decât rularea).
// Textele care se schimbă de la o cerere la alta (liste IN (?, ?, …) de lungimi diferite) ar umple memoria:
// păstrăm cel mult 1000, cele vechi ies primele.
const PREGATITE = new Map();
function pregatita(sql) {
  let st = PREGATITE.get(sql);
  if (!st) {
    st = db.prepare(sql);
    PREGATITE.set(sql, st);
    if (PREGATITE.size > 1000) PREGATITE.delete(PREGATITE.keys().next().value);
  }
  return st;
}
const one = (sql, ...params) => pregatita(sql).get(...params) ?? null;
const all = (sql, ...params) => pregatita(sql).all(...params);
const run = (sql, ...params) => pregatita(sql).run(...params);

function log(userId, orgId, action, details) {
  run(
    'INSERT INTO activity_log (user_id, org_id, action, details) VALUES (?, ?, ?, ?)',
    userId ?? null,
    orgId ?? null,
    action,
    details == null ? null : typeof details === 'string' ? details : JSON.stringify(details),
  );
}

module.exports = { db, tx, one, all, run, log, DB_FILE };
