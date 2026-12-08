/* Per-question drafts use the original lesson, section, and block keys. */
(function () {
  'use strict';

  const codeApp = typeof all !== 'undefined';
  const listTypes = new Set(['number', 'List Number', 'bullet', 'List Bullet']);
  const textTypes = new Set(['text', 'Normal', 'Paragraph']);

  function store(key, text, status, review) {
    state.answers ||= {};
    const previous=state.answers[key];
    const answer={...previous,text,status,updated:new Date().toISOString()};
    if(previous?.text!==text) delete answer.review;
    if(review) answer.review=review;
    state.answers[key]=answer;
    try {
      save();
      return true;
    } catch {
      return false;
    }
  }

  function buildAnswer(key, label, ctx, fixed) {
    const box = document.createElement('div');
    box.className = 'inline-answer';
    const fieldId = 'ans-' + key.replace(/[^a-zA-Z0-9]/g, '-');
    box.innerHTML = '<label for="' + fieldId + '"><span class="answer-label"></span> <span class="answer-status"></span></label>' +
      '<textarea id="' + fieldId + '" rows="3" placeholder="Viết câu trả lời của bạn"></textarea>' +
      '<div class="answer-actions"><button type="button" class="secondary submit-answer">Đánh dấu đã làm</button>' +
      '<small class="save-status" aria-live="polite"></small></div>';

    const field = box.querySelector('textarea');
    box.querySelector('.answer-label').textContent = label;
    field.setAttribute('aria-label', /^Câu /.test(label) ? 'Trả lời câu ' + label.slice(4) : label);
    if (ctx?.mode === 'paragraph') {
      field.rows = 7;
      field.placeholder = 'Viết hoặc dán đoạn tiếng Ý của bạn…';
    }
    if (ctx) field.lang = 'it';
    field.spellcheck = !codeApp;
    const badge = box.querySelector('.answer-status');
    const hint = box.querySelector('.save-status');
    const update = () => {
      const answer = state.answers?.[key];
      badge.textContent = answer?.status === 'submitted' ? 'Đã làm' : answer?.text?.trim() ? 'Bản nháp' : '';
    };
    field.value = state.answers?.[key]?.text || '';
    update();
    field.addEventListener('input', () => {
      hint.textContent = store(key, field.value, 'draft') ?
        'Đã lưu bản nháp' : 'Không lưu được bản nháp trên thiết bị này.';
      update();
    });
    const submit=box.querySelector('.submit-answer');
    if(codeApp || !ctx || fixed) submit.addEventListener('click', () => {
      if (!field.value.trim()) {
        hint.textContent = 'Hãy nhập câu trả lời trước.';
        field.focus();
        return;
      }
      hint.textContent = store(key, field.value, 'submitted') ?
        'Đã lưu trên thiết bị này' : 'Không lưu được trên thiết bị này.';
      update();
    });
    if(ctx && !codeApp){
      const check=fixed?document.createElement('button'):submit;
      check.type='button';check.textContent='Kiểm tra bài';check.classList.add('secondary','check-italian');
      if(fixed)submit.after(check);
      window.ItalianCheckerUI.attach(box,field,check,key,ctx,review=>{
        const saved=store(key,field.value,'submitted',review);update();
        hint.textContent=saved?'Đã lưu bài và nhận xét.':'Chưa lưu được bài trên thiết bị này.';
        return saved;
      });
    }
    return box;
  }

  function showSavedAnswers(card, prefixes, rendered) {
    const previous = Object.entries(state.answers || {}).filter(([key, answer]) =>
      prefixes.some(prefix => key.startsWith(prefix)) && !rendered.has(key) && answer?.text?.trim());
    if (!previous.length) return;

    const archive = document.createElement('details');
    archive.className = 'optional-notes';
    archive.innerHTML = '<summary>Câu trả lời đã lưu trước đây (' + previous.length + ')</summary>';
    previous.forEach(([, answer], index) => {
      const label = document.createElement('label');
      label.textContent = 'Bài đã lưu ' + (index + 1);
      const field = document.createElement('textarea');
      field.readOnly = true;
      field.value = answer.text;
      label.append(field);
      archive.append(label);
    });
    card.append(archive);
  }

  function numberedParts(text) {
    const markers = [...text.matchAll(/(?:^|\s)(\d{1,2})\)\s*/g)];
    return markers.map((marker, i) => ({
      number: Number(marker[1]),
      text: text.slice(marker.index + marker[0].length, markers[i + 1]?.index).trim(),
      start: marker.index
    }));
  }

  // Keep the exact keys produced by the section reader, including paragraph sub-indices.
  function describe(item, section, index) {
    const source = item.sections[section], block = source.blocks[index], text = block.text?.trim();
    if (!text || /^https?:\/\//.test(text) || /https:\/\/(?:www\.)?(?:youtube\.com|youtu\.be)\//.test(text)) return;
    const key = 'q:' + (codeApp ? item.id : 'I' + item.number) + ':s' + section + ':b' + index;
    if (listTypes.has(block.type)) {
      if (!codeApp && /^16\. Economia/.test(source.title) && block.type !== 'number') return;
      return { entries: [{ key, text }] };
    }
    if (!textTypes.has(block.type)) return;
    const parts = numberedParts(text);
    if (parts.length > 1) return {
      intro: text.slice(0, parts[0].start).trim(),
      entries: parts.map((part, i) => ({ key: key + ':p' + i, text: part.text, ordinal: part.number }))
    };
    if ((!codeApp && /^9\. Esercizi/.test(source.title)) || /^(?:hãy |viết |dịch |lập |tạo |vẽ |mô tả |liệt kê |so sánh |nêu |sửa:|ghi âm |tập |bài viết:|write |create |add |implement |run |test |fix |explain )|\bBài viết:/i.test(text)) {
      return { entries: [{ key: key + ':p0', text }] };
    }
  }

  function question(entry, number, step, lesson) {
    const wrap = document.createElement('div');
    wrap.className = 'study-question';
    const prompt = document.createElement('p');
    prompt.className = 'question-prompt';
    prompt.textContent = entry.text;
    const ctx=!codeApp && window.ItalianCheckerUI?.context(entry,step,lesson ?? Number(/^q:I(\d+)/.exec(entry.key)?.[1]));
    const answer=buildAnswer(entry.key,'Câu ' + number,ctx,!!step?.reference?.accepted?.length);
    const field = answer.querySelector('textarea');
    prompt.id = field.id + '-prompt';
    field.setAttribute('aria-describedby', prompt.id);
    wrap.append(prompt, answer);
    return wrap;
  }

  function archive(card, item, section, rendered) {
    const suffix = (codeApp ? item.id : 'I' + item.number) + ':s' + section + ':';
    showSavedAnswers(card, ['q:' + suffix, 'extra:' + suffix], rendered);
  }

  function addQuestions(card, item, section) {
    const keys = new Set();
    if (window.GuidedStudy.hasExercises(item, section)) {
      const plan=!codeApp && window.LessonSteps?.make(item);
      const byKey=new Map((plan?[...plan.steps,...plan.extras]:[]).filter(s=>s.entry).map(s=>[s.entry.key,s]));
      for (const node of card.querySelectorAll(':scope > [data-block-index]')) {
        const group = describe(item, section, Number(node.dataset.blockIndex));
        if (!group) continue;
        const replacement = document.createDocumentFragment();
        if (group.intro) {
          const intro = document.createElement('p');
          intro.textContent = group.intro;
          replacement.append(intro);
        }
        group.entries.forEach(entry => {
          keys.add(entry.key);
          replacement.append(question(entry,keys.size,byKey.get(entry.key),item.number));
        });
        node.replaceWith(replacement);
      }
    }
    archive(card, item, section, keys);
  }

  function freeWriting() {
    return buildAnswer('writing:it:free', 'Đoạn tiếng Ý của bạn', {mode:'paragraph', model:[], vocab:[]}, false);
  }

  window.StudyAnswers = { render: addQuestions, describe, question, archive, numberedParts, freeWriting };

  if (!codeApp) {
    const originalNotes = notes;
    notes = function () {
      originalNotes();
      const oldEntries = Object.entries(state.notes || {}).filter(([key, value]) =>
        /^lesson-(?:1[9]|2\d|3[0-8])-\d+$/.test(key) && String(value || '').trim());
      if (!oldEntries.length) return;
      const archive = document.createElement('details');
      archive.className = 'optional-notes';
      archive.innerHTML = '<summary>Ghi chú theo số bài cũ 19–38 (' + oldEntries.length + ')</summary>' +
        '<p class="muted">Các bài tháng 11 và 12 từng trùng số. Hãy kiểm tra nội dung ghi chú trước khi sao chép sang bài tương ứng.</p>';
      for (const [key, value] of oldEntries) {
        const label = document.createElement('label');
        label.textContent = key;
        const field = document.createElement('textarea');
        field.readOnly = true;
        field.value = String(value);
        label.append(field);
        archive.append(label);
      }
      root.append(archive);
    };
  }
})();
