// 📦 Dosarul de achiziție pentru primărie (C-N1; încărcat la nevoie din portal.js, ca pornirea portalului să rămână mică):
// pe prima pagină a grădiniței de stat cu biroul ei (nu structură a unei școli, nu privată), pentru director și contabilitate.
// Pagina și arhiva le face serverul (server/dosar-achizitie.js), completate cu datele grădiniței.
import { h } from '../ui.js';

export function card(loc, { stare, card }) {
  const g = stare.info?.gradinita;
  if (location.pathname.startsWith('/after-school') || !g || !['director', 'contabilitate'].includes(g.role) || g.privat || g.scoala || g.prin_scoala) return;
  const baza = `/api/orgs/${stare.org.id}/dosar-achizitie`;
  loc.replaceWith(card('📦 Dosarul de achiziție',
    h('p', { class: 'g-mic' }, 'Modele de completat, ca primăria să cumpere licența din buget: adresa grădiniței către primărie, referatul de necesitate, justificarea utilității, specificațiile tehnice, protecția datelor, oferta de preț și cum se plătește. Vin completate cu datele grădiniței.'),
    h('div', { class: 'g-scurtaturi' },
      h('a', { class: 'g-btn alb', href: baza, target: '_blank', rel: 'noopener' }, '📄 Deschide dosarul'),
      h('a', { class: 'g-btn alb', href: `${baza}.zip` }, '📦 Descarcă dosarul (.zip)'))));
}
