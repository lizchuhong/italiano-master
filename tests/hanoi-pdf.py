"""Regression test the two live exports and round-trip synthetic progress. No learner data."""

from pathlib import Path
import json
import subprocess
import sys
from urllib.parse import parse_qs, urlsplit
from tempfile import TemporaryDirectory

import fitz
from pypdf import PdfReader, PdfWriter
from pypdf.generic import NameObject, TextStringObject, ArrayObject

SCRIPT = Path(__file__).resolve().parents[1] / "teaching-kit" / "hanoi-pdf.py"
FULL = "Ha-Noi-76-trang-co-danh-dau.pdf"
BRIEF = "Ha-Noi-So-doc-theo-ngay-Viet-Y.pdf"


def export(folder, *args, success=True):
    proc = subprocess.run([sys.executable, "-B", SCRIPT, folder, *args], capture_output=True, text=True)
    if success:
        assert proc.returncode == 0, proc.stderr
        print(proc.stdout, end="")
    else:
        assert proc.returncode != 0, proc.stdout


def simulate_pre_v82(path, short):
    # Synthesize the old field structure instead of committing a completed PDF.
    writer = PdfWriter(clone_from=path)
    form = writer.root_object["/AcroForm"]
    drop = {"read_02_2", "read_02_4", "read_02_5", "read_04_2", "read_04_3"}
    old = {
        "read_02_3": ("read_02_2", "Khi mọi người đã lên xe"),
        "read_02_6": ("read_02_3", "Nếu khách muốn nghỉ"),
        "read_04_4": ("read_04_2", "Trước khi chia tay ở khách sạn"),
        "read_04_5": ("read_04_3", "Sáng hôm sau"),
    }
    # Exercise real pre-v88 titles, including a continuation, without copying any marks.
    if short:
        old["read_09_1"] = ("read_09_1", "Từ bệ đá lên mái")
    else:
        old["read_20_1"] = ("read_20_1", "Đường Hùng Vương · toàn cảnh")
        old["read_27_2"] = ("read_27_2", "Từ quảng trường · bệ, cột, mái  ·  tiếp")
    form[NameObject("/Fields")] = ArrayObject(
        [ref for ref in form["/Fields"] if ref.get_object()["/T"] not in drop]
    )
    for page in writer.pages:
        page[NameObject("/Annots")] = ArrayObject(
            [ref for ref in page["/Annots"] if ref.get_object().get("/T") not in drop]
        )
    for ref in form["/Fields"]:
        field = ref.get_object()
        field.pop("/HanoiUID", None)
        if field["/T"] in old:
            name, title = old[field["/T"]]
            field[NameObject("/T")] = TextStringObject(name)
            field[NameObject("/TU")] = TextStringObject(title)
    values = {
        "where_page": "4",
        "where_part": "2",
        "page_03": "/Yes",
        "read_02_3": "/Yes",
        "read_04_2": "/Yes",
        "read_05_1": "/Yes",
        ("read_09_1" if short else "read_27_2"): "/Yes",
        "review_23": "/Yes",
        "speak_28": "/Yes",
    }
    if short:
        values.update(minutes_05="16", run_05="/Yes")
    writer.update_page_form_field_values(None, values, auto_regenerate=False)
    writer.write(path)


def simulate_v84(path):
    """A reader checked the old massage paragraph and bookmarked it on page 2."""
    writer = PdfWriter(clone_from=path)
    form = writer.root_object["/AcroForm"]
    form[NameObject("/Fields")] = ArrayObject(
        [r for r in form["/Fields"] if r.get_object()["/T"] != "read_02_2"]
    )
    page = writer.pages[1]
    page[NameObject("/Annots")] = ArrayObject(
        [a for a in page["/Annots"] if a.get_object().get("/T") != "read_02_2"]
    )
    for r in form["/Fields"]:
        field = r.get_object()
        if field["/T"].startswith("read_02_"):
            ix = int(field["/T"].split("_")[-1])
            if ix > 2:
                field[NameObject("/T")] = TextStringObject(f"read_02_{ix-1}")
    writer.update_page_form_field_values(None, {
        "where_page": "2", "where_part": "3", "read_02_3": "/Yes", "page_02": "/Yes"
    }, auto_regenerate=False)
    writer.write(path)


def inspect(path, short, filled):
    total, pairs, fields, widgets = (18, 54, 108, 124) if short else (76, 233, 326, 401)
    reader = PdfReader(path)
    fs = reader.get_fields()
    assert len(fs) == len(reader.trailer["/Root"]["/AcroForm"]["/Fields"]) == fields
    assert sum(k.startswith("read_") for k in fs) == pairs
    for prefix in ["review", "speak"]:
        assert all(f"{prefix}_{d}" in fs for d in range(23, 31))
    for n in range(2, 18 if short else 77):
        assert len(fs[f"page_{n:02d}"]["/Kids"]) == 2
    assert all(fs[key]["/V"] == "/Off" for key in ["read_02_2", "read_02_4", "read_02_5", "read_04_2", "read_04_3"])
    assert fs["where_page"]["/V"] == ("4" if filled else "3")
    assert fs["where_part"]["/V"] == ("4" if filled else "1")
    assert all(fs[name]["/V"] == "/Off" for name in ("page_03", "read_03_3", "read_03_4"))
    for k in ("read_02_6", "read_04_4", "read_05_1", "review_23", "speak_28"):
        assert fs[k]["/V"] == ("/Yes" if filled else "/Off"), k
    assert fs["read_09_1" if short else "read_27_2"]["/V"] == ("/Yes" if filled else "/Off")
    if short:
        assert fs["minutes_05"]["/V"] == ("16" if filled else "")
        assert fs["run_05"]["/V"] == ("/Yes" if filled else "/Off")
    with fitz.open(path) as doc:
        assert len(doc) == total
        assert sum(len(list(page.widgets())) for page in doc) == widgets
        cover = doc[0].get_text()
        for phrase in [
            "2 buổi × 60 phút",
            "Ôn 15′",
            "Học 75′",
            "Học 65′",
            "Học và bù 45′",
            "Tr. 2 đoạn 2",
            "Spa 18h30",
            "20′",
            "10 phút",
        ]:
            assert phrase in cover, phrase
        assert ("9  Lăng Bác" if short else "27–33  Lăng Bác") in cover
        for page, phrases in [
            (2, ["29/12/2026", "7h30", "6.000.000", "Sapphire", "colazione inclusa", "sei milioni di dong", "Hà Trung", "Sóng Việt", "tasso di cambio", "commissioni", "đổi tiền", "18h30", "vegetariano", "The Oriental Jade", "Spa ·", "Nhà hàng ·"]),
            (3, ["6h", "14h", "mattinata libera", "due del pomeriggio", "lasciare i bagagli", "Hoàn Kiếm", "Tuệ An", "Café Đinh", "Phở 10", "Loading T", "al primo piano"]),
            (4, ["14h", "scheda SIM", "sulla mappa", "The Oriental Jade", "Serene Signature Spa", "Viet Rice Essence", "92–94"]),
        ]:
            text = " ".join(doc[page - 1].get_text().split())
            assert all(p in text for p in phrases)
        if not short:
            items = json.loads(SCRIPT.with_name("hanoi-openings.json").read_text(encoding="utf-8"))
            starts = [5, 13, 20, 27, 34, 41, 48, 55, 62, 69]
            assert [p["page"] for p in items] == starts
            assert "MỞ LỜI" in cover
            for item, target in zip(items, starts[1:] + [76], strict=True):
                page = doc[item["page"] - 1]
                text = "".join(page.get_text().split())
                assert text.index("MỞLỜI") < text.index("TIẾNGVIỆT")
                for k in ("vi", "it", "cue", "spoken"):
                    assert "".join(item[k].split()) in text, (item["id"], k)
                assert any(x.get("page") in (target - 1, str(target)) for x in page.get_links())
            profiles = json.loads(SCRIPT.with_name("hanoi-people.json").read_text(encoding="utf-8"))
            assert len(profiles) == 16
            for profile in profiles:
                page = doc[profile["page"] - 1]
                text = "".join(page.get_text().split())
                assert "NHÂNVẬT" in text
                for k in ("vi", "it", "name", "dates"):
                    assert "".join(profile[k].split()) in text, (profile["name"], k)
                assert any(link.get("page") in (profile["chapter"]-1, str(profile["chapter"]))
                           for link in page.get_links())
            assert "1070" in items[0]["it"] and "1076" in items[1]["it"]
            assert "leggenda" in items[5]["it"] and "leggenda" in items[8]["it"]
        # Both editions must be readable starting directly at either chapter.
        square = " ".join(doc[7 if short else 19].get_text().split())
        mausoleum = " ".join(doc[8 if short else 26].get_text().split())
        assert "Bác Hồ" in square and "primo presidente" in square
        assert mausoleum.index("Hồ Chí Minh") < mausoleum.index("cremazione")
        if short:
            assert mausoleum.index("cremazione") < mausoleum.index("colonne")
        else:
            assert "Tâm nguyện trong Di chúc" in mausoleum
            assert "primo presidente" in mausoleum and "gradoni" not in mausoleum
            assert "gradoni" in doc[27].get_text()
            assert all("· tiếp" not in " ".join(doc[i].get_text().split()) for i in range(4,75))
        page3 = " ".join(doc[2].get_text().split())
        sequence = ["mattinata libera", "Hoàn Kiếm è", "colazione con", "crema d’uovo", "cucchiaino",
                    "Fiume Rosso", "Nel 1010", "Secondo la leggenda", "Nel 1831", "nome della città", "A · Ven hồ", "B · Nhà thờ"]
        for phrase in sequence:
            assert phrase in page3, phrase
            page3 = page3.split(phrase, 1)[1]
        assert "fuso orario" not in doc[2].get_text() and "domattina" not in doc[2].get_text()
        morning = [parse_qs(urlsplit(link["uri"]).query) for link in doc[2].get_links()
                   if link.get("uri", "").startswith("https://www.google.com/maps/dir/")]
        hotel = "92-94 Hàng Trống"
        stops = [hotel, "14B Báo Khánh", "13 Đinh Tiên Hoàng", hotel, "10 Lý Quốc Sư", "8 Chân Cầm", hotel]
        assert len(morning) == 6
        for params, start, end in zip(morning, stops, stops[1:]):
            assert params["travelmode"] == ["walking"] and params["api"] == ["1"]
            assert start in params["origin"][0] and end in params["destination"][0]
        routes = [
            parse_qs(urlsplit(link["uri"]).query)
            for link in doc[3].get_links()
            if link.get("uri", "").startswith("https://www.google.com/maps/dir/")
        ]
        places = ["92-94 Hàng Trống", "61 Mã Mây", "93 Phùng Hưng"]
        assert len(routes) == 3
        for i, params in enumerate(routes):
            assert params["travelmode"] == ["walking"] and params["api"] == ["1"]
            assert places[i] in params["origin"][0]
            assert places[(i + 1) % 3] in params["destination"][0]
        if short:
            clocks = [
                link["uri"].split("/lich/")[-1]
                for link in doc[-1].get_links()
                if "/tu-dan-" in link.get("uri", "")
            ]
            assert clocks == [
                "24/tu-dan-temple",
                "25/tu-dan-academy",
                "25/tu-dan-square",
                "26/tu-dan-mausoleum",
                "26/tu-dan-stilt-house",
                "27/tu-dan-one-pillar",
                "27/tu-dan-tran-quoc",
                "28/tu-dan-hang-bac",
                "28/tu-dan-hoan-kiem",
                "28/tu-dan-ngoc-son",
            ]


def main():
    with TemporaryDirectory() as tmp:
        folder = Path(tmp)
        recall = [sys.executable, "-B", SCRIPT.with_name("hanoi-recall.py"), folder]
        subprocess.run(recall, check=True)
        with fitz.open(folder / "Ha-Noi-10-diem-on-nhanh-Viet-Y.pdf") as guide:
            assert len(guide) == 12
            assert len(set(w.field_name for w in guide[0].widgets())) == 10
            assert "millesettanta" in guide[1].get_text()
            assert "milleottocentoquarantuno" in guide[5].get_text()
            assert "13h10–13h40" in guide[7].get_text()
            assert "Trần Hưng Đạo" in guide[11].get_text()
            for n in (0, 6):
                page = guide[n]
                tick = next(page.widgets())
                tick.field_value = True
                tick.update()
            guide.save(folder / "ticks.pdf")
        subprocess.run([*recall[:-1], folder / "trial", "--previous", folder / "ticks.pdf"], check=True)
        with fitz.open(folder / "trial" / "Ha-Noi-10-diem-on-nhanh-Viet-Y.pdf") as migrated:
            for n in (0, 6):
                assert [w.field_value for w in migrated[n].widgets()].count("Yes")==1
        # Never erase practice checkmarks by exporting a clean copy in place.
        collision = subprocess.run(recall, capture_output=True, text=True)
        assert collision.returncode and "FileExistsError" in collision.stderr
        export(folder)
        for name in [FULL, BRIEF]:
            inspect(folder / name, name == BRIEF, False)
            simulate_pre_v82(folder / name, name == BRIEF)
        export(folder)
        for name in [FULL, BRIEF]:
            inspect(folder / name, name == BRIEF, True)
        other = folder / "new"
        export(other, "--previous", folder)
        for name in [FULL, BRIEF]:
            inspect(other / name, name == BRIEF, True)
        # The original single-output command must keep all fields, even on a rerun.
        export(other / FULL)
        inspect(other / FULL, False, True)
        # v85 had four story fragments. v86 also had the two breakfast walks.
        # Synthesize the additional legacy form fields without using learner files.
        for with_walks in (False, True):
            prior = folder / ("v86.pdf" if with_walks else "v85.pdf")
            writer = PdfWriter(clone_from=other / FULL)
            refs = writer.root_object["/AcroForm"]["/Fields"]
            page = writer.pages[2]
            for i, key in [(3, "ha-noi~2"), (4, "ha-noi~3")]:
                field = next(ref.get_object() for ref in refs if ref.get_object()["/T"] == f"read_03_{i}")
                if with_walks:
                    old = writer._add_object(type(field)(field))
                    old.get_object()[NameObject("/T")] = TextStringObject(f"read_03_{i+2}")
                    refs.append(old)
                    page["/Annots"].append(old)
                field[NameObject("/HanoiUID")] = TextStringObject("airport/" + key)
            values = {"page_03": "/Yes", "read_03_1": "/Yes", "read_03_4": "/Yes",
                      "read_03_2": "/Yes", "where_page": "3", "where_part": "4"}
            if with_walks:
                values.update(read_03_5="/Yes", where_part="5")
            writer.update_page_form_field_values(None, values, auto_regenerate=False)
            writer.write(prior)
            export(prior)
            fs = PdfReader(prior).get_fields()
            assert fs["read_03_1"]["/V"] == "/Yes"
            assert fs["read_03_2"]["/V"] == fs["page_03"]["/V"] == "/Off"
            assert fs["read_03_3"]["/V"] == ("/Yes" if with_walks else "/Off")
            assert fs["read_03_4"]["/V"] == "/Off"
            assert fs["where_part"]["/V"] == ("3" if with_walks else "1")
        # Insert the new paragraph before the old boarding and evening sections.
        v84 = folder / "v84.pdf"
        v84.write_bytes((other / FULL).read_bytes())
        simulate_v84(v84)
        export(v84)
        fs = PdfReader(v84).get_fields()
        assert fs["where_page"]["/V"] == "2" and fs["where_part"]["/V"] == "4"
        assert fs["read_02_4"]["/V"] == "/Yes"
        assert fs["read_02_2"]["/V"] == fs["page_02"]["/V"] == "/Off"
        # A pre-reset calendar has reviews for 20/12. Don't apply its old
        # check marks to changed assignments, even if dates overlap.
        writer = PdfWriter(clone_from=other / FULL)
        for ref in writer.root_object["/AcroForm"]["/Fields"]:
            field = ref.get_object()
            if field["/T"] == "review_23":
                field[NameObject("/T")] = TextStringObject("review_20")
        writer.write(other / FULL)
        for _ in range(2):
            export(other / FULL)
            reader = PdfReader(other / FULL)
            fields = reader.get_fields()
            assert fields["review_23"]["/V"] == fields["speak_28"]["/V"] == "/Off"
            assert fields["page_03"]["/V"] == "/Off"
            assert set(reader.trailer["/Root"]["/HanoiPastChecks"].split()) == {"review_20", "speak_28"}
        original = (other / BRIEF).read_bytes()
        export(other / BRIEF, "--edition", "full", success=False)
        assert (other / BRIEF).read_bytes() == original
        export(folder / "wrong.pdf", "--previous", folder / BRIEF, success=False)
        assert not (folder / "wrong.pdf").exists()
        print("PASS · calendars, reading markers, legacy migration, 10 timers and form round-trip")


if __name__ == "__main__":
    main()
