# Infrastructura dinamică: distribuitor de trafic și servere pornite la cerere

**Stare: plan, încă neaplicat.** Platforma e în dezvoltare. Planul se aplică atunci când numărul de utilizatori o cere. Până atunci, cu un singur server, aplicația merge fără nicio schimbare.

Documentul complet de performanță, cu măsurătorile și costurile, e aici: https://claude.ai/artifact/XFjMiQVFV3eHvwnTrubhwi

## Ce vrem

- Un **distribuitor de trafic** (load balancer) primește toate cererile și le trimite la mai multe servere de aplicație.
- **Serverele pornesc singure** când crește traficul (dimineața, în orele de școală; seara, acasă) și se opresc când scade. Plătim doar cât folosim.
- Dacă un server cade, distribuitorul îl ocolește și utilizatorii nu observă.

## Arhitectura țintă

```
Copii, părinți, învățători
        │
   Cloudflare: domeniu, HTTPS, protecție la atacuri, cache pentru fișiere
        │                          │
  fișiere statice             cereri API și WebSocket
  (sunete, imagini, cod)           │
        │                   Distribuitor de trafic
  CDN + R2 (stocare)        (verifică /api/health; ocolește serverele căzute)
                                   │
                ┌──────────────────┼──────────────────┐
           Server app 1       Server app 2   …   Server app N   ← pornite și oprite automat
                └──────────────────┼──────────────────┘
                                   │
              ┌────────────────────┼─────────────────────┐
        PostgreSQL            Redis                Lucrări de fundal
        (baza de date;        (jocuri live,        (un singur proces: emailuri,
        primar + replică)     limite, cache)       rapoarte, notificări, copii
                                                    de siguranță)
```

## Ce trebuie schimbat în aplicație înainte

Azi aplicația e făcută pentru **un singur server**. Ca să poată rula pe mai multe deodată, toate datele care stau acum în memoria serverului sau pe discul lui trebuie mutate într-un loc comun. În ordinea importanței:

| # | Ce e azi | Problema cu mai multe servere | Schimbarea | Efort |
|---|---|---|---|---|
| 1 | Baza de date SQLite, un fișier pe discul serverului | Un fișier nu poate fi folosit de pe mai multe mașini | Trecerea la PostgreSQL. Codul are ~1.700 de apeluri directe la bază, toate sincrone, și trebuie trecute pe apeluri asincrone. | Mare: 4–8 săptămâni cu testare |
| 2 | Starea jocurilor live și în doi (orașul, culorile, grădina, traseul, șahul cu prietenii, duelurile, jocul online, ~19 module) stă în memoria procesului | Doi copii care joacă împreună pot ajunge pe servere diferite | Starea se mută în Redis, sau toți jucătorii unei partide sunt trimiși la același server (rutare după codul partidei) | Mediu: 1–2 săptămâni |
| 3 | Jocurile în grup prin WebSocket (`/ws/grup`) | Mesajele trebuie să ajungă la toți jucătorii, oriunde sunt conectați | Redis pub/sub între servere | Mic: 2–3 zile |
| 4 | Lucrările de fundal pornesc cu `setInterval` în fiecare server: rezumatul de seară, raportul săptămânal, liga, mementourile, copiile de siguranță | Cu N servere, părinții ar primi N emailuri | Pornesc într-un singur proces separat („worker”), sau cu o blocare în Redis/PostgreSQL | Mic: 1–2 zile |
| 5 | Limitele de încercări la conectare și la PIN stau în memorie | Fiecare server ar avea propriile limite, iar un atacator le-ar ocoli | Contoare în Redis sau în baza de date | Mic: 1 zi |
| 6 | Memoria scurtă pentru rapoarte (60 de secunde) | Alt server poate arăta date vechi de până la 60 de secunde | Acceptabil așa; opțional, ștergere prin Redis | Foarte mic |
| 7 | Sunetele (6,4 GB) și imaginile sunt servite de aplicație | Fiecare server nou ar trebui să aibă toate fișierele | Mutate pe CDN + R2. Aceasta e și etapa 1 din planul de performanță | Mic: 2–3 zile |

Lucruri care sunt deja bune:
- Sesiunile de conectare stau în baza de date, nu în memorie.
- Desenele și documentele încărcate stau tot în baza de date.
- Aplicația are deja `/api/health` pentru verificarea serverelor.

## Cum se pornesc serverele automat

Recomand **containere**, nu mașini virtuale pornite de mână. Un container pornește în câteva secunde, iar o mașină nouă în câteva minute.

Două variante, ambele în UE (date de copii, GDPR):

1. **Platformă administrată** (Render, Fly.io, Google Cloud Run în regiunea Europe, AWS ECS Fargate în Frankfurt):
   - autoscalarea e o setare: minimum 2 servere, maximum N, pornește altul când procesorul trece de ~60%;
   - mai puțină muncă de administrare, cost puțin mai mare.
2. **Kubernetes administrat** (de exemplu Hetzner + k3s sau OVH Managed Kubernetes):
   - mai ieftin la volum mare, dar cere pe cineva care să-l administreze.

Reguli de pornire și oprire (valori de pornire, de ajustat după măsurători):
- minimum **2 servere** mereu pornite, pentru siguranță;
- pornește un server nou când procesorul mediu trece de 60% sau timpul de răspuns trece de 300 ms timp de 2 minute;
- oprește un server după 15 minute de folosire scăzută;
- **pornire programată** la 7:30 în zilele de școală, înainte de primul val de trafic, ca să nu așteptăm după autoscalare;
- un server care se oprește termină întâi cererile începute (oprire „grațioasă”, 30 de secunde).

## Ordinea de lucru, când va fi cazul

1. Sunetele și imaginile pe CDN + R2. Ajută imediat, și cu un singur server.
2. Lucrările de fundal într-un proces separat, plus limitele în baza de date.
3. Redis pentru jocurile live și WebSocket.
4. PostgreSQL, cu toate testele automate trecute pe noua bază.
5. Containerul aplicației (Dockerfile), distribuitorul de trafic, autoscalarea.
6. Test de încărcare cu 10.000 de utilizatori simulați, apoi mutarea școlilor.

Pașii 1–3 se pot face și pe serverul unic de acum, fără să schimbe nimic pentru utilizatori. Pașii 4–5 sunt mutarea propriu-zisă.

## Ce decide Flavian

- Furnizorul (Render, Google Cloud, AWS, Hetzner/OVH) și bugetul lunar.
- Cine administrează infrastructura după mutare.
- Momentul: recomand începerea pașilor 1–3 când trecem de ~1.000 de utilizatori simultan, iar a pașilor 4–5 înainte de ~3.000.
