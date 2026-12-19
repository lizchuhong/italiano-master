// A dated route through the existing tour lessons. Dates suggest work, never grant credit.
(() => {
  'use strict';
  const base = '#tour-ha-noi-3012', path = day => base + '/lich/' + day;
  const stops = window.HanoiTalks;
  const first = 13, last = 30;
  const days = Array.from({length:18}, (_,i) => first + i);
  const month = new Intl.DateTimeFormat('en-CA', {
    timeZone:'Asia/Ho_Chi_Minh', year:'numeric', month:'2-digit', day:'2-digit'
  });
  function today() {
    const date = Object.fromEntries(month.formatToParts(new Date()).map(p=>[p.type,p.value]));
    return date.year==='2026' && date.month==='12' && days.includes(+date.day) ? +date.day : null;
  }
  const stopDay = id => 14 + stops.findIndex(s=>s.id===id);
  const groups = [stops.slice(0,3),stops.slice(3,6),stops.slice(6)];
  const reviews = [
    ['Từ Văn Miếu đến Ba Đình','Kể đúng mốc của đền, học viện và quảng trường. Phân biệt nơi soạn với nơi đọc Tuyên ngôn.'],
    ['Từ Lăng đến chùa Một Cột','Phân biệt nơi tưởng niệm, nơi ở và nơi thờ. Tập xử lý khi chỉ được ngắm từ bên ngoài.'],
    ['Từ Trấn Quốc đến Ngọc Sơn','Nối chuyện về hồ, phố nghề và đền. Phân biệt mốc lịch sử với truyền thuyết.']
  ];
  function lesson(day) {
    const stop=stops[day-14];
    if(stop) return {
      phase:'Tại điểm '+(day-13)+'/10', title:stop.title, duration:'85 phút', stop, stage:stop.stage,
      goal:window.HanoiWorkshops[stop.id].title.split(' · ')[1]+'.',
      sessions:[
        ['06:35–06:55','Chào đoàn. Đi theo lộ trình, học rồi nghe và tự kể tại từng mốc. Dừng ở mốc đang học khi hết giờ.'],
        ['20:00–20:40','Dành 30 phút học tiếp theo thứ tự các mốc. Dành 10 phút tập đáp khách và nối ý.'],
        ['20:50–21:15','Tự dẫn 15 phút từ dàn ý. Nghe lại 2 phút, dành 8 phút ghi một lỗi, sửa và nói lại.']
      ]
    };
    if(day>=24 && day<=26){
      const group=groups[day-24], [title,goal]=reviews[day-24];
      return {phase:'Ôn tuyến '+(day-23)+'/3',title,goal,duration:'85 phút',group,stage:'rehearsal',
        sessions:[
          ['06:35–06:55','Nhớ lại ba từ khóa mỗi điểm, đối chiếu nguồn của một mốc dễ nhầm rồi nói câu chuyển.'],
          ['20:00–20:40','Thuyết minh '+(group.length===3?'12 phút mỗi điểm và 4 phút nối tuyến.':'9 phút mỗi điểm và 4 phút nối tuyến.')],
          ['20:50–21:15','Rút câu hỏi ở từng điểm. Trả lời trước khi xem gợi ý, nói lại phần vấp và lưu một câu đã sửa.']
        ]};
    }
    return {
      13:{phase:'Khởi động', title:'Học Văn Miếu từ đầu',duration:'20 phút',stage:'literature',
        goal:'Chào khách và tập riêng từng mốc ở lối vào trước khi dẫn thử 3 phút.',
        sessions:[['8 phút','Tôi đã chào đoàn, giải thích bia Hạ Mã và nhận ra hai cặp trụ.'],
          ['9 phút','Tôi đã nhắc lại các câu ngắn và thử kể bằng tiếng Ý khi gấp mẫu.'],
          ['3 phút','Tôi đã tự kể từ hai bia Hạ Mã qua Tứ trụ đến cổng và tìm ra một chỗ cần sửa.']]},
      27:{phase:'Tổng duyệt',title:'Dẫn thử đủ 10 điểm',duration:'150 phút nói + nghỉ và hỏi đáp',stage:'rehearsal',
        goal:'Dành thêm ít nhất 65 phút ngoài lịch học thường ngày. Bấm giờ riêng từng điểm, tạm dừng khi khách nói hoặc khi nghỉ.',
        sessions:[['Lượt 1 · 45 phút','Mở tour rồi dẫn Văn Miếu, Quốc Tử Giám và Ba Đình.'],
          ['Lượt 2 · 45 phút','Lăng, nhà sàn và chùa Một Cột. Luyện một tình huống thay đổi lối tham quan.'],
          ['Lượt 3 · 60 phút','Trấn Quốc, Hàng Bạc, Hoàn Kiếm và Ngọc Sơn. Kết tour và trả lời câu hỏi còn lại.']]},
      28:{phase:'Sửa lỗi',title:'Diễn tập từ sân bay về khách sạn',duration:'85 phút',stage:'logistics',
        goal:'Đón đúng đoàn, trò chuyện trên xe, hỗ trợ nhận phòng và chốt giờ hẹn.',
        sessions:[['06:35–06:55','Đọc lại ghi chú và nhận xét. Chọn ba lỗi hay gặp, nói lại từng câu đã sửa.'],
          ['20:00–20:40','Học lần lượt tám tình huống từ sảnh đến tới khách sạn. Tập đáp từng câu khách hỏi.'],
          ['20:50–21:15','Tập nói ba lượt ở sân bay, trên xe và tại khách sạn. Đổi giờ hẹn, nghe lại và sửa một lỗi.']]},
      29:{phase:'Đón đoàn',title:'Đón khách và ôn nhẹ',duration:'15 phút ôn',stage:'welcome',
        goal:'Dùng thông tin đã xác nhận với điều hành. Chỉ xem nhanh lời chào và những câu cần thiết.',
        sessions:[['Trước khi đón · 10 phút','Đối chiếu chuyến bay, điểm đón và số người. Tự nói lời chào, hỏi hành lý và nhắc cách liên hệ.'],
          ['Cuối ngày · 5 phút','Xác nhận giờ và nơi tập trung sáng mai. Ôn câu mở tour rồi nghỉ.']]},
      30:{phase:'Ngày dẫn đoàn',title:'City tour Hà Nội',duration:'Thẻ tra nhanh',stage:'closing',
        goal:'Chọn thẻ theo điểm đang dẫn. Thứ tự dưới đây dùng để luyện, hãy theo chương trình thực tế đã xác nhận.',
        sessions:[['Trước khi đi','Xác nhận điểm đến, giờ hẹn, điều kiện vào cửa và phương án thay thế.'],
          ['Tại điểm','Hướng ánh nhìn, kể một chi tiết có căn cứ, mời khách hỏi và nối sang điểm sau.'],
          ['Kết tour','Giải đáp câu còn bỏ ngỏ, thống nhất nơi trả khách, kiểm lại số người và chào đoàn.']]}
    }[day];
  }
  function banner() {
    const d=today();
    let data={};
    try{data=JSON.parse(localStorage.getItem('italiano-hanoi-tour-20261230-v1'))||{};}catch{}
    const saved=data.calendar?.resumeDay;
    const lastDay=days.includes(saved)?saved:null;
    const oldDay=days.find(day=>Object.values(data.calendar?.[day]?.checks||{}).some(Boolean)&&lesson(day).sessions.some((_,i)=>!data.calendar[day].checks[i]));
    const completed=day=>{
      const s=stops[day-14];
      const said=day===13?data.calendar?.trialStops?.temple?.done:s&&data[s.stage]?.longStops?.[s.id]?.done;
      return said&&lesson(day).sessions.every((_,i)=>data.calendar?.[day]?.checks?.[i]===true);
    };
    const resume=lastDay&&!(data.calendar[saved]?.step==='xong'&&completed(saved));
    let start=lastDay||oldDay||(d>=24?d:first);
    if(!resume)while(start<24&&completed(start))start++;
    const next=lastDay&&start!==lastDay;
    const a=document.createElement('a');
    a.className='hn-banner';a.href=path(start);
    const label=document.createElement('span'),title=document.createElement('strong'),cta=document.createElement('span');
    label.textContent='DẪN TOUR HÀ NỘI  /  '+(start===13&&!resume?'KHỞI ĐỘNG · 20 PHÚT':(start===d?'HÔM NAY · ':'')+start+'/12');
    title.textContent=lesson(start).title+(resume&&data.calendar[saved]?.stepLabel?' · '+data.calendar[saved].stepLabel:'');
    cta.textContent=resume?'Học tiếp →':next?'Buổi tiếp theo →':start===13?'Bắt đầu từ đây →':'Mở buổi học →';
    a.append(label,title,cta);
    const fragment=document.createDocumentFragment();
    const shortcuts=window.HanoiReread.shortcuts(data);
    // The most recently opened lesson leads. Keep both paths on the first screen.
    const pickup=window.HanoiTransfer.homeTitle(data.transfer);
    if(pickup){
      const calendar=shortcuts.querySelector('.hn-transfer-link');
      const pickupPath=calendar.getAttribute('href');
      calendar.className='hn-calendar-link';
      calendar.textContent='Lịch tour · '+lesson(start).title;
      calendar.href=path(start);
      a.href=pickupPath;a.classList.add('hn-transfer-link');
      label.textContent=window.HanoiTransfer.resumeLabel(data.transfer);
      title.textContent=pickup;cta.textContent='Mở bài →';
    }
    const book=document.createElement('a');
    book.href=window.HanoiContinuous.path;
    book.className='hn-open-book';
    book.textContent='Đọc liền · Đón khách và 10 điểm Hà Nội';
    fragment.append(book,a,shortcuts);
    return fragment;
  }
  const airport = [
    ['Siamo appena usciti. È Lei la nostra guida?', 'Chào khách rồi xác nhận trưởng đoàn trước khi di chuyển.',
      'Benvenuti ad Hanoi! Sono la vostra guida. Mi conferma il nome del capogruppo?'],
    ['Siamo in quattro, ma due persone sono ancora dentro. Partiamo?', 'Xác nhận tổng số, số đang chờ và hẹn cập nhật. Mốc 5 phút là ví dụ.',
      'Quindi siete in quattro in tutto e ne mancano due, giusto? Aspettiamo qui. Vi aggiorno tra cinque minuti.'],
    ['La mia valigia non è arrivata. Cosa faccio?', 'Hỗ trợ khách tìm quầy hành lý và báo cho đoàn.',
      'Cerchiamo il banco dell’assistenza bagagli. Ha con sé la ricevuta del bagaglio? Intanto avviso il gruppo.'],
    ['Non vedo il vostro cartello. A quale uscita siete?', 'Hỏi mốc nhìn thấy trước khi thống nhất lại điểm hẹn.',
      'Mi dice a quale uscita si trova e quale insegna vede? Le confermo il punto d’incontro appena verifico la posizione.']
  ];
  const field = [
    ['Potrebbe ripetere più lentamente?', 'Khách muốn nghe lại. Nói chậm, chia nhỏ rồi kiểm tra xem khách muốn nghe phần nào.', 'Certo. Preferisce che ripeta il nome del luogo o la parte sulla sua storia?'],
    ['Mi può dire la data esatta?', 'Nếu chưa chắc, ghi lại câu hỏi và hẹn trả lời.','Preferisco verificare la data prima di risponderle. Ne riparliamo alla prossima tappa?'],
    ['Oggi non si può entrare?', 'Kiểm tra quy định trước khi hứa với khách.','Verifico con il personale. Se l’ingresso è chiuso, possiamo osservare la facciata da qui.'],
    ['Possiamo riposarci un attimo?', 'Đề xuất nghỉ và thống nhất lại điểm hẹn.','Certo. Cerchiamo un posto comodo e concordiamo insieme dove e quando ritrovarci.'],
    ['Non vedo più il gruppo!', 'Làm rõ vị trí rồi xác nhận lại.','Dove si trova? Mi descriva un punto di riferimento. Restiamo in contatto finché non ci ritroviamo.']
  ];
  function render(container,arg,api) {
    const {el,it,link,button,detail,listen,read,writeStage,completeStop,speakingPractice,grading}=api;
    const transferState=read().transfer;
    if(transferState?.step&&transferState.home!==false)writeStage('transfer',{home:false});
    const now=today(), day=days.includes(+arg)?+arg:now||first;
    const item=lesson(day), {stop,stage}=item;
    const guided=day===13||Boolean(stop);
    const page=el('article',null,'hn-day');
    page.dataset.day=day;
    container.replaceChildren(page);
    const log=d=>read().calendar?.[d]||{};
    const save=patch=>writeStage('calendar',{resumeDay:day,[day]:{...log(day),...patch}});
    const practiced=(data,d)=>{
      if(d===13)return data.calendar?.trialStops?.temple?.done===true;
      if(d===27)return stops.every(s=>data.rehearsal?.runStops?.[s.id]?.done===true);
      if(d>=14 && d<=23)return completeStop(data,stops[d-14]);
      return true;
    };
    function finished(data,d){
      return practiced(data,d) && lesson(d).sessions.every((_,i)=>data.calendar?.[d]?.checks?.[i]===true);
    }
    const nav=el('nav',null,'hn-nav');
    nav.setAttribute('aria-label','Đổi ngày học');
    nav.append(day>first?link('‹ '+(day-1)+'/12',path(day-1)):el('span'),
      now && now!==day?link('Về hôm nay',path(now)):el('strong',day+'/12/2026'),
      day<last?link((day+1)+'/12 ›',path(day+1)):el('span'));
    const all=detail('Lịch 13–30/12'),list=el('nav',null,'hn-list');
    all.className='hn-picker';list.setAttribute('aria-label','Lịch học tháng 12');
    all.append(list);
    const dayLinks=days.map(d=>{
      const a=link('',path(d));a.dataset.day=d;
      if(d===day && arg)a.onclick=evt=>{
        if(evt.metaKey||evt.ctrlKey||evt.shiftKey||evt.altKey)return;
        evt.preventDefault();all.open=false;headline.scrollIntoView({block:'start'});
      };
      if(d===day)a.setAttribute('aria-current','date');
      a.append(el('b',d+'/12'),el('span',lesson(d).title),el('small'));
      list.append(a);return a;
    });
    const headline=el('header',null,'hn-hero');
    headline.append(el('span',day+'/12  ·  '+item.phase+'  ·  '+item.duration),el('h1',item.title),el('p',item.goal[0].toUpperCase()+item.goal.slice(1)));
    const tasks=el('section',null,'hn-sessions');
    const progress=el('p',null,'hn-progress');progress.setAttribute('aria-live','polite');
    const update=()=>{
      const data=read(),count=days.filter(d=>finished(data,d)).length;
      const n=stops.filter(s=>completeStop(data,s)).length;
      all.querySelector('summary').textContent='Lịch 13–30/12  ·  '+count+'/18 ngày'+(guided?'':'  ·  '+n+'/10 điểm đủ 15 phút');
      days.forEach((d,i)=>{
        const badge=dayLinks[i].lastChild;
        badge.textContent=finished(data,d)?'✓ Xong':now===d?'Hôm nay':'';
      });
      const checked=item.sessions.filter((_,i)=>data.calendar?.[day]?.checks?.[i]===true).length;
      const remaining=day===27?stops.filter(s=>!data.rehearsal?.runStops?.[s.id]?.done).length:0;
      progress.textContent=finished(data,day)?'✓ Đã tự xác nhận các phần của ngày '+day+'/12.':
        checked+'/'+item.sessions.length+' phần đã tự đánh dấu.'+(practiced(data,day)?'':
          day===27?' Còn '+remaining+' điểm cần tổng duyệt.':day===13?' Còn lượt thử 3 phút.':' Còn lượt tự dẫn 15 phút cần xác nhận.');
    };
    item.sessions.forEach(([time,task],i)=>{
      const label=el('label'),input=el('input'),copy=el('span');
      input.type='checkbox';input.checked=log(day).checks?.[i]===true;
      copy.append(el('b',time),task);
      input.onchange=()=>{
        if(!save({checks:{...log(day).checks,[i]:input.checked}}))input.checked=!input.checked;
        update();
      };
      label.append(input,copy);tasks.append(label);
    });
    tasks.append(progress);
    if(item.group)tasks.append(el('small','Mục tiêu 70% nghe nói · 20% từ và ý · 10% sửa câu. Nếu chỉ có 20 phút, thử một ý, đáp một khách rồi nói lại.'));
    if(guided){
      all.insertBefore(nav,list);
      page.append(all,headline);
    }else{
      if(arg)writeStage('calendar',{resumeDay:day});
      page.append(nav,all,headline);
    }
    if(guided)tasks.prepend(el('h2','Tự kiểm tra cuối buổi'));
    page.append(tasks);
    if(!arg)all.open=true;
    const shortcuts=el('div',null,'hn-shortcuts');
    function jump(label,selector){
      shortcuts.append(button(label,()=>{
        const section=page.querySelector(selector);
        if(!section)return;
        if(section.tagName==='DETAILS')section.open=true;
        if(selector==='.hn-notes')section.querySelector('details:last-child').open=true;
        section.tabIndex=-1;
        section.focus({preventScroll:true});
        section.scrollIntoView({block:'start'});
      }));
    }
    if(day===27)jump('Bấm giờ','.hanoi-clock');
    if(day===30)jump('Tra 10 điểm','.hn-stops');
    if(item.group||day===27)jump('Khách hỏi','.hn-deck');
    if(!guided&&day!==30)jump('Ghi âm và sửa câu','.hn-notes');
    if(!guided){jump('Thu âm và chấm phát âm','.lesson-voice');headline.append(shortcuts);}
    const panel=(title,cls='')=>{
      const box=el('section',null,'hn-panel '+cls);
      box.append(el('h2',title));page.append(box);return box;
    };
    function audio(box,text){
      const status=el('span',null,'hn-status');status.setAttribute('role','status');
      box.append(it('blockquote',text),listen(text,status),status);
    }
    function response(box,question,hint,answer,longer){
      audio(box,question);
      const solution=detail('Tự đáp rồi mở gợi ý');
      solution.append(el('p',hint));
      if(longer)solution.append(el('b','Đáp ngắn'));
      audio(solution,answer);
      if(longer){solution.append(el('b','Kể thêm cho khách'));audio(solution,longer);}
      box.append(solution);
    }
    function guide(s,box,compact=false){
      const g=s.guide,w=window.HanoiWorkshops[s.id];
      if(day===30)audio(box,g.brief);
      else {
        audio(box,g.intro);
        const brief=detail('Kể ngắn bằng tiếng Ý');
        audio(brief,g.brief);
        brief.append(el('p','Gấp bản kể lại. Chỉ vào một chi tiết, giải thích ý nghĩa và đặt một câu hỏi bằng lời của bạn.'));
        box.append(brief);
      }
      if(!compact){
        const words=el('dl');
        for(const [term,vi] of g.words)words.append(it('dt',term),el('dd',vi));
        box.append(words);
      }
      w.paragraphs.forEach(({it:text,vi,source,sourceLabel},i)=>{
        const story=detail(g.titles[i]);story.className='hn-story';
        story.append(el('p',vi));audio(story,text);
        const cite=link(sourceLabel+' ↗',source,'hn-cite');cite.target='_blank';cite.rel='noopener noreferrer';
        const refs=detail('Tài liệu tham khảo');refs.className='hn-refs';refs.append(cite);
        story.append(refs);box.append(story);
      });
      if(!compact)box.append(el('p',w.speak,'hn-tip'));
      else {
        const facts=detail('Dữ kiện chính và nguồn');facts.className='hn-refs';
        for(const key of s.sources){
          const [name,fact,url]=window.HanoiTalkSources[key];
          const ref=link(name+' ↗',url,'hn-cite');ref.target='_blank';ref.rel='noopener noreferrer';
          facts.append(el('p',fact),ref);
        }
        box.append(facts);
      }
      const guest=detail('Khi khách hỏi thêm');
      response(guest,g.guest,g.hint,g.short,g.full);box.append(guest);
      const bridge=detail(s===stops.at(-1)?'Khép lại hành trình':'Chuyển sang điểm tiếp theo');
      audio(bridge,g.bridge);box.append(bridge);
      if(compact)box.append(link('Học theo từng mốc · '+s.title,path(stopDay(s.id)),'hn-more'));
    }
    function deck(group) {
      const box=panel('Khi khách ngắt lời','hn-deck');
      const pool=group.flatMap(s=>[s.guide,...s.blocks].map(q=>[s,q]));
      let left=[],previous=null;
      const prompt=el('div');
      function draw(){
        if(!left.length)left=pool.slice();
        let i=Math.floor(Math.random()*left.length);
        if(left[i]===previous && left.length>1)i=(i+1)%left.length;
        previous=left.splice(i,1)[0];
        const [s,q]=previous;
        prompt.replaceChildren(el('b',s.title+' · '+(pool.length-left.length)+'/'+pool.length));
        response(prompt,q.guest,q.hint||q.develop,q.short||q.reply,q.full);
      }
      box.append(el('p','Nghe câu hỏi, trả lời trong hai câu rồi quay lại ý đang nói.'),prompt,button('Rút câu khác',draw));
      draw();
    }
    function situations(title,rows){
      const box=panel(title);
      rows.forEach(([q,h,a],i)=>{
        const row=detail((i+1)+'. '+q);response(row,q,h,a);box.append(row);
      });
    }
    function routeCards(group){
      const box=panel(day===30?'Tra nhanh tại 10 điểm':'Nhớ lại từng điểm','hn-stops');
      for(const s of group){
        const card=detail(s.title);card.className='hn-pocket';
        const parts=window.HanoiGuides[s.id],walk=detail(parts.length+' mốc · nghe câu dẫn tại chỗ');
        walk.className='hn-walk';
        parts.forEach((p,j)=>{
          const row=el('div',null,'hn-direction');
          row.append(link((j+1)+'. '+p.place,path(stopDay(s.id))+'/y-'+p.key));
          audio(row,p.lead);row.append(el('p',p.translation));walk.append(row);
        });
        card.append(el('p','Bắt đầu · '+parts[0].place,'hn-place'),walk);
        guide(s,card,true);box.append(card);
      }
    }
    if(day===13){
      page.append(speakingPractice([stops[0]],null,'trial'));
    }else if(stop){
      guide(stop,panel('Ôn thêm · từ vựng và chuyện kể ngắn','hn-library'));
      page.append(speakingPractice([stop],null,'daily'));
    }else if(item.group){
      routeCards(item.group);deck(item.group);
    }else if(day===27){
      page.append(el('p','Đồng hồ tổng duyệt tính riêng. Các lượt luyện cũ không cộng vào 150 phút hôm nay.','hn-tip'));
      page.append(speakingPractice(stops,null,'run'));deck(stops);
      page.append(link('Xem tiêu chí của bài tổng duyệt',base+'/hoc/rehearsal/4','hn-more'));
    }else if(day===28 || day===29){
      if(day===28){
        const errors=panel('Sửa trước khi đón đoàn');
        let count=0;
        for(const d of days.filter(d=>d<28)){
          if(log(d).note?.trim()){errors.append(link(lesson(d).title,path(d)),el('p',log(d).note));count++;}
        }
        if(!count)errors.append(el('p','Chưa có ghi chú theo ngày. Hãy thử nói lại ba câu bạn hay ngập ngừng.'));
        errors.append(link('Ôn lỗi từ các bài đã chấm',base+'/on'));
      }
      const hello=panel('Từ sảnh đến ra xe');
      audio(hello,'Buongiorno, benvenuti ad Hanoi! Mi chiamo … e sono la vostra guida. Avete tutti i bagagli? Prima di raggiungere il veicolo, controlliamo che ci siano tutti.');
      hello.append(el('p','Điền tên của bạn khi nói. Số người, vị trí và thời gian trong bài là giả định.'),
        link('Tập xác nhận điểm hẹn và giờ đón',base+'/hoc/logistics/2'));
      situations('Bốn câu ở sân bay',airport);
      const next=panel('Xác nhận lịch ngày mai');
      audio(next,'Ci ritroviamo domani alle … davanti a … Se siete in ritardo, avvisatemi. Mi confermate l’ora e il punto d’incontro?');
    }
    if(day===27 || day===30){
      const start=panel('Mở tour');
      audio(start,'Buongiorno a tutti! Oggi vi accompagno alla scoperta di Hanoi. Prima di partire, rivediamo insieme le tappe e il punto d’incontro. Se avete domande, chiedete pure.');
      if(day===30)routeCards(stops);
      situations('Xử lý tình huống',field);
      audio(panel('Kết tour'),'Grazie per questa giornata insieme. Prima di salutarci, avete ancora qualche domanda? Controlliamo di avere tutto con noi e confermiamo il punto di rientro.');
    }
    if(day!==30){
      const notes=panel('Nghe lại và sửa một câu','hn-notes');
      if(guided)notes.append(el('p','Chọn đúng một chỗ bạn vừa ngập ngừng. Viết câu cũ, sửa một cụm rồi nói lại câu mới hai lần. Nếu không ghi âm, dùng câu bạn còn nhớ.'));
      const note=el('textarea'),label=el('label','Câu bị vấp, câu đã sửa hoặc điều cần tra lại');
      note.id='hn-daily-note';note.rows=2;note.value=log(day).note||'';label.htmlFor=note.id;
      const saved=el('small');saved.setAttribute('role','status');
      note.oninput=()=>{saved.textContent=save({note:note.value})?'Đã lưu trên thiết bị.':'Chưa lưu được, hãy sao chép ghi chú.';};
      notes.append(label,note,saved);
      if(stop){
        const writing=detail('Viết để nhớ ý · tùy chọn'),w=window.HanoiWorkshops[stop.id];
        writing.append(el('p',w.short),el('p',w.long));notes.append(writing);
      }
      notes.append(el('p','Ghi âm tối đa 3 phút mỗi lần. Ô nộp và nhận xét bên dưới dùng chung với chặng “'+window.HanoiLessons.find(l=>l.id===stage).title+'”.'),grading(stage));
    }
    const next=el('nav',null,'hn-bottom');
    next.append(link('9 chặng học',base),link('Lịch 18 ngày',base+'/lich'));
    if(day<last)next.append(link('Ngày '+(day+1)+'/12 →',path(day+1),'study-primary focus-cta'));
    if(!guided){
      const lines=item.group?item.group.map(s=>s.guide.intro):
        Array.from(page.querySelectorAll('.hn-panel>blockquote[lang=it]'),q=>q.textContent);
      page.append(window.ItalianAIGrader.pronunciation('day-'+day,item.title,lines));
    }
    page.append(next);
    if(guided)window.HanoiReader(stop||stops[0],api,{
      page,day,headline,tasks,next,item,path,overview:!arg,log:()=>log(day),finished:()=>finished(read(),day),
      practiced:()=>practiced(read(),day)
    });
    const quick=window.HanoiReread.shortcuts(read());
    if(day===29&&!transferState?.step){
      const transfer=quick.querySelector('.hn-transfer-link');
      transfer.textContent='Tập đón khách · 3 lượt';
      transfer.href=base+'/don-khach/thuc-hanh';
    }
    page.prepend(quick);
    page.addEventListener('tour-speaking-updated',update);update();
  }
  window.HanoiCalendar={render,banner,stopDay,path,today,title:d=>lesson(d).title};
})();
