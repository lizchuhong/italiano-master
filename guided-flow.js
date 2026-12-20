/* Italian learner navigation. Lesson content and saved work use their original IDs. */
(function () {
  'use strict';

  const { sprint, stages, label, make, matchesAnswer } = window.LessonSteps;
  const byNumber = new Map(lessons.map(item => [item.number, item]));
  const priority = sprint.flatMap(group => group.lessons).filter(n => byNumber.has(n));
  const prioritySet = new Set(priority);
  const sequence = [...priority, ...lessons.map(item => item.number).filter(n => !prioritySet.has(n))];
  const uiPrefix = 'italiano-master:reader:';
  const isDone = n => Boolean(state.done[n]);
  function currentNumber() {
    const fastPending = priority.some(n => !isDone(n));
    const allowed = n => byNumber.has(n) && !isDone(n) && (!fastPending || prioritySet.has(n));
    const anchor = readUI('active');
    if (allowed(anchor)) return anchor;
    const legacy = Number(/^I(\d+)$/.exec(state.reading?.id)?.[1]);
    if (anchor == null && allowed(legacy)) return legacy;
    return sequence.find(allowed) ?? priority[0];
  }
  function successor(n) {
    const path = priority.some(value => !isDone(value)) ? priority : sequence;
    const pos = path.indexOf(n);
    return path.slice(pos + 1).find(value => !isDone(value)) ?? path.find(value => !isDone(value));
  }
  const statusOf = n => isDone(n) ? 'Đã xong' : state.started[n] || state.reading?.id === 'I' + n ? 'Đang học' : 'Chưa học';
  const groupOf = n => sprint.findIndex(group => group.lessons.includes(n));
  const goalOf = item => item.sections[0].blocks.find(block => block.text && !block.text.startsWith('Nắm chủ đề'))?.text || '';
  const plainClick = e => e.button === 0 && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey;
  const hashFor = (n, step) => '#bai/I' + n + (step ? '/' + step.section + '/' + step.key : '');
  const summaryHash = n => '#bai/I' + n + '/tong-ket';
  const normalize = s => s.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd').trim();
  const meterLabel = (n, total) => n + ' / ' + total;
  const localUI = new Map();
  let cachedLesson, cachedPlan, moreSheet, bottomTabs;

  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function button(text, run, className = 'secondary') {
    const el = node('button', className, text);
    el.type = 'button';
    el.addEventListener('click', run);
    return el;
  }
  function link(text, href, className) {
    const el = node('a', className, text);
    el.href = href;
    return el;
  }
  function details(text, className = 'focus-disclosure') {
    const box = node('details', className);
    box.append(node('summary', '', text));
    return box;
  }
  function statusLine() {
    const el = node('p', 'focus-feedback');
    el.setAttribute('role', 'status');
    return el;
  }
  function progress(value, max, name) {
    const meter = node('progress', 'focus-meter');
    meter.max = max;
    meter.value = value;
    meter.setAttribute('aria-label', name);
    return meter;
  }
  function chip(text) { return node('span', 'focus-chip', text); }
  function persist() {
    try { save(); return true; } catch { return false; }
  }
  function readUI(key) {
    try { return JSON.parse(localStorage.getItem(uiPrefix + key)) ?? localUI.get(key); }
    catch { return localUI.get(key); }
  }
  function writeUI(key, value) {
    localUI.set(key, value);
    try { localStorage.setItem(uiPrefix + key, JSON.stringify(value)); } catch { /* Still available in this tab. */ }
  }
  function planFor(item) {
    if (cachedLesson !== item) {
      cachedLesson = item;
      cachedPlan = make(item);
    }
    return cachedPlan;
  }
  function resume(item, plan) {
    const n = item.number;
    if (!state.started[n] && state.reading?.id !== 'I' + n) return plan.steps[0];
    const mark = readUI('I' + n);
    const previous = state.reading?.id === 'I' + n ? state.reading.section : undefined;
    if (mark && (previous === undefined || previous === mark.section)) {
      const found = plan.steps.find(s => s.section === mark.section && (!mark.key || s.key === mark.key));
      if (found) return found;
    }
    return plan.steps.find(s => s.section === previous) || plan.steps[0];
  }
  function remember(item, step) {
    const n = item.number;
    const anchor = currentNumber();
    if (readUI('active') !== anchor) writeUI('active', anchor);
    const old = state.reading;
    // Preserve a pre-update section bookmark when the new priority path opens another lesson.
    if (old?.id && old.id !== 'I' + n && !readUI(old.id) && Number.isInteger(old.section)) {
      writeUI(old.id, { section: old.section });
    }
    const firstVisit = !state.started[n];
    const movedSection = step.stage >= 0 && (old?.id !== 'I' + n || old.section !== step.section || old.index !== current);
    if (firstVisit) state.started[n] = localISO();
    if (step.stage >= 0) {
      if (movedSection) state.reading = { id: 'I' + n, index: current, section: step.section };
      writeUI('I' + n, { section: step.section, key: step.key });
    }
    if ((!firstVisit && !movedSection) || persist()) return true;
    if (firstVisit) delete state.started[n];
    if (movedSection) state.reading = old;
    return false;
  }

  function yesterdayISO() {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    return localISO(yesterday);
  }

  function streakCount() {
    const streak = state.streak;
    return [localISO(), yesterdayISO()].includes(streak?.last) && Number.isSafeInteger(streak.count)
      ? Math.max(0, streak.count) : 0;
  }

  function markStudyDay() {
    const previous = state.streak, today = localISO();
    if (previous?.last === today) return;
    state.streak = { last: today, count: streakCount() + 1 };
    if (!persist()) state.streak = previous;
  }

  function lessonRow(n, activeNumber) {
    const item = byNumber.get(n), status = statusOf(n);
    let percent = isDone(n) ? 100 : 0;
    if (status === 'Đang học') {
      const plan = planFor(item);
      const mark=resume(item,plan);
      percent=Math.min(99,Math.round(100*(plan.screens.findIndex(page=>page.includes(mark))+1)/plan.screens.length));
    }
    const stateText = isDone(n) ? 'Xong ✓' : status === 'Đang học' ? 'Đang học · ' + percent + '%' : status;
    const row = link('', hashFor(n), 'focus-row');
    row.dataset.lessonId = 'I' + n;
    row.dataset.status = isDone(n) ? 'done' : status === 'Đang học' ? 'active' : 'new';
    if (n === activeNumber) row.setAttribute('aria-current', 'true');
    row.setAttribute('aria-label', 'Bài ' + n + ', ' + item.title + ', ' + stateText);
    const mark = node('span', 'focus-row-number', String(n).padStart(2, '0'));
    mark.setAttribute('aria-hidden', 'true');
    const name = node('span', 'focus-row-name');
    const goal = goalOf(item);
    name.append(node('strong', '', item.title));
    if (goal) name.append(node('span', 'focus-row-goal', goal));
    const meta = node('span', 'focus-row-meta');
    meta.append(node('span', 'focus-row-status', stateText), progress(percent, 100, 'Tiến độ bài ' + n));
    row.append(mark, name, meta);
    return row;
  }

  function catalog(activeNumber) {
    const section = node('section', 'focus-catalog');
    section.setAttribute('aria-label', 'Danh mục bài học');
    const field = node('input', 'focus-search');
    field.type = 'search';
    field.id = 'lesson-search';
    field.placeholder = 'Tìm bài theo số, tên hoặc chủ đề';
    field.setAttribute('aria-label', 'Tìm trong 58 bài học');
    const groups = [...sprint.map((group, i) => ({ ...group, label: 'Tuần ' + (i + 1), ids: group.lessons })),
      { title: 'Chương trình mở rộng', label: 'Mở rộng', ids: sequence.filter(n => !prioritySet.has(n)) }];
    let activeTab = groupOf(activeNumber);
    if (activeTab < 0) activeTab = groups.length - 1;
    const tabs = node('div', 'focus-week-tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.setAttribute('aria-label', 'Tuần học');
    const list = node('div', 'focus-lesson-list');
    list.id = 'focus-lesson-list';
    list.setAttribute('role', 'tabpanel');
    const announcement = statusLine();
    announcement.className = 'focus-search-status';
    const controls = groups.map((group, i) => {
      const control = button(group.label, () => select(i), 'focus-week-tab');
      control.id = 'focus-week-' + i;
      control.setAttribute('role', 'tab');
      control.setAttribute('aria-controls', list.id);
      if (group.dates) control.append(node('small', 'focus-group-dates', group.dates));
      tabs.append(control);
      return control;
    });
    function select(index) {
      activeTab = index;
      field.value = '';
      draw();
    }
    function draw() {
      const query = normalize(field.value);
      const number = /^(?:bai\s*|i)?(\d+)$/.exec(query);
      const candidates = query ? sequence : groups[activeTab].ids;
      const ids = candidates.filter(n => {
        const item = byNumber.get(n);
        if (!item) return false;
        if (!query) return true;
        if (number) return n === Number(number[1]);
        const group = sprint[groupOf(n)];
        const topic = group ? group.title + ' cấp tốc' : 'mở rộng';
        return normalize([item.title, goalOf(item), topic].join(' ')).includes(query);
      });
      controls.forEach((control, index) => {
        control.tabIndex = index === activeTab ? 0 : -1;
        control.setAttribute('aria-selected', String(index === activeTab));
      });
      list.setAttribute('aria-labelledby', controls[activeTab].id);
      list.replaceChildren(...ids.map(n => lessonRow(n, activeNumber)));
      announcement.textContent = query ? (ids.length ? ids.length + ' bài phù hợp' : 'Chưa tìm thấy bài phù hợp.') : '';
    }
    tabs.addEventListener('keydown', event => {
      const next = { ArrowLeft: (activeTab + groups.length - 1) % groups.length,
        ArrowRight: (activeTab + 1) % groups.length, Home: 0, End: groups.length - 1 }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      select(next);
      controls[next].focus();
    });
    field.addEventListener('input', draw);
    section.append(tabs, field, announcement, list);
    draw();
    return section;
  }

  function showHome() {
    const n = currentNumber(), item = byNumber.get(n), plan = planFor(item);
    const start = sequence.every(isDone) ? plan.steps[0] : resume(item, plan);
    const shell = node('div', 'focus-home');
    const course = node('div', 'focus-path-header');
    const title = node('h1', '', 'Lộ trình tiếng Ý');
    const days = streakCount();
    const streak = node('span', 'focus-streak', '🔥 ' + days + ' ngày');
    streak.setAttribute('aria-label', 'Chuỗi học ' + days + ' ngày');
    course.append(title, streak);
    const card = node('section', 'focus-current');
    const copy = node('div', 'focus-current-copy');
    const lessonTitle = node('h2', '', item.title);
    if (n <= 18 && !/[ăâđêôơưãĩõũạ-ỹ]/iu.test(item.title.normalize('NFC'))) lessonTitle.lang = 'it';
    copy.append(node('p', 'focus-tags', 'Bài ' + n + ' · ' + (isDone(n) ? 'Ôn lại' :
      state.started[n] ? stages[start.stage] : 'Bài hiện tại')), lessonTitle);
    card.append(copy, link('Tiếp tục', hashFor(n, start), 'study-primary focus-cta'));
    const practiceLinks = node('div', 'focus-sheet-links');
    const day=window.HanoiCalendar.today();
    practiceLinks.append(link(day>=20?'Lịch tour · '+day+'/12':'Lịch tour 20–30/12',day>=20?window.HanoiCalendar.path(day):'#tour-ha-noi-3012/lich','focus-sheet-link hn-schedule'),
      link('Đọc liền · Tour Hà Nội', window.HanoiContinuous.path, 'focus-sheet-link'),
      link('Luyện viết đoạn', '#luyen-viet', 'focus-sheet-link'),
      link('Sổ luyện viết cá nhân', '#viet', 'focus-sheet-link'));
    shell.append(course, card, practiceLinks, catalog(n));
    root.append(shell);
  }

  function sourceList(sources) {
    const box = node('div', 'focus-source-list');
    const list = node('ul');
    for (const [name, url] of sources) {
      const li = node('li'), a = link(name, url);
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      li.append(a);
      list.append(li);
    }
    box.append(list);
    return box;
  }
  function sentenceTools(text, meaning) {
    const controls=node('div','focus-audio-controls');
    const segments=typeof Intl.Segmenter==='function'
      ? [...new Intl.Segmenter('it',{granularity:'sentence'}).segment(text)].map(s=>s.segment.trim())
      : text.match(/[^.!?]+[.!?]*/g) || [text];
    segments.forEach((sentence,index)=>{
      const play=button(segments.length===1?'🔊 Nghe':'🔊 Câu '+(index+1),()=>say(sentence,.9));
      play.setAttribute('aria-label','Nghe tiếng Ý: '+sentence);
      controls.append(play);
    });
    if(meaning) {
      const toggle=button(meaning.hidden?'Hiện nghĩa':'Ẩn nghĩa',()=>{
        meaning.hidden=!meaning.hidden;
        toggle.textContent=meaning.hidden?'Hiện nghĩa':'Ẩn nghĩa';
        toggle.setAttribute('aria-expanded',String(!meaning.hidden));
      });
      toggle.setAttribute('aria-expanded',String(!meaning.hidden));
      controls.append(toggle);
    }
    return controls;
  }
  function prose(blocks) {
    const el = node('div', 'study-prose');
    el.innerHTML = renderBlocks(blocks);
    el.querySelectorAll('[data-block-index]').forEach(child => {
      const block = blocks[Number(child.dataset.blockIndex)];
      if (block?.lang) child.lang = block.lang;
      if(block?.lang==='it') {
        const meaning=block.translation ? node('p','',block.translation) : null;
        if(meaning) meaning.hidden=true;
        const controls=sentenceTools(block.text,meaning);
        child.after(controls);
        if(meaning) controls.after(meaning);
      }
    });
    el.querySelectorAll('.tablewrap').forEach(table => {
      table.tabIndex = 0;
      table.setAttribute('aria-label', 'Bảng trong bài học');
      const rows=[...table.querySelectorAll('tr')], headers=[...(rows[0]?.cells || [])].map(c=>c.textContent);
      const it=headers.indexOf('Italiano'), vi=headers.findIndex(h=>/^(Tiếng Việt|Nghĩa)$/i.test(h));
      if(it>=0 && vi>=0) for(const row of rows.slice(1)) {
        const cell=row.cells[it], translation=row.cells[vi];
        if(!cell?.textContent || !translation) continue;
        const line=node('span','',cell.textContent), meaning=node('span','',translation.textContent);
        line.lang='it'; meaning.lang='vi';
        translation.replaceChildren(meaning);
        cell.replaceChildren(line,sentenceTools(line.textContent,meaning));
      }
    });
    return el;
  }
  function notesFor(item, section, plan) {
    const box = node('div', 'focus-notes-form');
    const select = node('select');
    const selectLabel = node('label', '', 'Mục đang ghi chú');
    selectLabel.append(select);
    item.sections.forEach((s, i) => {
      const option = node('option', '', label(s));
      option.value = i;
      select.append(option);
    });
    select.value = section;
    const field = node('textarea');
    field.id = 'study-note';
    field.rows = 3;
    const caption = node('label', '', 'Ghi chú của bạn');
    caption.htmlFor = field.id;
    const status = statusLine();
    const key = () => 'lesson-' + item.number + '-' + select.value;
    const load = () => { field.value = state.notes[key()] || ''; status.textContent = ''; };
    load();
    select.addEventListener('change', load);
    field.addEventListener('input', () => {
      state.notes[key()] = field.value;
      status.textContent = persist() ? 'Đã lưu trên thiết bị này.' : 'Không lưu được trên thiết bị này.';
    });
    box.append(selectLabel, caption, field, status);
    const keys = new Set([...plan.steps, ...plan.extras].filter(s => s.section === section && s.entry).map(s => s.entry.key));
    window.StudyAnswers.archive(box, item, section, keys);
    return box;
  }
  function listening(source) {
    const box = node('div', 'focus-listen');
    box.append(node('p', '', 'Nghe một lượt để nắm ý, sau đó mở lời thoại và đọc theo.'));
    const actions = node('div', 'study-actions'), status = statusLine();
    const play = rate => say(source.sampleText, rate, () => {
      status.textContent = 'Không phát được giọng đọc của thiết bị. Bạn có thể mở lời thoại hoặc dùng video của bài.';
    });
    actions.append(button('Nghe mẫu', () => play(.9)), button('Nghe chậm', () => play(.68)));
    const transcript = details('Xem lời thoại và giải thích');
    const blocks=source.blocks.map(b=>({...b}));
    const index=blocks.findIndex(b=>b.text===source.sampleText);
    if(index>=0) {
      const sample=blocks[index], translation=blocks[index+1];
      sample.lang='it';
      if(translation?.type==='text' && /[ăâđêôơưạ-ỹ]/iu.test(translation.text)) {
        sample.translation=translation.text; blocks.splice(index+1,1);
      }
    }
    transcript.append(prose(blocks));
    box.append(actions, status, transcript);
    return box;
  }
  function vocab(item, step, index) {
    const box = node('div', 'focus-vocab-card');
    const [italian, meaning] = step.row;
    const word = node('span', 'focus-vocab-word');
    const language = node('span', 'focus-vocab-language');
    const hint = node('span', 'focus-vocab-flip-hint', '↔  Lật thẻ');
    let flipped = false;
    const face = button('', () => {
      flipped = !flipped;
      draw();
    }, 'focus-vocab-flip');
    function draw() {
      face.setAttribute('aria-pressed', String(flipped));
      language.textContent = flipped ? 'Nghĩa tiếng Việt' : 'Tiếng Ý';
      word.textContent = flipped ? meaning : italian;
      word.lang = flipped ? 'vi' : 'it';
    }
    face.append(language, word);
    const meta = window.VocabMeta?.get(item.number, italian);
    if (meta) {
      face.append(chip('◆ ' + VocabMeta.label(meta)));
      const detail = [meta.plural && 'Số nhiều: ' + meta.plural, meta.participle && 'Phân từ quá khứ: ' + meta.participle,
        meta.forms && 'Giống và số: ' + meta.forms, meta.note].filter(Boolean);
      if (detail.length) face.append(node('small', 'focus-hint', detail.join(' · ')));
    }
    face.append(hint);
    draw();
    const voiceStatus = statusLine();
    const voice = button('🔊 Nghe tiếng Ý', () => say(italian, .9, () => {
      voiceStatus.textContent = 'Thiết bị chưa phát được tiếng Ý.';
    }));
    box.append(face, voice, voiceStatus);
    const examples = node('dl', 'focus-vocab');
    step.row.slice(2).forEach((text, i) => {
      const value = node('dd', '', text);
      value.lang = 'it';
      if (!text?.trim()) return;
      examples.append(node('dt', '', step.headers[i + 2] || 'Ví dụ'), value,button('🔊 Nghe',()=>say(text,.9)));
    });
    if (examples.childElementCount) box.append(examples);

    const flags = node('div', 'focus-vocab-flags');
    flags.setAttribute('role', 'group');
    flags.setAttribute('aria-label', 'Mức độ ghi nhớ');
    const status = statusLine();
    const choices = [[false, 'Chưa nhớ'], [true, 'Đã nhớ']].map(([value, text]) => {
      const control = button(text, () => {
        const byLesson = (state.vocabFlags ||= {});
        const saved = (byLesson[item.number] ||= {});
        const old = saved[index];
        saved[index] = value;
        if (persist()) status.textContent = value ? 'Đã lưu: đã nhớ.' : 'Đã thêm vào danh sách ôn lại.';
        else {
          if (old === undefined) delete saved[index];
          else saved[index] = old;
          status.textContent = 'Chưa lưu được trên thiết bị này.';
        }
        updateFlags();
      });
      flags.append(control);
      return [value, control];
    });
    function updateFlags() {
      const value = state.vocabFlags?.[item.number]?.[index];
      choices.forEach(([choice, control]) => control.setAttribute('aria-pressed', String(value === choice)));
    }
    updateFlags();
    box.append(flags, status);
    return box;
  }

  function goalView(blocks) {
    const estimate = blocks.find(block => /^Ước tính/.test(block.text || ''));
    const objectives = blocks.filter(block => block !== estimate);
    const list = node('ul', 'focus-objectives');
    objectives.slice(0, 3).forEach(block => list.append(node('li', '', block.text)));
    const box = node('div', 'focus-goals');
    box.append(list);
    const duration = estimate?.text.match(/(\d+[–-]\d+) (phút|giờ)/);
    if (duration) box.append(node('p', 'focus-time', '⏱ ~' + duration[1] + ' ' + duration[2] +
      (duration[2] === 'phút' ? ' · chia 2 buổi được' : ' · chia nhiều buổi')));
    const rest = [...objectives.slice(3), ...(estimate ? [estimate] : [])];
    if (rest.length) {
      const reveal = details('Xem thêm');
      reveal.append(prose(rest));
      box.append(reveal);
    }
    return box;
  }

  function contents(item, plan, step) {
    const box = node('div', 'focus-toc');
    const all = [...plan.steps, ...plan.extras];
    [...stages, 'Tài liệu và bài luyện thêm'].forEach((name, i) => {
      const stage = i === stages.length ? -1 : i, links = all.filter(s => s.stage === stage);
      if (!links.length) return;
      const group = details(name, 'focus-toc-group');
      group.open = stage === step.stage;
      const seen = new Set();
      for (const s of links) {
        const separate = ['quiz', 'tour', 'pronunciation', 'recorder', 'rehearsal', 'checklist'].includes(s.kind);
        const key = separate ? s.section + '/' + s.key : s.section;
        if (seen.has(key)) continue;
        seen.add(key);
        const text = separate ? s.title + (s.kind === 'quiz' ? ' · Câu ' + (s.index + 1) : '') : label(item.sections[s.section]);
        const a = link(text, hashFor(item.number, s), 'focus-toc-link');
        if (s.section === step.section && (separate ? s.key === step.key : !['quiz','tour','pronunciation','recorder','rehearsal','checklist'].includes(step.kind))) a.setAttribute('aria-current', 'location');
        group.append(a);
      }
      if (stage === 3) group.append(link('Tổng kết và trạng thái hoàn thành', summaryHash(item.number), 'focus-toc-link'));
      box.append(group);
    });
    return box;
  }

  function quizStep(item, step, body, next) {
    const q = step.questions[step.index], key = 'I' + item.number, partialKey = key + '-quiz';
    const quiz = window.LearningPlus;
    const signature = quiz.quizSignature(step.questions);
    const previous = quiz.quizResult(item, step.questions);
    const base = JSON.stringify(previous?.answers || []);
    const savedDraft = readUI(partialKey);
    const draft = savedDraft?.signature === signature && savedDraft.base === base ? savedDraft : undefined;
    const choices = Array.from({ length: step.questions.length }, (_, i) =>
      draft?.choices?.[i] ?? previous?.answers?.[i] ?? -1);
    const form = node('fieldset', 'focus-quiz');
    form.append(node('legend', '', q.q));
    const status = statusLine();
    function show() {
      const choice = choices[step.index];
      next.disabled = !Number.isInteger(choice) || choice < 0 || choice >= q.options.length;
      if (next.disabled) return;
      const right = choice === q.correct;
      status.dataset.result = right ? 'right' : 'wrong';
      status.textContent = (right ? 'Đúng. ' : 'Chưa đúng. Đáp án là «' + q.options[q.correct] + '». ') + q.explain;
    }
    q.options.forEach((value, i) => {
      const option = node('label', 'focus-option'), input = node('input');
      input.type = 'radio';
      input.name = 'lp-q-' + key + '-' + step.index;
      input.value = i;
      input.checked = choices[step.index] === i;
      input.addEventListener('change', () => {
        choices[step.index] = i;
        writeUI(partialKey, { signature, base, choices });
        if (choices.every(n => Number.isInteger(n) && n >= 0)) {
          quiz.saveQuiz(item, step.questions, choices);
          writeUI(partialKey, null);
        }
        show();
      });
      option.append(input, node('span', '', value));
      form.append(option);
    });
    body.append(node('p', 'focus-hint', 'Câu ' + (step.index + 1) + ' / ' + step.questions.length + ' · Ôn từ vựng của bài'), form, status);
    show();
  }

  function exerciseStep(step, body, footer, next) {
    if (step.context.length) {
      const context = details('Xem ngữ liệu của câu này');
      context.append(prose(step.context));
      body.append(context);
    }
    const widget = window.StudyAnswers.question(step.entry, step.number, step);
    const field = widget.querySelector('textarea');
    const check = widget.querySelector('.submit-answer');
    const status = statusLine(), reference = step.reference;
    const ref = node('div', 'focus-model');
    const fixed=!!reference?.accepted?.length;
    const skip = button('Để sau', () => next.click(), 'focus-text-button');
    check.classList.add('study-primary','focus-cta');
    footer.append(skip);
    if(fixed){check.textContent='Kiểm tra';footer.append(check);}
    function show(graded) {
      check.hidden = fixed && graded;
      next.hidden = !graded;
      skip.hidden = graded;
      ref.replaceChildren();
      status.textContent = '';
      delete status.dataset.result;
      if (!graded) return;
      if (reference?.accepted) {
        const right = matchesAnswer(field.value, step);
        status.dataset.result = right ? 'right' : 'wrong';
        status.textContent = right ? 'Đúng.' : 'Khác đáp án mẫu «' + reference.blocks[0].text +
          '». Nếu bạn nghĩ câu của mình cũng đúng, hãy so với ngữ cảnh rồi tự đánh giá.';
      } else if (state.answers?.[step.entry.key]?.review && reference?.blocks?.length && !widget.querySelector('.italian-review details, .italian-review blockquote')) {
        const model=details('Mở nội dung mẫu / đáp án — chỉ xem sau khi tự làm');
        model.append(prose(reference.blocks));ref.append(model);
      }
    }
    widget.addEventListener('italian-reviewed',()=>show(true));
    check.addEventListener('click', () => {
      if (fixed && field.value.trim() && state.answers?.[step.entry.key]?.status === 'submitted') {
        show(true);
        next.focus({ preventScroll: true });
      }
    });
    field.addEventListener('input', () => show(false));
    body.append(widget, status, ref);
    show(state.answers?.[step.entry.key]?.status === 'submitted');
  }

  function complete(item, status) {
    const active = currentNumber();
    const previous = state.done[item.number];
    state.done[item.number] = true;
    if (!persist()) {
      if (previous === undefined) delete state.done[item.number];
      else state.done[item.number] = previous;
      status.textContent = 'Chưa lưu được tiến độ trên thiết bị này. Hãy thử lại.';
      return;
    }
    if (active === item.number) writeUI('active', successor(item.number) ?? null);
    navigate(summaryHash(item.number));
  }
  function summary(item, plan) {
    const n = item.number, done = isDone(n), nextNumber = sequence.some(v => !isDone(v)) ? currentNumber() : undefined;
    const card = node('section', 'focus-summary');
    if (done) {
      card.classList.add('focus-celebration');
      const badge = node('span', 'focus-summary-badge', '✓');
      badge.setAttribute('aria-hidden', 'true');
      card.append(badge);
    }
    card.append(node('p', 'focus-eyebrow', 'Tổng kết · Bài ' + n),
      node('h1', '', done ? 'Đã hoàn thành bài ' + n : 'Tổng kết bài ' + n), node('p', 'focus-summary-title', item.title));
    const scores = node('dl', 'focus-stats');
    const keys = plan.steps.filter(s => s.entry).map(s => s.entry.key);
    const submitted = keys.filter(k => state.answers?.[k]?.status === 'submitted').length;
    const quiz = window.LearningPlus.quizResult(item);
    const stat = (name, info) => {
      const div = node('div');
      div.append(node('dt', '', name), node('dd', '', info));
      scores.append(div);
    };
    const terms = plan.steps.filter(step => step.kind === 'vocab');
    const unremembered = terms.filter((_, i) => state.vocabFlags?.[n]?.[i] !== true);
    stat('Số trang trong bài', String(plan.screens.length));
    if (terms.length) stat('Từ đã nhớ', meterLabel(terms.length - unremembered.length, terms.length));
    if (keys.length) stat('Câu đã nộp', meterLabel(submitted, keys.length));
    stat('Quiz kiến thức nền', quiz ? meterLabel(quiz.score, quiz.total) + ' đúng' : 'Chưa có kết quả');
    const speech = window.ItalianPronunciation.progress(n);
    const tour = window.ItalianTourDay.progress(n);
    card.append(scores);
    if (terms.length && window.VocabMeta) card.append(node('p', 'focus-hint', 'Bài này có ' + VocabMeta.summary(n, terms) + '.'));
    if (terms.length) {
      const review = node('div', 'focus-review-vocab');
      review.append(node('p', '', 'Còn ' + unremembered.length + ' từ chưa nhớ'));
      if (unremembered.length) {
        review.append(button('Ôn lại các từ này', () => {
          navigate(hashFor(n, unremembered[0]), { vocabReview: unremembered.map(step => hashFor(n, step)) });
        }));
      }
      card.append(review);
    }
    if (speech) card.append(node('p', 'focus-hint', speech));
    if (tour) card.append(node('p', 'focus-hint', tour));
    card.append(window.ItalianAIGrader.pronunciation('I'+n,item.title,[window.ItalianPronunciation.phraseFor(item)].filter(Boolean)));
    const msg = statusLine();
    if (done) {
      if (nextNumber !== undefined) {
        card.append(node('p', 'focus-next-name', 'Tiếp theo · Bài ' + nextNumber + ' · ' + byNumber.get(nextNumber).title),
          link('Tiếp tục', hashFor(nextNumber), 'study-primary focus-cta'));
      } else {
        card.append(node('p', 'focus-next-name', 'Bạn đã hoàn thành cả ' + lessons.length + ' bài.'),
          link('Ôn bài đã học', '#kiem-tra-hang-ngay', 'study-primary focus-cta'));
      }
    } else card.append(button('Hoàn thành bài', () => complete(item, msg), 'study-primary focus-cta'));
    card.append(msg);
    const controls = node('div', 'focus-summary-actions');
    controls.append(link('Học lại từ đầu', hashFor(n, plan.steps[0]), 'secondary'),
      link('Danh mục bài học', '#danh-muc', 'secondary'));
    if ([28, 38, 49, 58].includes(n)) controls.append(link('Lưu minh chứng thực hành', '#tot-nghiep', 'secondary'));
    card.append(controls, window.DailyReview.lessonPanel(item));
    if (done) {
      const edit = details('Điều chỉnh trạng thái bài');
      edit.append(button('Đánh dấu bài đang học', () => {
        state.done[n] = false;
        if (persist()) navigate(hashFor(n, plan.steps[0]));
        else { state.done[n] = true; msg.textContent = 'Chưa lưu được thay đổi tiến độ.'; }
      }));
      card.append(edit);
    }
    root.append(card);
  }

  function lessonTools(item, plan, step, source) {
    if (['quiz', 'question', 'recorder', 'pronunciation', 'tour', 'rehearsal'].includes(step.kind)) return;
    const tools = node('aside', 'focus-lesson-tools');
    tools.setAttribute('aria-label', 'Công cụ phụ của bài học');
    const chips = node('div', 'focus-tool-chips');
    tools.append(node('p', 'focus-tools-label', 'Tùy chọn · không bắt buộc để học'), chips);
    const panel = node('dialog', 'focus-more-sheet focus-tool-sheet');
    panel.id = 'focus-lesson-tool-sheet';
    panel.setAttribute('role', 'dialog');
    const heading = node('h2');
    const close = button('✕', () => panel.close(), 'secondary focus-tool-close');
    close.setAttribute('aria-label', 'Đóng công cụ phụ');
    const top = node('div', 'focus-sheet-header');
    top.append(heading, close);
    const body = node('div', 'focus-tool-panel-body');
    panel.append(top, body);
    let opener;
    panel.addEventListener('close', () => {
      opener?.setAttribute('aria-expanded', 'false');
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    });
    panel.addEventListener('click', event => {
      if (event.target !== panel) return;
      const bounds = panel.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) panel.close();
    });
    function chipFor(symbol, label, title, render) {
      const chip = button('', () => {
        opener = chip;
        heading.textContent = title;
        panel.setAttribute('aria-label', title);
        body.replaceChildren(render());
        panel.showModal();
        panel.scrollTop = 0;
        chip.setAttribute('aria-expanded', 'true');
        close.focus();
      }, 'secondary focus-tool-chip');
      const icon = node('span', '', symbol);
      icon.setAttribute('aria-hidden', 'true');
      chip.append(icon, node('span', '', label));
      chip.setAttribute('aria-haspopup', 'dialog');
      chip.setAttribute('aria-controls', panel.id);
      chip.setAttribute('aria-expanded', 'false');
      chips.append(chip);
      return chip;
    }
    chipFor('📑', 'Mục lục', 'Mục lục bài và tài liệu', () => contents(item, plan, step));
    const note = chipFor('✏️', 'Ghi chú', 'Ghi chú theo mục', () => notesFor(item, step.section, plan));
    const key = 'lesson-' + item.number + '-' + step.section;
    const updateNote = () => {
      const hasNote = Boolean(String(state.notes[key] ?? '').trim());
      note.toggleAttribute('data-has-note', hasNote);
      note.setAttribute('aria-label', hasNote ? 'Ghi chú, mục này đã có ghi chú' : 'Ghi chú');
    };
    updateNote();
    body.addEventListener('input', event => {
      if (event.target.id === 'study-note') updateNote();
    });
    if (source.sources?.length) chipFor('🔗', 'Nguồn', 'Nguồn tham khảo', () => sourceList(source.sources));
    if (!state.ui?.hintDismissed) {
      const hint = node('div', 'focus-tools-tip');
      hint.append(node('span', '', 'Chỉ cần đọc thẻ và bấm Tiếp tục. Mục lục, ghi chú, nguồn là công cụ phụ.'),
        button('Đã hiểu', () => {
          (state.ui ||= {}).hintDismissed = true;
          persist();
          hint.remove();
          chips.firstElementChild.focus();
        }));
      tools.append(hint);
    }
    tools.append(panel);
    return tools;
  }

  function reader(item, plan, step, focus) {
    const n = item.number, supplementary = step.stage < 0;
    const words = plan.steps.filter(candidate => candidate.kind === 'vocab');
    const reviewState = history.state?.vocabReview;
    const reviewing = step.kind === 'vocab' && Array.isArray(reviewState) && reviewState.includes(hashFor(n, step));
    const screens = reviewing ? words.filter(s=>reviewState.includes(hashFor(n,s))).map(s=>[s]) :
      supplementary ? plan.extraScreens.filter(page=>page[0].section===step.section) : plan.screens;
    const index = screens.findIndex(page=>page.includes(step)), members = screens[index];
    const part = members.indexOf(step);
    const nextStep = (['quiz','vocab'].includes(step.kind) && members[part+1]) || screens[index+1]?.[0];
    const saved = reviewing || remember(item, step);
    markStudyDay();
    const shell = node('div', 'focus-reader');
    const info = node('div', 'focus-reader-info');
    const heading = node('div', 'focus-mini-title');
    heading.append(node('strong', '', 'Bài ' + n), node('span', '', item.title));
    if (prioritySet.has(n)) heading.append(chip('Cấp tốc'));
    const track = node('ol', 'focus-stages');
    track.setAttribute('aria-label', 'Lộ trình bài học');
    stages.forEach((name, stage) => {
      const entry = node('li', 'focus-stage', name);
      if (!supplementary && stage < step.stage) entry.dataset.past = 'true';
      if (stage === step.stage) entry.setAttribute('aria-current', 'step');
      track.append(entry);
    });
    const phase = supplementary || reviewing ? screens : screens.filter(page=>page[0].stage===step.stage);
    const at = phase.indexOf(members) + 1;
    const counter = node('div', 'focus-counter');
    const phaseName = reviewing ? 'Ôn từ chưa nhớ' : supplementary ? 'Tài liệu bổ sung' : stages[step.stage];
    counter.append(node('span', '', phaseName), node('span', '', at + '/' + phase.length + ' bước'));
    info.append(heading, track, counter, progress(at, phase.length, 'Tiến độ ' + phaseName));
    const article = node('article', 'focus-card');
    article.dataset.kind = step.kind;
    article.id = 'muc-' + step.section;
    const title = node('h1', '', members.length>1 && step.kind==='blocks' ? label(item.sections[step.section]) : step.title);
    title.tabIndex = -1;
    article.append(title);
    const body = node('div', 'focus-body'), footer = node('div', 'focus-footer'), msg = statusLine();
    const goNext = () => {
      if (nextStep) navigate(hashFor(n, nextStep), reviewing ? { vocabReview: reviewState } : null);
      else if (reviewing) navigate(summaryHash(n));
      else if (supplementary) navigate(hashFor(n, resume(item, plan)));
      else complete(item, msg);
    };
    const next = button(nextStep ? 'Tiếp tục' : reviewing ? 'Về tổng kết' : supplementary ? 'Về bước đang học' : 'Hoàn thành bài', goNext, 'study-primary focus-cta');
    const back = screens[index-1]?.[0];
    if (reviewing) footer.append(button(back ? 'Quay lại' : 'Tổng kết',
      () => navigate(back ? hashFor(n, back) : summaryHash(n), back ? { vocabReview: reviewState } : null), 'focus-back'));
    else footer.append(link(back ? 'Quay lại' : supplementary ? 'Về bài học' : 'Lộ trình',
      back ? hashFor(n, back) : supplementary ? hashFor(n, resume(item, plan)) : '#lo-trinh', 'focus-back'));
    const source = item.sections[step.section];
    if (members.length>1 && ['vocab','quiz'].includes(step.kind)) {
      const selector=node('nav','focus-deck');
      selector.setAttribute('aria-label',step.kind==='vocab'?'Thẻ từ trên trang':'Câu trên trang');
      members.forEach((member,i)=>{
        const name=step.kind==='vocab'?'Thẻ '+member.ordinal:'Câu '+(member.number || i+1);
        const move=link(step.kind==='question'?name+' · '+member.entry.text:name,hashFor(n,member),'secondary');
        if(member===step) move.setAttribute('aria-current','true');
        if(member.entry && state.answers?.[member.entry.key]?.status==='submitted') move.append(' ✓');
        selector.append(move);
      });
      body.append(selector);
    }
    switch (step.kind) {
      case 'vocab': body.append(node('p', 'focus-hint', 'Từ ' + step.ordinal + ' / ' + step.total), vocab(item, step, words.indexOf(step))); break;
      case 'sample': body.append(listening(source)); break;
      case 'pronunciation': body.append(window.ItalianPronunciation.practicePanel(item)); break;
      case 'recorder': body.append(window.ItalianPronunciation.recorderPanel(n)); break;
      case 'rehearsal': body.append(window.ItalianTourDay.rehearsalPanel(n)); break;
      case 'tour':
        body.append(window.ItalianTourDay.practicePanel(n, { index: step.index, surprise: history.state?.surprise === true,
          choose: i => navigate(hashFor(n, plan.steps.find(s => s.kind === 'tour' && s.index === i)), { surprise: true }) }));
        break;
      case 'question':
        if(members.length===1) exerciseStep(step,body,footer,next);
        else for(const member of members) {
          const label='Câu '+member.number+' · '+member.entry.text;
          const box=details(label,'focus-exercise-part');
          const summary=box.querySelector('summary');
          const checked=()=>summary.textContent=label+(state.answers?.[member.entry.key]?.status==='submitted'?' ✓':'');
          function openQuestion() {
            if(box.querySelector('textarea')) return;
            const content=node('div'), actions=node('div','focus-part-actions');
            const advance=button('Sang câu tiếp',()=>{
              const following=members[members.indexOf(member)+1];
              if(following) navigate(hashFor(n,following)); else goNext();
            },'secondary');
            exerciseStep(member,content,actions,advance);
            actions.append(advance);
            box.append(content,actions);
            box.addEventListener('click',checked);
            box.addEventListener('input',checked);
          }
          box.addEventListener('toggle',()=>{if(box.open)openQuestion();});
          if(member===step) {box.open=true;openQuestion();}
          checked();
          body.append(box);
        }
        break;
      case 'quiz': quizStep(item, step, body, next); break;
      case 'checklist': {
        const bullets = node('ul', 'focus-checklist');
        for (const hint of ['Kiểm tra chia động từ, mạo từ, giống và số.', 'Câu có tự nhiên và hợp tình huống du lịch?',
          'Có thông tin lịch sử, giá hoặc thời gian cần xác minh?']) bullets.append(node('li', '', hint));
        body.append(bullets);
        break;
      }
      default:
        for(const member of members) {
          const section=node('section','focus-reading-part');
          section.dataset.memberKey=member.key;
          section.tabIndex=-1;
          if(members.length>1 && member.title!==title.textContent) section.append(node('h2','',member.title));
          section.append(member.section===0?goalView(member.blocks):prose(member.blocks));
          body.append(section);
        }
    }
    if ((n === 18 && step.section === 0) || /tháng 10\b|\bOctober\b/i.test(body.textContent)) {
      const notice = node('p', 'focus-hint', 'Lịch gốc, chỉ tham khảo. Lộ trình cấp tốc xem ');
      notice.append(link('trang chủ', '#tour-ha-noi-3012/lich'));
      body.append(notice);
    }
    if (!saved) msg.textContent = 'Chưa lưu được vị trí học trên thiết bị này.';
    footer.append(next);
    article.append(body, msg);
    shell.append(info, article);
    const tools = lessonTools(item, plan, step, source);
    if (tools) shell.append(tools);
    shell.append(footer);
    root.append(shell);
    // Direct links and older saved addresses land on the exact part within their page.
    if(location.hash.endsWith('/'+step.key) && members.length>1) {
      const target=step.kind==='blocks'?body.querySelector('[data-member-key="'+step.key+'"]'):
        step.kind==='question'?body.querySelector('textarea'):step.kind==='quiz'?body.querySelector('fieldset'):body.querySelector('.focus-vocab-flip');
      if(target) {
        if(step.kind==='quiz') target.tabIndex=-1;
        target.dataset.hashTarget=step.key;
        target.focus({preventScroll:true});
      }
    } else if (focus) title.focus({ preventScroll: true });
  }

  const routes = {
    '#lo-trinh': showHome,
    '#tour-ha-noi-3012': window.HanoiRoadmap.show,
    '#luyen-viet': () => {
      const panel = node('section', 'focus-home');
      panel.append(node('h1', '', 'Luyện viết đoạn'),
        node('p', '', 'Viết một đoạn tự do hoặc thử giới thiệu mình với đoàn khách Ý. Khi bạn dừng gõ, góp ý cho từng câu sẽ hiện bên dưới.'),
        window.StudyAnswers.freeWriting(), link('Mở sổ viết ngắn và dài', '#viet', 'focus-sheet-link'));
      root.append(panel);
    },
    '#danh-muc': showHome,
    '#kiem-tra-hang-ngay': window.DailyReview.show,
    '#on-tap': () => { window.LearningPlus.srsView(); root.prepend(window.HanoiCalendar.banner()); }, '#tien-do': progressView,
    '#so-tay': notes, '#ke-hoach': () => { plan(); root.prepend(window.HanoiCalendar.banner()); }, '#cap-do': window.LearningPlus.readiness,
    '#diem-den': window.LearningPlus.trips, '#tot-nghiep': window.LearningPlus.capstones,
    '#sao-luu': window.LearningPlus.backup, '#lich-on': reviews, '#so-loi': errors
  };
  const lessonRoute = /^#bai\/I(\d+)(?:\/(\d+|tong-ket)(?:\/([a-z0-9-]+))?)?$/;
  const quizRoute = /^#quiz\/I(\d+)$/;
  function navigate(hash, data = null) {
    if (hash !== location.hash) history.pushState(data, '', hash);
    showRoute(true);
  }
  function showRoute(focus) {
    const hash = location.hash;
    const studio = !hash || window.Studio.matches(hash);
    document.body.classList.toggle('in-studio', studio);
    window.Studio.leave();
    window.Studio.markNav(hash);
    if(studio){
      window.HanoiRoadmap.dispose();
      window.ItalianPronunciation.dispose();
      window.ItalianAIGrader.dispose();
      window.speechSynthesis?.cancel();
      if(moreSheet.open) moreSheet.close();
      root.className='';
      root.replaceChildren();
      window.Studio.show(hash);
      window.scrollTo(0,0);
      if(focus){const h=root.querySelector('h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
      return;
    }
    const hanoi=hash==='#tour-ha-noi-3012' || hash.startsWith('#tour-ha-noi-3012/');
    if(hanoi && root.querySelector('.hanoi-course')){
      window.speechSynthesis?.cancel();
      window.HanoiRoadmap.route(hash,focus);return;
    }
    window.HanoiRoadmap.dispose();
    const lesson = lessonRoute.exec(hash), quiz = quizRoute.exec(hash);
    const tour = hash === '#tour-ca-ngay', item = byNumber.get(Number(tour ? 58 : lesson?.[1] ?? quiz?.[1]));
    window.ItalianPronunciation.dispose();
    window.ItalianAIGrader?.dispose();
    window.speechSynthesis?.cancel();
    if (moreSheet.open) moreSheet.close();
    const selectedTab = hanoi ? 3 : item || !Object.hasOwn(routes, hash) || ['#lo-trinh', '#danh-muc'].includes(hash) ? 0 :
      hash === '#on-tap' ? 1 : hash === '#so-loi' ? 2 : 3;
    bottomTabs.forEach((tab, i) => {
      if (i === selectedTab) tab.setAttribute('aria-current', 'page');
      else tab.removeAttribute('aria-current');
    });
    root.replaceChildren();
    root.classList.toggle('in-focus', Boolean(item) || !hash || ['#lo-trinh', '#danh-muc'].includes(hash));
    root.classList.toggle('in-lesson', Boolean(item));
    if (item) {
      current = lessons.indexOf(item);
      const plan = planFor(item), section = lesson?.[2], key = lesson?.[3];
      if (section === 'tong-ket') summary(item, plan);
      else {
        const all = [...plan.steps, ...plan.extras];
        let step;
        if (tour || quiz) step = plan.steps.find(s => s.kind === (tour ? 'tour' : 'quiz'));
        else if (section !== undefined) {
          const group = all.filter(s => s.section === Number(section));
          step = group.find(s => s.key === key) ?? group[0];
        }
        step ||= isDone(item.number) ? plan.steps[0] : resume(item, plan);
        reader(item, plan, step, focus);
      }
    } else if(hanoi)window.HanoiRoadmap.show(hash);
    else (routes[hash] || showHome)();
    const target=root.querySelector('[data-hash-target]');
    if(target) target.scrollIntoView({block:'nearest'}); else window.scrollTo(0, 0);
    if (hash === '#danh-muc') root.querySelector('.focus-catalog')?.scrollIntoView({ block: 'start' });
    if (focus && !root.querySelector('.focus-card h1')) {
      const heading = hash === '#danh-muc' ? root.querySelector('[role="tab"][aria-selected="true"]') : root.querySelector('h1, h2');
      if (heading) {
        if (hash !== '#danh-muc') heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  }
  function header() {
    const bar = node('div', 'study-header-inner focus-header');
    const brand = link('', '#studio', 'study-brand');
    const mark = node('span', 'study-brand-mark', 'it');
    mark.setAttribute('aria-hidden', 'true');
    brand.append(mark, node('strong', '', 'Italiano Master'));
    bar.append(brand);
    document.querySelector('.site-header').append(bar);

    const nav = node('nav', 'focus-bottom-nav');
    nav.setAttribute('aria-label', 'Điều hướng chính');
    const links = [['Học', '#lo-trinh', '▤'], ['Ôn tập', '#on-tap', '↻'], ['Lỗi của tôi', '#so-loi', '✎']];
    bottomTabs = links.map(([name, href, icon]) => navTab(link('', href, 'focus-nav-tab'), name, icon));
    moreSheet = node('dialog', 'focus-more-sheet');
    moreSheet.id = 'focus-more-sheet';
    moreSheet.setAttribute('aria-labelledby', 'focus-more-title');
    const more = navTab(button('', () => {
      moreSheet.showModal();
      more.setAttribute('aria-expanded', 'true');
    }, 'focus-nav-tab'), 'Thêm', '⋯');
    more.setAttribute('aria-controls', moreSheet.id);
    more.setAttribute('aria-expanded', 'false');
    more.setAttribute('aria-haspopup', 'dialog');
    bottomTabs.push(more);
    nav.append(...bottomTabs);

    const top = node('div', 'focus-sheet-header');
    const title = node('h2', '', 'Thêm');
    title.id = 'focus-more-title';
    top.append(title, button('Đóng', () => moreSheet.close(), 'secondary'));
    const menu = node('div', 'focus-sheet-links');
    for (const [name, href] of [
      ['Góc học tập', '#studio'], ['Sổ bài đã nộp', '#nhat-ky'], ['Luyện viết đoạn', '#luyen-viet'], ['Sổ luyện viết cá nhân', '#viet'],
      ['Đọc liền · Tour Hà Nội', window.HanoiContinuous.path], ['City tour · 9 chặng', '#tour-ha-noi-3012'],
      ['Đón khách sân bay', '#tour-ha-noi-3012/don-khach'], ['Nhắc đọc lại', '#tour-ha-noi-3012/doc-lai'],
      ['Kiểm tra bài đã học', '#kiem-tra-hang-ngay'], ['Lịch ôn D1–D30', '#lich-on'],
      ['Danh mục bài học', '#danh-muc'], ['Tiến độ', '#tien-do'],
      ['Sao lưu và khôi phục', '#sao-luu'], ['Kế hoạch và phương pháp', '#ke-hoach'],
      ['Sổ tay', '#so-tay'], ['Mốc ứng dụng thực tế', '#cap-do'],
      ['Điểm đến Việt Nam', '#diem-den'], ['Dự án tốt nghiệp', '#tot-nghiep']
    ]) menu.append(link(name, href, 'focus-sheet-link'));
    moreSheet.append(top, menu);
    moreSheet.addEventListener('close', () => more.setAttribute('aria-expanded', 'false'));
    moreSheet.addEventListener('click', event => {
      if (event.target === moreSheet && (event.clientY < moreSheet.getBoundingClientRect().top ||
        event.clientX < moreSheet.offsetLeft || event.clientX > moreSheet.offsetLeft + moreSheet.offsetWidth)) moreSheet.close();
    });
    document.body.append(nav, moreSheet);
    document.addEventListener('click', event => {
      const a = event.target.closest('a[href^="#"]');
      if (!a || event.defaultPrevented || !plainClick(event)) return;
      const h = a.getAttribute('href');
      if (!Object.hasOwn(routes, h) && !h.startsWith('#tour-ha-noi-3012/') && !lessonRoute.test(h) && !quizRoute.test(h) && h !== '#tour-ca-ngay') return;
      event.preventDefault();
      navigate(h);
    });
  }

  function navTab(element, name, icon) {
    const mark = node('span', 'focus-nav-icon', icon);
    mark.setAttribute('aria-hidden', 'true');
    element.setAttribute('aria-label', name);
    element.append(mark, node('span', '', name));
    return element;
  }

  window.GuidedStudy = { hasExercises: window.LessonSteps.hasExercises };
  window.home = () => navigate('#lo-trinh');
  window.openLesson = (index, section) => {
    const item = lessons[index];
    if (item) navigate(hashFor(item.number) + (Number.isInteger(section) ? '/' + section : ''));
  };
  window.addEventListener('italiano-progress-restored', () => {
    localUI.clear();
    try {
      for (const key of Object.keys(localStorage)) if (key.startsWith(uiPrefix)) localStorage.removeItem(key);
    } catch { /* Device storage can be disabled. */ }
  });
  header();
  window.Studio.navigation();
  window.addEventListener('hashchange', () => showRoute(true));
  showRoute(false);
})();
