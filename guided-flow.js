/* Italian learner navigation. Lesson content and saved work use their original IDs. */
(function () {
  'use strict';

  const { sprint, stages, label, make, matchesAnswer } = window.LessonSteps;
  const byNumber = new Map(lessons.map(item => [item.number, item]));
  const priority = sprint.flatMap(group => group.lessons).filter(n => byNumber.has(n));
  const prioritySet = new Set(priority);
  const sequence = [...priority, ...lessons.map(item => item.number).filter(n => !prioritySet.has(n))];
  const extraTopics = [
    ['Giao tiếp và ngữ pháp', 1, 14], ['Dẫn tour và thuyết minh', 15, 28],
    ['Đặt tour, email và SEO', 29, 38], ['Ứng biến và portfolio', 39, 58]
  ];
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
  const plainClick = e => e.button === 0 && !e.altKey && !e.shiftKey && !e.ctrlKey && !e.metaKey;
  const hashFor = (n, step) => '#bai/I' + n + (step ? '/' + step.section + '/' + step.key : '');
  const summaryHash = n => '#bai/I' + n + '/tong-ket';
  const normalize = s => s.toLocaleLowerCase('vi').normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/đ/g, 'd').trim();
  const meterLabel = (n, total) => n + ' / ' + total;
  const localUI = new Map();
  let cachedLesson, cachedPlan, toolsMenu;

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

  function lessonRow(n) {
    const item = byNumber.get(n), stateText = statusOf(n);
    const row = link('', hashFor(n), 'focus-row');
    row.dataset.lessonId = 'I' + n;
    const mark = node('span', 'focus-row-number', isDone(n) ? '✓' : String(n));
    mark.setAttribute('aria-hidden', 'true');
    const name = node('span', 'focus-row-name');
    name.append(node('small', '', 'Bài ' + n + (prioritySet.has(n) ? ' · Cấp tốc' : '')),
      node('strong', '', item.title));
    row.append(mark, name, node('span', 'focus-row-status', stateText));
    row.dataset.status = isDone(n) ? 'done' : stateText === 'Đang học' ? 'active' : 'new';
    return row;
  }

  function catalog() {
    const catalog = details('Danh mục bài học', 'focus-catalog');
    const head = catalog.querySelector('summary');
    head.append(node('small', '', lessons.length + ' bài'));
    const body = node('div', 'focus-catalog-body');
    const field = node('input');
    field.type = 'search';
    field.id = 'lesson-search';
    field.placeholder = 'Tên chủ đề hoặc số bài';
    const caption = node('label', '', 'Tìm bài học');
    caption.htmlFor = field.id;
    const output = node('div', 'focus-groups'), announcement = statusLine();
    const groups = sprint.map((g, i) => ({ name: 'Chặng ' + (i + 1) + ' · ' + g.title, ids: g.lessons, dates: g.dates, fast: true }));
    for (const [name, first, last] of extraTopics) {
      const ids = sequence.filter(n => !prioritySet.has(n) && n >= first && n <= last);
      if (ids.length) groups.push({ name, ids, fast: false });
    }
    function draw() {
      output.replaceChildren();
      const q = normalize(field.value);
      const number = /^(?:bai\s*|i)?(\d+)$/.exec(q);
      let count = 0, lastGroup;
      for (const group of groups) {
        const ids = group.ids.filter(n => byNumber.has(n) && (!q || (number ? n === Number(number[1]) :
          normalize(group.name + ' ' + byNumber.get(n).title + (group.fast ? ' cấp tốc' : '')).includes(q))));
        if (!ids.length) continue;
        count += ids.length;
        if (lastGroup !== group.fast) {
          output.append(node('h3', 'focus-group-heading', group.fast ? 'Lộ trình cấp tốc' : 'Các bài mở rộng'));
          lastGroup = group.fast;
        }
        const box = details(group.name, 'focus-group');
        box.querySelector('summary').append(node('small', '', meterLabel(group.ids.filter(isDone).length, group.ids.length) + ' đã xong'));
        box.open = Boolean(q);
        if (group.dates) box.append(node('p', 'focus-group-dates', group.dates));
        ids.forEach(n => box.append(lessonRow(n)));
        output.append(box);
      }
      announcement.textContent = q ? (count ? count + ' bài phù hợp.' : 'Chưa tìm thấy bài phù hợp.') : '';
    }
    field.addEventListener('input', draw);
    body.append(caption, field, announcement, output);
    catalog.append(body);
    draw();
    return catalog;
  }

  function showHome() {
    const n = currentNumber(), item = byNumber.get(n), g = groupOf(n);
    const finished = sequence.every(isDone), continuing = Boolean(state.started[n] || state.reading?.id === 'I' + n);
    const fast = g >= 0, plan = planFor(item), start = finished ? plan.steps[0] : resume(item, plan);
    const shell = node('div', 'focus-home');
    const course = node('div', 'focus-path-header');
    course.append(node('p', 'focus-eyebrow', 'Lộ trình tiếng Ý'),
      node('h1', '', fast ? 'Đón khách và dẫn tour' : 'Học tiếp chương trình mở rộng'));
    const strip = node('div', 'focus-course-strip');
    const overall = priority.filter(isDone).length;
    strip.append(node('span', '', 'Tiến độ cấp tốc'), node('strong', '', overall + ' / ' + priority.length + ' bài'));
    const segments = node('div', 'focus-segments');
    segments.setAttribute('aria-hidden', 'true');
    for (const group of sprint) {
      segments.append(progress(group.lessons.filter(isDone).length, group.lessons.length, group.title));
    }
    course.append(strip, segments);
    const card = node('section', 'focus-current');
    const tags = node('div', 'focus-tags');
    if (fast) tags.append(chip('Cấp tốc'));
    tags.append(node('span', '', 'Bài ' + n + ' · ' + (finished ? 'Ôn lại' : continuing ? 'Đang học' : 'Bài hiện tại')));
    const title = node('h2', '', item.title);
    if (n <= 18 && !/[ăâđêôơưãĩõũạ-ỹ]/iu.test(item.title.normalize('NFC'))) title.lang = 'it';
    const goal = item.sections[0].blocks.find(b => b.text && !b.text.startsWith('Nắm chủ đề'))?.text;
    card.append(tags, title);
    if (goal) card.append(node('p', 'focus-goal', goal));
    const meta = node('p', 'focus-resume-line', continuing && !finished
      ? stages[start.stage] + ' · Bước ' + (plan.steps.indexOf(start) + 1) + ' / ' + plan.steps.length
      : fast ? 'Chặng ' + (g + 1) + ' · ' + sprint[g].title : 'Chương trình mở rộng');
    const cta = link('Tiếp tục', hashFor(n, start), 'study-primary focus-cta');
    card.append(meta, cta);
    shell.append(course, card, catalog());
    root.append(shell);
  }

  function sourceList(sources) {
    const box = details('Nguồn tham khảo');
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
  function prose(blocks) {
    const el = node('div', 'study-prose');
    el.innerHTML = renderBlocks(blocks);
    el.querySelectorAll('[data-block-index]').forEach(child => {
      const lang = blocks[Number(child.dataset.blockIndex)]?.lang;
      if (lang) child.lang = lang;
    });
    el.querySelectorAll('.tablewrap').forEach(table => {
      table.tabIndex = 0;
      table.setAttribute('aria-label', 'Bảng trong bài học');
    });
    return el;
  }
  function notesFor(item, section, plan) {
    const box = details('Ghi chú theo mục');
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
    transcript.append(prose(source.blocks));
    box.append(actions, status, transcript);
    return box;
  }
  function vocab(step) {
    const box = node('dl', 'focus-vocab');
    step.row.forEach((word, i) => {
      const term = node('dt', '', step.headers[i] || '');
      const meaning = node('dd', '', word);
      if (i !== 1) meaning.lang = 'it';
      box.append(term, meaning);
    });
    return box;
  }

  function contents(item, plan, step) {
    const box = details('Mục lục bài và tài liệu', 'focus-disclosure focus-toc');
    const all = [...plan.steps, ...plan.extras];
    [...stages, 'Tài liệu và bài luyện thêm'].forEach((name, i) => {
      const stage = i === stages.length ? -1 : i, links = all.filter(s => s.stage === stage);
      if (!links.length) return;
      const group = details(name, 'focus-toc-group');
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
    const widget = window.StudyAnswers.question(step.entry, step.number);
    const field = widget.querySelector('textarea');
    const check = widget.querySelector('.submit-answer');
    const status = statusLine(), reference = step.reference;
    const ref = node('div', 'focus-model');
    const checkLabel = reference?.accepted ? 'Kiểm tra' : reference ? 'Đối chiếu' : 'Lưu câu trả lời';
    const skip = button('Để sau', () => next.click(), 'focus-text-button');
    check.textContent = checkLabel;
    check.className = 'study-primary focus-cta submit-answer';
    footer.append(skip, check);
    function show(graded) {
      check.hidden = graded;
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
      } else if (reference?.blocks?.length) {
        status.textContent = 'Hãy so câu trả lời của bạn với mẫu trong bài.';
        ref.append(prose(reference.blocks));
      } else {
        status.textContent = 'Đã ghi nhận câu trả lời. Tự kiểm tra cách diễn đạt và mức độ phù hợp với tình huống.';
      }
    }
    check.addEventListener('click', () => {
      if (field.value.trim() && state.answers?.[step.entry.key]?.status === 'submitted') {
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
    if (keys.length) stat('Câu đã nộp', meterLabel(submitted, keys.length));
    stat('Quiz kiến thức nền', quiz ? meterLabel(quiz.score, quiz.total) + ' đúng' : 'Chưa có kết quả');
    const speech = window.ItalianPronunciation.progress(n);
    const tour = window.ItalianTourDay.progress(n);
    card.append(scores);
    if (speech) card.append(node('p', 'focus-hint', speech));
    if (tour) card.append(node('p', 'focus-hint', tour));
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

  function reader(item, plan, step, focus) {
    const n = item.number, supplementary = step.stage < 0;
    const list = supplementary ? plan.extras.filter(s => s.section === step.section) : plan.steps;
    const index = list.indexOf(step), nextStep = list[index + 1], saved = remember(item, step);
    const shell = node('div', 'focus-reader');
    const info = node('div', 'focus-reader-info');
    const heading = node('div', 'focus-mini-title');
    heading.append(node('strong', '', 'Bài ' + n), node('span', '', item.title));
    if (prioritySet.has(n)) heading.append(chip('Cấp tốc'));
    const counter = node('div', 'focus-counter');
    counter.append(node('span', '', supplementary ? 'Tài liệu bổ sung' : stages[step.stage]),
      node('span', '', 'Bước ' + (index + 1) + ' / ' + list.length));
    info.append(heading, counter, progress(index + 1, list.length, 'Vị trí trong ' + (supplementary ? 'tài liệu' : 'bài học')));
    const article = node('article', 'focus-card');
    article.dataset.kind = step.kind;
    article.id = 'muc-' + step.section;
    const title = node('h1', '', step.title);
    title.tabIndex = -1;
    article.append(title);
    const body = node('div', 'focus-body'), footer = node('div', 'focus-footer'), msg = statusLine();
    const goNext = () => {
      if (nextStep) navigate(hashFor(n, nextStep));
      else if (supplementary) navigate(hashFor(n, resume(item, plan)));
      else complete(item, msg);
    };
    const next = button(nextStep ? 'Tiếp tục' : supplementary ? 'Về bước đang học' : 'Hoàn thành bài', goNext, 'study-primary focus-cta');
    const back = list[index - 1];
    footer.append(link(back ? 'Quay lại' : supplementary ? 'Về bài học' : 'Lộ trình',
      back ? hashFor(n, back) : supplementary ? hashFor(n, resume(item, plan)) : '#lo-trinh', 'focus-back'));
    const source = item.sections[step.section];
    switch (step.kind) {
      case 'vocab': body.append(node('p', 'focus-hint', 'Từ ' + step.ordinal + ' / ' + step.total), vocab(step)); break;
      case 'sample': body.append(listening(source)); break;
      case 'pronunciation': body.append(window.ItalianPronunciation.practicePanel(item)); break;
      case 'recorder': body.append(window.ItalianPronunciation.recorderPanel(n)); break;
      case 'rehearsal': body.append(window.ItalianTourDay.rehearsalPanel(n)); break;
      case 'tour':
        body.append(window.ItalianTourDay.practicePanel(n, { index: step.index, surprise: history.state?.surprise === true,
          choose: i => navigate(hashFor(n, plan.steps.find(s => s.kind === 'tour' && s.index === i)), { surprise: true }) }));
        break;
      case 'question': exerciseStep(step, body, footer, next); break;
      case 'quiz': quizStep(item, step, body, next); break;
      case 'checklist': {
        const bullets = node('ul', 'focus-checklist');
        for (const hint of ['Kiểm tra chia động từ, mạo từ, giống và số.', 'Câu có tự nhiên và hợp tình huống du lịch?',
          'Có thông tin lịch sử, giá hoặc thời gian cần xác minh?']) bullets.append(node('li', '', hint));
        body.append(bullets);
        break;
      }
      default: body.append(prose(step.blocks));
    }
    if ((n === 18 && step.section === 0) || /tháng 10\b|\bOctober\b/i.test(body.textContent)) {
      const notice = node('p', 'focus-hint', 'Lịch gốc, chỉ tham khảo. Lộ trình cấp tốc xem ');
      notice.append(link('trang chủ', '#lo-trinh'));
      body.append(notice);
    }
    if (!saved) msg.textContent = 'Chưa lưu được vị trí học trên thiết bị này.';
    footer.append(next);
    article.append(body, msg);
    const tools = node('div', 'focus-lesson-tools');
    tools.append(contents(item, plan, step), notesFor(item, step.section, plan));
    if (source.sources?.length) tools.append(sourceList(source.sources));
    shell.append(info, article, tools, footer);
    root.append(shell);
    if (focus) title.focus({ preventScroll: true });
  }

  const routes = {
    '#lo-trinh': showHome,
    '#danh-muc': () => { showHome(); const d = root.querySelector('.focus-catalog'); d.open = true; d.scrollIntoView(); },
    '#kiem-tra-hang-ngay': window.DailyReview.show,
    '#on-tap': window.LearningPlus.srsView, '#tien-do': progressView,
    '#so-tay': notes, '#ke-hoach': plan, '#cap-do': window.LearningPlus.readiness,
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
    const lesson = lessonRoute.exec(hash), quiz = quizRoute.exec(hash);
    const tour = hash === '#tour-ca-ngay', item = byNumber.get(Number(tour ? 58 : lesson?.[1] ?? quiz?.[1]));
    window.ItalianPronunciation.dispose();
    window.speechSynthesis?.cancel();
    toolsMenu.open = false;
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
    } else (routes[hash] || showHome)();
    window.scrollTo(0, 0);
    if (hash === '#danh-muc') root.querySelector('.focus-catalog > summary')?.scrollIntoView({ block: 'start' });
    if (focus && !root.querySelector('.focus-card h1')) {
      const heading = hash === '#danh-muc' ? root.querySelector('.focus-catalog > summary') : root.querySelector('h1, h2');
      if (heading) {
        if (heading.tagName !== 'SUMMARY') heading.tabIndex = -1;
        heading.focus({ preventScroll: true });
      }
    }
  }
  function header() {
    const bar = node('div', 'study-header-inner focus-header');
    const brand = link('', '#lo-trinh', 'study-brand');
    const mark = node('span', 'study-brand-mark', 'it');
    mark.setAttribute('aria-hidden', 'true');
    brand.append(mark, node('strong', '', 'Italiano Master'));
    toolsMenu = details('Công cụ', 'study-menu');
    const menu = node('nav', 'study-menu-links');
    menu.setAttribute('aria-label', 'Điều hướng và công cụ học');
    for (const [name, href] of [
      ['Lộ trình cấp tốc', '#lo-trinh'], ['Danh mục bài học', '#danh-muc'], ['Ôn tập từ vựng', '#on-tap'],
      ['Kiểm tra bài đã học', '#kiem-tra-hang-ngay'], ['Tiến độ', '#tien-do'], ['Lịch ôn D1–D30', '#lich-on'],
      ['Sổ lỗi tiếng Ý', '#so-loi'], ['Kế hoạch và phương pháp', '#ke-hoach'], ['Sổ tay', '#so-tay'],
      ['Mốc ứng dụng thực tế', '#cap-do'], ['Điểm đến Việt Nam', '#diem-den'], ['Dự án tốt nghiệp', '#tot-nghiep'],
      ['Sao lưu', '#sao-luu']
    ]) menu.append(link(name, href, 'study-menu-link'));
    toolsMenu.append(menu);
    bar.append(brand, toolsMenu);
    document.querySelector('.site-header').append(bar);
    document.addEventListener('click', event => {
      if (!toolsMenu.contains(event.target)) toolsMenu.open = false;
      const a = event.target.closest('a[href^="#"]');
      if (!a || event.defaultPrevented || !plainClick(event)) return;
      const h = a.getAttribute('href');
      if (!Object.hasOwn(routes, h) && !lessonRoute.test(h) && !quizRoute.test(h) && h !== '#tour-ca-ngay') return;
      event.preventDefault();
      navigate(h);
    });
    toolsMenu.addEventListener('keydown', e => {
      if (e.key === 'Escape') { toolsMenu.open = false; toolsMenu.querySelector('summary').focus(); }
    });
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
  window.addEventListener('hashchange', () => showRoute(true));
  showRoute(false);
})();
