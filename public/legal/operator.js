// Datele firmei care administrează platforma. Se completează o singură dată, aici;
// apar apoi singure în Termeni și în Politica de confidențialitate.
const OPERATOR = {
  nume: '', // denumirea completă, de ex. „Asociația …” sau „… SRL”
  cui: '', // codul fiscal (CUI / CIF)
  adresa: '', // sediul social
  email: '', // adresa la care ne scrie lumea despre date și cont
  telefon: '',
  actualizat: '14 decembrie 2026',
};
document.querySelectorAll('[data-op]').forEach((el) => {
  const v = OPERATOR[el.dataset.op];
  if (v) {
    el.textContent = v;
    if (el.dataset.op === 'email' && el.tagName === 'A') el.href = `mailto:${v}`;
  } else {
    el.textContent = `[de completat: ${el.dataset.eticheta || el.dataset.op}]`;
    el.classList.add('de-completat');
  }
});
