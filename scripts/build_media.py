"""
Builds web-ready media from the private originals in personal/ (gitignored).

    uv run --no-project --with pymupdf --with pillow scripts/build_media.py

Outputs to public/media/ (committed):
  profile.webp, profile.jpg   head-and-shoulders crop of personal/Yashi_Mishra.jpg
  cert-*.webp                 preview images of each certificate PDF (unedited)
  cert-*.pdf                  the original certificate PDFs, copied as-is
  Yashi_Mishra_Resume.pdf     personal/google.pdf with ONLY the phone number removed
"""
from pathlib import Path
import shutil

import fitz  # PyMuPDF
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "personal"
OUT = ROOT / "public" / "media"
OUT.mkdir(parents=True, exist_ok=True)

# ------------------------------------------------------------------ portrait
img = ImageOps.exif_transpose(Image.open(SRC / "Yashi_Mishra.jpg")).convert("RGB")
w, h = img.size  # 3072 x 4096
# 4:5 head-and-shoulders crop (excludes the parked scooter / licence plate on the right)
left, right, top = int(w * 0.16), int(w * 0.72), int(h * 0.135)
box = (left, top, right, top + int((right - left) * 5 / 4))  # exact 4:5
crop = img.crop(box).resize((960, 1200), Image.LANCZOS)
crop.save(OUT / "profile.webp", "WEBP", quality=80, method=6)
crop.save(OUT / "profile.jpg", "JPEG", quality=82, optimize=True, progressive=True)

# -------------------------------------------------------------- certificates
# slug -> (source file, optional preview crop as page fractions (x0, y0, x1, y1))
CERTS = {
    "cert-iiser-bhopal": ("iitBhopal_certificate.pdf", None),
    "cert-wie-hackx": ("Nirma_hackathon.pdf", None),
    "cert-codefusion": ("CodeFusion_HackerRank.pdf", None),
    # A4 portrait scan: preview only the certificate band (the PDF itself is copied unedited)
    "cert-aavishkar": ("Aavishkar 2026.pdf", (0.0, 0.225, 1.0, 0.765)),
}
for slug, (name, frac) in CERTS.items():
    doc = fitz.open(SRC / name)
    page = doc[0]
    clip = None
    if frac:
        r = page.rect
        clip = fitz.Rect(r.x0 + r.width * frac[0], r.y0 + r.height * frac[1],
                         r.x0 + r.width * frac[2], r.y0 + r.height * frac[3])
    pix = page.get_pixmap(dpi=140 if frac else 110, clip=clip)
    im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
    im.thumbnail((1400, 1400), Image.LANCZOS)
    im.save(OUT / f"{slug}.webp", "WEBP", quality=78, method=6)
    shutil.copyfile(SRC / name, OUT / f"{slug}.pdf")

# -------------------------------------------------- resume without the phone
doc = fitz.open(SRC / "google.pdf")
page = doc[0]
hits = page.search_for("+91 9460912389 |") or page.search_for("+91 9460912389")
for r in hits:
    page.add_redact_annot(r, fill=(1, 1, 1))
page.apply_redactions()
doc.save(OUT / "Yashi_Mishra_Resume.pdf", garbage=4, deflate=True)
print(f"phone occurrences removed: {len(hits)}")
print("remaining text check:", "9460912389" in page.get_text())

for f in sorted(OUT.iterdir()):
    print(f"{f.name:32s} {f.stat().st_size / 1024:7.1f} KB")
