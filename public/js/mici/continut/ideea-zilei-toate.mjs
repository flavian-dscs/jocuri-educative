// ☀️ Toate săptămânile „Ideii zilei” (36, tot anul școlar), în ordinea numerelor lor (1–13: pilotul de 3 luni, 14–36:
// restul anului). Același conținut îl folosesc „📚 Împreună” acasă și „🖥️ Arată copiilor” la grădiniță.
// Ordinea propusă pe anul școlar (septembrie–iunie) e în server/idei-gradinita.js (ORDINEA_ANULUI).
export const FISIERE = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let toate = null;
export async function saptamani() {
  if (!toate) toate = Promise.all(FISIERE.map((n) => import(`./ideea-zilei-${n}.mjs`))).then((f) => f.flatMap((x) => x.SAPTAMANI));
  return toate;
}
