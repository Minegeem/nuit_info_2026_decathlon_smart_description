"""Convertit velo.json (format brut API Decathlon) vers le schéma de chaussettes.json.

Usage : python3 scripts/normalize_velo.py  ->  écrit velo-normalise.json
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
BASE = "https://www.decathlon.fr/"

src = json.loads((ROOT / "velo.json").read_text(encoding="utf-8"))
fonc = {f["functionalityTitle"]: f["functionalityValue"] for f in src["functionalities"]}


def find(prefix):
    """Texte d'une fonctionnalité dont le titre commence par prefix."""
    return next((v for k, v in fonc.items() if k.upper().startswith(prefix)), "")


def per_size(text, pattern, cast=str):
    """Extrait 'XS/S : 300 mm' -> {'XS': '300', 'S': '300'}."""
    out = {}
    for sizes, val in re.findall(pattern, text):
        for s in sizes.split("/"):
            out[s.strip()] = cast(val.replace(",", "."))
    return out


# --- Prix / modèles -------------------------------------------------------
prices = [o["price"] for m in src["models"] for s in m["skus"] for o in s["channelOffers"]]
prev = [o.get("previousPrice") for m in src["models"] for s in m["skus"] for o in s["channelOffers"]]

modeles = []
for m in src["models"]:
    c = m["colors"][0]
    modeles.append({
        "id": m["modelId"],
        "nom": m["webLabel"],
        "couleur": {"nom": c["colorLabel"], "hexa": c["colorHexa"]},
        "composition": m["composition"],
        "url": BASE + m["url"],
        "images": [i["url"] for i in m["medias"]["images"]["product"]],
        "livraison48h": any(v["id"] == "ud-0-48" for lt in m.get("leadTimes", []) for v in lt["values"]),
        "enLigne": m["availableOnline"],
        "skus": [{
            "id": s["skuCode"],
            "taille": s["size"],
            "prix": s["price"],
            "disponible": s["availability"],
            "poidsKg": s["weight"]["value"],
            "magasins": s.get("availableInStores", []),
        } for s in m["skus"]],
    })

# --- Bloc technique -------------------------------------------------------
tailles_txt = find("CHOISIR LA TAILLE")
taille_cm = {t: (int(a), int(b)) for t, a, b in re.findall(r"(XXL|XL|XS|S|M|L)\s*:\s*(\d+)\s*-\s*(\d+)\s*cm", tailles_txt)}
poids = per_size(find("POIDS DU VELO"), r"([A-Z/]+)\s*:\s*([\d,]+)\s*Kg", float)
manivelle = per_size(find("TRANSMISSION"), r"([A-Z/]+)\s*-\s*([\d,]+)\s*mm", float)
tige = per_size(find("POSITION"), r"([A-Z/]+)\s*:\s*(\d+)\s*mm", int)

geometrie = [{
    "taille": t,
    "tailleCyclisteCm": {"min": lo, "max": hi},
    "poidsKg": poids.get(t),
    "manivelleMm": manivelle.get(t),
    "tigeSelleMm": tige.get(t),
} for t, (lo, hi) in taille_cm.items()]

COMPOSANTS = {  # préfixe du titre -> groupe affiché
    "CADRE": "Cadre", "FOURCHE": "Fourche", "POSTE DE PILOTAGE": "Poste de pilotage",
    "TRANSMISSION": "Transmission", "FREINAGE": "Freinage", "ROUES": "Roues",
    "PNEUS": "Pneus", "POSITION": "Selle & tige",
}
composants = [{
    "groupe": groupe,
    "titre": next(k for k in fonc if k.upper().startswith(p)).capitalize(),
    "details": [l.strip() for l in find(p).split("\n") if l.strip()],
} for p, groupe in COMPOSANTS.items() if find(p)]

contenu_boite = [l.lstrip("- ").strip() for l in find("LES PETITES CHOSES").split("\n") if l.strip().startswith("-")]

out = {
    "id": src["supermodelId"],
    "profil": "technique",
    "nom": src["webLabel"],
    "marque": src["brandLabel"],
    "logoMarque": src["brandLogoUrl"],
    "nature": src["natureLabel"],
    "url": BASE + src["url"],
    "accroche": src["catchline"],
    "concuPour": src["designedFor"],
    "niveauxPratique": [v["structurationValueLabel"] for v in src["structurationValues"]
                        if v["structurationTypeLabel"] == "niveau de pratique"],
    "genres": [g["name"] for g in src["genderSuitabilities"]],
    "sports": [s["sportLabel"] for s in src["sports"]],
    "prix": {"min": min(prices), "max": max(prices), "devise": "EUR",
             "ancien": max(p for p in prev if p) if any(prev) else None},
    "avis": {"note": src["reviews"]["notation"], "nombre": src["reviews"]["count"]},
    "garantieAns": int(src["guarantee"].split("\n")[0]),
    "garantieDetail": src["guarantee"].split("\n", 1)[-1],
    "avantages": [{"titre": b["productBenefitLabel"], "texte": b["productBenefitValue"]}
                  for b in src["productBenefits"]],
    "fonctionnalites": [{"titre": k, "texte": v} for k, v in fonc.items()],
    "caracteristiques": [{"label": v["structurationTypeLabel"], "valeur": v["structurationValueLabel"]}
                         for v in src["structurationValues"]
                         if v["structurationValueLabel"].lower() != "non concerné"],
    "entretien": {"conseils": src["maintenanceAdv"], "stockage": src["storageAdv"]},
    "testsLabo": src["labTests"],
    "piecesDetacheesUrl": BASE + src["models"][0]["sparePartsUrl"],
    "noticeUrl": src["notice"],
    "restriction": src["usageRestriction"],
    "modeles": modeles,
    "impactCO2Kg": None,  # absent des données source
    "technique": {
        "poidsAnnonce": src["communicationWeight"],
        "chargeMaxKg": 110,
        "geometrie": geometrie,
        "composants": composants,
        "contenuBoite": contenu_boite,
        "atelier": {
            # magasins où le vélo est dispo, par taille -> base pour la "dispo atelier"
            "magasinsParTaille": {s["taille"]: s["magasins"] for s in modeles[0]["skus"]},
        },
    },
}

(ROOT / "velo-normalise.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
print("OK ->", ROOT / "velo-normalise.json")
