"""Détoure les photos studio (fond gris clair uni) avec GrabCut -> PNG/WebP transparents."""
import sys
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

RACINE = Path(__file__).resolve().parent.parent / "images"
P = "WhatsApp Image 2026-12-10 at 13.47.14"
SOURCES = {"diplome-detoure": f"{P} (2).jpeg", "studio-detoure": f"{P} (1).jpeg"}
sortie = Path(sys.argv[1]) if len(sys.argv) > 1 else RACINE / "photos"

for nom, src in SOURCES.items():
    img = cv2.imread(str(RACINE / src))
    h, w = img.shape[:2]
    # graine : tout pixel nettement plus sombre/saturé que le fond gris clair = premier plan probable
    gris = cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    fond_ref = np.median(gris[:40, :])
    masque = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    probable = (np.abs(gris.astype(int) - fond_ref) > 28) | (hsv[..., 1] > 60)
    masque[probable] = cv2.GC_PR_FGD
    masque[:6, :] = masque[:, :6] = masque[:, -6:] = cv2.GC_BGD
    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(img, masque, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    m = np.where((masque == cv2.GC_FGD) | (masque == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)
    # nettoyage : garder la plus grande composante, boucher les trous, adoucir le bord
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
    if n > 1:
        garde = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
        m = np.where(lab == garde, 255, 0).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
    # boucher les trous intérieurs (étole blanche, reflets) : tout ce qui n'est pas relié au bord devient premier plan
    inonde = m.copy()
    cadre = np.zeros((h + 2, w + 2), np.uint8)
    cv2.floodFill(inonde, cadre, (0, 0), 255)
    m = m | cv2.bitwise_not(inonde)
    m = cv2.GaussianBlur(m, (5, 5), 0)
    rgba = cv2.cvtColor(img, cv2.COLOR_BGR2RGBA)
    rgba[..., 3] = m
    im = Image.fromarray(rgba)
    im = im.crop(im.getbbox())
    im.save(sortie / f"{nom}.webp", "WEBP", quality=82, method=6)
    im.save(sortie / f"{nom}-apercu.png")
    print(nom, im.size)
