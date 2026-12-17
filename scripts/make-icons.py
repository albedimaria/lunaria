"""Genera icona, icona monocroma, icona notifica, splash e anteprima del widget.

Uso: python scripts/make-icons.py (dopo scripts/recolor-plants.py)
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "assets" / "images"
PLANTS = ROOT / "assets" / "plants"
FONTS = ROOT / "assets" / "fonts"
INK = (12, 8, 20, 255)
OCRA = (216, 169, 59, 255)
OSSO = (237, 235, 242, 255)
FILO = (58, 44, 82, 255)
S = 4  # supersampling


def medallion(size: int, plant: str, ring: tuple, disc_ratio: float = 0.72, bg=INK) -> Image.Image:
    """Disco con l'incisione e doppio anello, come il medaglione di Oggi."""
    big = size * S
    im = Image.new("RGBA", (big, big), bg)
    d = ImageDraw.Draw(im)
    c = big / 2
    disc = big * disc_ratio
    art = Image.open(PLANTS / f"{plant}.png").convert("RGBA").resize((int(disc), int(disc)), Image.LANCZOS)
    mask = Image.new("L", art.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, art.size[0] - 1, art.size[1] - 1), fill=255)
    im.paste(art, (int(c - disc / 2), int(c - disc / 2)), mask)
    r1 = disc / 2 + big * 0.015
    r2 = disc / 2 + big * 0.05
    d.ellipse((c - r1, c - r1, c + r1, c + r1), outline=ring, width=int(big * 0.008))
    d.ellipse((c - r2, c - r2, c + r2, c + r2), outline=ring, width=int(big * 0.004))
    return im.resize((size, size), Image.LANCZOS)


def ring_only(size: int, color, bg=(0, 0, 0, 0), ratio=0.62) -> Image.Image:
    big = size * S
    im = Image.new("RGBA", (big, big), bg)
    d = ImageDraw.Draw(im)
    c = big / 2
    for r, w in ((big * ratio / 2, 0.035), (big * ratio / 2 + big * 0.06, 0.018)):
        d.ellipse((c - r, c - r, c + r, c + r), outline=color, width=int(big * w))
    # seme centrale della lunaria
    r = big * 0.11
    d.ellipse((c - r, c - r, c + r, c + r), outline=color, width=int(big * 0.03))
    return im.resize((size, size), Image.LANCZOS)


def moon(size: int) -> Image.Image:
    """Luna a tratto, bianca su trasparente: icona della notifica (Android la colora)."""
    big = size * S
    im = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    outer = Image.new("L", (big, big), 0)
    od = ImageDraw.Draw(outer)
    m = big * 0.12
    od.ellipse((m, m, big - m, big - m), fill=255)
    cut = big * 0.30
    od.ellipse((m + cut, m - cut * 0.55, big - m + cut, big - m - cut * 0.55), fill=0)
    im.putalpha(outer)
    white = Image.new("RGBA", (big, big), (255, 255, 255, 255))
    white.putalpha(outer)
    return white.resize((size, size), Image.LANCZOS)


def widget_preview() -> Image.Image:
    w, h = 1000, 400
    big = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    d = ImageDraw.Draw(big)
    d.rounded_rectangle((4, 4, w - 4, h - 4), radius=90, fill=INK, outline=FILO, width=4)
    med = medallion(260, "belladonna", OCRA, disc_ratio=0.86)
    mask = Image.new("L", med.size, 0)
    ImageDraw.Draw(mask).ellipse((0, 0, 259, 259), fill=255)
    big.paste(med, (60, 70), mask)
    font = ImageFont.truetype(str(FONTS / "IMFellEnglish.ttf"), 62)
    d.text((370, 110), "Prenota fuori", font=font, fill=OSSO)
    d.text((370, 180), "per stasera.", font=font, fill=OSSO)
    for i in range(5):
        x = 420 + i * 46
        d.ellipse((x, 290, x + 30, 320), outline=OCRA, width=4, fill=OCRA if i < 4 else INK)
    return big


if __name__ == "__main__":
    medallion(1024, "lunaria", OCRA, disc_ratio=0.66).save(IMG / "icon.png")
    # adaptive: il contenuto sta nel 66% centrale
    fg = Image.new("RGBA", (1024, 1024), (0, 0, 0, 0))
    inner = medallion(640, "lunaria", OCRA, disc_ratio=0.8, bg=(0, 0, 0, 0))
    fg.paste(inner, (192, 192), inner)
    fg.save(IMG / "android-icon-foreground.png")
    ring_only(1024, (255, 255, 255, 255), ratio=0.5).save(IMG / "android-icon-monochrome.png")
    moon(96).save(IMG / "notification-icon.png")
    splash = medallion(400, "lunaria", OCRA, disc_ratio=0.8, bg=(0, 0, 0, 0))
    splash.save(IMG / "splash-icon.png")
    medallion(48, "lunaria", OCRA).save(IMG / "favicon.png")
    widget_preview().save(IMG / "widget-preview.png")
    print("ok")
