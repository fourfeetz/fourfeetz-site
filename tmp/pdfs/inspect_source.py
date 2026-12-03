from pathlib import Path

import pypdfium2 as pdfium
from PIL import Image, ImageDraw


SOURCE = Path(r"C:\Users\PARK\Downloads\FourFeetz_반려동물_영상_스타터팩_KO_유료개정판_v3.pdf")
OUT = Path("tmp/pdfs/ko-v3-render")
OUT.mkdir(parents=True, exist_ok=True)

pdf = pdfium.PdfDocument(str(SOURCE))
thumbs = []
for index, page in enumerate(pdf):
    image = page.render(scale=1.5).to_pil().convert("RGB")
    path = OUT / f"page-{index + 1:02d}.png"
    image.save(path, optimize=True)
    thumb = image.copy()
    thumb.thumbnail((360, 510))
    canvas = Image.new("RGB", (380, 550), "white")
    canvas.paste(thumb, ((380 - thumb.width) // 2, 20))
    ImageDraw.Draw(canvas).text((15, 525), f"Page {index + 1}", fill="black")
    thumbs.append(canvas)

for start in range(0, len(thumbs), 8):
    sheet = Image.new("RGB", (760, 2200), "#d8d8d8")
    for offset, thumb in enumerate(thumbs[start:start + 8]):
        x = (offset % 2) * 380
        y = (offset // 2) * 550
        sheet.paste(thumb, (x, y))
    sheet.save(OUT / f"contact-{start + 1:02d}-{min(start + 8, len(thumbs)):02d}.jpg", quality=90)

print(f"Rendered {len(pdf)} pages")
