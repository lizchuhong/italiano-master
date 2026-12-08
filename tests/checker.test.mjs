import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {test,describe} from 'node:test';

const source=readFileSync(new URL('../italian-checker.js',import.meta.url),'utf8');
const vocabulary=JSON.parse(readFileSync(new URL('../data/vocab-meta.json',import.meta.url)));
function sandbox(fetch=()=>{throw Error('unexpected request');},online=true) {
  const window={location:{href:'https://example.org/app/'},ItalianDepth:{vocabulary}};
  vm.runInNewContext(source,{window,navigator:{onLine:online},fetch,URL,AbortController,setTimeout,clearTimeout,Intl});
  return window.ItalianChecker;
}
const checker=sandbox();
function review(text,opts={}){
  const r=checker.review(text,{mode:'sentence',...opts});
  for(const i of r.issues){
    assert.equal(i.found,text.slice(i.start,i.end));assert(i.start>=0 && i.start<=i.end && i.end<=text.length);
    assert(['error','warn','tip'].includes(i.severity));assert(i.explainVi.trim());
  }
  return r;
}
const group=(name,items,fn)=>describe(name,()=>{for(const item of items)test(JSON.stringify(item),()=>fn(...item));});
const has=(s,type,fix,opts)=>assert(review(s,opts).issues.some(i=>i.type===type && (fix===undefined||i.fix===fix)),s);
const lacks=(s,type,opts)=>assert(!review(s,opts).issues.some(i=>i.type===type),s);
group('Chuẩn hóa và chính tả',[
  ['roma è bella','Roma è bella.'],['  io   vado  ','Io vado.'],['il museo e aperto','Il museo è aperto.'],
  ['PERCHÉ è domenica?','PERCHÉ è domenica?'],['«roma è bella.»','«Roma è bella.»']
],(s,expected)=>assert.equal(review(s,{model:[expected]}).suggestion,expected));
group('Dấu và dạng rút gọn',[
  ['Perche Roma è bella?','accent','Perché'],['Visito la citta.','accent','città'],['È piu alto.','accent','più'],
  ['Marco puo entrare.','accent','può'],['Ho gia pagato.','accent','già'],['Va cosi.','accent','così'],
  ['Vorrei entrare, pero è chiuso.','accent','però'],['Ho un po di tempo.','apostrophe',"po'"],
  ['Roma e bella.','accent','è'],['Il museo e aperto.','accent','è'],['Perché e domenica.','accent','è']
],has);
group('Coppie da non confondere',[
  ['Io e Marco andiamo al museo.','accent'],['Il museo e la piazza sono aperti.','accent'],
  ['Roma e Milano sono città italiane.','accent'],['Bella e tranquilla.','accent'],['Il pero è alto.','accent'],
  ["Ho un po’ di tempo.",'apostrophe'],['Il Po attraversa Torino.','apostrophe'],['Oggi è domenica.','accent'],
  ['Il museo è aperto!','end-mark'],['Ho già pagato.','accent']
],lacks);
group('Articoli e preposizioni',[
  ['Il zaino è qui.','article','Lo '],['Un zaino è qui.','article','Uno '],
  ['Uno museo è aperto.','article','Un '],["Un'amico viene.",'article','Un '],
  ["Un amica arriva.",'article',"Un'"],['La museo è chiuso.','article','Il '],
  ['I studenti entrano.','article','Gli '],['Gli piazze sono grandi.','article','Le '],
  ['Vado a il museo.','preposition','al '],['La porta di la stazione.','preposition','della '],
  ['Vengo da il museo.','preposition','dal '],['Entro in il museo.','preposition','nel '],
  ['Il foglio su il programma.','preposition','sul '],['Vado al piazza.','preposition','alla '],
  ['Vado a lo zaino.','preposition','allo '],['La mappa di gli alberghi.','preposition','degli '],
  ['Il programma di la guida.','preposition','della '],
],has);

group('Mạo từ đúng và trường hợp mơ hồ',[
  ['Lo zaino è pronto.','article'],['Gli studenti arrivano.','article'],['Un amico è qui.','article'],
  ["Un’amica entra.",'article'],['Una stazione grande.','article'],['Gli hotel sono aperti.','article'],
  ["L’hotel è chiuso.",'article'],['Le città sono grandi.','article'],['I musei sono aperti.','article'],
  ['La guida lo guida.','article'],['Vado al museo.','preposition'],['La piazza della città.','preposition'],
  ['Il treno va a Roma.','preposition']
],lacks);
group('Chia động từ ở hiện tại',[
  ['Io va a Roma.','verb-person','vado'],['Tu fa una pausa.','verb-person','fai'],
  ['Lui vengo con noi.','verb-person','viene'],['Noi potete entrare.','verb-person','possiamo'],
  ['Voi voglio restare.','verb-person','volete'],['Loro deve partire.','verb-person','devono'],
  ['Io sei una guida.','verb-person','sono'],['Tu ha la mappa.','verb-person','hai']
],has);
group('Chủ ngữ phối hợp và thành phần gián tiếp',[
  ['Io e Marco andiamo al museo.','verb-person'],['Marco e io andiamo al museo.','verb-person'],
  ['Con noi viene anche Anna.','verb-person'],['Secondo voi è pronto?','verb-person'],
  ['Tu hai una mappa.','verb-person'],['Noi siamo qui.','verb-person'],['Loro devono partire.','verb-person'],
  ['Con la guida andiamo al lago.','verb-person'],['La guida e il gruppo vanno al museo.','verb-person']
],lacks);
group('Passato prossimo',[
  ['Ho andato al museo.','auxiliary','Sono andato'],['Abbiamo arrivati tardi.','auxiliary','Siamo arrivati'],
  ['Maria ha arrivato ieri.','auxiliary','è arrivata'],['Io sono visitato il museo.','auxiliary','ho visitato'],
  ['Maria è arrivato.','participle','arrivata'],['Marco è arrivata.','participle','arrivato'],
  ['Noi siamo arrivato.','participle','arrivati'],['Le guide sono arrivati.','participle','arrivate']
],has);
group('Participi, passivo e genere non dichiarato',[
  ['Il museo è visitato ogni giorno.','auxiliary'],['Ho visitato il museo.','auxiliary'],
  ['Sono arrivata oggi.','participle'],['Lei è arrivato in anticipo.','participle'],
  ['Noi siamo arrivate ieri.','participle'],['Marco e Anna sono arrivati.','participle']
],lacks);
group('Verdetto e confronto con le risposte ammesse',[
  ['Mi dica.',{model:['Dica pure','Mi dica']},'correct'],['dica pure',{model:['Dica pure']},'correct'],
  ["L'hotel è qui.",{model:['L’hotel è qui.']},'correct'],['Vado   al museo.',{model:['Vado al museo.']},'correct'],
  ['La citta è bella.',{model:['La città è bella.']},'almost'],['Tu va al museo.',{},'needs-work'],
  ['Visitiamo il mercato.',{model:['Visitiamo il museo.']},'unchecked'],
  ['...',{model:['Sono qui.']},'unchecked'],['Testo libero.',{},'unchecked'],['',{},'unchecked']
],(s,ctx,v)=>assert.equal(review(s,ctx).verdict,v));
test('Sceglie il modello più vicino senza riscrivere una parafrasi',()=>{
  const r=review('Oggi visitiamo il mercato.',{model:['Il treno parte.','Oggi visitiamo il museo.']});
  assert.equal(r.score,null);assert.equal(r.suggestion,'Oggi visitiamo il museo.');
  assert(r.issues.some(i=>i.type==='model-extra'&&i.found==='mercato'));
  assert(r.issues.some(i=>i.type==='model-missing'&&i.explainVi.includes('museo')));
});
group('Kiểm đoạn văn',[
  ['Il museo museo è chiuso.','repetition',undefined,{mode:'paragraph'}],
  ['Oggi andiamo al museo e domani torniamo a casa','end-mark','.',{mode:'paragraph'}],
  [Array(40).fill('oggi').join(' ')+'.','long-sentence',undefined,{mode:'paragraph'}],
  ['Visitiamo il museo.','keyword',undefined,{mode:'paragraph',vocab:['punto di incontro']}]
],has);
group('Từ khóa và lặp có chủ ý',[
  ['Piano piano torniamo a casa.','repetition',{mode:'paragraph'}],
  ['Il punto di incontro è qui.','keyword',{vocab:['punto di incontro']}],
  ['Ho visitato L’HOTEL.','keyword',{vocab:["l'hotel"]}],['Museologia.','model-extra',{model:['Ciao.']}]
],lacks);
test('Hai vị trí è độc lập và một perché trên chuỗi gốc',()=>{
  const s='Il museo e aperto perche e domenica', r=review(s);
  assert.deepEqual([...r.issues.filter(i=>i.type==='accent').map(i=>i.start)],[9,18,25]);
  assert.equal(r.suggestion,'Il museo è aperto perché è domenica.');
});
test('Vị trí UTF-16 vẫn đúng sau emoji và nguyên âm tổ hợp',()=>{
  const r=review('🌿 Citta\u0300 bella, perche aperta.');
  assert.equal(r.issues.find(i=>i.type==='accent').found,'perche');
});
test('Đoạn hai câu và hai dòng',()=>{
  assert.equal(checker.sentences('Sono qui.\nIl museo è aperto.').length,2);
});
test('Không ghép hai dòng để sửa động từ trong đoạn viết',()=>{
  const result=review('Vieni anche tu\nVa bene.',{mode:'paragraph'});
  assert(!result.issues.some(i=>i.type==='verb-person'));
  assert.equal(result.checkedItalian,true);
});
test('So khớp từ khóa nguyên từ',()=>has('Ho visitato molti museologi.','keyword',undefined,{vocab:['museo']}));
test('Điểm giảm theo bằng chứng; câu tự do không có điểm giả',()=>{
  assert(review('Io va al museo.').score<review('Io vado al museo',{model:['Io vado al museo.']}).score);
  assert.equal(review('Stiamo esplorando.').score,null);
});
const text='Oggi visitiamo il museo.';
const ctx={lesson:2,mode:'sentence'};
const addition={type:'style',severity:'tip',start:0,end:4,found:'Oggi',fix:'Ora',explainVi:'Có thể dùng ora trong tình huống này.'};
function onlineChecker(handler,online=true){
  const c=sandbox(handler,online);Object.assign(c.remote,{enabled:true,endpoint:'https://example.org/check',timeoutMs:100});
  return c;
}
const response=(issues,suggestion='Ora visitiamo il museo.')=>({ok:true,json:async()=>({issues,suggestion})});
test('Mặc định tắt và không bao giờ gửi văn bản',async()=>{
  const c=sandbox(),local=c.review(text,ctx);assert.equal(c.remote.timeoutMs,15000);assert.equal(c.remote.enabled,false);
  assert.equal(await c.supplement(text,ctx,local),local);
});
test('Remote chỉ gửi ba trường và thêm gợi ý hợp lệ',async()=>{
  let payload;
  const c=onlineChecker(async(url,options)=>{payload=JSON.parse(options.body);assert.equal(options.credentials,'omit');return response([addition]);});
  const result=await c.supplement(text,ctx,c.review(text,ctx));assert.deepEqual(payload,{text,...ctx});
  assert.equal(result.issues.at(-1).type,'remote');assert.equal(result.suggestion,'Ora visitiamo il museo.');
});
for(const [name,handler] of [
  ['mất kết nối',async()=>{throw Error('offline');}],['HTTP 503',async()=>({ok:false})],
  ['JSON lỗi',async()=>({ok:true,json:async()=>{throw Error('JSON');}})],
  ['offset sai',async()=>response([{...addition,start:99}])],
  ['found khác văn bản',async()=>response([{...addition,found:'x'}])],
  ['severity lạ',async()=>response([{...addition,severity:'other'}])],
  ['timeout',async(_url,{signal})=>new Promise((_,reject)=>signal.addEventListener('abort',()=>reject(Error('timeout'))))]
]) test('Bảo toàn kết quả cục bộ khi '+name,async()=>{
  const c=onlineChecker(handler);c.remote.timeoutMs=8;const local=c.review(text,ctx);assert.equal(await c.supplement(text,ctx,local),local);
});
test('AI không ghi đè lỗi cục bộ cùng vị trí',async()=>{
  const c=onlineChecker(async()=>response([{...addition,start:0,end:6,found:'Perche'}]));
  const s='Perche vai?',local=c.review(s,ctx);assert.equal(await c.supplement(s,ctx,local),local);
});
test('Không gọi remote khi thiết bị offline',async()=>{
  let calls=0;const c=onlineChecker(()=>{calls++;},false);await c.supplement(text,ctx,c.review(text,ctx));assert.equal(calls,0);
});


test('Mạo từ bất định trước danh từ số nhiều',()=>has('Ho un musei sulla lista.','article'));
test('Danh từ giống cái dạng trần trong dữ liệu bài',()=>has('Il fonte è utile.','article','La '));
test('Hôm nay là ngày nào',()=>has('Oggi e domenica.','accent','è'));
test('Hai ngày nối với nhau',()=>lacks('Sabato e domenica sono libero.','accent'));
test('Giữ dấu cuối câu khi xóa khoảng trắng bên phải',()=>assert.equal(review('  io   vado  ').suggestion,'Io vado.'));
test('Chọn trợ động từ theo chủ ngữ rõ',()=>has('Io ha andato a Roma.','auxiliary','sono andato'));
test('Có thể thay toàn bộ đối tượng cấu hình remote',async()=>{
  let called=false;const c=sandbox(async()=>{called=true;return response([addition]);});
  c.remote={enabled:true,endpoint:'https://example.org/check',timeoutMs:500};
  await c.supplement(text,ctx,c.review(text,ctx));assert(called);
});


test('Bắt chữ thường ở câu thứ hai sau dấu chấm',()=>assert.equal(review('Io sono qui. domani parto.',{mode:'paragraph'}).suggestion,'Io sono qui. Domani parto.'));
test('Không tách ngày giờ và chức danh',()=>assert.equal(checker.sentences('Il sig. Rossi arriva alle 10.30. Poi parte.').length,2));
test('Động từ nguyên mẫu có chủ ngữ',()=>has('Noi fare una pausa.','verb-person','facciamo'));
test('Động từ nguyên mẫu sau cụm giới từ',()=>lacks('Per noi essere qui è importante.','verb-person'));
