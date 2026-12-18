/* Personal practice sets. Only localStorage and the file chosen by the reader are used. */
const Packs=(()=>{
 const clean=v=>String(v??'').trim()
 const textKey=v=>v.normalize('NFKC').replace(/[\s，。？！、,.?！!：“”‘’「」]/g,'')
 const sig=q=>JSON.stringify([textKey(q.s),q.o.map(textKey)])
 const hash=v=>{let h=2166136261,j=31;for(const c of v){h=Math.imul(h^c.codePointAt(0),16777619);j=Math.imul(j,131)+c.codePointAt(0)|0}return (h>>>0).toString(36)+(j>>>0).toString(36)}
 const find=id=>state.packs.find(p=>p.id===id)
 const title=id=>find(id)?.title||titles[id]||'练习题库'
 function checkSaved(list,pool){
  if(!Array.isArray(list)||new Set(list.map(p=>p.id)).size!==list.length||!list.every(p=>/^pkg_[a-z0-9]{1,22}$/.test(p.id)&&typeof p.title==='string'&&p.title.length<=48&&Array.isArray(p.ids)&&p.ids.length&&new Set(p.ids).size===p.ids.length&&p.ids.every(id=>pool.has(id)&&!pool.get(id).flag)&&Array.isArray(p.nums)&&p.nums.length===p.ids.length&&p.nums.every(n=>Number.isSafeInteger(n)&&n>0)))throw Error('分组题库记录不完整')
 }
 function keyLabel(q){
  const p=find(state.scope),i=p?.ids.indexOf(q.id)??-1
  const n=i>=0?p.nums[i]:0
  return i>=0?'原题 '+(n>100000&&p.grouped?Math.floor((n-100000)/100)+'.'+(n%100):pad(n)):q.id
 }
 function list(obj){
  const rows=Array.isArray(obj)?obj:obj?.questions
  if(!Array.isArray(rows)||!rows.length)throw Error('没有可导入的题目，请检查文件类型和校对报告')
  return rows.map((r,i)=>{
   const opts=r?.o??r?.opts
   const raw=r?.a,ans=Array.isArray(raw)?raw.map(k=>Number.isInteger(k)?'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[k]||'?':'?').join(''):clean(raw)
   return {id:clean(r?.id),no:r?.no??i+1,stem:clean(r?.s??r?.stem),opts:Array.isArray(opts)?opts.map(clean):[],answer:ans,
    chapter:r?.c,why:clean(r?.why),tip:clean(r?.tip),point:clean(r?.point),ref:clean(r?.ref)}
  })
 }
 function build(rows,name,chapter,forced=false){
  if(!name||name.length>48)throw Error('请填写 1 至 48 个字的题库名')
  const known=new Map([...by.values()].filter(q=>!q.flag).map(q=>[sig(q),q])),taken=new Set(by.keys())
  const add=[],ids=[],nums=[],errors=[],seen=new Set(),numbers=new Set()
  let skipped=0
  for(const [i,r] of rows.entries()){
   if(r.skip)continue
   const code=r.answer.toUpperCase().replace(/[\s、,，/]+/g,''),o=r.opts
   const q={id:r.id||'u'+hash(JSON.stringify([name,r.no,r.stem,o])),s:r.stem,o,c:forced?chapter:r.chapter??chapter,a:[...code].map(l=>abc.indexOf(l)).sort((a,b)=>a-b),why:r.why||'按导入文件的标答判定。本题未附解析，请结合教材核对。',ref:r.ref||name+' · 原题 '+r.no,tip:r.tip,point:r.point}
   const issue=msg=>errors.push([i,msg])
   if(!Number.isSafeInteger(r.no)||r.no<1||numbers.has(r.no)){issue('原题号缺失或重复');continue}
   if(!q.s){issue('题干为空');continue}
   if(o.length<4||o.length>6||o.some(v=>!v)||new Set(o).size!==o.length){issue('需 4 至 6 个各不相同的非空选项');continue}
   if(!code||new Set(q.a).size!==q.a.length||q.a.some(v=>v<0||v>=o.length)){issue('正确答案缺失、重复或超出选项范围');continue}
   if(!validQ(q)){issue('编号或章节无效，请检查原文件');continue}
   const k=sig(q),prev=known.get(k)
   if(prev&&!match(prev,q.a)){issue('题干和选项相同，但与 '+prev.id+' 的标答不一致，请核对后再导入');continue}
   if(!prev&&taken.has(q.id)){issue('编号已用于其他题，请检查题目或更换编号');continue}
   numbers.add(r.no)
   if(seen.has(k)){skipped++;continue}
   seen.add(k)
   if(!prev){add.push(normalize(q));known.set(k,q);taken.add(q.id)}
   ids.push(prev?.id||q.id);nums.push(r.no)
  }
  const id='pkg_'+hash(JSON.stringify([ids,nums]))
  return {pack:{title:name,id,ids,nums},errors,add,skipped,rows,existing:find(id)}
 }
 function install(plan,selectIt){
  if(storeProtected)throw Error('先恢复受保护的学习存档，再导入新题')
  if(plan.errors.length||!plan.pack.ids.length)throw Error('请先处理待校对的题目')
  const pack=plan.existing||plan.pack
  const future={...state,scope:selectIt?pack.id:state.scope,custom:[...state.custom,...plan.add],packs:plan.existing?state.packs:[...state.packs,pack]}
  try{localStorage.setItem(key,JSON.stringify(future))}catch{throw Error('当前浏览器无法保存这份题库，请检查存储空间。原记录未改动。')}
  state=future
  plan.add.forEach(q=>by.set(q.id,q))
 }
 // A bundle contains each question once. Group membership is keyed by its original item number.
 function bundle(obj){
  if(obj?.format!=='tcm-bundle-v1'||!Array.isArray(obj.groups)||!obj.groups.length||obj.groups.length>120)throw Error('分组题库格式不正确')
  const rows=list(obj),main=build(rows,clean(obj.title),0)
  if(main.errors.length||main.skipped||!main.pack.ids.length)throw Error('合并题库中存在待核对题，请先检查来源文件')
  const index=new Map(rows.map((q,i)=>[q.no,main.pack.ids[i]]))
  const groups=[],seen=new Set()
  for(const entry of obj.groups){
   const ids=[],nums=[],localIds=new Set(),numbers=new Set(),title=clean(entry.title)
   if(!title||title.length>48||!Array.isArray(entry.items)||!entry.items.length)throw Error('分组名称或题号缺失')
   for(const pair of entry.items){
    if(!Array.isArray(pair)||pair.length!==2)throw Error('分组题号格式不正确')
    const [no,k]=pair,qid=index.get(k)
    if(!qid||!Number.isSafeInteger(no)||no<=0||numbers.has(no))throw Error('分组题目缺失或题号冲突')
    numbers.add(no);seen.add(k)
    if(!localIds.has(qid)){localIds.add(qid);ids.push(qid);nums.push(no)}
   }
   const id='pkg_'+hash(JSON.stringify([ids,nums]))
   if(!find(id)&&!groups.some(p=>p.id===id)&&id!==main.pack.id)groups.push({title,id,nums,ids})
  }
  if(seen.size!==rows.length)throw Error('分组题目范围不完整')
  if(obj.reviewOnly!==undefined){
   if(!Array.isArray(obj.reviewOnly)||obj.reviewOnly.length>200||!obj.reviewOnly.every(q=>q&&['num','s','key','note'].every(k=>typeof q[k]==='string'&&q[k].length<2000)&&Array.isArray(q.o)&&q.o.length>=4&&q.o.length<=6&&q.o.every(v=>typeof v==='string'&&v.length<1800)))throw Error('待复核题目格式错误')
   main.pack.reviewOnly=obj.reviewOnly.map(({num,s,key,note,o})=>({num,s,key,note,o}))
  }
  if(!main.existing)groups.push(main.pack)
  return {main,groups}
 }
 function acceptBundle(obj,selectIt){
  if(storeProtected)throw Error('请先恢复受保护的学习存档')
  const {main,groups}=bundle(obj)
  const supplement=main.existing&&!main.existing.reviewOnly?.length&&main.pack.reviewOnly?.length
  if(!groups.length&&!main.add.length&&!selectIt&&!supplement)return
  const packs=state.packs.slice()
  if(supplement)packs[packs.indexOf(main.existing)]={...main.existing,reviewOnly:main.pack.reviewOnly,grouped:true}
  let scope=state.scope
  for(const g of groups){
   // Extend only a previously bundled group whose original questions are all present.
   const mapped=new Map(g.nums.map((n,i)=>[n,g.ids[i]]))
   const pos=packs.findIndex(p=>p.grouped===true&&p.title===g.title&&p.ids.length<g.ids.length&&p.ids.every((id,i)=>mapped.get(p.nums[i])===id))
   const next={...g,grouped:true}
   if(pos<0)packs.push(next)
   else{
    if(scope===packs[pos].id)scope=g.id
    packs[pos]=next
   }
  }
  const future={...state,scope:selectIt?main.pack.id:scope,custom:[...state.custom,...main.add],packs}
  checkSaved(future.packs,new Map([...by,...main.add.map(q=>[q.id,q])]))
  try{localStorage.setItem(key,JSON.stringify(future))}catch{throw Error('浏览器空间不足，未改动原有记录。请先备份进度。')}
  state=future
  main.add.forEach(q=>by.set(q.id,q))
 }
 function showBundle(obj){
  if(state.session?.mode==='exam')throw Error('请先完成模拟考试')
  const {main}=bundle(obj),n=main.pack.ids.length
  const many=obj.groups.length>1, pend=main.pack.reviewOnly?.length||0
  const mark=x=>x>100000?Math.floor((x-100000)/100):Number(String(x).split('.')[0])
  const original=new Set([...main.pack.nums.map(mark),...(main.pack.reviewOnly||[]).map(q=>mark(q.num))]).size
  const singles=main.rows.filter(q=>q.answer.length===1).length
  modal('bundle',main.existing?'已在我的题库中':'导入个人题包','<h3>'+E(main.pack.title)+'</h3><p>'+(many?'':original+' 个原题号　·　')+n+' 道可练'+(pend?'　·　'+pend+' 道待复核':'')+'</p><p class="gold">单选 '+singles+'　多选 '+(n-singles)+'</p><p class="dim">新增 '+main.add.length+' 道，复用 '+(n-main.add.length)+' 道。原有练习记录会保留。</p>'+(many?'<div class="packPages">'+obj.groups.map(p=>'<div class="between"><span>'+E(p.title)+'</span><b>'+p.items.length+' 题</b></div>').join('')+'</div>':'')+'<p class="dim">共用选项题按小题练习，保留原题号。'+(pend?'存疑题只供核对，不计入得分。':'')+'题包和进度保存在当前浏览器。</p><p class="packErr" id="bundleErr"></p><div class="actions">'+btn('close','取消')+'<button class="primary" id="addBundle">'+(main.existing?'打开题库':'确认导入')+'</button></div>')
  $('#addBundle').onclick=()=>{
   try{acceptBundle(obj,true);go('bank');toast('已切换到 '+main.pack.title)}catch(e){$('#bundleErr').textContent=e.message}
  }
 }
 async function fromCode(code){
  const showError=msg=>modal('bundleError','题库还未载入','<p>'+E(msg)+'</p><p class="dim">原有学习记录没有改变。可联网后重新打开完整链接，或通过「我的题库」导入本地 JSON 文件。</p><div class="actions">'+btn('close','返回首页','primary')+'</div>')
  if(state.session?.mode==='exam')return showError('请完成当前模拟考试后再打开链接。')
  modal('bundleLoading','读取个人题包','<p class="dim">正在获取加密文件并在本机解密…</p>')
  try{
   if(!/^[a-f0-9]{24}\.[A-Za-z0-9_-]{43}$/.test(code))throw Error('题包链接不完整')
   const [id,secret]=code.split('.')
   const file=await fetch('./packs/'+id+'.bin',{credentials:'omit',referrerPolicy:'no-referrer',redirect:'error'})
   if(!file.ok)throw Error('暂时无法下载题包')
   const bytes=new Uint8Array(await file.arrayBuffer())
   if(bytes.length<30||bytes.length>20e6)throw Error('文件大小异常')
   const keyBytes=Uint8Array.from(atob(secret.replace(/-/g,'+').replace(/_/g,'/')+'='),c=>c.charCodeAt(0))
   const keyObj=await crypto.subtle.importKey('raw',keyBytes,{name:'AES-GCM'},false,['decrypt'])
   const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},keyObj,bytes.slice(12))
   const obj=JSON.parse(new TextDecoder().decode(plain))
   if(dialog==='bundleLoading')showBundle(obj)
  }catch(e){if(dialog==='bundleLoading')showError('未能打开题包。请检查网络和链接是否完整。')}
 }
 function init(){
  const local=window.LOCAL_TCM
  if(storeProtected)return
  if(!local&&!window.LOCAL_TCM_BUNDLE)return
  try{
   if(local){const plan=build(list(local),local.title,0)
    if(!plan.existing)install(plan,false)}
   if(window.LOCAL_TCM_BUNDLE)acceptBundle(window.LOCAL_TCM_BUNDLE,false)
  }catch(e){toast(e.message)}
 }
 function strip(){
  const p=find(state.scope)||state.packs.at(-1),qs=p?p.ids.map(get):[]
  const n=qs.filter(q=>state.h[q.id]?.n).length
  return '<div class="packStrip">'+I('book')+'<div><b>'+E(p?p.title:'我的题库')+'</b><small>'+(p?'已练 '+n+' / '+qs.length+'　·　单选 '+counts(qs)[0]+'　多选 '+counts(qs)[1]:'导入自有题目，保存在当前浏览器')+'</small></div><div class="packActions">'+
   (p?.reviewOnly?.length?btn('packDoubts','待复核 '+p.reviewOnly.length,'small',p.id):'')+(p?btn('packQuick','练习','small primary',p.id):'')+btn('packs',p?'管理 / 导入':'导入题库','small')+'</div></div>'
 }
 function hub(){
  modal('packs','我的题库','<p class="dim">可导入个人整理或已获许可的 JSON 题库。文件在本机解析，不上传。换设备前请导出备份。</p><div class="actions">'+btn('newQuestions',I('plus')+' 导入题库','primary')+btn('packExample','下载示例')+'</div>'+
   state.packs.slice().reverse().map(p=>{
    const a=lib(p.id),[s,m]=counts(a)
    return '<div class="line"></div><h3>'+E(p.title)+'</h3><p class="dim">'+s+' 道单选　'+m+' 道多选　·　已练 '+a.filter(q=>state.h[q.id]?.n).length+' / '+a.length+'</p><div class="pills wrap">'+
    btn('packQuick','快速练习','small primary',p.id)+btn('packStudy','背题','small',p.id)+btn('packExam','考试','small',p.id)+btn('packView','浏览筛选','small',p.id)+btn('packOut','导出题包','small ghost',p.id)+'</div>'
   }).join('')+'<p class="dim">相同题干、同序选项、相同答案的题可共用已有记录。更改选项或题型的版本单独保留。</p>')
 }
 function download(name,obj){
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}))
  a.download=name.replace(/[\\/:*?"<>|]/g,'-')+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
 }
 function output(p){
  const bundleFields=p.grouped?{format:'tcm-bundle-v1',groups:[{title:p.title,items:p.nums.map(n=>[n,n])}],reviewOnly:p.reviewOnly||[]}:{}
  download(p.title,{...bundleFields,title:p.title,questions:p.ids.map((id,i)=>{
   const q=get(id)
   return {no:p.nums[i],s:q.s,o:q.o,a:q.a,c:q.c,why:q.why,ref:q.ref,point:q.point,tip:q.tip}
  })})
 }
 const example={title:'个人练习示例',questions:[{no:1,stem:'请选择偶数',opts:['1','2','3','4','5','6'],a:'BDF',why:'偶数可以被 2 整除。'}]}
 function preview(obj,fileName){
  if(obj?.format==='tcm-bundle-v1')return showBundle(obj)
  const rows=list(obj),title=clean(obj.title||fileName.replace(/\.json$/i,'')).slice(0,48)
  const allHaveChapter=rows.every(r=>Number.isInteger(r.chapter))
  modal('packPreview','校对并导入','<div class="packForm"><label>题库名<input id="packName" maxlength="48" value="'+E(title)+'"></label><label>归入章节<select id="packCh">'+(allHaveChapter?'<option value="-1">沿用文件里的章节</option>':'<option value="-2">请选择章节</option>')+CHAPTERS.map((c,i)=>'<option value="'+i+'">'+E(c)+'</option>').join('')+'</select></label></div>'+
   '<p class="dim" id="packSummary"></p><div class="packPages"><div id="packList"></div></div><div class="between"><span id="packNav"></span><span id="packPage"></span></div><p class="dim">点开题目可改题干、选项、标答或跳过。截图识别结果请逐题校对，特别留意否定词和多选。不会覆盖进度或导入别人的做题记录。</p><div class="actions">'+btn('packs','取消')+btn('packConfirm','确认导入','primary')+'</div>')
  let page=0,plan
  const name=$('#packName'),ch=$('#packCh'),summary=$('#packSummary'),box=$('#packList'),confirm=$('[data-a=packConfirm]')
  const update=()=>{
   const v=+ch.value
   try{
    plan=build(rows,name.value.trim(),v>=0?v:0,v>=0)
    const n=plan.pack.ids.length,errs=new Map(plan.errors)
    summary.textContent=(plan.existing?'已有相同题包，直接打开。':'')+n+' 题 · 新增 '+plan.add.length+' · 复用 '+(n-plan.add.length)+' · 同包重复 '+plan.skipped+' · 待校对 '+errs.size
    confirm.disabled=!!errs.size||!n||v===-2
    confirm.textContent=plan.existing?'打开题库':'确认导入'
    box.querySelectorAll('details').forEach(el=>{
     const i=+el.dataset.i,r=rows[i],s=el.querySelector('summary')
     s.textContent=(r.skip?'跳过 · ':errs.has(i)?'待校对 · ':'')+r.no+'　'+r.stem+'　'+r.answer
     el.querySelector('.packErr').textContent=errs.get(i)||''
     el.classList.toggle('bad',errs.has(i))
    })
   }catch(e){confirm.disabled=true;summary.textContent=e.message}
  }
  const show=()=>{
   const start=page*15
   box.innerHTML=rows.slice(start,start+15).map((r,i)=>'<details data-i="'+(start+i)+'"><summary></summary><p class="packErr"></p><label>题号<input type="number" min="1" data-k="no" value="'+E(r.no)+'"></label><label>题干<textarea data-k="stem">'+E(r.stem)+'</textarea></label><label>按原顺序每行一个选项，无需字母<textarea data-k="opts" rows="6">'+E(r.opts.join('\n'))+'</textarea></label><label>正确选项字母，例如 BDF<input data-k="answer" value="'+E(r.answer)+'"></label><label>解析（可留空）<textarea data-k="why">'+E(r.why)+'</textarea></label><label><input type="checkbox" data-k="skip" '+(r.skip?'checked':'')+'> 跳过本题</label></details>').join('')
   $('#packNav').innerHTML='<button id="pkPrev" class="small" '+(!page?'disabled':'')+'>上一页</button> <button class="small" id="pkNext" '+(start+15>=rows.length?'disabled':'')+'>下一页</button>'
   $('#packPage').textContent=(page+1)+' / '+Math.ceil(rows.length/15)
   $('#pkPrev').onclick=()=>{page--;show()};$('#pkNext').onclick=()=>{page++;show()}
   box.parentNode.scrollTop=0;update()
  }
  box.oninput=e=>{
   const el=e.target,k=el.dataset.k,r=rows[+el.closest('details').dataset.i]
   r[k]=k==='skip'?el.checked:k==='opts'?el.value.trim().split('\n').map(clean):k==='no'?+el.value:el.value.trim()
   update()
  }
  name.oninput=ch.onchange=update
  confirm.onclick=()=>{
   update()
   if(confirm.disabled)return
   try{install(plan,true);go('bank');toast('已切换到 '+plan.pack.title)}catch(e){summary.textContent=e.message;toast(e.message)}
  }
  show()
 }
 function action(a,x){
  if(state.session?.mode==='exam')return toast('请先完成模拟考试')
  if(a==='packs')return hub()
  if(a==='packExample')return download('题库示例',example)
  const p=find(x)
  if(!p)return
  if(a==='packDoubts'&&p.reviewOnly?.length){
   return modal('packDoubts','待复核 · '+p.reviewOnly.length+' 题','<p class="dim">保留来源题序与标答，仅供对照，不参与抽题和评分。</p>'+p.reviewOnly.map(q=>'<div class="line"></div><small class="gold">原题 '+E(q.num)+'</small><h3>'+E(q.s)+'</h3><p>'+q.o.map((t,i)=>abc[i]+'　'+E(t)).join('<br>')+'</p><p class="gold">原标答　'+E(q.key)+'</p><p>'+E(q.note)+'</p>').join('')+'<div class="actions">'+btn('close','返回')+'</div>')
  }
  if(a==='packOut')return output(p)
  state.scope=p.id;persist();go('bank')
  if(a!=='packView')configure(({packStudy:'study',packQuick:'quick',packExam:'exam'})[a],-1,p.id)
 }
 return {find,title,checkSaved,keyLabel,init,strip,action,preview,fromCode}
})()
