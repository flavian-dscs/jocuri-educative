// ⚡ Motorul „Scânteia”: dialogul.
// Regula din desenele animate (docs/desene-animate.md §8): fiecare replică are UN SINGUR vorbitor. Pe ecran se vede doar
// cel care vorbește (poza lui animată, cu emoția replicii); ceilalți nu „vorbesc” niciodată în locul lui.
// Un dialog: { noduri: [ { cine, emotie, text, audio: 'auto' } | { alegeri: [{ text, spre }] } | { id, cine, … } ] }.
// `audio: 'auto'` = fișierul înregistrat după text (sunet.mjs); fără fișier, replica rămâne doar scrisă.

/** Textul de rostit: fără emoji (nu se citesc cu voce), cu spațiile strânse. Cheia fișierului înregistrat vine din el. */
export const deRostit = (t) => String(t ?? '').replace(/\p{Extended_Pictographic}|\uFE0F|\u200D/gu, ' ').replace(/\(\s*\)/g, ' ').replace(/\(\s+/g, '(').replace(/\s+([.,!?])/g, '$1').replace(/\s+/g, ' ').trim();

export const EMOTII = ['salut', 'ganditor', 'fericit', 'curios', 'bravo', 'trist', 'repaus', 'doarme'];

/** Verifică un dialog (folosit de teste): un vorbitor cunoscut pe fiecare replică, alegeri care duc undeva. */
export function valideaza(d, personaje) {
  const e = [];
  const noduri = d?.noduri || [];
  if (!noduri.length) return ['dialog gol'];
  const ids = new Set(noduri.filter((n) => n.id).map((n) => n.id));
  noduri.forEach((n, i) => {
    if (n.alegeri) {
      if (n.cine || n.text) e.push(`nodul ${i}: alegerile nu au vorbitor`);
      if (!n.alegeri.length) e.push(`nodul ${i}: alegeri goale`);
      for (const a of n.alegeri) if (!a.text || !(a.spre === 'sfarsit' || ids.has(a.spre))) e.push(`nodul ${i}: alegerea „${a.text}” nu duce nicăieri`);
      return;
    }
    if (!n.cine || !personaje.includes(n.cine)) e.push(`nodul ${i}: vorbitor necunoscut (${n.cine})`);
    if (Array.isArray(n.cine)) e.push(`nodul ${i}: mai mulți vorbitori pe o replică`);
    if (!n.text || typeof n.text !== 'string') e.push(`nodul ${i}: fără text`);
    if (!EMOTII.includes(n.emotie)) e.push(`nodul ${i}: emoție necunoscută (${n.emotie})`);
    if (n.audio !== 'auto' && typeof n.audio !== 'string') e.push(`nodul ${i}: fără audio`);
  });
  return e;
}

/**
 * Arată un dialog peste joc. o: { el (containerul), personaje: { id: { nume, mascota } }, rosteste(text, cine),
 * puneEmotie(img, mascota, emotie) }. Întoarce un Promise care se rezolvă la sfârșit (cu ultima alegere).
 */
export function arata(d, o) {
  return new Promise((gata) => {
    const strat = document.createElement('div');
    strat.className = 'sc-dialog';
    strat.innerHTML = '<div class="sc-dialog-c"><img class="sc-dialog-poza" alt=""><div class="sc-dialog-t"><b class="sc-dialog-nume"></b><p class="sc-dialog-text"></p><div class="sc-dialog-alegeri"></div></div></div>';
    const poza = strat.querySelector('.sc-dialog-poza');
    const nume = strat.querySelector('.sc-dialog-nume');
    const text = strat.querySelector('.sc-dialog-text');
    const alegeri = strat.querySelector('.sc-dialog-alegeri');
    strat.addEventListener('pointerdown', (e) => e.stopPropagation());
    o.el.append(strat);
    const noduri = d.noduri;
    let i = 0;
    let ales = null;
    const sfarsit = () => {
      o.opresteVocea?.();
      strat.remove();
      gata(ales);
    };
    const buton = (t, f, cls = '') => {
      const b = document.createElement('button');
      b.className = `sc-btn ${cls}`;
      b.textContent = t;
      b.onclick = (e) => {
        e.stopPropagation();
        f();
      };
      return b;
    };
    const arataNod = () => {
      const n = noduri[i];
      if (!n) return sfarsit();
      alegeri.replaceChildren();
      if (n.alegeri) {
        // alegerile rămân sub ultima replică (nimeni nu „le spune”)
        for (const a of n.alegeri)
          alegeri.append(buton(a.text, () => {
            ales = a.text;
            if (a.spre === 'sfarsit') return sfarsit();
            i = noduri.findIndex((x) => x.id === a.spre);
            arataNod();
          }));
        return;
      }
      const p = o.personaje[n.cine] || { nume: n.cine, mascota: n.cine };
      nume.textContent = p.nume;
      text.textContent = n.text;
      poza.alt = p.nume;
      o.puneEmotie?.(poza, p.mascota, n.emotie);
      strat.dataset.vorbeste = n.cine;
      o.rosteste?.(n.text, p.mascota);
      // un nod cu `id` e o ramură: se intră în el doar printr-o alegere, nu mergând mai departe
      const ultima = i === noduri.length - 1 || !!noduri[i + 1]?.id;
      alegeri.append(buton(ultima ? 'Gata ✓' : 'Mai departe ▶', () => {
        i++;
        if (ultima) return sfarsit();
        arataNod();
      }, 'mare sc-dialog-urm'));
      alegeri.lastChild.focus?.();
    };
    arataNod();
  });
}
