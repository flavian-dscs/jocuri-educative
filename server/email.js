'use strict';
// Trimiterea emailurilor prin Brevo (brevo.com). Variabile de mediu:
//   BREVO_API_KEY – cheia API din contul Brevo (doar în Render, niciodată în cod)
//   EMAIL_FROM    – adresa expeditorului, verificată în Brevo (de ex. noreply@dscs.ro)
//   EMAIL_NUME    – numele expeditorului (implicit „sKOOLplay”)
// Fără cheie, emailurile nu pleacă (doar se notează în jurnalul serverului).

let transport = null;
/** Pentru teste: înlocuiește trimiterea reală. */
function setTransport(fn) {
  transport = fn;
}
const configurat = () => Boolean(transport || (process.env.BREVO_API_KEY && process.env.EMAIL_FROM));

async function trimite({ to, subject, html, text, headers = null }) {
  // conturile școlii demo (server/demo-scoala.js) au adrese inventate: nu le scriem
  if (require('./demo-scoala').eDemo(to)) return false;
  if (transport) return transport({ to, subject, html, text, ...(headers ? { headers } : {}) });
  if (!configurat()) {
    console.log(`[email] neconfigurat; nu trimit „${subject}” către ${to.replace(/^(.).*@/, '$1…@')}`);
    return false;
  }
  try {
    const r = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: { 'api-key': process.env.BREVO_API_KEY, 'Content-Type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ sender: { email: process.env.EMAIL_FROM, name: process.env.EMAIL_NUME || 'sKOOLplay' }, to: [{ email: to }], subject, htmlContent: html, textContent: text, ...(headers ? { headers } : {}) }),
    });
    if (!r.ok) {
      console.error('[email] Brevo a refuzat:', r.status, (await r.text()).slice(0, 300));
      return false;
    }
    return true;
  } catch (e) {
    console.error('[email] eroare:', e.message);
    return false;
  }
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** Un email simplu, cu antet verde și butonul spre aplicație. */
const SUBSOL_PARINTI = 'Primiți acest email pentru că aveți cont în aplicația sKOOLplay. Puteți alege în aplicație (Zona părintelui → Emailuri) când le primiți sau să nu le mai primiți.';
const SUBSOL_CONT = 'Primiți acest email pentru că cineva a folosit această adresă pe platforma sKOOLplay. Dacă nu vă privește, îl puteți ignora.';
function sablon(titlu, corpHtml, link, buton = 'Deschide aplicația', subsol = buton === 'Deschide aplicația' ? SUBSOL_PARINTI : SUBSOL_CONT) {
  return `<!doctype html><html lang="ro"><body style="margin:0;background:#eef3fc;font-family:Segoe UI,Arial,sans-serif;color:#1d2433">
<div style="max-width:560px;margin:0 auto;padding:16px">
<div style="background:#2563c9;color:#fff;border-radius:16px 16px 0 0;padding:14px 20px"><div style="font-size:14px;font-weight:800;opacity:.9">s<span style="color:#f8d71e">KOOL</span>play <span style="font-weight:600;opacity:.75">by sKOOLvers</span></div><div style="font-size:20px;font-weight:800;margin-top:4px">${esc(titlu)}</div></div>
<div style="background:#fff;border-radius:0 0 16px 16px;padding:18px 20px;line-height:1.5">${corpHtml}
<p style="margin:22px 0 4px"><a href="${esc(link)}" style="background:#f5a524;color:#3b2600;text-decoration:none;font-weight:800;padding:11px 18px;border-radius:12px;display:inline-block">${esc(buton)}</a></p>
</div>
<p style="color:#667085;font-size:12px;text-align:center">${esc(subsol)}</p>
</div></body></html>`;
}

module.exports = { trimite, setTransport, configurat, sablon, esc };
