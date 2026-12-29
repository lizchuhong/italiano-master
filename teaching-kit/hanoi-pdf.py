"""Build the interactive Hanoi study book and review booklet from the web lessons."""

import argparse
import json
import re
import subprocess
from collections import defaultdict
from io import BytesIO
from pathlib import Path
from tempfile import NamedTemporaryFile
from urllib.parse import quote

from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont

from hanoi_forms import finish, verify, previous_values

ROOT = Path(__file__).resolve().parents[1]
NAMES = {"full": "Ha-Noi-76-trang-co-danh-dau.pdf", "brief": "Ha-Noi-So-doc-theo-ngay-Viet-Y.pdf"}
# Keep the reading keys stable even when a printed cue is reworded.
LEGACY_HEADINGS = {
    "square/1": "Đường Hùng Vương · toàn cảnh",
    "square/2": "Cột cờ · kể tại chỗ về 48 Hàng Ngang",
    "square/4": "Cùng vị trí · lễ chuyển giao được thuật lại",
    "mausoleum/1": "Từ quảng trường · bệ, cột, mái",
    "mausoleum/2": "Cùng vị trí · nhìn mặt trước và hình dung bản thiết kế",
    "mausoleum/3": "Cùng vị trí · từ nền lên mái, mốc thi công",
    "one-pillar/4": "Cùng vị trí · chuông Quy Điền trong sử liệu"
}

PRINT_CUES = {
    "temple/1d~2": "Một người thầy trong ký ức",
    "temple/2b~1": "Khung cửa mở sang sân kế tiếp",
    "temple/2b~2": "Đôi cá chép trên nóc Đại Trung",
    "temple/2b~3": "Từ đường cong của đất nung đến nét chữ",
    "temple/3b~2": "Vì sao Hà Nội chọn hình Khuê Văn Các?",
    "temple/3b~3": "Từ ô cửa tròn đến bầu trời dưới nước",
    "temple/4b~1": "Tên làng bên tên người đỗ",
    "temple/4b~2": "Ba mốc của vườn bia",
    "temple/4b+~1": "Ba người đứng đầu khoa Nhâm Tuất",
    "temple/4b+~2": "Tìm quê các vị tiến sĩ trên bản đồ hôm nay",
    "temple/4b+~3": "Vì sao Nguyễn Trực chưa từng thấy bia ghi tên mình?",
    "temple/5d~1": "Điều ta còn nhớ về thầy",
    "academy/1~2": "Kỳ thi có trước trường học",
    "academy/1~4": "Vì sao gọi Quốc Tử Giám là trường đại học đầu tiên?",
    "academy/3~1": "Từ trường làng Huỳnh Cung đến triều đình",
    "academy/3~2": "Lời can vua và quyết định rời quan trường",
    "academy/3+~1": "Khi người thầy không tiếp học trò cũ",
    "academy/3+~2": "Lời đáp cho hai chữ tài và đức",
    "academy/4b~2": "Mười năm sau ngày Nguyễn Trực qua đời",
    "academy/5~1": "Khi triều đình chuyển vào Huế",
    "academy/5~2": "Ngôi trường ở lại Hà Nội",
    "academy/5~3": "Học trò hôm nay",
    "square/1~2": "Từ cửa thành Thăng Long đến vòng xuyến Puginier",
    "square/1~3": "Cái tên từ Thanh Hóa",
    "square/2~2": "Từ bản yêu sách ở Versailles đến hội nghị năm 1930",
    "square/2~3": "Trở về Pác Bó và những ngày ở 48 Hàng Ngang",
    "square/2~5": "Căn gác nơi chuẩn bị cho ngày Độc lập",
    "square/3~2": "Từ quyền con người đến quyền của các dân tộc",
    "square/3~3": "“Tôi nói đồng bào nghe rõ không?”",
    "square/3~4": "Hai chữ “đồng bào”",
    "square/4~2": "Huế, chiều 30 tháng 8 năm 1945",
    "square/4~3": "Từ buổi lễ ở Hà Nội đến những năm đất nước chia cắt",
    "square/4+~1": "Cuộc hẹn của một gia đình Hà Nội",
    "square/4+~3": "Khi con cháu cùng trở lại",
    "square/5~2": "Hai ngày 2 tháng 9 cách nhau hai mươi bốn năm",
    "square/5~3": "Từ lễ truy điệu đến ngày khởi công",
    "mausoleum/1~2": "Tâm nguyện trong Di chúc và quyết định gìn giữ thi hài",
    "mausoleum/1~4": "Lăng, bảo tàng và ngôi nhà bên ao",
    "mausoleum/2~2": "Việt Nam và Liên Xô cùng tìm giải pháp cho khí hậu nhiệt đới",
    "mausoleum/2~3": "Những bản vẽ được đưa đi triển lãm",
    "mausoleum/2~4": "Góp ý từ gần xa",
    "mausoleum/2~6": "Ai chọn phương án cuối cùng?",
    "mausoleum/3~1": "Sáu mươi ngày đêm đào móng",
    "mausoleum/3~3": "Từ mái Lăng đến từng nét chữ",
    "mausoleum/4~2": "Hai lá cờ bằng đá Thanh Hóa",
    "mausoleum/4~3": "Lời Bác, chữ ký và những cánh cửa gỗ",
    "mausoleum/4+~2": "Đá cẩm thạch Hà Tây",
    "mausoleum/5~1": "Những món quà bén rễ bên Lăng",
    "mausoleum/5~2": "Tre, vạn tuế và lời dặn trước khi viếng",
    "mausoleum/5~4": "Người thợ từng dựng nhà cho Bác",
    "stilt-house/1b~2": "Một nếp nhà từ Việt Bắc",
    "stilt-house/2~2": "Mấy chiếc kẹo trong túi áo ông Khiêm",
    "stilt-house/2~3": "Những vị khách nhỏ của Bác",
    "stilt-house/2~4": "Hàng ghế dành cho các cháu",
    "stilt-house/3~2": "Một phòng làm việc mở ra khu vườn",
    "stilt-house/3~3": "Chiếc bàn họp dưới gầm sàn",
    "stilt-house/4~2": "Hai tấm ảnh trên ngăn cao nhất",
    "stilt-house/4~4": "Người con nhìn ảnh nơi cha yên nghỉ",
    "stilt-house/4+~2": "Nhà sàn trong thơ Tố Hữu",
    "stilt-house/4+~3": "Một ngôi nhà vừa trên phong bì",
    "stilt-house/5~1": "Hai góc nhìn trong bộ tem năm 2023",
    "stilt-house/5~2": "Hai ngày 17 tháng 5 cách nhau 65 năm",
    "stilt-house/5~3": "Hai mái nhà soi bóng nước",
    "one-pillar/1b~2": "Ba tên gọi của một nơi",
    "one-pillar/1b~4": "Đóa sen vươn lên từ mặt nước",
    "one-pillar/2~1": "Lời khuyên của nhà sư",
    "one-pillar/2~2": "Từ giấc mơ đến tượng Quan Âm",
    "one-pillar/3~1": "Nơi đá gặp gỗ",
    "one-pillar/3~2": "Khoảng trống dưới tòa sen",
    "one-pillar/3~4": "Đường cong của mái",
    "one-pillar/3+~1": "Đường kính cột so với bề ngang gian thờ",
    "one-pillar/3+~2": "Từ bờ hồ nhìn nghiêng qua mái",
    "one-pillar/4~2": "Quả chuông mang tên một thửa ruộng",
    "one-pillar/4~3": "Những lần tu sửa qua các triều đại",
    "one-pillar/5~1": "Diên Hựu thời Lý qua hình ảnh phục dựng",
    "one-pillar/5~2": "Từ đóa sen ở Diên Hựu đến chùa Trấn Quốc",
    "tran-quoc/1~2": "Hai chữ Trấn Quốc",
    "tran-quoc/1~3": "Những tên gọi qua các triều đại",
    "tran-quoc/1~4": "Lời cầu bình an",
    "tran-quoc/1~5": "Tuổi của chùa và tuổi của cổng",
    "tran-quoc/2~2": "Vì sao chùa rời bờ sông Hồng?",
    "tran-quoc/2~3": "Đảo Kim Ngư trước năm 1615",
    "tran-quoc/2~4": "Hai vai trò của nước",
    "tran-quoc/2+~2": "Khi Thăng Long tròn nghìn tuổi",
    "tran-quoc/4~2": "Mười một tầng và sáu mươi sáu pho tượng",
    "tran-quoc/4~4": "Đóa sen trên đỉnh tháp",
    "tran-quoc/3~2": "Từ Tiền đường đến Thượng điện",
    "tran-quoc/3~3": "Bia trong chùa khác bia ở Văn Miếu thế nào?",
    "tran-quoc/5~1": "Bồ Đề Đạo Tràng ở Ấn Độ",
    "tran-quoc/5~2": "Một chiếc lá tặng Hoàng hậu Bhutan",
    "hang-bac/1~1": "Một phố, một nghề",
    "hang-bac/1~2": "Chuyện cũ và mới trên biển hiệu",
    "hang-bac/1~3": "Ai đến phố bạc mà không mua trang sức?",
    "hang-bac/2~1": "Người cần bạc nén và người tìm quà",
    "hang-bac/2~2": "Vì sao người Pháp gọi đây là phố Đổi Tiền?",
    "hang-bac/2~3": "Từ cửa hiệu tìm về làng",
    "hang-bac/3~1": "Lưu Xuân Tín và người làng Châu Khê",
    "hang-bac/3~2": "Từ chiếc khay đến vành nhẫn",
    "hang-bac/4~2": "Nét chạm, sợi bạc và độ bóng",
    "hang-bac/4~3": "Nơi tưởng nhớ tổ nghề",
    "hang-bac/4+~2": "Từ đình chung đến gian thờ gia đình",
    "hang-bac/5~1": "Trò chuyện với người làm bạc",
    "hang-bac/5~2": "Nghệ nhân Nguyễn Chí Thành",
    "hang-bac/5~3": "Hẹn nhau trước khi ra hồ",
    "hoan-kiem/1~2": "Lục Thủy và màu nước",
    "hoan-kiem/1~3": "Tên hồ gợi chuyện luyện quân",
    "hoan-kiem/1~4": "Thanh gươm được trả cho ai?",
    "hoan-kiem/2~1": "Một thanh gươm cho mượn",
    "hoan-kiem/2~2": "Khi Rùa Vàng nhận lại gươm",
    "hoan-kiem/2~3": "Món đồ nhà vua buông xuống khi hòa bình trở lại",
    "hoan-kiem/3~2": "Hai góc chụp từ bờ hồ",
    "hoan-kiem/4~2": "Dải đất ven hồ trong hồ sơ quy hoạch",
    "hoan-kiem/4~3": "Tên phố và tiếng tàu điện",
    "hoan-kiem/4+~1": "Ánh điện và đường ray bên hồ",
    "hoan-kiem/4+~2": "Khi đường mới mở qua những ngôi chùa cũ",
    "hoan-kiem/5~1": "Phố đi bộ từ năm 2016",
    "hoan-kiem/5~2": "Khi đường phố nhường chỗ cho người đi bộ",
    "hoan-kiem/5~3": "Những trò chơi tuổi thơ",
    "hoan-kiem/5b~2": "Điểm hẹn bên bờ hồ",
    "ngoc-son/1b~1": "Ngọn bút trên đỉnh Độc Tôn",
    "ngoc-son/1b~2": "Ba chữ Tả Thanh Thiên",
    "ngoc-son/2b~2": "Ba con cóc đội nghiên",
    "ngoc-son/2b~3": "Nguyễn Văn Siêu và bài minh trên đá",
    "ngoc-son/3~1": "Mười lăm nhịp cầu",
    "ngoc-son/4~2": "Đình Trấn Ba",
    "ngoc-son/4+~1": "Từ gian hành lễ đến hậu cung",
    "ngoc-son/4+~2": "Hai hồ, hai nơi thờ tự",
    "ngoc-son/4b~1": "Từ chuyện học đến việc phụng sự đất nước",
    "ngoc-son/4b~2": "Trần Hưng Đạo và trận Bạch Đằng",
    "ngoc-son/5~2": "Rùa Hồ Gươm và Rùa Vàng trong truyền thuyết",
    "ngoc-son/5b~1": "Trở lại điểm hẹn trên bờ",
}

SOURCE = r"""
const exchangeUrl = require('./hanoi-history.js').airportExchange[2];
const {pagination} = require('./hanoi-continuous.js');
const {serviceNotes,walks,breakfast,evening,exchange} = require('./hanoi-transfer.js');
global.window = {HanoiTalks: require('./hanoi-talks.js')};
require('./hanoi-sprint.js');
const {days, split, plan, practice, defaultMinutes} = window.HanoiSprint;
const rows = book => book.map(({c,p,page,line,uid}) =>
  ({id:c.id,title:c.title,duration:c.duration,p,page,line,uid}));
const version = require('node:fs').readFileSync('sw.js','utf8').match(/PREFIX [+] 'v([0-9]+)'/)[1];
const schedule = days.map(day => {
  const {fresh=[], timed=[], reviewLinks=[]}=plan[day];
  return {day, fresh, timed, reviewLinks, times:split(day,defaultMinutes), targets:timed.map(practice)};
});
console.log(JSON.stringify({full:rows(pagination.pages),brief:rows(pagination.reviewPages),
  serviceNotes, exchange, exchangeUrl, walks, breakfast, intro:evening.directions.filter(c=>!walks.some(w=>w.cues.includes(c))), version, schedule}));
"""


def load():
    data = json.loads(subprocess.check_output(["node", "-e", SOURCE], cwd=ROOT))
    days = {a["day"]: a for a in data["schedule"]}
    if list(days) != list(range(23, 31)):
        raise ValueError("Review the dated PDF plan against hanoi-sprint.js")
    if not {"#tour-ha-noi-3012/doc-lien/airport/" + k for k in ("hanh-ly~doi-tien", "len-xe~toi", "ha-noi~ho", "ha-noi~nha-tho", "le-tan~sim", "le-tan~duong")} <= {
        href for _, href in days[29]["reviewLinks"]
    }:
        raise ValueError("Review the evening pickup prompts against the live plan")
    for d, a in days.items():
        t = a["times"]
        if d == 23:
            valid = t == {"review": 5, "learn": 5, "speak": 10}
        elif d < 29:
            timed = 15 * len(a["timed"])
            valid = (
                t["review"] == 15
                and t["learn"] == {24: 75, 25: 65, 26: 60, 27: 60, 28: 45}[d]
                and sum(t.values()) == 120
                and t.get("timed", 0) == timed
            )
        else:
            valid = t == (
                {"review": 5, "speak": 10, "close": 5} if d == 29 else {"review": 5, "speak": 5}
            )
        if not valid:
            raise ValueError(f"Check day {d} PDF time budget")
    return data


W, H = A4
M = 24
R = W - M
U = R - M
G = "#114836"
D = "#213C33"
L = "#4B655D"
B = "#8D4918"
A = "#B57927"
P = "#E5F1E9"
F = "#F2F7F4"
Y = "#FFF2D8"
Q = "#C7D9D0"
WHITE = "#FFFFFF"


def span(a, b):
    return str(a) if a == b else f"{a}–{b}"


def read_key(n, j):
    return f"read_{n:02d}_{j}"


def daydate(day):
    return f"{day}/12"


class Book:
    def __init__(self, data, edition):
        self.edition = edition
        self.brief = edition == "brief"
        self.total = 18 if self.brief else 76
        self.plan = {a["day"]: a for a in data["schedule"]}
        self.version = data["version"]
        host = f"https://lizchuhong.github.io/italiano-master/?v={self.version}"
        self.app = host + "#tour-ha-noi-3012/"
        self.notes = data["serviceNotes"]
        self.exchange = data["exchange"]
        self.exchange_url = data["exchangeUrl"]
        self.walks = data["walks"]
        self.breakfast = data["breakfast"]
        self.route_parts = [data["intro"]] + [leg["cues"] for leg in self.walks]
        self.past_checks = set()
        self.pages = defaultdict(list)
        self.ranges = {}
        self.full_ranges = {}
        self.read_ids = {}
        self.legacy_headings = {}
        self.fields = defaultdict(list)
        self.sizes = []
        for r in data["full"]:
            self.full_ranges.setdefault(r["id"], [r["page"], r["page"]])[1] = r["page"]
        head = ""
        for r in data[edition]:
            n = r["page"]
            self.ranges.setdefault(r["id"], [n, n])[1] = n
            if r["p"][1]:
                head = r["p"][1]
            r["heading"] = r["p"][1] or head + "  ·  tiếp"
            # Untagged first editions used the landmark and a continuation marker.
            if self.brief:
                old = "Từ bệ đá lên mái" if r["uid"] == "mausoleum/1" else head
            else:
                old = LEGACY_HEADINGS.get(r["uid"].split("~")[0], head)
            self.legacy_headings[read_key(n, r["line"])] = old if r["p"][1] else old + "  ·  tiếp"
            if not self.brief and not r["p"][1]:
                r["heading"] = PRINT_CUES[r["uid"]]
            self.pages[n].append(r)
            self.read_ids[read_key(n, r["line"])] = r["uid"]
        self.runs = {
            key: (d, host + target["href"])
            for d, a in self.plan.items()
            for key, target in zip(a["timed"], a["targets"], strict=True)
        }
        study_days = {"airport": 24, "closing": 28}
        study_days.update({key: d for d, a in self.plan.items() for key in a["fresh"]})
        self.dates = {n: study_days[rows[0]["id"]] for n, rows in self.pages.items()}
        self.sessions = {d: [n for n in self.pages if self.dates[n] == d] for d in range(24, 29)}
        # The condensed prompts below mention specific pages. Fail closed on a changed route.
        if (
            list(self.ranges) != list(TITLES)
            or list(self.runs) != list(TITLES)[1:-1]
            or list(self.pages) != list(range(2, 18 if self.brief else 77))
            or len(set(self.read_ids.values())) != len(data[edition])
            or list(self.ranges.values()) != (BRIEF_RANGES if self.brief else FULL_RANGES)
            or list(self.dates[n] for n, _ in self.ranges.values())
            != [24, 24, 24, 25, 25, 25, 26, 26, 27, 27, 28, 28]
            or [d for d, _ in self.runs.values()] != [24, 25, 25, 26, 26, 27, 27, 28, 28, 28]
        ):
            raise ValueError("Check chapter order, printed ranges and the compact daily prompts")
        self.openings = {}
        self.profiles = {}
        if not self.brief:
            items = json.loads(Path(__file__).with_name("hanoi-openings.json").read_text(encoding="utf-8"))
            if [(a["id"], a["page"]) for a in items] != [(k, self.ranges[k][0]) for k in self.runs]:
                raise ValueError("Update historical openings to match the route and page breaks")
            self.openings = {a["id"]: a for a in items}
            people = json.loads(Path(__file__).with_name("hanoi-people.json").read_text(encoding="utf-8"))
            for person in people:
                page, start = person["page"], person["chapter"]
                if page in self.profiles or not start < page <= self.ranges[self.pages[start][0]["id"]][1]:
                    raise ValueError("Check the location of " + person["name"])
                self.profiles[page] = person
        self.raw = BytesIO()
        self.c = Canvas(self.raw, pagesize=A4, pageCompression=1)
        self.c.setTitle(
            ("Hà Nội · Sổ ôn nhanh" if self.brief else "Hà Nội · Bài đọc đầy đủ")
            + f" · Việt – Ý · v{self.version}"
        )
        self.c.setAuthor("Italiano Master")
        self.c.setSubject("Lịch học, đánh dấu tiến độ và luyện dẫn tour 23–30/12/2026")

    @property
    def expected(self):
        fields = set(self.read_ids) | {"where_page", "where_part"}
        fields.update(f"{kind}_{day}" for kind in ("review", "speak") for day in self.plan)
        fields.update(f"page_{n:02d}" for n in self.pages)
        if self.brief:
            fields.update(f"{kind}_{i:02d}" for kind in ("minutes", "run") for i in range(1, 11))
        return fields

    def date_url(self, d):
        return self.app + "lich/" + str(d)

    def lesson_url(self, row):
        return self.app + ("tom-tat/" if self.brief else "doc-lien/") + quote(row["uid"], safe="/~+")

    def begin(self, n, title, level=0):
        self.n = n
        self.c.bookmarkPage(f"p{n}")
        self.c.addOutlineEntry(title, f"p{n}", level=level)

    def target(self, where, x, y, w, h):
        rect = (x, H - y - h, x + w, H - y)
        if isinstance(where, int):
            self.c.linkRect("", f"p{where}", rect, relative=0, thickness=0)
        else:
            self.c.linkURL(where, rect, relative=0, thickness=0)

    def box(self, x, y, w, h, clr, rounding=0):
        self.c.setFillColor(HexColor(clr))
        self.c.roundRect(x, H - y - h, w, h, rounding, fill=1, stroke=0)

    def rule(self, x, y, x2=R, clr=Q, weight=0.55):
        self.c.setStrokeColor(HexColor(clr))
        self.c.setLineWidth(weight)
        self.c.line(x, H - y, x2, H - y)

    def put(self, x, y, t, f="r", sz=10, col=D, align="left", mx=None):
        if mx:
            sz = min(sz, mx / pm.stringWidth(t, f, 1))
        w = pm.stringWidth(t, f, sz)
        if align == "right":
            x -= w
        if align == "center":
            x -= w / 2
        if sz < 7.85 or x < 12 or x + w > W - 12 or y < 10 or y > H - 12:
            raise ValueError((self.n, t, sz, x, y))
        self.c.setFillColor(HexColor(col))
        self.c.setFont(f, sz)
        self.c.drawString(x, H - y, t)
        return w

    def check(self, name, x, y, tip, size=13):
        self.fields[re.sub(r"^(map|foot)_", "page_", name)].append(self.n)
        self.c.acroForm.checkbox(
            name=name,
            tooltip=tip,
            checked=False,
            x=x,
            y=H - y - size,
            size=size,
            buttonStyle="check",
            shape="square",
            borderWidth=0.85,
            fillColor=HexColor(WHITE),
            borderColor=HexColor("#528173"),
            textColor=HexColor(G),
            annotationFlags="print",
            fieldFlags="",
        )

    def field(self, name, x, y, w, h, value, tip, limit=3):
        self.fields[name].append(self.n)
        self.c.acroForm.textfield(
            name=name,
            x=x,
            y=H - y - h,
            width=w,
            height=h,
            value=value,
            tooltip=tip,
            maxlen=limit,
            fontName="Helvetica-Bold",
            fontSize=11,
            fillColor=HexColor(WHITE),
            textColor=HexColor(G),
            borderColor=HexColor("#719285"),
            borderWidth=0.65,
            fieldFlags="",
            annotationFlags="print",
        )

    def draw(self):
        self.cover()
        for n, rows in self.pages.items():
            self.reading(n, rows)
        if self.brief:
            self.practice()
        self.c.save()
        self.raw.seek(0)

    def daily_table(self):
        # Resolve the same prompt to its own edition, including the 10 timed sessions.
        def jump(n):
            if not self.brief or n <= 5:
                return n
            if n <= 12:
                return 6
            if 69 <= n <= 75:
                return 15 if n < 72 else 16
            return next(
                self.ranges[key][0] for key, (low, high) in self.full_ranges.items() if low <= n <= high
            )

        def reference(match):
            a, b = match.groups()
            return span(jump(int(a)), jump(int(b or a)))

        result = {}
        for day, columns in DAILY.items():
            cells = []
            for column in columns:
                cells.append(
                    [
                        (
                            re.sub(r"{(\d+)(?:-(\d+))?}", reference, label),
                            jump(page) if page else self.date_url(day),
                        )
                        for label, page in column
                    ]
                )
            if 24 <= day <= 28:
                times = self.plan[day]["times"]
                cells[0].insert(
                    0,
                    (
                        f"Học {times['learn']}′" if day != 28 else f"Học và bù {times['learn']}′",
                        cells[0][0][1],
                    ),
                )
                cells[2][0] = (f"{times['speak']}′ " + cells[2][0][0], cells[2][0][1])
            for key in self.plan[day]["timed"]:
                first, last = self.ranges[key]
                cells[2].append((f"15′ {TITLES[key]} · tr. {span(first,last)}", first))
            result[day] = cells
        return result

    def cover(self):
        self.begin(1, "Lịch học và tiến độ")
        title = "Sổ ôn theo ngày" if self.brief else "Hà Nội · 10 bài thuyết minh"
        badge = "ÔN NHANH" if self.brief else "BẢN ĐẦY ĐỦ"
        self.put(
            M,
            22,
            f"HÀ NỘI   /   VIỆT – Ý    •    {badge}    •    v{self.version}    /    23–30.12.2026",
            "b",
            8.45,
            G,
        )
        self.put(M, 50, title, "t", 21, G)
        self.box(R - 204, 12, 204, 45, Y, 6)
        self.put(R - 194, 25, "LẦN SAU ĐỌC TIẾP TỪ", "b", 8.1, B)
        for name, label, x, v in [
            ("where_page", "Trang", R - 194, "3"),
            ("where_part", "Đoạn", R - 97, "1"),
        ]:
            self.put(x, 46, label, "b", 9.6, G)
            self.field(name, x + 35, 30, 39, 21, v, label + " sẽ đọc tiếp")
        self.put(M, 72, "24–28/12   •   2 buổi × 60 phút", "b", 10.15, G)
        self.put(
            R,
            72,
            "Buổi 1 · Ôn 15′, học 45′     /     Buổi 2 · Học phần còn lại và tự nói",
            "b",
            10.05,
            G,
            "right",
        )
        self.put(
            M,
            89,
            ("Nhấn ngày để mở app, nhấn tên bài để đọc. Số trang thuộc sổ này. Tích Ôn và Nói khi tập xong."
             if self.brief else "Ôn nhanh · Nhấn Văn Miếu ở dòng 24/12, đọc MỞ LỜI rồi nhấn Điểm tiếp. Khung NHÂN VẬT nằm trong từng bài."),
            "r",
            9.6,
            L,
            mx=U,
        )
        x0, x1, x2, x3 = M + 5, M + 48, M + 182, M + 311
        cx1, cx2 = R - 42, R - 14
        self.box(M, 98, U, 23, G, 3)
        for x, t in [
            (x0, "NGÀY"),
            (x1, "TRA NHANH / TRANG" if self.brief else "BÀI HỌC / TRANG"),
            (x2, "ÔN LẠI"),
            (x3, "LUYỆN NÓI TIẾNG Ý"),
        ]:
            self.put(x, 113, t, "b", 8.5, WHITE)
        for x, t in [(cx1, "ÔN"), (cx2, "NÓI")]:
            self.put(x, 113, t, "b", 8.3, WHITE, "center")
        h = 59.2
        for d, columns in self.daily_table().items():
            y = 121 + (d - 23) * h
            if d % 2:
                self.box(M, y, U, h, F)
            if d >= 29:
                self.box(M, y, 43, h, Y)
            self.put(x0, y + 26, daydate(d), "b", 9.45, B)
            self.put(x0, y + 42, str(sum(self.plan[d]["times"].values())) + "′", "r", 9, L)
            self.rule(x0, y + 28, x0 + 26, A)
            self.target(self.date_url(d), M, y + 1, 42, h - 2)
            for j, (x, rows, limit) in enumerate(
                zip([x1, x2, x3], columns, [x2 - x1 - 7, x3 - x2 - 7, cx1 - x3 - 12])
            ):
                for k, (txt, link) in enumerate(rows):
                    main = j == 0 and (k == 0 or 24 <= d <= 28)
                    timed = j == 2 and k >= len(rows) - len(self.plan[d]["timed"])
                    yline = y + h / 2 + 3.4 + (k - (len(rows) - 1) / 2) * 12.7
                    self.put(
                        x,
                        yline,
                        txt,
                        "b" if main or timed else "r",
                        9.45 if main else 9.3,
                        G if main else B if timed else D,
                        mx=limit,
                    )
                    self.target(link, x - 1, yline - 10, limit + 1, 12.3)
            for center, k, t in [(cx1, "review", "Đã ôn"), (cx2, "speak", "Đã luyện nói")]:
                self.check(f"{k}_{d}", center - 6.5, y + h / 2 - 6.5, t + " ngày " + daydate(d))
            self.rule(M, y + h)
        if self.past_checks:
            old = []
            for kind, label in [("review", "Ôn"), ("speak", "Nói")]:
                checked = [str(d) for d in range(20, 31) if f"{kind}_{d}" in self.past_checks]
                if checked:
                    old.append(label + " " + ", ".join(checked))
            reminder = "Lịch trước đã tích    /    " + "    •    ".join(old)
        else:
            reminder = "Đón đoàn · Tr. 2 đoạn 2 đổi tiền và phòng sớm, đoạn 4–5 lịch tối và ăn kiêng. Đọc tiếp tr. 3–4."
        self.put(M, 612, reminder, "b", 9.4, G, mx=U)
        self.put(
            M,
            635,
            (
                "10 LƯỢT TỰ DẪN    /    MỖI ĐIỂM 15 PHÚT"
                if self.brief
                else "ĐỌC LẠI VÀ TỔNG DUYỆT    /    27–30/12"
            ),
            "b",
            8.5,
            B,
        )
        self.put(
            R,
            635,
            "Ghi số phút ở trang 18  ›" if self.brief else "Xem hướng dẫn ở cuối trang 76  ›",
            "b",
            9.2,
            G,
            "right",
        )
        self.target(self.total, M, 621, U, 18)
        self.put(M, 656, "ĐÃ ĐỌC XONG TRANG", "b", 8.65, G)
        self.put(
            R,
            656,
            "Nhấn số trang để mở. Ô cạnh số trang và ô “Xong trang” dùng chung một dấu.",
            "r",
            9.05,
            L,
            "right",
        )
        if self.brief:
            for n in range(2, 18):
                j, i = divmod(n - 2, 8)
                x = M + U / 8 * i
                y = 663 + j * 26
                self.box(x, y, U / 8, 26, F if j == 0 else P)
                self.put(x + 28, y + 17, str(n), "b", 10, G, "right")
                self.target(n, x + 3, y + 2, 29, 22)
                self.check(f"map_{n:02d}", x + 36, y + 6, f"Đã đọc trang {n}", 14)
            self.put(
                M,
                736,
                "Học ý mới trong bản 76 trang. Dùng sổ này để nhớ tuyến và thử nói khi đã gấp bài.",
                "b",
                10,
                G,
                mx=U,
            )
            self.put(
                M,
                754,
                "Nếu còn dở bài đón đoàn, xem lịch tối ở trang 2, chuyện Hà Nội ở trang 3 và phần trao SIM ở trang 4.",
                "r",
                9.4,
                L,
                mx=U,
            )
            self.target(2, M, 741, 257, 18)
            self.target(3, M + 257, 741, 128, 18)
            self.target(4, M + 385, 741, U - 385, 18)
            self.put(
                M,
                772,
                "Ngày 28/12 dành 15 phút để bù một lượt thiếu hoặc sửa hai chỗ vấp. Mỗi lượt tự dẫn tính riêng.",
                "r",
                9.4,
                L,
                mx=U,
            )
        else:
            for n in range(2, 77):
                j, i = divmod(n - 2, 15)
                cw = U / 15
                x = M + cw * i
                y = 663 + j * 22.7
                if j % 2 == 0:
                    self.box(x, y, cw, 22.7, F)
                self.put(x + 15.2, y + 14.9, str(n), "b", 9.55, G, "right")
                self.target(n, x + 0.2, y + 1.3, 17.5, 19)
                self.check(f"map_{n:02d}", x + 18.5, y + 5, f"Đã đọc trang {n}", 12.8)
        self.put(
            M,
            792,
            "Sửa ô Trang và Đoạn khi dừng đọc. Lưu PDF đã điền để giữ dấu trên máy. Tiến độ trên app được lưu riêng.",
            "r",
            9.3,
            L,
            mx=U,
        )
        self.rule(M, 800)
        self.put(M, 817, "ITALIANO MASTER    /    HÀ NỘI", "b", 8.2, G)
        self.put(R, 817, f"01    /    {self.total}", "b", 9, G, "right")
        self.c.showPage()

    def panel(self, item, hi=None):
        width = (U - 34) / 2
        size, leading = (10.5, 13.45) if hi else (10.0, 12.3)
        lines = [simpleSplit(item[k], "r", size, width) for k in ("vi", "it")]
        bottom = 75 + leading * max(map(len, lines))
        self.box(M, 51, U, bottom - 51, Y if hi else F, 4)
        if hi:
            self.put(M + 9, 65, "MỞ LỜI", "b", 8.8, B)
            self.put(M + 58, 65, item["cue"], "b", 9.4, G, mx=U - 142)
            self.put(R - 9, 65, "Điểm tiếp  ›" if hi < 75 else "Kết tour  ›", "b", 9.1, B, "right")
            self.target(hi + 1, R - 78, 51, 78, 19)
        else:
            self.put(M + 9, 65, "NHÂN VẬT", "b", 8.8, B)
            self.put(M + 74, 65, item["name"] + "    /    " + item["dates"], "b", 9.4, G, mx=U-183)
            self.put(R - 9, 65, "‹  Về đầu điểm", "b", 9.1, B, "right")
            self.target(item["chapter"], R-94, 51, 94, 19)
        for x, column in zip((M + 9, M + 25 + width), lines):
            for i, text in enumerate(column):
                self.put(x, 81 + leading * i, text, "r", size, D)
        return bottom + 5

    def header(self, n, key, d, title):
        session = self.sessions[d]
        start, finish = session[0], session[-1]
        lo, hi = self.ranges[key]
        self.box(M, 10, 47, 18, G, 3)
        self.put(M + 23.5, 22.5, daydate(d), "b", 9.45, WHITE, "center")
        self.target(self.date_url(d), M, 9, 47, 20)
        label = (
            "TRỌN BUỔI"
            if start == finish
            else "BẮT ĐẦU" if n == start else "KẾT THÚC" if n == finish else "HỌC TIẾP"
        )
        self.put(
            M + 55,
            22.3,
            ("LỊCH HỌC · " if key == "airport" else "") + label + "   /   TRANG " + span(start, finish) + "    •    2 BUỔI × 60 PHÚT",
            "b",
            8.5,
            B if n in (start, finish) else G,
        )
        self.target(start, M + 52, 9, 246, 19)
        index = list(TITLES).index(key)
        section = (
            "ĐÓN ĐOÀN" if key == "airport" else "KẾT TOUR" if key == "closing" else f"ĐIỂM {index:02d}"
        )
        mode = "ÔN NHANH" if self.brief else "BẢN ĐỦ"
        self.put(
            R,
            22.3,
            f"{mode}    /    {section}    •    {n-lo+1}/{hi-lo+1}    /    v{self.version}",
            "b",
            8.5,
            L,
            "right",
        )
        self.put(M, 44, title, "t", 16.1, G, mx=U - 145)
        if key in self.runs:
            practice, href = self.runs[key]
            self.put(R, 42.2, f"Tự dẫn 15′ ngày {practice}/12  ›", "b", 9.1, B, "right")
            self.target(href, R - 135, 29, 135, 18)
        elif key == "airport":
            self.put(R, 42.2, "Đón đoàn ngày 29/12  ›", "b", 9.1, B, "right")
            self.target(self.date_url(29), R - 134, 29, 134, 18)
        else:
            self.put(R, 42.2, "Ôn và tự dẫn 27–30/12  ›", "b", 9.1, B, "right")
            self.target(18 if self.brief else 1, R - 135, 29, 135, 18)
        if key in self.openings and n == lo:
            return self.panel(self.openings[key], hi)
        if n in self.profiles:
            return self.panel(self.profiles[n])
        if n == 2:
            self.put(M, 63, "Hỏi nhu cầu đổi tiền. Nhắc riêng khách về phí nhận phòng sớm.", "r", 9.6, L)
            self.put(R, 63, "Sóng Việt · T2, tầng 1, cánh Đông  ›", "b", 9.0, B, "right")
            self.target(self.exchange_url, R - 179, 50, 179, 18)
            return 74
        if n == 4 and not self.brief:
            t = self.plan[d]["times"]
            self.put(M, 63, f"Ôn {t['review']}′   /   Học {t['learn']}′   /   Nói {t['speak']+t['timed']}′     •     Tập chỉ ba chặng và hỏi khách có mở được bản đồ không.", "r", 9.6, L)
            return 74
        if self.brief:
            self.put(M, 63, QUICK[n - 2][1], "r", 10, L, mx=U)
            return 74
        review, jump, lesson, say = NOTES[d]
        self.box(M, 50, U, 48, F, 3)
        self.box(M, 66, U, 16, P)
        t = self.plan[d]["times"]
        for j, (label, minutes, desc, ref) in enumerate(
            [
                ("ÔN", t["review"], review, jump),
                ("HỌC", t["learn"], lesson, start),
                ("NÓI", t["speak"] + t.get("timed", 0), say, self.date_url(d)),
            ]
        ):
            y = 50 + j * 16
            self.put(M + 7, y + 11.5, f"{label}  {minutes}′", "b", 8.65, G if j != 2 else B)
            width = self.put(M + 60, y + 11.5, desc, "r", 9.6, D, mx=U - 66)
            left = M
            if j < 2:
                for match in re.finditer(r"(?<=\. )Tr\. (\d+)", desc):
                    x = (
                        M
                        + 60
                        + width
                        * pm.stringWidth(desc[: match.start()], "r", 1)
                        / pm.stringWidth(desc, "r", 1)
                    )
                    self.target(ref, left, y + 0.2, x - left - 0.05, 15.6)
                    left = x
                    ref = int(match.group(1))
            self.target(ref, left, y + 0.2, R - left, 15.6)
        return 105

    def reading(self, n, rows):
        r = rows[0]
        key = r["id"]
        d = self.dates[n]
        first = self.ranges[key][0] == n
        title = QUICK[n - 2][0] if self.brief or key == "airport" else r["title"]
        self.begin(
            n,
            (
                daydate(d) + "   " + title
                if first or self.brief or key == "airport"
                else f"{n}   {r['heading']}"
            ),
            int(not first and not self.brief and key != "airport"),
        )
        y = self.header(n, key, d, title)
        col = (U - 18) / 2
        it = M + col + 18
        self.box(M, y, U, 19, P, 3)
        self.put(M + 7, y + 13, "TIẾNG VIỆT    /    NẮM Ý", "b", 8.4, G)
        opening = first and key in self.openings
        italian = self.openings[key]["spoken"] if opening else "LỜI DẪN"
        self.put(it, y + 13, "ITALIANO    /    " + italian, "b", 8.4, G, mx=col-8)
        if not opening:
            self.put(R - 7, y + 13, "Nhấn tiêu đề để mở bài", "r", 8.4, L, "right")
        y += 21
        limit = 777 if self.brief else 766
        if n == 2:
            note_lines = [s for t in self.notes for s in simpleSplit(t, "r", 9.05, U - 22)]
            limit -= 27 + len(note_lines) * 12
            self.box(M, limit + 4, U, 22 + len(note_lines) * 12, Y, 4)
            self.put(
                M + 10,
                limit + 18,
                "MẪU NHẮN RIÊNG CHO DỊCH VỤ    /    CHỈ GỬI SAU KHI HỎI KHÁCH",
                "b",
                8.3,
                B,
            )
            for j, t in enumerate(note_lines):
                self.put(M + 10, limit + 31 + 12 * j, t, "r", 9.05)
        elif n == 3:
            limit = 724
            self.put(M, limit + 12, "ĐI BỘ   /   Nhấn từng chặng để mở bản đồ. Giờ mở cửa tham khảo, nên kiểm tra trước khi đi.", "b", 8.7, G)
            width = (U - 34) / 3
            for i, route in enumerate(self.breakfast):
                top = limit + 17 + i * 24
                self.put(M, top + 14, "AB"[i], "b", 10, B)
                for j, leg in enumerate(route["legs"]):
                    x = M + 22 + j * (width + 6)
                    self.box(x, top, width, 21, P if i == 0 else Y, 4)
                    self.put(x + width / 2, top + 14, leg["label"].replace("→", "›"), "b", 9.4, G, "center")
                    self.target(leg["href"], x, top, width, 21)
        elif n == 4:
            limit = 746
            self.put(M, limit + 15, "ĐI BỘ   /   Nhấn để mở Google Maps. Tuyến thực tế có thể khác lời mẫu.", "b", 8.65, G)
            self.put(R, limit + 15, "Tập 3 lượt đón đoàn  ›", "b", 8.65, B, "right")
            self.target(self.app + "don-khach/thuc-hanh", R - 132, limit + 1, 132, 17)
            width = (U - 12) / 3
            for i, leg in enumerate(self.walks):
                x = M + i * (width + 6)
                self.box(x, limit + 20, width, 23, P, 4)
                self.put(x + width / 2, limit + 35, f"{i+1}   {leg['label'].replace('→', '›')}", "b", 9.35, G, "center")
                self.target(leg["href"], x, limit + 20, width, 23)
        elif self.brief:
            lines = simpleSplit(QUICK[n - 2][2], "r", 9.55, U - 24)
            limit -= 31 + 13 * len(lines)
            self.box(M, limit + 5, U, 26 + 13 * len(lines), F, 4)
            self.box(M, limit + 5, 3, 26 + 13 * len(lines), G, 1)
            self.put(M + 12, limit + 19, "THỬ GẤP SỔ", "b", 8.35, G)
            self.put(
                R - 12,
                limit + 19,
                "Bản đầy đủ  ·  tr. " + span(*self.full_ranges[key]),
                "b",
                8.5,
                L,
                "right",
            )
            for j, t in enumerate(lines):
                self.put(M + 12, limit + 34 + 13 * j, t, "r", 9.55)
        elif n == 76:
            self.last_days()
            limit = 628
        leg_starts = []

        def wrap_pair(row, size):
            if row["uid"] == "airport/hanh-ly~doi-tien":
                # Keep exchange, early room and cash decision on separate lines, one bookmark.
                groups = (self.exchange[:5], self.exchange[5:9], self.exchange[9:])
                return [
                    [line for group in groups for line in simpleSplit(
                        " ".join(cue[k] for cue in group), "r", size, col - 0.5)]
                    for k in (2, 1)
                ]
            if row["uid"] != "airport/le-tan~duong":
                return [simpleSplit(row["p"][k], "r", size, col - 0.5) for k in (2, 3)]
            # Keep the same start line for both languages at each turn of the route.
            pair = [[], []]
            leg_starts.clear()
            for cues in self.route_parts:
                leg_starts.append(len(pair[0]))
                group = [simpleSplit(" ".join(c[k] for c in cues), "r", size, col - 0.5) for k in (2, 1)]
                height = max(map(len, group))
                for lines, part in zip(pair, group):
                    lines.extend(part + [""] * (height - len(part)))
            return pair

        compact = opening or n in self.profiles
        spacing = 27 if n in (2, 3, 4) else 31 if compact else 30
        # Share one baseline per pair. Pick the largest legible size within fixed page breaks.
        for tenth in range(119, 89, -1):
            size = tenth / 10
            leading = size * (1.21 if n == 2 else 1.23 if n in (3, 4) or compact else 1.315)
            wrapped = [wrap_pair(p, size) for p in rows]
            line_count = sum(max(len(a), len(b)) for a, b in wrapped)
            used = line_count * leading + spacing * len(rows)
            if y + used <= limit:
                break
        else:
            raise ValueError(f"{self.edition} page {n}: review page breaks before exporting")
        self.sizes.append(size)
        gap = min(24, (limit - y - used) * 0.65 / len(rows))
        leading += min(0.14 * size, (limit - y - used - gap * len(rows)) / line_count)
        for row, pair in zip(rows, wrapped):
            j = row["line"]
            if j > 1 and not (n == 3 and j >= 3):
                self.rule(M, y)
            cy = y + 11 + gap * 0.25
            if n == 3 and j >= 3:
                self.box(M - 4, cy - 9, U + 8, 18, P if j == 3 else Y, 3)
            self.put(M, cy + 4, f"{j:02d}", "b", 9, B)
            self.put(M + 22, cy + 4, row["heading"], "b", 10.5, B, mx=U - 95)
            self.target(self.lesson_url(row), M + 19, cy - 9, U - 91, 17)
            self.put(R - 20, cy + 3.5, "Đã đọc", "b", 8.5, L, "right")
            self.check(read_key(n, j), R - 14, cy - 6.5, f"Trang {n}, đoạn {j} · {row['heading']}")
            if row["uid"] == "airport/le-tan~duong":
                for z, first in enumerate(leg_starts[1:], 1):
                    baseline = y + spacing + 1 + gap * 0.46 + first * leading
                    end = leg_starts[z+1] if z+1 < len(leg_starts) else len(pair[0])
                    if z % 2:
                        self.box(M - 4, baseline - size, U + 8, (end - first) * leading, F, 2)
                    self.put(M - 5, baseline, str(z), "b", 8.1, B, "right")
            for x, lines, clr in [(M, pair[0], D), (it, pair[1], G)]:
                for k, t in enumerate(lines):
                    self.put(x, y + spacing + 1 + gap * 0.46 + k * leading, t, "r", size, clr)
            y += spacing + max(map(len, pair)) * leading + gap
        if not self.brief and n not in (3, 4):
            if key in self.runs:
                hint = r["duration"] + " cho cả điểm"
                action = "Bấm giờ điểm này  ›"
                link = self.runs[key][1]
            elif n == 76:
                hint = "Thay giờ và điểm hẹn trong lời mẫu bằng thông tin đã xác nhận."
                action = "Xem lịch cả tuyến  ›"
                link = 1
            else:
                hint = {
                    2: "Khách muốn nghe chuyện thì sang tr. 3, muốn nghỉ thì sang tr. 4. Kiểm tra cách thanh toán.",
                }[n]
                action = "Tập 3 lượt đón đoàn  ›"
                link = self.app + "don-khach/thuc-hanh"
            self.put(M, 786, hint, "r", 8.8, L, mx=U - 140)
            self.put(R, 786, action, "b", 9, G, "right")
            self.target(link, R - 132, 775, 132, 16)
        self.rule(M, 793)
        self.put(M, 813, "MỤC LỤC", "b", 8.7, G)
        self.target(1, M - 2, 796, 55, 27)
        self.put(M + 64, 813, "Mở bài để nghe", "b", 9, G)
        self.target(self.lesson_url(r), M + 59, 797, 99, 24)
        action = "Bảng tự dẫn  ·  tr. 18" if self.brief else "Luyện trên app  ·  " + daydate(d)
        self.put(M + 173, 813, action, "b", 8.9, G)
        self.target(18 if self.brief else self.date_url(d), M + 169, 797, 130, 24)
        self.check(f"foot_{n:02d}", R - 186, 802, f"Đã đọc trọn trang {n}", 14)
        self.put(R - 165, 813, f"Xong trang {n}", "b", 9.3, B)
        self.put(R, 813, f"{n:02d}    /    {self.total}", "b", 9, G, "right")
        self.c.showPage()

    def last_days(self):
        self.box(M, 635, U, 136, F, 5)
        self.put(M + 8, 650, "27–30/12    /    ÔN VÀ TỰ DẪN", "b", 9, G)
        self.put(R - 8, 650, "Nhấn ngày để mở buổi luyện trên app.", "r", 8.55, L, "right")
        for j, (a, b) in enumerate(LAST):
            y = 655 + j * 28.6
            self.rule(M + 8, y, R - 8)
            self.put(M + 8, y + 17.5, daydate(27 + j), "b", 9.35, B)
            self.target(self.date_url(27 + j), M + 6, y + 0.2, 37, 28)
            self.put(M + 49, y + 11.5, a, "r", 9.15, D, mx=U - 58)
            self.put(M + 49, y + 23.2, b, "r", 9.15, D, mx=U - 58)

    def practice(self):
        self.begin(18, "Theo dõi 10 lượt tự dẫn")
        self.put(M, 36, "HÀ NỘI    /    BẢNG TỰ LUYỆN", "b", 9, G)
        self.put(R, 36, "24–28/12/2026    •    15 PHÚT MỖI ĐIỂM", "b", 9, B, "right")
        self.put(M, 75, "10 lượt tự dẫn", "t", 23.5, G)
        self.put(
            M,
            98,
            "Mỗi ý nói khoảng 3 phút. Ghi số phút thực nói, dừng đồng hồ khi xem mẫu hoặc nghe khách.",
            "r",
            10.15,
            D,
            mx=U,
        )
        self.put(
            M,
            115,
            "Nhấn tên điểm để đọc lại hoặc nhấn ngày để mở đồng hồ đúng điểm. Đủ 15 phút mới tích ô.",
            "r",
            10.15,
            D,
            mx=U,
        )
        self.box(M, 130, U, 24, P, 4)
        self.put(M + 7, 146, "NGÀY", "b", 8.4, G)
        self.put(M + 54, 146, "ĐIỂM DỪNG   /   5 Ý GỢI NHỚ THEO LỐI ĐI", "b", 8.4, G)
        self.put(R - 68, 146, "PHÚT", "b", 8.4, G, "center")
        self.put(R - 21, 146, "ĐỦ 15′", "b", 8.4, G, "center")
        for j, (key, (d, href)) in enumerate(self.runs.items(), 1):
            page = self.ranges[key][0]
            title = self.pages[page][0]["title"]
            y = 154 + (j - 1) * 47.2
            if j % 2 == 0:
                self.box(M, y, U, 47.2, F)
            self.put(M + 7, y + 26, daydate(d), "b", 9.65, B)
            self.rule(M + 7, y + 29, M + 35, A, 0.6)
            self.target(href, M, y, 48, 47.2)
            self.put(M + 54, y + 18.5, title, "b", 10.65, G)
            self.put(M + 54, y + 34.5, CUES[j - 1], "r", 9.5, D, mx=U - 149)
            self.target(page, M + 51, y, U - 147, 47.2)
            self.field(f"minutes_{j:02d}", R - 87, y + 12.5, 38, 22, "", "Số phút tự dẫn · " + title, 4)
            self.check(f"run_{j:02d}", R - 28, y + 16, "Đã tự dẫn đủ 15 phút · " + title, 14)
            self.rule(M, y + 47.2)
        self.put(M, 650, "BỐN NGÀY CUỐI    /    ÔN VÀ TỔNG DUYỆT", "b", 8.9, B)
        for j, t in enumerate(
            [
                "Ôn hai chùa. Học phố và hồ, tập đáp khi khách lạc rồi tự dẫn Một Cột và Trấn Quốc.",
                "Học đền và kết tour. Bù 15 phút rồi tự dẫn Hàng Bạc, hồ và đền, mỗi nơi 15 phút.",
                "Tr. 2–4 · Đón 6h, phòng sớm 7h30 có ăn sáng, trao SIM. Chốt lịch tối và hẹn sáng mai.",
                "Tr. 4, 5 và 17 · Tập lời mở, một câu chuyển sang Văn Miếu và lời chào cuối.",
            ]
        ):
            y = 672 + j * 22
            self.put(M, y, daydate(27 + j), "b", 9.55, B)
            self.target(self.date_url(27 + j), M - 1, y - 14, 41, 21)
            self.put(M + 49, y, t, "r", 10.15, D, mx=U - 53)
        self.box(M, 752, U, 29, Y, 5)
        self.put(
            M + 9,
            770.5,
            "Chỉ có 20 phút? Ôn 5 phút, xem mẫu 5 phút rồi nói 10 phút. Để lượt 15 phút cho buổi bù.",
            "b",
            9.75,
            B,
            mx=U - 18,
        )
        self.rule(M, 793)
        self.put(M, 813, "MỤC LỤC", "b", 8.7, G)
        self.target(1, M - 2, 796, 57, 27)
        self.put(M + 71, 813, "Mở lịch trên app", "b", 9, G)
        self.target(self.app + "lich", M + 66, 797, 98, 24)
        self.put(R, 813, "18    /    18", "b", 9, G, "right")
        self.c.showPage()


# Concise writing for the printed pages. Braced references use full-book pagination.
TITLES = {
    "airport": "Đón đoàn",
    "temple": "Văn Miếu",
    "academy": "Quốc Tử Giám",
    "square": "Ba Đình",
    "mausoleum": "Lăng Bác",
    "stilt-house": "Nhà sàn",
    "one-pillar": "Chùa Một Cột",
    "tran-quoc": "Trấn Quốc",
    "hang-bac": "Hàng Bạc",
    "hoan-kiem": "Hồ Hoàn Kiếm",
    "ngoc-son": "Đền Ngọc Sơn",
    "closing": "Kết tour",
}
FULL_RANGES = [
    [2, 4],
    [5, 12],
    [13, 19],
    [20, 26],
    [27, 33],
    [34, 40],
    [41, 47],
    [48, 54],
    [55, 61],
    [62, 68],
    [69, 75],
    [76, 76],
]
BRIEF_RANGES = [
    [2, 4],
    [5, 6],
    [7, 7],
    [8, 8],
    [9, 9],
    [10, 10],
    [11, 11],
    [12, 12],
    [13, 13],
    [14, 14],
    [15, 16],
    [17, 17],
]
DAILY = {
    23: (
        [("Tùy chọn · 20′", 2), ("5′ xem chỗ dở tr. 2–4", 2), ("Có thể bỏ qua.", 0)],
        [("5′ chào trưởng đoàn,", 2), ("kiểm người và hành lý", 2), ("rồi mời lên xe.", 2)],
        [("10′ hỏi khách nghe hay nghỉ,", 2), ("tập trao SIM và hẹn giờ.", 4)],
    ),
    24: (
        [("2–4  Đón đoàn", 2), ("{5-12}  Văn Miếu", 5), ("{13-19}  Quốc Tử Giám", 13)],
        [
            ("15′ · Tr. 2, chào đoàn,", 2),
            ("hành lý và đổi tiền,", 2),
            ("massage 18h30, bữa", 2),
            ("tối và món kiêng.", 2),
        ],
        [("tập hai cách đáp trên xe,", 3), ("đổi giờ hẹn, nối sang trường.", 4)],
    ),
    25: (
        [("{20-26}  Ba Đình", 20), ("{27-33}  Lăng Bác", 27), ("{34-40}  Nhà sàn", 34)],
        [
            ("15′ · Tr. {5-12}, thứ tự sân.", 5),
            ("Tr. {13-19}, mốc 1070,", 13),
            ("1076 và Chu Văn An.", 15),
            ("Tr. 4 nếu quên giờ hẹn.", 4),
        ],
        [("nối quảng trường với", 20), ("Lăng, dẫn từ ngoài.", 27)],
    ),
    26: (
        [("{41-47}  Chùa Một Cột", 41), ("{48-54}  Trấn Quốc", 48)],
        [
            ("15′ · Tr. {20-40}, nhắc", 20),
            ("5 ý về Lăng và 5 ý về", 27),
            ("Nhà sàn. Tr. 2, đáp khi", 2),
            ("khách muốn nghỉ.", 2),
        ],
        [("so sánh hai hoa sen,", 41), ("mời khách tìm rồi nối sang phố.", 48)],
    ),
    27: (
        [("{55-61}  Hàng Bạc", 55), ("{62-68}  Hồ Hoàn Kiếm", 62)],
        [
            ("15′ · Tr. {41-54}, hai chùa.", 41),
            ("Kể lần dựng lại và lý do", 41),
            ("chùa về đảo. Nhắc 5 ý", 48),
            ("ở mỗi nơi.", 48),
        ],
        [("xử lý khách lạc, nối phố", 76), ("với hồ rồi kể tích trả gươm.", 62)],
    ),
    28: (
        [("{69-75}  Đền Ngọc Sơn", 69), ("{76}  Kết tour", 76), ("Bù 15′ trong giờ học.", 0)],
        [
            ("15′ · Tr. {5-68}, mỗi điểm", 5),
            ("một hình ảnh. Nối phố", 55),
            ("với hồ. Kiểm lịch đón", 62),
            ("và dịch vụ tối tr. 2–4.", 2),
        ],
        [("mở, kết tour và đổi giờ.", 76)],
    ),
    29: (
        [("2–4  Đón khách", 2), ("2  Spa 18h30, bữa tối", 2), ("4  SIM và chỉ đường", 4)],
        [("5′ kiểm chuyến bay, tên", 2), ("đoàn, số người, nơi gặp", 2), ("và cách liên lạc.", 2)],
        [
            ("10′ hỏi giờ, suất chay, chốt", 2),
            ("dịch vụ, trao SIM, chỉ đường.", 4),
            ("Tối 5′ chốt hẹn sáng mai.", 4),
        ],
    ),
    30: (
        [("4, 5, {76}  Dẫn tour", 4), ("Khởi động · 10 phút", 76)],
        [("5′ kiểm người, tuyến,", 5), ("điểm hẹn và lối thay thế.", 5), ("Tr. {5-75} · Nhẩm 10 ý.", 5)],
        [("5′ chào đoàn, nối sang", 4), ("Văn Miếu và hẹn gặp lại.", 5), ("Dùng lịch đã xác nhận.", 76)],
    ),
}
NOTES = {
    24: (
        "Tr. 2 · Đổi tiền, phòng sớm, ăn sáng. Hỏi giờ massage 18h30, giờ ăn, suất chay và món kiêng.",
        2,
        "Tr. 2–4 · Đón đoàn 20′. Tr. 5–12 · Văn Miếu 30′. Tr. 13–19 · Quốc Tử Giám 25′.",
        "15′ thử hai nhánh trên xe, hẹn giờ và nối sang trường. 15′ tự dẫn Văn Miếu (tr. 5–12).",
    ),
    25: (
        "Tr. 5–12 · Các sân. Tr. 13–19 · 1070, 1076 và Chu Văn An. Tr. 4 · Ôn lời hẹn nếu cần.",
        5,
        "Tr. 20–26 · Ba Đình 25′. Tr. 27–33 · Lăng 20′. Tr. 34–40 · Nhà 54, ao cá và Nhà sàn 20′.",
        "10′ nối quảng trường sang Lăng. Tự dẫn Quốc Tử Giám 15′ (tr. 13–19) và Ba Đình 15′ (tr. 20–26).",
    ),
    26: (
        "Tr. 20–40 · Nối quảng trường sang Lăng. Nhắc 5 ý mỗi nơi ở Lăng và Nhà sàn. Tr. 2 · Khách muốn nghỉ.",
        20,
        "Tr. 41–47 · Đài sen, giấc mơ và lần dựng lại 30′. Tr. 48–54 · Đảo, tháp và cây bồ đề 30′.",
        "15′ so sánh hoa sen, nối sang phố. Tự dẫn Lăng 15′ (tr. 27–33) và Nhà sàn 15′ (tr. 34–40).",
    ),
    27: (
        "Tr. 41–54 · Nhắc hai bông sen, lần dựng lại chùa Một Cột và lý do Trấn Quốc chuyển về đảo.",
        41,
        "Tr. 55–61 · Ba nghề, đình Kim Ngân 30′. Tr. 62–68 · Hai đảo, hai tháp và truyền thuyết trả gươm 30′.",
        "15′ xử lý khách lạc, nối phố với hồ. Tự dẫn Một Cột 15′ (tr. 41–47) và Trấn Quốc 15′ (tr. 48–54).",
    ),
    28: (
        "Tr. 5–68 · Nhắc một hình ảnh mỗi điểm, nối phố với hồ. Tr. 2–4 · Kiểm lịch đón và dịch vụ tối.",
        5,
        "Tr. 69–75 · Đền 25′. Tr. 76 · Kết tour 5′. Bù một lượt thiếu hoặc sửa hai chỗ vấp 15′.",
        "15′ mở và kết tour, đổi giờ. Tự dẫn Hàng Bạc, hồ Hoàn Kiếm và đền Ngọc Sơn, mỗi nơi 15′.",
    ),
}
LAST = [
    (
        "Ôn 15′ hai chùa (tr. 41–54). Học Hàng Bạc và hồ (tr. 55–68) mỗi nơi 30′. Nói thử 15′ khi khách lạc,",
        "nối chuyện phố với hồ rồi kể tích trả gươm. Tự dẫn Chùa Một Cột và Trấn Quốc, mỗi nơi 15′.",
    ),
    (
        "Ôn 15′ từ Văn Miếu tới hồ và kiểm lịch đón. Học đền 25′, kết tour 5′ (tr. 69–76), bù 15′ cho lượt thiếu.",
        "Nói thử 15′ phần mở, kết và đổi giờ. Tự dẫn Hàng Bạc, hồ Hoàn Kiếm, đền Ngọc Sơn, mỗi nơi 15′.",
    ),
    (
        "5′ kiểm chuyến bay, tên đoàn, số người, điểm hẹn, liên lạc. 10′ hỏi giờ spa, giờ ăn, suất chay, xác nhận với hai nơi,",
        "tặng SIM và chỉ đường ở The Oriental Jade (tr. 2–4). Tối 5′ chốt giờ, nơi gặp và nhắc lời mở tour sáng mai.",
    ),
    (
        "Kiểm người, tuyến, lối vào, phương án thay thế và điểm hẹn trong 5′. Nhẩm một hình ảnh mỗi điểm.",
        "Dùng 5′ chào đoàn (tr. 4), chuyển sang Văn Miếu (tr. 5) và nhắc nơi gặp lại (tr. 76).",
    ),
]
QUICK = [
    (
        "Đón đoàn tại Nội Bài",
        "Tên và số người là ví dụ. Sau khi hỏi lịch tối, kể chuyện ở tr. 3 hoặc để khách nghỉ rồi sang tr. 4.",
        "",
    ),
    (
        "Trên xe · Một buổi sáng Hà Nội",
        "Nói liền hai đoạn đầu. Khi khách hỏi đường, chọn A đi ven hồ hoặc B qua nhà thờ.",
        "Dặn khách trước khi nhận phòng. Từ hàng cây soi bóng xuống hồ, kể chuyện tên Hà Nội.",
    ),
    (
        "The Oriental Jade · Trao SIM và chỉ đường",
        "Hỏi lễ tân bằng tiếng Việt để nhận một SIM. Khi quay lại với đoàn, nói tiếng Ý để trao quà.",
        "",
    ),
    (
        "Văn Miếu · Từ bia đến cổng",
        "Nhìn từng chi tiết theo thứ tự đi vào. Hãy nói xong chuyện xuống ngựa rồi mới ngước nhìn Tứ trụ.",
        "Tự kể ba phút ở lối vào. Đôi rồng nào ở phía ngoài? Qua cổng rồi, bạn mời khách quay lại nhìn gì?",
    ),
    (
        "Văn Miếu · Qua các sân",
        "Nhớ đường đi bằng những hình ảnh chính. Phân biệt bia Hạ Mã ngoài cổng và bia tiến sĩ trong khuôn viên.",
        "Tự đi lại tuyến trong đầu. Dừng ở mỗi mốc để chỉ một vật, giải thích rồi hỏi khách một câu.",
    ),
    (
        "Quốc Tử Giám và khu Thái Học",
        "Từ nơi thờ thầy sang nơi đào tạo. Phân biệt năm lập học viện với niên đại các công trình hiện nay.",
        "Kể chuyện thầy Chu Văn An trước khi lên tầng. Hãy giải thích vì sao mốc 1070 khác 1076.",
    ),
    (
        "Quảng trường Ba Đình",
        "Kể về Bác Hồ rồi nối căn nhà 48 Hàng Ngang với lễ đài Ba Đình.",
        "Gấp sổ và nối câu chuyện từ số 48 Hàng Ngang ra quảng trường. Sau đó chuyển ánh nhìn sang Lăng.",
    ),
    (
        "Lăng Chủ tịch Hồ Chí Minh",
        "Giới thiệu Bác và lý do người dân đến viếng trước khi kể về kiến trúc Lăng.",
        "Nếu không thể vào trong, bạn chỉ cho đoàn xem chi tiết nào? Kể một câu chuyện về vật liệu.",
    ),
    (
        "Nhà sàn Bác Hồ",
        "Kể theo hướng từ Nhà 54 đến ao cá, gầm sàn, hai phòng trên tầng và khu vườn.",
        "Thử diễn tả một căn phòng mà không nhìn chữ. Chọn một vật khiến khách hình dung được người từng sống ở đây.",
    ),
    (
        "Chùa Một Cột",
        "Từ bờ hồ, quan sát cột, gỗ và mái. Dùng lời dẫn báo trước khi chuyển từ lịch sử sang truyền thuyết.",
        "Một du khách hỏi chùa có từ bao giờ. Hãy phân biệt năm khởi dựng và thời điểm dựng lại.",
    ),
    (
        "Chùa Trấn Quốc",
        "Bắt đầu ở đường Thanh Niên. Nhắc tới sông Hồng trước khi kể vì sao chùa ở trên đảo.",
        "Kể lại bằng ba hình ảnh theo lối đi. Tìm điểm chung giữa ngôi chùa này và Chùa Một Cột.",
    ),
    (
        "Phố cổ và Hàng Bạc",
        "Đi từ phía Hàng Mắm về Hàng Ngang và Hàng Đào. Hãy chọn một nơi hẹn dễ nhận ra.",
        "Kể về ba khách có ba nhu cầu khác nhau trên cùng con phố. Tập hỏi khách đang ở đâu khi họ gọi báo lạc.",
    ),
    (
        "Hồ Hoàn Kiếm",
        "Đi dọc bờ đông từ phía nam. Phân biệt hai ngọn tháp và hai đảo trước khi sang cầu.",
        "Mô tả động tác trả gươm. Bạn sẽ nói gì để khách hiểu đâu là lịch sử và đâu là truyền thuyết?",
    ),
    (
        "Đền Ngọc Sơn · Lối vào",
        "Theo ánh mắt của khách từ hai chữ Phúc, Lộc lên Tháp Bút rồi dọc lối vào tới Đài Nghiên.",
        "Nhớ ba cặp hình ảnh. Phúc và Lộc, rồng và hổ, bút và nghiên. Thử hỏi khách điều gì còn thiếu để viết.",
    ),
    (
        "Đền Ngọc Sơn · Qua cầu",
        "Chỉ mời đoàn dừng khi đã qua cầu và tìm được chỗ trống. Hạ giọng khi vào khu thờ.",
        "Nối lời từ ánh nắng ở cầu Thê Húc tới ánh trăng ở cổng Đắc Nguyệt. Nối Hạ Mã với chuyện trả gươm.",
    ),
    (
        "Tình huống và kết tour",
        "Đọc từng tình huống riêng. Thay giờ và địa điểm mẫu theo lịch thực tế của đoàn.",
        "Không nhìn mẫu, tự nói trong một phút để kiểm người, nhắc đồ đạc, xác nhận nơi trả khách và chào đoàn.",
    ),
]
CUES = [
    "Hạ Mã đến cổng · Đại Trung · Khuê Văn Các · giếng và bia · khu thờ",
    "Cổng Thái Học · Tiền đường · thầy Chu Văn An · ba vua · trống và chuông",
    "Bác Hồ · 48 Hàng Ngang · lễ đài · ấn kiếm · ô cỏ",
    "Bác và người đến viếng · bệ, cột, mái · thi công · vật liệu · hàng tre",
    "Nhà 54 và ao cá · mái ngói · gầm sàn · hai phòng · vườn",
    "Sân chùa · giấc mơ · cột và mái · chuông Quy Điền · dựng lại",
    "Hồ Tây · đảo Kim Ngư · bảo tháp · ba nếp nhà · cây bồ đề",
    "Biển phố · ba nghề · quê người thợ · đình Kim Ngân · điểm hẹn",
    "Bờ đông · chuyện Lê Lợi · Tháp Rùa · tháp Hòa Phong · đảo Ngọc",
    "Tháp Bút · Đài Nghiên · cầu và cổng · sân và khu thờ · rùa và điểm hẹn",
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "output", type=Path, help="Directory for both editions, or a single .pdf file (default full)."
    )
    parser.add_argument("--edition", choices=NAMES, help="Select just one edition.")
    parser.add_argument(
        "--previous", type=Path, help="Previous filled file or directory with both named editions."
    )
    parser.add_argument("--fonts", default="/usr/share/fonts/truetype/noto", type=Path)
    args = parser.parse_args()
    if not __debug__:
        parser.error("Run without Python optimization so PDF validation is enabled.")
    for key, name in [("r", "Sans-Regular"), ("b", "Sans-Bold"), ("t", "Serif-Bold")]:
        pm.registerFont(TTFont(key, str(args.fonts / f"Noto{name}.ttf")))
    single = args.output.suffix.lower() == ".pdf"
    inferred = next((k for k, name in NAMES.items() if args.output.name == name), None)
    if args.edition and inferred and args.edition != inferred:
        parser.error("Wrong filename for selected edition")
    editions = [args.edition] if args.edition else ([inferred or "full"] if single else list(NAMES))
    if args.previous and len(editions) > 1 and not args.previous.is_dir():
        parser.error("For both books, supply a directory containing the two previous PDFs.")
    data = load()
    outputs = {}
    for edition in editions:
        dest = args.output if single else args.output / NAMES[edition]
        previous = args.previous
        if previous and previous.is_dir():
            previous = previous / NAMES[edition]
        if dest.exists():
            if dest.is_symlink():
                parser.error("Choose a regular output file")
            if previous and not previous.samefile(dest):
                parser.error(f"Choose a new output path for {dest}")
            previous = dest
        book = Book(data, edition)
        changes = previous_values(book, previous) if previous else {}
        book.draw()
        pdf = finish(book, changes)
        verify(book, pdf, changes)
        outputs[dest] = pdf
        print(
            f"{edition} v{book.version}: {book.total} pages, {len(book.read_ids)} pairs, {len(book.fields)} fields, minimum body size {min(book.sizes)} pt"
        )
    # Validate both books before updating either file. Keep previous forms on any validation error.
    for dest, pdf in outputs.items():
        dest.parent.mkdir(parents=True, exist_ok=True)
        with NamedTemporaryFile(dir=dest.parent, delete=False) as f:
            f.write(pdf)
        Path(f.name).replace(dest)


if __name__ == "__main__":
    main()
