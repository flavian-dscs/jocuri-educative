// Datele firmei care administrează platforma. Se completează o singură dată, aici;
// apar apoi singure în Termeni și în Politica de confidențialitate.
const OPERATOR = {
  nume: 'DIGITALITY SMART CREATIVE SOLUTIONS S.R.L.',
  cui: 'RO45671871',
  regcom: 'J2022003147409 (anterior J40/3147/2022)',
  adresa: 'Aleea Blăjel, nr. 9B, etaj 5, ap. 34, Sector 3, București, cod poștal 031491, România',
  email: 'flavian.popescu@digitalitysmart.ro',
  telefon: '+40 748 089 687',
  site: 'https://www.digitalitysmart.ro',
  actualizat: '15 decembrie 2026',
};
document.querySelectorAll('[data-op]').forEach((el) => {
  const v = OPERATOR[el.dataset.op];
  if (v) {
    el.textContent = v;
    if (el.dataset.op === 'email' && el.tagName === 'A') el.href = `mailto:${v}`;
    if (el.dataset.op === 'telefon' && el.tagName === 'A') el.href = `tel:${v.replace(/\s/g, '')}`;
    if (el.dataset.op === 'site' && el.tagName === 'A') el.href = v;
  } else {
    el.textContent = `[de completat: ${el.dataset.eticheta || el.dataset.op}]`;
    el.classList.add('de-completat');
  }
});
