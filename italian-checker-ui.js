/* The review belongs to the existing answer entry, including when two exercises are open. */
(() => {
  'use strict';
  const el=(tag,text)=>{const node=document.createElement(tag);if(text!=null)node.textContent=text;return node;};
  const labels={correct:'Đúng theo đáp án được chấp nhận',almost:'Gần đúng · cần chỉnh nhẹ',
    'needs-work':'Có điểm cần xem lại',unchecked:'Chưa đủ cơ sở để chấm'};
  const severity={error:'Lỗi',warn:'Cần xem lại',tip:'Gợi ý'};
  function action(label,run) {
    const b=el('button',label);b.type='button';b.className='secondary';b.addEventListener('click',run);return b;
  }
  function context(entry,step,lesson){
    const ref=step?.reference;
    const models=[...(ref?.accepted || [])];
    if(models.length && /_{2,}/.test(entry.text)){
      const prompt=entry.text.replace(/\s*\([^)]*\)\s*[.!?]?\s*$/u,'').trim();
      models.push(...models.map(value=>prompt.replace(/_{2,}(?:\s+_{2,})*/u,value).replace(/(['’])\s+/gu,'$1')));
    }
    if(!models.length) for(const block of ref?.blocks || []){
      const line=(block.text || '').trim();
      if(!line)continue;
      const quoted=[...line.matchAll(/«([^»]+)»/gu)].map(m=>m[1]);
      const candidate=line.replace(/^(?:câu dịch tham khảo|câu mẫu|model|ví dụ tham khảo):\s*/iu,'').trim();
      if(quoted.length) models.push(...quoted.filter(s=>!/[ăâđêôơưạ-ỹ]/iu.test(s)));
      else if(block.lang==='it'||(!/[ăâđêôơưạ-ỹ]/iu.test(candidate) && !/[_→]|^[0-9]+\)/u.test(candidate)))models.push(candidate);
    }
    const explicit=entry.text.match(/(?:từ khóa bắt buộc|cụm bắt buộc|bắt buộc dùng)\s*:\s*([^.!?\n]+)/iu);
    const vocab=entry.vocab || step?.vocab || (explicit?explicit[1].split(/[,;/]/u).map(s=>s.trim()):[]);
    return {model:[...new Set(models)],vocab,lesson,mode:/đoạn|paragraph|đoạn văn|kịch bản|bài viết|scrivi un testo/iu.test(entry.text)?'paragraph':'sentence'};
  }
  function attach(box,field,check,key,base,saveReview){
    const region=el('section');region.className='italian-review';region.setAttribute('aria-live','polite');
    region.setAttribute('aria-label','Nhận xét tiếng Ý');region.hidden=true;box.append(region);
    let job, generation=0, bySentence=true;
    const cancel=()=>{generation++;job?.abort();job=null;};
    const ctxFor=text=>({...base,mode:base.mode==='paragraph'||ItalianChecker.sentences(text).length>1?'paragraph':'sentence'});
    function draw(result,text,ctx) {
      region.replaceChildren();region.hidden=false;
      region.append(el('h3',labels[result.verdict]));
      if(Number.isFinite(result.score))region.append(el('p','Điểm theo các luật đã kiểm tra: '+result.score+'/100.'));
      const comparison=ItalianChecker.compareModel(text,ctx),nearest=comparison?.model;
      function modelDetails(withScore){
        const model=el('details');
        model.append(el('summary','Mở nội dung mẫu / đáp án — chỉ xem sau khi tự làm'),el('blockquote',nearest));
        if(withScore) model.append(el('p','Mức giống mẫu theo từ và thứ tự từ: '+Math.round(100*comparison.similarity)+'%.'));
        return model;
      }
      if(result.verdict==='unchecked'){
        region.append(el('p',nearest?'Bạn có thể đối chiếu cách diễn đạt với mẫu bên dưới.':'Bài này chưa có câu mẫu đủ gần để đối chiếu.'));
        if(nearest)region.append(modelDetails(false));
        return;
      }
      const issues=result.issues;
      const ranges=ItalianChecker.sentences(text);
      if(ranges.length>1) {
        const toggle=action(bySentence?'Xem toàn đoạn':'Xem theo từng câu',()=>{bySentence=!bySentence;draw(result,text,ctx);});
        region.append(toggle);
      }
      const sentenceFor=i=>{
        const n=ranges.findIndex(s=>i.start<s.end || (i.start===s.end && i.start===i.end));
        return n===-1?ranges.length-1:n;
      };
      const views=bySentence?ranges:[{start:0,end:text.length}];
      const perSentence=ranges.map(()=>[]);
      if(bySentence) for(const issue of issues) perSentence[sentenceFor(issue)]?.push(issue);
      const modelSentences=bySentence && ranges.length>1 ? ctx.model.flatMap(m=>ItalianChecker.sentences(m).map(r=>m.slice(r.start,r.end))) : [];
      views.forEach((range,n)=>{
        const group=el('div');group.className='review-sentence';
        const relevant=bySentence?perSentence[n]:issues;
        if(bySentence && ranges.length>1){
          const part=ItalianChecker.review(text.slice(range.start,range.end),{mode:'paragraph',model:modelSentences});
          group.append(el('strong','Câu '+(n+1)+' · '+labels[part.verdict]+(part.score===null?'':' · '+part.score+'/100')));
        }
        const original=el('p');original.className='review-original';original.lang='it';
        let pos=range.start;
        for(const i of relevant){
          if(i.type==='long-sentence'||i.end<=i.start || i.start<pos || i.end>range.end)continue;
          original.append(text.slice(pos,i.start),el('mark',text.slice(i.start,i.end)));pos=i.end;
        }
        original.append(text.slice(pos,range.end));group.append(original);
        const list=el('ul');
        for(const i of relevant){
          const li=el('li');
          const change=i.found?' «'+i.found+'»':'';
          const fix=typeof i.fix==='string'&&i.fix?' → «'+i.fix+'»':'';
          const inspect=action(severity[i.severity]+change+fix,()=>{
            group.scrollIntoView({block:'center'});field.focus({preventScroll:true});field.setSelectionRange(i.start,i.end);
          });
          li.append(inspect,el('span',i.explainVi));
          if(i.severity==='error' && i.found && i.fix){
            const log=action('Thêm vào sổ lỗi',()=>{
              const record={wrong:i.found,right:i.fix,rule:i.explainVi,date:localISO()};
              if(!state.errors.some(e=>e.date===record.date && e.wrong===record.wrong && e.right===record.right && e.rule===record.rule)){
                state.errors.unshift(record);
                try{save();}catch{state.errors.shift();log.textContent='Chưa lưu được · thử lại';return;}
              }
              log.textContent='Đã thêm vào sổ lỗi';log.disabled=true;
            });
            li.append(log);
          }
          list.append(li);
        }
        if(relevant.length)group.append(list);region.append(group);
      });
      if(nearest)region.append(modelDetails(true));
      if(result.suggestion && result.suggestion!==text){
        const proposal=el('div');proposal.className='review-proposal';
        const suggestion=el('p',result.suggestion);suggestion.lang='it';
        proposal.append(el('strong','Câu gợi ý đã sửa'),suggestion,action('Áp dụng gợi ý',()=>{
          field.value=result.suggestion;field.dispatchEvent(new Event('input',{bubbles:true}));
          run();field.focus();
        }),action('Giữ nguyên',()=>{
          cancel();proposal.replaceChildren(el('p','Đã giữ nguyên bài viết của bạn.'));field.focus();
        }));region.append(proposal);
      }
    }
    function publish(result,text,ctx) {
      draw(result,text,ctx);
      const saved=saveReview(result);
      if(!saved)region.append(el('p','Thiết bị chưa lưu được nhận xét này.'));
      box.dispatchEvent(new CustomEvent('italian-reviewed',{bubbles:true}));
    }
    function run(){
      cancel();
      const text=field.value;
      if(!text.trim()){region.hidden=false;region.textContent='Hãy nhập câu trả lời trước.';field.focus();return;}
      const ctx=ctxFor(text), local=ItalianChecker.review(text,ctx);
      publish(local,text,ctx);
      if(!ItalianChecker.remote.enabled || !ItalianChecker.remote.endpoint)return;
      const version=generation;job=new AbortController();
      ItalianChecker.supplement(text,ctx,local,job.signal).then(result=>{
        if(version===generation && box.isConnected && field.value===text && state.answers?.[key]?.text===text && result!==local)publish(result,text,ctx);
      });
    }
    check.addEventListener('click',run);
    field.addEventListener('input',()=>{cancel();region.replaceChildren();region.hidden=true;});
    const saved=state.answers?.[key]?.review;
    if(saved && Object.hasOwn(labels,saved.verdict) && typeof saved.suggestion==='string' && Array.isArray(saved.issues) &&
      saved.issues.every(i=>i && Object.hasOwn(severity,i.severity) && Number.isInteger(i.start) && Number.isInteger(i.end) &&
        i.start>=0 && i.end>=i.start && i.end<=field.value.length && i.found===field.value.slice(i.start,i.end)))draw(saved,field.value,ctxFor(field.value));
  }
  window.ItalianCheckerUI={attach,context};
})();
