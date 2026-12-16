from pathlib import Path
from PIL import Image, ImageChops, ImageOps

ROOT = Path.cwd()
IN_DIR = ROOT / "qa-screenshots" / "pdf-pages"
OUT_DIR = ROOT / "public" / "assets" / "papers"
OUT_DIR.mkdir(parents=True, exist_ok=True)


def clean_and_trim(im: Image.Image, pad: int = 24) -> Image.Image:
    rgb = im.convert("RGB")
    # Snap near-white background/scanner artifacts (> 248 on all channels) to pure #FFFFFF
    px = rgb.load()
    for y in range(rgb.height):
        for x in range(rgb.width):
            r, g, b = px[x, y]
            if r >= 247 and g >= 247 and b >= 247:
                px[x, y] = (255, 255, 255)
    bg = Image.new("RGB", rgb.size, (255, 255, 255))
    diff = ImageChops.difference(rgb, bg)
    bbox = diff.point(lambda p: 255 if p > 10 else 0).getbbox()
    if not bbox:
        return rgb
    trimmed = rgb.crop(bbox)
    return ImageOps.expand(trimmed, border=pad, fill=(255, 255, 255))


# Coordinates are (left, top, right, bottom) normalized to source render dimensions.
CROPS = {
    "fig01_asaithamby_2011_s1a_colocalization.png": ("page_03.png", (0.19, 0.304, 0.81, 0.850)),
    "fig02_oizumi_2020_fig3b_53bp1_foci.png": ("page_04.png", (0.09, 0.530, 0.91, 0.846)),
    "fig03_asaithamby_2011_s3c_aberrations.png": ("page_05.png", (0.17, 0.516, 0.83, 0.764)),
    "fig04_gonzalez_gualda_2021_fig1_senescence.png": ("page_07.png", (0.08, 0.045, 0.92, 0.592)),
    "fig05_pitcher_2025_fig1fg_sagal.png": ("pitcher_p03.png", (0.09, 0.545, 0.85, 0.788)),
    "fig06_pitcher_2025_fig2f_isr_heatmap.png": ("pitcher_p04.png", (0.25, 0.537, 0.70, 0.633)),
}

for out_name, (page_file, (l, t, r, b)) in CROPS.items():
    im = Image.open(IN_DIR / page_file).convert("RGB")
    w, h = im.size
    box = (int(l * w), int(t * h), int(r * w), int(b * h))
    cropped = clean_and_trim(im.crop(box), pad=26)
    out_path = OUT_DIR / out_name
    cropped.save(out_path, format="PNG", optimize=True)
    print(f"Saved {out_name}: {cropped.size[0]}x{cropped.size[1]}")
