// 🔒 Ținut apăsat câteva secunde (lacătul părintelui din /mici, ieșirea din povestea de noapte), într-un modul mic:
// aplicația celor mici îl folosește la pornire, iar povestea de noapte (noapte.js) se încarcă doar seara.
/** Ținut apăsat câteva secunde (lacătul părintelui, ieșirea din povestea de noapte). Inelul arată cât mai e. */
export function tineApasat(el, ms, laFinal) {
  let t = null;
  const opreste = () => (clearTimeout(t), el.classList.remove('apasat'));
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    el.style.setProperty('--m-tine', `${ms}ms`);
    el.classList.add('apasat');
    t = setTimeout(() => (opreste(), laFinal()), ms);
  });
  for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) el.addEventListener(ev, opreste);
  el.addEventListener('contextmenu', (e) => e.preventDefault());
}
