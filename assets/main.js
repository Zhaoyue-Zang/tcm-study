'use strict'
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s))
const escapeHtml=v=>String(v??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c])
const E=escapeHtml,abc='ABCDEF',key='zangs.studio.v2',modes={quick:'快速练习',exam:'模拟考试',study:'背题模式',review:'考后复盘'}
const icons={
 home:'M3 11 12 3 21 11V21H14V14H10V21H3Z',back:'M20 12H4M11 5L4 12L11 19',arrow:'M3 12H21M14 5L21 12L14 19',next:'M9 5L16 12L9 19',prev:'M15 5L8 12L15 19',down:'M5 9L12 16L19 9',up:'M5 15L12 8L19 15',star:'M12 2L15.1 8.4L22 9.3L17 14.2L18.2 21L12 17.8L5.8 21L7 14.2L2 9.3L8.9 8.4Z',
 quick:'M14 2 4 14H11L10 22 20 9H13Z',study:'M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20M5.5 9.5H8M5.5 13H8M16 9.5H18.5M16 13H18.5',
 exam:'M8 5H5Q3 5 3 7V20Q3 22 5 22H19Q21 22 21 20V7Q21 5 19 5H16M8 3H16V7H8ZM7.5 12H16.5M7.5 16H13',
 clock:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',
 focus:'M2 9V4H7M17 4H22V9M22 15V20H17M7 20H2V15M16 12A4 4 0 1 1 8 12A4 4 0 1 1 16 12',
 full:'M3 9V3H9M15 3H21V9M21 15V21H15M9 21H3V15',
 mute:'M3 9H7L12 5V19L7 15H3ZM16 9L22 15M22 9L16 15',
 sound:'M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19',
 settings:'M4 6H14M18 6H21M4 12H8M12 12H21M4 18H14M18 18H21M18 6A2 2 0 1 1 14 6A2 2 0 1 1 18 6M12 12A2 2 0 1 1 8 12A2 2 0 1 1 12 12M18 18A2 2 0 1 1 14 18A2 2 0 1 1 18 18',
 grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
 chart:'M4 21H21M4 21V4M8 17V12M13 17V6M18 17V9',check:'M4 13L9 18L20 6',
 close:'M6 6L18 18M18 6L6 18',wrong:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9L15 15M15 9L9 15',
 history:'M3 11A9 9 0 1 1 5 18M3 5V11H9M12 7V12L15 15',help:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M9 9Q9 6 12 6Q15 6 15 9Q15 11 12 12V13M12 17V17.1',cube:'M12 2L21 7V17L12 22L3 17V7ZM3 7L12 12L21 7M12 12V22',target:'M21 12A9 9 0 1 1 3 12A9 9 0 1 1 21 12M17 12A5 5 0 1 1 7 12A5 5 0 1 1 17 12M12 12L21 3',book:'M5 3H20V21H5Q2 21 2 18V6Q2 3 5 3M5 3V21M10 8H16M10 12H14',
 grip:'M8 6V6.2M14 6V6.2M8 12V12.2M14 12V12.2M8 18V18.2M14 18V18.2',spark:'M12 2C13 10 14 11 22 12C14 13 13 14 12 22C11 14 10 13 2 12C10 11 11 10 12 2Z',flame:'M12 22C4 22 1 14 7 7L9 11Q12 8 12 2C25 13 19 22 12 22ZM11 21Q8 18 13 13Q17 19 13 21',
 minus:'M5 12H19',plus:'M5 12H19M12 5V19',reload:'M4 10Q6 2 14 4Q22 6 20 14Q18 22 10 20Q5 19 4 15M4 4V10H10'
}
function I(name){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[name]+'"/></svg>'}
function btn(a,t,cls='',x='',extra=''){return '<button class="'+cls+'" data-a="'+a+'" data-x="'+E(x)+'" '+extra+'>'+t+'</button>'}
function ico(a,k,label,x='',on=false){return btn(a,I(k),'icon'+(on?' on':''),x,'aria-label="'+label+'" title="'+label+'"')}
const pill=(s,cl='')=>'<span class="pill '+cl+'">'+E(s)+'</span>'
const pad=n=>String(n).padStart(2,'0'),ans=q=>q.a.map(x=>q.o[x]).join('、'),by=new Map(BANK.map(q=>[q.id,q])),get=id=>by.get(id)
const day=(n=0)=>{let d=new Date();d.setDate(d.getDate()+n);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
const now=()=>Date.now(),pct=(a,b)=>b?Math.round(a/b*100)+'%':'—',multi=q=>q.a.length>1,bar=(a,b)=>'<div class="bar" role="progressbar" aria-valuenow="'+a+'" aria-valuemax="'+b+'"><i style="width:'+Math.min(100,a/(b||1)*100)+'%"></i></div>'
const shuffle=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
function perm(q){
 let arr=q.o.map((_,i)=>i),normal=arr.filter(i=>!/^以上|^上述|^前四项/.test(q.o[i])),pinned=arr.filter(i=>!normal.includes(i))
 let x=shuffle(normal);if(x.length>1&&x.every((v,i)=>v===normal[i]))x.push(x.shift())
 return x.concat(pinned)
}
const match=(q,p)=>p.length===q.a.length&&new Set(p).size===p.length&&q.a.every(n=>p.includes(n))
const initClock=()=>({show:true,mode:'clock',run:false,base:0,start:0,x:null,y:null})
function defaults(){return {v:2,scope:'core',pref:{sound:true,intro:true,low:matchMedia('(prefers-reduced-motion: reduce)').matches,font:18,flip:false},clock:initClock(),h:{},fav:[],wrong:{},due:{},days:{},session:null,history:[],series:0,record:0,custom:[],packs:[],recent:null,cards:Knowledge.blank()}}
let storeProtected=false, state=defaults(),view='home',lastView='home',focus=false,session=null,dialog='',audioCtx,toastT,page=0,search='',filter='all',chFilter=-1,setup={},saved=true,modalAfter=null,segment=0,saveT=0,clockTimer=0,backupData=null,reviewOrigin='report'
function toast(msg){const t=$('#toast');t.textContent=msg;t.className='shown';clearTimeout(toastT);toastT=setTimeout(()=>t.className='',2700)}
function persist(){
 if(storeProtected){$('#saveState').textContent='原存档无法读取，已保护，请先导出本轮进度并恢复备份';return}
 try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{if(saved)toast('未能写入本地存档，请在设置中导出备份');saved=false}
 $('#saveState').textContent=saved?'✓  学习记录已保存在本机':'无法保存，请在设置中导出记录'
}
function validQ(q){return q&&/^u[a-zA-Z0-9_-]{1,35}$/.test(q.id)&&Array.isArray(q.o)&&q.o.length>=4&&q.o.length<=6&&q.o.every(v=>typeof v==='string'&&v.trim())&&new Set(q.o).size===q.o.length&&Number.isInteger(q.c)&&q.c>=0&&q.c<12&&Array.isArray(q.a)&&q.a.length>0&&q.a.length===new Set(q.a).size&&q.a.every(i=>Number.isInteger(i)&&i>=0&&i<q.o.length)&&['why','s'].every(k=>typeof q[k]==='string'&&q[k].trim())}
function normalize(q){return {id:q.id,s:q.s,c:q.c,o:q.o,a:q.a,why:q.why,ref:String(q.ref||'自定义题库'),tip:String(q.tip||ans(q)),point:String(q.point||CHAPTERS[q.c]).slice(0,40),core:0,cue:[CHAPTERS[q.c],String(q.point||'知识关联').slice(0,12)],kind:'route',pins:[],models:[],neg:/错误|不属|不是|不包括|除外/.test(q.s)}}
function applyState(data){
 if(!data||data.v!==2)throw Error('版本不兼容')
 const n=defaults();for(let key of Object.keys(n))if(key in data)n[key]=data[key]
 n.pref={...defaults().pref,...n.pref};n.clock={...initClock(),...n.clock};n.clock.original=+n.clock.original||1500;n.clock.base=+n.clock.base||0
 if(!Array.isArray(n.custom)||!n.custom.every(validQ)||!Array.isArray(n.fav)||!Array.isArray(n.history)||['h','days','due','wrong'].some(k=>!n[k]||typeof n[k]!=='object'))throw Error('记录格式错误')
 const pool=new Map([...BANK,...n.custom].map(q=>[q.id,q]))
 Packs.checkSaved(n.packs,pool)
 if(pool.size!==BANK.length+n.custom.length)throw Error('编号重复')
 for(const s of [n.session,...n.history].filter(Boolean)){
  if(!['quick','study','exam'].includes(s.mode)||!Array.isArray(s.ids)||!s.ids.length||!s.ids[s.i])throw Error('题目记录不完整')
  for(const id of s.ids){
   const q=pool.get(id),item=s.items?.[id],valid=a=>Array.isArray(a)&&a.every(v=>Number.isInteger(v)&&v>=0&&v<q.o.length)&&new Set(a).size===a.length
   if(!q||!item||!valid(item.order)||item.order.length!==q.o.length||!valid(item.pick))throw Error('题目记录不完整')
  }
 }
 if(n.session){
  const s=n.session,archived=new Set(BANK.filter(q=>q.flag).map(q=>q.id))
  const before=s.ids.slice(0,s.i).filter(id=>!archived.has(id)).length
  s.ids=s.ids.filter(id=>!archived.has(id))
  if(!s.ids.length)n.session=null
  else s.i=Math.min(before,s.ids.length-1)
 }
 n.fav=n.fav.filter(id=>pool.has(id));n.custom=n.custom.map(normalize)
 if(!['core','classic','all','old','added'].includes(n.scope)&&!n.packs.some(p=>p.id===n.scope))n.scope='core'
 for(let [k,d] of Object.entries(n.days)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||!['n','ok','read','sec'].every(field=>Number.isFinite(d?.[field])))throw Error('日期格式错误')
 }
 for(let list of [n.h,n.wrong,n.due])for(let [id,o] of Object.entries(list))if(!pool.has(id)||!o||typeof o!=='object')throw Error('题号无效')
 for(const w of Object.values(n.wrong)){w.streak=w.streak===1?1:0;w.n=+w.n||1}
 for(const h of Object.values(n.h)){h.n=+h.n||0;h.ok=+h.ok||0}
 for(const s of n.history)if(![s.good,s.score,s.end].every(Number.isFinite))throw Error('成绩错误')
 if(n.session&&!Number.isInteger(n.session.i))throw Error('进度无效')
 n.cards=Knowledge.valid(n.cards)
 state=n;by.clear();[...BANK,...state.custom].forEach(q=>by.set(q.id,q))
}
try{const old=localStorage.getItem(key);if(old)applyState(JSON.parse(old))}catch{storeProtected=true;saved=false;toast('未能读取存档，请检查浏览器存储权限或恢复备份')}
function tone(ok=true,force=false){
 if(!state.pref.sound&&!force)return
 try{
  audioCtx??=new AudioContext();if(audioCtx.state==='suspended')audioCtx.resume()
  ;(force?[660,880,990,880,990]:ok?[587.33,880,1174.66]:[330,293.66]).forEach((hz,i)=>{
   let a=audioCtx.createOscillator(),gain=audioCtx.createGain(),t=audioCtx.currentTime+i*(force?.2:.095)
   a.frequency.value=hz;a.type='sine';gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(force?.11:.045,t+.015);gain.gain.exponentialRampToValueAtTime(.0001,t+.43);a.connect(gain);gain.connect(audioCtx.destination);a.start(t);a.stop(t+.46)
  })
 }catch{}
}
const today=()=>state.days[day()]??={n:0,ok:0,sec:0,read:0}
const originalBank=BANK.filter(q=>!q.flag),eighthBank=originalBank.filter(q=>q.id.startsWith('q'))
const selected=(scope=state.scope)=>Packs.find(scope)?.ids.map(get)??(scope==='classic'?originalBank.slice():scope==='old'?eighthBank.slice():scope==='core'?originalBank.filter(q=>q.core).sort((a,b)=>a.core-b.core):scope==='added'?state.custom.filter(q=>!q.flag):[...by.values()].filter(q=>!q.flag))
const lib=(v)=>v==='fav'?state.fav.map(get).filter(q=>q&&!q.flag):v==='wrong'?Object.keys(state.wrong).map(get).filter(q=>q&&!q.flag):v==='due'?Object.keys(state.due).filter(id=>state.due[id].day<=day()).map(get).filter(q=>q&&!q.flag):selected(v)
const titles={core:'临五定向百题',classic:'原综合题库',all:'全部题库',old:'第八轮题库',added:'新增题库',wrong:'错题本',fav:'收藏夹',due:'今日复习',bank:'章节题库',history:'学习记录'}
const flagged=BANK.filter(q=>q.flag),activeCount=()=>by.size-flagged.length
Packs.init()
function pending(){
 modal('pending','待核对 · '+flagged.length+' 题','<p>这些题保留旧库答案供回查，均未纳入练习和计分。</p>'+flagged.map(q=>'<div class="line"></div><small>'+E(q.ref)+'</small><h3>'+E(q.s)+'</h3><p>'+q.o.map((t,i)=>abc[i]+'　'+E(t)).join('<br>')+'</p><p class="gold">原标示答案　'+E(ans(q))+'</p><p>'+E(q.flag)+'</p>').join(''))
}
const current=()=>get(session.ids[session.i]),item=()=>session.items[current().id],solved=s=>s.ids.filter(id=>s.items[id].done).length
const counts=a=>[a.filter(q=>!multi(q)).length,a.filter(multi).length]
const stat=(ic,v,u,t)=>'<div class="stat">'+I(ic)+'<div><b>'+v+'<small>'+u+'</small></b><small>'+t+'</small></div></div>'
const heading=(name,action='')=>'<div class="sectionTitle"><h2>'+name+'</h2>'+action+'</div>'
function prefs(){
 document.body.classList.toggle('low',state.pref.low)
 document.body.classList.toggle('focus',focus&&(view==='session'||view==='knowledge'))
 document.documentElement.style.setProperty('--text',Math.max(14,Math.min(26,+state.pref.font||18))+'px')
}
function header(){
 prefs()
 $('#head').innerHTML='<div class="nav">'+btn('home','<img src="assets/leaf.svg" alt=""><span><em>Zang · </em>中医学基地</span>','brand plain')+
 '<nav class="tabs">'+[['home','学习首页'],['bank','题库'],['knowledge','知识背诵'],['atlas','记忆图鉴'],['wrong','错题本'],['fav','收藏夹'],['history','学习记录']].map(([v,t])=>btn('nav',t,view===v?'active':'',v)).join('')+'</nav><div class="tool">'+
 ico('sound',state.pref.sound?'sound':'mute','音效')+ico('full','full','全屏 F')+ico('prefs','settings','设置与备份')+(state.clock.show?'<div class="clockspace"></div>':ico('clockShow','clock','显示时钟 T'))+'</div></div>'+Pocket.tabs()
 drawClock()
}
function mount(html,scroll=true){
 Lab.stop();header();$('#app').innerHTML=html;Pocket.refresh()
 if(scroll)window.scrollTo(0,0)
}
const empty=(title,desc='')=>'<div class="empty">'+I('book')+'<h3>'+title+'</h3><div>'+desc+'</div>'+btn('nav','浏览题库','', 'bank')+'</div>'
function go(v){
 if(view!==v)focus=false
 closeModal();view=v;page=0;search='';filter='all';chFilter=-1;segment=0
 if(v==='home')home();else if(v==='knowledge')Knowledge.list();else if(v==='atlas')atlas();else if(v==='history')historyView();else if(v==='session')renderSession();else if(v==='report')report();else library()
}
function scopeChoice(){
 const choices=[['core','定向百题'],['classic','原综合库 '+originalBank.length],['old','第八轮 '+eighthBank.length],['all','全库 '+activeCount()]]
 return '<div class="pills scopeChoice" role="group" aria-label="切换题库">'+choices.map(([k,label])=>btn('scope',label,state.scope===k?'active':'',k,'aria-pressed="'+(state.scope===k)+'"')).join('')+'</div>'
}
function home(){
 let d=today(),pool=selected(),n=pool.filter(q=>state.h[q.id]?.n).length,cnt=counts(pool),s=state.session,remain=s?solved(s):n,max=s?s.ids.length:pool.length
 let cons=0,offset=d.n||d.read?0:1;while(state.days[day(-offset-cons)]?.n||state.days[day(-offset-cons)]?.read)cons++
 const cards=[['quick','快速练习','即时判题 · 逐题解析','#edd09b','#b88e4e20','#574531'],['exam','模拟考试','自主组卷 · 交卷评分','#9ec9eb','#759ccc21','#324b62'],['study','背题模式','直看答案 · 图解记忆','#9bd6c3','#448a7a26','#2d504c']]
 let h='<div class="fade"><section class="hero"><canvas class="land"></canvas><div class="copy"><div class="eyebrow">'+(s?'继续上次学习':'中医学　/　选择题练习')+'</div><h1>'+(s?modes[s.mode]:E(Packs.title(state.scope)))+'</h1><p>'+(s?E(s.title)+'　·　第 '+(s.i+1)+' 题　'+CHAPTERS[get(s.ids[s.i]).c]:'单选 '+cnt[0]+' 题　 ·　 多选 '+cnt[1]+' 题　 ·　 '+(state.scope==='core'?'历届回忆重点与考点补缺':'按章节系统复习'))+'</p><div class="go">'+btn(s?'resume':'direct',(s?'继续学习':'开始练习')+I('arrow'),'primary')+btn('setup',I('grid')+' 选择章节','','quick')+'</div><div class="deck">'+bar(remain,max)+'<span>'+(s&&s.mode==='study'?'已读':'已答')+' '+remain+' / '+max+' 题</span></div></div><div class="spec"><div class="orbit"></div><div class="heroart"><img src="assets/stills/flora_forsythia.webp" alt="连翘标本"></div></div><div class="specLabel">连 翘<span>Forsythia suspensa</span></div></section>'
 h+='<div class="stats">'+stat('check',d.n,'题','今日答题')+stat('target',pct(d.ok,d.n),'','今日正确率')+stat('clock',Math.floor(d.sec/60),'分钟','今日专注')+stat('flame',cons,'天','连续学习')+stat('spark',state.record,'题','最高连对')+'</div>'+heading('学习模式',scopeChoice())+'<div class="modes">'+cards.map(([id,note,txt,ink,wash,edge])=>btn('setup','<span class="glyph">'+I(id)+'</span><div><strong>'+note+'</strong><p>'+txt+'</p></div>'+I('next'),'mode',id,'style="--ink:'+ink+';--wash:'+wash+';--edge:'+edge+'"')).join('')+'</div>'
 h+=(s?.mode==='exam'?'':Packs.strip())+Knowledge.banner()+'<div class="cols"><section class="panel">'+heading('章节进度',btn('nav','查看题库 '+I('next'),'plain small','bank'))+chaptersView(pool)+'</section><div class="stack"><section class="panel">'+heading('复习清单')+['due','wrong','fav'].map((k,i)=>btn('nav',I(['history','wrong','star'][i])+'<span>'+titles[k]+'</span><span class="right dim">'+lib(k).length+' 题</span>'+I('next'),'chapter',k)).join('')+'</section><section class="panel">'+heading('薄弱章节')+weak()+'</section><section class="panel">'+heading('最近模拟',btn('nav','全部记录','plain small','history'))+(state.history.length?scoreRow(state.history[0],0):'<p>交卷后在这里回看成绩与错题。</p>')+'</section></div></div></div>'
 mount(h);landscape()
 if($('#intro').hidden&&!state.pref.low)Lab.show($('.heroart'),'flora_forsythia','',true,state.pref.low)
}
function chaptersView(pool){
 return CHAPTERS.map((c,i)=>{
  let subset=pool.filter(q=>q.c===i),n=subset.filter(q=>state.h[q.id]?.n).length
  if(!subset.length)return ''
  return btn('chapter','<em>'+pad(i+1)+'</em>'+c+bar(n,subset.length)+'<small>'+n+' / '+subset.length+'</small>'+I('next'),'chapter',i)
 }).join('')
}
function weak(){
 let arr=CHAPTERS.map((name,c)=>{let n=0,ok=0;for(let q of by.values())if(q.c===c&&state.h[q.id]){n+=state.h[q.id].n;ok+=state.h[q.id].ok}return {name,c,n,ok}}).filter(x=>x.n&&x.n!==x.ok).sort((a,b)=>a.ok/a.n-b.ok/b.n).slice(0,4)
 return arr.map(o=>btn('weak',o.name+'<small class="right">'+pct(o.ok,o.n)+' 正确</small>'+I('next'),'chapter',o.c)).join('')||'<p>有错题后，这里会按正确率列出需要巩固的章节。</p>'
}
function library(){
 const pool=view==='bank'?selected():lib(view),local=view!=='bank'
 const original=!local&&['classic','old'].includes(state.scope)
 mount('<div class="fade"><div class="subhead"><h1>'+(original?titles[state.scope]:titles[view])+'</h1>'+pill(pool.length+' 题')+(local?'':'<div class="right wrap">'+btn('pending','待核对 '+flagged.length,'small ghost')+(original?btn('packs','我的题库','small'):'')+scopeChoice()+'</div>')+'</div>'+(local||original?'':Packs.strip())+
 '<section class="panel"><div class="between wrap"><input type="search" id="search" placeholder="搜索题干、答案、考点或题号" aria-label="搜索题目"><div class="pills"><select id="ch" aria-label="选择章节"><option value="-1">全部章节</option>'+CHAPTERS.map((s,i)=>'<option value="'+i+'">'+s+'</option>').join('')+'</select><select id="typeFilter" aria-label="选择题型"><option value="all">全部题型</option><option value="s">单选</option><option value="m">多选</option><option value="new">未答题</option></select></div></div><div class="between wrap" style="margin-top:16px"><span id="found" class="dim"></span><div class="pills">'+btn('fromList','背题模式','','study')+btn('fromList',local?'重做筛选题':'练习筛选题','primary','quick')+'</div></div></section>'+(view==='wrong'?'<p class="dim" style="margin-top:14px">不同轮次连续答对两次将自动移出。手动移除会保留历史记录。</p>':'')+'<div id="results"></div></div>')
 $('#search').value=search;$('#ch').value=chFilter;$('#typeFilter').value=filter
 $('#search').oninput=$('#ch').onchange=$('#typeFilter').onchange=()=>{page=0;search=$('#search').value;chFilter=+$('#ch').value;filter=$('#typeFilter').value;results()}
 results()
}
function filtered(){
 return (view==='bank'?selected():lib(view)).filter(q=>(chFilter<0||q.c===chFilter)&&(filter==='all'||filter==='new'&&!state.h[q.id]?.n||filter===(multi(q)?'m':'s'))&&[q.id,Packs.keyLabel(q),q.s,q.point,...q.o].join('').toLowerCase().includes(search.trim().toLowerCase()))
}
function results(){
 const arr=filtered(),pages=Math.ceil(arr.length/24)
 page=Math.max(0,Math.min(page,pages-1))
 $('#found').textContent='共 '+arr.length+' 题　·　单选 '+counts(arr)[0]+'　多选 '+counts(arr)[1]
 $('#results').innerHTML=arr.length?'<div class="lib">'+arr.slice(page*24,page*24+24).map(q=>'<article><div><div class="pills">'+pill(multi(q)?'多选':'单选',multi(q)?'':'blue')+'<small>'+E(Packs.keyLabel(q))+'　'+CHAPTERS[q.c]+(state.wrong[q.id]?'　巩固 '+state.wrong[q.id].streak+'/2':'')+'</small></div><h3>'+E(q.s)+'</h3></div><div class="tool">'+favButton(q.id)+btn('one','练习','small',q.id)+btn('readOne','背题','small',q.id)+(view==='wrong'||view==='fav'?btn('remove','移除','small ghost',q.id):'')+'</div></article>').join('')+'</div><div class="between">'+btn('page','上一页','small',-1,page?'':'disabled')+'<span>'+(page+1)+' / '+pages+'</span>'+btn('page','下一页','small',1,page+1<pages?'':'disabled')+'</div>':empty('当前没有符合条件的题目','可调整筛选范围，或从题库开始练习。')
}
function favButton(id){const on=state.fav.includes(id);return btn('fav',I('star')+(on?'已收藏':'收藏'),'small ghost '+(on?'gold':''),id,'aria-pressed="'+on+'"')}
function modal(kind,title,html){
 if(dialog==='specimen')Lab.stop();dialog=kind;$('#modal').innerHTML='<div class="between title"><h2>'+E(title)+'</h2>'+ico('close','close','关闭')+'</div>'+html
 $('#veil').hidden=false;$('#modal').scrollTop=0;$('#modal').className='';void $('#modal').offsetWidth;$('#modal').className='fade'
 document.body.style.overflow='hidden'
}
function closeModal(){if(dialog==='specimen')Lab.stop();dialog='';$('#veil').hidden=true;$('#modal').replaceChildren();document.body.style.overflow='';modalAfter=null}
function confirmDo(title,txt,label,fn){
 modal('confirm',title,'<p>'+E(txt)+'</p><div class="actions">'+btn('close','取消')+btn('yes',label,'primary')+'</div>');modalAfter=fn
}
const sourceOptions=()=>['core','classic','old','all',...state.packs.map(p=>p.id),...(state.custom.length?['added']:[]),'fav','wrong','due'].map(k=>'<option value="'+k+'">'+E(Packs.title(k))+' · '+lib(k).length+' 题</option>').join('')
function configure(mode,c=-1,scope=state.scope){
 setup={mode}
 modal('setup',modes[mode],'<div class="between"><b>练习范围</b><select id="src" aria-label="练习范围">'+sourceOptions()+'</select></div><div class="between" style="margin-top:15px"><b>选择章节</b>'+btn('selectCh','全选 / 清空','small ghost')+'</div><div class="checks" id="checks"></div><div class="between wrap"><b>题目类型</b><select id="types" aria-label="题目类型"><option value="all">单选＋多选</option><option value="s">仅单选</option><option value="m">仅多选</option></select></div><p id="avail" class="dim"></p>'+
 (mode==='exam'?'<div class="status"><div class="row wrap"><label>单选 <input type="number" id="ns" min="0"></label><label>多选 <input type="number" id="nm" min="0"></label><b id="total"></b></div><label>限时 <input id="mins" type="number" min="0" max="720" value="0"> 分钟 <small>0 为不限时</small></label><label style="margin-top:9px"><input type="checkbox" id="auto"> 到时自动交卷，未提交计错</label></div><p class="dim">每题提交后锁定，整卷交卷后再揭晓解析和模型。各题等分，多选须全部正确。</p>':
 '<label><input id="random" type="checkbox"> 打乱题序</label>'+(mode==='study'?'<label><input id="flip" type="checkbox" '+(state.pref.flip?'checked':'')+'> 先隐藏答案，点击翻开</label>':'<p class="dim">单选即判，多选提交后判分。选项内容每轮重新排列。</p>'))+
 '<div class="actions">'+btn('close','取消')+btn('begin',mode==='exam'?'开始考试':'开始学习','primary')+'</div>')
 $('#src').value=scope
 function checks(n){
  let pool=lib($('#src').value)
  $('#checks').innerHTML=CHAPTERS.map((name,i)=>{const count=pool.filter(q=>q.c===i).length
   return count?'<label><input type="checkbox" value="'+i+'" '+(n<0||i===n?'checked':'')+'>'+name+' <small>'+count+'</small></label>':''}).join('')||'<p>此范围还没有题目。</p>'
  setupCount()
 }
 $('#src').onchange=()=>checks(-1);$('#checks').onchange=$('#types').onchange=()=>setupCount()
 if(mode==='exam')$('#ns').oninput=$('#nm').oninput=()=>setupCount(false)
 checks(c)
}
function setupCount(reset=true){
 const chapters=$$('#checks input:checked').map(i=>+i.value),type=$('#types').value
 let pool=lib($('#src').value).filter(q=>chapters.includes(q.c)&&(type==='all'||(multi(q)?'m':'s')===type))
 let [s,m]=counts(pool);setup.pool=pool;$('#avail').textContent='可选单选 '+s+' 题，多选 '+m+' 题'
 let ok=pool.length>0
 if(setup.mode==='exam'){
  if(reset){$('#ns').value=Math.min(s,m?15:20);$('#nm').value=Math.min(m,s?5:20)}
  $('#ns').max=s;$('#nm').max=m;$('#ns').disabled=!s;$('#nm').disabled=!m
  let a=+$('#ns').value,b=+$('#nm').value;ok=ok&&a>=0&&b>=0&&a<=s&&b<=m&&Number.isInteger(a)&&Number.isInteger(b)&&a+b>0
  $('#total').textContent=ok?'共 '+(a+b)+' 题':'请调整题量'
 }
 $('[data-a="begin"]').disabled=!ok
}
function begin(){
 let {mode,pool}=setup,src=$('#src').value,title=Packs.title(src),opts={}
 if(!pool.length)return
 if(mode==='exam'){
  let mins=+$('#mins').value;if(!Number.isInteger(mins)||mins<0||mins>720)return toast('时长请填 0 至 720 的整数')
  opts={mins,auto:$('#auto').checked&&mins>0}
  pool=shuffle([...shuffle(pool.filter(q=>!multi(q))).slice(0,+$('#ns').value),...shuffle(pool.filter(multi)).slice(0,+$('#nm').value)])
 }else{
  if($('#random').checked)pool=shuffle(pool)
  if(mode==='study')opts.flip=$('#flip').checked
 }
 start(mode,pool,title,opts)
}
function start(mode,arr,title,opts={}){
 if(!arr.length)return toast('当前范围没有可练习的题目')
 function run(){
  const time=now(),ids=arr.map(q=>q.id),items={}
  arr.forEach(q=>items[q.id]={order:perm(q),pick:[],done:false,show:false})
  if(mode==='study')state.pref.flip=!!opts.flip
  session=state.session={uid:time+'-'+Math.random().toString(36).slice(2,8),mode,title,ids,items,i:0,start:time,secs:0,flip:!!opts.flip,deadline:opts.mins?time+opts.mins*60000:0,auto:!!opts.auto,notified:false}
  if(mode==='study')revealStudy()
  persist();go('session')
 }
 if(state.session&&state.session.mode==='exam')return confirmDo('当前考试尚未交卷','开始新一轮会放弃当前模拟试卷。若要继续，取消后返回首页点「继续学习」。','放弃并开始',run)
 if(state.session&&solved(state.session)<state.session.ids.length)return confirmDo('切换学习任务','已答记录和错题会保留，新一轮将替换当前未完成的进度。','开始新一轮',run)
 run()
}
function record(q,ok,uid){
 const id=q.id,h=state.h[id]??={n:0,ok:0,at:0}
 h.n++;h.ok+=Number(ok);h.at=now()
 today().n++;today().ok+=Number(ok)
 state.series=ok?state.series+1:0;state.record=Math.max(state.series,state.record)
 if(ok){
  const w=state.wrong[id]
  if(w&&w.last!==uid){w.last=uid;w.streak++;if(w.streak>=2)delete state.wrong[id]}
  if(state.due[id])schedule(id,2)
 }else{
  state.wrong[id]={n:(state.wrong[id]?.n||0)+1,streak:0,last:uid}
  schedule(id,0)
 }
}
function schedule(id,level){
 let i=level===0?0:level===1?1:Math.min(3,(state.due[id]?.i??0)+1)
 state.due[id]={i,day:day([0,1,3,7][i])}
}
function revealStudy(){
 let it=item()
 if(session.mode!=='study'||it.done||session.flip&&!it.show)return
 it.show=true;it.done=true;today().read++
}
function select(pos){
 const s=session,it=item(),q=current()
 if(!['quick','exam'].includes(s.mode)||it.done||pos<0||!Number.isInteger(pos)||pos>=it.order.length)return
 const orig=it.order[pos],p=it.pick
 if(multi(q)){if(p.includes(orig))p.splice(p.indexOf(orig),1);else p.push(orig)}else it.pick=[orig]
 if(!multi(q)&&s.mode==='quick')submit()
 else{persist();updateAnswers();$('[data-a="primary"]').disabled=!it.pick.length}
}
function submit(){
 let s=session,q=current(),it=item()
 if(s.mode==='exam'&&s.auto&&s.deadline&&now()>=s.deadline)return finishExam(true)
 if(s.mode==='study'&&!it.show){it.show=true;revealStudy();persist();renderSession(false);return}
 if(it.done||s.mode==='review'){next();return}
 if(!it.pick.length)return toast('请先选择答案')
 it.done=true
 if(s.mode==='quick'){it.ok=match(q,it.pick);it.show=true;record(q,it.ok,s.uid);tone(it.ok)}
 persist();renderSession(false)
 if(it.ok){petals($('.stage'),state.series);if([5,10,20].includes(state.series))toast('连续答对 '+state.series+' 题')}
 else if(it.show&&!state.pref.low)$(Pocket.small()?'.answers':'.paper').animate([{transform:'translateX(-4px)'},{transform:'translateX(4px)'},{transform:'none'}],{duration:220})
 if(innerWidth<941&&!Pocket.small()&&it.show)$('#memoryTop')?.scrollIntoView({behavior:state.pref.low?'instant':'smooth',block:'start'})
}
function jump(i){
 if(!session||i<0||i>=session.ids.length)return
 closeModal();session.i=i;segment=0;revealStudy();if(session.mode!=='review')persist()
 renderSession()
}
function next(){
 if(session.i+1<session.ids.length)return jump(session.i+1)
 if(session.mode==='review')go('report')
 else if(session.mode==='exam')askFinish()
 else finishPractice()
}
function finishPractice(){
 let s=session,n=solved(s),left=s.ids.length-n,ok=s.ids.filter(id=>s.items[id].ok).length
 modal('finish',left?'本轮还有 '+left+' 题':'本轮学习完成','<p>'+(s.mode==='study'?'已背 '+n+' 题':'已答 '+n+' 题，答对 '+ok+' 题，正确率 '+pct(ok,n))+'</p><div class="actions">'+(left?btn('unanswered','跳到未完成','primary'):'')+btn('restart','再练一轮')+btn('finish','结束本轮',left?'':'primary')+'</div>')
}
function askFinish(){
 let s=session,n=s.ids.length-solved(s)
 if(n)return modal('finish','还有 '+n+' 题未提交','<p>考试要求逐题提交。可以从答题卡选择题号，或直接跳到未提交题。</p><div class="actions">'+btn('toc','答题卡')+btn('unanswered','继续作答','primary')+'</div>')
 confirmDo('确认交卷？','已提交全部 '+s.ids.length+' 题。交卷后将显示成绩、解析和记忆展台。','交卷评分',()=>finishExam(false))
}
function finishExam(timed){
 let s=state.session
 if(!s||s.mode!=='exam'||s.end)return
 s.end=now();s.timed=timed;s.good=0
 for(const id of s.ids){
  let it=s.items[id];it.ok=it.done&&match(get(id),it.pick);it.show=true
  s.good+=Number(it.ok);record(get(id),it.ok,s.uid)
 }
 s.score=Math.round(1000*s.good/s.ids.length)/10
 state.history.unshift(s);state.history=state.history.slice(0,40);state.session=null;session=s;focus=false;persist();go('report')
 if(timed)toast('倒计时结束，已自动交卷')
}
function displayAnswer(q,it){
 return it.order.map((o,i)=>q.a.includes(o)?abc[i]+'　'+E(q.o[o]):'').filter(Boolean).join('　 /　')
}
function answersHtml(){
 let q=current(),it=item(),s=session,shown=!!it.show
 return it.order.map((n,j)=>{
  let chosen=it.pick.includes(n),good=q.a.includes(n)
  let cl=shown?(good?'good':chosen?'bad':''):chosen?'picked':''
  let sign=shown?(good?(chosen||s.mode==='study'?'✓':'漏选'):chosen?'错选':''):chosen?'已选':''
  return btn('pick','<b>'+abc[j]+'</b><span>'+E(q.o[n])+'</span>'+(sign?'<em>'+sign+'</em>':''),cl,j,'aria-pressed="'+chosen+'" '+(it.done||s.mode==='study'||s.mode==='review'?'disabled':''))
 }).join('')
}
function updateAnswers(){$('.answers').innerHTML=answersHtml()}
function renderSession(scroll=true){
 let s=session,q=current(),it=item(),done=solved(s),n=s.ids.length,re=s.mode==='review',study=s.mode==='study',ex=s.mode==='exam',visible=it.show
 const last=s.i===n-1,fav=favButton(q.id)
 const action=study&&!visible?'翻开答案':it.done||re?(last?(re?'返回成绩':ex?'交卷':'完成本轮'):'下一题'):'提交答案'
 const status=ex&&it.done?pill('已锁定','blue'):visible&&!study?pill(it.ok?'回答正确':it.done?'回答错误':'未提交',it.ok?'':'bad'):pill(multi(q)?'多选题':'单选题','blue')
 let t='<div class="sessionTop"><div class="between"><div class="row">'+btn(re?'report':'home',I('back'),'icon')+'<span class="location">'+modes[s.mode]+'</span><span class="dim focusHide">/　'+CHAPTERS[q.c]+'</span></div><div class="tool">'+(ex&&s.deadline?'<span class="gold" id="examTimer"></span>':'')+btn('toc',I('grid')+' 答题卡','small ghost')+ico('focus','focus','专注模式 Z','',focus)+ico('full','full','全屏 F')+(ex?btn('handin','交卷','small'):re?btn('report','成绩','small'):btn('end','结束','small ghost'))+'</div></div><div class="row navi"><span><strong>'+pad(s.i+1)+'</strong> / '+n+'</span>'+bar(re?s.i+1:done,n)+'<small>'+(re?'复盘':study?'已读 '+done:ex?'已提交 '+done:'已答 '+done)+'　剩余 '+(re?n-s.i-1:n-done)+'</small></div></div>'
 let notes=visible?'<section class="panel explain"><div class="between"><h3>答案解析</h3>'+pill(q.neg?'反向提问':'考点辨析',q.neg?'bad':'blue')+'</div><div class="result">'+displayAnswer(q,it)+'</div>'+Knowledge.note(q)+'<p>'+E(q.why)+'</p><div class="memory"><b>记忆线索　</b>'+E(q.tip)+'</div><small>'+E(q.ref)+'</small>'+Knowledge.factsFromQuestion(q)+(state.wrong[q.id]?'<div class="actions">'+btn('removeWrong','手动移出错题本','small ghost',q.id)+'</div>':'')+'</section>':''
 let controls='<div class="controls">'+btn('prev',I('prev')+'上一题','',0,s.i?'':'disabled')+btn('primary',action,'primary',0,!re&&!study&&!it.done&&!it.pick.length?'disabled':'')+(visible?btn('explain','解析'+I('down')):it.done?btn('toc',I('grid')+' 进度','',''):btn('next',(last?'进度':'下一题')+I('next'),'',''))+'</div>'
 if(study&&visible)controls='<div class="pills wrap">'+['完全不会','有点模糊','我会了'].map((l,i)=>btn('rate',l,it.rate===i?'active':'',i)).join('')+'</div>'+controls
 let question='<article class="paper '+(scroll?'fade':'')+'"><div class="between"><div class="pills">'+status+(!study&&(visible||it.done)?pill(multi(q)?'多选':'单选','blue'):'')+'<small>'+E(Packs.keyLabel(q))+'</small></div>'+fav+'</div><h2>'+E(q.s)+'</h2><div class="answers '+(multi(q)?'multi':'')+'">'+answersHtml()+'</div>'+controls+'<div class="hint"><kbd>1–'+q.o.length+'</kbd> 选择　<kbd>Enter</kbd> 提交 / 继续　<kbd>←</kbd> <kbd>→</kbd> 切题　<kbd>S</kbd> 收藏</div></article>'
 mount(t+'<div class="studyGrid"><div>'+question+'<div id="memoryTop"></div><div id="noteSlot">'+notes+'</div></div><section class="stage '+(visible?'':'waiting')+'"></section></div>',scroll)
 if(visible){if((innerWidth<941||focus)&&notes)$('.studyGrid').append($('.explain'));renderStage();if(innerWidth<941)$('#app').insertAdjacentHTML('beforeend','<div class="mobileNext">'+btn('prev',I('prev')+' 上一题','small',0,s.i?'':'disabled')+btn('primary',action,'primary small')+'</div>')}
 else $('.stage').innerHTML='<div class="stageTop"><span class="cap">记忆展台　 /　 MEMORY</span>'+I('cube')+'</div><div class="scene sceneEmpty"><div class="orbit"></div>'+I('spark')+'</div><p>'+(ex?'交卷后统一展示答案与图解':study?'翻开答案后展示':'作答后，点亮本题记忆展台')+'</p>'
 if(ex)showExamTime()
}
function renderStage(){exhibit($('.stage'),current())}
function toc(){
 let s=session
 modal('toc','答题卡 · '+s.ids.length+' 题','<small>'+(s.mode==='exam'?'金色为已提交，未提交题可返回修改。':'金色为已掌握，红色为答错，描边为当前位置。')+'</small><div class="toc">'+s.ids.map((id,i)=>{
  let it=s.items[id];return btn('jump',String(i+1),(i===s.i?'current ':'')+(it.done?s.mode==='exam'||s.mode==='study'?'answered':it.ok?'good':'bad':''),i)
 }).join('')+'</div><div class="actions">'+btn('unanswered','下一道未完成')+btn('close','返回','primary')+'</div>')
 $('#modal .current')?.scrollIntoView({block:'center'})
}
function scoreRow(s,i){return btn('score','<span>'+new Date(s.end).toLocaleDateString('zh-CN')+'　'+s.good+'/'+s.ids.length+'</span><span class="gold right">'+s.score+' 分</span>'+I('next'),'chapter',i)}
function historyView(){
 let h=Object.values(state.h),n=h.reduce((a,v)=>a+v.n,0),ok=h.reduce((a,v)=>a+v.ok,0)
 mount('<h1 class="pageTitle">学习记录</h1><div class="stats">'+stat('book',h.length,'题','已练题目')+stat('target',pct(ok,n),'','累计正确率')+stat('check',n,'次','累计答题')+stat('clock',Math.round(Object.values(state.days).reduce((a,d)=>a+d.sec,0)/60),'分钟','学习时长')+stat('spark',state.record,'题','最高连对')+'</div><div class="cols"><div class="panel">'+heading('模拟考试')+(state.history.map(scoreRow).join('')||empty('还没有考试记录'))+'</div><div class="panel">'+heading('薄弱章节')+weak()+'</div></div>'+heading('近 14 天')+'<div class="panel">'+Array.from({length:14},(_,i)=>day(-i)).map(d=>{let v=state.days[d];return v?'<div class="chapter row"><span>'+d+'</span><small>背题 '+v.read+'</small><small class="right">'+v.n+' 答题</small><span class="gold">'+pct(v.ok,v.n)+'</span></div>':''}).join('')+'</div>')
}
function report(){
 const s=session;s.mode='exam';const err=s.ids.filter(id=>!s.items[id].ok),n=s.ids.length
 mount('<div class="subhead">'+ico('home','back','返回首页')+'<h1>考试成绩</h1>'+pill(new Date(s.end).toLocaleString('zh-CN'))+'</div><section class="panel fade"><div class="between wrap"><div><small>本次得分</small><div class="num">'+s.score+' <small>/ 100</small></div></div><div>答对 <b class="mint">'+s.good+'</b>　答错 <b class="red">'+err.length+'</b>　共 '+n+' 题<p>用时 '+timeStr(Math.round((s.end-s.start)/1000))+(s.timed?'　到时自动交卷':'')+'</p></div><div class="row wrap">'+btn('retry','重练错题 '+err.length,'',0,err.length?'':'disabled')+btn('review','逐题复盘','primary',0)+'</div></div></section><div class="cols"><section class="panel">'+heading('答题详情')+'<p class="dim">点击题号，查看选项、讲解与记忆图。</p><div class="toc">'+s.ids.map((id,j)=>btn('review',j+1,s.items[id].ok?'good':'bad',j)).join('')+'</div></section><section class="panel">'+heading('章节得分率')+CHAPTERS.map((v,i)=>{let a=s.ids.filter(id=>get(id).c===i);return a.length?'<div class="chapter row">'+v+'<span class="right gold">'+pct(a.filter(id=>s.items[id].ok).length,a.length)+'</span></div>':''}).join('')+'</section></div>'+heading('错题回顾')+'<div class="lib">'+(err.map(id=>{const it=s.items[id],q=get(id);return '<article><div><h3>'+E(q.s)+'</h3><div class="red">我的选择　'+(it.done?it.pick.map(i=>E(q.o[i])).join('、'):'未提交')+'</div><div class="gold">正确答案　'+E(ans(q))+'</div></div>'+btn('review','查看解析','small',s.ids.indexOf(id))+'</article>'}).join('')||'<p>本次全部答对。</p>')+'</div>')
}
function timeStr(s){s=Math.max(0,Math.floor(s));return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(pad).join(':')}
function clockSeconds(){
 const c=state.clock,d=c.run?Math.floor((now()-c.start)/1000):0
 return Math.max(0,c.base+(c.mode==='down'?-d:d))
}
function clockText(){
 let d=new Date();return state.clock.mode==='clock'?[d.getHours(),d.getMinutes(),d.getSeconds()].map(pad).join(':'):timeStr(clockSeconds())
}
function positionClock(){
 let c=state.clock,el=$('#clock')
 if(c.x!=null&&!Pocket.small()){el.style.right='auto';el.style.left=Math.max(0,Math.min(innerWidth-el.offsetWidth,+c.x||0))+'px';el.style.top=Math.max(0,Math.min(innerHeight-el.offsetHeight,+c.y||0))+'px'}
 else el.removeAttribute('style')
}
function drawClock(){
 const box=$('#clock');box.hidden=!state.clock.show;box.className=state.clock.mode==='clock'?'':'timer'
 box.innerHTML='<span class="grip" title="拖动时钟">'+I('grip')+'</span>'+btn('clock',clockText(),'plain','','id="time" title="时钟与倒计时"')+btn('clockHide',I('close'),'plain','','aria-label="隐藏时钟"')
 positionClock()
 let p=null
 const grip=$('#clock .grip')
 grip.onpointerdown=e=>{p=[e.clientX-box.offsetLeft,e.clientY-box.offsetTop];grip.setPointerCapture(e.pointerId)}
 grip.onpointermove=e=>{if(p){state.clock.x=e.clientX-p[0];state.clock.y=e.clientY-p[1];positionClock()}}
 grip.onpointerup=grip.onpointercancel=()=>{p=null;persist()}
}
function clockConfig(){
 const c=state.clock
 modal('clock','时钟与计时','<div class="num" id="bigTime">'+clockText()+'</div><p>可拖动左侧手柄调整位置。按 T 隐藏或显示时钟。</p><div class="pills">'+[['clock','系统时间'],['up','正计时'],['down','倒计时']].map(([k,t])=>btn('setClock',t,k===c.mode?'active':'',k)).join('')+'</div><div class="line"></div>'+
 (c.mode==='down'?'<div class="row"><label>分钟 <input type="number" id="mm" min="0" max="1440" value="'+Math.floor((c.original||1500)/60)+'"></label><label>秒 <input id="ss" min="0" max="59" type="number" value="'+(c.original||1500)%60+'"></label></div>':'')+
 '<div class="actions">'+btn('dock','归位')+(c.mode==='clock'?'':btn('timeReset','重置')+btn('timeToggle',c.run?'暂停':c.paused?'继续':'开始','primary'))+btn('close','完成')+'</div>')
}
function alarm(msg){
 if(!$('#intro').hidden)skipIntro()
 tone(true,true);toast(msg)
 if(dialog&&dialog!=='clock'){alert(msg);return}
 modal('alarm',msg,'<p>计时已结束。</p><div class="actions">'+btn('close','知道了','primary')+'</div>')
}
function showExamTime(){
 let s=state.session,el=$('#examTimer')
 if(!s?.deadline||s.mode!=='exam')return
 let remain=Math.ceil((s.deadline-now())/1000)
 if(el)el.textContent=timeStr(remain)
 if($('#phTime'))$('#phTime').textContent=timeStr(remain)
 if(remain<=0&&!s.notified){s.notified=true;persist();if(s.auto){if(!$('#intro').hidden)skipIntro();tone(true,true);finishExam(true)}else alarm('考试时间到，请检查后交卷')}
}
function tick(){
 if(view==='knowledge'&&Knowledge.reading()&&!document.hidden&&!dialog){today().sec++;if(++saveT%10===0)persist()}
 if($('#time'))$('#time').textContent=clockText()
 if($('#bigTime'))$('#bigTime').textContent=clockText()
 const c=state.clock
 if(c.mode==='down'&&c.run&&clockSeconds()<=0){c.run=false;c.base=0;c.paused=false;persist();alarm('倒计时结束')}
 if(document.visibilityState==='visible'&&view==='session'&&session.mode!=='review'&&!dialog){today().sec++;session.secs++;if(++saveT%10===0)persist()}
 showExamTime()
}
function preferences(){
 let p=state.pref
 modal('pref','偏好设置与存档','<div class="stack">'+[['sound','答题音效'],['intro','银湖开场动画'],['low','减少动画与粒子'],['flip','背题先隐藏答案']].map(([id,t])=>'<label class="between">'+t+' <input type="checkbox" data-pref="'+id+'" '+(p[id]?'checked':'')+'></label>').join('')+
 '<label class="between">题目字号 <input type="range" min="14" max="26" step="1" value="'+Number(p.font)+'" id="textSize"><span id="sizeVal">'+Number(p.font)+' px</span></label></div>'+
 '<div class="line"></div><div class="pills">'+btn('replay','重播开场')+btn('clockShow','时钟设置')+btn('keys','快捷键')+'</div><h3>学习记录</h3><p class="dim">自动保存在当前浏览器。更换位置、浏览器或清理数据前请导出。兼容原版网站的 JSON 备份。</p><div class="pills">'+btn('export','导出备份')+btn('import','恢复备份')+btn('packs','我的题库')+btn('newQuestions','导入题库')+'</div><h3>题库说明</h3><p class="dim">定向百题包含 40 道第八轮题、10 道旧库题、50 道改编题。第八轮 612 题与百题合并得到 672 道候选题，8 题单独待核对，664 题可练。学校未公开本届完整题库。</p><div class="between"><a target="_blank" rel="noopener" href="使用说明.html">操作与来源说明 ↗</a>'+btn('close','完成','primary')+'</div>')
 $$('#modal [data-pref]').forEach(x=>x.onchange=()=>{state.pref[x.dataset.pref]=x.checked;persist();header()})
 $('#textSize').oninput=e=>{state.pref.font=+e.target.value;$('#sizeVal').textContent=e.target.value+' px';prefs();persist()}
}
function exportState(){
 let data={app:'Zang-TCM',v:2,date:new Date().toISOString(),state}
 let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/json'}));link.download='Zang-学习存档-'+day()+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3500)
}
let fileType
function chooseFile(type){fileType=type;$('#file').value='';$('#file').click()}
$('#file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 try{
  if(file.size>35e6)throw Error('文件大于 35 MB')
  const obj=JSON.parse((await file.text()).replace(/^\uFEFF/,''))
  if(fileType==='bank')return Packs.preview(obj,file.name)
  let tmp=obj.state,legacy=obj.version===1&&tmp?.hist
  if(!legacy&&!(obj.app==='Zang-TCM'&&tmp?.v===2))throw Error('无法识别备份格式')
  confirmDo('恢复学习记录',legacy?'识别到旧版备份。合并收藏、错题及累计答题记录。旧版在做试卷不迁移。':'恢复会替换当前学习记录。需要保留当前记录时，请先取消并导出备份。','恢复',()=>{
   try{
    if(legacy){
     const n=structuredClone(state)
     n.fav=[...new Set([...n.fav,...tmp.fav.filter(id=>by.has(id))])]
     for(let id of Object.keys(tmp.wrong))if(by.has(id))n.wrong[id]??={n:+tmp.wrong[id].n||1,streak:0}
     for(let [id,o] of Object.entries(tmp.hist))if(by.has(id)&&(!n.h[id]||n.h[id].n<o.a))n.h[id]={n:+o.a||0,ok:+o.c||0,at:+o.at||0}
     applyState(n)
    }else applyState(tmp)
    session=null;storeProtected=false;Packs.init();persist();go('home');toast('记录已恢复')
   }catch{toast('记录格式不完整，未恢复')}
  })
 }catch(err){toast(err instanceof SyntaxError?'JSON 格式错误':err.message)}
}
function openKeys(){modal('keys','键盘快捷键','<div class="stack">'+[['1 – 6','选择 A 至 F，以题目实际选项为准'],['Enter / 空格','提交、翻开或继续'],['← / →','上一题、下一题'],['S','收藏或取消收藏'],['T','切换时钟'],['F','全屏'],['Z','专注模式'],['Esc','退出弹窗或专注模式']].map(([k,t])=>'<div class="between"><kbd>'+k+'</kbd><span>'+t+'</span></div>').join('')+'</div>')}
function fullscreen(){
 const fail=()=>Pocket.small()?Pocket.softFull():toast('浏览器限制了全屏，可以试用 F11')
 try{if(!document.documentElement.requestFullscreen)return fail()
 ;(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(fail)}catch{fail()}
}
function navigate(v){
 if(state.session?.mode==='exam'&&!['home','session'].includes(v))return toast('考试尚未交卷，请先完成模拟考试')
 go(v)
}
function handle(a,x,b){
 if(a.startsWith('pack'))return Packs.action(a,x)
 if(a.startsWith('ph'))return Pocket.action(a,x)
 if(a.startsWith('kc'))return Knowledge.action(a,x)
 if(state.session?.mode==='exam'&&['pending','score','weak','review','retry','import','newQuestions'].includes(a))return toast('请先完成模拟考试')
 switch(a){
 case 'atlasType':atlasType=x;atlas();break
 case 'atlasOpen':openSpecimen(+x);break
 case 'atlasRead':start(x,atlasItems[atlasIndex].qs,'图鉴 · '+atlasItems[atlasIndex].label,{flip:false});break
 case 'explain':$('.explain')?.scrollIntoView({behavior:state.pref.low?'instant':'smooth',block:'center'});break
 case 'skip':skipIntro();break
 case 'nav':navigate(x);break
 case 'home':go('home');break
 case 'report':go('report');break
 case 'history':go('history');break
 case 'close':closeModal();break
 case 'yes':{const fn=modalAfter;closeModal();fn?.();break}
 case 'prefs':preferences();break
 case 'keys':openKeys();break
 case 'pending':pending();break
 case 'export':exportState();break
 case 'import':chooseFile('state');break
 case 'newQuestions':chooseFile('bank');break
 case 'replay':closeModal();introPlay();break
 case 'scope':state.scope=x;persist();if(view==='home')home();else go('bank');break
 case 'sound':state.pref.sound=!state.pref.sound;persist();header();toast(state.pref.sound?'音效开启':'音效已关闭');break
 case 'full':fullscreen();break
 case 'focus':if(view==='session'){focus=!focus;renderSession()}else if(view==='knowledge'&&Knowledge.reading()){focus=!focus;Knowledge.redraw()}break
 case 'clockShow':state.clock.show=true;persist();header();clockConfig();break
 case 'clockHide':state.clock.show=false;persist();header();break
 case 'clock':clockConfig();break
 case 'dock':state.clock.x=state.clock.y=null;positionClock();persist();break
 case 'setClock':state.clock={...state.clock,mode:x,base:x==='down'?1500:0,run:false,paused:false,original:1500};persist();drawClock();clockConfig();break
 case 'timeToggle':{
  const c=state.clock
  if(c.run){c.base=clockSeconds();c.run=false;c.paused=true}
  else{
   if(c.mode==='down'&&!c.paused){
    let m=+$('#mm').value,s=+$('#ss').value
    if(!Number.isInteger(m)||!Number.isInteger(s)||m<0||m>1440||s<0||s>=60||s+m===0)return toast('请输入有效的分钟与秒数')
    c.base=c.original=m*60+s
   }
   c.run=true;c.start=now();c.paused=false
   try{audioCtx??=new AudioContext();audioCtx.resume()}catch{}
  }
  persist();clockConfig();break
 }
 case 'timeReset':{const c=state.clock;c.base=c.mode==='down'?c.original:0;c.run=false;c.paused=false;persist();clockConfig();break}
 case 'direct':start('quick',selected(),Packs.title(state.scope));break
 case 'setup':configure(x);break
 case 'weak':configure('quick',+x,'all');break
 case 'chapter':configure('quick',+x);break
 case 'selectCh':{let boxes=$$('#checks input'),on=boxes.some(b=>!b.checked);boxes.forEach(b=>b.checked=on);setupCount();break}
 case 'begin':begin();break
 case 'resume':if(state.session){session=state.session;go('session')}break
 case 'fromList':start(x,filtered(),view==='bank'?Packs.title(state.scope):titles[view],{flip:state.pref.flip});break
 case 'one':case 'readOne':start(a==='one'?'quick':'study',[get(x)],titles[view],{flip:false});break
 case 'page':page+=+x;results();scrollTo(0,0);break
 case 'pick':select(+x);break
 case 'primary':submit();break
 case 'prev':jump(session.i-1);break
 case 'next':next();break
 case 'toc':toc();break
 case 'jump':jump(+x);break
 case 'unanswered':{let j=session.ids.findIndex(id=>!session.items[id].done);if(j<0)toast('已全部完成');else jump(j);break}
 case 'handin':askFinish();break
 case 'end':finishPractice();break
 case 'finish':state.session=null;session=null;persist();go('home');break
 case 'restart':{let s=session;state.session=null;start(s.mode,s.ids.map(get),s.title,{flip:s.flip});break}
 case 'score':session=state.history[+x];go('report');break
 case 'review':session={...session,mode:'review',i:+x};go('session');break
 case 'retry':start('quick',session.ids.filter(id=>!session.items[id].ok).map(get),'试卷错题');break
 case 'rate':{
  const it=item();if(it.rate===undefined||it.rate!==+x){it.rate=+x;schedule(current().id,+x);persist();toast(['已加入今日复习','明天再复习','已安排后续复习'][+x]);if(session.i+1<session.ids.length)jump(session.i+1);else renderSession(false)}
  break
 }
 case 'removeWrong':delete state.wrong[x];persist();b.remove();toast('已移出错题本');break
 case 'remove':if(view==='wrong')delete state.wrong[x];else state.fav=state.fav.filter(id=>id!==x);persist();library();break
 case 'fav':{
  let yes=state.fav.includes(x)
  if(yes)state.fav=state.fav.filter(id=>id!==x);else state.fav.push(x)
  persist();if(view==='fav')library();else if(b)b.outerHTML=favButton(x)
  toast(yes?'已取消收藏':'已加入收藏夹');break
 }
 case 'enlarge':adjustExhibit();break
 case 'fullBody':{let s=Lab.control('full');if(s)b.textContent=s.full?'局部':'全身';break}
 case 'spin':{let s=Lab.control('spin');if(s)b.textContent=s.spin?'暂停':'旋转';break}
 case 'zoom':{let r=Lab.control(x);if(r&&x==='reset'&&$('[data-a=spin]'))$('[data-a=spin]').textContent=r.spin?'暂停':'旋转'}if(x==='reset'&&$('[data-a="fullBody"]'))$('[data-a="fullBody"]').textContent='全身';break
 }
}
document.addEventListener('click',e=>{
 if(e.target===$('#veil'))return closeModal()
 const b=e.target.closest('button[data-a]');if(!b||b.disabled)return
 if(dialog&&!b.closest('#modal,#clock'))return
 if(e.detail>0)b.blur()
 handle(b.dataset.a,b.dataset.x,b)
})
document.addEventListener('keydown',e=>{
 if(e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)return
 let k=e.key.toLowerCase(),enter=k==='enter'||k===' '
 if(!$('#intro').hidden){if(enter||k==='escape'){e.preventDefault();skipIntro()}return}
 if(k==='escape'){if(dialog)closeModal();else if($('.zoomView'))adjustExhibit();else if(focus)handle('focus');return}
 if(dialog==='kquiz')return Knowledge.quizKeys(e,k,enter)
 if(dialog||e.target.closest?.('input,textarea,select,[contenteditable]'))return
 if(enter&&e.target.closest?.('button,a'))return
 if(k==='f'||k==='t'){e.preventDefault();if(k==='f')fullscreen();else{state.clock.show=!state.clock.show;persist();header()}return}
 if(view==='knowledge')return Knowledge.keys(e,k,enter)
 if(view!=='session')return
 if(/^[1-6]$/.test(k)){e.preventDefault();select(+k-1)}
 else if(enter){e.preventDefault();submit()}
 else if(k==='arrowleft'||k==='arrowright'){e.preventDefault();jump(session.i+(k==='arrowleft'?-1:1))}
 else if(k==='s')handle('fav',current().id,$('.paper [data-a="fav"]'))
 else if(k==='z')handle('focus')
})
window.addEventListener('resize',positionClock)
window.addEventListener('pagehide',persist)
document.addEventListener('visibilitychange',()=>{if(document.hidden)persist();else showExamTime()})
const packLink=location.hash.startsWith('#bundle=')?location.hash.slice(8):''
if(packLink&&location.protocol==='https:')history.replaceState(null,'',location.pathname)
const query=new URLSearchParams(location.search),openImporter=query.get('import')==='1'
const directScope=!packLink&&!openImporter&&['classic','old'].includes(query.get('scope'))?query.get('scope'):null
const openBank=directScope&&state.session?.mode!=='exam'
if(openBank)state.scope=directScope
if(!packLink&&!openImporter&&!directScope&&state.pref.intro&&!state.pref.low&&!location.search.includes('skipIntro'))introPlay()
go(openBank?'bank':'home');persist();tick();setInterval(tick,1000)
if(directScope&&!openBank)toast('当前模拟考试尚未交卷，交卷后可切换题库')
if(openBank&&location.protocol==='https:')history.replaceState(null,'',location.pathname)
if(packLink)Packs.fromCode(packLink)
else if(openImporter){
 Packs.action('packs')
 if(location.protocol==='https:')history.replaceState(null,'',location.pathname)
}
let atlasType='herb',atlasItems=[],atlasIndex=0
function atlas(){
 let entries=new Map()
 const add=(label,image,q)=>{
  if(!entries.has(label))entries.set(label,{label,image,qs:[]})
  let list=entries.get(label).qs;if(!list.includes(q))list.push(q)
 }
 const graphs={elements:'五行关系',balance:'阴阳消长',flow:'气机与病邪',pulse:'脉象',tongue:'舌象',face:'面色',organ:'藏象',meridian:'经络与针灸',case:'辨证',therapy:'治法',formula:'方剂',book:'医史与典籍',branch:'分类',route:'考点联想'}
 const examples=['q0325','q0329','练18','练16','练14','q0330','q0349','练02','练07','q0428','旧345','练24','练25','练30','旧328','q0414','q0449','q0124','q0028','练47','q0177','练45']
 const arr=[...examples.map(get),...selected('all')]
 for(const q of arr){
  if(atlasType==='herb')q.models.forEach(([t,m])=>add(t,m,q))
  if(atlasType==='point')q.pins.forEach(t=>add(t,t,q))
  if(atlasType==='graph'&&graphs[q.kind])add(graphs[q.kind],null,q)
 }
 atlasItems=[...entries.values()]
 const body=atlasItems.map((o,i)=>btn('atlasOpen',(o.image?'<img loading="lazy" src="assets/stills/'+o.image+'.webp" alt="">':'<div class="thumbnail">'+plot(o.qs[0])+'</div>')+'<span>'+E(o.label)+'</span><small>'+o.qs.length+' 道关联题</small>','specTile',i)).join('')
 mount('<div class="subhead"><h1>记忆图鉴</h1>'+pill(atlasItems.length+' 项')+'<div class="pills wrap right">'+[['herb','药材'],['point','穴位'],['graph','图解']].map(([k,t])=>btn('atlasType',t,atlasType===k?'active':'',k)).join('')+'</div></div><p>'+(atlasType==='herb'?'每个药名都有独立标本。配伍题同台陈列，各标本按画面分别缩放，可单独拖动旋转。':atlasType==='point'?'选择穴位，查看局部与全身视角。光点仅为区域示意，定位以教材为准。':'先观察动态关系，再用关联题检验记忆。')+'</p><div class="atlas fade">'+body+'</div>')
}
function openSpecimen(i){
 atlasIndex=i;let {label,qs}=atlasItems[i],q=qs[0]
 modal('specimen',label,'<div class="stage galleryStage"></div><h3>关联题目 · '+qs.length+'</h3><p>'+E(q.s)+'</p><div class="actions">'+btn('atlasRead','背题模式','','study')+btn('atlasRead','练习这组题','primary','quick')+'</div>')
 exhibit($('#modal .galleryStage'),q,label)
}
