from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path.cwd()
SHOT_DIR = ROOT / "qa-screenshots"


def build_sheet(paths: list[Path], out_path: Path, cols: int = 6, thumb_w: int = 440, thumb_h: int = 248):
    if not paths:
        return
    rows = (len(paths) + cols - 1) // cols
    pad = 16
    sheet = Image.new("RGB", (cols * (thumb_w + pad) + pad, rows * (thumb_h + pad) + pad), (20, 22, 21))
    draw = ImageDraw.Draw(sheet)

    for idx, p in enumerate(paths):
        r = idx // cols
        c = idx % cols
        x = pad + c * (thumb_w + pad)
        y = pad + r * (thumb_h + pad)
        im = Image.open(p).convert("RGB").resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        sheet.paste(im, (x, y))
        draw.rectangle([x, y, x + thumb_w - 1, y + thumb_h - 1], outline=(112, 119, 109), width=1)
        draw.rectangle([x + 4, y + 4, x + 150, y + 26], fill=(25, 27, 26))
        draw.text((x + 10, y + 8), p.stem, fill=(209, 180, 131))

    sheet.save(out_path, format="PNG", optimize=True)
    print(f"Saved contact sheet: {out_path} ({sheet.size[0]}x{sheet.size[1]})")


build_sheet(sorted((SHOT_DIR / "1920").glob("slide_*.png")), SHOT_DIR / "contact-sheet-1920.png", cols=6)
build_sheet(sorted((SHOT_DIR / "1280").glob("slide_*.png")), SHOT_DIR / "contact-sheet-1280.png", cols=6)
build_sheet(sorted((SHOT_DIR / "cues").glob("*.png")), SHOT_DIR / "contact-sheet-cues.png", cols=6)
