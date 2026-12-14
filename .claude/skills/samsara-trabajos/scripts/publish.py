#!/usr/bin/env python3
"""Pipeline de fotos de tatuajes para Samsara Tattoo.

Subcomandos:
  check   <spec.json>   Simula: valida nombres y detecta duplicados. No escribe nada.
  publish <spec.json>   Procesa fotos, las agrega a la galería y crea la landing del trabajo.
  rename  <viejo> <nuevo-nombre-sin-ext>
                        Renombra una foto existente (git mv) y actualiza todas las referencias.

Ejecutar desde cualquier carpeta; usa la raíz del repo automáticamente.
Requiere: Pillow (python3 -m pip install pillow).
"""
import argparse, hashlib, json, re, subprocess, sys, unicodedata
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[4]
IMG_DIR = ROOT / "public" / "images"
DEST_DIR = IMG_DIR / "trabajos"
TRABAJOS_JSON = ROOT / "src" / "data" / "trabajos.json"
GALLERY_TS = ROOT / "src" / "lib" / "gallery-images-v2.ts"
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
MAX_SIDE = 1600
DUP_DISTANCE = 6          # distancia Hamming (de 64 bits) para considerar duplicada
BRAND = "samsara-tattoo"
MAX_WORDS = 12


def slugify(text: str) -> str:
    t = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode()
    t = re.sub(r"[^a-zA-Z0-9]+", "-", t.lower()).strip("-")
    return re.sub(r"-{2,}", "-", t)


def make_name(keywords: str) -> str:
    words = [w for w in slugify(keywords).split("-") if w]
    if BRAND not in "-".join(words):
        words = words[: MAX_WORDS - 2] + BRAND.split("-")
    return "-".join(words[:MAX_WORDS])


def dhash(img: Image.Image) -> int:
    g = ImageOps.exif_transpose(img).convert("L").resize((9, 8), Image.LANCZOS)
    px = list(g.get_flattened_data() if hasattr(g, 'get_flattened_data') else g.getdata())
    bits = 0
    for r in range(8):
        for c in range(8):
            bits = (bits << 1) | (px[r * 9 + c] > px[r * 9 + c + 1])
    return bits


def ham(a: int, b: int) -> int:
    return bin(a ^ b).count("1")


def library():
    """(ruta, hash) de todas las imágenes ya publicadas."""
    out = []
    for p in sorted(IMG_DIR.rglob("*")):
        if p.suffix.lower() in EXTS:
            try:
                with Image.open(p) as im:
                    im.draft("RGB", (256, 256))
                    out.append((p, dhash(im)))
            except Exception as e:  # noqa
                print(f"  ! no pude leer {p}: {e}", file=sys.stderr)
    return out


def load_spec(path):
    spec = json.loads(Path(path).read_text(encoding="utf-8"))
    if not spec.get("images"):
        sys.exit("El spec no tiene 'images'.")
    return spec


def plan(spec):
    """Devuelve lista de (entrada, nombre, hash) válidas y lista de duplicadas."""
    lib = library()
    seen, ok, dups, used = [], [], [], set()
    for ent in spec["images"]:
        if ent.get("existing"):          # foto ya publicada: se reutiliza, no se copia ni se re-agrega a la galería
            if not (ROOT / "public" / ent["existing"].lstrip("/")).exists():
                sys.exit(f"No existe {ent['existing']}")
            ok.append((ent, None))
            continue
        f = Path(ent["file"])
        if not f.exists():
            sys.exit(f"No existe: {f}")
        with Image.open(f) as im:
            h = dhash(im)
        hit = next(((p, ham(h, lh)) for p, lh in lib if ham(h, lh) <= DUP_DISTANCE), None)
        if hit:
            dups.append((f, f"ya existe en el sitio: {hit[0].relative_to(ROOT)} (dist {hit[1]})"))
            continue
        hit = next(((o, ham(h, oh)) for o, oh in seen if ham(h, oh) <= DUP_DISTANCE), None)
        if hit:
            dups.append((f, f"duplicada dentro del lote: {hit[0].name} (dist {hit[1]})"))
            continue
        name = make_name(ent["keywords"])
        base, n = name, 2
        while (DEST_DIR / f"{name}.webp").exists() or name in used:
            name = f"{base}-{n}"; n += 1
        used.add(name)
        seen.append((f, h))
        ok.append((ent, name))
    return ok, dups


def process(f: Path, name: str):
    DEST_DIR.mkdir(parents=True, exist_ok=True)
    with Image.open(f) as im:
        im = ImageOps.exif_transpose(im)          # respeta la rotación
        im.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
        im = im.convert("RGB")                    # sin EXIF/GPS: no se copian metadatos
        out = DEST_DIR / f"{name}.webp"
        im.save(out, "WEBP", quality=80, method=6)
        return out, im.size


def cmd_check(a):
    spec = load_spec(a.spec)
    ok, dups = plan(spec)
    for ent, name in ok:
        print(f"OK   {name}.webp" if name else f"REUSA {ent['existing']}")
    for f, why in dups:
        print(f"DUP  {f.name}: {why}")
    print(f"\n{len(ok)} nuevas, {len(dups)} duplicadas")


def cmd_publish(a):
    spec = load_spec(a.spec)
    ok, dups = plan(spec)
    for f, why in dups:
        print(f"DUP omitida {f.name}: {why}")
    if not any(n for _, n in ok) and not spec.get("slug"):
        sys.exit("Nada nuevo que publicar.")
    imgs, gal_lines = [], []
    for ent, name in ok:
        if name is None:
            with Image.open(ROOT / "public" / ent["existing"].lstrip("/")) as im:
                w, h = ImageOps.exif_transpose(im).size
            imgs.append({"src": ent["existing"], "alt": ent["alt"], "width": w, "height": h})
            print(f"REUSA {ent['existing']} ({w}x{h})")
            continue
        out, (w, h) = process(Path(ent["file"]), name)
        src = f"/images/trabajos/{name}.webp"
        alt = ent["alt"]
        imgs.append({"src": src, "alt": alt, "width": w, "height": h})
        com = f', comuna: {json.dumps(ent["comuna"])}' if ent.get("comuna") else ""
        if ent.get("gallery") is False:   # foto de proceso/antes: solo en la landing
            continue
        gal_lines.append(f'  {{ src: {json.dumps(src)}, alt: {json.dumps(alt, ensure_ascii=False)}, category: "tatuaje"{com} }},')
        print(f"OK   {src} ({w}x{h}, {out.stat().st_size // 1024} KB)")
    # galería: las nuevas van primero (el index muestra las 12 más recientes)
    ts = GALLERY_TS.read_text(encoding="utf-8")
    if not gal_lines:
        ts = None
    marker = "export const GALLERY_IMAGES_V2: GalleryImage[] = [\n"
    if ts is not None and marker not in ts:
        sys.exit("No encontré el array en gallery-images-v2.ts")
    if ts is not None: GALLERY_TS.write_text(ts.replace(marker, marker + "\n".join(gal_lines) + "\n", 1), encoding="utf-8")
    # trabajo (landing)
    if spec.get("slug"):
        data = json.loads(TRABAJOS_JSON.read_text(encoding="utf-8"))
        if any(t["slug"] == spec["slug"] for t in data):
            sys.exit(f"El slug '{spec['slug']}' ya existe en trabajos.json")
        t = {k: v for k, v in spec.items() if k != "images"}
        t["images"] = imgs
        data.insert(0, t)
        TRABAJOS_JSON.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        print(f"Landing creada: /trabajos/{spec['slug']}")
    print(f"Galería: +{len(gal_lines)} fotos")


def cmd_rename(a):
    old = ROOT / a.old if not Path(a.old).is_absolute() else Path(a.old)
    if not old.exists():
        sys.exit(f"No existe {old}")
    new = old.with_name(make_name(a.new) + old.suffix.lower())
    subprocess.check_call(["git", "mv", str(old), str(new)], cwd=ROOT)
    old_web, new_web = "/" + str(old.relative_to(ROOT / "public")), "/" + str(new.relative_to(ROOT / "public"))
    n = 0
    for p in list((ROOT / "src").rglob("*")) + list(ROOT.glob("*.html")) + list((ROOT / "comunas").glob("*.html")):
        if p.is_file() and p.suffix in {".ts", ".tsx", ".json", ".html"}:
            s = p.read_text(encoding="utf-8", errors="ignore")
            if old.name in s:
                p.write_text(s.replace(old.name, new.name), encoding="utf-8"); n += 1
    print(f"{old_web} -> {new_web} ({n} archivos actualizados)")


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawTextHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    for n, fn in (("check", cmd_check), ("publish", cmd_publish)):
        s = sub.add_parser(n); s.add_argument("spec"); s.set_defaults(fn=fn)
    s = sub.add_parser("rename"); s.add_argument("old"); s.add_argument("new"); s.set_defaults(fn=cmd_rename)
    a = ap.parse_args(); a.fn(a)
