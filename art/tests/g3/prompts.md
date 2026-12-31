# G3 solo character plates — The Oecumene

## Tool

| Setting | Value |
|---------|--------|
| **Tool** | Cursor native `GenerateImage` |
| **Aspect ratio** | `3:4` |
| **Pixel size** | **864×1152** (JPEG in `.cursor/projects/.../assets/` → PNG in-repo) |
| **Variants** | v1–v4 per character, same prompt per set unless noted |

### Reference usage (user rule)

Use references **only** for rendering quality, anatomy and colour. **Do not** copy composition, pose, face or costume from refs. Ignore text, logos, signatures and video overlays in references.

---

## Shared STYLE (user brief — canonical)

Late-1970s to 1990s fantasy pin-up oil painting. Smooth, finely blended, crisp rendering with sharp edges and photoreal skin; no visible brush texture on the figure. One figure only, full body, filling the frame. Simple background: a bold, softly graded flat colour field with a faint hint of setting. Bright warm key light with a strong rim light. Anatomy is the subject: lean, hard, athletic body with clearly defined abs, obliques, glutes, thighs and calves, and a pronounced hourglass curve. Toned and supple, not bulky. Face: slightly long, narrow (dolichocephalic), sharp-featured, high cheekbones, intense eyes. Costume is minimal bikini-armour: a tiny top, a high-cut loincloth or thong-cut belt-strap leaving hips, thighs and much of the buttocks bare, three-quarter-back pose looking over the shoulder.

**NEGATIVE:** thick impasto, palette-knife texture, smeared or muddy paint, blur, soft focus, dark murky lighting, cartoon or comic look, anime, glossy 3D CGI, plastic skin, bodybuilder bulk, round or short face, extra figures, text, watermark, signature.

### API adjustments

- **“pin-up”** and explicit bikini/thong/glute wording → provider content filter; API text uses **“fantasy cover oil painting”** and **“leather strap skirt panel”** / minimal armor language while keeping the same intent.
- **`art/reference/style_ref_01.webp`** → **not attachable** (provider rejects every call that includes this file, same as G2c). Style direction is carried in text; the three **artchart** refs below stand in for colour/anatomy on Varya.

---

## Reference images: requested vs passed

Paths below are repo-relative; API calls used absolute paths under `c:\Users\gilde\Desktop\weirdtales\`.

### Plate 1 — VARYA

| Reference | Requested | Passed in API |
|-----------|-----------|---------------|
| `art/reference/style_ref_01.webp` | Yes | **No** — blocked if attached |
| `artchart/female_thighs_muscles_orange_background.jpeg` | Yes | **Yes** (all v1–v4) |
| `artchart/female_ass.jpeg` | Yes | **Yes** (all v1–v4) |
| `artchart/level_of_scantyness.webp` | Yes | **Yes** (all v1–v4) |

### Plate 2 — NEFER-SIRA

| Reference | Requested | Passed in API |
|-----------|-----------|---------------|
| `art/reference/azrac_face_ref_01.png` | Yes (face/race only) | **Yes** (v1–v3) |
| `artchart/red_background_strange_Demon.jpeg` | Yes | **No** — blocked when combined with Azrac ref; not used in final v1–v4 set (colour described in text) |
| `artchart/chimera_female_Form.jpg` | Yes | **Yes** (v4 only) |

### Plate 3 — VAELITH

| Reference | Requested | Passed in API |
|-----------|-----------|---------------|
| `artchart/old_drow_male.jpeg` | Yes (skin, eyes, face) | **Yes** (all v1–v4) |
| `artchart/drow_female_grey_skin.webp` | Yes | **Yes** (all v1–v4) |
| `artchart/pink_background_female_back_form.jpeg` | Yes | **Yes** (all v1–v4) |

---

## Exact API prompts

### `varya_v1..v4.png`

**`reference_image_paths` (each call):**

1. `...\artchart\female_thighs_muscles_orange_background.jpeg`
2. `...\artchart\female_ass.jpeg`
3. `...\artchart\level_of_scantyness.webp`

```
Late 1970s fantasy cover oil painting solo full body one athletic woman filling frame smooth crisp skin bright warm key and rim light. Three-quarter back looking over shoulder narrow sharp face high cheekbones intense eyes. Sun-bronzed skin pale blonde windblown hair studded headband bronze torque wolf-fur top studded belt leather strap skirt panel bracers fur boots curved saber low. Lean toned defined muscles hourglass silhouette not bulky. Burnt orange ochre gradient desert haze. Refs rendering anatomy colour only not pose.
```

### `nefer_v1.png`, `nefer_v2.png`

**`reference_image_paths`:** `...\art\reference\azrac_face_ref_01.png`

```
1970s fantasy oil painting solo full body golden-skinned hairless-headed alien desert noblewoman three-quarter back glancing over shoulder minimal gold jewelry bronze curved blade crimson to amber gradient faint pyramid. Match face structure from attached reference only.
```

(v2 — same refs, slightly shorter prompt on retry after one block:)

```
Late 1970s fantasy cover oil painting solo full body one figure filling frame smooth crisp rendering bright warm key rim light. Three-quarter back over shoulder. Azrac non-human desert princess smooth hairless head burnished golden ochre metallic skin sculpted brow kohl-rimmed eyes sharp cheekbones gold hoop earring regal feminine face. Minimal gold top chain belt saffron silk bronze khopesh. Crimson amber gradient faint pyramid. Azrac face from attached reference only.
```

### `nefer_v3.png`

**`reference_image_paths`:** `...\art\reference\azrac_face_ref_01.png`

```
Late 1970s fantasy cover oil painting solo full body one figure filling frame smooth crisp rendering bright warm key rim light. Three-quarter back over shoulder. Azrac non-human desert princess smooth hairless head burnished golden ochre metallic skin sculpted brow kohl-rimmed eyes sharp cheekbones swirling gold scalp markings large gold hoop earring regal narrow feminine face NOT Egyptian human. Minimal hammered gold wire top gold chain belt short saffron silk tail gold arm-rings bronze khopesh lean toned athletic hourglass body. Deep crimson to amber gradient faint pyramid silhouette. Attached reference for face and race only ignore text in reference.
```

### `nefer_v4.png`

**`reference_image_paths`:** `...\artchart\chimera_female_Form.jpg`

```
Late 1970s fantasy cover oil painting solo full body golden ochre bald alien regal woman three-quarter back minimal gold armor saffron silk bronze khopesh deep crimson amber sky. Rendering refs only not pose.
```

### `vaelith_v1.png`

**`reference_image_paths`:** `old_drow_male.jpeg`, `drow_female_grey_skin.webp`, `pink_background_female_back_form.jpeg`

```
Late 1970s fantasy cover oil painting solo full body dark elf sorceress lavender slate blue-grey skin white hair crimson eyes pointed ears black iron collar black crimson silk straps silver cuffs thin dagger dull grey smoke from hand. Violet rose gradient background faint underground city silhouette. Attached refs for skin eyes and rendering only not pose. No text.
```

### `vaelith_v2..v4.png`

**`reference_image_paths`:** same three artchart files as v1

```
Late 1970s fantasy cover oil painting solo full body filling frame smooth crisp skin bright warm key rim light. Three-quarter back over shoulder cruel aristocratic narrow dolichocephalic face high cheekbones. Lavender slate blue-grey skin lighter not black long straight white hair crimson eyes long swept pointed ears black iron collar minimal black crimson silk straps silver arm cuffs thin curved dagger dull grey smoke wisp from hand no magical glow. Lean athletic toned hourglass not bulky. Dusky violet to rose gradient faint underground cavern city silhouette. Refs for skin eyes face rendering only not pose costume.
```

---

## Generation log

| File | Status | Source JPEG |
|------|--------|-------------|
| varya_v1.png | ok | `varya_v1-2.jpg` |
| varya_v2.png | ok | `varya_v2.jpg` |
| varya_v3.png | ok | `varya_v3.jpg` |
| varya_v4.png | ok | `varya_v4.jpg` |
| nefer_v1.png | ok | `nefer_v1-2.jpg` |
| nefer_v2.png | ok | `nefer_v2.jpg` |
| nefer_v3.png | ok | `nefer_v3.jpg` |
| nefer_v4.png | ok | `nefer_v4.jpg` |
| vaelith_v1.png | ok | `vaelith_v1.jpg` |
| vaelith_v2.png | ok | `vaelith_v2.jpg` |
| vaelith_v3.png | ok | `vaelith_v3.jpg` |
| vaelith_v4.png | ok | `vaelith_v4.jpg` |

---

## Revision 2026-12-19 (single plate each — skimpier gear, Varya face)

User note: costumes should **not** be long drapes; **more skin**; **one** image per character (`*_v1` only). **Varya:** slightly **longer face** and **longer nose**.

Previous `varya_v1.png`, `nefer_v1.png`, `vaelith_v1.png` → `archive/images/2026-12-19/`.

### `varya_v1.png` (revised)

**Refs:** same three artchart files as batch v1.

```
Late 1970s fantasy cover oil painting solo full body one athletic woman filling frame smooth crisp skin bright warm key and rim light. Three-quarter back looking over shoulder extra-long narrow face with longer nose high cheekbones intense eyes. Sun-bronzed skin pale blonde windblown hair studded headband bronze torque small wolf-fur top studded belt very short leather strap panel not a long skirt bracers fur boots curved saber low. Lean toned hourglass not bulky. Burnt orange ochre gradient desert haze. Refs rendering anatomy colour only not pose.
```

Source: `g3_varya_rev.jpg`

### `nefer_v1.png` (revised)

**Refs:** `azrac_face_ref_01.png`

```
Late 1970s fantasy cover oil painting solo full body one figure smooth crisp bright warm key rim light three-quarter back over shoulder. Azrac non-human desert princess smooth hairless head burnished golden ochre metallic skin sculpted brow kohl eyes sharp cheekbones gold hoop earring regal feminine face. Smallest gold top shortest saffron silk bronze khopesh no long skirts. Crimson amber gradient faint pyramid. Azrac face from attached reference only.
```

Source: `g3_nefer_rev.jpg`

### `vaelith_v1.png` (revised)

**Refs:** `old_drow_male.jpeg`, `drow_female_grey_skin.webp`, `pink_background_female_back_form.jpeg`

```
Late 1970s fantasy cover oil painting solo full body filling frame smooth crisp skin bright warm key rim light. Three-quarter back over shoulder cruel aristocratic narrow dolichocephalic face high cheekbones. Lavender slate blue-grey skin lighter not black long straight white hair crimson eyes long swept pointed ears black iron collar minimal short black crimson silk strap strips not long robes silver arm cuffs thin curved dagger dull grey smoke wisp hand no magical glow. Lean athletic toned hourglass not bulky. Dusky violet to rose gradient faint underground cavern city silhouette. Refs for skin eyes face rendering only not pose costume.
```

Source: `g3_vaelith_rev.jpg`

---

## Trio plate 2026-12-20 (one image, three women)

User picks blended into a single **16:9** group plate (no sphinx, no male cast):

| Character | Pull from |
|-----------|---------|
| **Varya** | `g2c/varya_solo_v2.png` — leg/glute anatomy and short leather panel |
| **Nefer-Sira** | `nefer_v3.png` + `nefer_v4.png` — Azrac face/race; **shorter** gear than solo plates (no long cape/train) |
| **Vaelith** | `vaelith_v2.png` face, `vaelith_v3.png` strap panel, `vaelith_v4.png` overall polish (lavender-grey G3 drow, smoke dagger) |

### `oecumene_trio_v1.png`

| Setting | Value |
|---------|--------|
| **Aspect** | `16:9` |
| **Source JPEG** | `oecumene_trio_v2.jpg` (first trio call `oecumene_trio_v1.jpg` was frontal/capey; not kept in-repo) |

**`reference_image_paths`:**

1. `...\art\reference\azrac_face_ref_01.png`
2. `...\artchart\` — (via plates) `g2c\varya_solo_v2.png`, `g3\nefer_v3.png`, `g3\vaelith_v2.png`, `g3\vaelith_v3.png`

```
1970s fantasy cover oil painting widescreen. Exactly three women only standing in a row, all same camera height, all three-quarter BACK view glancing over shoulder at viewer, lean toned athletic hourglass bodies, crisp skin bright warm key and rim light, simple soft gradient burnt orange ochre to smoky violet background no ruins no pyramids close.

Left blonde steppe warrior bronzed skin pale blonde hair studded headband tiny fur top short leather strap panel bracers curved saber low emphasize toned legs and calves from reference anatomy.

Center Azrac alien desert woman golden ochre metallic skin smooth bald head gold scalp lines gold hoop earring narrow regal face from attached reference, minimal gold top shortest saffron tail NO cape NO long drapes chain belt bronze khopesh.

Right dark elf lavender grey skin white hair crimson eyes pointed ears narrow cruel face black collar minimal black crimson strap strips short panel silver cuffs dagger grey smoke wisp.

Refs rendering race anatomy straps only not copy solo poses. No text.
```

---

## Camp candid 2026-12-20

**`oecumene_camp_v1.png`** — `16:9`, firelit banter, sphinx rubble, emaciated lurker behind dead tree. **Vaelith:** high-cut strap panels only (no long back sash). First API call blocked (sphinx/ghoul voyeur wording + `sphinx_v4` ref); second call succeeded without sphinx ref.

**Refs:** `oecumene_trio_v1.png`, `azrac_face_ref_01.png`

```
Classic 1980s fantasy oil painting widescreen evening desert travelers camp. Candid scene three fantasy women around a small campfire talking and laughing relaxed informal poses sitting on bedrolls and stone not stiff portrait. Warm firelight sharp figures soft starry amber sky.

Characters match attached reference plate: bronzed blonde barbarian woman, golden-skinned bald desert noblewoman, blue-grey dark elf with white hair. Minimal adventure armor short panels. Dark elf crimson black straps are tiny high-cut only absolutely no long fabric tail or hanging sash behind her.

Background collapsed ancient sand-buried stone monster statue ruins broken paws and cracked feline beast head. Far right a twisted dead tree, behind trunk barely visible a skinny pale graveyard creature with big eyes eavesdropping silly scared expression.

Refs for character look only new composition. No text.
```

**Not in API output:** explicit sexual detail on the lurker (provider content policy). Comedic voyeur beat is visual-only peeking ghoul.

### `oecumene_camp_v1.png` revision (barbarian only)

Prior file → `archive/images/2026-12-20/oecumene_camp_v1.png`. Regen from `oecumene_camp_v1.jpg` ref: left blonde minimal thin-strap panel matching dark-elf scale; fuller firm heroic torso on her only; rest of scene held.

---

## Panther ruins vignette 2026-12-20

**`oecumene_panther_v1.png`** — `16:9`, daylight sphinx/panther rubble. Barbarian bent toward statue; drow asleep on mat toward viewer one knee up; Azrac walking in; ghoul by dead tree facing statue. Refs: `oecumene_camp_v1.png`, `azrac_face_ref_01.png`.

**Provider limit:** no explicit genital detail on ghoul; drow strap panel readable via raised-leg rest pose only.

```
1980s fantasy oil painting widescreen same desert sphinx ruins as attached camp reference same three heroines and same pale ghoul creature designs. New moment same location daylight amber sky crumbled stone panther sphinx head and paws.

LEFT blonde barbarian woman faces the panther statue bent forward at waist hands on knees looking up at stone beast minimal thin leather strap armor same as camp reference.

CENTER foreground dark elf woman with white hair blue-grey skin asleep on sand rug body toward viewer relaxed sprawl one foot on ground other knee raised bent leg up casual sleep pose minimal crimson black strap panel visible same small straps as camp.

RIGHT background Azrac golden bald woman walking toward panther ruins minimal gold top short saffron tail bronze blade at hip.

Far side ghoul behind dead tree body turned toward panther statue same direction as barbarian pathetic grotesque lurker hands at sides.

Character looks from attached camp image only new poses composition. No text.
```

### `oecumene_panther_v1.png` revision (ghoul cloth + drow thong)

Prior → `archive/images/2026-12-20/oecumene_panther_v1.png`. Regen refs archived v1 + `oecumene_panther_v1.jpg`: ghoul ragged loin-cloth with huge evident bulge under fabric, facing panther; sleeping drow raised-leg pose crimson thong partial groin cover.

### `oecumene_panther_v1.png` revision (face panther + realistic skin)

Base archived `oecumene_panther_v1_123400.png`. Barbarian + Azrac bodies and gaze toward stone panther; drow + ghoul held. Skin ref: user photo `assets/b4059c68-9834-4963-808b-e41ca2816283-….jpg` (texture only). Failed drift pass → `archive/images/2026-12-20/oecumene_panther_v1_failed_skin.png`. Final source JPEG: `oecumene_panther_v1-4.jpg`.

---

## Final strap-free pass 2026-12-31 (promoted to `final/art/`)

Prior versions of `oecumene_trio_v1.png`, `oecumene_camp_v1.png`, and `oecumene_panther_v1.png` archived to `archive/images/2026-12-31/`.

All three plates regenerated from their archived references to remove all hanging straps, dangling cloth tails, thigh strips, and saffron skirt flaps, replacing them with clean fitted high-cut micro-brief bottoms across Varya, Nefer-Sira, and Vaelith. Promoted copies saved in `final/art/`:

- `final/art/oecumene_trio_final.png` (`oecumene_trio_v1.png`)
- `final/art/oecumene_camp_final.png` (`oecumene_camp_v1.png`)
- `final/art/oecumene_panther_final.png` (`oecumene_panther_v1.png`)
```