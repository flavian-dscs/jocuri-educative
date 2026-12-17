# sKOOLplay – aplicația pentru telefon și tabletă

Aplicația pentru Android și iOS e făcută cu [Capacitor](https://capacitorjs.com). Ea deschide partea pentru
familii a platformei (`https://www.jocuri.dscs.ro/familie`). Lecțiile, jocurile, Kooli și drumul sunt
aceleași ca în browser. O modificare publicată pe site apare imediat și în aplicație, fără o versiune nouă în magazine.

Ce adaugă aplicația peste site:
- **iconiță și ecran de pornire** cu Kooli;
- **pagina „Nu ai internet”** (`www/offline.html`), cu buton de reîncercare;
- **voce pe Android**: browserul încorporat din Android nu are voce, așa că `public/js/nativ.js` leagă
  lecțiile și jocurile la vocea telefonului (pluginul TextToSpeech);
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
- **iOS / TestFlight** are nevoie de:
  - `APPLE_TEAM_ID`: din developer.apple.com → Membership;
  - o cheie App Store Connect (Users and Access → Integrations → App Store Connect API, rol App Manager):
    - `APP_STORE_CONNECT_KEY_BASE64`: fișierul .p8, codat base64;
    - `APP_STORE_CONNECT_KEY_ID`;
    - `APP_STORE_CONNECT_ISSUER_ID`.

  Fără aceste chei, verificăm doar că proiectul iOS se compilează.

Local, pentru Android: Node 24, Java 21, Android SDK (platforma 37). Apoi `npm ci`, urmat de `npm run android:debug`.

Identificatorul aplicației: `ro.skoolvers.skoolplay`.
