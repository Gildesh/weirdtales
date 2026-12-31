"""Parse the 6 v1.7 FINAL .docx canon documents into structured JSON for the docs/ web viewer."""
import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET

W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
NS = {"w": W_NS}

DOCS_META = [
    ("01A_Canon_Kernel.docx", "01A", "Canon Kernel", "Master lore, cosmology, five magic pillars, geography, faiths, races & 300-year guardrails."),
    ("01B_Living_Compendium.docx", "01B", "Living Compendium", "Demographics, 24-polity matrix, cataclysm ledger, 300-year attrition curve & Lab C visual spec."),
    ("02_Parallels_Rosetta.docx", "02", "Parallels & Rosetta", "Master translation key mapping inspirations to locked canon and superseded drafts."),
    ("03_Thought_Ledger.docx", "03", "Thought Ledger", "Creator directives, verified likes, explicit rejections & anti-drift working rules."),
    ("04_Actionable_Draft.docx", "04", "Actionable Draft", "Workflow, subchat architecture, pull-mode operating rules & next-phase launchers."),
    ("05_Harvest_Memos.docx", "05", "Harvest Memos #1–#6", "Milestone workshop harvests synced into v1.7 Mainland Bedrock."),
]


def slugify(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return s[:64] or "section"


def extract_runs(p_el):
    """Extract inline runs preserving bold/italic formatting as simple segments."""
    segments = []
    for r in p_el.findall(".//w:r", NS):
        texts = [t.text for t in r.findall("w:t", NS) if t.text]
        if not texts:
            continue
        txt = "".join(texts)
        rpr = r.find("w:rPr", NS)
        bold = rpr is not None and rpr.find("w:b", NS) is not None
        italic = rpr is not None and rpr.find("w:i", NS) is not None
        if segments and segments[-1]["b"] == bold and segments[-1]["i"] == italic:
            segments[-1]["t"] += txt
        else:
            segments.append({"t": txt, "b": bold, "i": italic})
    return segments


def plain_text(segments) -> str:
    return "".join(s["t"] for s in segments).strip()


def parse_docx(path: str):
    with zipfile.ZipFile(path) as z:
        xml_bytes = z.read("word/document.xml")
    root = ET.fromstring(xml_bytes)
    body = root.find("w:body", NS)
    blocks = []
    toc = []
    used_ids = set()

    for child in body:
        tag = child.tag.split("}")[-1]
        if tag == "p":
            segs = extract_runs(child)
            txt = plain_text(segs)
            if not txt:
                continue
            ppr = child.find("w:pPr", NS)
            style_val = ""
            is_list = False
            if ppr is not None:
                st = ppr.find("w:pStyle", NS)
                if st is not None:
                    style_val = st.attrib.get(f"{{{W_NS}}}val", "")
                if ppr.find("w:numPr", NS) is not None:
                    is_list = True

            is_all_bold = bool(segs) and all(s["b"] for s in segs if s["t"].strip())
            looks_like_heading = (
                is_all_bold
                and len(txt) < 120
                and (
                    re.match(r"^(ARTIFACT \d|PART [A-Z]|HARVEST MEMO|\d+\.\s+[A-Z]|[A-Z]\.\s+[A-Z])", txt)
                )
            )

            if style_val.startswith("Heading") or looks_like_heading:
                if style_val.startswith("Heading"):
                    lvl_match = re.search(r"(\d+)", style_val)
                    level = int(lvl_match.group(1)) if lvl_match else 2
                elif txt.startswith("ARTIFACT "):
                    level = 1
                elif re.match(r"^[A-Z]\.\s+", txt):
                    level = 3
                else:
                    level = 2
                base_id = slugify(txt)
                sec_id = base_id
                n = 2
                while sec_id in used_ids:
                    sec_id = f"{base_id}-{n}"
                    n += 1
                used_ids.add(sec_id)
                blocks.append({"type": "heading", "level": level, "id": sec_id, "text": txt})
                if level <= 3:
                    toc.append({"id": sec_id, "level": level, "text": txt})
            elif is_list or txt.startswith(("• ", "* ", "- ")):
                clean_txt = re.sub(r"^[•*\-]\s+", "", txt)
                # Strip bullet prefix from first segment if present
                if segs:
                    segs[0]["t"] = re.sub(r"^[•*\-]\s+", "", segs[0]["t"])
                blocks.append({"type": "list_item", "segments": segs, "text": clean_txt})
            else:
                blocks.append({"type": "paragraph", "segments": segs, "text": txt})
        elif tag == "tbl":
            rows = []
            for tr in child.findall("w:tr", NS):
                cells = []
                for tc in tr.findall("w:tc", NS):
                    cell_paras = []
                    for p in tc.findall("w:p", NS):
                        t = plain_text(extract_runs(p))
                        if t:
                            cell_paras.append(t)
                    cells.append("\n".join(cell_paras))
                if any(c.strip() for c in cells):
                    rows.append(cells)
            if rows:
                blocks.append({"type": "table", "rows": rows})

    return {"blocks": blocks, "toc": toc}


def main():
    repo = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    src_dir = os.path.join(repo, "ocumene")
    out_path = os.path.join(repo, "docs", "data", "canon.json")
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    result = []
    for filename, code, title, summary in DOCS_META:
        fpath = os.path.join(src_dir, filename)
        parsed = parse_docx(fpath)
        word_count = sum(
            len(b.get("text", "").split())
            if b["type"] != "table"
            else sum(len(c.split()) for r in b["rows"] for c in r)
            for b in parsed["blocks"]
        )
        result.append({
            "id": code.lower(),
            "code": code,
            "filename": filename,
            "title": title,
            "summary": summary,
            "version": "v1.7 FINAL",
            "wordCount": word_count,
            "toc": parsed["toc"],
            "blocks": parsed["blocks"],
        })
        print(f"Parsed {filename}: {len(parsed['blocks'])} blocks, {len(parsed['toc'])} TOC entries, {word_count} words")

    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(result, f, ensure_ascii=False, separators=(",", ":"))
    print(f"Wrote {out_path} ({os.path.getsize(out_path)//1024} KB)")


if __name__ == "__main__":
    main()
