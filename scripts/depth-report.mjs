// Inspect the final, browser-loaded curriculum in exactly the application's script order.
import {createRequire} from 'node:module';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
import {mkdirSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
const modules = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const {chromium} = require(modules ? join(modules,'playwright') : 'playwright');

export async function inspect(fn, arg) {
  const server = spawn('python3',['-u','-m','http.server','0','--bind','127.0.0.1','--directory',root],{stdio:['ignore','pipe','ignore']});
  let browser;
  try {
    const [address] = await once(server.stdout,'data');
    browser = await chromium.launch({executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE});
    const page = await browser.newPage({serviceWorkers:'block'});
    await page.goto('http://127.0.0.1:'+ /port (\d+)/.exec(address)[1]);
    return await page.evaluate(fn,arg);
  } finally { await browser?.close(); server.kill(); }
}

export function measure() {
  return lessons.map(item => {
    const {steps,extras,screens = steps.map(s=>[s])} = LessonSteps.make(item);
    const questions = steps.filter(s=>s.kind==='question');
    const singleModel = s=>s.reference?.blocks?.some(b=>b.text?.trim()) &&
      (/_{2,}|^dịch sang tiếng ý/i.test(s.entry.text) || /\b(traduci|traduzione|completa|scegli|accordo|coniuga|sostituisci|formalizza)\b/i.test(s.title));
    const vocab = steps.filter(s=>s.kind==='vocab');
    const dialogue = item.sections.find(s=>/^11\.\s/.test(s.title));
    const turns = dialogue?.blocks.find(b=>b.type==='table')?.rows?.slice(1).length ??
      (dialogue?.blocks || []).filter(b=>b.lang==='it').length;
    const grammar = item.sections.filter(s=>/Grammatica|Ngữ pháp/i.test(s.title)).flatMap(s=>s.blocks);
    const textLength = b => (b.text || b.rows?.flat().join(' ') || '').trim().length;
    const closed = questions.filter(s=>s.reference?.accepted || singleModel(s)).length;
    return {n:item.number,sprint:LessonSteps.sprint.some(group=>group.lessons.includes(item.number)),
      vocab:vocab.length,dialogue:turns,closed,grammar:grammar.filter(b=>b.type==='table').length,
      steps:screens.length, auto:questions.filter(s=>s.reference?.accepted?.length).length,
      referenced:questions.filter(s=>s.reference?.blocks?.length).length, questions:questions.length,
      lengths:screens.filter(page=>page[0].kind==='blocks').map(page=>page.reduce((n,s)=>n+s.blocks.reduce((n,b)=>n+textLength(b)+(b.translation?.length || 0),0),0)),
      hashes:[...steps,...extras].map(s=>'#bai/I'+item.number+'/'+s.section+'/'+s.key),
      pos:vocab.map(s=>window.VocabMeta?.get(item.number,s.row[0]) || null)};
  });
}

export function aggregate(rows) {
  const median = a=>{ a.sort((a,b)=>a-b); const m=Math.floor(a.length/2); return a.length%2?a[m]:(a[m]+a[m-1])/2; };
  const sum = key=>rows.reduce((n,r)=>n+r[key],0);
  const pos = {};
  for (const meta of rows.flatMap(r=>r.pos)) {
    const key=meta?.pos==='noun'?'noun-'+meta.gender:(meta?.pos || 'unlabelled');
    pos[key]=(pos[key] || 0)+1;
  }
  return {meanSteps:+(sum('steps')/rows.length).toFixed(2),medianSteps:median(rows.map(r=>r.steps)),
    medianCharacters:median(rows.flatMap(r=>r.lengths)),referenced:sum('referenced'),auto:sum('auto'),
    questions:sum('questions'),vocabulary:sum('vocab'),passing:rows.filter(r=>r.vocab>=12&&r.dialogue>=7&&r.closed>=6).length,pos};
}

if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const name=process.argv[2] || 'after';
  if (!['before','after'].includes(name)) throw Error('Expected before or after');
  const rows=await inspect(measure);
  const table=['Bài | Từ vựng | Hội thoại | Câu đóng có đáp án | Bảng ngữ pháp | Bước | Trạng thái',
    ...rows.map(r=>[r.n,r.vocab,r.dialogue,r.closed,r.grammar,r.steps,
      r.vocab<12||r.dialogue<7||r.closed<6?'Cần bổ sung':'Đạt'].join(' | '))].join('\n')+'\n';
  mkdirSync(join(root,'reports'),{recursive:true});
  writeFileSync(join(root,'reports','depth-'+name+'.txt'),table);
  const metrics=aggregate(rows);
  writeFileSync(join(root,'reports',name+'.json'),JSON.stringify(metrics,null,2)+'\n');
  if(process.argv.includes('--snapshot')) writeFileSync(join(root,'tests','old-hashes.json'),JSON.stringify(rows.flatMap(r=>r.hashes),null,1)+'\n',{flag:'wx'});
  if(name==='after') {
    const sprint=rows.filter(r=>r.sprint);
    const lines=['# Bảng độ sâu · 29 bài cấp tốc','',
      '| Bài | Từ vựng | Lượt hội thoại | Câu đóng có đáp án | Câu tự chấm | Bảng ngữ pháp | Trang |',
      '|---:|---:|---:|---:|---:|---:|---:|',
      ...sprint.map(r=>'| '+[r.n,r.vocab,r.dialogue,r.closed,r.auto,r.grammar,r.steps].join(' | ')+' |'),
      '','Câu tự chấm đếm các câu trả lời nhập được chấm trực tiếp. Bộ quiz trắc nghiệm được kiểm riêng.',
      '','[Đối chiếu toàn bộ 58 bài](depth-after.txt) · [Số liệu trước khi nâng cấp](depth-before.txt)'];
    writeFileSync(join(root,'reports','tier-1.md'),lines.join('\n')+'\n');
  }
  console.log(JSON.stringify(metrics));
}
