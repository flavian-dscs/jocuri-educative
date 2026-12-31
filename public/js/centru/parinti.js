// 📌 /gradinita/parinti și /after-school/parinti: pagina publică din QR-ul afișului pentru avizier (trusa de pornire).
// Explică părinților ce e pagina copilului și cum o primesc. Fără date despre vreun centru sau copil, fără cont,
// fără nimic de vânzare. Se încarcă la nevoie din portal.js.
import { h } from '../ui.js';

const sec = (titlu, ...x) => h('section', { class: 'g-card' }, h('h2', {}, titlu), ...x);
const lista = (...x) => h('ul', {}, ...x.map((t) => h('li', {}, t)));

export function parinti(app, AS) {
  const cine = AS ? 'animatorul' : 'educatoarea';
  document.title = AS ? 'Pentru părinți: pagina copilului la after-school · sKOOLplay' : 'Pentru părinți: pagina copilului la grădiniță · sKOOLplay';
  app.replaceChildren(h('div', { class: 'g-layout' },
    h('header', { class: 'g-bara' }, h('span', { class: 'g-logo' }, AS ? '🎒 ' : '🧸 ', h('b', {}, 'Pentru părinți'))),
    h('main', { class: 'g-pagina' },
      h('div', { class: 'g-titlu' }, h('h1', {}, '📲 Pagina copilului'), h('p', { class: 'g-muted' }, AS ? 'After-school-ul folosește sKOOLplay pentru legătura cu familiile.' : 'Grădinița folosește sKOOLplay pentru legătura cu familiile.')),
      sec('🎟️ Cum o primiți', lista(
        `De la ${cine} primiți un bilet cu linkul copilului și un cod QR.`,
        'Scanați codul sau deschideți linkul pe telefon: pagina se deschide fără cont, fără parolă și fără aplicație de instalat.',
        'Puneți pagina pe ecranul telefonului (din meniul browserului: „Adaugă pe ecranul de pornire”), ca s-o găsiți ușor.')),
      sec('👀 Ce găsiți pe ea', AS ? lista(
        'ora la care a sosit copilul și ora la care a plecat, cu cine;',
        'cine poate veni după copil și codurile de predare, pe care le vedeți doar dumneavoastră;',
        'temele de azi: la ce materii, cum au rămas și cât ajutor a trebuit (fără note);',
        'raportul de seară, anunțurile, meniul și cererile către animator;',
        'acordurile cerute de after-school și situația lunară de plată.') : lista(
        'anunțurile grădiniței și ale grupei;',
        'ce face grupa în săptămâna aceasta și, seara, câteva rânduri despre ziua copilului;',
        'meniul săptămânii, cu alergenii;',
        'cererile către educatoare: absența, învoirea, cine vine după copil;',
        'acordurile cerute de grădiniță, la care răspundeți „Da” sau „Nu”.')),
      sec('🔒 Datele copilului', lista(
        'Nu păstrăm CNP-ul, data nașterii sau adresa copilului.',
        'Linkul este doar al familiei dumneavoastră: vă rugăm să nu îl dați mai departe.',
        `L-ați pierdut sau a ajuns la altcineva? Cereți-i lui ${cine === 'animatorul' ? 'animatorului' : 'educatoarei'} un link nou; cel vechi nu mai funcționează.`,
        'Pagina nu are reclame și nu vă costă nimic.'),
        h('p', { class: 'g-mic' }, h('a', { href: '/confidentialitate' }, 'Politica de confidențialitate'))),
      sec('❓ Nu aveți încă biletul?', h('p', {}, `Cereți-l ${cine === 'animatorul' ? 'animatorului' : 'educatoarei grupei'}. Fiecare copil are linkul lui.`)))));
}
