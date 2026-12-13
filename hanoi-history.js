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
    italian:'Il Tempio della Letteratura fu fondato nel 1070. Sei anni dopo nacque l’Accademia imperiale.',
    gloss:'il tempio = đền · sei anni dopo = sáu năm sau · l’accademia = học viện',
    question:'Khách hỏi “Il tempio e l’accademia furono fondati nello stesso anno?”. Bạn trả lời thế nào?',
    answer:'No. Prima il tempio, nel 1070. Poi l’accademia, nel 1076. Văn Miếu có trước Quốc Tử Giám sáu năm.',
    sources:[['Trung tâm Văn Miếu – Quốc Tử Giám · Nội tự','https://vanmieu.gov.vn/vi/inner-temple']]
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
  silverTrades: ['Đài Tiếng nói Việt Nam · Ba nghề trên phố Hàng Bạc', 'Ba hoạt động trong lịch sử phố gồm đúc bạc, làm đồ trang sức và đổi tiền.', 'https://english.vov.vn/en/places/hang-bac-the-core-street-of-the-old-quarter-381058.vov']
};
if (typeof window !== 'undefined') {
  window.HanoiHistory = hanoiHistoryCards;
  window.HanoiTalkSources = hanoiTalkSources;
  window.HanoiWorkshopSources = hanoiWorkshopSources;
}
if (typeof module !== 'undefined') module.exports = hanoiWorkshopSources;
