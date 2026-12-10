// Run against a local HTTP server or the deployed GitHub Pages project.
const assert = require('node:assert/strict');
const path = require('node:path');
const {chromium} = require('playwright');

async function run() {
  const start = new URL(process.argv[2] || 'https://lizchuhong.github.io/italiano-master/');
  const browser = await chromium.launch({
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
    proxy: process.env.PLAYWRIGHT_TEST_PROXY ? {server: process.env.PLAYWRIGHT_TEST_PROXY} : undefined,
    headless: true
  });
  try {
    const ctx = await browser.newContext();
    assert.equal((await ctx.cookies()).length, 0);
    const errors = [];
    const external = [];
    ctx.on('request', req => {
      const url = new URL(req.url());
      if (/^https?:$/.test(url.protocol) && url.origin !== start.origin) external.push(url.origin);
    });
    const page = await ctx.newPage();
    page.on('pageerror', err => errors.push(err.message));
    page.setDefaultTimeout(15000);
    const response = await page.goto(start.href);
    assert.equal(response.status(), 200);
    assert.equal(new URL(page.url()).origin, start.origin);
    await page.getByRole('heading', {name:'Buongiorno!'}).waitFor();
    const visit = async hash => {
      const url = new URL(start);
      url.hash = hash;
      await page.goto(url.href);
    };

    await visit('giao-trinh');
    await page.locator('main a[href^="#bai-doc/"]').first().waitFor();
    assert.equal(await page.locator('main a[href^="#bai-doc/"]').count(), 6);
    await visit('lich-su-tieng-y');
    await page.locator('main article:has(a[href^="https://"])').first().waitFor();
    assert.equal(await page.locator('main article:has(a[href^="https://"])').count(), 6);
    await visit('viet/dai');
    const essay = 'Buongiorno a tutti. Oggi visitiamo il museo e camminiamo sul lungolago. '.repeat(160).trim();
    await page.locator('#essay').fill(essay);
    await page.getByText('Thử tình huống HTTP 503', {exact:true}).click();
    await page.locator('#test503').check();
    await page.locator('#submit-work').click();
    await page.locator('#retry-work').waitFor();
    const saved = page.url();
    await page.reload();
    assert.match(await page.locator('.st-warning').innerText(), /503/);
    await page.locator('#retry-work').click();
    await page.locator('.st-feedback').waitFor();
    assert.equal(page.url(), saved);
    assert.equal(await page.locator('blockquote').innerText(), essay);
    await visit('nhat-ky');
    await page.locator('#history-rows .st-row').first().waitFor();
    assert.equal(await page.locator('#history-rows .st-row').count(), 1);

    await visit('noi');
    await page.locator('#audiofile').setInputFiles(path.join(__dirname, '../mau.webm'));
    await page.getByText('mau.webm', {exact:true}).waitFor();
    await page.locator('#submit-work').click();
    await page.locator('#saved-audio').waitFor();
    await page.reload();
    await page.locator('#saved-audio').waitFor();
    assert.equal(await page.locator('#saved-audio').evaluate(el => el.src.startsWith('blob:')),true);

    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
    await ctx.setOffline(true);
    await page.reload();
    await page.locator('#saved-audio').waitFor();
    await visit('studio');
    await page.getByRole('heading', {name:'Buongiorno!'}).waitFor();
    assert.deepEqual(errors, []);
    assert.deepEqual(external, []);
    console.log('PASS anonymous studio at', start.href, '· sourced lessons ·', essay.length, 'characters · manual 503 retry · WebM upload and persistence · offline reload · zero external requests');
  } finally {
    await browser.close();
  }
}
run().catch(error => { console.error(error); process.exitCode=1; });
