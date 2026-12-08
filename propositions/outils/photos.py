"""Photos des propositions en WebP, trois largeurs, en un seul processus (Pillow).

Usage : python -I propositions/outils/photos.py
Lit client/photos/*.jpg, écrit public/propositions/assets/photos/<nom>-<largeur>.webp
et propositions/photos.json (dimensions, tailles disponibles).
"""
import json
import pathlib

from PIL import Image, ImageOps

RACINE = pathlib.Path(__file__).resolve().parents[2]
SOURCES = RACINE / "client" / "photos"
SORTIE = RACINE / "public" / "propositions" / "assets" / "photos"
LARGEURS = (640, 960, 1280)

SORTIE.mkdir(parents=True, exist_ok=True)
manifeste = {}
for source in sorted(SOURCES.glob("*.jpg")):
    nom = source.stem
    with Image.open(source) as image:
        image = ImageOps.exif_transpose(image).convert("RGB")
        largeur, hauteur = image.size
        tailles = [w for w in LARGEURS if w <= largeur]
        for w in tailles:
            cible = SORTIE / f"{nom}-{w}.webp"
            if cible.exists() and cible.stat().st_size > 0:
                continue
            h = round(hauteur * w / largeur)
            copie = image if w == largeur else image.resize((w, h), Image.LANCZOS)
            copie.save(cible, "WEBP", quality=80, method=6)
            print(cible.name, round(cible.stat().st_size / 1024), "Ko")
    manifeste[nom] = {"largeur": largeur, "hauteur": hauteur, "tailles": tailles}

(RACINE / "propositions" / "photos.json").write_text(json.dumps(manifeste, indent=2) + "\n", encoding="utf-8")
print("photos.json", len(manifeste), "photos")
