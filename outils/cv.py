"""CV : outils/cv.html -> cv/Hamadoun-CISSE-CV.pdf (A4, deux pages) + aperçu PNG."""
from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

R = Path(__file__).resolve().parent.parent
sortie = R / "cv" / "Hamadoun-CISSE-CV.pdf"
sortie.parent.mkdir(exist_ok=True)
apercu = Path(sys.argv[1]) if len(sys.argv) > 1 else None

with sync_playwright() as p:
    nav = p.chromium.launch()
    page = nav.new_page(viewport={"width": 794, "height": 1123})
    page.goto((R / "outils" / "cv.html").as_uri(), wait_until="networkidle")
    page.evaluate("document.fonts.ready")
    # contrôle : le contenu doit tenir dans la page
    debord = page.evaluate("[...document.querySelectorAll('.page, .corps')].map(e => e.scrollHeight - e.clientHeight)")
    print("débordement (px) :", debord)
    page.pdf(path=str(sortie), format="A4", print_background=True, margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
    if apercu:
        page.screenshot(path=str(apercu), full_page=False)
    nav.close()
print(sortie)
