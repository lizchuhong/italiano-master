"""AcroForm progress shared by the Hanoi PDF editions. No browser storage is read."""

from collections import defaultdict
from io import BytesIO
import unicodedata

import fitz
from pypdf import PdfReader, PdfWriter
from pypdf.generic import ArrayObject, DictionaryObject, NameObject as N, TextStringObject as S

# The old untagged 76/18 page editions placed three paragraphs on each of pp. 2 and 4.
# Use their stable app keys instead of transferring by ordinal across the new passages.
LEGACY = {
    "read_02_1": "airport/san-bay",
    "read_02_2": "airport/len-xe",
    "read_02_3": "airport/tren-duong",
    "read_03_1": "airport/ha-noi",
    "read_03_2": "airport/ha-noi~1",
    "read_03_3": "airport/ha-noi~2",
    "read_03_4": "airport/ha-noi~3",
    "read_04_1": "airport/sap-den",
    "read_04_2": "airport/hen-gap",
    "read_04_3": "airport/welcome",
}


def roots(reader):
    refs = reader.trailer["/Root"]["/AcroForm"]["/Fields"]
    result = {r.get_object()["/T"]: r for r in refs}
    if len(result) != len(refs):
        raise ValueError("Duplicate field names")
    return result


def previous_values(book, previous):
    """Read only field data, never copy annotations, scripts, or external actions."""
    pdf = PdfReader(previous)
    if len(pdf.pages) != book.total or not pdf.get_fields():
        raise ValueError(f"Expected a fillable {book.total}-page edition: {previous}")
    fields = roots(pdf)
    reads = {k: r.get_object() for k, r in fields.items() if k.startswith("read_")}
    if not reads:
        raise ValueError("No paragraph fields in previous PDF")
    positions = {uid: name for name, uid in book.read_ids.items()}
    tagged = all("/HanoiUID" in field for field in reads.values())
    if not tagged:
        if (
            any("/HanoiUID" in f for f in reads.values())
            or len(reads) != (49 if book.brief else 228)
            or not LEGACY.keys() <= reads.keys()
            or "Nếu khách muốn nghỉ" not in reads["read_02_3"].get("/TU", "")
            or "Trước khi chia tay" not in reads["read_04_2"].get("/TU", "")
        ):
            raise ValueError(
                "Unrecognized untagged form. Keep the original and check the paragraph mapping."
            )
    # Both earlier paragraphs must be checked before their merged paragraph
    # is complete. Keep bookmarks from either half, including untagged books.
    merge = {"airport/ha-noi~3": "airport/ha-noi", "airport/ha-noi~2": "airport/ha-noi~1"}
    seen_uids = set()
    origins = defaultdict(list)
    remap = {}
    for name, field in reads.items():
        if tagged:
            uid = field["/HanoiUID"]
        elif name in LEGACY:
            uid = LEGACY[name]
        else:
            _, page, index = name.split("_")
            title = book.pages[int(page)][int(index) - 1]["heading"]
            legacy = getattr(book, "legacy_headings", {}).get(name, title)
            if not any(compact(label) in compact(field["/TU"]) for label in {title, legacy}):
                raise ValueError(f"Legacy heading changed at {name}. Check its mapping.")
            uid = book.read_ids[name]
        if uid in seen_uids:
            raise ValueError(f"Duplicate paragraph identity {uid}")
        seen_uids.add(uid)
        uid = merge.get(uid, uid)
        if uid not in positions:
            raise ValueError(f"Unknown reading key {uid}")
        remap[name] = positions[uid]
        origins[positions[uid]].append(name)
    # The v82 calendar assigned different tasks to the same dates. Retain its
    # checks separately, without marking the new assignments complete.
    legacy_plan = "review_20" in fields or "speak_20" in fields
    history = set(str(pdf.trailer["/Root"].get("/HanoiPastChecks", "")).split())
    allowed = {f"{kind}_{day}" for kind in ("review", "speak") for day in range(20, 31)}
    if not history <= allowed:
        raise ValueError("Unknown archived calendar field")
    book.past_checks.update(history)
    values = {}
    for name, ref in fields.items():
        field = ref.get_object()
        key = remap.get(name, name)
        if legacy_plan and name in allowed:
            if field["/V"] == "/Yes":
                book.past_checks.add(name)
            elif field["/V"] != "/Off":
                raise ValueError(f"Unknown previous check {name}")
            continue
        if key not in book.expected:
            raise ValueError(f"Unknown field {name}")
        value = str(field["/V"])
        if field["/FT"] == "/Btn":
            if value not in ("/Off", "/Yes"):
                raise ValueError(f"Unknown checkbox state for {name}")
            if value == "/Off":
                continue
        elif field["/FT"] != "/Tx" or (value and (not value.isascii() or not value.isdecimal())):
            raise ValueError(f"Expected a numeric progress field at {name}")
        values[key] = value
    for key, parts in origins.items():
        if len(parts) > 1 and not all(reads[old]["/V"] == "/Yes" for old in parts):
            values.pop(key, None)
            values.pop("page_" + key.split("_")[1], None)
    # A page with new passages is no longer complete. Keep each individual
    # check, even if the paragraph moved, and leave the new ones blank.
    for key in set(positions.values()) - set(remap.values()):
        values.pop("page_" + key.split("_")[1], None)
    if values.get("where_page") and values.get("where_part"):
        old = f"read_{int(values['where_page']):02d}_{int(values['where_part'])}"
        if old in remap and remap[old] != old:
            _, page, part = remap[old].split("_")
            values.update(where_page=str(int(page)), where_part=part)
    return values


def finish(book, changes):
    """Make the cover and footer two widgets of a single form field."""
    writer = PdfWriter(clone_from=book.raw)
    if book.past_checks:
        writer.root_object[N("/HanoiPastChecks")] = S(" ".join(sorted(book.past_checks)))
    form = writer.root_object["/AcroForm"]
    lookup = {r.get_object()["/T"]: r for r in form["/Fields"]}
    keep = ArrayObject([ref for k, ref in lookup.items() if not k.startswith(("map_", "foot_"))])
    for name, uid in book.read_ids.items():
        lookup[name].get_object()[N("/HanoiUID")] = S(uid)
    for n in book.pages:
        kids = ArrayObject([lookup[f"map_{n:02d}"], lookup[f"foot_{n:02d}"]])
        parent = DictionaryObject(
            {
                N("/FT"): N("/Btn"),
                N("/T"): S(f"page_{n:02d}"),
                N("/TU"): S(f"Đã đọc trang {n}"),
                N("/V"): N("/Off"),
                N("/DV"): N("/Off"),
                N("/Kids"): kids,
            }
        )
        ref = writer._add_object(parent)
        for kid in kids:
            widget = kid.get_object()
            for key in ["/FT", "/T", "/TU", "/V", "/DV", "/Ff"]:
                widget.pop(key, None)
            widget[N("/Parent")] = ref
        keep.append(ref)
    form[N("/Fields")] = keep
    if changes:
        writer.update_page_form_field_values(None, changes, auto_regenerate=False)
    form.pop("/NeedAppearances", None)
    buf = BytesIO()
    writer.write(buf)
    return buf.getvalue()


def compact(s):
    return "".join(unicodedata.normalize("NFC", s).split())


def verify(book, pdf, changes):
    """Reopen saved bytes, verify text, clickable areas and both representations of each field."""
    reader = PdfReader(BytesIO(pdf))
    fields = reader.get_fields()
    assert set(reader.trailer["/Root"].get("/HanoiPastChecks", "").split()) == book.past_checks
    canonical = roots(reader)
    assert set(fields) == set(canonical) == set(book.fields)
    assert set(fields) == book.expected
    for n in book.pages:
        assert book.fields[f"page_{n:02d}"] == [1, n]
    seen = defaultdict(list)
    for n, page in enumerate(reader.pages, 1):
        for ref in page["/Annots"]:
            w = ref.get_object()
            if w["/Subtype"] != "/Widget":
                continue
            root = w.get("/Parent", ref).get_object()
            name = root["/T"]
            assert root.indirect_reference == canonical[name]
            if "/Parent" in w:
                assert ref in root["/Kids"] and len(root["/Kids"]) == 2
            if name in book.read_ids:
                assert root["/HanoiUID"] == book.read_ids[name]
            default = {"where_page": "3", "where_part": "1"}.get(
                name, "" if root["/FT"] == "/Tx" else "/Off"
            )
            value = changes.get(name, default)
            assert root["/V"] == w.get("/V", root["/V"]) == fields[name]["/V"] == value, (name, n)
            appearance = w["/AP"]["/N"]
            if root["/FT"] == "/Btn":
                assert w["/AS"] == value and all(appearance[k].get_data() for k in ("/Yes", "/Off"))
            else:
                assert appearance.get_data()
            seen[name].append(n)
    assert seen == book.fields
    with fitz.open(stream=pdf, filetype="pdf") as doc:
        assert len(doc) == book.total and [i for _, _, i in doc.get_toc()] == list(
            range(1, book.total + 1)
        )
        for n, page in enumerate(doc, 1):
            boxes = []
            text_boxes = [word[:4] for word in page.get_text("words")]
            for w in page.widgets():
                assert page.rect.contains(w.rect)
                assert all((w.rect & r).is_empty for r in boxes)
                if w.field_type == fitz.PDF_WIDGET_TYPE_CHECKBOX:
                    x0, y0, x1, y1 = w.rect
                    assert all(
                        x1 <= left or x0 >= right or y1 <= top or y0 >= bottom
                        for left, top, right, bottom in text_boxes
                    ), (n, w.field_name)
                boxes.append(w.rect)
            dests, urls = set(), set()
            for link in page.get_links():
                rect = link["from"]
                assert page.rect.contains(rect) and all((rect & r).is_empty for r in boxes), (n, link)
                if "uri" in link:
                    assert (
                        link["uri"].startswith(book.app)
                        or (n == 3 and link["uri"] in {leg["href"] for r in book.breakfast for leg in r["legs"]})
                        or (n == 4 and link["uri"] in {w["href"] for w in book.walks})
                        or (n == 2 and link["uri"] == book.exchange_url)
                    )
                    urls.add(link["uri"])
                else:
                    target = link["page"]
                    dests.add(int(target) if isinstance(target, str) else target + 1)
            assert all(1 <= x <= book.total for x in dests)
            content = compact(page.get_text())
            if n == 1:
                assert dests == set(range(2, book.total + 1))
                assert {book.date_url(d) for d in book.plan} <= urls
                assert all(f"{d}/12" in content for d in book.plan)
            else:
                assert 1 in dests
            if n == 2:
                assert book.exchange_url in urls
                assert all(compact(t) in content for t in book.notes)
            if n == 3:
                links = {leg["href"] for route in book.breakfast for leg in route["legs"]}
                assert len(links) == 6 and links <= urls
            if n == 4:
                maps = {w["href"] for w in book.walks}
                assert len(maps) == 3 and maps <= urls
                assert all(u.startswith("https://www.google.com/maps/dir/?api=1&") for u in maps)
            if n in book.pages:
                rows = book.pages[n]
                assert book.date_url(book.dates[n]) in urls
                for row in rows:
                    assert book.lesson_url(row) in urls
                    for t in row["p"][2:]:
                        assert compact(t) in content, (n, row["uid"], t[:35])
                if rows[0]["id"] in book.runs:
                    assert book.runs[rows[0]["id"]][1] in urls
            elif n == 18:
                assert {url for day, url in book.runs.values()} <= urls
