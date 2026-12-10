"""Captures d'écran des sites réalisés (desktop 1440x900) -> images/sites/*.webp."""
import io
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

SORTIE = Path(__file__).resolve().parent.parent / "images" / "sites"
SORTIE.mkdir(parents=True, exist_ok=True)

SITES = {
    "gda": "https://gdamali.net/",
    "toguna-mining": "https://togunamining.net/",
    "toguna-qr": "https://qr.togunamining.net/",
    "toguna-catalogue": "https://catalogue.toguna-motors.com/",
    "toguna-event": "https://event.toguna-motors.com/",
    "vp": "https://vpofficiel.com/",
    "sahello": "https://sahello.com/",
    "farafinatigne": "https://farafinatigne.com/",
    "scomplus": "https://scomplusgroup.com/",
}

with sync_playwright() as p:
    nav = p.chromium.launch()
    page = nav.new_page(viewport={"width": 1440, "height": 900})
    for nom, url in SITES.items():
        try:
            page.goto(url, wait_until="networkidle", timeout=45000)
        except Exception as e:  # on capture quand même ce qui est chargé
            print(nom, "attente incomplète :", type(e).__name__)
        page.wait_for_timeout(2500)
        png = page.screenshot()
        im = Image.open(io.BytesIO(png)).convert("RGB").resize((960, 600), Image.LANCZOS)
        im.save(SORTIE / f"{nom}.webp", "WEBP", quality=78, method=6)
        print(nom, "ok")
    nav.close()
