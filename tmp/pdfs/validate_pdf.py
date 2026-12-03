from hashlib import sha256
from pathlib import Path
import re

from pypdf import PdfReader

src = Path(r"C:\Users\PARK\Downloads\FourFeetz_반려동물_영상_스타터팩_KO_유료개정판_v3.pdf")
out = Path("output/pdf/FourFeetz_AI_Pet_Video_Starter_Pack_EN_v3.pdf")

def info(path):
    raw = path.read_bytes()
    reader = PdfReader(str(path))
    texts = [(p.extract_text() or "") for p in reader.pages]
    hangul = [(i + 1, re.findall(r"[\uac00-\ud7a3]", text)) for i, text in enumerate(texts)]
    hangul = [(page, chars) for page, chars in hangul if chars]
    links = []
    fonts = set()
    images = 0
    for i, page in enumerate(reader.pages, 1):
        for ann_ref in page.get("/Annots", []):
            ann = ann_ref.get_object()
            uri = ann.get("/A", {}).get("/URI") if ann.get("/A") else None
            if uri: links.append((i, uri))
        resources = page.get("/Resources", {})
        for _, font_ref in resources.get("/Font", {}).items():
            font = font_ref.get_object(); fonts.add(str(font.get("/BaseFont", "unknown")))
        for _, obj_ref in resources.get("/XObject", {}).items():
            if obj_ref.get_object().get("/Subtype") == "/Image": images += 1
    box = reader.pages[0].mediabox
    return {
        "path": str(path), "signature": raw[:5].decode("ascii"), "pages": len(reader.pages),
        "size": len(raw), "sha256": sha256(raw).hexdigest(),
        "page_points": [float(box.width), float(box.height)], "hangul_pages": hangul,
        "links": links, "fonts": sorted(fonts), "image_xobjects": images,
        "text_chars": sum(map(len, texts)),
    }

print(info(src))
print(info(out))
