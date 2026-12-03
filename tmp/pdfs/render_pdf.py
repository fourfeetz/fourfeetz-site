from pathlib import Path
import sys

import pypdfium2 as pdfium
from PIL import Image, ImageDraw

source = Path(sys.argv[1])
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
pdf = pdfium.PdfDocument(str(source))
thumbs = []
for index, page in enumerate(pdf):
    image = page.render(scale=1.5).to_pil().convert("RGB")
    image.save(out / f"page-{index + 1:02d}.png", optimize=True)
    thumb = image.copy(); thumb.thumbnail((360, 510))
    canvas = Image.new("RGB", (380, 550), "white")
    canvas.paste(thumb, ((380-thumb.width)//2, 20))
    ImageDraw.Draw(canvas).text((15, 525), f"Page {index + 1}", fill="black")
    thumbs.append(canvas)
for start in range(0, len(thumbs), 8):
    sheet = Image.new("RGB", (760, 2200), "#d8d8d8")
    for offset, thumb in enumerate(thumbs[start:start+8]):
        sheet.paste(thumb, ((offset%2)*380, (offset//2)*550))
    sheet.save(out / f"contact-{start+1:02d}-{min(start+8,len(thumbs)):02d}.jpg", quality=90)
print(f"Rendered {len(pdf)} pages")
