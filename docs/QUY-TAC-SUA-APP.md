# Quy tắc sửa Italiano Master

## Mở lời, nhân vật và tập dẫn một buổi chiều · bản in v89

1. Mỗi điểm cần mở độc lập được bằng tiếng Việt và tiếng Ý. Tách năm lập, thời điểm đổi tên, niên đại phần đang nhìn và lần dựng lại. Theo sử liệu, Văn Miếu dựng tháng Tám âm lịch năm 1070, Quốc Tử Giám lập năm 1076. Đừng tự đặt ngày khi chỉ biết tháng hoặc thế kỷ. Hàng Bạc dùng mốc nghề, Hồ Gươm tách năm lên ngôi khỏi truyền thuyết.
2. Gắn nhân vật quan trọng với một vật hay không gian cụ thể. Chọn xuất thân, bước ngoặt, việc làm, cuối đời khi rõ và ảnh hưởng. Tôn trọng khác biệt giữa người thật, hình tượng tôn giáo và chuyện truyền lại. Kiểm tra từng nguồn ở trường `sources`. Không chèn URL giữa lời dẫn.
3. Khi xuất lại, giữ sáu trang học chính, hai trang luyện và bốn trang tra. Kiểm tra 10 đường dẫn từ mục lục, 5 chặng theo đúng thứ tự mỗi điểm, 16 mục nhân vật và hai bộ dấu độc lập. Đủ 15 phút được xác định bằng tự dẫn. Chưa biết năng lực của người học từ số trang.
4. Phải đối chiếu lại [dữ liệu mở lời](../teaching-kit/hanoi-openings.json), [nhân vật](../teaching-kit/hanoi-people.json) và lịch khi sửa đoạn, lịch, số trang hoặc nguồn. Không đưa PDF cá nhân vào Git.

## Nghe theo góc nhìn khách và kiểm tra thông tin đoàn · v89

1. Đọc liền các điểm rồi mở lẻ từng điểm. Khi đổi nhân vật, quay về một mốc cũ hay kể chuyện dân gian, phải có câu dẫn đủ để khách chưa biết lịch sử Việt Nam theo kịp. Đừng cho hướng dẫn viên trả lời thay khách. Đối chiếu số liệu, tên người và lời hẹn kể tiếp trước khi bỏ câu lặp.
2. Ở sảnh đến, phân biệt khoản cần thanh toán khi tới khách sạn với khoản có thể đổi sau. Kiểm tra thời gian, số phòng, loại giường, ăn sáng, đơn giá theo phòng, nơi trả tiền và điều kiện đổi tiền. Đổi dữ kiện ở bài đón phải rà lại cả bài trên xe, sảnh khách sạn, câu luyện ngắn, lịch và cả hai PDF.
3. Giữ `airport/hanh-ly~doi-tien` cùng mã dấu đọc. Kiểm tra riêng nhánh nghỉ, nhánh kể, hai tuyến ăn sáng, sáng hôm sau và ba tình huống cuối. Phát thử đoạn ngắn cuối chương trên màn hình rộng để chắc chắn dấu đọc không lùi. Chạy cả `tests/hanoi-guest-listening.cjs` trước và sau khi triển khai.

## Thuyết minh khi mở lẻ và khi đọc liền · v88

1. Đọc cả hai cột như đang dẫn khách. Mở đầu mỗi chặng cần tự đứng được nếu khách vừa nhập đoàn. Lúc chuyển chặng, nối với chi tiết vừa gặp. Ở Lăng, giới thiệu Bác và lý do đến viếng trước kích thước, cột và vật liệu.
2. Để bài tập ghi nhớ, câu đố và yêu cầu đóng vai trong phần tự luyện. Khi thay lời nối, đối chiếu mốc, nhân vật, công năng, xuất xứ, đồ vật, chỉ đường và nguồn của đoạn trước. Đủ số từ vẫn phải đọc lại để phát hiện chỗ nhảy thời gian hoặc hứa kể rồi bỏ quên.
3. Bảo toàn khóa đoạn và trang của cả hai bản sách. Cập nhật tiêu đề in, nguồn, câu nhớ, mẫu nói và lịch nếu mạch kể thay đổi. Thử cả đường dẫn trực tiếp vào chương, khôi phục dấu cũ và phần nghe ngoại tuyến. Dùng dữ liệu giả khi kiểm tra ghi âm và API.

Bản công khai chạy từ thư mục gốc trên nhánh `main`. Đọc [hướng dẫn cho người sửa](../AGENTS.md), [bàn giao](BAN-GIAO.md) và [lịch sử thay đổi](../CHANGELOG.md) khi bắt đầu. Dùng `git log --oneline -12` để biết phiên bản gần nhất và `git show <mã-commit>` để xem thay đổi thực tế.

## Mạch lời dẫn trên xe · v87

- Đọc liền phần dặn nhận phòng, dạo hồ, ăn sáng và cà phê trứng. Kể chuyện tên thành phố bằng một đoạn riêng nối tiếp hình ảnh mặt hồ. Không chèn bữa sáng vào giữa các mốc lịch sử.
- Hai lựa chọn chỉ đường đứng sau lời dẫn chính. Khi nghe từ đầu, dừng trước chỉ đường. Khi mở một tuyến, chỉ nghe tuyến đó. Giữ chỗ đọc và từng dấu cũ khi gộp đoạn, kiểm tra cả bản đầy đủ và bản ôn.

## Tự đi ăn sáng trong lúc chờ phòng · v86

- Giữ hai tuyến độc lập, mỗi tuyến có ba chặng đi bộ khép kín từ The Oriental Jade. Kiểm tra địa chỉ, giờ mở và nguồn khi đổi quán. Nêu giờ tham khảo, đừng hứa khách có bàn hoặc phòng đã sẵn sàng.
- Dùng mã đoạn ổn định, giữ hai ngôn ngữ cùng thứ tự và không đưa URL vào lời đọc. Thử cả hai lịch, từng tuyến, nhánh khách nghỉ và bản ôn. Mọi đoạn mới phải chưa tích trong PDF chuyển từ bản trước. Kiểm tra đường đi tối riêng.

## Đón lúc 6h và hỏi đổi tiền tại sảnh đến từ v85

- Dùng chính buổi sáng đón khách. Giữ mốc nhận phòng từ 14h ngay cả khi bỏ phần kể chuyện. Chờ lễ tân xác nhận trước khi nói có thể lên phòng. Nếu chưa được nhận phòng, hướng dẫn gửi đồ và để khách tự chọn cách nghỉ ngơi.

- Giữ lời đổi tiền sau khi kiểm hành lý và trước lúc ra xe, cùng nguồn ở app và trang 2 hai bản PDF. Đối chiếu thông tin quầy với sân bay. Không lấy giờ ATM làm giờ quầy, không ấn định tỷ giá, phí hay hứa chỗ rẻ nhất.
- Giữ mã đoạn cũ và tách dấu đoạn mới. Khi chèn đoạn, đối chiếu liên kết lịch, hướng dẫn trên bìa, vị trí hiện tại và ô hoàn thành trang của bản trước. Thử cả tệp gắn mã và biểu mẫu cũ.

## Đường đi bộ trong bài đón khách · v84

- Tra đúng địa chỉ và chi nhánh trước khi viết hướng dẫn. Chỉ dùng địa chỉ công khai. Giữ bước hỏi lại giờ và vị trí đã xác nhận. Không tự đặt giờ ăn, thời gian đi đường hay hướng rẽ chưa kiểm chứng.
- Dùng cùng dữ liệu ba chặng của `hanoi-transfer.js` cho lời đọc, luyện nói, hai bản đọc liền và hai PDF. Giữ thứ tự từ khách sạn đến spa, đến nhà hàng rồi trở về khách sạn. Tên Hàng Bạc ở đây là mốc rẽ. Phần kể chuyện Hà Nội vẫn giới thiệu chung về thành phố.
- Liên kết chỉ mở khi người học chọn. Tách URL và ghi chú khỏi câu đọc. Giữ các câu cũ đúng vị trí, mã đoạn `le-tan~duong`, dấu đọc và các ô ngày. Thử lối tắt ngày 24 và 29, bước 7, bản gọn, bản đầy đủ, cả hai trang 4 và thứ tự điểm đi, điểm đến ở chế độ đi bộ.

## Lịch từ nửa bài đón khách · v83

- Tính bảy ngày 24–30/12. Buổi 23/12 là tự chọn, bỏ qua không phát sinh bài bù. Ngày 24 luôn có phần đón đoàn. Ưu tiên mở đúng câu đã lưu. Nếu chưa có dấu, gợi ý xem lại trang 2 đoạn 4 rồi tiếp tục trang 3–4.
- Từ 24 đến 28/12 mặc định hai buổi 60 phút, mỗi ngày ôn 15 phút. Học điểm trước lượt tự dẫn, có thể trong cùng ngày. Dành 15 phút riêng cho mỗi lượt, kể cả khi đổi quỹ giờ. Tổng đủ mười điểm trước 29/12. Ngày 29 chỉ 20 phút và 30 chỉ 10 phút.
- Tách ô ngày khi đổi nhiệm vụ. Giữ lượt 15 phút theo mã điểm, dữ liệu đọc và câu cần sửa. Khi chuyển mẫu v82, lưu riêng các ô Ôn và Nói đã tích của lịch cũ. Khi xuất lại cùng lịch v83, giữ nguyên các ô ngày hiện tại. Thử cả hai tình huống.
- Liên kết lịch cũ 20–22/12 mở buổi 24/12. Liên kết bộ đếm cũ mở đúng địa điểm. Giữ cả các bước gốc có đường dẫn riêng. Chạy thử liên kết của đủ mười điểm trên cả hai bản.

## Hai bản PDF và tiến độ từ 23/12/2026

- Xuất cả bản học 76 trang và sổ ôn 18 trang theo [hướng dẫn](../teaching-kit/README.md). Dùng nguồn chung với app. Giữ lịch trên bìa, trang học, phần ôn, nhiệm vụ nói, ô Ôn và Nói từng ngày, ô từng đoạn, ô chung cho cùng trang và dấu Trang/Đoạn. Giữ bảng 10 lượt và ô số phút trên trang 18. Khi sửa lịch hoặc mốc đầu trang, đối chiếu cả lời nhắc rút gọn trong công cụ.
- Dùng tệp đã điền làm nguồn chuyển dấu. Giữ `uid` của từng đoạn, kể cả khi chèn thêm câu phía trước. Mỗi đoạn mới có ô riêng chưa tích. Không dùng vị trí trong mảng để ghép các dấu giữa hai lần xuất. Lưu riêng hai bản, giữ nguyên nguồn khi gặp biểu mẫu lạ. Không suy ra đã đọc theo ngày, số phút hoặc dấu của bản còn lại.
- Chạy `python3 -B tests/hanoi-pdf.py`, so từng trang với hai bản đọc trên app và thử lưu rồi mở lại. Một bản in tĩnh không thay thế được bản có ô điền. Chỉ đưa công cụ, tài liệu và kiểm thử giả lập vào Git.

## Lời thoại dịch vụ từ v82

- Tách lời dành cho khách khỏi việc hướng dẫn viên tự làm. Không thêm câu tiếng Ý hỏi lễ tân lấy SIM. Nhắc nhận một SIM bằng tiếng Việt, tập trao cho đại diện đoàn bằng tiếng Ý. Tách giờ massage khỏi giờ ăn tối. Không tự điền giờ ăn, địa chỉ hay số suất.
- Sửa lời mẫu tại `evening` trong `hanoi-transfer.js`. Giữ mã bước, thẻ đã có và hai nhánh nghe hoặc nghỉ. Chạy lại kiểm thử, xuất PDF, so trang 2 và 4 với bài đọc. Giữ mẫu nhắn bên dịch vụ ngoài văn bản đọc thành tiếng.

## Bản chính, sổ ôn và dấu đọc từ v81

- Bài học mới mở thẳng bản Việt – Ý đầy đủ. Bản ngắn phục vụ nhớ tuyến, kiểm tra ý và ôn nhanh. Tách Hạ Mã, Tứ trụ, mặt ngoài và mặt trong cổng ở cả hai bản. Khi đổi phân trang, đối chiếu PDF trước rồi cập nhật `fullStarts`, `shortStarts` và kiểm thử số đoạn theo từng trang.
- Lưu dấu đọc theo phiên bản dài hoặc gọn và mã chương, mã đoạn ổn định. Chỉ tích khi người học chọn. Xong trang tác động đúng một trang. Giữ dấu cuộn khi mở khung thu, khi tải lại và khi đổi bản. Không suy ra dấu đọc trong PDF từ dữ liệu trình duyệt hay ngược lại.
- Lấy quỹ giờ ở `HanoiSprint.split` theo ngày và thời lượng đã chọn. Lịch 85 phút cố định chỉ áp dụng đến v82. Lấy ngày tự dẫn theo mã điểm trong lịch. Mã ghi âm của bài cũ không phải ngày tự dẫn mới. Kiểm thử đủ mười liên kết, bao gồm điểm thứ hai trong một ngày, và chạy `tests/hanoi-book-plan.cjs`.

## Khi đổi lịch học cấp tốc

- Tách ngày học khỏi mã bài gốc. Chọn ngày Việt Nam bằng `HanoiCalendar.today()`. Giữ các liên kết có bước, dùng `lessonPath` cho bài theo mốc và `path` cho lịch. Không suy ra đã học xong vì đã qua ngày. Giữ đúng bước đón đoàn, dấu đọc, lịch nhắc và tiến độ cũ.
- Quỹ giờ mỗi ngày phải bằng tổng các phần. Học từng điểm trước khi tự dẫn điểm đó. Khi rút thời gian, giữ phần ôn, phần nói và mục tiêu 15 phút mỗi lượt. Buổi bận 20 phút không tự tính là đủ bài. Ngày sát tour dành cho ôn và sửa.
- Đừng tự ghi nhận đủ 15 phút từ thao tác xem mẫu, đánh dấu mục học, thu âm ngắn hay bộ đếm của bài cũ. Giữ ghi chú sửa câu cho buổi sau. Nếu đổi PDF, kiểm tra chỉ số trang với mục lục trước khi sửa `hanoi-sprint.js`.
- Thử `tests/hanoi-sprint.cjs` cùng bộ lịch, đón khách, đọc lại, đọc liền và giọng nói cả trước và sau phát hành. Cập nhật đồng thời `index.html`, `sw.js`, kiểm thử, quy tắc, nhật ký và bàn giao.

## Khi soạn bài dẫn tour

1. Đứng ở vị trí của khách. Ghi rõ điểm bắt đầu, vật có thể nhìn thấy, câu chuyện, câu hỏi cho khách và đường sang điểm tiếp. Phân biệt chi tiết nhìn thấy với chuyện kể lại, truyền thuyết và tình huống giả định. Nếu có lối đóng, dạy cách kể từ bên ngoài.
2. Mỗi đoạn kiến thức tiếng Việt có lời tiếng Ý cùng ý ngay bên dưới. Chuyển chỉ dẫn nghiệp vụ thành lời khách có thể nghe. Ví dụ, với lưu ý về niên đại Văn Miếu, hãy nói rõ 1070 là năm lập đền và cổng đang thấy có từ đầu thế kỷ XX. Đối chiếu tên người, vật, con số, mốc thời gian và thứ tự trong từng cặp.
3. Trong `hanoi-guides.js`, ghép `[p.vi, ...(p.more || [])]` với `p.spoken` theo cùng chỉ số. Thêm một đoạn Việt thì thêm một đoạn Ý tương ứng. Dùng `extra.vi` và `extra.spoken` cho chuyện bổ sung, `aside.vi` và `aside.it` cho nhánh tùy chọn. Giữ câu dẫn nhanh `lead` cùng nghĩa `translation`, câu luyện cụm `anchor` và bài dài `paras` riêng. Đừng dùng một câu ngắn thay cho ba đoạn.
4. Giữ 10 địa điểm. Tách bao nhiêu mốc tùy theo lối đi và đối tượng được giới thiệu. Chỉ dùng năm nhóm cho đồng hồ tổng duyệt. Kiểm tra ít nhất 1.500 từ tiếng Ý trong bài chính và 1.800 từ khi kể thêm. Chỉ tính `paras`, không cộng lại câu mẫu hay bản dịch. Đây là ước tính ở 100 và 120 từ/phút. Chỉ người học tự xác nhận lượt nói đủ giờ.
5. Lưu nguồn với dữ kiện trong `hanoi-history.js`. Gắn nguồn đúng chặng, gom trong mục **Tài liệu tham khảo** đóng sẵn. Ở màn hình chính, đặt nguồn sau nút chuyển bước. Người học cần đọc, nghe, tự nói và đi tiếp mà không phải mở nguồn.
6. Giữ bài **Đón khách sân bay** và **Nhắc đọc lại** dễ thấy ngay ở đầu trang chủ, lịch và mục Ôn tập. Trên màn hình khóa 58 bài, giữ ít nhất bốn thẻ trong màn hình đầu của ca kiểm thử. Kiểm tra lối vào trên giao diện, vì việc đường dẫn mở được chưa chứng minh người học tìm được bài.

## Một mốc cho mỗi lượt học

- Trước khi viết, xác định khách đang đứng đâu, đang nhìn gì và đã bước qua cổng hay chưa. Nếu đổi hiện vật, đổi hướng sang một công trình khác hoặc đi qua cổng, cân nhắc tách mốc. Chuyện kể tại chỗ phải chỉ rõ khách vẫn đứng tại đó. Đưa nhánh tùy chọn vào đúng chỗ rẽ.
- Bài Hạ Mã chỉ gồm nhận diện hai bia, giải nghĩa, người phải xuống ngựa và lý do. Kiểm tra cả gợi ý, phần thu, cụm luyện, lời kể dài, câu tự nhớ, đọc lại và bản học thử. Tứ trụ có bài riêng. Kiến trúc, rồng, tuổi cổng thuộc bài cổng. Chỉ dùng phần ghép tuyến để kể liền nhiều mốc.
- Giữ thứ tự mảng trong `hanoi-guides.js`. Mã `key` là định danh, không dùng để sắp xếp. Cập nhật `chunks` cùng vị trí trong `hanoi-foundations.js`. Khi trải phẳng năm danh sách `blocks[].keys` trong `hanoi-talks.js` phải thu được đúng thứ tự mảng. Trong một lượt bấm giờ, tách mẫu nghe cho từng mốc.
- Mỗi mốc có đủ Học → Nghe → Tự kể trước khi tới mốc kế. Dùng `HanoiReread.slot` và `chapter` để liên kết tiến độ, câu đã gõ, bản thu và lịch nhắc. Giữ đường dẫn cũ. Không lấy vị trí trong mảng mới làm mã lưu. Kiểm thử người học quay lại từ phiên bản trước.

## Đón khách theo lượt ngắn

- Giữ ba lượt theo thứ tự sảnh đến, trên xe, khách sạn. Mỗi tình huống giữ hai mục `quick` ban đầu. Bước 3 và 7 nối thêm câu từ `evening`. Mỗi mục gồm gợi ý, lời Ý và nghĩa Việt. Khi hiển thị, đặt tiếng Việt trước tiếng Ý. Chỉ hiện một mục, nghe và thu đúng lời đang thấy. Phân biệt khi nói với lễ tân và khi quay lại với cả đoàn. Giữ phần `lines` đầy đủ cho đọc lại và tổng hợp.
- Ở bước 4, để khách chọn nghe hoặc nghỉ. Nếu nghỉ, nói khi nào sẽ báo, sau đó chuyển đến bước 6. Nút quay lại trở về đúng nhánh. Đừng đánh dấu đã mở, đã trả lời hoặc đã ôn bước 5 chỉ vì đã qua bước 6.
- Dùng liên kết `#tour-ha-noi-3012/don-khach` để học tiếp. Chỉ dùng đường dẫn có mã tình huống khi muốn mở đích cụ thể. Ưu tiên `transfer.step` và `transfer.cards[id]`, chỉ số câu bắt đầu từ 0. Bản cũ có bước mà thiếu câu thì mở câu đầu của bước đó. Máy mới cho chọn lại bằng **Chọn chỗ học**. Không suy ra vị trí từ phần trăm người học tự ước lượng.
- Lưu khi đổi câu. **Tạm dừng** chỉ đến màn hình nghỉ nếu ghi thành công. Học tiếp hoặc tạm dừng không tự chấm, tích lượt luyện hay thay lịch hẹn đọc lại. Đổi câu và nghỉ phải dừng micro. Ghi rõ giới hạn của bản thu tạm và phần lưu trên trình duyệt.

## Khi viết bài đọc liền

- Giữ một lần bấm từ trang chủ và lộ trình cấp tốc. Mở đường dẫn trực tiếp phải đọc được ngay. Không đặt nút bắt buộc, câu hỏi kiểm tra hoặc bước xác nhận giữa các đoạn. Tài liệu tham khảo thu gọn cuối bài. Hiển thị bài dài song ngữ mặc định. Thu âm, ôn nhanh và bài chi tiết là tùy chọn.
- Mỗi phần tử `parts` của `hanoi-continuous.js` gồm chuỗi mã mốc cách nhau bằng khoảng trắng, tiêu đề ngắn, lời Việt và lời Ý. Cả hai bản đều là lời hướng dẫn viên có thể nói với khách. Viết câu chuyển để người học biết lúc nào nhìn, lúc nào đi, lúc nào đã qua cổng. Không ghép hướng dẫn nghiệp vụ hoặc các câu rời thành bài để đọc.
- Các mã khi trải phẳng phải trùng thứ tự của `hanoi-guides.js`. Giữ Hạ Mã riêng. Phân biệt thời điểm lập và xây lại, nhân vật lịch sử và truyền thuyết, các phương án khách có thể chọn. Kiểm tra đủ số liệu và tên riêng trong cả hai bản. Nếu sửa kiến thức gốc, đối chiếu lại phần tổng hợp và nguồn cùng lúc.
- Giữ dấu đọc độc lập. Chuyển bài, đổi bản đọc hoặc mở thu âm phải dừng lời đang phát. Kiểm tra cả khi đổi điểm bằng danh sách, khi mở từ đường dẫn cũ và khi tắt mạng. Đừng dùng việc đọc bản tóm tắt để xác nhận đã tự nói 15 phút.

- Đối chiếu từng đoạn `paras` với lời Việt ở `hanoi-narration.js`, kể cả `extra.paras` ở ngay mốc có chuyện. Khi trích mã mốc, bỏ các phần tiếp có hậu tố `~` và phần mở rộng `+`. Mỗi bài chính phải có tối thiểu 1.800 từ tiếng Ý có thể nói với khách, không tính tiêu đề, tiếng Việt, bản gọn, thời gian nghỉ, câu trả lời của khách hoặc lời lặp. Ghi rõ ước tính ở 120 từ/phút.
- Viết câu chuyện về Hà Nội dùng chung trong `hanoi-transfer.js`. Giữ tách biệt hai phương án khách muốn nghe và muốn nghỉ. Đừng chuyển bài nghề Hàng Bạc sang bài trên xe. Chạy thử nghe từ cả hai vị trí, xem lại nguồn cuối trang, kiểm tra hai dấu đọc độc lập và đường dẫn đến từng mốc.

## Bản đồ mã nguồn

| Công việc | Tệp | Cần giữ |
| --- | --- | --- |
| Đọc và nghe | `hanoi-reader.js`, `hanoi-reread.js`, `hanoi-calendar.css` | Nút nghe phát đúng đoạn Ý đang đọc. Che bản Ý vẫn thấy phần Việt. |
| Luyện tại điểm | `hanoi-foundations.js`, `hanoi-talks.js`, `hanoi-lessons.js`, `hanoi-workshops.js` | Cụm ghép đúng câu, bài tập và thẻ nhanh đi cùng lộ trình. |
| Sân bay | `hanoi-transfer.js` | Giữ 8 tình huống, 3 lượt tổng hợp. Mỗi phần tử của `lines` theo thứ tự Ý rồi Việt. |
| Chuyển trang | `hanoi-roadmap.js`, `hanoi-calendar.js`, `guided-flow.js`, `studio.js` | Giữ liên kết cũ, nút Quay lại, tải lại giữa bài và mở thẳng từ trang chủ. |
| Ngoại tuyến | `index.html`, `sw.js` | Cập nhật đồng thời tham số phiên bản, danh sách lưu ngoại tuyến và tên bộ nhớ đệm. |
| Nhật ký | `CHANGELOG.md`, `docs/BAN-GIAO.md` và quy tắc này | Ghi yêu cầu, lỗi, thay đổi, cách kiểm tra, giới hạn và quyết định cần giữ ở lần sau. |

## Dữ liệu và lịch nhắc

- Giữ khóa `italiano-hanoi-tour-20261230-v1`, ID địa điểm, mã mốc cũ và mã tình huống. Khi cần đổi, chuyển dữ liệu cũ và kiểm thử việc chuyển trước khi phát hành.
- `#tour-ha-noi-3012/doc-lai` lấy bài tới lượt. Đường dẫn có đuôi như `/temple-1` hoặc `/airport-san-bay` chọn một bài cụ thể. `reread[id]` lưu `due` theo số ngày lịch ở Việt Nam tính từ 01/01/1970 và `level` cho khoảng cách kế tiếp. Giữ lượt mở sân bay ở `transfer.opened`. Bản cũ có `study.done` theo điểm hoặc `transfer.answers` vẫn đưa được bài vào danh sách ôn.
- Lần mở phần học hoặc nghe tạo lượt ôn trong ngày. Nút **Đã đọc xong** hẹn sau 1 ngày, rồi 3 ngày, rồi mỗi 7 ngày. Đọc trước hạn giữ mốc cũ. **Cần ôn lại hôm nay** đưa bài về lượt hiện tại. Đây là lịch trong app, trên trình duyệt đang dùng.
- Đọc lại không thay điểm, bản nháp, lượt nói 15 phút hoặc kết quả bài đón khách. Kiểm thử bằng dữ liệu giả. Không đưa khóa, tệp cá nhân, bài làm, bản ghi hay nhận xét riêng của người học vào Git.

## Khi sửa bài nói và phát âm

1. Giữ nút **Thu đoạn này** bên mẫu và **Thu âm và chấm phát âm** ngay trước khi sang bài khác. Kiểm tra cả màn hình sau **Đã đọc xong** và **Cần ôn lại hôm nay**. Giữ nút thu dễ thấy trên màn hình hẹp ngay cả khi đoạn mẫu dài. Khi che lời Ý, để mẫu trong khung thu đóng.
2. Dùng lại `ItalianAIGrader.pronunciation` và ID ổn định của bài. Chỉ dùng âm thanh để chấm phát âm. Chấm riêng độ rõ của âm, trọng âm và ngữ điệu, nhịp và chỗ ngắt. Yêu cầu dẫn chứng cho từng mục, không tính tổng nếu thiếu. Không lấy điểm từ văn bản, tín hiệu mẫu hay đồng hồ.
3. Cho thu, nghe, tải về và thu lại khi chưa kết nối AI. Việc mở bài, hẹn ôn, dừng thu hay tải tệp không gửi dữ liệu đi. Chỉ gửi bản đang chọn khi có khóa cá nhân, xác nhận và thao tác gửi. Xóa xác nhận cũ khi thay bản thu. Dừng micro và hủy yêu cầu quyền đến muộn khi đóng khung hay rời bài.
4. Một bản thu tạm cho mỗi chặng trong phiên tour. Giữ đánh giá gần nhất có nhãn rõ để đọc khi thu lại. Không ghi đè bài tổng hợp, tiến độ, hẹn ôn hay bản thu câu mẫu của khóa gốc. Kiểm tra bằng `tests/hanoi-voice.cjs` với âm thanh tổng hợp, khóa giả và phản hồi chặn tại trình duyệt.

## Trước và sau khi cập nhật

Dùng [bộ kiểm thử](../teaching-kit/README.md). Kiểm tra riêng bia Hạ Mã, Tứ trụ, hai mặt cổng và sân Nhập Đạo, đường tới sảnh đến, từng câu đọc lại, ngày ôn theo giờ Việt Nam, chế độ ngoại tuyến và tiến độ từ bản cũ. Chạy lại bộ kiểm thử liên quan sau khi sửa lỗi. Phân biệt mô phỏng khung điện thoại với kiểm tra trên máy thật.

Cập nhật quy tắc khi hành vi cần giữ thay đổi. Thêm mục mới vào đầu nhật ký, giữ các mục cũ. Kiểm tra `git diff --cached --check`, danh sách tệp và nhánh đích. Khi phát hành, đối chiếu nhánh mới nhất, giữ lịch sử, kiểm tra kết quả Pages và thử lại bản công khai ở cửa sổ chưa đăng nhập. So khớp tệp công khai với commit và thử tải lại khi tắt mạng.
