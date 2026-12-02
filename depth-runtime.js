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
    const grammar=data.grammar[item.number];
    if (grammar) item.sections.find(s=>/^2\.\s/.test(s.title)).blocks.push(...grammar);
  }
})();
