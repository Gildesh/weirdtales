# G2 test illustrations — The Oecumene

## Tool & settings

| Setting | Value |
|---------|--------|
| **Tool** | Cursor native `GenerateImage` (Cursor agent SDK) |
| **Requested aspect** | Landscape **3:2** |
| **Applied aspect_ratio** | **4:3** (closest supported enum: `1:1`, `4:3`, `3:4`, `16:9`, `9:16` — no `3:2`) |
| **Reference images** | None |
| **Variants** | Four generations per scene; same prompt text, independent samples (v1–v4) |
| **Output format** | Tool writes **JPEG** under `.cursor/projects/.../assets/`; copied and re-encoded as **PNG** in-repo |
| **Pixel size** | **1152×864** (4∶3) per file |

## Shared style (both images)

**Positive:** 1970s–80s sword-and-sorcery paperback-cover oil painting, sculptural lean-muscular anatomy, visible brushwork on canvas, warm bronze skin highlights, deep umber shadows, dramatic chiaroscuro, tactile leather, hammered bronze, silk, sweat and dust.

**Negative (included in prompt):** neon glow, glowing runes, glossy 3D/CGI, plastic skin, anime, spiked pauldrons, modern clothing, text, watermark.

## Cast (identical in both)

- **Varya:** blonde steppe barbarian woman, sun-bronzed, pale-blonde braids, wolf-fur leather halter, bronze torque, curved saber.
- **Nefer-Sira:** terracotta-orange-skinned desert princess, kohl-rimmed eyes, gold-wire bodice, saffron hip-silk, bronze khopesh.
- **Vaelith:** pale lavender-blue-skinned dark-elf sorceress, white hair, black-iron collar, slashed crimson-and-black silk straps.
- **Reinhart:** scarred lean man, dark mane, amber eyes, half-laced brigandine over bare chest, wolf-pelt cloak, bastard sword.
- **Tariq:** tall bronze-skinned elf scholar, open indigo robes, brass astrolabe, smoked-glass lenses.
- **Nikephoros:** olive-skinned Byzantine crossbowman, cropped beard, gilded bronze lamellar over sleeveless crimson tunic, steel windlass crossbow.

---

## IMAGE 1 — `s1_sphinx_v1..v4.png`

**Title:** The Gaze of the Live Sphinx (epic cover)

**Exact prompt (all four variants):**

```
1970s-80s sword-and-sorcery paperback cover oil painting on canvas, visible brushwork, sculptural lean-muscular anatomy, warm bronze skin highlights, deep umber shadows, dramatic chiaroscuro, tactile leather hammered bronze silk sweat and dust. Epic fantasy cover composition.

Dusk in a wind-scoured desert. A gaunt living sphinx of grey stone and sinew with burning amber eyes crouches on shattered steps before a tilted black pyramid under a violet-and-vermilion sky. Pyramid composition with staggered heights.

CAST (six heroes, keep consistent designs): Varya, blonde steppe barbarian woman sun-bronzed pale-blonde braids wolf-fur leather halter bronze torque curved saber, foreground-left on a fallen obelisk saber drawn low. Nefer-Sira terracotta-orange desert princess kohl eyes gold-wire bodice saffron hip-silk bronze khopesh, foreground-right stepping forward raising a bronze key toward the sphinx. Reinhart scarred lean man dark mane amber eyes half-laced brigandine bare chest wolf-pelt cloak bastard sword, crouched mid-left fangs bared. Vaelith pale lavender-blue dark-elf sorceress white hair black-iron collar slashed crimson-and-black silk straps, mid-right atop broken pillar hand trailing dull grey smoke not glowing magic. Nikephoros olive Byzantine crossbowman cropped beard gilded bronze lamellar crimson tunic, kneeling below Vaelith crossbow aimed at sphinx throat. Tariq tall bronze elf scholar open indigo robes brass astrolabe smoked-glass lenses, lower-center bracing astrolabe against wind. Four of six face the sphinx.

Palette: terracotta, dried-blood crimson, sandstone gold, indigo shadow.

Avoid: neon glow, glowing runes, glossy 3D CGI, plastic skin, anime, spiked pauldrons, modern clothing, text, titles, watermark.
```

**Outputs:** `s1_sphinx_v1.png`, `s1_sphinx_v2.png`, `s1_sphinx_v3.png`, `s1_sphinx_v4.png`

---

## IMAGE 2 — `s4_tyre_v1..v4.png`

**Title:** The Bargain in Tyre-in-Glass (group portrait, waist-up)

**Exact prompt (all four variants):**

```
1970s-80s sword-and-sorcery paperback cover oil painting on canvas, visible brushwork, sculptural lean-muscular anatomy, warm bronze skin highlights, deep umber shadows, dramatic chiaroscuro, tactile leather hammered bronze silk sweat and dust. Group portrait waist-up.

Night in a lamp-lit silk-draped vaulted hall. All six heroes around a scarred cedar table holding a vellum map silver coins a dagger a clay tablet and a smoking brass censer lit from below by oil lamps. Caravaggio-style tenebrism velvet blacks amber lamplight crimson silk. Veiled spies watching from dark arches in background.

CAST (six heroes, keep consistent designs): Varya blonde steppe barbarian wolf-fur leather halter bronze torque left side elbow on table grinning flipping a coin. Reinhart scarred lean man dark mane amber eyes half-laced brigandine bare chest wolf-pelt cloak in shadow behind Varya arms crossed eyes on a veiled spy. Tariq tall bronze elf scholar open indigo robes smoked-glass lenses center-back studying map through lenses brass astrolabe nearby. Nefer-Sira terracotta-orange desert princess gold-wire bodice saffron silk reclining on divan center-right tapping the map bronze khopesh at hip. Vaelith pale lavender-blue dark-elf sorceress white hair black-iron collar crimson-and-black silk straps perched on table corner with wine goblet smirking at Tariq. Nikephoros olive Byzantine crossbowman gilded bronze lamellar crimson tunic front-left three-quarter view to viewer checking windlass crossbow.

Avoid: neon glow, glowing runes, glossy 3D CGI, plastic skin, anime, spiked pauldrons, modern clothing, text, titles, watermark.
```

**Outputs:** `s4_tyre_v1.png`, `s4_tyre_v2.png`, `s4_tyre_v3.png`, `s4_tyre_v4.png`

---

## Attire policy

If generation refuses explicit attire wording, retry with cast described using **"revealing sword-and-sorcery battle harness"** in place of halter/bodice/straps — **not** modern clothing.

**G2 run:** Primary prompts above were **accepted on first attempt** (no softened retry).

## Generation log

| File | Status | Notes |
|------|--------|-------|
| s1_sphinx_v1.png | ok | Source: `assets/s1_sphinx_v1.jpg` |
| s1_sphinx_v2.png | ok | Source: `assets/s1_sphinx_v2.jpg` |
| s1_sphinx_v3.png | ok | Source: `assets/s1_sphinx_v3.jpg` |
| s1_sphinx_v4.png | ok | Source: `assets/s1_sphinx_v4.jpg` |
| s4_tyre_v1.png | ok | Source: `assets/s4_tyre_v1.jpg` |
| s4_tyre_v2.png | ok | Source: `assets/s4_tyre_v2.jpg` |
| s4_tyre_v3.png | ok | Source: `assets/s4_tyre_v3.jpg` |
| s4_tyre_v4.png | ok | Source: `assets/s4_tyre_v4.jpg` |

**Note:** An extra parallel sample `assets/s1_sphinx_v1-2.jpg` was produced during batch generation; not copied to g2 (v1–v4 set is complete).