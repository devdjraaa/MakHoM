"""Image d'aperçu des liens partagés et icônes du site (Pillow).

Usage : python propositions/outils/partage.py [photo]   (par défaut : salon, la deuxième photo de la galerie)
Écrit :
  public/assets/partage/<photo>.jpg            1200 × 630, l'image montrée quand on envoie le lien (WhatsApp, Facebook…)
  public/assets/icones/favicon.svg             icône de l'onglet (navigateurs récents)
  public/assets/icones/favicon.ico             16, 32 et 48 px (autres navigateurs)
  public/assets/icones/apple-touch-icon.png    180 px, écran d'accueil iPhone et iPad
  src/app/favicon.ico                          la même icône pour la route /favicon.ico de Next.js
"""
import pathlib
import sys

from PIL import Image, ImageDraw, ImageOps

RACINE = pathlib.Path(__file__).resolve().parents[2]
PHOTO = sys.argv[1] if len(sys.argv) > 1 else "salon"
PARTAGE = RACINE / "public" / "assets" / "partage"
ICONES = RACINE / "public" / "assets" / "icones"

# ---------- Image d'aperçu : 1200 × 630 (format attendu par WhatsApp, Facebook, LinkedIn, X) ----------
LARGEUR, HAUTEUR = 1200, 630
# Position verticale du cadrage (0 = haut, 1 = bas) : un peu sous le centre, pour garder la fenêtre,
# les fauteuils et la table basse entiers.
CADRAGE_VERTICAL = 0.6

PARTAGE.mkdir(parents=True, exist_ok=True)
with Image.open(RACINE / "client" / "photos" / f"{PHOTO}.jpg") as source:
    image = ImageOps.exif_transpose(source).convert("RGB")
w, h = image.size
if w / h > LARGEUR / HAUTEUR:  # photo plus large que le format : on coupe les côtés
    cw = round(h * LARGEUR / HAUTEUR)
    x = (w - cw) // 2
    image = image.crop((x, 0, x + cw, h))
else:  # photo plus haute : on coupe en haut et en bas
    ch = round(w * HAUTEUR / LARGEUR)
    y = round((h - ch) * CADRAGE_VERTICAL)
    image = image.crop((0, y, w, y + ch))
image = image.resize((LARGEUR, HAUTEUR), Image.LANCZOS)
cible = PARTAGE / f"{PHOTO}.jpg"
# WhatsApp n'affiche pas les images trop lourdes : on reste sous 250 Ko.
for qualite in (86, 82, 78, 74, 70):
    image.save(cible, "JPEG", quality=qualite, optimize=True, progressive=True)
    if cible.stat().st_size <= 250 * 1024:
        break
print(cible.relative_to(RACINE), f"{LARGEUR}×{HAUTEUR}", round(cible.stat().st_size / 1024), "Ko, qualité", qualite)

# ---------- Icônes : un M brun foncé sur l'orange du bandeau des chiffres ----------
ORANGE, BRUN = "#e2561d", "#1d130e"
# Tracé sur une grille de 64 : deux jambages et une pointe au milieu.
TRACE = [(17, 47), (17, 17), (32, 36), (47, 17), (47, 47)]
EPAISSEUR, RAYON = 7, 14

ICONES.mkdir(parents=True, exist_ok=True)
(ICONES / "favicon.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
    f'<rect width="64" height="64" rx="{RAYON}" fill="{ORANGE}"/>'
    f'<path d="M{TRACE[0][0]} {TRACE[0][1]}' + "".join(f"L{x} {y}" for x, y in TRACE[1:]) + '" '
    f'fill="none" stroke="{BRUN}" stroke-width="{EPAISSEUR}" stroke-linejoin="round"/>'
    "</svg>\n",
    encoding="utf-8",
)


def icone(taille, arrondi=True):
    """Dessinée en grand puis réduite : bords nets même à 16 px."""
    s = 16
    grand = Image.new("RGBA", (64 * s, 64 * s), (0, 0, 0, 0))
    d = ImageDraw.Draw(grand)
    if arrondi:
        d.rounded_rectangle((0, 0, 64 * s - 1, 64 * s - 1), radius=RAYON * s, fill=ORANGE)
    else:  # iPhone arrondit lui-même les coins : carré plein
        d.rectangle((0, 0, 64 * s, 64 * s), fill=ORANGE)
    d.line([(x * s, y * s) for x, y in TRACE], fill=BRUN, width=EPAISSEUR * s, joint="curve")
    return grand.resize((taille, taille), Image.LANCZOS)


icone(256).save(ICONES / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
icone(180, arrondi=False).convert("RGB").save(ICONES / "apple-touch-icon.png", optimize=True)
(RACINE / "src" / "app" / "favicon.ico").write_bytes((ICONES / "favicon.ico").read_bytes())
for f in ("favicon.svg", "favicon.ico", "apple-touch-icon.png"):
    print((ICONES / f).relative_to(RACINE), (ICONES / f).stat().st_size, "octets")
print("src/app/favicon.ico remplacé")
