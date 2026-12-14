/* 课堂知识卡和 PDF 共用一套编号，独立于试卷与习题记录。 */
const Knowledge=(()=>{
 const db=window.LESSONS,all=db.cards,lookup=new Map(all.map(c=>[c.id,c])),index=new Map()
 for(let c of all)for(let qid of c.r){if(!index.has(qid))index.set(qid,[]);index.get(qid).push(c)}
 const blank=()=>({seen:{},star:[],active:null})
 function valid(o){
  const n=blank()
  if(!o||typeof o!=='object')return n
  if(Array.isArray(o.star))n.star=[...new Set(o.star.filter(k=>lookup.has(k)))]
  for(let [k,d] of Object.entries(o.seen||{}))if(lookup.has(k)&&d&&[0,1,2].includes(d.grade)&&Number.isInteger(d.step)&&d.step>=0&&d.step<=3&&/^\d{4}-\d\d-\d\d$/.test(d.due))n.seen[k]={...d}
  let a=o.active
  if(a&&Array.isArray(a.ids)){
   let ids=[...new Set(a.ids.filter(k=>lookup.has(k)))]
   if(ids.length)n.active={ids,i:Math.max(0,ids.indexOf(a.ids[a.i])),back:!!a.back,dir:a.dir==='rev'?'rev':a.dir==='mask'?'mask':'front',done:!!a.done,ratings:Object.fromEntries(Object.entries(a.ratings||{}).filter(([id,g])=>ids.includes(id)&&[0,1,2].includes(g)))}
  }
  return n
 }
 const st=()=>state.cards,cur=()=>st().active,due=c=>st().seen[c.id]?.due<=day(),master=c=>st().seen[c.id]?.grade===2
 const isPriority=c=>c.r.some(id=>get(id)?.core),hasNote=c=>c.id==='C03'||c.r.some(id=>db.notes?.[id])
 const tier=['','课堂补充','重点掌握','核心必背'],types=['基础理论','对应辨析','中药','方剂','经络与腧穴','病例辨证']
 const hist=()=>[Object.keys(st().seen).length,all.filter(master).length,all.filter(due).length]
 const paint=t=>E(t).replace(/\*([^*]*)\*/g,'<strong>$1</strong>')
 const src=c=>c.s.split(',').map(r=>{let [i,p]=r.split(':');return db.sources[+i]+' 第'+p+'页'}).join('　·　')
 const link=(c,tag)=>'<a class="kPdf" target="_blank" rel="noopener" href="'+encodeURI(db.pdf)+(c?'#page='+c.pg:'')+'">'+E(tag||(c?'讲义 P.'+c.pg:'打印讲义'))+' ↗</a>'
 const level=c=>'<span class="kLevel t'+c.l+'">'+'★'.repeat(c.l)+' '+tier[c.l]+'</span>'
 let filters={ch:'',lv:'',kind:'',how:'all',dir:'front',text:'',order:'normal'},sub='list',practice=null
 const stars=['未学习','没记住','不熟悉','已掌握']
 function banner(){
  let [n,m,d]=hist()
  return '<section class="kBanner"><div class="kEmblem">'+I('book')+'</div><div><h2>知识背诵</h2><p>课件翻卡 · 已评 '+n+' / '+all.length+'　掌握 '+Math.round(100*m/all.length)+'%　今日待复习 '+d+'</p></div><div class="kCTA">'+(state.session?.mode==='exam'?'<small>交卷后开放</small>':link()+btn('nav','进入背诵 '+I('next'),'primary','knowledge'))+'</div></section>'
 }
 function options(values,sel){return values.map(([k,t])=>'<option value="'+k+'" '+(String(k)===String(sel)?'selected':'')+'>'+E(t)+'</option>').join('')}
 function selecter(key,label,values){return '<label>'+label+'<select data-kopt="'+key+'">'+options(values,filters[key])+'</select></label>'}
 function set(){
  let f=filters,s=f.text.trim().toLowerCase(),page=s.match(/^(?:p\.?\s*|第\s*)(\d+)\s*页?$/)
  let group=all.filter(c=>(f.ch===''||c.c===+f.ch)&&(f.lv===''||f.lv==='core'&&isPriority(c)||f.lv==='diff'&&hasNote(c)||f.lv==='main'&&c.l>=2||c.l===+f.lv)&&(f.kind===''||c.k===+f.kind)&&(f.dir!=='rev'||c.rev)&&(page?c.pg===Number(page[1]):!s||[c.id,c.q,...c.p,c.t,...c.r,src(c)].join(' ').replaceAll('*','').toLowerCase().includes(s)))
  return group.filter(c=>{let mark=st().seen[c.id];return ({all:true,star:st().star.includes(c.id),unseen:!mark,due:due(c),weak:mark&&mark.grade!==2})[f.how]})
 }
 function list(reset=false){
  if(state.session?.mode==='exam')return go('home')
  sub='list';focus=false;view='knowledge'
  if(reset)filters={ch:'',lv:'',kind:'',how:'all',dir:'front',text:'',order:'normal'}
  let [n,m,d]=hist(),a=cur(),old=a&&!a.done?lookup.get(a.ids[a.i]):null
  let base='<div class="kLibrary fade"><div class="kHeading"><div><div class="eyebrow">中医学　 /　课件精读</div><h1>知识背诵</h1></div>'+link(null,'打开打印版 · '+db.pages+' 页')+'</div>'
  base+='<section class="kLanding"><div><div class="kCounters"><span>已评 <b>'+n+'</b> / '+all.length+'</span><span>掌握率 <b>'+Math.round(m/all.length*100)+'%</b></span><span>今日待复习 <b>'+d+'</b></span></div>'+bar(n,all.length)+'<p>'+(old?'上次背到　'+old.id+'　'+E(old.q):'先背核心必背，再按易错点补齐。每张卡都能定位到讲义原页。')+'</p></div><div class="kCTA">'+(old?btn('kcResume','继续上次','primary'):'')+btn('kcDue','今日复习 '+d,'',0,d?'':'disabled')+'</div></section>'
  base+='<section class="panel kScope"><div class="kChooser">'+selecter('ch','章节',[['','全部章节'],...[...new Set(all.map(c=>c.c))].sort((a,b)=>a-b).map(i=>[i,CHAPTERS[i]])])+selecter('lv','范围',[['','全部重点'],['main','上篇 · 两星及以上'],[3,'★★★ 核心必背'],[2,'★★ 重点掌握'],[1,'★ 课堂补充'],['core','定向百题关联'],['diff','课件与原题对照']])+selecter('kind','类别',[['','全部类别'],...types.map((s,i)=>[i,s])])+selecter('how','学习状态',[['all','不限'],['unseen','尚未学习'],['star','我的收藏'],['weak','薄弱重背'],['due','复习到期']])+selecter('dir','问法',[['front','整卡默背'],['mask','遮住重点'],['rev','反向提问']])+selecter('order','顺序',[['normal','讲义顺序'],['rand','随机抽背']])+'</div><div class="kTools"><input id="kSearch" aria-label="搜索知识卡" placeholder="搜知识点、题号、卡号或讲义页，如 P13" value="'+E(filters.text)+'">'+btn('kcReset','重置','ghost small')+btn('kcBegin','开始背诵','primary')+'</div></section><div id="kRows"></div></div>'
  mount(base)
  $$('[data-kopt]').forEach(x=>x.onchange=()=>{filters[x.dataset.kopt]=x.value;rows()})
  $('#kSearch').oninput=e=>{filters.text=e.target.value;rows()}
  $('#kSearch').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();e.stopPropagation();begin(set())}}
  rows()
 }
 function rows(){
  const data=set()
  $('[data-a="kcBegin"]').disabled=!data.length
  $('#kRows').innerHTML='<div class="kHeadrow"><b>匹配 '+data.length+' 张</b><span>'+(filters.dir==='rev'?'根据背面线索，回想名称或归属':'正面只看问题，翻面自评')+'</span></div>'+data.map(c=>{
   let g=st().seen[c.id]?.grade
   return '<div class="kRow">'+ico('kcFav','star',st().star.includes(c.id)?'取消收藏':'收藏',c.id,st().star.includes(c.id))+btn('kcAt','<small>'+c.id+'　'+CHAPTERS[c.c]+'</small><span>'+E(c.q)+'</span>'+level(c)+'<small>'+(g===undefined?stars[0]:stars[g+1])+'</small>','plain kTitle',c.id)+link(c)+'</div>'
  }).join('')+(data.length?'':'<p class="kEmpty">没有符合条件的卡片。可以更换筛选条件，或点「重置」显示全部。</p>')
 }
 function begin(data,id){
  let ids=data.map(c=>c.id)
  if(!ids.length)return toast('当前没有符合条件的卡片')
  if(filters.order==='rand')ids=shuffle(ids)
  if(id)ids=[id,...ids.slice(ids.indexOf(id)+1),...ids.slice(0,ids.indexOf(id))]
  st().active={ids,i:0,back:false,dir:filters.dir,done:false,ratings:{}}
  render()
 }
 function star(id){
  const a=st(),on=a.star.includes(id)
  a.star=on?a.star.filter(k=>k!==id):[...a.star,id];persist()
  if(sub==='list')rows()
  else if(sub==='read')render(false,false)
  toast(on?'已取消收藏':'已收藏知识卡')
 }
 function answer(c,withLinks=true){
  return '<ol class="kFacts">'+c.p.map((p,i)=>'<li><span>'+pad(i+1)+'</span><div>'+paint(p)+'</div></li>').join('')+'</ol>'+
  (c.t?'<div class="kNote"><b>辨记</b>'+paint(c.t)+'</div>':'')+
  '<div class="kRefs"><span>'+E(src(c))+'</span> '+link(c)+'</div>'+
  (withLinks&&c.r.length?'<div class="kLinks"><small>关联题</small>'+c.r.map(id=>btn('kcQuiz',E(id)+' ↗','small ghost',id)).join('')+'</div>':'')
 }
 function contents(c,a){
  if(a.back)return '<h2>'+E(c.q)+'</h2>'+answer(c)
  let prompt=c.q,below=''
  if(a.dir==='mask'){
   below='<ol class="kFacts kBlanks">'+c.p.map((t,i)=>'<li><span>'+pad(i+1)+'</span><div>'+(t.includes('*')?E(t).replace(/\*[^*]+\*/g,'<em>　？　</em>'):'<em>　？　</em>')+'</div></li>').join('')+'</ol>'
  }else if(a.dir==='rev'&&c.rev){
   prompt=c.rev[0];below='<p class="kClue">'+E(c.rev[1])+'</p>'
  }
  return '<div class="kPrompt">'+(below?'':'<div class="kRose">'+I('book')+'</div>')+'<h2>'+E(prompt)+'</h2>'+below+'<div class="kHow">'+(a.dir==='rev'?'根据线索回想，再翻面核对':'共 '+c.p.length+' 项　·　先默背，再翻面')+'</div></div>'
 }
 function note(q){return db.notes?.[q.id]?'<div class="kNote kDispute"><b>课件对照</b>'+E(db.notes[q.id])+'</div>':''}
 function factsFromQuestion(q){
  if(state.session?.mode==='exam')return ''
  const found=index.get(q.id)||[]
  return found.length?'<div class="kLinks"><small>知识卡</small>'+found.map(c=>btn('kcPeek',c.id+'　'+E(c.q),'small ghost',c.id)).join('')+'</div>':''
 }
 function preview(c){
  modal('kpeek',c.id+' · '+CHAPTERS[c.c],'<div class="kPeek"><h3>'+E(c.q)+'</h3>'+answer(c,false)+btn('kcPeekFlip','试背这张卡','primary',c.id)+'</div>')
 }
 function openQuiz(id){
  const q=get(id)
  if(!q||q.flag)return
  practice={q,order:perm(q),pick:[],done:false}
  modal('kquiz','随卡练习 · '+q.id,'<div id="kCheck"></div>')
  checkQuiz()
 }
 function checkQuiz(){
  let {q,order,pick,done}=practice
  const match=pick.length===q.a.length&&pick.every(i=>q.a.includes(i))
  $('#kCheck').innerHTML='<small>'+(multi(q)?'多选':'单选')+' · 独立自测，不计入试卷与错题　·　1–5 选择，回车提交</small><h3>'+E(q.s)+'</h3><div class="kChoices">'+order.map((i,j)=>btn('kcPick',abc[j]+'　'+E(q.o[i])+(done&&q.a.includes(i)?'　✓':''),done&&q.a.includes(i)?'rightChoice':pick.includes(i)?done?'missChoice':'chosen':'',i,done?'disabled':'')).join('')+'</div>'+
   (done?'<h3>'+(db.notes?.[q.id]?(match?'符合原键':'原键给出'):(match?'回答正确':'再记一遍'))+'　'+E(ans(q))+'</h3>'+note(q)+'<p>'+E(q.why)+'</p>':'')+
   '<div class="actions">'+btn('close','返回知识卡')+(done?'':btn('kcSubmit','提交','primary',0,pick.length?'':'disabled'))+'</div>'
 }
// 只选题卡明确讲到的对象。方名、成语和对照项中的同名词容易误触发模型。
 const images={
  Y04:'附子 香附 熟地黄 五灵脂',Y07:'升麻 柴胡 麻黄 桂枝 大黄 石膏',Y08:'川芎 细辛 葛根 柴胡',Y15:'麻黄 桂枝 羌活 薄荷',Y16:'麻黄',Y17:'桂枝',Y18:'薄荷',Y19:'柴胡',Y21:'石膏',Y22:'知母',Y23:'黄芩',Y24:'黄连 黄柏',Y25:'连翘 金银花',Y29:'附子 干姜 肉桂',Y30:'大黄 芒硝',Y32:'秦艽 防己',Y34:'藿香',Y35:'苍术 厚朴',Y37:'茯苓',Y40:'川芎 郁金 丹参 红花',Y41:'川芎 郁金',Y42:'丹参 红花',Y46:'艾叶',Y49:'莱菔子',Y50:'使君子',Y51:'朱砂 磁石',Y53:'麝香 冰片',Y54:'羚羊角 天麻 钩藤',Y55:'羚羊角 天麻',Y56:'人参',Y57:'黄芪 白术',Y59:'当归',Y61:'山茱萸',Y62:'硫黄',Y63:'黄芩 艾叶 白术',
  F07:'干姜 人参 白术 炙甘草',F08:'附子 干姜 炙甘草',F10:'大黄 芒硝 枳实 厚朴',F14:'柴胡 黄芩',F18:'麻黄 桂枝',F19:'桂枝 白芍',F20:'金银花 连翘',F22:'石膏 知母 甘草 粳米',F23:'黄连 黄芩 黄柏 栀子',F25:'人参 白术 茯苓 甘草',F27:'熟地黄 当归 白芍 川芎',F28:'熟地黄 山茱萸 山药 泽泻 牡丹皮 茯苓',F29:'知母 黄柏',F35:'朱砂 黄连',F37:'香附 川芎 苍术 神曲 栀子',F40:'红花 当归 川芎 柴胡 甘草',F44:'川芎 羌活 细辛',F45:'天麻 钩藤',F51:'泽泻 猪苓 茯苓 白术 桂枝',
  Z14:'足三里 委中 列缺 合谷 内关',Z15:'攒竹 列缺 百会 神阙 听宫',Z21:'列缺 内关 外关 后溪',Z22:'足三里 委中 阳陵泉',Z23:'孔最 尺泽',Z24:'列缺',Z25:'商阳',Z26:'商阳 合谷 曲池 迎香',Z27:'合谷 曲池 迎香',Z29:'足三里 阳陵泉',Z31:'三阴交',Z32:'血海',Z33:'神门 少海',Z34:'后溪 听宫',Z35:'睛明 攒竹 至阴',Z36:'肺俞 脾俞',Z37:'肺俞',Z38:'委中 承山 至阴',Z41:'内关 外关',Z42:'瞳子髎',Z43:'风池',Z44:'阳陵泉',Z45:'大敦 太冲',Z46:'神阙 关元',Z47:'腰阳关 百会 水沟 承浆',Z48:'睛明 攒竹 迎香 水沟 承浆 听宫',Z51:'攒竹 列缺',Z53:'百会 合谷 列缺',Z63:'神阙',Z67:'曲池 合谷',Z70:'三阴交 关元 太冲 血海 足三里 阳陵泉'
 }
 const highlights={
  Y24:'心胃火 下焦湿热',Y25:'消肿散结 凉血止痢',Y29:'回阳救逆 温中散寒 引火归元',Y30:'泻下攻积 润燥软坚',
  Y35:'健脾明目 下气除满',Y41:'祛风止痛 利胆退黄',Y42:'除烦安神 活血通经',Y51:'清热解毒 聪耳明目',Y53:'活血通经 清热止痛',Y57:'补气升阳 燥湿安胎',Y63:'清热 散寒 健脾',
  F07:'君·温中 臣·补气 佐·健脾 使·调和',F08:'君·回阳 臣·通脉 佐使·调和',F10:'攻下 软坚 破气 行气',F18:'君·发汗 臣·散寒',F19:'君·解肌 臣·敛营',F20:'君药 君药',
  F22:'君·清热 臣·滋阴 佐使 佐使',F23:'心火 上焦 下焦 三焦',F25:'君·补气 臣·燥湿 佐·渗湿 使·调和',F27:'君·滋阴 臣·补血 佐·敛阴 佐·行气',
  F28:'补肾 补肝 补脾 泄浊 清虚热 渗湿',F51:'君·利水 臣·渗湿 臣·渗湿 佐·健脾 佐·化气',
  Z14:'肚腹 腰背 头项 面口 胸胁',Z41:'掌侧·心包 背侧·三焦',Z53:'平刺 直刺 向肘斜刺'
 }
 function visual(c){
  let element={A11:'练47',A13:'q0020',A14:'q0028',A15:'q0026',A17:'q0025'}[c.id]
  if(element)return get(element)
  const body=c.c===10, pool=body?window.PINS:SPECIMENS
  const picked=(images[c.id]||'').split(' ').filter(n=>n&&pool?.[n]&&[c.q,...c.p].join(' ').includes(n))
  if(!picked.length)return null
  let tips=highlights[c.id]?.split(' ')
  return {id:'card'+c.id,cardTips:tips?.length===picked.length?tips:null,kind:body?'body':'specimen',c:c.c,models:body?[]:picked.map(n=>[n,SPECIMENS[n].id]),pins:body?picked:[],a:picked.map((_,i)=>i),o:picked,cue:[],neg:false,kLabel:'对照记忆 · '+c.id}
 }
 function render(scroll=true,motion=true){
  const a=cur()
  if(!a)return list()
  if(a.done)return complete()
  const c=lookup.get(a.ids[a.i]),count=a.ids.length,have=Object.keys(a.ratings).length
  sub='read';view='knowledge'
  let plate=a.back&&visual(c)
  let top='<div class="kStudy"><div class="kReadTop"><div class="kTools">'+btn('kcList',I('back')+' 目录','small ghost')+'<b>'+CHAPTERS[c.c]+'</b></div><div class="tool">'+ico('kcFav','star','收藏 S',c.id,st().star.includes(c.id))+ico('focus','focus','专注 Z','',focus)+ico('full','full','全屏 F')+'</div></div><div class="kProgress"><b>'+(a.i+1)+' / '+count+'</b>'+bar(have,count)+'<small>已评 '+have+'　剩余 '+(count-have)+'</small></div>'
  let body='<div class="kLayout '+(plate?'kWith':'')+'"><section class="kPaper '+(a.back?'kBack':'kFront')+(motion?' kFlip':'')+'"><div class="kFolio">'+level(c)+'<small>'+c.id+'　 /　'+(a.back?'答案':a.dir==='rev'?'反向提问':a.dir==='mask'?'遮词回忆':'默背')+'</small></div><div class="kReading" aria-live="polite">'+contents(c,a)+'</div>'+
   (a.back?'<div class="kGrade">'+['没记住','不熟悉','已掌握'].map((t,i)=>btn('kcRate','<kbd>'+(i+1)+'</kbd> '+t,a.ratings[c.id]===i?'marked':'',i)).join('')+'</div>':'')+
   '<div class="kMoves">'+btn('kcPrev',I('prev')+'上一张','ghost',0,a.i?'':'disabled')+btn('kcTurn',a.back?'回到正面':'翻看答案',a.back?'':'primary')+btn('kcNext',a.i===count-1?'完成本轮':'下一张'+I('next'),'ghost')+'</div></section>'+
   (plate?'<section class="stage"></section>':'')+'</div><p class="kHelp focusHide">空格 / 回车 翻面　　← → 切换　　1–3 自评　　S 收藏　　Z 专注</p></div>'
  mount(top+body,scroll)
  if(plate){exhibit($('.kLayout .stage'),plate);if(plate.kLabel)$('.kLayout .stage .keyline span').textContent=({Y25:'同为清热解毒、疏散风热，连翘入药取果实。',F28:'纵向成对，上排三补，下排三泻。',Z41:'同为腕上二寸，一掌一背。',Z14:'前四穴为四总穴歌，内关为课堂补充。'})[c.id]||'图示选取部分实物或穴位，完整要点见卡片。'}
  if(!a.back)$('.kFront .kReading').onclick=()=>{if(!window.getSelection().toString())turn()}
  persist()
 }
 function complete(){
  let a=cur();a.done=true;a.back=false;sub='done';focus=false
  const n=a.ids.length,v=Object.values(a.ratings),m=v.filter(x=>x===2).length
  mount('<section class="panel kComplete"><div class="eyebrow">本轮回顾</div><h1>已掌握 '+m+' / '+n+' 张</h1><p>没记住 '+v.filter(x=>x===0).length+'　不熟悉 '+v.filter(x=>x===1).length+'　未自评 '+(n-v.length)+'</p><div class="kCTA">'+btn('kcList','返回目录')+btn('kcAgain','再背一轮')+(m<n?btn('kcRetry','复习薄弱与未评','primary'):'')+'</div></section>')
  persist()
 }
 function turn(){let a=cur();a.back=!a.back;render()}
 function jumpTo(i){
  if(i<0)return
  let a=cur()
  if(i>=a.ids.length)return complete()
  a.i=i;a.back=false;render()
 }
 function rate(n){
  let a=cur()
  if(!a.back)return toast('翻面核对后再自评')
  let id=a.ids[a.i],old=st().seen[id],step=n===0?0:n===1?1:Math.min(3,old?.grade===2?(old.step+(old.date===day()?0:1)):1)
  st().seen[id]={grade:n,step,date:day(),due:day([0,1,3,7][step])}
  a.ratings[id]=n
  jumpTo(a.i+1)
 }
 function action(k,x){
  if(state.session?.mode==='exam')return toast('请先交卷')
  let c=lookup.get(x),a=cur()
  switch(k){
   case 'kcList':return list()
   case 'kcReset':return list(true)
   case 'kcFav':return star(x)
   case 'kcDue':filters.dir='front';return begin(all.filter(due))
   case 'kcBegin':case 'kcAt':return begin(set(),x)
   case 'kcResume':return render()
   case 'kcTurn':return turn()
   case 'kcRate':return rate(+x)
   case 'kcPrev':return jumpTo(a.i-1)
   case 'kcNext':return jumpTo(a.i+1)
   case 'kcAgain':case 'kcRetry':filters.dir=a.dir;return begin(a.ids.filter(id=>k==='kcAgain'||a.ratings[id]!==2).map(id=>lookup.get(id)))
   case 'kcPeek':return preview(c)
   case 'kcPeekFlip':return modal('kpeek','默背 · '+x,'<div class="kPeek"><h3>'+E(c.q)+'</h3><p>共 '+c.p.length+' 项，试着先说出每一项。</p>'+btn('kcPeek','翻看答案','primary',x)+'</div>')
   case 'kcQuiz':return openQuiz(x)
   case 'kcPick':{
    let t=+x,p=practice.pick
    practice.pick=multi(practice.q)?(p.includes(t)?p.filter(i=>i!==t):p.concat(t)):[t]
    return checkQuiz()
   }
   case 'kcSubmit':practice.done=true;return checkQuiz()
  }
 }
 function quizKeys(e,k,enter){
  if(!practice||dialog!=='kquiz')return
  if(enter&&!e.target.closest?.('button,a')){
    e.preventDefault()
    if(practice.done)closeModal()
    else if(practice.pick.length)action('kcSubmit')
  }else if(!practice.done&&/^[1-5]$/.test(k)){
    e.preventDefault()
    action('kcPick',practice.order[+k-1])
  }
 }
 function keys(e,k,enter){
  if(sub!=='read')return
  const a=cur()
  if(enter){e.preventDefault();turn()}
  else if(['arrowleft','arrowright'].includes(k)){e.preventDefault();jumpTo(a.i+(k==='arrowleft'?-1:1))}
  else if(['1','2','3'].includes(k)){e.preventDefault();rate(Number(k)-1)}
  else if(k==='s')star(a.ids[a.i])
  else if(k==='z')handle('focus')
 }
 return {blank,valid,banner,list,note,quizKeys,action,keys,factsFromQuestion,reading:()=>sub==='read',redraw:()=>render(false,false)}
})()
