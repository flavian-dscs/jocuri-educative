"""Scoate fundalul alb dintr-o animație (GIF/WebP) și o salvează ca WebP animat, transparent.

    python3 scripts/emotii-fundal.py intrare.gif iesire.webp [latura=320]
    python3 scripts/emotii-fundal.py --fix poza.jpg public/img/mascote/kooli   → kooli-512.webp și kooli-192.webp

- fundalul = zona albă/gri-deschis legată de marginea imaginii (albul ochilor, închis în personaj, rămâne);
- umbra de sub picioare devine o umbră ușoară, transparentă;
- decupăm un pătrat din mijloc (latura = partea mai scurtă), la fel pentru toate stările, ca personajul
  să nu sară când trece dintr-o stare în alta.
"""
import sys

import numpy as np
from PIL import Image, ImageFilter, ImageSequence
from scipy import ndimage



# lumina palidă colorată (aura) se scoate doar la personajele care strălucesc (--lumina, de ex. Sclipi):
# la ceilalți, părțile deschise (paginile lui Bipo) trebuie să rămână întregi
PRAG_LUMINA = 200 if '--lumina' in sys.argv else 999
# fundal gri și neuniform (mai închis spre colțuri, ca la Clepsi): umbra se măsoară față de fundalul din jur, nu față de alb
VIGNETA = '--vigneta' in sys.argv
# silueta închisă cu un disc de N px: pentru personajele cu haine albe pe fundal alb (--inchide=N)
INCHIDE = next((int(x[10:]) for x in sys.argv if x.startswith('--inchide=')), 0)
# goluri albe închise în partea de sus (mânerul trusei lui Trusi): sunt tot fundal, deci devin transparente
# --goluri=F: la fel, pentru golurile cu centrul în primele F din înălțime (sforile balanței lui Bali)
GOLURI_SUS = next((float(x[9:]) for x in sys.argv if x.startswith('--goluri=')), 0.3 if '--goluri-sus' in sys.argv else 0)
# doar personajul: bucățile desprinse (bulele lui Inimi) se scot, altfel pe fundal închis apar ca pete gri
DOAR_CORP = '--doar-corp' in sys.argv


def fara_fundal(rgb):
    a = rgb.astype(np.int16)
    mn, mx = a.min(axis=2), a.max(axis=2)
    lum = a.mean(axis=2)
    # pixeli „de fundal”: deschiși și fără culoare (aura albastră a lui Kooli are culoare, deci rămâne)
    gri = (mx - mn) <= 24
    # + lumina palidă colorată din jurul personajului (strălucirea becului lui Sclipi)
    deschis = ((mn >= 150) & gri) | (mn >= PRAG_LUMINA)
    etichete, _ = ndimage.label(deschis)
    margine = np.unique(np.concatenate([etichete[0], etichete[-1], etichete[:, 0], etichete[:, -1]]))
    fundal = np.isin(etichete, margine[margine > 0])
    if GOLURI_SUS:
        h = lum.shape[0]
        for k, sl in enumerate(ndimage.find_objects(etichete), start=1):
            if sl is None or k in margine:
                continue
            zona = etichete[sl] == k
            if zona.sum() > lum.size * 0.0015 and (sl[0].start + sl[0].stop) / 2 < h * GOLURI_SUS and lum[sl][zona].mean() > 215:
                if GOLURI_SUS > 0.3:
                    # golul trebuie înconjurat de albastru (sforile lui Bali), nu de față (albul ochilor rămâne)
                    y0, y1 = max(0, sl[0].start - 4), sl[0].stop + 4
                    x0, x1 = max(0, sl[1].start - 4), sl[1].stop + 4
                    z = etichete[y0:y1, x0:x1] == k
                    inel = ndimage.binary_dilation(z, iterations=3) & ~z
                    c = a[y0:y1, x0:x1][inel]
                    if (c[:, 2] > c[:, 0] + 30).mean() < 0.5:
                        continue
                fundal[sl] |= zona
    if INCHIDE:
        # haine albe lipite de fundalul alb (cămașa lui Ursi): conturul are goluri, deci închidem silueta
        disc = np.hypot(*np.mgrid[-INCHIDE:INCHIDE + 1, -INCHIDE:INCHIDE + 1]) <= INCHIDE
        silueta = ndimage.binary_fill_holes(ndimage.binary_closing(np.pad(~fundal, INCHIDE), disc))[INCHIDE:-INCHIDE, INCHIDE:-INCHIDE]
        fundal &= ~silueta
    # puncte rătăcite (din umbra cu „purici” a GIF-ului): păstrăm doar personajul, adică bucățile mari
    corp, n = ndimage.label(~fundal)
    if n > 1:
        marimi = ndimage.sum(np.ones_like(corp), corp, range(1, n + 1))
        mici = np.flatnonzero(marimi < marimi.max() * 0.02) + 1
        fundal |= np.isin(corp, mici) & (lum > 120) & gri  # bucățile colorate (de ex. „Zzz”) rămân
        if DOAR_CORP:
            fundal |= (corp > 0) & (corp != int(np.argmax(marimi)) + 1)
    desprins = None
    if DOAR_CORP:
        # tot ce nu e personajul dispare de tot; umbra rămâne doar sub picioare
        trup = ~fundal
        ys, xs = np.nonzero(trup)
        h, w = lum.shape
        sub = np.zeros_like(trup)
        if len(ys):
            x0, x1 = xs.min(), xs.max()
            y0 = ys.min() + int((ys.max() - ys.min()) * 0.8)
            sub[y0:, max(0, x0 - w // 20):x1 + w // 20] = True
        desprins = fundal & ~sub
    alfa = np.full(lum.shape, 255.0)
    # albul curat dispare; griul umbrei rămâne ca umbră ușoară
    umbra = np.clip((244 - lum) / (244 - 150), 0, 1) * 0.55
    if VIGNETA:
        # fundalul de referință = cel mai deschis fundal din jur (umbra de sub picioare e mai îngustă decât fereastra)
        ref = ndimage.gaussian_filter(ndimage.maximum_filter(np.where(fundal, lum, 0).astype(np.float32), size=121), 12)
        ref = np.maximum(ref, 170)
        umbra = np.clip((ref - 8 - lum) / (ref - 150), 0, 1) * 0.55
    alfa[fundal] = umbra[fundal] * 255
    if desprins is not None:
        alfa[desprins] = 0
    rez = np.dstack([a, alfa]).astype(np.float32)
    rez[fundal, :3] = [20, 24, 40]  # umbra e închisă la culoare, nu gri-albă
    # lumina colorată devine transparentă treptat („culoare în alfa” față de alb): strălucește pe orice fundal
    lumina = fundal & ~gri & (desprins is None or ~desprins)
    if lumina.any():
        W = 250.0
        neted = ndimage.gaussian_filter(a.astype(np.float32), sigma=(1.6, 1.6, 0))  # fără „puricii” GIF-ului
        c = neted[lumina]
        al = np.clip(((W - c) / W).max(axis=1), 0, 1)
        culoare = np.clip(W - (W - c) / np.maximum(al[:, None], 1e-3), 0, 255)
        # o singură culoare pentru toată strălucirea (mediana), ca aura să fie lină, nu pătată
        tare = al > 0.12
        nuanta = np.median(culoare[tare], axis=0) if tare.sum() > 20 else np.array([255, 220, 110])
        nuanta = nuanta * (255 / max(nuanta.max(), 1))  # strălucirea e luminoasă, nu tulbure
        rez[lumina, :3] = nuanta
        rez[lumina, 3] = np.clip(al * 1.6 - 0.03, 0, 1) * 255
    # marginea personajului: pixelii de lângă fundal sunt amestecați cu alb; îi „curățăm” puțin
    lang = ndimage.binary_dilation(fundal, iterations=1) & ~fundal
    alb = np.clip((lum - 200) / 55, 0, 1)
    alfa_m = 255 * (1 - 0.6 * alb)
    rez[lang, 3] = np.minimum(rez[lang, 3], alfa_m[lang])
    return Image.fromarray(np.clip(rez, 0, 255).astype(np.uint8), 'RGBA')


def imagine_fixa(intrare, baza):
    """Poza fixă a unui personaj: fără fundal, fără umbră, încadrată strâns în pătrat (ca celelalte mascote)."""
    img = fara_fundal(np.asarray(Image.open(intrare).convert('RGB').filter(ImageFilter.MedianFilter(3))))
    a = np.asarray(img).copy()
    a[a[..., 3] < 200, 3] = np.where(a[a[..., 3] < 200, :3].max(axis=1) < 60, 0, a[a[..., 3] < 200, 3])  # fără umbră
    img = Image.fromarray(a, 'RGBA')
    x0, y0, x1, y1 = img.getbbox()
    l = max(x1 - x0, y1 - y0) + 16
    patrat = Image.new('RGBA', (l, l))
    patrat.alpha_composite(img.crop((x0, y0, x1, y1)), ((l - (x1 - x0)) // 2, l - (y1 - y0) - 8))
    for px in (512, 192):
        patrat.resize((px, px), Image.LANCZOS).save(f'{baza}-{px}.webp', quality=85, alpha_quality=90, method=6)


def animatie(intrare, iesire, latura=320, repaus=None):
    src = Image.open(intrare)
    cadre, durate = [], []
    for c in ImageSequence.Iterator(src):
        durate.append(c.info.get('duration', 100) or 100)
        rgba = c.convert('RGBA')
        w, h = rgba.size
        l = min(w, h)
        x, y = (w - l) // 2, h - l
        # netezim „puricii” GIF-ului (dithering): imaginea iese curată și fișierul mult mai mic
        rgba = rgba.crop((x, y, x + l, y + l)).filter(ImageFilter.MedianFilter(3))
        transparent = np.asarray(rgba)[..., 3].min() < 250
        img = rgba if transparent else fara_fundal(np.asarray(rgba.convert('RGB')))
        cadre.append(img.resize((latura, latura), Image.LANCZOS))

    # alfa cu pierderi (alpha_quality) face fișierul de ~2-3 ori mai mic, fără diferență la vedere
    if repaus:  # primul cadru = personajul liniștit, cu aceeași încadrare ca animațiile (nu „sare” la schimbare)
        cadre[0].save(repaus, quality=80, alpha_quality=80, method=6)
    cadre[0].save(iesire, save_all=True, append_images=cadre[1:], duration=durate, loop=0,
                  quality=68, alpha_quality=50, method=4, lossless=False)


if __name__ == '__main__':
    if sys.argv[1] == '--fix':
        imagine_fixa(sys.argv[2], sys.argv[3])
    else:
        animatie(sys.argv[1], sys.argv[2], int(sys.argv[3]) if len(sys.argv) > 3 and sys.argv[3].isdigit() else 320,  # noqa
                 next((a[9:] for a in sys.argv[3:] if a.startswith('--repaus=')), None))
