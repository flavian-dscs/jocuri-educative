// 🆕 „Ce e nou” la fiecare versiune publicată: fereastra de la prima intrare după actualizare (noutati-fereastra.mjs).
// Cerut de Flavian (30.12.2026): la fiecare versiune nouă, când intră, să vadă ce e nou și ce are de testat.
// Fiecare versiune are, pe produse, ce vede fiecare utilizator, plus „deTestat” (doar pentru administratorul platformei).
// Testul test/noutati.test.js pică dacă versiunea din versiune.js nu are intrare aici: nu se publică fără „Ce e nou”.
// Textele cu **îngroșat** se scriu îngroșat.

export const NOI = {
  141: {
    data: '30.12.2026',
    scoala: [
      '🕯️ **Sărbătorile religioase și poveștile din Biblie** sunt la alegerea școlii: în „⚙️ Setările școlii”, directorul poate scoate bifa (e pusă de la început). Fără ea, jocurile nu mai pun întrebări despre Paște, Crăciun sau sfinți, iar cărțile, modelele din Atelier și tema „Credințe” nu mai apar la școală.',
      '❓ **Cum se joacă**: la jocurile de pe tablă, lângă reguli, butonul „❓ Cum se joacă” arată elevilor povestea jocului, ce au de făcut, cum se joacă și ce învață.',
    ],
    gradinita: [
      '💵 **Plătit în plus se scade singur**: ce a plătit o familie peste suma unei luni închise se scade singur din luna următoare (rândul „Plătit în plus luna trecută”, și pe biletul de plată).',
    ],
    afterSchool: [
      '💵 **Plătit în plus se scade singur**: ce a plătit o familie peste suma unei luni închise se scade singur din luna următoare (rândul „Plătit în plus luna trecută”, și pe biletul de plată).',
    ],
    familie: [
      '🎈 **Joacă liberă** (⚙️ Setări): porniți timp de joacă după lecții: câte minute, când se deschide, ce jocuri și între ce ore. Implicit e oprită.',
      '❓ **Cum se joacă**: fiecare joc are acum o prezentare scurtă la prima deschidere (povestea, ce ai de făcut, cum joci, ce înveți), cu butonul „❓” pentru mai târziu.',
      '🏙️ **Orașul sKOOLplay**: bannerul „🎯 Acum” îi spune copilului ce are de făcut și „💡 De ce”, cu busola spre țintă.',
    ],
    deTestat: [
      'Școala → ⚙️ Setările școlii (ca director): scoateți bifa „🕯️ Sărbătorile religioase…”, apoi la clasă porniți un joc la Tradiții și verificați că nu apar întrebări despre Paște sau Crăciun; puneți bifa la loc.',
      'Școala → un joc al clasei (de exemplu X și 0): pe ecranul de pregătire apăsați „❓ Cum se joacă” și treceți prin pași.',
      'Acasă → zona părintelui → ⚙️ Setări → 🎈 Joacă liberă: porniți-o (după 1 lecție, 10 minute), faceți o lecție cu copilul, deschideți tabla „🎈 Joacă liberă” și jucați până apare „Gata joaca pe azi!”. Reîncărcați pagina: minutele nu trebuie să se ia de la capăt.',
      'Acasă → Orașul sKOOLplay: la intrare apare prezentarea; urmăriți bannerul „🎯 Acum”, busola și distanța; încercați „🔀 Altceva”.',
      'Acasă → 3–6 ani (/mici): deschideți o căsuță: apare prezentarea cu imagini mari și butonul ▶.',
      'Grădinița privată sau after-school (demo) → Situația lunară: introduceți o plată mai mare decât luna, închideți luna și verificați rândul „Plătit în plus luna trecută” în luna următoare.',
    ],
  },
};
