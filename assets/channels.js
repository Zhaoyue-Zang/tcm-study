/* 针灸学的记忆插图，路径以本题考点为限。图中距离、穴位及器械仅供概念辨认。
   参阅北京中医药大学针灸学网络课程、安徽中医药大学腧穴学课件及天津中医药大学毫针术语资料。
   https://jxjyxb.bucm.edu.cn/BZYAttachs/courseware/zhenjiuxue/a1/a1_4.htm
   https://jxjyxb.bucm.edu.cn/BZYAttachs/courseware/zhenjiuxue/a3/a310_1.htm
   https://gjjk.ahtcm.edu.cn/__local/5/65/41/B9263D80D2AD359AC49B47C0A49_6C17C06C_D1B13A.pdf
   https://jsfz.tjutcm.edu.cn/info/1070/1209.htm */
;(()=>{
'use strict'
let seq=0
const notes=new Map(`
408 罐中低压 记住火的标志，罐内低压才有吸力
409 三个火字 投、贴、闪，三种名字都与火有关
410 末尾一抖 搓捻之后一阵轻颤，记住收尾的抖字
411 耳上寻目 目一目二加个眼，再记肝与耳尖
415 眼角交棒 手足少阳交接，认准靠耳的眼角
416 耳目核对 耳目有据，原键第三处仍需核对
417 正中翻顶 头顶正中一条线，沿中线找督脉
420 少阳起步 从靠耳的眼角出发，认足少阳胆经
421 舌根两侧 肾经循喉而上，终点夹住舌根
422 肾经上行 肾经穿肝过膈，入肺循喉到舌根
423 由额达巅 看到前额再上巅顶，把线索连给肝
424 内关排除 内关联心胸胃与神志，本题排除疟疾
430 颈项僵住 落枕穴有专名，归在经外奇穴中
433 双线会顶 膀胱经左右两线，在头顶合到百会
436 气血双丰 手足都记阳明，气和血两边都足
437 一开一步 眼睑能开合，下肢能迈步，同记阴阳跷
438 腰间束带 横带环腰一周，传统理论说它固护胞胎
439 带脉横行 带脉横束纵经，记住不直属脏腑
440 水满入湖 十二经如河，气血满溢流进奇经湖
441 奇经调蓄 联经脉、调气血，再连肝肾与脑髓
442 深部主干 路径有定向，深处的主干叫经脉
443 筋牵骨动 筋束着骨，关节一屈一伸想到经筋
444 筋肉结聚 结聚散络四个字，抓住筋肉与关节
445 表层映照 经脉活动映到最外层，记成皮部
446 由内及外 里连脏腑，外达肢节，正经串起两端
447 大络领小络 大枝统领无数细枝，记住别络的络
448 六路归心 足三阴与足三阳，借经别加强连心
458 五输之外 井荥输经合排成河，络穴在河道之外
459 深隙汇流 郄字联想缝隙，经气向深处汇聚
460 十二加四 十二经各一，阴阳维跷再补四
463 额面亮区 阳明照前额与面部，先看头的正面
464 灸痕另列 瘢痕灸的留痕，不能算作针刺意外
465 胸膜间隙 单侧呼吸音低伴胸痛气促，警惕气胸
466 弯曲的针 猛力或体位挪动，记成针身弯曲
467 锈蚀断裂 针身受蚀留下薄弱处，想起断针
468 反向排除 血压升、脉滑数，两项都从晕针排除
469 纤维成结 单向捻转过度，肌纤维缠针而滞
470 血管破口 血离开血管聚在局部，联想到血肿
471 同症辨证 同样睡不着，证型不同选穴也会变
473 痿取阳明 痿证联想肢体无力，背诵独取阳明
474 寒热分清 姜灸记温，阳证疮疡这项要排除
475 细如毫发 细长如发的针身，认出常用的毫针
476 针感辨别 得气记酸麻胀重，青紫是颜色变化
477 眉端联字 攒竹联想眉端，配上提捏两个字
478 腹部联字 腹部想到舒展开，联记舒张进针
479 长针联字 长针联想夹住长卷，记住夹持法
480 短针联字 短针配指切，短促的切字帮你记牢
481 四种名称 长夹短切，眉提腹舒，四法分组记
练27 两端有感 一边酸麻胀重，另一边指下沉紧
练29 角度三分 看针身和皮肤的夹角，分直斜平
练33 脾后接心 肺大胃脾，心小膀肾，脾后紧跟心
练34 三海归属 任聚阴，督聚阳，冲脉记作血海
练35 同身指寸 中指、拇指、横指，三种都用自身作尺
练36 小腿外侧 膝中横线到外踝尖，外侧记十六寸
练37 三类腧穴 经上、经外、按痛处，三类分开记
`.trim().split('\n').map(l=>{const [key,title,hook]=l.split(' ');return [key,{title,hook}]}))
const ice='#cce8f1',mint='#78e8d5',gold='#ffd083',red='#ff9488',grey='#689cae',white='#f3f6ea',ink='#071927'
const times=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const path=(d,fill='none',s='none',w=1,o=1,attr='')=>`<path d="${d}" fill="${fill}" stroke="${s}" stroke-width="${w}" opacity="${o}" ${attr}/>`
const line=(d,s=ice,w=2,o=1,attr='')=>path(d,'none',s,w,o,attr)
const oval=(x,y,r,h,fill,s='none',w=1,o=1)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${h}" fill="${fill}" stroke="${s}" stroke-width="${w}" opacity="${o}"/>`
const dot=(x,y,r,c,o=1)=>oval(x,y,r,r,c,'none',0,o)
const g=(a,x=0,y=0,z=1,rot=0,o=1)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${z})" opacity="${o}">${a}</g>`
const words=(s,x,y,sz=30,c=white)=>`<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" style="font-family:'Microsoft YaHei','PingFang SC',sans-serif;font-size:${sz}px;font-weight:650;paint-order:stroke;stroke:#051725;stroke-width:6px;fill:${c};letter-spacing:0">${s}</text>`
const dash='stroke-dasharray="5 7"'
const lens=(cx,cy,r)=>oval(cx,cy,r,r,'#0e3142',grey,2,.56)+oval(cx,cy,r-7,r-7,'none',grey,.8,.58)
const wave=(x,y,amp,cycles,w,phase=0)=>'M'+Array.from({length:cycles*16+1},(_,i)=>[x+i*w/(cycles*16),y+amp*Math.sin(i*Math.PI/8+phase)].join(' ')).join(' L')
window.channelArt=function(q){
 const key=String(q.id).replace(/^q0*/,'')
 const record=notes.get(key)
 if(q.c!==10||!record||q.flag||q.models?.length||q.pins?.length)return null
 const id='zch'+(++seq)+'_',url=k=>'url(#'+id+k+')'
 const grad=(k,a,b,c,rad=false)=>`<${rad?'radialGradient':'linearGradient'} id="${id+k}" ${rad?'':'x2=".83" y2=".54"'}><stop stop-color="${a}"/><stop offset=".54" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></${rad?'radialGradient':'linearGradient'}>`
 const defs=`<defs>${grad('field','#173e51','#0a2638','#041320',true)}${grad('body','#65899a','#32546b','#132e45') }${grad('face','#779aaa','#385d71','#19354b',true)}${grad('artery','#ffac8c','#db5e58','#772e46') }${grad('metal','#edf6fc','#68b1cc','#ddebf9') }${grad('light','#fff8cd','#ffc66f','#e29542') }${grad('jade','#9aeee3','#40a9a8','#236070') }${grad('glass','#8fe0e0','#236983','#76c9d6') }${grad('bone','#f8f2d8','#aec6cc','#748f9f') }${grad('violet','#dda6ea','#8553be','#4c295f',true)}
 <style>@keyframes ${id}pulse{0%,100%{opacity:.3}50%{opacity:1}} @keyframes ${id}drift{to{stroke-dashoffset:-45}}@keyframes ${id}flutter{0%,100%{transform:translateY(-5px)}50%{transform:translateY(5px)}}.${id}pulse{animation:${id}pulse 2.8s ease-in-out infinite}.${id}drift{animation:${id}drift 1.65s linear infinite}.${id}flutter{animation:${id}flutter 1.4s ease-in-out infinite}@media(prefers-reduced-motion:reduce){.${id}pulse,.${id}flutter,.${id}drift{animation:none!important}}</style></defs>`
 const anim=(s,k='pulse')=>`<g class="${id+k}">${s}</g>`
 const plate=path('M0 0H600V400H0Z',url('field'))+times(3,i=>oval(300,192,109+i*37,109+i*37,'none',grey,.9,.13))+times(32,i=>{let a=i*Math.PI/16,r=177;return line(`M${300+Math.cos(a)*r} ${192+Math.sin(a)*r}l${8*Math.cos(a)} ${8*Math.sin(a)}`,grey,1.3,.28)})
 const mark=(x,y,col=gold,r=7)=>anim(dot(x,y,r*3.1,col,.16)+oval(x,y,r*2,r*2,'none',col,1.5,.9))+dot(x,y,r+2,ink)+dot(x,y,r,col)+dot(x-1,y-1,r*.48,white)
 const wire=(d,col=gold,w=5)=>line(d,col,w+10,.11)+line(d,col,w,.93)+line(d,white,Math.max(1.7,w*.43),1,`stroke-dasharray="7 38" class="${id}drift"`)
 const arrow=(x,y,a,col=gold,r=1)=>g(path('M-16 -10L4 0L-16 10L-12 0Z',col,col),x,y,r,a)
 const route=(d,x,y,a,col=gold,w=5)=>wire(d,col,w)+arrow(x,y,a,col)
 const label=(s,x,y,x1,y1,col=gold,sz=29)=>{
  const dir=x1>x?1:-1,end=x+dir*sz*s.length*.47
  return line(`M${x1} ${y1}L${end+dir*12} ${y+21}H${x-dir*sz*s.length*.47}`,col,1.8,.87)+mark(x1,y1,col,5)+words(s,x,y,sz,col)
 }
 const halo=(x,y,col=gold)=>times(4,i=>oval(x,y,20+i*9,20+i*9,'none',col,2.4,.74-i*.14))
 const cross=(x,y,r=24)=>oval(x,y,r,r,'#3f2431',red,3)+line(`M${x-r*.45} ${y-r*.45}l${r*.9} ${r*.9}m0 -${r*.9}l-${r*.9} ${r*.9}`,red,5)
 const skin=url('body'),bone=url('bone'),blood=url('artery'),amber=url('light'),jade=url('jade'),metal=url('metal')
 const anatomy=(d,f=skin)=>path(d,f,'#9cc2d0',2,.95)
 const fold=(d,o=.65)=>line(d,'#a4ceda',1.8,o)
 const shade=(d,o=.29)=>path(d,'#071d2c','none',0,o)
 const face=()=>{
  const half=anatomy('M220 173Q189 145 197 193Q202 232 224 220Z')+fold('M216 185Q195 162 207 201L217 211')+
  shade('M220 171Q225 118 280 130L299 171Q264 146 245 192L231 213Z')+line('M228 153Q247 135 280 155','#173042',7)+
  path('M231 172Q254 151 279 175Q254 190 231 172Z','#bdd9e4',ink,2)+dot(255,172,10,'#276277')+dot(255,172,5,ink)+dot(252,169,2,white)+fold('M235 190Q259 201 276 187M244 206Q237 246 276 262M274 221Q258 232 257 247',.42)
  return anatomy('M263 244L254 314Q249 328 171 356L134 400H466L429 356Q351 328 346 314L337 244Z')+fold('M250 315Q270 327 295 372M350 315Q330 327 305 372')+
  anatomy('M300 37C230 37 207 87 213 149L223 215C224 255 269 297 300 299C331 297 376 255 377 215L387 149C393 87 370 37 300 37Z',url('face'))+
  half+'<g transform="translate(600 0) scale(-1 1)">'+half+'</g>'+fold('M253 93Q300 77 347 93M285 180L279 214Q300 225 321 214L315 180M280 267Q300 273 320 267')+
  path('M269 242Q290 236 300 240Q316 236 331 242Q302 263 269 242Z','#6e9dae')+line('M269 242Q300 248 331 242',ink,2)+shade('M301 153L320 217L301 222Z')
 }
 const profile=()=>anatomy('M293 363Q319 308 281 283C212 228 179 143 242 76C286 26 381 46 403 119L407 166L432 205Q437 214 411 217L409 233L398 238L408 245L404 260Q412 286 365 279Q348 312 381 363Z')+
 shade('M242 76Q284 32 355 68Q229 67 258 174Q268 255 328 270L314 318Q297 279 271 266C212 218 188 130 242 76')+
 anatomy('M276 179C233 154 236 214 262 228Q277 229 277 199Z')+fold('M264 215Q239 185 265 187L269 205M389 162Q379 172 356 165M366 218Q391 221 402 215M284 237Q304 281 353 278M291 311Q334 321 355 305')+
 line('M353 148Q381 134 398 146',ink,6)+path('M359 161Q382 150 394 159Q381 168 359 161','#d7ecf2')+dot(384,159,5,ink)+line('M378 239L403 238M401 210L411 212',ink,3)
 const trunk=()=>anatomy('M263 13L258 56Q254 72 192 82C155 91 146 139 144 205L118 317L151 330L192 222L207 163Q220 225 211 271L196 342L200 400H400L404 342L389 271Q380 225 393 163L408 222L449 330L482 317L456 205C454 139 445 91 408 82Q346 72 342 56L337 13')+
 shade('M197 96Q175 108 176 174L127 316L149 326L192 218L208 164L216 251Q232 259 231 315L211 354L222 368L322 368L226 388L197 371L212 249L194 174Z')+
 fold('M197 93Q249 90 300 111Q351 90 403 93M207 157Q253 201 299 175Q347 201 393 157M236 196Q300 224 364 196M300 113V263M209 290L300 359L391 290M275 41L300 91L325 41')+oval(300,259,5,8,ink,grey,1.8)
 const heart=(x=300,y=166,z=1)=>g(
  path('M-9 -19C-28 -49 17 -54 12 -23M-8 -41L-12 -54M3 -41V-55M11 -38L19 -49','none','#f18b71',9)+
  path('M-18 -9Q14 -5 33 -29M-23 -13L-31 -37','none','#8ed8de',10)+
  path('M-3 -18C-34 -40 -46 -1 -26 18Q-2 43 23 43C33 38 38 5 29 -15Q18 -34 -3 -18Z',blood,'#ffc6a4',2)+
  line('M-28 4Q-9 -12 23 -4M-6 -6Q19 3 19 36M14 15L2 25M9 7L25 5','#ffd5a0',2.2)+anim(oval(-13,-12,8,5,'#ffded1','none',0,.51)),x,y,z)
 const lungs=(x=300,y=166,z=1,flat=false)=>g(
  line('M0 -88V-23L-41 0M0 -23L35 2',ice,13)+times(5,i=>line('M-5 '+(-31-i*11)+'h10',grey,2.3))+
  [-1,1].map(s=>`<g transform="scale(${s*(flat&&s===-1?.56:1)} ${flat&&s===-1?.78:1})">`+
   path('M12 -43Q23 -84 50 -58Q83 -24 80 38Q75 57 53 53Q22 45 12 35Z',blood,'#f8bcac',2)+line('M9 -16Q49 3 59 29M31 -3L41 -32M38 5L31 28M49 13L63 9','#fcc8a7',3)+fold('M15 27Q52 16 77 -4')+'</g>').join(''),x,y,z)
 const liver=(x=300,y=229,z=1)=>g(path('M-85 25Q-89 -38 -20 -38L77 -24Q91 -10 59 7Q28 25 -8 19Q-54 25 -66 43Q-91 46 -85 25Z',blood,'#fba783',2)+line('M-4 -36Q-12 3 5 19M-72 -4Q-61 -24 -33 -28','#ffba9d',3),x,y,z)
 const kidney=(x,y,z=1)=>g(path('M12 -34C-17 -55 -43 4 -19 28Q5 51 18 19C22 2 6 13 9 -3Q34 -19 12 -34Z',blood,'#ffb08a',2)+line('M15 35Q20 5 7 -3L-9 -10',ice,4),x,y,z)
 const eye=(x,y,z=1,shut=false)=>g(shut?line('M-77 -5Q0 68 77 -5',ice,6)+times(7,i=>line(`M${-57+i*19} ${29-(i-3)**2*2}l${4*(i-3)} 10`,ice,2)):
   path('M-82 0Q0 -77 82 0Q0 75 -82 0Z','#b9dee0',grey,3)+dot(0,0,34,jade)+dot(0,0,19,ink)+dot(-8,-9,7,white)+line('M-81 -14Q0 -94 81 -14',ice,3),x,y,z)
 let art=''
 switch(key){

 case '408': case '409':{
  const fire=path('M0 37C-50 37 -41 -4 -21 -16Q-24 0 -12 3C-15 -18 15 -27 4 -48Q33 -33 25 -9Q34 -14 36 -20C53 7 28 37 0 37Z',blood,'#ffb765',2)+anim(path('M-3 30Q-25 24 -12 1L-7 11Q10 1 11 -16Q34 25 -3 30',amber))
  const cup=path('M-73 75Q-54 43 -82 7C-115 -45 -61 -105 0 -97C61 -105 115 -45 82 7Q54 43 73 75Z',url('glass'),'#a0e9fa',4,.68)+
  oval(0,77,74,18,'#173b53',ice,6,.83)+oval(0,78,64,10,'#092335',mint,2,.61)+line('M-69 -20Q-76 -67 -26 -79M70 -39Q77 -17 61 5',white,6,.72)+oval(0,-95,34,10,'#8dc2ce',ice,3)
  if(key==='408')art=g(cup,300,180,1.35)+g(fire,300,174,1.52)+times(3,i=>route(`M${248+52*i} 354v-50`,248+52*i,303,-90,mint,4))+label('火力',100,102,262,150)+label('负压',511,220,372,253,mint)
  else art=g(cup,300,147,1.17)+g(fire,300,141,1.17)+times(3,i=>{
   const x=108+i*192
   return line(`M300 230Q${x} 241 ${x} 295`,grey,1.8,.85,dash)+g(fire,x,278,.63)+words(['投火','贴棉','闪火'][i],x,345,33,gold)
  })
  break}
 case '410':
  art=anatomy('M67 143Q186 109 290 160L381 157Q444 113 460 124Q474 131 435 165L522 147Q550 148 536 161L482 179L553 176Q575 186 552 195L484 207L539 211Q554 225 532 230L477 231L514 245Q520 263 499 260L410 247Q383 234 360 228Q190 267 67 246Z')+
  fold('M390 158Q365 190 383 233M439 166Q415 182 402 205M433 213Q414 228 412 242M114 180Q260 177 360 198')+anim(times(2,i=>line(wave(59,89+204*i,16,5,463),i?mint:gold,4,.85)),'flutter')+times(3,i=>wire(`M${155+i*66} 190q-24 -30 0 -52q15 -17 0 -31`,gold,3))+words('搓 · 捻',151,349,30,ice)+route('M233 349H323',326,349,0)+words('抖法收尾',431,349,32,gold)
  break
 case '411':
  art=anatomy('M331 36C185 15 174 127 202 203Q216 238 239 294C255 373 336 371 359 302C437 187 452 66 331 36Z',url('face'))+
  line('M229 121Q245 42 341 69C408 91 399 186 352 227Q314 259 328 275Q322 311 293 278Q277 264 265 283','#b1d0d5',12)+
  shade('M263 124Q336 99 359 154Q379 198 321 227Q283 243 279 209Q262 172 235 194L217 157Z',.64)+
  fold('M246 80Q269 100 243 138Q285 114 313 139L335 163Q359 117 343 95M263 157Q346 149 319 204L284 214M218 191Q275 160 273 228L267 258Q222 249 218 191M270 295Q297 325 325 294',.9)+
  label('耳尖',105,61,301,34)+label('肝',480,125,329,158,mint)+label('目一',98,232,248,255)+label('目二',489,246,320,261)+label('眼',474,330,297,315,mint)+words('耳穴联记',95,348,28,ice)
  break
 case '415':case '420':case '416':
  art=face()+halo(369,172)+mark(369,172)
  if(key==='415')art+=route('M400 227Q423 195 400 155L378 168',377,169,150,mint,4)+route('M368 171Q405 136 374 98',374,98,-129)+label('三焦经',495,268,401,216,mint)+label('胆经',503,62,384,112)+words('目外眦',300,343,37,gold)
  if(key==='420')art+=route('M369 172Q390 140 382 100Q408 124 408 154',408,154,88)+label('起点',492,217,369,172)+g(eye(0,0,.79),107,126)+mark(43,126)+words('外眼角',108,209,29,gold)+words('足少阳胆经',300,345,34,gold)
  if(key==='416')art+=label('耳',94,182,206,194,mint)+label('目',491,128,368,172)+words('原键「三种」待核',300,344,30,red)
  break
 case '417':
  art=profile()+route('M280 297Q204 208 225 122C253 13 406 28 403 140',403,139,84)+mark(309,49)+label('头顶',116,77,309,49)+label('正中线',484,312,404,138,mint)+words('督脉',163,285,38,gold)
  break
 case '421':
  art=profile()+path('M297 248Q341 224 393 246Q357 277 341 258L331 298L305 296Z',blood,'#ffa589',2)+
  line('M318 346V276Q316 241 346 235',ice,23,.32)+route('M305 359Q294 284 307 256L325 243',325,243,-35)+route('M340 359Q352 291 337 267L354 254',354,254,-29)+label('舌根',503,190,340,247)+label('循喉',161,290,304,298,mint)+kidney(116,128,1.25)+words('足少阴',111,217,30,mint)
  break
 case '422':
  art=trunk()+lungs(300,144,.89)+line('M217 216Q300 175 383 216',ice,6)+liver(301,242,.85)+kidney(271,306,.88)+kidney(344,306,.88)+path('M274 34Q299 10 324 34L300 61Z',blood)+route('M274 306Q279 269 271 239Q285 206 266 161Q301 110 300 48',300,48,-90)+
  label('肾',135,327,273,308)+label('肝',463,249,351,231,mint)+label('膈',132,224,233,208)+label('肺',465,123,340,144,mint)+label('舌根',139,44,297,35)
  break
 case '423':
  art=face()+liver(128,291,.92)+route('M182 287C237 227 277 228 259 174Q275 111 300 45',300,45,-77)+label('额上',476,118,279,106,mint)+label('巅顶',141,61,300,38)+words('足厥阴肝经',302,352,34,gold)
  break
 case '424':
  art=g(trunk(),54,6,.82)+heart(318,134,.94)+path('M331 194C321 229 277 196 272 241Q264 257 277 264Q288 238 306 251Q387 274 359 205Q348 189 331 194Z',amber)+label('心胸',107,116,317,147,mint)+label('胃',103,208,334,230,mint)+eye(489,81,.66,true)+words('神志',489,147,29,mint)+cross(198,338)+words('排除疟疾',335,338,34,red)
  break
 case '430':
  art=profile()+times(6,i=>line(`M${283+i*8} ${253+i*2}q23 33 -2 89`,i%2?gold:red,4,.72))+anim(halo(300,296,red))+label('颈僵',129,238,299,288,red)+line('M429 105Q507 171 437 241',grey,4,.8,dash)+cross(469,172,18)+words('经外奇穴',131,98,33,gold)
  break
 case '433':
  art=face()+route('M279 173Q227 69 290 41',290,41,-29,mint)+route('M321 173Q373 69 310 41',310,41,-151)+label('右支',100,144,264,122,mint)+label('左支',498,144,336,122)+label('百会',482,47,300,38)+words('足太阳膀胱经',300,340,34,gold)
  break
 case '436':
  art=trunk()+times(7,i=>line(`M${232+i*11} 240C${177+i*8} 200 ${231+i*9} 129 ${279+i*4} 133Q${286+i*5} 152 ${253+i*10} 170`,mint,4,.4+i*.06))+times(8,i=>{let a=i*2.39,x=347+35*Math.cos(a),y=188+72*Math.sin(a);return oval(x,y,20,13,blood,'#ffb09c',2)+oval(x,y,9,6,'#a34146')})+
  label('气多',110,129,249,162,mint)+label('血多',493,166,367,186,red)+words('手足阳明',300,327,38,gold)
  break
 case '437':
  art=anatomy('M256 49Q227 105 232 169Q207 237 192 306L155 332Q149 355 185 345L226 334Q238 333 236 300L277 194L298 153L320 194L367 290Q353 315 379 318L438 312Q449 296 414 292L392 281L368 170L340 49Z')+
  fold('M232 168Q257 182 279 175M319 177Q348 177 368 170M215 303L232 305M364 286L392 284')+
  wire('M213 321Q218 270 243 193L257 84',gold)+wire('M228 313Q235 267 266 186L284 85',mint)+eye(107,123,.83)+eye(486,123,.83,true)+words('眼开',99,194,30,gold)+words('眼合',493,194,30,mint)+words('阴跷 · 阳跷',318,365,31,gold)
  break
 case '438':case '439':
  art=trunk()+times(6,i=>line(`M${228+29*i} 112Q${243+22*i} 211 ${227+29*i} 345`,mint,2,.64))
  if(key==='438')art+=oval(300,248,74,101,'#492d46','#df9a92',3,.97)+oval(302,246,60,78,'#744152','#e1b4a2',2)+
   dot(290,209,27,'#edb68d')+path('M275 229Q244 266 282 292Q302 306 329 282Q340 253 309 254Q292 265 289 236Z','#edb183')+line('M281 238Q305 255 320 223M307 281Q314 259 336 277','#ffcca4',10)
  art+=path('M178 219Q300 287 422 219L413 254Q300 317 187 254Z',amber,'#ffe9b7',2,.95)+wire('M185 236Q300 300 415 236')+label('带脉',85,184,199,244)
  if(key==='438')art+=label('胞胎',501,110,299,210,mint)+words('环腰固护',300,352,32,gold)
  else art+=label('纵经',490,121,353,136,mint)+words('不直属脏腑',300,349,33,gold)
  break
 case '440':
  art=path('M45 287Q89 246 211 272Q375 245 550 278Q587 298 515 328Q340 389 91 332Z',jade,ice,2,.77)+times(6,i=>oval(300,295,36+i*35,8+i*7,'none',mint,2,.73-i*.083))+
  times(12,i=>wire(`M${79+i*40} 62Q${65+i*43} 131 ${218+i*15} 184T${267+i*6} 265`,i%2?gold:mint,3))+words('十二经',300,52,34,gold)+words('满溢',107,202,29,ice)+route('M149 201Q170 209 180 250',180,250,74)+words('奇经',300,305,36,gold)
  break
 case '441':
  art=trunk()+times(8,i=>wire(`M${245+i*16} 62Q${227+i*23} 208 ${325+38*Math.cos(i)} 302`,i%2?mint:gold,2.7))+
   oval(300,48,57,38,skin,ice,2)+times(5,i=>line(`M${266+i*14} 25q-23 20 0 30q16 13 1 21`,mint,3,.8))+
   times(11,i=>line(`M288 ${95+i*15}l23 -2`,bone,8))+liver(276,194,.68)+kidney(257,265,.76)+kidney(346,265,.76)+label('脑髓',121,49,287,61)+label('肝肾',477,252,348,262,mint)+words('联经脉 · 调气血',300,345,32,gold)
  break
 case '442':case '445':case '459':{
  const deep=key!=='445',sink=key==='459'
  art=layers(300,215,1)
  if(sink)art+=times(9,i=>route(`M${148+i*38} 139Q${155+i*36} 218 ${264+i*9} 258`,264+i*9,258,84-(i-4)*12,i%2?mint:gold,2.4))+halo(300,273)+mark(300,273)+words('郄穴',300,321,34,gold)+words('向深处汇聚',300,49,32,mint)
  else if(deep)art+=wire('M88 220Q212 247 293 287Q363 255 503 221',gold,9)+label('深部',455,347,380,252)+words('经脉有定向',300,46,32,ice)
  else art+=path('M87 126L258 75L507 135L339 191Z',amber,gold,3,.75)+times(5,i=>wire(`M${139+i*44} ${114+i*10}L${235+i*48} ${87+i*12}`,mint,3.8))+label('体表',459,54,373,124)+words('皮部',300,344,35,gold)
  break}
 case '443':case '444':
  art=joint(key==='444')
  if(key==='443')art+=route('M440 262Q528 182 437 103',437,103,-142,mint)+label('筋束',105,82,182,120)+label('关节',126,296,256,251,mint)+words('屈与伸',455,327,32,gold)
  else art+=times(5,i=>wire(`M${166+i*21} 59Q${212+i*18} 166 248 251T465 ${164+13*i}`,i%2?mint:gold,2.9))+label('聚',87,236,255,248)+label('结',431,64,395,192,mint)+label('散',508,279,457,209)+label('络',93,79,207,88,mint)+words('十二经筋',295,347,33,gold)
  break
 case '446':
  art=trunk()+lungs(300,158,.68)+liver(296,229,.75)+wire('M312 154Q212 82 183 144Q177 200 151 279',gold)+wire('M298 222Q384 107 411 158L446 288',mint)+label('内属',83,103,285,150)+label('外络',517,191,426,222,mint)+words('十二正经',300,334,36,gold)
  break
 case '447':{
  const tree=(x,y,a,l,n)=>{
   if(!n)return ''
   const x2=x+l*Math.cos(a),y2=y-l*Math.sin(a)
   const d=`M${x} ${y}Q${(x+x2)/2+8} ${(y+y2)/2+4} ${x2} ${y2}`
   return line(d,n<4?mint:gold,n*1.65,n<3?.69:.95)+tree(x2,y2,a-.54,l*.707,n-1)+tree(x2,y2,a+.54,l*.707,n-1)
  }
  art=tree(300,346,Math.PI/2,104,6)+wire('M300 343Q310 302 300 242',gold,7)+label('别络',103,285,303,272)+label('细络',493,94,435,160,mint)+mark(300,242)
  break}
 case '448':
  art=trunk()+times(6,i=>wire(`M${216+i*34} 365Q${206+i*37} 246 300 148`,i<3?mint:gold,4.7))+heart(300,147,1.44)+label('经别',129,100,277,173)+words('足三阴',106,317,31,mint)+words('足三阳',487,317,31,gold)
  break
 case '458':
  art=path('M28 140C164 165 166 178 269 145S426 94 570 119L574 226C479 180 439 180 290 218S120 175 28 151Z',jade,mint,1.8,.66)+times(4,i=>wire(`M27 ${143+i*2}C184 ${157+13*i} 150 ${214+14*i} 287 ${161+15*i}S478 ${101+21*i} 550 ${136+i*22}`,mint,1.9))+['井','荥','输','经','合'].map((s,i)=>{const x=77+111*i,y=[153,186,181,149,154][i];return mark(x,y,gold,8+i)+words(s,x,y-70,36,gold)}).join('')+cross(177,303)+words('络穴在五输之外',343,303,31,red)
  break
 case '460':{
  art=oval(266,200,143,143,'#0e2d3f',grey,2)+oval(266,200,112,112,'none',grey,1.5)+times(12,i=>{const a=i*Math.PI/6;return mark(266+125*Math.cos(a),200+125*Math.sin(a),gold,9)})+
   times(4,i=>mark(487,112+i*59,mint,8))+words('十二经',266,148,30,gold)+words('12 + 4',266,202,36,white)+words('十六郄',266,255,32,gold)+words('维跷',491,53,31,mint)
  break}
 case '463':
  art=face()+anim(path('M229 128Q233 54 300 55Q365 54 371 128Q303 106 229 128Z',amber,gold,2,.81)+path('M229 197Q264 197 273 204L266 239L248 245Z M371 197Q336 197 327 204L334 239L352 245Z',amber,gold,2,.86))+
  label('前额',102,89,293,89)+label('面部',499,180,343,213)+words('阳明经',300,342,36,gold)
  break
 case '464':
  art=layers(300,236,.93)+oval(303,148,74,26,'#934b48','#efa989',2)+oval(303,148,55,18,'#b37560','#dfa181',2)+times(6,i=>line(`M${264+11*i} 142l18 11`,ice,2,.64))+label('灸后瘢痕',179,70,298,149)+cross(150,338)+words('排除针刺意外',329,338,31,red)
  break
 case '465':
  art=trunk()+'<g transform="translate(600 0) scale(-1 1)">'+oval(247,167,43,82,'#153e56',mint,2,.94)+lungs(300,177,1,true)+times(10,i=>oval(229+11*Math.cos(i),121+i*11,3+i%3,4+i%3,'none',mint,1.9,.85))+'</g>'+label('左侧积气',488,95,368,158,mint)+label('肺受压',126,271,326,196,red)+words('警惕气胸',300,340,36,gold)
  break
 case '466':
  art=needle(121,113,.93,21,'bent')+line('M256 162L519 265',grey,3,.8,dash)+route('M334 69L334 143',334,143,90,red)+route('M493 336L453 306',453,306,-142,mint)+words('外力',207,63,29,red)+words('体位变化',301,334,31,mint)+label('弯针',497,122,368,211)
  break
 case '467':
  art=needle(85,163,1.08,9,'break')+lens(373,112,78)+line('M321 164L340 197M405 187L394 213',grey,1.8,1,dash)+path('M315 99H362L349 111L361 125L312 120ZM383 100L366 115L377 128H437V109Z',metal)+times(10,i=>dot(327+i*10,111+Math.cos(i*3)*6,2+i%4,'#a0492b'))+label('锈蚀',164,64,348,118,red)+words('腐蚀损坏 → 断针',300,318,33,gold)
  break
 case '468':
  art=lens(165,167,108)+path('M112 202L137 178L154 192L196 120L212 132L218 98L181 109L191 118L150 171L133 161Z',amber)+lens(433,167,108)+wire(wave(346,166,35,5,170),mint,4)+cross(228,236,23)+cross(491,236,23)+words('血压升高',165,293,29,red)+words('脉象滑数',433,293,29,red)+words('两项均排除',299,351,32,gold)
  break
 case '469':
  art=times(11,i=>line(`M81 ${120+i*15}Q178 ${68+i*22} 299 ${156+i*9}T519 ${141+i*12}`,i%2?'#b24c59':'#cf7564',10,.84))+needle(300,26,.76,90)+times(5,i=>line(`M175 ${126+i*19}Q326 ${237+i*8} 328 ${163+i*15}Q293 ${150+i*9} 268 ${166+i*13}T442 ${106+i*30}`,i%2?'#ff9576':gold,5,.9))+label('缠绕',460,67,322,186)+words('纤维绞紧 · 滞针',300,342,32,gold)
  break
 case '470':
  art=layers(300,217,.94)+line('M126 197Q211 232 253 225M304 231Q419 246 489 185','#702238',26)+line('M125 193Q211 226 253 220M304 227Q419 241 487 181',red,9)+times(18,i=>oval(278+Math.cos(i*1.47)*(24+i*2),243+Math.sin(i*1.47)*(23+i),19+i%4,12,blood,'#da6861',1,.84))+label('破口',141,93,266,221,red)+label('血肿',470,306,309,247)+words('误伤血管',305,43,32,red)
  break
 case '471':
  art=path('M323 35C212 35 212 184 327 162Q383 147 386 92Q337 146 293 99Q263 63 323 35',amber)+times(9,i=>dot(169+32*i,40+(i*i*73)%85,2+i%3,i%2?gold:ice))+
   route('M297 189Q250 236 153 264',153,264,162,mint)+route('M303 189Q350 236 447 264',447,264,18,gold)+words('失眠',300,178,33,white)+words('辨证',128,300,32,mint)+words('选穴有别',463,300,31,gold)+cross(300,294)+words('排除一概而论',300,359,30,red)
  break
 case '473':
  art=g(joint(false),80,-28,.91)+times(4,i=>line(`M${169+i*20} 104q0 128 86 166`,mint,2+i,.57,dash))+label('肢软',102,229,248,203,mint)+words('治痿独取阳明',300,346,36,gold)
  break
 case '474':
  art=oval(180,184,100,57,'#ad6a30','#eab577',3)+oval(180,167,100,57,'#f1cb75','#eab577',3)+oval(180,167,63,38,'none','#be822d',2)+times(47,i=>dot(180+85*(i%9)/9*Math.cos(i),166+46*(i%9)/9*Math.sin(i),2.6,'#ad6a30'))+
   anim(times(3,i=>line(`M${151+i*29} 91q-12 -20 0 -29t0 -27`,gold,4,.83)),'flutter')+
   oval(424,168,85,54,blood,red,2)+times(4,i=>oval(424,168,24+i*11,14+i*7,'none',red,2.1,.85))+cross(491,210)+words('姜性温',179,280,31,gold)+words('阳证疮疡',428,280,31,red)+words('本题排除热证',300,346,32,ice)
  break
 case '475':
  art=needle(79,262,1.1,-19)+label('针柄',120,107,169,231,mint)+label('针身',390,282,353,168)+label('针尖',478,50,491,121,mint)+words('毫针 · 细长如发',300,348,33,gold)
  break
 case '476':
  art=layers(300,215,.9)+oval(296,131,64,35,url('violet'),'#d7a3d8',2)+label('青紫',126,81,298,132,red)+cross(388,96,23)+words('颜色变化',303,245,32,red)+words('得气记酸麻胀重',300,341,31,gold)
  break
 case '477':
  art=face()+line('M229 151Q252 135 281 155',gold,8,.97)+label('眉端',96,97,278,154)+words('攒竹',495,167,33,gold)+words('提捏',300,341,36,mint)
  break
 case '478':
  art=trunk()+oval(300,248,76,63,'#7fc4c7',mint,2,.22)+times(4,i=>line(`M238 ${216+i*18}Q300 ${239+i*15} 362 ${216+i*18}`,mint,2.3,.5))+route('M278 248L158 248',158,248,180)+route('M322 248L442 248',442,248,0)+label('腹部',485,111,312,258,mint)+words('舒张',300,337,36,gold)
  break
 case '479':case '480':{
  const long=key==='479'
  art=needle(long?85:177,201,long?1.12:.64,0)+line(long?'M86 248V267H521V248':'M178 248V267H428V248',grey,2)+
   (long?path('M177 157L165 118L429 118L417 157','none',gold,7)+path('M177 62L165 101H429L417 62','none',gold,7):g(hand(),193,24,.38)+mark(300,42))+
   words(long?'长针':'短针',300,262,32,mint)+words(long?'夹持进针法':'指切进针法',300,335,33,gold)
  break}
 case '481':
  art=needle(39,112,.64,0)+needle(343,112,.39,0)+g(face(),44,191,.44)+g(trunk(),313,177,.48)+words('长针 · 夹持',156,60,28,gold)+words('短针 · 指切',452,60,28,mint)+words('眉端 · 提捏',159,353,28,gold)+words('腹部 · 舒张',450,353,28,mint)+mark(166,259)+mark(457,302,mint)
  break
 case '练27':
  art=times(4,i=>oval(148,185,54+i*13,54+i*13,'none',mint,2,.8-i*.11))+g(hand(),258,36,.65)+mark(148,185,mint)+['酸','麻','胀','重'].map((s,i)=>words(s,148+62*Math.cos(i*Math.PI/2),185+62*Math.sin(i*Math.PI/2),30,mint)).join('')+
   route('M417 47L417 115',417,115,90)+words('指下沉紧',450,284,30,gold)+words('得气',300,345,37,gold)
  break
 case '练29':
  art=times(3,i=>{
   const a=[-90,-52,-17][i],x=108+180*i,y=225
   return line(`M${x-65} ${y}h139`,ice,9,.7)+g(line('M0 0H107',gold,6)+line('M0 0H107',white,1.7),x,y,1,a)+mark(x,y)+words(['直刺','斜刺','平刺'][i],x+6,288,32,gold)
  })+words('针身与皮肤的夹角',300,59,31,ice)
  break
 case '练33':
  art=lens(142,178,96)+lens(455,178,96)+g(path('M-34 34Q-64 -33 15 -65Q59 -54 30 17Q21 55 -20 56Z',blood,'#f3a899',2)+line('M12 -29Q-22 0 -12 35M-9 5L-29 1',ice,3),142,178)+heart(454,180,1.38)+route('M246 180H348',350,180,0)+words('足太阴脾经',141,315,30,mint)+words('手少阴心经',453,315,30,gold)+words('紧接其后',300,68,31,ice)
  break
 case '练34':
  art=times(3,i=>{
   const x=113+187*i,c=[mint,gold,red][i]
   return oval(x,181,77,77,'#0e2e42',c,2.1)+times(4,j=>line(wave(x-61,168+j*15,6,2,122,j*.6),c,3,.9-j*.12))+anim(dot(x,136,18,c))+words(['任脉','督脉','冲脉'][i],x,63,32,c)+words(['阴脉之海','阳脉之海','血海'][i],x,310,30,c)
  })
  break
 case '练35':
  art=hand()+line('M289 87V128M281 87H298M281 128H298',gold,4)+line('M229 156H387M228 145V167M389 145V167',mint,4)+line('M178 233L206 208M170 226L186 240M199 200L213 215',gold,4)+label('中指',124,53,290,107)+label('横指',494,119,387,156,mint)+label('拇指',103,278,184,228)+words('手指同身寸',300,352,32,gold)
  break
 case '练36':
  art=anatomy('M234 22L222 83Q220 104 231 127C207 208 252 241 250 314Q231 353 247 354H400Q418 340 377 332L306 297Q294 215 313 139L321 86L303 21')+
  anatomy('M243 101Q230 133 254 145L265 274Q250 303 272 307Q289 309 291 288L281 147Q307 120 284 105Z',bone)+line('M295 122L300 285',bone,10)+oval(302,290,9,14,bone)+oval(272,72,35,25,bone)+
  line('M318 99H393V294H301',gold,2.7)+times(17,i=>line(`M393 ${99+i*195/16}h${i%4?12:24}`,gold,2.5))+
  label('膝中',110,95,291,99,mint)+label('外踝尖',111,288,301,294,mint)+words('16 寸',496,190,36,gold)
  break
 case '练37':
  art=trunk()+wire('M249 81Q279 177 250 309',gold)+times(5,i=>mark([255,263,266,261,255][i],109+i*44,gold,6))+mark(354,151,mint,9)+anim(halo(354,261,red))+mark(354,261,red)+label('十四经穴',101,123,263,153)+label('经外奇穴',487,86,354,151,mint)+label('阿是穴',492,296,354,261,red)
  break
 default:return null
 }
 function hand(){
  return anatomy('M249 387L243 327Q208 297 184 243L149 193Q146 171 169 178L220 222L223 87Q223 50 253 66L267 160L273 41Q286 12 306 40L309 155L321 66Q342 43 354 70L347 160L367 105Q387 94 395 119L386 213Q390 286 359 325L359 387')+
   fold('M238 240Q262 177 354 202M229 229Q286 262 267 315M252 320Q305 331 352 319M240 140L257 138M283 93L302 95M327 113L345 115M367 149L383 154M273 232Q317 246 357 218M173 211Q194 206 192 196')
 }
 function needle(x,y,z,a,kind='normal'){
  const shaft=kind==='bent'?'M139 0L260 0Q303 -4 330 38L390 86':kind==='break'?'M139 0H219M252 15L388 39':'M139 0H386'
  return g(line(shaft,'#a4cedc',5)+line(shaft,white,1.25)+line('M7 0H142','#96bcd4',21)+times(25,i=>line(`M${8+5*i} -9l4 18`,'#27536f',2.4,.78))+oval(4,0,9,7,'none',ice,3)+line('M5 -4H135',white,3,.71)+
   (kind==='break'?times(5,i=>dot(211+i*3.3,1+Math.cos(i)*2,2+i%3,'#9b5335')):''),x,y,z,a)
 }
 function joint(many){
  return anatomy('M161 57Q188 77 176 140Q164 212 211 276Q261 325 347 267Q406 241 496 193L468 133Q394 146 335 184L294 210Q291 115 256 38Z')+
   path('M198 58Q222 119 222 208Q200 253 240 266Q273 265 270 229L261 205Q254 111 230 51Z',bone,ice,2)+
   path('M284 226Q265 234 280 259Q294 271 306 244L478 178L467 156L303 220Z',bone,ice,2)+
   line('M301 259L469 184',bone,9)+oval(246,239,21,18,'#5b798b',white,2)+path('M196 65Q130 153 219 234Q196 157 196 65Z',blood,'#d88572',2)+
   path('M290 229Q350 126 470 157Q367 162 290 229Z',blood,red,2)+
   (many?'':wire('M180 87Q168 272 258 274Q297 273 405 212',gold,7))
 }
 function layers(x,y,z){
  return g(path('M-211 -82L39 -18L208 -79L209 40L39 108L-211 38Z',skin,grey,2)+
   times(5,i=>line(`M-208 ${-51+i*21}l248 61l167 -58`,i===2?red:grey,2,.7))+
   path('M-211 -89L-41 -140L209 -80L39 -19Z','#b18674','#e9c2a3',2)+
   path('M-211 -89L39 -19L209 -80V-59L39 2L-211 -68Z','#885b55','#eab194',2)+
   times(8,i=>line(`M${-185+i*29} ${-87+i*7.7}l133 -39`,'#edc9a7',2,.51))+
   times(12,i=>oval(-198+i*19.7,-51+i*5.45,8,7,'#dfad70',gold,1,.76))+times(8,i=>oval(53+i*19,-1-i*7.1,8,7,'#d2a266',gold,1,.76))+
   times(6,i=>line(`M${-195+i*39} ${-116+i*10}q23 10 26 39`,ink,2.8,.72)),x,y,z)
 }
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" role="img" aria-label="${record.title}" stroke-linecap="round" stroke-linejoin="round"><title>${record.title}</title>${defs}${plate}${art}</svg>`
 return {...record,svg}
}
})()
