"""Menghapus garis miring pada angka nol di font Atkinson Hyperlegible Next.

Angka nol bergaris bisa terbaca sebagai 8 pada nominal rupiah. Dua kontur dalam
(kiri bawah dan kanan atas garis) disambung menjadi satu oval dari titik yang sama,
sehingga semua ketebalan huruf tetap bekerja.

Pakai: pip install fonttools brotli
       python3 tools/plain-zero.py masukan.woff2 keluaran.woff2
"""
import sys

from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates

src, dst = sys.argv[1:3]
font = TTFont(src)
glyf, gvar = font["glyf"], font["gvar"]
for name in ("zero", "zero.tf"):
    g = glyf[name]
    g.expand(glyf)
    if g.isComposite():
        continue  # memakai bentuk `zero` yang sudah diperbaiki
    ends = list(g.endPtsOfContours)
    a, b, c = ends
    if (b - a, c - b) != (11, 12):
        sys.exit(f"{name}: bentuk tidak dikenal, font mungkin sudah berubah")
    left = list(range(a + 1, b + 1))
    right = list(range(b + 1, c + 1))
    order = list(range(a + 1)) + left[4:] + left[:4] + right[1:] + right[:1]
    phantom = [c + 1 + i for i in range(4)]
    coords, _ = glyf._getCoordinatesAndControls(name, font["hmtx"].metrics)
    for tv in gvar.variations[name]:
        tv.calcInferredDeltas(coords, ends)
        tv.coordinates = [tv.coordinates[i] for i in order + phantom]
    g.coordinates = GlyphCoordinates([g.coordinates[i] for i in order])
    g.flags = bytearray(g.flags[i] for i in order)
    g.endPtsOfContours = [a, c]
    g.numberOfContours = 2
    # Instruksi hinting lama menunjuk ke nomor titik lama.
    if hasattr(g, "program"):
        g.program.fromBytecode(b"")
for rec in font["name"].names:
    if rec.nameID in (1, 4, 16):
        rec.string = str(rec) + " Plain Zero"
font.flavor = "woff2"
font.save(dst)
