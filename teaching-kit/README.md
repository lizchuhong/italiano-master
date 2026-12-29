# Dùng lại cách soạn và sửa web học

Bộ này dùng được cho một khóa nói khác. Để thử ngay, sao chép thư mục `teaching-kit` sang một repo trống và chạy:

```sh
node teaching-kit/check-lessons.cjs teaching-kit/example-course.json
```

File mẫu là một bài hoàn chỉnh về đón khách ở bảo tàng. Thay tình huống, từ vựng, câu khách hỏi và tiêu chí đầu ra cho đề tài mới. Website tự chọn cách hiển thị dữ liệu. Tập lệnh kiểm tra chỉ cần Node.js.

## Khi thêm hoặc sửa một bài

1. Viết đầu ra trước. Ví dụ, “đón một khách đến muộn, hỏi vị trí và nhờ họ nhắc lại điểm hẹn”. Dùng ba hành vi người nghe có thể nhận ra.
2. Chọn một kỹ năng cũ để gọi lại và một việc mới cần dạy. Soạn ba cụm nói được ngay; viết câu mẫu, nghĩa tiếng Việt và một câu chuyển sang ý kế tiếp.
3. Soạn câu khách hỏi, hai cách đáp và giải thích bằng ngữ cảnh. Đổi ít nhất một chi tiết ở lượt tự nói để học viên phải vận dụng. Thử che mẫu rồi tự làm bài chỉ bằng dàn ý.
4. Với bài tại điểm, đi theo trình tự **quan sát → ý nghĩa → tương tác → chuyển điểm**. Gắn dữ kiện lịch sử với nguồn của đơn vị quản lý hoặc tư liệu gốc; gọi rõ truyền thuyết. Đánh dấu giờ, chi phí và địa điểm giả định dùng trong bài tập.
5. Đi thử với vai một người mới. Đọc hết mỗi lượt thành tiếng, thử đáp sai rồi làm lại, nói mà không nhìn mẫu, sau đó đóng vai khách hỏi ngoài kịch bản. Nếu câu hỏi đòi dữ kiện chưa dạy, bổ sung nguồn và lời giải hoặc sửa yêu cầu.

## Khi sửa website này

| Phần cần sửa | Nơi sửa |
| --- | --- |
| Chín bài và bốn bước học | [hanoi-lessons.js](../hanoi-lessons.js), [hanoi-roadmap.js](../hanoi-roadmap.js) |
| Năm đoạn nói tại từng điểm, đồng hồ và chuẩn 15 phút | [hanoi-talks.js](../hanoi-talks.js), [hanoi-roadmap.js](../hanoi-roadmap.js) |
| Dữ kiện có nguồn và câu ôn lịch sử | [hanoi-history.js](../hanoi-history.js) |
| Gợi ý từ bài đã chấm, bài sửa lỗi, tải nhận xét | [hanoi-study.js](../hanoi-study.js) |
| Chấm âm thanh hoặc văn bản, xử lý 503 và kết quả từng phần | [italian-ai-grader.js](../italian-ai-grader.js), [AI-GRADING.md](../AI-GRADING.md) |
| Điều hướng chung và kiểu trình bày | [guided-flow.js](../guided-flow.js), [italian-ai-grader.css](../italian-ai-grader.css) |
| Phiên bản tài nguyên trên web và ngoại tuyến | [index.html](../index.html), [sw.js](../sw.js) |

Giữ ID bài ổn định khi sửa tiêu đề hoặc đổi thứ tự. Các khóa `italiano-hanoi-tour-20261230-v1` (ghi chú, tự luyện), hậu tố `-reader` (bước đang học), `-entry-test` (đầu vào) và `italiano-tour-ai-v1:<task-id>` (điểm, phản hồi) có nhiệm vụ riêng. Lộ trình chính dùng `italiano-intensive-2026-v1`. Khi chuyển màn hình trong tour, dừng micro và giữ bản thu để người học quay lại nghe. Khi sửa một tài nguyên đã có cache, cập nhật URL trong cả HTML và danh sách cache, rồi tăng phiên bản cache.

## Ba vòng kiểm tra trước khi phát hành

Từ thư mục gốc của repo này, cài công cụ kiểm thử bên ngoài cây mã nguồn. Ví dụ dùng Node.js 22 trở lên, Python 3 và Chromium của Playwright trên máy có các thư viện hệ thống tương ứng.

```sh
qa_dir="$(mktemp -d)"
npm install --prefix "$qa_dir" --no-audit --no-fund jsdom@26 playwright
"$qa_dir/node_modules/.bin/playwright" install chromium
export NODE_PATH="$qa_dir/node_modules"
node teaching-kit/check-lessons.cjs hanoi-lessons.js
node --test tests/checker.test.mjs tests/ai-grader.test.cjs
node tests/tour-reader.cjs
node tests/audit.mjs T5
```

1. **Nội dung.** Theo từng bài từ mục tiêu đến ba tiêu chí đầu ra. Đối chiếu các tên riêng và mốc năm với nguồn trên thẻ. Bộ kiểm tra tự động bắt sai cấu trúc, ID trùng và đáp án ngoài phạm vi; người đọc vẫn cần duyệt bản dịch và tính hợp lý của tình huống.
2. **Luồng người học.** Chạy cả 36 bước ở màn hình hẹp và rộng, thử chọn sai và đúng, tải lại giữa bài, Back, tiếp tục, giữ bản ghi, quay lại nhận xét, học ngoại tuyến. Dùng dữ liệu kiểm thử giả. Mỗi lượt chấm thật do người học chủ động gửi trong trình duyệt.
3. **Hồi quy và bản công khai.** Chạy lại khóa chính, bản nháp, dữ liệu cũ, tuyến bài, cache. Sau khi Pages báo thành công, mở URL phát hành mới, kiểm tra HTML và phiên bản JS, rồi đi lại một bài trên chính bản đó. Có thể chạy `node tests/tour-reader.cjs https://<chu-repo>.github.io/<repo>/` từ máy truy cập được Pages.

## Soạn một điểm thuyết minh dài
Mỗi địa điểm có ID riêng. Tách mốc theo vật khách đang nhìn, học và tự kể trọn một mốc rồi mới đi tiếp. Khi tổng duyệt, nhóm các mốc liên tiếp thành năm lượt. Trong mỗi lượt, chuẩn bị một lời dẫn tiếng Ý, một việc cụ thể để người học tự triển khai, một câu khách hỏi và một gợi ý trả lời. Mỗi lượt dành ba phút cho người học nói. Đặt nguồn và gợi nhớ tiếng Việt trong `HanoiTalkSources`. Lượt tập đi từ 3 lên 9 rồi 15 phút tại cùng một điểm. Ghi thời gian tự luyện riêng ở `longStops`; điểm AI chỉ phản ánh trích đoạn đã nộp.

Khi dùng ở website khác, sao chép **mẫu + bộ kiểm tra + quy trình duyệt** trước. Chép từng phần giao diện hoặc lưu tiến độ khi đã xác định đường dẫn, khóa lưu trữ và cách phát hành của website đích.

## Học song ngữ, sân bay và đọc lại

Xem [quy tắc sửa](../docs/QUY-TAC-SUA-APP.md) trước khi cập nhật. Dùng môi trường kiểm thử đã cài ở trên. Chạy `python3 -m http.server 8000 --bind 127.0.0.1` tại gốc repo trong cửa sổ riêng. Các bài sau bổ sung cho ba vòng kiểm tra.

```sh
node --test tests/studio.test.cjs
node tests/hanoi-calendar.cjs http://127.0.0.1:8000/
node tests/hanoi-transfer.cjs http://127.0.0.1:8000/
node tests/hanoi-guest-listening.cjs http://127.0.0.1:8000/
node tests/hanoi-reread.cjs http://127.0.0.1:8000/
node tests/hanoi-voice.cjs http://127.0.0.1:8000/
node tests/gemini-device.cjs http://127.0.0.1:8000/
node tests/pages-smoke.cjs http://127.0.0.1:8000/
```

Sau khi Pages triển khai, chạy lại bốn bài `hanoi-*` và `pages-smoke.cjs` với URL công khai có tham số phiên bản mới. Bài kiểm tra giọng đọc bắt văn bản chuyển tới bộ đọc, không đánh giá âm thanh thiết bị. Khi cập nhật nội dung, đọc soát bản Việt và Ý cạnh nhau, kể cả các đoạn bổ sung. Khi bổ sung tập lệnh, đồng bộ thứ tự nạp trong `index.html`, `sw.js` và bộ dựng trang thử ở `tests/ai-grader.test.cjs`.

`tests/hanoi-voice.cjs` dùng bộ thu của Chromium với âm thanh do Web Audio tạo. Mọi yêu cầu chấm đều bị chặn và trả kết quả giả lập. Kiểm tra các lối vào khung thu ở chặng học, sân bay, đọc lại, cuối buổi, tổng kết khóa gốc và bài đọc. Thử cả khi từ chối quyền, rời màn hình lúc đang xin quyền, thay bản thu, nhận kết quả thiếu bằng chứng và tải lại ngoại tuyến. Không dùng khóa hay bản ghi cá nhân cho kiểm thử tự động.

Từ v76, `hanoi-calendar.cjs` duyệt ba bước của từng mốc theo lối đi và kiểm tra danh sách khóa của năm lượt tổng duyệt. `hanoi-reread.cjs` kiểm tra từng cặp Việt – Ý và phát hiện nếu bài Hạ Mã bị trộn lại với cổng. `hanoi-voice.cjs` kiểm tra tách bản thu khi đổi mốc. `tour-reader.cjs` kiểm tra mẫu nghe trong năm lượt tổng duyệt. Khi đổi tuyến, cập nhật các mốc đối chiếu theo sơ đồ có căn cứ trước khi thay số lượng trong kiểm thử.

V77 bổ sung ca học dở giữa buổi. Chạy `tests/hanoi-transfer.cjs` cho cả hai kích thước để thử dữ liệu v76, 16 cặp lời ngắn, nút che, nội dung nghe, hai hướng khi hỏi khách trên xe, bài đầy đủ, tám câu hỏi, ba lượt tự luyện, chọn lại bước, tải lại khi tắt mạng và trường hợp hết chỗ lưu. Chạy `tests/hanoi-voice.cjs` để đảm bảo chuyển câu dừng micro, mẫu thu đổi sang lời đang thấy và bản thu của cùng tình huống vẫn nghe được khi tạm nghỉ rồi quay lại trong phiên tour. Thử thẻ đầu trang sau khi mở bài đón khách rồi sau khi chọn lịch. Không dùng dữ liệu của người học khi thử.

Từ v78, chạy thêm `node tests/hanoi-continuous.cjs http://127.0.0.1:8000/` và lặp lại với URL Pages. Kiểm thử đo số thao tác vào bài, đối chiếu 44 đoạn với nội dung hiển thị, thứ tự 74 mốc, nghe từ vị trí đọc, dừng đọc, mười bài dài, hai khung thu liên tiếp, dữ liệu cũ, tải lại và mở ngoại tuyến. Đọc soát song ngữ bằng mắt khi sửa câu hoặc chuyển mốc. Kiểm tra đầu ra cho bộ đọc bằng văn bản, kiểm tra micro bằng tín hiệu tổng hợp. Khi đối chiếu điểm phát âm, chỉ tìm tiêu đề kết quả vì chuỗi ngày tháng cũng có thể chứa 9/12.

### Từ v79 · Bản đọc đủ 15 phút

Chạy `node tests/hanoi-continuous.cjs http://127.0.0.1:8000/` rồi chạy lại với URL Pages của bản phát hành. So toàn văn của 233 cặp đang hiển thị với dữ liệu Việt và Ý, kiểm tra 74 mốc, 10 chuyện mở rộng và ít nhất 1.800 từ nói mỗi điểm. Mở Ôn nhanh và quay lại để kiểm tra hai dấu đọc. Thử nghe cả nhánh nghỉ và nhánh Hà Nội từ đường dẫn `/doc-lien/airport/ha-noi`. Kiểm tra bài đón khách, lịch, đọc lại, micro, ngoại tuyến và URL của các tệp đã tăng phiên bản.

### Từ v83 · Lịch 23–30/12

Chạy thêm `node tests/hanoi-sprint.cjs http://127.0.0.1:8000/` và lặp lại với URL Pages. Kiểm tra 23/12 tùy chọn, 7 ngày 24–30/12, các mức 60, 85, 90 và 120 phút, thứ tự học trước rồi mới tự dẫn, hai ngày ôn nhẹ, dữ liệu dở dang ở sân bay, lượt tự xác nhận và chế độ ngoại tuyến. Khi sửa lịch, giữ `tests/hanoi-calendar.cjs` để kiểm tra kho bài cũ và mọi liên kết có mã mốc.

### Từ v81 · Đọc và đánh dấu theo hai bản in

Chạy `node tests/hanoi-book-plan.cjs http://127.0.0.1:8000/` trước khi phát hành và lặp lại trên Pages. Xem thêm `tests/hanoi-continuous.cjs` để kiểm tra 233 đoạn bản chính, 54 đoạn ôn và số đoạn từng trang. Kiểm tra mốc đang đọc khi tải lại, ô tích từng đoạn và toàn trang, đổi bản, thu rồi đọc tiếp, các đích tự dẫn, ngoại tuyến và bộ nhớ đầy. Chạy `tests/hanoi-sprint.cjs` để kiểm tra tổng phút và việc tách thời gian tự dẫn khỏi đọc bài.

### Từ v82 · Xuất hai PDF có lịch và ô tích

Ở v83, xuất lịch mặc định 120 phút thành hai buổi 60 phút từ 24–28/12. Buổi 23/12 có thể bỏ qua. Giữ 20 phút ngày 29 và 10 phút ngày 30. Lịch 20–30/12 của v80–82 là lịch cũ. Kiểm tra các đường dẫn của cả hai lịch.

Tại gốc repo, dùng Node.js 22, Python 3.10 trở lên và ba phông NotoSans-Regular.ttf, NotoSans-Bold.ttf, NotoSerif-Bold.ttf. Mặc định dùng thư mục `/usr/share/fonts/truetype/noto`. Trên máy khác, truyền `--fonts` với đường dẫn tới thư mục phông. Các phiên bản sau đã được thử cùng nhau.

```sh
python3 -m pip install "reportlab==4.4.10" "pymupdf==1.26.6" "pypdf==6.21.4"
python3 -B teaching-kit/hanoi-pdf.py ../hanoi-pdf
python3 -B tests/hanoi-pdf.py
```

Thư mục đích nhận **Ha-Noi-76-trang-co-danh-dau.pdf** để học và **Ha-Noi-So-doc-theo-ngay-Viet-Y.pdf** để ôn. Lệnh cũ nhận một tên `.pdf` bất kỳ vẫn xuất bản đầy đủ có lịch. Với tên khác cho bản ôn, thêm `--edition brief`. Không đưa hai bản đã điền vào repo.

Bản dài tự thêm lời mở, cách đọc năm và tiểu sử từ [hanoi-openings.json](hanoi-openings.json) và [hanoi-people.json](hanoi-people.json). Để in thêm **Ha-Noi-10-diem-on-nhanh-Viet-Y.pdf**, chạy lệnh đầu bên dưới. Chạy lệnh thứ hai khi muốn mang theo ô tích của bản 6 hoặc 12 trang, dùng thư mục đích mới.

```sh
python3 -B teaching-kit/hanoi-recall.py ../hanoi-pdf
python3 -B teaching-kit/hanoi-recall.py ../hanoi-moi --previous ../hanoi-pdf/Ha-Noi-10-diem-on-nhanh-Viet-Y.pdf
```

Bản này có 12 trang. Mở lịch ở trang 8, thử từ trang 1 sang trang 2–6, tập ở trang 7 rồi tra nhân vật ở trang 9–12. Kiểm tra câu hỏi, liên kết nguồn, quay về điểm và hai loại ô tích. Trên bản 76 trang kiểm tra vòng Điểm tiếp từ trang 5 đến trang 76, kiểm tra chữ Việt – Ý trên cả hai cột. Dùng bài dài cho lượt bấm giờ. Chỉ đọc khung ngắn khi cần gợi ý.


#### Giữ tiến độ khi xuất lại

- Khi tệp cũ có ô ngày 20/12, các dấu Ôn và Nói đã tích được giữ riêng ở `/HanoiPastChecks` trong PDF. Bìa liệt kê ngày đã tích ở lịch cũ. Chưa tích các nhiệm vụ mới. Các lần xuất sau từ mẫu v83 giữ cả phần lưu riêng lẫn dấu ngày mới. Bản dài có 325 trường tại 400 vị trí. Sổ ôn có 107 trường tại 123 vị trí.
- Khi xuất lại vào cùng tệp, công cụ tự đọc dấu trong tệp đó. Để giữ nguyên bản cũ, dùng một thư mục đích mới và truyền `--previous` như dưới đây. Hai thư mục dùng hai tên chuẩn. Khi xuất lẻ, có thể truyền đường dẫn đến một PDF cũ cùng loại.
- Dùng bản người học đã lưu sau khi tích. Tệp đã in thành PDF mất biểu mẫu và không còn dữ liệu để chuyển. Dấu trên trình duyệt, trên bản tải về và trên bản đã lưu ở nơi khác độc lập với nhau.
- Công cụ đọc ô đã điền, chưa hỗ trợ chuyển nét bút, chú thích tự do hoặc chữ ký. Nếu tệp cũ có các mục này, giữ bản gốc và xuất sang thư mục mới. Nếu không nhận ra mã đoạn, biểu mẫu hoặc loại sổ, kiểm tra tệp nguồn trước khi chạy lại.

```sh
python3 -B teaching-kit/hanoi-pdf.py ../hanoi-moi --previous ../hanoi-pdf
python3 -B teaching-kit/hanoi-pdf.py ../on-moi.pdf --edition brief --previous ../on-cu.pdf
```

#### Kiểm tra khi sửa bài

1. Giữ `pagination.pages`, `pagination.reviewPages`, `uid` trong `hanoi-continuous.js`. Bài đón khách gồm 6, 4, 5 cặp ở trang 2, 3, 4. Đối chiếu 233 cặp bản đầy đủ và 54 cặp bản ôn. Trang 2 giữ mẫu nhắn tiếng Việt cho dịch vụ trong khung riêng. Trang 4 chỉ nói với đoàn bằng tiếng Ý khi trao SIM.
2. Giờ học, điểm mới và liên kết tự dẫn lấy từ `hanoi-sprint.js`. Lời nhắc ngắn trong `DAILY`, `NOTES`, `LAST`, `QUICK` và `CUES` của `hanoi-pdf.py` do người soạn rút gọn để vừa trang. Khi đổi lịch, đọc soát các câu này, phạm vi trang, ngày tự dẫn và các kiểm thử. Số trong ngoặc nhọn ở `DAILY` là tham chiếu theo bản dài, được đổi sang trang của sổ ôn.
3. `hanoi_forms.py` ghép ô trang trên bìa và chân trang bằng một trường có hai vị trí hiển thị. Giữ mã đoạn `/HanoiUID` và quy tắc chuyển dấu v80/v81. Kiểm thử dùng tiến độ giả để thử xuất lại và chuyển bốn đoạn mới mà không tự tích. Xuất thử cả hai bản, xem trang 1–5, trang 76 và bảng tự dẫn ở trang 18. Bấm thử ngày có hai và ba điểm và lưu lại sau khi điền số phút.
4. Chạy lại các bộ thử đón khách, đọc liền, lịch, đọc lại và ghi âm trên máy và trên Pages. Kiểm tra 67 thẻ ngắn, hai nhánh trên xe, người nhận SIM, các liên kết trong lịch 24 và 29/12 và việc tách mẫu nhắn khỏi lời đọc.

### Từ v84 · Lời chỉ đường và bản đồ đi bộ

Đọc `walks` từ `hanoi-transfer.js`. Giữ thứ tự ba chặng và một dấu cho trang 4 đoạn 3 ở cả hai bản. Đối chiếu các cặp lời dẫn, 3 đường dẫn Google Maps và các tham số điểm đi, điểm đến, đi bộ. Mỗi cặp Việt và Ý bắt đầu cùng dòng trên PDF. Kiểm tra trang 4 sau khi sửa lời dẫn. Địa chỉ web và ghi chú riêng nằm ngoài lời đọc. Giữ nguồn đối chiếu trong [bàn giao](../docs/BAN-GIAO.md).

### Từ v85 · Đón khách sớm và đổi tiền ở Nội Bài

Trang 3 đoạn 1 cần khớp với 9 câu đầu ở bước kể chuyện trên xe. Kiểm tra cả hai nhánh nghe chuyện và nghỉ ngơi. Mốc 14h, điều kiện nhận sớm và gửi hành lý vẫn phải có ở phần đến khách sạn.

Ở lịch 24 và 29, mở trang 2 đoạn 2. Kiểm tra quầy, phí và đề nghị đổi sau. Ở bước hành lý, nghe câu 3 rồi tải lại. Trong cả hai PDF, bấm tiêu đề đoạn mới và kiểm tra nguồn nhà ga T2. Chạy `python3 -B tests/hanoi-pdf.py` để kiểm tra cả dấu cũ. Dấu ở đoạn 3 của trang 2 bản v84 phải chuyển theo nội dung lịch tối sang đoạn 4, giữ đoạn đổi tiền chưa đọc.

### Từ v87 · Hai đoạn nói và hai lối đi riêng

Từ lịch 24 và 29/12 mở trang 3. Nghe đoạn đầu phải được cả lời dặn, dạo hồ, phở và cà phê, rồi chuyện tên Hà Nội. Nghe riêng đoạn 2 bắt đầu ở mặt hồ. Cả hai lượt đều dừng trước phần A. Chọn đoạn 3 hoặc 4 để nghe đúng một lối đi, kiểm tra ba bản đồ của mỗi tuyến. Đối chiếu các câu 1–9, 10–18, 19–23 và 24–28 trong bước 5.

Chạy `python3 -B tests/hanoi-pdf.py`. Kiểm tra dấu từng đoạn khi gộp, chỗ đọc cũ và thứ tự hai tuyến. Trong PDF v86, đoạn 1 và 4 thành đoạn 1, đoạn 2 và 3 thành đoạn 2, đoạn 5 và 6 thành đoạn 3 và 4. Với bản từ v85 trở về trước, hai đoạn chỉ đường chưa có nên để trống. Đối chiếu 233 và 54 đoạn trên hai bản.

### Tờ tiếng Ý cho khách đi bộ

Từ gốc repo, dùng cùng phông Noto và thư viện Python của hai bản giáo trình. Tạo tệp mới bằng `python3 -B teaching-kit/hanoi-breakfast.py Colazione-ad-Hanoi.pdf`. Tờ một trang chỉ có tiếng Ý. Ba nút Mappa của mỗi tuyến lần lượt dẫn từ khách sạn đến quán ăn sáng, từ đó tới quán cà phê rồi từ quán cà phê về khách sạn. Lấy URL từ `breakfast` của bài đón khách. Khi thay quán, đọc lại cả sáu lời chỉ đường rút gọn, kiểm tra tên và giờ, đối chiếu địa chỉ với nguồn và kiểm tra sáu liên kết của trang 3. Không đưa số liên hệ riêng hoặc thông tin điều hành vào tờ này.

### In riêng lời dẫn trang 3

Chạy `python3 -B teaching-kit/hanoi-morning.py Trang-3-Mot-buoi-sang-Ha-Noi.pdf` từ gốc repo với môi trường dùng để in giáo trình. Chọn tên tệp đích chưa tồn tại. Tờ song ngữ một trang chỉ chứa hai đoạn đầu và hai liên kết mở phần nghe. Khi sửa câu, kiểm tra vị trí ngắt hơi `boundaries`, đối chiếu nguyên văn hai cột và xem lại bản in. Tờ riêng không chứa ô đánh dấu hoặc hướng đi bộ. Đường đi bộ vẫn có trong giáo trình và tờ dành cho khách.
