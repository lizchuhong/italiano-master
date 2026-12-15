// A single transfer lesson. Names, group size, timing and hotel are fictional practice data.
(() => {
  'use strict';
  const base='#tour-ha-noi-3012/don-khach';
  const title='Từ sân bay về khách sạn';
  const task={
    id:'airport-transfer',title,stage:'transfer',
    prompt:'Đánh giá đoạn thực hành đón khách bằng tiếng Ý. Có thể là một tình huống riêng hoặc cả ba lượt ở sân bay, trên xe và tại khách sạn. Chỉ chấm phần đã gửi. Tên, giờ, khách sạn và số khách là ví dụ luyện tập. Không suy diễn dịch vụ hay yêu cầu thông tin cá nhân.',
    criteria:['Lời chào và cách xưng hô phù hợp với số người nghe','Hướng dẫn rõ việc tiếp theo và kiểm tra khách đã hiểu','Diễn đạt tự nhiên, phân biệt thông tin đã xác nhận và dự kiến']
  };
  const scenes=[
    {
      id:'san-bay',place:'Sảnh đến',name:'Chào và nhận đúng đoàn',
      cue:'Trước khi khách ra, đối chiếu chuyến bay, điểm gặp, biển đón, số khách và liên lạc với lái xe. Khi gặp khách, chào một người, xác nhận đúng đoàn rồi mới giới thiệu với mọi người.',
      lines:[
        ['Buongiorno! È Lei la responsabile del gruppo Aurora?','Xin chào! Chị là trưởng đoàn Aurora phải không ạ?'],
        ['Benvenuti in Vietnam! Mi chiamo Linh e sono la vostra guida ad Hanoi.','Chào mừng quý vị đến Việt Nam! Tôi là Linh, hướng dẫn viên của đoàn tại Hà Nội.'],
        ['Vi accompagnerò in hotel. Com’è andato il viaggio?','Tôi sẽ đưa đoàn về khách sạn. Chuyến đi của quý vị thế nào?']
      ],
      note:'Với một người, dùng Lei và hỏi “Come sta?”. Với cả đoàn, dùng voi và hỏi “Come state?”. Với trưởng đoàn nam, đổi la responsabile thành il responsabile. Buổi tối có thể chào Buonasera.',
      guest:['Non vedo il vostro cartello. Dove siete?','Tôi không thấy biển đón. Anh chị ở đâu?'],
      options:['Mi dice che cosa vede vicino a Lei? Così concordiamo un punto d’incontro.','Ci vediamo più tardi in albergo.'],right:0,
      reply:'Anh/chị cho tôi biết cạnh mình có gì được không? Mình sẽ thống nhất điểm gặp.',
      why:'Cần một mốc cụ thể để hai bên tìm nhau. Hẹn ở khách sạn lúc này sẽ bỏ lỡ việc đón khách.',
      try:'Đổi Linh thành tên của bạn. Chào một trưởng đoàn nam vào buổi tối, rồi quay sang giới thiệu với cả đoàn.'
    },
    {
      id:'hanh-ly',place:'Trước khi ra xe',name:'Kiểm người, hành lý và nhu cầu',
      cue:'Đếm người cùng trưởng đoàn, hỏi xem ai còn chờ hành lý. Cho khách thời gian đi vệ sinh hoặc lấy nước. Hẹn rõ chỗ tập trung trước khi đi.',
      lines:[
        ['Siete in otto, giusto? Ci siamo tutti?','Đoàn có tám người, đúng không ạ? Chúng ta đã đủ người chưa?'],
        ['Avete ritirato tutti i bagagli? Qualcuno ha bisogno di aiuto con le valigie?','Quý vị đã lấy đủ hành lý chưa? Có ai cần giúp mang va li không?'],
        ['Prima di uscire, qualcuno vuole andare in bagno o prendere dell’acqua?','Trước khi ra ngoài, có ai muốn đi vệ sinh hoặc lấy nước không?'],
        ['Ci ritroviamo qui, accanto al banco informazioni, tra cinque minuti. Poi seguitemi, per favore.','Năm phút nữa chúng ta gặp lại ngay đây, cạnh quầy thông tin. Sau đó xin mời đi theo tôi.']
      ],
      note:'Tra cinque minuti là năm phút nữa. Hãy chỉ tay vào đúng mốc khi hẹn. Trước khi đi, kiểm lại cả người và hành lý với trưởng đoàn.',
      guest:['La mia valigia non è arrivata. Come faccio?','Va li của tôi chưa ra. Tôi phải làm sao?'],
      options:['La valigia arriverà sicuramente in hotel stasera.','Cerchiamo il banco dell’assistenza bagagli. Ha la ricevuta? Intanto avviso il gruppo.'],right:1,
      reply:'Mình tìm quầy hỗ trợ hành lý nhé. Anh/chị có biên nhận không? Trong lúc đó tôi báo cho đoàn.',
      why:'Hỗ trợ khách tìm đúng quầy và báo cho đoàn. Chưa có xác nhận thì không hẹn chắc giờ giao va li.',
      try:'Đoàn tám người nhưng mới có sáu người ở điểm hẹn. Hãy hỏi còn thiếu ai rồi hẹn lại sau năm phút.'
    },
    {
      id:'len-xe',place:'Vừa lên xe',name:'Giới thiệu tài xế và đường đi',
      cue:'Khi khách đã ngồi ổn định, kiểm lại số người. Nói tên lái xe, tên khách sạn, thời gian dự kiến và cách báo nếu khách cần hỗ trợ. Hỏi thăm trước khi bắt đầu kể chuyện.',
      lines:[
        ['Ora che ci siamo tutti, vi presento Minh, il nostro autista.','Giờ chúng ta đã đủ người, xin giới thiệu anh Minh, lái xe của đoàn.'],
        ['Dall’aeroporto di Nội Bài andiamo direttamente all’hotel Aurora.','Từ sân bay Nội Bài, chúng ta đi thẳng đến khách sạn Aurora.'],
        ['Il tragitto dovrebbe durare circa quaranta minuti, a seconda del traffico.','Hành trình dự kiến khoảng bốn mươi phút, tùy tình hình giao thông.'],
        ['Vi prego di allacciare le cinture. La temperatura va bene? Se avete bisogno di qualcosa, ditemelo pure.','Xin quý vị cài dây an toàn. Nhiệt độ trong xe ổn chứ ạ? Nếu cần gì, cứ nói với tôi nhé.']
      ],
      note:'Dovrebbe durare circa… diễn tả dự kiến. Hỏi lái xe trước và thay thời lượng theo tình hình hôm đó. Hotel và albergo đều có nghĩa là khách sạn.',
      guest:['Arriviamo sicuramente prima delle dieci?','Chắc chắn trước mười giờ chúng ta đến chứ?'],
      options:['Sì, ve lo garantisco.','Dipende dal traffico. Chiedo conferma all’autista e vi aggiorno.'],right:1,
      reply:'Còn tùy giao thông. Tôi sẽ hỏi lại lái xe và cập nhật cho quý vị.',
      why:'Thời gian trên đường có thể thay đổi. Nêu điều cần kiểm tra và cách bạn sẽ báo lại.',
      try:'Giả sử lái xe báo mất khoảng một tiếng. Hãy thay quaranta minuti bằng un’ora rồi nói lại cả đoạn.'
    },
    {
      id:'tren-duong',place:'Trên xe · mở chuyện',name:'Kể về Hà Nội từ cửa kính',
      cue:'Hỏi xem khách muốn nghe hay nghỉ. Nếu khách muốn nghe, chỉ một chi tiết họ thật sự nhìn thấy, kể một ý ngắn rồi đặt câu hỏi. Chỉ dùng ví dụ cầu Nhật Tân khi xe đang qua đúng cầu.',
      lines:[
        ['È la prima volta che venite in Vietnam? Preferite riposarvi un po’ o vi va di sentire qualcosa su Hanoi?','Đây là lần đầu quý vị đến Việt Nam phải không? Quý vị muốn nghỉ một chút hay nghe vài điều về Hà Nội?'],
        ['Stiamo attraversando il ponte Nhật Tân. Guardate i piloni a forma di A.','Chúng ta đang qua cầu Nhật Tân. Mời quý vị nhìn những trụ tháp hình chữ A.'],
        ['Sotto di noi scorre il Fiume Rosso. Questo ponte fa parte del collegamento tra l’aeroporto e il centro di Hanoi.','Bên dưới chúng ta là sông Hồng. Cây cầu này nằm trên tuyến kết nối sân bay với trung tâm Hà Nội.'],
        ['Anche nella vostra città c’è un fiume che vi aiuta a orientarvi?','Ở thành phố của quý vị cũng có một con sông giúp mọi người định hướng chứ?']
      ],
      note:'Stiamo attraversando diễn tả việc đang diễn ra. Nếu đi tuyến khác hoặc trời tối khó nhìn, chuyển sang chuyện phố cổ ở bước tiếp theo.',
      source:'airportBridge',
      guest:['Abbiamo dormito poco. Possiamo riposarci?','Chúng tôi ngủ được ít. Chúng tôi nghỉ một chút được không?'],
      options:['Certo. Vi lascio riposare e vi avviso poco prima dell’arrivo.','Prima vi racconto tutta la storia di Hanoi.'],right:0,
      reply:'Tất nhiên rồi. Tôi để quý vị nghỉ và sẽ báo ngay trước khi đến nơi.',
      why:'Khi khách mệt, báo lúc bạn sẽ nói lại rồi để cả xe nghỉ. Có thể bỏ qua phần chuyện kể.',
      try:'Tập cả hai cách. Nếu khách hào hứng, giới thiệu cầu trong 30 giây. Nếu khách mệt, kết thúc bằng đúng một câu.'
    },
    {
      id:'ha-noi',place:'Trên xe · khi khách muốn nghe',name:'Từ tên phố đến câu chuyện nghề bạc',
      cue:'Chọn một câu chuyện thay vì đọc danh sách điểm đến. Ví dụ này dùng được khi xe chưa vào phố cổ. Kết thúc bằng một câu hỏi rồi chờ khách trả lời.',
      lines:[
        ['Vi faccio una domanda. Secondo voi, che cosa si vendeva in una strada il cui nome significa “via dell’argento”?','Tôi hỏi quý vị một câu nhé. Theo quý vị, ngày xưa người ta bán gì trên con phố có tên nghĩa là “phố bạc”?'],
        ['Nel Quartiere Antico di Hanoi, i nomi di molte vie ricordano i mestieri di un tempo. Un esempio è via Hàng Bạc.','Ở phố cổ Hà Nội, tên nhiều con phố gợi lại nghề xưa. Phố Hàng Bạc là một ví dụ.'],
        ['Qui gli artigiani lavoravano l’argento e realizzavano gioielli. Si cambiava anche denaro.','Tại đây, những người thợ chế tác bạc và làm trang sức. Người ta còn đổi tiền nữa.'],
        ['Quando passeggiate per una città nuova, preferite scoprire le botteghe o assaggiare le specialità locali?','Khi đi dạo ở một thành phố mới, quý vị thích khám phá các cửa hiệu nhỏ hay nếm đặc sản địa phương hơn?']
      ],
      note:'Un tempo nghĩa là ngày xưa. Lavoravano nói về công việc thường làm trong quá khứ. Dừng một nhịp sau câu hỏi để khách có thời gian góp chuyện.',
      source:'silverTrades',
      guest:['Allora oggi tutti i negozi di quella via vendono argento?','Vậy bây giờ tất cả cửa hàng ở phố đó đều bán bạc à?'],
      options:['Sì, tutti, senza eccezioni.','Il nome ricorda un mestiere del passato. Oggi si trovano anche altre attività.'],right:1,
      reply:'Tên phố gợi lại một nghề trong quá khứ. Ngày nay cũng có những hoạt động khác.',
      why:'Phân biệt nguồn gốc của tên phố với hoạt động của từng cửa hàng hiện nay.',
      try:'Khách thích ẩm thực. Hãy hỏi “Quale piatto vietnamita vorreste provare?” rồi mời họ nghỉ trước khi đến khách sạn.'
    },
    {
      id:'sap-den',place:'Sắp tới khách sạn',name:'Báo sắp xuống xe và kiểm đồ',
      cue:'Nói lại tên khách sạn, chỉ điểm tập trung và nhắc cách lấy hành lý. Chờ xe dừng hẳn. Trước khi xe đi, kiểm người, đối chiếu hành lý và cùng lái xe kiểm tra ghế.',
      lines:[
        ['Tra poco arriveremo all’hotel Aurora. Vi spiego come faremo il check-in.','Chúng ta sắp tới khách sạn Aurora. Tôi xin nói qua cách nhận phòng.'],
        ['Prima di scendere, controllate di avere con voi telefoni, borse e documenti. Date un’occhiata anche sotto il sedile.','Trước khi xuống, hãy kiểm tra điện thoại, túi và giấy tờ. Nhớ nhìn cả dưới ghế.'],
        ['Aspettate che il veicolo sia fermo. Una volta scesi, individuate la vostra valigia e controllate l’etichetta.','Xin chờ xe dừng hẳn. Khi xuống xe, hãy xác định đúng va li của mình và kiểm tra thẻ hành lý.'],
        ['Ci ritroviamo tutti nella hall, davanti alla reception.','Cả đoàn tập trung trong sảnh, trước quầy lễ tân nhé.']
      ],
      note:'Tra poco nghĩa là sắp tới. Una volta scesi nghĩa là sau khi xuống xe. Khi nói với một khách, dùng “Controlli l’etichetta, per favore”.',
      guest:['Credo di aver lasciato il telefono sul sedile.','Tôi nghĩ mình để quên điện thoại trên ghế.'],
      options:['Avviso subito l’autista. Mi indica dov’era il suo posto?','Lo cercheremo domani.'],right:0,
      reply:'Tôi sẽ báo ngay cho lái xe. Anh/chị chỉ giúp tôi vị trí ngồi được không?',
      why:'Thông báo ngay cho lái xe và xác định vị trí cần tìm trước khi xe rời đi.',
      try:'Không nhìn mẫu, nhắc ba món đồ dễ quên rồi nói điểm hẹn ở sảnh bằng một câu.'
    },
    {
      id:'le-tan',place:'Tại quầy lễ tân',name:'Bàn giao đoàn và hỗ trợ nhận phòng',
      cue:'Chào lễ tân, xác nhận đặt phòng và hỏi tình trạng phòng. Giải thích cho khách việc tiếp theo. Để từng khách trực tiếp xuất trình giấy tờ theo hướng dẫn của lễ tân.',
      lines:[
        ['Buongiorno, accompagno il gruppo Aurora. Potrebbe verificare la prenotazione e dirmi se le camere sono pronte?','Xin chào, tôi đưa đoàn Aurora đến. Anh/chị kiểm tra đặt phòng và cho biết phòng đã sẵn sàng chưa được không?'],
        ['Vi aiuto con il check-in. Tenete a portata di mano i documenti da mostrare alla reception.','Tôi sẽ hỗ trợ nhận phòng. Quý vị chuẩn bị sẵn giấy tờ để xuất trình cho lễ tân.'],
        ['Verifico con la reception gli orari della colazione e le modalità di accesso al Wi-Fi.','Tôi sẽ xác nhận với lễ tân giờ ăn sáng và cách kết nối Wi-Fi.'],
        ['Avete ricevuto tutti la chiave della camera? C’è qualcuno che ha bisogno di una mano?','Mọi người đều nhận chìa khóa phòng rồi chứ? Có ai cần tôi hỗ trợ thêm không?']
      ],
      note:'Câu đầu nói với lễ tân. Khi quay sang cả đoàn, dùng vi aiuto. Chỉ hỏi về chìa khóa sau khi đã phát. Nếu còn người chờ, cho biết ai sẽ hỗ trợ và lúc bạn cập nhật.',
      guest:['La nostra camera non è ancora pronta. Dove possiamo lasciare le valigie?','Phòng của chúng tôi chưa sẵn sàng. Chúng tôi có thể gửi va li ở đâu?'],
      options:['Lasciatele qui nella hall e tornate più tardi.','Chiedo alla reception se potete lasciare qui i bagagli e a che ora sarà pronta la camera. Vi aggiorno tra dieci minuti.'],right:1,
      reply:'Tôi sẽ hỏi lễ tân về việc gửi đồ và lúc phòng sẵn sàng. Mười phút nữa tôi sẽ cập nhật.',
      why:'Hỏi nơi giữ đồ và giờ nhận phòng. Bạn có thể hẹn giờ cập nhật khi chưa biết giờ có phòng.',
      try:'Khách đặt hai giường đơn nhưng nhận một giường đôi. Hãy nói “Verifico la prenotazione con la reception” rồi hỏi xem có phòng thay thế không.'
    },
    {
      id:'hen-gap',place:'Trước khi rời khách sạn',name:'Chốt lịch, cách liên lạc và chào khách',
      cue:'Chỉ thông báo dịch vụ đã xác nhận. Nhắc giờ, địa điểm và người sẽ đón tiếp. Cho khách nhắc lại. Trước khi rời sảnh, kiểm tra các vấn đề còn chờ đã có người nhận xử lý.',
      lines:[
        ['La reception mi ha confermato che la colazione viene servita dalle sei e mezza alle nove, al primo piano.','Lễ tân vừa xác nhận bữa sáng phục vụ từ 6 giờ 30 đến 9 giờ tại tầng một.'],
        ['Domani ci ritroviamo alle otto e un quarto qui nella hall, davanti alla reception. Partiamo alle otto e mezza.','Ngày mai gặp lúc 8 giờ 15 tại sảnh này, trước quầy lễ tân. Chúng ta khởi hành lúc 8 giờ 30.'],
        ['Se siete in ritardo, avvisatemi al numero che vi ho indicato. Mi ricordate a che ora ci troviamo?','Nếu đến muộn, xin báo qua số tôi đã cung cấp. Quý vị nhắc lại giúp tôi giờ tập trung nhé?'],
        ['Prima di salutarci, avete altre domande? Grazie, buon riposo e a domani!','Trước khi chia tay, quý vị còn câu hỏi nào không? Cảm ơn, chúc quý vị nghỉ ngơi và hẹn ngày mai!']
      ],
      note:'Giờ và tầng ở trên là ví dụ. Chỉ đúng tầng trên biển khách sạn. Nếu bạn chỉ đón sân bay, thay lời hẹn bằng “Domani vi verrà a prendere la vostra guida” và nêu tên, điểm hẹn cùng liên hệ đã xác nhận.',
      guest:['Quindi ci vediamo alle otto e mezza, giusto?','Vậy mình gặp lúc 8 giờ 30 đúng không?'],
      options:['Quasi! Ci vediamo alle otto e un quarto. Alle otto e mezza partiamo.','Esatto, ci vediamo alle otto e mezza.'],right:0,
      reply:'Gần đúng rồi ạ! Mình gặp lúc 8 giờ 15. Đến 8 giờ 30 là khởi hành.',
      why:'Phân biệt giờ tập trung với giờ xuất phát để khách không xuống sảnh trễ.',
      try:'Đổi giờ tập trung thành 7 giờ 45 và khởi hành lúc 8 giờ. Dùng “alle sette e quarantacinque” rồi “alle otto”.'
    }
  ];
  const practice={id:'thuc-hanh',name:'Tự dẫn cả hành trình',place:'Thực hành'};
  const steps=[...scenes,practice];
  const summary=[
    ['Sảnh đến','Chào, giới thiệu, xác nhận đúng đoàn và kiểm người, hành lý.',[0,1]],
    ['Trên xe','Giới thiệu tài xế, quãng đường, hỏi khách muốn nghỉ hay nghe chuyện. Chọn một chủ đề phù hợp.',[2,3,4]],
    ['Khách sạn','Nhắc kiểm đồ, hỗ trợ nhận phòng, xác nhận giờ hẹn và chào đoàn.',[5,6,7]]
  ];
  const shortModels=[
    ['Buongiorno, benvenuti in Vietnam! Mi chiamo Linh e sono la vostra guida. Com’è andato il volo? Prima di andare al pulmino controlliamo insieme che ci siano tutti. Siete in otto, giusto? Avete tutti i bagagli? Se qualcuno vuole andare in bagno, ci ritroviamo qui tra cinque minuti.',
      'Xin chào, chào mừng quý vị đến Việt Nam! Tôi là Linh, hướng dẫn viên của đoàn. Chuyến bay thế nào ạ? Trước khi ra xe, mình kiểm tra đã đủ người chưa nhé. Đoàn tám người đúng không ạ? Đã đủ hành lý chưa? Nếu có ai muốn đi vệ sinh, mình gặp lại ngay đây sau năm phút.'],
    ['Vi presento Minh, il nostro autista. Andiamo all’hotel Aurora. Con il traffico di oggi ci vorranno circa quaranta minuti. Vi prego di allacciare le cinture. È la prima volta che venite ad Hanoi? Se vi va, vi racconto una curiosità sul Quartiere Antico. Se invece siete stanchi, potete riposarvi. Vi avviso io quando siamo quasi arrivati.',
      'Xin giới thiệu anh Minh, lái xe của đoàn. Mình đang đến khách sạn Aurora. Với giao thông hôm nay, dự kiến mất khoảng bốn mươi phút. Xin quý vị cài dây an toàn. Đây có phải lần đầu quý vị đến Hà Nội? Nếu thích, tôi xin kể một điều thú vị về phố cổ. Nếu mệt, quý vị cứ nghỉ. Khi gần đến nơi tôi sẽ báo.'],
    ['Eccoci in hotel! Controllate di non aver lasciato nulla sul pulmino, poi ci vediamo alla reception. Vi aiuto con il check-in. Avete tutti la chiave? Prima di salutarci, vi ricordo che domani ci incontriamo qui alle otto e un quarto e partiamo alle otto e mezza. Se avete bisogno di me, potete scrivermi. Buon riposo e a domani!',
      'Đến khách sạn rồi! Xin kiểm tra xem có quên gì trên xe không rồi gặp tôi tại quầy lễ tân. Tôi sẽ hỗ trợ nhận phòng. Mọi người nhận chìa khóa cả rồi chứ? Trước khi chia tay, xin nhắc ngày mai mình gặp ở đây lúc 8 giờ 15 và khởi hành lúc 8 giờ 30. Nếu cần, quý vị cứ nhắn tôi. Chúc quý vị nghỉ ngơi và hẹn ngày mai!']
  ];
  const url=step=>base+'/'+step.id;
  function render(root,arg,api){
    const {el,it,button,detail,link,listen,read,writeStage,grading}=api;
    const record=()=>read().transfer||{};
    const find=id=>steps.find(s=>s.id===id);
    const step=find(arg)||find(record().step)||steps[0],i=steps.indexOf(step);
    const rr=window.HanoiReread;
    // Keep visit tracking in the transfer record until the learner schedules a review.
    if(step!==practice&&!record().opened?.[step.id])
      writeStage('transfer',{opened:{...record().opened,[step.id]:true}});
    const page=el('article',null,'hn-day hn-transfer');page.dataset.guided='true';
    const hero=el('header',null,'hn-hero');
    hero.append(el('span','Đón đoàn · '+step.place),el('h1',title));
    const box=el('section',null,'hn-learn');box.dataset.step=step.id;
    const top=el('div',null,'hn-learn-top'),map=detail('Đổi bước'),select=el('select');
    const progress=el('span'),meter=el('div',null,'hn-meter');
    map.className='hn-map';select.setAttribute('aria-label','Chọn tình huống');
    for(const [n,s] of steps.entries()){
      select.add(new Option((n+1)+'. '+s.name,s.id,false,s===step));
      meter.append(el('span',null,n<=i?'filled':''));
    }
    const status=el('small');status.setAttribute('role','status');
    function save(patch){
      const ok=writeStage('transfer',{step:step.id,...patch});
      status.textContent=ok?'':'Chưa lưu được. Hãy giữ lại liên kết của bước này.';
      return ok;
    }
    function navigate(target){
      if(!find(arg))history.replaceState(history.state,'',url(step));
      location.hash=url(target);
    }
    save({});
    select.onchange=()=>navigate(find(select.value));
    map.append(select,el('p','Bước 1–2 ở sân bay, 3–5 trên xe, 6–8 tại khách sạn. Bước cuối tập nói liền mạch.'));
    top.append(progress,map);
    const content=el('div',null,'hn-content'),actions=el('div',null,'hn-turn');
    content.append(el('h2',step.name));
    box.append(top,meter,content,status,actions);page.append(rr.shortcuts(read(),'airport'),hero,box);root.replaceChildren(page);
    actions.before(window.ItalianAIGrader.pronunciation(rr.airport(step.id),step.name,
      (step===practice?shortModels:step.lines).map(line=>line[0])));
    function refresh(){
      progress.textContent='Bước '+(i+1)+'/'+steps.length+' · Đã đáp đúng '+scenes.filter(s=>record().answers?.[s.id]===s.right).length+'/8';
    }
    refresh();
    if(i)actions.append(button('‹ Quay lại',()=>navigate(steps[i-1])));
    const message=el('span',null,'hn-status');message.setAttribute('role','status');
    function model(parent,[text,vi]){
      const sample=el('div',null,'hn-anchor'),msg=el('span',null,'hn-status');msg.setAttribute('role','status');
      sample.append(it('blockquote',text),listen(text,msg),msg,el('p',vi));
      parent.append(sample);
    }
    if(step!==practice){
      content.append(el('p',step.cue));
      if(i===0)content.append(el('p','Lượt mẫu dùng tên Linh, đoàn Aurora tám khách, lái xe Minh và khách sạn Aurora. Đây là tình huống giả định. Hãy dùng thông tin điều hành đã xác nhận khi đón đoàn thật.','hn-tip'));
      else if([1,2,6,7].includes(i))content.append(el('small','Tên, số lượng, giờ và dịch vụ trong bài là ví dụ luyện nói.'));
      for(const pair of step.lines)model(content,pair);
      content.append(link('Đọc lại tình huống này →',rr.url(rr.airport(step.id)),'hn-drill-link'),el('p',step.note,'hn-tip'));
      if(step.source){
        const refs=detail('Tài liệu tham khảo');refs.className='hn-refs';
        for(const key of step.source==='silverTrades'?['streets','silverTrades']:['airportBridge','airportPylons']){
          const [name,fact,href]=window.HanoiWorkshopSources[key];
          const a=link(name+' ↗',href,'hn-cite');a.target='_blank';a.rel='noopener noreferrer';
          a.title=fact;refs.append(a);
        }
        box.append(refs);
      }
      content.append(el('h3','Khách hỏi, bạn đáp thế nào?'));
      model(content,step.guest);
      const quiz=el('div',null,'hn-mini'),answer=el('p');
      answer.setAttribute('role','status');
      const options=step.options.map((line,j)=>{
        const b=button(line,()=>{
          if(save({answers:{...record().answers,[step.id]:j}}))refresh();
          showAnswer(j);
        });
        b.lang='it';quiz.append(b);return b;
      });
      function showAnswer(j){
        options.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===j)));
        const right=j===step.right;
        answer.dataset.correct=String(right);
        answer.textContent=(right?'Đúng rồi. '+step.reply+' ':'Thử lại nhé. ')+step.why;
        hear.hidden=!right;
      }
      const hear=listen(step.options[step.right],message);hear.textContent='Nghe câu đáp';hear.hidden=true;
      quiz.append(answer,hear,message);
      const old=record().answers?.[step.id];
      if(old===0||old===1)showAnswer(old);
      content.append(quiz,el('h3','Đổi vai và nói lại'),el('p',step.try));
      actions.append(button(steps[i+1].name+' →',()=>navigate(steps[i+1]),'hn-next'));
    }else{
      content.append(el('p','Hãy đóng vai hướng dẫn viên và nói ba lượt, mỗi lượt khoảng 30–60 giây. Lần đầu chỉ nhìn gợi ý. Lần hai đổi số khách, tên khách sạn và giờ hẹn. Tên và giờ trong bài là giả định. Dùng dữ liệu giả khi luyện.'));
      const report=el('p',null,'hn-tip');report.setAttribute('role','status');
      const update=()=>{
        const count=summary.filter((_,j)=>record().checks?.[j]===true).length;
        report.textContent=count===3?'Đã tự luyện đủ ba lượt. Hãy thử lần nữa với khách muốn nghỉ trên xe và phòng chưa sẵn sàng.':'Đã tự luyện '+count+'/3 lượt. Đánh dấu sau khi bạn nói xong.';
      };
      summary.forEach(([place,cue,indices],j)=>{
        const row=el('div',null,'hn-transfer-round'),label=el('label'),check=el('input');
        check.type='checkbox';check.checked=record().checks?.[j]===true;
        check.onchange=()=>{
          if(!save({checks:{...record().checks,[j]:check.checked}}))check.checked=!check.checked;
          update();
        };
        label.append(check,el('b',(j+1)+'. '+place));
        const brief=detail('Nghe mẫu nói liền mạch');
        brief.className='hn-transfer-brief';
        model(brief,shortModels[j]);
        const sample=detail('Ôn từng câu theo tình huống');
        for(const n of indices){
          const s=scenes[n];
          sample.append(el('h3',s.place));
          if(n===3)sample.append(el('p','Chỉ nhắc cầu khi đi đúng tuyến và khách muốn nghe.'));
          if(n===4)sample.append(el('p','Có thể chọn chuyện phố cổ thay cho cầu Nhật Tân.'));
          for(const line of s.lines)model(sample,line);
        }
        row.append(label,el('p',cue),brief,sample);content.append(row);
      });
      update();content.append(report);
      const missed=scenes.filter(s=>record().answers?.[s.id]!==s.right);
      if(missed.length){
        const review=detail('Luyện lại câu chưa đúng hoặc chưa làm · '+missed.length);
        for(const s of missed)review.append(link(s.name,url(s),'hn-more'));
        content.append(review);
      }
      content.append(el('p','Tùy chọn · Gửi bản viết hoặc một đoạn ghi âm tối đa 3 phút để nhận góp ý. Tự luyện và làm câu hỏi không cần micro hay API.'),grading());
      actions.append(link('Về lịch đón đoàn', '#tour-ha-noi-3012/lich/29','hn-next'));
    }
  }
  window.HanoiTransfer={render,task,scenes};
})();
