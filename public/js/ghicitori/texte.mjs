// 🤔 Ghicitori: tot ce spune Kooli, doar propoziții fixe (fără voce generată pe loc și fără vocea dispozitivului).
// Până la înregistrare, textul apare doar în bula lui Kooli; după înregistrare (colecția „ghicitori” din
// scripts/voci-texte.mjs) se aude singur, pentru că aplicația caută exact aceste propoziții.
// Colecția are două părți: propozițiile fixe (SPUNE, LAUDE) și ghicitorile însele (textul, indiciul și „Răspunsul: …”).
import { NIVELURI, ORDINE } from './reguli.mjs';

export const SPUNE = {
  bunVenit: 'Hai la ghicitori! Eu spun ghicitoarea, tu ghicești.',
  alegeNivel: 'Alege nivelul și apoi o ghicitoare.',
  atingeDesenul: 'Ascultă ghicitoarea și atinge desenul potrivit.',
  alegeRaspuns: 'Citește ghicitoarea și alege răspunsul potrivit.',
  scrieRaspuns: 'Citește ghicitoarea și scrie răspunsul cu tastatura de jos.',
  maiIncearca: 'Mai încearcă!',
  aproape: 'Nu e chiar asta. Mai încearcă o dată!',
  indiciu: 'Uite un indiciu.',
  arat: 'Hai să vedem împreună răspunsul.',
  altaData: 'Data viitoare o ghicești sigur!',
  urmatoarea: 'Hai la următoarea ghicitoare!',
  gataRunda: 'Gata! Ai dezlegat toate ghicitorile din rundă.',
  nivelGata: 'Ai dezlegat toate ghicitorile de la acest nivel. Ești un adevărat dezlegător de ghicitori!',
  banut: 'Ai primit un bănuț.',
  plafon: 'Pentru azi, bănuții din ghicitori s-au terminat. Poți ghici în continuare, de plăcere.',
};
export const LAUDE = ['Bravo! Ai ghicit!', 'Exact! Ce isteț ești!', 'Așa e! Foarte bine!', 'Ai dezlegat ghicitoarea!', 'Ai ghicit din prima!'];

/** Ce spune Kooli când arată răspunsul (aceeași propoziție în aplicație și în colecția de înregistrat). */
export const textRaspuns = (g) => `Răspunsul: ${g.raspuns}.`;

/** Propozițiile fixe ale jocului (cele de înregistrat întâi). */
export const texteDeInregistrat = () => [...new Set([...Object.values(SPUNE), ...LAUDE])];

/** Ghicitorile însele, pe niveluri: textul, indiciul și răspunsul spus de Kooli (incarca vine din reguli.mjs). */
export async function texteGhicitori(incarca, niveluri = ORDINE) {
  const out = [];
  for (const n of niveluri) {
    if (!NIVELURI[n]) continue;
    for (const g of await incarca(n)) out.push({ nivel: n, texte: [g.text, g.indiciu, textRaspuns(g)] });
  }
  return out;
}
