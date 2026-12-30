// 🎭 Teatrul lui Kooli: un cadru întreg (fundal → recuzita din spate → personajele, de la cel mai depărtat → recuzita din
// față), văzut prin cameră. Folosit de player, de miniaturi și de înregistrarea MP4.
import { LUME } from './catalog.mjs';
import { inaltimePx } from './scena.mjs';
import { deseneazaPapusa } from './papusi.mjs';
import { deseneazaFundal, deseneazaRecuzita, solLoc } from './fundaluri.mjs';

/** ctx: contextul unei pânze de w × h pixeli (fără transformări); stare: din stareLa. */
export function deseneazaCadru(ctx, stare, w, h, opt = {}) {
  const c = stare.camera;
  const s = (w / LUME.w) * c.z;
  const tt = opt.tt ?? stare.t;
  ctx.save();
  ctx.scale(s, (h / LUME.h) * c.z);
  ctx.translate(-(c.cx - LUME.w / 2 / c.z), -(c.cy - LUME.h / 2 / c.z));
  deseneazaFundal(ctx, stare.loc, tt);
  for (const r of stare.recuzita) if (!r.fata) deseneazaRecuzita(ctx, r, tt);
  const sol = solLoc(stare.loc);
  const actori = stare.actori.filter((a) => a.vizibil).sort((a, b) => a.y - b.y);
  const inAer = stare.loc === 'cer'; // pe cer: toți plutesc, fără umbră pe sol
  for (const a of actori) deseneazaPapusa(ctx, inAer ? { ...a, zbor: true } : a, tt, inaltimePx(a.p) / 100, { faraMiscare: opt.faraMiscare, sol, faraUmbra: inAer });
  for (const r of stare.recuzita) if (r.fata) deseneazaRecuzita(ctx, r, tt);
  ctx.restore();
}
