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
  // Each rehearsal follows a first encounter with that stop, in walking order.
  const plan={
    20:{
      title:'Học nốt bài đón sân bay',
      goal:'Từ lúc khách lên xe đến lúc chốt giờ hẹn. Học tiếp chỗ đang dở, chỉ xem lại phần đầu khi quên.',
      review:'Không nhìn mẫu, chào trưởng đoàn, kiểm người và hành lý rồi mời khách lên xe. Mở lại đúng câu bị vấp.',
      reviewLinks:[['Lời chào và hành lý',book('airport/san-bay')]],
      learn:'Hỏi khách muốn nghỉ hay nghe chuyện. Tập riêng hai cách đáp, rồi nối lời báo sắp đến, nhận phòng và hẹn sáng mai.',
      links:[['Hà Nội thức giấc',book('airport/ha-noi')],['Đến khách sạn',book('airport/sap-den')]],
      speak:'Gấp mẫu. Lượt đầu, khách mệt và muốn nghỉ. Lượt sau, kể chuyện Hà Nội rồi đổi giờ đón, nhờ khách nhắc lại. Thu 60–90 giây đoạn bạn hay ngập ngừng.',
      speakLinks:[['Tập ba lượt đón đoàn',pickupPractice]],
      rescue:'Chào và kiểm đoàn, mời khách nghỉ trên xe rồi chốt giờ hẹn tại khách sạn.'
    },
    21:{
      title:'Văn Miếu',fresh:['temple'],
      goal:'Đi đúng thứ tự từ bia Hạ Mã đến khu thờ. Chỉ chuyển sang Tứ trụ sau khi kể xong hai bia.',
      review:'Nếu còn dở bài đón đoàn, đọc nốt trang 3–4. Gấp mẫu và kể từ lúc lên xe tới khi hẹn khách sáng mai. Đổi giờ hẹn để tập phản xạ.',
      reviewLinks:[['Tr. 3 · Trên xe',book('airport/ha-noi')],['Tr. 4 · Khách sạn',book('airport/sap-den')]],
      learn:'Bắt đầu từ bia Hạ Mã, rồi tới Tứ trụ, mặt ngoài và mặt trong cổng. Qua các sân, Khuê Văn Các, giếng và vườn bia rồi tới khu thờ.',
      speak:'Tự nói 3 phút ở lối vào. Sau đó dẫn cả tuyến theo năm nhóm ý, mỗi nhóm thử 2–3 phút. Thu đoạn chuyển từ Hạ Mã sang Tứ trụ. Ngày mai thử đủ 15 phút.',
      rescue:'Nói riêng về Hạ Mã rồi mới giới thiệu Tứ trụ và hai mặt cổng.'
    },
    22:{
      title:'Quốc Tử Giám và Ba Đình',fresh:['academy','square'],timed:['temple'],
      goal:'Kể rõ chuyện trường học, rồi đổi bối cảnh sang ngày lễ tại quảng trường.',
      review:'Gấp bài Văn Miếu, nhắc thứ tự các sân và kể chuyện một tấm bia. Ôn lời mở tour trước khi dẫn khách vào điểm đầu.',
      reviewLinks:[['Ôn Văn Miếu',book('temple',true)],['Mở tour',book('airport/welcome')]],
      learn:'Chia đôi giờ học. Ở Quốc Tử Giám, phân biệt mốc lập trường và công trình hiện nay, kể chuyện thầy Chu Văn An. Ở Ba Đình, phân biệt nơi soạn và nơi đọc Tuyên ngôn.',
      speak:'Nói thử mỗi điểm mới 2–3 phút từ trí nhớ. Chuyển từ chuyện người thầy sang lời giới thiệu quảng trường.',
      rescue:'Phân biệt 1070 với 1076, nơi soạn với nơi đọc Tuyên ngôn.'
    },
    23:{
      title:'Lăng Bác và Nhà sàn',fresh:['mausoleum','stilt-house'],timed:['academy'],
      goal:'Dẫn khách từ công trình tưởng niệm sang không gian sống và làm việc.',
      review:'Tự kể chuyện thầy Chu Văn An, sau đó nhớ lại Ba Đình và câu chuyển sang Lăng. Đáp một khách muốn nghỉ trên xe.',
      reviewLinks:[['Ôn Quốc Tử Giám',book('academy',true)],['Ôn Ba Đình',book('square',true)]],
      learn:'Chia đôi giờ học. Từ quảng trường, nhìn bệ, cột, mái Lăng và kể một chuyện vật liệu. Sang khu Nhà sàn, đi từ Nhà 54 tới ao cá, gầm sàn, hai phòng trên tầng và vườn.',
      speak:'Tự nói mỗi điểm mới 2–3 phút. Thử giải thích khi đoàn chỉ được quan sát từ bên ngoài, rồi mời khách đi tiếp.',
      rescue:'Chọn một chi tiết của Lăng và một đồ vật trong Nhà sàn. Nối hai câu chuyện.'
    },
    24:{
      title:'Chùa Một Cột và Trấn Quốc',fresh:['one-pillar','tran-quoc'],timed:['square'],
      goal:'Kể hai ngôi chùa qua hình ảnh hoa sen. Tách lịch sử, truyền thuyết và những gì khách đang thấy.',
      review:'Nhắc lại một chi tiết ở Lăng, một chi tiết ở Nhà sàn. Từ trí nhớ, kể đường đi của bản Tuyên ngôn từ Hàng Ngang đến quảng trường.',
      reviewLinks:[['Ôn Lăng và Nhà sàn',book('mausoleum',true)],['Ôn Ba Đình',book('square',true)]],
      learn:'Chia đôi giờ học. Ở Một Cột, đi từ hồ đến đài sen, giấc mơ và lần dựng lại. Với Trấn Quốc, kể từ bờ sông về đảo, qua tam quan, vườn tháp và cây bồ đề.',
      speak:'Mỗi chùa nói 2–3 phút. Hỏi khách xem họ tìm thấy bông sen ở đâu. Thử chuyển từ câu chuyện bên hồ sang phố cổ.',
      rescue:'So sánh đài sen với bông sen trên bảo tháp. Mỗi chùa kể một mốc riêng.'
    },
    25:{
      title:'Phố cổ và Hàng Bạc',fresh:['hang-bac'],timed:['mausoleum','stilt-house'],
      goal:'Dẫn một đoạn phố bằng câu chuyện ba vị khách và hẹn đoàn ở một mốc dễ tìm.',
      review:'Nhắc tên hai chùa và vị trí hai bông sen. Gợi lại tuyến Lăng – Nhà sàn bằng năm từ khóa cho mỗi điểm.',
      reviewLinks:[['Ôn hai chùa',book('one-pillar',true)],['Ôn Lăng và Nhà sàn',book('mausoleum',true)]],
      learn:'Đọc biển phố từ phía Hàng Mắm. Kể chuyện ba nghề, nguồn gốc người thợ, đình Kim Ngân ở số 42 và điểm hẹn phía Hàng Ngang – Hàng Đào.',
      speak:'Tập kể chuyện ba khách bằng lời của mình. Đóng vai một khách bị lạc và trả lời ngắn gọn.',
      speakLinks:[['Khách lạc đoàn',book('closing')]],
      rescue:'Kể ba nghề và hẹn khách gặp lại. Tập hỏi vị trí nếu khách gọi báo lạc.'
    },
    26:{
      title:'Hồ Hoàn Kiếm và đền Ngọc Sơn',fresh:['hoan-kiem','ngoc-son'],timed:['one-pillar'],
      goal:'Đi từ bờ hồ tới đảo Ngọc. Khép lại cả tuyến và chào đoàn.',
      review:'Nhắc ba nghề của phố Hàng Bạc rồi nói câu nối sang hồ. Ôn lại hình dáng, truyền thuyết và mốc dựng lại Chùa Một Cột.',
      reviewLinks:[['Ôn Hàng Bạc',book('hang-bac',true)],['Ôn Một Cột',book('one-pillar',true)]],
      learn:'Chia đôi giờ học. Phân biệt Tháp Rùa và tháp Hòa Phong. Đến đền, đi từ Phúc – Lộc qua Tháp Bút, Long Môn và Hổ Bảng, Đài Nghiên, cầu Thê Húc, cổng Đắc Nguyệt rồi vào sân.',
      speak:'Kể chuyện trả gươm, nói rõ đây là truyền thuyết. Tập dẫn sang đền và chốt giờ, nơi trả khách. Mỗi điểm mới nói ít nhất 2 phút.',
      speakLinks:[['Lời kết tour',book('closing/rehearsal')]],
      rescue:'Tách hai đảo trên hồ, nói lối vào đền rồi chào đoàn.'
    },
    27:{
      title:'Ôn tuyến và sửa điểm yếu',timed:['tran-quoc','hang-bac'],
      goal:'Không học điểm mới. Tự dẫn Trấn Quốc và Hàng Bạc, dành phần thời gian còn lại cho chỗ hay quên.',
      review:'Đi một vòng mười điểm bằng trí nhớ. Mỗi điểm nói câu mở, một chi tiết và câu chuyển. Đánh dấu hai chỗ ngập ngừng lâu nhất.',
      reviewLinks:[['Ôn gọn cả tuyến',book('temple',true)]],
      learn:'Bù phần còn thiếu của tuần. Nếu đã đủ, tập nói lại hai đoạn yếu nhất rồi đối chiếu với mẫu. Chỉ tra mốc đang bí.',
      links:[['Ôn Trấn Quốc',book('tran-quoc',true)],['Ôn Hàng Bạc',book('hang-bac',true)]],
      speak:'Tự đáp hai tình huống, khách muốn nghỉ và khách lạc đoàn. Cuối buổi, nghe lại một bản thu rồi nói lại câu vấp.',
      speakLinks:[['Tình huống cuối tuyến',book('closing')]],
      rescue:'Ôn một trong hai điểm chưa chắc nhất rồi tự kể một mạch.'
    },
    28:{
      title:'Tổng duyệt và chốt đón đoàn',timed:['hoan-kiem','ngoc-son'],
      goal:'Hoàn tất hai lượt nói cuối. Kiểm tra những điểm còn thiếu trước ngày đón khách.',
      review:'Tự chào đoàn, kiểm hành lý và kể chuyện Hà Nội trong 2 phút. Từ Hàng Bạc nói câu chuyển sang hồ rồi nhắc lối vào đền.',
      reviewLinks:[['Đón đoàn',pickupPractice],['Chuyện trên xe',book('airport/ha-noi')]],
      learn:'Bù một lượt 15 phút còn thiếu. Nếu đã đủ, tập lại điểm yếu nhất. Xem lại thông tin đón đoàn và thay tên, giờ, điểm hẹn mẫu bằng thông tin đã xác nhận.',
      links:[['Ôn hồ và đền',book('hoan-kiem',true)],['Hẹn ở khách sạn',book('airport/hen-gap')]],
      speak:'Nói liền lời mở tour và kết tour. Đáp khi khách đổi giờ hoặc một điểm không mở cửa. Nghe lại, sửa một câu rồi dừng.',
      speakLinks:[['Mở tour',book('airport/welcome')],['Kết tour',book('closing/rehearsal')]],
      rescue:'Xác nhận thông tin đón đoàn rồi nói lại một đoạn còn vấp.'
    },
    29:{
      title:'Đón khách và ôn nhẹ',
      goal:'Không học thêm. Chỉ dùng giờ, điểm đón và dịch vụ đã xác nhận với điều hành.',
      review:'Trước khi đón, kiểm chuyến bay, tên đoàn, số người, điểm gặp và cách liên lạc.',
      reviewLinks:[['Mẫu đón đoàn',book('airport/san-bay')],['Tr. 2 · Massage 18h30, bữa tối và ăn kiêng',book('airport/len-xe~toi')],['Tr. 4 · Nhận SIM và chỉ đường',book('airport/le-tan~sim')]],
      speak:'Trên xe, hỏi khách giờ massage, giờ ăn và suất chay. Xác nhận lại với spa và nhà hàng. Ở The Oriental Jade, nhận một SIM tại lễ tân để tặng đoàn. Chỉ cả hai điểm trên bản đồ để khách tự đi.',
      speakLinks:[['Ba lượt đón khách',pickupPractice],['Trên xe',book('airport/ha-noi')]],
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
  const budget=data=>sizes.includes(data.sprint?.minutes)?data.sprint.minutes:85;
  const session=d=>days.includes(Number(d))?Number(d):Math.max(20,window.HanoiCalendar.today()||20);
  function continueRide(data){
    if(data.transfer?.step)return [window.HanoiTransfer.resumeLabel(data.transfer),pickup];
    try{
      const saved=JSON.parse(localStorage.getItem(oldKey+'-continuous'));
      if(saved?.id==='airport'&&saved.part)return ['Đọc tiếp chỗ đã lưu',book('airport/'+saved.part)];
    }catch{}
    return ['Từ lúc lên xe',book('airport/len-xe')];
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
    // The 15-minute rehearsals come out of the speaking budget. On double runs
    // the short warm-up is part of study, with its original independent checkbox.
    if(size===85)return {review:15,learn:40,speak:30-timed,...(timed?{timed}:{})};
    const review=size===60?10:size>=90?20:15;
    const speak=size===60?(d>=27?5:d===20||d===21?20:10):size===120?35:d<=21?30:20;
    return {review,learn:size-review-speak-timed,speak,...(timed?{timed}:{})};
  }
  const minutes=(d,size)=>Object.values(split(d,size)).reduce((n,v)=>n+v,0);
  const done=(data,id)=>data.sprint?.timed?.[id]?.done===true;
  const checked=(data,d,key)=>key==='timed'?plan[d].timed.every(id=>done(data,id)):data.sprint?.[d]?.checks?.[key]===true;
  const complete=(data,d)=>Object.keys(split(d,budget(data))).every(k=>checked(data,d,k));
  function banner(){
    const now=window.HanoiCalendar.today(),d=session(now);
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
    const day=session(arg),item=plan[day],now=window.HanoiCalendar.today();
    const page=el('article',null,'hn-day hn-plan');page.dataset.day=day;
    container.replaceChildren(page);
    const log=()=>read().sprint?.[day]||{};
    const save=patch=>writeStage('sprint',{[day]:{...log(),...patch}});
    const nav=el('nav',null,'hn-nav');nav.setAttribute('aria-label','Đổi ngày học');
    nav.append(day>20?link('‹ '+(day-1)+'/12',path(day-1)):el('span'),
      now>=20&&day!==now?link('Về hôm nay',path(now)):el('strong',day+'/12/2026'),
      day<30?link((day+1)+'/12 ›',path(day+1)):el('span'));
    const picker=detail('Lịch 20–30/12');picker.className='hn-picker';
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
    size.onchange=()=>{if(!writeStage('sprint',{minutes:Number(size.value)}))size.value=String(budget(read()));refresh();};
    top.append(picker);
    if(day<29)top.append(size);
    page.append(nav,top);
    const head=el('header',null,'hn-hero');
    const subtitle=el('span');
    head.append(subtitle,el('h1',item.title),el('p',item.goal));
    const tasks=el('section',null,'hn-plan-tasks');
    const labels={review:day===20?'Ôn lại':day<29?'Ôn đầu ngày':'Ôn lại',learn:day>=27?'Bù và sửa lỗi':day===20?'Học tiếp · Bản chính':'Học bản chính · 76 trang',speak:'Tự nói tiếng Ý',timed:'Tự dẫn đủ 15 phút mỗi điểm',close:'Ôn nhẹ buổi tối'};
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
    if(day===21){
      const info=window.HanoiContinuous.progress(read(),'airport');
      if(info.page>=3&&info.count<info.total&&(info.line>1||info.page>3)){
        review.append(link('Đọc tiếp đón đoàn · tr. '+info.page+', đoạn '+info.line,info.href,'hn-airport-resume'));
      }
    }
    if(item.learn){
      const row=add('learn',item.learn,day===20?[continueRide(read()),...item.links]:item.links);
      if(day===20){
        const {count,total}=window.HanoiContinuous.progress(read(),'airport');
        row.append(el('small','Bản chính · Tr. 2–4 · Đã đọc '+count+'/'+total+' đoạn. Đọc lời Việt rồi nói thành tiếng lời Ý.','hn-pages'));
        if(read().transfer?.step)jumps(row,[['Đọc liền bài đón đoàn',window.HanoiContinuous.progress(read(),'airport').href]]);
      }
      if(item.fresh){
        row.append(el('small','Nắm ý tiếng Việt, đọc to tiếng Ý rồi kể lại bằng lời của bạn.','hn-pages'));
        const studies=el('div',null,'hn-studies');
        const data=read();
        for(const id of day===26?[...item.fresh,'closing']:item.fresh){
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
        row.querySelector('p').before(studies);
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
    const lines=voiceIds.length?voiceIds.flatMap(id=>stop(id).blocks.map(b=>b.model)):
      day===30?[stops[0].guide.intro]:window.HanoiTransfer.scenes.flatMap(s=>s.quick.map(q=>q[1]));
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
    const data=read(),last=days.filter(d=>d<day&&data.sprint?.[d]?.note?.trim()).at(-1);
    if(last)tasks.firstChild.append(el('p','Câu cần sửa từ '+last+'/12 · '+data.sprint[last].note,'hn-plan-recall'));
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
      const rhythm=day<29?' · '+times.review+'′ ôn + '+times.learn+'′ '+(day>=27?'bù':'học')+' + '+(times.speak+(times.timed||0))+'′ nói':' · Ôn nhẹ';
      subtitle.textContent=(day===now?'Hôm nay · ':'')+day+'/12 · '+minutes(day,size)+' phút'+rhythm;
      for(const [key,n] of Object.entries(times)){
        controls[key].title.textContent=labels[key]+(key==='timed'&&checked(data,day,key)?' ✓':'');
        const time=controls[key].time;
        if(key==='speak'&&n===0){
          controls[key].title.textContent='Nói thử trong phần '+(day>=27?'ôn bù':'học')+' ở trên';
          time.remove();
        }else{
          if(!time.parentNode)controls[key].title.after(time);
          time.textContent=n+' phút';
        }
      }
      const completed=days.filter(d=>complete(data,d)).length;
      picker.querySelector('summary').textContent='Lịch 20–30/12 · '+completed+'/11 ngày';
      days.forEach((d,i)=>{
        const runs=plan[d].timed;
        rows[i].querySelector('span small').textContent=minutes(d,size)+' phút'+(runs?' · Tự dẫn '+describe(runs):'');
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
  const handles=(arg,step)=>step?Boolean(requestedStop(arg,step)):!arg||days.includes(Number(arg));
  window.HanoiSprint={plan,days,split,session,handles,render,banner,practice};
})();
