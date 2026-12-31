"""Composite the untouched original portrait over an Akatsuki night background."""

from __future__ import annotations

import math
import random
from pathlib import Path

import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parents[1]
ASSETS = ROOT / "assets"


def radial_glow(size: tuple[int, int], center: tuple[float, float], rx: float, ry: float,
                inner: tuple[int, int, int], outer: tuple[int, int, int],
                power: float = 2.0) -> Image.Image:
    w, h = size
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    dist = np.sqrt(((xx - center[0]) / rx) ** 2 + ((yy - center[1]) / ry) ** 2)
    t = np.clip(1.0 - dist, 0.0, 1.0) ** power
    rgb = np.zeros((h, w, 4), dtype=np.float32)
    for c in range(3):
        rgb[..., c] = outer[c] + (inner[c] - outer[c]) * t
    rgb[..., 3] = 255.0 * t
    return Image.fromarray(rgb.astype(np.uint8), "RGBA")


def screen(base: Image.Image, layer: Image.Image) -> Image.Image:
    a = np.asarray(base.convert("RGBA"), dtype=np.float32)
    b = np.asarray(layer.convert("RGBA"), dtype=np.float32)
    ba = b[..., 3:4] / 255.0
    sa = a[..., 3:4] / 255.0
    base_rgb = a[..., :3] * sa
    add_rgb = b[..., :3] * ba
    out_rgb = 255.0 - (255.0 - base_rgb) * (255.0 - add_rgb) / 255.0
    out_rgb = np.clip(out_rgb, 0, 255)
    return Image.fromarray(out_rgb.astype(np.uint8), "RGB")


def make_cloud(width: int = 420, height: int = 260) -> Image.Image:
    """Draw a red, white-outlined, swirling cloud motif (Akatsuki style)."""
    s = 2
    w, h = width * s, height * s
    mask = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(mask)
    lobes = [
        (110, 148, 72, 68), (176, 104, 86, 80), (264, 108, 82, 76),
        (326, 138, 58, 55), (366, 166, 44, 40), (150, 176, 88, 60),
        (238, 170, 92, 62), (388, 182, 25, 25),
    ]
    for cx, cy, rx, ry in lobes:
        d.ellipse(((cx - rx) * s, (cy - ry) * s, (cx + rx) * s, (cy + ry) * s), fill=255)

    outline = mask.filter(ImageFilter.MaxFilter(29)).filter(ImageFilter.GaussianBlur(0.8))
    outline = outline.point(lambda p: 255 if p > 40 else int(p * 6.3))

    # Red fill with a soft vertical gradient.
    grad = Image.new("RGB", (w, h))
    gp = grad.load()
    for y in range(h):
        t = y / max(1, h - 1)
        r = int(176 + 46 * (1 - abs(t - 0.4) * 1.6))
        g = int(18 + 20 * (1 - t))
        b = int(24 + 16 * (1 - t))
        for x in range(w):
            gp[x, y] = (min(255, r), g, b)
    red = grad.convert("RGBA")
    red.putalpha(mask)

    # Swirls clipped by the cloud shape.
    swirl = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    sd = ImageDraw.Draw(swirl)
    light = (255, 208, 208, 210)
    for box, a0, a1, lw in [
        ((112, 118, 196, 202), 25, 300, 10), ((176, 78, 262, 172), 20, 285, 11),
        ((258, 82, 336, 166), 30, 295, 10), ((304, 120, 366, 184), 0, 250, 8),
        ((110, 152, 200, 220), 80, 300, 9), ((204, 140, 284, 226), 200, 420, 9),
    ]:
        sd.arc(tuple(v * s for v in box), a0, a1, fill=light, width=lw)
    swirl.putalpha(ImageChops.multiply(swirl.getchannel("A"), mask))
    red = Image.alpha_composite(red, swirl)

    canvas = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    white = Image.new("RGBA", (w, h), (250, 240, 238, 255))
    white.putalpha(outline)
    canvas = Image.alpha_composite(canvas, white)
    canvas = Image.alpha_composite(canvas, red)
    return canvas.resize((width, height), Image.LANCZOS)


def paste_cloud(base: Image.Image, cloud: Image.Image, xy: tuple[int, int], angle: float,
                opacity: float) -> None:
    rot = cloud.rotate(angle, resample=Image.BICUBIC, expand=True)
    if opacity < 1:
        alpha = rot.getchannel("A").point(lambda p: int(p * opacity))
        rot.putalpha(alpha)
    base.alpha_composite(rot, xy)


def main() -> None:
    W, H = 1121, 1403
    src = Image.open(ASSETS / "portrait-original.jpg").convert("RGB")
    cut = Image.open(ASSETS / "subject-cutout.png").convert("RGBA")
    cut_alpha = cut.getchannel("A").filter(ImageFilter.GaussianBlur(0.45))
    subject = src.convert("RGBA")
    subject.putalpha(cut_alpha)

    # Background: cover-fill, centered on the moon and torii path.
    bg = Image.open(ASSETS / "bg-moon-temple.png").convert("RGB")
    scale = 1.95
    rw, rh = round(bg.width * scale), round(bg.height * scale)
    bg = bg.resize((rw, rh), Image.LANCZOS)
    x0 = round(690 * scale - W / 2)
    y0 = round((rh - H) * 0.05)
    bg = bg.crop((x0, y0, x0 + W, y0 + H))

    # Darken the scene a little so the red backlight reads clearly.
    bg = Image.eval(bg, lambda p: int(p * 0.86))
    scene = bg.convert("RGBA")

    # Huge crimson backlight behind the shoulders.
    halo = radial_glow((W, H), (560, 690), 640, 560, (255, 62, 38), (40, 0, 6), 2.3)
    halo.putalpha(halo.getchannel("A").point(lambda p: int(p * 0.72)))
    scene = screen(scene.convert("RGB"), halo).convert("RGBA")

    core = radial_glow((W, H), (560, 650), 400, 350, (255, 170, 112), (120, 6, 10), 1.8)
    core.putalpha(core.getchannel("A").point(lambda p: int(p * 0.58)))
    scene = screen(scene.convert("RGB"), core).convert("RGBA")

    # Red chakra rays behind the back.
    rng = random.Random(11)
    rays = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    rd = ImageDraw.Draw(rays)
    cx, cy = 560, 700
    for ang in (-172, -158, -146, -134, -46, -34, -22, -10, 168, 12):
        a = math.radians(ang + rng.uniform(-3, 3))
        spread = math.radians(rng.uniform(2.2, 5.0))
        length = rng.uniform(820, 1300)
        p1 = (cx + math.cos(a - spread) * length, cy + math.sin(a - spread) * length)
        p2 = (cx + math.cos(a + spread) * length, cy + math.sin(a + spread) * length)
        rd.polygon([(cx - 40, cy + 60), p1, p2], fill=(255, 70, 42, rng.randint(46, 86)))
    rays = rays.filter(ImageFilter.GaussianBlur(9))
    scene = screen(scene.convert("RGB"), rays).convert("RGBA")

    # Akatsuki cloud motifs, kept away from the face.
    cloud = make_cloud()
    for xy, ang, op in [((16, 132), 8, 0.9), ((884, 352), -11, 0.82),
                        ((10, 626), -7, 0.68), ((940, 150), 10, 0.5)]:
        paste_cloud(scene, cloud, xy, ang, op)

    # Floating embers behind the subject.
    embers = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ed = ImageDraw.Draw(embers)
    for _ in range(95):
        ex = rng.randint(25, W - 25)
        ey = rng.randint(120, H - 40)
        # Keep the face area clean.
        if 400 < ex < 730 and 80 < ey < 640:
            continue
        rr = rng.uniform(1.4, 5.2)
        alpha = rng.randint(130, 255)
        color = rng.choice([(255, 120, 54), (255, 72, 42), (255, 190, 100)])
        ed.ellipse((ex - rr, ey - rr, ex + rr, ey + rr), fill=(*color, alpha))
    glow_embers = embers.filter(ImageFilter.GaussianBlur(5))
    embers = Image.alpha_composite(glow_embers, embers)
    scene = Image.alpha_composite(scene, embers)

    # The subject layer uses the untouched RGB pixels of the original photo.
    scene = Image.alpha_composite(scene, subject)

    # Edge-only vignette: no change over the face or body.
    vignette = Image.new("L", (W, H), 0)
    vd = ImageDraw.Draw(vignette)
    vd.rectangle((34, 34, W - 34, H - 34), fill=255)
    vignette = vignette.filter(ImageFilter.GaussianBlur(62))
    dark = Image.new("RGBA", (W, H), (5, 0, 8, 255))
    dark.putalpha(ImageChops.invert(vignette).point(lambda p: int(p * 0.62)))
    scene = Image.alpha_composite(scene, dark)

    final = scene.convert("RGB")
    final.save(ASSETS / "akatsuki-portrait.png", optimize=True)
    final.save(ASSETS / "akatsuki-portrait.jpg", quality=96, subsampling=0)

    # Verify the face pixels did not change.
    orig_arr = np.asarray(src.crop((430, 250, 710, 575)), dtype=np.int16)
    new_arr = np.asarray(final.crop((430, 250, 710, 575)), dtype=np.int16)
    print("face max abs diff:", int(np.abs(orig_arr - new_arr).max()))
    print("face mean abs diff:", float(np.abs(orig_arr - new_arr).mean()))
    print("saved", ASSETS / "akatsuki-portrait.png", final.size)

    # Transparent cloud for the video overlay.
    cloud.save(ASSETS / "akatsuki-cloud.png")


if __name__ == "__main__":
    main()
