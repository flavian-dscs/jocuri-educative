'use strict';
// ✉️ Linkurile din emailurile familiilor (server/notificari-familii.js): /email-familie/<jeton>.
// GET arată ce urmează să se întâmple (confirmarea adresei sau oprirea emailurilor) și un buton; abia butonul (POST) schimbă
// ceva. Așa, programele care deschid singure linkurile din emailuri (antivirusul, previzualizarea) nu confirmă și nu opresc nimic.
// Pagina e scrisă pe server, fără JavaScript și fără date despre copil (doar adresa, pe jumătate ascunsă).
const express = require('express');
const NF = require('../notificari-familii');
const { esc } = require('../email');

const router = express.Router();
const TEXTE = {
  de_confirmat: ['✉️ Confirmați adresa', 'Apăsați butonul ca veștile despre copil să vină și pe {a}: un singur email pe zi, seara, cu ce nu ați citit încă pe pagină.', '✓ Confirm adresa'],
  confirmat: ['✓ Gata, adresa e confirmată', 'Pe {a} primiți seara rezumatul zilei. Îl puteți opri oricând: din linkul de la sfârșitul fiecărui email sau de pe pagina copilului (🔔 Notificări → ✉️ Pe email).'],
  de_oprit: ['🔕 Nu mai primiți emailuri?', 'Apăsați butonul și pe {a} nu mai vin veștile despre copil. Pe pagina copilului le vedeți în continuare.', '🔕 Nu mai primesc emailuri'],
  oprit: ['✓ Gata, nu mai primiți emailuri', 'Veștile rămân pe pagina copilului. Dacă vă răzgândiți, porniți din nou emailurile de acolo (🔔 Notificări → ✉️ Pe email).'],
  expirat: ['⏰ Linkul nu mai merge', 'Linkul de confirmare merge 3 zile. Scrieți adresa din nou pe pagina copilului și vă trimitem alt email.'],
  invalid: ['Linkul nu e valabil', 'Poate a fost copiat doar pe jumătate sau adresa a fost schimbată între timp pe pagina copilului.'],
};
function pagina(jeton, r) {
  const [titlu, text, buton] = TEXTE[r.stare] || TEXTE.invalid;
  const corp = esc(text).replace('{a}', `<b>${esc(r.adresa || '')}</b>`);
  return `<!doctype html><html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(titlu.replace(/^\S+\s/, ''))} · sKOOLplay</title></head>
<body style="margin:0;background:#eef3fc;font-family:Segoe UI,Arial,sans-serif;color:#1d2433"><main style="max-width:520px;margin:0 auto;padding:24px 16px">
<div style="background:#2563c9;color:#fff;border-radius:16px 16px 0 0;padding:14px 20px"><div style="font-size:14px;font-weight:800">s<span style="color:#f8d71e">KOOL</span>play</div><h1 style="font-size:21px;margin:6px 0 0">${esc(titlu)}</h1></div>
<div style="background:#fff;border-radius:0 0 16px 16px;padding:18px 20px;line-height:1.5"><p>${corp}</p>
${buton ? `<form method="post" action="/email-familie/${esc(jeton)}"><button type="submit" style="background:#f5a524;color:#3b2600;border:0;font:inherit;font-weight:800;padding:12px 18px;border-radius:12px;min-height:44px;cursor:pointer">${esc(buton)}</button></form>` : ''}
</div></main></body></html>`;
}
const JETON = /^\/email-familie\/([A-Za-z0-9_-]{10,300}\.[A-Za-z0-9_-]{20,40})\/?$/;
const trimite = (res, jeton, r) => res.set({ 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow', 'Referrer-Policy': 'no-referrer' }).type('html').send(pagina(jeton, r));
router.get(JETON, (req, res) => { const j = req.path.match(JETON)[1]; trimite(res, j, NF.emailDinLink(j)); });
router.post(JETON, (req, res) => { const j = req.path.match(JETON)[1]; trimite(res, j, NF.emailDinLink(j, { aplica: true })); });

module.exports = router;
