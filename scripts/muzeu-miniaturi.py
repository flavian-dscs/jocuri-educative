#!/usr/bin/env python3
"""
🏛️ Muzeul meu: miniaturile ilustrațiilor, pentru grila sălii (acolo poza are ~55 px, nu 640).
  python3 scripts/muzeu-miniaturi.py              face miniaturile care lipsesc sau sunt mai vechi decât desenul
  python3 scripts/muzeu-miniaturi.py --verifica   iese cu cod 1 dacă lipsește vreuna
Din public/img/muzeu/<sala>/<exponat>.webp (640×640) face public/img/muzeu/<sala>/mic/<exponat>.webp (160×160, ~5 KB).
O grilă de 50 de exponate cere astfel ~0,3 MB în loc de ~5 MB. Are nevoie de Pillow (cu WebP).
"""
import pathlib
import sys

RAD = pathlib.Path(__file__).resolve().parent.parent
DOSAR = RAD / 'public' / 'img' / 'muzeu'
LAT = 160


def main():
    verifica = '--verifica' in sys.argv
    lipsa, facute = [], 0
    for sala in sorted(p for p in DOSAR.iterdir() if p.is_dir()):
        for f in sorted(sala.glob('*.webp')):
            mic = sala / 'mic' / f.name
            # la verificare contează doar să existe (după git clone, datele fișierelor nu spun nimic)
            if mic.exists() and (verifica or mic.stat().st_mtime >= f.stat().st_mtime):
                continue
            if verifica:
                lipsa.append(str(mic.relative_to(RAD)))
                continue
            from PIL import Image
            mic.parent.mkdir(exist_ok=True)
            with Image.open(f) as im:
                im.convert('RGB').resize((LAT, LAT), Image.LANCZOS).save(mic, 'WEBP', quality=72, method=6)
            facute += 1
    if verifica:
        if lipsa:
            print(f'Lipsesc {len(lipsa)} miniaturi (de ex. {lipsa[0]}): rulează python3 scripts/muzeu-miniaturi.py')
            sys.exit(1)
        print('miniaturile sunt la zi')
    else:
        print(f'miniaturi făcute: {facute}')


if __name__ == '__main__':
    main()
