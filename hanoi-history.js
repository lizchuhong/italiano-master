/* Short tour lessons. Each source supports the facts on its own card. */
const hanoiHistoryCards = [
  {
    stage:'welcome', title:'Thăng Long · vì sao Hà Nội là đất kinh đô?',
    fact:'Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư đến thành Đại La và đặt tên kinh đô mới là Thăng Long. Hãy hình dung một hành trình có điểm đi, điểm đến và một tên mới.',
    italian:'Nel 1010 il re Lý Thái Tổ trasferì la capitale da Hoa Lư a Đại La e la chiamò Thăng Long.',
    gloss:'la capitale = thủ đô, kinh đô · da … a … = từ … đến …',
    question:'Năm 1010, ai dời đô, đi từ đâu và đặt tên kinh đô mới là gì?',
    answer:'Lý Thái Tổ dời đô từ Hoa Lư đến Đại La, đặt tên là Thăng Long.',
    sources:[['Cổng Thông tin Chính phủ · lịch sử Thăng Long','https://thanglong.chinhphu.vn/english/historical-stages-of-thang-long-ha-noi-110136.htm']]
  },
  {
    stage:'literature', title:'Văn Miếu và Quốc Tử Giám · nơi thờ và nơi học',
    fact:'Năm 1070, vua Lý Thánh Tông cho dựng Văn Miếu để thờ Khổng Tử và các bậc hiền triết. Sáu năm sau, năm 1076, vua Lý Nhân Tông lập Quốc Tử Giám để đào tạo nhân tài. Nhớ theo thứ tự “đền trước, trường sau”.',
    italian:'Nel 1070 il re Lý Thánh Tông fondò il Tempio della Letteratura per onorare Confucio e altri saggi. Sei anni dopo, nel 1076, il re Lý Nhân Tông istituì l’Accademia imperiale per formare gli studiosi.',
    gloss:'il tempio = đền · sei anni dopo = sáu năm sau · l’accademia = học viện',
    question:'Khách hỏi “Il tempio e l’accademia furono fondati nello stesso anno?”. Bạn trả lời thế nào?',
    answer:'No. Prima il tempio, nel 1070. Poi l’accademia, nel 1076. Văn Miếu có trước Quốc Tử Giám sáu năm.',
    sources:[['Trung tâm Văn Miếu – Quốc Tử Giám · Nội tự','https://vanmieu.gov.vn/vi/inner-temple'],['Văn Miếu · Lịch sử','https://vanmieu.gov.vn/en/introduction/site-history']]
  },
  {
    stage:'literature', title:'Bia tiến sĩ · đọc lịch sử từ hiện vật',
    fact:'Tại Văn Miếu còn 82 bia ghi danh người đỗ các khoa thi từ 1442 đến 1779. Những bia đầu tiên được dựng năm 1484. Vì thế khi nhìn bia, hãy tách năm thi và năm dựng bia.',
    italian:'Su queste stele sono incisi i nomi di chi superò gli esami. Le prime furono erette nel 1484.',
    gloss:'la stele = tấm bia · i nomi incisi = những tên được khắc',
    question:'1442 và 1484 chỉ hai việc khác nhau thế nào? Bạn sẽ chỉ cho khách thấy điều gì trên bia?',
    answer:'1442 là năm của khoa thi sớm nhất được ghi trên các bia còn lại. 1484 là năm bắt đầu dựng bia. Trên bia có tên và quê quán người đỗ.',
    sources:[['Trung tâm Văn Miếu – Quốc Tử Giám · Vườn bia','https://vanmieu.gov.vn/vi/doctoral-stelae-garden']]
  },
  {
    stage:'hochiminh', title:'Ba Đình · quảng trường và bản Tuyên ngôn',
    fact:'Ngày 2 tháng 9 năm 1945, tại Ba Đình, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập, khai sinh nước Việt Nam Dân chủ Cộng hòa. Hãy ghép ba ý khi kể cho khách: địa điểm, người đọc, sự kiện.',
    italian:'Il 2 settembre 1945, in piazza Ba Đình, Hồ Chí Minh lesse la Dichiarazione d’indipendenza.',
    gloss:'la piazza = quảng trường · lesse = đã đọc · l’indipendenza = độc lập',
    question:'Nếu đứng ở quảng trường, bạn có thể nói một câu có đủ ngày, tên người và sự kiện không?',
    answer:'Ngày 2/9/1945, Hồ Chí Minh đọc Tuyên ngôn Độc lập tại Ba Đình.',
    sources:[['Bảo tàng Hồ Chí Minh · biên niên ngày 2/9/1945','https://baotanghochiminh.vn/chu-tich-ho-chi-minh-doc-ban-tuyen-ngon-doc-lap-khai-sinh-nuoc-viet-nam-dan-chu-cong-hoa.htm']]
  },
  {
    stage:'hochiminh', title:'Nhà sàn và Lăng · hai nơi kể hai câu chuyện',
    fact:'Hồ Chí Minh từng sống và làm việc tại nhà sàn từ 1958 đến 1969. Lăng Chủ tịch Hồ Chí Minh được khánh thành ngày 29/8/1975. Khi chuyển điểm, hãy bắt đầu bằng công dụng của mỗi nơi.',
    italian:'Questa è la casa su palafitte dove Hồ Chí Minh visse e lavorò. Il mausoleo fu inaugurato nel 1975.',
    gloss:'la casa su palafitte = nhà sàn · il mausoleo = lăng',
    question:'Khách hỏi “Dove abitava Hồ Chí Minh?”. Bạn chọn giới thiệu nhà sàn hay Lăng, và vì sao?',
    answer:'Abitava nella casa su palafitte. Nhà sàn từng là nơi ở và làm việc. Lăng được khánh thành sau này, năm 1975.',
    sources:[['Bảo tàng Hồ Chí Minh · nhà sàn','https://baotanghochiminh.vn/ky-vat-ve-cu-pho-bang-nguyen-sinh-sac-duoc-bac-ho-cat-giu-tai-nha-san.htm'],['Cổng Thông tin Chính phủ · lễ khánh thành Lăng','https://chinhphu.vn/giai-doan-1955-1975-xay-dung-cnxh-va-dau-tranh-thong-nhat-dat-nuoc/5-khoi-phuc-va-phat-trien-kinh-te-don-suc-chi-vien-cho-mien-nam-2871']]
  },
  {
    stage:'hochiminh', title:'Chùa Một Cột · nhận ra hình hoa sen',
    fact:'Chùa có nguồn gốc từ thời vua Lý Thái Tông. Khi quan sát, hãy tìm phần kiến trúc bằng gỗ đặt trên một trụ đá. Hình dáng gợi một đóa sen, biểu tượng của sự thanh khiết trong Phật giáo.',
    italian:'Guardate il pilastro di pietra. La struttura ricorda un fiore di loto.',
    gloss:'il pilastro = trụ · la pietra = đá · il fiore di loto = hoa sen',
    question:'Bạn sẽ chỉ cho khách xem chi tiết nào trước khi giải thích biểu tượng hoa sen?',
    answer:'Chỉ trụ đá đỡ phần kiến trúc phía trên, rồi mời khách hình dung đóa sen.',
    sources:[['Báo Điện tử Chính phủ · kiến trúc chùa Một Cột','https://en.baochinhphu.vn/hns-one-pillar-pagoda-set-for-renovations-11110906.htm']]
  },
  {
    stage:'tranquoc', title:'Trấn Quốc · ngôi chùa bên Hồ Tây',
    fact:'Chùa Trấn Quốc có lịch sử từ thế kỷ VI. Ngày nay chùa nằm trên một đảo nhỏ ở Hồ Tây. “Thế kỷ VI” nói về nguồn gốc ngôi chùa; muốn xác định tuổi của từng công trình phải xét lịch sử riêng của công trình đó.',
    italian:'La pagoda Trấn Quốc ha origini nel VI secolo. Oggi si trova su un isolotto del Lago dell’Ovest.',
    gloss:'il sesto secolo = thế kỷ thứ sáu · un isolotto = một đảo nhỏ',
    question:'Khách hỏi chùa ở hồ nào và có nguồn gốc từ khi nào. Bạn nhớ được cả hai ý không?',
    answer:'Hồ Tây và thế kỷ VI. Có thể nói ngắn: “Sul Lago dell’Ovest. Le sue origini risalgono al sesto secolo”.',
    sources:[['TTXVN · chùa Trấn Quốc','https://en.vietnamplus.vn/tran-quoc-pagoda-hanoi-tourist-attraction-post135139.vnp']]
  },
  {
    stage:'oldquarter', title:'Phố cổ · nghe tên phố để nhớ nghề',
    fact:'Nhiều phố cổ Hà Nội mang tên nghề hoặc mặt hàng từng tập trung ở đó. Hàng Bạc là ví dụ về nghề chế tác bạc. Khi dẫn khách, hãy nối tên phố với nghề, rồi mời khách quan sát cửa hàng ngày nay.',
    italian:'Il nome Hàng Bạc ricorda gli artigiani che lavoravano l’argento. Che cosa vedete oggi nelle vetrine?',
    gloss:'gli artigiani = thợ thủ công · l’argento = bạc · le vetrine = tủ kính cửa hàng',
    question:'Hãy dùng một tên phố để giải thích mối liên hệ giữa nghề thủ công và phố cổ.',
    answer:'Hàng Bạc gắn với nghề chế tác bạc. Ta có thể kể về tên phố rồi hỏi khách nhìn thấy mặt hàng gì hôm nay.',
    sources:[['Cục Du lịch Quốc gia Việt Nam · nghề ở phố cổ','https://vietnam.travel/things-to-do/shopping-hanoi-markets-and-malls/']]
  },
  {
    stage:'lake', title:'Hoàn Kiếm và Ngọc Sơn · cách kể truyền thuyết',
    fact:'Theo truyền thuyết, vua Lê Lợi trả gươm cho Rùa Vàng trên hồ. Câu chuyện giải thích tên Hoàn Kiếm, nghĩa là trả gươm. Khi dẫn khách hôm nay, bạn có thể chỉ cây cầu Thê Húc dẫn ra đảo có đền Ngọc Sơn.',
    italian:'Secondo la leggenda, il re Lê Lợi restituì la spada alla Tartaruga d’Oro. Il ponte Thê Húc conduce al tempio Ngọc Sơn.',
    gloss:'secondo la leggenda = theo truyền thuyết · la spada = thanh gươm · il ponte = cây cầu',
    question:'Mở chuyện trả gươm bằng cụm tiếng Ý nào? Sau chuyện kể, bạn chỉ cho khách thấy gì?',
    answer:'“Secondo la leggenda…” để giới thiệu truyền thuyết. Sau đó chỉ cây cầu Thê Húc dẫn ra đền Ngọc Sơn.',
    sources:[['Cổng du lịch Hà Nội · hồ Hoàn Kiếm và đền Ngọc Sơn','https://hanoigo.hanoi.gov.vn/en/place/ho-hoan-kiem-va-den-ngoc-son-ctv-53wqrq']]
  }
];

// Vietnamese fact anchors for the longer stop-by-stop speaking exercises.
const hanoiTalkSources = {
  vmOuter: ["Sở Văn hóa và Thể thao Hà Nội · Hai lớp nghi môn", "Nghi môn ngoại là Tứ trụ, hai bia Hạ Mã ở hai bên. Nghi môn nội có ba cửa vòm, phía trên đề Văn Miếu Môn.", "https://sovhtt.hanoi.gov.vn/di-tich-lich-su-va-kien-truc-nghe-thuat-van-mieu-quoc-tu-giam-2/"],
  vmLake: ["Văn Miếu · Phương Đình và Hồ Văn", "Phương Đình ở gò Kim Châu giữa Hồ Văn. Hồ gắn với sinh hoạt bình thơ văn của nho sĩ.", "https://www.vanmieu.gov.vn/vi/visit/architecture/phuong-dinh"],
  vmMap: ["Văn Miếu · Sơ đồ di tích", "Theo trục nội tự từ bia Hạ Mã qua năm khu tới Thái Học. Hồ Văn là nhánh riêng.", "https://vanmieu.gov.vn/vi/visitor-information"],
  vmFront: ["Văn Miếu · Khu Tiền án", "Hai bia Hạ Mã nhắc cả quan lẫn dân xuống ngựa. Hai trụ giữa có nghê, hai trụ ngoài có phượng.", "https://vanmieu.gov.vn/vi/front-court"],
  vmGate: ["Văn Miếu · Cổng chính", "Văn Miếu Môn có ba lối, hai tầng và tám mái. Cổng lớn hiện nay được xây đầu thế kỷ XX.", "https://vanmieu.gov.vn/vi/van-mieu-gate"],
  vmSuccess: ["Văn Miếu · Sân Thành Đạt", "Từ Đại Trung, trục chính hướng tới Khuê Văn Các. Đường bên dẫn tới Bí Văn và Súc Văn.", "https://vanmieu.gov.vn/vi/success-court"],
  vmGreat: ["Văn Miếu · Cổng Đại Thành", "Hoành phi ghi Đại Thành Môn. Hai cổng Kim Thanh, Ngọc Chấn gợi tiếng chuông mở và tiếng khánh kết thúc bản nhạc.", "https://vanmieu.gov.vn/vi/dai-thanh-gate"],
  vmCourt: ["Văn Miếu · Khu Đại Thành", "Sân Đại Bái, hai dãy nhà đông tây, Bái Đường rồi điện Đại Thành.", "https://vanmieu.gov.vn/vi/great-success-court"],
  vmStudy: ["Văn Miếu · Cổng Thái Học", "Hai đường lát gạch bên điện Đại Thành dẫn tới cổng Thái Học, nối khu thờ với khu trường xưa.", "https://vanmieu.gov.vn/en/visit/architecture/thai-hoc-gate"],
  bdView: ["Bộ Tư lệnh Lăng · Quảng trường", "Quảng trường trên đường Hùng Vương, trước Lăng, có cột cờ ở giữa.", "https://btllang.mod.gov.vn/tu-lieu/quang-truong-ba-dinh.html"],
  house54: ["TTXVN · Khu di tích Phủ Chủ tịch", "Phân biệt Nhà 54, nhà sàn và các điểm khác trong khu vườn có ao cá.", "https://www.vietnamplus.vn/lang-tham-lam-dep-khu-di-tich-chu-tich-ho-chi-minh-tai-phu-chu-tich-post952200.vnp"],
  lotusPool: ["Sở Văn hóa và Thể thao Hà Nội · Hồ Linh Chiểu", "Hồ Linh Chiểu gắn với chùa Một Cột trong quần thể Diên Hựu.", "https://sovhtt.hanoi.gov.vn/du-an-tu-bo-ton-tao-chua-mot-cot-dien-huu/"],
  silverAxis: ["Người Hà Nội · Phố nghề và đình Kim Ngân", "Phố Hàng Bạc nối phía Hàng Mắm với nơi gặp Hàng Ngang và Hàng Đào.", "https://nguoihanoi.vn/co-dang-thanh-hoang-dinh-kim-ngan-95241.html"],
  silverHall: ["Sở Văn hóa và Thể thao Hà Nội · Đình Kim Ngân", "Đình Kim Ngân ở số 42 Hàng Bạc.", "https://sovhtt.hanoi.gov.vn/dieu-hanh-co-phuc-khai-xuan-tren-pho-co-ha-noi/"],
  lakeBank: ["Cổng thông tin Hà Nội · Chùa Báo Ân", "Tháp Hòa Phong bên bờ hồ từng nằm phía trước cổng chùa Báo Ân.", "https://hanoi.gov.vn/van-hien-thang-long/thang-long-ha-noi-thoi-nguyen-doi-song-xa-hoi-42727320.htm"],
  jadeEntry: ["TTXVN · Cổng đền Ngọc Sơn", "Hai chữ Phúc và Lộc ở lối vào gửi gắm lời chúc tốt lành.", "https://en.vietnamplus.vn/ngoc-son-temple-an-unique-culture-experience-of-hanoi-post165151.vnp"],
  jadeGates: ["36 phố · Toàn cảnh lối vào đền", "Từ Nghi môn và Tháp Bút qua Long Môn – Hổ Bảng, Đài Nghiên, cầu Thê Húc tới Đắc Nguyệt.", "https://36pho.com/den-ngoc-son-nghi-mon-thap-but-long-mon-ho-bang-dai-nghien-cau-the-huc-dac-nguyet-lau-360-1803.html"],
  jadeExam: ["Tonkin Delta · Hình tượng rồng và hổ", "Long Môn và Hổ Bảng gắn với ước vọng đỗ đạt.", "https://360.hncity.org/%C4%90inh-quan/%C4%90inh-quan-noi-do/article/%C4%90en-Ngoc-Son"],
  temple: ['Văn Miếu · Nội tự', 'Văn Miếu lập năm 1070, Quốc Tử Giám năm 1076. Các sân của Nội tự nằm trên một trục.', 'https://vanmieu.gov.vn/en/introduction/areas/inner-temple'],
  pavilion: ['Văn Miếu · Khuê Văn Các', 'Khuê Văn Các xây năm 1805; đế vuông, cửa sổ tròn ở tầng trên.', 'https://vanmieu.gov.vn/en/visit/architecture/khue-van-pavilion'],
  stelae: ['Văn Miếu · Vườn bia', 'Hai dãy bia ở hai bên giếng Thiên Quang. Có 82 bia ghi các khoa thi 1442–1779; đợt dựng bia đầu vào năm 1484.', 'https://vanmieu.gov.vn/en/introduction/areas/inner-temple/doctoral-stelae-garden'],
  academy: ['Văn Miếu · Khu Thái Học', 'Khu Thái Học hiện nay được dựng lại năm 2000 trên nền Quốc Tử Giám xưa, có tiền đường, hậu đường, nhà chuông và nhà trống.', 'https://www.vanmieu.gov.vn/en/introduction/areas/inner-temple/thai-hoc-area'],
  badinh: ['Cổng Thông tin Chính phủ · Quần thể Ba Đình', 'Tại Ba Đình ngày 2/9/1945, Chủ tịch Hồ Chí Minh đọc Tuyên ngôn Độc lập. Buổi lễ có chào cờ và lễ tuyên thệ của Chính phủ lâm thời. Lăng nằm phía tây quảng trường. Nhà sàn có chỗ họp ở dưới, phòng ngủ và làm việc ở trên, gần ao cá.', 'https://hanoicapital.chinhphu.vn/english/historical-complex-of-ba-dinh-110242.htm'],
  mausoleum: ['TTXVN · Lịch sử xây Lăng', 'Khởi công ngày 2/9/1973 và khánh thành ngày 29/8/1975.', 'https://en.vietnamplus.vn/ho-chi-minh-mausoleum-to-close-for-restoration-from-september-4-post349788.vnp'],
  home: ['Bảo tàng Hồ Chí Minh · Nhà sàn', 'Chủ tịch Hồ Chí Minh ở và làm việc tại nhà sàn từ 1958 đến 1969.', 'https://baotanghochiminh.vn/ky-vat-ve-cu-pho-bang-nguyen-sinh-sac-duoc-bac-ho-cat-giu-tai-nha-san.htm'],
  foundation: ['Cổng Thông tin Chính phủ · Lịch sử chùa Một Cột', 'Chùa được dựng năm 1049 theo lệnh vua Lý Thái Tông. Hình hoa sen gắn với ý nghĩa thanh khiết.', 'https://en.baochinhphu.vn/one-pillar-pagoda-sets-asian-architectural-record-11114942.htm'],
  pillar: ['Cổng Thông tin Chính phủ · Chùa Một Cột', 'Khởi dựng thời Lý Thái Tông năm 1049, được tu sửa năm 1105. Phần gỗ trên trụ đá gợi hình hoa sen.', 'https://en.baochinhphu.vn/hns-one-pillar-pagoda-set-for-renovations-11110906.htm'],
  westlake: ['TTXVN · Trấn Quốc', 'Chùa có nguồn gốc từ thế kỷ VI. Bảo tháp 11 tầng được xây năm 1998 theo TTXVN.', 'https://en.vietnamplus.vn/tran-quoc-pagoda-hanoi-tourist-attraction-post135139.vnp'],
  river: ['TTXVN · Địa điểm xưa của Trấn Quốc', 'Chùa ban đầu ở bên sông Hồng, sau dời đến Hồ Tây do bờ sông bị xói lở.', 'https://en.vietnamplus.vn/hanois-iconic-tourist-sites-sit-empty-post170913.vnp'],
  silver: ['Đài Tiếng nói Việt Nam · Nghề bạc phố Hàng Bạc', 'Hàng Bạc gắn với việc chế tác bạc và nghề kim hoàn ở phố cổ Hà Nội.', 'https://english.vov.vn/en/culture/silver-craft-of-hang-bac-street-316333.vov'],
  streets: ['TTXVN · Tên phố và nghề', 'Hàng Bạc gợi nghề bạc, Hàng Đồng gợi đồ đồng, Lò Rèn gợi nghề rèn.', 'https://en.vietnamplus.vn/hanois-craft-streets-attract-tourists-post287693.vnp'],
  lake: ['Hanoi Go · Hồ Hoàn Kiếm và đền Ngọc Sơn', 'Theo truyền thuyết, vua Lê Lợi trả gươm cho Rùa Vàng. Cầu Thê Húc dẫn đến đền Ngọc Sơn; Tháp Rùa ở một vị trí khác trên hồ.', 'https://hanoigo.hanoi.gov.vn/en/place/ho-hoan-kiem-va-den-ngoc-son-ctv-53wqrq'],
  ngocson: ['Du lịch Hà Nội · Đền Ngọc Sơn', 'Cụm di tích có Tháp Bút, Đài Nghiên, cầu Thê Húc và đền. Đền thờ Văn Xương Đế Quân và Trần Hưng Đạo, tức Trần Quốc Tuấn.', 'https://visithanoi.hanoi.gov.vn/hanoi-heritage/ngoc-son-temple-renowned-religious-and-cultural-landmark']
};

// Paragraphs in the extended lessons use these entries for their inline citations.
const hanoiWorkshopSources = {
  vmH: ["Văn Miếu · Lịch sử khu di tích","Các mốc lập đền, mở khoa thi, lập trường và chuyển Quốc Tử Giám.","https://vanmieu.gov.vn/en/introduction/site-history"],
  vmS: ["Văn Miếu · Bia tiến sĩ","Khoa thi năm 1442, Nguyễn Trực và thời điểm dựng bia ghi danh.","https://vanmieu.gov.vn/en/library/doctoral-stelae"],
  vmL: ["Văn Miếu · Lê Thánh Tông","Hoạt động giáo dục, tổ chức thi và ghi danh người đỗ.","https://vanmieu.gov.vn/en/le-thanh-tong"],
  vmF: ["Văn Miếu · Chu Văn An","Cuộc đời, sự nghiệp dạy học và việc dâng sớ can gián.","https://vanmieu.gov.vn/vi/chu-van-an"],
  baH: ["Bộ Tư lệnh Lăng · Quảng trường Ba Đình","Nguồn gốc tên quảng trường và buổi lễ năm 1945.","https://btllang.mod.gov.vn/tin-tuc/tin-tu-bo-tu-lenh-lang/12663-quang-truong-ba-dinh-niem-tu-hao-dan-toc.html"],
  baD: ["Cổng TTĐT Chính phủ · Tư liệu năm 1945","Thông cáo ngày 28/8 và lễ Độc lập ngày 2/9.","https://xaydungchinhsach.chinhphu.vn/van-ban-dac-biet-gop-phan-tao-nen-thanh-cong-cua-le-tuyen-ngon-doc-lap-2-9-1945-119220902081740036.htm"],
  maG: ["TTXVN · Xây dựng Lăng Chủ tịch Hồ Chí Minh","Các đồ án, ý kiến công chúng, thi công và vật liệu.","https://special.vietnamplus.vn/2020/09/15/president-ho-chi-minh-mausoleum/"],
  maF: ["Hanoi Go · Lăng và quảng trường","Không gian quảng trường, cột cờ và kiến trúc Lăng.","https://hanoigo.hanoi.gov.vn/en/place/lang-chu-tich-ho-chi-minh-va-quang-truong-ba-dinh-ctv-nvs1mv"],
  stF: ["Báo Chính phủ · Ký ức về nhà sàn","Kiến trúc sư Nguyễn Văn Ninh và hồi ức của người thợ.","https://baochinhphu.vn/nha-san-bac-ho-noi-toa-sang-mot-nhan-cach-lon-10276722.htm"],
  opH: ["Cổng TTĐT Chính phủ · Diên Hựu","Truyền thuyết ngôi chùa, đài sen, văn bia và chuông Quy Điền.","https://thanglong.chinhphu.vn/english/the-one-pillar-pagoda-and-dien-huu-pagoda-110238.htm"],
  tqC: ["TTXVN · Tu bổ Trấn Quốc","Các tên chùa, việc chuyển sang đảo Kim Ngư và tu bổ.","https://www.vietnamplus.vn/hoan-thanh-tu-bo-chua-co-tran-quoc-ben-ho-tay-post61222.vnp"],
  tqF: ["TTXVN · Kiến trúc Trấn Quốc","Các nếp nhà, vườn tháp và tượng trong bảo tháp.","https://www.vietnamplus.vn/chua-tran-quoc-ngoi-chua-hon-1500-tuoi-co-kinh-nhat-ha-noi-post607962.amp"],
  tranH: ["TTXVN · Hình ảnh Trấn Quốc","Hình ảnh, chi tiết kiến trúc và cảnh quan Hồ Tây.","https://www.vietnamplus.vn/kham-pha-ve-dep-di-tich-lich-su-van-hoa-quoc-gia-chua-co-tran-quoc-post781867.vnp"],
  hbH: ["Hanoi Go · Nghề làm đồ trang sức","Cộng đồng làm nghề, các làng gốc và lời kể của nghệ nhân.","https://hanoigo.hanoi.gov.vn/place/nghe-lam-do-trang-suc"],
  lkF: ["TTXVN · Tư liệu lưu trữ về Hồ Gươm","Quy hoạch cuối thế kỷ XIX và hình ảnh của khu vực hồ qua các thời kỳ.","https://www.vietnamplus.vn/trien-lam-tu-lieu-cho-thay-hinh-anh-khac-la-cua-ho-guom-the-ky-19-post744892.vnp"],
  lkG: ["Hanoi Go · Phố đi bộ Hồ Gươm","Mốc 1/9/2016 và các trò chơi trên phố đi bộ.","https://hanoigo.hanoi.gov.vn/place/pho-di-bo-ho-guom"],
  nsF: ["Bảo tàng Lịch sử quốc gia · Bạch Đằng","Trần Quốc Tuấn và chiến thắng Bạch Đằng năm 1288.","https://baotanglichsu.vn/vi/Articles/1002/28186/coc-bach-djang.html"],
  leThai: ["Bảo tàng Lịch sử quốc gia · Lê Thái Tổ","Tên húy của vua Lê Thái Tổ là Lê Lợi.","https://baotanglichsu.vn/VI/Articles/3098/14470/tai-tri-cua-vua-le-thai-to-trong-muoi-nam-khang-chien-chong-quan-minh-1418-1427.html"],
  ...hanoiTalkSources,
  greenLake: ['TTXVN · Tên cũ của hồ Hoàn Kiếm', 'Hồ từng được gọi là Lục Thủy, nghĩa là nước xanh.', 'https://en.vietnamplus.vn/hanois-lakes-reflect-the-citys-unique-beauty-post21052.vnp'],
  stupa: hanoiTalkSources.westlake,
  entryCourt: ['Trung tâm Văn Miếu · Sân Nhập Đạo', 'Đường gạch giữa sân dẫn tới cổng Đại Trung. Hai cổng bên mang tên Thành Đức và Đạt Tài. Trên nóc Đại Trung có đôi cá chép chầu bình.', 'https://vanmieu.gov.vn/en/introduction/areas/inner-temple/entry-path'],
  hall: ['Trung tâm Văn Miếu · Điện Đại Thành', 'Khu Đại Thành có sân Đại Bái, nhà Bái Đường và điện Đại Thành. Tượng Khổng Tử ở giữa điện, quay về phía nam.', 'https://vanmieu.gov.vn/en/visit/architecture/dien-dai-thanh'],
  academyMove: ['Hanoi Go · Văn Miếu và Quốc Tử Giám', 'Năm 1802, vua Gia Long chuyển Quốc Tử Giám vào Huế. Dáng rùa, nét chữ và trang trí trên bia thay đổi theo từng thời kỳ.', 'https://hanoigo.hanoi.gov.vn/en/place/van-mieu-quoc-tu-giam-vh2uk'],
  draft: ['TTXVN · Nhà 48 Hàng Ngang', 'Chủ tịch Hồ Chí Minh soạn Tuyên ngôn Độc lập tại 48 Hàng Ngang, trước khi đọc văn kiện ở Ba Đình ngày 2/9/1945.', 'https://en.vietnamplus.vn/uncle-hos-hanoi-house-named-a-special-historical-site-post93445.vnp'],
  gifts: ['TTXVN · Vật liệu và cây tặng cho Lăng', 'Người dân từ nhiều nơi trong nước đóng góp vật liệu xây dựng, cây và cây cảnh cho khu Lăng.', 'https://en.vietnamplus.vn/ho-chi-minh-mausoleum-welcomes-3000-foreign-visitors-post131418.vnp'],
  stamp: ['TTXVN · Bộ tem về nhà sàn năm 2023', 'Bộ tem do Lê Khánh Vượng thiết kế. Tem thể hiện Chủ tịch Hồ Chí Minh trong phòng làm việc; khối tem khắc họa ngôi nhà cùng vườn và ao cá.', 'https://en.vietnamplus.vn/new-stamp-collection-features-ho-chi-minhs-stilt-house-post253196.vnp'],
  recovery: ['TTXVN · Tư liệu phục dựng chùa Một Cột', 'Triển lãm tại Bảo tàng Mỹ thuật giới thiệu tư liệu về chùa bị sập năm 1954, việc trùng tu năm 1955 và phương án tái hiện kiến trúc thời Lý bằng thực tế ảo.', 'https://en.vietnamplus.vn/hanois-iconic-pagoda-given-a-new-look-with-vr-technology-post191223.vnp'],
  bodhi: ['TTXVN · Cây bồ đề Ấn Độ tặng năm 1959', 'Tổng thống Ấn Độ Rajendra Prasad tặng Chủ tịch Hồ Chí Minh cây bồ đề năm 1959. Lễ kỷ niệm 60 năm diễn ra tại chùa Trấn Quốc.', 'https://en.vietnamplus.vn/ceremony-marks-60th-anniversary-of-indian-bodhi-tree-gifted-to-vietnam-post165939.vnp'],
  bodhiLeaf: ['Đài Tiếng nói Việt Nam · Lá bồ đề ở chùa Trấn Quốc', 'Trong chuyến thăm của Hoàng hậu Bhutan, trụ trì giới thiệu chùa và tặng khách lá bồ đề.', 'https://english.vov.vn/en/politics/presidents-spouse-bhutanese-queen-tour-tran-quoc-pagoda-post1223745.vov'],
  airportPylons: ['JICA · Ảnh cầu Nhật Tân, trang 2 (PDF)', 'Các trụ tháp trên cầu có dạng chữ A.', 'https://www2.jica.go.jp/en/evaluation/pdf/2019_VNXIII-2_4_f.pdf#page=2'],
  tueAn: ['Tuệ An · Bánh cuốn nóng', '14B Báo Khánh, còn được ghi là Bảo Khánh. Giờ sáng tham khảo từ 6h30.', 'https://restaurantguru.com/Banh-Cuon-Bao-Khanh-Hanoi-3'],
  cafeDinh: ['Café Đinh · Cà phê trứng bên hồ', '13 Đinh Tiên Hoàng. Giờ mở cửa tham khảo từ 7h.', 'https://mia.vn/cam-nang-du-lich/cafe-dinh-ha-noi-21463'],
  phoTen: ['Hà Nội Go · Phở 10 Lý Quốc Sư', 'Phở bò ở góc Lý Quốc Sư và Chân Cầm. Giờ mở cửa tham khảo từ 6h.', 'https://hanoigo.hanoi.gov.vn/restaurant/pho-10-ly-quoc-su'],
  loadingT: ['Loading T · Cà phê trứng trong biệt thự cổ', '8 Chân Cầm, lên một tầng. Giờ mở cửa tham khảo từ 8h.', 'https://mia.vn/cam-nang-du-lich/ghe-loading-t-cafe-ha-noi-21521'],
  jadeArrival: ['The Oriental Jade · Giờ nhận phòng và gửi hành lý', 'Nhận phòng từ 14h. Có thể nhận sớm nếu phòng đã sẵn sàng. Khách sạn có dịch vụ giữ hành lý.', 'https://www.theorientaljadehotel.com/faq-s'],
  airportExchange: ['Nội Bài · Quầy đổi tiền Sóng Việt ở T2', 'Quầy 1-E05K3-2 ở khu công cộng tầng 1, cánh Đông T2. Sân bay niêm yết mở từ 5h. Kiểm tra lại khi đến.', 'https://noibaiairport.vn/vi/guide/facilities/01a1f6ad-a84e-7b46-80a5-60c38ae696ed'],
  airportBridge: ['VOV · Cầu Nhật Tân và đường nối sân bay', 'Cầu Nhật Tân vượt sông Hồng, thuộc tuyến kết nối sân bay Nội Bài với nội thành Hà Nội.', 'https://english.vov.vn/en/photos/overview-of-nhat-tan-bridge-and-hanois-most-modern-road-286571.vov'],
  lakeBranch: ['Thành phố Hà Nội · Lịch sử không gian hồ Hoàn Kiếm', 'Khu vực hồ từng là một phân lưu của sông Hồng. Không xác định thuyền vua dừng ở hồ.', 'https://hanoi.gov.vn/kinh-te-do-thi-ha-noi/khu-vuc-ho-hoan-kiem-lich-su-khong-gian-kien-truc-do-thi-42728710.htm'],
  haMeaning: ['Sở Văn hóa và Thể thao Hà Nội · Tên thành phố', 'Trong tên Hà Nội, “hà” nghĩa là sông, “nội” nghĩa là bên trong.', 'https://sovhttdl.hanoi.gov.vn/gioi-thieu/ha-noi-thu-do-viet-nam/'],
  hanoiDragon: ['Cổng Thông tin Chính phủ · Các thời kỳ của Thăng Long – Hà Nội', 'Năm 1010, Lý Thái Tổ dời đô về Đại La. Chuyện rồng vàng bay lên thuộc phần truyền thuyết.', 'https://thanglong.chinhphu.vn/english/historical-stages-of-thang-long-ha-noi-110136.htm'],
  hanoiName: ['Cổng Thông tin Chính phủ · Những tên gọi của Hà Nội', 'Năm 1831, vua Minh Mạng lập tỉnh Hà Nội với tỉnh lỵ ở kinh thành Thăng Long cũ.', 'https://thanglong.chinhphu.vn/english/the-changing-names-of-ha-noi-110137.htm'],
  hanoiMorning: ['Du lịch Việt Nam · Một buổi sáng bên hồ Hoàn Kiếm', 'Thói quen đi bộ và tập thể dục buổi sáng quanh hồ.', 'https://vietnam.travel/things-to-do/explore-old-quarter-your-way/'],
  hanoiKitchen: ['Du lịch Việt Nam · Hương vị Hà Nội', 'Phở và cà phê trứng là hai gợi ý cho khách muốn thử hương vị địa phương.', 'https://vietnam.travel/things-to-do/10-must-try-hanoi-dishes/'],
  silverTrades: ['Đài Tiếng nói Việt Nam · Ba nghề trên phố Hàng Bạc', 'Ba hoạt động trong lịch sử phố gồm đúc bạc, làm đồ trang sức và đổi tiền.', 'https://english.vov.vn/en/places/hang-bac-the-core-street-of-the-old-quarter-381058.vov']
};
if (typeof window !== 'undefined') {
  window.HanoiHistory = hanoiHistoryCards;
  window.HanoiTalkSources = hanoiTalkSources;
  window.HanoiWorkshopSources = hanoiWorkshopSources;
}
if (typeof module !== 'undefined') module.exports = hanoiWorkshopSources;
