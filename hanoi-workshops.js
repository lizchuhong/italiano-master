// Extended Italian models. Each paragraph cites its factual anchor in hanoi-history.js.
(function () {
  const sources = typeof window === 'undefined' ? require('./hanoi-history.js') : window.HanoiWorkshopSources;
  function paragraph(key, it, vi) {
    const [sourceLabel, , source] = sources[key];
    return { it, vi, source, sourceLabel };
  }

  const workshops = {
    temple: {
      title: 'Văn Miếu · dẫn bằng những chi tiết khách dễ đi qua',
      paragraphs: [
        paragraph('entryCourt',
          'Vi va di provare a scegliere una porta? Guardando il primo cortile, il sentiero di mattoni rossi conduce al portale centrale, Đại Trung. Ai lati, però, ci sono altri due passaggi. Uno porta il nome Thành Đức, che richiama la virtù, e l’altro Đạt Tài, che richiama il talento. Sono due buoni motivi per fermarsi prima di correre al cortile successivo. Se doveste dare un nome all’ingresso di una scuola oggi, quale qualità vorreste mettere in evidenza? Tenete a mente la vostra scelta. Ci accompagnerà fino al luogo in cui si rende omaggio ai maestri.',
          'Sân đầu tiên có lối gạch đỏ và ba cổng. Hãy dùng hai tên Thành Đức, Đạt Tài để mở câu chuyện về phẩm chất người học.'),
        paragraph('entryCourt',
          'Alzate ora lo sguardo verso il colmo del tetto della porta Đại Trung. Alle due estremità della decorazione si distinguono due carpe rivolte verso un vaso. Il disegno è composto da frammenti di ceramica e porcellana. Da vicino si penserebbe ai singoli pezzi; da lontano si riconosce una figura intera. Chi riesce a trovare i due pesci? Se vi piace lavorare con le mani, immaginate di dover disegnare la curva di una coda usando soltanto piccoli pezzi di ceramica. Da dove comincereste?',
          'Trên nóc cổng có hai cá chép hướng về bình, ghép từ mảnh gốm sứ. Tạo hai cách giải thích cùng một chi tiết cho khách nhỏ tuổi và khách thích nghề thủ công.'),
        paragraph('hall',
          'Prima di lasciare il tempio, entriamo con lo sguardo nel cortile Đại Bái. Davanti si trova la sala delle cerimonie; un piccolo padiglione la collega al santuario Đại Thành, dove la statua di Confucio occupa il centro ed è rivolta a sud. Vi ricordate le due qualità che abbiamo incontrato all’ingresso? Qui possiamo riprendere la domanda iniziale davanti alla figura di un maestro. C’è anche un’altra domanda che la visita ci suggerisce: dove si formavano gli studiosi? Per rispondere passiamo dal luogo in cui si onorano i maestri alla storia dell’accademia. Lì incontreremo anche il nome di un insegnante vietnamita.',
          'Đi từ sân Đại Bái qua Bái Đường đến điện Đại Thành. Khép chuyện phẩm chất ở cổng, rồi chuyển từ thờ các bậc thầy sang nơi đào tạo và con người cụ thể.')
      ],
      short: 'Viết 70–100 từ tiếng Ý cho một gia đình trước cổng Đại Trung. Chọn một cổng bên và một chi tiết trên mái, giải thích cách tìm cả hai, rồi hỏi trẻ em một câu.',
      long: 'Viết 230–320 từ tiếng Ý thành ba đoạn từ hai bia Hạ Mã qua Tứ trụ, Văn Miếu Môn, Đại Trung, Khuê Văn Các, giếng và bia đến điện Đại Thành. Kể theo trình tự đoàn nhìn thấy, giải thích một tên cổng và một chi tiết chế tác, xử lý câu hỏi «Đây có phải trường học không?» rồi chuyển sang Quốc Tử Giám.',
      speak: 'Bắt đầu từ bia Hạ Mã và Tứ trụ. Vẽ ba ô cổng, mái và điện. Đầu tiên tả từng ô trong một phút. Sau đó bỏ ghi chú, nối cả ba trong năm phút và trả lời câu hỏi của một em nhỏ. Dùng lại một chi tiết ở phần cuối lượt tự dẫn 15 phút.'
    },
    academy: {
      title: 'Quốc Tử Giám · một thầy giáo, ba vị vua và hành trình tới Huế',
      paragraphs: [
        paragraph('academy',
          'Cominciamo il racconto con una persona, prima di nominare i sovrani. Nella sala posteriore dell’area Thái Học, al livello inferiore, si trova la statua di Chu Văn An. Fu Tư Nghiệp del Quốc Tử Giám, un incarico di direzione nell’accademia. Accanto alla figura del maestro viene raccontata la storia dell’istruzione e degli esami. A chi ci chiede che cosa significhi il titolo vietnamita risponderei così: immaginate qualcuno il cui compito riguarda la formazione degli studiosi e la vita della scuola. Ora pensate a un insegnante che ricordate ancora. Quale suo gesto vi è rimasto, anche dopo aver dimenticato la data dell’esame?',
          'Hậu đường, tầng dưới, Chu Văn An và chức Tư Nghiệp. Gắn một chức danh khó với công việc đào tạo và ký ức cụ thể của khách.'),
        paragraph('academy',
          'Al piano superiore cambiano i protagonisti. Qui si onorano tre sovrani e per ricordarli ci bastano tre verbi. Lý Thánh Tông fece fondare il tempio nel 1070. Lý Nhân Tông istituì l’accademia sei anni dopo. Lê Thánh Tông avviò nel 1484 la tradizione di erigere le stele per gli esami. Immaginate di avere tre cartoline da spedire: su una disegnate un luogo di culto, sulla seconda una scuola e sulla terza una pietra incisa. A quale sovrano indirizzereste ogni cartolina? È un modo per tenere distinti due nomi molto simili e per ricordare che anche le pietre hanno una storia.',
          'Tầng trên thờ ba vua. Dùng ba hình đền, trường và bia để ghép lần lượt với Lý Thánh Tông, Lý Nhân Tông, Lê Thánh Tông.'),
        paragraph('academyMove',
          'La vicenda dell’accademia non si ferma ad Hanoi. Nel 1802, sotto Gia Long, il Quốc Tử Giám fu trasferito a Huế. Sulla nostra cartina immaginaria, quindi, lasciamo un segno qui e ne aggiungiamo un altro in una città diversa. Un luogo può conservare la memoria di chi vi studiò anche quando l’istituzione si sposta altrove. Se ripensate a Chu Văn An, alle tre cartoline e a questa freccia sulla mappa, avete già la trama per raccontare l’accademia a una persona che non è mai venuta in Vietnam. Da quale immagine partireste e perché?',
          'Năm 1802, vua Gia Long chuyển Quốc Tử Giám vào Huế. Phân biệt lịch sử của một thiết chế với ký ức còn lưu tại địa điểm cũ ở Hà Nội.')
      ],
      short: 'Viết 70–100 từ giới thiệu Chu Văn An cho một khách Ý. Giữ nguyên chức danh Tư Nghiệp, giải nghĩa bằng một câu và kết bằng một câu hỏi về vị thầy của khách.',
      long: 'Viết 230–320 từ về ba lớp ký ức ở Thái Học: người thầy, ba vị vua và việc chuyển trường vào Huế. Gắn đúng hành động với từng nhân vật. Thêm lời đáp khi khách hỏi vì sao vẫn kể về Quốc Tử Giám ở Hà Nội.',
      speak: 'Chọn bốn từ gợi nhớ maestro, tempio, stele, Huế. Dùng ba từ đầu để kể trong ba phút. Ở lượt tiếp, nhờ khách ngắt lời ở một mốc năm, giải đáp rồi tiếp tục đến Huế. Đưa đoạn này vào lượt 15 phút.'
    },
    square: {
      title: 'Ba Đình · theo một văn kiện từ căn phòng ra quảng trường',
      paragraphs: [
        paragraph('draft',
          'Dove sono nate le parole che furono lette in questa piazza? Per la dichiarazione che ci porta a Ba Đình dobbiamo tornare con l’immaginazione al numero 48 di via Hàng Ngang, nel Quartiere Antico di Hanoi. In quella casa Hồ Chí Minh preparò il testo della Dichiarazione d’indipendenza. Immaginate ora due cartoline della stessa città. Su una compare un indirizzo preciso, sull’altra una piazza. Alla prima affidiamo il verbo «scrivere». Conservate la seconda per il momento in cui quel testo incontra i suoi ascoltatori.',
          '48 Hàng Ngang là nơi soạn Tuyên ngôn. Phân biệt địa điểm viết với nơi đọc bằng hai hình ngôi nhà và quảng trường.'),
        paragraph('badinh',
          'Eccoci alla seconda cartolina. Il 2 settembre 1945 Hồ Chí Minh lesse la dichiarazione in piazza Ba Đình. Se fossimo alla radio e chi ci ascolta non potesse vedere la piazza, come renderemmo percepibile il passaggio da una stanza a una cerimonia pubblica? Potremmo cominciare dal saluto alla bandiera, raccontare la lettura e poi parlare del giuramento del governo provvisorio. Sono azioni che ci permettono di seguire l’ordine della cerimonia. La lettura arriva a un pubblico, il giuramento esprime un impegno. Ora che siete voi in piedi davanti alla piazza, quale di queste azioni vi aiuta a immaginare la scena?',
          'Buổi lễ có chào cờ, đọc Tuyên ngôn, rồi Chính phủ lâm thời tuyên thệ. Dựng một cảnh có trình tự cho khách chỉ nghe qua âm thanh.'),
        paragraph('badinh',
          'C’è un episodio della stessa cerimonia che ci porta dalle parole agli oggetti. Trần Huy Liệu raccontò la consegna delle insegne imperiali da parte dei rappresentanti della dinastia Nguyễn. Il sigillo e la spada vennero mostrati alle persone riunite. Fermiamoci un istante sulla parola «sigillo»: è un oggetto che permette di autenticare un atto e che qui aiutava a rendere visibile un cambiamento politico. Se un ospite mi chiedesse dove siano custoditi oggi quegli oggetti, verificherei la risposta a parte. Per raccontare il significato del gesto possiamo già tornare a quello che la testimonianza descrive: una spiegazione pubblica e due oggetti presentati al pubblico.',
          'Trần Huy Liệu kể việc trao ấn kiếm, hai vật được đưa ra trước công chúng. Nói rõ việc được kể lại và phần phải tra nếu khách hỏi nơi lưu giữ hiện nay.')
      ],
      short: 'Viết 70–100 từ cho khách đang nhầm 48 Hàng Ngang với quảng trường Ba Đình. Dùng soạn, đọc và tuyên thệ thành ba động từ rõ nghĩa, ghi đúng một mốc ngày.',
      long: 'Viết 230–320 từ như một bài thuyết minh phát thanh. Mở từ căn nhà, đưa người nghe tới buổi lễ, giải nghĩa từ sigillo và kết bằng một câu đặt sự kiện trong không gian quảng trường hôm nay.',
      speak: 'Đặt hai tờ giấy ghi stanza và piazza. Kể ba phút từ tờ thứ nhất sang tờ thứ hai. Sau đó hãy làm ngược lại theo câu hỏi của một khách. Trong lượt 15 phút, giải thích ý nghĩa một vật mà không đọc lời mẫu.'
    },
    mausoleum: {
      title: 'Lăng Bác · đọc công trình qua đá, cây và việc tưởng niệm',
      paragraphs: [
        paragraph('gifts',
          'Davanti alla pietra del mausoleo verrebbe spontaneo chiedersi soltanto chi abbia progettato l’edificio. Vorrei proporvi un’altra domanda: da chi vengono le cose necessarie per costruire un luogo della memoria? Dai resoconti sappiamo che persone di diverse parti del Vietnam contribuirono con materiali e donarono anche piante. Guardate prima il volume dell’edificio, poi spostate l’attenzione sul verde circostante. Anche un giardino può raccontare come persone lontane abbiano partecipato allo stesso progetto. Per un singolo albero dovremmo controllare un cartello o un inventario, ma la storia generale di quelle donazioni è documentata.',
          'Người dân các vùng góp vật liệu và cây. Có thể kể về sự đóng góp tập thể; xuất xứ của từng cây hoặc từng viên đá cần tài liệu riêng.'),
        paragraph('mausoleum',
          'Se avete in mente la data del discorso del 1945, mettete per un momento fra parentesi quella scena. Per l’edificio davanti a noi prendiamo un altro punto di partenza: i lavori di costruzione cominciarono il 2 settembre 1973. L’inaugurazione ebbe luogo il 29 agosto 1975. È utile immaginare due fotografie con una didascalia ciascuna. La prima segna l’apertura del cantiere, la seconda la cerimonia a lavori conclusi. Quando qualcuno domanda «Quanto è antico questo luogo?», potete rispondere con un’altra breve domanda: vi interessa la storia della piazza o il periodo in cui venne costruito il mausoleo?',
          'Khởi công 2/9/1973 và khánh thành 29/8/1975. Mốc của quảng trường và mốc của công trình trả lời hai câu hỏi khác nhau.'),
        paragraph('badinh',
          'Ci troviamo sul lato della piazza che guarda il mausoleo. Dietro l’edificio si trova la casa su palafitte. È una distinzione importante per chi pensa di incontrare la stessa storia in tutti i luoghi dedicati a Hồ Chí Minh. Qui le persone vengono a rendergli omaggio. Alla casa potremo raccontare una riunione, un ambiente di lavoro, un tavolo. Se restiamo all’esterno, possiamo concludere la visita al mausoleo anche da questo punto: un visitatore descrive un elemento della facciata, il secondo ricorda quando fu costruita e il terzo spiega per quale motivo si viene qui. Poi cambiamo registro e torniamo alla vita quotidiana.',
          'Lăng nằm bên quảng trường, nhà sàn phía sau. Kết bài bằng chi tiết quan sát, niên đại và chức năng tưởng niệm trước khi chuyển sang nơi ở.')
      ],
      short: 'Viết 70–100 từ để trả lời «Tại sao hướng dẫn viên kể về cây khi đoàn đến xem Lăng?». Có một dữ kiện về việc đóng góp, một chi tiết nhìn thấy và một giới hạn của thông tin.',
      long: 'Viết 230–320 từ cho đoàn chỉ tham quan phía ngoài. Chọn hai góc nhìn, phân biệt khởi công và khánh thành, giải thích việc tưởng niệm rồi dẫn khách sang nhà sàn. Chuẩn bị một câu xử lý khi chưa biết nguồn gốc của một vật liệu.',
      speak: 'Thử tự dẫn ba phút khi khách chỉ nhìn thấy hàng cây. Ở lượt tiếp, một người hỏi về niên đại ngay giữa câu chuyện. Đáp, chuyển về facciata rồi nối sang ngôi nhà trong lượt 15 phút.'
    },
    'stilt-house': {
      title: 'Nhà sàn · từ căn phòng làm việc đến hình ảnh trên tem',
      paragraphs: [
        paragraph('badinh',
          'Immaginate di dover far conoscere la casa a una persona che non può salire le scale. Potremmo cominciare dal piano inferiore: sotto il piano rialzato si tenevano riunioni. Il tavolo e il telefono danno due indizi concreti. Il primo ci aiuta a immaginare persone che discutono insieme, il secondo richiama le comunicazioni con chi è lontano. Su questa base possiamo spiegare a che cosa serviva lo spazio senza inventare le parole di una riunione precisa. Al piano superiore si trovavano lo studio e la stanza da letto. Per ricordare la differenza, provate a trovare un verbo per ciascun ambiente.',
          'Tầng dưới họp và liên lạc; tầng trên có phòng làm việc và phòng ngủ. Từ công dụng của bàn, điện thoại có thể giải thích hoạt động mà không dựng lại lời thoại.'),
        paragraph('stamp',
          'Nel 2023 la casa è diventata anche l’immagine di una serie di francobolli disegnata da Lê Khánh Vượng. L’artista aveva a disposizione uno spazio piccolissimo: sul francobollo ha scelto Hồ Chí Minh al lavoro in una stanza della casa. Sul foglietto filatelico, che offre più spazio, si vede invece l’abitazione nell’insieme con il giardino e lo stagno. Provate a fare la scelta dell’artista: avete un solo rettangolo da riempire e dovete far capire a chi riceverà la lettera che qui si viveva e si lavorava. Disegnereste un angolo della stanza oppure la casa intera? Che cosa guadagnate e che cosa perdete con la vostra scelta?',
          'Bộ tem năm 2023 có hai khuôn hình: tem là cảnh làm việc trong phòng, khối tem là toàn nhà cùng vườn và ao. Dùng thay đổi góc nhìn để dẫn lời.'),
        paragraph('home',
          'Quando passate dal particolare al quadro generale, tenete ferma la cornice temporale: Hồ Chí Minh visse e lavorò qui dal 1958 al 1969. Il tavolo racconta qualcosa dell’uso quotidiano della casa, mentre quelle due date indicano il periodo documentato della sua presenza. Capita che dopo la visita qualcuno ricordi benissimo un oggetto e dimentichi un anno. In quel caso potete ricostruire il filo partendo da una domanda concreta: quale luogo di lavoro abbiamo visto? Poi aggiungete il nome della persona, la funzione della stanza e infine gli anni. Così la data entra in una storia che il visitatore ha già cominciato a ricordare.',
          'Giữ trục 1958–1969, nhưng nếu khách quên năm hãy khôi phục từ đồ vật, căn phòng, con người rồi mới trở lại thời gian.')
      ],
      short: 'Viết lời chú thích 70–100 từ tiếng Ý cho một tấm bưu thiếp về nhà sàn. Chọn một đồ vật, giải thích nó giúp hiểu điều gì về căn phòng và đưa vào khoảng thời gian 1958–1969.',
      long: 'Viết 230–320 từ đối chiếu hai khuôn hình của bộ tem năm 2023. Dẫn khách từ phòng ra vườn, giải thích ý nghĩa của việc đổi góc nhìn và trả lời câu hỏi «Chỉ nhìn thấy đồ vật thì làm sao biết nơi đó dùng làm gì?».',
      speak: 'Phác hai khung hình cận và toàn. Miêu tả mỗi khung hai phút, sau đó bỏ hình và nối hai đoạn bằng lời. Khi tự dẫn 15 phút, để người nghe chọn một vật bất kỳ và chuyển câu chuyện qua vật đó.'
    },
    'one-pillar': {
      title: 'Chùa Một Cột · đọc ba lớp tư liệu về một công trình',
      paragraphs: [
        paragraph('foundation',
          'Se un visitatore vi mostrasse soltanto il nome Chùa Một Cột, potreste aiutarlo a riconoscere la pagoda in una fotografia? Provate a dargli due indizi successivi. Il primo è materiale: un solo sostegno di pietra regge la parte superiore di legno. Il secondo ricorre a un’immagine: quella parte che si apre sopra il sostegno ricorda un fiore di loto. Il loto richiama la purezza nella tradizione buddista. Ora che ha riconosciuto la forma, il visitatore può collocare l’origine del luogo nel 1049, sotto Lý Thái Tông. Già con questi due indizi abbiamo distinto quello che si può osservare da quello che la tradizione attribuisce alla forma.',
          'Hai dấu hiệu nhận diện là trụ đá đỡ phần gỗ và dáng sen. Tách việc nhìn thấy hình, hiểu biểu tượng rồi mới kể mốc khởi dựng 1049.'),
        paragraph('recovery',
          'Una fotografia può rispondere anche a una domanda più difficile: «L’edificio è sempre rimasto così?». Nelle immagini presentate in una mostra al Museo di Belle Arti del Vietnam si vedevano, fra l’altro, la pagoda danneggiata nel 1954 e la ricostruzione del 1955 a cura dell’architetto Nguyễn Bá Lăng. In una visita possiamo mettere idealmente quelle immagini una accanto all’altra. Una ci parla di una perdita, l’altra del lavoro necessario per restituire la forma all’edificio. Per datare il singolo pezzo di legno che ci sta davanti occorrerebbe però una scheda di restauro. Per raccontare il passaggio fra i due anni abbiamo già un buon punto di partenza.',
          'Ảnh tư liệu ghi lại chùa bị phá hủy năm 1954 và việc phục dựng năm 1955 do kiến trúc sư Nguyễn Bá Lăng thực hiện. Niên đại từng cấu kiện phải dựa vào hồ sơ.'),
        paragraph('recovery',
          'C’era un terzo modo di guardare il luogo in quella stessa mostra. Un progetto di realtà virtuale proponeva come poteva apparire il complesso Diên Hựu in epoca Lý. Una fotografia documenta ciò che la macchina fotografica aveva davanti; la ricostruzione digitale mette insieme indizi per formulare un’ipotesi su un’epoca molto precedente. Questi strumenti offrono risposte diverse alla stessa curiosità. Immaginate che io vi mostri un’immagine digitale senza didascalia. Prima di usarla come prova, quale domanda fareste? Chiedere chi abbia prodotto l’immagine, con quali fonti e per rappresentare quale periodo è già un ottimo modo di visitare un monumento.',
          'Tái hiện Diên Hựu thời Lý bằng thực tế ảo là mô hình nghiên cứu. Phân biệt ảnh chụp với mô hình qua người thực hiện, nguồn sử dụng và thời kỳ được tái hiện.')
      ],
      short: 'Viết 70–100 từ trả lời khách cầm ảnh chùa và hỏi «Questa foto è del 1049?». Dùng ba ý: niên đại khởi dựng, thứ ảnh chụp có thể xác nhận và câu hỏi cần hỏi về tấm ảnh.',
      long: 'Viết 230–320 từ theo ba lớp: hình dáng đang quan sát, hai mốc 1954–1955 và mô hình thực tế ảo thời Lý. Giải thích ý nghĩa hoa sen, giữ rõ đâu là tư liệu ảnh, đâu là phần tái hiện.',
      speak: 'Không đọc chữ, giải thích “trụ đá” và “hoa sen” trong hai phút. Sau đó một khách đưa ảnh giả định và đòi ngày chụp chính xác. Hãy trả lời, chỉ cách kiểm tra rồi trở lại đoạn lịch sử trong lượt dẫn 15 phút.'
    },
    'tran-quoc': {
      title: 'Trấn Quốc · kể riêng lịch sử của chùa, cây bồ đề và bảo tháp',
      paragraphs: [
        paragraph('bodhi',
          'Accanto alla storia antica della pagoda c’è la storia molto più recente di un albero. Nel 1959 il presidente indiano Rajendra Prasad donò al presidente Hồ Chí Minh un albero della Bodhi. L’albero è legato a questa pagoda e offre un punto di partenza inatteso per parlare dei rapporti fra India e Vietnam. Immaginate di raccontare il gesto a una persona che si aspettava di vedere soltanto edifici: un dono che cresce continua a cambiare mentre viene ricordata l’occasione in cui fu offerto. Per questo, davanti all’albero, la domanda più interessante potrebbe essere chi abbia voluto donarlo e quale legame quel gesto ci permetta di raccontare.',
          'Năm 1959, Tổng thống Ấn Độ Rajendra Prasad tặng Chủ tịch Hồ Chí Minh cây bồ đề. Dùng cây làm điểm khởi đầu kể về mối liên hệ Việt Nam – Ấn Độ.'),
        paragraph('bodhiLeaf',
          'A volte un piccolo oggetto riapre una storia iniziata molto tempo prima. Durante una visita della regina del Bhutan alla pagoda, l’abate raccontò la storia del luogo e offrì una foglia di Bodhi. È un episodio che permette di cambiare la scala del racconto: prima abbiamo incontrato due Paesi attraverso il dono di un albero, adesso una foglia entra in una visita successiva. E voi, avete conservato un piccolo ricordo di un incontro importante? Guardando soltanto la torre, forse ci sarebbe sfuggita proprio la storia di questo albero.',
          'Trong chuyến thăm của Hoàng hậu Bhutan, trụ trì tặng khách lá bồ đề. Đổi trọng tâm từ cả cây xuống một chiếc lá, rồi quay về cảnh chùa.'),
        paragraph('stupa',
          'Guardiamo proprio la torre. Una fonte dell’Agenzia di stampa vietnamita data la sua costruzione al 1998 e descrive undici piani. Adesso possiamo rispondere con precisione al visitatore che confonde tre età diverse. Le origini della pagoda risalgono al sesto secolo; il dono dell’albero appartiene al 1959; per la torre parliamo della fine del Novecento. Provate a dire le tre frasi senza iniziarle tutte con una data. Potete partire dalla pagoda, poi passare all’albero e infine al profilo della torre. Il risultato sarà una passeggiata attraverso il tempo nella quale ogni informazione rimane collegata a un elemento riconoscibile.',
          'Ba mốc thuộc ba đối tượng: nguồn gốc chùa thế kỷ VI, cây bồ đề được tặng năm 1959, tháp 11 tầng xây năm 1998. Nếu hỏi tuổi phải hỏi tuổi của cái gì.')
      ],
      short: 'Viết 70–100 từ trả lời «Quanti anni ha la pagoda?». Hỏi lại lịch sự xem khách chỉ cả di tích hay tòa tháp, nêu thế kỷ khởi nguồn và năm xây tháp, rồi mời khách quan sát.',
      long: 'Viết 230–320 từ kể từ một chiếc lá đến cây, từ cây đến bảo tháp. Phân biệt người tặng cây với người tặng lá; dùng ba mốc có nguồn và một câu chuyển sang câu chuyện Hồ Tây.',
      speak: 'Tập nói bằng ba thẻ từ foglia, albero, torre trong ba phút. Đảo thứ tự thẻ và trả lời hai câu về niên đại. Trong lượt 15 phút, quay lại Hồ Tây sau câu chuyện về món quà.'
    },
    'hang-bac': {
      title: 'Hàng Bạc · trên cùng một con phố, bạc có ba công dụng',
      paragraphs: [
        paragraph('silverTrades',
          'Facciamo un piccolo esperimento davanti al nome della strada. Se dico «argento», qual è il primo oggetto che vi viene in mente? Un anello è una risposta comune. Eppure nella storia di Hàng Bạc si incontravano la fusione dell’argento, la produzione di gioielli e il cambio di moneta. In un unico luogo il metallo poteva essere materia da lavorare, ornamento da indossare o mezzo di scambio. Per distinguere i tre usi, immaginate tre persone che arrivano in strada con bisogni diversi. C’è chi cerca un artigiano, chi vuole un regalo e chi deve cambiare denaro. Lo stesso nome sulla targa accompagna tre visite assai diverse.',
          'Lịch sử Hàng Bạc có đúc bạc, chế tác trang sức và đổi tiền. Kể bằng ba vị khách tưởng tượng với ba nhu cầu khác nhau.'),
        paragraph('silver',
          'Come si forma un mestiere capace di dare un nome a una via? Un servizio della radio vietnamita raccoglie un racconto locale che collega la corporazione di Thăng Long agli artigiani di Châu Khê, Đồng Xâm e Định Công. Pensate a ciò che una persona porta con sé quando lascia un villaggio per lavorare in città. Alcune cose entrano in una borsa: un attrezzo, un campione, un oggetto già finito. Altre viaggiano con le mani: un movimento imparato da un maestro, l’occhio che riconosce un difetto. È una maniera concreta di parlare di trasmissione di un sapere. Quali gesti vorreste vedere per capire come nasce un bracciale?',
          'VOV ghi lại lời kể về các thợ từ Châu Khê, Đồng Xâm và Định Công. Công cụ có thể mang theo; tay nghề còn được truyền bằng động tác.'),
        paragraph('silver',
          'Davanti a una vetrina possiamo distinguere un bracciale da un anello, descrivere un bordo o un motivo. Per dire dove è stato prodotto un oggetto servono però altre informazioni. Nello stesso servizio un artigiano racconta la sua scelta di continuare a lavorare a mano, in un panorama commerciale dove convivono prodotti diversi. Ecco una buona domanda da portare con noi: «Potrebbe spiegarmi quale fase di questo pezzo è stata fatta qui?». È una domanda precisa e rispettosa, e la risposta può trasformare una sosta per acquisti in un incontro con chi lavora. Prima di ripartire, avete una parola italiana per il gesto che vorreste farvi mostrare?',
          'Từ cửa kính có thể tả hình, chưa đủ kết luận nơi làm hay kỹ thuật gia công. Hỏi một công đoạn cụ thể rồi dùng lại câu trả lời khi dẫn đoàn.')
      ],
      short: 'Viết 70–100 từ cho khách nghĩ rằng Hàng Bạc xưa chỉ bán nhẫn. Chọn hai trong ba hoạt động lịch sử, giải thích bằng động từ khác nhau và đặt một câu hỏi lịch sự ở cửa hàng.',
      long: 'Viết 230–320 từ theo hành trình một vị khách giả định. Dẫn từ tên phố tới ba công dụng của bạc, kể gốc một truyền thống nghề và kết tại tủ kính bằng câu hỏi xác minh một công đoạn. Đánh dấu lời kể địa phương bằng cách dẫn nguồn.',
      speak: 'Lần lượt đóng vai người mua quà và hướng dẫn viên. Không nhìn mẫu, giải thích ba công dụng rồi trả lời về xuất xứ chiếc vòng. Khi thuyết minh 15 phút, đưa câu hỏi của khách trở lại câu chuyện truyền nghề.'
    },
    'hoan-kiem': {
      title: 'Hồ Hoàn Kiếm · lần theo hai tên hồ và ba góc nhìn từ bờ',
      paragraphs: [
        paragraph('greenLake',
          'Prima di parlare della spada, vorrei farvi ascoltare un altro nome del lago: Lục Thủy, cioè «acqua verde». Le due parole invitano a cominciare da un colore. Oggi il cielo, le ombre e il punto in cui ci troviamo possono farvi descrivere l’acqua in modi diversi. Guardare il lago adesso non basta per spiegare da soli il suo antico nome; conoscerlo però ci fa notare qualcosa che forse avremmo trascurato. Se doveste dare un nome a questo tratto di riva basandovi soltanto su ciò che vedete oggi, quale sarebbe? Fra un momento vi proporrò di scegliere un nome basato, invece, su una storia.',
          'Lục Thủy nghĩa là nước xanh. Phân biệt tên cũ đã ghi trong tư liệu với màu nước khách nhìn thấy vào chính thời điểm đi tour.'),
        paragraph('lake',
          'Secondo la leggenda, dopo la vittoria sui Ming, il re Lê Lợi si trovava in barca sul lago quando restituì la spada alla Tartaruga d’Oro. Adesso tornate alla nostra prima domanda sul nome: Lục Thủy invitava a immaginare un colore, mentre Hoàn Kiếm mette al centro un gesto. Un nome fatto di due sole parole può custodire un racconto con un personaggio, un oggetto e un’azione. È come se chi abita la città avesse consegnato ai visitatori l’ultima riga della storia e toccasse a noi ricostruire l’inizio. Se doveste raccontarla a un bambino, da quale elemento comincereste: dalla barca, dalla tartaruga o dalla spada?',
          'Mở phần truyền thuyết bằng Secondo la leggenda. Tên Lục Thủy nhắc một màu, còn Hoàn Kiếm nhắc hành động trả lại gươm.'),
        paragraph('lake',
          'Rimettiamo i piedi sulla riva orientale. Da qui la Torre della Tartaruga appare su un piccolo rialzo in mezzo all’acqua. Se cambiamo posizione lungo la passeggiata, un ramo può incorniciare la torre oppure nasconderne una parte. Possiamo costruire tre brevi descrizioni della stessa scena: una per chi vede tutta la torre, una per chi ne intravede solo le aperture ad arco e una per chi sente il nome ma non riesce ancora a individuarla. Guardate adesso il ponte Thê Húc: seguendolo arriviamo all’isola del tempio Ngọc Sơn. Tenere distinte le due direzioni è il modo più semplice per non mandare un ospite in cerca della torre alla fine del ponte.',
          'Từ bờ đông, tả Tháp Rùa toàn cảnh rồi tả qua tán cây. Dùng một mốc riêng để chỉ hướng cầu Thê Húc ra đảo Ngọc, tránh lẫn đảo và tháp.')
      ],
      short: 'Viết 70–100 từ giải nghĩa Lục Thủy và Hoàn Kiếm. Đặt một câu cho khách so sánh điều nhìn thấy với điều được kể, rồi chuyển sang Tháp Rùa.',
      long: 'Viết 230–320 từ cho một vị khách lần đầu ra bờ hồ. Kể truyền thuyết trong một đoạn có lời dẫn, mô tả tháp từ hai vị trí và chỉ đúng đích đến của cầu Thê Húc. Kết bằng lời chuyển sang đền.',
      speak: 'Đầu tiên nói ba phút với một từ gợi nhớ duy nhất là restituire. Lượt sau nhờ người nghe đứng quay lưng lại và dùng lời giải thích để phác hai hướng đến tháp và đền. Ghép hai phần khi tự dẫn đủ 15 phút.'
    },
    'ngoc-son': {
      title: 'Đền Ngọc Sơn · theo nét bút của Nguyễn Văn Siêu vào đảo Ngọc',
      paragraphs: [
        paragraph('lake',
          'Prima del ponte provate a cercare qualcosa che sembra appartenere a uno scrittoio. Nel 1865 il letterato Nguyễn Văn Siêu avviò lavori di rinnovamento in quest’area e fece erigere la Torre del Pennello. Sul corpo della torre compaiono tre caratteri letti in vietnamita «Tả Thanh Thiên». Rendono l’idea di scrivere sul cielo azzurro. Immaginate la differenza fra un pennello che entra nel palmo della mano e un pennello tanto grande da invitare chi cammina ad alzare la testa. La scrittura, che di solito associamo a un foglio vicino agli occhi, diventa qui un modo per guidare lo sguardo nello spazio.',
          'Năm 1865, Nguyễn Văn Siêu cho dựng Tháp Bút khi chỉnh trang khu đền. Ba chữ Tả Thanh Thiên gợi ý viết lên trời xanh. Từ vật nhỏ trên bàn chuyển sang hình ảnh trong kiến trúc.'),
        paragraph('ngocson',
          'Un pennello da solo lascia a metà il racconto. A completarlo c’è Đài Nghiên, una pietra da inchiostro sorretta da tre rospi di pietra. Immaginate il gesto di preparare l’inchiostro sulla superficie della pietra prima di intingervi il pennello. Ora la coppia ha un senso. Da una parte il visitatore segue idealmente il tratto verso l’alto, dall’altra ritrova gli strumenti concreti di chi scrive. Domandate a chi ama disegnare quale dei suoi strumenti racconterebbe qualcosa della sua passione, se lo trasformassimo in un elemento architettonico.',
          'Đài Nghiên là hình nghiên mực bằng đá, ba con cóc đá đỡ bên dưới. Giải thích dụng cụ qua động tác chuẩn bị mực, chấm bút rồi viết.'),
        paragraph('lake',
          'Sul ponte potete riprendere il filo della scrittura senza perdere l’orientamento. Alle nostre spalle rimangono gli strumenti dello studioso; davanti si apre l’isola in cui il tempio rende omaggio, fra gli altri, a Văn Xương e a Trần Hưng Đạo. Il primo nome ci riporta alle lettere, il secondo a una figura della storia militare. Fra la riva e l’interno abbiamo attraversato un ponte, incontrato un cortile e seguito una sequenza di edifici. Se una persona del gruppo vi raggiungesse soltanto qui, quale dettaglio scegliereste per raccontarle l’inizio che ha perso? Un buon punto di partenza è farle immaginare il pennello e seguire il suo tratto fino al cielo.',
          'Nối bút, nghiên và việc thờ Văn Xương. Tách Trần Hưng Đạo khỏi nhân vật truyền thuyết ở hồ. Cuối đoạn quay về hình nét bút để khép lời dẫn.')
      ],
      short: 'Viết 70–100 từ giúp khách Ý hình dung Tháp Bút trước khi thấy tháp. Có năm 1865, tên Nguyễn Văn Siêu, nghĩa của ba chữ và một động từ hướng ánh nhìn.',
      long: 'Viết 230–320 từ dẫn từ Tháp Bút qua Đài Nghiên đến đảo. Giải thích một vật bằng cách sử dụng nó, phân biệt hai nhân vật bên trong đền và đáp câu hỏi «Il ponte porta alla Torre della Tartaruga?».',
      speak: 'Lấy một chiếc bút làm đạo cụ cho hai phút đầu rồi cất đi. Tự kể lại bằng hình ảnh trong trí nhớ, đặt một câu hỏi về nghề viết và quay lại đúng lối vào đền. Dùng phần này để kết lượt thuyết minh 15 phút.'
    }
  };

  if (typeof window !== 'undefined') window.HanoiWorkshops = workshops;
  if (typeof module !== 'undefined') module.exports = workshops;
})();
