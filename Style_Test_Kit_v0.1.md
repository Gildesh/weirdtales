# STYLE TEST KIT v0.1 — Portrait Bake-Off

**Goal:** Generate real examples before locking any art rules. The subject stays the same and only the style changes, so the comparison is fair.
**Subject:** The Sworn Daughter (from `Saga_Heroine_Proposal_v0.1.md`).
**How to build a prompt:** `STYLE block` + `SUBJECT block (Wilds or Town)` + `NEGATIVE block`.
**Settings:** Portrait 2:3. Same seed for every style if your tool allows it (Midjourney `--seed`, SD/Flux seed field). Make 2–4 images per combination.

---

## PART 1 — Outfit-State Rule (draft for Gemini)

Party members carry **outfit states**. The game switches portrait and model by location, the way RPGs swap armor sets.

| State | Where | Look |
|---|---|---|
| **Wilds** ("on the prowl") | Wilderness, ruins, dungeons, combat | Full pulp register: revealing battle-harness, fur, leather, bronze |
| **Road / Town** | Villages, markets, caravans, ports | Covered: hooded travel cloak, dust-veil, robe over the gear, sword wrapped |
| **Court / Holy** | Palaces, temples, Proving Rooms, mosques | Local dress code, fully covered, weapons surrendered or peace-bound |

**Optional reactivity (needs Canon Keeper approval):** Entering a city in the Wilds state draws reactions, from merchants refusing service to arrest under Scales of the Edict law in Qadis, Porphyra or Vey. In Tyre-in-Glass the reaction flips: being covered marks you as a prude provincial.

This makes the nudity question part of how the world works, not just a matter of taste.

---

## PART 2 — Subject Blocks (keep identical across all styles)

**SUBJECT — WILDS**
> a lean, muscular barbarian swordswoman in her late twenties, long wind-tossed blonde hair under a studded leather headband, sun-weathered skin, pale grey eyes, a thin old scar across one cheekbone, wearing a revealing sword-and-sorcery battle harness of open fur-trimmed leather vest, leather war-skirt strips, heavy studded bracers and a bronze arm-ring, gripping a long two-handed war-sword upright, three-quarter view, standing among wind-scoured desert rocks in a dry wadi at dusk, a lone limestone pyramid on the horizon

**SUBJECT — TOWN**
> the same lean barbarian swordswoman, long blonde hair partly hidden under a dust-veil and the hood of a heavy undyed wool travel cloak worn over her leather gear, her long sword wrapped in cloth and strapped to her back, wary pale grey eyes, three-quarter view, in a crowded caravan bazaar beneath weathered sandstone colonnades, camels, awnings, merchants, hanging brass lamps, warm afternoon dust

---

## PART 3 — Style Blocks (test all 7)

**S1 — Pulp Oil** *(Register A candidate)*
> 1970s sword-and-sorcery paperback cover oil painting, sculptural heroic anatomy, warm bronze skin highlights, rich umber shadows, loose visible brushwork on canvas, dramatic side light, sensual danger
*Optional lineage tag:* in the tradition of Frank Frazetta and Sanjulian

**S2 — Classic Tabletop Painted** *(Register A candidate)*
> classic 1980s fantasy role-playing game book illustration, crisp storytelling oil painting, clean readable silhouette, tactile leather straps and hammered metal, saturated but natural colour, heroic yet grounded
*Optional lineage tag:* in the tradition of Larry Elmore and Clyde Caldwell

**S3 — Gothic Dungeon Portrait** *(Register A candidate)*
> dark gothic action-RPG character portrait, deep tenebrist chiaroscuro, single torch light, face emerging from black stone shadow, gritty weathered textures, intense piercing eyes, ominous ancient weight
*Optional lineage tag:* in the spirit of Diablo 1 and 2 character art

**S4 — Northern Painterly** *(Register B candidate)*
> late-1990s Dutch and Nordic painterly fantasy illustration, hand-painted mineral pigments of ochre, slate blue, pine green and terracotta, expressive angular lived-in face, soft directional northern daylight, slightly melancholic mood
*Optional lineage tag:* in the spirit of Age of Wonders 1 (1999)

**S5 — Old Master Realism** *(the original 01B §9 spec)*
> museum-grade late-medieval oil and egg-tempera painting, Flemish primitive realism, fine glazing, sober earthy palette, natural overcast light, heavy wool, pitted iron and mud-splattered leather, dignified and still

**S6 — Franco-Belgian Ink & Colour**
> 1990s Franco-Belgian bande dessinée fantasy panel, confident black ink linework, rich flat-and-gradient colour, vivid sword-and-sorcery glamour, crusader-era grit, dynamic composition
*Optional lineage tag:* in the spirit of Black Moon Chronicles (Chroniques de la Lune Noire)

**S7 — Woodcut / Copperplate** *(codex & bestiary use)*
> 15th-century copperplate engraving and woodcut, fine cross-hatching, black ink on aged laid paper, one muted red hand-tint, diagrammatic medieval chronicle illustration

---

## PART 4 — Negative Block (append to all)

> neon glow, glowing runes, glossy 3D render, plastic CGI skin, airbrushed beauty filter, anime, chibi, oversized spiked pauldrons, steampunk goggles, modern clothing, text, watermark, extra fingers

*(For tools without a negative field, add: "no neon glow, no glossy CGI, no anime" to the end of the prompt.)*

---

## PART 5 — Optional NPC Control (tests the side-by-side clash)

Make this NPC in S4 and S5, then put each next to your favourite heroine image as if they were in a dialogue screen:

> an elderly Zahran astrolabe-keeper, lean, white-bearded, deep-set dark eyes, indigo-dyed robes and a brass astrolabe at his chest, head-and-shoulders bust, a sunlit sandstone arch behind him

---

## PART 6 — Scoring (1–5 each, per style)

| Criterion | Question |
|---|---|
| **Oecumene, not generic** | Could this only belong to our world? |
| **Pulp heat** | Does the Wilds version have the Conan charge? |
| **Town contrast** | Is the covered version still clearly *her*? |
| **Icon test** | Shrink it to 128 px. Still readable? |
| **Pairs with NPC** | Does it sit next to the NPC control without clashing? |
| **Repeatability** | Do 4 generations look like the same style? |

**Outcome to bring back:** your top 2 styles for heroes, top 1 for NPCs, and whether S6 or S7 earns a lane of its own.

**Total for the minimum test:** 7 styles × 2 states = **14 prompts**.
