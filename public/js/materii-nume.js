// Numele materiilor (cheile din banca de întrebări a jocurilor).
export const NUME_MATERII = {
  matematica: 'Matematică',
  romana: 'Limba română',
  stiinte: 'Științe',
  engleza: 'Limba engleză',
  istorie: 'Istorie',
  geografie: 'Geografie',
  civica: 'Educație civică',
  dezvoltare: 'Dezvoltare personală',
  muzica: 'Muzică',
  arte: 'Arte vizuale',
  logica: 'Logică',
  rutiera: 'Educație rutieră',
  siguranta: 'Siguranță și prim ajutor',
  financiara: 'Educație financiară',
  ecologie: 'Educație ecologică',
  online: 'Siguranță online',
  cultura: 'Cultură generală',
  stiai: 'Știai că?',
  sah: 'Șah',
  traditii: 'Tradiții românești',
  sport: 'Sport și olimpism',
  franceza: 'Limba franceză',
  germana: 'Limba germană',
  spaniola: 'Limba spaniolă',
  italiana: 'Limba italiană',
  // opționalele
  'aventuri-lumea-sunetelor': 'Aventuri în lumea sunetelor',
  'educatie-nutritionala': 'Educație nutrițională',
  'aventura-universului': 'Aventura cunoașterii Universului',
  'educatie-sanatate': 'Educație pentru sănătate',
  'prevenirea-riscului-rutier': 'Prevenirea riscului rutier',
  'comunicare-relationala': 'Comunicare relațională',
  'de-a-arhitectura': 'De-a arhitectura',
  'design-thinking': 'Design Thinking',
  'educatie-audiovizuala': 'Educație audiovizuală',
  'ora-de-fotbal': 'Ora de fotbal',
  minibaschet: 'Minibaschet',
  minihandbal: 'Minihandbal',
  'viitorii-olimpioni': 'Viitorii olimpioni',
};
export const numeMaterie = (k) => NUME_MATERII[k] || k;

/** Procentul de răspunsuri corecte, ca bară colorată. */
export function procentBara(h, p) {
  const cls = p >= 80 ? 'good' : p >= 60 ? 'warn' : 'bad';
  return h('div', { class: `procent ${cls}`, title: `${p}% corecte` }, h('div', { class: 'procent-bara' }, h('i', { style: { width: `${Math.max(3, p)}%` } })), h('b', {}, `${p}%`));
}
