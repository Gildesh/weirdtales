"""Build docs/data/gallery.json and WebP assets for all art created here + references."""
import json
import os
import re
import shutil
from PIL import Image


def convert_to_webp(src: str, dst: str, max_dim: int = 1400, quality: int = 86):
    im = Image.open(src)
    if im.mode not in ("RGB", "RGBA"):
        im = im.convert("RGB")
    elif im.mode == "RGBA":
        bg = Image.new("RGB", im.size, (14, 11, 9))
        bg.paste(im, mask=im.split()[3])
        im = bg
    w, h = im.size
    if max(w, h) > max_dim:
        im.thumbnail((max_dim, max_dim), Image.Resampling.LANCZOS)
    im.save(dst, "WEBP", quality=quality, method=5)
    return im.size


def clean_title(fn: str) -> str:
    stem = os.path.splitext(fn)[0]
    return re.sub(r"[_\-]+", " ", stem).strip().title()


def categorize_ref(fn: str) -> str:
    s = fn.lower()
    if any(k in s for k in ["female", "ass", "thigh", "scanty", "chimera", "scooby", "dragon_female"]):
        return "Female Form & Attire"
    if any(k in s for k in ["drow", "alfar", "outer_evils"]):
        return "Drow & Dark Alfar"
    if any(k in s for k in ["demon", "goblin", "troglodyte", "harpy", "male_expression", "mist_fog_male"]):
        return "Monsters & Male Form"
    return "Atmosphere, Lighting & Environments"


def main():
    repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    gen_out = os.path.join(repo, "docs", "assets", "generated")
    ref_out = os.path.join(repo, "docs", "assets", "refs")
    os.makedirs(gen_out, exist_ok=True)
    os.makedirs(ref_out, exist_ok=True)
    os.makedirs(os.path.join(repo, "docs", "data"), exist_ok=True)

    # Archive unused docs/assets/maps/*.webp instead of deleting (per archive-images rule)
    maps_dir = os.path.join(repo, "docs", "assets", "maps")
    if os.path.exists(maps_dir):
        arch_maps = os.path.join(repo, "archive", "images", "2026-12-31", "web_maps")
        os.makedirs(arch_maps, exist_ok=True)
        for fn in os.listdir(maps_dir):
            shutil.move(os.path.join(maps_dir, fn), os.path.join(arch_maps, fn))
        os.rmdir(maps_dir)

    g3_exclude = {"oecumene_trio_v1.png", "oecumene_camp_v1.png", "oecumene_panther_v1.png"}
    batches = [
        ("g3_solos", "G3 Solo Character Plates", "art/tests/g3", g3_exclude),
        ("g2c", "G2c Tests (Varya Solo & Sphinx)", "art/tests/g2c", {"_style_ref_crop.png"}),
        ("g2", "G2 Early Tests (Sphinx & Tyre-in-Glass)", "art/tests/g2", set()),
    ]

    generated = []
    for bid, blabel, rel_dir, exclude in batches:
        full_dir = os.path.join(repo, *rel_dir.split("/"))
        items = []
        for fn in sorted(os.listdir(full_dir)):
            if not fn.lower().endswith((".png", ".jpg", ".jpeg", ".webp")):
                continue
            if fn in exclude:
                continue
            src = os.path.join(full_dir, fn)
            out_name = f"{bid}__{os.path.splitext(fn)[0]}.webp"
            dst = os.path.join(gen_out, out_name)
            w, h = convert_to_webp(src, dst)
            is_latest = bid == "g3_solos" and fn.endswith("_v1.png")
            items.append({
                "title": clean_title(fn),
                "file": f"{rel_dir}/{fn}",
                "img": f"assets/generated/{out_name}",
                "w": w,
                "h": h,
                "tag": "Latest Revised" if is_latest else ("Earlier Variant" if bid == "g3_solos" else bid.upper()),
            })
        generated.append({"id": bid, "label": blabel, "items": items})
        print(f"Batch {bid}: {len(items)} images")

    core_refs = []
    ref_dir = os.path.join(repo, "art", "reference")
    for fn in sorted(os.listdir(ref_dir)):
        if not fn.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".avif")):
            continue
        src = os.path.join(ref_dir, fn)
        out_name = f"core__{os.path.splitext(fn)[0]}.webp"
        dst = os.path.join(ref_out, out_name)
        w, h = convert_to_webp(src, dst)
        core_refs.append({
            "title": clean_title(fn),
            "file": f"art/reference/{fn}",
            "img": f"assets/refs/{out_name}",
            "w": w,
            "h": h,
            "cat": "Core Ref",
        })

    artchart_refs = []
    failed = []
    chart_dir = os.path.join(repo, "artchart")
    for fn in sorted(os.listdir(chart_dir)):
        if not fn.lower().endswith((".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif")):
            continue
        src = os.path.join(chart_dir, fn)
        safe_stem = re.sub(r"[^a-zA-Z0-9_\-]+", "_", os.path.splitext(fn)[0])
        out_name = f"chart__{safe_stem}_{len(artchart_refs)}.webp"
        dst = os.path.join(ref_out, out_name)
        try:
            w, h = convert_to_webp(src, dst)
            artchart_refs.append({
                "title": clean_title(fn),
                "file": f"artchart/{fn}",
                "img": f"assets/refs/{out_name}",
                "w": w,
                "h": h,
                "cat": categorize_ref(fn),
            })
        except Exception as e:
            # Copy raw AVIF or unsupported format directly if Pillow cannot decode it
            raw_name = f"chart__{safe_stem}_{len(artchart_refs)}{os.path.splitext(fn)[1].lower()}"
            shutil.copy2(src, os.path.join(ref_out, raw_name))
            artchart_refs.append({
                "title": clean_title(fn),
                "file": f"artchart/{fn}",
                "img": f"assets/refs/{raw_name}",
                "w": 0,
                "h": 0,
                "cat": categorize_ref(fn),
            })
            failed.append((fn, f"copied raw ({e})"))

    print(f"Core refs: {len(core_refs)}, Artchart refs: {len(artchart_refs)}, Fallback raw: {failed}")
    out_json = os.path.join(repo, "docs", "data", "gallery.json")
    with open(out_json, "w", encoding="utf-8") as f:
        json.dump({"generated": generated, "coreRefs": core_refs, "artchart": artchart_refs}, f, ensure_ascii=False)
    print(f"Wrote {out_json}")


if __name__ == "__main__":
    main()
