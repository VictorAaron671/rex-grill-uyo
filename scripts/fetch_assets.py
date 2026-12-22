"""Runs on GitHub Actions: pulls Rex's Higgsfield-made assets and fonts, sizes them for the web."""
import io, re, urllib.request
from PIL import Image
import numpy as np

CDN = "https://d8j0ntlcm91z4.cloudfront.net/user_3HEATTRCZ1KlcwDfSdviWnkVYSE/"
WRAP = CDN + "hf_20261222_152547_33207faf-5972-4f55-894d-fb8c6a88c7ec.png"   # real wrap, background removed
RED = CDN + "hf_20261222_152404_3b3bbd1e-caa8-4bdc-a149-54824cb7fbe0.png"    # real wrap, studio re-grade on red
ICONS = CDN + "hf_20261222_152401_8f620f31-b1ee-4b0b-95e4-53ff10ba9daa.png"  # custom icon set
OUT = "public/assets/"
import os; os.makedirs(OUT, exist_ok=True)

def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    return urllib.request.urlopen(req, timeout=60).read()

# hero cutout
cut = Image.open(io.BytesIO(get(WRAP))).convert("RGBA")
cut = cut.crop(cut.getbbox())
for w, name in [(1000, "wrap.webp"), (560, "wrap-s.webp")]:
    im = cut.resize((w, round(cut.height * w / cut.width)), Image.LANCZOS)
    im.save(OUT + name, quality=84, method=6)
print("wrap", cut.size)

# icons: 3x2 grid on white -> transparent pngs
ic = Image.open(io.BytesIO(get(ICONS))).convert("RGB")
W, H = ic.size
for r in range(2):
    for c in range(3):
        a = np.array(ic.crop((c * W // 3, r * H // 2, (c + 1) * W // 3, (r + 1) * H // 2))).astype(np.int16)
        alpha = np.clip((255 - a.min(axis=2)) * 1.6, 0, 255).astype(np.uint8)
        im = Image.fromarray(np.dstack([a.astype(np.uint8), alpha]), "RGBA")
        im = im.crop(im.getbbox())
        s = max(im.size) + 20
        bg = Image.new("RGBA", (s, s), (0, 0, 0, 0))
        bg.paste(im, ((s - im.width) // 2, (s - im.height) // 2))
        bg.resize((128, 128), Image.LANCZOS).save(OUT + f"icon-{r * 3 + c + 1}.png", optimize=True)

# link preview (WhatsApp wants a small file): red studio shot, centred crop 1200x630
red = Image.open(io.BytesIO(get(RED))).convert("RGB")
scale = 1200 / red.width
red = red.resize((1200, round(red.height * scale)), Image.LANCZOS)
top = max(0, (red.height - 630) // 2 - 60)
red.crop((0, top, 1200, top + 630)).save(OUT + "og.jpg", quality=78, optimize=True)

# fonts from Fontshare
css = get("https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@700,800&f[]=satoshi@400,500,700&display=swap").decode()
blocks = css.split("@font-face")
n = 0
for b in blocks:
    fam = re.search(r"font-family: '([^']+)'", b)
    url = re.search(r"url\('(//[^']+\.woff2)'\)", b)
    wt = re.search(r"font-weight: (\d+)", b)
    if fam and url and wt:
        slug = "cab" if "Cabinet" in fam.group(1) else "sat"
        open(OUT + f"{slug}-{wt.group(1)}.woff2", "wb").write(get("https:" + url.group(1)))
        n += 1
print("fonts", n)
