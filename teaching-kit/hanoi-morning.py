"""A bilingual rehearsal sheet. Print only the spoken part of page 3."""

import json
import re
import subprocess
import sys
from pathlib import Path

import fitz
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]
W, H = A4
GREEN, SLATE, GOLD, CREAM = "#124D40", "#334541", "#94571D", "#FAF7EE"
M = 32
COL = (W - 2*M - 24)/2


def build(dest):
    if dest.exists():
        raise FileExistsError(dest)
    story = json.loads(subprocess.check_output(
        ["node", "-p", "JSON.stringify(require('./hanoi-transfer.js').story)"], cwd=ROOT
    ))
    version = re.search(r"PREFIX [+] 'v(\d+)'", (ROOT / "sw.js").read_text())[1]
    url = f"https://lizchuhong.github.io/italiano-master/?v={version}#tour-ha-noi-3012/doc-lien/airport/ha-noi"
    assert len(story) == 2
    for key, font in (("r", "Sans-Regular"), ("b", "Sans-Bold"), ("t", "Serif-Bold")):
        pdfmetrics.registerFont(TTFont(key, "/usr/share/fonts/truetype/noto/Noto"+font+".ttf"))
    c = Canvas(str(dest), pagesize=A4)
    c.setTitle("Một buổi sáng Hà Nội · Lời dẫn Việt – Ý trên xe")
    c.setAuthor("Italiano Master")

    def text(x, y, t, font="r", size=10, color=GREEN):
        assert x + pdfmetrics.stringWidth(t, font, size) <= W-M+1 and y < H-14, t
        c.setFillColor(HexColor(color))
        c.setFont(font, size)
        c.drawString(x, H-y, t)

    def band(x, y, w, h, color):
        c.setFillColor(HexColor(color))
        c.rect(x, H-y-h, w, h, fill=1, stroke=0)

    # Three natural pauses per language, without adding commentary to the script.
    blocks = []
    for row, boundaries in zip(story, [
        (("Nếu muốn đi dạo", "Ăn phở xong"), ("Se vi va di fare", "E dopo il phở")),
        (("Năm 1010", "Còn tên Hà Nội"), ("Nel 1010", "E il nome Hà Nội")),
    ]):
        pair = []
        for t, (one, two) in zip(row[1:], boundaries):
            a, b = t.index(one), t.index(two)
            pair.append([t[:a].strip(), t[a:b].strip(), t[b:].strip()])
        blocks.append(list(zip(*pair)))

    for tenth in range(121, 99, -1):
        size = tenth/10
        lines = [[[simpleSplit(t, "r", size, COL) for t in pair] for pair in part] for part in blocks]
        count = sum(max(map(len, pair)) for part in lines for pair in part)
        leading = (H-139-58-2*39-6*8)/count
        if leading >= size*1.30:
            break
    else:
        raise ValueError("Review page fit after editing the script")

    band(0, 0, W, 104, CREAM)
    band(0, 0, W, 5, GREEN)
    text(M, 30, "ĐÓN KHÁCH    /    NỘI BÀI   ›   THE ORIENTAL JADE", "b", 9.4, GOLD)
    text(W-123, 30, "VIỆT   /   ITALIANO", "b", 9.2)
    text(M, 64, "Một buổi sáng Hà Nội", "t", 25)
    text(M, 87, "Lời dẫn trên xe    ·    Đón đoàn khoảng 6h    ·    Nhận phòng từ 14h", "r", 11, SLATE)
    xs = [M, M+COL+24]
    text(xs[0], 125, "TIẾNG VIỆT", "b", 9.6, SLATE)
    text(xs[1], 125, "ITALIANO", "b", 9.6)
    top = 139
    for i, title in enumerate(["Dạo hồ và thử cà phê trứng", "Từ mặt hồ đến tên Hà Nội"]):
        band(M, top, W-2*M, 25, "#E9F2ED")
        text(M+9, top+17, f"0{i+1}", "b", 10, GOLD)
        text(M+36, top+17, title, "b", 12)
        top += 39
        for pair in lines[i]:
            for j, words in enumerate(pair):
                for n, t in enumerate(words):
                    text(xs[j], top + n*leading, t, "r", size, [SLATE, GREEN][j])
            top += max(map(len, pair))*leading+8
    band(M, H-51, W-2*M, 1, "#C8D6CE")
    for j, title in enumerate(["Nghe từ đầu  ›", "Nghe riêng chuyện Hà Nội  ›"]):
        text(xs[j], H-28, title, "b", 10.6)
        c.linkURL(url+("~1" if j else ""), (xs[j], 16, xs[j]+COL, 47), relative=0, thickness=0)
    c.save()
    with fitz.open(dest) as pdf:
        assert len(pdf) == 1 and [x["uri"] for x in pdf[0].get_links()] == [url, url+"~1"]
        for x in xs:
            col_text = pdf[0].get_text(clip=fitz.Rect(x-1, 132, x+COL+1, H-50), sort=True)
            for row in story:
                assert "".join(row[1+xs.index(x)].split()) in "".join(col_text.split())


if __name__ == "__main__":
    build(Path(sys.argv[1]))
