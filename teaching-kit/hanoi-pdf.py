"""Export the full Hanoi reader to A4 and check all bilingual text and navigation."""

import argparse, json, collections, unicodedata, re, subprocess
from pathlib import Path
import fitz
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.colors import HexColor
from reportlab.pdfbase import pdfmetrics as m
from reportlab.pdfbase.ttfonts import TTFont
from urllib.parse import quote

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("output", type=Path)
parser.add_argument("--fonts", default="/usr/share/fonts/truetype/noto", type=Path)
args = parser.parse_args()
out = str(args.output)
root = Path(__file__).resolve().parents[1]
source = """
const {pagination}=require('./hanoi-continuous.js');
const {serviceNotes}=require('./hanoi-transfer.js');
const rows=pagination.pages.map(({c,k,p,page,line,part})=>({chapter:c.title,id:c.id,k,p,page,line,part}));
const version=require('node:fs').readFileSync('sw.js','utf8').match(/PREFIX [+] 'v([0-9]+)'/)[1];
console.log(JSON.stringify({rows,serviceNotes,version}));
"""
data = json.loads(subprocess.check_output(["node", "-e", source], cwd=root))
version = data["version"]
rows = data["rows"]
for name, fn in [
    ("r", "NotoSans-Regular"),
    ("b", "NotoSans-Bold"),
    ("s", "NotoSerif-Bold"),
]:
    m.registerFont(TTFont(name, str(args.fonts / (fn + ".ttf"))))
W, H = A4
M = 34
R = W - M
dark = "#163832"
green = "#006553"
ink = "#1C2E31"
muted = "#48605E"
brick = "#A44325"
rule = "#C1D4CD"

chapters = {}
pages = collections.defaultdict(list)
head = ""
for r in rows:
    if r["k"] == 0:
        head = ""
    if r["p"][1]:
        head = r["p"][1]
    r["head"] = head
    pages[r["page"]].append(r)
    chapters.setdefault(r["id"], [r["chapter"], r["page"], r["page"]])[2] = r["page"]
assert len(rows) == 232 and len(chapters) == 12 and list(pages) == list(range(2, 77))
c = canvas.Canvas(out, pagesize=A4, pageCompression=1)
c.setTitle("Thuyết minh Hà Nội | Song ngữ Việt – Ý · 76 trang")
c.setAuthor("Italiano Master")
c.setSubject("Đón đoàn, thuyết minh tại 10 điểm ở Hà Nội và chào tạm biệt")


def write(x, y, t, sz, font="r", color=ink, right=False):
    c.setFillColor(HexColor(color))
    c.setFont(font, sz)
    if right:
        x -= m.stringWidth(t, font, sz)
    assert (
        x + m.stringWidth(t, font, sz) < W - 18 and x >= 18 and y > 12 and y < H - 16
    ), (x, y, t)
    c.drawString(x, H - y, t)


def line(y, x0=M, x1=R, color=rule, w=0.5):
    c.setStrokeColor(HexColor(color))
    c.setLineWidth(w)
    c.line(x0, H - y, x1, H - y)


def linkarea(x, y, x2, y2):
    return (x, H - y2, x2, H - y)


def folio(n):
    line(H - 44)
    if n > 1:
        write(M, H - 24, "MỤC LỤC", 8.5, "b", green)
        c.linkRect(
            "", "p1", linkarea(M, H - 42, M + 60, H - 13), relative=0, thickness=0
        )
        r = pages[n][0]
        url = (
            "https://lizchuhong.github.io/italiano-master/?v="
            + version
            + "#tour-ha-noi-3012/doc-lien/"
            + r["id"]
            + "/"
            + quote(r["part"], safe="~+")
        )
        write(M + 72, H - 24, "Mở trang này trong bài học", 8.8, "r", muted)
        c.linkURL(
            url, linkarea(M + 68, H - 42, M + 199, H - 13), relative=0, thickness=0
        )
    else:
        write(M, H - 24, "ITALIANO MASTER     /     HÀ NỘI", 8.5, "b", green)
    write(R, H - 24, str(n) + "   /   76", 9, "b", dark, True)


def marker(i):
    return "ĐÓN ĐOÀN" if i == 0 else ("KẾT TOUR" if i == 11 else "ĐIỂM %02d" % i)


c.bookmarkPage("p1")
c.addOutlineEntry("Mục lục", "p1")
line(33, color=green, w=3)
write(M, 60, "ITALIANO MASTER     /     BẢN ĐẦY ĐỦ", 10, "b", green)
write(R, 60, "VIỆT  /  Ý", 10, "b", brick, True)
write(M, 120, "Thuyết minh Hà Nội", 36, "s", dark)
write(
    M,
    155,
    "Đón khách tại Nội Bài, dẫn đoàn qua 10 điểm và chào tạm biệt",
    14,
    "r",
    muted,
)
write(M, 199, "Mục lục", 17, "s", dark)
write(R, 199, "TRANG", 9, "b", muted, True)
for i, (ident, (title, first, last)) in enumerate(chapters.items()):
    y = 216 + i * 39
    line(y)
    write(M, y + 24, marker(i), 9, "b", brick if i in [0, 11] else green)
    write(M + 93, y + 25, title, 12.1, "b", ink)
    write(
        R,
        y + 24,
        str(first) if first == last else f"{first}–{last}",
        11.5,
        "b",
        green,
        True,
    )
    c.linkRect("", f"p{first}", linkarea(M, y, R, y + 38), relative=0, thickness=0)
line(684)
write(M, 718, f"Cách luyện với {len(rows)} cặp đoạn", 12, "b", dark)
for j, t in enumerate(
    [
        "Đọc phần Việt, che phần Ý và thử nói theo cách của bạn. Sau đó đối chiếu với lời mẫu.",
        "Bấm vào tên bài để đến trang đầu. Dùng liên kết ở chân trang để nghe trong ứng dụng.",
        "Xem lịch tối 29/12 ở trang 2 và phần tặng SIM ở trang 4. Tên người và giờ sáng là ví dụ.",
    ]
):
    write(M, 740 + j * 17, t, 10.3, "r", muted)
folio(1)
c.showPage()


def wrap(s, sz):
    lines = []
    s1 = ""
    width = R - M - 29
    for word in s.split():
        test = (s1 + " " + word).strip()
        if m.stringWidth(test, "r", sz) > width:
            lines.append(s1)
            s1 = word
        else:
            s1 = test
    lines.append(s1)
    return lines


def layout(arr, size, leading):
    blocks = []
    for a in arr:
        lines = [wrap(a["p"][i], size) for i in (2, 3)]
        height = 21 + sum(map(len, lines)) * leading + 5
        blocks.append((a, lines, height))
    return blocks, sum(b[-1] for b in blocks)


sizes = []
for pn, arr in pages.items():
    r = arr[0]
    idx = list(chapters).index(r["id"])
    title = r["chapter"]
    c.bookmarkPage("p" + str(pn))
    if r["k"] == 0:
        c.addOutlineEntry(title, "p" + str(pn))
    write(M, 34, marker(idx), 9, "b", brick)
    write(R, 34, "HÀ NỘI    /    VIỆT – Ý", 9, "b", green, True)
    write(M, 64, title, 19.3, "s", dark)
    line(78, color=green, w=1.35)
    top = 87
    limit = H - 53
    if pn == 2:
        note_lines = [wrap(t, 9.2) for t in data["serviceNotes"]]
        limit -= 32 + sum(len(a) * 12 + 2 for a in note_lines)
        line(limit + 7, color=green)
        write(M, limit + 22, "Mẫu nhắn riêng cho dịch vụ", 10.6, "b", dark)
        y_note = limit + 36
        for group in note_lines:
            for text in group:
                write(M, y_note, text, 9.2, "r", ink)
                y_note += 12
            y_note += 2
    space = limit - top
    for tenth in range(120, 94, -1):
        size = tenth / 10
        lead = size * 1.31
        blocks, used = layout(arr, size, lead)
        if used + 10 * (len(arr) - 1) <= space:
            break
    else:
        raise Exception(pn)
    extra = space - used
    gap = min(28, 10 + (extra - 10 * (len(arr) - 1)) * 0.35 / (len(arr) - 1))
    more = min(
        size * 0.155,
        (space - used - gap * (len(arr) - 1))
        / sum(len(l[0]) + len(l[1]) for _, l, h in blocks),
    )
    lead += more
    sizes.append(size)
    y = top
    for j, (a, pair, h) in enumerate(blocks):
        if j:
            line(y - gap / 2 + 1, x0=M)
        label = a["head"] + ("  ·  tiếp" if not a["p"][1] else "")
        write(M, y + 11, "%02d" % a["line"], 9.4, "b", brick)
        write(M + 29, y + 11, label, 10.5, "b", dark)
        y += 21
        for k, ls in enumerate(pair):
            write(M, y + size, ("VI", "IT")[k], 8.4, "b", muted if not k else green)
            for t in ls:
                write(M + 29, y + size, t, size, "r", ink if not k else green)
                y += lead
            if k == 0:
                y += 5
        y += gap
    assert y - gap <= limit + 0.01, (pn, y - gap, limit)
    folio(pn)
    c.showPage()
c.save()
doc = fitz.open(out)
assert len(doc) == 76
print(
    "pages",
    len(doc),
    "bookmarks",
    len(doc.get_toc()),
    "font",
    min(sizes),
    sum(sizes) / len(sizes),
    max(sizes),
)
norm = lambda s: re.sub(r"\s+", "", unicodedata.normalize("NFC", s))
for pn, arr in pages.items():
    p = doc[pn - 1]
    tx = norm(p.get_text())
    assert len(p.get_links()) == 2
    for a in arr:
        for val in a["p"][2:]:
            assert norm(val) in tx, (pn, val[:25])
assert [int(l["page"]) for l in doc[0].get_links()] == [
    ch[1] for ch in chapters.values()
]
assert all(norm(line) in norm(doc[1].get_text()) for line in data["serviceNotes"])
print(
    "Verified",
    len(rows),
    "pairs on the expected pages, table of contents and supplier notes.",
)
