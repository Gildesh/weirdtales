"""Incremental Master Collage builder for The Oecumene Male Trio Lineups.

Add newly finalized male plates to MALE_PLATES (in chronological order) and re-run:
    python scripts/build_male_collage.py

Existing master sheet outputs are automatically archived into archive/images/<YYYY-MM-DD>/
before writing the updated collage.
"""
import math
import os
import shutil
from datetime import date, datetime
from PIL import Image, ImageDraw, ImageFont

# Chronological list of finalized Male Trio plates (append future batches here)
MALE_PLATES = [
    (
        '942 YFS · GAME 1',
        'The Salt & The Bleed',
        'Brother Odo · Maelgwyn ap-Carrow · Warden-Serjeant Dietrich',
        'final/art/male/g1_salt_bleed_male_final.png',
    ),
    (
        '942 YFS · GAME 2',
        'The Glass Astrolabe',
        'Reinhart · Tariq ibn-Qamar · Nikephoros',
        'final/art/male/g2_glass_astrolabe_male_final.png',
    ),
    (
        '950 YFS · GAME 3',
        'The Abbey of the Blinded Lens',
        'Father Konstantinos · Boyar Radovan · Auditor Guillaume',
        'final/art/male/g3_abbey_blinded_lens_male_final.png',
    ),
    (
        '975 YFS · GAME 4',
        'The Choked Siphon',
        'Lord-Guard Thalor · Krax-Voss (Pureblood Scale-Kin) · Master Lorenzo',
        'final/art/male/g4_male_choked_siphon_v2.png',
    ),
    (
        '986 YFS · GAME 5',
        'The Lead Road Under the Wave',
        'Don Rodrigo · Thane-Sapper Korin (Delver) · Pipkin (Chalk-Folk)',
        'final/art/male/g5_lead_road_wave_male_final.png',
    ),
    (
        '1012 YFS · GAME 6',
        'The Third Rot-Tide',
        'Captain Janek · Xol-Tarek (High Saurian) · Ulric the Horn-Sworn',
        'final/art/male/g6_third_rot_tide_male_final.png',
    ),
    (
        '1015 YFS · GAME 7',
        'The Southern Wall',
        'Cetshwayo · Saif al-Din · Kaelen-Vorr (Syron Sentinel)',
        'final/art/male/g7_southern_wall_male_final.png',
    ),
    (
        '1050 YFS · GAME 8',
        'The Bitter Inheritance',
        'Willem (Hearth-Kin) · Brother-Deserter Konrad · Master Ezra',
        'final/art/male/g8_bitter_inheritance_male_final.png',
    ),
    (
        '1072 YFS · GAME 9',
        'The Storm From Below',
        'Halvard Iron-Oath · Brokk Glacier-Vein (Frost-Dwarf) · Malakor (Dark-Alfar)',
        'final/art/male/g9_storm_from_below_male_final.png',
    ),
    (
        '1096 YFS · GAME 10',
        'The Monsoon Archipelago',
        'Captain Arulmozhi · Hakim Rashid · Roderick',
        'final/art/male/g10_monsoon_male_final.png',
    ),
    (
        '1112 YFS · GAME 11',
        'Beyond the Drifting Orchards',
        'Captain Yusuf · Tezcatl (Jaguar-Order) · Chayton (Tall Pines)',
        'final/art/male/g11_drifting_orchards_male_final.png',
    ),
    (
        '1150 YFS · GAME 12',
        'The Sulphur Apocalypse',
        'Inquisitor-Exorcist Matthieu · Asterios (Vey Minotaur) · Bahram',
        'final/art/male/g12_sulphur_male_final.png',
    ),
    (
        '1160 YFS · GAME 13',
        'The Iron Truce',
        'Lord Vladislav (Cruor-Lord) · Turgut of Kar-Kyr · Arch-Optician Photios',
        'final/art/male/g13_iron_truce_male_final.png',
    ),
    (
        '1210 YFS · GAME 14',
        'Under the Crimson Tear',
        'Batu (Felt-Steppe) · Ghor-Kaan (Caprine Beastman) · Torstein (Glacier-Whaler)',
        'final/art/male/g14_crimson_tear_male_final.png',
    ),
    (
        '1222 YFS · GAME 15',
        'The Seam-Walkers',
        'Aldric the Iron-Dead · Baruch (Ledger-Gnawer) · Caelum (Blind Fell-Alfar)',
        'final/art/male/g15_seam_walkers_male_final.png',
    ),
    (
        '1232 YFS · GAME 16',
        'The Red Bastion',
        'Ibn-Zayd · Sot-Vek (High Saurian Archivist) · Gideon (Frontier Gunsmith)',
        'final/art/male/g16_red_bastion_male_final.png',
    ),
    (
        '1239–1242 YFS · GAME 17 FINALE',
        'The Turning Wheel',
        'Master-Artificer Dain (Delver) · Sir Malphas (Tiefling) · Elder-Keeper Albrecht',
        'final/art/male/g17_turning_wheel_male_final.png',
    ),
]

TILE_W, TILE_H = 1280, 720
CAP_H = 96
CARD_W, CARD_H = TILE_W, TILE_H + CAP_H
MARGIN = 56
GAP_X = 36
GAP_Y = 40
HEADER_H = 176
FOOTER_H = 56

BG = (12, 10, 9)
CARD_BG = (22, 18, 16)
BORDER = (138, 106, 58)
BORDER_DIM = (72, 56, 36)
GOLD = (218, 174, 98)
CREAM = (244, 235, 218)
MUTED = (182, 166, 142)


def archive_if_exists(path: str):
    if not os.path.exists(path):
        return
    day = date.today().isoformat()
    arch_dir = os.path.join('archive', 'images', day, 'male_collage_prev')
    os.makedirs(arch_dir, exist_ok=True)
    base = os.path.basename(path)
    dst = os.path.join(arch_dir, base)
    if os.path.exists(dst):
        stem, ext = os.path.splitext(base)
        dst = os.path.join(arch_dir, f'{stem}_{datetime.now().strftime("%H%M%S")}{ext}')
    shutil.move(path, dst)
    print(f'ARCHIVED previous collage -> {dst}')


def font(name: str, size: int):
    return ImageFont.truetype(os.path.join(r'C:\Windows\Fonts', name), size)


def main():
    n = len(MALE_PLATES)
    cols = 2 if n <= 4 else (4 if n in (8, 12, 16) or n >= 10 else 3)
    rows = math.ceil(n / cols)

    canvas_w = MARGIN * 2 + cols * CARD_W + (cols - 1) * GAP_X
    canvas_h = MARGIN + HEADER_H + rows * CARD_H + (rows - 1) * GAP_Y + FOOTER_H + MARGIN

    canvas = Image.new('RGB', (canvas_w, canvas_h), BG)
    draw = ImageDraw.Draw(canvas)

    h1_size = 56 if cols == 2 else 68
    f_h1 = font('georgiab.ttf', h1_size)
    f_h2 = font('segoeui.ttf', 26 if cols == 2 else 28)
    f_era = font('segoeuib.ttf', 20)
    f_title = font('georgiab.ttf', 32)
    f_cast = font('segoeui.ttf', 22)

    y = MARGIN
    title_text = (
        f'THE OECUMENE  —  COMPLETE MALE TRIO MASTER COLLAGE ({n} PLATES)'
        if n >= 17
        else f'THE OECUMENE  —  MALE TRIO MASTER COLLAGE ({n} PLATES)'
    )
    bb1 = draw.textbbox((0, 0), title_text, font=f_h1)
    draw.text(((canvas_w - (bb1[2] - bb1[0])) // 2, y + 14), title_text, font=f_h1, fill=GOLD)

    sub_text = (
        f'{n} Full-Resolution Widescreen Oil Paintings (1280×720 each)  ·  '
        f'Complete 300-Year Constellation (Games 1–17  ·  942–1242 YFS)'
        if n >= 17
        else f'{n} Full-Resolution Widescreen Oil Paintings (1280×720 each)  ·  '
             f'Living Incremental Master Sheet (Chronological Order)'
    )
    bb2 = draw.textbbox((0, 0), sub_text, font=f_h2)
    draw.text(((canvas_w - (bb2[2] - bb2[0])) // 2, y + 98), sub_text, font=f_h2, fill=MUTED)
    draw.line([(MARGIN, y + HEADER_H - 22), (canvas_w - MARGIN, y + HEADER_H - 22)], fill=BORDER, width=2)
    y += HEADER_H

    for row_idx in range(rows):
        row_items = MALE_PLATES[row_idx * cols:(row_idx + 1) * cols]
        k = len(row_items)
        row_w = k * CARD_W + (k - 1) * GAP_X
        start_x = (canvas_w - row_w) // 2
        cy = y + row_idx * (CARD_H + GAP_Y)
        for c_idx, (era, title, cast, img_path) in enumerate(row_items):
            cx = start_x + c_idx * (CARD_W + GAP_X)
            draw.rectangle([cx - 2, cy - 2, cx + CARD_W + 1, cy + CARD_H + 1], fill=CARD_BG, outline=BORDER, width=2)
            im = Image.open(img_path).convert('RGB')
            if im.size != (TILE_W, TILE_H):
                im = im.resize((TILE_W, TILE_H), Image.Resampling.LANCZOS)
            canvas.paste(im, (cx, cy))
            draw.line([(cx, cy + TILE_H), (cx + CARD_W, cy + TILE_H)], fill=BORDER_DIM, width=2)
            draw.text((cx + 22, cy + TILE_H + 12), title, font=f_title, fill=CREAM)
            ebb = draw.textbbox((0, 0), era, font=f_era)
            ew, eh = ebb[2] - ebb[0], ebb[3] - ebb[1]
            bx1 = cx + CARD_W - 22 - ew - 20
            by1 = cy + TILE_H + 14
            draw.rounded_rectangle(
                [bx1, by1, cx + CARD_W - 22, by1 + eh + 14],
                radius=6,
                fill=(36, 28, 19),
                outline=BORDER,
                width=1,
            )
            draw.text((bx1 + 10, by1 + 5), era, font=f_era, fill=GOLD)
            draw.text((cx + 22, cy + TILE_H + 54), cast, font=f_cast, fill=MUTED)

    foot_y = y + rows * CARD_H + (rows - 1) * GAP_Y + 24
    foot = f'THE OECUMENE  ·  MALE TRIO MASTER COLLAGE  ·  {n} PLATES  ·  {canvas_w:,} × {canvas_h:,} PX'
    fbb = draw.textbbox((0, 0), foot, font=f_era)
    draw.text(((canvas_w - (fbb[2] - fbb[0])) // 2, foot_y + 10), foot, font=f_era, fill=BORDER)

    final_jpg = os.path.abspath('final/The_Oecumene_Male_Master_Sheet.jpg')
    web_jpg = os.path.abspath('docs/assets/collage/male_master_sheet_full.jpg')
    web_webp = os.path.abspath('docs/assets/collage/male_master_sheet_preview.webp')

    os.makedirs(os.path.dirname(web_jpg), exist_ok=True)
    archive_if_exists(final_jpg)
    archive_if_exists(web_jpg)
    archive_if_exists(web_webp)

    canvas.save(final_jpg, 'JPEG', quality=95, subsampling=0)
    shutil.copy2(final_jpg, web_jpg)

    prev_w = min(canvas_w, 2670)
    prev_h = round(canvas_h * (prev_w / canvas_w))
    prev = canvas.resize((prev_w, prev_h), Image.Resampling.LANCZOS) if prev_w < canvas_w else canvas
    prev.save(web_webp, 'WEBP', quality=88, method=6)

    print(f'SAVED: {final_jpg} ({canvas_w}x{canvas_h}, {os.path.getsize(final_jpg)/1024/1024:.2f} MB)')
    print(f'SAVED: {web_webp} ({prev_w}x{prev_h}, {os.path.getsize(web_webp)/1024:.0f} KB)')


if __name__ == '__main__':
    main()
