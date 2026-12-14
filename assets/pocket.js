/* 触屏排版与手势。原题号、试卷、翻卡均继续由主程序管理。 */
const Pocket=(()=>{
 const media=matchMedia('(max-width:760px), (max-height:510px) and (pointer:coarse) and (max-width:990px)')
 const small=()=>media.matches
 const dots=()=>'<svg class="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="1.65"/><circle cx="12" cy="12" r="1.65"/><circle cx="19" cy="12" r="1.65"/></svg>'
 const special=()=>window.POCKET_FILE
 function tabs(){
  const pages=[['home','首页','home'],['bank','题库','grid'],['knowledge','背诵','book'],['wrong','错题','history']]
  return '<nav class="phoneDock" aria-label="底部导航">'+pages.map(([id,n,icon])=>btn('nav',I(icon)+'<span>'+n+'</span>',view===id?'active':'',id)).join('')+btn('phMenu',dots()+'<span>更多</span>',pages.some(x=>x[0]===view)?'':'active')+'</nav>'
 }
 function reading(){return view==='session'||(view==='knowledge'&&Knowledge.reading())}
 function refresh(){
  let card=view==='knowledge'&&Knowledge.reading(),run=reading()
  document.body.dataset.screen=view
  document.body.classList.toggle('mReading',run)
  document.body.classList.toggle('mCards',card)
  if(view==='home'){
   const go=$('.hero .go')
   if(go&&!state.session)go.insertAdjacentHTML('beforeend',btn('phTen','随练 10 题','mTen'))
   if(go&&state.session?.mode!=='exam')$('.modes')?.insertAdjacentHTML('afterend','<section class="mReview">'+btn('nav',I('history')+'待复习 <b>'+lib('due').length+'</b>','plain','due')+btn('nav',I('star')+'收藏 <b>'+lib('fav').length+'</b>','plain','fav')+btn('nav',I('chart')+'学习记录','plain','history')+'</section>')
  }
  if(!run||!small())return
  let back=card?'kcList':session.mode==='review'?'report':'home',name=card?$('.kReadTop b').textContent:CHAPTERS[current().c],exam=!card&&session.mode==='exam'&&session.deadline
  const text=exam?'<span class="gold" id="phTime">'+timeStr(Math.ceil((session.deadline-now())/1000))+'</span>':E(name)
  $('#app').insertAdjacentHTML('afterbegin','<div class="mRail">'+ico(back,'back',card?'卡片目录':'返回')+'<b>'+text+'</b>'+(card?ico('kcFav','star','收藏卡片',stId(),state.cards.star.includes(stId())):ico('toc','grid','答题卡'))+btn('phMenu',dots(),'icon','','aria-label="更多操作"')+'</div>')
  if(!card){
   const el=$('.paper'),it=item()
   el.classList.toggle('mShown',!!it.show)
   const top=$('.paper>.between .pills')
   if(top)top.insertAdjacentHTML('afterbegin','<small class="mMode">'+modes[session.mode]+'</small>')
   if(small()&&session.mode==='quick'&&!it.done&&!multi(current())){
    const go=$('.paper .controls .primary')
    go.textContent='点选即答'
    go.classList.add('mInstant')
   }
   if(!it.show&&!it.done&&session.mode!=='study'){
    $('.paper .controls').insertAdjacentHTML('beforebegin','<div class="mHint">'+(session.mode==='exam'?'提交后锁定 · 交卷后揭晓':multi(current())?'选好所有答案后提交':'轻点选项立即判题')+'<span>左右滑动切题</span></div>')
   }
   if(it.show){
    const c=$('.paper .controls')
    c.insertAdjacentHTML('beforebegin','<div class="mAfter">'+btn('phStage',I('cube')+' 记忆展台','ghost small')+'<small>下滑看图解与解析</small>'+'</div>')
   }
  }
 }
 function stId(){let a=state.cards.active;return a.ids[a.i]}
 function more(){
  const card=view==='knowledge'&&Knowledge.reading(),inRun=reading(),exam=state.session?.mode==='exam'
  let a=[]
  const add=(id,n,ic,x='')=>a.push(btn('phDo',I(ic)+n,'',id+'|'+x))
  if(inRun){
   add('focus',focus?'退出专注':'黑色专注','focus');add('full','沉浸全屏','full')
   if(!card){
    add('toc','答题卡','grid')
    if(session.mode==='exam')add('handin','检查交卷','check')
    else if(session.mode==='review')add('report','返回成绩','chart')
    else add('end','结束本轮','check')
   }
   if(!exam&&!card&&item().show)add('phStage','记忆展台','cube')
  }else if(!exam){
   add('nav','收藏夹','star','fav');add('nav','记忆图鉴','cube','atlas')
   add('nav','学习记录','chart','history');add('nav','待复习','history','due')
   add('phTen','随练 10 题','quick');add('full','沉浸全屏','full')
  }else add('resume','继续考试','exam')
  add('sound',state.pref.sound?'关闭声音':'开启声音',state.pref.sound?'sound':'mute')
  add('prefs','设置与备份','settings')
  add(state.clock.show?'clock':'clockShow','时钟与计时','clock')
  if(state.clock.show)add('clockHide','隐藏时钟','close')
  const save=''
  const note=inRun?'左右滑动切换'+(card?'卡片，轻点卡面翻开答案。':'题目。滑动不会提交答案。'):'练习记录保存在当前浏览器。换设备前，可在设置中导出备份。'
  modal('pocket',inRun?'学习选项':'更多功能','<div class="mMenu">'+a.join('')+'</div>'+save+'<p class="dim">'+note+'</p>')
 }
 function action(k,x){
  if(k==='phMenu')return more()
  if(k==='phDo'){closeModal();const [a,b]=x.split('|');return handle(a,b)}
  if(k==='phTen'){
   if(state.session?.mode==='exam')return toast('请先完成模拟考试')
   const pool=shuffle(selected()),fresh=pool.filter(q=>!state.h[q.id]?.n)
   return start('quick',fresh.concat(pool.filter(q=>state.h[q.id]?.n)).slice(0,10),'随练 10 题 · '+titles[state.scope])
  }
  if(k==='phStage')$('.stage')?.scrollIntoView({behavior:state.pref.low?'instant':'smooth',block:'center'})
 }
 function softFull(){
  if(!reading())return toast('浏览器未开放全屏，可添加到主屏幕后打开')
  if(!focus)handle('focus')
  toast('当前浏览器使用专注模式，主屏幕启动可隐藏更多工具栏')
 }
 media.addEventListener?.('change',()=>{
   if(reading()){if(view==='session')renderSession(false);else Knowledge.redraw()}
   positionClock()
 })
 let touch=null,blocked=0
 document.addEventListener('touchstart',ev=>{
  touch=null
  if(!small()||!reading()||dialog||ev.touches.length!==1||!$('#intro').hidden||$('.zoomView'))return
  const p=ev.touches[0],target=ev.target
  if(p.clientX<25||p.clientX>innerWidth-25||!target.closest('.paper,.kReading,.explain')||target.closest('.stage,.kMoves,.controls,.kGrade,.kLinks,input,a,.mAfter,.kRefs'))return
  touch={x:p.clientX,y:p.clientY,t:performance.now(),id:p.identifier,card:view==='knowledge'}
 },{passive:true})
 document.addEventListener('touchmove',ev=>{
   if(!touch)return
   const p=ev.touches[0]
   if(ev.touches.length!==1||Math.abs(touch.y-p.clientY)>44)touch=null
 },{passive:true})
 document.addEventListener('touchcancel',()=>touch=null,{passive:true})
 document.addEventListener('touchend',ev=>{
   let a=touch;touch=null
   if(!a||ev.touches.length||dialog||!reading()||window.getSelection()?.toString())return
   let p=ev.changedTouches[0],dx=p.clientX-a.x,dy=p.clientY-a.y
   if(a.id!==p.identifier||Math.abs(dx)<64||Math.abs(dx)<2.2*Math.abs(dy)||performance.now()-a.t>850)return
   if(ev.cancelable)ev.preventDefault()
   blocked=performance.now()+240
   const d=dx<0?1:-1,s=a.card?state.cards.active:session
   if(s.i+d<0||s.i+d>=s.ids.length)return toast(d<0?(a.card?'已经是第一张':'已经是第一题'):'已到最后，请用下方按钮完成')
   if(a.card)Knowledge.action(d>0?'kcNext':'kcPrev')
   else jump(s.i+d)
   if(!state.pref.low)$(a.card?'.kReading':'.paper')?.animate([{opacity:.55,transform:'translateX('+(d*20)+'px)'},{opacity:1,transform:'none'}],{duration:190,easing:'ease-out'})
 },{passive:false})
 document.addEventListener('click',e=>{if(e.detail&&performance.now()<blocked){e.preventDefault();e.stopImmediatePropagation()}},true)
 return {small,tabs,refresh,action,softFull,special}
})()
