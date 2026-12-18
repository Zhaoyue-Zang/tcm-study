// Hand-drawn plates. All artwork is inline and independent of network services.
(()=>{
let seq=0
const gold='#ffdc94',mint='#88e2bf',ice='#9ad7ff',red='#ff987c',white='#eff6ff'
const es=t=>escapeHtml(t),arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const txt=(x,y,t,size=30,c=white,w=620,width=550)=>'<text x="'+x+'" y="'+y+'" style="text-anchor:middle;font-weight:'+w+';font-size:'+Math.min(size,Math.floor(width/Math.max(1,t.length)))+'px;fill:'+c+';paint-order:stroke;stroke:#0b1924;stroke-width:3px;stroke-linejoin:round">'+es(t)+'</text>'
const G=(x,y,s,k,r=0)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+s+')">'+k+'</g>'
const p=(d,c=gold,w=2,f='none',a='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="'+f+'" stroke-linecap="round" stroke-linejoin="round" '+a+'/>'
const dot=(x,y,r,f,s='none',w=1)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'"/>'
const el=(x,y,a,b,c,r=0)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" transform="rotate('+r+' '+x+' '+y+')"/>'
const move=(d,c=gold,w=4)=>p(d,c,w,'none','stroke-dasharray="14 32" class="jet"')
const grad=(id,c,d,b='#1c2935')=>'<linearGradient id="@'+id+'" x1="20%" x2="65%" y1="0%" y2="100%"><stop stop-color="'+c+'"/><stop offset="60%" stop-color="'+d+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient>'
const ink=id=>'url(#@'+id+')'
function wrap(q,t,h,body,attrs=''){
 const svg='<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="'+es(t+'，'+h)+'" viewBox="0 0 600 400" '+attrs+'><defs>'+
 grad('fire','#ffeca2','#ff7350','#8c3424')+grad('leaf','#caffd8','#45ba86','#19464a')+grad('water','#d9faff','#55bff5','#214574')+grad('metal','#ffffff','#b7cede','#385a73')+grad('earth','#ffe9b0','#daa054','#764328')+grad('organ','#ffba99','#dc6158','#61283f')+grad('bronze','#f6d69d','#d5a35b','#845134')+
 '<radialGradient id="@shine" cx=".35" cy=".2" r=".83"><stop stop-color="#f8ffff" stop-opacity=".18"/><stop offset=".68" stop-color="#048b9e" stop-opacity=".04"/><stop offset="1" stop-color="#8ecdda" stop-opacity=".19"/></radialGradient></defs>'+body+'</svg>'
 return {title:t,hook:h,svg:svg.replaceAll('@','plate'+(++seq)+'_')}
}
const flame=()=>'<g class="flicker">'+p('M-16 67Q-84 34 -43 -27Q-46 6 -29 5C-34 -40 16 -41 -4 -83Q40 -57 31 -8L49 -31Q83 40 14 67Z',red,2,ink('fire'))+p('M0 65C-32 58 -33 29 5 -19Q4 16 24 31Q29 55 0 65','#ffe8a6',2,'#ffdb84')+'</g>'
const wave=()=>p('M-80 22Q-42 16 -33 -28Q-15 -85 43 -49Q59 -39 61 -21Q35 -43 15 -18Q-1 13 54 18L83 11L60 43Q0 77 -65 41Z',ice,3,ink('water'))+p('M-69 24C-10 18 -48 -68 43 -49M-55 38Q-9 50 0 -7M-19 35Q25 47 64 28','#d4f7ff',4)+arr(6,i=>dot(14+i*9,-45-14*Math.sin(i*.68),2+i%3,'#ecffff'))
const tree=()=>p('M-22 60Q-4 35 -6 0L-50 -40L-5 -14L-13 -67L2 -34L34 -65L9 -22L8 3L60 -32L12 15Q6 39 29 60Z','#d4aa71',1.8,ink('earth'))+arr(16,i=>{let a=i*2.39;return el(52*Math.sin(a),-38+32*Math.cos(a),8+i%6,16,ink('leaf'),i*43)})+p('M-46 66Q4 51 46 65',mint,4)
const mountains=()=>p('M-84 36L-42 -27L-30 -14L-6 -68L23 -21L43 -42L87 41L32 54L-30 52Z','#ffe4a8',2,ink('earth'))+p('M-84 36L-42 -27L-50 13L-30 -14L-7 -67L-12 -7L2 -14L-18 25L43 -42L39 0L57 26L26 40L-26 30Z','#daae68',1,'#976445')+p('M-70 49Q0 31 71 50M-44 62H42',gold,3)
const ore=()=>arr(5,i=>G([-43,46,16,-20,2][i],[4,14,-3,8,35][i],[.72,.69,.97,.89,.53][i],p('M-29 -44L1 -76L27 -43L21 30L-25 46Z','#f4f9ff',2,ink('metal'))+p('M-29 -44L2 -33L27 -43L2 -76L2 -33L3 36L21 30L27 -43','#ebf6ff',1,'#698fac'),[-46,48,18,-10,58][i]))
const pics=[tree,flame,mountains,ore,wave],colors=[mint,red,gold,white,ice],elements='木火土金水',organs='肝心脾肺肾'
const ring=(j)=>dot(0,0,104,ink('shine'),colors[j],3)+dot(0,0,96,'none',colors[j]+'66',1)+arr(20,i=>G(0,0,1,p('M0 -108v-5',colors[j],i%5?1:4),i*18))+pics[j]()
function drop(c='water'){return p('M0 -61C-13 -31 -47 1 -41 29A43 43 0 0 0 41 29C47 1 13 -31 0 -61Z',white,1.8,ink(c))+p('M-16 -3Q-40 29 -12 43','#fff9',6)}
function elementsArt(q,n,h){
 if(q.id==='练47')return wrap(q,'五色配五脏',h,arr(4,i=>G(83+144*i,153,.6,ring(i))+txt(83+144*i,275,elements[i]+' · '+organs[i],31,colors[i])+txt(83+144*i,331,'青赤黄白'[i],40,colors[i])))
 const pair=({20:'01生',25:'12生',26:'02乘',27:'30克',28:'24克',29:'41克',30:'13克',31:'34生',32:'12生',33:'01生',34:'23生',35:'40生',263:'23生'})[n]
 if(!pair){
  let [i,a,b]=({21:[1,'火','炎上'],22:[4,'咸味入水','肾'],23:[0,'酸味入木','肝'],24:[0,'木','曲直']})[n]
  return wrap(q,'五行属性',h,G(189,201,1.37,ring(i))+txt(452,158,a,39,colors[i])+p('M389 192H511',colors[i],2)+txt(450,265,b,54), 'data-from="'+elements[i]+'" data-to="'+b+'"')
 }
 let i=+pair[0],j=+pair[1],v=pair[2],c=v==='生'?mint:v==='克'?gold:red
 const tag={20:'火之母',25:'益火补土',26:'相克太过 · 举例',27:'正常制约 · 举例',263:'虚则补其母'}[n]||('五脏相'+v)
 const arrow=p('M208 198H370',c+'52',v==='乘'?30:19)+p('M209 198H366',c,v==='乘'?16:8)+move('M210 198H364','#ffffdd',4)+p('M350 171L393 198L350 225L360 198Z',c,3,c)
 return wrap(q,tag,h,txt(300,47,tag,29,white)+G(115,198,.88,ring(i))+G(485,198,.88,ring(j))+txt(300,152,v,47,c)+arrow+
 txt(115,359,n===25?'命门火':organs[i]+elements[i],n===25?38:46,colors[i])+txt(485,359,organs[j]+elements[j],46,colors[j])+txt(298,269,{生:'滋养',克:'制约',乘:'太过'}[v],28,c),'data-from="'+elements[i]+'" data-to="'+elements[j]+'" data-relation="'+v+'"')
}
function balance(q,n,h){
 if([37,41,42,43,44,45].includes(n)){
  let terms={37:['偏胜 · 偏衰','互损 · 转化'],41:['寒极','生热'],42:['阴损','及阳'],43:['相关事物','阴阳可分'],44:['运动','归阳'],45:['功能抑制','归阴']}[n]
  let taiji=dot(0,0,96,'#e4f2e9',gold,2)+p('M0 -96A96 96 0 0 1 0 96A48 48 0 1 1 0 0A48 48 0 1 0 0 -96Z','#162737',1,'#13232f')+dot(0,48,13,'#ecf6e8')+dot(0,-48,13,'#172a38')+dot(0,0,106,'none','#edc88388',1.8)
  const left=n===41?drop():n===44?flame():n===45?wave():taiji
  const right=n===41?flame():taiji
  const art=n===37?G(300,170,1.27,taiji)+txt(145,355,terms[0],32,ice)+txt(455,355,terms[1],32,red):G(150,185,n===41?1.35:1,left,n===42?-33:0)+G(454,185,n===41?1.35:.98,right,n===42?33:0)+move('M259 185H344',gold,5)+p('M319 167L345 185L319 203',gold,5)+txt(150,345,terms[0],36,ice)+txt(453,345,terms[1],36,gold)
  return wrap(q,'阴阳关系',h,art)
 }
 if([39,40].includes(n)){
  let up=n===39
  return wrap(q,'偏胜与偏衰',h,arr(2,i=>{
   let x=159+i*283,sign=i===0?'阳':'阴',nature=up?i?'寒':'热':i?'热':'寒'
   return G(x,171,1.3,nature==='热'?flame():drop())+txt(x,323,sign+(up?'胜':'虚')+'则'+nature,38,i?ice:red)
  })+txt(300,43,up?'有余为实':'不足为虚',31,gold))
 }

 let pair=({19:[38,72],37:[96,49],38:[38,72],39:[78,105],40:[75,39],41:[107,21],42:[43,41],43:[72,72],44:[49,84],45:[85,54],46:[72,26],47:[72,72],48:[72,101],49:[72,93]})[n]||[72,72]
 let inner=''
 pair.forEach((v,i)=>{
  let x=185+i*230,y=314-v*2.12,c=i?red:ice
  let icon=i?flame():drop()
  inner+=G(x,314,1,p('M-69 -237V-14Q-69 8 0 8T69 -14V-237',c,3,ink('shine'))+el(0,-237,69,11,'#ffffff0d'))+
  p('M'+(x-66)+' '+y+'q66 19 132 0V303q-66 16 -132 0Z',c,1,c+'61')+el(x,y,66,9,c+'c9')+G(x,Math.min(y+54,265),.54,icon)+
  txt(x,375,(i?'阳':'阴')+(v===72?'':v>75?' ↑':' ↓'),36,c)
 })
 return wrap(q,'阴阳消长',h,txt(300,43,q.cue[0],30,gold)+inner+p('M67 161H533',gold,2,'none','stroke-dasharray="6 8"')+txt(300,153,'平',23,gold)+((n===38||n===41||n===42)?move('M252 195Q300 273 350 193'):'' ))
}
function book(q,n,h){
 let a=q.a.map(i=>q.o[i]).join('、'),left=q.cue[0],right=a
 let rows=({2:['人体','天地','社会'],17:['外揣内','看整体','比同类','有顿悟'],36:['元气','原气','精气']})[n]
 let drawing=p('M75 41Q182 24 293 66V354Q183 315 74 343ZM307 66Q432 24 529 41V343Q432 315 307 354Z','#ffd898',3,'#493528')+p('M78 52Q181 28 295 71V339Q198 294 78 330ZM305 71Q410 25 525 52V330Q420 297 305 339Z',gold,2,'#172d33')+
 arr(12,i=>p('M'+(91+37*i)+' 79v213','#e0c49526',1))+arr(2,i=>G(72+i*455,30,1,p('M-8 0H9V326H-8Z',gold,1,ink('bronze'))+p('M-9 10H9M-9 316H9','#52371a',5)))+p('M300 75V333',gold,2)
 let symbol=n<=5?G(181,205,.97,mountains()+G(32,-55,.25,flame())):n===16?G(180,206,.81,ore()):n===15?G(181,218,.88,arr(3,i=>G(i*34-29,0,1,p('M0 -84V70','#f0f3ff',2)+p('M0 -84V-25',gold,6),17))):G(177,223,1,p('M-53 40L28 -49L47 -32L-34 60Z',gold,2,ink('bronze'))+p('M-53 40Q-71 41 -76 86Q-40 81 -34 60Z','#cce3ea',2,ink('metal'))+p('M30 -47L67 -80',gold,4)+p('M-62 76Q-96 71 -33 65T51 62','#e2906c',4))
 return wrap(q,'典故速记',h,drawing+txt(182,121,left,35,gold,610,183)+symbol+(rows?arr(rows.length,i=>txt(416,200+(i-(rows.length-1)/2)*53,rows[i],34,white,620,183)):arr(right.length,i=>txt(413,207+(i-(right.length-1)/2)*Math.min(49,245/right.length),right[i],Math.min(43,234/right.length),white))))
}
function tissue(k){
 const line=(d,w=3,c='#ffe1b3')=>p(d,c,w)
 switch(k){
 case '心':return '<g class="heartbeat">'+p('M-7 -26Q-26 -80 1 -84T35 -49L50 -8M-30 -30L-52 -70','#ae4d49',22)+p('M4 23Q12 -41 58 -48','#91b9d1',18)+p('M-56 -19C-28 -53 -6 -37 5 -19C25 -45 63 -33 62 12Q58 55 18 86Q-70 57 -56 -19Z','#ec9c8c',2,ink('organ'))+line('M3 -18Q-19 10 -3 39L20 77M-4 36L-31 16M-10 15L22 6L34 -7M21 7L32 32')+'</g>'
 case '肺':return arr(2,i=>'<g transform="scale('+(i?-1:1)+' 1)">'+p('M10 -31Q37 -91 67 -22Q100 56 73 66Q47 64 12 41Q4 32 10 -31Z','#ffbfad',2,ink('organ'))+line('M0 -78V-28L42 12L55 52M33 4L45 -22M42 13L69 25M42 13L25 31',5)+line('M26 30L23 43M57 18L63 -3M49 32L40 42',2)+'</g>')
 case '肝':return p('M-85 -23Q-50 -80 86 -35Q91 18 13 29L-67 58Q-96 57 -85 -23Z','#ed947b',2,ink('organ'))+line('M10 -47Q-9 -4 13 29M-48 21L-9 -3L30 1L58 -13',5,'#914241')+el(-28,37,11,26,ink('leaf'),42)
 case '肾':return arr(2,i=>'<g transform="scale('+(i?-1:1)+' 1)">'+p('M23 -8C-5 -39 31 -82 63 -49Q97 -6 61 39Q27 64 18 25Q15 16 26 5Z','#f19685',3,ink('organ'))+line('M42 -9Q8 -6 18 69',5)+line('M28 -13L2 -23V-65',6,'#89b2da')+'</g>')
 case '胃':case '脾':return p('M-15 -74Q-12 -22 18 -38C82 -81 107 49 24 56C1 60 -34 18 -51 60L-68 51Q-49 -4 -16 2Q-39 -35 -37 -74Z','#ffccb1',3,k==='胃'?ink('organ'):'#a46f6c')+p('M-10 -4Q16 57 39 25M5 -10Q30 25 45 4','#ffcbac',4)+p('M49 -35Q102 -47 86 31Q68 63 60 14Z',k==='脾'?gold:'#ae8372',3,k==='脾'?ink('earth'):'#744261')
 case '胆':return p('M-39 49Q-65 -3 9 -34L17 -82L27 -81L22 -22Q28 86 -39 49Z',mint,4,ink('leaf'))+line('M21 -44L62 -59M42 -51L44 -78',6,mint)
 case '肠':return p('M-55 54Q-80 -52 -55 -55H57V60H19V80','#ed9b7d',26)+p('M-28 33H21Q41 9 16 8H-16Q-39 -12 -15 -19H24','#fdc199',18)
 case '脑':return arr(2,i=>'<g transform="scale('+(i?-1:1)+' 1)">'+p('M0 39Q22 88 47 53Q77 53 73 22Q95 0 64 -33Q58 -69 27 -57Q8 -80 0 -48Z','#f3ab8d',3,ink('organ'))+line('M2 -28Q27 -41 32 -17L54 -23M2 25Q10 -7 33 7L46 31M45 31Q40 13 66 8')+'</g>')
 default:return G(0,0,.62,tissue('心'))+G(0,64,.55,tissue('肾'))
 }
}
const organTable=['','肺','肝','心','心','心','心','肝','肝','肝','肝','肺','肺','肺','肺','肺','肾','肾','肾','脾','脾','胃','肠','肝','脑','脾胃','脾胃','肺脾','心','脾','肺','心肺肾','肺','心','心','心','心','肝','肺','肺','肺','肾','肾','脾','脾','脾','胆','胃','胆','肝肾','肝肾','心','肾','肺','肾','']
function organsArt(q,n,h){
 if(n===50||n===105){
  let set=n===50?['脏','腑','奇恒之腑']:['藏在内','象在外']
  let glyphs=n===50?[tissue('心'),tissue('肠'),tissue('脑')]:[tissue('肝'),p('M-100 0Q-10 -81 100 0Q-10 87 -100 0Z',ice,4,'#e0efe7')+dot(0,0,35,ink('earth'))+dot(0,0,19,'#172833')+dot(-11,-9,6,white)]
  return wrap(q,'藏象分类',h,txt(300,49,n===50?'按功能分三类':'从外面的表现看里面',31,gold)+arr(set.length,i=>{
   let x=n===50?111+188*i:149+299*i
   return G(x,185,n===50?.91:1.13,glyphs[i])+txt(x,340,set[i],36,white)
  })+(n===105?move('M258 188H337'):''))
 }
 const ks=({'旧47':'肺','练46':'肾','练48':'心肝脾肺'})[q.id]??organTable[n-50]
 const extra=({50:['脏','腑','奇恒之腑'],56:['喜 · 脉','舌 · 汗'],59:['气机','运化','情志','生殖'],60:['目 · 泪','筋 · 爪'],70:['上输精微','维持脏位'],79:['湿痰饮','水肿便溏'],80:['呼吸 · 行血','调水 · 宣降'],81:['小肠','大肠','膀胱'],82:['布全身','下达肾'],90:['吸清','下输','肃清'],92:['恐 · 唾','骨髓 · 发','耳 · 二阴'],97:['腹胀便秘','纳呆口臭','呃逆'],104:['藏精','纳气'],105:['内为藏','外为象']})[n]
 const list=extra||q.cue.slice(0,3)
 let diagram=''
 if(ks?.length>1){
  diagram=arr(ks.length,i=>{let dx=550/ks.length,x=300+(i-(ks.length-1)/2)*dx;return G(x,171,Math.min(1.19,dx/208),tissue(ks[i]))+txt(x,317,ks[i]+(n===81?' · '+list[i]:q.id==='练48'?' · '+'喜目涎皮'[i]:n===75?[' ↑',' ↓'][i]:n===76?['喜燥','喜润'][i]:''),32,gold)})
  return wrap(q,'藏象对应',h,txt(300,46,q.cue[0],31)+diagram)
 }
 let k=ks||'心',ans=q.a.map(i=>q.o[i]).join('、'),x=188
 const feature=n===62||n===63||n===65||n===79||n===103?drop():n===86||n===84?flame():n===93?mountains():n===89?ore():n===52?tree():n===55||n===58||n===78||n===87||n===95||n===69?drop('organ'):''
 const mode=({52:-1,61:1,67:1,68:1,70:-1,82:1,90:1,97:-1})[n]
 diagram=dot(x,197,143,ink('shine'),'#71969e',1)+dot(x,197,132,'none','#d2deb543',2)+G(x,199,1.31,tissue(k))+
 (feature?G(274,273,.56,feature):'')+(mode?G(61,188,1,move('M0 -81V86',mint,6)+p('M-15 68L0 90L15 68',mint,6),mode<0?180:0):'')
 let heading=ks?ks==='肠'?'小肠':ks:'藏象'
 const list2=list.filter(a=>a!==heading)
 let detail=extra?heading:ans.length<=9?ans:q.cue.at(-1)
 if(detail===heading||list2.includes(detail))detail=({51:'娇脏',61:'肃降',71:'喜润',87:'血量随需而变',94:'喜燥'})[n]||heading
 if(detail===heading)detail=''
 const labels=[...new Set([...list2,...detail?[detail]:[]])].slice(0,4)
 return wrap(q,'藏象联记',h,diagram+txt(x,384,heading,37,gold)+arr(labels.length,i=>{
 let y=209+(i-(labels.length-1)/2)*74
 return p('M310 193L355 '+(y-10)+'H370','#82aaa8',1.6)+dot(355,y-10,4,gold)+txt(473,y,labels[i],34,i===labels.length-1?gold:white,650,210)}))
}
function river(q,n,h){
 const dest=({106:'绞 · 窜 · 胀',107:'元 · 宗 · 营 · 卫',108:'卫气在外',109:'宗气',110:'宗气',111:'营气在内',112:'陷',113:'滞',114:'逆',115:'化',116:'尿液',117:'润 · 血 · 衡 · 排',118:'肺 · 脾 · 肾',119:'津血同源',120:'生 · 行 · 摄 · 载',121:'血能载气',122:'血',124:'气结',126:'刺痛',127:'气消',128:'气上',130:'心神涣散',174:'胀痛'})[n]||'液'
 let art=''
 if([112,113,114,124,127,128,130,174].includes(n)){
  let path=({112:'M80 89C276 84 170 268 300 286',113:'M55 180H239Q287 180 247 220H75',114:'M114 278C319 267 299 188 297 81',124:'M60 198C440 415 415 39 250 128C112 196 389 390 381 175C378 40 77 191 251 252Q344 291 540 197',127:'M56 222Q179 124 317 191',128:'M302 289Q292 190 300 92',130:'M300 190Q312 113 404 107',174:'M36 190Q28 190 163 190C185 96 404 96 437 190H566'})[n]
  art=p(path,'#ffc07936',47)+p(path,'#faaf67',14)+move(path,'#fff2bc',9)
  if([112,114,128].includes(n))art+=G(300,n===112?286:92,1,p('M-28 25L0 -16L28 25',gold,12),n===112?90:0)
  if(n===113)art+=arr(5,i=>p('M'+(331+i*32)+' 105l-42 183',i%2?red:gold,18))
  if(n===127||n===130)art+=arr(48,i=>dot(302+(n===127?i*4.4:Math.cos(i)*i*4),186+Math.sin(i*1.35)*i*2.35,(50-i)/5,ice+'af','none')).replaceAll('<circle','<circle class="dissolve"')
  if(n===174)art+=p('M36 201H163C208 295 397 295 437 201H566',red,12)
 }else if(n>=116&&n<=122||q.id==='练49'){
  art=G(177,190,1.42,drop(n===121?'organ':'water'))+move('M250 192H360')+p('M333 171L362 192L333 213',gold,7)+G(432,187,1.06,n===118?tissue('肾'):n===122||n===119?drop('organ'):n===116?wave():arr(7,i=>el(i*17-54,Math.cos(i)*24,11,30,i%2?ice:gold,29)))
  if(n===121)art+=G(171,201,.45,wave())
  if(n===118)art=G(109,186,1,tissue('肺'))+G(300,186,1,tissue('脾'))+G(492,186,1,tissue('肾'))
 }else if([109,110].includes(n)){
  art=G(300,205,1.33,tissue('肺'))+G(305,249,.63,tissue('心'))+arr(2,i=>G(300,193,1,move('M-225 -63Q-107 -87 -13 -14',i?gold:ice,8),i*180))+txt(92,100,n===109?'清气':'呼吸',28,ice)+txt(501,306,n===109?'谷气':'心脉',28,gold)
 }else{
  art=p('M50 132Q139 101 300 152T551 133V238Q448 296 300 246T50 237Z','#e99286',4,'#602f42')+
  arr(8,i=>el(92+i*60,188-Math.sin(i*.88)*17,22,12,ink('organ'),31*i))+move('M60 187Q134 158 300 200T544 185',gold,4)
  if(n===108||n===111)art+=arr(8,i=>dot(90+i*60,(n===108?98:179)-Math.sin(i*.88)*16,10,ice,white))
  if(n===126)art+=p('M290 93L317 203L347 93Z',gold,3,ink('metal'))+dot(316,201,23,'none',gold,4)
  if(n===106)art+=p('M246 126L258 173L248 235H329L343 145Z',red,3,'#873438')
 }
 if(n===119)art=G(180,221,1.24,drop())+G(420,221,1.24,drop('organ'))+p('M180 144Q214 86 300 93Q386 86 420 144',gold,4)+dot(300,93,13,gold)+txt(180,247,'津',35)+txt(420,247,'血',35)
 if(n===116)art=G(300,161,1.07,tissue('肾'))+move('M279 202L291 240M324 200L309 240',gold,4)+G(300,264,.6,drop('earth'))
 return wrap(q,'气血津液',h,txt(300,43,q.cue[0],32,white)+art+txt(300,373,dest,45,gold))
}
function climate(q,n,h){
 let old=q.id==='旧136'?131:q.id==='旧143'?160:q.id==='旧151'?126:q.id==='练50'?167:n
 if([124,126,127,128,130,174].includes(old))return river(q,old,h)
 let key=old===160||old===162?'燥':old>=163&&old<=171?'风':old===132||old===147||old>=150&&old<=155||old===161?'湿':[134,157,158,159].includes(old)?'火':[135,145,146,148,149,156].includes(old)?'暑':old>=131&&old<=144?'寒':''
 let art='',detail=q.cue.slice(1).join(' · ')
 if(key==='风'){
  art=arr(4,i=>G(-45+i*13,106+i*48,1,p('M0 10Q75 -38 157 -3T335 5Q389 -29 340 -47Q304 -57 302 -24',ice+'af',5)+move('M0 10Q75 -38 157 -3T335 5',white,3)))+
  arr(5,i=>G(54+(i*79)%284,74+(i*53)%230,1,el(0,0,9,24,ink('leaf'),39*i)+p('M0 -19L4 28',mint,1.3),old*i))
 }else if(key==='寒'){
  const freeze=arr(6,i=>G(0,0,1,p('M0 0V-118M-18 -89L0 -70L18 -89M-21 -64L0 -45L21 -64',ice,6)+p('M0 -44L-33 -20L-19 0L0 -18Z',white,2,ink('water')),60*i))
  art=G(181,188,1,freeze,old*4)+arr(4,i=>G(88+59*i,315+Math.cos(i*old)*8,.24,drop()))
  if(old>=141&&old<=143||old===136)art+=p('M39 184h53l-22 -15m22 15l-22 16M326 184h-53l22 -15m-22 15l22 16',gold,6)
 }else if(key==='暑'){
  art=G(176,178,1,dot(0,0,78,ink('fire'),gold,4)+arr(20,i=>G(0,0,1,p('M0 -96v-29',gold,5),18*i)))+arr(4,i=>G(77+i*62,311,1,move('M0 15q-16 -23 0 -41t0 -46',old===156?ice:gold,6)))
 }else if(key==='湿'){
  art=G(178,108,1,el(3,-16,75,47,ink('metal'))+el(-71,2,49,32,ink('metal'))+el(65,7,67,35,ink('metal')))+arr(11,i=>G(59+i*22,180+(old*i*11)%94,.15+.12*(i%3),drop()))+arr(3,i=>el(177,313,72+32*i,13+7*i,'#84dafc29'))
 }else if(key==='燥'){
  art=G(177,187,1.33,tissue('肺'))+arr(8,i=>G(80+i*30,168+90*Math.sin(i),1,p('M0 -19L-5 0L9 14L-8 39','#ffe3aa',3),27*i))+G(209,317,.38,drop())
 }else if(key==='火')art=G(183,209,1.62,flame())+arr(11,i=>dot(67+i*22,65+Math.cos(i*old)*30,3+(i%4),gold))
 else{
  art=({123:G(177,200,1.51,flame()),125:G(177,200,1.19,arr(13,i=>G(0,0,1,p('M0 -62V-90',red,6)+dot(0,-95,7,gold),i*28))+dot(0,0,65,ink('organ'))),129:G(111,107,.78,tissue('心'))+G(231,190,.83,tissue('肝'))+G(110,281,.71,tissue('脾')),172:G(176,196,1.22,el(0,0,99,51,ink('metal'))+p('M-89 3Q0 141 89 3Z',white,4,ink('water'))+p('M-28 -27L71 -113M2 -17L91 -104',gold,6)),173:G(100,190,1,drop())+G(256,200,1,flame())+p('M178 66V326',gold,4),175:G(173,171,1.3,tissue('肾'))+G(178,284,.66,flame())})[old]
 }
 return wrap(q,'病因联想',h,art+txt(462,142,key?key+'邪':q.cue[0],46,white,650,233)+p('M376 181H546',gold,1.7)+
 txt(462,246,detail,34,gold,610,247)+txt(301,381,q.neg?'反向辨认':q.cue[0],27,mint))
}
function misc(q,n,h){
 let a=q.a.map(i=>q.o[i]).join('、'),sketch=({296:G(300,191,1.3,p('M-125 -20Q0 134 125 -20Z',white,4,ink('metal'))+el(0,-23,125,18,'#324355')+arr(8,i=>el(-70+i*21,-30+Math.sin(i)*10,12,5,gold,i*13))+G(-20,-88,.48,drop())+G(0,73,.55,flame())),339:G(300,157,1.17,drop())+arr(5,i=>txt(80+i*109,321,['淋','饮','肿','尿','黄'][i],37,ice)),357:arr(3,i=>G(143+i*154,195,1,move('M0 84V-77',gold,6)+p('M-20 -53L0 -84L20 -53',gold,5)+txt(0,22,'辛甘温'[i],43))),358:G(300,202,1.37,tissue('心'))+p('M254 111L306 176L283 197L353 287',gold,7),359:arr(4,i=>G(94+i*137,166,.71,[wave(),drop(),G(0,0,.68,flame()),flame()][i])+txt(94+i*137,305,'寒凉温热'[i],38,i<2?ice:red)),360:G(275,219,1.75,mountains()+G(32,-51,.48,tree()))})[n]||G(300,186,1.38,tree())
 return wrap(q,'用药概念',h,txt(300,46,q.cue[0],30)+sketch+txt(300,383,n===339?'利水渗湿':a,33,gold,660,540))
}
window.memoryArt=q=>{
 const n=q.id[0]==='q'?+q.id.slice(1):0,h=RECALL[q.id]
 if(q.flag)return {title:'待核对',hook:q.flag,svg:''}
 if(q.models.length||q.pins.length||q.kind==='prone')return {title:q.models.length?'本草标本':'体表定位',hook:h,svg:''}
 if(!h){
  if(BANK.includes(q)){
   let art=q.c===7?methodArt(q):q.c===10?channelArt(q):clinicalArt(q)
   if(art)return art
  }
  const step=Math.min(62,250/Math.max(1,q.a.length-1))
  return wrap(q,'自主复习',q.tip||q.point,txt(300,49,q.point||'知识联想',28,white)+arr(q.a.length,i=>txt(300,230+(i-(q.a.length-1)/2)*step,q.o[q.a[i]],q.a.length>4?33:40,gold)))
 }
 if(q.kind==='elements'||n===263)return elementsArt(q,n,h)
 if(q.c===0||n===36)return book(q,n,h)
 if(q.kind==='balance')return balance(q,n,h)
 if(q.c===2)return organsArt(q,n,h)
 if(q.c===3)return river(q,n,h)
 if(q.c===4)return climate(q,n,h)
 return misc(q,n,h)
}
window.plot=q=>'<div class="plot">'+memoryArt(q).svg+'</div>'
})()
