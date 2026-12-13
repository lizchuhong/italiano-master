# Lịch sử thay đổi Italiano Master

## 2026-12-13 · Ghi nhớ khóa Gemini trên máy riêng

Yêu cầu của người học là chỉ nhập khóa một lần cho các bài sau và chỉ nhận gợi ý đổi khi hết Free Tier. [So sánh với bản 10/12](https://github.com/lizchuhong/italiano-master/compare/ba0cf02a73d1851292c31d94ab72f1f20cebb85d...fe098d796532e9ce1b313b986aa79db8c1bee8c1) · [Bàn giao và cách kiểm thử](docs/BAN-GIAO.md).

| Trước đây | Thay đổi và ca hồi quy |
| --- | --- |
| Tải lại hoặc đóng trang sẽ mất khóa. | Thêm nút lưu trên máy riêng, chế độ trong phiên, thay và xóa khóa. Dùng chung cho viết ngắn/dài, nói, tour và chấm lại. Kiểm tra bằng hồ sơ Chromium tạm, đóng mở trình duyệt và hai tab. |
| Thiếu xác nhận gửi bài cũng hiện yêu cầu nhập khóa. | Chỉ hỏi phần đang thiếu. Bài mới có khóa đã lưu thì chọn sẵn Gemini và để trống ô đồng ý gửi bài. Vẫn chọn được mô phỏng. |
| Mọi lỗi 429 đều dùng chung cảnh báo. | Chỉ nhắc đổi khóa khi có dấu hiệu rõ về hạn mức Free Tier theo ngày. Kiểm tra giới hạn phút, gói khác, mức 0, phản hồi mơ hồ, chờ theo RetryInfo và thao tác chấm lại thủ công. Không gọi API ngầm. |
| Lỗi 503 của sổ học nhắc vị trí bài và tên nút của tour. | Chỉ rõ bài trong sổ đã lưu và nút **Gửi chấm lại thủ công**. Giữ nguyên hướng dẫn riêng cho tour. |
| Cache v66 | Đồng bộ HTML và precache v67 cho bộ chấm JS v8, CSS v5 và studio JS v5. |

Đạt 158 ca Node và các bài thử Chromium với dữ liệu mô phỏng. Chưa xác minh API hoặc hạn mức bằng khóa thật. Xem [mã thử luồng lưu khóa](tests/gemini-device.cjs).

## 2026-12-10 · Sổ học cá nhân trên GitHub Pages

Mốc trước nâng cấp là [d776a31](https://github.com/lizchuhong/italiano-master/commit/d776a31842db56cdb504d8d48dc5ddee345800ba). Bản nâng cấp nối tiếp lịch sử trên cùng nhánh `main`. Có thể xem từng dòng mã đã thay đổi trong [so sánh từ bản cũ đến bản ứng dụng mới](https://github.com/lizchuhong/italiano-master/compare/d776a31842db56cdb504d8d48dc5ddee345800ba...97e6e83424bac384f384476d41e5dcc99f749996).

| Thay đổi | Bản cũ | Bản mới và kiểm tra hồi quy |
| --- | --- | --- |
| Xuất bản | Bản nâng cấp thử nghiệm ở một Site riêng tư, cần đăng nhập ChatGPT | GitHub Pages chạy ứng dụng tĩnh ở gốc repo. Có bài thử trình duyệt mới, không cookie và không khóa. |
| Độ sâu giáo trình | 58 bài và lộ trình Hà Nội. Tư liệu lịch sử tập trung vào các điểm dẫn tour. | Thêm 6 bài A1–B1, 18 câu đọc hiểu, 36 cụm từ, 12 đề ngắn/dài và bài mẫu. Sáu mốc lịch sử tiếng Ý có nguồn theo bài. [Commit giáo trình](https://github.com/lizchuhong/italiano-master/commit/2525a332cfc719b272ad92fe91908dcb8b193d66) |
| Viết và lưu | Bài tự do dùng chung một bản nháp. Luồng Gemini giới hạn 6.000 ký tự. | Sổ viết mới tách nháp và bài nộp, hỗ trợ 100.000 ký tự, gợi ý trong khi gõ và lưu lịch sử từng lần nộp. Bài thử xác nhận hai lần nộp có ID riêng. |
| Chấm và thử lại | Tour có chấm Gemini và thử lại HTTP 503. | Dùng lại bộ chấm. Chế độ mô phỏng chạy cục bộ. Lưu bài trước khi gửi, thử lại thủ công sau khi tải lại, giữ ID và nội dung. Gửi thật cần khóa trong phiên và sự đồng ý. |
| Âm thanh | Bản ghi tour giữ trong tab, có thể tải về. Tour đã hỗ trợ WebM. | Sổ mới lưu tệp/ghi âm bằng IndexedDB. Đã thử tải WebM, xem lại sau tải lại, kể cả lúc ngoại tuyến. |
| Ôn cá nhân | Có sổ lỗi, thẻ từ và nhận xét trong khóa cũ. | Sổ mới gom lỗi theo chủ đề, liên kết bài gốc, tạo bài luyện từ nhận xét và ghi nhận lần ôn. |
| Lỗi góp ý tại ranh giới câu | Bản thử mới có lúc coi khoảng cách bình thường giữa hai câu là lỗi. | Kiểm tra theo phạm vi câu gốc; ca thử `Local grading uses the task target…` khóa hành vi này. |
| Điều hướng cũ | Hai lối “Luyện viết đoạn” phải mở được cùng bản nháp cũ. Bản thử mới trỏ nhầm hai nút sang sổ mới. | Khôi phục `#luyen-viet` cho các nút cũ và thêm lối “Sổ luyện viết cá nhân”. Kiểm tra T5 đi qua cả trang lộ trình và menu “Thêm”. |
| Chế độ ngoại tuyến | Cache cũ chưa có các tài nguyên của sổ mới. | Đồng bộ HTML, danh sách precache và cache v66; thêm WebM mẫu, ảnh, bài đọc và mã sổ học. |

Mã ứng dụng và các ca hồi quy mới nằm trong [commit ứng dụng](https://github.com/lizchuhong/italiano-master/commit/97e6e83424bac384f384476d41e5dcc99f749996). Kết quả chạy, phạm vi chưa xác minh và cách tiếp tục có trong [bản bàn giao](docs/BAN-GIAO.md).

## Các thay đổi đã tồn tại trước đợt này

| Mốc Git | Chức năng đã có |
| --- | --- |
| [ea4dc51](https://github.com/lizchuhong/italiano-master/commit/ea4dc51) | Đọc WebM tải từ thiết bị và so trích dẫn tiếng Ý theo từ. |
| [e924942](https://github.com/lizchuhong/italiano-master/commit/e924942) | Dẫn chứng từ bản chép lời và kết quả chấm nói từng phần. |
| [a253c17](https://github.com/lizchuhong/italiano-master/commit/a253c17) | Giữ bài tour và cho phép người học thử lại sau HTTP 503. |
| [a39e30b](https://github.com/lizchuhong/italiano-master/commit/a39e30b) | Luyện theo phản hồi đã lưu và thẻ kiến thức lịch sử Hà Nội. |
| [26d57e7](https://github.com/lizchuhong/italiano-master/commit/26d57e7) | Chín bài Hà Nội, bộ soạn bài và quy trình kiểm thử. |
| [d776a31](https://github.com/lizchuhong/italiano-master/commit/d776a31) | Theo dõi lượt nói 15 phút ở mười điểm tham quan. |
