// ⏰ Ora obișnuită de sosire și „Nu au ajuns încă” (grădinița și after-school-ul; încărcat la nevoie din portal.js, ca
// pornirea portalului să rămână mică). Doar pentru personal: familiei nu i se trimite nimic singur.
import { h } from '../ui.js';
import { api } from './api.js';

/**
 * Cardul de pe prima pagină: copiii cu ora obișnuită trecută de 15 minute, nenotați azi și fără absență anunțată.
 * Se reîmprospătează singur la 3 minute cât e pe pagină (fără să redeseneze restul paginii).
 */
export function cardNuAuAjuns(loc, u) {
  const { stare, B, t, pune, numeCopil, link } = u;
  const arata = (x) => {
    if (!x?.grupe?.length) { loc.hidden = true; return loc.replaceChildren(); }
    loc.hidden = false;
    pune(loc, h('h2', {}, '⏰ Nu au ajuns încă'),
      ...x.grupe.map((gr) => h('div', {}, h('p', {}, h('b', {}, `${gr.grupa}: `), gr.copii.map((c) => `${numeCopil(c)} (de obicei la ${c.ora}, de ${c.minute} min)`).join(', ')),
        link('🚪 Deschide sosirile', `${B}/grupa/${gr.grupa_id}/sosire`, 'g-btn alb mic'))),
      h('p', { class: 'g-mic' }, t(`Familia nu a anunțat absența. Sunați-o dacă nu știți unde e copilul (telefoanele sunt la 👥, pe fila „🚪 Sosire și plecare”). Familiei nu i se trimite nimic singur. Actualizat la ${x.ora}.`)));
  };
  const ia = () => api.get(`${B}/${stare.org.id}/nu-au-ajuns`).then(arata).catch(() => {});
  ia();
  const t3 = setInterval(() => { if (!loc.isConnected) return clearInterval(t3); ia(); }, 180e3);
}

/** Fereastra „🕗 Ora obișnuită de sosire” a unui copil (din fila „🚪 Sosire și plecare”). */
export function oraObisnuita(c, g, reia, u) {
  const { stare, B, t, dialog, btn, eroare } = u;
  const ora = h('input', { type: 'time', value: c.ora_sosire || (location.pathname.startsWith('/after-school') ? '13:00' : '08:00'), 'aria-label': 'Ora obișnuită de sosire' });
  const err = h('div');
  const salveaza = async (v) => { try { await api.put(`${B}/${stare.org.id}/grupe/${g.id}/copii/${c.id}`, { ora_sosire: v }); dl.close(); reia(); } catch (ex) { err.replaceChildren(eroare(ex.message)); } };
  const dl = dialog(`🕗 Ora obișnuită de sosire: ${c.prenume}`,
    h('p', { class: 'g-mic' }, t('Dacă într-o zi de lucru copilul nu e notat (sosit, prezent sau absent) la 15 minute după ora lui și familia nu a anunțat absența, pe prima pagină și aici apare „⏰ Nu a ajuns încă”. Familiei nu i se trimite nimic: dumneavoastră hotărâți dacă o sunați. Ora o poate scrie și familia, pe pagina ei.')),
    h('label', { class: 'g-form' }, 'Ora', ora), err,
    h('div', { class: 'g-rand' }, btn('💾 Salvează ora', () => salveaza(ora.value)), c.ora_sosire ? btn('Fără oră', () => salveaza(''), 'alb') : null));
}
