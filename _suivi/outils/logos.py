# Logos clients en monochrome (porcelaine) pour la bande sombre du prix.
import sys
from PIL import Image, ImageFilter
import numpy as np
RECU, SORTIE = sys.argv[1], sys.argv[2]
COUL = (0xF6, 0xF3, 0xEE)
L = [  # nom, fichier, mode
 ('leap', 'logo-clair.png', 'alpha'), ('tiny-treasures', 'logo-sombre.jpg', 'clair'), ('gaia', 'logo-2.webp', 'sombre'),
 ('ioe', 'logo-clair-2.png', 'sombre'), ('facc', 'logo-3.jpg', 'sombre'), ('nysta', 'nysta-logo.png', 'alpha'),
 ('nyfw', 'nyfw.png', 'sombre'), ('scrpt', 'scrpt-logo.jpg', 'clair')]
for nom, f, mode in L:
    im = Image.open(f'{RECU}/{f}').convert('RGBA')
    a = np.array(im).astype(float) / 255
    lum = 0.2126 * a[..., 0] + 0.7152 * a[..., 1] + 0.0722 * a[..., 2]
    if mode == 'alpha': al = a[..., 3]
    elif mode == 'sombre': al = np.clip((0.92 - lum) / 0.55, 0, 1) * a[..., 3]
    else: al = np.clip((lum - 0.55) / 0.35, 0, 1) * a[..., 3]
    out = np.zeros(a.shape); out[..., 0], out[..., 1], out[..., 2] = [c / 255 for c in COUL]; out[..., 3] = al
    img = Image.fromarray((out * 255).astype('uint8'))
    bb = img.getchannel('A').point(lambda v: 255 if v > 12 else 0).getbbox(); img = img.crop(bb)
    img.thumbnail((360, 160), Image.LANCZOS)
    img.save(f'{SORTIE}/{nom}.png', optimize=True)
    print(nom, img.size)
