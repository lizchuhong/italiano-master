/* Five three-minute speaking blocks per physical stop. */
const hanoiTalks = [
  {
    "stage": "literature",
    "id": "temple",
    "title": "Văn Miếu",
    "sources": [
      "vmFront",
      "vmGate",
      "vmMap",
      "vmSuccess",
      "vmGreat",
      "vmCourt",
      "vmStudy",
      "temple",
      "pavilion",
      "stelae",
      "vmOuter",
      "vmLake"
    ],
    "guide": {
      "titles": [
        "Ba cổng và hai phẩm chất",
        "Đôi cá chép trên mái",
        "Khổng Tử ở điện Đại Thành"
      ],
      "brief": "Le due stele Hạ Mã ricordavano a tutti di scendere da cavallo per rispetto. Guardate ora i quattro pilastri, Tứ trụ. Oltre i pilastri c’è la porta Văn Miếu Môn. Attraversiamo il cortile Nhập Đạo fino alla porta Đại Trung. Dal cortile Thành Đạt osserviamo il padiglione Khuê Văn. Ecco il pozzo Thiên Quang e, ai lati, le stele dei dottori. Passiamo la porta Đại Thành. Oltre il cortile Đại Bái troviamo la sala delle cerimonie e il santuario. Il percorso laterale conduce verso Thái Học.",
      "intro": "Benvenuti al Văn Miếu. Guardate le due stele Hạ Mã. Tutti dovevano scendere da cavallo in segno di rispetto. Secondo voi anche un alto funzionario doveva farlo?",
      "words": [
        [
          "scendere da cavallo",
          "xuống ngựa"
        ],
        [
          "la virtù",
          "đức hạnh"
        ],
        [
          "rendere omaggio a",
          "bày tỏ lòng tôn kính với"
        ]
      ],
      "guest": "Le due stele Hạ Mã fanno parte delle ottantadue stele degli esami?",
      "hint": "Nêu vị trí và mục đích của từng loại bia. Từ hai bia trước cổng nhắc lại nghĩa của hạ mã.",
      "short": "No. Le due stele all’ingresso invitavano a scendere da cavallo.",
      "full": "Hạ Mã significa «scendere da cavallo». Era un gesto di rispetto richiesto a tutti. Le ottantadue stele accanto al pozzo, invece, ricordano chi superò gli esami.",
      "bridge": "Seguiamo il percorso accanto al santuario fino alla porta Thái Học. Dopo aver incontrato i maestri, scopriamo dove studiavano gli allievi."
    },
    "blocks": [
      {
        "title": "Bia Hạ Mã → Tứ trụ · Nghi môn ngoại → Văn Miếu Môn · mặt ngoài → Văn Miếu Môn · mặt trong",
        "model": "Guardate le due stele Hạ Mã. Che cosa chiedevano a chi passava di qui? Alzate lo sguardo. Quali sono i due pilastri più alti? Guardate prima il nome della porta, poi il tetto. Riuscite a trovare i due draghi? Voltatevi un momento. Notate questa seconda coppia di draghi?",
        "develop": "Hạ Mã nghĩa là gì? Ai phải làm theo và vì sao? Hai trụ giữa và hai trụ ngoài khác nhau về độ cao và hình trang trí thế nào? Ba chữ trên cổng đọc thế nào? Nhìn lên mái và xuống hai bên lối đi thấy gì? Rồng đá phía trong có từ thời nào? Năm 1070 nói về đền hay cổng hiện tại?",
        "guest": "Anche un funzionario doveva scendere da cavallo?",
        "reply": "Sì, il gesto di rispetto era richiesto a tutti, ancora prima di entrare.",
        "keys": [
          "1",
          "1b",
          "1c",
          "1d"
        ]
      },
      {
        "title": "Sân Nhập Đạo → Cổng Đại Trung",
        "model": "Guardate prima a sinistra, poi a destra. Che cosa si ripete? Riuscite a distinguere le due carpe sul tetto?",
        "develop": "Từ sân đầu tiên, làm sao chỉ cho khách thấy sự đối xứng? Hai cổng bên tên gì? Đôi cá chép trên mái được làm từ chất liệu nào?",
        "guest": "Come riconosco la porta Đại Trung?",
        "reply": "Cercate le due carpe rivolte verso un vaso sul tetto. Sulla porta principale abbiamo visto dei draghi.",
        "keys": [
          "2",
          "2b"
        ]
      },
      {
        "title": "Sân Thành Đạt → Khuê Văn Các",
        "model": "Seguite con gli occhi i due sentieri laterali. Guardate la finestra circolare sopra i quattro pilastri del padiglione.",
        "develop": "Bí Văn và Súc Văn gợi hai phẩm chất nào của một bài văn? Vì sao không nên nói Khuê Văn Các có từ năm 1070?",
        "guest": "Anche il padiglione risale al 1070?",
        "reply": "Il 1070 riguarda il tempio. Per il padiglione Khuê Văn la data da ricordare è il 1805.",
        "keys": [
          "3",
          "3b"
        ]
      },
      {
        "title": "Giếng Thiên Quang → Vườn bia tiến sĩ",
        "model": "Guardate il riflesso del cielo nell’acqua. Osserviamo le iscrizioni senza toccare le pietre.",
        "develop": "Giếng có hình gì, mỗi cạnh dài bao nhiêu? Vì sao tên giếng gợi ánh sáng? 82 là số bia hay số người? Bia cho biết gì về từng người?",
        "guest": "Da dove posso cominciare se non leggo le iscrizioni?",
        "reply": "Cominci dalla disposizione. Individui il pozzo e le file di stele; poi le racconto che cosa registrano i nomi incisi.",
        "keys": [
          "4",
          "4b"
        ]
      },
      {
        "title": "Cổng Đại Thành → Sân Đại Bái → Bái Đường → Điện Đại Thành · điện thờ → Lối bên điện hướng tới Thái Học",
        "model": "Guardiamo i nomi dei due passaggi laterali. Fermiamoci qui per osservare i due lati del cortile. Questa è la sala in cui si svolgono le cerimonie. Al centro del santuario vediamo la statua di Confucio. Seguiamo il percorso aperto al pubblico.",
        "develop": "Hai cửa Kim Thanh và Ngọc Chấn gợi âm thanh mở đầu và kết thúc nào? Nếu đang đứng giữa sân, bạn sẽ mời khách nhìn sang hai phía như thế nào? Bái Đường có chức năng gì? Mời đoàn đứng thế nào để không cản lối? Ai được thờ ở giữa điện? Tứ Phối và Thập Triết gắn với ai? Nếu một bên đóng, bạn sẽ hướng dẫn cả đoàn đi thế nào?",
        "guest": "La porta Đại Thành e il santuario sono lo stesso edificio?",
        "reply": "No, hanno lo stesso nome. Oltre la porta attraversiamo il cortile e troviamo la sala delle cerimonie davanti al santuario.",
        "keys": [
          "5",
          "5b",
          "5c",
          "5d",
          "5e"
        ]
      }
    ],
    "aside": {
      "label": "Nếu đoàn ghé Hồ Văn · Phương Đình",
      "vi": "Hồ Văn nằm phía trước quần thể, tách với trục đi qua các sân. Giữa hồ là gò Kim Châu, nơi có Phương Đình. Xưa kia, các nho sĩ từng đến đây bình thơ văn. Nếu đoàn không ghé hồ, bạn có thể bắt đầu luôn ở bia Hạ Mã.",
      "it": "Davanti al complesso c’è un lago, Hồ Văn. Sul piccolo isolotto di Kim Châu sorge il padiglione Phương Đình. Un tempo gli studiosi si riunivano qui per discutere di poesia e letteratura. La nostra visita ai cortili inizia dalle due stele Hạ Mã."
    }
  },
  {
    "stage": "literature",
    "id": "academy",
    "title": "Quốc Tử Giám và khu Thái Học",
    "sources": [
      "vmStudy",
      "vmMap",
      "temple",
      "academy",
      "stelae"
    ],
    "guide": {
      "titles": [
        "Người thầy Chu Văn An",
        "Ba vị vua và ba dấu mốc",
        "Từ Hà Nội đến Huế"
      ],
      "brief": "Superata la porta Thái Học, guardate la sala anteriore e quella posteriore. Nel 1076 nacque l’Accademia imperiale. Qui si formavano gli studiosi. Nell’area Thái Học, ricostruita nel 2000, troviamo la statua del maestro Chu Văn An. Ripensate ora alle stele. Il primo esame che ricordano si tenne nel 1442, ma le prime pietre furono erette nel 1484. Perché secondo voi si volle conservare anche il nome del paese di ogni candidato? Prima di uscire, ritroviamo i padiglioni del tamburo e della campana.",
      "intro": "Eccoci alla porta Thái Học. Oltre la soglia guardate le due sale, una dietro l’altra. Che cosa si studiava qui?",
      "words": [
        [
          "l’allievo",
          "học trò"
        ],
        [
          "la stele incisa",
          "bia khắc chữ"
        ],
        [
          "trasferire la scuola",
          "chuyển trường sang nơi khác"
        ]
      ],
      "guest": "Il re che fondò il tempio è anche quello che fece erigere le prime stele?",
      "hint": "Chú ý hai họ Lý và Lê. Ghép đền, học viện, bia với từng vị vua.",
      "short": "No. Lý Thánh Tông fondò il tempio. Le prime stele risalgono al regno di Lê Thánh Tông.",
      "full": "Il tempio risale al 1070, sotto Lý Thánh Tông. Lý Nhân Tông istituì l’accademia nel 1076. Molto più tardi, nel 1484, Lê Thánh Tông fece erigere le prime stele.",
      "bridge": "Prima di lasciare il cortile ripensiamo alle parole degli studiosi. A Ba Đình ascolteremo la storia di un discorso pubblico."
    },
    "blocks": [
      {
        "title": "Cổng Thái Học",
        "model": "Eccoci alla porta Thái Học, dietro il santuario di Confucio. Guardate i tre vani e le ante di legno rosso. La porta assomiglia a quella che abbiamo attraversato per raggiungere il luogo delle cerimonie. Da questa soglia il nostro racconto cambia protagonista. Al posto del maestro che riceve un omaggio, proviamo a seguire uno studente che arriva a scuola.",
        "develop": "Ba mốc 1070, 1075, 1076 ứng với ba việc gì? Nối sang Sân Thái Học · Tiền đường · nhìn về Hậu đường.",
        "guest": "Il fondatore era lo stesso per entrambe le istituzioni?",
        "reply": "I due nomi si somigliano. Per il tempio ricordiamo Lý Thánh Tông, per l’accademia Lý Nhân Tông.",
        "keys": [
          "1"
        ]
      },
      {
        "title": "Sân Thái Học → Tiền đường",
        "model": "Siamo sul sito dell’antica accademia. A quando risalgono gli edifici che vediamo? Questa sala continua a ospitare incontri dedicati alla cultura.",
        "develop": "Tại sao trường có gốc từ thế kỷ XI lại có công trình năm 2000? Tiền đường được dùng vào việc gì? Những mốc tu sửa nào gắn với trường xưa?",
        "guest": "Queste travi sono del secolo undicesimo?",
        "reply": "La fondazione dell’accademia risale al 1076. L’area Thái Học che stiamo osservando fu ricostruita nel 2000.",
        "keys": [
          "2",
          "2b"
        ]
      },
      {
        "title": "Hậu đường · tầng dưới",
        "model": "Cominciamo il racconto con una persona, prima di nominare i sovrani. Nella sala posteriore dell’area Thái Học, al livello inferiore, si trova la statua di Chu Văn An. Fu Tư Nghiệp del Quốc Tử Giám, un incarico di direzione nell’accademia. Accanto alla figura del maestro viene raccontata la storia dell’istruzione e degli esami. A chi ci chiede che cosa significhi il titolo vietnamita risponderei così: immaginate qualcuno il cui compito riguarda la formazione degli studiosi e la vita della scuola. Ora pensate a un insegnante che ricordate ancora. Quale suo gesto vi è rimasto, anche dopo aver dimenticato la data dell’esame?",
        "develop": "Tư Nghiệp là chức gì? Chuyện nào cho thấy tính cách Chu Văn An? Nối sang Hậu đường · tầng trên.",
        "guest": "Chi è il maestro ricordato al piano inferiore?",
        "reply": "È Chu Văn An. Tra i suoi allievi ci furono anche due principi.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Hậu đường · tầng trên → Tầng trên · chuyện khoa thi",
        "model": "Al piano superiore si ricordano tre sovrani. Pensiamo a un candidato che non vide mai il proprio nome inciso sulla stele.",
        "develop": "Ba vị vua gắn với việc lập đền, lập trường và dựng bia là ai? Nguyễn Trực đỗ năm nào và bia được dựng sau bao nhiêu năm?",
        "guest": "Come può una stele ricordare un esame precedente alla sua costruzione?",
        "reply": "Come una targa commemorativa, può registrare a distanza di tempo il nome di una persona e il risultato di un evento.",
        "keys": [
          "4",
          "4b"
        ]
      },
      {
        "title": "Trở lại sân Thái Học → Lầu Trống và Lầu Chuông → Lối ra khu Thái Học",
        "model": "Ritroviamoci nel cortile e ripensiamo alla storia della scuola. Riuscite a trovare il tamburo e la campana sulla pianta? Ritroviamoci vicino al cartello dell’uscita aperta.",
        "develop": "Năm 1802 điều gì chuyển đi và điều gì còn lại tại Hà Nội? Sau nhà Thái Học, hai công trình nào được đánh dấu trên sơ đồ? Bạn sẽ kiểm tra gì trước khi báo điểm hẹn cho đoàn?",
        "guest": "Posso paragonare l’accademia a un’università di oggi?",
        "reply": "Il paragone aiuta a capire l’importanza degli studi. Per i corsi e i titoli moderni serve però cautela: siamo in un contesto diverso.",
        "keys": [
          "5",
          "5b",
          "5c"
        ]
      }
    ]
  },
  {
    "stage": "hochiminh",
    "id": "square",
    "title": "Quảng trường Ba Đình",
    "sources": [
      "bdView",
      "badinh"
    ],
    "guide": {
      "titles": [
        "Căn phòng ở 48 Hàng Ngang",
        "Trình tự ngày 2 tháng 9",
        "Chiếc ấn trước đám đông"
      ],
      "brief": "Guardate l’asta della bandiera in mezzo alla piazza. Per capire questa piazza, partiamo da una casa nel Quartiere Antico. Al numero 48 di via Hàng Ngang, Hồ Chí Minh preparò la Dichiarazione d’indipendenza. Il 2 settembre 1945 la lesse qui, in piazza Ba Đình. Dopo la lettura, il governo provvisorio prestò giuramento. Immaginate il passaggio dal silenzio di una stanza alla voce di una persona davanti a una folla.",
      "intro": "Siamo in piazza Ba Đình. Guardate l’asta della bandiera e il mausoleo. Quale dei due vi aiuta a orientarvi?",
      "words": [
        [
          "la dichiarazione",
          "bản tuyên ngôn"
        ],
        [
          "prestare giuramento",
          "tuyên thệ"
        ],
        [
          "il sigillo",
          "con dấu, ấn"
        ]
      ],
      "guest": "Che cosa successe subito dopo la lettura?",
      "hint": "Kể theo trình tự buổi lễ. Tách nơi soạn thảo và nơi công bố.",
      "short": "Il governo provvisorio prestò giuramento.",
      "full": "Prima ci fu il saluto alla bandiera, poi la lettura della Dichiarazione. Subito dopo, il governo provvisorio prestò giuramento davanti alla folla.",
      "bridge": "Ora guardate il mausoleo. Nel 1945, quando fu letta la Dichiarazione, questo edificio non c’era ancora."
    },
    "blocks": [
      {
        "title": "Đường Hùng Vương · toàn cảnh",
        "model": "Siamo lungo via Hùng Vương. Da questo punto fermo scegliamo due riferimenti, l’asta della bandiera in mezzo alla piazza e la facciata del mausoleo. Oggi siamo ad Hanoi, ma il nome Ba Đình ricorda un luogo in un’altra provincia, Thanh Hóa.",
        "develop": "Tên Ba Đình bắt nguồn từ Hà Nội hay Thanh Hóa? Nối sang Cột cờ · liên hệ 48 Hàng Ngang.",
        "guest": "Quando dite Ba Đình, intendete proprio l’edificio davanti a noi?",
        "reply": "In questo momento vi parlo della piazza. L’edificio che si affaccia sulla piazza sarà una tappa distinta.",
        "keys": [
          "1"
        ]
      },
      {
        "title": "Cột cờ · kể tại chỗ về 48 Hàng Ngang",
        "model": "Restiamo qui e pensiamo al numero 48 di via Hàng Ngang, nel Quartiere Antico. In quella casa Hồ Chí Minh preparò il testo della Dichiarazione d’indipendenza. Che differenza c’è fra scrivere in una stanza e parlare davanti a una piazza piena di gente?",
        "develop": "48 Hàng Ngang và Ba Đình liên quan thế nào tới cùng một văn kiện? Nối sang Khoảng sân · lễ đài năm 1945.",
        "guest": "La Dichiarazione fu scritta in questa piazza?",
        "reply": "Hồ Chí Minh la preparò al numero 48 di via Hàng Ngang, nel Quartiere Antico. Poi la lesse qui.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Khoảng sân · lễ đài năm 1945",
        "model": "Torniamo con lo sguardo allo spazio aperto. Immaginate una tribuna e una folla al posto della scena di oggi. Nel 1945 il mausoleo che vedete non c’era ancora. Qui nacque la Repubblica Democratica del Vietnam.",
        "develop": "Ai đọc Tuyên ngôn, khi nào và nước nào ra đời? Nối sang Cùng vị trí · lễ chuyển giao được thuật lại.",
        "guest": "Fu soltanto un discorso individuale?",
        "reply": "Il discorso ebbe un autore preciso, ma la cerimonia comprendeva anche il pubblico e il giuramento del governo provvisorio.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Cùng vị trí · lễ chuyển giao được thuật lại",
        "model": "Qui a Ba Đình, Trần Huy Liệu raccontò al pubblico come erano stati consegnati il sigillo e la spada. La folla poté vedere gli oggetti. La cerimonia di consegna era già avvenuta.",
        "develop": "Tại Ba Đình, Trần Huy Liệu thuật lại việc gì? Có phải đây là nơi bàn giao ban đầu? Nối sang Ô cỏ · hướng nhìn sang Lăng.",
        "guest": "La consegna del sigillo avvenne qui?",
        "reply": "Il pubblico di Ba Đình ne ascoltò il racconto e vide gli oggetti. La consegna era già avvenuta.",
        "keys": [
          "4"
        ]
      },
      {
        "title": "Ô cỏ · hướng nhìn sang Lăng",
        "model": "Torniamo alla fotografia che abbiamo davanti agli occhi oggi. Guardate la regolarità con cui sono disposte le superfici verdi. Il portale turistico di Hanoi suggerisce un’immagine molto vietnamita per descriverle. Pensate al cortile della casa comune di un villaggio e alle stuoie che si stendono a terra quando molte persone hanno bisogno di sedersi insieme. È un paragone visivo che mi piace perché riporta uno spazio dalle dimensioni così grandi a una scena di vita familiare.",
        "develop": "Vì sao có nhiều mốc 2/9 ở Ba Đình? Khép phần tham quan và hẹn lại đoàn.",
        "guest": "Allora il mausoleo esisteva già durante la proclamazione?",
        "reply": "No. La dichiarazione appartiene al 1945. La costruzione del mausoleo fa parte di una storia successiva.",
        "keys": [
          "5"
        ]
      }
    ]
  },
  {
    "stage": "hochiminh",
    "id": "mausoleum",
    "title": "Lăng Chủ tịch Hồ Chí Minh",
    "sources": [
      "bdView",
      "badinh",
      "mausoleum"
    ],
    "guide": {
      "titles": [
        "Vật liệu và cây từ nhiều miền",
        "Khởi công và khánh thành",
        "Từ nơi tưởng niệm đến nơi ở"
      ],
      "brief": "Dalla piazza osserviamo la base, le colonne e il tetto. La piazza e il mausoleo raccontano due momenti diversi. Qui fu letta la Dichiarazione del 1945. I lavori per il mausoleo iniziarono il 2 settembre 1973. L’edificio fu inaugurato il 29 agosto 1975. Oggi qui si rende omaggio a Hồ Chí Minh. Anche i materiali e le piante donati da varie regioni ci parlano di questo legame. Se possiamo entrare, manteniamo il silenzio e non scattiamo fotografie.",
      "intro": "Dalla piazza si vede il mausoleo di Hồ Chí Minh. Osservate la facciata e poi gli alberi. Anche il verde ci racconta una storia.",
      "words": [
        [
          "il cantiere",
          "công trường"
        ],
        [
          "inaugurare",
          "khánh thành"
        ],
        [
          "donare una pianta",
          "tặng cây"
        ]
      ],
      "guest": "Da quale regione viene proprio quest’albero?",
      "hint": "Phân biệt thông tin về sự đóng góp nói chung với xuất xứ một cây cụ thể.",
      "short": "Per questo albero devo verificare. Ci furono donazioni da molte parti del Vietnam.",
      "full": "Sappiamo che persone di diverse regioni donarono materiali e piante. Per sapere da dove proviene questo albero in particolare, cerchiamo una targhetta o chiediamo al personale.",
      "bridge": "Qui si viene a rendere omaggio a Hồ Chí Minh. Alla casa su palafitte parleremo della sua vita quotidiana."
    },
    "blocks": [
      {
        "title": "Từ quảng trường · bệ, cột, mái",
        "model": "Osserviamo il mausoleo dal lato della piazza. Prima viene l’impressione d’insieme: un volume compatto, file di elementi verticali, una facciata che si legge anche da lontano. Poi possiamo scegliere un dettaglio e descriverlo. Da guida mi interessa distinguere quello che ciascuno vede da quello che ciascuno prova. Se a voi l’edificio sembra solenne, quale sua caratteristica vi dà questa impressione?",
        "develop": "Có thể chỉ ba phần nào của công trình từ xa? Nối sang Mặt trước · hình dung bản thiết kế.",
        "guest": "Perché lo descrive prima da lontano?",
        "reply": "Da qui si vede il rapporto con la piazza. Avvicinandoci potremo concentrare lo sguardo su un solo particolare.",
        "keys": [
          "1"
        ]
      },
      {
        "title": "Cùng vị trí · nhìn mặt trước và hình dung bản thiết kế",
        "model": "Scegliete una colonna della facciata e seguitene il contorno come se aveste una matita in mano. Quanto può cambiare l’aspetto di un monumento già sulla carta? Ventiquattro proposte furono esposte al pubblico.",
        "develop": "Người dân đóng góp ý kiến thiết kế bằng cách nào? Nối sang Từ nền lên mái · mốc thi công.",
        "guest": "Tutte le proposte furono presentate al pubblico?",
        "reply": "Furono esposte ventiquattro proposte tra le molte ricevute.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Cùng vị trí · từ nền lên mái, mốc thi công",
        "model": "Se avete in mente la data del discorso del 1945, mettete per un momento fra parentesi quella scena. Per l’edificio davanti a noi prendiamo un altro punto di partenza: i lavori di costruzione cominciarono il 2 settembre 1973. L’inaugurazione ebbe luogo il 29 agosto 1975. È utile immaginare due fotografie con una didascalia ciascuna. La prima segna l’apertura del cantiere, la seconda la cerimonia a lavori conclusi. Quando qualcuno domanda «Quanto è antico questo luogo?», potete rispondere con un’altra breve domanda: vi interessa la storia della piazza o il periodo in cui venne costruito il mausoleo?",
        "develop": "Vì sao 1973 và 1975 đều đúng khi nói về Lăng? Nối sang Dòng chữ · vật liệu bên trong.",
        "guest": "Il 1973 è l’anno dell’inaugurazione?",
        "reply": "Nel 1973 cominciarono i lavori. L’inaugurazione ebbe luogo il 29 agosto 1975.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Đứng ngoài Lăng · dòng chữ và câu chuyện vật liệu",
        "model": "Partiamo dalle lettere sulla facciata. Vi parlerò anche dei materiali delle sale interne mentre siamo ancora qui all’aperto. Così, se sarà possibile entrare, potremo farlo in silenzio. Le lettere sono in giada di Cao Bằng.",
        "develop": "Chữ trên mặt chính và hai lá cờ bên trong gắn với hai tỉnh nào? Nối sang Hàng tre · dặn đoàn trước khi viếng.",
        "guest": "Ci garantisce che entreremo dopo la spiegazione?",
        "reply": "Controllo le indicazioni di oggi. Intanto vi propongo di osservare la facciata e di collocare l’inaugurazione sulla nostra linea del tempo.",
        "keys": [
          "4"
        ]
      },
      {
        "title": "Hàng tre · dặn đoàn trước khi viếng",
        "model": "Fermiamoci a lato, dove ci è consentito aspettare. Se oggi si può entrare, seguiamo le istruzioni del personale. All’interno restiamo in silenzio e non scattiamo fotografie. Prima di metterci in fila fissiamo un punto d’incontro per l’uscita. Se la visita è solo esterna, possiamo concluderla qui, osservando il verde attorno all’edificio.",
        "develop": "Nếu chỉ được đứng bên ngoài bạn kể gì? Khi vào cần nhắc khách điều gì? Khép phần tham quan và hẹn lại đoàn.",
        "guest": "Che cosa aggiunge la casa alla visita del mausoleo?",
        "reply": "Cambiano le domande: qui ricordiamo una figura pubblica, alla casa possiamo chiederci come si organizzavano lavoro e vita quotidiana.",
        "keys": [
          "5"
        ]
      }
    ]
  },
  {
    "stage": "hochiminh",
    "id": "stilt-house",
    "title": "Nhà sàn Bác Hồ",
    "sources": [
      "house54",
      "badinh",
      "home"
    ],
    "guide": {
      "titles": [
        "Chiếc bàn và điện thoại",
        "Hai góc nhìn trên bộ tem",
        "Từ đồ vật đến giai đoạn 1958–1969"
      ],
      "brief": "Dopo la Casa 54, il presidente si trasferì nella casa di legno presso lo stagno. Hồ Chí Minh visse e lavorò in questa casa dal 1958 al 1969. Al piano inferiore si tenevano le riunioni. Pensate al tavolo attorno al quale si sedevano i partecipanti. Al piano superiore c’erano lo studio e la camera da letto. Se allarghiamo lo sguardo vediamo il giardino e lo stagno. Quale particolare scegliereste per una cartolina?",
      "intro": "Nel giardino della residenza presidenziale distinguiamo la Casa 54 dalla casa su palafitte. Guardate verso lo stagno. Vedete la casa di legno?",
      "words": [
        [
          "la casa su palafitte",
          "nhà sàn"
        ],
        [
          "lo studio",
          "phòng làm việc"
        ],
        [
          "il francobollo",
          "con tem"
        ]
      ],
      "guest": "Perché sul francobollo si vede una stanza e non tutta la casa?",
      "hint": "Cho khách hình dung hai cỡ hình của bộ tem năm 2023, rồi gợi chuyện về con người.",
      "short": "Il francobollo mostra Hồ Chí Minh al lavoro. Sul foglietto si vede anche il giardino.",
      "full": "La serie del 2023 offre due punti di vista. Sul francobollo entriamo idealmente nello studio, sul foglietto vediamo la casa, il giardino e lo stagno. Voi quale immagine scegliereste?",
      "bridge": "Tenete a mente i sostegni di questa casa. Alla prossima tappa cercheremo un unico pilastro di pietra."
    },
    "blocks": [
      {
        "title": "Khu Phủ Chủ tịch · Nhà 54 → Bên ao cá · nhìn Nhà sàn",
        "model": "Cominciamo dalla storia della Casa 54. Dalla parte dello stagno, cercate la casa di legno fra gli alberi.",
        "develop": "Bác sống ở Nhà 54 trong khoảng thời gian nào? Nếu tuyến không đi qua nhà, bạn sẽ nói ra sao? Ai thiết kế và mẫu nhà gợi nhớ vùng nào?",
        "guest": "Perché dite «su palafitte» se intorno c’è anche un giardino?",
        "reply": "Il termine descrive il modo in cui la casa si solleva sui sostegni. Per capirlo basta osservare la struttura.",
        "keys": [
          "1",
          "1b"
        ]
      },
      {
        "title": "Mái ngói · chuyện người dựng nhà",
        "model": "Il diciassette maggio del 1958, per l’inaugurazione della casa, Hồ Chí Minh invitò l’architetto e le persone che avevano lavorato alla costruzione a un piccolo rinfresco. Se dovessimo immaginare quella giornata partendo soltanto da un calendario degli avvenimenti ufficiali, avremmo una data, un luogo e il nome del presidente. Per conoscere una parte molto più personale della giornata abbiamo la fortuna di poter seguire il ricordo di un uomo che si trovava qui.",
        "develop": "Ông Mai Xuân Khiêm nhớ gì về ngày 17/5/1958? Nối sang Gầm sàn · bàn họp và điện thoại.",
        "guest": "Questa è una casa costruita dopo la sua morte per ricordarlo?",
        "reply": "Fu la casa in cui visse e lavorò. Il periodo documentato che ci interessa va dal 1958 al 1969.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Gầm sàn · bàn họp và điện thoại",
        "model": "Dal percorso riservato ai visitatori, abbassiamo ora lo sguardo dal tetto al grande tavolo. Come si poteva lavorare in uno spazio così aperto? Al piano inferiore si tenevano le riunioni.",
        "develop": "Vì sao khoảng trống tầng dưới được coi là phòng làm việc? Nối sang Nhìn lên gác · hai phòng và giá sách.",
        "guest": "Sappiamo che cosa fu deciso proprio a quel tavolo un certo giorno?",
        "reply": "Conosciamo la funzione dello spazio. Per una riunione specifica occorrerebbe controllare un documento che la descriva.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Nhìn lên gác · hai phòng và giá sách",
        "model": "Seguiamo la scala con gli occhi, rimanendo sul percorso aperto al pubblico. Anche se da qui non riuscite a vedere l’interno, potete immaginare il piano superiore diviso in due ambienti. La libreria separava lo studio dalla camera da letto.",
        "develop": "Giá sách có hai công dụng nào? Bảo tàng kể gì về ngăn trên cùng? Nối sang Vườn và ao · nhìn lại toàn cảnh.",
        "guest": "Lo studio e la sala per riunirsi erano sullo stesso piano?",
        "reply": "Lo studio era al piano superiore; lo spazio per le riunioni si trovava sotto. Il percorso ci aiuta a ricordare la differenza.",
        "keys": [
          "4"
        ]
      },
      {
        "title": "Vườn và ao · nhìn lại toàn cảnh",
        "model": "Prima di lasciare il giardino ritroviamoci sul percorso indicato, senza bloccare il passaggio. Guardiamo insieme lo stagno, gli alberi e la casa. Guardando il foglietto filatelico del 2023 si riconoscono la casa, il giardino e lo stagno. Quale particolare scegliereste per un francobollo?",
        "develop": "Hình trên tem khác hình trên khối tem ở điểm nào? Khép phần tham quan và hẹn lại đoàn.",
        "guest": "Anche la pagoda era un’abitazione?",
        "reply": "No. Il paragone riguarda i materiali e i sostegni. La pagoda ci introduce a una funzione religiosa e a un’immagine simbolica.",
        "keys": [
          "5"
        ]
      }
    ]
  },
  {
    "stage": "hochiminh",
    "id": "one-pillar",
    "title": "Chùa Một Cột",
    "sources": [
      "lotusPool",
      "pillar",
      "foundation"
    ],
    "guide": {
      "titles": [
        "Một trụ đá và dáng sen",
        "Hai năm 1954 và 1955",
        "Ảnh tư liệu và mô hình thời Lý"
      ],
      "brief": "Dal cortile di Diên Hựu guardiamo lo stagno Linh Chiểu. Un solo pilastro di pietra sostiene la struttura in legno. La forma ricorda un fiore di loto, simbolo di purezza nella tradizione buddista. Le origini della pagoda risalgono al 1049, sotto il re Lý Thái Tông. Dopo i danni del 1954, la pagoda fu ricostruita nel 1955. Guardate ancora il pilastro. Quale parte del fiore vi fa venire in mente?",
      "intro": "Dal cortile della pagoda Diên Hựu guardate lo stagno Linh Chiểu. Seguite il pilastro di pietra dal basso verso l’alto. Che fiore vi ricorda la forma del padiglione?",
      "words": [
        [
          "il pilastro",
          "trụ"
        ],
        [
          "il fiore di loto",
          "hoa sen"
        ],
        [
          "la ricostruzione",
          "việc phục dựng"
        ]
      ],
      "guest": "Se la pagoda risale al 1049, anche il legno è di quell’epoca?",
      "hint": "Phân biệt tuổi di tích, mốc phục dựng và tuổi từng bộ phận.",
      "short": "Il 1049 è la data di fondazione. La pagoda fu ricostruita nel 1955.",
      "full": "Nel 1049 il re Lý Thái Tông fece costruire la pagoda. Dopo i danni del 1954 ci fu la ricostruzione del 1955. Per datare quel pezzo di legno serve la documentazione del restauro.",
      "bridge": "Ritroveremo l’acqua anche a Trấn Quốc. Lì sarà il lago a darci la prima chiave per capire il luogo."
    },
    "blocks": [
      {
        "title": "Sân chùa Diên Hựu → Bờ hồ Linh Chiểu · toàn cảnh",
        "model": "Benvenuti nel cortile di Diên Hựu. Dalla riva dello stagno cercate il sostegno di pietra.",
        "develop": "Diên Hựu có nghĩa gì? Tên ấy chỉ toàn bộ chùa hay một bộ phận? Một Cột, Diên Hựu và Liên Hoa Đài có phải ba ngôi chùa khác nhau?",
        "guest": "Qual è il dettaglio che dà il nome alla pagoda?",
        "reply": "È il pilastro singolo. Seguendolo con lo sguardo capiamo come la parte superiore si dispone sull’acqua.",
        "keys": [
          "1",
          "1b"
        ]
      },
      {
        "title": "Bên hồ · đài sen và giấc mơ",
        "model": "Siamo nell’undicesimo secolo, durante il regno di Lý Thái Tông. La data che gli studi sulla pagoda associano alla sua fondazione è il 1049. Per raccontarvi perché assunse questa forma così particolare, entriamo invece nel mondo della leggenda. Esistono diverse versioni del sogno del sovrano. In una di queste, durante il sonno il re vide Quan Âm, la figura che nella tradizione buddista è associata alla compassione. Quan Âm lo guidò verso un loto. Al suo risveglio il re raccontò ciò che aveva visto.",
        "develop": "Phần nào là niên đại, phần nào là truyền thuyết? Nối sang Chân cột · khung gỗ · mái cong.",
        "guest": "È davvero costruita con la forma esatta di ogni petalo?",
        "reply": "Il paragone riguarda la figura d’insieme. Il legno e la pietra compongono un’immagine che richiama il loto.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Chân cột · khung gỗ · mái cong",
        "model": "Cominciamo dalla superficie della vasca. Il bordo disegna un perimetro quadrato. Al centro si vede una colonna dalla sezione circolare. Da lontano sembra una linea continua, ma la descrizione architettonica del complesso ci dà un’informazione che si coglie con difficoltà dal percorso di visita. Due elementi di pietra sono stati uniti per formare il pilastro. È un piccolo segreto del nome. Possiamo avere un unico sostegno centrale anche se la pietra che lo compone è stata lavorata in più parti.",
        "develop": "Một cột có đồng nghĩa với một khối đá nguyên không? Nối sang Cùng vị trí · chuông Quy Điền trong sử liệu.",
        "guest": "Il legno che vediamo oggi è sicuramente quello del 1049?",
        "reply": "Il 1049 indica la fondazione. Per datare una singola parte della struttura servono informazioni specifiche sui restauri.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Cùng vị trí · chuông Quy Điền trong sử liệu",
        "model": "Restiamo sul bordo dello stesso specchio d’acqua. Per la prossima parte ci aiuteremo con le parole di un’iscrizione. Non cercate una grande campana accanto alla scala. La sua storia ci porta nel paesaggio del passato. Il nome della campana Quy Điền ricorda un campo con molte tartarughe.",
        "develop": "Vì sao quả chuông lại mang tên Quy Điền? Nối sang Góc nhìn toàn đài · lối ra.",
        "guest": "Possiamo vedere qui la campana Quy Điền?",
        "reply": "Vi sto raccontando la sua storia. Qui possiamo osservare il padiglione sullo stagno.",
        "keys": [
          "4"
        ]
      },
      {
        "title": "Góc nhìn toàn đài · lối ra",
        "model": "Una fotografia può rispondere anche a una domanda più difficile: «L’edificio è sempre rimasto così?». Nelle immagini presentate in una mostra al Museo di Belle Arti del Vietnam si vedevano, fra l’altro, la pagoda danneggiata nel 1954 e la ricostruzione del 1955 a cura dell’architetto Nguyễn Bá Lăng. In una visita possiamo mettere idealmente quelle immagini una accanto all’altra. Una ci parla di una perdita, l’altra del lavoro necessario per restituire la forma all’edificio. Per datare il singolo pezzo di legno che ci sta davanti occorrerebbe però una scheda di restauro. Per raccontare il passaggio fra i due anni abbiamo già un buon punto di partenza.",
        "develop": "Vì sao không thể nói toàn bộ phần gỗ hiện tại có từ năm 1049? Khép phần tham quan và hẹn lại đoàn.",
        "guest": "Ritroveremo la stessa forma alla prossima pagoda?",
        "reply": "Ritroveremo l’acqua accanto a un luogo di culto. Per la prossima tappa osserviamo prima il paesaggio e poi la storia della sua posizione.",
        "keys": [
          "5"
        ]
      }
    ]
  },
  {
    "stage": "tranquoc",
    "id": "tran-quoc",
    "title": "Chùa Trấn Quốc",
    "sources": [
      "westlake",
      "river"
    ],
    "guide": {
      "titles": [
        "Món quà từ Ấn Độ",
        "Một chiếc lá trong chuyến thăm",
        "Ba niên đại ở Trấn Quốc"
      ],
      "brief": "Dalla strada Thanh Niên osserviamo l’isola. Raggiungiamo il portale. Se il percorso è aperto, osserviamo il giardino delle torri e la grande torre a undici piani del 1998. Dal cortile seguiamo l’asse delle tre sale. L’albero della Bodhi fu un dono del presidente indiano nel 1959. Ritroviamoci fuori dal cancello.",
      "intro": "Dalla strada Thanh Niên guardate l’isola di Kim Ngư sul Lago dell’Ovest. Ecco la pagoda Trấn Quốc. Fermiamoci vicino alla porta, senza bloccare il passaggio.",
      "words": [
        [
          "un isolotto",
          "một đảo nhỏ"
        ],
        [
          "un dono",
          "một món quà"
        ],
        [
          "la torre a undici piani",
          "tháp mười một tầng"
        ]
      ],
      "guest": "Che legame c’è tra questo albero e l’India?",
      "hint": "Nhắc người tặng, người nhận và năm tặng. Không lấy năm tặng làm tuổi cây.",
      "short": "Nel 1959 il presidente indiano Rajendra Prasad donò l’albero a Hồ Chí Minh.",
      "full": "Nel 1959 il presidente dell’India, Rajendra Prasad, offrì a Hồ Chí Minh un albero della Bodhi. Quella data ci parla di un incontro fra due Paesi. Le origini della pagoda sono molto più antiche.",
      "bridge": "Lasciamo la quiete della pagoda. Nel Quartiere Antico proveremo a capire un mestiere dal nome di una via."
    },
    "blocks": [
      {
        "title": "Đường Thanh Niên · nhìn ra Hồ Tây",
        "model": "Prima di entrare, osserviamo l’isola dalla strada.",
        "develop": "Khai Quốc và Trấn Quốc gợi hai ý gì?",
        "guest": "Quindi siamo sul lago Hoàn Kiếm?",
        "reply": "Siamo sul Lago dell’Ovest, chiamato Hồ Tây. Hoàn Kiếm è un altro lago della nostra visita.",
        "keys": [
          "1"
        ]
      },
      {
        "title": "Đảo Kim Ngư · tam quan",
        "model": "Alla porta, guardiamo come il lago circonda la pagoda.",
        "develop": "Vì sao chùa ở bên hồ mà lịch sử lại bắt đầu bên sông?",
        "guest": "La pagoda ha soltanto sei secoli?",
        "reply": "«Sesto secolo» indica un periodo della storia. Non significa «sei secoli fa». La fondazione è molto più antica.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Vườn tháp → Bảo tháp 11 tầng",
        "model": "Quali differenze notate fra le torri? Fra le torri cercate quella con il loto in cima.",
        "develop": "Vì sao không thể gán cùng một niên đại cho tất cả các tháp? Mốc 1998 gắn với phần nào? Vì sao không dùng mốc đó cho cả chùa?",
        "guest": "Allora di che anno è esattamente quella torre?",
        "reply": "Secondo l’Agenzia di stampa vietnamita, la torre a undici piani risale al 1998. Le origini della pagoda, invece, risalgono al sesto secolo.",
        "keys": [
          "4a",
          "4"
        ]
      },
      {
        "title": "Sân chùa · ba nếp nhà",
        "model": "Dal cortile seguiamo l’asse delle tre sale.",
        "develop": "Ba nếp nhà nào nối với nhau thành mặt bằng chữ Công?",
        "guest": "Perché la pianta delle tre sale ricorda una I maiuscola?",
        "reply": "La sala dell’incenso collega la sala anteriore al santuario. In pianta le tre sale ricordano il carattere Công.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Cây bồ đề → Trở ra tam quan",
        "model": "Prima di uscire, fermiamoci vicino all’albero della Bodhi. Ci aspettiamo fuori, di lato.",
        "develop": "1959 là năm tặng cây hay năm lập chùa? Ai tặng ai? Bạn sẽ mời khách tập hợp ở đâu để không cản lối lễ?",
        "guest": "Se qualcuno sta pregando, dove ci dà la spiegazione?",
        "reply": "Ci fermiamo in disparte dove è consentito e lasciamo libero il passaggio. Da lì possiamo continuare a osservare il paesaggio.",
        "keys": [
          "5",
          "5b"
        ]
      }
    ]
  },
  {
    "stage": "oldquarter",
    "id": "hang-bac",
    "title": "Phố cổ và phố Hàng Bạc",
    "sources": [
      "silverAxis",
      "silverHall",
      "silver",
      "streets"
    ],
    "guide": {
      "titles": [
        "Ba công dụng của bạc",
        "Làng nghề và bàn tay người thợ",
        "Cách hỏi xuất xứ ở cửa hàng"
      ],
      "brief": "Dalla parte di Hàng Mắm, leggete la targa della via. Il nome Hàng Bạc ricorda l’argento. Un tempo qui si fondeva il metallo, si realizzavano gioielli e si cambiava denaro. Anche altre vie ci raccontano un mestiere. Hàng Đồng richiama il rame e Lò Rèn il lavoro del fabbro. Scegliete un oggetto in vetrina. Che cosa vorreste chiedere all’artigiano che l’ha realizzato? Al numero 42 troviamo la casa comune Kim Ngân. Proseguiamo verso Hàng Ngang e Hàng Đào.",
      "intro": "Leggete con me il nome della via, Hàng Bạc. Bạc significa argento. Che cosa vi viene in mente quando pensate a questo metallo?",
      "words": [
        [
          "l’argentiere",
          "thợ bạc"
        ],
        [
          "fondere l’argento",
          "nấu chảy bạc"
        ],
        [
          "il cambio di moneta",
          "việc đổi tiền"
        ]
      ],
      "guest": "Qui si facevano solo gioielli o si poteva anche cambiare denaro?",
      "hint": "Kể ba hoạt động từng có ở phố. Dùng thì quá khứ để tránh hứa dịch vụ hiện nay.",
      "short": "Qui un tempo si poteva anche cambiare denaro.",
      "full": "In questa via si fondeva l’argento, si facevano gioielli e si cambiava denaro. Per capire che cosa produce oggi una singola bottega possiamo chiedere direttamente a chi ci lavora.",
      "bridge": "Qui un nome ci ha raccontato un mestiere. Sul lago Hoàn Kiếm sarà il nome a introdurre una leggenda."
    },
    "blocks": [
      {
        "title": "Phía Hàng Mắm · biển phố Hàng Bạc",
        "model": "Dalla parte di Hàng Mắm leggiamo insieme il nome della via. Bạc significa argento. Che cosa ci dice questa parola sui mestieri di un tempo? Guardate ora le vetrine senza fermarvi davanti alle porte. Lungo la strada cercheremo il numero quarantadue.",
        "develop": "Hàng Bạc, Hàng Đồng và Lò Rèn gợi nghề nào? Nối sang Tủ hàng · ba nghề xưa.",
        "guest": "Basta leggere il nome per sapere che cosa vende ogni negozio?",
        "reply": "Il nome suggerisce una storia comune. Per ogni bottega guardiamo ciò che espone o chiediamo a chi ci lavora.",
        "keys": [
          "1"
        ]
      },
      {
        "title": "Tủ hàng · ba nghề xưa",
        "model": "Facciamo un piccolo esperimento davanti al nome della strada. Se dico «argento», qual è il primo oggetto che vi viene in mente? Un anello è una risposta comune. Eppure nella storia di Hàng Bạc si incontravano la fusione dell’argento, la produzione di gioielli e il cambio di moneta. In un unico luogo il metallo poteva essere materia da lavorare, ornamento da indossare o mezzo di scambio. Per distinguere i tre usi, immaginate tre persone che arrivano in strada con bisogni diversi. C’è chi cerca un artigiano, chi vuole un regalo e chi deve cambiare denaro. Lo stesso nome sulla targa accompagna tre visite assai diverse.",
        "develop": "Ba nhu cầu nào từng đưa khách đến Hàng Bạc? Nối sang Mặt tiền phố nghề · quê người thợ.",
        "guest": "Come sappiamo che questo bracciale è fatto proprio qui?",
        "reply": "Lo possiamo chiedere al negoziante. Il legame storico con il mestiere da solo non documenta l’origine di un singolo pezzo.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Mặt tiền phố nghề · quê người thợ",
        "model": "Come si forma un mestiere capace di dare un nome a una via? Un servizio della radio vietnamita raccoglie un racconto locale che collega la corporazione di Thăng Long agli artigiani di Châu Khê, Đồng Xâm e Định Công. Pensate a ciò che una persona porta con sé quando lascia un villaggio per lavorare in città. Alcune cose entrano in una borsa: un attrezzo, un campione, un oggetto già finito. Altre viaggiano con le mani: un movimento imparato da un maestro, l’occhio che riconosce un difetto. È una maniera concreta di parlare di trasmissione di un sapere. Quali gesti vorreste vedere per capire come nasce un bracciale?",
        "develop": "Vì sao câu chuyện về phố phải bắt đầu từ các làng nghề? Nối sang Số 42 Hàng Bạc · đình Kim Ngân.",
        "guest": "Dobbiamo cercare l’argento in via Hàng Đồng?",
        "reply": "Per la nostra storia dell’argento il riferimento è Hàng Bạc. Hàng Đồng ci offre un confronto perché il nome richiama il rame.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Số 42 Hàng Bạc · đình Kim Ngân",
        "model": "Siamo al numero 42 di via Hàng Bạc. Spostiamoci di lato per lasciare libero l’ingresso. Anche se la porta è chiusa, il nome Kim Ngân ci permette di passare dalle botteghe dei singoli artigiani a un luogo della comunità. La casa comune ricorda i fondatori del mestiere.",
        "develop": "Đình Kim Ngân bổ sung điều gì mà các tủ hàng không kể được? Nối sang Hướng Hàng Ngang – Hàng Đào · điểm hẹn.",
        "guest": "Perché ci fermiamo proprio al numero quarantadue?",
        "reply": "Qui si trova la casa comune Kim Ngân. È un luogo che ci aiuta a ricordare la comunità degli artigiani.",
        "keys": [
          "4"
        ]
      },
      {
        "title": "Hướng Hàng Ngang – Hàng Đào · điểm hẹn",
        "model": "Proseguiamo verso l’incrocio con Hàng Ngang e Hàng Đào. Prima di arrivare all’incrocio fermiamoci in uno spazio libero, lontano dal traffico. Vi indico un’insegna che possiamo riconoscere anche da lontano. Ripetiamo insieme il nome e l’ora dell’appuntamento. Se entrate in una bottega, potete chiedere all’artigiano quale parte del lavoro sia stata fatta qui.",
        "develop": "Nhìn chiếc vòng có thể khẳng định được chế tác tại phố này không? Khép phần tham quan và hẹn lại đoàn.",
        "guest": "Ho perso il gruppo mentre guardavo un anello. Dove vado?",
        "reply": "Prima mi dica che cosa vede e il nome della via. Confermiamo insieme il punto d’incontro prima di darle indicazioni.",
        "keys": [
          "5"
        ]
      }
    ]
  },
  {
    "stage": "lake",
    "id": "hoan-kiem",
    "title": "Hồ Hoàn Kiếm",
    "sources": [
      "lakeBank",
      "lake",
      "ngocson"
    ],
    "guide": {
      "titles": [
        "Tên Lục Thủy",
        "Chuyện vua Lê Lợi trả gươm",
        "Hai hướng tới tháp và đền"
      ],
      "brief": "Partiamo dalla riva orientale. Lục Thủy richiama il colore verde dell’acqua. Secondo la leggenda, il re Lê Lợi restituì la spada alla Tartaruga d’Oro. Guardate la Torre della Tartaruga sull’isolotto. Proseguiamo lungo la riva, dove si trova la torre Hòa Phong. Seguiamo la passeggiata fino al punto da cui il ponte rosso conduce all’isola di Ngọc. Aspettiamoci sulla riva.",
      "intro": "Un antico nome di questo lago era Lục Thủy, cioè «acqua verde». Il nome Hoàn Kiếm, invece, ci parla di una spada restituita. Conoscete la leggenda?",
      "words": [
        [
          "la riva",
          "bờ hồ"
        ],
        [
          "secondo la leggenda",
          "theo truyền thuyết"
        ],
        [
          "restituire",
          "trả lại"
        ]
      ],
      "guest": "Perché parlate prima di un colore e poi di una spada?",
      "hint": "Tách tên cũ gợi màu nước và tên gắn với truyền thuyết. Nêu rõ đây là tích kể.",
      "short": "Lục Thủy significa «acqua verde». Hoàn Kiếm ricorda la leggenda della spada restituita.",
      "full": "Un nome descrive un colore, l’altro un gesto. Secondo la leggenda, il re Lê Lợi restituì la spada alla Tartaruga d’Oro. Da quel gesto viene il nome Hoàn Kiếm.",
      "bridge": "Seguiamo la riva fino al primo ingresso del tempio Ngọc Sơn. Prima del ponte rosso ci aspettano due auguri scritti sulla porta."
    },
    "blocks": [
      {
        "title": "Bờ đông · bắt đầu ở phía nam",
        "model": "Cominciamo dalla passeggiata sulla riva orientale. Guardiamo prima il colore dell’acqua sotto gli alberi e poi quello della superficie più lontana, dove si specchia il cielo. Un tempo il lago si chiamava Lục Thủy, acqua verde.",
        "develop": "Lục Thủy và Hoàn Kiếm gợi hai điều gì khác nhau? Nối sang Mặt hồ · chuyện Lê Lợi.",
        "guest": "Perché non lo chiamate semplicemente Lago della Spada?",
        "reply": "Nella spiegazione tradizionale del nome conta il gesto della restituzione. Per questo diciamo «della Spada Restituita».",
        "keys": [
          "1"
        ]
      },
      {
        "title": "Mặt hồ · chuyện Lê Lợi",
        "model": "Il protagonista della storia è Lê Lợi. Era un personaggio storico e lo potete incontrare anche con un altro nome, Lê Thái Tổ, il nome con cui viene ricordato come sovrano. Se passeggiando intorno al lago trovate il nome Lê Thái Tổ su una targa stradale, saprete a chi si riferisce. Adesso lasceremo per un momento il terreno della storia documentata per entrare in quello della leggenda. Qui gli animali possono comparire davanti a un re e chiedergli qualcosa.",
        "develop": "Đâu là nhân vật lịch sử và đâu là truyền thuyết? Nối sang Tháp Rùa · phân biệt đảo Ngọc.",
        "guest": "Stiamo per ascoltare una cronaca con testimoni identificati?",
        "reply": "Vi sto raccontando una leggenda legata al nome del lago. È importante presentarla così fin dalla prima frase.",
        "keys": [
          "2"
        ]
      },
      {
        "title": "Tháp Rùa · nhìn từ bờ",
        "model": "Da un punto libero sulla riva orientale cercate la Torre della Tartaruga, chiamata anche Quy Sơn. Sorge su un piccolo isolotto in mezzo al lago. Se gli alberi coprono la vista, spostiamoci lungo la riva.",
        "develop": "Tháp Rùa nằm ở đâu? Bạn làm gì khi góc nhìn bị tán cây che?",
        "guest": "Come riconosco la Torre della Tartaruga?",
        "reply": "Guardate la piccola torre con le aperture ad arco su un isolotto in mezzo al lago.",
        "keys": [
          "3"
        ]
      },
      {
        "title": "Tháp Hòa Phong · dấu tích chùa Báo Ân",
        "model": "Se il percorso passa accanto alla torre Hòa Phong, fermiamoci sul lato della passeggiata. La torre si trova sulla riva ed è quanto resta della pagoda Báo Ân. Le vecchie fotografie ci aiutano a immaginare questo luogo.",
        "develop": "Tháp Hòa Phong nằm ở đâu? Chùa nào từng ở đây?",
        "guest": "La torre sulla riva è la Torre della Tartaruga?",
        "reply": "Quella sulla riva si chiama Hòa Phong. La Torre della Tartaruga è su un isolotto nel lago.",
        "keys": [
          "4"
        ]
      },
      {
        "title": "Đường dạo ven hồ → Góc nhìn đảo Ngọc · hẹn trước lối vào đền",
        "model": "Osserviamo come cambia la vita sulla riva quando le strade sono riservate ai pedoni. Seguite il ponte rosso con gli occhi. Dove finisce?",
        "develop": "Mốc 1/9/2016 nói về việc gì và cần kiểm tra gì trước khi hẹn khách? Cầu Thê Húc dẫn tới đảo nào? Đoàn sẽ hẹn ở phía nào của cầu?",
        "guest": "Il tempio sull’isola è dedicato alla spada del racconto?",
        "reply": "Al tempio parleremo di altre figure. Il lago e il tempio sono vicini, ma meritano due racconti distinti.",
        "keys": [
          "5",
          "5b"
        ]
      }
    ]
  },
  {
    "stage": "lake",
    "id": "ngoc-son",
    "title": "Đền Ngọc Sơn",
    "sources": [
      "jadeEntry",
      "jadeGates",
      "jadeExam",
      "lake",
      "ngocson"
    ],
    "guide": {
      "titles": [
        "Tháp Bút và chữ Tả Thanh Thiên",
        "Đài Nghiên và ba con cóc đá",
        "Văn Xương và Trần Hưng Đạo"
      ],
      "brief": "Cominciamo dal Nghi môn con i due auguri Phúc e Lộc. Alziamo lo sguardo verso la Torre del Pennello, Tháp Bút. Cerchiamo il drago e la tigre a Long Môn e Hổ Bảng. Ecco la pietra da inchiostro, Đài Nghiên. Passiamo sul ponte Thê Húc fino alla porta Đắc Nguyệt. Dal cortile osserviamo il padiglione Trấn Ba. Poi visitiamo le sale di culto e, se aperta, la sala delle tartarughe. Ritroviamoci all’uscita.",
      "intro": "Cominciamo dalla prima porta, il Nghi môn. Le parole Phúc e Lộc augurano felicità e prosperità. Vi accolgo con questi due auguri.",
      "words": [
        [
          "il pennello",
          "bút lông"
        ],
        [
          "la pietra da inchiostro",
          "nghiên mực"
        ],
        [
          "attraversare il ponte",
          "đi qua cầu"
        ]
      ],
      "guest": "Che cosa significano i tre caratteri sulla torre?",
      "hint": "Nêu cách đọc, nghĩa và mời khách hướng mắt lên. Nhắc mốc 1865 nếu cần.",
      "short": "Si leggono «Tả Thanh Thiên». Significano «scrivere sul cielo azzurro».",
      "full": "Nel 1865 Nguyễn Văn Siêu fece erigere questa torre. I caratteri «Tả Thanh Thiên» evocano l’idea di scrivere sul cielo azzurro. Se seguite la punta del pennello con gli occhi, dove arriva il vostro sguardo?",
      "bridge": "Abbiamo iniziato con un gesto di rispetto alle stele Hạ Mã. Qui ci hanno accolto due auguri, felicità e prosperità. Li rivolgo anche a voi. Grazie e arrivederci!"
    },
    "blocks": [
      {
        "title": "Nghi môn · Phúc và Lộc → Tháp Bút · núi Độc Tôn",
        "model": "Quali parole usereste per dare il benvenuto a un ospite? Seguite il profilo della Torre del Pennello fino alla punta.",
        "develop": "Phúc và Lộc có ý nghĩa gì khi dùng để đón khách? Ba chữ Tả Thanh Thiên gợi hình ảnh gì?",
        "guest": "Che cosa significano i due caratteri alla prima porta?",
        "reply": "Phúc è un augurio di felicità e Lộc di prosperità.",
        "keys": [
          "1",
          "1b"
        ]
      },
      {
        "title": "Long Môn và Hổ Bảng → Đài Nghiên",
        "model": "Da una parte vedete il drago. Quale animale riconoscete dall’altra? Osservate la forma della pietra. Che cosa la sostiene?",
        "develop": "Hai hình rồng và hổ gợi chuyện thi cử như thế nào? Nghiên dùng để làm gì? Hình dáng và ba con vật bên dưới gợi cách giới thiệu nào?",
        "guest": "Perché parlate di strumenti di scrittura prima di arrivare al santuario?",
        "reply": "Ci preparano a riconoscere il tema dello studio e delle lettere, che ritorna fra le figure onorate nel tempio.",
        "keys": [
          "2",
          "2b"
        ]
      },
      {
        "title": "Cầu Thê Húc → Cổng Đắc Nguyệt",
        "model": "Osserviamo la curva del ponte prima di attraversarlo. Adesso siamo sull’isola. Lasciamo libero il passaggio.",
        "develop": "Thê Húc gợi thời điểm nào trong ngày? Nên đứng ở đâu để nhìn rõ dáng cầu? Tên cổng ở phía đảo gợi hình ảnh nào?",
        "guest": "Attraversato il ponte, siamo già nella sala di culto?",
        "reply": "Prima passiamo dalla porta Đắc Nguyệt e arriviamo nel cortile. Lasciamo libero il ponte.",
        "keys": [
          "3",
          "3b"
        ]
      },
      {
        "title": "Sân đền · đình Trấn Ba → Khu thờ",
        "model": "Dal cortile, guardate il padiglione verso il lago. Vi presento due figure a cui il tempio rende omaggio.",
        "develop": "Tên Ngọc Sơn và tên đình Trấn Ba gợi hai hình ảnh nào? Văn Xương và Trần Hưng Đạo gắn với hai lĩnh vực nào?",
        "guest": "Trần Hưng Đạo è il re che restituisce la spada nel racconto del lago?",
        "reply": "Il protagonista di quella leggenda è Lê Lợi. A Ngọc Sơn parliamo anche di Trần Hưng Đạo, una figura storica diversa.",
        "keys": [
          "4",
          "4b"
        ]
      },
      {
        "title": "Khu trưng bày rùa · nếu mở cửa → Điểm hẹn cuối tour",
        "model": "Se la sala è aperta, osserviamo la forma del guscio. All’uscita controlliamo di essere tutti insieme.",
        "develop": "Tiêu bản rùa giúp khách hiểu điều gì và không chứng minh điều gì? Bạn sẽ kiểm tra gì với cả đoàn trước khi chia tay?",
        "guest": "Se devo ricordare soltanto un’immagine del tempio, quale mi consiglia?",
        "reply": "Scelga quella che le è rimasta più chiara, per esempio il pennello. Partendo da quella possiamo ritrovare il tema dello studio e ricostruire il percorso.",
        "keys": [
          "5",
          "5b"
        ]
      }
    ]
  }
];
if (typeof window !== "undefined") window.HanoiTalks = hanoiTalks;
if (typeof module !== "undefined") module.exports = hanoiTalks;
