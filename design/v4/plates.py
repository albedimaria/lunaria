"""Tavole intere in ocra su trasparente, per i mock v4. Uso: python design/v4/plates.py"""
import importlib.util
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("rp", ROOT / "scripts" / "recolor-plants.py")
rp = importlib.util.module_from_spec(spec); spec.loader.exec_module(rp)
# ritaglio (sinistra, alto, destra, basso) in frazioni: via didascalie e margini della carta
CROP = {"mandragora": (0.03, 0.02, 0.9, 0.955), "papavero": (0, 0, 1, 1), "aconito": (0, 0, 1, 1), "belladonna": (0, 0, 1, 1), "lunaria": (0.08, 0.04, 0.95, 0.885)}
for p in sorted(rp.SRC.iterdir()):
    im = Image.open(p).convert("RGB"); w, h = im.size; l, t, r, b = CROP[p.stem]
    im = im.crop((int(w*l), int(h*t), int(w*r), int(h*b)))
    R, G, B = im.split()
    g = rp.normalize_paper(Image.blend(Image.blend(R, G, 0.5), B, 1/3))
    a = g.point([round(255 * max(0, 1 - (i/255) ** rp.GAMMA - 0.13) / 0.87) for i in range(256)])
    out = Image.new("RGBA", im.size, (0xD8, 0xA9, 0x3B, 0)); out.putalpha(a)
    out.thumbnail((1000, 1200)); out.save(Path(__file__).parent / f"{p.stem}.webp", quality=82)
    print(p.stem, out.size)
