"""Convertit les photos WhatsApp en WebP aux noms propres (recadrages compris)."""
from pathlib import Path
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent / "images"
SORTIE = RACINE / "photos"
SORTIE.mkdir(exist_ok=True)
P = "WhatsApp Image 2026-12-10 at 13.47.14"

# fichier source -> (nom, boîte de recadrage ou None, largeur max)
PHOTOS = {
    f"{P} (4).jpeg": ("bureau", None, 1600),
    f"{P} (3).jpeg": ("portrait-bleu", None, 900),
    f"{P}.jpeg": ("portrait-orange", (0, 0, 515, 1080), 900),
    f"{P} (5).jpeg": ("stand-bekst", (0, 60, 590, 1000), 900),
    f"{P} (6).jpeg": ("abc-iam", (0, 138, 1080, 858), 1200),
    f"{P} (1).jpeg": ("studio", None, 900),
    f"{P} (2).jpeg": ("diplome", None, 900),
    "Hamadoun.jpg": ("portrait-gris", None, 900),
    "2C5A7485.JPG": ("poste-travail", None, 1600),
    "2C5A7475.JPG": ("poste-travail-2", None, 1600),
}

for src, (nom, boite, lmax) in PHOTOS.items():
    im = Image.open(RACINE / src).convert("RGB")
    if boite:
        im = im.crop(boite)
    if im.width > lmax:
        im = im.resize((lmax, round(im.height * lmax / im.width)), Image.LANCZOS)
    im.save(SORTIE / f"{nom}.webp", "WEBP", quality=80, method=6)
    print(nom, im.size, (SORTIE / f"{nom}.webp").stat().st_size // 1024, "Ko")

# Image Open Graph 1200x630 depuis la photo au poste de travail
im = Image.open(RACINE / "2C5A7485.JPG").convert("RGB")
w, h = im.size
cible_h = round(w * 630 / 1200)
haut = max(0, (h - cible_h) // 2)
im.crop((0, haut, w, haut + cible_h)).resize((1200, 630), Image.LANCZOS).save(SORTIE / "og.jpg", quality=82)
print("og.jpg ok")
