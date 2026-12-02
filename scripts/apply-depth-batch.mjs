// Compile authored additions against effective lesson rows; leave the underlying curriculum intact.
import assert from 'node:assert/strict';
import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {inspect} from './depth-report.mjs';
const batch=Number(process.argv[2]);
assert(Number.isInteger(batch)&&batch>0);
const load=(p,fallback)=>existsSync(p)?JSON.parse(readFileSync(p,'utf8')):fallback;
const write=(p,val)=>writeFileSync(p,JSON.stringify(val,null,1)+'\n');
const patch=load('patches/vocab-examples-batch-'+batch+'.json');
const extras=load('data/depth-extras.json',{});
const answers=load('data/answers-extra.json',{});
const source=await inspect(numbers=>numbers.map(n=>{
  const sections=lessons.find(item=>item.number===n).sections;
  const vocab=sections.find(s=>/^3\.\s/.test(s.title)).blocks.find(b=>b.type==='table').rows;
  return [n,vocab];
}),Object.keys(patch).map(Number));
for(const [n,[header,...rows]] of source) {
  const lesson=patch[n], examples={};
  if(lesson.examples) {
    assert.equal(lesson.examples.length,4);
    for(const [i,it] of lesson.examples.entries()) {
      assert(it.trim() && /[.?!]$/.test(it),'Invalid example L'+n);
      examples[rows[i][0]]=it;
    }
  }
  const targets=lesson.targets || [];
  if(n>18) assert.equal(targets.length,8);
  const original=rows.slice(4);
  const exampleColumn=header.findIndex(h=>/ví dụ|esempio/i.test(h));
  const practice=targets.map((target,i)=>{
    const [answer,...alternatives]=target.split('|');
    const sentence=original[i][exampleColumn];
    const words=[...sentence.matchAll(/[\p{L}]+/gu)];
    const hit=words.find(w=>w[0].toLocaleLowerCase('it')===answer.toLocaleLowerCase('it'));
    assert(hit,'No match L'+n+': '+answer);
    const gap=sentence.slice(0,hit.index)+'___'+sentence.slice(hit.index+hit[0].length);
    return {prompt:gap,answer:hit[0],alternatives,meaning:original[i][1]};
  });
  for(const d of lesson.drills || []) practice.push({prompt:d[0],answer:d[1],alternatives:d.slice(2)});
  for(const [i,d] of practice.entries()) answers['L'+n+':depth-'+(i+1)]=d;
  assert(lesson.rule && lesson.mistake);
  extras[n]={examples,rule:lesson.rule,mistake:lesson.mistake,dialogue:lesson.dialogue || []};
}
write('data/answers-extra.json',answers);
write('data/depth-extras.json',extras);
console.log('PASS lô '+batch+': '+source.map(([n])=>n).join(', '));

