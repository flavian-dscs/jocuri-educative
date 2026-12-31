# Ilustrațiile poveștilor (desenate din cod)

Fiecare pagină de poveste are o ilustrație pe tot ecranul, ca într-o carte de povești. **Fără emoji și fără poze**: totul e SVG scris de mână, în stilul mostrei aprobate de Flavian („Ursulețul care număra stelele”, `n01.mjs` + `desen.mjs`).

## Cum se face o pagină

Pânza are 400 × 300. Pagina are `preserveAspectRatio="xMidYMid slice"`, iar pe telefonul ținut vertical se vede doar zona x 50–350. Ce e important stă în x 60–340 și y 40–270.

`compune.mjs` citește scena veche a paginii (șirul de emoji, de exemplu `🦔 🍂 🌙`), fundalul poveștii și textul, apoi alege:

1. **decorul**: pădure, cameră, mare etc. (`decoruri.mjs`);
2. **momentul zilei**: zi / seară / noapte;
3. **personajele**, puse pe sol;
4. **obiectele**, puse lângă ele;
5. **ce e pe cer**: lună, stele, soare, nori;
6. **efectele**: „z”-uri, bule de vorbă, note muzicale.

O poveste poate avea și ilustrații făcute de mână, pagină cu pagină (ca `n01.mjs`). Acelea au întâietate.

## Cum se scrie o piesă (personaj, obiect, efect)

Fiecare fișier de piese exportă implicit un obiect: cheia e emoji-ul pe care îl înlocuiește, valoarea e piesa.

```js
import { ochi, gura, obraji, umbra, uid, alege, CULORI } from './baza.mjs';
export default {
  '🦔': { nume: 'arici', tip: 'personaj', h: 45, desen: (o) => `...svg...` },
  '🍎': { nume: 'măr', tip: 'obiect', loc: 'jos', h: 30, desen: (o) => `...` },
};
```

### Tipurile de piese

- **`tip`**: `'personaj'` (are ochi și stări), `'obiect'` sau `'cer'` (lună, stea, soare, nor; desenat centrat în 0,0).
- **`h`**: înălțimea firească, în unități. Compunerea mărește sau micșorează piesa, dar păstrează proporțiile (un copil 120, un urs 110, o vulpe 70, un arici 45, un șoarece 30, o albină 22).
- **`loc`** (doar la obiecte): `'jos'` stă pe sol, `'perete'` atârnă sus în cameră, `'mana'` e mic și se pune lângă un personaj.

### Cum se desenează

- Bazele: talpa sau baza în (0, 0), centrat pe x, totul în sus (y negativ). Personajele privesc spre dreapta sau spre noi, niciodată spre stânga (compunerea le întoarce cu `scale(-1,1)`). Lățimea e cam între -60 și 60.
- **`desen(o)`** întoarce un șir SVG (fără `<svg>`, doar grupuri și forme). Ce poate primi `o`:
  - `o.ochi`: `'deschisi'` | `'grei'` | `'inchisi'`;
  - `o.fata`: `'zambet'` | `'mirat'` | `'trist'` | `'neutru'` | `'rade'`;
  - `o.poza`: `'sta'` | `'doarme'` (ghemuit sau întins, ochi închiși, la fel de lat) | `'merge'`. La păsări și insecte mai e și `'zboara'`;
  - `o.v`: un număr. Personajele umane și unele animale își aleg din el culoarea hainelor, a părului sau a blănii, cu `alege(CULORI.haine, o.v)`. Aceeași poveste → același personaj la fiecare pagină;
  - `o.id`: un prefix unic pentru gradiente (sau `uid()`).
- Fiecare `desen` trebuie să meargă și fără `o` (valori implicite).

## Stilul (obligatoriu, ca să pară aceeași carte)

- **Forme:** plate, rotunde, prietenoase, ca într-o carte ilustrată pentru 3–8 ani. Fără contur negru gros. Umbra e o a doua formă mai închisă, cu `opacity .14–.35`. Lumina e o pată mică, albă, cu `opacity .3–.6`.
- **Fețe drăguțe:** ochii din `ochi()`, obrajii din `obraji()`, gura din `gura()`, nasul ca un oval închis la culoare cu un punct de lumină. Capul e mare față de corp (cam 40% din înălțime la personaje).
- **Culori:** calde și blânde (`CULORI` în `baza.mjs`). Animalele au culorile lor adevărate, puțin mai calde. Fără neon, fără negru pur pe suprafețe mari (folosește #2a1a10, #1d2f63).
- **Detalii:** câteva bine alese (dungi, pete, urechi, coadă, mustăți), nu sute de forme. O piesă are de obicei 10–40 de elemente.
- **Mișcare (opțional, din `STIL` în `desen.mjs`):** `il-respira` pe corp, `il-leagana` pe ce se leagănă, `il-clipeste` pe ce sclipește, `il-pluteste` pe ce plutește. Fără alte animații.
- **Interzis:** emoji, text în desen (în afară de „z” de somn și note muzicale desenate), sânge, arme, lucruri înfricoșătoare. Dragonii sunt prietenoși, rotunjori, cu ochi mari. Fără logo-uri și fără personaje cunoscute (nimic care să semene cu personaje din filme sau jocuri).
- **Oameni:** copii și bunici obișnuiți, inventați, cu piele și păr variate (după `o.v`). Fără simboluri religioase.

## Verificarea

`node scripts/ilustratii-plansa.mjs public/js/ilustratii/piese/<fisier>.mjs <iesire.png>` face o planșă cu toate piesele din fișier, în toate stările: deschiși, grei, doarme, mirat. Te uiți la ea și repari ce nu arată bine.
