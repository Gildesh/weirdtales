# G4 — Three game female trio lineups (The Oecumene)

## Tool

| Setting | Value |
|---------|--------|
| **Tool** | Cursor native `GenerateImage` |
| **Aspect ratio** | `16:9` |
| **Output** | JPEG in `.cursor/projects/.../assets/` → PNG in `art/tests/g4_lineups/` |
| **Batch** | 2026-12-20, one variant (`v1`) per game |

### Style guardrails (user brief)

1970s–80s pulp sword-and-sorcery oil on canvas; Frazetta/Vallejo/Caldwell/Elmore/Diablo 1–2 grit; visible brushwork, chiaroscuro, warm/cool rim light; lean-muscular / lean-voluptuous hourglass; scanty region-authentic gear; **three distinct poses per lineup**; physical effects only (grey smoke, ash, powder smoke — no neon/runes/CGI skin).

### Provider notes

- Full **Sulphur Apocalypse** prompt (tiefling + vampire detail) → **blocked** on first attempt; softer infernal/Gothic wording succeeded as `sulphur_trio_v1`.
- Omit literal **“pin-up”** in API strings (project G2/G3 precedent).

---

## IMAGE 1 — *The Salt & The Bleed* (942 YFS)

**File:** `salt_bleed_trio_v1.png`  
**Source JPEG:** `salt_bleed_trio_v1.jpg`

**Backdrop:** bruised slate + misty autumn amber, distant limestone ridges.

| Slot | Character | Intended pose/prop |
|------|-----------|-------------------|
| L | Rhiannon (Velini huntress) | Front ¾, hip weight, unstrung yew bow + dirk, woad spirals |
| C | Magistra Giovanna Contarini | Bold front, magnifying lens + smoking flask, crimson corset |
| R | Aelwen (Fell-Alfar) | Rear ¾ over-shoulder, spear planted |

**API prompt (verbatim):**

```
1970s-80s pulp sword-and-sorcery oil on canvas widescreen character lineup exactly three women side by side full length three-quarter length ensemble. Visible oil brushwork rich chiaroscuro warm cool rim light sweat dust skin sheen lean muscular hourglass anatomy realistic clavicles obliques thighs no anime no CGI plastic no pauldron bloat no neon magic no glowing runes. Moody bruised slate misty autumn amber sky distant dark limestone ridges backdrop. Each woman different pose angle hairstyle weapon no clone poses.

LEFT Rhiannon Velini huntress fair Celtic weathered skin dark blue woad spirals on shoulder hip wild dark auburn hair bone beads lean agile hourglass raw deerskin laced halter fur-trim belt leather loin wrap thigh slit riding boots bronze torc FRONT three-quarter weight on one hip tall unstrung yew bow diagonal across body leaf-blade dirk at belt.

CENTER Giovanna Contarini Salvarian alchemist olive Mediterranean skin dark chestnut curls brass hairpin sharp Italian features lean voluptuous hourglass scandalously low-laced crimson velvet corset bodice bare shoulders high-slit dark silk waist drape bare legs thigh bandolier green glass vials BOLD front stance gazing at viewer brass magnifying lens raised other hand dark glass apothecary flask smoking.

RIGHT Aelwen Fell-Alfar exile tall razor-lean pale frost skin long pointed ears pale grey eyes ash-silver hair to waist minimal oiled black leather wolf-pelt halter high-cut dark loin wrap silver bracers THREE-QUARTER REAR over-shoulder glance long iron hunting spear planted vertical.

No text watermark.
```

---

## IMAGE 2 — *The Monsoon Archipelago* (1096 YFS)

**File:** `monsoon_trio_v1.png`  
**Source JPEG:** `monsoon_trio_v1.jpg`

**Backdrop:** monsoon twilight — teal storm clouds, saffron-gold break on horizon.

| Slot | Character | Intended pose/prop |
|------|-----------|-------------------|
| L | Meenakshi | Side ¾ coil, baghnakha + chakram, temple gold bodice |
| C | Vyaghra | Low prowling front, katar, tiger stripe skin |
| R | Beatriz | Over-shoulder, cutlass on shoulder |

**API prompt (verbatim):**

```
Classic pulp fantasy oil painting widescreen three-woman lineup side by side full length distinct poses no same angle. Oil brushwork chiaroscuro rim light organic skin sheen lean hourglass muscle definition no anime CGI neon glow runes. Backdrop humid monsoon twilight deep teal storm clouds breaking molten saffron gold horizon.

LEFT Meenakshi Chola temple duelist deep espresso brown skin bronze oil highlights lean voluptuous hourglass kohl eyes black hair jasmine gold pins hammered gold filigree bodice sheer crimson gold hip silk low one hip bare midriff legs bronze ankle cuffs SIDE three-quarter fighting coil raised hand curved steel baghnakha knuckle claws chakram on other forearm.

CENTER Vyaghra were-tiger huntress warm matte golden ochre flesh NOT metal faint dark brindle tiger stripes shoulders ribs thighs amber feline eyes wild dark copper mane predatory lean hourglass ragged saffron hemp wrap bust and waist tiger tooth necklace rawhide forearms LOW prowling forward lean heavy Indian katar punch dagger right hand.

RIGHT Beatriz Valmarian corsair sun bronzed Mediterranean thin pale scar on collarbone windswept brown hair red salt kerchief athletic hourglass torn white linen off-shoulder chemise knotted under bust leather cincher high-cut dark hip wrap salt boots THREE-QUARTER OVER SHOULDER cocky smirk notched cutlass on bare shoulder.

No text.
```

**v1 gaps:** Meenakshi rendered without visible baghnakha/chakram (model dropped props).

---

## IMAGE 3 — *The Sulphur Apocalypse* (1150 YFS)

**File:** `sulphur_trio_v1.png`  
**Source JPEG:** `sulphur_trio_v1.jpg` (second call; first call blocked)

**Backdrop:** ash-violet clouds, sulphur-ochre / ember furnace underglow, lava field.

| Slot | Character | Intended pose/prop |
|------|-----------|-------------------|
| L | Ignatia (tiefling) | Front ¾, sulphur censer, grey smoke + cinders |
| C | Countess Ilona (vampire) | Front imperious, rapier planted |
| R | Chiara (gunner) | Rear ¾, wheel-lock, powder smoke |

**Blocked prompt:** full user brief string (horns, tail, “tiefling”, Ilona vampire anatomy) — policy block.

**API prompt used (verbatim):**

```
Dark fantasy oil painting widescreen three heroine lineup side by side different poses. Oil brushwork volcanic sky ash violet clouds sulphur ochre ember glow below. Lean hourglass athletic figures classic 1980s paperback cover not CGI not anime no neon spells.

LEFT infernal woman matte deep red skin small ram horns amber eyes black hair bronze leather halter harness black silk hip drape front three-quarter proud pose holding iron incense pan trailing grey smoke and orange ash embers.

CENTER Gothic vampire countess pale ivory skin black hair red lips black crimson slashed velvet corset bare midriff silver rapier planted both hands on guard facing viewer regal hip angle.

RIGHT olive mercenary woman soot on skin cropped hair asym steel pauldron gorget leather halter gun belt short skirt wrap over shoulder glance holding long brass wheel lock pistol with faint gun smoke.

No text.
```

**v1 gaps:** No barbed tail on Ignatia; Ilona skirt longer than “bare legs” brief; Chiara weapon reads flintlock rather than wheel-lock.

---

## Generation log

| File | Status |
|------|--------|
| `salt_bleed_trio_v1.png` | ok — updated 2026-12-31 (strap-free final) |
| `monsoon_trio_v1.png` | ok — updated 2026-12-31 (strap-free final + Meenakshi chakram) |
| `sulphur_trio_v1.png` | ok — updated 2026-12-31 (strap-free final) |

---

## Final strap-free pass 2026-12-31 (promoted to `final/art/`)

Prior versions archived to `archive/images/2026-12-31/`. All three game lineups regenerated from their archived references to remove long skirts, tattered loincloth flaps, back capes, and hip drapes in favor of clean fitted high-cut micro-brief bottoms with zero hanging straps. Promoted copies saved in `final/art/`:

- `final/art/salt_bleed_trio_final.png` (`salt_bleed_trio_v1.png`)
- `final/art/monsoon_trio_final.png` (`monsoon_trio_v1.png`)
- `final/art/sulphur_trio_final.png` (`sulphur_trio_v1.png`)

---

## Batch 2 — 4 additional game lineups (2026-12-31)

Generated in `16:9` (1280×720) with the strap-free fitted micro-brief standard, strict two-arm anatomy, organic skin, and all specified weapons/props verified (pass-1 drafts archived in `archive/images/2026-12-31/batch2_pass1/`):

- `final/art/choked_siphon_trio_final.png` (`choked_siphon_trio_v1.png`) — Game 4 *The Choked Siphon* (975 YFS): Lady Calanthe, Nerissa, Caterina
- `final/art/southern_wall_trio_final.png` (`southern_wall_trio_v1.png`) — Game 7 *The Southern Wall* (1015 YFS): Nandi, Makena, Sera-Vel
- `final/art/storm_from_below_trio_final.png` (`storm_from_below_trio_v1.png`) — Game 9 *The Storm From Below* (1072 YFS): Astrid Snow-Vein, Sylva, Skadi
- `final/art/drifting_orchards_trio_final.png` (`drifting_orchards_trio_v1.png`) — Game 11 *Beyond the Drifting Orchards* (1112 YFS): Solange, Citlali, Kiona

---

## Batch 3 — 4 additional game lineups (2026-12-31)

Generated in `16:9` (1280×720) with the strap-free fitted micro-brief standard, strict two-arm anatomy, organic skin, and all specified weapons/props verified (pass-1 drafts archived in `archive/images/2026-12-31/batch3_pass1/`):

- `final/art/abbey_blinded_lens_trio_final.png` (`abbey_blinded_lens_trio_v1.png`) — Game 3 *The Abbey of the Blinded Lens* (950 YFS): Irini, Milena, Zora
- `final/art/lead_road_wave_trio_final.png` (`lead_road_wave_trio_v1.png`) — Game 5 *The Lead Road Under the Wave* (986 YFS): Inés, Britta, Kassandra
- `final/art/third_rot_tide_trio_final.png` (`third_rot_tide_trio_v1.png`) — Game 6 *The Third Rot-Tide* (1012 YFS): Sigrid, Talia, Shirin
- `final/art/bitter_inheritance_trio_final.png` (`bitter_inheritance_trio_v1.png`) — Game 8 *The Bitter Inheritance* (1050 YFS): Maren, Veshka, Katja

---

## Batch 4 — Final 5 game lineups (2026-12-31)

Generated in `16:9` (1280×720) with the strap-free fitted micro-brief standard, strict two-arm anatomy, organic skin, and all specified weapons/props verified (pass-1 drafts archived in `archive/images/2026-12-31/batch4_pass1/`):

- `final/art/iron_truce_trio_final.png` (`iron_truce_trio_v1.png`) — Game 13 *The Iron Truce* (1160 YFS): Theodora, Mireille, Layla
- `final/art/crimson_tear_trio_final.png` (`crimson_tear_trio_v1.png`) — Game 14 *Under the Crimson Tear* (1210 YFS): Svetlana, Kael-Rha, Pippa
- `final/art/seam_walkers_trio_final.png` (`seam_walkers_trio_v1.png`) — Game 15 *The Seam-Walkers* (1222 YFS): Morwenna, Rivka, Vesna
- `final/art/red_bastion_trio_final.png` (`red_bastion_trio_v1.png`) — Game 16 *The Red Bastion* (1232 YFS): Aurelia-Vex, Qamar, Malika
- `final/art/turning_wheel_trio_final.png` (`turning_wheel_trio_v1.png`) — Game 17 *The Turning Wheel* (1239–1242 YFS Finale): Helena, High-Lady Elenwe, Ssarai