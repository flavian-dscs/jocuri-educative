// 🕯️ Sărbătorile religioase la școală (Paștele, Crăciunul, colindele) și poveștile din Biblie: pornite de la început;
// directorul le poate opri din „⚙️ Setările școlii” (organizations.sarbatori_religioase). Oprite: jocurile nu mai pun
// aceste întrebări, iar cărțile, modelele de colorat și Povești adevărate nu le mai arată în listele școlii.
// Acasă (aplicația familiei) se vede tot: setarea e a școlii.
// Jocurile (public/games/shared/materii.js) citesc aceeași cheie și au aceeași listă de cuvinte (testul sarbatori.test.js).
export const CHEIE_SARBATORI = 'jocuri:fara-sarbatori';

/** Cuvintele după care recunoaștem o întrebare, o carte sau un model despre o sărbătoare religioasă. */
export const RELIGIOS = /Pa[șş]t[eiu]|Crăciun|Hristos|\bI?isus\b|[Îî]nvier|a înviat|Nașterea Domnului|\bFlorii(le|lor)?\b|Bobotez|Rusalii|(Sfânt(ul|a)|Sf\.) ?(Nicolae|Andrei|Maria|Gheorghe|Ilie|Ioan|Dumitru|Mihail|Vasile)|Moș Nicolae|[Cc]olind|Steaua sus răsare|Buna Vestire|Maicii Domnului|Dumnezeu|Bibli[ae]|biblic|Ignat|ouă roșii|oul roșu|Christmas|Easter|Santa Claus|Navidad|Pascua|Natale|Pasqua|Weihnacht|Ostern|Noël/;

/** Ține minte, pe dispozitiv, ce a ales școala curentă (o citesc și jocurile). */
export function pastreazaSarbatori(org) {
  try {
    if (org && org.sarbatori_religioase === 0) localStorage.setItem(CHEIE_SARBATORI, '1');
    else localStorage.removeItem(CHEIE_SARBATORI);
  } catch {}
}

/** Școala a oprit sărbătorile religioase (doar la școală: acasă se vede tot). */
export function faraSarbatori() {
  try {
    return localStorage.getItem(CHEIE_SARBATORI) === '1';
  } catch {
    return false;
  }
}

/** Un text (sau mai multe) despre o sărbătoare religioasă. */
export const eReligios = (...texte) => RELIGIOS.test(texte.flat().filter(Boolean).join(' \n '));

/** O listă fără elementele religioase, când școala le-a oprit; text(x) dă textul de verificat. */
export const filtreazaSarbatori = (lista, text) => (faraSarbatori() ? lista.filter((x) => !eReligios(text(x))) : lista);
