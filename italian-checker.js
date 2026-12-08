/* Offsets always refer to the original textarea value (UTF-16). */
(() => {
  'use strict';
  const lower = s => s.normalize('NFC').toLocaleLowerCase('it').replace(/[’‘]/g,"'");
  const words = s => [...s.matchAll(/[\p{L}\p{M}\p{N}]+/gu)].map(m => ({
    raw:m[0], value:lower(m[0]), start:m.index, end:m.index+m[0].length
  }));
  const normalized = s => lower(s).trim().replace(/\s+/gu,' ').replace(/\s*'\s*/g,"'").replace(/[.!?…]+$/u,'').trim();
  const asList = value => Array.isArray(value) ? value.filter(s=>typeof s==='string' && s.trim()) : [];
  const cased = (original,fix) => /^\p{Lu}/u.test(original) ? fix[0].toLocaleUpperCase('it')+fix.slice(1) : fix;
  const set = s => new Set(s.split(' '));
  const minor = set('spacing capital end-mark accent apostrophe');
  const accent = {perche:'perché',citta:'città',piu:'più',puo:'può',gia:'già',cosi:'così',pero:'però'};
  const predicates = set('aperto aperta chiuso chiusa bello bella grande piccolo piccola importante interessante pronto pronta lontano lontana vicino vicina affollato affollata');
  const days = set('lunedì martedì mercoledì giovedì venerdì sabato domenica');
  const proper = new Map(Object.entries({roma:'f',milano:'f',maria:'f',anna:'f',marco:'m',luca:'m'}));
  const verbForms = {
    essere:'sono sei è siamo siete sono', avere:'ho hai ha abbiamo avete hanno',
    andare:'vado vai va andiamo andate vanno',fare:'faccio fai fa facciamo fate fanno',
    venire:'vengo vieni viene veniamo venite vengono',potere:'posso puoi può possiamo potete possono',
    volere:'voglio vuoi vuole vogliamo volete vogliono',dovere:'devo devi deve dobbiamo dovete devono'
  };
  const pronouns = ['io','tu','lui','noi','voi','loro'];
  const personOf = w => w==='lei' ? 2 : pronouns.indexOf(w);
  const verbs=new Map();
  for(const [lemma,line] of Object.entries(verbForms)) {
    const forms=line.split(' ');
    for(const form of forms) verbs.set(form,{lemma,forms});
  }
  const movement = /^(arrivat|partit|andat|venut|tornat|entrat|uscit|rimast)([oaie])$/u;
  const toBe = {ho:'sono',hai:'sei',ha:'è',abbiamo:'siamo',avete:'siete',hanno:'sono'};
  const prepRows={
    a:'al allo alla all ai agli alle',di:'del dello della dell dei degli delle',
    da:'dal dallo dalla dall dai dagli dalle',in:'nel nello nella nell nei negli nelle',
    su:'sul sullo sulla sull sui sugli sulle'
  };
  const articles=['il','lo','la','l','i','gli','le'];
  const joined=new Map();
  for(const [prep,line] of Object.entries(prepRows)) line.split(' ').forEach((f,i)=>joined.set(f,[prep,articles[i]]));
  let metadata, nounIndex;
  function nouns() {
    const source=window.ItalianDepth?.vocabulary;
    if(nounIndex && metadata===source) return nounIndex;
    metadata=source; nounIndex=new Map();
    function add(word,gender,number){
      if(!word || !['m','f','mf'].includes(gender)) return;
      const found=nounIndex.get(word)||[];
      if(!found.some(x=>x.gender===gender && x.number===number)) found.push({gender,number});
      nounIndex.set(word,found);
    }
    // Productive guesses are intentionally avoided for unfamiliar plurals and loanwords.
    for(const [key,meta] of Object.entries(source || {})) {
      if(meta.pos!=='noun') continue;
      for(const term of [key.slice(key.indexOf(':')+1),meta.plural || '']) {
        const match=/^(?:(il|lo|la|i|gli|le|un|uno|una)\s+|(l|un)')([\p{L}]+)/u.exec(lower(term));
        if(match) add(match[3],meta.gender,['i','gli','le'].includes(match[1])?'pl':'sg');
        else if(/^[\p{L}]+$/u.test(term) && term!==meta.plural) add(lower(term),meta.gender,'sg');
      }
    }
    for(const [g,singular,plural] of [
      ['m','museo','musei'],['m','zaino','zaini'],['m','studente','studenti'],['m','amico','amici'],
      ['f','amica','amiche'],['f','piazza','piazze'],['f','stazione','stazioni'],['f','isola','isole'],
      ['m','albergo','alberghi'],['m','hotel','hotel'],['f','città','città'],['f','domanda','domande'],
      ['m','libro','libri'],['m','treno','treni'],['m','ristorante','ristoranti'],['m','biglietto','biglietti'],
      ['f','scuola','scuole'],['f','casa','case'],['m','uomo','uomini'],['f','donna','donne'],['m','aeroporto','aeroporti']
    ]) {add(singular,g,'sg');add(plural,g,'pl');}
    return nounIndex;
  }
  function articleFor(word,gender,plural,indefinite){
    const vowel=/^[aeiouàèéìòù]/.test(word)||word==='hotel';
    const special=/^(?:[zxy]|s[^aeiou]|gn|ps|pn)/.test(word);
    if(indefinite) return gender==='f'?(vowel?"un'":'una'):special?'uno':'un';
    if(plural) return gender==='f'?'le':vowel||special?'gli':'i';
    return vowel?"l'":gender==='f'?'la':special?'lo':'il';
  }
  function sentences(text) {
    const ranges=[];
    let from=0;
    function cut(end) {
      const slice=text.slice(from,end), first=slice.search(/\S/u);
      if(first>=0) ranges.push({start:from+first,end:from+slice.trimEnd().length});
      from=end;
    }
    for(const m of text.matchAll(/[.!?…]+[»”"')]*(?=\s|$)|\n+/gu)) {
      const prefix=text.slice(Math.max(from,m.index-20),m.index);
      // Initials and common Italian abbreviations belong to the following words.
      if(m[0]==='.' && (/\b[A-Z]$/u.test(prefix)||/\b(?:sig|sigg|dott|prof|ing|avv|es|ecc|pag|tel|n)$/iu.test(prefix)))continue;
      cut(m.index+m[0].length);
    }
    cut(text.length);
    return ranges;
  }
  function modelMatch(tokens,models){
    const count=list=>{const m=new Map();for(const w of list)m.set(w,(m.get(w)||0)+1);return m;};
    const missing=(list,other)=>{const left=count(other);return list.filter(w=>{
      const n=left.get(w)||0;if(!n)return true;left.set(w,n-1);return false;
    });};
    const keys=tokens.map(t=>t.value);
    let best;
    for(const model of models){
      const reference=words(model).map(t=>t.value);
      if(!reference.length)continue;
      const absent=missing(reference,keys),extra=missing(keys,reference);
      const size=keys.length+reference.length;
      const overlap=1-(absent.length+extra.length)/size;
      const pairs=list=>list.slice(1).map((w,i)=>list[i]+' '+w);
      const similarity=size<=2?overlap:.8*overlap+.2*(1-(missing(pairs(keys),pairs(reference)).length+
        missing(pairs(reference),pairs(keys)).length)/Math.max(1,size-2));
      if(!best || similarity>best.similarity) best={model,similarity,absent,extra};
    }
    return best;
  }
  function corrected(text,issues) {
    const edits=[...issues].filter(i=>i.fix!==null && typeof i.fix==='string' && i.fix!==i.found)
      .sort((a,b)=>a.start-b.start||Number(a.end>a.start)-Number(b.end>b.start)||b.end-a.end);
    let from=0,out='';
    for(const i of edits) {
      if(i.start<from) continue;
      out+=text.slice(from,i.start)+i.fix;from=i.end;
    }
    return out+text.slice(from);
  }
  function review(userText,ctx={}) {
    const text=typeof userText==='string'?userText:'';
    const models=asList(ctx.model), tokens=words(text), issues=[];
    if(!tokens.length) return {verdict:'unchecked',score:null,issues,suggestion:models[0] || ''};
    const norm=normalized(text), exact=models.find(m=>normalized(m)===norm);
    const lex=nouns();
    const spaced=(a,b)=>a&&b&&/^[^\S\r\n]+$/u.test(text.slice(a.end,b.start));
    function issue(type,severity,start,end,fix,explainVi){
      issues.push({type,severity,start,end,found:text.slice(start,end),fix,explainVi});
    }
    const ranges=sentences(text);
    const italian=tokens.some(t=>verbs.has(t.value)||lex.has(t.value)||proper.has(t.value)||
      Object.hasOwn(accent,t.value)||['il','gli','una','uno','un','io','tu','lui','lei','noi','voi','loro','buongiorno','grazie','oggi','perché','ciao','vorrei'].includes(t.value));
    const hasItalian=italian || !!exact;
    const best=modelMatch(tokens,models);
    if(hasItalian) {
      for(const m of text.matchAll(/^[ \t]+|[ \t]+$|[ \t]{2,}/gmu)) {
        const edge=!m.index||m.index+m[0].length===text.length||text[m.index-1]==='\n'||text[m.index+m[0].length]==='\n';
        issue('spacing','tip',m.index,m.index+m[0].length,edge?'':' ','Bỏ khoảng trắng thừa.');
      }
      for(const {start,end} of ranges){
        const sentence=text.slice(start,end);
        const first=/^[«“"(\s]*([\p{Ll}])/u.exec(sentence);
        if(first) {
          const at=start+first[0].length-first[1].length;
          issue('capital','tip',at,at+first[1].length,first[1].toLocaleUpperCase('it'),'Viết hoa chữ đầu câu.');
        }
        if(!/[.!?…:;][»”"’)]*$/u.test(sentence) && !/[:;,-]$/u.test(sentence))
          issue('end-mark','tip',end,end,'.','Có thể thêm dấu chấm để kết thúc câu.');
        if(ctx.mode==='paragraph' && words(sentence).length>35)
          issue('long-sentence','tip',start,end,null,'Câu có hơn 35 từ. Bạn có thể tách ý để khách dễ theo dõi.');
      }
    }
    for(let i=0;!exact && i<tokens.length;i++){
      const t=tokens[i], p=tokens[i-1], q=tokens[i+1], previous=spaced(p,t)?p?.value:'', next=spaced(t,q)?q?.value:'';
      const w=t.value;
      function replace(type,severity,fix,note){issue(type,severity,t.start,t.end,cased(t.raw,fix),note);}
      if(Object.hasOwn(accent,w) && !(w==='pero' && (['il','un','del','dal','al','quel','questo'].includes(previous)||t.raw==='Pero' && !hasItalian)))
        replace('accent',w==='pero'?'warn':'error',accent[w],w==='pero'?'Nếu có nghĩa “nhưng”, từ này có thể cần dấu: però.':'Từ «'+accent[w]+'» mang dấu trên nguyên âm.');
      if(w==='po' && previous==='un' && !/^['’]/.test(text.slice(t.end)) && t.raw==='po')
        replace('apostrophe','error',"po'","Trong un po’, po’ là dạng rút gọn của poco và cần dấu nháy.");
      const beforeSubject=tokens[i-2];
      const nounSubject=lex.get(previous)?.some(f=>f.number==='sg') && beforeSubject &&
        /^(il|la|lo|l|un|una|uno)$/u.test(beforeSubject.value);
      if(w==='e' && ((predicates.has(next) && (proper.has(previous)||nounSubject)) ||
        ((previous==='perche'||previous==='perché') && (days.has(next)||predicates.has(next))) || (previous==='oggi'&&days.has(next))))
        replace('accent','error','è','Ở đây è nối chủ ngữ với đặc điểm hoặc cho biết hôm nay là ngày nào. E dùng để nối hai thành phần.');
      if(ctx.mode==='paragraph' && previous===w && !['piano','via','mano','forte','bene','molto','così','cosi','no','sì','mai'].includes(w))
        issue('repetition','warn',t.start,t.end,null,'Từ này xuất hiện hai lần liền nhau. Bạn có thể bỏ một lần nếu lặp ngoài ý muốn.');

      // Only adjacent, known nouns. Preserve contractions and indefinite/definite choice.
      const fusion=joined.get(w);
      const isArticle=articles.includes(w)||['un','uno','una'].includes(w);
      if(q && (fusion || isArticle)) {
        const gap=text.slice(t.end,q.start), elided=/^['’]\s*$/u.test(gap);
        const forms=lex.get(q.value);
        if(forms && (/^[ \t]+$/u.test(gap)||elided) && !forms.some(f=>f.gender==='mf')) {
          const article=fusion?fusion[1]:w, definite=articles.includes(article);
          const pluralArticle=['i','gli','le'].includes(article);
          const matching=forms.filter(f=>(f.number==='pl')===pluralArticle);
          const candidates=matching.length?matching:forms;
          const choices=new Set(candidates.map(f=>articleFor(q.value,f.gender,f.number==='pl',!definite)));
          const wanted=[...choices][0];
          const prep=fusion?.[0] || (Object.hasOwn(prepRows,previous)?previous:'');
          if(!definite && forms.every(f=>f.number==='pl')) issue('article','warn',t.start,q.end,null,
            'Mạo từ bất định số ít đứng trước danh từ số nhiều. Có thể đổi danh từ sang số ít hoặc diễn đạt lại số lượng.');
          const start=prep&&!fusion?p.start:t.start;
          const current=text.slice(start,q.start);
          // A plural noun can also be a collective/classifier. Do not guess an indefinite plural.
          if(choices.size===1 && (definite || candidates.some(f=>f.number==='sg')) &&
             !(!prep && ['lo','la','le','gli','li'].includes(article)&&['guida','porta','mostra','visita','costa','parte','conto','posto','ritorno'].includes(q.value)) &&
             !(prep&&!fusion&&t.raw!==w)) {
            const form=prep?prepRows[prep].split(' ')[articles.indexOf(wanted.replace("'",""))]:wanted;
            if(form) {
              const contracted=wanted.endsWith("'");
              const prefix=form.replace(/'$/u,'')+(contracted?(gap.includes('’')?'’':"'"):' ');
              if(lower(current.trimEnd())!==lower(prefix.trimEnd()) || (contracted && /\s$/u.test(current))) {
                const optional=w==='una' && contracted && !elided;
                issue(prep?'preposition':'article',optional?'tip':'error',start,q.start,cased(current,prefix),
                  optional?'Trước nguyên âm, una có thể rút thành un’.' : prep?
                  'Giới từ và mạo từ cần hợp lại theo giống, số và âm đầu của danh từ.':
                  'Chọn mạo từ theo giống, số và âm đầu của «'+q.raw+'».');
              }
            }
          }
        }
      }
      const verb=verbs.get(w);
      const prior=beforeSubject?.value;
      const indirect=word=>['e','ed','né','o','con','per','da','di','a','tra','fra','su','in','secondo','anche'].includes(word);
      const nominalArticle=['il','la','lo','l','i','gli','le'].includes(prior);
      const nounForms=nominalArticle && lex.get(previous);
      const number=nominalArticle && ['i','gli','le'].includes(prior)?'pl':'sg';
      const subjectNoun=nounForms && nounForms.find(f=>f.number===number);
      const coordinated=indirect(prior)||(subjectNoun && indirect(tokens[i-3]?.value));
      const expressed=personOf(previous);
      const person=expressed>=0?expressed:subjectNoun?(number==='pl'?5:2):proper.has(previous)?2:-1;
      if(expressed>=0 && !coordinated && Object.hasOwn(verbForms,w)) {
        const finite=verbForms[w].split(' ')[expressed];
        replace('verb-person','warn',finite,'Sau chủ ngữ rõ ràng, động từ nguyên mẫu có thể cần chia. Ở hiện tại, dùng «'+finite+'».');
      }
      if(verb && person>=0 && !coordinated && !(/^(?:ha|hai|ho|hanno|abbiamo|avete)$/.test(w) && movement.test(next)) && verb.forms[person]!==w && !(w==='sei' && /^\d/u.test(next)))
        replace('verb-person',expressed>=0?'error':'warn',verb.forms[person],expressed>=0?
          'Với chủ ngữ «'+p.raw+'», '+verb.lemma+' ở hiện tại chia là «'+verb.forms[person]+'».':
          'Nếu «'+p.raw+'» là chủ ngữ, động từ có thể cần dạng «'+verb.forms[person]+'».');
      const part=movement.exec(next);
      if(verb?.lemma==='essere' && expressed>=0 && !coordinated && verb.forms[person]===w &&
         /^(?:visitat|comprat|mangiat|prenotat|pres|fatt)[oaie]$/.test(next) && ['il','lo','la','i','gli','le','una','un','uno'].includes(tokens[i+2]?.value)){
        const active=verbForms.avere.split(' ')[person]+' '+next.slice(0,-1)+'o';
        issue('auxiliary','warn',t.start,q.end,cased(t.raw,active),'Nếu đang kể việc chủ ngữ đã làm với tân ngữ phía sau, có thể dùng avere: «'+active+'».');
      }
      if(part && Object.hasOwn(toBe,w)) {
        const plural=person>=0&&!coordinated?person>=3:['abbiamo','avete','hanno'].includes(w);
        const female=(subjectNoun?.gender || proper.get(previous))==='f';
        const ending=plural?(female||'ae'.includes(part[2])?'e':'i'):female?'a':'ae'.includes(part[2])?'a':'o';
        issue('auxiliary','error',t.start,q.end,cased(t.raw,person>=0&&!coordinated?verbs.get('è').forms[person]:toBe[w])+' '+part[1]+ending,
          'Với nghĩa chuyển động này, dùng essere trong passato prossimo. Kiểm tra thêm đuôi phân từ theo người thực hiện.');
      } else if(part && verb?.lemma==='essere' && !coordinated) {
        const named=proper.get(previous), gender=subjectNoun?.gender || named || (previous==='lui'?'m':'');
        const plural=['siamo','siete'].includes(w)||w==='sono'&&person===5;
        const singular=['è','sei'].includes(w)||w==='sono'&&previous==='io';
        const ending=plural?(gender==='f'?'e':gender==='m'?'i':('ae'.includes(part[2])?'e':'i')):singular?(gender || ('ae'.includes(part[2])?'f':'m'))==='f'?'a':'o':part[2];
        if(ending!==part[2]) issue('participle','warn',q.start,q.end,part[1]+ending,
          'Với essere, phân từ hòa hợp với chủ ngữ. Theo chủ ngữ và đuôi đang dùng, có thể sửa thành «'+part[1]+ending+'».');
      }
    }
    if(!exact){
      const haystack=' '+tokens.map(t=>t.value).join(' ')+' ';
      for(const phrase of new Set(asList(ctx.vocab))) {
        const needle=words(phrase).map(t=>t.value).join(' ');
        if(needle && !haystack.includes(' '+needle+' ')) issue('keyword','warn',text.length,text.length,null,
          'Chưa thấy cụm bắt buộc «'+phrase+'». Bạn có thể kiểm tra xem đề có cho phép dạng biến đổi không.');
      }
      if(best && best.similarity>=.35){
        if(best.absent.length)issue('model-missing','tip',text.length,text.length,null,'So với mẫu, chưa thấy: '+best.absent.join(', ')+'. Cách diễn đạt khác có thể vẫn phù hợp.');
        const surplus=new Map();
        for(const value of best.extra) surplus.set(value,(surplus.get(value)||0)+1);
        for(const t of [...tokens].reverse()) if(surplus.get(t.value)>0){
          surplus.set(t.value,surplus.get(t.value)-1);
          issue('model-extra','tip',t.start,t.end,null,'Từ «'+t.raw+'» nằm ngoài câu mẫu. Có thể giữ nếu phù hợp ngữ cảnh.');
        }
      }
    }
    const observations=issues.filter(i=>!i.type.startsWith('model-'));
    const substantive=observations.filter(i=>!minor.has(i.type));
    const verdict=exact?'correct':substantive.length?'needs-work':observations.length?'almost':'unchecked';
    const score=verdict==='unchecked'?null:exact?100:Math.max(0,100-observations.reduce((n,i)=>n+(minor.has(i.type)?3:i.severity==='error'?15:8),0));
    let suggestion=corrected(text,observations);
    // A spelling replacement at the same offset takes priority over a one-letter uppercase edit.
    for(const {start} of [...sentences(suggestion)].reverse()) {
      if(hasItalian && /^\p{Ll}/u.test(suggestion.slice(start))) suggestion=suggestion.slice(0,start)+suggestion[start].toLocaleUpperCase('it')+suggestion.slice(start+1);
    }
    return {verdict,score,checkedItalian:hasItalian,issues:issues.sort((a,b)=>a.start-b.start || a.end-b.end),suggestion:verdict==='unchecked'?(best?.model || ''):suggestion};
  }
  const remote={enabled:false,endpoint:'',timeoutMs:15000};
  async function supplement(text,ctx,local,signal){
    const config=window.ItalianChecker.remote;
    if(!config?.enabled || !config.endpoint || globalThis.navigator?.onLine===false || signal?.aborted || local.verdict==='correct')return local;
    const controller=new AbortController();
    const cancel=()=>controller.abort();
    signal?.addEventListener('abort',cancel,{once:true});
    const timer=setTimeout(cancel,Math.min(60000,Math.max(1,Number(config.timeoutMs)||15000)));
    try {
      const url=new URL(config.endpoint,window.location?.href);
      if(url.protocol!=='https:' && !(url.protocol==='http:' && ['localhost','127.0.0.1','[::1]'].includes(url.hostname)))return local;
      const resp=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},credentials:'omit',referrerPolicy:'no-referrer',
        redirect:'error',cache:'no-store',signal:controller.signal,body:JSON.stringify({text,lesson:ctx.lesson??null,mode:ctx.mode})});
      if(!resp.ok) return local;
      const data=await resp.json();
      if(!Array.isArray(data?.issues)||typeof data.suggestion!=='string'||data.suggestion.length>text.length*4+500)return local;
      const added=[];
      const overlaps=(a,b)=>a.start===b.start || (a.start<b.end && b.start<a.end);
      for(const i of data.issues.slice(0,40)){
        if(!i || !Number.isInteger(i.start)||!Number.isInteger(i.end)||i.start<0||i.start>i.end||i.end>text.length ||
          i.found!==text.slice(i.start,i.end)||typeof i.explainVi!=='string'||!i.explainVi.trim()||i.explainVi.length>600||
          typeof i.type!=='string'||!['error','warn','tip'].includes(i.severity)||
          !(i.fix===null||typeof i.fix==='string'&&i.fix.length<=500))continue;
        if([...local.issues.filter(x=>!x.type.startsWith('model-')),...added].some(x=>overlaps(x,i)))continue;
        added.push({type:'remote',severity:i.severity==='tip'?'tip':'warn',start:i.start,end:i.end,found:i.found,fix:i.fix,
          explainVi:'Gợi ý bổ sung, có thể cân nhắc: '+i.explainVi});
      }
      if(!added.length || signal?.aborted)return local;
      const issues=[...local.issues,...added].sort((a,b)=>a.start-b.start||a.end-b.end);
      const hasLocalEdit=local.issues.some(i=>typeof i.fix==='string');
      const suggestion=(!hasLocalEdit && data.suggestion.trim()) || corrected(text,issues);
      return {...local,verdict:'needs-work',score:Math.max(0,(local.score??100)-added.length*5),issues,suggestion};
    } catch {return local;} finally {clearTimeout(timer);signal?.removeEventListener('abort',cancel);}
  }
  function compareModel(text,ctx){return modelMatch(words(text),asList(ctx.model));}
  window.ItalianChecker={review,remote,supplement,sentences,compareModel};
})();
