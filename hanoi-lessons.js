/* The IDs also identify stored tour grades and notes. Dialogue times and meeting points are exercise fixtures. */
const hanoiLessons = [
  {
    id:'welcome', group:'Đón và điều phối đoàn', title:'Chào đoàn và mở lời', minutes:8,
    goal:'Tự chào khách, giới thiệu vai trò và mời khách hỏi.', recall:'Hãy thử tự giới thiệu bằng tiếng Ý trong một câu.',
    phrases:[['Benvenuti ad Hanoi!','Chào mừng quý khách đến Hà Nội!'],['Sono la vostra guida.','Tôi là hướng dẫn viên của đoàn.'],['Se avete domande…','Nếu quý khách có câu hỏi…']],
    model:[['Buongiorno a tutti e benvenuti ad Hanoi! Mi chiamo Linh e oggi sono la vostra guida.','Xin chào mọi người, chào mừng quý khách đến Hà Nội! Tôi là Linh, hôm nay tôi sẽ là hướng dẫn viên của đoàn.'],['Prima di partire, vi racconto come si svolgerà la visita. Se avete domande, chiedete pure.','Trước khi đi, tôi xin giới thiệu chương trình tham quan. Nếu có thắc mắc, quý khách cứ hỏi nhé.']],
    guest:'Buongiorno! È Lei la nostra guida?', choices:['Sì, sono io. Benvenuti! Come vi chiamate?','Sì, siamo tutti guide.'], right:0,
    why:'Khách hỏi danh tính của bạn bằng Lei. “Sono io” xác nhận đúng người; “siamo tutti guide” lại bảo cả đoàn là hướng dẫn viên.',
    variation:'Một khách đến sau lúc cả đoàn đã chào xong. Hãy chào riêng người ấy rồi giới thiệu lại vai trò.',
    cues:'lời chào · tên của bạn · vai trò · lời mời hỏi',
    output:'Nói 30–45 giây bằng tên của bạn. Chào một khách trước, quay sang cả đoàn rồi mời mọi người hỏi.',
    rubric:['Khách biết tên và vai trò của bạn','Chuyển được từ nói với một người sang cả đoàn','Có lời mời hỏi lịch sự'],
    bridge:'Ora controlliamo insieme il punto d’incontro.'
  },
  {
    id:'logistics', group:'Đón và điều phối đoàn', title:'Hẹn giờ và tìm khách lạc', minutes:10,
    goal:'Thông báo điểm hẹn rồi xác nhận khách đã hiểu.', recall:'Chào riêng một khách như ở bài trước. Tiếp theo bạn cần biết khách đang ở đâu.',
    phrases:[['Dove si trova adesso?','Bây giờ anh/chị đang ở đâu?'],['Ci ritroviamo davanti a…','Chúng ta gặp lại trước…'],['Può ripetere il luogo e l’orario?','Anh/chị nhắc lại giúp địa điểm và giờ hẹn được không?']],
    model:[['Prendiamo un esempio: ci ritroviamo alle nove davanti alla reception. Se arrivate in ritardo, chiamatemi.','Lấy một ví dụ: chúng ta gặp lại lúc chín giờ trước quầy lễ tân. Nếu đến muộn, quý khách hãy gọi cho tôi.'],['Non vede il gruppo? Mi dica che cosa vede vicino a Lei. Può ripetere il punto d’incontro?','Anh/chị không thấy đoàn ạ? Xin cho tôi biết anh/chị nhìn thấy gì ở gần mình. Anh/chị nhắc lại giúp điểm hẹn được không?']],
    guest:'Non vedo il gruppo. Dove devo andare?', choices:['Vada a destra, poi sempre dritto.','Mi dica prima dove si trova. Vede un’insegna?'], right:1,
    why:'Hỏi vị trí hiện tại trước khi chỉ đường. Khi đã biết mốc, mới thống nhất điểm hẹn và nhờ khách nhắc lại.',
    variation:'Khách nghe nhầm nove thành dieci. Sửa lại giờ thật chậm rồi đề nghị khách xác nhận.',
    cues:'vị trí hiện tại · biển hiệu · nơi và giờ hẹn giả định · xác nhận',
    output:'Đóng hai vai trong 45–60 giây. Dùng một mốc và giờ giả định khác bài mẫu; để khách nhắc lại cả hai.',
    rubric:['Hỏi vị trí trước khi chỉ đường','Nêu rõ nơi và giờ giả định','Có lượt khách nhắc lại hoặc hỏi cho rõ'],
    bridge:'Ora che ci siamo tutti, iniziamo la visita.'
  },
  {
    id:'literature', group:'Thuyết minh tại điểm', title:'Văn Miếu và Quốc Tử Giám', minutes:40,
    goal:'Dẫn riêng Văn Miếu và khu Quốc Tử Giám, ít nhất 15 phút nói tiếng Ý ở mỗi điểm. Từ hiện vật, dẫn khách đến câu chuyện về giáo dục.', recall:'Bắt đầu tại hai bia Hạ Mã. Ai phải xuống ngựa khi qua đây và vì sao?',
    phrases:[['Prima di entrare, guardate le due stele Hạ Mã.','Trước khi vào, hãy nhìn hai bia Hạ Mã.'],['Su queste pietre sono incisi…','Trên những phiến đá này có khắc…'],['Sei anni dopo…','Sáu năm sau…']],
    model:[
      ['Guardate le due stele Hạ Mã. Tutti, anche gli alti funzionari, dovevano scendere da cavallo per rispetto.','Mời quý vị nhìn hai bia Hạ Mã. Mọi người, kể cả quan chức cấp cao, đều phải xuống ngựa để tỏ lòng tôn kính.'],
      ['Ora guardiamo i quattro pilastri, Tứ trụ. I due centrali sono più alti. Su quelli esterni cercate le fenici.','Bây giờ ta nhìn Tứ trụ. Hai trụ giữa cao hơn. Hãy tìm hình chim phượng trên hai trụ ngoài.'],
      ['Siamo davanti alla porta Văn Miếu Môn. Contate i tre passaggi e cercate i due draghi sul tetto.','Đây là Văn Miếu Môn. Mời quý vị đếm ba lối đi rồi tìm đôi rồng trên mái.'],
      ['Dopo la porta, fermiamoci nel cortile Nhập Đạo. Il sentiero di mattoni rossi passa fra due specchi d’acqua.','Qua cổng, ta dừng ở sân Nhập Đạo. Lối gạch đỏ nằm giữa hai mặt nước.'],
      ['Davanti alla porta Đại Trung, alzate lo sguardo. Vedete le due carpe sul tetto?','Trước cổng Đại Trung, mời quý vị nhìn lên. Quý vị thấy đôi cá chép trên mái chứ?'],
      ['Dal cortile Thành Đạt osservate il padiglione Khuê Văn e la sua finestra circolare.','Từ sân Thành Đạt, mời quý vị nhìn Khuê Văn Các và ô cửa tròn.'],
      ['Ai lati del pozzo Thiên Quang ci sono 82 stele. Vi sono incisi i nomi di chi superò gli esami.','Hai bên giếng Thiên Quang có 82 bia ghi tên người đỗ.'],
      ['Il santuario Đại Thành è dedicato a Confucio e ai suoi discepoli.','Điện Đại Thành là nơi thờ Khổng Tử và các học trò.'],
      ['Alla porta Thái Học ricordiamo due date. Il tempio fu fondato nel 1070. Sei anni dopo, nel 1076, nacque l’Accademia imperiale.','Đến cổng Thái Học, ta nhớ hai mốc. Văn Miếu được lập năm 1070. Sáu năm sau, năm 1076, Quốc Tử Giám ra đời.']
    ],
    guest:'Il tempio e l’accademia nacquero nello stesso anno?', choices:['Sì, entrambi nel 1070.','No. Prima il tempio, nel 1070, e poi l’accademia, nel 1076.'], right:1,
    why:'1070 là mốc dựng Văn Miếu. Quốc Tử Giám được lập sau đó sáu năm. Các bia ghi tên người đỗ là một ý riêng để chỉ cho khách.',
    variation:'Khách chỉ có 30 giây ở vườn bia. Bỏ bớt niên đại và giải thích điều họ có thể nhìn thấy.',
    cues:'Hạ Mã · Tứ trụ · Văn Miếu Môn · Đại Trung · Khuê Văn Các · Thiên Quang và 82 bia · Đại Thành · Thái Học',
    output:'Tự thuyết minh Văn Miếu ít nhất 15 phút, sau đó luyện riêng 15 phút tại Quốc Tử Giám. Có thể chia hai điểm sang hai buổi.',
    rubric:['Chỉ được chi tiết trên bia','Phân biệt mốc dựng đền, lập trường và dựng lại khu Thái Học','Câu hỏi cuối bám vào hiện vật'],
    bridge:'Lasciamo il cortile della scuola. A Ba Đình parleremo di una piazza e di un discorso.'
  },
  {
    id:'hochiminh', group:'Thuyết minh tại điểm', title:'Ba Đình · bốn điểm, bốn câu chuyện', minutes:75,
    goal:'Dẫn riêng quảng trường, Lăng, nhà sàn và chùa Một Cột. Mỗi nơi có một mạch kể dài ít nhất 15 phút.', recall:'Nhắc lại cách mời khách quan sát ở Văn Miếu, rồi dùng nó cho một quảng trường.',
    phrases:[['In questa piazza…','Tại quảng trường này…'],['La casa su palafitte','Nhà sàn'],['La struttura ricorda…','Công trình gợi hình…']],
    model:[['In piazza Ba Đình, il 2 settembre 1945, Hồ Chí Minh lesse la Dichiarazione d’indipendenza. Il mausoleo fu inaugurato nel 1975.','Tại quảng trường Ba Đình, ngày 2/9/1945, Hồ Chí Minh đọc Tuyên ngôn Độc lập. Lăng được khánh thành năm 1975.'],['Passiamo alla casa su palafitte, dove Hồ Chí Minh visse e lavorò. Alla Pagoda a Pilastro Unico, invece, guardate il pilastro di pietra: la struttura ricorda un fiore di loto.','Chúng ta chuyển sang nhà sàn, nơi Hồ Chí Minh từng sống và làm việc. Còn ở chùa Một Cột, hãy nhìn trụ đá: công trình gợi hình một đóa sen.']],
    guest:'Hồ Chí Minh abitava nel mausoleo?', choices:['Abitava nella casa su palafitte. Il mausoleo fu inaugurato più tardi.','Sì, era la sua casa in piazza Ba Đình.'], right:0,
    why:'Nhà sàn từng là nơi ở và làm việc. Lăng được khánh thành năm 1975. Nói công dụng trước sẽ dễ hiểu hơn đọc liên tiếp nhiều năm.',
    variation:'Khách hỏi về đóa sen khi bạn vẫn đang nói về quảng trường. Trả lời ngắn, rồi báo lúc nào đoàn sẽ tìm chi tiết ấy.',
    cues:'cột cờ và Lăng · Nhà 54 và Nhà sàn · sân Diên Hựu và hồ Linh Chiểu · đài sen',
    output:'Dẫn lần lượt bốn điểm, mỗi điểm ít nhất 15 phút tiếng Ý của bạn. Có thể luyện mỗi ngày một điểm. Trước khi kết, nối sang điểm kế tiếp bằng một chi tiết.',
    rubric:['Kể được sự kiện tại quảng trường và lịch sử xây Lăng','Phân biệt được Lăng và nhà sàn','Giới thiệu chùa Một Cột bằng chi tiết quan sát và hình tượng hoa sen'],
    bridge:'Dalla forma del loto passiamo a un altro luogo di culto, sul Lago dell’Ovest.'
  },
  {
    id:'tranquoc', group:'Thuyết minh tại điểm', title:'Trấn Quốc · từ sông Hồng đến Hồ Tây', minutes:25,
    goal:'Kể ít nhất 15 phút về cảnh chùa, nguồn gốc bên sông và hành trình đến Hồ Tây.', recall:'Dùng lại “guardate” để hướng sự chú ý tới mặt nước trước khi nêu niên đại.',
    phrases:[['Su un isolotto','Trên một đảo nhỏ'],['Le origini risalgono a…','Nguồn gốc có từ…'],['Per questo edificio devo verificare.','Riêng công trình này tôi cần kiểm tra.']],
    model:[['Guardate l’acqua intorno a noi. La pagoda Trấn Quốc sorge su un isolotto del Lago dell’Ovest.','Hãy nhìn mặt nước quanh ta. Chùa Trấn Quốc nằm trên một đảo nhỏ ở Hồ Tây.'],['Le sue origini risalgono al sesto secolo. Per datare questa singola struttura, però, devo verificare. Che cosa notate intorno alla pagoda?','Chùa có nguồn gốc từ thế kỷ thứ sáu. Riêng niên đại công trình này tôi cần kiểm tra. Quý khách chú ý thấy gì quanh chùa?']],
    guest:'Anche la torre che vediamo è del sesto secolo?', choices:['Sì, tutta la pagoda ha la stessa età.','Al sesto secolo risalgono le origini della pagoda. Per la torre devo verificare.'], right:1,
    why:'Mốc thế kỷ VI dùng cho nguồn gốc ngôi chùa. Câu hỏi của khách nói riêng về tòa tháp nên cần kiểm tra riêng.',
    variation:'Khách hỏi một niên đại bạn chưa nhớ. Thừa nhận điều cần kiểm tra và quay về một chi tiết đang thấy.',
    cues:'đường Thanh Niên · đảo Kim Ngư · tam quan · ba nếp nhà · tháp · cây bồ đề',
    output:'Tự dẫn 15 phút trở lên ở chùa Trấn Quốc, từ cảnh Hồ Tây đến lịch sử dời chùa. Trả lời câu hỏi về tuổi của từng hạng mục.',
    rubric:['Xác định đúng Hồ Tây','Dùng đúng phạm vi của mốc thế kỷ VI','Trả lời lịch sự khi chưa biết'],
    bridge:'Dopo la visita alla pagoda, spostiamo lo sguardo sulla vita delle strade.'
  },
  {
    id:'oldquarter', group:'Thuyết minh tại điểm', title:'Phố cổ · kể chuyện nghề ở Hàng Bạc', minutes:25,
    goal:'Dẫn một lượt đi bộ bằng tiếng Ý ít nhất 15 phút, từ tên phố đến nghề và những gì khách thấy hôm nay.', recall:'Như ở Trấn Quốc, tách điều biết từ tư liệu và điều khách có thể thấy hôm nay.',
    phrases:[['Il nome della strada ricorda…','Tên phố gợi nhớ…'],['Gli artigiani lavoravano l’argento.','Thợ thủ công từng chế tác bạc.'],['Che cosa vedete nelle vetrine?','Mọi người thấy gì trong tủ kính?']],
    model:[['Siamo in via Hàng Bạc. Il nome della strada ricorda gli artigiani che lavoravano l’argento.','Đây là phố Hàng Bạc. Tên phố gợi nhớ những người thợ từng chế tác bạc.'],['Guardiamo insieme le vetrine di oggi. Riconoscete qualche oggetto d’argento?','Hãy cùng nhìn các tủ kính hôm nay. Quý khách có nhận ra món đồ nào bằng bạc không?']],
    guest:'Qui tutti i negozi lavorano ancora l’argento?', choices:['Il nome ricorda quel mestiere. Guardiamo che cosa si vende oggi.','Certo, ogni negozio produce solo gioielli.'], right:0,
    why:'Nguồn lịch sử giải thích tên phố. Muốn nói một cửa hàng hiện làm gì, hãy dựa vào quan sát hoặc thông tin đã kiểm tra.',
    variation:'Trước mặt là một cửa hàng bán mặt hàng khác. Giữ câu chuyện về tên phố và thay câu hỏi cho đúng điều đang thấy.',
    cues:'phía Hàng Mắm · biển phố · nghề bạc · đình Kim Ngân số 42 · hẹn phía Hàng Đào',
    output:'Thuyết minh Hàng Bạc ít nhất 15 phút. Dẫn từ tên phố đến người thợ, một món đồ, các phố nghề khác và tình huống đi bộ cùng khách.',
    rubric:['Nối Hàng Bạc với nghề bạc','Phân biệt nghề xưa và quan sát hiện tại','Có tương tác và điểm hẹn rõ'],
    bridge:'Ora passiamo dalle insegne delle strade al nome di un lago.'
  },
  {
    id:'lake', group:'Thuyết minh tại điểm', title:'Hoàn Kiếm và đền Ngọc Sơn', minutes:40,
    goal:'Kể chuyện hồ và giới thiệu đền thành hai bài nói độc lập, ít nhất 15 phút mỗi nơi.', recall:'Ở Phố cổ, tên phố gợi nhớ nghề. Tên Hoàn Kiếm gợi câu chuyện nào?',
    phrases:[['Secondo la leggenda…','Theo truyền thuyết…'],['Restituì la spada','Đã trả lại thanh gươm'],['Il ponte conduce al tempio.','Cây cầu dẫn tới đền.']],
    model:[['Secondo la leggenda, il re Lê Lợi restituì la spada alla Tartaruga d’Oro. È da questo racconto che viene il nome del lago.','Theo truyền thuyết, vua Lê Lợi trả gươm cho Rùa Vàng. Tên hồ bắt nguồn từ câu chuyện này.'],['Davanti a noi vedete il ponte Thê Húc, che conduce al tempio Ngọc Sơn. Quale dettaglio del ponte vi colpisce?','Trước mặt quý khách là cầu Thê Húc dẫn tới đền Ngọc Sơn. Chi tiết nào của cây cầu khiến quý khách chú ý?']],
    guest:'Possiamo dire che la tartaruga ricevette davvero la spada?', choices:['Sì, il ponte lo dimostra.','È una leggenda legata al nome del lago. Il ponte che vediamo conduce al tempio.'], right:1,
    why:'“Secondo la leggenda” báo cho khách biết đây là chuyện kể. Cầu và đền là các chi tiết có thể chỉ trên thực địa.',
    variation:'Khách nhầm Tháp Rùa với đền Ngọc Sơn. Chỉ lại hướng của cầu Thê Húc và nói cầu dẫn đến đâu.',
    cues:'bờ đông · chuyện trả gươm · hai tháp · Nghi môn · Tháp Bút · Long Môn – Hổ Bảng · Đài Nghiên · cầu Thê Húc · Đắc Nguyệt · Trấn Ba · khu thờ',
    output:'Tự nói ít nhất 15 phút về hồ Hoàn Kiếm, rồi luyện riêng ít nhất 15 phút về đền Ngọc Sơn. Dùng cây cầu để chuyển từ truyền thuyết sang nơi thờ.',
    rubric:['Gọi rõ đây là truyền thuyết','Có nhân vật và hành động trả gươm','Phân biệt các nhân vật được thờ ở đền với nhân vật trong truyền thuyết'],
    bridge:'Prima di salutarci, confermiamo insieme il programma finale.'
  },
  {
    id:'closing', group:'Dẫn trọn tuyến', title:'Đổi phương án và kết thúc tour', minutes:10,
    goal:'Giải thích một thay đổi và chốt điểm hẹn cuối buổi.', recall:'Dùng lại cách xác nhận giờ ở bài 2 và cách nói cần kiểm tra ở bài Trấn Quốc.',
    phrases:[['Verifico se la visita è consentita.','Tôi kiểm tra xem có được phép tham quan hay không.'],['Vi propongo un’alternativa.','Tôi xin đề xuất một phương án khác.'],['Le bevande sono a vostro carico.','Đồ uống do quý khách tự trả.']],
    model:[['Prima di decidere se andare nella zona della ferrovia, verifico se la visita è consentita. Se non è possibile, vi propongo una passeggiata sul lago.','Trước khi quyết định đến khu đường tàu, tôi sẽ kiểm tra xem có được phép tham quan không. Nếu không được, tôi đề xuất đi dạo bên hồ.'],['Come previsto dal nostro programma, le bevande sono a vostro carico. Confermiamo il punto d’incontro prima del rientro. Grazie per questa giornata insieme!','Theo chương trình của chúng ta, quý khách tự trả tiền đồ uống. Mình cùng xác nhận điểm hẹn trước khi về nhé. Cảm ơn quý khách đã đồng hành hôm nay!']],
    guest:'Ci garantisce che potremo entrare?', choices:['Prima devo verificare. Se non è possibile, possiamo scegliere un’altra tappa.','Sì, possiamo entrare a qualsiasi ora.'], right:0,
    why:'Khả năng vào phụ thuộc điều kiện thực tế. Cho khách biết bước xác nhận và một phương án có thể thống nhất.',
    variation:'Khách muốn nghỉ uống nước. Làm rõ chi phí theo đề bài và thống nhất nơi gặp lại.',
    cues:'điều kiện · phương án khác · chi phí · điểm hẹn',
    output:'Trong 60–90 giây, đóng vai hướng dẫn viên khi một điểm không thể vào. Giải thích, cho khách lựa chọn, xác nhận nơi gặp lại và chào đoàn.',
    rubric:['Điều kiện tham quan được nói rõ','Phương án khác dễ hiểu','Kết buổi có xác nhận và lời cảm ơn'],
    bridge:'Prima di concludere, avete altre domande sulla visita?'
  },
  {
    id:'rehearsal', group:'Dẫn trọn tuyến', title:'Tự dẫn trọn tuyến và xử lý câu hỏi', minutes:160,
    goal:'Ghép mười bài thuyết minh tại điểm với lời đón, chuyển điểm và kết tour.', recall:'Tự kể tên các điểm theo thứ tự; chọn mỗi điểm một chi tiết có thể chỉ cho khách.',
    phrases:[['Come abbiamo visto…','Như chúng ta đã thấy…'],['Per rispondere alla sua domanda…','Để trả lời câu hỏi của anh/chị…'],['Riprendiamo il filo della visita.','Chúng ta quay lại mạch tham quan.']],
    model:[['Al Tempio della Letteratura abbiamo visto i nomi incisi nella pietra. Nel Quartiere Antico, invece, sono i nomi delle strade a ricordare i mestieri.','Ở Văn Miếu, chúng ta thấy tên người được khắc trên đá. Còn trong phố cổ, tên đường lại gợi nhớ đến các nghề.'],['Mi chiede se tutte le botteghe vendono argento? Il nome della via ricorda il mestiere. Guardiamo insieme le vetrine, poi riprendiamo il filo della visita.','Anh/chị hỏi có phải tất cả các cửa hàng đều bán bạc không ạ? Tên phố gợi nhớ nghề xưa. Ta cùng xem các tủ kính rồi quay lại phần tham quan nhé.']],
    guest:'Mi sono perso. E poi, perché il lago si chiama Hoàn Kiếm?', choices:['Prima Le racconto la leggenda, poi riprendiamo la visita.','Dove si trova? Fissiamo un punto d’incontro. Una volta insieme, Le racconto la leggenda.'], right:1,
    why:'Giải quyết việc lạc đoàn trước bằng mẫu bài 2. Khi đã xác nhận vị trí, dùng “Secondo la leggenda…” để trở lại phần hồ.',
    variation:'Nhờ một người ngắt lời ở hai thời điểm bất kỳ. Sau mỗi câu trả lời, tự nối lại phần thuyết minh.',
    cues:'chào và hẹn · Văn Miếu · Ba Đình · Trấn Quốc · phố cổ · hồ và đền · kết tour',
    output:'Diễn tập đủ 10 điểm, mỗi điểm ít nhất 15 phút bạn nói tiếng Ý, tổng ít nhất 150 phút thuyết minh. Có thể chia nhiều buổi. Thêm lời mở, chuyển điểm và lời kết; nhờ người nghe ngắt lời ở hai điểm khác nhau.',
    rubric:['Có lời mở, các điểm trên tuyến và lời kết','Có chi tiết quan sát, dữ kiện có nguồn và câu chuyển','Xử lý được hai câu hỏi rồi nối lại mạch kể'],
    bridge:'Grazie per aver visitato Hanoi con me. Quale tappa ricorderete di più?'
  }
];
if(typeof window!=='undefined')window.HanoiLessons=hanoiLessons;
if(typeof module!=='undefined')module.exports=hanoiLessons;
