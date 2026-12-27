'use strict';
// Linkuri trimise pe email: „Am uitat parola” (profesori și părinți) și invitația unui profesor nou.
// Codul din link e aleator; în baza de date păstrăm doar amprenta lui (SHA-256), ca nici o copie a bazei
// să nu poată fi folosită pentru a schimba parole. Un link merge o singură dată.
const crypto = require('node:crypto');
const { one, run, log } = require('./db');
const { HttpError, hashPassword, validatePassword } = require('./auth');
const E = require('./email');

const VALABIL = { resetare: 60 * 60e3, invitatie: 7 * 864e5 }; // 1 oră, respectiv 7 zile
const TABEL = { profesor: 'users', parinte: 'parents' };
const amprenta = (t) => crypto.createHash('sha256').update(String(t)).digest('hex');

const adresa = (req) => (process.env.PUBLIC_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, '');
const pagina = (tip) => (tip === 'parinte' ? '/familie' : '/autentificare');

function creeaza(tip, contId, motiv = 'resetare') {
  const token = crypto.randomBytes(24).toString('base64url');
  // un singur link activ pe cont și motiv: cel vechi nu mai merge
  run('DELETE FROM reset_tokens WHERE tip = ? AND cont_id = ? AND motiv = ? AND folosit_la IS NULL', tip, contId, motiv);
  run('DELETE FROM reset_tokens WHERE expires_at < ?', new Date(Date.now() - 864e5).toISOString());
  run('INSERT INTO reset_tokens (token_hash, tip, cont_id, motiv, expires_at) VALUES (?, ?, ?, ?, ?)', amprenta(token), tip, contId, motiv, new Date(Date.now() + VALABIL[motiv]).toISOString());
  return token;
}

/** „Am uitat parola”: trimite linkul dacă există contul; răspunsul e același oricum (nu dezvăluim cine are cont). */
async function cere(req, tip) {
  const email = String(req.body?.email || '').trim().toLowerCase();
  if (!email) throw new HttpError(400, 'Scrieți adresa de email.');
  if (!E.configurat()) throw new HttpError(503, 'Trimiterea emailurilor nu este pornită încă. Cereți administratorului școlii să vă reseteze parola sau scrieți-ne la contact@digitalitysmart.ro.');
  const cont = one(`SELECT id, name, email FROM ${TABEL[tip]} WHERE email = ?${tip === 'profesor' ? ' AND active = 1' : ''}`, email);
  if (!cont) return;
  const link = `${adresa(req)}${pagina(tip)}?resetare=${creeaza(tip, cont.id)}`;
  await E.trimite({
    to: cont.email,
    subject: 'Alegeți o parolă nouă',
    html: E.sablon('Parolă nouă', `<p>Bună${cont.name ? `, ${E.esc(cont.name)}` : ''}!</p><p>Cineva (probabil chiar dumneavoastră) a cerut o parolă nouă pentru contul <b>${E.esc(cont.email)}</b>. Apăsați butonul de mai jos ca s-o alegeți. Linkul merge o singură dată, timp de o oră.</p><p>Dacă nu ați cerut asta, ignorați emailul: parola rămâne aceeași.</p>`, link, 'Alege parola nouă'),
    text: `Pentru a alege o parolă nouă, deschideți (o singură dată, timp de o oră): ${link}\nDacă nu ați cerut asta, ignorați emailul.`,
  });
  if (tip === 'profesor') log(cont.id, null, 'link de resetare a parolei trimis');
}

/** Folosește linkul: pune parola nouă și închide sesiunile vechi. Întoarce contul. */
function foloseste(tip, token, parola) {
  validatePassword(parola);
  const t = one('SELECT * FROM reset_tokens WHERE token_hash = ? AND tip = ?', amprenta(token), tip);
  if (!t || t.folosit_la || t.expires_at < new Date().toISOString()) throw new HttpError(400, 'Linkul nu mai este valabil. Cereți unul nou cu „Am uitat parola”.');
  run("UPDATE reset_tokens SET folosit_la = datetime('now') WHERE token_hash = ?", t.token_hash);
  if (tip === 'profesor') {
    run('UPDATE users SET password_hash = ?, must_change_password = 0 WHERE id = ?', hashPassword(parola), t.cont_id);
    run('DELETE FROM sessions WHERE user_id = ?', t.cont_id);
    log(t.cont_id, null, t.motiv === 'invitatie' ? 'cont activat din invitație' : 'parolă resetată prin email');
  } else {
    run('UPDATE parents SET password_hash = ? WHERE id = ?', hashPassword(parola), t.cont_id);
    run('DELETE FROM parent_sessions WHERE parent_id = ?', t.cont_id);
  }
  return one(`SELECT * FROM ${TABEL[tip]} WHERE id = ?`, t.cont_id);
}

/** Verifică un link fără să-l folosească (pentru pagina „Alege parola”). */
function verifica(tip, token) {
  const t = one('SELECT * FROM reset_tokens WHERE token_hash = ? AND tip = ?', amprenta(token), tip);
  if (!t || t.folosit_la || t.expires_at < new Date().toISOString()) return null;
  const cont = one(`SELECT email, name FROM ${TABEL[tip]} WHERE id = ?`, t.cont_id);
  return cont ? { email: cont.email, name: cont.name, motiv: t.motiv } : null;
}

/**
 * Invitația unui profesor sau director nou: email cu link spre „Alege parola” (valabil 7 zile).
 * Întoarce true dacă emailul a plecat; altfel rămâne parola temporară, transmisă de cel care l-a adăugat.
 */
async function invita(req, user, { scoala, rol, deCine } = {}) {
  if (!E.configurat()) return false;
  const link = `${adresa(req)}/autentificare?resetare=${creeaza('profesor', user.id, 'invitatie')}`;
  const unde = scoala ? ` la <b>${E.esc(scoala)}</b>` : '';
  return E.trimite({
    to: user.email,
    subject: scoala ? `Invitație: ${scoala} pe sKOOLplay` : 'Invitație pe sKOOLplay',
    html: E.sablon('Bun venit!', `<p>Bună, ${E.esc(user.name)}!</p><p>${deCine ? `${E.esc(deCine)} v-a adăugat` : 'Ați fost adăugat(ă)'} ca <b>${E.esc(rol || 'profesor')}</b>${unde} pe platforma sKOOLplay: jocuri cu întrebări din programă pentru clasă și pentru tabla interactivă.</p><p>Apăsați butonul ca să vă alegeți parola. Linkul este valabil 7 zile. Vă autentificați apoi cu adresa <b>${E.esc(user.email)}</b>.</p>`, link, 'Alege parola și intră'),
    text: `Ați fost invitat(ă) pe sKOOLplay${scoala ? ` (${scoala})` : ''}. Alegeți parola aici (valabil 7 zile): ${link}`,
  }).catch(() => false);
}

module.exports = { cere, foloseste, verifica, invita, creeaza };
