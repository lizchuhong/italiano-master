// A continuous bilingual script. Each paragraph covers adjacent guide or transfer keys in walking order.
// [source keys, scene, Vietnamese, spoken Italian]. Timings, group and service details are examples.
(() => {
  'use strict';
  const node=typeof module!=='undefined';
  const {story,storySources,breakfast,breakfastHint,exchange,evening,serviceNotes}=node?require('./hanoi-transfer.js'):window.HanoiTransfer;
  const guides=node?require('./hanoi-guides.js'):window.HanoiGuides;
  const translations=node?require('./hanoi-narration.js'):window.HanoiNarration;
  const pickupPart=(key,title,cues)=>{
    const join=i=>cues.map(row=>row[i]).join(' ');
    return [key,title,join(2),join(1)];
  };
  const brief=[
    {id:'airport',title:'Đón khách từ sân bay về khách sạn',parts:[
      ['san-bay hanh-ly','Ở sảnh đến',
       'Xin chào! Chị là trưởng đoàn Aurora phải không ạ? Chào mừng cả đoàn đến Việt Nam! Tôi là Linh, hướng dẫn viên của quý vị tại Hà Nội. Chuyến bay thế nào ạ? Trước khi ra xe, mình kiểm tra một chút nhé. Đoàn mình có tám người, đã có mặt đông đủ và lấy hết hành lý chưa ạ? Ai cần tôi giúp mang va li không? Nếu muốn đi vệ sinh hoặc mua nước, quý vị cứ thong thả. Trước khi ra xe, mình gặp lại ngay đây, cạnh quầy thông tin nhé.',
       'Buongiorno! È Lei la responsabile del gruppo Aurora? Benvenuti in Vietnam! Mi chiamo Linh e sono la vostra guida ad Hanoi. Com’è andato il volo? Prima di raggiungere il pulmino, facciamo un controllo. Siete in otto, giusto? Ci siamo tutti? Avete ritirato tutti i bagagli? Qualcuno ha bisogno di una mano con le valigie? Se volete andare in bagno o comprare dell’acqua, fate pure con calma. Prima di andare al pulmino ci ritroviamo qui, accanto al banco informazioni.'],
      pickupPart('hanh-ly~doi-tien','Trước khi ra xe · Đổi tiền ở sân bay hay gần khách sạn?',exchange),
      ['len-xe','Khi mọi người đã lên xe',
       'Mọi người đã ngồi ổn cả rồi chứ ạ? Xin giới thiệu anh Minh, lái xe của đoàn. Từ sân bay Nội Bài, chúng ta sẽ đi thẳng về khách sạn The Oriental Jade. Tùy giao thông, dự kiến khoảng bốn mươi phút nữa sẽ đến nơi. Mời quý vị cài dây an toàn. Nhiệt độ trong xe ổn chứ ạ? Nếu cần gì, cứ nói với tôi nhé.',
       'Siete tutti comodi? Vi presento Minh, il nostro autista. Dall’aeroporto di Nội Bài andremo direttamente all’hotel The Oriental Jade. Il tragitto dovrebbe durare circa quaranta minuti, a seconda del traffico. Allacciate le cinture, per favore. La temperatura va bene? Se avete bisogno di qualcosa, ditemelo pure.'],
      pickupPart('len-xe~toi','Tối 29/12 · Massage 18h30 và giờ ăn tối',evening.hours),
      pickupPart('len-xe~chay','Hỏi món kiêng và số suất nếu có khách ăn chay',evening.diet),
      ['tren-duong','Hỏi khách trước khi kể · Nếu khách muốn nghỉ',
       'Đây có phải lần đầu quý vị đến Hà Nội không? Quý vị thích nghỉ một lát hay muốn nghe đôi điều về thành phố? Vâng, quý vị cứ nghỉ nhé. Khi gần đến khách sạn, tôi sẽ báo để mọi người chuẩn bị đồ đạc.',
       'È la prima volta che venite ad Hanoi? Preferite riposarvi un po’ o vi va di sentire qualcosa sulla città? Certo, vi lascio riposare. Vi avviso poco prima di arrivare in hotel, così avrete il tempo di preparare le vostre cose.'],
      ...story.map((row,i)=>[i?'ha-noi~'+i:'ha-noi',...row]),
      ...breakfast.map(route=>pickupPart(route.key,route.title,route.cues)),
      ['sap-den le-tan','Từ xe đến quầy lễ tân',
       'Chúng ta sắp đến khách sạn The Oriental Jade. Trước khi xuống, quý vị nhớ kiểm tra điện thoại, túi xách và giấy tờ, nhìn cả dưới ghế nhé. Xin chờ xe dừng hẳn, rồi kiểm tra thẻ va li và gặp tôi trước quầy lễ tân. Giờ nhận phòng từ 14h. Tôi sẽ hỏi xem có phòng sớm không. Nếu phải chờ, quý vị có thể gửi hành lý tại đây và tự do đi chơi hoặc ăn sáng.',
       'Tra poco arriveremo all’hotel The Oriental Jade. Prima di scendere, controllate di avere con voi telefoni, borse e documenti. Date un’occhiata anche sotto il sedile. Aspettate che il pulmino si fermi, poi controllate l’etichetta della valigia e raggiungetemi davanti alla reception. Il check-in è dalle due del pomeriggio. Chiedo se le camere sono già pronte. Se c’è da aspettare, potete lasciare qui i bagagli e uscire a fare due passi o a fare colazione.'],
      pickupPart('le-tan~sim',evening.gift[0][0],evening.gift),
      pickupPart('le-tan~duong','Chỉ đường đi bộ · Khách sạn, spa, nhà hàng và đường về',evening.directions),
      ['hen-gap','Hẹn sáng mai · Ví dụ khi đã xác nhận giờ',
       'Nếu phòng chưa sẵn sàng, quý vị có thể quay lại lúc 14h. Nếu muốn nghỉ gần đây, tôi có thể chỉ một quán cà phê. Sáng mai mình gặp nhau lúc tám giờ mười lăm ngay tại sảnh này, trước quầy lễ tân. Tám giờ rưỡi xe chạy. Nếu đến muộn, quý vị báo tôi nhé. Vậy mình gặp nhau lúc mấy giờ nhỉ? Đúng rồi, tám giờ mười lăm. Chúc quý vị nghỉ ngơi và hẹn gặp lại ngày mai!',
       'Se la camera non è ancora pronta, potete tornare alle due del pomeriggio. Se volete, vi indico un bar qui vicino. Domani ci ritroviamo alle otto e un quarto qui nella hall, davanti alla reception. Alle otto e mezza partiamo. Se siete in ritardo, avvisatemi, per favore. Allora, a che ora ci vediamo? Esatto, alle otto e un quarto. Buon riposo e a domani!'],
      ['welcome','Sáng hôm sau · Trước khi khởi hành',
       'Chào buổi sáng, quý vị ngủ ngon chứ ạ? Hôm nay chúng ta sẽ bắt đầu ở Văn Miếu, nơi kể câu chuyện học hành của người Việt. Sau đó chúng ta sẽ đến Ba Đình, thăm các ngôi chùa rồi đi bộ qua phố cổ đến hồ Hoàn Kiếm. Dọc đường, nếu quý vị có câu hỏi hoặc muốn tôi nói chậm hơn, cứ ngắt lời tôi nhé. Trước khi đi, mình cùng kiểm tra xem đã đủ cả đoàn chưa nào.',
       'Buongiorno a tutti, avete dormito bene? Oggi inizieremo dal Tempio della Letteratura, dove scopriremo la storia dell’istruzione in Vietnam. Poi andremo a Ba Đình, visiteremo alcune pagode e attraverseremo a piedi il Quartiere Antico fino al lago Hoàn Kiếm. Se avete domande o volete che parli più lentamente, interrompetemi pure. Prima di partire, vediamo se ci siamo tutti.']
    ]},
    {id:'temple',title:'Văn Miếu',parts:[
      ['1','Bia Hạ Mã',
       'Chào mừng quý vị đến Văn Miếu! Mời quý vị dừng lại bên tấm bia đá này. Ai tìm thấy tấm thứ hai rồi ạ? Trên bia có hai chữ đọc là Hạ Mã. “Hạ” nghĩa là xuống, “mã” nghĩa là ngựa. Ngày xưa, bất cứ ai cưỡi ngựa đến đây, dù là một vị quan lớn hay một người dân bình thường, đều phải xuống ngựa. Chỉ một cử chỉ nhỏ ấy đã thể hiện sự kính trọng đối với nơi này.',
       'Benvenuti al Văn Miếu, il Tempio della Letteratura! Fermiamoci accanto a questa stele di pietra. Chi ha già trovato la seconda? I due caratteri incisi si leggono «Hạ Mã». «Hạ» significa scendere e «mã» cavallo. Un tempo chiunque arrivasse qui a cavallo, che fosse un alto funzionario o una persona comune, doveva scendere. Bastava quel piccolo gesto per mostrare rispetto verso questo luogo.'],
      ['1b','Tứ trụ · Nghi môn ngoại',
       'Bây giờ mời quý vị nhìn lên bốn trụ gạch của Nghi môn ngoại. Trên hai trụ cao ở giữa là đôi nghê quay mặt vào nhau, còn hai trụ bên có chim phượng.',
       'Ora alzate lo sguardo verso i quattro pilastri di mattoni che segnano l’ingresso esterno. Sui due più alti, al centro, si fronteggiano due animali mitici chiamati nghê. Sui pilastri laterali vediamo le fenici.'],
      ['1c','Văn Miếu Môn · mặt ngoài',
       'Đi tiếp, ta gặp ba chữ Văn Miếu Môn trên cổng chính. Cổng có ba lối, phần giữa hai tầng tám mái, trên nóc có đôi rồng chầu mặt nguyệt. Hãy nhớ đôi rồng đá thời Lê ở phía ngoài.',
       'Più avanti leggiamo «Văn Miếu Môn» sulla porta principale. Ha tre passaggi. La parte centrale ha due piani, otto falde e due draghi rivolti verso la luna sul tetto. Osservate i draghi di pietra all’esterno, di epoca Lê.'],
      ['1d','Văn Miếu Môn · mặt trong',
       'Qua cổng rồi, mời quý vị quay lại nhìn đôi rồng phía trong, thuộc thời Nguyễn. Cổng hiện nay có từ đầu thế kỷ XX. Văn Miếu ra đời sớm hơn nhiều, năm 1070, khi vua Lý Thánh Tông lập đền thờ Khổng Tử và các bậc hiền triết.',
       'Una volta entrati, voltatevi. Quelli all’interno risalgono alla dinastia Nguyễn. La porta attuale è dei primi del Novecento. Il tempio è molto più antico. Nel 1070 il re Lý Thánh Tông lo fondò in onore di Confucio e dei saggi.'],
      ['2 2b 3 3b','Từ sân Nhập Đạo tới Khuê Văn Các',
       'Theo con đường gạch đỏ giữa hai hồ nhỏ của sân Nhập Đạo, ta đến cổng Đại Trung. Trên nóc, hai con cá chép hướng về chiếc bình ghép mảnh gốm. Hai cổng bên, Thành Đức và Đạt Tài, nhắc đến đức và tài. Sang sân Thành Đạt, hai cửa Bí Văn và Súc Văn lại gợi cách viết sáng rõ và hàm súc. Theo quý vị, viết rõ hay viết gọn khó hơn? Phía trước là Khuê Văn Các, do Nguyễn Văn Thành cho xây năm 1805. Bốn trụ gạch đỡ tầng gỗ với những cửa sổ tròn tỏa tia. Tên gác nhắc đến sao Khuê, ngôi sao gắn với văn chương.',
       'Seguiamo il sentiero di mattoni rossi fra i due specchi d’acqua del cortile Nhập Đạo. Sul tetto della porta Đại Trung due carpe sono rivolte verso un vaso decorato con frammenti di ceramica. Le porte laterali, Thành Đức e Đạt Tài, richiamano la virtù e il talento. Nel cortile Thành Đạt, i nomi Bí Văn e Súc Văn evocano invece la chiarezza e la concisione nello scrivere. Secondo voi, è più difficile essere chiari o essere brevi? Davanti a noi c’è il Khuê Văn Các, fatto costruire da Nguyễn Văn Thành nel 1805. Quattro pilastri di mattoni sorreggono il piano in legno dalle finestre circolari a raggiera. Il nome ricorda la stella Khuê, associata alla letteratura.'],
      ['4 4b','Giếng Thiên Quang và vườn bia',
       'Rời những ô cửa tròn, ta gặp một mặt nước vuông, mỗi cạnh dài ba mươi mét. Quý vị có thấy bầu trời phản chiếu trong giếng Thiên Quang không? Tên giếng gợi ánh sáng của trời. Hai bên là 82 bia đá trên lưng rùa, ghi tên và quê quán của 1.304 người đỗ trong 82 khoa thi từ năm 1442 đến năm 1779. Đợt dựng bia đầu tiên diễn ra năm 1484. Còn nhớ hai bia ở ngoài không ạ? Bia Hạ Mã nhắc người đến đây phải làm gì, còn những bia này giúp ta biết ai đã đỗ đạt.',
       'Dopo le finestre rotonde, ecco uno specchio d’acqua quadrato, di trenta metri per lato. Vedete il cielo riflesso nel pozzo Thiên Quang? Il nome evoca la luce del cielo. Ai due lati, 82 stele di pietra poggiano sul dorso di tartarughe. Riportano i nomi e i luoghi d’origine delle 1.304 persone che superarono gli esami in 82 sessioni tra il 1442 e il 1779. Le prime stele furono erette nel 1484. Ricordate le due all’ingresso? Le stele Hạ Mã indicavano come comportarsi. Queste ci dicono chi superò gli esami.'],
      ['5 5b 5c 5d 5e','Từ cổng Đại Thành đến lối sang Thái Học',
       'Hai cửa nhỏ cạnh cổng Đại Thành mang tên Kim Thanh và Ngọc Chấn, gợi tiếng chuông mở đầu và tiếng khánh ngọc khép lại một bản nhạc lễ. Qua cổng, sân Đại Bái mở rộng giữa hai dãy nhà. Phía trước là Bái Đường, nơi hành lễ. Một nếp nhà nối sang điện Đại Thành ở phía sau, nơi tượng Khổng Tử nhìn về hướng nam. Mời quý vị nói nhỏ và nhường lối cho người vào lễ. Ta sẽ theo lối gạch đang mở bên điện và gặp lại nhau trước cổng Thái Học.',
       'Le due porte accanto alla porta Đại Thành si chiamano Kim Thanh e Ngọc Chấn. I nomi evocano la campana che apre un brano di musica rituale e la pietra sonora di giada che lo conclude. Oltre la porta si apre il cortile Đại Bái, fra due file di edifici. Di fronte a noi c’è la sala delle cerimonie, il Bái Đường. Un passaggio coperto la collega al santuario Đại Thành, dove la statua di Confucio guarda verso sud. Parliamo a bassa voce e lasciamo passare chi viene a pregare. Seguiamo il vialetto aperto accanto al santuario e ritroviamoci davanti alla porta del Thái Học.']
    ]},
    {id:'academy',title:'Quốc Tử Giám và khu Thái Học',parts:[
      ['1 2 2b','Từ nơi thờ thầy đến trường học',
       'Qua cổng Thái Học, câu chuyện chuyển từ những người được tôn kính sang những người từng đến đây học tập. Quý vị còn nhớ năm 1070, khi Văn Miếu được lập chứ ạ? Năm năm sau diễn ra khoa thi Nho học đầu tiên. Năm 1076, vua Lý Nhân Tông lập Quốc Tử Giám. Từ sân nhìn vào, ta thấy một quần thể được xây lại trên nền cũ từ năm 1999 đến năm 2000. Ngôi nhà phía trước là Tiền đường, nơi tổ chức triển lãm và các hoạt động văn hóa.',
       'Varcata la porta del Thái Học, passiamo dai maestri che venivano onorati agli allievi che venivano qui a studiare. Ricordate il 1070, l’anno di fondazione del tempio? Cinque anni dopo si tenne il primo esame confuciano. Nel 1076 il re Lý Nhân Tông fondò il Quốc Tử Giám, l’Accademia imperiale. Dal cortile vediamo il complesso ricostruito sul sito dell’antica scuola tra il 1999 e il 2000. Il primo edificio, il Tiền đường, ospita mostre e attività culturali.'],
      ['3','Thầy Chu Văn An',
       'Ở tầng dưới Hậu đường, ta gặp tượng một người thầy. Trước khi phụ trách việc học ở Quốc Tử Giám, Chu Văn An đã mở trường Huỳnh Cung tại quê nhà. Hai học trò của ông sau này trở thành vua. Điều khiến tôi nhớ nhất về ông lại là một lần ông từ quan. Khi bản tấu nổi tiếng mang tên Thất trảm sớ không được chấp thuận, ông rời triều đình. Theo quý vị, một người thầy dạy học trò điều gì qua chính cách mình sống?',
       'Al piano terra dell’edificio posteriore, il Hậu đường, incontriamo la statua di un maestro. Prima di dirigere gli studi all’Accademia, Chu Văn An aveva aperto la scuola Huỳnh Cung nel suo villaggio. Due suoi allievi sarebbero diventati re. Di lui mi colpisce soprattutto la decisione di lasciare l’incarico. Quando la sua celebre petizione, nota come Thất trảm sớ, fu respinta, lasciò la corte. Secondo voi, che cosa può insegnare un maestro con il proprio esempio?'],
      ['4 4b','Ba vị vua và tấm bia dựng muộn',
       'Tầng trên thờ ba vị vua. Lý Thánh Tông lập đền, Lý Nhân Tông lập trường, còn Lê Thánh Tông cho dựng bia năm 1484. Có một chi tiết thú vị về khoảng cách giữa ngày thi và ngày dựng bia. Năm 1442 có 33 người đỗ. Người đứng đầu là Nguyễn Trực, quê ở Bối Khê. Ông mất năm 1474, tức là mười năm trước khi tấm bia ghi tên ông được dựng lên.',
       'Al piano superiore si rende omaggio a tre sovrani. Lý Thánh Tông fondò il tempio, Lý Nhân Tông l’Accademia e Lê Thánh Tông ordinò di erigere le stele nel 1484. Quanto tempo poteva passare fra l’esame e la posa della stele? Nel 1442 superarono la prova 33 candidati. Il primo in graduatoria fu Nguyễn Trực, originario di Bối Khê. Morì nel 1474, dieci anni prima che venisse eretta la stele con il suo nome.'],
      ['5 5b 5c','Trở lại sân trường',
       'Trở lại sân, ta có thể hình dung ngôi trường đã thay đổi ra sao. Năm 1802, vua Gia Long chuyển Quốc Tử Giám vào Huế. Ba năm sau, nơi đây trở thành trường của phủ Hoài Đức. Trên sơ đồ phía sau nhà Thái Học có Lầu Trống và Lầu Chuông. Quý vị thử tìm xem hai công trình ấy nằm ở đâu nhé. Ta sẽ theo biển chỉ dẫn đến lối ra đang mở và đợi đủ đoàn trước khi đi tiếp.',
       'Tornati nel cortile, proviamo a immaginare come sia cambiata la scuola. Nel 1802 il re Gia Long trasferì l’Accademia a Huế. Tre anni dopo qui fu aperta la scuola della prefettura di Hoài Đức. Sulla pianta, dietro l’edificio del Thái Học, cercate il padiglione del tamburo e quello della campana. Riuscite a individuarli? Seguiamo le indicazioni per l’uscita aperta e aspettiamo che ci siano tutti prima di proseguire.']
    ]},
    {id:'square',title:'Quảng trường Ba Đình',parts:[
      ['1','Nhìn từ đường Hùng Vương',
       'Từ đường Hùng Vương, nhìn qua cột cờ là tên Chủ tịch Hồ Chí Minh trên mặt Lăng. Bác lãnh đạo cuộc đấu tranh giành độc lập và là Chủ tịch đầu tiên của nước Việt Nam Dân chủ Cộng hòa. Người Việt thường gọi thân thương là Bác Hồ. Ở khu vực này từng có cửa phía tây thành Thăng Long. Đầu thế kỷ XX, người Pháp mở một vòng xuyến gọi là Rond-Point Puginier. Vậy tên Ba Đình từ đâu đến? Năm 1945, Thị trưởng Trần Văn Lai chọn cái tên ấy để gợi nhớ căn cứ của nghĩa quân Đinh Công Tráng ở Nga Sơn, Thanh Hóa, trong cuộc kháng chiến chống Pháp cuối thế kỷ XIX.',
       'Da via Hùng Vương, oltre l’asta della bandiera, si legge il nome di Hồ Chí Minh. Guidò la lotta per l’indipendenza e fu il primo presidente della Repubblica Democratica del Vietnam. Molti di noi lo chiamano Bác Hồ, zio Hồ. In questa zona si trovava la porta occidentale della cittadella di Thăng Long. All’inizio del Novecento i francesi crearono una rotonda chiamata Rond-Point Puginier. Da dove viene allora il nome Ba Đình? Nel 1945 il sindaco Trần Văn Lai lo scelse per ricordare la base degli insorti guidati da Đinh Công Tráng a Nga Sơn, nella provincia di Thanh Hóa, durante la resistenza contro i francesi alla fine dell’Ottocento.'],
      ['2 3','Từ một căn nhà phố cổ đến lễ đài',
       'Để hình dung chuyện đã xảy ra trên quảng trường này, trước hết hãy nghĩ đến một căn nhà trong phố cổ. Cuối tháng Tám năm 1945, tại số 48 Hàng Ngang, nhà của gia đình Trịnh Văn Bô, Chủ tịch Hồ Chí Minh soạn Tuyên ngôn Độc lập. Bây giờ, mời quý vị nhìn lại khoảng sân trước mặt và hình dung một lễ đài phủ vải đỏ khi chưa có Lăng. Chính tại Ba Đình, ngày 2 tháng 9 năm 1945, Người đọc bản Tuyên ngôn, khai sinh nước Việt Nam Dân chủ Cộng hòa. Sau đó Chính phủ lâm thời tuyên thệ.',
       'Per capire che cosa accadde in questa piazza, immaginiamo prima una casa del Quartiere Antico. Alla fine di agosto del 1945, al numero 48 di via Hàng Ngang, nella casa della famiglia di Trịnh Văn Bô, Hồ Chí Minh scrisse la Dichiarazione d’indipendenza. Ora guardate di nuovo lo spazio davanti a noi. Immaginate un palco rivestito di stoffa rossa, quando il mausoleo ancora non c’era. Proprio qui, a Ba Đình, il 2 settembre 1945 Hồ Chí Minh lesse la Dichiarazione, proclamando la nascita della Repubblica Democratica del Vietnam. Seguì il giuramento del governo provvisorio.'],
      ['4 5','Ấn, kiếm và ba ngày 2 tháng 9',
       'Sau lễ tuyên thệ, Võ Nguyên Giáp trình bày về tình hình đất nước. Trần Huy Liệu kể lại việc đại diện triều Nguyễn đã trao ấn và kiếm cho đại diện chính quyền mới. Tại quảng trường, công chúng được xem hai hiện vật ấy. Giờ hãy nhìn dọc theo những ô cỏ về phía Lăng. Ngày 2 tháng 9 còn trở lại hai lần trong câu chuyện ở đây. Chủ tịch Hồ Chí Minh mất vào ngày ấy năm 1969. Đúng bốn năm sau, công trình trước mặt chúng ta được khởi công.',
       'Dopo il giuramento, Võ Nguyên Giáp parlò della situazione del paese. Trần Huy Liệu raccontò come i rappresentanti della dinastia Nguyễn avessero consegnato il sigillo e la spada ai rappresentanti del nuovo governo. Qui in piazza i due oggetti furono mostrati al pubblico. Ora seguite con lo sguardo i riquadri d’erba fino al mausoleo. La data del 2 settembre ritorna altre due volte in questa storia. Quel giorno, nel 1969, morì Hồ Chí Minh. Esattamente quattro anni dopo iniziarono i lavori dell’edificio che abbiamo davanti.']
    ]},
    {id:'mausoleum',title:'Lăng Chủ tịch Hồ Chí Minh',parts:[
      ['1 2','Vì sao người Việt đến viếng Bác?',
       'Đây là nơi an nghỉ của Chủ tịch Hồ Chí Minh, người từng tuyên bố độc lập ngay trên quảng trường này. Bác mong được hỏa táng. Sau khi Bác mất, Bộ Chính trị quyết định gìn giữ thi hài để đồng bào, nhất là ở miền Nam, có thể đến viếng. Mời quý vị nhìn từ bệ ba cấp lên hàng cột, rồi tới phần mái. Công trình cao 21,6 mét, mặt trước rộng 31 mét. Trước khi có hình dáng như hôm nay, hơn hai trăm phương án đã được gửi tới ban tổ chức vào năm 1970. Trong số ấy, 24 phương án được đưa đi trưng bày để lấy ý kiến. Quý vị thử đoán xem ban tổ chức nhận được bao nhiêu phản hồi? Hơn 34 nghìn ý kiến.',
       'Qui riposa Hồ Chí Minh, il presidente che proclamò l’indipendenza in questa piazza. Aveva chiesto la cremazione. Dopo la sua morte, la direzione del Partito decise di conservarne la salma perché tutti, soprattutto gli abitanti del Sud, potessero venire a rendergli omaggio. Seguite con lo sguardo il basamento a tre livelli, poi le colonne e infine il tetto. L’edificio è alto 21,6 metri e la facciata è larga 31 metri. Prima che il mausoleo assumesse la forma che vedete, nel 1970 furono presentati più di duecento progetti. Di questi, 24 furono esposti per raccogliere i pareri dei cittadini. Secondo voi, quante risposte arrivarono? Più di 34 mila.'],
      ['3 4','Thời gian xây dựng và vật liệu',
       'Các kiến trúc sư Việt Nam và chuyên gia Liên Xô cùng nghiên cứu thiết kế. Lăng được khởi công ngày 2 tháng 9 năm 1973 và khánh thành ngày 29 tháng 8 năm 1975. Nhìn lên dòng chữ “Chủ tịch Hồ Chí Minh”, quý vị có thể thấy một phần đóng góp của các địa phương. Chữ trên mặt trước được làm bằng đá ngọc Cao Bằng. Bên trong, hai lá cờ ở phòng đặt thi hài được ghép từ hàng nghìn mảnh đá đỏ Thanh Hóa. Gỗ quý từ miền Nam được dùng làm cửa.',
       'Architetti vietnamiti e specialisti sovietici lavorarono insieme al progetto. I lavori iniziarono il 2 settembre 1973 e il mausoleo fu inaugurato il 29 agosto 1975. Guardate la scritta «Chủ tịch Hồ Chí Minh». Già qui possiamo riconoscere il contributo di diverse regioni. Le lettere sulla facciata sono in pietra pregiata di Cao Bằng. All’interno, nella sala che custodisce la salma, le due bandiere sono composte da migliaia di frammenti di pietra rossa di Thanh Hóa. Per le porte si usò legno pregiato proveniente dal sud.'],
      ['5','Bên hàng tre',
       'Hai bên Lăng là những hàng tre. Cả cây xanh lẫn vật liệu xây dựng đều có sự đóng góp của người dân nhiều nơi. Chúng ta sẽ nghe hướng dẫn tại chỗ và thống nhất điểm tập trung trước khi xếp hàng. Nếu được vào viếng, xin quý vị giữ im lặng và không chụp ảnh bên trong. Nếu hôm nay chỉ tham quan bên ngoài, ta sẽ từ đây đi tìm hiểu một góc khác trong cuộc đời của Chủ tịch Hồ Chí Minh, nơi Người từng ở và làm việc.',
       'Ai lati del mausoleo vediamo filari di bambù. Persone di tante regioni hanno donato sia piante sia materiali da costruzione. Prima di metterci in fila, ascoltiamo le indicazioni del personale e concordiamo un punto d’incontro. Se possiamo entrare, vi prego di rimanere in silenzio e di non scattare fotografie all’interno. Se oggi la visita si limita all’esterno, proseguiremo da qui per scoprire un altro aspetto della vita di Hồ Chí Minh, il luogo in cui abitava e lavorava.']
    ]},
    {id:'stilt-house',title:'Nhà sàn Bác Hồ',parts:[
      ['1 1b','Từ Nhà 54 đến bên ao cá',
       'Trong khu Phủ Chủ tịch có hai ngôi nhà giúp ta hình dung cuộc sống của Chủ tịch Hồ Chí Minh qua hai giai đoạn. Từ cuối năm 1954 đến giữa tháng 5 năm 1958, Người ở Nhà 54. Bây giờ, từ bên ao cá, mời quý vị nhìn ngôi nhà gỗ mái ngói hướng ra mặt nước. Đây là nơi Người sống và làm việc từ năm 1958 đến năm 1969. Theo gợi ý của Người, kiến trúc sư Nguyễn Văn Ninh đã thiết kế căn nhà gợi nhớ những nếp nhà sàn ở Việt Bắc.',
       'Nel complesso del Palazzo presidenziale ci sono due case che raccontano due periodi della vita di Hồ Chí Minh. Dalla fine del 1954 alla metà di maggio del 1958 abitò nella Casa 54. Ora, dalla riva dello stagno, guardate la casa di legno con il tetto di tegole rivolta verso l’acqua. Qui visse e lavorò dal 1958 al 1969. Seguendo i suoi suggerimenti, l’architetto Nguyễn Văn Ninh progettò una casa che ricordava le abitazioni su palafitte della regione del Việt Bắc.'],
      ['2 3','Người dựng nhà và khoảng trống dưới sàn',
       'Ngày 17 tháng 5 năm 1958, Chủ tịch Hồ Chí Minh tổ chức một buổi gặp nhỏ để cảm ơn kiến trúc sư và những người dựng nhà. Ông Mai Xuân Khiêm nhớ rằng hôm ấy mình được chia bánh kẹo, ăn không hết nên bỏ túi mang về. Bây giờ mời quý vị nhìn xuống dưới sàn. Không gian này để thoáng, có mành tre che nắng. Chiếc bàn, những chiếc ghế và điện thoại gợi cho ta hình dung những buổi làm việc và tiếp khách vào ngày nóng.',
       'Il 17 maggio 1958 Hồ Chí Minh organizzò un piccolo ricevimento per ringraziare l’architetto e chi aveva costruito la casa. Mai Xuân Khiêm ricordava che quel giorno gli offrirono tanti dolci che ne mise alcuni in tasca per portarli a casa. Ora guardate lo spazio sotto il pavimento rialzato. È aperto, con tende di bambù per ripararsi dal sole. Il tavolo, le sedie e il telefono ci aiutano a immaginare come si lavorava e si ricevevano gli ospiti nelle giornate calde.'],
      ['4 5','Hai căn phòng và khu vườn',
       'Theo hướng cầu thang, hãy nhìn lên tầng trên từ lối tham quan. Có hai phòng, mỗi phòng chỉ khoảng mười mét vuông. Theo quý vị, món đồ nào vừa đựng sách vừa chia đôi không gian? Đó là chiếc giá sách. Bây giờ hãy lùi tầm mắt ra xa để thấy cả ngôi nhà, khu vườn và mặt ao. Bộ tem phát hành ngày 17 tháng 5 năm 2023 cũng chọn hai góc nhìn ấy, một góc trong phòng làm việc và một góc bao quát cả khu vườn.',
       'Dal percorso di visita seguite con lo sguardo la scala fino al piano superiore. Ci sono due stanze di appena dieci metri quadrati ciascuna. Quale mobile poteva contenere i libri e allo stesso tempo separare i due ambienti? La libreria. Ora allarghiamo lo sguardo alla casa, al giardino e allo stagno. Anche l’emissione filatelica del 17 maggio 2023 ha scelto queste due prospettive, una dall’interno dello studio e l’altra con una vista d’insieme del giardino.']
    ]},
    {id:'one-pillar',title:'Chùa Một Cột',parts:[
      ['1 1b 2','Một bông sen trên hồ Linh Chiểu',
       'Chúng ta đang ở sân chùa Diên Hựu. Tên của cả quần thể gợi lời chúc phúc lành dài lâu. Mời quý vị đến bên hồ Linh Chiểu, nơi ta nhìn thấy cả chân cột lẫn mái cong. Công trình quen gọi là chùa Một Cột chính là Liên Hoa Đài, nghĩa là đài sen. Chùa được khởi dựng năm 1049 dưới thời Lý Thái Tông. Theo truyền thuyết, nhà vua mơ thấy Quan Âm dẫn mình đến một đài sen. Khi tỉnh dậy, vua được khuyên dựng chùa.',
       'Siamo nel cortile della pagoda Diên Hựu. Il nome dell’intero complesso esprime un augurio di felicità duratura. Avviciniamoci allo stagno Linh Chiểu, da dove si vedono sia la base della colonna sia il tetto ricurvo. Quella che chiamiamo Pagoda a una colonna è il Liên Hoa Đài, il padiglione del loto. La fondazione risale al 1049, durante il regno di Lý Thái Tông. Secondo la leggenda, il re sognò che Quan Âm lo conduceva a un padiglione a forma di loto. Al risveglio gli fu consigliato di costruire una pagoda.'],
      ['3 4','Từ chân cột đến câu chuyện quả chuông',
       'Từ mặt nước, hãy nhìn dọc theo chiếc cột đá ghép từ hai phần. Phía trên, bộ khung gỗ đỡ một gian thờ vuông, mỗi cạnh khoảng ba mét. Quý vị có thấy chiếc cột giống cuống sen, còn mái cong như những cánh hoa không? Sử liệu còn kể về một quả chuông lớn được đúc năm 1080 theo lệnh vua Lý Nhân Tông. Chuông quá lớn, khó treo, nên được đặt ở một thửa ruộng thấp có nhiều rùa. Vì thế mới có tên Quy Điền, ruộng rùa.',
       'Dalla superficie dell’acqua seguite la colonna di pietra formata da due elementi. In alto, una struttura di legno sostiene una sala di culto quadrata di circa tre metri per lato. La colonna vi ricorda lo stelo del loto e il tetto ricurvo i petali del fiore? Le cronache raccontano anche di una grande campana fusa nel 1080 per ordine del re Lý Nhân Tông. Era così grande che fu difficile appenderla e venne lasciata in un campo basso popolato di tartarughe. Da qui il nome Quy Điền, il campo delle tartarughe.'],
      ['5','Nhìn lại trước khi rời chùa',
       'Trước khi đi, mời quý vị nhìn lại toàn bộ đài sen. Hình ảnh mà ta thấy hôm nay đã trải qua một lần dựng lại rất quan trọng. Công trình bị phá năm 1954 và được dựng lại năm 1955 dưới sự phụ trách của kiến trúc sư Nguyễn Bá Lăng. Xin nhớ hình bông sen này nhé. Ở chùa Trấn Quốc, ta sẽ gặp lại nó ở một vị trí khác hẳn.',
       'Prima di andare, guardiamo ancora una volta il padiglione del loto nel suo insieme. La forma che vediamo oggi è frutto di una ricostruzione importante. Il padiglione fu distrutto nel 1954 e ricostruito nel 1955 sotto la direzione dell’architetto Nguyễn Bá Lăng. Tenete a mente l’immagine di questo fiore. Alla pagoda Trấn Quốc ritroveremo il loto in una posizione del tutto diversa.']
    ]},
    {id:'tran-quoc',title:'Chùa Trấn Quốc',parts:[
      ['1 2','Từ Hồ Tây đến cổng chùa',
       'Từ đường Thanh Niên, quý vị nhìn ra Hồ Tây sẽ thấy bóng tháp trên đảo. Ngôi chùa có nguồn gốc từ thế kỷ VI, thời Lý Nam Đế. Tên đầu tiên là Khai Quốc, nghĩa là mở nước, sau đổi thành An Quốc rồi Trấn Quốc, nghĩa là giữ nước. Đến tam quan, hãy nhớ rằng thuở đầu chùa nằm ở Yên Hoa, bên sông Hồng. Do bờ sông bị xói lở, năm 1615 chùa được chuyển đến hòn đảo này. Tên đảo Kim Ngư có nghĩa là cá vàng.',
       'Da via Thanh Niên guardate verso il Lago dell’Ovest. Sull’isola si distingue il profilo della torre. Le origini della pagoda risalgono al VI secolo, all’epoca di Lý Nam Đế. Il primo nome era Khai Quốc, «fondare il paese». Poi si chiamò An Quốc e infine Trấn Quốc, «proteggere il paese». Ora che siamo alla porta a tre passaggi, immaginate la pagoda nel suo sito originario, a Yên Hoa, sulla riva del Fiume Rosso. A causa dell’erosione della sponda, nel 1615 fu trasferita su quest’isola. Il nome Kim Ngư significa «pesce d’oro».'],
      ['4a 4','Đâu là bông sen thứ hai?',
       'Từ lối tham quan, quý vị thử so sánh chiều cao và màu sắc của các tháp trong vườn. Nhiều tháp có từ thế kỷ XVIII. Riêng bảo tháp mười một tầng được xây năm 1998, cao khoảng mười lăm mét và có 66 tượng Phật A Di Đà. Bây giờ hãy nhìn lên đỉnh tháp. Quý vị có nhận ra đài sen bằng đá không? Ở chùa Một Cột, cả công trình gợi hình một bông sen. Ở đây, bông sen nằm tận trên đỉnh.',
       'Dal percorso di visita provate a confrontare le altezze e i colori delle torri del giardino. Molte risalgono al Settecento. La torre a undici piani, invece, fu costruita nel 1998. È alta circa quindici metri e ospita 66 statue del Buddha Amitābha. Ora guardate la cima. Riconoscete il fiore di loto in pietra? Alla Pagoda a una colonna era l’intera costruzione a ricordare un loto. Qui il fiore si trova proprio in cima alla torre.'],
      ['3 5 5b','Qua sân chùa đến cây bồ đề',
       'Từ sân, ta nhìn lần lượt Tiền đường, nhà thiêu hương và thượng điện. Ba nếp nhà nối với nhau tạo thành mặt bằng chữ Công. Mời quý vị hạ giọng khi đi qua khu hành lễ. Cây bồ đề trong chùa là món quà Tổng thống Ấn Độ Rajendra Prasad tặng Chủ tịch Hồ Chí Minh năm 1959. Cây có nguồn gốc từ Bồ Đề Đạo Tràng, nơi theo truyền thống Phật giáo, Đức Phật đạt giác ngộ. Ta sẽ theo biển chỉ dẫn trở ra và gặp nhau ở khoảng trống ngoài tam quan.',
       'Dal cortile vediamo in successione la sala anteriore, la sala dell’incenso e il santuario principale. In pianta i tre edifici collegati disegnano il carattere cinese che in vietnamita si legge «Công». Abbassiamo la voce passando accanto a chi prega. L’albero della Bodhi fu donato a Hồ Chí Minh nel 1959 dal presidente indiano Rajendra Prasad. Proviene da Bodh Gaya, dove secondo la tradizione buddhista il Buddha raggiunse l’illuminazione. Seguiamo le indicazioni per l’uscita e ritroviamoci nello spazio libero fuori dalla porta.']
    ]},
    {id:'hang-bac',title:'Phố cổ và phố Hàng Bạc',parts:[
      ['1 2','Đọc biển phố từ phía Hàng Mắm',
       'Quý vị có biết con phố nào ở Hà Nội mang tên một kim loại không? Từ phía Hàng Mắm, ta đã có thể đọc được biển Hàng Bạc. Tên phố là một cách để đọc lịch sử Hà Nội. Hàng Đồng gợi đồ đồng, Lò Rèn gợi nghề rèn. Còn ở Hàng Bạc, hãy tưởng tượng ba người cùng làm việc với bạc. Một người đúc bạc, người thứ hai làm đồ trang sức và người thứ ba đổi tiền. Tên tiếng Pháp của con phố thời thuộc địa cũng gợi nghề đổi bạc.',
       'Conoscete una via di Hanoi che porta il nome di un metallo? Arrivando da Hàng Mắm possiamo leggere la targa di Hàng Bạc. I nomi delle strade ci raccontano la storia di Hanoi. Hàng Đồng ricorda gli oggetti di rame e Lò Rèn il lavoro dei fabbri. Qui a Hàng Bạc immaginate tre persone che lavorano con l’argento. Una lo fonde, la seconda crea gioielli e la terza cambia denaro. Anche il nome francese della strada in epoca coloniale richiamava il mestiere dei cambiavalute.'],
      ['3 4','Từ làng nghề tới đình Kim Ngân',
       'Những người thợ ấy đến từ đâu? Theo lời kể địa phương, Lưu Xuân Tín đã đưa thợ làng Châu Khê về kinh thành để đúc bạc. Thợ Đồng Xâm và Định Công cũng góp phần tạo nên phố nghề này. Bây giờ mời quý vị tìm số 42. Biển đình Kim Ngân cho ta biết đã đến nơi cộng đồng thợ kim hoàn tưởng nhớ tổ nghề. Hãy hình dung sự khéo léo cần có để kéo bạc thành sợi, chạm từng nét hoa văn rồi đánh bóng món đồ.',
       'Da dove venivano quegli artigiani? Secondo la tradizione locale, Lưu Xuân Tín portò nella capitale alcuni artigiani del villaggio di Châu Khê per fondere l’argento. Anche gli artigiani di Đồng Xâm e Định Công contribuirono alla vita della strada. Ora cercate il numero 42. L’insegna della casa comunale Kim Ngân ci indica il luogo in cui gli orafi rendono omaggio ai fondatori del loro mestiere. Immaginate la precisione necessaria per ridurre l’argento in fili, cesellare i motivi decorativi e infine lucidare l’oggetto.'],
      ['5','Về phía Hàng Ngang và Hàng Đào',
       'Trên đường đi, quý vị thử chọn một món đồ trong tủ kính. Nếu gặp người thợ, quý vị có thể hỏi xem những công đoạn nào vẫn được làm bằng tay. Nghệ nhân Nguyễn Chí Thành từng kể về việc gia đình ông giữ nghề thủ công khi máy móc đã phổ biến. Món đồ bày ở đây có thể được làm ở một nơi khác. Ta hãy hỏi chủ cửa hàng và xin phép trước khi chụp ảnh. Trước chỗ giao phố, mình cùng chọn một biển hiệu dễ nhận để hẹn nhau nhé.',
       'Mentre camminiamo, scegliete un oggetto in vetrina. Se incontrate l’artigiano, potete chiedergli quali fasi della lavorazione si fanno ancora a mano. L’artigiano Nguyễn Chí Thành ha raccontato come la sua famiglia abbia conservato il lavoro manuale anche con la diffusione delle macchine. Un oggetto esposto qui può essere stato realizzato altrove. Chiediamolo al negoziante e chiediamo il permesso prima di fotografare. Prima dell’incrocio scegliamo insieme un’insegna ben visibile come punto d’incontro.']
    ]},
    {id:'hoan-kiem',title:'Hồ Hoàn Kiếm',parts:[
      ['1 2','Đi từ phía nam dọc bờ đông',
       'Mời quý vị nhìn màu nước dưới tán cây rồi so với chỗ phản chiếu bầu trời. Một tên xưa của hồ là Lục Thủy, gợi màu nước xanh. Người Hà Nội thường gọi là Hồ Gươm. Còn Hoàn Kiếm nghĩa là trả lại gươm. Ai đã trả gươm cho ai? Lê Lợi là một nhân vật lịch sử, sau khi lên ngôi được biết đến với tên Lê Thái Tổ. Theo truyền thuyết, sau chiến thắng quân Minh, trong một lần đi thuyền trên hồ, nhà vua đã trả gươm cho Rùa Vàng.',
       'Guardate il colore dell’acqua sotto gli alberi e confrontatelo con quello del tratto in cui si riflette il cielo. Un antico nome del lago, Lục Thủy, evoca l’acqua verde. Gli abitanti di Hanoi lo chiamano spesso Hồ Gươm. Hoàn Kiếm significa «restituire la spada». Chi la restituì e a chi? Lê Lợi è un personaggio storico, conosciuto dopo la sua ascesa al trono come Lê Thái Tổ. Secondo la leggenda, dopo la vittoria sui Ming, mentre era in barca sul lago, il sovrano restituì la spada alla Tartaruga d’Oro.'],
      ['3 4','Hai ngọn tháp ở hai vị trí',
       'Nhìn qua mặt nước, quý vị có thấy ngọn tháp trên gò nhỏ giữa hồ không? Đó là Tháp Rùa, còn gọi là tháp Quy Sơn. Dọc đường dạo bên bờ đông còn có Tháp Hòa Phong, dấu tích của chùa Báo Ân. Một tháp nằm giữa hồ, một tháp nằm ngay trên bờ. Ảnh cũ cho thấy vùng ven hồ đã thay đổi nhiều. Từ năm 1884, chính quyền Pháp đưa hồ vào trung tâm quy hoạch và yêu cầu dành một dải đất rộng ít nhất hai mươi mét dọc bờ hồ.',
       'Guardate oltre la superficie dell’acqua. Vedete la torre su un piccolo isolotto in mezzo al lago? È la Torre della Tartaruga, chiamata anche Quy Sơn. Lungo la passeggiata sulla riva orientale c’è un’altra torre, Hòa Phong, ciò che resta della pagoda Báo Ân. Una si trova in mezzo al lago e l’altra proprio sulla riva. Le vecchie fotografie mostrano quanto sia cambiata questa zona. A partire dal 1884 l’amministrazione francese mise il lago al centro del piano urbanistico e richiese una fascia libera larga almeno venti metri lungo la riva.'],
      ['5 5b','Đường dạo và cây cầu đỏ',
       'Ngày 1 tháng 9 năm 2016, không gian đi bộ quanh hồ và vùng lân cận bắt đầu hoạt động với mười sáu tuyến phố. Tùy hôm, quý vị có thể bắt gặp trò chơi dân gian hoặc một buổi biểu diễn ngoài trời. Giờ hãy nhìn theo cây cầu đỏ trước mặt. Cầu Thê Húc dẫn đến đảo Ngọc, nơi có đền Ngọc Sơn. Quý vị còn thấy gò có Tháp Rùa không? Đó là hai vị trí khác nhau. Ta sẽ đợi đủ đoàn ở phía bờ này trước khi vào đền.',
       'Il primo settembre 2016 fu inaugurata l’area pedonale che comprendeva sedici strade intorno al lago e nelle vicinanze. A seconda del giorno, potreste vedere giochi tradizionali o uno spettacolo di strada. Ora seguite con lo sguardo il ponte rosso davanti a noi. Il ponte Thê Húc porta all’Isola di Giada, dove sorge il tempio Ngọc Sơn. Vedete ancora l’isolotto della Torre della Tartaruga? Sono due luoghi distinti. Aspettiamo il resto del gruppo su questa riva prima di entrare nel tempio.']
    ]},
    {id:'ngoc-son',title:'Đền Ngọc Sơn',parts:[
      ['1 1b','Nghi môn và ngọn bút viết lên trời',
       'Ngay bên lối vào, mời quý vị tìm hai chữ lớn, mỗi bên một chữ. Phúc gợi hạnh phúc, Lộc gợi sự sung túc. Tôi xin mượn hai chữ ấy để chúc quý vị những điều tốt lành. Tiếp theo, hãy nhìn từ chân núi Độc Tôn lên Tháp Bút bằng đá, cao năm tầng. Trên đỉnh là hình ngọn bút. Ba chữ “Tả Thanh Thiên” có nghĩa là viết lên trời xanh. Công trình gắn với đợt tu bổ năm 1865 của danh sĩ Nguyễn Văn Siêu.',
       'Ai lati dell’ingresso cercate due grandi caratteri. Phúc evoca la felicità e Lộc la prosperità. Prendo in prestito queste due parole per farvi i miei auguri. Ora alzate lo sguardo dalla base della collina Độc Tôn verso la Torre del Pennello, una costruzione in pietra di cinque piani. In cima si distingue la punta di un pennello. I tre caratteri «Tả Thanh Thiên» significano «scrivere sul cielo azzurro». La torre è legata ai lavori di restauro del 1865 promossi dal letterato Nguyễn Văn Siêu.'],
      ['2 2b','Con rồng, con hổ và nghiên mực',
       'Đi tiếp, quý vị thử tìm hình rồng ở Long Môn và hình hổ ở Hổ Bảng. Cả hai đều gợi ước mong thi đỗ và được ghi tên trên bảng. Đã có bút rồi, ta còn cần gì để viết? Phía trước là Đài Nghiên. Nghiên là dụng cụ dùng để mài mực. Quý vị hãy nhìn kỹ khối đá hình quả đào và tìm ba con cóc đá đỡ bên dưới. Chỉ trong một quãng đường ngắn, ta đã gặp cả một câu chuyện về việc học và thi.',
       'Proseguendo, cercate il drago a Long Môn e la tigre a Hổ Bảng. Entrambi evocano il desiderio di superare gli esami e vedere il proprio nome nell’elenco dei promossi. Abbiamo già il pennello. Che altro ci serve per scrivere? Davanti a noi c’è il Đài Nghiên. Il nghiên è la pietra su cui si strofina il bastoncino d’inchiostro. Guardate il blocco di pietra a forma di pesca e cercate i tre rospi di pietra che lo sorreggono. In pochi passi abbiamo ritrovato il tema dello studio e degli esami.'],
      ['3 3b 4','Qua cầu Thê Húc đến sân đền',
       'Từ bờ, quý vị có thể ngắm trọn đường cong của cây cầu gỗ màu đỏ. Cầu Thê Húc có mười lăm nhịp, được dựng năm 1865 và đã qua nhiều lần sửa chữa. Tên cầu gợi ánh nắng ban mai. Mời quý vị đi thành hàng và qua hết cầu rồi mới dừng. Trên đảo, ta gặp cổng Đắc Nguyệt, cái tên gợi hình ảnh đón trăng. Vậy là ta vừa đi từ nắng sớm đến ánh trăng! Từ sân đền nhìn ra hồ, quý vị sẽ thấy đình Trấn Ba. Tên đình gợi ý chắn sóng.',
       'Dalla riva possiamo ammirare tutta la curva del ponte di legno rosso. Il ponte Thê Húc ha quindici campate. Fu costruito nel 1865 e restaurato più volte. Il nome evoca la luce del primo mattino. Attraversiamolo in fila e fermiamoci solo quando saremo dall’altra parte. Sull’isola troviamo la porta Đắc Nguyệt, il cui nome suggerisce l’immagine di accogliere la luna. Siamo passati dalla luce dell’alba a quella della luna! Dal cortile, guardando verso il lago, vediamo il padiglione Trấn Ba. Il nome evoca l’idea di fermare le onde.'],
      ['4b 5 5b','Nơi thờ và câu chuyện khép lại bên hồ',
       'Mời quý vị nói nhỏ khi vào khu thờ. Văn Xương Đế Quân gắn với văn chương và khoa cử. Hưng Đạo Đại Vương Trần Quốc Tuấn gắn với chiến thắng Bạch Đằng năm 1288. Còn vị vua trong chuyện trả gươm là Lê Lợi. Nếu phòng trưng bày mở cửa, ta có thể xem tiêu bản rùa từng sống trong hồ. Rùa Vàng nhận gươm thuộc về truyền thuyết. Trước khi ra, quý vị còn nhớ những tấm bia ghi danh ở Văn Miếu không? Đến cuối hành trình, cây bút và nghiên mực lại đưa ta trở về với câu chuyện học hành.',
       'Abbassiamo la voce nella zona di culto. Văn Xương Đế Quân è associato alla letteratura e agli esami. Il principe Trần Quốc Tuấn, noto come Hưng Đạo Đại Vương, è legato alla vittoria di Bạch Đằng del 1288. Il sovrano della leggenda della spada era invece Lê Lợi. Se la sala è aperta, possiamo vedere gli esemplari conservati delle tartarughe che vivevano nel lago. La Tartaruga d’Oro che ricevette la spada appartiene alla leggenda. Prima di uscire, ricordate le stele con i nomi degli studiosi al Văn Miếu? Alla fine del percorso il pennello e la pietra da inchiostro ci riportano al tema dello studio.']
    ]},
    {id:'closing',title:'Xử lý thay đổi và chào đoàn',parts:[
      ['logistics','Khi một khách gọi báo lạc đoàn',
       'Anh chị đang ở đâu ạ? Anh chị có thể đọc giúp tôi tên con phố hoặc tên cửa hiệu ngay bên cạnh không? Xin cho tôi một lát để đối chiếu vị trí và thống nhất một điểm gặp dễ nhận ra. Tôi sẽ nhắc lại thật chậm. Anh chị nhắc lại giúp tôi tên điểm hẹn và giờ gặp nhé, để mình chắc chắn đã hiểu đúng ý nhau.',
       'Dove si trova in questo momento? Mi può leggere il nome della strada o l’insegna del negozio accanto a Lei? Mi dia un momento per verificare la posizione e concordare un punto d’incontro facile da riconoscere. Glielo ripeto lentamente. Mi può ripetere il nome del posto e l’ora dell’appuntamento, così siamo sicuri di esserci capiti?'],
      ['closing','Nếu đoàn hỏi về phố đường tàu',
       'Trước khi quyết định có đến khu phố đường tàu hay không, tôi cần kiểm tra xem hôm nay có được phép tham quan không. Nếu không thể vào, tôi xin đề xuất một vòng đi dạo bên hồ. Nếu quý vị muốn dừng uống nước, tôi sẽ kiểm tra lại chương trình và báo rõ đồ uống có nằm trong giá tour hay không. Quý vị thích phương án nào hơn?',
       'Prima di decidere se andare nella zona della ferrovia, devo verificare se oggi la visita è consentita. Se non possiamo entrare, vi propongo una passeggiata lungo il lago. Se preferite fermarvi a bere qualcosa, controllo il programma e vi confermo se le bevande sono comprese nel prezzo del tour. Quale soluzione preferite?'],
      ['rehearsal','Chốt điểm trả khách và kết thúc',
       'Trước khi về, mình cùng xác nhận lại điểm trả khách nhé. Đã đủ cả đoàn chưa ạ? Quý vị nhớ kiểm tra điện thoại, túi và giấy tờ. Trước khi chia tay, tôi muốn hỏi một câu. Nếu chỉ được chọn một hình ảnh của Hà Nội để kể với bạn bè, quý vị sẽ chọn hình ảnh nào? Cảm ơn quý vị đã dành ngày hôm nay cùng tôi và đã chia sẻ những câu chuyện của mình. Chúc quý vị thượng lộ bình an và hẹn gặp lại!',
       'Prima di ripartire, confermiamo insieme dove vi lasceremo. Ci siamo tutti? Ricordatevi di controllare telefoni, borse e documenti. Prima di salutarci vorrei farvi una domanda. Se poteste scegliere una sola immagine di Hanoi da raccontare agli amici, quale scegliereste? Grazie per aver trascorso questa giornata con me e per aver condiviso le vostre storie. Buon proseguimento di viaggio e arrivederci!']
    ]}
  ];
  const words=text=>text.trim().split(/\s+/u).length;
  // Pair first, then join adjacent paragraphs at the same landmark. A page,
  // audio playback and the exported PDF must all have the same running order.
  // Offsets in each landmark's bilingual source. A longer sentence must not
  // move a saved reading position, PDF checkbox or audio link to another story.
  const paragraphStarts = {
    "temple": {"1d":[2],"2b":[1,2,3],"3b":[2,3],"4b":[1,2],"4b+":[1,2,3],"5d":[1]},
    "academy": {"1":[2,4],"3":[1,2],"3+":[1,2],"4b":[2],"5":[1,2,3]},
    "square": {"1":[2,3],"2":[2,3,5],"3":[2,3,4],"4":[2,3],"4+":[1,3],"5":[2,3]},
    "mausoleum": {"1":[2,4],"2":[2,3,4,6],"3":[1,3],"4":[2,3],"4+":[2],"5":[1,2,4]},
    "stilt-house": {"1b":[2],"2":[2,3,4],"3":[2,3],"4":[2,4],"4+":[2,3],"5":[1,2,3]},
    "one-pillar": {"1b":[2,4],"2":[1,2],"3":[1,2,4],"3+":[1,2],"4":[2,3],"5":[1,2]},
    "tran-quoc": {"1":[2,3,4,5],"2":[2,3,4],"2+":[2],"4":[2,4],"3":[2,3],"5":[1,2]},
    "hang-bac": {"1":[1,2,3],"2":[1,2,3],"3":[1,2],"4":[2,3],"4+":[2],"5":[1,2,3]},
    "hoan-kiem": {"1":[2,3,4],"2":[1,2,3],"3":[2],"4":[2,3],"4+":[1,2],"5":[1,2,3],"5b":[2]},
    "ngoc-son": {"1b":[1,2],"2b":[2,3],"3":[1],"4":[2],"4+":[1,2],"4b":[1,2],"5":[2],"5b":[1]},
  };
  function expand(c){
    if(!guides[c.id])return c;
    const parts=[];
    for(const point of guides[c.id]){
      const key=point.key;
      const pairs=(id,lines)=>lines.map((it,i)=>[translations[c.id][id][i],it]);
      const main=pairs(key,point.paras);
      const extra=point.extra?pairs(key+'+',point.extra.paras):[];
      // In the academy the invitation upstairs belongs after the teacher story.
      if(c.id==='academy'&&key==='3')extra.push(main.pop());
      function add(id,title,rows){
        let block;
        for(const [i,[vi,it]] of rows.entries()){
          if(!block||paragraphStarts[c.id][id]?.includes(i)){
            block=[i?id+'~'+i:id,i?'':title,vi,it];parts.push(block);
          }else{
            block[2]+=' '+vi;block[3]+=' '+it;
          }
        }
      }
      add(key,point.place,main);
      if(extra.length)add(key+'+',point.extra.title,extra);
    }
    const count=parts.reduce((sum,p)=>sum+words(p[3]),0);
    const seconds=Math.round(count/2);
    const duration=count.toLocaleString('vi-VN')+' từ tiếng Ý · khoảng '+Math.floor(seconds/60)+' phút '+seconds%60+' giây ở 120 từ/phút';
    return {...c,parts,count,duration};
  }
  const chapters=brief.map(expand);
  // Stable first key of each printed page. Cover and rehearsal sheet have no spoken passages.
  const fullStarts={
    airport:'san-bay ha-noi sap-den',temple:'1 1d 2b~1 3b 4 4b~2 4b+~2 5c',
    academy:'1 1~4 3 3+ 4 5 5~3',square:'1 2 2~5 3~3 4~2 4+ 5',
    mausoleum:'1 2 2~4 3~1 4~2 4+ 5~1','stilt-house':'1 2 2~4 3~3 4~4 4+~2 5~2',
    'one-pillar':'1 1b~4 2~2 3~2 3+~1 4~2 5','tran-quoc':'1 1~4 2~3 2+~2 4~2 3~2 5~1',
    'hang-bac':'1 1~3 2~2 3~1 4 4+ 5~1','hoan-kiem':'1 1~4 2~3 4 4~3 4+~2 5~2',
    'ngoc-son':'1 1b~2 2b~2 3~1 4~2 4b 5',closing:'logistics'
  };
  const shortStarts={airport:fullStarts.airport,temple:'1 2','ngoc-son':'1 3'};
  function paginate(book,starts){
    let page=1;
    return book.flatMap(c=>{
      const breaks=(starts[c.id]||c.parts[0][0].split(' ')[0]).split(' ');
      let line=0;
      return c.parts.map((p,k)=>{
        const part=p[0].split(' ')[0];
        if(breaks.includes(part)){page++;line=0;}
        return {c,k,p,page,line:++line,part,uid:c.id+'/'+part};
      });
    });
  }
  const pages=paginate(chapters,fullStarts),reviewPages=paginate(brief,shortStarts);
  if(node){module.exports=chapters;module.exports.brief=brief;module.exports.pagination={pages,reviewPages};}
  if(typeof window==='undefined')return;

  const base='#tour-ha-noi-3012',path=base+'/doc-lien';
  const bookmark='italiano-hanoi-tour-20261230-v1-continuous';
  // Old coffee and city-name links lead to the merged passages. Retain
  // both old reading flags so that half a passage never counts as complete.
  const merged={'ha-noi':'ha-noi~3','ha-noi~1':'ha-noi~2'};
  const matches=(part,id)=>part[0].split(' ').includes(id)||(!!id&&merged[part[0]]===id);
  const readingKeys=x=>x.c.id==='airport'&&merged[x.part]?[x.uid,'airport/'+merged[x.part]]:[x.uid];
  const done=(marks,x)=>readingKeys(x).every(k=>marks?.[k]===true);
  function savedPosition(key){
    try{return JSON.parse(localStorage.getItem(key));}catch{return null;}
  }
  // A check is deliberate. Reading or scrolling only moves the existing bookmark.
  function progress(data,id){
    const items=pages.filter(x=>x.c.id===id),marks=data.reading?.full;
    const pending=items.filter(x=>!done(marks,x));
    const saved=savedPosition(bookmark);
    const current=saved?.id===id&&items.find(x=>matches(x.p,saved.part));
    const next=(current&&pending.find(x=>x.k>=current.k))||pending[0]||items[0];
    return {total:items.length,count:items.length-pending.length,first:items[0].page,last:items.at(-1).page,
      page:next.page,line:next.line,href:path+'/'+id+(next.k?'/'+next.part:'')};
  }
  function start(data,arg,part,chapters,key){
    const explicit=chapters.find(c=>c.id===arg);
    if(explicit)return [explicit,part];
    const saved=savedPosition(key);
    const chapter=chapters.find(c=>c.id===saved?.id);
    if(chapter)return [chapter,saved.part];
    if(window.HanoiTransfer.homeTitle(data.transfer))return [chapters[0],data.transfer.step];
    const d=data.calendar?.resumeDay;
    if(Number.isInteger(d)&&d>=13&&d<=23){
      const stop=window.HanoiTalks[Math.max(0,d-14)];
      return [chapters.find(c=>c.id===stop.id),data.calendar[d]?.step?.split('-')[1]];
    }
    return [chapters[0]];
  }
  // Offer the corresponding passage from an old deep link, without moving its original bookmark.
  function from(view,arg,index,stopId,data){
    if(view==='doc-lai'&&arg){
      const chapter=chapters.find(c=>arg.startsWith(c.id+'-'));
      if(chapter)return path+'/'+chapter.id+'/'+arg.slice(chapter.id.length+1);
    }
    if(view==='don-khach')return path+'/airport/'+(!arg||arg==='nghi'?data.transfer?.step||'san-bay':arg);
    if(view==='lich'&&Number(arg)>=13&&Number(arg)<=23){
      return path+'/'+window.HanoiTalks[Math.max(0,Number(arg)-14)].id+(index?'/'+index.split('-').at(-1):'');
    }
    if(view==='lich'&&['28','29'].includes(arg))return path+'/airport';
    if(view==='hoc'&&arg==='welcome')return path+'/airport/welcome';
    if(view==='hoc'&&arg==='logistics')return path+'/closing/logistics';
    if(view==='hoc'){
      const stop=window.HanoiTalks.find(s=>s.id===stopId)||window.HanoiTalks.find(s=>s.stage===arg);
      return path+'/'+(stop?.id||'closing');
    }
    return path;
  }
  function render(root,arg,part,api,compact=false){
    return renderBook(root,arg,part,api,compact?brief:chapters,compact);
  }
  function renderBook(root,arg,part,api,chapters,compact){
    const key=bookmark+(compact?'-brief':'');
    const {read,el,link,detail,button,it,writeStage}=api;
    const edition=compact?'brief':'full',layout=compact?reviewPages:pages;
    const total=compact?18:76;
    let marks=read().reading?.[edition]||{};
    // Reload this tab at the actual paragraph, even after following a chapter link.
    // Opening that link in a new tab still takes the learner to its explicit target.
    const entry=history.state?.hnReading;
    const previous=entry?.hash===location.hash&&chapters.find(c=>c.id===entry.id);
    const [first,anchor]=previous?[previous,entry.part]:start(read(),arg,part,chapters,key);
    const restoration=history.scrollRestoration;
    if(restoration)history.scrollRestoration='manual';
    const page=el('article',null,'hn-book');
    const bar=el('div',null,'hn-book-bar');
    const menu=el('select');menu.setAttribute('aria-label','Chuyển đến bài');
    const play=button('Nghe từ đây',listen,'hn-book-play');
    const status=el('small',null,'hn-book-status');status.setAttribute('role','status');
    const tools=el('div',null,'hn-book-tools'),strip=el('div',null,'hn-page-strip');
    const picker=el('select',null,'hn-page-select');
    picker.setAttribute('aria-label','Đến trang PDF');
    const pos=el('small'),whole=el('input'),wholeLabel=el('label','Xong trang');
    whole.type='checkbox';wholeLabel.prepend(whole);
    let recordingFrom;
    const record=button('Thu âm',()=>{
      stop();
      if(recordingFrom){
        const {origin,voice}=recordingFrom;
        if(voice.open)voice.querySelector('summary').click();
        jump(origin);return;
      }
      const voice=current.section.closest('.hn-chapter').querySelector('.lesson-voice');
      recordingFrom={origin:current,voice};
      record.textContent='Đọc tiếp';
      if(!voice.open)voice.querySelector('summary').click();
      voice.scrollIntoView({block:'start',behavior:'instant'});
    },'hn-voice-jump');
    strip.append(picker,pos,wholeLabel,record);
    bar.append(menu,play,status);tools.append(bar,strip);page.append(tools);
    const counters=new Map(),byPage=new Map();
    const passages=[];
    const sources=detail('Tài liệu tham khảo theo địa điểm');
    sources.className='hn-refs';
    for(const [n,c] of chapters.entries()){
      const number=n===0?'Đón đoàn':n===chapters.length-1?'Kết tour':'Điểm '+n;
      const title=n===0?'Đón khách và mở tour':c.id==='closing'?'Kết tour và tình huống':number+' · '+c.title;
      menu.add(new Option(title,c.id,false,c===first));
      const chapter=el('section',null,'hn-chapter');chapter.dataset.chapter=c.id;
      const heading=el(n===0?'h1':'h2',c.title);
      const counter=el('small');counters.set(c.id,{counter,number});
      chapter.append(counter,heading);
      if(!n)chapter.append(el('p','Đón khách khoảng 6h, nhận phòng từ 14h nếu chưa có phòng sớm. Tên, số khách và giờ hẹn sáng hôm sau là ví dụ. Ngày 29/12, hỏi lại khách về massage lúc 18h30 và giờ ăn tối. Chỉ báo giờ đã chốt sau khi từng nơi xác nhận.','hn-fiction'));
      const info=el('div',null,'hn-book-info');
      const switchText=compact?(guides[c.id]?'Đọc đủ 15 phút':'Bản đầy đủ'):'Ôn nhanh · 18 trang';
      const switchBook=link(switchText,(compact?path:base+'/tom-tat')+'/'+c.id);
      if(compact)switchBook.href=progress(read(),c.id).href;
      info.append(el('span',compact?'Tự kể trước khi xem lại lời Ý.':c.duration||'Đọc lời Việt rồi nói thành tiếng lời Ý.'),switchBook);
      chapter.append(info);
      for(const [k,p] of c.parts.entries()){
        const section=el('section',null,'hn-paragraph');
        const vi=el('p',p[2]);vi.lang='vi';
        section.dataset.part=p[0].split(' ')[0];
        if(p[0]===breakfast[0].key)
          section.append(el('small','Chỉ đường khi khách hỏi · Chọn A hoặc B','hn-walk-hint'));
        if(p[1])section.append(el('h3',p[1]));
        if(p[0]==='le-tan~duong'){
          const {walks,mapLinks,mapHint}=window.HanoiTransfer;
          const intro=evening.directions.filter(cue=>!walks.some(leg=>leg.cues.includes(cue)));
          const pair=cues=>{
            const text=el('p',cues.map(c=>c[2]).join(' '));text.lang='vi';
            section.append(text,it('p',cues.map(c=>c[1]).join(' ')));
          };
          pair(intro);
          for(const leg of walks){
            section.append(mapLinks(api,[leg]));pair(leg.cues);
          }
          section.append(el('small',mapHint,'hn-walk-hint'));
        }else section.append(vi,it('p',p[3]));
        const route=breakfast.find(r=>r.key===p[0]);
        if(route){
          section.append(window.HanoiTransfer.mapLinks(api,route.legs,route.title),el('small',breakfastHint,'hn-walk-hint'));
        }
        if(p[0]==='len-xe~chay'){
          const notes=detail('29/12 · Mẫu nhắn riêng cho spa và nhà hàng');
          for(const t of serviceNotes)notes.append(el('div',t,'hn-tip'));
          section.append(notes);
        }
        const ref=layout[passages.length],input=el('input'),check=el('label','Đã đọc');
        input.type='checkbox';check.prepend(input);
        input.setAttribute('aria-label',c.title+' · Trang '+ref.page+', đoạn '+ref.line+' · Đã đọc');
        const end=el('div',null,'hn-mark');
        end.append(el('small','Trang '+ref.page+' · Đoạn '+ref.line),check);
        section.append(end);section.dataset.page=ref.page;
        chapter.append(section);
        const x={...ref,section,input,target:k?section:chapter,text:p[3]};
        passages.push(x);
        if(!byPage.has(ref.page)){
          byPage.set(ref.page,[]);
          picker.add(new Option('',String(ref.page)));
        }
        byPage.get(ref.page).push(x);
        input.onchange=()=>mark([x],input.checked);
      }
      const site=window.HanoiTalks.find(s=>s.id===c.id);
      const day=n+13;
      const id=site?'day-'+day:n?'stage-closing':'airport-thuc-hanh';
      const voice=window.ItalianAIGrader.pronunciation(id,c.title,c.parts.map(p=>p[3]));
      voice.querySelector('summary').addEventListener('click',()=>{
        if(!voice.open)for(const panel of page.querySelectorAll('.lesson-voice[open]')){
          panel.open=false;
          panel.querySelector('[data-ai-task]')?.dispatchEvent(new Event('tour-leave-task'));
        }
      });
      const footer=el('footer');
      footer.append(voice);
      if(site){
        const timed=window.HanoiSprint.practice(c.id);
        footer.append(link('Tự dẫn 15 phút · '+timed.day+'/12',timed.href,'hn-timed-link'));
      }else footer.append(n?link('Tổng duyệt cả tuyến',base+'/lich/27/tiep'):link('Luyện từng câu',base+'/don-khach'));
      chapter.append(footer);page.append(chapter);
      const refs=site?window.HanoiGuides[c.id].flatMap(p=>p.sources):n?[]:['airportExchange',...storySources];
      if(refs.length){
        sources.append(el('h3',c.title));
        for(const ref of new Set(refs)){
          const [name,,url]=window.HanoiWorkshopSources[ref];
          const a=link(name,url);a.target='_blank';a.rel='noopener noreferrer';sources.append(a);
        }
      }
    }
    page.append(sources);root.replaceChildren(page);
    const find=(c,a)=>passages.find(x=>x.c===c&&matches(x.p,a))||passages.find(x=>x.c===c);
    let current=find(first,anchor),speaking,run=0,frame,ready=false;
    const isDone=x=>done(marks,x);
    function position(){
      const group=byPage.get(current.page);
      picker.value=String(current.page);
      pos.textContent='Đoạn '+current.line+'/'+group.length;
      whole.checked=group.every(isDone);
      whole.indeterminate=!whole.checked&&group.some(isDone);
      whole.setAttribute('aria-label','Đánh dấu tất cả các đoạn trang '+current.page);
    }
    function repaint(){
      for(const x of passages)x.input.checked=isDone(x);
      for(const [n,group] of byPage){
        const option=picker.options[n-2];
        option.text=(group.every(isDone)?'✓ ':'')+'Tr. '+n+'/'+total;
      }
      for(const [id,{counter,number}] of counters){
        const xs=passages.filter(x=>x.c.id===id);
        counter.textContent=number+' · '+(compact?'Ôn nhanh':'Bản chính')+' · Đã đọc '+xs.filter(isDone).length+'/'+xs.length+' đoạn';
      }
      position();
    }
    function mark(xs,value){
      const next={...read().reading?.[edition]};
      for(const x of xs){
        for(const k of readingKeys(x)){if(value)next[k]=true;else delete next[k];}
      }
      if(writeStage('reading',{[edition]:next})){marks=next;status.textContent='';}
      else status.textContent='Chưa lưu được dấu đọc trên trình duyệt này.';
      repaint();
    }
    whole.onchange=()=>mark(byPage.get(current.page),whole.checked);
    picker.onchange=()=>{stop();jump(byPage.get(Number(picker.value))[0]);};
    repaint();
    function remember(x){
      if(!x)return;
      current=x;menu.value=x.c.id;position();
      if(arg)keepEntry();
      try{localStorage.setItem(key,JSON.stringify({id:x.c.id,part:x.section.dataset.part}));}
      catch{status.textContent='Trình duyệt chưa lưu được chỗ đọc.';}
    }
    function returnToBook(){
      recordingFrom=null;record.textContent='Thu âm';
    }
    function jump(x){
      returnToBook();
      remember(x);
      x.target.scrollIntoView({block:'start',behavior:'instant'});
    }
    function locate(){
      if(!ready||!page.isConnected)return;
      if(recordingFrom){
        const bounds=recordingFrom.voice.getBoundingClientRect();
        if(bounds.top<innerHeight&&bounds.bottom>tools.getBoundingClientRect().bottom)return;
        returnToBook();
      }
      const line=tools.getBoundingClientRect().bottom+Math.min(125,innerHeight*.16);
      const bottom=scrollY+innerHeight>=document.documentElement.scrollHeight-2;
      const x=bottom?passages.at(-1):passages.findLast(p=>p.target.getBoundingClientRect().top<=line)||passages[0];
      if(x!==current)remember(x);
    }
    function scroll(){
      cancelAnimationFrame(frame);frame=requestAnimationFrame(locate);
    }
    function stop(){
      run++;
      if(speaking)window.speechSynthesis?.cancel();
      speaking?.section.classList.remove('hn-speaking');
      speaking=null;play.textContent='Nghe từ đây';
    }
    // Speak one chapter at a time, skipping the alternative story on the quiet ride.
    function listen(){
      if(speaking){stop();return;}
      if(page.querySelector('[data-recording=true],[data-mic-pending=true]')){
        status.textContent='Dừng thu trước khi nghe mẫu.';return;
      }
      page.querySelectorAll('audio').forEach(a=>a.pause());
      status.textContent='';locate();
      const ticket=++run,chapter=current.c;
      const isStory=x=>x.p[0].split('~')[0]==='ha-noi';
      const queue=passages.filter(x=>{
        if(x.c!==chapter||x.k<current.k)return false;
        if(chapter.id==='closing')return x===current;
        if(chapter.id==='airport'){
          if(matches(x.p,'welcome'))return x===current;
          if(breakfast.some(r=>r.key===x.p[0]||r.key===current.p[0]))return x===current;
          if(isStory(x)||isStory(current))return isStory(x)&&isStory(current);
        }
        return true;
      });
      play.textContent='Dừng nghe';
      function next(){
        if(ticket!==run||!page.isConnected)return;
        speaking?.section.classList.remove('hn-speaking');
        const x=queue.shift();
        if(!x){stop();return;}
        if(speaking)remember(x);
        // Keep the spoken text in view even if the Vietnamese fills a phone screen.
        const spoken=x.section.querySelector('[lang=it]');
        if(spoken.getBoundingClientRect().bottom>innerHeight-64||
           spoken.getBoundingClientRect().top<tools.getBoundingClientRect().bottom){
          spoken.scrollIntoView({block:'start',behavior:'instant'});
        }
        speaking=x;x.section.classList.add('hn-speaking');
        // A full stop inside a number such as 1.304 is not a boundary.
        const chunks=[...x.section.querySelectorAll('p[lang=it]')].flatMap(p=>
          p.textContent.split(/(?<=[.?!])\s+(?=[\p{Lu}«])/u).map(text=>({p,text})));
        function say(){
          if(ticket!==run||!page.isConnected)return;
          if(!chunks.length){next();return;}
          const {p,text}=chunks.shift();
          if(p!==spoken&&p.getBoundingClientRect().bottom>innerHeight-64){
            p.scrollIntoView({block:'start',behavior:'instant'});
          }
          window.say(text,.87,()=>{
            if(ticket===run){stop();status.textContent='Chưa phát được giọng đọc trên thiết bị này.';}
          },say);
        }
        say();
      }
      next();
    }
    const hidden=()=>{if(document.hidden)stop();};
    function keepEntry(){
      const hnReading={hash:location.hash,id:current.c.id,part:current.part};
      try{history.replaceState({...history.state,hnReading},'');}catch{/* The regular bookmark still works. */}
    }
    page.addEventListener('click',e=>{if(!play.contains(e.target)&&e.target.closest('.lesson-voice'))stop();},true);
    menu.onchange=()=>{stop();jump(find(chapters.find(c=>c.id===menu.value)));};
    window.addEventListener('scroll',scroll,{passive:true});
    document.addEventListener('visibilitychange',hidden);
    // Run after the shell has reset scroll on a route change.
    let init;
    function restore(){
      init=requestAnimationFrame(()=>{
        if(!page.isConnected)return;
        if(current!==passages[0])jump(current);
        else remember(current);
        ready=true;
      });
    }
    if(document.readyState==='complete')restore();
    else window.addEventListener('load',restore,{once:true});
    return ()=>{
      ready=false;stop();cancelAnimationFrame(init);cancelAnimationFrame(frame);
      if(restoration)history.scrollRestoration=restoration;
      window.removeEventListener('load',restore);
      window.removeEventListener('scroll',scroll);
      document.removeEventListener('visibilitychange',hidden);
    };
  }
  window.HanoiContinuous={render,from,path,progress};
})();
