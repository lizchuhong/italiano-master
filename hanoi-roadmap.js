/* Independent city-tour preparation. Never writes the main course state. */
(function () {
  'use strict';
  const KEY = 'italiano-hanoi-tour-20261230-v1';
  const stages = [
    { id: 'welcome', title: 'Chào khách và giới thiệu vai trò', refs: [1], goal: 'Chào đoàn, giới thiệu bản thân và vai trò hướng dẫn viên.', checks: ['Tự nói 5 cụm chào / giới thiệu không nhìn mẫu', 'Ghi âm 60–90 giây giới thiệu và nghe lại', 'Ghi 1–3 lỗi cần sửa và nói lại'], prompt: 'Bài luyện thêm: khách hỏi bạn có phải hướng dẫn viên của đoàn không. Chào khách và giới thiệu vai trò, không tự đoán tên đoàn.' },
    { id: 'logistics', title: 'Đón khách, điểm hẹn và di chuyển', refs: [5,13], goal: 'Xác nhận thông tin và giải thích chặng tiếp theo rõ ràng.', checks: ['Nói rõ điểm hẹn, giờ hẹn và nhờ khách nhắc lại', 'Luyện 3 lượt hỏi–đáp về người đến muộn / hành lý / điểm đón', 'Ghi âm 2 phút giới thiệu lịch trình, ghi thông tin cần xác nhận'], prompt: 'Bài luyện thêm: khách đứng nhầm cửa. Hỏi vị trí và mô tả cách gặp nhau; dùng giờ và địa điểm giả định được ghi rõ, không coi là lịch vận hành thật.' },
    { id: 'literature', title: 'Văn Miếu — giáo dục và văn hóa', refs: [24,9], goal: 'Thuyết minh theo điểm dừng, giải thích ý nghĩa thay vì chỉ đọc niên đại.', checks: ['Soạn 3 điểm dừng: quan sát → giải thích → câu hỏi cho khách', 'Nói 3–5 phút từ dàn ý, đánh dấu dữ kiện cần đối chiếu nguồn', 'Trả lời 3 câu hỏi rồi ghi lỗi / điều chưa biết'], prompt: 'Bài luyện thêm: khách hỏi công trình này có ý nghĩa gì với việc học. Dùng phần đã học, phân biệt dữ kiện đã kiểm tra và điều chưa chắc.' },
    { id: 'hochiminh', title: 'Lăng Bác — nhà sàn — Một Cột', refs: [9,4,16], goal: 'Luyện mô tả công trình, quy tắc tham quan và chuyển giữa ba điểm.', checks: ['Có dàn ý riêng cho cả ba điểm, kèm nguồn cho dữ kiện lịch sử', 'Nói 3–5 phút và 3 câu hướng dẫn lịch sự', 'Luyện giải thích phương án khi một điểm không mở; ghi lịch cần xác nhận'], prompt: 'Bài luyện thêm theo tour của bạn; tài liệu bên dưới hỗ trợ ngôn ngữ, không phải bài lịch sử riêng cho cụm Lăng Bác. Chưa có dữ kiện kiểm chứng thì đánh dấu cần bổ sung, không tự suy diễn.' },
    { id: 'tranquoc', title: 'Trấn Quốc', refs: [9,4,23], goal: 'Giới thiệu không gian, ý nghĩa văn hóa và ứng xử khi tham quan.', checks: ['Chuẩn bị 3 điểm quan sát và dữ kiện có nguồn', 'Nói 3 phút, phân biệt lịch sử và diễn giải cá nhân', 'Luyện 3 lượt hỏi–đáp về tham quan và ứng xử, ghi câu chưa trả lời được'], prompt: 'Bài luyện thêm theo tour: giới thiệu một điểm quan sát cho khách. Các bài liên quan chỉ hỗ trợ ngôn ngữ; không dùng nhận định “cổ nhất / linh thiêng nhất” nếu chưa có nguồn phù hợp.' },
    { id: 'oldquarter', title: 'Phố cổ và đời sống địa phương', refs: [25,5], goal: 'Dẫn đi bộ, kể về nghề và kết nối với điều khách đang thấy.', checks: ['Soạn 3 điểm dừng và lời nối giữa các điểm', 'Nói 3–5 phút, hỏi khách 2 câu mở', 'Luyện tình huống lạc đoàn và nhắc điểm hẹn'], prompt: 'Bài luyện thêm: khách hỏi phố ngày nay còn làm nghề cũ không. Chỉ mô tả điều đã kiểm tra hoặc quan sát; không khẳng định mọi phố đều giữ nghề cũ.' },
    { id: 'lake', title: 'Hoàn Kiếm và Ngọc Sơn', refs: [22,9,23], goal: 'Kể chuyện có cấu trúc, phân biệt truyền thuyết và lịch sử.', checks: ['Chuẩn bị dàn ý hồ và đền riêng, ghi nguồn cho dữ kiện', 'Kể 3–5 phút, gọi rõ truyền thuyết là truyền thuyết', 'Luyện 3 câu hỏi bất ngờ, ghi câu cần tìm hiểu thêm'], prompt: 'Bài luyện thêm: khách hỏi câu chuyện trả kiếm có phải sự kiện lịch sử không. Phân biệt rõ truyền thuyết với bằng chứng lịch sử; bài I22 hỗ trợ phần hồ, không mặc định bao quát hết Ngọc Sơn.' },
    { id: 'closing', title: 'Phố đường tàu có điều kiện — kết thúc tour', refs: [4,13,14], goal: 'Thông báo điều kiện tham quan, chi phí đồ uống và phương án thay thế.', checks: ['Nói rõ đồ uống khách tự trả theo chương trình', 'Luyện giải thích không vào khi không được phép / không đủ điều kiện', 'Ghi âm 90 giây chốt điểm hẹn, về khách sạn và chào đoàn'], prompt: 'Bài luyện thêm: khách muốn vào phố đường tàu nhưng không thể tham quan. Đề xuất phương án phù hợp sau khi xác nhận với điều hành; không hứa chắc giờ tàu hoặc quyền vào.' },
    { id: 'rehearsal', title: 'Chạy thử toàn tuyến và hỏi–đáp', refs: [16,23], goal: 'Tự điều phối và thuyết minh bằng tiếng Ý theo tuyến đã nhận.', checks: ['Diễn tập 30–45 phút đủ các chặng, chuyển điểm và giờ hẹn', 'Trả lời 10 câu hỏi không chuẩn bị; ghi câu chưa hiểu / chưa trả lời được', 'Luyện 3 tình huống: lạc khách, đóng cửa, khách mệt', 'Nhờ người nghe tiếng Ý phản hồi; lưu nhận xét và kế hoạch sửa'], prompt: 'Bài luyện thêm: mô phỏng khách ngắt lời giữa phần thuyết minh. Bản chạy thử rút gọn không thay thế một ngày tour đầy đủ và không tự chứng nhận sẵn sàng dẫn tour.' }
  ];
  const el = (tag, text, cls) => { const e = document.createElement(tag); if(text) e.textContent=text; if(cls)e.className=cls; return e; };
  function read() {
    try { const x=JSON.parse(localStorage.getItem(KEY)||'{}'); return x && typeof x==='object' && !Array.isArray(x) ? x : {}; } catch { return {}; }
  }
  function show() {
    const root=document.getElementById('root'), data=read();
    const back=el('a','← Lộ trình đang học','btn secondary'); back.href='#lo-trinh'; root.append(back);
    root.append(el('h1','Cấp tốc · City tour Hà Nội 30/12/2026'));
    root.append(el('p','Lộ trình riêng theo chương trình bạn gửi. Checklist và ghi chú lưu riêng trên thiết bị này; không đổi tiến độ, bài hiện tại hay chuỗi học của khóa cũ. Không tự chuyển chặng theo ngày.'));
    const status=el('p','', 'muted'); status.setAttribute('role','status'); root.append(status);
    const count=el('p'); root.append(count);
    const schedule=el('details'); schedule.append(el('summary','Giờ học và cách dùng lộ trình'));
    schedule.append(el('p','Sáng 06:35–06:55: 5 phút ôn phần thực sự đã học (chưa học thì đọc mẫu), 10 phút nghe–nhắc lại, 5 phút nói và ghi lỗi. Dừng để chuẩn bị, rời nhà chậm nhất 08:00.'));
    schedule.append(el('p','Tối 20:00–20:40: ôn 5–10 phút, học một phần và làm bài tập. Nghỉ 20:40–20:50; 20:50–21:15 luyện hội thoại / ghi âm rồi tự sửa. Nghỉ 21:15–21:25. Thứ Hai/Tư/Sáu/Bảy: Code 21:25–21:55 nếu còn sức. Chủ nhật ưu tiên ôn và chạy thử tuyến.'));
    schedule.append(el('p','Mệt: 20 phút gồm 5 phút ôn hoặc đọc mẫu lần đầu, 10 phút luyện một tình huống, 5 phút tự kiểm. Một chặng có thể học nhiều ngày; không thức khuya hay học bù dồn. Bắt đầu ở chặng chưa đạt, ưu tiên luyện nói thực tế.'));
    root.append(schedule);
    const updateCount=()=>{ count.textContent=stages.filter(s=>s.checks.every((_,i)=>data[s.id]?.checks?.[i]===true)).length+' / '+stages.length+' chặng đã tự xác nhận đủ đầu ra. Đây không phải kết quả đánh giá trình độ hay hoàn thành bài khóa cũ.'; };
    const persist=()=>{ try{localStorage.setItem(KEY,JSON.stringify(data)); status.textContent='Đã lưu tiến độ riêng trên thiết bị.'; return true;}catch{status.textContent='Không lưu được trên thiết bị. Hãy sao chép ghi chú trước khi rời trang.'; return false;} };
    for (const [index,s] of stages.entries()) {
      let entry=data[s.id];
      if (!entry || typeof entry!=='object' || Array.isArray(entry)) entry=data[s.id]={};
      if (!Array.isArray(entry.checks)) entry.checks=[];
      const card=el('details',null,'card');
      card.open=index===stages.findIndex(st=>!st.checks.every((_,i)=>data[st.id]?.checks?.[i]===true));
      card.append(el('summary',(index+1)+'. '+s.title));
      card.append(el('p','Mục tiêu: '+s.goal), el('p',s.prompt));
      const reference=el('details'); reference.append(el('summary','Tài liệu liên quan — đọc tại đây, không ghi tiến độ khóa cũ'));
      for (const n of s.refs) {
        const lesson=window.CURRICULUM.lessons.find(l=>l.number===n); if(!lesson)continue;
        const group=el('details'); group.append(el('summary','I'+n+' · '+lesson.title));
        for (const part of lesson.sections) {
          const block=el('details'); block.append(el('summary',part.title));
          const content=el('div'); content.innerHTML=renderBlocks(part.blocks); block.append(content); group.append(block);
        }
        reference.append(group);
      }
      card.append(reference, el('p','Tự kiểm: che mẫu → nói → nghe lại → đối chiếu tài liệu → sửa. Chỉ tích khi đã làm thật.'));
      s.checks.forEach((text,i)=>{
        const label=el('label'); label.style.cssText='display:flex;gap:10px;align-items:flex-start;font-weight:400';
        const checkbox=el('input'); checkbox.type='checkbox'; checkbox.style.cssText='width:20px;min-width:20px;margin-top:5px'; checkbox.checked=entry.checks[i]===true;
        checkbox.addEventListener('change',()=>{const old=entry.checks[i];entry.checks[i]=checkbox.checked;if(!persist()){entry.checks[i]=old;checkbox.checked=old===true;}updateCount();});
        label.append(checkbox,el('span',text));card.append(label);
      });
      const label=el('label','Ghi đầu ra, 1–3 lỗi cần sửa và phần học tiếp');
      const note=el('textarea'); note.id='hanoi-note-'+s.id; label.htmlFor=note.id; note.value=typeof entry.note==='string'?entry.note:'';
      note.placeholder='Đã luyện phần nào? Lỗi gì? Nguồn cần kiểm tra? Buổi sau tiếp tục ở đâu?';
      note.addEventListener('input',()=>{entry.note=note.value;persist();});
      card.append(label,note);root.append(card);
    }
    updateCount();
    root.append(el('p','Tài liệu được đọc lại từ khóa hiện có; mục này không khẳng định đã kiểm định lại toàn bộ nguồn lịch sử. Các bài luyện thêm được ghi rõ. Giờ mở cửa, quyền tiếp cận và điều kiện tham quan cần xác nhận gần ngày đi với điểm đến / điều hành.'));
    const exportButton=el('button','Xuất tiến độ lộ trình tour (.json)','secondary');
    exportButton.addEventListener('click',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify({roadmap:KEY,data},null,2)],{type:'application/json'}));const a=el('a');a.href=url;a.download='hanoi-tour-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
    root.append(exportButton);
  }
  window.HanoiRoadmap={show};
})();
