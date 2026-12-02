/* A presentation index over the existing curriculum. Section and answer IDs stay original. */
(function () {
  'use strict';

  const sprint = [
    { title: 'Khôi phục tiếng Ý', dates: '30/11 – 06/12', lessons: [1, 2, 3, 4, 5, 10] },
    { title: 'Giao tiếp trên đường tour', dates: '07/12 – 13/12', lessons: [11, 13, 31, 26, 32, 14] },
    { title: 'Thuyết minh và trả lời khách', dates: '14/12 – 20/12', lessons: [6, 7, 8, 16, 22, 24, 23, 28] },
    { title: 'Tổng duyệt đón khách và dẫn tour', dates: '21/12 – 28/12', lessons: [43, 45, 38, 48, 49, 55, 56, 57, 58] }
  ];
  const stages = ['Học bài', 'Nghe & nói', 'Làm bài', 'Đối chiếu'];
  const labels = ['Mục tiêu', 'Ngữ pháp', 'Từ vựng', 'Phát âm', 'Nghe và nhắc lại', 'Luyện nói',
    'Đọc hiểu và viết', 'Nhập vai', 'Bài tập', 'Đáp án', 'Hội thoại mẫu', 'Bài về nhà', 'Lịch ôn', 'Sổ lỗi'];
  const originalStages = [0, 1, 1, 1, 2, 3, 3, 3, 3, 4, 4, 3, 4, 4];
  const sectionNumber = s => Number(/^(\d+)\.\s/.exec(s.title)?.[1]) - 1;
  const label = s => s.guideLabel || labels[sectionNumber(s)] || s.title.replace(/^\d+\.\s*/, '');
  const originalStage = s => s.guideStage ?? originalStages[sectionNumber(s)] ?? -1;
  const hasExercises = (item, section) => {
    const s = item.sections[section];
    return Boolean(s.practice || originalStage(s) === 3 || /^1[56]\. /.test(s.title));
  };

  function sectionOrder(item) {
    const buckets = Array.from({ length: 5 }, () => []);
    item.sections.forEach((s, i) => buckets[originalStage(s)]?.push(i));
    function lead(group, match) {
      const pos = group.findIndex(i => match(item.sections[i]));
      if (pos > 0) group.unshift(...group.splice(pos, 1));
    }
    const [goals, theory, examples, practice, review] = buckets;
    lead(examples, s => Boolean(s.sampleText));
    lead(practice, s => sectionNumber(s) === 8);
    lead(practice, s => s.practiceLead === true);
    const inSections = (i, ...numbers) => numbers.includes(sectionNumber(item.sections[i]));
    return [
      [...goals, ...theory.filter(i => !inSections(i, 3))],
      [...examples, ...theory.filter(i => inSections(i, 3)), ...practice.filter(i => inSections(i, 5, 7))],
      practice.filter(i => !inSections(i, 5, 7)), review
    ];
  }

  // A numbered answer is attached only to its matching lettered exercise. Translations,
  // production and answers with commentary remain a model for the learner to compare.
  function referenceFor(item, section, heading, entry, key) {
    if (sectionNumber(item.sections[section]) !== 8) return;
    const answerKey = item.sections.find(s => sectionNumber(s) === 9);
    if (!answerKey) return;
    const group = /^([A-Z])\.\s/.exec(heading)?.[1];
    if (!group) {
      const prompts = [
        [/^Không nhìn bài/, /^Gợi ý đối chiếu/], [/^Thực hành theo chủ đề/, /^Ví dụ tham khảo/],
        [/^Dịch sang tiếng Ý/, /^Câu dịch tham khảo/],
        [/^(?:Thay đổi câu mẫu|Nói lại ý chính)/, /^Câu mở rộng/]
      ];
      const criterion = prompts.find(([pattern]) => pattern.test(entry.text));
      const model = criterion && answerKey.blocks.find(block => criterion[1].test(block.text || ''));
      return model ? { blocks: [model] } : undefined;
    }
    const start = answerKey.blocks.findIndex(b => b.type === 'subheading' && b.text.trim().endsWith('— ' + group));
    if (start < 0) return;
    const content = [];
    for (const b of answerKey.blocks.slice(start + 1)) {
      if (b.type === 'subheading') break;
      content.push(b);
    }
    const lines = content.flatMap(b => window.StudyAnswers.numberedParts(b.text || ''));
    const match = lines.find(line => line.number === entry.ordinal);
    if (!match) return { blocks: content };
    const short = match.text.split(/\s*\/\s*/);
    const fixedForm = /_{2,}/.test(entry.text) || /\bAccordo\b/i.test(heading);
    const closed = fixedForm && !/nhiều cách|ví dụ:|phụ thuộc/i.test(content[0]?.text || '') &&
      short.every(value => /^[\p{L}'’]+(?: [\p{L}'’]+){0,2}$/u.test(value));
    const alternatives = window.AnswerAlternatives['L' + item.number + ':' + key] || [];
    return { blocks: [{ type: 'text', text: match.text }], accepted: closed ? [...short, ...alternatives] : undefined };
  }

  const normalizeAnswer = text => text.normalize('NFC').toLocaleLowerCase('it')
    .replace(/[’‘]/g, "'").replace(/[.!?]+$/g, '').trim().replace(/\s+/g, ' ');

  function matchesAnswer(text, step) {
    const answer = normalizeAnswer(text.trim());
    const sentence = step.entry.text.replace(/\s*\([^)]*\)\s*[.!?]?$/g, '').trim();
    const blank = /_{2,}/.test(sentence);
    return step.reference.accepted.some(value => {
      const complete = (blank ? sentence.replace(/_{2,}(?:\s+_{2,})*/g, value) : sentence + ' ' + value)
        .replace(/(['’])\s+(?=\p{L})/gu, '$1');
      return answer === normalizeAnswer(value) || answer === normalizeAnswer(complete);
    });
  }

  function sectionSteps(item, section, stage) {
    const source = item.sections[section], title = label(source);
    const base = { section, stage, title };
    const entry = (key, kind, data) => ({ ...base, key, kind, ...data });
    if (source.sampleText) return [entry('ascolto', 'sample')];
    const cards = [], exercise = hasExercises(item, section);
    let blocks = [], first = 0, heading = '', number = 0, context = [];
    const flush = () => {
      if (blocks.length) cards.push(entry('b' + first, 'blocks', { blocks, title: heading || title }));
      blocks = [];
    };
    const append = (block, index) => {
      if (!blocks.length) first = index;
      blocks.push(block);
    };
    source.blocks.forEach((block, index) => {
      if (block.type === 'subheading') {
        flush();
        heading = block.text;
        context = [];
        return;
      }
      if (sectionNumber(source) === 2 && block.type === 'table' && block.rows.length > 1) {
        flush();
        block.rows.slice(1).forEach((row, r) => cards.push(entry('b' + index + '-r' + (r + 1), 'vocab',
          { headers: block.rows[0], row, ordinal: r + 1, total: block.rows.length - 1 })));
        return;
      }
      const group = exercise && window.StudyAnswers.describe(item, section, index);
      if (group) {
        flush();
        if (group.intro) context = [...context, { type: 'text', text: group.intro }];
        group.entries.forEach((prompt, i) => {
          const key = 'b' + index + '-q' + (i + 1);
          cards.push(entry(key, 'question', {
            title: heading || title, entry: prompt, number: ++number, context,
            reference: referenceFor(item, section, heading, prompt, key)
          }));
        });
        return;
      }
      // Each video is a separate listening activity.
      if (block.text && /https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\//.test(block.text)) {
        flush();
        cards.push(entry('b' + index, 'blocks', { blocks: [block], title: heading || title }));
        return;
      }
      append(block, index);
      if (exercise) context = [...context, block];
    });
    flush();
    if (!cards.length) cards.push(entry('inizio', 'blocks', { blocks: source.blocks }));
    const extra=window.ItalianDepth?.['depth-extras']?.[item.number];
    if(extra && sectionNumber(source)===8) {
      const prefix='L'+item.number+':';
      const bank=Object.entries(window.ItalianDepth['answers-extra']).filter(([key])=>key.startsWith(prefix));
      bank.forEach(([id,drill],i)=>{
        const key=id.slice(prefix.length);
        const options=bank.slice(Math.floor(i/4)*4,Math.floor(i/4)*4+4).map(([,d])=>d.answer).sort((a,b)=>a.localeCompare(b,'it'));
        const context=[{type:'text',text:'Chọn từ phù hợp với tình huống: '+options.join(' · ')}];
        if(drill.meaning) context.push({type:'text',text:'Cụm cần nhớ: '+drill.meaning});
        cards.push(entry(key,'question',{title:'Điền từ theo tình huống',number:++number,context,
          entry:{key:'q:I'+item.number+':'+key,text:drill.prompt},
          reference:{blocks:[{type:'text',text:drill.answer}],accepted:[drill.answer,...(window.AnswerAlternatives[id] || [])]}}));
      });
    }
    if(extra && sectionNumber(source)===9) {
      const table=item.sections.find(s=>/^11\./.test(s.title)).blocks.find(b=>b.type==='table');
      const examples=table.rows.slice(1).filter(([,it,vi])=>it && vi && it.length>22).slice(0,2);
      cards.unshift(entry('riepilogo','blocks',{title:'Tóm tắt 1 trang',blocks:[
        {type:'text',text:extra.rule},...examples.map(([,text,translation])=>({type:'text',lang:'it',text,translation})),
        {type:'text',text:'Lỗi hay gặp · '+extra.mistake}]}));
    }
    return cards;
  }

  function make(item) {
    const pages = sectionOrder(item), steps = [], extras = [];
    const tour = window.ItalianTourDay;
    const special = (section, stage, key, title, kind, data) => ({ section, stage, key, title, kind, ...data });
    pages.forEach((sections, stage) => {
      sections.forEach((section, position) => {
        steps.push(...sectionSteps(item, section, stage));
        if (stage === 1 && position === 0) {
          steps.push(special(section, stage, 'pronuncia', 'Ghi âm và luyện phát âm', 'pronunciation'));
          tour.scenarioTitles(item.number).forEach((title, i) =>
            steps.push(special(section, stage, 'tour-' + (i + 1), title, 'tour', { index: i })));
        }
        if ([5, 11].includes(sectionNumber(item.sections[section]))) {
          steps.push(special(section, stage, 'registro', 'Ghi âm bài nói của bạn', 'recorder'));
        }
      });
      const end = sections.at(-1);
      if (stage === 2 && tour.hasRehearsal(item.number)) {
        steps.push(special(end, stage, 'prova', 'Dẫn thử với người nói tiếng Ý', 'rehearsal'));
      }
      if (stage === 3) {
        steps.push(special(end, stage, 'criteri', 'Tiêu chí tự kiểm tra của bài', 'checklist'));
        const questions = window.LearningPlus.quizQuestions(item);
        questions.forEach((q, i) => steps.push(special(end, stage, 'quiz-' + (i + 1),
          'Ôn kiến thức nền', 'quiz', { index: i, questions })));
      }
    });
    const main = new Set(pages.flat());
    item.sections.forEach((_, section) => {
      if (!main.has(section)) extras.push(...sectionSteps(item, section, -1));
    });
    return { steps, extras, pages, screens:DepthPages.group(item,steps), extraScreens:DepthPages.group(item,extras) };
  }

  window.LessonSteps = { sprint, stages, label, hasExercises, make, matchesAnswer };
})();
