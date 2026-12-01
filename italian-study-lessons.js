/* Usage notes and fresh Italian examples keyed to the existing 58 lessons. */
(function () {
  'use strict';

  const refs = {
    verb: ['Treccani · Coniugazione verbale', 'https://www.treccani.it/enciclopedia/coniugazione-verbale_(Enciclopedia-dell%27Italiano)/'],
    indicative: ['Treccani · Indicativo', 'https://www.treccani.it/enciclopedia/indicativo_(Enciclopedia-dell%27Italiano)/'],
    articles: ['Treccani · Articoli', 'https://www.treccani.it/enciclopedia/articoli_(La-grammatica-italiana)/'],
    prepositions: ['Treccani · In, preposizione', 'https://www.treccani.it/enciclopedia/in-preposizione_(La-grammatica-italiana)/'],
    past: ['Treccani · Passato prossimo', 'https://www.treccani.it/enciclopedia/indicativo-passato-prossimo_(La-grammatica-italiana)/'],
    imperfect: ['Treccani · Imperfetto', 'https://www.treccani.it/enciclopedia/imperfetto_(Enciclopedia-dell%27Italiano)/'],
    visto: ['Treccani · Veduto và visto', 'https://www.treccani.it/vocabolario/veduto/'],
    courtesy: ['Accademia della Crusca · Tu, lei, voi', 'https://accademiadellacrusca.it/it/consulenza/tu-lei-voi-quale-pronome-scegliere-per-rivolgersi-a-qualcuno/41840'],
    relative: ['Treccani · Pronomi relativi', 'https://www.treccani.it/enciclopedia/pronomi-relativi_(La-grammatica-italiana)/'],
    oral: ['Council of Europe · CEFR descriptors for reception, production and interaction', 'https://www.coe.int/en/web/common-european-framework-reference-languages/cefr-descriptors'],
    hanoi: ['Vietnam National Authority of Tourism · Hanoi', 'https://vietnam.travel/place-to-go/red-river-delta/ha-noi/'],
    literature: ['UNESCO Memory of the World · Stone steles of doctoral examinations', 'https://www.unesco.org/en/memory-world/stone-stele-records-royal-examinations-le-and-mac-dynasties-1442-1779'],
    seo: ['Google Search Central · SEO Starter Guide', 'https://developers.google.com/search/docs/fundamentals/seo-starter-guide'],
    snippets: ['Google Search Central · Control your snippets', 'https://developers.google.com/search/docs/appearance/snippet'],
    reviews: ['Google Business Profile · Manage customer reviews', 'https://support.google.com/business/answer/3474050'],
    metrics: ['Google Search Console · Performance report', 'https://support.google.com/webmasters/answer/7576553']
  };

  // Each row teaches a choice the learner must make in the lesson's own tasks.
  const lessons = [
    // 1–5 · Rebuild everyday grammar through guide–guest exchanges.
    ['Chọn động từ theo ý muốn nói', 'Dùng essere cho danh tính hoặc vai trò (sono, sei, è, siamo, siete, sono), avere cho sở hữu và nhu cầu (ho, hai, ha, abbiamo, avete, hanno), chiamarsi cho tên (mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano), stare cho mẫu hỏi đáp về trạng thái như Come sta? và Sto bene. Dùng mi occupo di + lĩnh vực để nói phần việc phụ trách. Với một khách dùng Lei + ngôi ba số ít, với cả đoàn dùng voi + ngôi hai số nhiều.',
      '«Buongiorno, mi chiamo Elisa. Sono la vostra guida. Abbiamo tempo per una breve sosta. Signora Conti, come sta oggi?»',
      '“Chào quý vị, tôi tên Elisa. Tôi là hướng dẫn viên của đoàn. Chúng ta có thời gian dừng một lát. Bà Conti hôm nay khỏe không?” Mi chiamo giới thiệu tên, sono nêu vai trò, abbiamo chỉ điều đang có, sta hỏi một khách lịch sự.',
      'Khi sửa câu, khoanh ý “tên”, “nghề”, “có/nhu cầu” hoặc “khỏe thế nào” trước khi chọn động từ. Tập nói 4 câu với tên của bạn, một điểm đến và một lời mời đặt câu hỏi.', ['verb', 'courtesy']],
    ['Giới thiệu một nơi rồi mô tả nơi đó', 'Dùng un/uno/una/un’ khi giới thiệu một nơi chưa xác định. Dùng il/lo/la/l’ cho nơi đã biết hoặc được xác định. Ví dụ il museo → i musei, lo stadio → gli stadi, l’albergo → gli alberghi, la piazza → le piazze. Un albergo là giống đực, còn un’attrazione là giống cái trước nguyên âm. Sau c’è dùng một thực thể số ít, sau ci sono dùng thực thể số nhiều. Đổi cả mạo từ, danh từ và tính từ khi đổi số.',
      '«Vicino all’albergo c’è una piazza tranquilla. Dietro la piazza ci sono due strade vivaci.»',
      '“Gần khách sạn có một quảng trường yên tĩnh. Sau quảng trường có hai con phố nhộn nhịp.” Una piazza mở đối tượng mới, la piazza nhắc lại nó. Vivace đổi thành vivaci cho số nhiều.',
      'Lập hai câu về điểm đón khác. Viết danh từ cùng mạo từ trước, chọn c’è/ci sono, rồi thêm tính từ. Đọc lại để kiểm tra giống và số.', ['articles']],
    ['Dùng hiện tại cho chương trình tour', 'Xác định chủ thể trước khi chia. Noi dùng -iamo cho mẫu đều (visitiamo, prendiamo, partiamo), il tour là ngôi ba số ít (inizia), i clienti là ngôi ba số nhiều (arrivano). Fare và venire có dạng bất quy tắc như facciamo, fate, vengono. Chọn một mốc cho mỗi chặng với alle nove, verso le cinque, dopo pranzo. Trong lời nói, thường bỏ chủ ngữ khi ngữ cảnh đã rõ.',
      '«Alle otto incontriamo il gruppo. Prima visitiamo il mercato, poi facciamo una pausa. Verso mezzogiorno torniamo in centro.»',
      '“Lúc tám giờ chúng ta gặp đoàn. Đầu tiên thăm chợ, sau đó nghỉ một lát. Khoảng giữa trưa chúng ta quay về trung tâm.” Alle là giờ cụ thể, verso là khoảng thời gian ước chừng.',
      'Sắp bốn chặng theo trình tự, gắn mỗi chặng với một động từ đã chia. Đọc lại khi đổi chủ thể từ noi sang il gruppo và kiểm những đuôi phải đổi.', ['indicative']],
    ['Phân biệt cho phép, yêu cầu và mong muốn', 'Sau potere, dovere và volere, động từ chính ở nguyên mẫu. Posso…? xin phép cho mình, Può…? hỏi một khách lịch sự, Potete… nói với cả đoàn. Dobbiamo nói nghĩa vụ của cả nhóm, trong khi qui non si può… diễn đạt quy định chung của địa điểm. Volere trực tiếp có thể nghe mạnh, dùng vorrebbe hoặc desidera khi hỏi khách về mong muốn.',
      '«Potete lasciare gli zaini qui. Nella sala non si può usare il flash. Signore, può aspettare un momento?»',
      '“Quý vị có thể để ba lô ở đây. Trong phòng không được dùng đèn flash. Thưa ông, ông có thể chờ một lát không?” Ví dụ dùng quy định của một điểm tham quan giả định.',
      'Viết một quy định, một câu xin phép và một câu mời cả nhóm. Đổi câu mệnh lệnh cứng sang lời giải thích hoặc lời đề nghị phù hợp số người.', ['verb', 'courtesy']],
    ['Chỉ đường theo mốc khách nhìn thấy', 'Dùng a với nhiều tên thành phố (a Roma), in với quốc gia và trong cụm in centro, da cho điểm xuất phát. Với danh từ đã xác định, ghép giới từ và mạo từ như al museo, dall’albergo, alla piazza, nella sala. Học theo cụm vicino a, accanto a, di fronte a và davanti a. Cho một bước mỗi câu, kèm vật mốc và vị trí điểm hẹn.',
      '«Dall’albergo vada sempre dritto. Alla farmacia giri a sinistra. Ci vediamo davanti all’ingresso del museo.»',
      '“Từ khách sạn, quý khách đi thẳng. Đến hiệu thuốc thì rẽ trái. Ta gặp nhau trước lối vào bảo tàng.” Dall’ nêu điểm xuất phát và davanti all’ xác định chỗ đứng.',
      'Vẽ một tuyến khác có ba mốc. Hỏi khách hiện đang ở đâu trước khi chỉ đường qua điện thoại. Kiểm giới từ trong từng cụm thay vì dịch riêng từng từ.', ['prepositions', 'articles']],
    // 6–14 · Tense, agreement and register.
    ['Kể việc đã làm bằng avere + participio', 'Chia avere theo người thực hiện và dùng phân từ của động từ chính. Visitare → visitato, provare → provato, fare → fatto, vedere → visto, prendere → preso, scrivere → scritto. Với mẫu có tân ngữ trực tiếp đứng sau như abbiamo visitato la mostra, participio giữ dạng visitato. Đặt già, appena, ancora ở vị trí tự nhiên như abbiamo già pagato hoặc non abbiamo ancora pagato.',
      '«Stamattina abbiamo preso il tram e abbiamo visitato una mostra. Non ho ancora comprato la cartolina.»',
      '“Sáng nay chúng tôi đi xe điện và xem triển lãm. Tôi vẫn chưa mua bưu thiếp.” Visto là dạng thông dụng. Veduto cũng là phân từ của vedere, với cách dùng hạn chế hơn.',
      'Chọn ba việc trong một buổi tour, chia trợ động từ đúng theo io/noi/loro rồi đổi một việc sang “vẫn chưa”. Khi sửa câu, kiểm cả vị trí non và ancora.', ['past', 'visto']],
    ['Đổi phân từ theo chủ thể với essere', 'Học trợ động từ theo từng động từ và nghĩa sử dụng. Andare, partire, arrivare, entrare và tornare trong các mẫu hành trình thường dùng essere. Khi đó participio hòa hợp với chủ ngữ. Với chủ thể nữ số ít dùng -a, nhóm toàn nữ -e, nam số ít -o, nhóm nam hoặc hỗn hợp -i. Ho camminato là mẫu chuyển động dùng avere.',
      '«Marta è arrivata alle otto. Le guide sono partite alle nove. Paolo e Marta sono tornati in albergo.»',
      '“Marta đến lúc tám giờ. Các hướng dẫn viên nữ khởi hành lúc chín giờ. Paolo và Marta đã trở lại khách sạn.” Phần kết -ata/-ite/-ati đi theo chủ thể.',
      'Viết lại hành trình với nhóm toàn nữ rồi nhóm hỗn hợp. Kiểm hai chỗ mỗi câu, trợ động từ và đuôi phân từ. So sánh sono arrivati với hanno visitato.', ['past']],
    ['Dùng imperfetto cho nền, passato prossimo cho mốc', 'Imperfetto thường tả bối cảnh, trạng thái đang kéo dài hoặc việc lặp lại. Passato prossimo trình bày một sự kiện hoàn tất trong câu chuyện đang kể. Hai thì có thể đứng cùng đoạn. Khi chọn, hỏi người nói đang dựng nền hay đang đưa câu chuyện sang mốc tiếp theo. Không chọn thì chỉ vì thấy một mốc thời gian.',
      '«Mentre il gruppo aspettava nel cortile, è arrivata la guida. Di solito il cortile era tranquillo, ma quel giorno c’era molta gente.»',
      '“Trong lúc đoàn đang đợi ở sân, hướng dẫn viên đã đến. Bình thường sân khá yên, nhưng hôm ấy có nhiều người.” Aspettava, era và c’era dựng nền, è arrivata là sự kiện.',
      'Viết một bối cảnh, một sự kiện và một câu đánh dấu truyền thuyết bằng secondo la leggenda. Dùng secondo le fonti cho dữ kiện có nguồn đã kiểm.', ['imperfect', 'past']],
    ['Mô tả quan sát trước khi nêu lịch sử', 'Tách thứ thấy được như facciata, arco, colonna, cortile và vật liệu khỏi thông tin cần nguồn như thời kỳ hoặc năm xây. Dùng si vede với đối tượng số ít, si vedono với số nhiều. Khi nói về công trình, è stato costruito và è stata costruita thay đuôi theo danh từ. Tránh gán một phong cách chỉ vì hình dáng quen mắt.',
      '«Sulla facciata si vedono tre archi. Il cortile è circondato da colonne. Secondo la scheda del museo, l’edificio è stato restaurato.»',
      '“Trên mặt tiền có thể thấy ba vòm. Sân được bao quanh bởi các cột. Theo thông tin của bảo tàng, tòa nhà đã được trùng tu.” Câu cuối gắn thông tin với một nguồn cần đối chiếu.',
      'Chọn một ảnh hoặc địa điểm đã biết. Viết hai quan sát ở hiện tại và một câu có thể đối chiếu bằng bảng thuyết minh. Kiểm giống/số của danh từ và phân từ.', ['verb', 'oral']],
    ['Xác định vai trò của người nhận trong câu', 'Với một khách xưng Lei, dùng La khi khách là tân ngữ trực tiếp của hành động như accompagnare, informare. Dùng Le khi khách là người nhận của việc giải thích, gửi hoặc khuyên như spiegare qualcosa a qualcuno. Lo/la/li/le thay tân ngữ trực tiếp theo giống và số. Viết hoa La/Le để tỏ sự kính trọng trong thư là tùy chọn, giữ nhất quán.',
      '«La accompagno alla biglietteria. Le mostro poi il percorso sulla mappa.»',
      '“Tôi đưa quý khách đến quầy vé. Sau đó tôi chỉ tuyến đường trên bản đồ cho quý khách.” La thay người được đưa đi. Le là người nhận, còn il percorso là thứ được chỉ.',
      'Viết câu đầy đủ có người nhận trước, rồi xác định trả lời “chi/che cosa?” hay “a chi?”. Thay bằng đại từ và đọc lại động từ đi kèm.', ['courtesy', 'verb']],
    ['Chọn mệnh lệnh lịch sự theo người nghe', 'Một khách lạ dùng dạng Lei như aspetti, venga, prenda, faccia, dica. Với các mẫu có đại từ, dùng Mi segua hoặc Non si preoccupi. Khi hướng dẫn cả nhóm, dùng các dạng như aspettate, venite, fate attenzione. Có thể làm mềm bằng per favore, pure, hoặc đổi sang câu hỏi Può…?',
      '«Signora, mi segua pure. Faccia attenzione al gradino. Per favore, aspetti qui un momento.»',
      '“Bà cứ đi theo tôi. Xin chú ý bậc thềm. Xin chờ ở đây một lát.” Pure làm lời mời mềm hơn. Câu về bậc thềm nói rõ việc khách cần chú ý.',
      'Chuyển hai câu thân mật sang Lei, rồi thử nói lại với cả đoàn. Đừng để chủ ngữ số ít đi với động từ số nhiều trong cùng một chỉ dẫn.', ['courtesy', 'verb']],
    ['Ghép câu, rồi dùng cách nói thay thế', 'Che thay chủ ngữ hoặc tân ngữ trực tiếp. Cui thường đi với giới từ do cụm động từ yêu cầu, như parlare di → di cui và vivere in → in cui. Với nơi chốn có thể dùng dove. Dùng in altre parole để diễn giải, invece để đối lập, quindi để nêu hệ quả và per esempio để cụ thể hóa.',
      '«Questo è il laboratorio in cui lavorano gli artigiani. L’oggetto che vedete serve per misurare la distanza.»',
      '“Đây là xưởng nơi các nghệ nhân làm việc. Vật quý vị thấy dùng để đo khoảng cách.” In cui trả lời “ở đâu”, che thay vật được nhìn thấy.',
      'Nếu quên từ khi nói, chọn một nhóm (luogo, oggetto, persona), thêm serve per hoặc dove, rồi cho một ví dụ. Chọn giới từ trước khi điền cui.', ['relative', 'oral']],
    ['Nói lịch trình đã chốt và việc sẽ làm', 'Với futuro semplice, đuôi phổ biến là -ò, -ai, -à, -emo, -ete, -anno. Các dạng cần nhớ trong điều phối tour gồm partiremo, visiteremo, avrete, saremo, andremo. Hiện tại có thể dùng cho kế hoạch đã chốt kèm mốc rõ, như Domani partiamo presto. Dùng alle với giờ và tra/fra với khoảng thời gian tính từ hiện tại.',
      '«Domani ci incontriamo alle otto e mezza. Dopo la visita avrete mezz’ora libera. Vi aspetterò all’ingresso.»',
      '“Ngày mai ta gặp lúc tám giờ rưỡi. Sau khi tham quan, quý vị sẽ có nửa giờ tự do. Tôi sẽ chờ quý vị ở lối vào.” Các động từ cho biết ai thực hiện từng việc.',
      'Viết cùng một lịch bằng hiện tại và tương lai. Thêm vị trí, giờ quay lại và cách liên lạc nếu khách đến muộn. Kiểm vi dùng khi nói với cả đoàn.', ['indicative']],
    ['Dùng condizionale để làm mềm yêu cầu', 'Vorrei nói mong muốn của mình lịch sự, potrebbe hỏi một khách có thể làm gì, potremmo đề xuất một phương án chung. Tách giọng điệu lịch sự khỏi việc có quyền cam kết bồi hoàn hay không. Khi nhận khiếu nại, nghe hết, xác nhận vấn đề, hỏi chi tiết, đưa hành động và chốt thời điểm cập nhật.',
      '«Mi dispiace per l’attesa. Potrebbe indicarmi l’orario previsto? Verifico con il nostro ufficio e le do un aggiornamento entro dieci minuti.»',
      '“Tôi rất tiếc vì quý khách phải đợi. Quý khách có thể cho biết giờ đã hẹn không? Tôi sẽ kiểm tra với văn phòng và cập nhật trong mười phút.” Lời hứa ở đây là cập nhật theo tình huống luyện tập.',
      'Đổi một câu quy lỗi thành câu nhận diện vấn đề và hành động tiếp theo. Thử với một khách và cả đoàn để đổi đại từ phù hợp.', ['verb', 'courtesy']],
    // 15–18 · Professional outcomes.
    ['Tách báo giá, giữ chỗ và xác nhận', 'Disponibilità là chỗ có thể bán theo ngày/số khách. Preventivo nêu giá và điều kiện. Conferma xác nhận trạng thái đặt theo quy trình. Ghi rõ giá per persona hay per gruppo, đồng tiền, số khách, phần gồm/không gồm và bước tiếp. Với quy định hủy, nói rõ mốc, múi giờ, khoản phí hoặc hoàn tiền theo điều kiện mẫu.',
      '«Per il 12 dicembre posso verificare la disponibilità per quattro persone. Il preventivo è di 120 euro per gruppo e comprende la guida. I biglietti sono esclusi.»',
      '“Tôi có thể kiểm tra chỗ cho bốn người vào ngày 12/12. Báo giá 120 euro mỗi đoàn, gồm hướng dẫn viên. Vé không bao gồm.” Đây là giá giả lập để tập nói rõ điều kiện.',
      'Làm email theo thứ tự cảm ơn, ngày/số khách, tình trạng chỗ, giá, phạm vi và bước tiếp. Kiểm câu nào là điều kiện và câu nào là xác nhận đã đặt.', ['courtesy']],
    ['Biến đoạn nghiên cứu thành cue card', 'Một stop có thể đi theo hook, bối cảnh, dữ kiện, câu chuyện và chuyển ý. Mỗi dữ kiện cần nguồn kiểm lại được. Phân biệt quan sát hiện tại với diễn giải, và mở lời trước khi kể truyền thuyết. Viết cue card bằng từ gợi ý thay vì câu đầy đủ để còn tương tác với khách.',
      '«Guardate il cortile. Da qui si capisce come lo spazio guidi il percorso. Secondo la scheda del museo, questa sala ha avuto più funzioni. Ora passiamo all’ingresso successivo.»',
      '“Hãy nhìn sân. Từ đây có thể thấy không gian dẫn lối tham quan thế nào. Theo bảng của bảo tàng, căn phòng từng có nhiều công năng. Giờ ta sang lối tiếp theo.” Hai câu giữa lần lượt là diễn giải và thông tin có nguồn.',
      'Rút một đoạn thành bảy từ gợi ý. Thử nói lại sau một câu hỏi ngắt quãng bằng câu Riprendiamo da… rồi kiểm phần thông tin nào cần nguồn.', ['oral']],
    ['Viết trang tour để trả lời ý định tìm kiếm', 'Từ một truy vấn, đoán câu hỏi của khách rồi kiểm bằng nội dung thực tế. Trang bán tour cần chủ đề rõ trong title và H1, intro nêu người phù hợp, itinerary, giá, điểm hẹn, điều kiện và CTA đúng chức năng. Meta description là mô tả ngắn theo trang, công cụ tìm kiếm có thể tạo snippet khác từ nội dung.',
      '«Tour privato nel centro di Hanoi con guida in italiano. Passeggiata di tre ore con partenza dal punto d’incontro indicato nella conferma. Verifica la disponibilità.»',
      '“Tour riêng ở trung tâm Hà Nội với hướng dẫn bằng tiếng Ý. Đi bộ ba giờ, khởi hành tại điểm hẹn ghi trong xác nhận. Kiểm tra chỗ trống.” Mẫu nói rõ loại tour, ngôn ngữ và hành động tiếp theo.',
      'Đọc H1 như một khách mới. Thay lời khen chung chung bằng lợi ích kiểm được. Viết FAQ về điểm hẹn hoặc điều kiện đổi lịch dựa trên thông tin đã có.', ['seo', 'snippets']],
    ['Chọn register và kênh theo mục đích', 'WhatsApp thuận tiện cho cập nhật ngắn, email giữ thông tin dài và có thể tra lại, social giới thiệu trải nghiệm, phản hồi công khai cần lịch sự và giữ dữ liệu riêng. Với review có phàn nàn, ghi nhận điểm cụ thể, nêu việc kiểm tra và mời tiếp tục qua kênh riêng khi cần mã đặt chỗ.',
      '«Grazie per averci segnalato l’attesa al punto d’incontro. Stiamo verificando gli orari del servizio. Se desidera, ci scriva in privato così possiamo controllare la sua prenotazione.»',
      '“Cảm ơn quý khách đã báo về thời gian chờ tại điểm hẹn. Chúng tôi đang kiểm tra lịch dịch vụ. Nếu muốn, xin nhắn riêng để chúng tôi kiểm tra đặt chỗ.” Câu trả lời hướng tới xử lý cụ thể.',
      'Viết lại cùng một cập nhật cho ba kênh. Kiểm ngày, giờ, người đọc, lời kêu gọi và thông tin cá nhân trước khi công khai.', ['courtesy', 'reviews']],
    // 19–28 · Interpret places and guide a group.
    ['Ba lớp của đoạn thuyết minh lịch sử', 'Bắt đầu bằng điều khách thấy. Gắn dữ kiện lịch sử với nguồn kiểm lại được bằng secondo le fonti hoặc la scheda indica che. Dùng a mio avviso cho diễn giải cá nhân và secondo la leggenda cho chuyện dân gian. Số năm, tác giả và nguyên nhân cần kiểm độc lập.',
      '«Da qui si vede l’ingresso del quartiere. Secondo la scheda, l’area ha cambiato funzione. A mio avviso, il percorso aiuta a capire questo cambiamento.»',
      '“Từ đây thấy lối vào khu phố. Theo bảng thông tin, khu này đã đổi công năng. Theo tôi, tuyến đi giúp hiểu sự thay đổi đó.” Mỗi câu có mức độ chắc chắn khác nhau.',
      'Ghi ba cột quan sát, dữ kiện có nguồn, và diễn giải. Dùng mỗi cột một câu trong đoạn nói ba phút.', ['oral']],
    ['Nối mốc bằng quan hệ thời gian', 'Với timeline, đặt bối cảnh trước, rồi dùng all’inizio, in seguito, qualche anno dopo, nel frattempo và oggi. In seguito diễn đạt sau đó, nel frattempo diễn đạt trong lúc ấy. Khi không chắc năm, dùng một giai đoạn đã kiểm thay vì đưa ngày cụ thể.',
      '«All’inizio era un luogo di incontro. In seguito è cambiato il suo uso. Nel frattempo il quartiere si è sviluppato.»',
      '“Ban đầu đây là nơi gặp gỡ. Sau đó công năng thay đổi. Trong lúc ấy, khu phố phát triển.” Era dựng bối cảnh, è cambiato chuyển sang mốc mới.',
      'Vẽ năm mốc của một địa điểm đã nghiên cứu. Gắn một mốc với thì và từ nối. Thử bỏ một năm mà câu chuyện vẫn theo được.', ['indicative', 'imperfect']],
    ['So sánh hai góc nhìn về một đô thị', 'Chọn một đặc điểm truyền thống và một quan sát hiện tại có liên hệ rõ. Dùng da una parte… dall’altra, mentre hoặc allo stesso tempo để nêu tương phản hay đồng thời. Đánh dấu đâu là quan sát của bạn và đâu là thông tin lịch sử.',
      '«Da una parte si conservano alcuni mestieri, dall’altra cambiano le esigenze di chi vive qui.»',
      '“Một mặt vẫn giữ một số nghề, mặt khác nhu cầu của người sống ở đây đang thay đổi.” Alcuni tránh biến nhận xét về một nhóm nhỏ thành khái quát.',
      'Chọn cùng một góc phố để nói theo góc của khách và người địa phương. Dùng một chi tiết nhìn thấy ở mỗi góc nhìn.', ['oral', 'hanoi']],
    ['Dẫn khách quanh hồ bằng lớp quan sát và truyền thuyết', 'Mở đầu bằng cách xác định vị trí và vật mốc khách nhìn thấy. Dùng sulla riva, al centro del lago và sulla nostra destra để định hướng. Tách tên địa điểm và thông tin đã xác minh khỏi truyền thuyết về thanh kiếm. Dùng secondo la leggenda trước phần kể, kiểm giờ/điều kiện tham quan với nguồn hiện hành nếu đưa vào lịch.',
      '«Siamo sulla riva del lago. Da qui si vede la Torre della Tartaruga. Secondo la leggenda, il lago è legato alla storia di una spada restituita.»',
      '“Ta đang ở bờ hồ. Từ đây có thể nhìn thấy Tháp Rùa. Theo truyền thuyết, hồ gắn với câu chuyện trả lại thanh kiếm.”',
      'Lập dàn ý 5 phút gồm vị trí, một quan sát, dữ kiện kiểm được, truyền thuyết và câu hỏi cho đoàn.', ['hanoi', 'oral']],
    ['Trả lời tự phát mà vẫn giữ độ chính xác', 'Lặp ngắn câu hỏi để xác nhận ý, trả lời điều biết chắc, nêu phần cần kiểm và quay lại mạch nói. Dùng Se ho capito bene… khi câu hỏi mơ hồ và Non ho una fonte sicura per… khi thiếu căn cứ. Ghi chi tiết cần tìm để có thể trả lời sau.',
      '«Se ho capito bene, mi chiede quando è stato restaurato. Posso spiegarle a cosa serviva, ma vorrei verificare l’anno esatto.»',
      '“Nếu tôi hiểu đúng, quý khách hỏi công trình được trùng tu khi nào. Tôi có thể giải thích công năng, nhưng muốn kiểm lại năm chính xác.”',
      'Tạo năm câu hỏi trộn thông tin biết chắc và chưa chắc. Với mỗi câu, nói một câu xác nhận, một câu trả lời và một bước tiếp theo nếu cần.', ['oral', 'courtesy']],
    ['Giải thích thuật ngữ văn hóa bằng lời đơn giản', 'Khi giới thiệu Văn Miếu, định nghĩa trước khi đưa chi tiết. Tempio della Letteratura là cách gọi tiếng Ý thông dụng trong bài. Stele là bia, esame imperiale diễn đạt kỳ thi trong hệ thống khoa cử thời quân chủ, còn iscrizione là văn khắc. Dùng nguồn UNESCO cho thông tin về các bia và đối chiếu số liệu trước khi nói.',
      '«Queste sono steli di pietra. Un’iscrizione è un testo inciso. Le steli aiutano a raccontare la storia degli esami e della formazione.»',
      '“Đây là các bia đá. Văn khắc là văn bản được khắc lên. Các bia giúp kể lại lịch sử thi cử và đào tạo.” Ba câu cho khách thấy vật, nghĩa và công dụng.',
      'Chọn ba thuật ngữ, viết định nghĩa mỗi từ bằng một câu dễ hiểu, rồi nối với vật khách nhìn thấy tại stop.', ['literature', 'hanoi']],
    ['Dẫn tour phố cổ theo tuyến đi bộ', 'Mỗi stop nên có điểm đứng, một chi tiết quan sát, giải thích về nghề hoặc hàng hóa và câu chuyển. Dùng bottega cho cửa hàng/xưởng nhỏ theo ngữ cảnh, artigiano cho người làm nghề và lavorazione cho công đoạn. Chỉ gắn một con phố với nghề cụ thể khi đã kiểm nguồn.',
      '«Fermiamoci davanti a questa bottega. Qui possiamo osservare una fase della lavorazione. Poi attraversiamo insieme fino all’angolo.»',
      '“Ta dừng trước cửa hàng này. Ở đây có thể xem một công đoạn. Sau đó ta cùng qua đường đến góc phố.”',
      'Vẽ ba stop với lối đi giả lập. Mỗi stop tập 45–90 giây và một chỉ dẫn di chuyển cho cả đoàn.', ['hanoi', 'oral']],
    ['Giới thiệu món và xác minh yêu cầu ăn uống', 'Dùng Si tratta di… để nêu loại món, viene servito con… để tả món ăn kèm, và di solito để nói cách làm thường gặp. Thành phần có thể khác giữa quán. Với dị ứng, hỏi khách cần tránh gì rồi xác nhận với quán, gồm nguy cơ tiếp xúc chéo nếu cần.',
      '«Di solito questo piatto viene servito con erbe fresche. Ha qualche allergia? Posso chiedere al ristorante quali ingredienti usa.»',
      '“Món này thường dùng kèm rau thơm. Quý khách có dị ứng gì không? Tôi có thể hỏi nhà hàng dùng những thành phần nào.”',
      'Chọn ba món theo menu đã kiểm. Mỗi món nêu loại, một chi tiết vị hoặc cách ăn, và một điều cần hỏi quán trước khi cam kết.', ['courtesy', 'oral']],
    ['Miêu tả khác biệt mà không khái quát hóa', 'Dùng in alcune famiglie hoặc in certi contesti để nói phạm vi quan sát. Può capitare che… giới thiệu một khả năng, và di solito nêu một khuynh hướng có giới hạn. Khi chưa biết mong muốn của khách, hỏi preferisce…? thay vì giả định từ quốc tịch.',
      '«In alcune famiglie si mangia così. Se preferisce un’alternativa, possiamo chiedere quali opzioni sono disponibili.»',
      '“Một số gia đình ăn như vậy. Nếu quý khách thích cách khác, chúng ta có thể hỏi có những lựa chọn nào.”',
      'Thay ba câu có tutti hoặc sempre bằng câu có bối cảnh, rồi thêm ba câu hỏi mở để hiểu nhu cầu của khách.', ['courtesy', 'oral']],
    ['Chia thời lượng và giữ nhịp checkpoint', 'Tách thời gian nói, di chuyển và hỏi đáp. Dàn bài mẫu 30 phút có mở 3 phút, ba stop mỗi stop 6 phút, 4 phút chuyển tuyến và 5 phút hỏi đáp/kết. Tự chấm theo bốn điểm là rõ tuyến, căn cứ thông tin, chuyển ý và xử lý câu hỏi.',
      '«Prima vedremo il cortile, poi la sala principale. Alla fine avremo cinque minuti per le vostre domande.»',
      '“Trước tiên xem sân, sau đó xem phòng chính. Cuối cùng có năm phút cho câu hỏi.” Lời mở báo cả tuyến lẫn lúc được hỏi.',
      'Bấm giờ và ghi một lần trọn bài. Sau khi nghe lại, đánh dấu đoạn vượt thời gian và tập rút đúng đoạn đó trước lần sau.', ['oral']],
    // 29–38 · Booking, editorial work and November checkpoint.
    ['Viết xác nhận với trạng thái rõ ràng', 'Phân biệt confermo la disponibilità (còn chỗ) và confermo la prenotazione (đặt chỗ đã xác nhận). Email cần ngày, giờ, số khách, điểm gặp, dịch vụ, điều kiện và cách liên hệ. Dùng Gentile… và Cordiali saluti cho một mẫu chuyên nghiệp.',
      '«Gentile signora Riva, confermo la prenotazione per il 12 dicembre alle 9:00, per quattro persone. Il punto d’incontro è indicato nel riepilogo allegato.»',
      '“Kính gửi bà Riva, tôi xác nhận đặt tour ngày 12/12 lúc 9 giờ, cho bốn người. Điểm hẹn ghi trong bản tóm tắt đính kèm.”',
      'Soạn email với dữ liệu mẫu khác. Đọc như người nhận và kiểm xem có thể biết mình đã đặt thành công, tới đâu và làm gì tiếp theo không.', ['courtesy']],
    ['Diễn giải điều khoản hủy thành trường hợp cụ thể', 'Đọc điều khoản gốc và xác định mốc tính từ thời điểm nào, timezone, khoản phí, ngoại lệ và quy trình. Dùng entro để chỉ hạn cuối, almeno để nêu mức tối thiểu, e a partire da để nêu thời điểm bắt đầu áp dụng. Nếu chưa biết điều kiện, yêu cầu bản xác nhận.',
      '«Nel nostro esempio, può annullare senza penale fino alle 09:00 del giorno precedente, ora locale. Dopo quell’orario si applica la penale indicata nella conferma.»',
      '“Trong ví dụ, quý khách có thể hủy miễn phí đến 9 giờ sáng hôm trước, theo giờ địa phương. Sau đó áp dụng phí ghi trong xác nhận.” Đây là điều khoản luyện tập.',
      'Viết hai ví dụ trước và sau mốc. Nếu điều khoản không nêu cách xử lý đúng tại mốc, ghi câu hỏi cần xác nhận thay vì tự thêm quy tắc.', ['courtesy']],
    ['Thương lượng thay đổi giờ đón', 'Nhắc lại lịch cũ, nói phần đã biết, đề xuất phương án, xác nhận khách đồng ý và gửi lại thông tin viết. Dùng potremmo anticipare cho đón sớm hơn, posticipare cho muộn hơn, và Le andrebbe bene…? để hỏi một khách.',
      '«È previsto che passiamo a prenderla in albergo alle otto. Potremmo spostare l’orario alle otto e trenta, se per Lei va bene. Le mando un riepilogo appena abbiamo la conferma.»',
      '“Lịch đón hiện là 8 giờ. Ta có thể dời sang 8 giờ 30 nếu quý khách thấy phù hợp. Tôi sẽ gửi tóm tắt sau khi xác nhận.”',
      'Đóng vai một lần khách chấp nhận và một lần cần giờ khác. Cuối cuộc gọi, nhắc lại ngày, giờ, điểm đón và trạng thái mới.', ['courtesy', 'oral']],
    ['Giải thích giá theo đúng đơn vị', 'Phân biệt per persona và per gruppo. Nêu số khách, dịch vụ, đồng tiền, phụ phí và khoản chưa xác nhận. Un supplemento là khoản phụ thu. Giá của ví dụ chỉ dùng để luyện tính và diễn đạt. Nếu giá theo đoàn, không nhân tổng đoàn với số khách.',
      '«Il prezzo è di 160 euro per gruppo, fino a quattro partecipanti. Comprende la guida. I biglietti d’ingresso si pagano a parte.»',
      '“Giá 160 euro mỗi đoàn, tối đa bốn người, gồm hướng dẫn viên. Vé vào cửa thanh toán riêng.”',
      'Viết hai báo giá mẫu cho cùng nhóm với đơn vị khác nhau. Tính tổng đúng và diễn đạt phần gồm/không gồm bằng hai câu riêng.', ['courtesy']],
    ['Đặt thông tin theo thứ tự khách cần', 'Đầu trang nói tour gì, ở đâu, dành cho ai. Dùng H2 để khách tìm được itinerary, điểm hẹn, giá và câu hỏi thực tế. Viết đoạn ngắn và CTA có tác dụng rõ, chẳng hạn kiểm tra chỗ. Chỉ ghi lịch, địa điểm và dịch vụ có căn cứ.',
      '«Passeggiata nel centro di Hanoi con guida in italiano. In tre tappe esploriamo il quartiere e la vita quotidiana. Consulta il percorso e verifica le date disponibili.»',
      '“Đi bộ ở trung tâm Hà Nội với hướng dẫn bằng tiếng Ý. Ba chặng khám phá khu phố và đời sống hằng ngày. Xem tuyến và kiểm ngày còn chỗ.”',
      'Phác H1, bốn H2 và CTA trước khi viết 500 từ. Đọc riêng các tiêu đề để kiểm người mới có tìm được giá, điểm hẹn và điều kiện không.', ['seo']],
    ['Viết FAQ một câu hỏi một ý', 'Chuyển thắc mắc thật thành câu hỏi ngắn. Đặt câu trả lời trực tiếp trước, rồi bổ sung giới hạn và link tới điều kiện liên quan. Các mục như khả năng tiếp cận, thời tiết, vé và giờ mở cửa cần nguồn và ngày kiểm.',
      '«Il tour è adatto a chi usa una sedia a rotelle? Alcuni tratti possono avere gradini. Ci contatti prima di prenotare per verificare il percorso.»',
      '“Tour có phù hợp với người dùng xe lăn không? Một số đoạn có thể có bậc. Vui lòng liên hệ trước để kiểm tuyến.” Đây là mẫu diễn đạt phần chưa xác nhận.',
      'Viết tám FAQ bao phủ giờ, gặp, giá, vé, đổi lịch, di chuyển, trẻ em và liên hệ. Đánh dấu mục nào phải kiểm trước khi đăng.', ['seo', 'courtesy']],
    ['Biên tập SEO theo câu hỏi khách đang tìm', 'So intent của từ khóa với nội dung. Giữ một chủ đề rõ cho mỗi trang, dùng heading mô tả nội dung và link nội bộ có văn bản cụ thể. Ưu tiên thông tin cần để quyết định. Snippet tìm kiếm có thể được tạo từ đoạn khác ngoài meta.',
      '«Come raggiungere il punto d’incontro» rõ hơn «Informazioni». Link «Leggi le condizioni di cancellazione» cho người đọc biết trang đích.',
      '“Cách đến điểm hẹn” rõ hơn “Thông tin”. “Đọc điều kiện hủy” mô tả chính xác đích của liên kết.',
      'Chọn một bài. Viết lại H1 theo intent, rút hai đoạn trùng và thay một link «clicca qui» bằng mô tả nội dung trang đích.', ['seo', 'snippets']],
    ['Dùng chi tiết có thể hình dung khi kể về tour', 'Chọn một góc nhìn và dẫn từ cảnh đến hành động. Thay nhiều tính từ chung bằng một chi tiết nghe hoặc thấy được. Giữ cam kết ở mức tour có thể cung cấp. Phân biệt lời mời trải nghiệm và lời bảo đảm về điều kiện thay đổi.',
      '«La passeggiata comincia quando le botteghe aprono. Ci fermiamo davanti a una vetrina per osservare come cambia la strada.»',
      '“Cuộc đi bộ bắt đầu khi các cửa hàng mở. Ta dừng trước một tủ trưng bày để nhìn con phố thay đổi.” Dùng câu này cho một lịch trình giả lập phù hợp.',
      'Viết hai intro về cùng tour, một từ góc khách lần đầu và một từ góc người thích nghề thủ công. Giữ hai lợi ích khác nhau.', ['seo', 'oral']],
    ['Quản lý câu hỏi khó và ghi điều cần kiểm', 'Phân nhóm câu hỏi về lịch sử, giá, an toàn và dịch vụ. Trả lời phần đã xác nhận, dùng non ne sono certo/a hoặc mi riservo di verificare cho phần chưa biết, sau đó hẹn cách cập nhật. Khi khách nêu hai câu hỏi, trả lời từng phần.',
      '«Posso confermare il punto d’incontro. Per sapere se l’ingresso è aperto quel giorno, devo consultare il calendario ufficiale.»',
      '“Tôi có thể xác nhận điểm hẹn. Để biết lối vào có mở ngày đó không, tôi cần xem lịch chính thức.”',
      'Thu âm mười câu trả lời ngắn. Ghi lỗi ngữ pháp và lỗi căn cứ ở hai cột riêng để chọn phần cần ôn.', ['oral', 'courtesy']],
    ['Ghép phần nói với email kinh doanh', 'Lập cue card mỗi chặng theo bối cảnh, dữ kiện, quan sát, chuyển ý. Tách thời gian nói, di chuyển và hỏi đáp trong 45 phút. Email tóm tắt đúng tour đã thuyết minh, gồm đối tượng, điểm hẹn, thời lượng, phạm vi dịch vụ và bước đặt chỗ.',
      '«Concludiamo qui il percorso. Se desidera un riepilogo con date e servizi inclusi, posso inviarlo via email.»',
      '“Ta kết thúc tuyến ở đây. Nếu quý khách muốn bản tóm tắt ngày và dịch vụ bao gồm, tôi có thể gửi qua email.”',
      'Sau bản ghi, so email với từng mốc và dịch vụ đã nói. Đánh dấu chỗ thông tin không khớp trước khi sửa câu chữ.', ['oral', 'courtesy']],
    // 39–49 · Extended speaking and handling interruptions.
    ['Dùng từ khóa để nói liên tục', 'Mỗi stop chỉ giữ các mốc gợi nhớ gồm vị trí, ý chính, một chi tiết, câu hỏi và câu chuyển. Tập nói một lần 30 giây, rồi mở thành 90 giây bằng giải thích hoặc ví dụ. Khi quên, quay lại ý chính bằng il punto principale è…',
      '«Il punto principale è il cambiamento del quartiere. Per esempio, possiamo osservare come viene usato questo spazio oggi.»',
      '“Ý chính là sự thay đổi của khu phố. Chẳng hạn, ta có thể xem không gian này được sử dụng thế nào ngày nay.”',
      'Nói 8 phút theo vài cue card. Đánh dấu chỗ ngập ngừng và sửa cue word, tránh chép cả đoạn để học thuộc.', ['oral']],
    ['Chọn câu chuyển theo quan hệ giữa hai ý', 'Dùng ora passiamo a… để đổi stop, questo ci porta a… để nối chủ đề, invece cho đối lập và in altre parole để làm rõ. Nêu một từ khóa từ ý cũ trước khi giới thiệu ý mới để khách theo kịp.',
      '«Abbiamo visto come si lavorava qui. Questo ci porta alla prossima tappa, dove parleremo del commercio.»',
      '“Ta vừa xem người ta làm việc ở đây thế nào. Điều đó dẫn sang chặng tiếp theo, nơi ta sẽ nói về thương mại.”',
      'Tạo mười câu chuyển cho các cặp stop thực tế. Đọc chúng theo tuyến để kiểm không câu nào nhắc đến một nơi chưa giới thiệu.', ['oral', 'relative']],
    ['Kể từ chi tiết quan sát được', 'Đặt người nghe ở một vị trí rồi mô tả một hành động, một âm thanh hoặc một vật. Imperfetto dựng cảnh, passato prossimo nêu một mốc. Đánh dấu nếu ví dụ là mô phỏng, còn dữ kiện về phố cần nguồn riêng.',
      '«La strada era ancora tranquilla. Poi un venditore ha aperto la sua bottega e il quartiere ha cominciato a svegliarsi.»',
      '“Con phố vẫn yên tĩnh. Rồi một người bán mở cửa hàng và khu phố bắt đầu thức dậy.”',
      'Chọn ba chi tiết khác nhau trong cùng một cảnh. Nói sáu phút theo quan sát, bối cảnh và một thay đổi, tránh lặp cùng tính từ.', ['imperfect', 'past', 'hanoi']],
    ['Diễn đạt vòng qua từ đang quên', 'Nói loại sự vật, công dụng và dấu hiệu nhận biết. Dùng è una specie di…, serve per…, è il posto dove… Khi từ bị quên là danh từ, ví dụ thường giúp khách hiểu nhanh hơn dịch từng âm.',
      '«È il posto dove si comprano i biglietti prima di entrare. Si trova vicino all’ingresso.»',
      '“Đó là nơi mua vé trước khi vào. Nó ở gần lối vào.” Bạn có thể nói câu này khi chưa nhớ biglietteria.',
      'Tự chọn 12 từ theo nhóm luogo, oggetto, persona và azione. Mỗi từ diễn đạt lại bằng một câu định nghĩa và một câu ví dụ.', ['relative', 'oral']],
    ['Giải quyết phàn nàn theo bước kiểm được', 'Ghi nhận trải nghiệm, xác nhận vấn đề cụ thể, đề xuất việc trong quyền hạn và hẹn cập nhật. Dùng Capisco che… để phản ánh ý khách và Posso verificare… cho hành động. Với bồi hoàn hoặc đổi dịch vụ, kiểm chính sách trước khi xác nhận.',
      '«Capisco che il ritardo abbia cambiato i vostri piani. Verifico le alternative e vi aggiorno prima della prossima tappa.»',
      '“Tôi hiểu việc chậm giờ đã làm thay đổi kế hoạch của quý vị. Tôi sẽ kiểm phương án và cập nhật trước chặng tiếp theo.”',
      'Đóng vai năm phút với khách phàn nàn về chờ lâu. Kết thúc bằng ai sẽ làm gì, lúc nào, và phương án nếu cần thêm thời gian.', ['courtesy', 'oral']],
    ['Đề xuất hai tuyến với khác biệt dễ quyết định', 'Hỏi khách ưu tiên thời gian, ít đi bộ hay nội dung. Nêu điều kiện của mỗi tuyến gồm điểm đến, thời lượng, chi phí và phần bị bỏ. Dùng possiamo oppure… để đưa lựa chọn và se preferite… để hỏi cả nhóm.',
      '«Possiamo fare un percorso più breve e rientrare prima, oppure mantenere la durata prevista e sostituire una tappa. Quale opzione preferite?»',
      '“Ta có thể đi tuyến ngắn và về sớm hơn, hoặc giữ thời lượng và thay một điểm. Quý vị thích phương án nào?”',
      'Soạn hai tuyến mẫu. Nói lại lựa chọn của khách, điểm hẹn mới và điều kiện phải xác nhận với đơn vị vận hành.', ['courtesy', 'oral']],
    ['Nói rõ điều chưa xác nhận và cách kiểm', 'Tách phần bạn biết, phần chưa chắc và nguồn sẽ dùng để xác minh. Dùng Al momento non posso confermare…, Mi permetta di controllare… hoặc Le confermo appena ho una risposta. Tránh hứa sẽ biết ngay khi chưa có căn cứ.',
      '«Al momento non posso confermare il prezzo per quella data. Controllo il preventivo aggiornato e le rispondo via email.»',
      '“Hiện tôi chưa thể xác nhận giá ngày đó. Tôi sẽ kiểm báo giá cập nhật và trả lời qua email.”',
      'Viết tám câu theo các nhóm giá, giờ, lịch sử và quyền truy cập. Ghi nguồn cần kiểm cho từng câu.', ['courtesy', 'oral']],
    ['Thông báo phương án thời tiết theo điều kiện đã kiểm', 'Nêu tình trạng, tác động lên tuyến, lựa chọn và mốc xác nhận. Se piove… nói điều kiện, in caso di maltempo là cụm dùng trong thông báo. Kiểm thông tin địa điểm, hướng dẫn đơn vị tổ chức và thời điểm chốt trước khi đổi điểm.',
      '«In caso di pioggia intensa, possiamo proporre una visita al coperto. Vi confermiamo il punto d’incontro entro le otto.»',
      '“Nếu mưa lớn, chúng tôi có thể đề xuất tham quan trong nhà. Chúng tôi sẽ xác nhận điểm hẹn trước tám giờ.” Đây là phương án giả lập.',
      'Lập hai kịch bản, vẫn đi được với thay đổi nhỏ và cần chuyển tuyến. Soạn thông báo chỉ rõ khách cần tới đâu và khi nào có cập nhật.', ['courtesy', 'oral']],
    ['Hỏi nhu cầu thay vì đoán về người trong đoàn', 'Dùng câu hỏi riêng tư, ngắn và tự nguyện khi cần biết nhịp đi, thời gian nghỉ hoặc yêu cầu hỗ trợ. Nói với cả đoàn bằng voi, hỏi một khách bằng Lei. Đề xuất lựa chọn có thể kiểm, chẳng hạn tuyến ít bậc khi tuyến đó đã được xác nhận.',
      '«Preferite una sosta prima di proseguire? Se ha esigenze particolari, possiamo parlarne in privato.»',
      '“Quý vị muốn nghỉ một lát trước khi đi tiếp không? Nếu quý khách có nhu cầu riêng, ta có thể trao đổi riêng.”',
      'Cho một nhóm giả lập có ba nhu cầu khác nhau. Viết một câu hỏi, một thay đổi có thể làm và cách kiểm người trong đoàn đã hiểu.', ['courtesy', 'oral']],
    ['Dựng dàn ý 45 phút có thời gian đệm', 'Phân bổ phần mở, các stop, chuyển tuyến và phần kết theo thực địa. Với mỗi stop ghi mục tiêu, hai dữ kiện, chi tiết quan sát, câu chuyển và thời lượng tối đa. Chuẩn bị Q&A 10 phút thành phần riêng nếu đề yêu cầu.',
      '«Prima di lasciare il cortile, osserviamo un ultimo dettaglio. Dopo questa tappa ci sposteremo insieme verso l’uscita.»',
      '“Trước khi rời sân, ta xem một chi tiết cuối. Sau chặng này, ta cùng di chuyển về lối ra.”',
      'Chạy thử theo đồng hồ. Gạch một ví dụ ở stop dài nhất để dự phòng khi khách hỏi nhiều hoặc di chuyển chậm.', ['oral']],
    ['Tự chấm checkpoint theo bằng chứng bản ghi', 'Tách độ rõ tuyến, độ chính xác, ngôn ngữ và tương tác. Ghi timestamp thay vì nhận xét chung như “nói chưa hay”. Khi câu hỏi khó, đánh giá việc xác nhận ý, trả lời phần biết và theo dõi phần cần kiểm.',
      '«Prima rispondo alla sua domanda sulla visita. Poi riprendiamo il percorso dal punto in cui ci siamo fermati.»',
      '“Tôi trả lời câu hỏi về chuyến tham quan trước. Sau đó ta nối lại tuyến từ chỗ đã dừng.”',
      'Ghi 45 phút thuyết minh và 10 phút hỏi đáp. Chọn một mốc tốt và một mốc cần sửa cho mỗi tiêu chí rồi thu lại phần yếu nhất.', ['oral']],
    // 50–58 · Portfolio, communication and final assessment.
    ['Biên tập ba bài blog theo vai trò khác nhau', 'Chọn bài giải đáp, bài hướng dẫn thực tế và bài kể trải nghiệm. Mỗi bài có intent, title/H1, đoạn mở, dữ kiện có nguồn và liên kết phù hợp. Kiểm ngày cập nhật cho thông tin có thể thay đổi.',
      '«Come organizzare una passeggiata nel centro di Hanoi» trả lời nhu cầu lập kế hoạch. Một bài «Cosa osservare durante la visita» phục vụ nhu cầu khác.',
      '“Cách lên kế hoạch đi bộ ở trung tâm Hà Nội” khác với “Nên quan sát gì trong chuyến tham quan”. Portfolio cho thấy bạn viết được cho cả hai nhu cầu.',
      'Ghi intent và một thay đổi có lý do cho mỗi bài. Tự kiểm H1, link, ảnh, dữ kiện và đoạn kết.', ['seo', 'hanoi']],
    ['Làm hai tour page giúp khách so sánh', 'Chọn hai tour có đối tượng và lợi ích khác nhau. Giữ bố cục so sánh được về thời lượng, điểm hẹn, cường độ, dịch vụ và điều kiện. CTA nói đúng hành động, chẳng hạn richiedi un preventivo hoặc verifica la disponibilità.',
      '«Tour a piedi per chi visita Hanoi per la prima volta. Verifica le date disponibili.» Một tour khác có thể mở bằng «Percorso dedicato alle botteghe e ai mestieri».',
      '“Tour đi bộ cho khách lần đầu đến Hà Nội. Kiểm ngày còn chỗ.” Mẫu còn lại nhấn vào cửa hàng và nghề thủ công.',
      'Cho người đọc tìm giá, điểm hẹn và điều kiện hủy từ hai trang. Sửa chỗ họ phải đoán hoặc bấm nhầm.', ['seo', 'hanoi']],
    ['Mỗi email có một mục tiêu', 'Trước tour gửi thông tin chuẩn bị và điểm hẹn. Trong tour chỉ cập nhật thay đổi cần hành động. Sau tour cảm ơn, nhắc dịch vụ hỗ trợ hoặc xin phản hồi theo chính sách kênh. Dùng kênh riêng cho chi tiết đặt chỗ.',
      '«Le ricordiamo il punto d’incontro indicato nella conferma. In caso di ritardo, ci contatti al numero riportato nel riepilogo.»',
      '“Chúng tôi nhắc lại điểm hẹn trong xác nhận. Nếu đến muộn, xin liên hệ số ghi trong bản tóm tắt.”',
      'Viết subject và một CTA cho mỗi email. Kiểm cả ba dùng cùng ngày, giờ và điểm hẹn đã được xác nhận.', ['courtesy']],
    ['Phản hồi review theo nội dung cụ thể', 'Review tích cực có thể cảm ơn và nhắc một chi tiết. Review hỗn hợp cần ghi nhận cả điểm tốt và điểm cần xử lý. Review tiêu cực cần nói bước kiểm tra, tránh tranh cãi công khai. Mời khách nhắn riêng nếu cần mã đặt chỗ.',
      '«Grazie per il suo commento sulla visita. Ci dispiace per l’attesa. Se ci contatta in privato, possiamo verificare l’orario della partenza.»',
      '“Cảm ơn nhận xét về chuyến tham quan. Chúng tôi tiếc vì quý khách phải đợi. Nếu liên hệ riêng, chúng tôi có thể kiểm giờ khởi hành.”',
      'Viết ba phản hồi có giọng điệu nhất quán. Đọc lại để tìm chi tiết cá nhân, lời hứa chưa duyệt và câu nghe như đổ lỗi.', ['courtesy', 'reviews']],
    ['Đọc KPI với cùng mẫu số và kỳ đo', 'Impression là lần hiển thị theo định nghĩa công cụ. Click là lượt nhấp được ghi nhận. CTR = click/impression. Tỷ lệ đặt tour cần nêu mẫu số, ví dụ lượt đặt chia cho phiên bắt đầu đặt. Tách chỉ số tìm kiếm và chỉ số mua.',
      '«La pagina ha ricevuto 50 clic su 1.000 impressioni. Il CTR è del 5%. Per valutare le prenotazioni serve un dato separato.»',
      '“Trang có 50 lượt nhấp trên 1.000 lần hiển thị. CTR là 5%. Để đánh giá đặt chỗ cần số liệu riêng.”',
      'Lập bảng giả lập cho hai kỳ cùng độ dài. Tính tỷ lệ, ghi nguồn và nêu một giả thuyết cần kiểm thay vì suy ra nguyên nhân chỉ từ tỷ lệ.', ['metrics']],
    ['Giữ nhịp trong một tour dài', 'Phân bố mở, stop, chuyển tuyến, thời gian đệm và kết. Với mỗi stop chọn một trọng tâm, một chi tiết và một cơ hội tương tác. Khi thiếu thời gian, rút một ví dụ phụ trước khi bỏ chỉ dẫn cho đoàn.',
      '«Ci restano dieci minuti. Vi propongo di concludere con il dettaglio principale e poi di lasciare spazio alle domande.»',
      '“Ta còn mười phút. Tôi đề xuất kết bằng chi tiết chính rồi dành thời gian cho câu hỏi.”',
      'Ghi 60 phút. Chấm theo rõ nội dung, đúng giờ, chuyển ý, độ chính xác và cách đáp câu hỏi. Chọn hai điểm sửa bằng timestamp.', ['oral']],
    ['Dùng mock final để tìm lỗi lặp', 'Chạy bài như buổi thi và lưu một bản ghi đầy đủ. Ghi từng lỗi kèm phút, tác động và mẫu sửa. Tách lỗi đơn lẻ khỏi lỗi lặp nhiều lần như trộn Lei/voi hoặc nói một ngày không có căn cứ.',
      '«Mi correggo. L’incontro è alle nove, non alle otto. Vi mando subito il riepilogo aggiornato.»',
      '“Tôi xin sửa lại, điểm hẹn lúc chín giờ, không phải tám. Tôi gửi tóm tắt cập nhật ngay.” Cách sửa công khai cần rõ nội dung sai và thông tin mới.',
      'Sau mock 60 phút, chọn ba lỗi lặp có tác động lớn nhất và tập lại đoạn chứa chúng. Lưu cả mẫu trước và sau sửa.', ['oral', 'courtesy']],
    ['Sửa lỗi bằng cặp câu tối thiểu', 'Với mỗi lỗi, ghi câu gốc, câu sửa, lý do và một câu mới cùng cấu trúc. Dùng một thay đổi mỗi lần để thấy chính xác điểm khác. Ôn xen kẽ lỗi mạo từ, động từ, register và lỗi thông tin.',
      '«Ci sono un mercato» → «C’è un mercato». Đổi dữ kiện thành hai chợ thì nói «Ci sono due mercati».',
      '“Có một chợ” đi với c’è. Khi số lượng đổi sang hai, cả động từ và danh từ đổi.',
      'Chọn mười câu khó trong Error Log. Làm lại sau một khoảng nghỉ, rồi dùng ít nhất ba câu đã sửa trong đoạn tour.', ['articles', 'indicative', 'oral']],
    ['Nộp phần nói, Q&A và portfolio có thể kiểm', 'Chốt tuyến, thời lượng, nguồn, cue card và phương án câu hỏi. Phần nói 60 phút và Q&A 10–15 phút là yêu cầu của khóa. Portfolio cần bài blog, tour page và mẫu giao tiếp được rà ngôn ngữ, nguồn và thông tin thương mại.',
      '«Concludiamo il percorso qui. Prima di salutarci, possiamo riprendere una domanda o chiarire un dettaglio del programma.»',
      '“Ta kết thúc tuyến ở đây. Trước khi chào, ta có thể quay lại một câu hỏi hoặc làm rõ một chi tiết lịch trình.”',
      'Chạy thử từ đầu đến cuối. Kiểm bản ghi phát được, nguồn và link hoạt động, và chấm từng đầu ra theo rubric trước khi đánh dấu hoàn thành.', ['oral', 'seo']]
  ];

  const heading = text => ({ type: 'subheading', text });
  const paragraph = text => ({ type: 'text', text });

  for (const item of window.CURRICULUM.lessons) {
    const [topic, theory, example, explanation, verify, sources] = lessons[item.number - 1];
    const grammar = item.sections[1];
    grammar.guideLabel = 'Ngữ pháp và cách dùng';
    grammar.blocks.push(
      heading(topic), paragraph(theory),
      heading('Ví dụ có giải thích'), { ...paragraph(example), lang: 'it' }, paragraph(explanation),
      heading('Áp dụng trước khi làm bài'), paragraph(verify)
    );
    grammar.sources = sources.map(source => refs[source]);
  }

  // These wording corrections keep exercise and answer indices intact.
  const [greeting, past, pastEssere, pronouns, relative] = [1, 6, 7, 10, 12].map(number => window.CURRICULUM.lessons[number - 1]);
  greeting.sections[8].blocks[0].text = 'A. Completa con essere, avere, chiamarsi o stare';
  greeting.sections[8].blocks[1].text =
    '1) Io ___ la vostra guida. 2) Mi ___ Anna. 3) Noi ___ due bambini nel gruppo. 4) Lei ___ bisogno di aiuto? 5) Come ___ oggi, signora? (stare)';
  past.sections[8].blocks[5].text = '1) Maria ha visitata il museo. 2) Noi ha visto il monumento. 3) Ho ancora non visitato il museo.';
  past.sections[9].blocks[5].text = '1) Maria ha visitato il museo. 2) Noi abbiamo visto il monumento. 3) Non ho ancora visitato il museo.';
  past.sections[9].blocks[1].text = 'visitato / fatto / visto (anche veduto, meno comune) / preso / scritto / provato';
  pastEssere.sections[9].blocks[3].text = 'Vì đề không nêu chủ ngữ, có nhiều cách chia đúng. Ví dụ: 1) ho/abbiamo visitato; 2) siamo/siete/sono arrivati; 3) ho/abbiamo preso; 4) siamo/siete/sono tornate (nhóm nữ); 5) ho/abbiamo visto. Với visitato, preso và visto có thể dùng các ngôi khác của avere nếu chủ ngữ phù hợp.';
  pronouns.sections[9].blocks[7].text = '1) Le mostrerò la mappa. 2) La accompagnerò all’ingresso. 3) Le invierò la conferma. Cũng có thể dùng hiện tại để nói việc tương lai khi ngữ cảnh đã làm rõ thời gian.';
  relative.sections[8].blocks[0].text = 'A. Completa con che, cui o una forma di luogo adatta';

  window.CURRICULUM.lessons[7].sections[1].blocks.push(
    heading('Bảng chia imperfetto'),
    { type: 'table', rows: [
      ['Ngôi', '-are', '-ere', '-ire', 'essere'],
      ['io', '-avo', '-evo', '-ivo', 'ero'],
      ['tu', '-avi', '-evi', '-ivi', 'eri'],
      ['lui / lei / Lei', '-ava', '-eva', '-iva', 'era'],
      ['noi', '-avamo', '-evamo', '-ivamo', 'eravamo'],
      ['voi', '-avate', '-evate', '-ivate', 'eravate'],
      ['loro', '-avano', '-evano', '-ivano', 'erano'],
    ] }
  );

  const evidence = {
    19: 'Chọn một địa điểm đã biết. Thuyết minh 3 phút với một dữ kiện có nguồn và một quan sát tại chỗ. Ghi tên nguồn, câu tiếng Ý và chỗ cần kiểm thêm.',
    28: 'Dùng cue card từ bài 16 và ba chặng đã tập. Mời một người đóng vai khách hỏi ít nhất hai câu bạn chưa thấy trước. Lưu bản ghi và ghi hai chỗ cần sửa với mốc thời gian.',
    29: 'Soạn thư từ tình huống khách hỏi tour cho 4 người. Thư cần xác nhận trạng thái, ngày giờ địa phương, điểm hẹn, đơn vị giá, phần bao gồm và cách đổi lịch. Dùng chi tiết giả lập đã ghi rõ.',
    38: 'Kéo dài tuyến 30 phút của bài 28. Thêm một chặng và thời gian hỏi đáp. Chấm theo độ rõ tuyến, độ chính xác và cách trả lời. Giữ lại các đoạn vấp để luyện từ bài 39 đến 47.',
    39: 'Lấy một đoạn yếu từ bản ghi 45 phút của bài 38. Luyện lại bằng cue card 8 phút, rồi nghe hai bản để so độ rõ và mức phụ thuộc vào văn bản.',
    48: 'Dùng bản ghi bài 38 để sửa dàn ý 45 phút. Ghi thời lượng từng stop, một câu nối, căn cứ cho dữ kiện và phần có thể rút nếu chậm.',
    49: 'Chạy lại tuyến đã sửa ở bài 48. Nhờ người nghe hỏi xen vào và đổi cách hỏi. Ghi mốc thời gian bạn trả lời được, lúc phải hỏi lại và câu cần xác minh.',
    55: 'Nối thêm các stop vào bản 45 phút. Nhờ người nghe kiểm tra tuyến và đặt câu hỏi ở một điểm bất ngờ. Lưu bản ghi và ghi một nhận xét về nhịp, độ rõ, căn cứ thông tin và cách điều phối.',
    56: 'Dùng tuyến đã tập ở bài 55. Nhờ một người đóng vai khách hỏi về giờ, đổi tuyến và một chi tiết bạn chưa biết. Tự nghe lại và đưa lỗi lặp sang bài 57.',
    58: 'Dẫn thử tuyến 60 phút bằng cue card và làm 10–15 phút hỏi đáp với người đối thoại. Chốt portfolio gồm bài viết, trang tour và email mẫu. Xin phản hồi về độ dễ hiểu, tính chính xác, cách xác nhận nhu cầu và xử lý câu hỏi chưa biết. Ghi việc cần sửa trước khi dùng với khách.'
  };
  for (const item of window.CURRICULUM.lessons) {
    if (item.number < 19) continue;
    const [topic, theory, example, explanation, verify] = lessons[item.number - 1];
    item.sections[8].blocks.unshift(
      { type: 'number', text: 'Không nhìn bài: giải thích bằng lời của bạn cách áp dụng “' + topic + '” và nêu một ví dụ phù hợp.' },
      { type: 'number', text: 'Thực hành theo chủ đề: ' + verify }
    );
    item.sections[9].blocks.unshift(
      paragraph('Gợi ý đối chiếu, không phải lời giải duy nhất: ' + theory),
      paragraph('Ví dụ tham khảo: ' + example + ' ' + explanation)
    );
    item.sections[9].sources = item.sections[1].sources;
    const practice = item.sections[11];
    practice.practiceLead = true;
    practice.guideLabel = 'Bài thực hành áp dụng';
    item.sections[8].guideLabel = 'Luyện câu và từ';
    if (evidence[item.number]) {
      practice.blocks.push(heading('Cách thực hành và lưu minh chứng'), paragraph(evidence[item.number]));
    }
  }
})();

