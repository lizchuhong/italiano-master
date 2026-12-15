/* Personal learning desk. Learner records are local to this origin. */
(() => {
  'use strict';
  const prefix = 'italiano-studio-v1:';
  const book = () => window.StudioLessons || [];
  const q = sel => root.querySelector(sel);
  const e = esc;
  const glyphs = {
    book:'<path d="M3 5q5-2 9 1 4-3 9-1v14q-5-2-9 1-4-3-9-1zM12 6v14"/>',
    home:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    pen:'<path d="m4 16-1 5 5-1L20 8l-4-4zM13.5 6.5l4 4M4 16l4 4"/>',
    mic:'<rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    review:'<rect x="7" y="6" width="13" height="15" rx="2"/><path d="M4 17V5a2 2 0 0 1 2-2h10M10 11h7M10 15h5"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 3.5 2.3c-1.1.5-1.1 1.3-1.1 2.2M12 16.8h.01"/>',
    cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 2v6m10-6v6M3 11h18"/>',
    sound:'<path d="M3 10v4m4-8v12m5-16v20m5-16v12m4-8v4"/>',
    layers:'<path d="m2 8 10-5 10 5-10 5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    chevron:'<path d="m9 5 7 7-7 7"/>', spark:'<path d="m12 3 2 6 6 3-6 2-2 7-2-7-7-2 7-3z"/>',
    chart:'<path d="M4 20h16M6 16v-5m6 5V5m6 11V8"/>',
    flag:'<path d="M5 21V4q4-3 8 0t7 0v10q-3 3-7 0t-8 0"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
    headset:'<path d="M4 14v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="12" width="4" height="8" rx="2"/><rect x="17" y="12" width="4" height="8" rx="2"/>',
    check:'<path d="m4 12 5 5 11-12"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
  };
  const icon = (k,size=20) => '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+glyphs[k]+'</svg>';
  const navItems=[['studio','home','Tổng quan'],['giao-trinh','book','Giáo trình'],['viet','pen','Luyện viết'],['noi','mic','Luyện nói'],['nhat-ky','clock','Lịch sử học'],['on-rieng','review','Sổ ôn tập']];
  const routeNames = new Set([...navItems.map(n=>n[0]),'bai-doc','lich-su-tieng-y','huong-dan','bai-lam']);
  const routeKey=hash=>(hash||'#studio').slice(1).split('/')[0];
  const read=(key,def=null)=>{try{return JSON.parse(localStorage.getItem(prefix+key))??def;}catch{return def;}};
  const write=(key,value)=>localStorage.setItem(prefix+key,JSON.stringify(value));
  function records(type){
    return Object.keys(localStorage).filter(k=>k.startsWith(prefix+type+':')).map(k=>read(k.slice(prefix.length))).filter(Boolean);
  }
  const dateText=(v,opts={day:'numeric',month:'numeric',year:'numeric',hour:'2-digit',minute:'2-digit'})=>new Date(v).toLocaleString('vi-VN',opts);
  const finished=()=>book().filter(l=>read('lesson:'+l.id)?.done).length;
  const originalDone=()=>Object.values(state.done||{}).filter(Boolean).length;
  const sorted=items=>items.sort((a,b)=>String(b.date||'').localeCompare(String(a.date||'')));
  const entries=()=>sorted(records('work'));
  const words=t=>(t.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)||[]).length;
  const pageTitle=(title,desc)=>'<div class="st-heading"><div><h1>'+e(title)+'</h1><p>'+e(desc)+'</p></div></div>';
  const action=(label,href,cls='st-btn')=>'<a class="'+cls+'" href="'+e(href)+'">'+e(label)+'</a>';
  const labelTag=s=>'<span class="st-tag">'+e(s)+'</span>';
  const noStore='Thiết bị chưa lưu được dữ liệu. Hãy kiểm tra dung lượng bộ nhớ.';
  const sample='buongiorno! Io sono una guida e oggi accompagno il gruppo al lago. La museo è vicino al centro. Noi va al museo a piedi.';
  let disposePage=()=>{};
  let liveUrls=[];
  const objectUrl=blob=>{const u=URL.createObjectURL(blob);liveUrls.push(u);return u;};
  function leave(){disposePage();disposePage=()=>{};liveUrls.forEach(u=>URL.revokeObjectURL(u));liveUrls=[];}
  function navigation(){
    const aside=document.createElement('aside');aside.className='studio-sidebar';
    const brand='<a href="#studio" class="st-brand"><span class="st-logo">'+icon('book',23)+'</span><b>Italiano <i>Master</i></b></a>';
    const navLink=([path,i,title])=>'<a href="#'+path+'" data-st-nav="'+path+'">'+icon(i)+'<span>'+title+'</span></a>';
    aside.innerHTML=brand+'<button type="button" class="st-menu" aria-label="Mở trình đơn" aria-controls="studio-navigation" aria-expanded="false">'+icon('menu')+'</button><div id="studio-navigation"><div class="st-navlabel">KHÔNG GIAN HỌC</div><nav>'+navItems.slice(0,4).map(navLink).join('')+'</nav><div class="st-navlabel">SỔ CÁ NHÂN</div><nav>'+navItems.slice(4).map(navLink).join('')+'</nav><div class="st-sidefoot"><nav>'+navLink(['huong-dan','help','Hướng dẫn & kiểm thử'])+'</nav><div class="st-profile"><span class="st-avatar">IT</span><div><strong>Sổ học cá nhân</strong><small>Italiano · Tiếng Việt</small></div></div></div></div>';
    document.body.prepend(aside);
    const menu=aside.querySelector('button');menu.onclick=()=>{const open=aside.classList.toggle('expanded');menu.setAttribute('aria-expanded',open);};
    aside.addEventListener('click',ev=>{if(ev.target.closest('a')){aside.classList.remove('expanded');menu.setAttribute('aria-expanded','false');}});
  }
  function markNav(hash){
    const current=routeKey(hash);
    document.querySelectorAll('[data-st-nav]').forEach(a=>{if(a.dataset.stNav===({'bai-doc':'giao-trinh','lich-su-tieng-y':'giao-trinh','bai-lam':'nhat-ky'}[current]||current))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});
  }
  function topics(){
    const bank=new Map();
    function add(id,title,rule,original,corrected,work,date){
      if(!title)return;
      if(!bank.has(id))bank.set(id,{id,title,rule,original,corrected,count:0,work});
      const item=bank.get(id);item.count++;
      item.latest=Math.max(item.latest||0,Date.parse(date)||0);
    }
    for(const w of entries())for(const t of w.feedback?.topics||[])add(t.id,t.title,t.rule,t.original,t.corrected,w.id,w.date);
    for(const err of state.errors||[])add('old-'+err.wrong,err.rule||'Lỗi đã ghi',err.rule,err.wrong,err.right,'',err.date);
    for(const [key,val] of Object.entries(state.answers||{}))
      for(const t of (val.review?.issues||[]).filter(t=>t.fix&&t.found))add('rule-'+t.type,t.explainVi,t.explainVi,t.found,t.fix,'',val.updated);
    for(const k of Object.keys(localStorage).filter(k=>k.startsWith('italiano-tour-ai-v1:'))){
      for(const r of ItalianAIGrader.studyReviews(k.slice('italiano-tour-ai-v1:'.length)))for(const c of r.corrections||[])add('ai-'+c.original,c.reason,c.reason,c.original,c.corrected,'');
    }
    return [...bank.values()].sort((a,b)=>b.count-a.count);
  }
  const reviewed=t=>{const at=read('review:'+t.id);return at===true||(Number(at)>0&&Number(at)>=t.latest);};
  const pendingTopics=()=>topics().filter(t=>!reviewed(t));
  function currentLesson(){
    const opened=sorted(records('lesson')).find(s=>!s.done);
    return book().find(l=>l.id===opened?.id)||book().find(l=>!read('lesson:'+l.id)?.done)||book()[0];
  }
  const activities=[
    ['viet','pen','Luyện viết','Scrittura','Viết đoạn ngắn, bài dài và sửa lỗi ngay khi viết.','mint'],
    ['noi','sound','Luyện nói','Parlato','Ghi âm hoặc tải WebM để luyện nói tiếng Ý.','peach'],
    ['on-rieng','layers','Ôn theo nhận xét','Ripasso','Luyện lại các lỗi và chủ đề từ bài đã làm.','gold']
  ];
  function dashboard(){
    const l=currentLesson(), n=entries().length, done=finished()+originalDone(), total=book().length+lessons.length;
    const date=dateText(Date.now(),{weekday:'long',day:'numeric',month:'long'});
    root.innerHTML='<div class="st-heading"><div><h1 lang="it">Buongiorno<span class="accent">!</span></h1><p>Hôm nay bạn muốn luyện tiếng Ý như thế nào?</p></div><span class="st-date">'+icon('cal',17)+e(date)+'</span></div>'+
    '<section class="st-hero"><div class="st-hero-copy"><div class="st-over">'+icon('book',17)+ (read('lesson:'+l?.id)?.done?' ÔN LẠI BÀI ĐÃ HỌC':' ĐỌC THÊM · TIẾNG Ý THEO CHỦ ĐỀ')+'</div><h2>'+(l?.id==='al-lago'?'Un incontro <i>sul lago</i>':e(l?.title||'Học tiếng Ý'))+'</h2><p>'+e(l?.subtitle||'Mở giáo trình để bắt đầu bài học.')+'</p><div class="st-hero-meta"><b>'+e(l?.level||'A1')+'</b><span>'+icon('clock',15)+' '+e(l?.minutes||20)+' phút</span></div>'+action(read('lesson:'+l?.id)?'Tiếp tục đọc':'Mở bài đọc','#bai-doc/'+l?.id,'st-yellow')+'</div><div class="st-postcard" aria-label="Bưu thiếp Firenze"><figure><img src="./firenze.webp" alt="Mái vòm nhà thờ Santa Maria del Fiore giữa các mái ngói ở Firenze"><figcaption><em>Firenze, Italia</em><span class="st-flag" aria-hidden="true"></span></figcaption></figure><div class="st-postmark" aria-hidden="true">POSTE<br><b>ITALIANE</b><br>FIRENZE</div></div></section>'+
    '<div class="st-section-heading"><h2>Góc luyện tập</h2></div><div class="st-actions">'+activities.map(([path,i,title,it,desc,tone])=>'<a href="#'+path+'" class="st-action '+tone+'"><span class="st-icon">'+icon(i,23)+'</span><div class="st-action-name"><h3>'+title+'</h3><i lang="it">'+it+'</i></div><p>'+desc+'</p></a>').join('')+'</div>'+
    '<div class="st-section-heading"><h2>Tiến độ của bạn</h2>'+action('Xem lịch sử','#nhat-ky','st-textlink')+'</div><div class="st-stats">'+[[done+'/'+total,'Bài học hoàn thành','book'],[n,'Bài thực hành đã lưu','pen'],[pendingTopics().length,'Chủ đề cần ôn','review']].map(([v,t,i])=>'<div>'+icon(i,21)+'<span><b>'+v+'</b><small>'+t+'</small></span></div>').join('')+'</div>'+
      '<div class="st-section-heading"><h2>Thư viện giáo trình</h2></div><div class="st-library">'+
      action('58 bài trong khóa gốc','#lo-trinh','st-outline')+action('City tour Hà Nội · 9 chặng','#tour-ha-noi-3012','st-outline')+action('Lịch sử tiếng Ý','#lich-su-tieng-y','st-outline')+'</div>';
    root.querySelector('.st-heading').after(window.HanoiCalendar.banner());
  }
  function catalog(){
    root.innerHTML=pageTitle('Giáo trình','Chọn bài theo trình độ hoặc tiếp tục từ lần học gần nhất.')+
      '<section class="st-panel"><div class="st-section-heading st-catalog-head"><h2>Bài đọc và thực hành mở rộng</h2><a class="st-textlink" href="#lich-su-tieng-y">Lịch sử tiếng Ý</a></div><div class="st-rows">'+book().map(l=>'<a class="st-row" href="#bai-doc/'+l.id+'"><span class="st-level">'+e(l.level)+'</span><span><strong>'+e(l.title)+'</strong><small>'+e(l.subtitle)+'</small></span><span class="st-row-end">'+(read('lesson:'+l.id)?.done?'Đã học':read('lesson:'+l.id)?'Đang học':l.minutes+' phút')+icon('chevron',15)+'</span></a>').join('')+'</div></section><section class="st-panel"><h2>Khóa học đang có</h2><div class="st-buttons">'+action('58 bài trong giáo trình gốc','#danh-muc')+action('City tour Hà Nội · 9 chặng','#tour-ha-noi-3012','st-outline')+action('Đón khách từ sân bay về khách sạn','#tour-ha-noi-3012/don-khach','st-outline')+'</div></section>';
    root.querySelector('.st-panel').before(window.HanoiCalendar.banner());
  }
  function languageHistory(){
    const eras=[
      ['Từ tiếng Latinh','Tiếng Ý thuộc họ ngôn ngữ Rôman. Tiếng Ý, tiếng Pháp và tiếng Tây Ban Nha cùng phát triển từ tiếng Latinh qua nhiều thế kỷ.'],
      ['Năm 960 · Capua','Một văn kiện xét xử viết bằng tiếng Latinh ghi lời khai của nhân chứng bằng tiếng bản địa. Sự chuyển đổi ngôn ngữ trong cùng văn bản giúp người đọc nhận ra hai cách dùng khác nhau.'],
      ['Thế kỷ XIV · Firenze','Các tác phẩm của Dante, Petrarca và Boccaccio đưa tiếng Firenze đến với độc giả ngoài Toscana. Văn chương của họ trở thành điểm tham chiếu cho những người viết về sau.'],
      ['Năm 1525 · Venezia','Trong Prose della volgar lingua, Pietro Bembo lấy ngôn ngữ văn chương thế kỷ XIV làm mẫu. Hai hình mẫu nổi bật là thơ Petrarca và văn xuôi Boccaccio.'],
      ['Năm 1612 · Từ điển Crusca','Ấn bản Vocabolario đầu tiên của Accademia della Crusca xuất hiện tại Venezia. Các ví dụ trích từ văn bản giúp người đọc thấy cách nhà văn sử dụng từng từ.'],
      ['1960–1968 · Lớp học trên truyền hình','Qua chương trình Non è mai troppo tardi, thầy Alberto Manzi dạy người trưởng thành đọc và viết. Bài học kết hợp hình vẽ và lời giảng trên truyền hình.']
    ];
    root.innerHTML=pageTitle('Lịch sử tiếng Ý','Sáu mốc để nối bài đọc với sự phát triển của tiếng Ý.')+book().map((l,i)=>'<article class="st-panel"><h2>'+e(eras[i][0])+'</h2><p>'+e(eras[i][1])+'</p><p>'+l.sources.map(s=>'<a target="_blank" rel="noopener noreferrer" href="'+e(s.url)+'">'+e(s.title)+'</a>').join(' · ')+'</p>'+action('Học qua bài đọc','#bai-doc/'+l.id,'st-outline')+'</article>').join('');
  }
  function lesson(id){
    const l=book().find(x=>x.id===id);if(!l)return catalog();
    const key='lesson:'+id,rec=read(key,{id,done:false,answers:{}});rec.date=new Date().toISOString();
    const keep=()=>{try{write(key,rec);return true;}catch{q('#les-msg').textContent=noStore;return false;}};
    root.innerHTML=pageTitle(l.title,l.subtitle)+'<section class="st-panel st-reading"><div class="st-meta">'+labelTag(l.level)+icon('clock',16)+l.minutes+' phút</div><h2>Đọc và hiểu</h2>'+l.reading.map(p=>'<p lang="it">'+e(p)+'</p>').join('')+'<h3>Cụm từ cần nhớ</h3><dl>'+l.vocab.map(([it,vi])=>'<div><dt lang="it">'+e(it)+'</dt><dd>'+e(vi)+'</dd></div>').join('')+'</dl><h3>Ghi chú bài học</h3><p>'+e(l.note)+'</p><h3>Nguồn đối chiếu</h3><ul>'+l.sources.map(s=>'<li><a href="'+e(s.url)+'" target="_blank" rel="noopener noreferrer">'+e(s.title)+'</a></li>').join('')+'</ul></section><section class="st-panel"><h2>Kiểm tra đọc hiểu</h2>'+l.questions.map((x,i)=>'<label for="cq'+i+'">'+e(x.q)+'</label><textarea id="cq'+i+'" data-question="'+i+'">'+e(rec.answers?.[i]||'')+'</textarea><details><summary>Đối chiếu đáp án</summary><p>'+e(x.a)+'</p></details>').join('')+'</section><section class="st-panel"><h2>Viết từ bài đọc</h2><p>'+e(l.short)+'</p>'+action('Viết đoạn ngắn','#viet/ngan/'+id)+'<p>'+e(l.long)+'</p>'+action('Viết bài dài','#viet/dai/'+id,'st-outline')+'<details><summary>Xem bài viết mẫu</summary><p lang="it">'+e(l.model)+'</p></details></section><div class="st-buttons"><button id="finish">'+(rec.done?'Đã hoàn thành':'Đánh dấu đã học')+'</button>'+action('Về giáo trình','#giao-trinh','st-outline')+'</div><p role="status" id="les-msg"></p>';
    keep();root.querySelectorAll('[data-question]').forEach(t=>t.oninput=()=>{rec.answers||={};rec.answers[t.dataset.question]=t.value;keep();});
    q('#finish').parentElement.before(ItalianAIGrader.pronunciation('reading-'+id,l.title,l.reading));
    q('#finish').disabled=rec.done;q('#finish').onclick=()=>{rec.done=true;if(keep()){q('#finish').textContent='Đã hoàn thành';q('#finish').disabled=true;q('#les-msg').textContent='Đã lưu vào lịch sử học.';}};
  }
  const general={
    ngan:'Viết 40–80 từ cho một vị khách Ý. Giới thiệu bạn là ai, hẹn khách ở đâu và lúc mấy giờ.',
    dai:'Viết 180–350 từ kể về một ngày dẫn khách ở Hà Nội. Chia thành mở bài, hành trình qua hai điểm và lời kết. Dùng từ nối để giải thích một thay đổi trong kế hoạch.',
    noi:'Trong 1–3 phút, giới thiệu bản thân với một vị khách Ý, mô tả điểm hẹn và hỏi lại giờ xuất phát.'
  };
  const ruleTitles={capital:'Viết hoa đầu câu','end-mark':'Dấu câu',spacing:'Khoảng trắng',article:'Mạo từ',accent:'Dấu trọng âm',participle:'Hòa hợp phân từ','long-sentence':'Tách câu dài'};
  const statusNames={saved:'Đã lưu',graded:'Đã chấm',partial:'Nhận xét từng phần',retry:'Chờ chấm lại · HTTP 503',failed:'Chưa chấm',received:'Đã nhận tệp',insufficient:'Chưa đủ căn cứ'};
  function analyze(text){
    const issues=[];let italian=false;
    for(const range of ItalianChecker.sentences(text)){
      const r=ItalianChecker.review(text.slice(range.start,range.end),{mode:'paragraph'});
      italian ||= r.checkedItalian;
      for(const i of r.issues)issues.push({...i,start:i.start+range.start,end:i.end+range.start});
    }
    return {issues,italian};
  }
  function localFeedback(text,kind,prompt){
    const {issues,italian}=analyze(text), count=words(text);
    const min=prompt?.match(/(\d+)[–-]\d+\s+từ/u);
    const target=min?Number(min[1]):prompt?.startsWith('Viết ba câu')?0:kind==='dai'?180:40;
    const sentenceTarget=kind==='dai'?5:3;
    const punctuation=ItalianChecker.sentences(text).length;
    const corrections=issues.slice(0,15).map(i=>({original:i.found,corrected:i.fix,reason:i.explainVi}));
    const distinct=new Map();
    for(const i of issues){if(!distinct.has(i.type))distinct.set(i.type,{id:'rule-'+i.type,title:ruleTitles[i.type]||i.explainVi,rule:i.explainVi,original:i.found,corrected:i.fix});}
    const metrics=[
      [target?count>=target:punctuation>=3,target?'Độ dài tối thiểu '+target+' từ ('+count+' từ đã viết)':'Có ba câu mới để luyện'],
      [punctuation>=sentenceTarget,'Có ít nhất ' +sentenceTarget+' câu ('+punctuation+' câu)'],
      [!issues.some(i=>i.severity==='error'||i.severity==='warn'),'Không còn cảnh báo ngữ pháp trong bộ quy tắc'],
    ];
    const next=[];
    if(count<target)next.push('Thêm một chi tiết về thời gian, địa điểm hoặc lý do để phát triển ý.');
    if(punctuation<sentenceTarget)next.push('Tách lời chào, nội dung chính và câu kết thành các câu đầy đủ.');
    if(count<target)distinct.set('development',{id:'development',title:'Phát triển ý',rule:next[0],original:'',corrected:''});
    if(!italian)next.unshift('Thêm ít nhất một câu tiếng Ý để nhận điểm luyện tập.');
    return {status:italian?'graded':'insufficient',score:italian?metrics.filter(x=>x[0]).length+'/3':'',caption:'Điểm luyện theo 3 tiêu chí cục bộ',details:metrics.map(x=>(x[0]?'Đạt · ':'Chưa đạt · ')+x[1]),corrections,topics:[...distinct.values()],next};
  }
  let dbPromise;
  function audioDb(){
    if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
      const req=indexedDB.open('italiano-studio-audio-v1',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('blobs');
      req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
    }).catch(err=>{dbPromise=null;throw err;});
    return dbPromise;
  }
  async function audioStore(key,blob){
    const db=await audioDb();
    return new Promise((resolve,reject)=>{
      const tx=db.transaction('blobs',blob?'readwrite':'readonly');
      const req=blob?tx.objectStore('blobs').put(blob,key):tx.objectStore('blobs').get(key);
      tx.oncomplete=()=>resolve(req.result);tx.onerror=tx.onabort=()=>reject(tx.error||Error(noStore));
    });
  }
  function realFeedback(r){
    const scored=r.criteria.filter(c=>Number.isInteger(c.score));
    return {status:r.status==='insufficient_evidence'?'insufficient':r.status==='partial'?'partial':'graded',
      score:scored.length===3?scored.reduce((n,c)=>n+c.score,0)+'/12':'',caption:'Điểm Gemini theo tiêu chí đã gửi',
      details:r.criteria.map((c,i)=>['Đáp ứng đề','Diễn đạt rõ ràng','Cấu trúc và từ vựng'][i]+' · '+(c.score??'Chưa chấm')+'/4 · '+c.feedback+(c.evidence?' («'+c.evidence+'»)':'')),
      corrections:r.corrections,topics:[...r.corrections.map(c=>({id:'ai-'+c.original,title:c.reason,rule:c.reason,original:c.original,corrected:c.corrected})),...r.next_steps.map(s=>({id:'step-'+s,title:s,rule:s}))],
      next:r.next_steps,limitations:r.limitations,transcript:r.transcript};
  }
  function feedbackHtml(f){
    if(!f)return '';
    return '<div class="st-feedback"><h3>'+e(f.caption)+(f.score?' · '+e(f.score):'')+'</h3>'+
      (f.details||[]).map(d=>'<p>'+e(d)+'</p>').join('')+(f.corrections||[]).map(c=>'<div class="st-correction">'+(c.original?'<del>'+e(c.original)+'</del> ':'')+(c.corrected?'<b lang="it">'+e(c.corrected)+'</b>':'')+'<p>'+e(c.reason)+'</p></div>').join('')+
      (f.next||[]).map(s=>'<p><b>Luyện tiếp</b> · '+e(s)+'</p>').join('')+(f.transcript?'<details><summary>Bản chép lời AI</summary><p>'+e(f.transcript)+'</p></details>':'')+(f.limitations||[]).map(s=>'<p>'+e(s)+'</p>').join('')+'</div>';
  }
  async function evaluate(w,blob,consent,simulate){
    if(w.engine==='demo'&&simulate){const err=Error('Dịch vụ mô phỏng tạm thời bận (HTTP 503). Bài đã lưu.');err.status=503;throw err;}
    if(w.engine==='live'){
      const result=await ItalianAIGrader.gradeStudio({prompt:w.prompt,criteria:['Đáp ứng đề và chi tiết được yêu cầu','Diễn đạt rõ ràng, có liên kết','Dùng cấu trúc và từ vựng phù hợp']},w.kind==='noi'?'audio':'text',w.text||'',blob,consent);
      return realFeedback(result);
    }
    if(w.kind!=='noi')return localFeedback(w.text,w.kind,w.prompt);
    if(!blob)throw Error('Chưa tìm thấy âm thanh đã lưu trên thiết bị.');
    await ItalianAIGrader.audioPayload(blob);
    return {status:'received',caption:'Đã kiểm tra đầu vào âm thanh',details:['Tệp đã đọc được và có thể nghe lại. Chế độ mô phỏng không nhận dạng giọng nói hoặc cho điểm phát âm.'],topics:[],next:['Nghe lại: bạn đã nói rõ điểm hẹn và giờ xuất phát chưa?']};
  }
  function pickEngine(){
    return '<fieldset class="st-engine"><legend>Cách chấm</legend><label><input type="radio" name="engine" value="demo" checked> Mô phỏng trên thiết bị</label><label><input type="radio" name="engine" value="live"> Gemini · khóa cá nhân</label></fieldset><div id="demo-opts"><details><summary>Thử tình huống HTTP 503</summary><label class="st-check"><input id="test503" type="checkbox"> Mô phỏng lỗi 503 cho lần gửi này</label></details></div><div id="live-opts" hidden><div id="key-panel"></div><label class="st-check"><input id="send-consent" type="checkbox"> Tôi đồng ý gửi bài này tới Google để chấm.</label></div>';
  }
  function bindEngine(){
    let chosen=false;
    function showOptions(){
      const real=q('[name=engine]:checked').value==='live';
      q('#demo-opts').hidden=real;q('#live-opts').hidden=!real;
      if(!real)q('#send-consent').checked=false;
    }
    root.querySelectorAll('[name=engine]').forEach(i=>i.onchange=()=>{chosen=true;showOptions();});
    ItalianAIGrader.settings(q('#key-panel'),saved=>{
      if(!chosen)q(saved?'[value="live"]':'[value="demo"]').checked=true;
      showOptions();
    });
  }
  function liveProblem(consent){
    return ItalianAIGrader.keyProblem() || (consent?'':'Hãy xác nhận gửi bài này tới Google.');
  }
  function updateWork(w){write('work:'+w.id,w);}
  function workStatus(w){return statusNames[w.status]||'Đã lưu';}
  function practice(kind,arg,topicKey){
    const audio=kind==='noi', l=book().find(x=>x.id===arg);
    const t=topicKey?topics().find(x=>encodeURIComponent(x.id)===topicKey):null;
    const prompt=t?'Viết ba câu mới để luyện mục “'+t.title+'”. '+(t.original?'Đọc lại chỗ đã viết «'+t.original+'». ':'')+(t.corrected?'Thử dùng «'+t.corrected+'» trong một tình huống khác. ': '')+(t.rule||''):audio?general.noi:l?(kind==='dai'?l.long:l.short):general[kind];
    const draftKey='draft:'+kind+':'+(arg||'free')+':'+(topicKey||'');
    const stored=read(draftKey);
    const title=audio?'Luyện nói':t?'Luyện theo nhận xét':'Luyện viết';
    const d=stored||{text:!audio&&kind==='ngan'&&!arg&&!topicKey?(state.answers?.['writing:it:free']?.text||''):'',name:''};
    const kindLink=k=>'#viet/'+k+(l?'/'+l.id:'');
    root.innerHTML=pageTitle(title,audio?'Ghi âm, nghe lại và lưu bài nói của bạn.':'Viết bằng tiếng Ý và xem góp ý ngay trong lúc soạn.')+
      (!audio&&!t?'<div class="st-tabs">'+action('Đoạn ngắn',kindLink('ngan'),kind==='ngan'?'active':'')+action('Bài dài',kindLink('dai'),kind==='dai'?'active':'')+'</div>':'')+
      '<section class="st-panel"><div class="st-over ink">'+icon(audio?'mic':'pen',16)+' ĐỀ THỰC HÀNH</div><h2>'+e(l?.title||(audio?'Lời chào đón khách':t?t.title:kind==='dai'?'Một ngày ở Hà Nội':'Hẹn gặp ở Hà Nội'))+'</h2><p>'+e(prompt)+'</p>'+
      (audio?'<details><summary>Hướng dẫn dùng microphone thật</summary><ol><li>Mở Site trong trình duyệt qua HTTPS và kết nối microphone.</li><li>Bấm Ghi âm, chọn Cho phép khi trình duyệt hỏi.</li><li>Nói, bấm Dừng rồi nghe lại. Nếu bị từ chối, mở quyền microphone trong cài đặt trang hoặc chọn tệp WebM.</li></ol></details>':'')+'</section>'+
      '<section class="st-panel"><h2>'+ (audio?'Bản ghi của bạn':'Bài viết của bạn')+'</h2>'+
      (audio?'<label for="audiofile">Tải tệp WebM, WAV, MP3 hoặc M4A · tối đa 8 MB, 3 phút</label><input type="file" id="audiofile" accept="audio/*,.weba,.webm"><div class="st-buttons"><button id="record">Ghi âm</button><button class="st-outline" id="stop" disabled>Dừng ghi</button><button class="st-outline" id="audio-demo">Dùng WebM mẫu</button></div><audio id="audio-preview" controls hidden></audio><p id="audio-name"></p>':
      '<label for="essay">Nội dung tiếng Ý</label><textarea id="essay" lang="it" maxlength="100000" placeholder="Scrivi qui…" rows="'+(kind==='dai'?12:7)+'">'+e(d.text)+'</textarea><div class="st-between"><small id="word-count"></small><button class="st-inline" id="insert-sample">Dùng bài mẫu có lỗi</button></div><div id="instant" aria-live="polite"></div>')+
      '<p id="draft-status" role="status"></p></section><section class="st-panel">'+pickEngine()+'<div class="st-buttons"><button id="submit-work">Gửi bài để chấm</button><button class="st-outline" id="save-work">Lưu bài chưa chấm</button></div><p id="work-msg" role="status"></p></section>';
    bindEngine();
    if(l?.longModel&&kind==='dai'){
      const details=document.createElement('details');details.innerHTML='<summary>Đọc bài dài mẫu</summary><p lang="it">'+e(l.longModel)+'</p>';q('.st-panel').append(details);
    }
    let blob=null,disposed=false,stream=null,recorder=null,recTimer=null,feedbackTimer=null,busy=false,picking=false,audioVersion=0;
    const msg=(sel,value)=>{if(!disposed&&q(sel))q(sel).textContent=value;};
    const saveDraft=()=>{try{write(draftKey,d);msg('#draft-status','Đã lưu nháp trên thiết bị.');}catch{msg('#draft-status',noStore);}};
    const stopTracks=()=>{stream?.getTracks().forEach(t=>t.stop());stream=null;clearTimeout(recTimer);};
    disposePage=()=>{disposed=true;clearTimeout(feedbackTimer);if(recorder?.state==='recording')recorder.stop();stopTracks();};
    function lock(){
      for(const id of ['#record','#audiofile','#audio-demo','#submit-work','#save-work','#essay','#insert-sample']){
        const el=q(id);if(el)el.disabled=busy||picking||recorder?.state==='recording';
      }
      if(q('#stop'))q('#stop').disabled=recorder?.state!=='recording';
    }
    function instant(){
      const field=q('#essay'), output=q('#instant'), text=field.value;
      if(!text.trim()){output.replaceChildren();return;}
      const {issues,italian}=analyze(text);
      output.innerHTML='<h3>Gợi ý tức thì</h3>'+(issues.length?issues.slice(0,8).map((i,n)=>'<div class="st-correction"><span>'+e(i.explainVi)+'</span> '+(typeof i.fix==='string'?'<button data-fix="'+n+'" class="st-inline">Sửa '+e(i.found||'dấu câu')+'</button>':'')+'</div>').join(''):'<p>'+(italian?'Chưa phát hiện lỗi theo các quy tắc đã kiểm tra.':'Chưa nhận diện đủ tiếng Ý để góp ý.')+'</p>');
      output.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>{if(field.value!==text)return;const i=issues[Number(b.dataset.fix)];field.setRangeText(i.fix,i.start,i.end,'end');field.dispatchEvent(new Event('input'));field.focus();});
    }
    if(!audio){
      const field=q('#essay');const count=()=>q('#word-count').textContent=words(field.value)+' từ · '+field.value.length.toLocaleString('vi-VN')+' / 100.000 ký tự';
      field.oninput=()=>{d.text=field.value;count();saveDraft();clearTimeout(feedbackTimer);q('#instant').replaceChildren();feedbackTimer=setTimeout(instant,280);};
      q('#insert-sample').onclick=()=>{if(field.value.trim()&&!confirm('Thay bản nháp này bằng đoạn mẫu có lỗi?'))return;field.value=sample;field.dispatchEvent(new Event('input'));};
      count();if(field.value)feedbackTimer=setTimeout(instant,80);
    }else{
      async function choose(file,name){
        if(!file||disposed)return;const version=++audioVersion;
        if(!file.size||file.size>8*1024*1024){msg('#draft-status','Tệp phải có dữ liệu và tối đa 8 MB.');return;}
        picking=true;lock();
        try{
          await ItalianAIGrader.audioPayload(file);
          if(!/webm/i.test(file.type)&&!/\.web[ma]$/i.test(file.name||'')){
            const context=window.OfflineAudioContext||window.webkitOfflineAudioContext;
            if(context){
              const decoded=await new context(1,1,16000).decodeAudioData(await file.arrayBuffer());
              if(!decoded.length||decoded.duration>181)throw Error('Âm thanh phải có nội dung và dài tối đa 3 phút.');
            }
          }
          if(disposed||version!==audioVersion)return;
          const audioRef='clip:'+crypto.randomUUID();await audioStore(audioRef,file);
          if(disposed||version!==audioVersion)return;
          blob=file;d.audioRef=audioRef;d.name=name;
          const preview=q('#audio-preview');preview.src=objectUrl(file);preview.hidden=false;
          q('#audio-name').textContent=name;saveDraft();
        }catch(err){msg('#draft-status',err.message||noStore);}
        finally{if(!disposed&&version===audioVersion){picking=false;lock();}}
      }
      if(d.audioRef){const version=audioVersion;audioStore(d.audioRef).then(file=>{if(file&&!disposed&&version===audioVersion){blob=file;q('#audio-preview').src=objectUrl(blob);q('#audio-preview').hidden=false;q('#audio-name').textContent=d.name;}}).catch(()=>msg('#draft-status',noStore));}
      q('#audiofile').onchange=ev=>choose(ev.target.files?.[0],ev.target.files?.[0]?.name);
      q('#audio-demo').onclick=async()=>{try{const res=await fetch('./mau.webm');if(!res.ok)throw Error();await choose(await res.blob(),'WebM mẫu · tín hiệu thử 1,2 giây');}catch{msg('#draft-status','Chưa mở được tệp WebM mẫu.');}};
      q('#record').onclick=async()=>{
        if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){msg('#draft-status','Trình duyệt chưa hỗ trợ ghi âm. Hãy chọn tệp hoặc dùng WebM mẫu.');return;}
        picking=true;lock();
        try{
          const s=await navigator.mediaDevices.getUserMedia({audio:true});if(disposed){s.getTracks().forEach(t=>t.stop());return;}stream=s;
          const type=['audio/webm;codecs=opus','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported(t));
          recorder=new MediaRecorder(stream,type?{mimeType:type}:undefined);const chunks=[];
          recorder.ondataavailable=ev=>{if(ev.data.size)chunks.push(ev.data);};
          recorder.onstop=()=>{stopTracks();if(!disposed)choose(new Blob(chunks,{type:recorder.mimeType}),'Bản ghi microphone');};
          recorder.onerror=()=>{stopTracks();msg('#draft-status','Microphone gặp lỗi. Hãy ghi lại hoặc tải tệp.');};
          recorder.start();recTimer=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},180000);msg('#draft-status','Đang ghi âm…');
        }catch{stopTracks();msg('#draft-status','Không mở được microphone. Kiểm tra quyền truy cập hoặc chọn tệp WebM.');}
        finally{picking=false;if(!disposed)lock();}
      };
      q('#stop').onclick=()=>{if(recorder?.state==='recording')recorder.stop();};
    }
    async function submit(grade){
      if(busy||picking)return;
      const engine=q('[name=engine]:checked').value,consent=q('#send-consent').checked;
      if(audio?!blob:!d.text.trim()){msg('#work-msg',audio?'Hãy chọn hoặc ghi âm trước khi gửi.':'Hãy nhập nội dung tiếng Ý trước khi gửi.');return;}
      if(grade&&engine==='live'&&liveProblem(consent)){msg('#work-msg',liveProblem(consent));return;}
      const simulate=grade&&engine==='demo'&&q('#test503').checked;
      const w={id:crypto.randomUUID(),date:new Date().toISOString(),kind,title:audio?'Bài luyện nói':kind==='dai'?'Bài viết dài':'Đoạn viết ngắn',prompt,engine,text:audio?'':d.text,audioRef:d.audioRef,name:d.name,status:'saved',lesson:l?.id};
      busy=true;lock();
      try{
        updateWork(w);
        if(grade){try{w.feedback=await evaluate(w,blob,consent,simulate);w.status=w.feedback.status;}catch(err){w.status=err.status===503?'retry':'failed';w.error=err.message||'Chưa kết nối được dịch vụ.';}updateWork(w);}
        if(!disposed)location.hash='#bai-lam/'+w.id;
      }catch{msg('#work-msg',noStore);}
      finally{busy=false;if(!disposed)lock();}
    }
    q('#submit-work').onclick=()=>submit(true);q('#save-work').onclick=()=>submit(false);
  }
  function historyView(){
    const workRows=entries().map(w=>({type:'Thực hành',date:w.date,title:w.title,sub:(w.engine==='demo'?'Mô phỏng':'Gemini')+' · '+workStatus(w)+(w.feedback?.score?' · '+w.feedback.score:''),url:'#bai-lam/'+w.id}));
    const lessonRows=records('lesson').map(r=>({type:'Bài học',date:r.date,title:book().find(l=>l.id===r.id)?.title||'Bài đọc',sub:r.done?'Đã hoàn thành':'Đang học',url:'#bai-doc/'+r.id}));
    for(const [n,date] of Object.entries(state.started||{})){const item=lessons.find(l=>l.number===Number(n));if(item)lessonRows.push({date,type:'Bài học',title:item.title,sub:state.done[n]?'Đã hoàn thành':'Đã mở bài',url:'#bai/I'+n});}
    for(const [k,a] of Object.entries(state.answers||{})){
      if(!a?.text?.trim())continue;const n=/^q:I(\d+):s(\d+)/.exec(k);
      workRows.push({type:'Thực hành',date:a.updated,title:n?'Bài viết · Giáo trình '+n[1]:'Bài viết đã lưu',sub:a.status==='submitted'?'Đã nộp trong giáo trình gốc':'Bản nháp giáo trình gốc',url:n?'#bai/I'+n[1]+'/'+n[2]:'#luyen-viet',detail:a.text});
    }
    for(const key of Object.keys(localStorage).filter(k=>k.startsWith('italiano-tour-ai-v1:'))){
      let r;try{r=JSON.parse(localStorage.getItem(key));}catch{continue;}if(!r?.text&&!r?.result)continue;
      const id=key.slice('italiano-tour-ai-v1:'.length);
      workRows.push({type:'Thực hành',date:r.date,title:'Bài luyện City tour · '+id,sub:r.result?'Đã có nhận xét':'Bản nháp',detail:r.text||r.result?.transcript||'',url:'#tour-ha-noi-3012'});
    }
    const list=sorted([...workRows,...lessonRows]);
    root.innerHTML=pageTitle('Lịch sử học','Mở lại bài đọc, bài đã nộp và nhận xét trên thiết bị này.')+'<section class="st-panel"><label for="filter-kind">Loại hoạt động</label><select id="filter-kind"><option>Tất cả</option><option>Thực hành</option><option>Bài học</option></select><div class="st-rows" id="history-rows"></div></section>';
    function draw(){
      const filtered=list.filter(x=>q('#filter-kind').value==='Tất cả'||x.type===q('#filter-kind').value);
      q('#history-rows').innerHTML=filtered.length?filtered.map(x=>'<div><a class="st-row" href="'+e(x.url)+'"><span class="st-small-icon">'+icon(x.type==='Bài học'?'book':'pen')+'</span><span><strong>'+e(x.title)+'</strong><small>'+e(x.sub)+'</small></span><span class="st-row-end">'+(x.date?e(dateText(x.date)):'')+icon('chevron',15)+'</span></a>'+(x.detail?'<details><summary>Đọc bài đã lưu</summary><p class="st-pre">'+e(x.detail)+'</p></details>':'')+'</div>').join(''):'<div class="st-empty">'+icon('clock',28)+'<p>Chưa có hoạt động ở mục này.</p>'+action('Mở giáo trình','#giao-trinh','st-textlink')+'</div>';
    }
    q('#filter-kind').onchange=draw;draw();
  }
  function detail(id){
    const w=read('work:'+id);if(!w)return historyView();
    const audio=w.kind==='noi';
    root.innerHTML=pageTitle(w.title,dateText(w.date)+' · '+(w.engine==='demo'?'Mô phỏng trên thiết bị':'Gemini'))+
      '<section class="st-panel"><div class="st-meta">'+labelTag(workStatus(w))+'</div><h2>Đề và bài đã nộp</h2><p>'+e(w.prompt)+'</p>'+
      (audio?'<p>'+e(w.name||'Bản ghi')+'</p><audio id="saved-audio" controls hidden></audio><a id="download-clip" class="st-textlink" hidden>Tải bản ghi về máy</a><p id="audio-status"></p>':'<blockquote lang="it" class="st-pre">'+e(w.text)+'</blockquote>')+
      '</section><section class="st-panel"><h2>Kết quả</h2>'+feedbackHtml(w.feedback)+(w.error?'<p class="st-warning">'+e(w.error)+'</p>':'')+
      (['saved','retry','failed','insufficient','partial'].includes(w.status)?'<div id="retry-options"></div><button id="retry-work">'+(w.status==='saved'?'Chấm bài đã lưu':'Gửi chấm lại thủ công')+'</button>':'')+
      '<p id="retry-status" role="status"></p></section><div class="st-buttons">'+action('Mở sổ ôn tập','#on-rieng')+action('Xem lịch sử','#nhat-ky','st-outline')+action('Làm bài mới',audio?'#noi':'#viet/'+w.kind,'st-outline')+'</div>';
    let disposed=false;disposePage=()=>{disposed=true;};let blob;
    const loaded=audio?audioStore(w.audioRef).then(b=>{if(disposed)return;blob=b;if(!blob)throw Error();const url=objectUrl(blob);q('#saved-audio').src=url;q('#saved-audio').hidden=false;const a=q('#download-clip');a.href=url;a.download=blob.name||('italiano-'+w.id+({'audio/webm':'.webm','video/webm':'.webm','audio/mp4':'.m4a','audio/ogg':'.ogg','audio/wav':'.wav'}[blob.type.split(';')[0]]||''));a.hidden=false;}).catch(()=>{if(!disposed)q('#audio-status').textContent='Thiết bị chưa mở được tệp đã lưu.';}):Promise.resolve();
    const retry=q('#retry-work');if(!retry)return;
    if(w.engine==='live'){ItalianAIGrader.settings(q('#retry-options'));q('#retry-options').insertAdjacentHTML('beforeend','<label class="st-check"><input id="retry-consent" type="checkbox"> Tôi đồng ý gửi lại bài này tới Google.</label>');}
    retry.onclick=async()=>{
      const consent=Boolean(q('#retry-consent')?.checked);
      if(w.engine==='live'&&liveProblem(consent)){q('#retry-status').textContent=liveProblem(consent);return;}
      retry.disabled=true;q('#retry-status').textContent='Đang chấm bài đã lưu…';await loaded;
      if(disposed)return;
      try{w.feedback=await evaluate(w,blob,consent,false);w.status=w.feedback.status;delete w.error;}
      catch(err){w.status=err.status===503?'retry':'failed';w.error=err.message||'Chưa chấm được bài.';}
      try{updateWork(w);if(!disposed){leave();detail(w.id);}}catch{if(!disposed){q('#retry-status').textContent=noStore;retry.disabled=false;}}
    };
  }
  function reviewPage(){
    const all=topics();
    root.innerHTML=pageTitle('Sổ ôn tập','Luyện lại bằng chính những câu và nhận xét từ bài của bạn.')+
      '<section class="st-panel"><div class="st-between"><h2>Chủ đề của bạn</h2>'+labelTag(pendingTopics().length+' cần ôn')+'</div>'+
      (all.length?all.map((t,i)=>'<article class="st-review"><span class="st-meta">'+(reviewed(t)?'Đã ôn':'Cần ôn')+' · '+t.count+' lần ghi nhận</span><h3>'+e(t.title)+'</h3>'+(t.original?'<p><del>'+e(t.original)+'</del> '+e(t.corrected||'')+'</p>':'')+'<p>'+e(t.rule===t.title?'':t.rule)+'</p><div class="st-buttons">'+action('Làm bài luyện riêng','#viet/ngan/on/'+encodeURIComponent(t.id),'st-outline')+'<button class="st-inline" data-review="'+i+'">'+(reviewed(t)?'Ôn lại lần nữa':'Đánh dấu đã ôn')+'</button>'+(t.work?action('Xem bài gốc','#bai-lam/'+t.work,'st-textlink'):'')+'</div></article>').join(''):'<div class="st-empty">'+icon('layers',32)+'<p>Sổ ôn tập sẽ gom các lỗi khi bạn gửi bài đầu tiên.</p>'+action('Làm bài viết đầu tiên','#viet','st-btn')+'</div>')+'</section><div class="st-buttons">'+action('Ôn thẻ từ vựng','#on-tap','st-outline')+action('Sổ lỗi ghi tay','#so-loi','st-outline')+'</div>';
    root.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>{const t=all[Number(b.dataset.review)];try{write('review:'+t.id,reviewed(t)?0:Date.now());reviewPage();}catch{b.textContent=noStore;}});
  }
  function guide(){
    root.innerHTML=pageTitle('Hướng dẫn & kiểm thử','Chọn cách luyện phù hợp với thiết bị và tài khoản của bạn.')+
      '<section class="st-panel"><h2>Luyện ngay bằng dữ liệu mô phỏng</h2><ol><li>Mở Luyện viết, chọn đoạn ngắn hoặc bài dài rồi tự viết hoặc dùng mẫu có lỗi.</li><li>Đọc góp ý tức thì, chọn Mô phỏng trên thiết bị rồi gửi bài. Mở Sổ ôn tập để luyện lại từng nhận xét.</li><li>Để thử lỗi 503, mở mục Thử tình huống HTTP 503 trước khi gửi. Bài vẫn nằm trong Lịch sử học. Bấm Gửi chấm lại thủ công khi sẵn sàng.</li></ol></section>'+
      '<section class="st-panel"><h2>Chấm bằng API cá nhân</h2><div id="guide-key"></div></section>'+
      '<section class="st-panel"><h2>Microphone và WebM</h2><ol><li>Mở Luyện nói. Bấm Dùng WebM mẫu để thử với một tín hiệu ngắn hoặc chọn tệp của bạn.</li><li>Trên thiết bị có micro, mở Site qua HTTPS, bấm Ghi âm và cho phép truy cập micro. Nếu trình duyệt đã chặn, mở cài đặt quyền của trang để cấp lại.</li><li>Bấm Dừng ghi, nghe lại rồi lưu hoặc gửi. Tệp và nhận xét ở trên thiết bị này. Chỉ chế độ Gemini có thể nhận xét nội dung lời nói.</li></ol></section>'+
      '<section class="st-panel"><h2>Trạng thái kiểm thử</h2><dl class="st-evidence"><div><dt>Đã chạy với dữ liệu thử</dt><dd>Bộ kiểm tra nội dung 9 chặng Hà Nội, bộ sửa tiếng Ý, chấm bài, sổ học, WebM và các lỗi dịch vụ giả lập. Đã thử lưu, mở lại, thay và xóa khóa giả trên Chromium. Lỗi 429 chỉ gợi ý đổi khóa khi Google báo rõ đã hết hạn mức Free Tier theo ngày.</dd></div><div><dt>Kiểm tra luồng học</dt><dd id="qa-studio">Trên Chrome với bài mẫu: đã lưu và chấm bài 11.519 ký tự, tải lại rồi chấm lại thủ công sau HTTP 503, mở bài luyện từ lỗi mạo từ, lưu và phát lại WebM sau khi tải lại trang. Kiểm tra DOM đã mở đủ 58 bài gốc và 36 bước học Hà Nội.</dd></div><div><dt>Hồi quy giáo trình gốc đã đạt</dt><dd>Chromium đã chạy tour-reader ở 390 và 1280 px cùng bộ audit T1–T5, gồm 3.278 liên kết bài học cũ, sửa từng câu và tải lại khi ngoại tuyến.</dd></div><div><dt>Cần xác minh trên thiết bị thật</dt><dd>Chấm qua tài khoản Gemini cá nhân, chất lượng nhận xét thực tế, microphone vật lý và độ tương thích từng trình duyệt.</dd></div><div><dt>Nội dung học</dt><dd>Kiến thức lịch sử gắn nguồn theo bài. Mức A1–B1 là ước lượng khi biên soạn, chưa có thẩm định độc lập của giáo viên.</dd></div></dl></section>'+
      '<section class="st-panel"><h2>Dữ liệu từ phiên bản cũ</h2><p>Tiến độ và bài làm thuộc từng trình duyệt và từng địa chỉ web. Để mang dữ liệu khóa gốc sang Site này, xuất JSON trong mục Tiến độ của app cũ, rồi nhập ở đây. Bản JSON khóa gốc gồm bài viết theo câu, ghi chú và tiến độ của 58 bài. Các tệp âm thanh và điểm tour có nơi lưu riêng.</p>'+action('Mở công cụ nhập tiến độ','#tien-do','st-outline')+'</section>'+
      '<section class="st-panel"><h2>Ảnh bưu thiếp Firenze</h2><p>Ảnh của Mario Roberto Duran Ortiz, 2024. Bản hiển thị đã thu nhỏ và chuyển định dạng WebP.</p><a target="_blank" rel="noopener noreferrer" href="https://commons.wikimedia.org/wiki/File:2024_04_Florence_Duomo_from_Piazzale_Michelangelo_6869.jpg">Ảnh gốc trên Wikimedia Commons</a> · <a target="_blank" rel="noopener noreferrer" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></section>';
    ItalianAIGrader.settings(q('#guide-key'));
  }
  function show(hash){
    const [page,a,b,c]=(hash||'#studio').slice(1).split('/');
    switch(page){
      case 'giao-trinh':return catalog();
      case 'bai-doc':return lesson(a);
      case 'lich-su-tieng-y':return languageHistory();
      case 'viet':return practice(a==='dai'?'dai':'ngan',b,c);
      case 'noi':return practice('noi');
      case 'nhat-ky':return historyView();
      case 'bai-lam':return detail(a);
      case 'on-rieng':return reviewPage();
      case 'huong-dan':return guide();
      default:return dashboard();
    }
  }
  window.Studio={navigation,markNav,leave,show,matches:hash=>routeNames.has(routeKey(hash))};
})();
