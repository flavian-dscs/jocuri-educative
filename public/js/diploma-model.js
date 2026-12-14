// Cele 10 modele de diplomă (A4 orizontal). Același cod desenează previzualizarea din platformă și pagina de tipărit.
export const MODELE = [
  { id: 1, nume: 'Clasic', colturi: ['🏅', '🏅', '🏅', '🏅'] },
  { id: 2, nume: 'Curcubeu', colturi: ['🌈', '🎈', '🎈', '🌈'] },
  { id: 3, nume: 'Stele', colturi: ['⭐', '✨', '✨', '⭐'] },
  { id: 4, nume: 'Natură', colturi: ['🌿', '🌼', '🦋', '🌳'] },
  { id: 5, nume: 'Spațiu', colturi: ['🚀', '🌍', '🌙', '🛸'] },
  { id: 6, nume: 'Ocean', colturi: ['🐠', '🐚', '🐙', '🐳'] },
  { id: 7, nume: 'Supereroi', colturi: ['💥', '⚡', '⚡', '💪'] },
  { id: 8, nume: 'Animale', colturi: ['🦁', '🐻', '🐰', '🦒'] },
  { id: 9, nume: 'Tradițional', colturi: ['🌺', '🌺', '🌺', '🌺'] },
  { id: 10, nume: 'Iarnă', colturi: ['❄️', '⛄', '🎄', '❄️'] },
];

export const DIPLOMA_CSS = `
.diploma { width: 297mm; height: 210mm; box-sizing: border-box; padding: 9mm; position: relative; overflow: hidden; font-family: 'Trebuchet MS', 'Segoe UI', system-ui, sans-serif; color: #1f2937; background: #fff; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
.diploma .d-rama { position: relative; height: 100%; box-sizing: border-box; border-radius: 6mm; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 10mm 22mm; gap: 2mm; }
.diploma .d-colt { position: absolute; font-size: 14mm; line-height: 1; }
.diploma .d-colt.c1 { top: 5mm; left: 6mm; } .diploma .d-colt.c2 { top: 5mm; right: 6mm; } .diploma .d-colt.c3 { bottom: 5mm; left: 6mm; } .diploma .d-colt.c4 { bottom: 5mm; right: 6mm; }
.diploma .d-cap { font-size: 22mm; font-weight: 900; letter-spacing: 3mm; line-height: 1; }
.diploma .d-sub { font-size: 6mm; opacity: .8; margin-top: 2mm; }
.diploma .d-nume { font-size: 15mm; font-weight: 900; line-height: 1.1; padding: 0 8mm 1mm; border-bottom: .6mm solid currentColor; }
.diploma .d-clasa { font-size: 5mm; opacity: .8; }
.diploma .d-emoji { font-size: 16mm; line-height: 1.1; margin-top: 2mm; }
.diploma .d-titlu { font-size: 10mm; font-weight: 900; line-height: 1.1; }
.diploma .d-text { font-size: 6mm; max-width: 210mm; line-height: 1.3; }
.diploma .d-jos { position: absolute; left: 30mm; right: 30mm; bottom: 12mm; display: flex; justify-content: space-between; align-items: flex-end; font-size: 4.6mm; text-align: center; }
.diploma .d-semn { min-width: 60mm; }
.diploma .d-linie { border-top: .4mm solid currentColor; margin-top: 9mm; padding-top: 1mm; opacity: .85; }
/* 1 Clasic */
.diploma.m1 { background: #fbf6e9; font-family: Georgia, 'Times New Roman', serif; }
.diploma.m1 .d-rama { border: 2.2mm double #b8860b; box-shadow: inset 0 0 0 2.5mm #fbf6e9, inset 0 0 0 3.1mm #d4af37; }
.diploma.m1 .d-cap { color: #8b1d1d; } .diploma.m1 .d-titlu { color: #8b1d1d; }
/* 2 Curcubeu */
.diploma.m2 { background: linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff, #9b5de5); }
.diploma.m2 .d-rama { background: #fff; border-radius: 10mm; }
.diploma.m2 .d-cap { background: linear-gradient(90deg, #ef4444, #f59e0b, #22c55e, #3b82f6, #a855f7); -webkit-background-clip: text; background-clip: text; color: transparent; }
.diploma.m2 .d-titlu { color: #7c3aed; }
/* 3 Stele */
.diploma.m3 { background: radial-gradient(circle at 30% 20%, #1e3a8a, #0f172a 70%); color: #fef3c7; }
.diploma.m3 .d-rama { border: 1.2mm solid #facc15; background-image: radial-gradient(#fde68a 0.5mm, transparent 0.6mm); background-size: 14mm 14mm; }
.diploma.m3 .d-cap, .diploma.m3 .d-titlu { color: #facc15; }
/* 4 Natură */
.diploma.m4 { background: #ecfccb; }
.diploma.m4 .d-rama { border: 2mm dashed #65a30d; background: #f7fee7; }
.diploma.m4 .d-cap, .diploma.m4 .d-titlu { color: #3f6212; }
/* 5 Spațiu */
.diploma.m5 { background: radial-gradient(circle at 80% 20%, #7c3aed, #1e1b4b 60%); color: #ede9fe; }
.diploma.m5 .d-rama { border: 1mm solid #c4b5fd; background-image: radial-gradient(#fff 0.35mm, transparent 0.45mm); background-size: 11mm 13mm; }
.diploma.m5 .d-cap, .diploma.m5 .d-titlu { color: #fde047; }
/* 6 Ocean */
.diploma.m6 { background: linear-gradient(180deg, #e0f2fe 0%, #bae6fd 60%, #38bdf8 100%); }
.diploma.m6 .d-rama { border: 1.6mm solid #0284c7; }
.diploma.m6 .d-cap, .diploma.m6 .d-titlu { color: #075985; }
/* 7 Supereroi */
.diploma.m7 { background: #dc2626; }
.diploma.m7 .d-rama { background: #fde047; border: 1.6mm solid #111; box-shadow: 3mm 3mm 0 #111; }
.diploma.m7 .d-cap { color: #dc2626; -webkit-text-stroke: .5mm #111; font-style: italic; }
.diploma.m7 .d-titlu { color: #1d4ed8; }
/* 8 Animale */
.diploma.m8 { background: #fed7aa; }
.diploma.m8 .d-rama { background: #fff7ed; border: 2mm solid #c2410c; border-radius: 14mm; }
.diploma.m8 .d-cap, .diploma.m8 .d-titlu { color: #9a3412; }
/* 9 Tradițional */
.diploma.m9 { background: repeating-linear-gradient(45deg, #b91c1c 0 4mm, #111 4mm 6mm, #fff 6mm 8mm); }
.diploma.m9 .d-rama { background: #fffdf7; border: 1.4mm solid #b91c1c; outline: .8mm solid #111; outline-offset: -3.5mm; }
.diploma.m9 .d-cap, .diploma.m9 .d-titlu { color: #b91c1c; }
/* 10 Iarnă */
.diploma.m10 { background: linear-gradient(160deg, #e0f2fe, #f0f9ff 50%, #dbeafe); }
.diploma.m10 .d-rama { border: 1.4mm solid #60a5fa; background-image: radial-gradient(#bfdbfe 0.6mm, transparent 0.7mm); background-size: 12mm 12mm; }
.diploma.m10 .d-cap, .diploma.m10 .d-titlu { color: #1d4ed8; }
`;

const DATA = (s) => new Date(String(s).replace(' ', 'T') + (String(s).length > 10 ? 'Z' : 'T12:00')).toLocaleDateString('ro-RO', { day: 'numeric', month: 'long', year: 'numeric' });

/** O diplomă: d = { model, elev, gender, clasa, scoala, oras, emoji, title, text, created_at, semneaza, rol }. */
export function diplomaEl(h, d) {
  const m = MODELE.find((x) => x.id === Number(d.model)) || MODELE[0];
  return h(
    'div',
    { class: `diploma m${m.id}` },
    h(
      'div',
      { class: 'd-rama' },
      m.colturi.map((c, i) => h('div', { class: `d-colt c${i + 1}` }, c)),
      h('div', { class: 'd-cap' }, 'DIPLOMĂ'),
      h('div', { class: 'd-sub' }, d.gender === 'F' ? 'se acordă elevei' : d.gender === 'M' ? 'se acordă elevului' : 'se acordă'),
      h('div', { class: 'd-nume' }, d.elev),
      h('div', { class: 'd-clasa' }, [d.clasa, d.scoala].filter(Boolean).join(' · ')),
      h('div', { class: 'd-emoji' }, d.emoji || '🏆'),
      h('div', { class: 'd-titlu' }, d.title),
      d.text ? h('div', { class: 'd-text' }, d.text) : null,
      h(
        'div',
        { class: 'd-jos' },
        h('div', {}, [d.oras, DATA(d.created_at || new Date().toISOString().slice(0, 10))].filter(Boolean).join(', ')),
        h('div', { class: 'd-semn' }, `${d.rol || 'Învățător'},`, h('br'), d.semneaza || '', h('div', { class: 'd-linie' }, 'semnătura')),
      ),
    ),
  );
}

export function puneCss(doc = document) {
  if (doc.getElementById('diploma-css')) return;
  const s = doc.createElement('style');
  s.id = 'diploma-css';
  s.textContent = DIPLOMA_CSS;
  doc.head.append(s);
}

/** O diplomă de exemplu, pentru alegerea modelului. */
export const EXEMPLU = { elev: 'Ana Popescu', gender: 'F', clasa: 'Clasa a II-a A', scoala: 'Școala Gimnazială', emoji: '🎓', title: 'Am învățat o unitate!', text: 'pentru că a învățat toată unitatea „Adunarea și scăderea” la Matematică', semneaza: 'Numele învățătorului', rol: 'Învățător' };
