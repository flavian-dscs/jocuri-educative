// 🗣️ Ce spune Kooli la 🏕️ Cercetaș: propoziții fixe (aceleași pentru toți copiii), ca să poată fi înregistrate.
// Kooli vorbește doar cu propozițiile înregistrate (Kooli.spuneText); până sunt înregistrate, textul se vede în bulă.
// Colecția pentru înregistrare: node scripts/voci-texte.mjs colecteaza cercetas <iesire.json>
// (fixele de aici + fișele, clipurile și întrebările tuturor nivelurilor, din texteDeInregistrat()).
import { ORDINE, TEME as TEME_C } from './cercetas.mjs';
import { CLIPURI } from './clipuri.mjs';

export const SPUNE = {
  salut: 'Salut, cercetașule! Hai să învățăm cum să fim în siguranță în natură.',
  alege: 'Alege o temă.',
  fise: 'Uită-te la desene și ascultă sfaturile cercetașului.',
  clip: 'Acum, un clip scurt. Privește cu atenție!',
  quiz: 'Acum, câteva întrebări. Alege răspunsul bun.',
  insigna: 'Ai câștigat insigna de cercetaș! Bravo!',
  aproape: 'Aproape! Mai privește o dată fișele și încearcă din nou.',
  weekend: 'O idee pentru weekend, împreună cu un adult.',
  tabla: 'Cercetași, hai să învățăm împreună cum să fim în siguranță în natură!',
};
export const LAUDE = ['Bravo!', 'Exact!', 'Foarte bine!', 'Ai dreptate!'];
export const GRESIT = 'Uite care e răspunsul bun.';

/** Toate propozițiile fixe (pentru colecția de înregistrat și pentru test). */
export const texteFixe = () => [...Object.values(SPUNE), ...LAUDE, GRESIT];

/** Tot ce ar spune Kooli la Cercetaș, pe niveluri: fixele, fișele (titlu + sfat), clipurile, întrebările și variantele. */
export async function texteDeInregistrat() {
  const tot = new Set(texteFixe());
  for (const t of Object.values(TEME_C)) tot.add(`Insigna ${t.insigna}`);
  for (const n of ORDINE) {
    const { TEME, WEEKEND } = await import(`./date/${n}.mjs`);
    for (const t of TEME) {
      tot.add(t.titlu);
      for (const f of t.fise) { tot.add(f.titlu); tot.add(f.text); }
      for (const q of t.quiz) { tot.add(q.q); q.v.forEach((v) => tot.add(v)); }
    }
    tot.add(WEEKEND.titlu);
  }
  for (const c of Object.values(CLIPURI)) {
    tot.add(c.titlu);
    for (const k of c.cadre) { tot.add(k.t); if (k.mic) tot.add(k.mic); }
  }
  return [...tot];
}
