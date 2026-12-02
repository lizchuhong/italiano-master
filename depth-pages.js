// A page groups existing addresses. Its members keep their original answer and bookmark keys.
window.DepthPages = (() => {
  const length = b => (b.text || b.rows?.flat().join(' ') || '').length + (b.translation?.length || 0);
  const size = part => part.blocks?.reduce((n,b)=>n+length(b),part.title.length) || 0;
  const captions = {
    1:'Tìm trong đoạn hội thoại dưới đây một cấu trúc liên quan. Nói lại câu theo vai của bạn, rồi đối chiếu chủ ngữ, động từ và từ đi kèm với phần giải thích.',
    16:'Đọc lượt lời của khách trước, rồi tự trả lời. So sánh cách mình chuyển ý với lời của hướng dẫn viên và chọn một cụm để đưa vào kịch bản.',
    3:'Nghe câu đầu, xác định âm tiết được nhấn. Nghe lại rồi nhắc nguyên cụm, giữ nhịp trước khi tăng tốc. Đọc câu thứ hai như lời đáp trực tiếp cho khách.',
    4:'Lượt đầu, nghe từng câu và xác định khách đang hỏi gì. Ở lượt hai, ghi lại hai cụm nghe được. Mở nghĩa để kiểm tra rồi nhắc lại theo vai.',
    5:'Đóng vai hướng dẫn viên. Đọc câu của khách trước, che lời đáp rồi tự trả lời thành tiếng. Đối chiếu cách xưng hô và thông tin trong bản mẫu.',
    6:'Đọc đoạn trao đổi theo vai. Tìm thông tin khách cần, gạch dưới động từ chính rồi viết lại lời đáp với cùng ý. Đối chiếu đại từ và thì của động từ.',
    7:'Tập hai lượt: lần đầu theo mẫu, lần sau đổi một chi tiết mà vẫn đáp ứng yêu cầu của khách. Kết thúc bằng một câu xác nhận.',
    11:'Chuẩn bị bản ghi cho tình huống trong bài. Lấy hai lượt lời dưới đây làm điểm xuất phát, thay chi tiết theo đề rồi nghe lại và tự sửa một câu.',
    15:'Đọc đoạn mẫu dưới đây. Xác định người nói, thông tin được hỏi và cách người kia trả lời. Giữ lại một cụm để dùng trong phần thực hành.'
  };
  function enrich(item, part) {
    if (part.kind!=='blocks' || !captions[part.section] || size(part)>=500) return part;
    const dialogue=item.sections.find(s=>/^11\.\s/.test(s.title))?.blocks.find(b=>b.type==='table');
    if (!dialogue) return part;
    const examples=dialogue.rows.slice(1,4).map(([,text,translation])=>({type:'text',lang:'it',text,translation}));
    const blocks=[...part.blocks,{type:'text',text:captions[part.section]},...examples];
    return {...part,blocks};
  }
  function group(item, steps) {
    const screens=[];
    for(const part of steps) {
      const page=screens.at(-1), last=page?.at(-1);
      let together=false;
      if(last?.kind===part.kind && last.section===part.section && last.stage===part.stage) {
        if(part.kind==='blocks') together=page.reduce((n,s)=>n+size(s),0)+size(part)<=1500;
        if(part.kind==='vocab'||part.kind==='quiz') together=page.length<6;
        if(part.kind==='question' && /^9\.\s/.test(item.sections[part.section].title))
          together=last.title===part.title && page.length<6;
      }
      if(together) page.push(part); else screens.push([part]);
    }
    // Enrich a short teaching page once, never each link or each subheading.
    for(const page of screens) if(page[0].kind==='blocks' && page.reduce((n,s)=>n+size(s),0)<500) {
      const tail=page.at(-1);
      const enriched=enrich(item,tail);
      if(enriched!==tail) tail.blocks=enriched.blocks;
    }
    return screens;
  }
  return {group,size};
})();
