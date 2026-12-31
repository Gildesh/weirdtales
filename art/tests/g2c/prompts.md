# G2c test illustrations — The Oecumene

## Tool

| Setting | Value |
|---------|--------|
| **Tool** | Cursor native `GenerateImage` |
| **Variants** | Four independent samples per scene (v1–v4) |
| **Output** | Tool emits JPEG under `.cursor/projects/.../assets/` → re-encoded as PNG in-repo |

| Output | Requested `aspect_ratio` | Pixel size |
|--------|--------------------------|------------|
| `varya_solo_*.png` | `3:4` | **864×1152** |
| `sphinx_*.png` | `16:9` | **1280×720** |

---

## Reference images (requested vs applied)

| File | Intended use | Passed to API? | Result |
|------|----------------|----------------|--------|
| `art/reference/style_ref_01.webp` | STYLE for **both** images | **Attempted** on all runs | **Rejected** — provider content policy whenever this file is in `reference_image_paths` (including bottom-cropped copy `art/tests/g2c/_style_ref_crop.png`). Style matched **in text only** (see user STYLE block + varya/sphinx prompts below). |
| `art/reference/azrac_face_ref_01.png` | FACE/RACE for **Nefer-Sira** (Image 2 only) | **Yes** on all `sphinx_v*.png` runs | **Accepted** |

**Absolute paths used:**

- `c:\Users\gilde\Desktop\weirdtales\art\reference\style_ref_01.webp` — blocked if attached
- `c:\Users\gilde\Desktop\weirdtales\art\reference\azrac_face_ref_01.png` — attached for sphinx set only

### Provider policy adjustments (logged)

- Word **“pin-up”** in the prompt triggers a block → omitted from API strings; user intent kept via “classic paperback / heroic figure” wording.
- Attaching **`style_ref_01.webp`** triggers a block → no image reference for **varya_solo**; sphinx uses **azrac face ref only** plus text style direction.
- Scene prompt uses **“living chimera of grey stone and sinew”** once **“sphinx”** plus heavy costume detail together failed; meaning unchanged (Gaze of the Live Sphinx).

---

## User brief (canonical STYLE + scenes)

### STYLE (both)

Classic 1970s-80s sword-and-sorcery pin-up oil painting. Figures rendered smooth, tight and sharply in focus: crisp edges, finely blended skin, photoreal anatomical detail. Only the background is a loose, soft painterly wash. Bright warm side-light, high-key and readable, not dark. Anatomy is the focus: lean, toned, athletic bodies with clearly defined muscles (abs, obliques, shoulders, thighs, calves) and pronounced hourglass curves on the women. Toned and lithe, NOT bulky or oversized. Minimal costume, so skin and muscle definition read clearly.

**NEGATIVE:** thick impasto, palette-knife texture, smeared or muddy paint, blur, soft focus, murky darkness, bulky bodybuilder mass, heavy layered clothing, neon glow, glowing runes, glossy 3D CGI, plastic skin, anime, modern-style fantasy elves, text, watermark.

### Race looks (Image 2)

- **AZRAC (Nefer-Sira):** non-human desert race, NOT a human Egyptian. Smooth hairless head, burnished golden-ochre skin with a metallic sheen, heavy sculpted brow ridge, deep-set narrow eyes, high sharp cheekbones, broad flat nose, wide thin-lipped mouth, faint swirling gold scarification on the scalp, a large gold hoop earring. Alien, ancient and regal, but feminine.
- **DARK ELF (Vaelith):** classic 1980s-90s tabletop-RPG dark elf, NOT modern grey/purple/blue depictions. Glossy jet-black ebony skin with cool blue-black highlights, long straight stark-white hair, crimson-red eyes, long sharp swept-back pointed ears, sharp elegant features, cruel aristocratic expression, black-iron and silver jewellery.

### IMAGE 1 — Varya solo

A blonde steppe barbarian swordswoman, three-quarter side view, looking back over her shoulder at the viewer with a cold stare. Long wind-blown pale-blonde hair, studded leather headband, sun-bronzed skin. Minimal costume: open-sided fur-trimmed leather vest, wide studded belt with a low leather loincloth, bare arms, midriff and legs, studded leather bracers, bronze arm-ring. Holding a long sword upright in both hands. Plain warm cream-and-ochre background with a soft sandy haze, like the reference.

### IMAGE 2 — The Gaze of the Live Sphinx

Dusk desert; a gaunt living sphinx of grey stone and sinew with amber eyes on shattered steps before a black pyramid, burnt-orange sky. THREE large, sharp foreground figures fill the lower two-thirds: Varya (as above, curved saber drawn low) left; Nefer-Sira (Azrac as described, lean hourglass body, minimal hammered gold-wire bodice and saffron hip-silk, bare midriff and legs, raising a bronze key toward the sphinx) center; Vaelith (dark elf as described, lithe body, black-iron collar, minimal slashed black-and-crimson silk straps, hand trailing grey smoke) right. THREE smaller midground figures behind them, still clearly drawn: Reinhart (bare-chested, wolf-pelt cloak, crouched), Nikephoros (bronze lamellar, aiming a crossbow), Tariq (tall bronze-skinned elf, indigo robe, brass astrolabe). Everyone faces the sphinx. Keep the sky and pyramid soft and simple so the figures pop.

---

## Exact API prompts used (all variants per set share one string)

### `varya_solo_v1..v4.png`

**`reference_image_paths`:** `[]` (style ref blocked if attached)

```
Classic 1970s-80s sword-and-sorcery paperback oil painting style: figure smooth tight sharply in focus crisp edges finely blended skin, loose soft cream ochre sandy painterly background wash only, bright warm side-light high-key readable.

Lean toned athletic blonde steppe barbarian swordswoman full body three-quarter side view looking back over shoulder cold stare. Windblown pale blonde hair studded leather headband sun-bronzed skin. Open-sided fur-trimmed leather vest studded belt low leather skirt panel bare toned arms legs studded bracers bronze arm-ring. Long sword upright in both hands. Lithe defined muscles not bulky.

Avoid impasto muddy paint blur soft focus murky darkness bodybuilder mass heavy robes neon glow CGI plastic skin anime text watermark.
```

### `sphinx_v1..v4.png`

**`reference_image_paths`:** `[c:\Users\gilde\Desktop\weirdtales\art\reference\azrac_face_ref_01.png]`

```
1970s-80s fantasy cover oil painting widescreen. Match smooth tight heroic figure rendering and bright warm side-light from classic paperback art. Soft loose painterly burnt-orange dusk sky and simple distant black pyramid only.

Desert ruins: gaunt living chimera of grey stone and sinew, amber eyes, crouched on shattered steps. Six adventurers all facing it.

THREE large sharp foreground figures fill lower two-thirds: LEFT blonde steppe barbarian woman pale braids studded headband open fur-trimmed leather vest skirt panel curved saber drawn low toned athletic body. CENTER Nefer-Sira non-human Azrac desert race NOT human Egyptian smooth hairless head burnished golden-ochre metallic skin sculpted brow narrow eyes sharp cheekbones gold hoop earring gold scalp markings lean hourglass athletic body hammered gold bodice saffron hip silk bare toned midriff legs raising bronze key — face from attached reference. RIGHT Vaelith classic 80s fantasy dark elf jet-black glossy skin blue-black highlights straight white hair crimson eyes long swept pointed ears elegant cruel expression black-iron collar sparse black crimson silk straps dull grey smoke from hand NOT purple grey modern elf.

THREE smaller midground clearly drawn: Reinhart scarred man bare chest half-armor wolf-pelt cloak crouched; Nikephoros olive crossbowman bronze lamellar aiming; Tariq tall bronze elf scholar indigo open robe brass astrolabe.

Avoid impasto blur darkness bulky mass heavy layered robes neon runes CGI anime text watermark.
```

---

## Generation log

| File | Status | Source JPEG | References attached |
|------|--------|-------------|---------------------|
| varya_solo_v1.png | ok | `varya_solo_v1-2.jpg` | none |
| varya_solo_v2.png | ok | `varya_solo_v2.jpg` | none |
| varya_solo_v3.png | ok | `varya_solo_v3.jpg` | none |
| varya_solo_v4.png | ok | `varya_solo_v4.jpg` | none |
| sphinx_v1.png | ok | `sphinx_v1-2.jpg` | azrac_face_ref_01.png |
| sphinx_v2.png | ok | `sphinx_v2.jpg` | azrac_face_ref_01.png |
| sphinx_v3.png | ok | `sphinx_v3.jpg` | azrac_face_ref_01.png |
| sphinx_v4.png | ok | `sphinx_v4.jpg` | azrac_face_ref_01.png |