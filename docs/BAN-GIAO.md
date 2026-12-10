# Bàn giao phát triển Italiano Master

Cập nhật ngày 10/12/2026. Đây là điểm bắt đầu cho người nhận repo khi không còn lịch sử chat. Địa chỉ phát hành cho người học là [GitHub Pages](https://lizchuhong.github.io/italiano-master/). Mã nguồn chuẩn nằm ở nhánh `main` của [lizchuhong/italiano-master](https://github.com/lizchuhong/italiano-master). Trang chủ đọc tệp ở **gốc repo**; không cần máy chủ ứng dụng, bước build, tài khoản ChatGPT hay dịch vụ trả phí. Bản Site riêng tư trước đây là bản thử ở một địa chỉ khác.

## Yêu cầu của chủ dự án và cách nghiệm thu

| Yêu cầu | Hành vi cần giữ | Nơi kiểm tra |
| --- | --- | --- |
| Giáo trình đủ sâu và học theo tiến độ | 58 bài gốc, chín chặng tour, sáu bài mới 25–45 phút. Mỗi bài mới có bài đọc tiếng Ý, cụm từ song ngữ, ghi chú, ba câu đọc hiểu, đáp án, bài viết ngắn/dài và bài mẫu. Lưu câu trả lời và lần hoàn thành. | `#studio`, `#giao-trinh`, `#bai-doc/al-lago`; `tests/studio.test.cjs` |
| Lịch sử tiếng Ý có nguồn | Sáu mốc từ gốc Latinh đến chương trình học qua truyền hình. Nguồn đi cùng từng bài và từng mốc, gồm Treccani, Università per Stranieri di Siena, Accademia della Crusca và Rai Teche. Nội dung Hà Nội nằm ở lộ trình riêng. | `course-expansions.js`, `#lich-su-tieng-y` |
| Nhập văn bản dài, sửa ngay và gửi chấm | Đề ngắn/dài, bộ đếm, góp ý tới từng vị trí trong câu, nút sửa, bản nháp và giới hạn 100.000 ký tự. Điểm mô phỏng ghi rõ ba tiêu chí; AI thật dùng thang 12 có dẫn chứng. | `#viet/ngan`, `#viet/dai`; các ca local grading và live mode trong `tests/studio.test.cjs` |
| Lưu bài và giữ nguyên khi dịch vụ lỗi | Lưu bản nộp có ID riêng trước khi gửi. Sau HTTP 503, tải lại trang hoặc mở đúng bài trong nhật ký, bấm “Gửi chấm lại thủ công”. Lần thử lại cập nhật cùng ID. | `#nhat-ky`, `#bai-lam/<id>`; `tests/pages-smoke.cjs` |
| Ôn theo nhận xét cá nhân | Mỗi chủ đề có lỗi hoặc nhận xét nguồn, ví dụ sửa nếu có, đường dẫn tới bài đã nộp và đề luyện tiếp. Khi có lỗi tái diễn sau lần ôn, chủ đề trở lại danh sách cần ôn. | `#on-rieng`; ca “manual retry or exercises from personal feedback” |
| WebM, microphone và dữ liệu thử | Chọn tệp hoặc ghi rồi dừng, nghe lại, lưu và tải về. Có WebM mẫu dùng tín hiệu âm thanh ngắn. Giới hạn 8 MB và khoảng 3 phút. Mô phỏng kiểm tra đầu vào, không cho điểm phát âm. | `#noi`; kiểm thử WebM công khai và nhánh micro thiếu quyền |
| API cá nhân và quyền riêng tư | Mặc định chạy mô phỏng. Người học tự xác nhận dự án Gemini Free Tier chưa liên kết thanh toán, nhập khóa trong phiên và đồng ý gửi bài đã chọn. Khi hết hạn mức thì dừng. App không bật billing hay yêu cầu gửi khóa trong chat. | `#huong-dan`, [AI-GRADING.md](../AI-GRADING.md), `tests/ai-grader.test.cjs` |
| Phân biệt bằng chứng thật và mô phỏng | Trang hướng dẫn ghi riêng kết quả kiểm thử, các bước API/micro và giới hạn thẩm định giáo trình. | `#huong-dan` và bảng xác minh bên dưới |
| Chạy công khai và lưu đầy đủ lịch sử | GitHub Pages dùng HTML/JS/CSS cùng origin, `.nojekyll` ở gốc. Repo có lịch sử nguồn, yêu cầu, các lỗi từng gặp, kiểm thử và tài liệu phát triển. | [CHANGELOG.md](../CHANGELOG.md), `git log`, `tests/pages-smoke.cjs` |

## Bản đồ mã nguồn

| Tệp | Phần phụ trách |
| --- | --- |
| `index.html`, `guided-flow.js` | Thứ tự nạp, điều hướng, liên kết cũ và mới. Trang chủ dùng sổ học. `#lo-trinh` và `#luyen-viet` vẫn mở được lớp học và nháp kiểu cũ. |
| `course-expansions.js` | Dữ liệu sáu bài mở rộng trong `window.StudioLessons`. Giữ ID khi sửa nội dung. Mảng nguồn gồm tên và URL gốc. |
| `studio.js`, `studio.css` | Trang tổng quan, trình đọc, lịch sử ngôn ngữ, nháp, nộp, lịch sử bài đã làm, sổ lỗi, ghi âm và hướng dẫn. |
| `italian-checker.js`, `italian-checker-ui.js` | Bộ quy tắc cục bộ, phạm vi ký tự trong câu, góp ý và giao diện của khóa gốc. |
| `italian-ai-grader.js` | Kết nối Gemini, kiểm tra sự đồng ý, định dạng WebM/WAV, xử lý trạng thái nhà cung cấp, kiểm chứng dẫn chứng và số điểm. Cả tour và sổ cá nhân dùng chung phần gửi bài. |
| `sw.js`, `manifest.webmanifest` | Tài nguyên ngoại tuyến và phạm vi PWA theo đường dẫn của repo. Khi đổi một tệp đã được đánh phiên bản, cập nhật URL trong HTML, danh sách cache và phiên bản cache. |
| `firenze.webp`, `mau.webm` | Ảnh Mario Roberto Duran Ortiz, bản thu nhỏ WebP theo CC BY-SA 4.0, ghi công tại `#huong-dan`. WebM là tín hiệu thử tổng hợp, không chứa giọng người học. |
| [teaching-kit](../teaching-kit/README.md) | Cấu trúc khóa cũ, thiết kế bài, kiểm tra nội dung, công cụ theo dõi lượt nói và lịch ôn. |

### Hợp đồng dữ liệu người học

- `italiano-intensive-2026-v1` giữ dữ liệu khóa gốc. Bản nháp cũ dùng `state.answers['writing:it:free']`. Liên kết của bản cũ và tính năng xuất/nhập JSON cho khóa gốc cần tiếp tục hoạt động.
- `italiano-hanoi-tour-20261230-v1` và các hậu tố lưu lộ trình tour. `italiano-tour-ai-v1:<task-id>` giữ bản chấm trong tour. Mốc hoàn thành và điểm AI có ý nghĩa riêng.
- Trong localStorage, tiền tố `italiano-studio-v1:` chứa các bản ghi `lesson:`, `draft:`, `work:` và `review:`. Mỗi lần nộp tạo một `work:<uuid>`. Khi chấm lại, đọc bản nộp đã lưu.
- Trong IndexedDB `italiano-studio-audio-v1`, kho `blobs` lưu âm thanh. Các bản ghi tham chiếu `audioRef`. Khóa Gemini nằm trong bộ nhớ phiên.
- Cùng trình duyệt và cùng địa chỉ GitHub Pages có thể đọc lại dữ liệu đã có từ phiên bản cũ. Site riêng và Pages có hai kho riêng. Chức năng xuất/nhập JSON của khóa gốc không chuyển toàn bộ âm thanh và nhật ký studio giữa hai địa chỉ. Repo lưu mã và dữ liệu bài học; bài làm, khóa và bản ghi riêng của người học không thuộc lịch sử Git.

## Bằng chứng kiểm thử ngày 10/12/2026

| Phạm vi | Kết quả |
| --- | --- |
| Nội dung và kiểm thử tự động | Bộ kiểm tra cấu trúc đạt 9 chặng. Đạt 156/156 kiểm thử Node, gồm bộ sửa tiếng Ý, chấm tour và 5 ca tích hợp studio. Tất cả yêu cầu Gemini trong các bài thử được giả lập. |
| Hồi quy khóa cũ | Playwright `tour-reader.cjs` đạt trên 390 px và 1280 px, kiểm tra 9 × 4 bước, 10 bài nói 15 phút, dữ liệu tour cũ và tải lại ngoại tuyến. `audit.mjs T5` đạt T1–T5, gồm 3.278 bookmark cũ. |
| Bản phát hành công khai | [Pages đã triển khai commit ứng dụng thành công](https://github.com/lizchuhong/italiano-master/actions/runs/48498423528). Trình duyệt Chromium trong context mới, không cookie, vào thẳng GitHub Pages. Đã mở giáo trình và nguồn, nộp bài 11.519 ký tự, gặp 503 mô phỏng, tải lại rồi chấm thủ công, xác nhận chỉ có một bản nộp. Đã tải WebM qua ô chọn tệp và mở lại sau khi ngoại tuyến. Không có yêu cầu HTTP sang origin ngoài trong các bước này. |
| Đối chiếu tệp đã phát hành | Tám tệp qua HTTP 200 trùng từng byte với checkout đã kiểm thử, gồm HTML, service worker, mã sổ học, CSS, bài đọc, router, WebM và ảnh. |
| Cần người học hoặc giáo viên xác minh tiếp | Cuộc gọi Gemini với khóa cá nhân thật, chất lượng chấm trên bài thật, ghi âm phần cứng trên thiết bị của người học, tương thích Safari/iOS và thẩm định sư phạm độc lập cho mức A1–B1. |

## Chạy lại sau khi clone

Ứng dụng chạy trực tiếp từ thư mục gốc. Ví dụ dưới đây dùng shell Bash và đặt thư viện kiểm thử ngoài repo. Trên Windows có thể dùng Git Bash. Dùng Node 22 trở lên, Python 3 và Chromium của Playwright. Không cần API key.

```bash
qa_dir="$(mktemp -d)"
npm install --prefix "$qa_dir" --no-audit --no-fund jsdom@26.1.0 playwright@1.65.2
"$qa_dir/node_modules/.bin/playwright" install chromium
export NODE_PATH="$qa_dir/node_modules"
node teaching-kit/check-lessons.cjs hanoi-lessons.js
node --test tests/checker.test.mjs tests/ai-grader.test.cjs tests/studio.test.cjs
node tests/tour-reader.cjs
node tests/audit.mjs T5
node tests/pages-smoke.cjs https://lizchuhong.github.io/italiano-master/
```

Có thể đặt `PLAYWRIGHT_CHROMIUM_EXECUTABLE` trỏ tới Chromium tương thích đã cài sẵn. Để thử bản đang sửa, chạy `python -m http.server 8000` ở gốc repo và truyền `http://localhost:8000/` cho `tests/pages-smoke.cjs`. Lần thử tạo dữ liệu tổng hợp trong context tạm thời.

## Khi nhận một yêu cầu tiếp theo

Đọc các dòng liên quan trong bảng yêu cầu và [lịch sử các lỗi đã sửa](../CHANGELOG.md). Xem `git log --oneline -- <tệp>` hoặc `git show <commit>` trước khi sửa tính năng đã có. Với lỗi mới, ghi điều kiện tái hiện, thêm hoặc cập nhật ca kiểm thử thể hiện lỗi, sửa mã và chạy lại nhóm bị ảnh hưởng. Cập nhật trạng thái đã kiểm thử và việc còn mở trong cùng thay đổi. Khi phát hành, xem kết quả Pages rồi chạy bài thử ẩn danh trên chính địa chỉ công khai.
