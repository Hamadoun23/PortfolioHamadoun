"""Hero : détourage IA (rembg, modèle isnet-general-use, en local) de images/Hamadoun.jpg -> images/photos/buste.webp.
Le fond d'origine étant noir, les pixels de bord semi-transparents sont « dé-noircis » (couleur / alpha)
pour éviter le liseré sombre sur la chemise claire."""
from pathlib import Path
import numpy as np
from PIL import Image
from rembg import remove, new_session

R = Path(__file__).resolve().parent.parent
src = Image.open(R / "images" / "Hamadoun.jpg").convert("RGB")
out = remove(src, session=new_session("isnet-general-use"))
a = np.asarray(out).astype(np.float32)
alpha = a[..., 3:4] / 255.0
# resserrer légèrement le bord, puis retirer la contamination du fond noir
alpha = np.clip((alpha - 0.08) / 0.84, 0, 1)
rgb = np.where(alpha > 0.06, np.clip(a[..., :3] / np.maximum(alpha, 0.06), 0, 255), a[..., :3])
# ne dé-noircir que les vrais bords (sinon on éclaircirait les cheveux)
bord = (alpha > 0.06) & (alpha < 0.85)
rgb = np.where(bord, np.minimum(rgb, a[..., :3] * 1.8 + 20), a[..., :3])
img = Image.fromarray(np.dstack([rgb, alpha * 255]).astype(np.uint8), "RGBA")
img = img.crop(img.getbbox())
img.save(R / "images" / "photos" / "buste.webp", "WEBP", quality=88, method=6)
print("buste", img.size)
