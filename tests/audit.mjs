import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const runtime = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const { chromium } = require(runtime ? join(runtime, 'playwright') : 'playwright');
const root = fileURLToPath(new URL('..', import.meta.url));
const through = Number(/^T([1-5])$/.exec(process.argv[2] ?? 'T5')?.[1]);
assert(through, 'Chạy node tests/audit.mjs [T1|T2|T3|T4|T5]');

const server = spawn('python3', ['-u', '-m', 'http.server', '0', '--bind', '127.0.0.1', '--directory', root], {
  stdio: ['ignore', 'pipe', 'ignore']
});
let browser;
try {
  const [address] = await once(server.stdout, 'data');
  const port = /port (\d+)/.exec(address.toString())?.[1];
  assert(port, 'Không tìm được cổng HTTP');
  const base = 'http://127.0.0.1:' + port + '/';
  browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, timezoneId: 'Asia/Ho_Chi_Minh' });
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.clock.setFixedTime(new Date('2026-12-01T00:30:00+07:00'));
  const go = hash => page.goto(base + hash, { waitUntil: 'load' });
  await go('#bai/I1');
  const card = page.locator('.focus-card');

  async function check(label, run) {
    try {
      const detail = await run();
      console.log('PASS ' + label + (detail ? ' · ' + detail : ''));
    } catch (error) {
      process.exitCode = 1;
      console.error('FAIL ' + label + ' · ' + error.message.split('\n')[0]);
    }
  }

  await check('T1 ngày địa phương và lịch ôn', async () => {
    assert.equal(await page.evaluate(() => state.started[1]), '2026-12-01');
    await go('#so-loi');
    await page.locator('#wrong').fill('Sono un guida');
    await page.locator('#right').fill('Sono una guida');
    await page.getByRole('button', { name: 'Lưu lỗi', exact: true }).click();
    assert.equal(await page.evaluate(() => state.errors[0].date), '2026-12-01');
    await go('#on-tap');
    await page.getByRole('button', { name: 'Nhớ', exact: true }).first().click();
    const review = await page.evaluate(() => state.lpReview['I1-v1']);
    assert.equal(review.last, '2026-12-01');
    assert.equal(review.due, '2026-12-02');
  });

  if (through >= 2) await check('T2 quiz riêng theo bài và tương thích dữ liệu cũ', async () => {
    const banks = await page.evaluate(() => lessons.map(item => LearningPlus.quizQuestions(item)));
    assert(banks.every(questions => questions.length === 3), 'Mỗi bài phải có đúng ba câu');
    const all = banks.flat();
    const distinct = new Set(all.map(question => question.q));
    assert(distinct.size >= 150, distinct.size + ' câu hỏi riêng');
    const distribution = [0, 0, 0, 0];
    for (const { q, options, correct, explain } of all) {
      assert(q.trim() && explain.trim() && options.length === 4);
      assert.equal(new Set(options.map(value => value.normalize('NFC').toLowerCase().trim())).size, 4);
      assert(Number.isInteger(correct) && correct >= 0 && correct <= 3);
      distribution[correct]++;
    }
    assert(distribution.every(count => count / all.length >= .20 && count / all.length <= .30), distribution.join('/'));
    await page.evaluate(() => {
      state.lpQuiz.I1 = { score: 3, total: 3, answers: [0, 0, 0] };
      localStorage.setItem('italiano-master:reader:I1-quiz', JSON.stringify({ base: '[0,0,0]', choices: [0, 0, 0] }));
      save();
    });
    await go('#quiz/I1');
    assert.equal(await card.locator('input:checked').count(), 0, 'Đã dùng lại lựa chọn của quiz cũ');
    for (const [i, question] of banks[0].entries()) {
      await card.getByRole('radio').nth(question.correct).check();
      if (i < 2) await page.getByRole('button', { name: 'Tiếp tục', exact: true }).click();
    }
    const result = await page.evaluate(() => state.lpQuiz.I1);
    assert(result.signature && result.score === 3);
    await page.reload();
    assert.equal(await card.locator('input:checked').count(), 1, 'Mất lựa chọn đã lưu của quiz cùng chữ ký');
    assert.deepEqual(await page.evaluate(() => lessons.map(item => LearningPlus.quizQuestions(item))), banks);
    return distinct.size + ' câu, vị trí đúng ' + distribution.join('/');
  });

  if (through >= 3) await check('T3 chấp nhận đáp án tương đương', async () => {
    await go('#bai/I11/8/b3-q1');
    const field = card.locator('textarea');
    for (const answer of ['Dica pure', 'Mi dica', 'xyz']) {
      await field.fill(answer);
      await page.getByRole('button', { name: 'Kiểm tra', exact: true }).click();
      const result = card.locator('.focus-feedback[data-result]');
      assert.equal(await result.getAttribute('data-result'), answer === 'xyz' ? 'wrong' : 'right');
      assert.match(await result.innerText(), answer === 'xyz' ? /Khác đáp án mẫu/ : /^Đúng/);
    }
    const alternatives = await page.evaluate(() => {
      function accepts(number, prompt, answers) {
        const step = LessonSteps.make(lessons[number - 1]).steps.find(s => prompt.test(s.entry?.text));
        return !!step && answers.every(answer => LessonSteps.matchesAnswer(answer, step));
      }
      return [
        accepts(2, /___ stadio/, ['lo', 'uno']),
        accepts(2, /___ attrazione/, ["l'", "un’", "un’attrazione"]),
        accepts(3, /Il tour ___ alle nove/, ['inizia', 'comincia']),
        accepts(8, /Ieri ___ il museo/, ['ho visitato', 'abbiamo visitato', 'hanno visitato', 'ha visitato', 'avete visitato']),
        accepts(15, /Il pranzo non è ___/, ['incluso', 'compreso']),
      ];
    });
    assert(alternatives.every(Boolean), 'Đáp án thay thế chưa đủ: ' + alternatives.join(', '));
  });

  const renderLessons = nums => page.evaluate(numbers => {
    const corpus = {};
    for (const n of numbers) {
      const { steps, extras } = LessonSteps.make(lessons[n - 1]);
      corpus[n] = [...steps, ...extras].map(s => {
        const hash = '#bai/I' + n + '/' + s.section + '/' + s.key;
        history.replaceState(null, '', hash);
        dispatchEvent(new HashChangeEvent('hashchange'));
        const card = document.querySelector('.focus-card');
        if (!card || card.id !== 'muc-' + s.section || card.dataset.kind !== s.kind) throw Error('Bước lỗi ' + hash);
        card.querySelectorAll('details').forEach(box => { box.open = true; });
        const front = card.innerText, flip = card.querySelector('.focus-vocab-flip');
        if (!flip) return front;
        flip.click();
        return front + '\n' + card.innerText;
      }).join('\n');
    }
    return corpus;
  }, nums);

  if (through >= 4) await check('T4 nội dung hiển thị và ngôn ngữ tiêu đề', async () => {
    const output = await renderLessons([1, 4, 5, 6, 7, 8, 11, 12]);
    assert.match(output[1], /đọc song song với audio/i);
    assert.doesNotMatch(output[1], /đè audio/i);
    assert.match(output[4], /non si possono fare fotografie/i);
    assert.match(output[4], /ad accesso controllato/i);
    assert.doesNotMatch(output[4], /si può fare fotografie|\ba accesso\b/i);
    assert.doesNotMatch(output[5], /nel\/in|«in centro» dùng khi/i);
    assert.doesNotMatch(output[6], /Noi abbiamo veduto il monumento/);
    assert.match(output[7], /darLe/);
    assert.doesNotMatch(output[7], /darle/);
    for (const text of ['-avamo', '-evamo', '-ivamo', 'eravamo', 'eravate']) assert(output[8].includes(text), text);
    assert.match(output[11], /congiuntivo presente/);
    assert.match(output[12], /è stato costruito/);
    assert.doesNotMatch(output[12], /fu costruito/);
    const languages = await page.evaluate(() => {
      const readTitle = number => {
        for (const item of lessons) state.done[item.number] = item.number !== number;
        history.replaceState(null, '', '#lo-trinh');
        dispatchEvent(new HashChangeEvent('hashchange'));
        return document.querySelector('.focus-current h2')?.lang;
      };
      return [readTitle(8), readTitle(1)];
    });
    assert.deepEqual(languages, ['', 'it']);
  });

  if (through >= 5) await check('T5 mốc cấp tốc trên trang bài và kế hoạch', async () => {
    const output = await renderLessons([18, 28, 38, 49, 56, 58]);
    assert.doesNotMatch(output[28], /15\/11/);
    assert.doesNotMatch(output[49], /15\/12/);
    assert.match(output[18], /Lịch gốc, chỉ tham khảo\. Lộ trình cấp tốc xem trang chủ/);
    const titles = await page.evaluate(() => [28, 38, 49, 56, 58].map(n => lessons[n - 1].title));
    assert.match(titles[0], /CHECKPOINT cuối Tuần 3 \(20\/12\)/i);
    assert.match(titles[1], /EXAM Tuần 4/i);
    assert.match(titles[2], /CHECKPOINT Tuần 4/i);
    assert.match(titles[3], /27\/12/);
    assert.match(titles[4], /31\/12/);
    await go('#danh-muc');
    const dates = await page.locator('.focus-group-dates').allTextContents();
    assert.deepEqual(dates, ['30/11 – 06/12', '07/12 – 13/12', '14/12 – 20/12', '21/12 – 28/12']);
    await go('#ke-hoach');
    assert.match(await page.locator('#root').innerText(), /Lịch gốc, chỉ tham khảo\. Lộ trình cấp tốc xem trang chủ/);
  });

  if (through >= 5) await check('Từ vựng và hội thoại mở rộng hiển thị', async () => {
    const patches = await page.evaluate(() => window.ItalianLessonPatches);
    const lessons = Object.keys(patches).map(Number);
    assert(lessons.length > 0 && lessons.length % 4 === 0);
    const output = await renderLessons(lessons);
    for (const [number, patch] of Object.entries(patches)) {
      for (const row of [...patch.vocabulary, ...patch.dialogue]) {
        for (const cell of row) assert(output[number].includes(cell), 'Bài ' + number + ' thiếu ' + cell);
      }
    }
  });

  if (through >= 5) await check('Quiz bài 22 và 58', async () => {
    for (const number of [22, 58]) {
      const items = await page.evaluate(n => LearningPlus.quizQuestions(lessons.find(item => item.number === n)), number);
      assert.equal(items.length, 3);
      await go('#quiz/I' + number);
      for (const [index, item] of items.entries()) {
        const options = card.getByRole('radio');
        assert.equal(await options.count(), 4);
        await options.nth(item.correct).check();
        assert.equal(await card.locator('[data-result="right"]').count(), 1);
        if (index < 2) await page.getByRole('button', { name: 'Tiếp tục', exact: true }).click();
      }
      const score = await page.evaluate(n => state.lpQuiz['I' + n]?.score, number);
      assert.equal(score, 3);
    }
  });

  await check('58 bài, mọi bước của 5 bài mẫu, 0 pageerror', async () => {
    const count = await page.evaluate(() => {
      function visit(hash) {
        history.replaceState(null, '', hash);
        dispatchEvent(new HashChangeEvent('hashchange'));
        return document.querySelector('.focus-card');
      }
      for (const item of lessons) {
        const card = visit('#bai/I' + item.number);
        if (!card?.querySelector('h1')?.textContent.trim()) throw Error('Không mở được bài ' + item.number);
      }
      return lessons.length;
    });
    assert.equal(count, 58);
    await renderLessons([1, 8, 11, 28, 58]);
    assert.deepEqual(errors, []);
  });

  if (through >= 5) await check('U1–U3 trang chủ, tab tuần và lộ trình bài học', async () => {
    await go('#lo-trinh');
    const visible = await page.evaluate(() => {
      const cutoff = document.querySelector('.focus-bottom-nav').getBoundingClientRect().top;
      return [...document.querySelectorAll('.focus-row')].filter(card => {
        const bounds = card.getBoundingClientRect();
        return bounds.top >= 0 && bounds.bottom <= cutoff;
      }).length;
    });
    assert(visible >= 4, 'Chỉ thấy ' + visible + ' thẻ bài trong màn đầu');
    assert.equal(await page.locator('details').count(), 0);
    const nav = page.getByRole('navigation', { name: 'Điều hướng chính' });
    const tabs = nav.locator('.focus-nav-tab');
    assert.equal(await tabs.count(), 4);
    assert((await tabs.evaluateAll(elements => elements.map(node => node.getBoundingClientRect().height))).every(h => h >= 44));
    assert.equal(await page.getByRole('button', { name: /Công cụ/ }).count(), 0);
    await nav.getByRole('button', { name: 'Thêm' }).click();
    const sheet = page.getByRole('dialog', { name: 'Thêm' });
    assert(await sheet.getByRole('link', { name: 'Kiểm tra bài đã học' }).isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await sheet.count(), 0);
    await nav.getByRole('link', { name: 'Ôn tập', exact: true }).click();
    assert(page.url().endsWith('#on-tap'));
    await nav.getByRole('link', { name: 'Lỗi của tôi' }).click();
    assert(page.url().endsWith('#so-loi'));
    await nav.getByRole('link', { name: 'Học', exact: true }).click();
    await page.getByRole('tab', { name: /^Tuần 2/ }).click();
    await page.getByRole('link', { name: /^Bài 11,/ }).click();
    assert(page.url().endsWith('#bai/I11'));
    await go('#lo-trinh');
    const search = page.getByRole('searchbox');
    await search.fill('Bài 58');
    assert.equal(await page.locator('.focus-row').count(), 1);
    assert.equal(await page.locator('.focus-row').getAttribute('href'), '#bai/I58');
    await go('#bai/I1/0/b0');
    assert.equal(await page.locator('.focus-stages li').count(), 4);
    assert.equal(await page.locator('.focus-stages [aria-current="step"]').innerText(), 'Học bài');
    assert.match(await page.locator('.focus-counter').innerText(), /1\/\d+ bước/);
    assert.doesNotMatch(await page.locator('.focus-reader-info').innerText(), /Bước 1\s*\/\s*70/);
    assert.equal(await page.locator('.focus-objectives li').count(), 3);
    assert.match(await page.locator('.focus-time').innerText(), /~60–95 phút/);
    assert.equal(await card.locator('details[open]').count(), 0);
  });

  if (through >= 5) await check('U4 lật thẻ, sao lưu trạng thái từ và chuỗi ngày học', async () => {
    const words = await page.evaluate(() => LessonSteps.make(lessons[0]).steps.filter(s => s.kind === 'vocab'));
    assert(words.length >= 4);
    const first = words[0];
    const vocabHash = '#bai/I1/' + first.section + '/' + first.key;
    await go(vocabHash);
    const flip = page.locator('.focus-vocab-flip');
    assert.match(await flip.innerText(), /Tiếng Ý/);
    await flip.click();
    assert((await flip.innerText()).includes(first.row[1]));
    await flip.click();
    assert((await flip.innerText()).includes(first.row[0]));
    await page.getByRole('button', { name: 'Chưa nhớ', exact: true }).click();
    assert.equal(await page.evaluate(() => state.vocabFlags[1][0]), false);
    await page.evaluate(count => {
      for (let i = 1; i < count; i++) state.vocabFlags[1][i] = true;
      save();
    }, words.length);
    await go('#bai/I1/tong-ket');
    assert.match(await page.locator('.focus-review-vocab').innerText(), /Còn 1 từ chưa nhớ/);
    await page.getByRole('button', { name: 'Ôn lại các từ này' }).click();
    assert(page.url().endsWith(vocabHash));
    await page.getByRole('button', { name: 'Về tổng kết' }).click();
    assert(page.url().endsWith('#bai/I1/tong-ket'));
    await go('#tien-do');
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: /Xuất dữ liệu học tập/ }).click();
    const backup = readFileSync(await (await download).path());
    assert.equal(JSON.parse(backup).vocabFlags[1][0], false);
    await page.evaluate(() => { delete state.vocabFlags; save(); });
    page.once('dialog', dialog => dialog.accept());
    await page.locator('input[type="file"]').setInputFiles({ name: 'progress.json', mimeType: 'application/json', buffer: backup });
    await page.waitForFunction(() => state.vocabFlags?.[1]?.[0] === false);

    assert.deepEqual(await page.evaluate(() => state.streak), { last: '2026-12-01', count: 1 });
    await page.clock.setFixedTime(new Date('2026-12-02T00:30:00+07:00'));
    await go(vocabHash);
    await go('#bai/I1/0/b0');
    assert.deepEqual(await page.evaluate(() => state.streak), { last: '2026-12-02', count: 2 });
    await go('#lo-trinh');
    assert.match(await page.locator('.focus-streak').innerText(), /2 ngày/);
    assert.deepEqual(errors, []);
  });

  if (through >= 5) await check('Công cụ phụ ở 390×844 và 1280×800', async () => {
    const { content, vocab, key } = await page.evaluate(() => {
      const item = lessons[0], steps = LessonSteps.make(item).steps;
      const target = steps.find(s => s.kind === 'blocks' && s.stage === 0 && item.sections[s.section].sources?.length);
      const first = steps.find(s => s.kind === 'vocab');
      const hash = s => '#bai/I' + item.number + '/' + s.section + '/' + s.key;
      return { content: hash(target), vocab: hash(first), key: 'lesson-1-' + target.section };
    });
    const tools = page.locator('.focus-lesson-tools');
    const table = tools.getByRole('button', { name: 'Mục lục', exact: true });
    const notes = tools.getByRole('button', { name: /^Ghi chú/ });
    const source = tools.getByRole('button', { name: 'Nguồn', exact: true });
    const noteText = 'Ôn căn cứ của ví dụ này.';
    for (const [width, height] of [[390, 844], [1280, 800]]) {
      await page.setViewportSize({ width, height });
      await go(content);
      assert.equal(await tools.count(), 1);
      assert.match(await tools.locator('.focus-tools-label').innerText(), /không bắt buộc để học/);
      assert.equal(await tools.locator('details').count(), 0);
      const chips = tools.locator('.focus-tool-chip');
      assert.equal(await chips.count(), 3);
      assert(await chips.evaluateAll(buttons => buttons.every(button =>
        button.tagName === 'BUTTON' && button.getAttribute('aria-haspopup') === 'dialog' &&
        button.offsetHeight >= 44 && button.offsetWidth >= 44)), 'Chip chưa đủ 44px hoặc thiếu aria-haspopup');
      const hint = tools.getByRole('button', { name: 'Đã hiểu', exact: true });
      if (width === 390) {
        assert(await hint.isVisible(), 'Thiếu gợi ý lần đầu');
        await hint.click();
        assert.equal(await page.evaluate(() => state.ui.hintDismissed), true);
      }
      const articleBefore = await card.boundingBox();
      await table.click();
      const toc = page.getByRole('dialog', { name: 'Mục lục bài và tài liệu' });
      await toc.waitFor({ state: 'visible' });
      assert.equal((await card.boundingBox()).height, articleBefore.height);
      await page.keyboard.press('Escape');
      await toc.waitFor({ state: 'hidden' });
      assert.equal(await table.evaluate(button => document.activeElement === button), true);
      await table.click();
      await toc.locator('a[href="' + vocab + '"]').click();
      assert(page.url().endsWith(vocab), 'Mục lục không mở đúng mục từ vựng');
      await go(content);
      await notes.click();
      const form = page.getByRole('dialog', { name: 'Ghi chú theo mục' });
      const field = form.locator('#study-note');
      if (width === 390) await field.fill(noteText);
      assert.equal(await field.inputValue(), noteText);
      assert.equal(await page.evaluate(key => state.notes[key], key), noteText);
      await form.getByRole('button', { name: 'Đóng công cụ phụ' }).click();
      assert.equal(await notes.getAttribute('data-has-note'), '');
      await page.reload();
      assert.equal(await hint.count(), 0);
      await notes.click();
      assert.equal(await field.inputValue(), noteText);
      await page.mouse.click(7, 7);
      await form.waitFor({ state: 'hidden' });
      assert.equal(await notes.evaluate(button => document.activeElement === button), true);
      await source.click();
      const sources = page.getByRole('dialog', { name: 'Nguồn tham khảo' });
      await sources.waitFor({ state: 'visible' });
      assert(await sources.getByRole('link').count(), 'Panel nguồn thiếu liên kết');
      await page.keyboard.press('Escape');
      await go('#bai/I1/0/b0');
      assert.equal(await source.count(), 0);
      await go('#quiz/I1');
      assert.equal(await tools.count(), 0);
      const next = page.locator('.focus-footer .study-primary');
      await next.scrollIntoViewIfNeeded();
      const [actionBox, navBox] = await Promise.all([next.boundingBox(), page.locator('.focus-bottom-nav').boundingBox()]);
      assert(actionBox && actionBox.y + actionBox.height <= navBox.y + 1, 'Nút quiz bị thanh đáy che ở ' + width + 'px');
    }
    await renderLessons([1, 8, 28, 58]);
    assert.deepEqual(errors, []);
    await page.setViewportSize({ width: 390, height: 844 });
  });

  await check('P0 bộ bookmark và số liệu gốc 58 bài', async () => {
    const hashes = JSON.parse(readFileSync(join(root, 'tests/old-hashes.json')));
    assert.equal(new Set(hashes).size, hashes.length);
    assert.equal(new Set(hashes.map(hash => hash.split('/')[1])).size, 58);
    const baseline = JSON.parse(readFileSync(join(root, 'reports/before.json')));
    assert(baseline.vocabulary > 400 && baseline.referenced >= baseline.auto && baseline.medianCharacters > 0);
    assert.equal(await page.evaluate(() => typeof LearningPlus.quizQuestions), 'function');
    assert.equal(await page.evaluate(() => !!window.AnswerAlternatives), true);
  });

  await check('P1 từ loại, quiz mạo từ và bảng bài 2', async () => {
    const results = await page.evaluate(() => {
      const found = [];
      for (const l of lessons) for (const s of LessonSteps.make(l).steps.filter(s=>s.kind==='vocab')) {
        const m = VocabMeta.get(l.number,s.row[0]);
        if (!m || !VocabMeta.label(m).trim() || (m.pos==='noun' && !['m','f','mf'].includes(m.gender))) throw Error('Thiếu nhãn '+s.row[0]);
        if (['la guida','iniziare','fare'].includes(s.row[0]) || s.row[0].includes('benvenuto/a')) {
          history.replaceState(null,'','#bai/I'+l.number+'/'+s.section+'/'+s.key);
          dispatchEvent(new HashChangeEvent('hashchange'));
          found.push(document.querySelector('.focus-vocab-flip').innerText);
        }
      }
      return [found.join(' '), lessons.some(l=>LearningPlus.quizQuestions(l).some(q=>/Il hay la/i.test(q.q)))];
    });
    assert.match(results[0],/Danh từ · giống cái/);
    assert.match(results[0],/Động từ · -are · dùng avere/);
    assert.match(results[0],/Tính từ/);
    assert.match(results[0],/Phân từ quá khứ: fatto/);
    assert(results[1]);
    assert.equal(await page.evaluate(() => VocabMeta.get(2,'il museo').plural),'i musei');
    const text = await renderLessons([2]);
    assert.match(text[2],/il museo → i musei/);
    assert.match(text[2],/Mạo từ & mẹo nhận giống/);
    assert.deepEqual(errors, []);
  });

  await check('P2 trang gộp, mọi bookmark cũ và chấm độc lập', async () => {
    const old = JSON.parse(readFileSync(join(root,'tests/old-hashes.json')));
    const maps=await page.evaluate(()=>{
      const maps={},counts=[],lengths=[];
      for(const item of lessons) {
        const plan=LessonSteps.make(item); counts.push(plan.screens.length);
        for(const pg of [...plan.screens,...plan.extraScreens]) {
          const kind=pg[0].kind;
          if(kind!=='blocks'&&pg.length>6)throw Error('Vượt sáu tương tác');
          if(['tour','recorder','rehearsal','pronunciation','checklist'].includes(kind)&&pg.length!==1)
            throw Error('Bước phải đứng riêng: '+kind);
          if(kind==='question'&&pg.length>1 && (pg[0].section!==8 || !pg.every(s=>s.title===pg[0].title)))
            throw Error('Gộp sai nhóm bài tập');
          if(kind==='blocks'&&pg[0].stage>=0){
            const size=pg.reduce((n,s)=>n+DepthPages.size(s),0); lengths.push(size);
            if(size>1500 || (size<200&&![12,13].includes(pg[0].section))) throw Error('Độ dài bài '+item.number+' mục '+pg[0].section+': '+size);
          }
          for(const s of pg) maps['#bai/I'+item.number+'/'+s.section+'/'+s.key]=[s.kind,pg.length];
        }
      }
      const middle=a=>{a.sort((x,y)=>x-y);return (a[(a.length-1)>>1]+a[a.length>>1])/2;};
      if(middle(counts)>30 || middle(lengths)<500) throw Error('Trung vị trang hoặc ký tự ngoài ngưỡng');
      return maps;
    });
    for(let i=0;i<old.length;i+=80) {
      const batch=old.slice(i,i+80).map(hash=>[hash,maps[hash]]);
      await page.evaluate(batch=>{
        for(const [hash,entry] of batch) {
          if(!entry)throw Error('Mất bookmark '+hash);
          history.replaceState(null,'',hash); dispatchEvent(new HashChangeEvent('hashchange'));
          const card=document.querySelector('.focus-card'), key=hash.split('/').at(-1);
          if(card?.dataset.kind!==entry[0] || card.id!=='muc-'+hash.split('/')[2]) throw Error('Sai đích '+hash);
          if(entry[1]>1 && (!card.querySelector('[data-hash-target="'+key+'"]') ||
            document.activeElement?.dataset.hashTarget!==key)) throw Error('Sai focus '+hash);
        }
      },batch);
    }
    await go('#bai/I11/8/b3-q1');
    const parts=card.locator('.focus-exercise-part');
    assert(await parts.count()>=2);
    await card.locator('textarea').fill('Dica pure');
    await parts.first().getByRole('button',{name:'Kiểm tra',exact:true}).click();
    assert.match(await parts.first().locator('[data-result]').innerText(),/^Đúng/);
    const originalAnswer=await card.locator('textarea').inputValue();
    await parts.nth(1).locator('summary').click();
    const fields=card.locator('textarea');
    await parts.nth(1).locator('textarea').waitFor({state:'visible'});
    assert.equal(await fields.count(),2,'Hai câu cần hai ô trả lời riêng');
    await fields.nth(1).fill('Prova indipendente');
    await parts.nth(1).getByRole('button',{name:'Kiểm tra',exact:true}).click();
    await page.reload();
    await parts.nth(1).locator('summary').click();
    assert.equal(await card.locator('textarea').nth(1).inputValue(),'Prova indipendente','Mất câu thứ hai qua reload');
    assert.equal(await card.locator('textarea').first().inputValue(),originalAnswer,'Ghi đè câu thứ nhất');
    for(const n of [1,8,11,13]){
      const hash=await page.evaluate(n=>{const s=LessonSteps.make(lessons[n-1]).steps.find(s=>s.section===1 && s.blocks?.some(b=>b.type==='table'));return '#bai/I'+n+'/'+s.section+'/'+s.key;},n);
      await go(hash);assert(await card.locator('table').count());
    }
    await renderLessons([1,2,8,28,58]);
    assert.deepEqual(errors,[]);
    return old.length+' bookmark';
  });

  await check('P3 các bài đã bổ sung đạt ngưỡng, ví dụ và đáp án thật', async () => {
    const result=await page.evaluate(()=>{
      const added=window.ItalianDepth['depth-extras'];
      for(const n of Object.keys(added).map(Number)) {
        const l=lessons.find(l=>l.number===n), plan=LessonSteps.make(l);
        const words=plan.steps.filter(s=>s.kind==='vocab');
        const dialogue=l.sections.find(s=>/^11\./.test(s.title)).blocks.find(b=>b.type==='table').rows;
        if(words.length<12 || dialogue.length<8 || !words.every(s=>s.row.length===4&&s.row[3]?.trim()&&VocabMeta.get(n,s.row[0]))) throw Error('Thiếu từ/ví dụ/hội thoại ở bài '+n);
        const summary=plan.steps.find(s=>s.key==='riepilogo');
        if(summary?.blocks.filter(b=>b.lang==='it'&&b.translation).length!==2) throw Error('Tóm tắt bài '+n);
        const drills=plan.steps.filter(s=>s.kind==='question'&&s.key.startsWith('depth-'));
        if(n>18 && drills.length<8) throw Error('Thiếu câu tự chấm ở bài '+n);
        for(const s of drills) if(!s.reference.accepted.every(a=>LessonSteps.matchesAnswer(a,s)) || LessonSteps.matchesAnswer('xyz',s))
          throw Error('Đáp án bài '+n+' '+s.key);
      }
      return Object.keys(added).length;
    });
    const rows=readFileSync(join(root,'reports/depth-after.txt'),'utf8').trim().split('\n').slice(1);
    const added=JSON.parse(readFileSync(join(root,'data/depth-extras.json')));
    for(const row of rows) {
      const [id,v,d,c]=row.split(' | ').map(Number);
      if(added[id]) assert(v>=12&&d>=7&&c>=6,'Bài chưa đạt '+id);
    }
    return result+' bài';
  });

  await check('Tier 1 hoàn tất và bản dịch theo câu', async () => {
    const ready=await page.evaluate(()=>LessonSteps.sprint.flatMap(group=>group.lessons));
    assert.equal(ready.length,29);
    const report=readFileSync(join(root,'reports/depth-after.txt'),'utf8').split('\n').slice(1);
    assert.equal(report.filter(row=>ready.includes(Number(row.split(' | ')[0])) && row.endsWith('Đạt')).length,29);
    const sample=await page.evaluate(()=>{const s=LessonSteps.make(lessons[0]).steps.find(s=>s.kind==='sample');return '#bai/I1/'+s.section+'/'+s.key;});
    for(const [width,height] of [[390,844],[1280,800]]) {
      await page.setViewportSize({width,height}); await go(sample);
      await card.locator('.focus-listen details summary').click();
      const controls=card.locator('.focus-listen .focus-audio-controls').first();
      assert(await controls.getByRole('button',{name:/Nghe tiếng Ý/}).count()>0);
      await controls.getByRole('button',{name:'Hiện nghĩa'}).click();
      assert(await controls.getByRole('button',{name:'Ẩn nghĩa'}).isVisible());
      await controls.getByRole('button',{name:'Ẩn nghĩa'}).click();
      await renderLessons([1,2,8,28,58]);
    }
    await page.setViewportSize({width:390,height:844});
    assert.deepEqual(errors,[]);
  });

  if(through>=5) await check('Chấm bài viết, áp dụng gợi ý và giữ bản lưu cũ', async () => {
    const target=await page.evaluate(()=>{
      const step=LessonSteps.make(lessons[0]).steps.find(s=>s.section===8 && s.kind==='question' && /Produzione/i.test(s.title));
      const key=step.entry.key;
      state.answers[key]={text:'Bản nháp cũ',status:'draft',updated:'2026-01-01',legacyMarker:17};
      save();return {hash:'#bai/I1/'+step.section+'/'+step.key,key};
    });
    await go(target.hash);
    const field=card.locator('textarea').first(), box=field.locator('..'), region=box.locator('.italian-review');
    const check=box.getByRole('button',{name:'Kiểm tra bài',exact:true});
    assert.equal(await field.inputValue(),'Bản nháp cũ');
    assert.equal(await region.isVisible(),false);
    const original='Il museo e aperto perche e domenica';
    await field.fill(original);await check.click();
    const saved=()=>page.evaluate(key=>state.answers[key],target.key);
    const answer=await saved();
    assert.equal(answer.legacyMarker,17);
    assert.deepEqual(answer.review.issues.filter(i=>i.type==='accent').map(i=>i.fix),['è','perché','è']);
    assert.equal(await region.getAttribute('aria-live'),'polite');
    assert.equal(await region.locator('mark').count(),3);
    await region.getByRole('button',{name:'Thêm vào sổ lỗi',exact:true}).nth(1).click();
    assert(await page.evaluate(()=>state.errors.some(e=>e.wrong==='perche'&&e.right==='perché'&&e.rule&&e.date===localISO())));
    await region.getByRole('button',{name:'Giữ nguyên'}).click();
    assert.equal(await field.inputValue(),original);
    await page.reload();
    assert.equal(await field.inputValue(),original);assert(await region.isVisible());
    await region.getByRole('button',{name:'Áp dụng gợi ý'}).click();
    assert.equal(await field.inputValue(),'Il museo è aperto perché è domenica.');
    assert.equal((await saved()).text,await field.inputValue());
    assert.equal((await saved()).status,'submitted');
    await field.fill('Sono qui. Il museo e aperto.');
    assert.equal((await saved()).review,undefined);
    await check.click();
    assert(await region.getByRole('button',{name:'Xem toàn đoạn'}).isVisible());
    await region.getByRole('button',{name:/«e».*«è»/}).click();
    assert.equal(await field.evaluate(f=>f.value.slice(f.selectionStart,f.selectionEnd)),'e');
    await region.getByRole('button',{name:'Xem toàn đoạn'}).click();
    assert(await region.getByRole('button',{name:'Xem theo từng câu'}).isVisible());
    await field.fill('Il museo e aperto. <img src=x onerror="throw 1">');await check.click();
    assert.equal(await region.locator('img').count(),0);
    assert.deepEqual(errors,[]);
  });

  if(through>=5) await check('Câu mẫu chỉ hiện sau khi kiểm và phản hồi cũ không ghi đè bản nháp', async () => {
    const target=await page.evaluate(()=>{
      const s=LessonSteps.make(lessons[0]).steps.find(s=>s.kind==='question'&&/^C\. Traduci/.test(s.title));
      delete state.answers[s.entry.key];save();
      return {hash:'#bai/I1/'+s.section+'/'+s.key,key:s.entry.key};
    });
    await go(target.hash);
    const field=card.locator('textarea').first(),box=field.locator('..');
    assert.equal(await box.locator('.italian-review details').count(),0);
    const check=box.getByRole('button',{name:'Kiểm tra bài',exact:true});
    await field.fill('Vorrei vedere la città.');await check.click();
    const model=box.locator('.italian-review details');
    assert.equal(await model.count(),1);
    assert.equal(await model.evaluate(d=>d.open),false);
    await model.locator('summary').click();
    assert((await model.locator('blockquote').innerText()).trim());
    await page.evaluate(()=>{
      window.auditOriginalFetch=window.fetch;
      window.fetch=(url,init)=>String(url).endsWith('/fake-check')
        ? new Promise(resolve=>{window.auditReply=()=>resolve(new Response(JSON.stringify({
          issues:[{type:'style',severity:'tip',start:0,end:4,found:'Oggi',fix:'Ora',explainVi:'Có thể dùng ora.'}],
          suggestion:'Ora partiamo.'
        }),{headers:{'Content-Type':'application/json'}}));}) : window.auditOriginalFetch(url,init);
      Object.assign(ItalianChecker.remote,{enabled:true,endpoint:location.origin+'/fake-check'});
    });
    try{
      await field.fill('Oggi partiamo.');await check.click();
      await page.waitForFunction(()=>typeof window.auditReply==='function');
      await field.fill('Nuova risposta.');await page.evaluate(()=>window.auditReply());
      assert.equal(await field.inputValue(),'Nuova risposta.');
      assert.equal(await page.evaluate(k=>state.answers[k].review,target.key),undefined);
    } finally {
      await page.evaluate(()=>{window.fetch=window.auditOriginalFetch;ItalianChecker.remote.enabled=false;ItalianChecker.remote.endpoint='';});
    }
  });

  if(through>=5) await check('Chấm ngoại tuyến sau tải lại và lưu đúng từng câu', async () => {
    await page.evaluate(()=>navigator.serviceWorker.ready.then(()=>true));
    await page.reload();
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await page.context().setOffline(true);
    try{
      await page.reload();
      const target=await page.evaluate(()=>{
        const s=LessonSteps.make(lessons[0]).steps.find(s=>s.kind==='question'&&s.section===8&&s.reference?.accepted?.length);
        return '#bai/I1/'+s.section+'/'+s.key;
      });
      await go(target);
      const field=card.locator('textarea').first(),box=field.locator('..');
      await field.fill('Il museo e aperto perche e domenica');
      await box.getByRole('button',{name:'Kiểm tra bài',exact:true}).click();
      assert.match(await box.locator('.review-proposal').innerText(),/Il museo è aperto perché è domenica\./);
      await page.reload();assert(await box.locator('.italian-review').isVisible());
      assert.deepEqual(errors,[]);
    } finally {await page.context().setOffline(false);}
  });

  if(through>=5) await check('Đoạn viết tự chấm, sửa từng chỗ và giữ đúng bản nháp',async()=>{
    await go('#lo-trinh');
    await page.getByRole('link',{name:'Luyện viết đoạn',exact:true}).click();
    const field=page.getByRole('textbox',{name:'Đoạn tiếng Ý của bạn'});
    const review=page.locator('.italian-review');
    const draft=()=>page.evaluate(()=>state.answers['writing:it:free']);
    const text='Buongiorno a tutti!\nIo va al museo con il gruppo. La citta è bella.';
    await field.fill(text);
    await review.getByText('Câu 3 · 1 góp ý').waitFor();
    assert.equal((await draft()).status,'draft');
    assert.equal((await draft()).review,undefined);
    await review.locator('.review-sentence').nth(1).getByRole('button',{name:'Sửa chỗ này'}).click();
    assert.equal(await field.inputValue(),text.replace('Io va','Io vado'));
    assert.equal((await draft()).status,'draft');
    await page.reload();
    await review.getByText('Câu 3 · 1 góp ý').waitFor();
    await review.getByRole('button',{name:'Áp dụng gợi ý'}).click();
    assert.equal(await field.inputValue(),'Buongiorno a tutti!\nIo vado al museo con il gruppo. La città è bella.');
    await review.getByRole('heading',{name:/Chưa phát hiện lỗi/}).waitFor();
    assert.equal((await draft()).status,'draft');
    await field.fill('');
    assert.equal(await review.isVisible(),false);
    await go('#lo-trinh');
    await page.getByRole('button',{name:'Thêm',exact:true}).click();
    await page.getByRole('dialog').getByRole('link',{name:'Luyện viết đoạn'}).click();
    assert.equal(await field.inputValue(),'');
    assert.deepEqual(errors,[]);
  });

  if(through>=5) await check('Góp ý tại bài học không tự nộp và chạy ngoại tuyến',async()=>{
    const target=await page.evaluate(()=>{
      const s=LessonSteps.make(lessons[0]).steps.find(s=>s.section===8 && s.kind==='question' && /Produzione/i.test(s.title));
      return {hash:'#bai/I1/'+s.section+'/'+s.key,key:s.entry.key};
    });
    await go(target.hash);
    const field=card.locator('textarea').first(), review=field.locator('..').locator('.italian-review');
    await page.context().setOffline(true);
    try {
      const original='Buongiorno a tutti. '.repeat(45)+'Noi va al museo.';
      await field.fill(original);
      await review.getByText('Câu 46 · 1 góp ý').waitFor();
      assert.equal(await field.inputValue(),original);
      assert.equal(await page.evaluate(k=>state.answers[k].status,target.key),'draft');
      await field.locator('..').getByRole('button',{name:'Kiểm tra bài'}).click();
      assert.equal(await page.evaluate(k=>state.answers[k].status,target.key),'submitted');
    } finally {await page.context().setOffline(false);}
    assert.deepEqual(errors,[]);
  });

  await check('phiên bản script và precache', async () => {
    const sw = readFileSync(join(root, 'sw.js'), 'utf8');
    const cacheVersion = Number(/const CACHE = PREFIX \+ 'v(\d+)'/.exec(sw)?.[1]);
    assert(cacheVersion >= 33 + through, 'Phiên bản cache chưa được tăng');
    const assets = await page.evaluate(() => [...document.scripts].filter(script => script.src)
      .map(script => new URL(script.src).pathname.slice(1) + new URL(script.src).search));
    for (const file of assets) assert(sw.includes("'./" + file + "'"), 'Precache thiếu ' + file);
    await page.waitForFunction(async version => (await caches.keys()).includes('italiano-master:v' + version), cacheVersion);
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    const offline=await page.evaluate(async version=>{
      const cache=await caches.open('italiano-master:v'+version);
      return await Promise.all(['data/vocab-meta.json','data/grammar-tables.json','data/answers-extra.json','data/depth-extras.json']
        .map(path=>cache.match(new URL(path,location.href)).then(response=>!!response?.ok)));
    },cacheVersion);
    assert(offline.every(Boolean),'Thiếu dữ liệu bài học ngoại tuyến');
  });

  if (!process.exitCode) console.log('PASS audit T1–T' + through);
} catch (error) {
  process.exitCode = 1;
  console.error('FAIL audit · ' + error.message.split('\n')[0]);
} finally {
  await browser?.close();
  server.kill();
}
