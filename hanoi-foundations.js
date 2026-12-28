// Short, original practice lines. Historical context and citations stay with HanoiGuides.
((root) => {
  const starts = {
    "temple": [
      "Buongiorno, sono la vostra guida.",
      "Xin chào, tôi là hướng dẫn viên của quý vị.",
      "Benvenuti al Tempio della Letteratura.",
      "Chào mừng quý vị đến Văn Miếu.",
      "Bắt đầu bằng Buongiorno để chào đoàn. Sono nghĩa là “tôi là”. Dùng la vostra guida dù người dẫn là nam hay nữ.",
      "Bạn muốn giới thiệu mình với cả đoàn. Câu nào phù hợp?",
      0,
      "Sono la vostra guida.",
      "Benvenuti al Tempio della Letteratura.",
      "Sono la vostra guida giới thiệu vai trò của bạn. Benvenuti dùng để chào đón khách đến một nơi."
    ],
    "academy": [
      "Questa era una scuola.",
      "Đây từng là một trường học.",
      "Qui studiavano gli allievi.",
      "Các học trò từng học ở đây.",
      "Era nghĩa là “đã từng là”. Dùng khi giới thiệu công dụng trước đây của một nơi. Qui chỉ vị trí bạn đang đứng.",
      "Cụm nào nói về công dụng trước đây?",
      1,
      "Qui",
      "Era una scuola",
      "Era una scuola cho biết đây từng là trường học. Qui chỉ có nghĩa là ở đây."
    ],
    "square": [
      "Siamo in piazza Ba Đình.",
      "Chúng ta đang ở Quảng trường Ba Đình.",
      "Guardate la piazza davanti a noi.",
      "Mời quý vị nhìn quảng trường trước mặt.",
      "Siamo in… cho biết cả đoàn đang ở đâu. Guardate là lời mời nhiều người cùng nhìn.",
      "Bạn muốn khách cùng hướng mắt về phía trước. Bắt đầu thế nào?",
      1,
      "Siamo in…",
      "Guardate…",
      "Guardate hướng sự chú ý của khách. Siamo in… chỉ vị trí của cả đoàn."
    ],
    "mausoleum": [
      "Davanti a noi c’è il mausoleo di Hồ Chí Minh.",
      "Trước mặt chúng ta là Lăng Chủ tịch Hồ Chí Minh.",
      "Guardiamo il nome del presidente.",
      "Chúng ta cùng nhìn tên vị Chủ tịch.",
      "C’è giới thiệu một vật trước mắt. Guardiamo mời cả đoàn, kể cả người dẫn, cùng quan sát.",
      "Cụm nào mời cả đoàn cùng nhìn?",
      0,
      "Guardiamo",
      "Davanti a noi",
      "Guardiamo nghĩa là chúng ta cùng nhìn. Davanti a noi chỉ hướng trước mặt."
    ],
    "stilt-house": [
      "Siamo nel parco del Palazzo presidenziale.",
      "Chúng ta đang ở khu Phủ Chủ tịch.",
      "Cominciamo dalla Casa 54.",
      "Ta bắt đầu từ Nhà 54.",
      "Cominciamo da dùng để mở đầu một tuyến tham quan.",
      "Cụm nào mời khách bắt đầu?",
      0,
      "Cominciamo",
      "Siamo",
      "Cominciamo nghĩa là chúng ta bắt đầu."
    ],
    "one-pillar": [
      "Benvenuti a Diên Hựu.",
      "Chào mừng quý vị tới Diên Hựu.",
      "Siamo nel cortile.",
      "Chúng ta đang ở trong sân.",
      "Siamo cho biết cả đoàn đang ở đâu.",
      "Câu nào cho biết đoàn đang ở trong sân?",
      0,
      "Siamo nel cortile.",
      "Benvenuti a Diên Hựu.",
      "Nel cortile nghĩa là trong sân."
    ],
    "tran-quoc": [
      "Questa è la pagoda Trấn Quốc.",
      "Đây là chùa Trấn Quốc.",
      "Che cosa significa questo nome?",
      "Tên gọi này có nghĩa gì?",
      "Đầu tiên gọi tên địa điểm. Sau đó dùng Che cosa significa…? để mời khách đoán nghĩa.",
      "Cụm nào mở đầu câu hỏi về ý nghĩa?",
      1,
      "Questa è…",
      "Che cosa significa…?",
      "Che cosa significa…? hỏi về ý nghĩa. Questa è… dùng để giới thiệu."
    ],
    "hang-bac": [
      "Siamo in via Hàng Bạc.",
      "Chúng ta đang ở phố Hàng Bạc.",
      "Qui lavoravano gli argentieri.",
      "Những người thợ bạc từng làm việc ở đây.",
      "Via nghĩa là phố. Lavoravano kể công việc diễn ra thường xuyên trong quá khứ.",
      "Cụm nào gọi đúng tên người thợ bạc ở số nhiều?",
      0,
      "Gli argentieri",
      "Via Hàng Bạc",
      "Gli argentieri là những người thợ bạc. Via Hàng Bạc là tên phố."
    ],
    "hoan-kiem": [
      "Siamo sulla riva del lago.",
      "Chúng ta đang ở bên bờ hồ.",
      "Un tempo il lago aveva un altro nome.",
      "Xưa kia hồ có tên khác.",
      "Un tempo đưa người nghe từ cảnh hiện tại về quá khứ. Sulla riva nói rõ vị trí đoàn đang đứng.",
      "Cụm nào chuyển từ hiện tại về chuyện xưa?",
      0,
      "Un tempo",
      "Sulla riva",
      "Un tempo có nghĩa là xưa kia. Sulla riva nghĩa là trên bờ."
    ],
    "ngoc-son": [
      "Benvenuti a Ngọc Sơn.",
      "Chào mừng quý vị tới Ngọc Sơn.",
      "Guardate i due caratteri.",
      "Mời quý vị nhìn hai chữ.",
      "Guardate là lời mời cả đoàn cùng nhìn.",
      "Câu nào mời cả đoàn nhìn hai chữ?",
      1,
      "Benvenuti a Ngọc Sơn.",
      "Guardate i due caratteri.",
      "I due caratteri nghĩa là hai chữ."
    ]
  };
  const chunks = {
    "temple": [
      ["Tutti|Tất cả mọi người","dovevano scendere da cavallo|đều phải xuống ngựa","per rispetto.|để tỏ lòng tôn kính"],
      ["I due pilastri|Hai trụ","al centro|ở giữa","sono più alti.|cao hơn"],
      ["La porta|Cổng","ha|có","tre passaggi.|ba lối"],
      ["La porta attuale|Cổng hiện tại","risale|có từ","agli inizi del Novecento.|đầu thế kỷ XX"],
      ["Ci sono|Có","due specchi d’acqua|hai mặt nước","ai lati del sentiero.|hai bên lối đi"],
      ["Le due porte|Hai cổng","ricordano|gợi nhắc","la virtù e il talento.|đức và tài"],
      ["I due nomi|Hai tên gọi","evocano|gợi lên","chiarezza e concisione.|sự rõ ràng và hàm súc"],
      ["Il padiglione|Gác","risale|có từ","al 1805.|năm 1805"],
      ["Ogni lato|Mỗi cạnh","misura|dài","trenta metri.|ba mươi mét"],
      ["Le stele|Những tấm bia","riportano|ghi","nomi e luoghi di provenienza.|tên và quê quán"],
      ["La campana|Tiếng chuông","apre|mở đầu","la musica rituale.|nhạc lễ"],
      ["Due file di edifici|Hai dãy nhà","si affacciano|hướng ra","sul cortile.|sân"],
      ["Qui|Ở đây","si svolgono|diễn ra","le cerimonie.|các nghi lễ"],
      ["Al centro del santuario|Ở giữa điện","si trova|có","la statua di Confucio.|tượng Khổng Tử"],
      ["Ritroviamoci|Ta gặp lại nhau","davanti|phía trước","alla porta Thái Học.|cổng Thái Học"]
    ],
    "academy": [
      ["L’accademia|học viện","formava|từng đào tạo","gli studiosi.|các sĩ tử"],
      ["Qui|ở đây","sorgeva|từng tọa lạc","l’antica accademia.|học viện xưa"],
      ["La sala anteriore|Tiền đường","ospita|là nơi tổ chức","mostre e cerimonie.|triển lãm và nghi lễ"],
      ["Insegnò|thầy đã dạy","anche|cả","a due principi.|hai hoàng tử"],
      ["Qui|Nơi đây","si ricordano|tưởng nhớ","tre sovrani.|ba vị vua"],
      ["Tra l’esame e la stele|Giữa kỳ thi và tấm bia","passarono|đã trôi qua","quarantadue anni.|bốn mươi hai năm"],
      ["La scuola si trasferì,|trường chuyển đi","ma qui rimase|nhưng ở đây vẫn còn","la sua memoria.|ký ức về trường"],
      ["Cerchiamo|Hãy tìm","i due padiglioni|hai lầu","sulla pianta.|trên sơ đồ"],
      ["Controlliamo|Hãy kiểm tra","quale uscita|lối ra nào","è aperta.|đang mở"]
    ],
    "square": [
      ["Il nome della piazza|tên quảng trường","viene|bắt nguồn","da Thanh Hóa.|từ Thanh Hóa"],
      ["Il testo|văn kiện","fu preparato|được soạn","in una casa del Quartiere Antico.|trong một ngôi nhà ở phố cổ"],
      ["Qui|tại đây","nacque|đã ra đời","la Repubblica Democratica del Vietnam.|nước Việt Nam Dân chủ Cộng hòa"],
      ["Il sigillo|chiếc ấn","fu mostrato|được đưa ra cho thấy","alla folla.|trước đám đông"],
      ["Le aiuole|các ô cỏ","ricordano|gợi nhớ","le stuoie dei villaggi.|những chiếc chiếu nơi làng quê"]
    ],
    "mausoleum": [
      ["Molti vietnamiti|nhiều người Việt","lo chiamano|gọi Người là","Bác Hồ.|Bác Hồ"],
      ["Ventiquattro proposte|24 phương án","furono esposte|đã được trưng bày","al pubblico.|cho công chúng"],
      ["Il cantiere|công trường","aprì|bắt đầu hoạt động","nel 1973.|vào năm 1973"],
      ["Le lettere|các chữ","sono in giada|được làm từ đá ngọc","di Cao Bằng.|của Cao Bằng"],
      ["Seguiamo|chúng ta hãy làm theo","le indicazioni del personale|hướng dẫn của nhân viên","e manteniamo il silenzio.|và giữ im lặng"]
    ],
    "stilt-house": [
      ["Il presidente|Chủ tịch","abitò qui|đã sống ở đây","fino al 1958.|đến năm 1958"],
      ["La casa|ngôi nhà","si ispira|lấy cảm hứng","alle abitazioni del Việt Bắc.|từ nhà ở Việt Bắc"],
      ["Un operaio|một người thợ","ricordava ancora|vẫn nhớ","i dolci di quel giorno.|bánh kẹo hôm ấy"],
      ["Al piano inferiore|ở tầng dưới","si tenevano|từng diễn ra","le riunioni.|các cuộc họp"],
      ["La libreria|giá sách","separava lo studio|ngăn phòng làm việc","dalla camera da letto.|với phòng ngủ"],
      ["Sul foglietto|trên khối tem","si vedono anche|còn thấy cả","il giardino e lo stagno.|khu vườn và ao"]
    ],
    "one-pillar": [
      ["Il nome|Tên gọi","evoca|gợi lên","una benedizione duratura.|phúc lành dài lâu"],
      ["Il piccolo padiglione|ngôi đài nhỏ","fa parte|là một phần","di un complesso più ampio.|của một quần thể lớn hơn"],
      ["Secondo la leggenda,|theo truyền thuyết","il re|nhà vua","fece un sogno.|đã có một giấc mơ"],
      ["Due parti di pietra|hai phần bằng đá","formano|tạo thành","un solo sostegno.|một trụ đỡ duy nhất"],
      ["Il nome della campana|tên quả chuông","ricorda|gợi nhớ","un campo con molte tartarughe.|một cánh đồng có nhiều rùa"],
      ["La pagoda|ngôi chùa","fu ricostruita|đã được dựng lại","nel 1955.|vào năm 1955"]
    ],
    "tran-quoc": [
      ["Il nome Trấn Quốc|tên Trấn Quốc","evoca|gợi lên","la protezione del Paese.|việc bảo vệ đất nước"],
      ["La pagoda|ngôi chùa","fu trasferita|được di dời","su un isolotto del Lago dell’Ovest.|tới một đảo nhỏ trên Hồ Tây"],
      ["Le torri|Các tháp","risalgono|có từ","a epoche diverse.|những thời khác nhau"],
      ["La torre ha undici piani|tháp có 11 tầng","e ospita|và có","sessantasei statue.|66 pho tượng"],
      ["Le tre sale|ba tòa nhà","sono collegate|được nối","fra loro.|với nhau"],
      ["L’albero|cái cây","fu un dono|là món quà","del presidente indiano.|của Tổng thống Ấn Độ"],
      ["Lasciamo|Ta hãy để","libero|thông thoáng","il passaggio.|lối đi"]
    ],
    "hang-bac": [
      ["Il nome della via|tên phố","conserva la memoria|lưu giữ ký ức","di un mestiere.|về một nghề"],
      ["Qui|tại đây","si fondeva l’argento|người ta từng nấu chảy bạc","e si cambiava denaro.|và đổi tiền"],
      ["Gli artigiani|những người thợ","portarono in città|đã mang vào thành phố","il loro sapere.|tri thức nghề của họ"],
      ["La casa comune|ngôi đình","ricorda|gợi nhớ","i fondatori del mestiere.|các vị tổ nghề"],
      ["Quale parte|phần nào","di questo lavoro|của công việc này","è stata fatta qui?|đã được làm tại đây?"]
    ],
    "hoan-kiem": [
      ["Un tempo|xưa kia","il lago si chiamava|hồ có tên là","Lục Thủy, acqua verde.|Lục Thủy, nước xanh"],
      ["Secondo la leggenda,|theo truyền thuyết","il re restituì la spada|vua đã trả lại gươm","alla Tartaruga d’Oro.|cho Rùa Vàng"],
      ["La torre|Ngọn tháp","sorge|nằm","su un isolotto.|trên một gò nhỏ giữa hồ"],
      ["Le vecchie fotografie|những bức ảnh xưa","mostrano anche|còn cho thấy","i binari del tram.|đường ray tàu điện"],
      ["Lo spazio pedonale|không gian đi bộ","intorno al lago|quanh hồ","è stato inaugurato nel 2016.|được khai trương năm 2016"],
      ["Il ponte rosso|Cầu đỏ","porta|dẫn","all’isola di Ngọc.|tới đảo Ngọc"]
    ],
    "ngoc-son": [
      ["Questi caratteri|Những chữ này","augurano|chúc","felicità e prosperità.|hạnh phúc và sung túc"],
      ["La punta del pennello|đầu ngọn bút","indica|chỉ về phía","il cielo.|bầu trời"],
      ["Il drago e la tigre|Rồng và hổ","evocano|gợi lên","il successo negli esami.|thành công trong thi cử"],
      ["Tre rospi di pietra|ba con cóc đá","sostengono|đỡ","la pietra da inchiostro.|nghiên mực"],
      ["Il ponte|cây cầu","accoglie|đón","la luce del mattino.|ánh sáng ban mai"],
      ["Questa porta|Cổng này","accoglie|đón","la luna.|trăng"],
      ["Il nome Trấn Ba|Tên Trấn Ba","evoca|gợi lên","le onde.|những con sóng"],
      ["Il tempio|ngôi đền","rende omaggio|tôn thờ","a Văn Xương e a Trần Hưng Đạo.|Văn Xương và Trần Hưng Đạo"],
      ["La tartaruga del lago|rùa ở hồ","e quella della leggenda|và rùa trong truyền thuyết","appartengono a due racconti diversi.|thuộc hai câu chuyện khác nhau"],
      ["Confermiamo|Hãy xác nhận","il luogo|địa điểm","e l’ora.|và giờ hẹn"]
    ]
  };
  const data={starts,chunks};
  if(typeof module!=='undefined'&&module.exports)module.exports=data;
  else root.HanoiFoundations=data;
})(globalThis);
