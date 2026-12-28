// The December dates are study assignments. Never use a date as a stop or recording ID.
(() => {
  'use strict';
  const base='#tour-ha-noi-3012',schedule=base+'/lich',path=d=>schedule+'/'+d;
  const book=(target,brief=false)=>base+(brief?'/tom-tat/':'/doc-lien/')+target;
  const pickup=base+'/don-khach', pickupPractice=pickup+'/thuc-hanh';
  const oldKey='italiano-hanoi-tour-20261230-v1';
  const stops=window.HanoiTalks;
  const stop=id=>stops.find(s=>s.id===id);
  const names={
    temple:'Văn Miếu',academy:'Quốc Tử Giám',square:'Quảng trường Ba Đình',mausoleum:'Lăng Bác',
    'stilt-house':'Nhà sàn','one-pillar':'Chùa Một Cột','tran-quoc':'Chùa Trấn Quốc',
    'hang-bac':'Hàng Bạc','hoan-kiem':'Hồ Hoàn Kiếm','ngoc-son':'Đền Ngọc Sơn'
  };
  // The optional warm-up does not count towards the seven days from 24 December.
  const first=24, defaultMinutes=120;
  const breakfastLinks=[['Ăn sáng · Tuệ An và Café Đinh',book('airport/ha-noi~ho')],
    ['Ăn sáng · Phở 10 và Loading T',book('airport/ha-noi~nha-tho')]];
  const plan={
    23:{
      optional:true,title:'Làm nóng bài đón sân bay · tùy chọn',
      goal:'Nếu chưa kịp học, bắt đầu luôn ngày 24/12. Không cần học bù buổi này.',
      review:'Tr. 2 · Chào trưởng đoàn, kiểm người và hành lý, mời lên xe.',
      reviewLinks:[['Lời chào',book('airport/san-bay')]],
      learn:'Xem lại đúng câu đang dở ở tr. 2–4. Đánh dấu chỗ dừng trước khi nghỉ.',
      links:[['Giờ massage và bữa tối',book('airport/len-xe~toi')],['Khách sạn',book('airport/sap-den')]],
      speak:'Không nhìn bài, hỏi khách muốn nghe hay nghỉ. Tập trao SIM và hẹn giờ sáng mai.',
      speakLinks:[['Tập đón đoàn',pickupPractice]]
    },
    24:{
      title:'Học nốt bài đón sân bay, Văn Miếu và Quốc Tử Giám',
      fresh:['temple','academy'],timed:['temple'],
      goal:'Bắt đầu từ câu đón đoàn đang dở. Nếu chưa học ngày 23, hôm nay vẫn có đủ phần đón khách.',
      review:'Tr. 2 · Chào đoàn, kiểm hành lý, hỏi đổi tiền và nhắc giá nhận sớm một phòng Sapphire. Tr. 2 đoạn 4–5 · Hỏi giờ massage, giờ ăn, suất chay và món kiêng.',
      reviewLinks:[['Tr. 2 · Lời chào',book('airport/san-bay')],['Tr. 2 · Đổi tiền',book('airport/hanh-ly~doi-tien')],['Tr. 2 · Lịch tối',book('airport/len-xe~toi')]],
      learn:'Đón khách trước. Hỏi khách muốn nghỉ hay nghe. Tập phân biệt một phòng Sapphire nhận sớm kèm ăn sáng với giờ nhận phòng thường từ 14h tại The Oriental Jade, trao SIM, chỉ đường và hẹn sáng mai. Sang Văn Miếu, kể xong bia Hạ Mã rồi mới tới Tứ trụ, hai mặt cổng và các sân. Ở Quốc Tử Giám, phân biệt 1070 với 1076, kể chuyện thầy Chu Văn An.',
      links:[['Tr. 3 · Chờ phòng, dạo hồ và cà phê trứng',book('airport/ha-noi')],['Chuyện Hà Nội',book('airport/ha-noi~1')],...breakfastLinks,['Tr. 4 · Khách sạn',book('airport/sap-den')],['Chỉ đường tối 29/12',book('airport/le-tan~duong')]],
      blocks:['Ôn 15′. Học nốt đón đoàn 20′ rồi học Văn Miếu 25′.','Hoàn tất Văn Miếu 5′, học Quốc Tử Giám 25′. Nói thử 15′ và tự dẫn Văn Miếu 15′.'],
      speak:'Thử cả hai nhánh khách muốn nghỉ và muốn nghe. Đổi giờ hẹn, nhờ khách nhắc lại. Thu một câu chuyển từ Văn Miếu sang Quốc Tử Giám.',
      speakLinks:[['Ba lượt đón khách',pickupPractice]],
      rescue:'Học nốt lời trên xe và ở khách sạn. Tập nói trình tự từ bia Hạ Mã đến hai mặt cổng. Bù phần còn thiếu trước khi bấm giờ.'
    },
    25:{
      title:'Ba Đình, Lăng Bác và Nhà sàn',
      fresh:['square','mausoleum','stilt-house'],timed:['academy','square'],
      goal:'Giới thiệu Bác Hồ, kể ngày Độc lập, dẫn tới Lăng rồi vào khu nhà ở.',
      review:'Nhắc đường đi từ bia Hạ Mã vào khu thờ, phân biệt mốc 1070 và 1076. Kể lại chuyện thầy Chu Văn An. Nếu còn vấp lời hẹn đón khách, mở tr. 4.',
      reviewLinks:[['Ôn tr. 5–6 · Văn Miếu',book('temple',true)],['Ôn tr. 7 · Quốc Tử Giám',book('academy',true)],['Lời hẹn',book('airport/hen-gap')]],
      learn:'Giới thiệu Bác từ tuổi trẻ đến ngày đọc Tuyên ngôn. Nối 48 Hàng Ngang với Ba Đình. Kể vì sao người dân đến viếng rồi chỉ bệ, cột, mái và vật liệu. Từ Nhà 54 đi qua ao cá, gầm sàn và hai phòng trên tầng.',
      blocks:['Ôn 15′. Học Ba Đình 25′ và Lăng Bác 20′.','Học Nhà sàn 20′. Nói thử 10′, tự dẫn Quốc Tử Giám 15′ và Ba Đình 15′.'],
      speak:'Nối Ba Đình với Lăng, giải thích khi chỉ được đứng bên ngoài rồi mời khách sang khu Nhà sàn. Thu lại câu hay vấp.',
      rescue:'Bác là ai? Ai đã nghe Bác đọc Tuyên ngôn ở Ba Đình? Kể một kỷ niệm ở nhà sàn.'
    },
    26:{
      title:'Chùa Một Cột và chùa Trấn Quốc',
      fresh:['one-pillar','tran-quoc'],timed:['mausoleum','stilt-house'],
      goal:'Phân biệt lịch sử và truyền thuyết. Dùng hình ảnh hoa sen để nối hai ngôi chùa.',
      review:'Ôn sổ gọn tr. 8–10. Nối quảng trường với Lăng và nhắc năm ý ở mỗi điểm Lăng, Nhà sàn. Tự đáp khi khách muốn nghỉ trên xe.',
      reviewLinks:[['Ôn tr. 8 · Ba Đình',book('square',true)],['Ôn tr. 9–10 · Lăng và Nhà sàn',book('mausoleum',true)],['Khách muốn nghỉ',book('airport/tren-duong')]],
      learn:'Ở Một Cột, quan sát cột, mái, đài sen rồi kể giấc mơ và lần dựng lại. Với Trấn Quốc, đi từ bờ sông về đảo, qua cổng, vườn tháp và cây bồ đề.',
      blocks:['Ôn 15′. Học Một Cột 30′ rồi bắt đầu Trấn Quốc 15′.','Học tiếp Trấn Quốc 15′. Nói thử 15′, tự dẫn Lăng Bác 15′ và Nhà sàn 15′.'],
      speak:'Tự nói mỗi chùa 2–3 phút. Mời khách tìm hoa sen, phân biệt hai hình ảnh rồi chuyển sang phố cổ. Nghe lại và sửa một câu.',
      rescue:'Mỗi chùa chọn một chi tiết rồi kể lại bằng tiếng Ý. Hỏi khách tìm hình ảnh hoa sen.'
    },
    27:{
      title:'Phố Hàng Bạc và hồ Hoàn Kiếm',
      fresh:['hang-bac','hoan-kiem'],timed:['one-pillar','tran-quoc'],
      goal:'Dẫn một đoạn phố, hẹn nơi gặp rồi nối câu chuyện phố nghề sang bờ hồ.',
      review:'Nhắc vị trí hai bông sen, chuyện dựng lại chùa Một Cột và hành trình của Trấn Quốc từ bờ sông về đảo. Mỗi chùa chọn năm từ khóa.',
      reviewLinks:[['Ôn tr. 11 · Một Cột',book('one-pillar',true)],['Ôn tr. 12 · Trấn Quốc',book('tran-quoc',true)]],
      learn:'Từ phía Hàng Mắm, kể ba nghề, quê thợ và đình Kim Ngân. Dọc hồ, phân biệt hai đảo, Tháp Rùa và tháp Hòa Phong. Giới thiệu tích trả gươm như một truyền thuyết.',
      blocks:['Ôn 15′. Học Hàng Bạc 30′ rồi bắt đầu bài hồ 15′.','Học tiếp về hồ 15′. Nói thử 15′, tự dẫn Một Cột 15′ và Trấn Quốc 15′.'],
      speak:'Kể chuyện ba khách trên phố và xử lý khi khách gọi báo lạc. Thử câu chuyển sang hồ rồi kể lại tích trả gươm.',
      speakLinks:[['Khách lạc đoàn',book('closing/logistics')]],
      rescue:'Kể ba nghề, hẹn điểm gặp và nói một câu chuyển từ phố cổ sang hồ.'
    },
    28:{
      title:'Đền Ngọc Sơn, kết tour và tổng duyệt',
      fresh:['ngoc-son'],closing:true,timed:['hang-bac','hoan-kiem','ngoc-son'],
      goal:'Khép tuyến ở đền. Chốt thông tin đón khách, sửa hai chỗ vấp và tự dẫn ba điểm cuối.',
      review:'Từ trí nhớ, mỗi điểm nhắc một hình ảnh. Tập câu chuyển từ Hàng Bạc sang hồ. Kiểm lại giờ hẹn, thông tin chuyến bay và dịch vụ tối 29/12.',
      reviewLinks:[['Ôn sổ tr. 5–14',book('temple',true)],['Ôn tr. 13–14 · Phố và hồ',book('hang-bac',true)],['Đón đoàn',book('airport/len-xe~toi')]],
      learn:'Theo Phúc – Lộc, Tháp Bút, Long Môn và Hổ Bảng, Đài Nghiên, cầu Thê Húc, cổng Đắc Nguyệt vào khu thờ. Tập kết tour.',
      blocks:['Ôn 15′. Học đền 25′, kết tour 5′. Bù một lượt thiếu hoặc sửa hai chỗ vấp 15′.','Nói thử 15′. Tự dẫn Hàng Bạc, hồ Hoàn Kiếm rồi đền Ngọc Sơn, mỗi nơi 15′.'],
      speak:'Gấp bài, nói liền lời chào, câu chuyển sang đền và lời kết. Đáp khi khách đổi giờ hoặc điểm tham quan đóng cửa. Nghe lại rồi sửa một câu.',
      speakLinks:[['Mở tour',book('airport/welcome')],['Kết tour',book('closing/rehearsal')]],
      rescue:'Chỉ đường qua cầu đến khu thờ, chào cuối tour và chốt nơi trả khách. Chỉ đánh dấu những lượt đã thực sự nói đủ giờ.'
    },
    29:{
      title:'Đón khách và ôn nhẹ',
      goal:'Không học thêm. Chỉ dùng giờ, điểm đón và dịch vụ đã xác nhận với điều hành.',
      review:'Đón khách khoảng 6h. Kiểm chuyến bay, tên đoàn, số người, điểm gặp và cách liên lạc. Một phòng Sapphire nhận sớm khoảng 7h30–14h, gồm ăn sáng. Khách trả trực tiếp 6 triệu đồng tại lễ tân. Nhắc trước khi khách đổi tiền. Nếu cần chờ, hỏi chỗ gửi hành lý.',
      reviewLinks:[['Mẫu đón đoàn',book('airport/san-bay')],['Tr. 2 · Đổi tiền',book('airport/hanh-ly~doi-tien')],['Tr. 2 · Massage 18h30, bữa tối và ăn kiêng',book('airport/len-xe~toi')],...breakfastLinks,['Tr. 4 · Tặng SIM',book('airport/le-tan~sim')],['Chỉ đường đi bộ · 3 chặng',book('airport/le-tan~duong')]],
      speak:'Trên xe, hỏi khách giờ massage, giờ ăn và suất chay. Xác nhận lại với spa và nhà hàng. Ở The Oriental Jade, nhận một SIM tại lễ tân để tặng đoàn. Chỉ khách đến Serene Signature Spa ở 61 Mã Mây, sang Viet Rice Essence ở 93 Phùng Hưng rồi về 92–94 Hàng Trống.',
      speakLinks:[['Ba lượt đón khách',pickupPractice],['Trên xe · Buổi sáng tự do',book('airport/ha-noi')],['Chuyện Hà Nội',book('airport/ha-noi~1')]],
      close:'Buổi tối, xác nhận nơi và giờ xuất phát sáng mai. Nhắc câu mở tour, xem một điểm còn vấp rồi nghỉ.',
      endLinks:[['Mở tour sáng mai',book('airport/welcome')]]
    },
    30:{
      title:'Dẫn tour Hà Nội',
      goal:'Khởi động trước khi gặp đoàn. Bám lịch thực tế đã xác nhận, dùng thẻ khi cần.',
      review:'Kiểm người, giờ, lối vào, phương án thay thế và điểm hẹn. Nhẩm lại tuyến, mỗi điểm một hình ảnh.',
      reviewLinks:[['Ôn gọn từ Văn Miếu',book('temple',true)]],
      speak:'Nói lời chào, thử câu chuyển sang điểm đầu và một câu hẹn gặp. Không cố nhồi thêm dữ kiện.',
      speakLinks:[['Mở tour',book('airport/welcome')],['Kết tour',book('closing/rehearsal')]]
    }
  };
  const days=Object.keys(plan).map(Number);
  const sizes=[60,85,90,120];
  function practice(id){
    const day=days.find(d=>plan[d].timed?.includes(id));
    if(day)return {day,href:path(day)+'/tu-dan-'+id};
  }
  function requestedStop(day,step){
    return plan[day]?.timed?.find(id=>step==='tu-dan-'+id);
  }
  // Old printed links still open the intended timer. Date-only links from before
  // the reset lead to the new start. Routes to original lessons keep their step.
  const previousTimers={22:['temple'],23:['academy'],24:['square'],25:['mausoleum','stilt-house'],
    26:['one-pillar'],27:['tran-quoc','hang-bac'],28:['hoan-kiem','ngoc-son']};
  const previousTarget=(arg,step)=>previousTimers[arg]?.find(id=>step==='tu-dan-'+id);
  const mainDays=days.filter(d=>!plan[d].optional);
  const budget=data=>sizes.includes(data.sprint?.minutes83)?data.sprint.minutes83:defaultMinutes;
  const dayKey=d=>'v83_'+d;
  function session(arg,step){
    const legacy=previousTarget(arg,step);
    if(legacy)return practice(legacy).day;
    if(days.includes(Number(arg)))return Number(arg);
    if(arg)return first;
    const now=window.HanoiCalendar.today();
    return days.includes(now)?now:first;
  }
  function continueRide(data){
    if(data.transfer?.step)return [window.HanoiTransfer.resumeLabel(data.transfer),pickup];
    try{
      const saved=JSON.parse(localStorage.getItem(oldKey+'-continuous'));
      if(saved?.id==='airport'&&saved.part)return ['Đọc tiếp chỗ đã lưu',book('airport/'+saved.part)];
    }catch{}
    const info=window.HanoiContinuous.progress(data,'airport');
    if(info.count&&info.count<info.total)return ['Tiếp tr. '+info.page+', đoạn '+info.line,info.href];
    return ['Trên xe · xem lại lịch tối',book('airport/len-xe~toi')];
  }
  function previousLesson(data){
    const d=data.calendar?.resumeDay;
    if(!Number.isInteger(d)||d<13||d>30)return null;
    if(d===13&&data.calendar[13]?.step==='xong'&&data.calendar.trialStops?.temple?.done&&
        [0,1,2].every(i=>data.calendar[13].checks?.[i]))return 14;
    return d;
  }
  const describe=ids=>ids.map(id=>names[id]).join(' và ');
  function split(d,size){
    const timed=(plan[d].timed?.length||0)*15;
    if(d===30)return {review:5,speak:5};
    if(d===29)return {review:5,speak:10,close:5};
    if(d===23)return {review:5,learn:5,speak:10};
    // Study always precedes the clock. In short sessions the brief oral task
    // can be integrated into study, never into the 15-minute timed runs.
    const review=size===120?15:size===60&&d===28?5:10;
    const speak=size===120?(d===25?10:15):size===60?(d===28?0:5):10;
    return {review,learn:size-review-speak-timed,speak,timed};
  }
  const minutes=(d,size)=>Object.values(split(d,size)).reduce((n,v)=>n+v,0);
  const done=(data,id)=>data.sprint?.timed?.[id]?.done===true;
  const checked=(data,d,key)=>key==='timed'?plan[d].timed.every(id=>done(data,id)):data.sprint?.[dayKey(d)]?.checks?.[key]===true;
  const complete=(data,d)=>Object.keys(split(d,budget(data))).every(k=>checked(data,d,k));
  function banner(){
    const now=window.HanoiCalendar.today(),d=session();
    let data={};
    try{data=JSON.parse(localStorage.getItem(oldKey))||{};}catch{}
    const fragment=document.createDocumentFragment();
    const a=document.createElement('a'),label=document.createElement('span'),title=document.createElement('strong'),cta=document.createElement('span');
    a.className='hn-banner';a.href=path(d);
    label.textContent=(now===d?'HÔM NAY':'LỊCH TOUR')+'  ·  '+d+'/12  ·  '+minutes(d,budget(data))+' PHÚT';
    title.textContent=plan[d].title;
    cta.textContent=complete(data,d)?'Xem lại ✓':'Vào học →';
    a.append(label,title,cta);
    const open=document.createElement('a');
    open.className='hn-open-book';open.href=base+'/doc-lien';open.textContent='Đọc liền · Bản chính 76 trang Việt – Ý';
    fragment.append(a,window.HanoiReread.shortcuts(data),open);
    return fragment;
  }
  // A glance at the calendar never changes the airport cursor, reader bookmark or review queue.
  function render(container,arg,api){
    const {el,detail,button,link,read,writeStage,speakingPractice}=api;
    const day=session(arg,api.step),item=plan[day],now=window.HanoiCalendar.today();
    const page=el('article',null,'hn-day hn-plan');page.dataset.day=day;
    container.replaceChildren(page);
    const log=()=>read().sprint?.[dayKey(day)]||{};
    const save=patch=>writeStage('sprint',{[dayKey(day)]:{...log(),...patch}});
    const nav=el('nav',null,'hn-nav');nav.setAttribute('aria-label','Đổi ngày học');
    nav.append(day>23?link('‹ '+(day-1)+'/12',path(day-1)):el('span'),
      days.includes(now)&&day!==now?link('Về hôm nay',path(now)):el('strong',day+'/12/2026'),
      day<30?link((day+1)+'/12 ›',path(day+1)):el('span'));
    const picker=detail('Lịch 23–30/12');picker.className='hn-picker';
    const list=el('nav',null,'hn-list');list.setAttribute('aria-label','Lịch học tháng 12');
    const rows=days.map(d=>{
      const a=link('',path(d));a.dataset.day=d;
      if(d===day)a.setAttribute('aria-current','date');
      if(d===day&&arg)a.onclick=e=>{e.preventDefault();picker.open=false;};
      const text=el('span');text.append(el('b',plan[d].title),el('small'));
      a.append(el('b',d+'/12'),text,el('small'));
      list.append(a);return a;
    });
    picker.append(list);
    const top=el('div',null,'hn-plan-top');
    const size=el('select');size.setAttribute('aria-label','Thời gian học mỗi ngày đến 28/12');
    for(const n of sizes)size.add(new Option(n+' phút/ngày',String(n),false,n===budget(read())));
    size.onchange=()=>{if(!writeStage('sprint',{minutes83:Number(size.value)}))size.value=String(budget(read()));refresh();};
    top.append(picker);
    if(item.blocks)top.append(size);
    page.append(nav,top);
    const head=el('header',null,'hn-hero');
    const subtitle=el('span');
    head.append(subtitle,el('h1',item.title),el('p',item.goal));
    const blocks=el('div',null,'hn-blocks');
    if(item.blocks)head.append(blocks);
    const tasks=el('section',null,'hn-plan-tasks');
    const labels={review:'Ôn lại',learn:day<=24?'Học tiếp · Bản chính':day===28?'Học và bù bài':'Học bản chính · 76 trang',speak:'Tự nói tiếng Ý',timed:'Tự dẫn đủ 15 phút mỗi điểm',close:'Ôn nhẹ buổi tối'};
    const controls={};
    const jumps=(parent,links)=>{
      if(!links?.length)return;
      const nav=el('nav',null,'hn-plan-links');
      for(const [txt,url] of links)nav.append(link(txt,url));
      parent.append(nav);
    };
    const add=(key,text,links)=>{
      const row=el('div',null,'hn-plan-part');row.dataset.kind=key;
      const label=el(key==='timed'?'div':'label',null,'hn-part-header'),title=el('strong'),time=el('b');
      if(key==='timed'){
        const jump=button('Bấm giờ',()=>page.querySelector('.hanoi-speaking').scrollIntoView({block:'start'}),'hn-clock-link');
        row.append(label);label.append(title,time);row.append(el('p',text),jump);
      }else{
        const input=el('input');input.type='checkbox';input.checked=checked(read(),day,key);
        input.onchange=()=>{
          if(!save({checks:{...log().checks,[key]:input.checked}}))input.checked=!input.checked;
          refresh();
        };
        label.append(input,title,time);row.append(label,el('p',text));
      }
      jumps(row,links);tasks.append(row);controls[key]={time,title};
      return row;
    };
    const review=add('review',item.review,item.reviewLinks);
    if(day===24){
      const info=window.HanoiContinuous.progress(read(),'airport');
      if(info.page>=3&&info.count<info.total&&(info.line>1||info.page>3)){
        review.append(link('Đọc tiếp đón đoàn · tr. '+info.page+', đoạn '+info.line,info.href,'hn-airport-resume'));
      }
    }
    if(item.learn){
      const row=add('learn',item.learn,day<=24?undefined:item.links);
      if(day<=24){
        jumps(row,[continueRide(read()),...item.links]);
        const {count,total}=window.HanoiContinuous.progress(read(),'airport');
        row.append(el('small','Bản chính · Tr. 2–4 · Đã đọc '+count+'/'+total+' đoạn. Đọc lời Việt rồi nói thành tiếng lời Ý.','hn-pages'));
        if(read().transfer?.step)jumps(row,[['Đọc liền bài đón đoàn',window.HanoiContinuous.progress(read(),'airport').href]]);
      }
      if(item.fresh){
        row.append(el('small','Nắm ý tiếng Việt, đọc to tiếng Ý rồi kể lại bằng lời của bạn.','hn-pages'));
        const studies=el('div',null,'hn-studies');
        const data=read();
        for(const id of item.closing?[...item.fresh,'closing']:item.fresh){
          const info=window.HanoiContinuous.progress(data,id);
          const range=info.first===info.last?info.first:info.first+'–'+info.last;
          const a=link('',info.href,'hn-study-link');
          const title=el('span'),count=el('small',info.count+'/'+info.total+' đoạn');
          const action=info.count===info.total?'Đọc lại':info.line>1||info.page>info.first?
            'Tiếp tr. '+info.page+', đoạn '+info.line:'Đọc bài';
          title.append(el('strong',(names[id]||'Kết tour')+' · tr. '+range),count);
          a.append(title,el('b',action+' →'));
          studies.append(a);
        }
        if(day===24)row.append(studies);else row.querySelector('p').before(studies);
        const quick=detail('Ôn nhanh · Sổ 18 trang');
        quick.append(el('p','Gấp bài và tự nhắc các mốc trước. Chỉ mở bản gọn để kiểm tra ý còn thiếu.'));
        jumps(quick,item.fresh.map(id=>['Ôn '+names[id],book(id,true)]));
        row.append(quick);
      }
    }
    const oral=add('speak',item.speak,item.speakLinks);
    const voiceJump=button('Thu thử và nghe lại',()=>{
      const voice=page.querySelector('.lesson-voice');
      if(!voice.open)voice.querySelector('summary').click();
      voice.scrollIntoView({block:'start'});
    },'hn-record-link');
    oral.append(voiceJump);
    if(item.timed)add('timed',describe(item.timed)+'. Mỗi điểm chia thành 5 ý, khoảng 3 phút mỗi ý. Tạm dừng khi xem mẫu hoặc nghe khách.');
    if(item.close)add('close',item.close,item.endLinks);
    const progress=el('p',null,'hn-progress');progress.setAttribute('role','status');
    tasks.append(progress);
    if(item.rescue){
      const rescue=detail('Nếu hôm nay chỉ có 20 phút');
      rescue.append(el('p','5 phút gợi lại ý cũ, 5 phút xem mẫu, 10 phút nói. '+item.rescue+' Chỉ tích phần đã làm. Nếu còn thiếu lượt nói, xem mục “Đã tự dẫn đủ 15 phút” để tập bù.'));
      tasks.append(rescue);
    }
    page.append(head,tasks);
    if(item.timed){
      const initial=requestedStop(day,api.step);
      const clock=speakingPractice(item.timed.map(stop),initial,'sprint');
      page.append(clock);
      if(initial)requestAnimationFrame(()=>{if(clock.isConnected)clock.scrollIntoView({block:'start'});});
    }
    const voiceIds=item.fresh||item.timed||[];
    const pickupLines=day<=24||day===29?window.HanoiTransfer.scenes.flatMap(s=>s.quick.map(q=>q[1])):[];
    const lines=day===30?[stops[0].guide.intro]:
      [...pickupLines,...voiceIds.flatMap(id=>stop(id).blocks.map(b=>b.model))];
    page.append(window.ItalianAIGrader.pronunciation(day===30?'day-30':'sprint-'+day,item.title,lines));
    const summary=detail('Các lượt tự dẫn');summary.className='hn-plan-review';
    const status=el('div');summary.append(status);page.append(summary);
    const saved=el('small');saved.setAttribute('role','status');
    if(day<29){
      const label=el('label','Một câu cần nói lại vào buổi sau','hn-plan-note');
      const note=el('textarea');note.rows=2;note.value=log().note||'';
      note.oninput=()=>{saved.textContent=save({note:note.value})?'Đã lưu trên thiết bị.':'Chưa lưu được. Hãy sao chép câu này.';};
      label.append(note,saved);page.append(label);
    }
    const data=read();
    const last=days.filter(d=>d<day&&data.sprint?.[dayKey(d)]?.note?.trim()).at(-1);
    if(last)tasks.firstChild.append(el('p','Câu cần sửa từ '+last+'/12 · '+data.sprint[dayKey(last)].note,'hn-plan-recall'));
    const older=Array.from({length:11},(_,i)=>i+20).filter(d=>data.sprint?.[d]?.note?.trim());
    if(older.length){
      const history=detail('Ghi chú từ lịch trước');
      for(const d of older)history.append(el('p',d+'/12 · '+data.sprint[d].note));
      page.append(history);
    }
    page.append(window.HanoiReread.shortcuts(read()));
    const footer=el('nav',null,'hn-bottom');
    const lastLesson=previousLesson(data);
    const resume=lastLesson?data.calendar[lastLesson]?.stepLabel:null;
    footer.append(link(lastLesson?'Bài cũ · '+window.HanoiCalendar.title(lastLesson)+(resume?' · '+resume:''):'Kho bài tập',
      window.HanoiCalendar.lessonPath(lastLesson||13),'hn-more hn-resume-lesson'));
    if(day<30)footer.append(link('Ngày '+(day+1)+'/12 →',path(day+1),'hn-next'));
    page.append(footer);
    function refresh(){
      const data=read(),size=budget(data),times=split(day,size);
      const rhythm=day<29?' · '+times.review+'′ ôn + '+times.learn+'′ '+(day===28?'học và bù':'học')+' + '+(times.speak+(times.timed||0))+'′ nói':' · Ôn nhẹ';
      subtitle.textContent=(day===now?'Hôm nay · ':'')+day+'/12 · '+minutes(day,size)+' phút'+rhythm;
      if(item.blocks){
        const lines=size===defaultMinutes?item.blocks.map((text,i)=>'Buổi '+(i+1)+' · 60′ · '+text):
          ['Lịch rút gọn. Học các mốc chính trước, đánh dấu phần cần bù. PDF dùng lịch 120 phút.'];
        blocks.replaceChildren(...lines.map(t=>el('p',t)));
      }
      for(const [key,n] of Object.entries(times)){
        controls[key].title.textContent=labels[key]+(key==='timed'&&checked(data,day,key)?' ✓':'');
        const time=controls[key].time;
        if(key==='speak'&&n===0){
          controls[key].title.textContent='Nói thử trong phần '+(day===28?'học và bù':'học')+' ở trên';
          time.remove();
        }else{
          if(!time.parentNode)controls[key].title.after(time);
          time.textContent=n+' phút';
        }
      }
      const completed=mainDays.filter(d=>complete(data,d)).length;
      picker.querySelector('summary').textContent='Lịch 23–30/12 · '+completed+'/'+mainDays.length+' ngày';
      days.forEach((d,i)=>{
        const runs=plan[d].timed;
        rows[i].querySelector('span small').textContent=minutes(d,size)+' phút'+(plan[d].optional?' · Không tính vào 7 ngày':'')+(runs?' · Tự dẫn '+describe(runs):'');
        rows[i].lastChild.textContent=complete(data,d)?'✓ Xong':now===d?'Hôm nay':'';
      });
      const n=Object.keys(times).filter(k=>checked(data,day,k)).length;
      progress.textContent=n+'/'+Object.keys(times).length+' phần đã làm.'+(item.timed&&!checked(data,day,'timed')?' Xác nhận từng lượt ở đồng hồ bên dưới.':'');
      const count=stops.filter(s=>done(data,s.id)).length;
      summary.querySelector('summary').textContent='Đã tự dẫn đủ 15 phút · '+count+'/10 điểm';
      status.replaceChildren(el('p','Mỗi điểm cần một lượt riêng. Mở ngày được gợi ý để tập bù.'));
      for(const s of stops){
        const d=days.find(d=>plan[d].timed?.includes(s.id));
        const row=link((done(data,s.id)?'✓ ':'')+s.title+' · '+d+'/12',practice(s.id).href);
        if(d===day)row.onclick=e=>{
          e.preventDefault();
          const clock=page.querySelector('.hanoi-speaking'),select=clock.querySelector('select');
          if(select&&select.value!==s.id){select.value=s.id;select.dispatchEvent(new Event('change'));}
          clock.scrollIntoView({block:'start'});
        };
        status.append(row);
      }
    }
    page.addEventListener('tour-speaking-updated',refresh);refresh();
    return page;
  }
  const handles=(arg,step)=>step?Boolean(requestedStop(arg,step)||previousTarget(arg,step)):!arg||days.includes(Number(arg))||['20','21','22'].includes(String(arg));
  window.HanoiSprint={plan,days,defaultMinutes,split,session,handles,render,banner,practice};
})();
