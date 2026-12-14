// Short, original practice lines. Historical context and citations stay with HanoiGuides.
((root) => {
  const starts = {
    temple: [
      'Buongiorno, sono la vostra guida.', 'Xin chào, tôi là hướng dẫn viên của quý vị.',
      'Benvenuti al Tempio della Letteratura.', 'Chào mừng quý vị đến Văn Miếu.',
      'Bắt đầu bằng Buongiorno để chào đoàn. Sono nghĩa là “tôi là”. Dùng la vostra guida dù người dẫn là nam hay nữ.',
      'Bạn muốn giới thiệu mình với cả đoàn. Câu nào phù hợp?', 0, 'Sono la vostra guida.', 'Benvenuti al Tempio della Letteratura.',
      'Sono la vostra guida giới thiệu vai trò của bạn. Benvenuti dùng để chào đón khách đến một nơi.'
    ],
    academy: [
      'Questa era una scuola.', 'Đây từng là một trường học.',
      'Qui studiavano gli allievi.', 'Các học trò từng học ở đây.',
      'Era nghĩa là “đã từng là”. Dùng khi giới thiệu công dụng trước đây của một nơi. Qui chỉ vị trí bạn đang đứng.',
      'Cụm nào nói về công dụng trước đây?', 1, 'Qui', 'Era una scuola',
      'Era una scuola cho biết đây từng là trường học. Qui chỉ có nghĩa là ở đây.'
    ],
    square: [
      'Siamo in piazza Ba Đình.', 'Chúng ta đang ở Quảng trường Ba Đình.',
      'Guardate la piazza davanti a noi.', 'Mời quý vị nhìn quảng trường trước mặt.',
      'Siamo in… cho biết cả đoàn đang ở đâu. Guardate là lời mời nhiều người cùng nhìn.',
      'Bạn muốn khách cùng hướng mắt về phía trước. Bắt đầu thế nào?', 1, 'Siamo in…', 'Guardate…',
      'Guardate hướng sự chú ý của khách. Siamo in… chỉ vị trí của cả đoàn.'
    ],
    mausoleum: [
      'Davanti a noi c’è il mausoleo.', 'Trước mặt chúng ta là lăng.',
      'Guardiamo la base.', 'Chúng ta cùng nhìn phần bệ.',
      'C’è giới thiệu một vật trước mắt. Guardiamo mời cả đoàn, kể cả người dẫn, cùng quan sát.',
      'Cụm nào mời cả đoàn cùng nhìn?', 0, 'Guardiamo', 'Davanti a noi',
      'Guardiamo nghĩa là chúng ta cùng nhìn. Davanti a noi chỉ hướng trước mặt.'
    ],
    'stilt-house': [
      'Questa è la casa su palafitte.', 'Đây là ngôi nhà sàn.',
      'Osservate il tetto.', 'Mời quý vị quan sát mái nhà.',
      'Questa è đi với một danh từ giống cái số ít như la casa. Su palafitte diễn tả một ngôi nhà dựng trên các cọc.',
      'Để giới thiệu ngôi nhà, bạn chọn cách nào?', 0, 'Questa è la casa.', 'Questo è la casa.',
      'Casa là danh từ giống cái nên dùng questa.'
    ],
    'one-pillar': [
      'Guardate il pilastro.', 'Mời quý vị nhìn cây cột.',
      'Sopra c’è un piccolo padiglione.', 'Phía trên có một ngôi đài nhỏ.',
      'Mời khách nhìn từ dưới lên. Il pilastro là cột đỡ. Sopra chỉ vị trí phía trên.',
      'Bạn muốn khách nhìn lên phía trên. Từ nào chỉ vị trí đó?', 1, 'Il pilastro', 'Sopra',
      'Sopra nghĩa là phía trên. Il pilastro là tên vật được chỉ.'
    ],
    'tran-quoc': [
      'Questa è la pagoda Trấn Quốc.', 'Đây là chùa Trấn Quốc.',
      'Che cosa significa questo nome?', 'Tên gọi này có nghĩa gì?',
      'Đầu tiên gọi tên địa điểm. Sau đó dùng Che cosa significa…? để mời khách đoán nghĩa.',
      'Cụm nào mở đầu câu hỏi về ý nghĩa?', 1, 'Questa è…', 'Che cosa significa…?',
      'Che cosa significa…? hỏi về ý nghĩa. Questa è… dùng để giới thiệu.'
    ],
    'hang-bac': [
      'Siamo in via Hàng Bạc.', 'Chúng ta đang ở phố Hàng Bạc.',
      'Qui lavoravano gli argentieri.', 'Những người thợ bạc từng làm việc ở đây.',
      'Via nghĩa là phố. Lavoravano kể công việc diễn ra thường xuyên trong quá khứ.',
      'Cụm nào gọi đúng tên người thợ bạc ở số nhiều?', 0, 'Gli argentieri', 'Via Hàng Bạc',
      'Gli argentieri là những người thợ bạc. Via Hàng Bạc là tên phố.'
    ],
    'hoan-kiem': [
      'Siamo sulla riva del lago.', 'Chúng ta đang ở bên bờ hồ.',
      'Un tempo il lago aveva un altro nome.', 'Xưa kia hồ có tên khác.',
      'Un tempo đưa người nghe từ cảnh hiện tại về quá khứ. Sulla riva nói rõ vị trí đoàn đang đứng.',
      'Cụm nào chuyển từ hiện tại về chuyện xưa?', 0, 'Un tempo', 'Sulla riva',
      'Un tempo có nghĩa là xưa kia. Sulla riva nghĩa là trên bờ.'
    ],
    'ngoc-son': [
      'Guardate la torre.', 'Mời quý vị nhìn ngọn tháp.',
      'In alto vedete la punta di un pennello.', 'Phía trên cao, quý vị thấy đầu ngọn bút lông.',
      'Dùng in alto để dẫn mắt khách lên cao. Vedete nói với nhiều khách cùng lúc.',
      'Cụm nào cho khách biết nên nhìn về phía trên?', 1, 'La torre', 'In alto',
      'In alto nghĩa là ở trên cao. La torre là vật bạn muốn giới thiệu.'
    ]
  };
  // The chunks reassemble the exact anchor. Keep matching punctuation and spelling.
  const chunks = {
    temple: [
      ['Qui|ở đây','si rende omaggio|người ta bày tỏ lòng tôn kính','ai maestri.|với các bậc thầy'],
      ['Le due porte|hai cổng','ricordano|gợi nhắc','la virtù e il talento.|đức hạnh và tài năng'],
      ['Il padiglione|tòa gác','risale|có từ','al 1805.|năm 1805'],
      ['Le stele|các tấm bia','riportano|ghi lại','nomi e luoghi di provenienza.|tên và quê quán'],
      ['Al centro del santuario|ở giữa điện thờ','si trova|có','la statua di Confucio.|tượng Khổng Tử']
    ],
    academy: [
      ['L’accademia|học viện','formava|từng đào tạo','gli studiosi.|các sĩ tử'],
      ['Qui|ở đây','sorgeva|từng tọa lạc','l’antica accademia.|học viện xưa'],
      ['Insegnò|thầy đã dạy','anche|cả','a due principi.|hai hoàng tử'],
      ['Tra l’esame e la stele|từ kỳ thi đến khi dựng bia','passarono|đã trôi qua','quarantadue anni.|42 năm'],
      ['La scuola si trasferì,|trường chuyển đi','ma qui rimase|nhưng ở đây vẫn còn','la sua memoria.|ký ức về trường']
    ],
    square: [
      ['Il nome della piazza|tên quảng trường','viene|bắt nguồn','da Thanh Hóa.|từ Thanh Hóa'],
      ['Il testo|văn kiện','fu preparato|được soạn','in una casa del Quartiere Antico.|trong một ngôi nhà ở phố cổ'],
      ['Qui|tại đây','nacque|đã ra đời','la Repubblica Democratica del Vietnam.|nước Việt Nam Dân chủ Cộng hòa'],
      ['Il sigillo|chiếc ấn','fu mostrato|được đưa ra cho thấy','alla folla.|trước đám đông'],
      ['Le aiuole|các ô cỏ','ricordano|gợi nhớ','le stuoie dei villaggi.|những chiếc chiếu nơi làng quê']
    ],
    mausoleum: [
      ['La base|phần bệ','è formata|được tạo thành','da tre gradoni.|từ ba bậc lớn'],
      ['Ventiquattro proposte|24 phương án','furono esposte|đã được trưng bày','al pubblico.|cho công chúng'],
      ['Il cantiere|công trường','aprì|bắt đầu hoạt động','nel 1973.|vào năm 1973'],
      ['Le lettere|các chữ','sono in giada|được làm từ đá ngọc','di Cao Bằng.|của Cao Bằng'],
      ['Seguiamo|chúng ta hãy làm theo','le indicazioni del personale|hướng dẫn của nhân viên','e manteniamo il silenzio.|và giữ im lặng']
    ],
    'stilt-house': [
      ['La casa|ngôi nhà','si ispira|lấy cảm hứng','alle abitazioni del Việt Bắc.|từ nhà ở Việt Bắc'],
      ['Un operaio|một người thợ','ricordava ancora|vẫn nhớ','i dolci di quel giorno.|bánh kẹo hôm ấy'],
      ['Al piano inferiore|ở tầng dưới','si tenevano|từng diễn ra','le riunioni.|các cuộc họp'],
      ['La libreria|giá sách','separava lo studio|ngăn phòng làm việc','dalla camera da letto.|với phòng ngủ'],
      ['Sul foglietto|trên khối tem','si vedono anche|còn thấy cả','il giardino e lo stagno.|khu vườn và ao']
    ],
    'one-pillar': [
      ['Il piccolo padiglione|ngôi đài nhỏ','fa parte|là một phần','di un complesso più ampio.|của một quần thể lớn hơn'],
      ['Secondo la leggenda,|theo truyền thuyết','il re|nhà vua','fece un sogno.|đã có một giấc mơ'],
      ['Due parti di pietra|hai phần bằng đá','formano|tạo thành','un solo sostegno.|một trụ đỡ duy nhất'],
      ['Il nome della campana|tên quả chuông','ricorda|gợi nhớ','un campo con molte tartarughe.|một cánh đồng có nhiều rùa'],
      ['La pagoda|ngôi chùa','fu ricostruita|đã được dựng lại','nel 1955.|vào năm 1955']
    ],
    'tran-quoc': [
      ['Il nome Trấn Quốc|tên Trấn Quốc','evoca|gợi lên','la protezione del Paese.|việc bảo vệ đất nước'],
      ['La pagoda|ngôi chùa','fu trasferita|được di dời','su un isolotto del Lago dell’Ovest.|tới một đảo nhỏ trên Hồ Tây'],
      ['Le tre sale|ba tòa nhà','sono collegate|được nối','fra loro.|với nhau'],
      ['La torre ha undici piani|tháp có 11 tầng','e ospita|và có','sessantasei statue.|66 pho tượng'],
      ['L’albero|cái cây','fu un dono|là món quà','del presidente indiano.|của Tổng thống Ấn Độ']
    ],
    'hang-bac': [
      ['Il nome della via|tên phố','conserva la memoria|lưu giữ ký ức','di un mestiere.|về một nghề'],
      ['Qui|tại đây','si fondeva l’argento|người ta từng nấu chảy bạc','e si cambiava denaro.|và đổi tiền'],
      ['Gli artigiani|những người thợ','portarono in città|đã mang vào thành phố','il loro sapere.|tri thức nghề của họ'],
      ['La casa comune|ngôi đình','ricorda|gợi nhớ','i fondatori del mestiere.|các vị tổ nghề'],
      ['Quale parte|phần nào','di questo lavoro|của công việc này','è stata fatta qui?|đã được làm tại đây?']
    ],
    'hoan-kiem': [
      ['Un tempo|xưa kia','il lago si chiamava|hồ có tên là','Lục Thủy, acqua verde.|Lục Thủy, nước xanh'],
      ['Secondo la leggenda,|theo truyền thuyết','il re restituì la spada|vua đã trả lại gươm','alla Tartaruga d’Oro.|cho Rùa Vàng'],
      ['Il ponte rosso|cây cầu đỏ','porta al tempio,|dẫn tới đền','la torre è su un altro isolotto.|tháp nằm trên một gò khác'],
      ['Le vecchie fotografie|những bức ảnh xưa','mostrano anche|còn cho thấy','i binari del tram.|đường ray tàu điện'],
      ['Lo spazio pedonale|không gian đi bộ','intorno al lago|quanh hồ','è stato inaugurato nel 2016.|được khai trương năm 2016']
    ],
    'ngoc-son': [
      ['La punta del pennello|đầu ngọn bút','indica|chỉ về phía','il cielo.|bầu trời'],
      ['Tre rospi di pietra|ba con cóc đá','sostengono|đỡ','la pietra da inchiostro.|nghiên mực'],
      ['Il ponte|cây cầu','accoglie|đón','la luce del mattino.|ánh sáng ban mai'],
      ['Il tempio|ngôi đền','rende omaggio|tôn thờ','a Văn Xương e a Trần Hưng Đạo.|Văn Xương và Trần Hưng Đạo'],
      ['La tartaruga del lago|rùa ở hồ','e quella della leggenda|và rùa trong truyền thuyết','appartengono a due racconti diversi.|thuộc hai câu chuyện khác nhau']
    ]
  };
  const data={starts,chunks};
  if(typeof module!=='undefined'&&module.exports)module.exports=data;
  else root.HanoiFoundations=data;
})(globalThis);
