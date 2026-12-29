import os, glob
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

RAW = "assets-raw-v2"
OUT = "public/images/v2"
os.makedirs(OUT, exist_ok=True)

def find(folder):
    files = [f for f in glob.glob(f"{RAW}/{folder}/*.webp")]
    assert files, folder
    return sorted(files)[0]

def cutout_mask(im, thresh=34):
    """Alpha mask: background = dark pixels connected to border."""
    a = np.asarray(im.convert("RGB")).astype(np.int16)
    dark = a.max(axis=2) < thresh
    labels, n = ndimage.label(dark)
    border = set(np.unique(np.concatenate([labels[0,:], labels[-1,:], labels[:,0], labels[:,-1]])))
    border.discard(0)
    bg = np.isin(labels, list(border))
    fg = ~bg
    # fill small holes inside foreground
    fg = ndimage.binary_fill_holes(fg)
    # erode slightly to kill dark fringe, then feather
    fg_eroded = ndimage.binary_erosion(fg, iterations=1)
    alpha = Image.fromarray((fg_eroded * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
    return np.asarray(alpha), fg

def save_cutout(folder, out_name, thresh=34, pad=12):
    im = Image.open(find(folder)).convert("RGB")
    alpha, fg = cutout_mask(im, thresh)
    rgba = np.dstack([np.asarray(im), alpha])
    ys, xs = np.where(alpha > 8)
    y0, y1, x0, x1 = max(0, ys.min()-pad), min(im.height, ys.max()+pad), max(0, xs.min()-pad), min(im.width, xs.max()+pad)
    out = Image.fromarray(rgba[y0:y1, x0:x1])
    out.save(f"{OUT}/{out_name}")
    print(out_name, out.size)
    return out

def save_pieces(folder, slug, want, thresh=40, min_area=2500):
    im = Image.open(find(folder)).convert("RGB")
    alpha, fg = cutout_mask(im, thresh)
    labels, n = ndimage.label(fg)
    comps = []
    for i in range(1, n+1):
        ys, xs = np.where(labels == i)
        if len(ys) >= min_area:
            comps.append((len(ys), i, ys, xs))
    comps.sort(reverse=True)
    print(slug, "components:", [(c[0]) for c in comps])
    rgba = np.dstack([np.asarray(im), alpha])
    saved = []
    for idx, (area, lab, ys, xs) in enumerate(comps[:want]):
        pad = 10
        y0, y1 = max(0, ys.min()-pad), min(im.height, ys.max()+pad)
        x0, x1 = max(0, xs.min()-pad), min(im.width, xs.max()+pad)
        piece_alpha = np.where(labels[y0:y1, x0:x1] == lab, alpha[y0:y1, x0:x1], 0).astype(np.uint8)
        piece = rgba[y0:y1, x0:x1].copy()
        piece[:, :, 3] = np.asarray(Image.fromarray(piece_alpha).filter(ImageFilter.GaussianBlur(0.8)))
        name = f"ing-{slug}-{idx+1}.png"
        Image.fromarray(piece).save(f"{OUT}/{name}")
        saved.append(name)
        print(" ", name, piece.shape[1], "x", piece.shape[0], "area", area)
    return saved

def save_jpg(folder, out_name, max_w=900):
    im = Image.open(find(folder)).convert("RGB")
    if im.width > max_w:
        im = im.resize((max_w, int(im.height * max_w / im.width)), Image.LANCZOS)
    im.save(f"{OUT}/{out_name}", quality=88)
    print(out_name, im.size)

for slug in ["latte", "chocolate", "matcha", "lemon"]:
    save_cutout(f"hero-{slug}", f"hero-{slug}.png")
    save_jpg(f"thumb-{slug}", f"thumb-{slug}.jpg", max_w=480)
for name in ["coffee", "chocolate", "matcha", "tea"]:
    save_jpg(f"menu-{name}", f"menu-{name}.jpg", max_w=900)
for name in ["latte-bottle", "chocolate-bottle", "matcha-bottle", "lemon-bottle", "beans", "matcha-tin", "lemon-syrup"]:
    save_jpg(f"shop-{name}", f"shop-{name}.jpg", max_w=800)

save_pieces("ing-beans", "latte", 5)
save_pieces("ing-cocoa", "chocolate", 5)
save_pieces("ing-leaves", "matcha", 4)
save_pieces("ing-lemon", "lemon", 4)  # 4th piece reserved for contact section
print("DONE")
