# Italiano Master

Học tiếng Ý bằng tiếng Việt với 58 bài trong giáo trình gốc, 9 chặng dẫn tour Hà Nội và 6 bài đọc–viết mở rộng A1–B1. Mở bằng trình duyệt trên máy tính hoặc điện thoại. Việc học, nhận góp ý cục bộ, lưu bài và ôn theo tiến độ đều dùng được mà không cần tài khoản ChatGPT, tài khoản GitHub hay API key.

**[Mở ứng dụng trên GitHub Pages](https://lizchuhong.github.io/italiano-master/)**

| Muốn làm gì | Mở ở đâu |
| --- | --- |
| Tiếp tục bài đang học | [Tổng quan](https://lizchuhong.github.io/italiano-master/#studio) |
| Đọc bài dài hơn, xem từ vựng, đáp án và bài mẫu | [Giáo trình](https://lizchuhong.github.io/italiano-master/#giao-trinh) |
| Đọc lịch sử tiếng Ý và đối chiếu từng nguồn | [Lịch sử tiếng Ý](https://lizchuhong.github.io/italiano-master/#lich-su-tieng-y) |
| Viết đoạn ngắn, bài dài hoặc dán văn bản | [Luyện viết](https://lizchuhong.github.io/italiano-master/#viet) |
| Ghi âm, tải WebM hoặc thử với tệp mẫu | [Luyện nói](https://lizchuhong.github.io/italiano-master/#noi) |
| Xem lại bài, nhận xét, điểm và chấm lại sau HTTP 503 | [Lịch sử học](https://lizchuhong.github.io/italiano-master/#nhat-ky) |
| Luyện lại lỗi trong chính câu mình đã nộp | [Sổ ôn tập](https://lizchuhong.github.io/italiano-master/#on-rieng) |
| Tập dẫn tour theo từng chặng | [City tour Hà Nội](https://lizchuhong.github.io/italiano-master/#tour-ha-noi-3012) |
| Xem giới hạn đã kiểm thử, cách dùng khóa và microphone | [Hướng dẫn](https://lizchuhong.github.io/italiano-master/#huong-dan) |

Ứng dụng mặc định chấm mô phỏng ngay trên thiết bị. Muốn thử AI thật, tự nhập khóa Gemini của dự án Free Tier **chưa liên kết thanh toán** trong ứng dụng và xác nhận riêng cho bài gửi tới Google. Khóa chỉ tồn tại trong bộ nhớ phiên. Không gửi khóa trong chat, ghi vào repo hoặc bật thanh toán. Bài và tiến độ thuộc trình duyệt và địa chỉ web đang dùng. Đổi thiết bị hoặc đổi từ Site riêng sang GitHub Pages sẽ dùng kho dữ liệu khác.

## Chạy từ bản clone

Tại thư mục có `index.html`, chạy `python -m http.server 8000` rồi mở [localhost:8000](http://localhost:8000/). Ứng dụng là HTML/JS/CSS tĩnh, không cần cài thư viện để học. Khi đã tải và lưu vào bộ nhớ đệm một lần, phần học và chấm mô phỏng có thể dùng ngoại tuyến.

## Tiếp tục phát triển

- [Bàn giao yêu cầu, kiến trúc, kiểm thử và việc còn mở](docs/BAN-GIAO.md)
- [Lịch sử nâng cấp và các lỗi cần tránh tái diễn](CHANGELOG.md)
- [Bộ soạn bài và bảo trì](teaching-kit/README.md)
- [Luồng chấm Gemini, cách bảo vệ khóa và giới hạn đánh giá](AI-GRADING.md)
