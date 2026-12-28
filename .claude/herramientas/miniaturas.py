"""Genera las miniaturas de la lista a partir de las fotos de productos.
Uso (desde la carpeta de la página): python -I .claude/herramientas/miniaturas.py
Volver a correrlo cada vez que se cambie o agregue una foto."""
import glob, os, site, sys
sys.path.append(site.getusersitepackages())
from PIL import Image, ImageOps

os.makedirs("assets/productos/mini", exist_ok=True)
fotos = {os.path.basename(f) for f in glob.glob("assets/productos/*.jpg")}
for n in sorted(fotos):
    im = Image.open("assets/productos/" + n).convert("RGB")
    ImageOps.fit(im, (144, 144), Image.LANCZOS).save("assets/productos/mini/" + n, "JPEG", quality=82, progressive=True)
for f in glob.glob("assets/productos/mini/*.jpg"):
    if os.path.basename(f) not in fotos:
        os.remove(f)
print(len(fotos), "miniaturas")
