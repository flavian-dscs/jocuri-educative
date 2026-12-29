// 🐾 Muzeul cel mic: animalele și dinozaurii din Muzeu, pentru cei mici. Atingi un animal: Kooli îi spune numele
// și se aude sunetul lui adevărat (dinozaurii: un sunet închipuit după rudele lor de azi, fără răgete).
// Fără texte de citit, fără „fapte” scrise pentru școlari (unele pomenesc lupte sau dispariții).
// 🎧 pornește jocul „Ce animal este?”: auzi un sunet și alegi animalul.
import { h } from '../ui.js';
import { ANIMALE, DINOZAURI } from './date.mjs';
import { spune, sunet, ton, opreste } from './voce.js';
import { joc } from './jocuri.js';

export function animaleEcran(loc, o) {
  let sala = 'animale';
  const ascultate = new Set(); // 🌼 după 5 animale ascultate, vizita în Muzeu intră în jurnalul zilei (o dată)
  const deschide = () => {
    opreste();
    const lista = sala === 'animale' ? ANIMALE : DINOZAURI;
    const grila = h('div', { class: 'm-grila' }, ...lista.map((a) => {
      const b = h('button', { class: 'm-card-animal', type: 'button', 'aria-label': a.nume || 'dinozaur' },
        a.img ? h('img', { src: a.img, alt: '', loading: 'lazy', draggable: 'false' }) : h('span', { class: 'm-emo' }, a.emoji));
      b.onclick = async () => {
        ton('atinge');
        grila.querySelectorAll('.m-card-animal.activ').forEach((x) => x.classList.remove('activ'));
        b.classList.add('activ');
        ascultate.add(a.id);
        if (ascultate.size === 5) o.facut?.('animale', sala);
        const ok = a.nume ? await spune(a.nume) : true;
        if (ok && a.sunet) await sunet(a.sunet);
        b.classList.remove('activ');
      };
      return b;
    }));
    loc.replaceChildren(
      h('div', { class: 'm-file' },
        h('button', { class: `m-fila ${sala === 'animale' ? 'aleasa' : ''}`, type: 'button', 'aria-label': 'Animale', onclick: () => ((sala = 'animale'), deschide()) }, '🐾'),
        h('button', { class: `m-fila ${sala === 'dinozauri' ? 'aleasa' : ''}`, type: 'button', 'aria-label': 'Dinozauri', onclick: () => ((sala = 'dinozauri'), deschide()) }, '🦕'),
        h('button', { class: 'm-fila joc', type: 'button', 'aria-label': 'Ce animal este?', onclick: ghiceste }, '🎧')),
      grila,
    );
  };
  const ghiceste = () => {
    const zona = h('div', { class: 'm-zona-joc' });
    loc.replaceChildren(zona);
    const j = joc(zona, { fel: 'animal', varsta: o.varsta, n: 5, maiPoate: o.maiPoate, bucurie: o.bucurie, facut: o.facut, laFinal: deschide });
    o.urechea(j.urechea);
  };
  deschide();
}
