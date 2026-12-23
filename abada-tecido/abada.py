"""Gera os abadás: img/abada-1..6.webp (estampa) e img/abada-luz.webp (dobras, por cima do texto).

Uso: python3 abada.py [números]. Sem números, gera os seis."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy.ndimage import gaussian_filter as G

IMG = Path(__file__).resolve().parent.parent / 'img'
W, H, E, X0, Y0 = 800, 1330, 3.7, 30, 175      # tela, escala e origem da camisa
rng = np.random.default_rng(5)
hx = lambda s: np.array([int(s[i:i + 2], 16) for i in (1, 3, 5)], np.float32) / 255
bez = lambda p: [tuple(sum(c * np.array(q, float) for c, q in zip(((1-t)**3, 3*t*(1-t)**2, 3*t*t*(1-t), t**3), p))) for t in np.linspace(0, 1, 60)]
esp = lambda pts: [(200 - x, y) for x, y in reversed(pts)]


def mascara(pts, ss=3):
    m = Image.new('L', (W * ss, H * ss))
    ImageDraw.Draw(m).polygon([((x * E + X0) * ss, (y * E + Y0) * ss) for x, y in pts], fill=255)
    return np.asarray(m.resize((W, H), Image.LANCZOS), np.float32) / 255


def traco(pts, larg, cor=255, ss=3, tracejado=False):
    m = Image.new('L', (W * ss, H * ss)); d = ImageDraw.Draw(m)
    q = [((x * E + X0) * ss, (y * E + Y0) * ss) for x, y in pts]
    if tracejado:
        ac = 0
        for a, b in zip(q, q[1:]):
            n = max(1, int(np.hypot(b[0]-a[0], b[1]-a[1])))
            for k in range(n):
                if (ac := ac + 1) % 30 < 19:
                    x, y = a[0] + (b[0]-a[0]) * k / n, a[1] + (b[1]-a[1]) * k / n
                    d.ellipse((x - larg*ss/2, y - larg*ss/2, x + larg*ss/2, y + larg*ss/2), fill=cor)
    else:
        d.line(q, fill=cor, width=int(larg * ss), joint='curve')
    return np.asarray(m.resize((W, H), Image.LANCZOS), np.float32) / 255


# Contorno: alça larga, cava funda e barra ondulada.
cava = bez([(53, 5), (57, 48), (50, 88), (15, 110)])
lado = bez([(15, 110), (13, 170), (12, 230), (6, 289)])
barra = [(x, 289 + 9 * np.sin(np.pi * (x - 6) / 188) + 1.7 * np.sin(x * .19 + .6) + 1.1 * np.sin(x * .41)) for x in np.linspace(6, 194, 160)]
decote = bez([(81, 1), (82, 36), (88, 57), (100, 57)]); decote += esp(decote)
costas = bez([(81, 1), (84, 13), (92, 18), (100, 18)]); costas += esp(costas)
corpo = mascara(cava + lado + barra + esp(cava + lado)[0:] + decote[::-1])
dentro = mascara(costas + decote[::-1])

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); X, Y = (xx - X0) / E, (yy - Y0) / E


def ruido(cel, sx=1., sy=1.):
    m = rng.random((int(H / cel * sy) + 3, int(W / cel * sx) + 3)).astype(np.float32)
    return np.asarray(Image.fromarray(m).resize((W, H), Image.BICUBIC)) - .5


# Relevo: dobras que saem das alças e das cavas, e caimento que cresce até a barra.
rel = np.zeros((H, W), np.float32); warp = ruido(190) * 16 + ruido(80) * 4
def dobra(x0, y0, x1, y1, a, w0, w1):
    L = np.hypot(x1 - x0, y1 - y0); dx, dy = (x1 - x0) / L, (y1 - y0) / L
    u = (X - x0) * dx + (Y - y0) * dy; q = (X - x0) * dy - (Y - y0) * dx + warp * np.clip(u / L, 0, 1) * .55
    t = np.clip(u / L, 0, 1); rel[:] += a * np.exp(-(q / (w0 + w1 * t)) ** 2) * np.sin(np.pi * np.clip(t, 0, 1) ** .6) * (u > 0) * (u < L)
for x1, y1, a in ((26, 200, 3.2), (48, 262, 2.6), (74, 214, -2.2), (92, 150, 2.0)):
    dobra(66, 6, x1, y1, a, 1.8, 6); dobra(134, 6, 200 - x1 + 5, y1 + 12, a * .92, 1.8, 6)
for y1, x1, a in ((160, 74, 2.4), (196, 60, -2.2), (232, 40, 2.4)):
    dobra(15, 112, x1, y1, a, 1.6, 6); dobra(185, 112, 196 - x1, y1 + 9, a, 1.6, 6)
cai = np.clip((Y - 95) / 195, 0, 1) ** 1.35
rel += cai * (3.1 * np.sin((X + warp * 1.2) * .19 + .6) + 1.5 * np.sin((X + warp) * .41))
rel += ruido(120, 1.6, .7) * 5 + ruido(45, 1.5, .8) * 1.1
rel = G(rel, 4)
gy, gx = np.gradient(rel * E); n = np.sqrt(gx**2 + gy**2 + 1)
luz = np.array([-.52, -.42, .74]); luz /= np.linalg.norm(luz)
s = (-gx * luz[0] - gy * luz[1] + luz[2]) / n - luz[2]
borda = np.clip(G(corpo, 26) * 2 - 1, 0, 1)
s = s * 1.15 - (1 - borda) * .20 + .05
centro = np.exp(-((X - 100) / 62) ** 4 - ((Y - 150) / 78) ** 4)   # menos contraste onde fica o texto
s *= 1 - .42 * centro
esc, cla = np.clip(-s, 0, .62), np.clip(s, 0, .4) * .75
vies = np.clip(traco(cava, 17) + traco(esp(cava), 17) + traco(decote, 17), 0, 1)
fio = np.clip(traco([(x + 3.1, y) for x, y in cava[2:]], 1.6, tracejado=True) + traco([(x - 3.1, y) for x, y in esp(cava)[:-2]], 1.6, tracejado=True) + traco([(x, y + 3.2) for x, y in decote[3:-3]], 1.6, tracejado=True) + sum(traco([(x, y - k) for x, y in barra], 1.6, tracejado=True) for k in (5, 6.6)), 0, 1)
sulco = np.clip(G(vies, 2.2) - vies * .8, 0, 1) * .5 + traco([(x, y - 7.4) for x, y in barra], 1.4) * .3
esc = np.clip(esc + sulco * .55, 0, .7)
a_total = np.clip(corpo, 0, 1)
A = np.where(esc > cla, esc, cla) * a_total
cor_l = np.where((esc > cla)[..., None], np.array([.03, .01, .14], np.float32), 1.)
Image.fromarray((np.clip(np.dstack([cor_l, A]), 0, 1) * 255).astype(np.uint8)).save(IMG / 'abada-luz.webp', quality=82, method=6)

PX, PY = X + gx * .9, Y + gy * .9                 # a estampa acompanha as dobras
malha = ((xx.astype(int) % 5 < 2) & (yy.astype(int) % 5 < 2)) * -.035
grao = rng.normal(0, .012, (H, W))
liso = lambda v, k=.35: np.clip(v / k + .5, 0, 1)


def estampa(n, base, tom, c1, c2, c3, fita):
    B = np.broadcast_to(hx(base), (H, W, 3)).copy()
    por = lambda m, c: B.__setitem__(slice(None), B + (hx(c) - B) * np.clip(m, 0, 1)[..., None])
    dx, dy = PX - 100, PY - 88; ang, d = np.arctan2(dy, dx), np.hypot(dx, dy)
    por(liso(np.sin(ang * 14 + n), .12) * np.clip((d - 24) / 40, 0, 1) * .85, tom)        # raios
    if n % 3 == 0:                                                                          # ondas
        for k, (c, y0) in enumerate(((c1, 244), (c2, 258), (c3, 272))):
            por(liso(PY - y0 - 9 * np.sin(PX * .055 + k * 1.9 + n) - 3 * np.sin(PX * .13 + k)), c)
    elif n % 3 == 1:                                                                        # fitas do Bonfim cruzadas
        for k, c in enumerate((c1, c2, c3, c1, c2)):
            q = (PY - 249 - k * 12) + (PX - 100) * (.22 if k % 2 else -.2) + 3 * np.sin(PX * .06 + k * 2)
            por(liso(5.2 - np.abs(q)), c); por(liso(.35 - np.abs(np.abs(q) - 3.9)) * .55, '#ffffff')
    else:                                                                                   # bandeirolas
        for k, (c, y0) in enumerate(((c1, 238), (c2, 256), (c3, 274))):
            p = np.mod(PX + k * 9, 20) - 10; yb = y0 + 5 * np.sin(PX * .032 + k)
            por(liso(PY - yb) * liso(14 - (PY - yb) - np.abs(p) * 1.1), c)
        por(liso(PY - 284), c1)
    r = np.random.default_rng(n + 20)                                                       # confete nos ombros e nas laterais
    for _ in range(70):
        x, y = r.uniform(12, 188), r.uniform(6, 232)
        if (abs(x - 100) < 66 and 60 < y < 222): continue
        t = r.uniform(0, np.pi); u = (PX - x) * np.cos(t) + (PY - y) * np.sin(t); v = -(PX - x) * np.sin(t) + (PY - y) * np.cos(t)
        por(liso(2.6 - np.abs(u)) * liso(1.15 - np.abs(v)), (c1, c2, c3)[r.integers(3)])
    por(vies, fita); por(fio * .8, '#ffffff' if fita != '#ffffff' else base)
    B = B + (malha + grao)[..., None]
    tr = hx(tom) * .42 * (1 - .35 * np.clip((Y - 6) / 40, 0, 1))[..., None]               # avesso das costas
    et = ((np.abs(X - 100) < 6.5) & (np.abs(Y - 25.5) < 4))[..., None]
    tr = np.where(et, .82, tr) - (np.clip(traco(costas, 13), 0, 1) * -.10)[..., None]
    sai = np.zeros((H, W, 4), np.float32)
    # cabide de madeira
    cab = Image.new('RGBA', (W * 2, H * 2)); D = ImageDraw.Draw(cab); P = lambda x, y: ((x * E + X0) * 2, (y * E + Y0) * 2)
    g = [P(100 + 7.5 * np.cos(t), -31 + 7.5 * np.sin(t)) for t in np.linspace(-np.pi, np.pi * .5, 40)] + [P(100, -23.5), P(100, -5)]
    D.line(g, fill=(92, 96, 112, 255), width=16, joint='curve'); D.line([(x - 3, y - 3) for x, y in g], fill=(226, 230, 240, 255), width=5, joint='curve')
    arco = [P(x, -4 + ((x - 100) / 52) ** 2 * 11) for x in np.linspace(46, 154, 60)]
    D.line(arco, fill=(128, 74, 38, 255), width=56, joint='curve'); D.line([(x, y - 11) for x, y in arco], fill=(186, 118, 66, 255), width=26, joint='curve'); D.line([(x, y - 19) for x, y in arco], fill=(222, 164, 108, 255), width=6, joint='curve')
    sai[:] = np.asarray(cab.resize((W, H), Image.LANCZOS), np.float32) / 255
    def sobre(rgb, a):
        a = np.clip(a, 0, 1)[..., None]; ab = sai[..., 3:]; o = a + ab * (1 - a)
        sai[..., :3] = np.where(o > 0, (rgb * a + sai[..., :3] * ab * (1 - a)) / np.maximum(o, 1e-5), 0); sai[..., 3:] = o
    sobre(tr, dentro); sobre(B, corpo)
    Image.fromarray((np.clip(sai, 0, 1) * 255).astype(np.uint8)).save(IMG / f'abada-{n + 1}.webp', quality=86, method=6)


for n, c in enumerate((
    ('#d90f57', '#ea2c70', '#ffc21a', '#10b9b1', '#08083a', '#08083a'),
    ('#ffffff', '#e9ecf6', '#d90f57', '#10b9b1', '#ffc21a', '#08083a'),
    ('#0b0b4a', '#17176a', '#10b9b1', '#ffc21a', '#d90f57', '#d90f57'),
    ('#10b9b1', '#2fcac2', '#ffc21a', '#ffffff', '#d90f57', '#08083a'),
    ('#ff7a1a', '#ff9238', '#08083a', '#ffffff', '#d90f57', '#08083a'),
    ('#ffffff', '#fdeaf1', '#d90f57', '#ffc21a', '#08083a', '#d90f57'))):
    if len(sys.argv) < 2 or str(n + 1) in sys.argv[1:]: estampa(n, *c)
