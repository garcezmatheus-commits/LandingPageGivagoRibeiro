"""Gera public/images/textura-folhas.svg: ladrilho de folhas que se repete sem emenda.
Só tons mais escuros que o verde do site, para o contraste do texto nunca cair."""
import math, random
random.seed(7)
T = 520
pts = []
for _ in range(6000):
    r = random.choice([34, 44, 56, 70])
    x, y = random.uniform(0, T), random.uniform(0, T)
    def longe(p):
        dx = min(abs(x - p[0]), T - abs(x - p[0])); dy = min(abs(y - p[1]), T - abs(y - p[1]))
        return math.hypot(dx, dy) > (r + p[2]) * .86
    if all(longe(p) for p in pts):
        pts.append((x, y, r, random.uniform(0, 360), random.choice(["#195922", "#1a5c23", "#18561f"])))
out = []
for x, y, r, ang, cor in pts:
    w = r * .46
    f = f"M0 {-r}C{w*1.25:.1f} {-r*.45:.1f} {w:.1f} {r*.5:.1f} 0 {r*.82:.1f}C{-w:.1f} {r*.5:.1f} {-w*1.25:.1f} {-r*.45:.1f} 0 {-r}Z"
    n = f"M0 {-r*.8:.1f}V{r*1.05:.1f}"
    for k in (-.4, -.1, .2, .48):
        a = w * (.62 if k < .4 else .4)
        n += f"M0 {r*k:.1f}L{a:.1f} {r*(k-.24):.1f}M0 {r*k:.1f}L{-a:.1f} {r*(k-.24):.1f}"
    for ox in (-T, 0, T):
        for oy in (-T, 0, T):
            X, Y = x + ox, y + oy
            if -r*1.1 < X < T + r*1.1 and -r*1.1 < Y < T + r*1.1:
                out.append(f'<g transform="translate({X:.1f} {Y:.1f})rotate({ang:.0f})"><path d="{f}" fill="{cor}"/><path d="{n}" stroke="#1e6626" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>')
open("public/images/textura-folhas.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{T}" height="{T}" viewBox="0 0 {T} {T}">' + "".join(out) + "</svg>")
print(len(pts), "folhas")
