// 🚀 Trusa de pornire, paginile de tipărit (propunerea 12 din docs/analiza-piata/gradinite.md; SARCINI r. 237):
//  - 🎤 prezentarea de 5 minute: la grădiniță pentru consiliul profesoral, la after-school pentru ședința cu animatorii
//    (șase pagini, una pe foaie, în lățime; se arată și pe ecran);
//  - 📌 afișul pentru avizier (A4): ce e pagina copilului, cum o primesc părinții și un QR spre /gradinita/parinti
//    (sau /after-school/parinti), pagina publică cu explicațiile, fără date despre copii.
// Fără nimic de vânzare și fără prețuri. Se încarcă la nevoie din pornire.js.
import { h } from '../ui.js';
import { api } from './api.js';

/** Paginile prezentării: [titlu, puncte]. La after-school, alte pagini (sosirile, codurile, temele, tura). */
export function slideuri(AS) {
  if (AS) {
    return [
      ['🎒 After-school-ul nostru pe sKOOLplay', ['Un singur loc pentru sosiri, plecări, teme, anunțuri și plăți.', 'Familiile primesc pagina copilului, fără cont și fără parolă.', 'Fără grupuri de WhatsApp cu zeci de mesaje și fără poze trimise la întâmplare.']],
      ['🚪 Sosirea și plecarea', ['„🚪 Sosiri”: o atingere pe numele copilului, la venire.', '„Pleacă”: cine a venit după copil, din lista familiei; codul de predare de 4 cifre arată numele persoanei.', 'Familia vede pe pagina ei ora sosirii și a plecării.']],
      ['🚶 Tura de la școli', ['Orele de ieșire de la școală ale fiecărui copil, pe zile.', 'Lista turei de azi: cine merge, la ce școală și la ce oră.', 'Bifa „luat de la școală”: familia știe că a ajuns copilul.']],
      ['📚 Temele', ['La fiecare copil: materia, cum a rămas tema și cât ajutor i-a trebuit.', 'Nu e catalog: fără note.', 'Dacă școala folosește sKOOLplay, apar și temele date de învățătoare (după acordul familiei).']],
      ['🌙 Seara, pentru familii', ['Raportul de seară: câteva rânduri despre ziua copilului.', 'Anunțurile, meniul, acordurile și cererile (absența, cine vine după copil).', 'Situația lunară de plată, după ce se închide luna.']],
      ['✅ Prima săptămână', ['Grupele, animatorii și copiii (lista din Excel).', 'Biletele cu linkul fiecărei familii și scrisoarea.', 'Orele de la școli, acordurile, apoi prima zi cu sosirile notate.', 'Ajutor oricând: butonul „❔ Cum fac?” și Kooli, în portal.']],
    ];
  }
  return [
    ['🧸 Grădinița noastră pe sKOOLplay', ['Un singur loc pentru prezență, anunțuri, meniu și legătura cu familiile.', 'Părinții primesc pagina copilului, fără cont și fără parolă.', 'În locul grupurilor de WhatsApp: mesaje care nu se pierd, fără poze trimise la întâmplare.']],
    ['📋 Ce face educatoarea, în fiecare zi', ['Prezența: „Toți prezenți”, apoi copiii care lipsesc (sub un minut).', 'Seara, câteva rânduri despre ziua grupei; raportul copilului se face din bife.', 'Cererile părinților (absențe, cine vine după copil) vin într-un singur loc.']],
    ['📣 Ce văd părinții', ['Anunțurile grădiniței și ale grupei, cu „Am citit”.', 'Ce face grupa în săptămâna aceasta și meniul cu alergenii.', 'Acordurile (ieșiri, fotografii), la care răspund „Da” sau „Nu”, cu numele lor.']],
    ['🔒 Datele copiilor', ['Nu păstrăm CNP-ul, data nașterii sau adresa copilului.', 'Linkul e doar al familiei; unul pierdut se înlocuiește, iar cel vechi nu mai merge.', 'Fără reclame, fără clasamente, fără nimic de vânzare către copii.']],
    ['🎲 Pentru grupă', ['Programul pe tot anul: săptămânile tematice, cu activitățile pe zile.', '„🖥️ Arată copiilor” și „🎲 Jocul grupei”, pe tablă sau pe proiector.', 'Idei de activități pe domenii, pentru fiecare zi.']],
    ['✅ Prima săptămână', ['Grupele, educatoarele și copiii (lista din Excel).', 'Biletele cu linkul fiecărei familii și scrisoarea pentru părinți.', 'Meniul, acordurile, apoi prima zi cu prezența notată.', 'Ajutor oricând: butonul „❔ Cum fac?” și Kooli, în portal.']],
  ];
}

const cap = (u, inapoi) => h('div', { class: 'g-rand nu-tipari' }, u.btn('← Înapoi', () => u.mergi(`${u.B}/pornire`), 'alb'), u.btn('🖨️ Tipărește', () => print()), inapoi);

/** 🎤 Prezentarea de 5 minute: șase pagini, una pe foaie, în lățime. */
export async function prezentarePagina(u) {
  const AS = u.B === '/after-school';
  const r = await api.get(`${u.B}/${u.stare.org.id}/pornire`);
  const s = slideuri(AS);
  window.scrollTo(0, 0);
  u.app.replaceChildren(h('div', { class: 'g-tipar g-prezentare' },
    cap(u, h('span', { class: 'g-mic' }, 'Se tipărește în lățime, o pagină pe foaie. Pe ecran: derulați de la o pagină la alta.')),
    ...s.map(([titlu, puncte], i) => h('section', { class: 'g-slide', 'aria-label': `Pagina ${i + 1} din ${s.length}` },
      h('h2', {}, titlu),
      h('ul', {}, ...puncte.map((p) => h('li', {}, p))),
      h('footer', {}, h('span', {}, r.date.name), h('span', {}, `${i + 1} / ${s.length}`))))));
}

/** 📌 Afișul pentru avizier (A4, în picioare): pentru părinți, cu QR spre pagina publică de explicații. */
export async function afisPagina(u) {
  const AS = u.B === '/after-school';
  const r = await api.get(`${u.B}/${u.stare.org.id}/pornire`);
  const d = r.date;
  const tinta = `${location.origin}${u.B}/parinti`;
  window.scrollTo(0, 0);
  u.app.replaceChildren(h('div', { class: 'g-tipar' },
    cap(u),
    h('article', { class: 'g-afis' },
      h('p', { class: 'g-afis-org' }, d.name),
      h('h1', {}, AS ? '📲 Pagina copilului, pe telefon' : '📲 Pagina copilului, pe telefonul dumneavoastră'),
      h('p', { class: 'g-afis-sub' }, AS ? 'Sosirea și plecarea, temele de azi, raportul de seară și anunțurile, într-un singur loc.' : 'Anunțurile, ce face grupa, meniul și cererile către educatoare, într-un singur loc.'),
      h('ul', {},
        h('li', {}, AS ? 'Primiți de la animator un bilet cu linkul și codul QR al copilului.' : 'Primiți de la educatoare un bilet cu linkul și codul QR al copilului.'),
        h('li', {}, 'Îl deschideți pe telefon: fără cont, fără parolă, fără aplicație de instalat.'),
        h('li', {}, 'Linkul e doar al familiei dumneavoastră. Nu păstrăm CNP-ul, data nașterii sau adresa copilului.')),
      h('div', { class: 'g-afis-qr' },
        h('img', { src: `/api/qr.svg?text=${encodeURIComponent(tinta)}`, alt: `Cod QR: ${tinta}`, width: 200, height: 200 }),
        h('p', {}, h('b', {}, 'Scanați pentru explicații'), h('br'), h('small', {}, tinta.replace(/^https?:\/\//, '')))),
      h('p', { class: 'g-afis-jos' }, AS ? 'Nu ați primit biletul? Cereți-l animatorului.' : 'Nu ați primit biletul? Cereți-l educatoarei grupei.', d.phone ? ` Telefon: ${d.phone}` : ''))));
}
