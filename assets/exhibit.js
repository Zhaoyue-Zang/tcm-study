// One exhibit per question. Multiple specimens share one canvas and one set of controls.
function exhibit(stage,q,emphasis=''){
 const art=q.kLabel?{title:q.kLabel,hook:q.kLabel}:memoryArt(q),human=['body','prone'].includes(q.kind),names=q.models.map(x=>x[0])
 const items=human?(q.pins.length?q.pins:['prone']).map(point=>({name:point==='prone'?'俯卧位':point,model:'body',point})):q.models.map(([name,model])=>({name,model,point:''}))
 const count=items.length,group=count>1,single=items[0],body=q.kind==='body'
 const a=q.id==='q0090'?'吸清 · 下输 · 肃清':ans(q)
 const title=art.title,groupNames=items.map(o=>o.name)
 const dupe=group&&q.a.map(x=>q.o[x]).flatMap(x=>x.split(/、|配|与|，/)).sort().join('')===groupNames.slice().sort().join('')
 const selected=emphasis&&groupNames.includes(emphasis)?emphasis:single?.name
 const tips=q.cardTips||({'练04':['回阳救逆','温中散寒','引火归元'],'练23':['掌侧 · 心包','背侧 · 三焦'],'练28':['直刺','平刺','向肘斜刺'],'练32':['面口','腰背','头项','肚腹'],'练31':['足阳明胃经','足少阳胆经'],'q0366':['补肾','补肝','补脾','泄浊','清虚热','渗湿'],'练15':['泄浊','清虚热','渗湿'],'旧326':['补肾','补肝','补脾'],'q0334':['破气','泻下'],'q0335':['行气','清热'],'q0363':['主','辅'],'练05':['补气减弱','削弱参力'],'q0266':['补气','补血'],'练19':['攻下','软坚','破气','行气']})[q.id]
 const cue=selected&&(human?window.PINS?.[selected]?.[7]:SPECIMENS[selected]?.tip)
 const detail=selected==='小茴香'?'丝叶 · 黄色复伞形花序 · 下方为放大的干燥果实':selected==='连翘'?'黄花四瓣 · 入药为果实（下方放大）':cue
 const stageTools=(count?((body?btn('fullBody','全身','small ghost'):btn('spin',state.pref.low?'旋转':'暂停','small ghost'))+btn('zoom','−','ghost small','minus')+btn('zoom','＋','ghost small','plus')+btn('zoom','复位','small ghost','reset')):'')+(!stage.classList.contains('galleryStage')?btn('enlarge','放大','small grow'):'')
 const titleLabel=group?(human?'穴位对照':'本草对照'):count?(human?'体表示意':'本草标本'):title
 const panel=group?'<div class="model tableau n'+count+'">'+items.map((m,i)=>{
  const short=tips?.[i]||(human?PINS[m.point][7].split(' · ')[0]:'')
  return '<div class="unit '+(m.name===emphasis?'emphasis':'')+'"><div class="exposure" aria-label="'+E(m.name)+'" title="'+E(human?PINS[m.point][7]:SPECIMENS[m.name].tip)+'"></div><div class="plaque"><b>'+E(m.name)+'</b>'+(short?'<small>'+E(short)+'</small>':'')+'</div></div>'}).join('')+'</div>':count?'<div class="model solo" aria-label="'+E(single.name)+'"></div>':'<div class="plot">'+art.svg+'</div>'
 const repeats=!count&&(art.svg.includes('>'+E(a)+'</text>')||['练47','q0090'].includes(q.id))
 const primary=q.kLabel&&group?'':repeats?'':group?(dupe||['练32','练04','练28'].includes(q.id)?'':a):count?single.name:a
 const adjunct=!group&&count&&single.name!==a?a:''
 const copy=(q.neg?'<div class="avoid">反向题　·　以下为应选的排除项</div>':'')+
 (primary?'<div class="specTitle '+(primary.length>13?'compact':'')+'">'+E(primary)+'</div>':'')+
 (adjunct?'<div class="subAnswer">'+E(adjunct)+'</div>':'')+
 '<div class="keyline"><span>'+String(q.kLabel?'':art.hook).split(/(?<=[，、。；？])/).map(t=>t.length>10?E(t):'<i>'+E(t)+'</i>').join('')+'</span></div>'+
 (detail&&(!group||emphasis)?'<div class="detailNote">'+(group?E(selected)+'　':'')+E(detail)+'</div>':'')
 stage.classList.add('exhibited')
 stage.dataset.kind=q.kind
 stage.dataset.question=q.id
 stage.innerHTML='<div class="stageTop"><span class="cap">'+E(titleLabel)+'</span><div class="tool">'+stageTools+'</div></div>'+
 '<div class="scene '+(count?(human?'human':'preserved'):'flat')+(group?' group n'+count:'')+'">'+(count?'<div class="backdrop"></div>':'')+panel+'</div>'+
 '<div class="foreground" aria-live="polite">'+copy+'</div>'
 if(group)Lab.showSet(stage.querySelector('.model'),items,state.pref.low)
 else if(count)Lab.show(stage.querySelector('.model'),single.model,single.point,false,state.pref.low)
 if(state.pref.low)stage.querySelector('.plot svg')?.pauseAnimations()
}
function adjustExhibit(){
 const stage=document.querySelector('.studyGrid .stage.exhibited,.kLayout .stage.exhibited')
 if(!stage)return
 const on=stage.classList.toggle('zoomView')
 stage.querySelector('[data-a="enlarge"]').textContent=on?'收起':'放大'
}
