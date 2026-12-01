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
        return card.innerText;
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

  await check('phiên bản script và precache', async () => {
    const sw = readFileSync(join(root, 'sw.js'), 'utf8');
    const cacheVersion = Number(/const CACHE = PREFIX \+ 'v(\d+)'/.exec(sw)?.[1]);
    assert(cacheVersion >= 33 + through, 'Phiên bản cache chưa được tăng');
    const assets = await page.evaluate(() => [...document.scripts].filter(script => script.src)
      .map(script => new URL(script.src).pathname.slice(1) + new URL(script.src).search));
    for (const file of assets) assert(sw.includes("'./" + file + "'"), 'Precache thiếu ' + file);
    await page.waitForFunction(async version => (await caches.keys()).includes('italiano-master:v' + version), cacheVersion);
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  });

  if (!process.exitCode) console.log('PASS audit T1–T' + through);
} catch (error) {
  process.exitCode = 1;
  console.error('FAIL audit · ' + error.message.split('\n')[0]);
} finally {
  await browser?.close();
  server.kill();
}
