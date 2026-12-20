/*
 * 💡 „Știai că?”: materia curiozităților, cu Sclipi (becul cu semnul întrebării).
 * Fiecare lecție are 5 „știai că…” (arătate și citite înainte de întrebări) și 10 întrebări despre ele.
 * Conținutul pe clase e în lectii-stiai-<clasa>.js (0 = pregătitoare).
 * Faptele stau în window.STIAI (lecție → {icon, fapte}), ca să le găsească și serverul (cartonașul zilei).
 */
(function () {
  'use strict';
  const L = window.JOCURI_LECTII;
  L.nume.stiai = 'Știai că?';
  const S = (window.STIAI = window.STIAI || { lectii: {} });
  /**
   * O unitate a unei clase: lectii = [[slug, titlu, icon, fapte, intrebari], …]
   * fapte = [[emoji, text], …] (5); intrebari = [[intrebare, corect, 'g1|g2|g3', emoji, explicatie?], …] (10).
   */
  S.unitate = function (grade, titlu, lectii) {
    L.adauga('stiai', grade, titlu, lectii.map(([slug, t, icon, fapte, intrebari]) => {
      S.lectii[`${grade}-stiai-${slug}`] = { icon, fapte };
      return [slug, t, intrebari];
    }));
  };
})();
