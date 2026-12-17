"""Ricolora le tavole botaniche in ocra su nero, come il filtro #gold di design/notturno.html.

Uso: python scripts/recolor-plants.py
Legge assets/plants/source/*, scrive assets/plants/<nome>.png (quadrato, 720 px)
e assets/plants/<nome>-small.png (240 px, per il widget).
"""
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "assets" / "plants" / "source"
OUT = ROOT / "assets" / "plants"

# feFuncR/G/B type="table": dal tratto scuro (0) alla carta chiara (1)
TABLE = {"r": (0.85, 0.047), "g": (0.66, 0.031), "b": (0.23, 0.078)}
GAMMA = 2.2
# object-position: center 35%
VERTICAL_FOCUS = 0.35
SIZES = {"": 720, "-small": 240}
# la carta occupa gran parte della tavola: sopra questo percentile è carta
WHITE_PERCENTILE = 0.62
BLACK_PERCENTILE = 0.01


def lut(channel: str) -> list[int]:
    lo, hi = TABLE[channel]
    out = []
    for i in range(256):
        v = (i / 255) ** GAMMA
        out.append(round(255 * (lo + (hi - lo) * v)))
    return out


def normalize_paper(gray: Image.Image) -> Image.Image:
    """Porta la carta (anche ingiallita) al bianco e il tratto più scuro al nero."""
    hist = gray.histogram()
    total = sum(hist)

    def percentile(q: float) -> int:
        acc = 0
        for i, n in enumerate(hist):
            acc += n
            if acc >= total * q:
                return i
        return 255

    black, white = percentile(BLACK_PERCENTILE), percentile(WHITE_PERCENTILE)
    if white - black < 32:
        return gray
    scale = 255 / (white - black)
    return gray.point(lambda x: max(0, min(255, round((x - black) * scale))))


def square_crop(im: Image.Image) -> Image.Image:
    w, h = im.size
    side = min(w, h)
    left = (w - side) // 2
    top = round((h - side) * VERTICAL_FOCUS)
    return im.crop((left, top, left + side, top + side))


def recolor(path: Path) -> None:
    im = Image.open(path).convert("RGB")
    r, g, b = im.split()
    # matrice .33 .33 .33: grigio come media dei canali
    gray = normalize_paper(Image.blend(Image.blend(r, g, 0.5), b, 1 / 3))
    colored = Image.merge("RGB", (gray.point(lut("r")), gray.point(lut("g")), gray.point(lut("b"))))
    square = square_crop(colored)
    for suffix, size in SIZES.items():
        dest = OUT / f"{path.stem}{suffix}.png"
        square.resize((size, size), Image.LANCZOS).save(dest, optimize=True)
        print(dest.relative_to(ROOT))


if __name__ == "__main__":
    for p in sorted(SRC.iterdir()):
        if p.suffix.lower() in {".jpg", ".jpeg", ".png"}:
            recolor(p)
