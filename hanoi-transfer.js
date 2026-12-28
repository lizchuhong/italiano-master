// A single transfer lesson. Practice dialogue only. No booking information is sent or stored here.
(() => {
  'use strict';
  const base='#tour-ha-noi-3012/don-khach';
  const title='Từ sân bay về khách sạn';
  // The same guest-facing story is read in the coach lesson, the continuous script and the PDF.
  const storySources=['jadeArrival','lakeBranch','hanoiDragon','hanoiName','haMeaning','hanoiMorning','hanoiKitchen','tueAn','cafeDinh','phoTen','loadingT'];
  // These lines are spoken on the arrival morning, before the hotel confirms availability.
  const morning=[
    ['Sau chuyến bay','Avete la mattinata libera. Per chi ha chiesto la Sapphire, la colazione è già inclusa.','Cả sáng nay quý vị được tự do. Giá phòng Sapphire nhận sớm đã gồm ăn sáng.'],
    ['Hỏi phòng sớm','Il check-in normale è dalle due del pomeriggio. All’arrivo chiedo se le camere sono già pronte.','Giờ nhận phòng thông thường từ 14h. Tới nơi tôi sẽ hỏi xem phòng đã sẵn sàng chưa.'],
    ['Nghỉ hoặc gửi đồ','Chi ha la camera pronta può riposarsi. Chi aspetta può lasciare i bagagli in hotel.','Nếu có phòng, quý vị có thể lên nghỉ ngay. Nếu chưa, mình cứ gửi hành lý ở khách sạn.'],
    ['Mời đi dạo','Se vi va di fare due passi, il lago Hoàn Kiếm è a pochi minuti a piedi dall’hotel.','Nếu muốn đi dạo, từ khách sạn ra hồ Hoàn Kiếm chỉ mất vài phút đi bộ.'],
    ['Nhịp sống bên hồ','A quest’ora c’è già chi passeggia lungo la riva e chi fa ginnastica sotto gli alberi.','Giờ này đã có người đi dạo ven hồ, có người tập thể dục dưới tán cây.'],
    ['Từ bờ hồ đến bữa sáng','Se vi va di mangiare fuori, potete fare colazione con il phở, una zuppa di tagliatelle di riso.','Nếu thích ăn sáng bên ngoài, quý vị có thể thử phở ngay gần hồ, món ăn với sợi phở làm từ gạo và nước dùng nóng.'],
    ['Rủ khách thử cà phê trứng','E dopo colazione, un caffè? Voi come lo prendete? Nero, con il latte… o con l’uovo?','Ăn sáng xong, mình uống cà phê nhé. Quý vị thường uống cà phê đen, cà phê sữa… hay cà phê trứng ạ?'],
    ['Đợi khách phản ứng','Sì, proprio con l’uovo! Qui ad Hanoi, sul caffè caldo versiamo una crema d’uovo dolce e soffice.','Vâng, đúng là trứng đấy ạ! Ở Hà Nội, người ta phủ một lớp kem trứng ngọt, bông mịn lên cà phê nóng.'],
    ['Gợi cách thưởng thức','Affondate il cucchiaino fino in fondo, così assaggiate insieme la crema e il caffè.','Quý vị thử đưa thìa xuống tận đáy để nếm cùng lúc vị béo của kem và vị đậm của cà phê.']
  ];
  const city=[
    ['Trở lại khung cảnh bên hồ','Quando sarete in riva al lago, guardate gli alberi che si specchiano nell’acqua.','Khi ra đến hồ, quý vị thử ngắm những hàng cây soi bóng xuống mặt nước.'],
    ['Dấu tích sông Hồng','È difficile immaginare che proprio lì, secoli fa, scorresse un ramo del Fiume Rosso.','Thật khó hình dung cách đây nhiều thế kỷ, một nhánh sông Hồng từng chảy qua chính nơi ấy.'],
    ['Từ dòng sông đến con thuyền','Anche la storia dell’antica capitale comincia sull’acqua, a bordo di una barca.','Câu chuyện về kinh đô xưa cũng bắt đầu trên mặt nước, trên một con thuyền.'],
    ['Nhà vua chọn kinh đô','Nel 1010 il re Lý Thái Tổ trasferì la capitale da Hoa Lư a Đại La, l’odierna Hanoi.','Năm 1010, vua Lý Thái Tổ dời đô từ Hoa Lư về Đại La, vùng đất Hà Nội ngày nay.'],
    ['Kể truyền thuyết','Secondo la leggenda, quando la barca si fermò davanti alla cittadella, il re vide un drago d’oro levarsi in volo.','Tương truyền, khi thuyền dừng trước thành, nhà vua thấy một con rồng vàng bay lên.'],
    ['Tên gọi Thăng Long','Fu così che il re chiamò la nuova capitale Thăng Long, «il drago che si alza in volo».','Vì thế, vua đặt tên kinh đô mới là Thăng Long, nghĩa là “rồng bay lên”.'],
    ['Từ Thăng Long đến Hà Nội','E il nome Hà Nội? Per quello dobbiamo aspettare più di otto secoli.','Còn tên Hà Nội thì sao? Phải hơn tám thế kỷ sau, cái tên ấy mới xuất hiện.'],
    ['Giải thích mốc 1831','Nel 1831 l’imperatore Minh Mạng istituì la provincia di Hà Nội, con l’antica Thăng Long come capoluogo.','Năm 1831, vua Minh Mạng lập tỉnh Hà Nội, lấy vùng kinh thành Thăng Long xưa làm tỉnh lỵ.'],
    ['Khép lại bên hồ','E sapete cosa significa «hà»? Fiume. Oggi, dalla riva del lago, quel fiume lo ritrovate nel nome della città.','Quý vị biết “hà” nghĩa là gì không? Là sông. Hôm nay, đứng bên hồ, ta vẫn gặp lại dòng sông ấy trong tên thành phố.']
  ];
  const spokenMorning=[...morning,...city];
  // Two independent loops from the hotel. Each cue, including the return,
  // belongs to a single route. The displayed opening times are indicative.
  const breakfast=[
    {key:'ha-noi~ho',title:'A · Ven hồ  /  Tuệ An từ 6h30 · Café Đinh từ 7h',
      stops:[['Tuệ An','14B Báo Khánh'],['Café Đinh','13 Đinh Tiên Hoàng']],
      cues:[
        ['A · Từ khách sạn đi ăn sáng','Da Hàng Trống prendete via Báo Khánh verso il lago.','Từ Hàng Trống, quý vị rẽ vào Báo Khánh đi về phía hồ.'],
        ['A · Gọi bánh cuốn','Al 14B, da Tuệ An, provate i bánh cuốn, sfoglie di riso al vapore.','Tới quán Tuệ An ở số 14B, quý vị thử bánh cuốn, món bánh gạo mỏng hấp chín.'],
        ['A · Ra hồ rồi rẽ trái','Al lago girate a sinistra su Lê Thái Tổ. Tenete il lago sulla destra.','Đi tiếp ra hồ, rẽ trái vào Lê Thái Tổ, giữ hồ bên tay phải.'],
        ['A · Qua quảng trường đến Café Đinh','Oltre piazza Đông Kinh Nghĩa Thục trovate il Café Đinh al 13 di via Đinh Tiên Hoàng.','Qua quảng trường Đông Kinh Nghĩa Thục, quý vị tìm Café Đinh ở số 13 Đinh Tiên Hoàng.'],
        ['A · Cà phê trứng và đường về','Dopo il caffè all’uovo, rifate la stessa strada fino al 92–94 di Hàng Trống.','Thử cà phê trứng ở đó rồi đi đường cũ về khách sạn ở 92–94 Hàng Trống.']
      ]},
    {key:'ha-noi~nha-tho',title:'B · Nhà thờ Lớn  /  Phở 10 từ 6h · Loading T từ 8h',
      stops:[['Phở 10','10 Lý Quốc Sư'],['Loading T','8 Chân Cầm']],
      cues:[
        ['B · Đi về phía Nhà thờ Lớn','Da Hàng Trống seguite via Nhà Thờ fino alla cattedrale di San Giuseppe.','Từ Hàng Trống, theo phố Nhà Thờ đến Nhà thờ Lớn.'],
        ['B · Rẽ phải tìm Phở 10','Girate a destra in via Lý Quốc Sư. Al numero 10 provate il phở di manzo.','Đối diện nhà thờ, rẽ phải vào Lý Quốc Sư. Quán số 10 bán phở bò.'],
        ['B · Ghé Loading T từ 8h','Per il caffè all’uovo girate a sinistra in via Chân Cầm.','Muốn uống cà phê trứng, quý vị rẽ trái vào Chân Cầm.'],
        ['B · Tìm lối lên quán','Loading T è al numero 8, al primo piano. Di solito apre alle otto.','Loading T ở số 8, trên tầng hai. Quán thường mở lúc 8h.'],
        ['B · Nhắc lại địa chỉ khách sạn','Per tornare ripassate dalla cattedrale e seguite via Nhà Thờ fino a Hàng Trống. L’hotel è al 92–94.','Khi về, đi qua nhà thờ, theo phố Nhà Thờ ra Hàng Trống. Khách sạn ở số 92–94.']
      ]}
  ];
  const breakfastHint='Giờ mở cửa tham khảo. Kiểm tra trước khi đi. Chọn từng chặng trên Google Maps, tuyến thực tế có thể khác.';
  const story=[
    ['Đón khách khoảng 6h · Bữa sáng đã gồm trong giá phòng sớm, dạo hồ tùy ý',morning],
    ['Chuyện Hà Nội · Từ mặt hồ đến tên thành phố',city]
  ].map(([title,cues])=>[title,...[2,1].map(i=>cues.map(row=>row[i]).join(' '))]);
  // [cue, spoken Italian, Vietnamese]. Keep the same wording
  // in the short cards, read-aloud queue, both readers and printed edition.
  // Text and Maps links are shared by the short cards, both readers and both PDFs.
  // Maps can adjust the walking route. Never add a guest's location or booking details.
  const addresses=[
    'The Oriental Jade Hotel, 92-94 Hàng Trống, Hoàn Kiếm, Hà Nội',
    'Serene Signature Spa, 61 Mã Mây, Hoàn Kiếm, Hà Nội',
    'Viet Rice Essence, 93 Phùng Hưng, Hoàn Kiếm, Hà Nội'
  ];
  const walkUrl=(from,to)=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(from)+
    '&destination='+encodeURIComponent(to)+'&travelmode=walking';
  for(const route of breakfast){
    const names=['Khách sạn',...route.stops.map(s=>s[0])];
    const points=[addresses[0],...route.stops.map(([name,street])=>name+', '+street+', Hoàn Kiếm, Hà Nội')];
    route.legs=points.map((from,i)=>{
      const next=(i+1)%points.length;
      return {label:names[i]+' → '+names[next],href:walkUrl(from,points[next])};
    });
  }
  const walks=[
    {label:'Khách sạn → Spa',cues:[
      ['Từ khách sạn đến Hàng Gai','Dall’hotel seguite via Hàng Trống fino a Hàng Gai e girate a destra.','Từ khách sạn, quý vị đi theo phố Hàng Trống đến Hàng Gai rồi rẽ phải.'],
      ['Qua Hàng Đào và Hàng Bạc','Svoltate a sinistra in Hàng Đào, a destra in Hàng Bạc e poi a sinistra in Mã Mây.','Rẽ trái vào Hàng Đào, rẽ phải vào Hàng Bạc rồi rẽ trái vào Mã Mây.'],
      ['Nhận đúng chi nhánh','Al numero 61 trovate la Serene Signature Spa. Il massaggio è previsto per le diciotto e trenta.','Serene Signature Spa ở số 61. Lịch massage dự kiến lúc 18h30.']
    ]},
    {label:'Spa → Nhà hàng',cues:[
      ['Rời spa','Dopo il massaggio tornate verso Hàng Bạc e lì girate a destra.','Sau khi massage, quý vị quay lại đường cũ. Đến Hàng Bạc thì rẽ phải.'],
      ['Đi thẳng qua hai đoạn phố','Proseguite dritto lungo Hàng Bồ e poi Bát Đàn fino a Phùng Hưng.','Cứ đi thẳng theo Hàng Bồ rồi Bát Đàn đến phố Phùng Hưng.'],
      ['Tìm nhà hàng','Seguite la mappa fino al numero 93 di via Phùng Hưng, dove trovate il ristorante Viet Rice Essence.','Từ đó, theo bản đồ đến số 93 phố Phùng Hưng. Đó là nhà hàng Viet Rice Essence.']
    ]},
    {label:'Nhà hàng → Khách sạn',cues:[
      ['Quay về sau bữa tối','Dopo cena ripercorrete Bát Đàn e Hàng Bồ in senso inverso. Girate a destra in Hàng Đào.','Sau bữa tối, quý vị đi ngược lại theo Bát Đàn và Hàng Bồ. Rẽ phải vào Hàng Đào.'],
      ['Tìm lại khách sạn','Girate a destra in Hàng Gai e a sinistra in Hàng Trống. L’Oriental Jade è al numero 92–94.','Rẽ phải vào Hàng Gai rồi rẽ trái vào Hàng Trống. Khách sạn The Oriental Jade ở số 92–94.'],
      ['Nếu khách bị lạc','Se vi perdete, mandatemi la vostra posizione e vi aiuto a ritrovare la strada.','Nếu bị lạc, quý vị gửi vị trí cho tôi nhé. Tôi sẽ giúp quý vị tìm đường.']
    ]}
  ].map((leg,i)=>({...leg,href:walkUrl(addresses[i],addresses[(i+1)%addresses.length])}));
  const mapHint='Mở Google Maps để đi bộ. Tuyến thực tế có thể khác lời mẫu. Kiểm tra lại điểm đến trước khi đi.';
  function mapLinks({el,link},legs=walks,label='Đường đi bộ tối 29/12'){
    const nav=el('nav',null,'hn-walks');
    nav.setAttribute('aria-label',label);
    for(const leg of legs){
      const a=link('Bản đồ · '+leg.label,leg.href);
      a.target='_blank';a.rel='noopener noreferrer';nav.append(a);
    }
    return nav;
  }
  const exchange=[
    ['Trước khi ra xe · Hỏi nhu cầu đổi tiền','Prima di uscire, qualcuno di voi vorrebbe cambiare degli euro in dong vietnamiti?','Trước khi ra xe, có ai muốn đổi euro sang tiền Việt không ạ?'],
    ['Đổi tại sân bay','Qui al Terminal 2, nell’ala est, c’è lo sportello di Sóng Việt. Controllo se è aperto.','Ở cánh Đông nhà ga T2 có quầy Sóng Việt. Để tôi xem quầy mở chưa.'],
    ['Hỏi tỷ giá và phí','Verifichiamo il tasso di cambio e le eventuali commissioni.','Tôi sẽ giúp hỏi tỷ giá và phí.'],
    ['So tiền thực nhận','Così, per esempio, sapete quanti dong vi restano cambiando cento euro.','Như vậy, đổi một trăm euro sẽ biết thực nhận bao nhiêu đồng.'],
    ['Đổi tại khách sạn hoặc ngân hàng','Potete cambiare direttamente in hotel, se il servizio è disponibile, o in una banca vicino all’hotel.','Quý vị cũng có thể đổi trực tiếp ở khách sạn nếu có dịch vụ, hoặc tại ngân hàng gần khách sạn.'],
    ['29/12/2026 · Chỉ một phòng đôi nhận sớm','Per regolarvi con il cambio, ricordate che avete chiesto il check-in anticipato per una sola camera.','Trước khi quyết định đổi bao nhiêu, quý vị lưu ý sáng nay đoàn đã đăng ký nhận sớm một phòng.'],
    ['Sapphire Old Quarter View · Giường đôi','È una Sapphire con letto matrimoniale e vista sul Quartiere Antico.','Đó là phòng Sapphire một giường đôi, nhìn ra phố cổ.'],
    ['Khoảng 7h30–14h · Đã gồm ăn sáng','L’orario richiesto è dalle sette e mezza circa alle due del pomeriggio, colazione inclusa.','Thời gian đăng ký từ khoảng 7h30 đến 14h, đã gồm bữa sáng.'],
    ['6.000.000 đ cho cả phòng · Khách trả lễ tân','Il prezzo concordato è di sei milioni di dong per la camera, da pagare direttamente alla reception.','Giá ưu đãi là 6 triệu đồng cho cả phòng, quý vị trả trực tiếp tại lễ tân.'],
    ['Hỏi nhu cầu trước khi rời sân bay','Se volete pagare in contanti, preferite cambiare qui il necessario per la camera?','Nếu muốn trả tiền mặt, quý vị có muốn đổi đủ tiền phòng ngay ở đây không ạ?'],
    ['Cả ngày tự do · Đổi thêm ở Hà Trung','Per il resto, oggi avete la giornata libera. Potete anche cercare un ufficio di cambio autorizzato in via Hà Trung.','Còn tiền chi tiêu, hôm nay quý vị có cả ngày tự do nên có thể tìm điểm đổi tiền được cấp phép trên phố Hà Trung.']
  ];
  const evening={
    hours:[
      ['29/12 · Xác nhận giờ massage','Per stasera, 29 dicembre, è previsto un massaggio alle diciotto e trenta. Vi va bene questo orario?','Tối nay, 29/12, đoàn mình có lịch massage lúc 18h30. Giờ này có tiện cho quý vị không ạ?'],
      ['Hỏi giờ ăn tối','Dopo il massaggio, a che ora preferireste cenare?','Sau khi massage, quý vị muốn dùng bữa tối lúc mấy giờ ạ?'],
      ['Chờ cả hai nơi phản hồi','Sento il centro massaggi e il ristorante e vi confermo gli orari appena mi rispondono.','Tôi sẽ liên hệ với spa và nhà hàng. Khi nhận được phản hồi, tôi sẽ báo lại giờ cho quý vị.']
    ],
    diet:[
      ['Hỏi về suất chay','Qualcuno di voi è vegetariano o vegano?','Trong đoàn có ai ăn chay hoặc thuần chay không ạ?'],
      ['Hỏi món cần tránh','Ci sono alimenti che non mangiate o a cui siete allergici? Potete dirmelo anche in privato.','Có thực phẩm nào quý vị kiêng hoặc dị ứng không ạ? Quý vị có thể trao đổi riêng với tôi.'],
      ['Nếu có người ăn chay · Hỏi số suất và thành phần','Se vi serve un menù vegetariano, per quante persone lo chiedo? Per chi è vegetariano, vanno bene uova e latticini?','Nếu có người ăn chay, tôi đặt mấy suất ạ? Anh chị ăn chay có dùng được trứng và các sản phẩm từ sữa không?']
    ],
    gift:[
      ['Lấy SIM tại lễ tân The Oriental Jade rồi nói với đoàn','Questa scheda SIM è un piccolo omaggio per il vostro gruppo.','Chiếc SIM này là một món quà nhỏ chúng tôi xin tặng cả đoàn.'],
      ['Trao cho người đại diện','A chi di voi posso consegnarla?','Tôi có thể trao chiếc SIM này cho anh chị nào trong đoàn ạ?']
    ],
    directions:[
      ['Chỉ đường trên bản đồ','Vi mostro sulla mappa come arrivare a piedi alla spa, poi al ristorante e infine come tornare qui.','Tôi chỉ trên bản đồ đường đi bộ đến spa, từ đó đến nhà hàng rồi về khách sạn nhé.'],
      ['Để khách tự đi','Vi mando i link, così potete andarci per conto vostro.','Tôi gửi các đường dẫn để quý vị tự đi nhé.'],
      ['Kiểm tra bản đồ','Riuscite ad aprire la mappa?','Quý vị mở được bản đồ chưa ạ?'],
      ...walks.flatMap(leg=>leg.cues)
    ]
  };
  // For the guide only. Keep supplier messages out of playback and grading.
  const serviceNotes=[
    'Spa · Đoàn đồng ý lịch massage 18h30 ngày 29/12. Anh/chị xác nhận lại và gửi giúp em vị trí nhé.',
    'Nhà hàng · Tối 29/12 đoàn muốn ăn lúc [giờ], cần [số] suất chay, kiêng [món]. Nhờ xác nhận giờ, thực đơn và vị trí.',
    'Chỉ dùng mẫu sau khi hỏi khách. Nếu khách muốn đổi giờ, hỏi lại bên dịch vụ rồi báo kết quả cho khách.'
  ];
  const coach=[...evening.hours,...evening.diet];
  const hotel=[...evening.gift,...evening.directions];
  const dialogue=cues=>cues.map(([,it,vi])=>[it,vi]);
  const script=(cues,i)=>cues.map(row=>row[i]).join(' ');
  const task={
    id:'airport-transfer',title,stage:'transfer',
    prompt:'Đánh giá đoạn thực hành đón khách bằng tiếng Ý. Có thể là một tình huống riêng hoặc cả ba lượt ở sân bay, trên xe và tại khách sạn. Chỉ chấm phần đã gửi. Tên, giờ, khách sạn và số khách là ví dụ luyện tập. Không suy diễn dịch vụ hay yêu cầu thông tin cá nhân.',
    criteria:['Lời chào và cách xưng hô phù hợp với số người nghe','Hướng dẫn rõ việc tiếp theo và kiểm tra khách đã hiểu','Diễn đạt tự nhiên, phân biệt thông tin đã xác nhận và dự kiến']
  };
  const scenes=[
    {
      id:'san-bay',place:'Sảnh đến',name:'Chào và nhận đúng đoàn',
      cue:'Trước khi khách ra, đối chiếu chuyến bay, điểm gặp, biển đón, số khách và liên lạc với lái xe. Khi gặp khách, chào một người, xác nhận đúng đoàn rồi mới giới thiệu với mọi người.',
      quick:[
        ['Xác nhận với trưởng đoàn','Buongiorno! È Lei la responsabile del gruppo Aurora?','Xin chào! Chị là trưởng đoàn Aurora phải không ạ?'],
        ['Quay sang chào cả đoàn','Benvenuti in Vietnam! Sono Linh, la vostra guida.','Chào mừng quý vị đến Việt Nam! Tôi là Linh, hướng dẫn viên của đoàn.']
      ],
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
      id:'hanh-ly',place:'Trước khi ra xe',name:'Kiểm hành lý · Đổi tiền và nhận phòng sớm',
      cue:'Đếm người cùng trưởng đoàn, hỏi xem ai còn chờ hành lý. Cho khách thời gian đi vệ sinh hoặc lấy nước. Hỏi khách có cần đổi tiền. Nhắc giá phòng sớm trước khi khách quyết định đổi bao nhiêu. Nếu khách muốn đổi, thống nhất lại giờ tập trung tại quầy thông tin.',
      quick:[
        ['Kiểm đủ người và hành lý','Ci siamo tutti? Avete tutti i bagagli?','Đoàn mình đủ người chưa ạ? Quý vị đã lấy đủ hành lý chưa?'],
        ['Nếu chỉ cần nghỉ nhanh · Hẹn lại ở quầy thông tin','Ci ritroviamo qui, al banco informazioni, tra cinque minuti.','Năm phút nữa mình gặp lại ở đây, tại quầy thông tin nhé.'],
        ...exchange
      ],
      lines:[
        ['Siete in otto, giusto? Ci siamo tutti?','Đoàn có tám người, đúng không ạ? Chúng ta đã đủ người chưa?'],
        ['Avete ritirato tutti i bagagli? Qualcuno ha bisogno di aiuto con le valigie?','Quý vị đã lấy đủ hành lý chưa? Có ai cần giúp mang va li không?'],
        ['Prima di uscire, qualcuno vuole andare in bagno o prendere dell’acqua?','Trước khi ra ngoài, có ai muốn đi vệ sinh hoặc lấy nước không?'],
        ...dialogue(exchange),
        ['Ci ritroviamo qui, accanto al banco informazioni, prima di andare al pulmino.','Trước khi ra xe, mình gặp lại ở đây, cạnh quầy thông tin nhé.']
      ],
      source:'airportExchange',
      note:'Đón đoàn khoảng 6h. Quầy Sóng Việt 1-E05K3-2 ở khu công cộng tầng 1, cánh Đông T2, niêm yết mở từ 5h. Kiểm tra lại khi đến. Nếu khách hỏi “Dove conviene cambiare?”, có thể đáp “Confrontiamo quanto ricevereste dopo le commissioni” (Mình so số tiền thực nhận sau phí nhé). 100 euro chỉ là ví dụ. Ngày 29/12/2026, một phòng Sapphire nhận sớm khoảng 7h30–14h kèm ăn sáng, 6.000.000 đ/phòng do khách trả tại lễ tân. Hỏi riêng khách nhận phòng. Kiểm tra lại giờ, cách thanh toán và dịch vụ đổi tiền trước khi hứa với khách. Chỉ gợi ý điểm được phép.',
      guest:['La mia valigia non è arrivata. Come faccio?','Va li của tôi chưa ra. Tôi phải làm sao?'],
      options:['La valigia arriverà sicuramente in hotel stasera.','Cerchiamo il banco dell’assistenza bagagli. Ha la ricevuta? Intanto avviso il gruppo.'],right:1,
      reply:'Mình tìm quầy hỗ trợ hành lý nhé. Anh/chị có biên nhận không? Trong lúc đó tôi báo cho đoàn.',
      why:'Hỗ trợ khách tìm đúng quầy và báo cho đoàn. Chưa có xác nhận thì không hẹn chắc giờ giao va li.',
      try:'Đoàn tám người nhưng mới có sáu người ở điểm hẹn. Hãy hỏi còn thiếu ai rồi hẹn lại sau năm phút.'
    },
    {
      id:'len-xe',place:'Vừa lên xe',name:'Lên xe · Xác nhận lịch tối và hỏi ăn kiêng',
      cue:'Khi khách đã ngồi ổn định, kiểm lại số người. Nói tên lái xe, tên khách sạn, thời gian dự kiến và cách báo nếu khách cần hỗ trợ. Trước khi để khách nghỉ, hỏi giờ massage, giờ ăn tối và nhu cầu ăn chay. Chỉ hỏi số suất và thành phần khi có người cần.',
      quick:[
        ['Giới thiệu và nhắc cài dây','Vi presento Minh, il nostro autista. Allacciate le cinture, per favore.','Xin giới thiệu anh Minh, lái xe của đoàn. Mời quý vị cài dây an toàn.'],
        ['Nêu thời gian dự kiến','Per arrivare in hotel ci vorranno circa quaranta minuti, traffico permettendo.','Dự kiến khoảng bốn mươi phút nữa mình sẽ đến khách sạn, nếu giao thông thuận lợi.'],
        ...coach
      ],
      lines:[
        ['Ora che ci siamo tutti, vi presento Minh, il nostro autista.','Giờ chúng ta đã đủ người, xin giới thiệu anh Minh, lái xe của đoàn.'],
        ['Dall’aeroporto di Nội Bài andiamo direttamente all’hotel The Oriental Jade.','Từ sân bay Nội Bài, chúng ta đi thẳng đến khách sạn The Oriental Jade.'],
        ['Il tragitto dovrebbe durare circa quaranta minuti, a seconda del traffico.','Hành trình dự kiến khoảng bốn mươi phút, tùy tình hình giao thông.'],
        ['Vi prego di allacciare le cinture. La temperatura va bene? Se avete bisogno di qualcosa, ditemelo pure.','Xin quý vị cài dây an toàn. Nhiệt độ trong xe ổn chứ ạ? Nếu cần gì, cứ nói với tôi nhé.'],
        ...dialogue(coach)
      ],
      note:'Dovrebbe durare circa… diễn tả dự kiến. Hỏi lái xe trước và thay thời lượng theo tình hình hôm đó. 18h30 là giờ massage trong lịch. Nếu khách muốn đổi, nói «Verifico se è possibile spostare l’appuntamento e vi faccio sapere». Hỏi giờ ăn tối và báo nhà hàng số suất, món cần tránh.',
      guest:['Arriviamo sicuramente prima delle dieci?','Chắc chắn trước mười giờ chúng ta đến chứ?'],
      options:['Sì, ve lo garantisco.','Dipende dal traffico. Chiedo conferma all’autista e vi aggiorno.'],right:1,
      reply:'Còn tùy giao thông. Tôi sẽ hỏi lại lái xe và cập nhật cho quý vị.',
      why:'Thời gian trên đường có thể thay đổi. Nêu điều cần kiểm tra và cách bạn sẽ báo lại.',
      try:'Giả sử lái xe báo mất khoảng một tiếng. Hãy thay quaranta minuti bằng un’ora rồi nói lại cả đoạn.'
    },
    {
      id:'tren-duong',place:'Trên xe · mở chuyện',name:'Trò chuyện trên xe',
      cue:'Hỏi xem khách muốn nghe hay nghỉ. Nếu khách muốn nghe, chỉ một chi tiết họ thật sự nhìn thấy, kể một ý ngắn rồi đặt câu hỏi. Chỉ dùng ví dụ cầu Nhật Tân khi xe đang qua đúng cầu.',
      quick:[
        ['Hỏi trước khi kể chuyện','Preferite riposarvi o vi va di sentire qualcosa su Hanoi?','Quý vị muốn nghỉ hay muốn nghe đôi điều về Hà Nội ạ?'],
        ['Nếu khách muốn nghỉ','Certo, vi lascio riposare. Vi avviso poco prima di arrivare.','Vâng, tôi để quý vị nghỉ nhé. Khi gần đến nơi tôi sẽ báo.']
      ],
      lines:[
        ['È la prima volta che venite in Vietnam? Preferite riposarvi un po’ o vi va di sentire qualcosa su Hanoi?','Đây là lần đầu quý vị đến Việt Nam phải không? Quý vị muốn nghỉ một chút hay nghe vài điều về Hà Nội?'],
        ['Stiamo attraversando il ponte Nhật Tân. Guardate i piloni a forma di A.','Chúng ta đang qua cầu Nhật Tân. Mời quý vị nhìn những trụ tháp hình chữ A.'],
        ['Sotto di noi scorre il Fiume Rosso. Questo ponte fa parte del collegamento tra l’aeroporto e il centro di Hanoi.','Bên dưới chúng ta là sông Hồng. Cây cầu này nằm trên tuyến kết nối sân bay với trung tâm Hà Nội.'],
        ['Anche nella vostra città c’è un fiume che vi aiuta a orientarvi?','Ở thành phố của quý vị cũng có một con sông giúp mọi người định hướng chứ?']
      ],
      note:'Stiamo attraversando diễn tả việc đang diễn ra. Nếu đi tuyến khác hoặc trời tối khó nhìn, chuyển sang chuyện Hà Nội ở bước tiếp theo.',
      source:'airportBridge',
      guest:['Abbiamo dormito poco. Possiamo riposarci?','Chúng tôi ngủ được ít. Chúng tôi nghỉ một chút được không?'],
      options:['Certo. Vi lascio riposare e vi avviso poco prima dell’arrivo.','Prima vi racconto tutta la storia di Hanoi.'],right:0,
      reply:'Tất nhiên rồi. Tôi để quý vị nghỉ và sẽ báo ngay trước khi đến nơi.',
      why:'Khi khách mệt, báo lúc bạn sẽ nói lại rồi để cả xe nghỉ. Có thể bỏ qua phần chuyện kể.',
      try:'Tập cả hai cách. Nếu khách hào hứng, giới thiệu cầu trong 30 giây. Nếu khách mệt, kết thúc bằng đúng một câu.'
    },
    {
      id:'ha-noi',place:'Trên xe · khi khách muốn nghe',name:'Dạo hồ, cà phê trứng và câu chuyện Hà Nội',
      cue:'Phân biệt phòng nhận sớm đã gồm bữa sáng với giờ nhận phòng chung. Chỉ gợi ý ăn ngoài nếu khách thích. Nếu khách muốn nghe thêm, kể chuyện tên Hà Nội. Chỉ mở tuyến A hoặc B khi khách hỏi đường.',
      quick:[...spokenMorning,...breakfast.flatMap(route=>route.cues)],
      lines:[...story.map(([,vi,it])=>[it,vi]),
        ...breakfast.map(route=>[script(route.cues,1),script(route.cues,2)])],
      note:'Dalle due del pomeriggio nghĩa là từ 14h. Se sono pronte nghĩa là nếu phòng đã sẵn sàng. Chờ lễ tân xác nhận. Ở Loading T, il primo piano là tầng ngay trên tầng trệt, tức tầng hai theo cách gọi ở Hà Nội. Hỏi món kiêng trước khi gợi ý quán. Khách muốn nghỉ thì bỏ phần kể chuyện.',
      source:'hanoiMorning',
      guest:['E che cosa c’è sotto la crema del caffè all’uovo?','Dưới lớp kem của cà phê trứng có gì vậy?'],
      options:['C’è solo acqua calda.','Sotto la crema dolce c’è un caffè intenso.'],right:1,
      reply:'Dưới lớp kem ngọt là cà phê đậm.',
      why:'Trả lời đúng điều khách hỏi về hai lớp của tách cà phê.',
      try:'Khách vừa bay đêm và muốn nghỉ. Nói giờ nhận phòng, đề nghị hỏi lễ tân xem có phòng sớm và gợi ý gửi hành lý nếu cần chờ.'
    },
    {
      id:'sap-den',place:'Sắp tới khách sạn',name:'Báo sắp xuống xe và kiểm đồ',
      cue:'Nói lại tên khách sạn, chỉ điểm tập trung và nhắc cách lấy hành lý. Chờ xe dừng hẳn. Trước khi xe đi, kiểm người, đối chiếu hành lý và cùng lái xe kiểm tra ghế.',
      quick:[
        ['Nhắc khách trước khi xuống','Tra poco arriviamo. Controllate di avere con voi il telefono e i documenti.','Chúng ta sắp đến rồi. Quý vị nhớ kiểm tra xem đã mang theo điện thoại và giấy tờ chưa.'],
        ['Hẹn cả đoàn trong sảnh','Aspettate che il pulmino si fermi. Ci troviamo davanti alla reception.','Xin chờ xe dừng hẳn. Mình gặp nhau trước quầy lễ tân nhé.']
      ],
      lines:[
        ['Tra poco saremo al vostro hotel, The Oriental Jade. Verifico con la reception a che ora potete salire nella Sapphire.','Chúng ta sắp tới khách sạn The Oriental Jade. Tôi sẽ xác nhận với lễ tân giờ lên phòng Sapphire.'],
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
      source:'jadeArrival',
      id:'le-tan',place:'Tại quầy lễ tân',name:'Nhận phòng · Tặng SIM và chỉ đường',
      cue:'Chào lễ tân, xác nhận đặt phòng và hỏi tình trạng phòng. Giải thích cho khách việc tiếp theo. Để từng khách trực tiếp xuất trình giấy tờ theo hướng dẫn của lễ tân.',
      quick:[
        ['Nói với khách nhận sớm','Vi accompagno alla reception per la Sapphire. Potete pagare lì i sei milioni di dong.','Tôi đưa quý vị tới lễ tân làm thủ tục phòng Sapphire. Quý vị thanh toán 6 triệu đồng ở đó nhé.'],
        ['Với khách cần chờ phòng','Il check-in è dalle due del pomeriggio. Se dovete aspettare, potete lasciare qui i bagagli.','Giờ nhận phòng từ 14h. Nếu phải chờ, quý vị có thể gửi hành lý tại đây.'],
        ...hotel
      ],
      lines:[
        ['Buongiorno, accompagno il gruppo Aurora. Potrebbe verificare la prenotazione e dirmi se le camere sono pronte?','Xin chào, tôi đưa đoàn Aurora đến. Anh/chị kiểm tra đặt phòng và cho biết phòng đã sẵn sàng chưa được không?'],
        ['Vi aiuto con il check-in. Tenete a portata di mano i documenti da mostrare alla reception.','Tôi sẽ hỗ trợ nhận phòng. Quý vị chuẩn bị sẵn giấy tờ để xuất trình cho lễ tân.'],
        ['Per la Sapphire pagate sei milioni di dong alla reception, colazione inclusa. Verifico gli orari della colazione e come collegarsi al Wi-Fi.','Phòng Sapphire trả tại lễ tân 6 triệu đồng, đã có ăn sáng. Tôi sẽ hỏi giờ ăn sáng và cách kết nối Wi-Fi.'],
        ['Se la vostra camera è pronta, potete salire subito. Altrimenti potete lasciare qui i bagagli e tornare alle due del pomeriggio.','Nếu phòng đã sẵn sàng, quý vị có thể lên nghỉ ngay. Nếu chưa, quý vị có thể gửi hành lý ở đây và quay lại lúc 14h.'],
        ...dialogue(hotel)
      ],
      note:'Nhận một SIM ở lễ tân The Oriental Jade bằng tiếng Việt. Khi tặng đoàn, dùng «consegnarla» vì «la» thay cho «la scheda SIM». Đối chiếu vị trí bên dịch vụ gửi với Serene Signature Spa, 61 Mã Mây và Viet Rice Essence, 93 Phùng Hưng. Nhắc cả đường về 92–94 Hàng Trống. Chỉ hỏi về chìa khóa sau khi đã phát. Nếu còn người chờ, cho biết ai sẽ hỗ trợ và lúc bạn cập nhật.',
      guest:['La nostra camera non è ancora pronta. Dove possiamo lasciare le valigie?','Phòng của chúng tôi chưa sẵn sàng. Chúng tôi có thể gửi va li ở đâu?'],
      options:['Lasciatele qui nella hall e tornate più tardi.','Chiedo alla reception se potete lasciare qui i bagagli e a che ora sarà pronta la camera. Vi aggiorno tra dieci minuti.'],right:1,
      reply:'Tôi sẽ hỏi lễ tân về việc gửi đồ và lúc phòng sẵn sàng. Mười phút nữa tôi sẽ cập nhật.',
      why:'Hỏi nơi giữ đồ và giờ nhận phòng. Bạn có thể hẹn giờ cập nhật khi chưa biết giờ có phòng.',
      try:'Khách đặt hai giường đơn nhưng nhận một giường đôi. Hãy nói “Verifico la prenotazione con la reception” rồi hỏi xem có phòng thay thế không.'
    },
    {
      id:'hen-gap',place:'Trước khi rời khách sạn',name:'Chốt lịch, cách liên lạc và chào khách',
      cue:'Chỉ thông báo dịch vụ đã xác nhận. Nhắc giờ, địa điểm và người sẽ đón tiếp. Cho khách nhắc lại. Trước khi rời sảnh, kiểm tra các vấn đề còn chờ đã có người nhận xử lý.',
      quick:[
        ['Phân biệt giờ hẹn và giờ đi','Domani ci vediamo qui alle otto e un quarto. Partiamo alle otto e mezza.','Ngày mai mình gặp ở đây lúc 8 giờ 15. Đoàn khởi hành lúc 8 giờ 30.'],
        ['Đợi khách trả lời rồi chào','Avete altre domande? Buon riposo e a domani!','Quý vị còn câu hỏi nào không? Chúc quý vị nghỉ ngơi và hẹn ngày mai!']
      ],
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
    ['Sảnh đến','Chào đoàn, kiểm hành lý, hỏi đổi tiền, nhắc một phòng Sapphire nhận sớm và hẹn chỗ gặp lại.',[0,1]],
    ['Trên xe','Giới thiệu lái xe, xác nhận massage lúc 18h30, hỏi giờ ăn tối và món cần kiêng rồi mời khách nghỉ hoặc nghe chuyện.',[2,3,4]],
    ['Khách sạn','Nhắc kiểm đồ, hỗ trợ nhận phòng, lấy một SIM tặng đoàn, chỉ đường đến spa, nhà hàng và đường về rồi chốt giờ hẹn.',[5,6,7]]
  ];
  const shortModels=[
    ['Buongiorno, benvenuti in Vietnam! Mi chiamo Linh e sono la vostra guida. Com’è andato il volo? Prima di andare al pulmino controlliamo insieme che ci siano tutti. Siete in otto, giusto? Avete tutti i bagagli? '+script(exchange,1)+' Ci ritroviamo qui al banco informazioni prima di andare al pulmino.',
      'Xin chào, chào mừng quý vị đến Việt Nam! Tôi là Linh, hướng dẫn viên của đoàn. Chuyến bay thế nào ạ? Trước khi ra xe, mình kiểm tra đã đủ người chưa nhé. Đoàn tám người đúng không ạ? Đã đủ hành lý chưa? '+script(exchange,2)+' Trước khi ra xe, mình gặp lại ở đây tại quầy thông tin nhé.'],
    ['Vi presento Minh, il nostro autista. Andiamo all’hotel The Oriental Jade. Con il traffico di oggi ci vorranno circa quaranta minuti. Vi prego di allacciare le cinture. '+script(evening.hours,1)+' '+script(evening.diet.slice(0,2),1)+' È la prima volta che venite ad Hanoi? Se vi va, vi racconto qualcosa su Hanoi. Se invece siete stanchi, potete riposarvi. Vi avviso io quando siamo quasi arrivati.',
      'Xin giới thiệu anh Minh, lái xe của đoàn. Mình đang đến khách sạn The Oriental Jade. Với giao thông hôm nay, dự kiến mất khoảng bốn mươi phút. Xin quý vị cài dây an toàn. '+script(evening.hours,2)+' '+script(evening.diet.slice(0,2),2)+' Đây có phải lần đầu quý vị đến Hà Nội? Nếu thích, tôi xin kể đôi điều về Hà Nội. Nếu mệt, quý vị cứ nghỉ. Khi gần đến nơi tôi sẽ báo.'],
    ['Eccoci in hotel! Controllate di non aver lasciato nulla sul pulmino, poi ci vediamo alla reception. Verifico se la Sapphire è pronta. Il check-in normale è dalle due del pomeriggio. Se c’è da aspettare, potete lasciare qui i bagagli. '+script(evening.gift,1)+' '+script(evening.directions,1)+' Prima di salutarci, vi ricordo che domani ci incontriamo qui alle otto e un quarto e partiamo alle otto e mezza. Se avete bisogno di me, potete scrivermi. Buon riposo e a domani!',
      'Đến khách sạn rồi! Xin kiểm tra xem có quên gì trên xe không rồi gặp tôi tại quầy lễ tân. Tôi sẽ hỏi xem phòng Sapphire đã sẵn sàng chưa. Giờ nhận phòng thông thường từ 14h. Nếu phải chờ, quý vị có thể gửi hành lý ở đây. '+script(evening.gift,2)+' '+script(evening.directions,2)+' Trước khi chia tay, xin nhắc ngày mai mình gặp ở đây lúc 8 giờ 15 và khởi hành lúc 8 giờ 30. Nếu cần, quý vị cứ nhắn tôi. Chúc quý vị nghỉ ngơi và hẹn ngày mai!']
  ];
  const url=step=>base+'/'+step.id;
  const find=id=>steps.find(s=>s.id===id);
  // A bookmark is a position in the short conversation, never a completion mark.
  function position(step,data){
    let n=data?.cards?.[step.id];
    // v86 saved the first walking cue at index 6. Keep the selected route.
    if(step.id==='ha-noi'&&!data?.morningV87&&Number.isInteger(n)&&n>=6&&n<16)n+=spokenMorning.length-6;
    return Number.isInteger(n)&&step.quick?.[n]?n:0;
  }
  function resumeLabel(data){
    const s=find(data?.step);
    if(!s)return 'Đón khách sân bay';
    if(s===practice)return 'Đón khách · Tập nói 3 lượt';
    return 'Học tiếp đón khách · Bước '+(steps.indexOf(s)+1)+' · Câu '+(position(s,data)+1);
  }
  function render(root,arg,api){
    const {el,it,button,detail,link,listen,read,writeStage,grading}=api;
    const record=()=>read().transfer||{};
    const saved=record();
    const step=find(arg)||find(saved.step)||steps[0],i=steps.indexOf(step);
    const afterRest=step.id==='sap-den'&&(saved.step==='tren-duong'||(saved.step!=='ha-noi'&&saved.afterRest));
    const round=summary.findIndex(row=>row[2].includes(i));
    let current=position(step,saved);
    const rr=window.HanoiReread;
    const page=el('article',null,'hn-day hn-transfer');page.dataset.guided='true';
    const hero=el('header',null,'hn-hero');
    const box=el('section',null,'hn-learn');box.dataset.step=step.id;
    if(arg==='nghi'){
      hero.append(el('span',title),el('h1','Tạm nghỉ'));
      const card=step.quick?.[current];
      box.append(el('h2',resumeLabel(saved)),el('p',step.name));
      if(card)box.append(el('p','Lần tới, dành 5 phút cho lượt đang học. Thử nói câu này bằng tiếng Ý trước khi mở mẫu.'),
        el('p',card[2],'hn-tip'));
      const links=el('nav',null,'hn-turn');
      links.append(link('Về sổ học','#studio'),link('Học tiếp →',base,'hn-next'));
      box.append(el('small','Vị trí học được lưu trên trình duyệt này. Bản thu tạm chỉ giữ trong phiên học tour.'),links);
      page.append(hero,box);root.replaceChildren(page);return;
    }
    hero.append(el('span',round<0?title:'Đón khách · Lượt '+(round+1)+'/3 · '+summary[round][0]+' · ~5 phút'),el('h1',step.name));
    const top=el('div',null,'hn-learn-top'),map=detail('Chọn chỗ học'),select=el('select');
    const progress=el('span'),meter=el('div',null,'hn-meter');
    map.className='hn-map';select.setAttribute('aria-label','Chọn tình huống');
    for(const [n,s] of steps.entries()){
      select.add(new Option((n+1)+'. '+s.name,s.id,false,s===step));
      meter.append(el('span',null,n<i?'passed':n===i?'filled':''));
    }
    const status=el('small',null,'hn-bookmark');status.setAttribute('role','status');
    function save(patch){
      const cards=step.quick?{cards:{...record().cards,[step.id]:current}}:{};
      if(step.id==='ha-noi')cards.morningV87=true;
      const ok=writeStage('transfer',{step:step.id,home:true,...cards,...patch});
      status.textContent=ok?'':'Chưa lưu được. Hãy ghi lại bước và câu trước khi rời trang.';
      return ok;
    }
    function navigate(target){
      if(!find(arg))history.replaceState(history.state,'',url(step));
      location.hash=url(target);
    }
    // Only put scenes actually visited into the read-aloud queue.
    const visit={};
    if(step!==practice&&!saved.opened?.[step.id])visit.opened={...saved.opened,[step.id]:true};
    if(step.id==='sap-den')visit.afterRest=Boolean(afterRest);
    save(visit);
    select.onchange=()=>navigate(find(select.value));
    const jumps=el('div',null,'hn-at-stop');
    for(const [name,,indices] of summary){
      const jump=link(name,url(scenes[indices[0]]));
      if(indices.includes(i))jump.setAttribute('aria-current','step');
      jumps.append(jump);
    }
    map.append(el('p','Chọn một lượt hoặc tìm đúng tình huống bên dưới.'),jumps,select,
      el('p','Bước 2 có đổi tiền. Bước 3 có lịch tối và ăn kiêng. Bước 5 là sáng tự do. Bước 7 có SIM và chỉ đường. Nghe, che tiếng Ý rồi nói lại. Bước 9 ghép cả hành trình.'));
    top.append(progress,map);
    const content=el('div',null,'hn-content'),actions=el('div',null,'hn-turn');
    const quick=rr.shortcuts(read(),'airport');
    const pause=quick.querySelector('.hn-pause');
    pause.onclick=e=>{if(!save({}))e.preventDefault();};
    box.append(top,meter,status,content,actions);page.append(quick,hero,box);root.replaceChildren(page);
    let activeLine;
    const voice=window.ItalianAIGrader.pronunciation(rr.airport(step.id),step.name,
      ()=>step===practice?shortModels.map(line=>line[0]):[activeLine]);
    actions.before(voice);
    const score=el('small');
    function refresh(){
      score.textContent='Đã đáp đúng '+scenes.filter(s=>record().answers?.[s.id]===s.right).length+'/8';
    }
    refresh();
    if(step===practice)actions.append(button('‹ Bước trước',()=>navigate(steps[i-1])));
    const message=el('span',null,'hn-status');message.setAttribute('role','status');
    function model(parent,[text,vi]){
      const sample=el('div',null,'hn-anchor'),msg=el('span',null,'hn-status');msg.setAttribute('role','status');
      sample.append(it('blockquote',text),listen(text,msg),msg,el('p',vi));
      parent.append(sample);
    }
    if(step!==practice){
      const full=detail(step.id==='tren-duong'?'Bản đầy đủ · Kể chuyện cầu Nhật Tân':'Bản đầy đủ · '+step.lines.length+' đoạn và cách dùng');
      full.className='hn-full';
      full.append(el('p',step.cue));
      if(i===0)full.append(el('p','Linh, Minh và đoàn Aurora tám khách là ví dụ. Bài 29/12 dùng khách sạn The Oriental Jade. Khi đón đoàn thật, hãy đối chiếu thông tin với điều hành.','hn-tip'));
      for(const [j,pair] of step.lines.entries()){
        if(step.id==='ha-noi')full.append(el('h3',story[j]?.[0]||breakfast[j-story.length].title));
        if(pair[0]===evening.gift[0][1])full.append(el('small',evening.gift[0][0]));
        model(full,pair);
      }
      if(step.id==='len-xe'){
        const notes=detail('29/12 · Mẫu nhắn riêng cho spa và nhà hàng');
        for(const t of serviceNotes)notes.append(el('p',t));
        box.append(notes);
      }
      full.append(el('p',step.note,'hn-tip'));
      const quizBox=detail('Tập đáp lời khách');
      quizBox.className='hn-quiz';
      const more=el('div',null,'hn-content hn-more-practice');
      more.append(full,quizBox,link('Đọc lại bản đầy đủ →',rr.url(rr.airport(step.id)),'hn-drill-link'));
      box.append(more);
      if(step.source){
        const refs=detail('Tài liệu tham khảo');refs.className='hn-refs';
        const keys=step.id==='ha-noi'?storySources:step.id==='tren-duong'?['airportBridge','airportPylons']:[step.source];
        for(const key of keys){
          const [name,fact,href]=window.HanoiWorkshopSources[key];
          const a=link(name+' ↗',href,'hn-cite');a.target='_blank';a.rel='noopener noreferrer';
          a.title=fact;refs.append(a);
        }
        box.append(refs);
      }
      quizBox.append(el('h3','Khách hỏi, bạn đáp thế nào?'));
      model(quizBox,step.guest);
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
      quizBox.append(quiz,el('h3','Đổi vai và nói lại'),el('p',step.try),score);
      const card=el('div',null,'hn-card');
      content.append(card);
      const tip=el('small','Tên người, số khách và giờ sáng là ví dụ. Massage ngày 29/12 lúc 18h30. Hỏi khách giờ ăn tối.','hn-examples');
      if([0,1,2,6,7].includes(i))more.prepend(tip);
      const recall=el('div',null,'hn-recall-tip');
      actions.after(recall);
      function display(n,move=false){
        if(move){
          window.speechSynthesis?.cancel();
          voice.open=false;
          voice.querySelector('[data-ai-task]')?.dispatchEvent(new Event('tour-leave-task'));
          current=n;save({});
          full.open=quizBox.open=map.open=false;
        }
        const [cue,text,vi]=step.quick[n];
        activeLine=text;
        card.dataset.card=String(n+1);
        progress.textContent='Bước '+(i+1)+'/8 · Câu '+(n+1)+'/'+step.quick.length;
        const pair=rr.pair(api,vi,text,cue,'hn-fact');
        card.replaceChildren(pair);
        const route=breakfast.find(r=>r.cues.includes(step.quick[n]));
        if(route)card.append(el('small',route.title),mapLinks(api,route.legs,route.title),el('small',breakfastHint,'hn-walk-hint'));
        if(step.id==='le-tan'&&evening.directions.includes(step.quick[n])){
          const leg=walks.find(w=>w.cues.includes(step.quick[n]));
          card.append(mapLinks(api,leg?[leg]:walks),el('small',mapHint,'hn-walk-hint'));
        }
        recall.replaceChildren();
        actions.replaceChildren();
        if(n)actions.append(button('‹ Câu trước',()=>display(n-1,true)));
        else if(i)actions.append(button('‹ Bước trước',()=>navigate(afterRest?find('tren-duong'):steps[i-1])));
        if(step.id==='ha-noi'&&(n===morning.length-1||n===spokenMorning.length-1||route)){
          actions.append(button('Sắp đến khách sạn →',()=>navigate(find('sap-den'))));
        }
        const atEnd=n===step.quick.length-1;
        if(!atEnd){
          const nextLabel=step.id==='tren-duong'?'Khách muốn nghỉ':
            step.id==='ha-noi'&&n===morning.length-1?'Kể chuyện Hà Nội →':
            step.id==='ha-noi'&&n===spokenMorning.length-1?'Tập chỉ đường A · Ven hồ':
            route===breakfast[0]&&route.cues.at(-1)===step.quick[n]?'Tập chỉ đường B · Nhà thờ':'Câu sau →';
          actions.append(button(nextLabel,()=>display(n+1,true),'hn-next'));
          if(step.id==='ha-noi'&&n===spokenMorning.length-1)
            actions.append(button('Tập chỉ đường B · Nhà thờ',()=>display(n+1+breakfast[0].cues.length,true)));
        }else{
          const next=step.id==='tren-duong'?find('sap-den'):steps[i+1];
          const last=summary[round][2].at(-1)===i;
          const label=step.id==='tren-duong'?'Bước 6 · Sắp đến khách sạn':next===practice?'Tập nói 3 lượt':
            last?'Lượt '+(round+2)+' · '+summary[round+1][0]:'Bước '+(i+2)+' · '+next.place;
          actions.append(button(label+' →',()=>navigate(next),'hn-next'));
          if(last||step.id==='tren-duong'){
            const prompts=['Kiểm người và hành lý. Hỏi đổi tiền, nhắc 6 triệu đồng cho phòng sớm gồm ăn sáng, phân biệt khoản trả lễ tân và tiền có thể đổi sau.',
              'Hỏi khách về massage lúc 18h30, giờ ăn tối và suất chay. Nếu khách muốn đổi giờ, bạn trả lời thế nào?',
              'Bạn đã có SIM trong tay. Hãy tặng SIM cho đoàn, chỉ đường đến spa, nhà hàng và về lại khách sạn rồi hẹn sáng mai.'];
            recall.append(el('p','Thử nói 30 giây trước khi nghỉ. '+prompts[round],'hn-tip'));
          }
        }
        if(step.id==='tren-duong'){
          const story=button(atEnd?'Tập phương án khách muốn nghe':'Khách muốn nghe',()=>navigate(find('ha-noi')),'hn-story-option');
          actions.append(story);
          actions.classList.toggle('hn-choice',!atEnd);
        }
        if(move){
          card.tabIndex=-1;card.focus({preventScroll:true});
          if(top.getBoundingClientRect().top<0)top.scrollIntoView({block:'start'});
        }
      }
      display(current);
    }else{
      progress.textContent='Bước 9 · Thực hành';
      content.append(score);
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
          if(n===4)sample.append(el('p','Có thể chọn chuyện Hà Nội thay cho cầu Nhật Tân.'));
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
  function homeTitle(data){
    if(data?.home===false||(data?.step===practice.id&&summary.every((_,n)=>data.checks?.[n]===true)))return null;
    return find(data?.step)?.name;
  }
  if(typeof module!=='undefined')module.exports={story,storySources,breakfast,breakfastHint,exchange,evening,serviceNotes,walks,mapHint,mapLinks};
  if(typeof window!=='undefined')window.HanoiTransfer={render,task,scenes,resumeLabel,homeTitle,story,storySources,breakfast,breakfastHint,exchange,evening,serviceNotes,walks,mapHint,mapLinks};
})();
