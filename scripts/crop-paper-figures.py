from pathlib import Path
from PIL import Image, ImageChops

ROOT = Path.cwd()
IN_DIR = ROOT / "qa-screenshots" / "pdf-pages"
OUT_DIR = ROOT / "public" / "assets" / "papers"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def auto_trim(im: Image.Image, pad: int = 18) -> Image.Image:
    bg = Image.new(im.mode, im.size, (255, 255, 255))
    diff = ImageChops.difference(im.convert("RGB"), bg.convert("RGB"))
    bbox = diff.point(lambda p: 255 if p > 12 else 0).getbbox()
    if not bbox:
        return im
    x0, y0, x1, y1 = bbox
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(im.width, x1 + pad)
    y1 = min(im.height, y1 + pad)
    return im.crop((x0, y0, x1, y1))


CROPS = {
    "fig01_asaithamby_2011_s1a_colocalization.png": ("page_03.png", (0.14, 0.300, 0.86, 0.842)),
    "fig02_oizumi_2020_fig3b_53bp1_foci.png": ("page_04.png", (0.07, 0.515, 0.93, 0.844)),
    "fig03_asaithamby_2011_s3c_aberrations.png": ("page_05.png", (0.15, 0.500, 0.85, 0.752)),
    "fig04_gonzalez_gualda_2021_fig1_senescence.png": ("page_07.png", (0.08, 0.045, 0.92, 0.592)),
    "fig05_pitcher_2025_fig1fg_sagal.png": ("page_08.png", (0.07, 0.570, 0.93, 0.807)),
    "fig06_pitcher_2025_fig2f_isr_heatmap.png": ("page_09.png", (0.07, 0.422, 0.93, 0.577)),
}

for out_name, (page_file, (l, t, r, b)) in CROPS.items():
    im = Image.open(IN_DIR / page_file).convert("RGB")
    w, h = im.size
    box = (int(l * w), int(t * h), int(r * w), int(b * h))
    cropped = auto_trim(im.crop(box), pad=20)
    out_path = OUT_DIR / out_name
    cropped.save(out_path, format="PNG", optimize=True)
    print(f"Saved {out_name}: {cropped.size[0]}x{cropped.size[1]}")
