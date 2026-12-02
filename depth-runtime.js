(() => {
  const data = window.ItalianDepth;
  const labels = {noun:'Danh từ',verb:'Động từ',adj:'Tính từ',adv:'Trạng từ',prep:'Giới từ',conj:'Liên từ',pron:'Đại từ',phrase:'Cụm cố định'};
  const genders = {m:'giống đực',f:'giống cái',mf:'hai giống'};
  window.VocabMeta = {
    get(n, term) { return data.vocabulary['L'+n+':'+term.toLocaleLowerCase('it').trim().replace(/\s+/g,' ')]; },
    label(meta) {
      if (meta.pos==='noun') return labels.noun+' · '+genders[meta.gender];
      if (meta.pos==='verb') return labels.verb+' · -'+meta.group+' · dùng '+meta.aux;
      return labels[meta.pos];
    },
    summary(n, terms) {
      const counts = new Map();
      for(const term of terms) {
        const m=this.get(n,term.row[0]);
        if(!m) continue;
        const label=m.pos==='noun'?this.label(m):labels[m.pos];
        counts.set(label,(counts.get(label)||0)+1);
      }
      return [...counts].map(([label,count])=>count+' '+label.toLocaleLowerCase('vi')).join(', ');
    }
  };
  for (const item of lessons) {
    const extra=data['depth-extras']?.[item.number];
    if (extra) {
      if(Object.keys(extra.examples).length) {
        const table=item.sections.find(s=>/^3\./.test(s.title)).blocks.find(b=>b.type==='table');
        const [header,...rows]=table.rows;
        const example=header.findIndex(h=>/ví dụ|esempio/i.test(h)), collocation=header.findIndex(h=>/collocation|chunk/i.test(h));
        table.rows=[['Italiano','Tiếng Việt','Collocation / Chunk','Esempio completo'],
          ...rows.map(row=>[row[0],row[1],row[collocation]||'',row[example]||extra.examples[row[0]]||''])];
      }
      const script=item.sections.find(s=>/^11\./.test(s.title));
      const table=script.blocks.find(b=>b.type==='table');
      table.rows.push(...extra.dialogue);
      if(script.sampleText && extra.dialogue.length) script.sampleText=table.rows.slice(1).map(row=>row[1]).join(' ');
    }
    const grammar=data.grammar[item.number];
    if (grammar) {
      const section=item.sections.find(s=>/^2\.\s/.test(s.title));
      if(item.number===1 || item.number===13) for(const block of section.blocks) {
        if(!block.text) continue;
        block.text=block.text.replace(/Bảng cơ bản:\s*sono, sei, è, siamo, siete, sono\./g,'Đối chiếu các ngôi trong bảng Presente.')
          .replace(/Avere: ho, hai, ha, abbiamo, avete, hanno\./g,'Avere thay đổi theo chủ ngữ.')
          .replace(/: mi chiamo, ti chiami, si chiama, ci chiamiamo, vi chiamate, si chiamano\./g,'. Đại từ phản thân thay đổi theo chủ ngữ.')
          .replace(/ \((?:sono, sei, è|ho, hai, ha|mi chiamo, ti chiami)[^)]*\)/g,'')
          .replace(/parlare → parlerò, parlerai, parlerà, parleremo, parlerete, parleranno; vedere → vedrò…; partire → partirò…/g,'Quan sát đuôi tương lai trong bảng. Với parlare, nguyên âm a của gốc chuyển thành e: parlerò.');
      }
      const existing=item.number===8 && section.blocks.find(b=>b.type==='table'&&b.rows[0].includes('essere'));
      if(existing) existing.rows=grammar.find(b=>b.type==='table').rows;
      else section.blocks.push(...grammar);
    }
  }
})();
