import {mkdirSync,writeFileSync} from 'node:fs';
import {inspect} from './depth-report.mjs';
const key = text=>text.toLocaleLowerCase('it').trim().replace(/\s+/g,' ');
const set=text=>new Set(text.split('|'));
const feminineElided=set("l'attesa|l'intestazione|l’allergia alle arachidi|l’entrata laterale dell’albergo");
const nounGender={attenzione:'f','tempo libero':'m',margine:'m','cue card':'f',fonte:'f',leggenda:'f'};
const plural={"il museo":"i musei","la mano":"le mani","l'uomo":"gli uomini","il problema":"i problemi","il programma":"i programmi","l'hotel":"gli hotel","la guida":"le guide","il lago":"i laghi","il bagaglio":"i bagagli","il feedback":"i feedback","la privacy":"—","la città":"le città","il CTA":"i CTA","il turista/la turista":"i turisti / le turiste"};
const participle={essere:'stato',fare:'fatto',vedere:'visto',prendere:'preso',rimanere:'rimasto',prevedere:'previsto',proporre:'proposto',dispiacersi:'dispiaciuto',risolvere:'risolto',coinvolgere:'coinvolto',interrompere:'interrotto',attendere:'atteso',uscire:'uscito'};
const essere=set('partire|arrivare|rientrare|entrare|uscire|tornare|rimanere|andare|risalire|ripartire|bisognare');
const either=set('potere|dovere|volere|proseguire');
const lemmas={mostrarle:'mostrare',spiegarle:'spiegare',consigliarle:'consigliare',accompagnarla:'accompagnare',aiutarla:'aiutare',informarla:'informare',aspetti:'aspettare',prenda:'prendere',entri:'entrare',attenda:'attendere',ripartiremo:'ripartire',rientreremo:'rientrare',bisogna:'bisognare'};
const adjectives={'benvenuto/a; benvenuti/e':'benvenuto/a/i/e','benvenuto/a':'benvenuto/a/i/e','conosciuto/a per':'conosciuto/a/i/e',vivace:'vivace / vivaci',restaurato:'restaurato/a/i/e',conservato:'conservato/a/i/e','caratterizzato da':'caratterizzato/a/i/e',vietato:'vietato/a/i/e',permesso:'permesso/a/i/e',incluso:'incluso/a/i/e',escluso:'escluso/a/i/e'};
const adverbs=set("ieri|stamattina|già|infine|originariamente|successivamente|inoltre|invece|un tempo|tra poco|più tardi|ancora non|all'epoca|in passato|dietro");
const preps=set('verso|prima di|dopo|accanto a|di fronte a|davanti a|entro|a pochi minuti da');
const expressions=set('piacere|è possibile|detto semplicemente|ci incontreremo|serve per|a piedi|mi segua|si accomodi|mi dica|vada dritto|resti qui|faccia attenzione|tenga presente|una specie di|un tempo');
function classify(term) {
  const t=key(term);
  if (adjectives[t] || (!t.includes(' ') && t.endsWith('o/a'))) return {pos:'adj',forms:adjectives[t] || t.slice(0,-3)+'o/a/i/e'};
  if (adverbs.has(t)) return {pos:'adv'};
  if (preps.has(t)) return {pos:'prep'};
  if (expressions.has(t) || /[.!?…;:]/.test(t)) return {pos:'phrase'};
  const article=/^(il |lo |i |gli |la |le |uno? |una |[lu]n?['’])/.exec(t)?.[1]?.trim();
  if (article || nounGender[t]) {
    const gender=nounGender[t] || (t==='il turista/la turista'?'mf':/^(la|le|una|un['’])$/.test(article)||feminineElided.has(t)?'f':'m');
    return {pos:'noun',gender,...(plural[t] && {plural:plural[t]})};
  }
  const lemma=lemmas[t] || t;
  if (!lemma.includes(' ') && (/([aei]re|[aei]rsi)$/.test(lemma) || lemma==='proporre')) {
    const group=lemma==='fare'?'are':lemma==='proporre'?'ere':lemma.endsWith('arsi')?'arsi':lemma.endsWith('ersi')?'ere':lemma.endsWith('irsi')?'ire':lemma.slice(-3);
    const aux=either.has(lemma)?'cả hai':essere.has(lemma)||lemma.endsWith('rsi')?'essere':'avere';
    return {pos:'verb',group,aux,...(participle[lemma]&&{participle:participle[lemma]}),...(lemma!==t&&{note:'Nguyên mẫu: '+lemma}),...(lemma==='iniziare'&&{note:'Có tân ngữ: abbiamo iniziato il tour. Khi chính sự việc bắt đầu: il tour è iniziato.'})};
  }
  if (t.split(' ').length>=2) return {pos:'phrase'};
  throw Error('Chưa phân loại: '+term);
}

const terms=await inspect(()=>lessons.flatMap(l=>LessonSteps.make(l).steps.filter(s=>s.kind==='vocab').map(s=>[l.number,s.row[0]])));
const data=Object.fromEntries(terms.map(([n,it])=>['L'+n+':'+key(it),classify(it)]));
// The article lesson also teaches these nouns inside the grammar table.
for (const it of ["il museo","la mano","il problema","il programma","il turista/la turista","l'hotel","l'uomo"])
  data['L2:'+it]=classify(it);
mkdirSync('data',{recursive:true});
writeFileSync('data/vocab-meta.json',JSON.stringify(data,null,1)+'\n');
console.log('PASS '+terms.length+' dòng có từ loại');

