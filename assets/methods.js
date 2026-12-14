/* Chapter 7 • teaching illustrations. All coordinates in a 600 × 400 stage.
   The text is tied to each candidate item; signs illustrated here are mnemonics. */
;(() => {
'use strict'
const cues = {
249:['热结如石','肠腑燥结像石堵路，记住向下通'],
250:['虫积在肠','脐周游痛再见虫卵，联系下法'],
251:['食停上脘','刚吃两小时又欲吐，题眼在上脘'],
252:['虚弱失运','问和法的例外，腹胀便溏重在虚'],
253:['风寒在表','题目连用两层否定，找汗法所宜'],
254:['冰团渐融','痰湿凝成了块，像冰团一样渐消'],
255:['积食成堆','腹痛腹泻还要追问，有无饮食积滞'],
256:['三日积食','烧烤三天仍胀满，酸臭厚腻指食积'],
257:['血热势急','经色鲜红量又多，滑脉有力看血热'],
258:['黄稠如蜜','黄痰又稠如黏蜜，肺中有热记清法'],
259:['清稀如水','清稀白痰伴寒象，记住温肺化痰'],
260:['中焦失温','冷痛在上腹，淡舌弱脉指中焦虚寒'],
261:['四肢失温','肢冷便溏脉沉细，联想阳虚失温'],
262:['气化生血','气像泉眼，补足源头才有新血'],
264:['阳郁如笼','阳气被困仍有热，这道排除补法'],
265:['色淡量少','经色淡且量少，舌淡脉弱看气血虚'],
267:['腰膝失养','腰膝乏力兼耳鸣，联系肾精不足'],
268:['井要早凿','等口渴才挖井，提醒养生要在平时'],
269:['护住下游','胃阴已伤先护肾，防病再往深处传'],
270:['先固脾土','肝病将传先固脾，保护尚未受邪处'],
271:['日有常度','饮食有节起居有常，防在生病前'],
272:['东南水乡','盯住东南地势低，辨的是地域差别'],
273:['老树护根','年高像老树，护住根气再慎谈攻伐'],
274:['轻如羽毛','小儿脏腑娇嫩，峻攻峻补都要避开'],
275:['量体裁衣','抓住年龄和体质，像裁衣先量身'],
276:['初夏汗多','初夏门开汗易出，辛温发散莫过度'],
277:['初冬藏阳','初冬寒气收拢，寒凉再加要谨慎'],
278:['暑雨夹湿','暑季雨水跟着来，时令决定兼顾湿'],
279:['独扶幼苗','只有正虚，像幼苗独缺一根支柱'],
280:['源弱流堵','气虚又有瘀，单顾清障会漏掉源头'],
281:['灯弱烟浓','久喘见虚，痰多见实，两头都要顾'],
282:['急堵决口','题干突出大出血，先看标急于本'],
283:['护根挡风','素体气虚是根，新感风寒在树梢'],
284:['冰壳裹火','四肢冷是表象，里热才是真相'],
285:['石堵旁流','石头堵住水却漏，通腑针对里头的结'],
286:['瘀阻血溢','题眼在瘀阻崩漏，化瘀让血归经'],
287:['真积非虚','食积胀满属实堵，排除以补开塞'],
288:['推力不足','脾虚传送没力气，补足动力才能通'],
289:['红妆掩寒','脸红如妆看四肢，清稀微脉露真寒'],
290:['暗血成块','咯血暗而成块，题中用活血来止血'],
291:['旁流辨热','水样下泄别漏看，厚黄干苔加沉实脉'],
292:['火势过盛','火头蹿得太高，阳盛实热才削峰'],
293:['炉火微弱','虚寒是炉火不足，益火要补肾阳'],
294:['水浅日烈','阴液如水，水足才能制约虚阳'],
295:['月下盗汗','夜汗五心热兼少苔，补回不足的阴']
}
let serial=0
window.methodArt = function(q){
 const n=Number(q.id.slice(1)), c=cues[n]
 if(!c) return null
 const [title,hook]=c, uid='mth'+(++serial)+'-'
 const gold='#ffdc85', pale='#ffe9bb', cool='#a0e9fa', jade='#7ee1bf', red='#ff9580', white='#f4fafb', ink='#0b2130'
 const run=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
 const G=(x,y,k,content,a=0)=>'<g transform="translate('+x+' '+y+') rotate('+a+') scale('+k+')">'+content+'</g>'
 const path=(d,f='none',s='none',w=1,o=1)=>'<path d="'+d+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+o+'"/>'
 const L=(d,s=gold,w=3,o=1)=>path(d,'none',s,w,o)
 const E=(x,y,rx,ry,f,s='none',w=1,o=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'" stroke="'+s+'" stroke-width="'+w+'" opacity="'+o+'"/>'
 const dot=(x,y,r,f,s,w,o)=>E(x,y,r,r,f,s,w,o)
 const P=(d,f,s,w,o)=>path(d+'Z',f,s,w,o)
 const R=id=>'url(#'+uid+id+')'
 const grad=(name,a,b,d,rad=false)=>'<'+(rad?'radialGradient':'linearGradient')+' id="'+uid+name+'" '+(rad?'cx=".43" cy=".35"':'x1=".2" y1="0" x2=".78" y2="1"')+'><stop stop-color="'+a+'"/><stop offset=".54" stop-color="'+b+'"/><stop offset="1" stop-color="'+d+'"/></'+(rad?'radialGradient':'linearGradient')+'>'
 const tr=(s,type,v,d=3.4)=>'<g>'+s+'<animateTransform attributeName="transform" type="'+type+'" values="'+v+'" dur="'+d+'s" repeatCount="indefinite"/></g>'
 const pulse=(s,d=2.6)=>'<g>'+s+'<animate attributeName="opacity" values=".4;1;.4" dur="'+d+'s" repeatCount="indefinite"/></g>'
 const bob=(s,k=6,t=3.6)=>tr(s,'translate','0 0;0 -'+k+';0 0',t)
 const orbit=(s,t=18)=>tr(s,'rotate','0;360',t)
 const txt=(x,y,t,f=gold,s=31)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle" style="font-size:'+s+'px;font-weight:650;font-family:STKaiti,KaiTi,Microsoft YaHei,serif;letter-spacing:1px;fill:'+f+';stroke:#0a1e2d;stroke-width:6px;paint-order:stroke">'+t+'</text>'
 const flow=(d,f=gold,w=5)=>L(d,f,w+3,.17)+'<path d="'+d+'" fill="none" stroke="'+f+'" stroke-width="'+w+'" stroke-dasharray="17 15"><animate attributeName="stroke-dashoffset" from="0" to="-64" dur="1.8s" repeatCount="indefinite"/></path>'
 const arrow=(d,x,y,a=0,f=gold,w=5)=>flow(d,f,w)+G(x,y,1,P('M2 0L-24 -13L-19 0L-24 13',f),a)
 const ray=(s,k)=>run(k,i=>G(0,0,1,s,i*360/k))
 const glow=(x,y,r)=>dot(x,y,r,R('halo'))
 const halo=grad('pearl','#fffde8','#d6e7dc','#668797')+grad('cer','#c5ffff','#40b6be','#164f70')+
 grad('petal','#ffd4b1','#da6258','#7d243a')+grad('rust','#c98552','#935630','#482636')+
 grad('rose','#ffa481','#df4147','#720d31',true)+grad('warm','#fffad9','#ffd476','#af5c24')+
 grad('mint','#ceffb4','#4bc08d','#0d5f61')+grad('slate','#52738a','#26475d','#0b2333')+
 grad('ember','#ffdf75','#ff823e','#bb2850')+grad('ocean','#71dfea','#16778f','#10445a')+
 '<radialGradient id="'+uid+'halo"><stop stop-color="#ffe39b" stop-opacity=".48"/><stop offset="1" stop-color="#ffe39b" stop-opacity="0"/></radialGradient>'+
 '<radialGradient id="'+uid+'bg"><stop stop-color="#1b4858"/><stop offset=".67" stop-color="#102c3c"/><stop offset="1" stop-color="#081b2a" stop-opacity=".1"/></radialGradient>'
 const bg=E(300,192,305,202,R('bg'))+E(300,179,164,154,'none','#a0e7e3',1,.11)+E(300,179,157,147,'none','#a0e7e3',1,.08)+
 run(38,i=>dot(60+i*241%479,31+i*131%282,1+i%3*.38,i%2?gold:cool,'none',0,.12+i%4*.066))+
 pulse(run(7,i=>G(84+i*277%448,48+i*121%247,.52+i%2*.23,P('M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9',pale))),4.2)+
 E(300,317,187,13,'none',cool,1,.11)+E(300,317,132,7,ink,'none',1,.38)
 const drop=(x,y,k=1,f=R('cer'),a=0)=>G(x,y,k,P('M0-57 C-7-28-36-5-36 19A36 36 0 0 0 36 19 C36-6 10-26 0-57',f,pale,1.3)+L('M-22 8Q-29 25-15 33',white,5,.65)+E(-13,-3,3,5,white),a)
 const flame=(x,y,k=1)=>G(x,y,k,glow(0,-35,115)+tr(
 P('M-47 20 C-98-28-38-68-47-85 Q-27-77-27-54 C-5-82 21-105 5-145 C65-111 35-77 46-60 L64-84 C95-5 60 41 2 38Q-33 38-47 20',R('ember'),'#ff9b49',2)+
 P('M-3 32C-68 5 0-41-10-73Q18-63 25-23Q42-30 38-48Q63 22-3 32',R('warm'))+P('M4 28Q-20 19 5-20Q32 17 4 28',white),'scale','1 .94;.97 1;1 .94',1.65))
 const snow=(x,y,k=1)=>G(x,y,k,orbit(ray(L('M0 0V-40 M-10-32L0-21L10-32 M-13-20L0-10L13-20',cool,3.8)+dot(0,-42,3,white),6),33))
 const sun=(x,y,r)=>G(x,y,r/55,glow(0,0,145)+orbit(ray(L('M0-67L0-81M8-61L9-71',gold,2.4),20),43)+dot(0,0,55,R('warm'),pale,2)+dot(0,0,46,'none',pale,1,.45))
 const moon=(x,y,k)=>G(x,y,k,glow(0,0,93)+P('M25-49A55 55 0 1 0 47 28Q-23 32 25-49',R('pearl'),white,1.4))
 const wind=(x,y,k)=>G(x,y,k,bob(L('M-92-31H18Q45-33 40-51Q37-65 19-57M-115-8H64Q108-10 87-35Q74-48 61-28M-71 17H20Q55 17 43 40Q29 54 16 41',cool,4.2)+L('M-82-20H-31M-53 34H-11M69 13H92',white,1.6),5))
 const wave=(x,y,k=1)=>G(x,y,k,run(4,i=>L('M-165 '+i*12+'q31 -19 61 0t61 0t61 0t61 0t61 0t61 0',i%2?cool:jade,3,.78-i*.13)))
 const bowl=(x,y,k=1,rice=false)=>G(x,y,k,E(0,1,111,21,R('slate'),pale,3)+(rice?P('M-100 0Q-74-53-4-48Q63-52 101 0Q15 30-100 0',R('pearl'))+run(56,i=>G(-83+i*67%166,-Math.sin(Math.PI*(i*67%166)/166)*(4+(i*153%35)),1,E(0,0,6,2.8,pale,'#b6b18a',.6),i*31)):'')+
 P('M-110 0 Q-98 59-33 75L-30 84H30L33 75Q98 59 110 0Q0 41-110 0',R('cer'),pale,2)+L('M-102 16Q0 53 102 16 M-51 67Q0 79 51 67',gold,2.5)+run(9,i=>G(-72+18*i,40+11*Math.sin(i*Math.PI/8),1,L('M-7 0Q0 15 7 0',pale,2))))
 const twig=(x,y,k,rot)=>G(x,y,k,L('M0 0Q-10-62 19-148',jade,5)+run(7,i=>G(i*1.72-3,-17-i*17,1-i*.045,P('M0 0Q-3-47 55-51Q43 1 0 0',R('mint'),jade,1)+L('M0 0Q18-23 43-41 M21-22L37-24 M12-14L16-32',pale,1.3),i%2?-94:0)),rot)
 const boulder=(x,y,k=1)=>G(x,y,k,P('M-49 14L-43-23L-13-41L20-38L49-14L46 21L18 38L-31 31',R('rust'),'#e09a61',2)+P('M-42-21L-13-40L20-37L30-22L-7-14','#f7be76','none',1,.35)+L('M-16-37L-9-17L-23-8L-11 0 M-9-17L17-4L25 16 M17-4L39-9','#562233',2.4))
 const food=(x,y,k=1)=>G(x,y,k,run(9,i=>G(-43+i*37%91,i*29%59-27,.77,P('M-24-9L-17-20L18-15L22 12L2 19L-23 13',i%2?R('rust'):R('warm'),'#552925',1.8)+L('M-14-14L14-9M-14-5L8-1',pale,2),i*69)))
 const stomach=(x,y,k=1,f=R('petal'))=>G(x,y,k,P('M-25-123Q-27-73-7-71 C40-140 129-73 115 4 C111 73 59 109-21 94 Q-78 85-91 118L-124 99 Q-111 34-48 39 C-22 38-7 14-26-12 Q-63-49-58-123',f,'#ffb798',3)+
 L('M2-67Q68-106 90-35M-104 93Q-80 62-44 66M-45-115Q-44-44-21-35',pale,5,.46)+run(5,i=>L('M'+(-9+i*18)+' 70q32-32 19-86','#79233e',3,.37)))
 const lungs=(x,y,k=1,cold=false)=>G(x,y,k,[-1,1].map(s=>'<g transform="scale('+s+' 1)">'+P('M14-30Q26-126 76-77 C127-28 145 94 105 112 Q86 119 35 89Q7 80 13 34',cold?R('cer'):R('petal'),cold?cool:'#ffb2a5',3)+L('M0-21Q21-2 55 10L78 62M33 4L54-24L77-41 M52 11L48 52M58 14L96 23M68 40L93 50',pale,6,.83)+L('M21 27Q58 39 115 3 M58 97Q99 119 109 84',white,2,.61)+'</g>').join('')+L('M0-118V-26',pale,24)+run(8,i=>L('M-12 '+(-112+i*11)+'h24','#9a7c72',3)))
 const kidneys=(x,y,k=1)=>G(x,y,k,[-1,1].map(s=>'<g transform="scale('+s+' 1)">'+P('M38 5C2-9 5-67 54-75 C112-84 122-5 110 31 C88 102 20 84 19 42 Q21 15 38 5',R('rose'),'#ffad9e',3)+L('M10 98Q20 21 41 4L71 18M41 4L64-18',gold,6)+L('M24-36Q46-92 87-47',pale,5,.51)+'</g>').join(''))
 const liver=(x,y,k=1)=>G(x,y,k,P('M-131 62Q-151-82-61-84C15-86 117-43 132-27Q135 5 21 32Q-35 42-96 81Q-128 100-131 62',R('petal'),'#ffb996',3)+L('M13-71Q-14-32-3 33M-112-36Q-89-86-27-68',pale,4,.63)+E(-5,31,16,24,R('mint')))
 const protect=(x,y,k)=>G(x,y,k,pulse(P('M0-140Q51-99 139-95 Q150 71 0 135Q-150 71-139-95Q-51-99 0-140','#4be1ab',jade,8,.35))+L('M-137-95Q-51-99 0-140Q51-99 137-95M-139-89Q-142 72 0 135 Q143 72 139-89',jade,5))
 const intestine=(x,y,k=1,cold=false)=>G(x,y,k,(()=>{
 const d='M-88 65Q-99-11-89-60 Q-87-92-59-86Q0-73 62-86Q92-90 90-61L92 52Q92 82 66 82H22Q0 81 0 111'
 return L(d,'#f9b594',55)+L(d,cold?'#609fbb':'#c75752',49)+L(d,cold?'#86cede':'#ff9672',37,.67)+L(d,'#ffe9c4',7,.49)+
 L('M-61 47H23Q49 47 47 26Q47 11 26 11H-29Q-48 11-48-8Q-48-26-29-26H52',cold?cool:'#efad8a',19)+
 [-1,1].map(s=>run(6,i=>L('M'+(s*73)+' '+(55-i*22)+'q'+s*14+' 12 '+s*37+' -1','#7e3746',3,.6))).join('')+run(5,i=>L('M'+(-51+i*25)+'-99q-9 12-1 37','#7e3746',3,.6))
 })())
 const person=(x,y,k,type='child')=>{
 const old=type==='old', cold=type==='cold', flush=type==='flush'
 const skin=cold?R('pearl'):R('warm'), hair=old?R('pearl'):'#122331'
 return G(x,y,k,
 P('M-97 129Q-100 33-38 27L0 8L38 27Q100 33 97 129Q0 161-97 129',cold?R('ocean'):R('mint'),pale,2)+P('M-30 20L30 20L25 53L0 78L-26 47',skin)+
 L('M-35 22L5 81M38 26L-38 137',pale,12)+L('M38 26L-38 137','#e1b467',2)+L('M-62 64L-49 133M60 64L47 133',cool,2,.75)+
 E(0,-29,76,82,hair,pale,2)+dot(1,-101,26,hair,pale,2)+L('M-28-102Q-2-88 30-102',gold,7)+
 [-1,1].map(s=>E(65*s,-14,14,23,skin)).join('')+
 P('M-64-47Q-54-49-34-72Q18-38 47-56L63-34Q68 35 0 46Q-67 38-64-47',skin,'#dfa478',2)+
 (old?P('M-46 6Q-28 25-8 12L0 19L8 12Q26 25 46 7Q48 52 0 87Q-42 61-46 6',hair,white,2)+L('M-24 34Q-22 49 1 77M21 43L3 68',white,3):'')+
 [-1,1].map(s=>G(s*27,-20,1,L(old?'M-14-12Q0-22 15-12':'M-14-13Q0-20 13-13',old?white:ink,old?6:3)+
 (old||cold||flush?L('M-12 0Q-1 7 11 0',ink,3):dot(0,0,6,ink)+dot(2,-2,2,white))+
 E(s*11,19,flush?19:13,flush?14:7,flush?R('rose'):'#d77368','none',1,flush?.9:.41))).join('')+
 L(cold||flush?'M-8 19Q0 12 8 19':'M-8 15Q0 22 8 15','#9e483d',3))
 }
 const lamp=(x,y,k=1)=>G(x,y,k,
 P('M-98-28Q-79 51-18 50L-15 80L-63 95H63L15 80L18 50Q79 51 98-28',R('rust'),gold,4)+
 E(0,-29,99,19,R('slate'),gold,4)+E(0,-26,83,10,'#824d25',gold,2)+L('M0-22V-48',ink,7)+
 L('M-75 7Q0 46 75 7M-33 42H33',gold,4)+flame(0,-53,.48))
 const canal=(x,y,k=1)=>G(x,y,k,L('M-179 0Q-95-45 0 0T179 0','#e09884',79)+L('M-179 0Q-95-45 0 0T179 0','#832932',65)+flow('M-179 0Q-95-45 0 0T179 0',red,9)+run(6,i=>G(i*60-149,18*Math.sin(i*.89-2),1,E(0,0,16,10,R('rose'),'#ed9a76',2)+E(0,0,8,4,'#9b2938'),i*23)))
 const clot=(x,y,k=1)=>G(x,y,k,run(14,i=>dot(Math.sin(i*53)*29,Math.cos(i*13)*22,14+i%4*3,i%2?'#631937':'#91283a','#b14b49',1.7)))
 const hand=(x,y,k=1,a=0)=>G(x,y,k,
 P('M-24 72L-23 42Q-61 7-64-19Q-54-39-33-10L-35-56Q-28-72-19-58L-12-19L-12-76Q-3-88 4-74L8-19L12-67Q24-82 29-63L25-13L37-52Q49-64 53-47L48 7Q41 35 26 45L21 72',R('warm'),pale,2)+
 L('M-25 1Q-9 5-6 28M-14-1Q11-11 34 3','#c16b46',3),a)
 const dial=(x,y,k=1)=>G(x,y,k,dot(0,0,84,R('slate'),gold,3)+dot(0,0,77,'none',pale,1)+ray(L('M0-60V-71',pale,4),12)+L('M0 0L-34-22',white,7)+orbit(L('M0 9V-52',gold,4),13)+dot(0,0,7,pale))
 const rain=(x,y,k=1)=>G(x,y,k,P('M-93 5Q-122-28-81-39Q-70-81-32-66Q2-104 44-60Q89-68 86-24Q119-17 93 5',R('slate'),cool,2)+
 run(10,i=>tr(L('M'+(-80+i*18)+' '+(i%3*13+16)+' l-12 31',cool,3,.8),'translate','0 0;-8 30;0 0',1.32+(i%3)*.51)))
 const hill=(x,y,k=1)=>G(x,y,k,P('M-186 82Q-98 5-87-47L-56-26L-16-98L7-38L31-51L99 30L123-12L194 82',R('slate'),'#4fa5a4',2)+P('M-158 82Q-76 25-41-34L-4 17L11-8L66 48L95 20L155 82',R('ocean'))+L('M-16-98L-7-60L-32 31 M-87-47L-88-8L-112 13M123-11L112 16',cool,2.4,.42))
 const pagoda=(x,y,k=1)=>G(x,y,k,P('M-56 59V-11H56V59',R('rust'),pale,2)+run(5,i=>L('M'+(-54+i*27)+'-11V57',gold,4))+
 P('M-89-17Q-44-11-18-53H18Q44-11 89-17L76-3Q0 21-76-3',R('slate'),pale,2)+L('M-19-55Q0-51 19-55M0-53V-73M-70 59H70',gold,5)+dot(0,-76,4,pale))
 const tree=(x,y,k=1,bare=false)=>G(x,y,k,
 L('M-14 102Q16 35-6 11T7-77','#ab6a35',29)+L('M-16 105Q11 36-9 10T6-77',gold,3)+
 L('M0 19Q-51-19-54-64Q-87-59-102-88 M-1-8Q49-36 68-87M34-31L92-42L111-78','#af793f',10)+
 run(7,i=>L('M-8 71Q'+(i-3)*20+' 108 '+(i-3)*42+' '+(115+i%3*12),'#bc8752',8-i*.4))+
 (bare?'':run(8,i=>twig(-110+i*30,-55-i%3*18,.46,(i-4)*9))))
 const warn=(x,y,k=1)=>G(x,y,k,dot(0,0,28,'#5e2432',red,3)+L('M-11-11L11 11M-11 11L11-11',pale,6))
 const route=(x,y,k)=>G(x,y,k,L('M-57-123V130M58-123V130','#ba7745',11)+P('M-51-119H51V126H-51',R('ocean'),'none',1,.42)+boulder(0,0,.94)+run(2,i=>arrow('M0-119Q'+(i?73:-73)+'-63 '+(i?47:-47)+' 24L'+(i?36:-36)+' 117',i?36:-36,117,i?97:83,cool,5)))
 const a=(x,y,s,f=gold)=>txt(x,y,s,f,29)
 const bottom=(s,f=gold)=>txt(300,371,s,f,34)
 let art=''
 switch(n){
 case 249:
 art=intestine(259,182,.98)+flame(344,143,.67)+boulder(346,207,.63)+boulder(315,258,.52)+arrow('M430 116Q483 201 423 280',423,280,127)+a(109,89,'燥结',red)+bottom('热结在里 · 向下通');break
 case 250:
 art=intestine(317,175,.99)+dot(168,167,84,R('slate'),gold,6)+L('M111 229L60 291',gold,18)+
 run(5,i=>G(124+i*23,140+(i%2)*52,1,E(0,0,17,26,R('warm'),pale,2)+L('M-8 5Q16-18 7 9T-7 11','#8a452f',3),i*31))+
 arrow('M467 119V282',467,282,90)+a(153,64,'虫卵')+bottom('虫积肠道 · 下法');break
 case 251:
 art=stomach(280,193,1.1)+food(319,209,1.16)+arrow('M315 186Q236 158 235 47',235,47,-92)+dial(466,107,.66)+a(464,211,'两小时')+bottom('上脘胀痛 · 欲吐');break
 case 252:
 art=stomach(242,182,.85,R('slate'))+L('M130 198H180L192 187L203 212L214 197H333',cool,4)+
 bob(drop(385,209,.46)+drop(434,241,.27))+warn(455,98,.85)+a(457,166,'不宜和',red)+bottom('脾胃虚弱 · 便溏',cool);break
 case 253:
 art=wind(177,102,.83)+snow(110,225,.91)+
 P('M186 211Q201 130 279 119L317 133L331 100L393 67Q457 100 495 230L464 280H201',R('warm'),pale,3)+
 L('M186 211Q237 236 300 196T495 230M198 248Q255 270 311 225T483 255','#c1714d',5)+
 bob(drop(250,91,.44)+drop(355,51,.34)+drop(448,111,.42))+arrow('M302 177L289 83',289,83,-98,cool)+bottom('风寒在表 · 汗法可用');break
 case 254:
 art=glow(208,162,165)+run(23,i=>dot(194+46*Math.cos(i*2.4),154+56*Math.sin(i*1.41),26+i%5,R('cer'),cool,1))+
 arrow('M284 162H369',369,162)+bob(run(14,i=>dot(438+59*Math.cos(3.2*i),174+78*Math.sin(2.4*i),4+i%5*2,R('cer'))))+
 wave(294,265,1.02)+a(196,59,'痰湿凝块',cool)+a(440,60,'渐消',jade)+bottom('化痰湿 · 散积聚');break
 case 255:
 art=bowl(150,162,.66,true)+arrow('M204 111Q239 64 302 86',302,86,20)+stomach(377,177,.99)+food(395,187,1.15)+
 run(11,i=>dot(365-i*8,218+Math.sin(i*.85)*9,8-i*.51,R('warm')))+a(152,266,'食滞')+bottom('积久而痛 · 消食导滞');break
 case 256:
 art=person(265,179,.91)+G(112,201,.95,L('M0-71V92',gold,7)+run(4,i=>G(0,-64+i*30,1,P('M-25-9L-17-15L20-10L28 9L-21 12',R('rust'),gold,1.8)+L('M-6-9L0 6M4-9L10 6',pale,2),i%2?7:-9)),18)+
 G(459,123,1,P('M-60-45H60V62H-60',R('slate'),gold,3)+L('M-54-17H54M-33-59V-35M33-59V-35',pale,7)+txt(0,39,'三天',gold,31))+pulse(E(265,271,42,23,'#ffb151',gold,3,.64))+a(451,248,'胀满拒按',red)+bottom('烧烤后积食 · 消法');break
 case 257:
 art=canal(303,166,1.12)+flame(315,114,.62)+run(5,i=>bob(drop(145+i*76,224+i%3*23,.41+i*.056,R('rose')),6+i))+
 a(131,89,'量多',red)+a(469,110,'有力',red)+bottom('鲜红量多 · 清热凉血');break
 case 258:
 art=lungs(250,177,1.04)+flame(305,235,.73)+drop(453,168,.96,R('warm'))+L('M441 148Q447 158 442 183M451 139Q467 161 459 189','#c28e36',4)+a(454,272,'黄稠')+bottom('痰黄稠 · 清肺热');break
 case 259:
 art=lungs(332,176,1.03,true)+snow(265,220,1.07)+bob(drop(120,176,.83,R('pearl'))+drop(170,136,.31,R('pearl')))+a(134,272,'清稀',cool)+bottom('白痰清稀 · 温肺化痰');break
 case 260:
 art=stomach(291,174,1.03,R('cer'))+snow(319,173,.93)+flame(279,300,.56)+a(124,127,'冷痛',cool)+a(467,226,'脉弱',cool)+bottom('中焦虚寒 · 温中');break
 case 261:
 art=person(300,165,1.01,'cold')+hand(125,194,.72,-17)+hand(471,194,.72,18)+snow(120,93,.63)+snow(475,92,.72)+flame(294,277,.48)+bottom('四肢冷 · 阳失温煦');break
 case 262:
 art=wave(168,258,.68)+glow(171,170,135)+bob(run(9,i=>L('M'+(115+i*13)+' 251q-20-46 8-76t-13-67',gold,3,.23+.06*i)))+txt(166,169,'气',gold,42)+
 arrow('M220 125Q308 52 395 126',395,126,37)+drop(434,191,1.46,R('rose'))+txt(434,213,'血',white,40)+bottom('补气为源 · 生血为果');break
 case 264:
 art=flame(288,222,.97)+G(292,166,1,L('M-110 126V-20A110 110 0 0 1 110-20V126M-123 122H123M-47-114Q0-159 47-114',gold,9)+
 run(7,i=>L('M'+(-87+i*29)+' '+(-77-16*Math.min(i,6-i))+'V122',pale,5,.79))+L('M-110 4H110M-110 94H110',gold,4))+
 warn(458,111)+a(466,183,'忌补',red)+bottom('阳被郁住 · 仍有热');break
 case 265:
 art=drop(217,150,1.51,R('pearl'))+drop(217,187,.81,'#f3a29b')+
 L('M337 163H378L387 158L396 176L407 163H469L478 158L487 175L496 163H538',pale,3)+pulse(dot(406,163,6,red))+a(428,115,'脉细弱',pale)+a(217,281,'量少色淡',red)+bottom('气血不足 · 益气养血');break
 case 267:
 art=kidneys(296,184,.9)+glow(304,182,132)+
 G(127,122,.78,P('M-32 19Q-54-42-9-56Q43-67 42-9Q34 16 17 26Q3 64-14 45Q-25 34-32 19',R('warm'),pale,3)+L('M-22-9Q-19-40 9-30T15-2Q-8-7-4 18','#bc6947',6))+
 run(3,i=>pulse(L('M'+(75-i*14)+' 88q-31 31 0 64',cool,3),1.6+i*.5))+
 G(470,207,.87,P('M-36-115L-22-15Q-49 14-13 34L-7 90H30L26 27Q48 5 24-19L10-115',R('pearl'),pale,3)+dot(2,7,30,R('warm'))+L('M-32 0Q5 13 32-5','#bd6443',4))+
 a(116,223,'耳鸣',cool)+a(466,72,'膝软',cool)+bottom('腰膝失养 · 肾精不足');break
 case 268:
 art=sun(452,98,41)+hill(317,186,1.22)+
 G(270,222,1,P('M-111 0V57Q0 109 111 57V0',R('slate'),pale,3)+L('M-111 32Q0 84 111 32 M-52 21V45 M43 22V50 M-7 58V78M88 46V66',cool,2.5)+
 E(0,0,112,29,R('slate'),pale,4)+E(0,-2,91,19,R('ocean'),cool,2)+
 L('M-83-16V-142H83V-16','#b98048',14)+L('M-83-16V-142H83V-16',gold,2)+L('M-120-104H109','#cb8d50',19)+run(9,i=>L('M'+(-30+i*7)+'-114v21',pale,4))+L('M21-103V-19',pale,3)+
 G(21,-47,1,P('M-24-11H24L19 32H-19',R('rust'),gold,2)+E(0,-11,24,7,R('cer'),pale,2)+L('M-24-11Q0-52 24-11',pale,3)))+
 a(459,218,'未渴',cool)+a(459,260,'先备井')+bottom('平时养生 · 防在病前');break
 case 269:
 art=stomach(156,177,.79)+flame(175,213,.52)+arrow('M247 162H346',346,162,0,red)+protect(438,184,.86)+kidneys(438,184,.72)+a(156,61,'胃阴已伤',red)+a(438,57,'先护肾阴',jade)+bottom('胃病在先 · 预防传变');break
 case 270:
 art=liver(169,147,.79)+arrow('M256 198Q310 243 349 208',349,208,-24,red)+
 G(438,188,.95,P('M-84-83L0-108L84-83V-39L71-33V88H-71V-33L-84-39',R('rust'),gold,3)+
 run(6,i=>L('M-69 '+(-29+i*19)+'h138 M'+(i%2?34:-34)+' '+(-29+i*19)+'v19',pale,1.8,.47))+L('M-83-83L-40-60L0-80L40-60L83-83',gold,7)+txt(0,34,'脾',pale,46))+
 pulse(L('M344 97V265',jade,9))+a(166,62,'肝病',red)+a(434,58,'先实其脾',jade)+bottom('守住脾土 · 防肝病传脾');break
 case 271:
 art=sun(140,106,38)+moon(459,107,.85)+dial(300,172,1.12)+bowl(138,209,.66,true)+
 G(467,219,.75,P('M-81 17V-40Q-31-54 4-18Q52-27 79-6V17',R('pearl'),white,3)+P('M-26 20V-34Q29-57 86-17V20',R('cer'),cool,3)+L('M-93-72V55M-93 25H93V55M93-26V25',gold,9))+
 a(138,315,'饮食有节',jade)+a(459,315,'起居有常',cool)+bottom('身体未病 · 平日先防');break
 case 272:
 art=hill(243,182,1.06)+hill(380,208,.88)+rain(289,99,.9)+wave(334,267,1.15)+pagoda(349,205,.76)+
 G(135,99,.72,dot(0,0,84,R('slate'),gold,3)+ray(L('M0-57V-73',gold,2),16)+P('M-49-49L11-11L49 49L-11 11',pale)+P('M0 0L11-11L49 49L-11 11',red))+
 a(134,208,'东南')+a(460,136,'低湿',cool)+bottom('地势与气候 · 因地制宜');break
 case 273:
 art=tree(192,180,.96,true)+person(388,167,1.05,'old')+twig(133,151,.53,-39)+
 pulse(L('M54 278Q174 330 302 277',jade,4))+a(125,77,'护根',jade)+bottom('年高气渐衰 · 补益慎攻');break
 case 274:
 art=person(222,165,1.02)+bob(G(407,165,.99,P('M-52 73Q-51-49 44-112Q76-90 52-28L30-22L50-19L26 18L6 18L19 27Q-13 58-52 73',R('pearl'),pale,2)+L('M-64 98Q-14 3 35-87',gold,4)+run(6,i=>L('M'+(-39+i*13)+' '+(54-23*i)+'l-4-38m4 38l29-21','#71a2af',2)),13),11)+a(425,290,'宜轻',pale)+bottom('脏腑娇嫩 · 忌峻攻峻补');break
 case 275:
 art=person(179,209,.71)+person(429,159,1.1,'old')+G(298,172,1,P('M-18-127H18V127H-18',R('warm'),pale,2)+run(24,i=>L('M-17 '+(-116+i*10)+'h'+(i%4?12:26),ink,2.4)))+
 L('M120 117H263M321 24H475',gold,2,.56)+a(172,88,'年幼',jade)+a(508,291,'年长',pale)+bottom('年龄体质 · 因人制宜');break
 case 276:
 art=sun(223,130,73)+G(274,262,1,P('M-183 43Q-185-24-87-35L-45-32Q0-43 26-18Q73-51 167-12L194 43',R('warm'),pale,3)+L('M-158 0Q-42 32 14 2T172 11','#ca7441',6))+
 bob(drop(383,178,.66)+drop(453,119,.43)+drop(409,63,.31),13)+a(132,66,'初夏')+a(459,234,'汗多',cool)+bottom('暑热渐起 · 辛温勿过');break
 case 277:
 art=hill(294,190,1.17)+run(4,i=>snow(131+i*107,86+(i%2)*37,.45+i*.07))+pagoda(274,213,1.12)+lamp(274,244,.42)+
 wave(263,279,.91)+wind(440,177,.61)+a(126,211,'初冬',cool)+bottom('阳气内收 · 慎用寒凉');break
 case 278:
 art=sun(213,126,56)+rain(339,130,1.28)+run(4,i=>bob(drop(163+i*86,224+(i%2)*22,.38),10,1.6+i*.24))+wave(269,279,1.02)+a(99,80,'暑',gold)+a(493,168,'雨湿',cool)+bottom('暑季多雨 · 因时制宜');break
 case 279:
 art=glow(306,166,154)+twig(292,286,1.53,-6)+L('M376 297V102',gold,12)+L('M277 204Q329 228 387 204M277 210Q329 234 387 210',pale,4)+
 E(313,296,145,20,R('rust'),gold,1.4)+a(119,176,'纯虚',cool)+a(475,141,'扶正',jade)+bottom('正气独弱 · 扶苗立柱');break
 case 280:
 art=canal(307,186,1.07)+clot(386,205,1.14)+pulse(glow(138,162,69))+txt(146,177,'气',cool,42)+
 a(143,94,'源头弱',cool)+a(393,108,'血流瘀',red)+warn(222,282,.75)+a(341,293,'只祛邪',red)+bottom('虚实并见 · 扶正兼祛邪');break
 case 281:
 art=lamp(276,221,.98)+bob(run(4,i=>L('M'+(291+i*11)+' 137q-29-28 11-49t22-49',i%2?'#80a2b9':'#aecac8',10+i*3,.53)),9)+
 lungs(453,203,.56,true)+drop(474,228,.32,R('pearl'))+a(130,152,'久喘虚',cool)+a(461,94,'多痰实',pale)+bottom('既扶正气 · 又祛痰邪');break
 case 282:
 art=canal(285,128,1.31)+P('M279 141L252 209L272 227L260 266L336 265L316 204L341 144',R('rose'))+
 run(3,i=>bob(drop(256+i*45,265+i%2*17,.47,R('rose')),4+i*3))+
 G(291,185,1,P('M-80-21H80V21H-80',R('warm'),pale,3)+run(17,i=>L('M'+(-77+i*9)+'-20v40','#d78039',2)),7)+dial(479,83,.58)+
 a(135,230,'先止血',gold)+a(455,252,'后治本',cool)+bottom('大出血势急 · 先治标');break
 case 283:
 art=tree(294,195,.9)+wind(119,95,.65)+snow(121,175,.52)+
 pulse(L('M177 249Q295 354 407 249',gold,6))+arrow('M345 89Q410 63 480 86',480,86,26,cool)+
 a(456,147,'风寒为标',cool)+a(452,259,'气虚为本',jade)+bottom('外解风寒 · 内扶正气');break
 case 284:
 art=G(301,175,1.02,P('M-106-96L-11-132L104-109L134 64L58 132L-128 100',R('ocean'),cool,4,.79)+
 P('M-105-96L-37-29L-29 113L-128 100','#91eaff','none',1,.26)+L('M-106-96L-37-29L104-109M-37-29L-29 113M-50 67L-12 33L-3 72M79 21L57 43L109 55',cool,3,.54)+
 flame(13,50,.92))+snow(125,132,.73)+snow(475,217,.78)+a(124,222,'外假寒',cool)+a(472,118,'里真热',red)+bottom('阳盛格阴 · 寒因寒用');break
 case 285:
 art=route(298,172,1.03)+flame(310,133,.48)+a(136,144,'内有燥结',red)+a(467,216,'稀水旁流',cool)+
 L('M185 163L244 174M359 190L400 190',pale,2)+bottom('因结而泄 · 通因通用');break
 case 286:
 art=canal(298,160,1.17)+clot(310,167,1.22)+run(3,i=>bob(drop(208+i*45,239+i%2*19,.4,R('rose'))))+
 arrow('M328 264Q425 290 456 212',456,212,-65,jade)+a(164,78,'瘀阻',red)+a(445,94,'化瘀归经',jade)+a(164,283,'崩漏',red)+bottom('瘀去血归 · 通因通用');break
 case 287:
 art=stomach(280,185,1.05)+food(302,196,1.48)+bowl(126,127,.56,true)+warn(459,120,.95)+a(455,205,'不宜补',red)+a(282,310,'内有食积',pale)+bottom('实积腹胀 · 排除塞因塞用');break
 case 288:
 art=G(313,164,1,L('M-176 22H176M-160 39H160',gold,5)+run(6,i=>G(-140+i*55,30,1,orbit(dot(0,0,17,R('slate'),pale,3)+ray(L('M0 0V-16',gold,3),5),9)))+
 P('M-54-56H54V20H-54',R('rust'),gold,3)+L('M-50-53L47 18M48-53L-50 18',pale,5))+
 arrow('M142 129H239',239,129,0,jade,8)+arrow('M386 130H466',466,130)+a(155,76,'补推力',jade)+a(440,77,'恢复运化')+
 pulse(L('M154 253H219L234 247L246 266L260 254H453',cool,3))+a(308,298,'脾虚无力',cool)+bottom('因虚而塞 · 以补开塞');break
 case 289:
 art=person(300,167,1.04,'flush')+snow(304,266,.83)+
 a(130,104,'面红如妆',red)+L('M186 112L247 154',red,2)+pulse(E(257,166,20,13,red,'none',1,.55)+E(339,166,20,13,red,'none',1,.55))+
 L('M348 267H382L396 261L405 276L422 267H537',cool,3)+a(462,233,'脉微肢冷',cool)+bottom('外如火 · 内真寒');break
 case 290:
 art=lungs(221,164,1.03)+clot(277,202,.73)+arrow('M332 211Q375 175 417 183',417,183,12,red)+
 drop(459,184,1.09,'#922038')+clot(458,205,.43)+a(441,75,'咯血成块',red)+a(459,298,'瘀血',red)+bottom('活血止血 · 通因通用');break
 case 291:
 art=route(146,173,.97)+G(337,140,1,P('M-56-61Q0-88 56-61Q78 71 0 76Q-78 71-56-61',R('rose'),pale,3)+
 P('M-49-54Q0-79 47-54Q67 38-1 48Q-59 35-49-54',R('warm'))+L('M3-53L-7-32L2-16L-15 17 M-6-33L-25-38 M3-16L23-27','#a46834',3))+
 L('M411 159H438L452 112L465 211L484 153H541',red,6)+a(152,318,'旁流',cool)+a(333,261,'苔黄厚干',gold)+a(474,262,'脉沉实',red)+bottom('水样便也能是里实热');break
 case 292:
 art=flame(228,248,1.44)+L('M89 164H481',pale,2,.56)+arrow('M377 69V161',377,161,90,cool,8)+
 flame(433,247,.57)+a(156,74,'阳偏盛',red)+a(469,110,'清泻',cool)+a(302,313,'损其有余',gold)+bottom('阳盛则热 · 实热证');break
 case 293:
 art=snow(140,126,.83)+snow(454,73,.61)+lamp(319,214,1.09)+
 G(173,220,.71,P('M-69-27Q-10-37 31-37L78-9L31 9V51H-65',R('rust'),gold,3)+L('M-54-17Q-1-26 16-23',pale,4),13)+
 bob(drop(249,194,.23,R('warm')))+a(135,305,'添油',pale)+a(458,174,'益火',red)+bottom('阳虚生寒 · 温补肾阳');break
 case 294:
 art=sun(311,111,62)+drop(157,171,1.23)+arrow('M146 254Q220 303 254 248',254,248,-38,cool)+
 wave(326,228,1.04)+wave(332,263,.83)+pulse(E(315,219,80,7,gold,'none',1,.37))+a(142,71,'滋阴',cool)+a(457,134,'制虚阳',pale)+bottom('阴虚生热 · 壮水制阳');break
 case 295:
 art=moon(130,85,.78)+person(300,166,1.01,'flush')+hand(139,226,.82,-18)+hand(464,218,.82,13)+
 pulse(dot(136,233,17,R('rose'))+dot(462,226,17,R('rose'))+dot(299,249,17,R('rose')))+bob(drop(373,112,.35)+drop(399,148,.22))+a(476,84,'夜汗',cool)+a(306,319,'五心烦热',red)+bottom('阴液不足 · 补其偏衰');break
 }
 return {svg:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" role="img" aria-label="'+title+'，'+hook+'" stroke-linecap="round" stroke-linejoin="round"><defs>'+halo+'</defs>'+bg+art+'</svg>',title,hook}
}
})()
