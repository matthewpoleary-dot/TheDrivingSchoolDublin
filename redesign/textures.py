"""Makes the three road tiles in public/textures/. Run: python3 redesign/textures.py

tarmac.webp  aggregate surface, neutral grey, tiles seamlessly
lane.webp    the same stones in brand red, for the booking lane
wear.webp    alpha mask for road paint: solid, with small chips worn out of it
"""
from pathlib import Path
import numpy as np
from PIL import Image

OUT = Path(__file__).resolve().parent.parent / "public" / "textures"
N = 512
rng = np.random.default_rng(12)


def noise(sigma):
    """Gaussian-blurred white noise. Blurring in frequency space wraps, so the tile is seamless."""
    f = np.fft.fftfreq(N)[:, None] ** 2 + np.fft.fftfreq(N)[None, :] ** 2
    n = np.fft.ifft2(np.fft.fft2(rng.standard_normal((N, N))) * np.exp(-2 * (np.pi * sigma) ** 2 * f)).real
    return (n - n.mean()) / n.std()


stones = 0.62 * noise(0.9) + 0.38 * noise(1.9)
light = np.clip(stones - 1.35, 0, None)          # the odd pale chip catching the light
tar = 35 + 4.2 * stones + 15 * light + 0.9 * noise(26)
Image.fromarray(np.clip(tar, 14, 96).astype("uint8")).convert("RGB").save(OUT / "tarmac.webp", quality=78, method=6)

# Brand red with the same stones showing through. Its average stays on #C8102E.
shade = 1 + 0.075 * stones
red = np.array([200, 16, 46])[None, None, :] * shade[..., None]
Image.fromarray(np.clip(red, 0, 255).astype("uint8")).save(OUT / "lane.webp", quality=72, method=6)

# Chips cluster where a slow, large noise says the paint is thin.
chips = 0.7 * noise(0.95) + 0.3 * noise(2.2)
thin = noise(34)
edge = 1.62 - 0.40 * np.clip(thin, -1.2, 1.9)
alpha = np.clip(1 - (chips - edge) * 4.5, 0.12, 1)
w = np.full((N, N, 4), 255, "uint8")
w[..., 3] = (alpha * 255).astype("uint8")
Image.fromarray(w).save(OUT / "wear.webp", quality=20, alpha_quality=60, method=6)
print("worn away: %.1f%%" % (100 * (alpha < 0.6).mean()))
