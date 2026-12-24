"""Make the Italian guest handout with the six walking links from the lesson."""

import json
import subprocess
import sys
from pathlib import Path

import fitz
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
WIDTH, HEIGHT = 420, 842
PAPER, GREEN, INK, FADED = "#FAF8F2", "#134B40", "#1D3835", "#495F57"
ROUTES = [
    ("Lungo il lago Hoàn Kiếm", GREEN, "#E0EFE7", [
        ("Tuệ An", "6:30", "Da Hàng Trống prendete via Báo Khánh verso il lago. Al 14B provate i bánh cuốn, sottili sfoglie di riso cotte al vapore."),
        ("Café Đinh", "7:00", "Al lago girate a sinistra su Lê Thái Tổ. Tenete il lago sulla destra e superate piazza Đông Kinh Nghĩa Thục. Al 13 di via Đinh Tiên Hoàng provate il caffè all’uovo."),
        ("Rientro in hotel", "", "Tornate lungo il lago, questa volta con l’acqua alla vostra sinistra. Riprendete via Báo Khánh fino a Hàng Trống. L’hotel è al numero 92–94."),
    ]),
    ("Verso la cattedrale", "#843E22", "#F9E9D9", [
        ("Phở 10", "6:00", "Da Hàng Trống seguite via Nhà Thờ fino alla cattedrale di San Giuseppe. Girate a destra in via Lý Quốc Sư. Al numero 10 potete gustare il phở di manzo."),
        ("Loading T", "8:00", "Girate a sinistra in via Chân Cầm. Al numero 8 salite al primo piano per un caffè all’uovo."),
        ("Rientro in hotel", "", "Tornate alla cattedrale e ripercorrete via Nhà Thờ fino a Hàng Trống. L’hotel è al numero 92–94."),
    ]),
]


def build(dest):
    if dest.exists():
        raise FileExistsError(dest)
    routes = json.loads(subprocess.check_output(
        ["node", "-p", "JSON.stringify(require('./hanoi-transfer.js').breakfast)"], cwd=ROOT
    ))
    fonts = Path("/usr/share/fonts/truetype/noto")
    for key, name in [("body", "Sans-Regular"), ("bold", "Sans-Bold"), ("title", "Serif-Bold")]:
        pdfmetrics.registerFont(TTFont(key, fonts / f"Noto{name}.ttf"))
    c = Canvas(str(dest), pagesize=(WIDTH, HEIGHT))
    c.setTitle("Colazione ad Hanoi · Due passeggiate da The Oriental Jade")
    c.setAuthor("Italiano Master")

    def box(x, y, w, h, color, radius=0):
        c.setFillColor(HexColor(color))
        c.roundRect(x, HEIGHT-y-h, w, h, radius, stroke=0, fill=1)

    def line(x, y, value, size, color, font="body", right=False):
        width = pdfmetrics.stringWidth(value, font, size)
        start = x-width if right else x
        assert 0 <= start and start + width < WIDTH and 0 < y < HEIGHT, value
        c.setFillColor(HexColor(color))
        c.setFont(font, size)
        c.drawString(start, HEIGHT-y, value)

    box(0, 0, WIDTH, HEIGHT, PAPER)
    box(0, 0, WIDTH, 151, GREEN)
    line(20, 25, "HÀ NỘI    /    DUE PASSEGGIATE A PIEDI", 10.5, "#F2D7A1", "bold")
    line(20, 60, "Colazione ad Hanoi", 27, PAPER, "title")
    line(20, 85, "The Oriental Jade Hotel  ·  92–94 Hàng Trống", 13, PAPER, "bold")
    line(20, 109, "Il check-in è dalle 14:00. Se la camera non è pronta,", 13, PAPER)
    line(20, 127, "potete lasciare i bagagli in hotel e scegliere un itinerario.", 13, PAPER)
    line(20, 173, "Toccate «Mappa» per aprire la singola tappa in Google Maps.", 12, FADED)
    y = 190
    expected = []
    assert len(routes) == len(ROUTES)
    for i, (title, color, tint, stages) in enumerate(ROUTES):
        route = routes[i]
        assert len(route["legs"]) == len(stages)
        box(17, y, 386, 34, tint, 6)
        box(22, y+4, 26, 26, color, 5)
        line(30, y+22, "AB"[i], 13, "#FFFFFF", "bold")
        line(59, y+23, title, 17, color, "title")
        y += 43
        for j, (name, opens, directions) in enumerate(stages):
            if opens:
                assert route["stops"][j][0] == name
                assert opens.replace(":00", "h").replace(":", "h") in route["title"]
            href = route["legs"][j]["href"]
            expected.append(href)
            box(320, y, 81, 25, color, 6)
            line(332, y+17, "Mappa  ›", 12.3, "#FFFFFF", "bold")
            c.linkURL(href, (317, HEIGHT-y-27, 404, HEIGHT-y+2), relative=0, thickness=0)
            line(21, y+17, f"{j+1}   {name}", 14, color, "bold")
            if opens:
                line(304, y+17, "dalle " + opens, 12, color, "bold", True)
            y += 42
            for row in simpleSplit(directions, "body", 12.8, 378):
                line(21, y, row, 12.8, INK)
                y += 17
            y += 1
        y += 5
    assert y <= HEIGHT-35, y
    box(0, HEIGHT-36, WIDTH, 36, "#EDEAE1")
    line(20, HEIGHT-14, "Gli orari sono indicativi. Verificateli prima di uscire.", 11.7, FADED)
    c.save()
    with fitz.open(dest) as doc:
        assert len(doc) == 1 and len(set(expected)) == 6
        assert [link["uri"] for link in doc[0].get_links()] == expected
        for r in ("The Oriental Jade", "14:00", "Tuệ An", "Café Đinh", "Phở 10", "Loading T"):
            assert r in doc[0].get_text()


if __name__ == "__main__":
    build(Path(sys.argv[1]))
