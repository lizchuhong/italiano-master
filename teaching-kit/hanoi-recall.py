"""Print a six-page core, two rehearsal pages and four bilingual people pages."""
import argparse
from io import BytesIO
from pathlib import Path
from runpy import run_path

import fitz
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics as pm
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

W, H = A4
M, R = 28, W - 28
U = R - M
COL = (U - 18) / 2
GREEN, INK, MUTE = "#104A3C", "#1A322F", "#415E58"
RUST, SAND, PALE, RULE, WHITE = "#913F16", "#FFF2D8", "#EBF4EF", "#BDD3CA", "#FFFFFF"
FILENAME = "Ha-Noi-10-diem-on-nhanh-Viet-Y.pdf"


class Recall:
    headings = {1:"10 câu mở lời", 7:"Năm chặng mỗi điểm", 8:"Một buổi chiều tập dẫn",
                9:"Văn Miếu · Người thầy và ba vị vua", 10:"Từ trường học đến Quảng trường Ba Đình",
                11:"Hai ngôi chùa · Lịch sử và tín ngưỡng", 12:"Từ phố thợ bạc đến đền Ngọc Sơn"}

    def __init__(self, book, previous=None):
        self.people = list(book.profiles.values())
        assert len(self.people) == 16
        self.marks = {}
        if previous:
            with fitz.open(previous) as prior:
                if len(prior) not in (6, 12) or "10 câu mở lời" not in prior[0].get_text():
                    raise ValueError("Expected the earlier Hanoi recall guide")
                self.marks = {w.field_name: w.field_value for page in prior for w in page.widgets()}
                if set(self.marks) != {f"{key}_{i:02d}" for key in (["spoke"] if len(prior)==6 else ["spoke","timed"]) for i in range(1,11)}:
                    raise ValueError("Check previous tick boxes")
        self.book = book
        self.items = list(book.openings.values())
        self.buf = BytesIO()
        self.c = Canvas(self.buf, pagesize=A4, pageCompression=1)
        self.c.setTitle("Hà Nội · 10 câu mở lời và 10 bài dẫn ngắn Việt – Ý")
        self.c.setAuthor("Italiano Master")

    def box(self, x, y, w, h, color, r=0):
        self.c.setFillColor(HexColor(color))
        self.c.roundRect(x, H-y-h, w, h, r, fill=1, stroke=0)

    def text(self, x, y, s, size=10.5, f="r", color=INK, width=None, right=False):
        if width:
            size = min(size, width / pm.stringWidth(s, f, 1))
        w = pm.stringWidth(s, f, size)
        if right:
            x -= w
        if x < 14 or x + w > W - 14 or size < 8.0 or y > H - 12:
            raise ValueError((s, x, y, size))
        self.c.setFont(f, size)
        self.c.setFillColor(HexColor(color))
        self.c.drawString(x, H-y, s)
        return w

    def link(self, destination, x, y, w, h):
        rect = x, H-y-h, x+w, H-y
        if isinstance(destination, int):
            self.c.linkRect("", f"p{destination}", rect, relative=0, thickness=0)
        else:
            self.c.linkURL(destination, rect, relative=0, thickness=0)

    def tick(self, kind, i, name, baseline):
        key = f"{kind}_{i+1:02d}"
        self.c.acroForm.checkbox(name=key, tooltip=("Tự nói " if kind=="spoke" else "Đủ 15 phút ")+name,
                x=R-22, y=H-baseline, size=14.5, checked=self.marks.get(key)=="Yes",
                buttonStyle="check", borderWidth=0.9, fillColor=HexColor(WHITE),
                textColor=HexColor(GREEN), borderColor=HexColor(GREEN))

    def start(self, n):
        self.c.bookmarkPage(f"p{n}")
        self.c.addOutlineEntry(self.headings[n] if n in self.headings else "  /  ".join(
            x["name"] for x in self.items[2*n-4:2*n-2]), f"p{n}")
        self.text(M, 28, "HÀ NỘI     /     VIỆT – Ý     •     ÔN TRƯỚC TOUR", 9.1, "b", GREEN)
        if n > 1:
            self.text(R, 28, "‹  Về 10 câu mở lời", 10, "b", RUST, right=True)
            self.link(1, R-123, 11, 123, 24)
        else:
            self.text(R, 28, "Bắt đầu ở lịch tr. 8  ›", 10.5, "b", RUST, right=True)
            self.link(8, R-142, 10, 142, 25)
        self.box(M, 37, U, 0.8, GREEN)
        self.box(M, 805, U, 0.7, RULE)
        self.text(M, 822, f"ITALIANO MASTER    /    v{self.book.version}", 8.5, "r", MUTE)
        for j,(dest,word) in enumerate([(7,"Tự dẫn"),(8,"Lịch tập"),(9,"Văn Miếu"),(10,"Ba Đình"),(11,"Hai chùa"),(12,"Phố, hồ")]):
            x=M+123+61*j
            self.text(x, 822, f"{dest}  {word}", 8.3, "b", GREEN if n!=dest else RUST, 57)
            self.link(dest, x-1, 807, 60, 24)
        self.text(R, 822, f"{n:02d} / 12", 9.6, "b", GREEN, right=True)

    def overview(self):
        self.start(1)
        self.text(M, 70, "10 câu mở lời ở Hà Nội", 23, "t", GREEN)
        self.text(R, 69, "Tích khi đã nói không nhìn bài", 9.4, "b", RUST, right=True)
        self.text(M, 91, "Chiều 29/12  ·  Học 6 trang đầu. Tập dẫn ở trang 7–8. Chỉ tra nhân vật ở trang 9–12 khi cần.", 10.7, "b", INK)
        self.text(M, 108, "Sáng 30/12  ·  Nhìn tên điểm, nhớ một mốc và nói một phút. Nhấn tên điểm bên dưới để mở bài mẫu.", 10.45, "r", MUTE, U)
        for i, a in enumerate(self.items):
            y = 119 + i * 61.5
            if i % 2 == 0:
                self.box(M-3, y, U+6, 61.5, PALE, 3)
            self.text(M+4, y+17, f"{i+1:02d}", 9.8, "b", RUST)
            x = M + 27
            w = self.text(x, y+17, a["name"], 11.8, "b", GREEN)
            self.text(x+w+10, y+17, " ".join(a["cue"].split()), 9.4, "b", RUST, R-x-w-15)
            self.text(x, y+35, a["short_vi"], 10.4, "r", MUTE, U-70)
            self.text(x, y+51, a["short_it"], 11.5, "b", GREEN, U-70)
            self.link(2+i//2, M, y+1, U-32, 59)
            self.tick("spoke", i, a["name"], y+49)
        self.box(M-3, 745, U+6, 50, SAND, 5)
        self.text(M+7, 763, "Quên năm? Chỉ vào một chi tiết và hỏi khách xem họ chú ý điều gì trước tiên.", 10.4, "b", RUST)
        self.text(M+7, 783, "Guardate questo particolare. Che cosa vi colpisce di più?", 12, "b", GREEN)
        self.c.showPage()

    def pair(self, y, values, size, leading, bold=False, pad=0, draw=True):
        font = "b" if bold else "r"
        rows = [simpleSplit(s, font, size, COL - 2 * pad) for s in values]
        if draw:
            for j, lines in enumerate(rows):
                for k, line in enumerate(lines):
                    self.text(M+pad+j*(COL+18), y+size+k*leading, line,
                              size, font, GREEN if j else INK)
        return leading * max(map(len, rows))

    def detail(self, i, top):
        a = self.items[i]
        first, last = self.book.ranges[a["id"]]
        self.box(M, top, 26, 23, GREEN, 4)
        self.text(M+6, top+16, f"{i+1:02d}", 11.3, "b", WHITE)
        self.text(M+35, top+17, a["name"], 16.5, "t", GREEN, U-172)
        self.text(R, top+16, f"Tr. {first}–{last}    /    Bài dài  ›", 10, "b", RUST, right=True)
        self.link(self.book.lesson_url(self.book.pages[first][0]), R-120, top, 120, 25)
        self.text(M, top+40, "VIỆT    /    HIỂU Ý", 8.85, "b", RUST)
        people = a["practice"]["people"]
        self.text(M+COL-5, top+40, f"Nhân vật tr. {people}  ›", 9.0, "b", GREEN, right=True)
        self.link(people, M+COL-100, top+26, 100, 19)
        self.text(M+COL+18, top+40, "ITALIANO    /    " + a["spoken"], 9.1, "b", RUST, COL)
        # Keep paired facts on a shared baseline even when a language takes another line.
        facts = list(zip(a["events"], a["events_it"], strict=True))
        assert len(facts) == 3
        def content(size, gap, draw):
            y = top+46
            y += self.pair(y, (a["vi"], a["it"]), size, 1.31*size, draw=draw)
            y += gap
            for j, (vn, it) in enumerate(facts):
                lines = [d+"  ·  "+s for d, s in (vn, it)]
                h = self.pair(0, lines, 9.8, 12.15, pad=5, draw=False)+7
                if draw:
                    self.box(M-1, y, U+2, h, PALE if j % 2 == 0 else "#F7FAF8", 2)
                    self.pair(y+2, lines, 9.8, 12.15, pad=5)
                y += h
            y += gap
            if draw:
                self.text(M, y+9, "CHUYỂN ĐIỂM" if i < 9 else "KHÉP LẠI", 8.9, "b", RUST)
                x = R - 27*len(a["sources"])
                self.text(x-8, y+9, "Nguồn", 8.4, "r", MUTE, right=True)
                for j, url in enumerate(a["sources"]):
                    self.text(x+5, y+9, f"{j+1} ›", 8.6, "b", GREEN)
                    self.link(url, x, y-4, 26, 18)
                    x += 27
            y += 14
            y += self.pair(y, (a["bridge_vi"], a["bridge_it"]), 10, 12.7, draw=draw)
            return y
        end = top + 342
        for tenth in range(119, 99, -1):
            size = tenth/10
            free = end-content(size, 5, False)
            if free >= 0:
                break
        else:
            raise ValueError((a["id"], "too long", free))
        y = content(size, 5+free/2, True)
        assert y <= end+0.1
        self.box(M-1, end+4, U+2, 21, SAND, 3)
        self.text(M+5, end+18, "NHỚ", 8.8, "b", RUST)
        self.text(M+39, end+18, a["rescue"], 9.5, "r", INK, U-45)

    def route(self):
        self.start(7)
        self.text(M, 68, "Tự dẫn 15 phút mỗi điểm", 21, "t", GREEN)
        self.text(R, 66, "Lịch một buổi chiều  ›", 10.4, "b", RUST, right=True)
        self.link(8, R-132, 43, 132, 32)
        self.text(M, 89, "Bấm giờ 5 lượt × 3 phút. Ở mỗi chặng, chỉ một vật, kể một chuyện rồi hỏi khách hoặc nối sang chặng sau.", 10.4, "r", INK, U)
        self.text(M, 106, "Bí ý thì chạm tên điểm để xem lại. Ô bên phải chỉ tích khi tự dẫn đủ 15 phút. Số trang chỉ bản dài.", 10.2, "b", GREEN, U)
        for i, a in enumerate(self.items):
            y = 116 + 68*i
            p = a["practice"]
            assert len(p["vi"]) == len(p["it"]) == 5
            if i % 2 == 0:
                self.box(M-2, y, U+4, 68, PALE, 3)
            name = f"{i+1:02d}    {a['name']}"
            x = M+6+self.text(M+6, y+15, name, 11.4, "b", GREEN)
            first, last = self.book.ranges[a["id"]]
            self.text(x+10, y+15, f"tr. {first}–{last}", 9.6, "r", MUTE)
            self.text(R-6, y+15, "15′", 9.6, "b", RUST, right=True)
            self.text(M+6, y+31, "   ›   ".join(p["vi"]), 10.15, "r", INK, U-48)
            self.text(M+6, y+45, "   ›   ".join(p["it"]), 10.3, "b", GREEN, U-48)
            self.text(M+6, y+60, p["q_vi"]+"    /    "+p["q_it"], 10.1, "r", RUST, U-48)
            self.link(2+i//2, M, y+1, U-35, 65)
            self.tick("timed", i, a["name"], y+43)
        self.c.showPage()

    def plan(self):
        self.start(8)
        self.text(M, 69, "Một buổi chiều tập dẫn", 22, "t", GREEN)
        self.text(R, 66, "13h – 17h    /    Đổi giờ bắt đầu tùy bạn", 9.8, "b", RUST, right=True)
        self.text(M, 92, "Chuẩn bị đồng hồ, bản 76 trang và điện thoại để ghi âm. Chạm từng dòng dưới đây để mở phần cần tập.", 10.5, "r", INK, U)
        rows = [
            ("13h00–13h10", "10′", "Trang 1", "Nói 10 câu mở, mỗi điểm 1 phút. Chưa nhớ thì để ô trống.", 1),
            ("13h10–13h40", "30′", "Trang 2–6", "Mỗi điểm 3 phút. Hiểu ý Việt, đọc to tiếng Ý rồi che bài và kể.", 2),
            ("13h40–14h55", "75′", "Điểm 01–05", "Tập từ Văn Miếu đến Nhà sàn. Mỗi điểm 15 phút, dùng trang 7.", 7),
            ("14h55–15h10", "15′", "Nghỉ", "Uống nước, để giọng nghỉ. Đánh dấu chỗ dễ lẫn.", None),
            ("15h10–16h25", "75′", "Điểm 06–10", "Từ Một Cột đến Ngọc Sơn. Ghi âm điểm bạn thấy khó nhất.", 7),
            ("16h25–16h30", "5′", "Nghỉ", "Nghe lại một đoạn ghi âm. Ghi ra một mốc sai hoặc một câu bị vấp.", None),
            ("16h30–16h50", "20′", "Kiểm tra", "Xáo thứ tự 10 điểm. Mỗi điểm nói 2 phút, chỉ nhìn tên điểm.", 1),
            ("16h50–17h00", "10′", "Sửa chỗ vấp", "Nói lại hai điểm yếu nhất. Kiểm tra giờ, tuyến và điểm hẹn ngày mai.", 7)
        ]
        assert sum(int(row[1][:-1]) for row in rows) == 240
        for i,(time,minutes,tag,desc,link) in enumerate(rows):
            y=107+29*i
            if i%2==0:
                self.box(M-2, y, U+4, 29, PALE, 3)
            self.text(M+4, y+18, time, 9.6, "b", GREEN)
            self.text(M+84, y+18, minutes, 9.7, "b", RUST)
            self.text(M+113, y+18, tag, 9.9, "b", GREEN)
            self.text(M+193, y+18, desc, 10.25, "r", INK, U-197)
            if link:
                self.link(link, M, y, U, 28)
        self.text(M, 366, "Ba phút ở một chặng", 14, "t", GREEN)
        self.text(R, 365, "Mở 5 chặng của từng điểm  ›", 10, "b", RUST, right=True)
        self.link(7, R-158, 345, 158, 29)
        beats = [
            ("0–30 giây", "Chỉ cho khách một chi tiết. Ví dụ, đứng trước bia Hạ Mã, mời khách nhìn hai tấm bia."),
            ("30–90 giây", "Nói chức năng và kể chuyện. Xưa người qua đây xuống ngựa để tỏ lòng kính trọng."),
            ("90–150 giây", "Kể về một người hoặc giải thích ý nghĩa. Gắn việc kính thầy với nơi thờ Khổng Tử."),
            ("150–180 giây", "Đặt một câu hỏi rồi chuyển bước. Nói xong chuyện Hạ Mã mới mời khách nhìn Tứ trụ.")
        ]
        for i,(t,s) in enumerate(beats):
            self.text(M, 389+19*i, t, 10.0, "b", RUST)
            self.text(M+90, 389+19*i, s, 10.3, "r", INK, U-90)
        self.box(M-2, 459, U+4, 57, SAND, 4)
        self.text(M+6, 476, "Nếu bị vấp, mở đúng trang bài dài ghi ở trang 7 rồi đóng lại và nói lại bằng lời của mình.", 10.3, "b", RUST, U-12)
        self.text(M+6, 493, "Chỉ có 2 giờ 30? Dành 40′ học, 50′ tập 10 điểm, 10′ nghỉ, 15′ dẫn điểm yếu nhất, 20′ tự kiểm và 15′ sửa.", 10.0, "r", INK, U-12)
        self.text(M+6, 508, "Lượt rút gọn chỉ kiểm tra được một điểm đủ 15 phút. Sáng mai nhắc lại mỗi điểm trong 1 phút.", 9.55, "r", INK, U-12)
        self.text(M, 543, "Khi đứng trước đoàn", 14, "t", GREEN)
        phrases = [
            ("Chào buổi sáng. Mọi người đủ chưa? Ta bắt đầu nhé?", "Buongiorno a tutti! Ci siamo tutti? Possiamo cominciare?"),
            ("Mời quý vị nhìn hai tấm bia. Theo quý vị, tại sao người ta phải xuống ngựa?", "Guardate le due stele. Secondo voi, perché bisognava scendere da cavallo?"),
            ("Tôi muốn kiểm tra lại chính xác năm đó rồi sẽ báo quý vị sau.", "Preferisco verificare la data esatta. Ve la confermo più tardi."),
            ("Xin đi theo tôi. Qua cổng, ta dừng lại ở bên phải.", "Seguitemi, per favore. Dopo la porta ci fermiamo sulla destra."),
            ("Mình gặp lại ở đây sau mười phút nhé. Chỉ dùng câu này khi đã chốt giờ.", "Ci ritroviamo qui fra dieci minuti. Va bene per tutti?")
        ]
        for j,(v,t) in enumerate(phrases):
            y=562+36*j
            self.text(M, y, v, 9.9, "r", MUTE, U)
            self.text(M, y+15, t, 11.2, "b", GREEN, U)
        self.box(M-2, 737, U+4, 57, PALE, 5)
        self.text(M+6, 754, "Tự kiểm · Không nhìn bài, bạn nói được một mốc đúng, chức năng, một câu chuyện và ý nghĩa của nó?", 10, "b", GREEN, U-12)
        self.text(M+6, 771, "Thêm một câu chuyển điểm. Nếu quên năm, nói điều chắc chắn. Tách tích xưa khỏi sự kiện lịch sử.", 10.15, "r", INK, U-12)
        self.text(M+6, 786, "Trang 9–12 dùng để tra người trong chuyện. Mỗi lần chỉ chọn một người. Chạm để mở  ›", 9.9, "b", RUST, U-12)
        self.link(9, M, 773, U, 21)
        self.c.showPage()

    def people_page(self, n):
        self.start(n)
        self.text(M, 65, self.headings[n], 17.5, "t", GREEN, U-100)
        self.text(R, 64, "‹  Tự dẫn", 10.3, "b", RUST, right=True)
        self.link(7, R-77, 44, 77, 28)
        notes = {
            9: "Phân biệt ba việc    /    Lý Thánh Tông lập đền. Lý Nhân Tông lập trường. Lê Thánh Tông dựng bia.",
            10: "Ở Ba Đình kể cuộc đời Bác. Đến Lăng nói vì sao người dân đến viếng. Sang Nhà sàn kể chuyện đời thường.",
            11: "Giấc mơ và cuộc đời Đức Phật được kể theo truyền thống. Quan Âm là vị Bồ Tát, không gán năm sinh, mất.",
            12: "Lê Lợi trả gươm trong truyền thuyết. Đền thờ Trần Hưng Đạo và Văn Xương Đế Quân, vị thần văn chương."
        }
        self.text(M, 85, notes[n], 10.2, "r", MUTE, U)
        for i,a in enumerate(self.people[(n-9)*4:(n-8)*4]):
            y=99+i*176
            self.box(M-2, y, U+4, 25, PALE, 3)
            left=self.text(M+6, y+17, a["name"], 12.4, "b", GREEN)
            self.text(M+18+left, y+17, a["dates"], 10.0, "b", RUST, U-left-187)
            self.text(R-6, y+16, a["place"]+"  ›", 9.8, "b", GREEN, 149, right=True)
            idx=next(j for j,stop in enumerate(self.items) if stop["page"]==a["chapter"])
            self.link(2+idx//2, R-155, y, 155, 25)
            for tenth in range(118, 96, -1):
                size=tenth/10
                args=(y+31,(a["vi"],a["it"]),size,1.29*size)
                if self.pair(*args, draw=False)<=121:
                    break
            else:
                raise ValueError(a["name"])
            self.pair(*args)
            self.text(M, y+165, f"Bản dài · tr. {a['page']}", 9.1, "b", MUTE)
            x=R-27*len(a["sources"])
            self.text(x-7, y+165, "Nguồn", 8.8, "r", MUTE, right=True)
            for j,url in enumerate(a["sources"]):
                self.text(x+5, y+165, f"{j+1}  ›", 8.9, "b", GREEN)
                self.link(url, x, y+152, 26, 19)
                x+=27
        self.c.showPage()

    def render(self):
        self.overview()
        for n in range(2, 7):
            self.start(n)
            self.detail(2*n-4, 48)
            self.box(M, 423, U, 0.8, RULE)
            self.detail(2*n-3, 435)
            self.c.showPage()
        self.route()
        self.plan()
        for n in range(9,13):
            self.people_page(n)
        self.c.save()
        data = self.buf.getvalue()
        with fitz.open(stream=data, filetype="pdf") as doc:
            assert len(doc) == 12
            assert len(list(doc[6].widgets())) == 10
            marks={w.field_name:w.field_value for pg in doc for w in pg.widgets()}
            assert len(marks)==20 and self.marks.items() <= marks.items()
            for i,person in enumerate(self.people):
                page=doc[8+i//4]
                content="".join(page.get_text().split())
                for k in ("name","dates","vi","it","place"):
                    assert "".join(person[k].split()) in content, (person["name"], k)
                assert set(person["sources"]) <= {link.get("uri") for link in page.get_links()}
            assert len(list(doc[0].widgets())) == 10
            # Fit destinations can be one-based strings or zero-based integers in PyMuPDF.
            refs = [link["page"] for link in doc[0].get_links() if 110 < link["from"].y0 < 740]
            assert [int(p)-1 if isinstance(p, str) else p for p in refs] == [1+i//2 for i in range(10)]
            for i, a in enumerate(self.items):
                page = doc[1+i//2]
                practice = a["practice"]
                for k in ("vi", "it"):
                    for cue in practice[k]+[practice["q_"+k]]:
                        assert cue in doc[6].get_text()
                assert any(l.get("page") in (practice["people"]-1, str(practice["people"])) for l in page.get_links())
                expect = [a[k] for k in ("vi", "it", "name", "spoken", "rescue", "bridge_vi", "bridge_it")]
                expect += [s for group in ("events", "events_it") for event in a[group] for s in event]
                for pg, texts in ((doc[0], [a["short_vi"], a["short_it"], a["cue"]]), (page, expect)):
                    content = "".join(pg.get_text().split())
                    for text in texts:
                        assert "".join(text.split()) in content, (a["id"], text)
                links = page.get_links()
                assert any(l.get("page") in (0, "1") for l in links)
                assert set(a["sources"]+[self.book.lesson_url(self.book.pages[a["page"]][0])]) <= {
                    l.get("uri") for l in links}
        return data


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="Fresh output directory or directory of other editions")
    parser.add_argument("--fonts", type=Path, default="/usr/share/fonts/truetype/noto")
    parser.add_argument("--previous", type=Path, help="Earlier six- or twelve-page guide")
    args = parser.parse_args()
    if not __debug__:
        parser.error("Validation requires Python assertions")
    for key, name in [("r", "Sans-Regular"), ("b", "Sans-Bold"), ("t", "Serif-Bold")]:
        pm.registerFont(TTFont(key, str(args.fonts / f"Noto{name}.ttf")))
    main = run_path(str(Path(__file__).with_name("hanoi-pdf.py")))
    pdf = Recall(main["Book"](main["load"](), "full"), args.previous).render()
    args.output.mkdir(exist_ok=True, parents=True)
    with (args.output / FILENAME).open("xb") as f:
        f.write(pdf)
    print(f"{FILENAME} · 12 pages, 20 practice boxes, 30 bilingual events, 16 profiles")
