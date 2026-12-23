# sKOOLplay – aplicația pentru telefon și tabletă

Aplicația pentru Android și iOS e făcută cu [Capacitor](https://capacitorjs.com). Ea deschide partea pentru
familii a platformei (`https://www.jocuri.dscs.ro/familie`). Lecțiile, jocurile, Kooli și drumul sunt
aceleași ca în browser. O modificare publicată pe site apare imediat și în aplicație, fără o versiune nouă în magazine.

Ce adaugă aplicația peste site:
- **iconiță și ecran de pornire** cu Kooli;
- **pagina „Nu ai internet”** (`www/offline.html`), cu buton de reîncercare;
- **voce pe Android**: browserul încorporat din Android nu are voce, așa că `public/js/nativ.js` leagă
  lecțiile și jocurile la vocea telefonului (pluginul TextToSpeech);
- **salvarea fișierelor** (statele, exporturile pentru Excel, documentele): `public/js/descarca.js` scrie fișierul în
  memoria temporară a aplicației (pluginul Filesystem, `Directory.Cache`) și deschide „Partajează” al telefonului
  (pluginul Share): Salvează în Fișiere, Drive, e-mail. Pluginurile native intră doar cu o versiune nouă în magazine;
  versiunile mai vechi arată un mesaj că fișierul se descarcă din browser. Fără permisiuni noi;
- **marcajul `in-aplicatie`** pe pagină, ca să ascundem ce nu are sens în aplicație (instalarea, autentificarea cu Google).

## Construire

Automat, în GitHub Actions (`.github/workflows/aplicatie.yml`). Rulează la fiecare modificare pe `platforma`
în `aplicatie/` sau manual, din fila Actions → „Aplicația (Android + iOS)” → Run workflow.

- **Android**: rezultatul `skoolplay-android-test` conține un APK care se instalează direct pe tabletă.
- **Google Play** (AAB semnat) are nevoie de aceste chei în Settings → Secrets → Actions:
  - `ANDROID_KEYSTORE_BASE64`: fișierul cheii de încărcare, codat base64;
  - `ANDROID_KEYSTORE_PASSWORD`;
  - `ANDROID_KEY_ALIAS`;
  - `ANDROID_KEY_PASSWORD`.
- **Urcarea automată în Google Play** (pista de testare internă), la fiecare publicare pe `platforma`, are nevoie în plus de:
  - `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON`: cheia JSON a unui cont de serviciu Google Cloud, invitat în Play Console
    (Utilizatori și permisiuni) cu dreptul „Lansează aplicații pe pistele de testare”;
  - prima versiune se urcă o dată de mână în Play Console (Google cere asta la o aplicație nouă); după aceea urcă singur.
  - Opțional, în Settings → Variables: `GOOGLE_PLAY_TRACK` (implicit `internal`) și `GOOGLE_PLAY_STATUS` (implicit
    `draft`, cum cere Google cât aplicația nu e publicată; după prima publicare se poate pune `completed`).
  Scriptul: `scripts/google-play.mjs`. Fără cheie, pasul nu rulează și AAB-ul rămâne de descărcat din Actions.
- **iOS / TestFlight** (funcționează: fiecare publicare pe `platforma` urcă o versiune în TestFlight, grupul intern) are nevoie de:
  - `APPLE_TEAM_ID`: din developer.apple.com → Membership;
  - o cheie App Store Connect (Users and Access → Integrations → App Store Connect API, rol App Manager):
    - `APP_STORE_CONNECT_KEY_BASE64`: fișierul .p8, codat base64;
    - `APP_STORE_CONNECT_KEY_ID`;
    - `APP_STORE_CONNECT_ISSUER_ID`.

  Fără aceste chei, verificăm doar că proiectul iOS se compilează.

Local, pentru Android: Node 24, Java 21, Android SDK (platforma 37). Apoi `npm ci`, urmat de `npm run android:debug`.

Identificatorul aplicației: `ro.skoolvers.skoolplay`.
