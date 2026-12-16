"""Generate the second Matrița print: a measured dot plate becomes a carved curve."""
from math import cos, exp, pi, sin
from pathlib import Path
from random import Random

root = Path(__file__).resolve().parents[1] / "public" / "story-first"
rng = Random(2317)

lines = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 560" fill="none" data-art="matrita-imprint">']
lines += ['<defs><linearGradient id="ink" x1="120" y1="430" x2="850" y2="110" gradientUnits="userSpaceOnUse"><stop stop-color="#f0d7b1" stop-opacity=".14"/><stop offset=".42" stop-color="#eed4ad" stop-opacity=".62"/><stop offset=".88" stop-color="#ffebce" stop-opacity=".8"/><stop offset="1" stop-color="#f4d0a6" stop-opacity=".26"/></linearGradient></defs>']
lines += ['<g fill="#e8ccaa">']
for y in range(84, 540, 10):
    for x in range(12, 585, 11):
        center = 414 - 245 * (x / 585) ** 1.75 + 18 * sin(x / 113)
        local = exp(-((y - center) / (66 + 34 * sin(x / 185) ** 2)) ** 2 / 1.6)
        local *= (.15 + .85 * min(1, x / 340)) * (1 - .6 * max(0, (x - 440) / 145))
        if local < .12 or rng.random() < .08:
            continue
        r = (0.25 + 3.25 * local) * rng.uniform(.72, 1.19)
        alpha = (0.30 + .55 * local) * rng.uniform(.67, 1)
        if x < 203 and r > 1:
            lines.append(f'<rect x="{x-r:.1f}" y="{y-r:.1f}" width="{2*r:.1f}" height="{2*r:.1f}" opacity="{alpha:.2f}"/>')
        else:
            lines.append(f'<circle cx="{x+rng.uniform(-.6,.6):.1f}" cy="{y:.1f}" r="{r:.1f}" opacity="{alpha:.2f}"/>')
lines += ['</g>', '<g stroke="url(#ink)" stroke-linecap="round">']
for i in range(58):
    t = i / 57
    start = int(236 + 270 * t)
    # The uneven spacing and separate swept ellipses imitate hand-cut grooves.
    points = []
    for j in range(91):
        u = j / 90
        a = (2.78 - 3.63 * u) + .11 * sin(t * pi)
        rx, ry = 83 + 258 * t, 48 + 163 * t
        x = 660 + cos(a) * rx + 85 * u + 67 * sin(t * pi)
        y = 255 + sin(a) * ry - 120 * u + 106 * t
        y += (1.3 + .8 * t) * sin(11 * u + 8 * t) * sin(u * pi)
        if u < .18:
            blend = (u / .18) ** .42
            x = start * (1 - blend) + x * blend
            y = (417 - 212 * t) * (1 - blend) + y * blend
        points.append(f"{x:.1f} {y:.1f}")
    w = rng.uniform(.38, 1.3) + .48 * sin(i * 1.50)**2
    alpha = rng.uniform(.23, .95)
    lines.append(f'<path d="M{" L".join(points)}" stroke-width="{w:.2f}" opacity="{alpha:.2f}"/>')
lines += ['</g>','</svg>']
(root / "matrita-imprint.svg").write_text("\n".join(lines), encoding="utf-8")
