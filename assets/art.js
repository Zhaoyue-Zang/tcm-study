const SEA_VERT = `attribute vec2 a; varying vec2 uv; void main(){ uv = a * .5 + .5; gl_Position = vec4(a, 0., 1.); }`;
const SEA_FRAG = `precision highp float;
uniform vec2 u_res;
uniform sampler2D titleMap;
uniform float u_time;
varying vec2 uv;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  float a = hash(i), b = hash(i + vec2(1., 0.)), c = hash(i + vec2(0., 1.)), d = hash(i + vec2(1., 1.));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
void main(){
  vec2 p = uv;
  float t = u_time;
  float horizon = 0.49;
  vec3 col;
  if (p.y > horizon) {
    float h = (p.y - horizon) / (1.0 - horizon);
    col = mix(vec3(0.004, 0.006, 0.011), vec3(0.022, 0.032, 0.048), h);
    vec2 moon = vec2(0.735, 0.79);
    float md = length((p - moon) * vec2(1.0, 1.35));
    float glow = exp(-md * 9.0) * 0.32 + exp(-md * 42.0) * 0.55;
    col += vec3(0.58, 0.70, 0.84) * glow;
    float star = step(0.9978, hash(floor(p * vec2(680.0, 420.0)))) * smoothstep(0.05, 0.45, h) * 0.8;
    col += star;
  } else {
    float h = horizon - p.y;
    float depth = 1.0 / (h + 0.022);
    float x = (p.x - 0.5) * depth * 0.55;
    float z = depth * 0.35 + t * 0.16;
    float w = 0.0;
    w += sin(x * 7.0 + t * 0.62) * 0.50;
    w += sin(x * 13.0 - t * 0.41 + z * 2.2) * 0.26;
    w += sin(x * 23.0 + t * 0.83 + z * 4.4) * 0.12;
    w += (noise(vec2(x * 4.0, z * 2.2 - t * 0.22)) - 0.5) * 0.42;
    float crest = smoothstep(0.12, 0.92, w);
    vec3 water = mix(vec3(0.014, 0.021, 0.030), vec3(0.105, 0.150, 0.190), crest * 0.55);
    float sheen = pow(max(0.0, w), 4.0) * 0.34 + exp(-h * 20.0) * 0.36;
    water += vec3(0.64, 0.76, 0.88) * sheen;
    float spec = pow(max(0.0, 1.0 - abs(w) * 1.25), 12.0) * (0.28 + 0.72 * exp(-h * 7.0));
    water += vec3(0.88, 0.95, 1.0) * spec * 0.55;
    float refl = exp(-pow(abs(p.x - 0.5) * 5.4, 2.0)) * exp(-h * 9.5) * 0.19;
    water += vec3(0.56, 0.69, 0.83) * refl;
    water += vec3(0.45, 0.58, 0.72) * exp(-abs(p.y - horizon) * 260.0) * 0.7;
    float sy = h / min(0.167,0.076*u_res.x/u_res.y);
    float sz = smoothstep(0.58,2.38,t);
    float rip = sin(z*22.+p.x*94.)*.23+sin(z*12.+p.x*42.)*.36+w*.32;
    vec2 samplePt=vec2((p.x-.5)/.82+.5+rip*(.005+.019*sy),sy+rip*.045);
    if(samplePt.x>0.0 && samplePt.x<1.0 && samplePt.y>0. && samplePt.y<1.0){
      float letters=texture2D(titleMap,samplePt).a;
      water+=vec3(.76,.87,1.)*letters*sz*(1.-sy)*(.64+.3*rip);
    }
    col = water;
  }
  float v = 1.0-smoothstep(0.28, 1.25, length((p - 0.5) * vec2(1.15, 1.0)));
  col *= mix(0.52, 1.0, v);
  col += (hash(p * u_res + t) - 0.5) * 0.012;
  gl_FragColor = vec4(col, 1.0);
}`;
let seaTimer,seaFrame
function introPlay(){
 const root=document.querySelector('#intro');root.hidden=false;root.classList.remove('hide');root.querySelector('.rise').getAnimations({subtree:true}).forEach(a=>{a.cancel();a.play()})
 let canvas=document.createElement('canvas');root.querySelector('canvas').replaceWith(canvas)
 const g=canvas.getContext('webgl',{antialias:false})
 if(g){
  let p=g.createProgram()
  for(let [type,src] of [[g.VERTEX_SHADER,SEA_VERT],[g.FRAGMENT_SHADER,SEA_FRAG]]){
   const shader=g.createShader(type);g.shaderSource(shader,src);g.compileShader(shader);g.attachShader(p,shader)
  }
  g.linkProgram(p);g.useProgram(p)
  let title=document.createElement('canvas');title.width=1650;title.height=230
  let c=title.getContext('2d');c.font='bold 110px Georgia, SimSun';c.fillStyle='#fff';c.textAlign='center';c.letterSpacing='7px'
  c.translate(825,0);c.scale(1,-1);c.fillText(document.querySelector('.rise div').textContent,0,-169)
  let tex=g.createTexture();g.bindTexture(g.TEXTURE_2D,tex)
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,title)
  for(let wrap of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,wrap,g.CLAMP_TO_EDGE)
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)
  g.uniform1i(g.getUniformLocation(p,'titleMap'),0)
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW)
  let a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0)
  let t=g.getUniformLocation(p,'u_time'),rs=g.getUniformLocation(p,'u_res'),start=performance.now()
  canvas.width=Math.min(1680,innerWidth);canvas.height=Math.round(canvas.width*innerHeight/innerWidth);g.viewport(0,0,canvas.width,canvas.height);g.uniform2f(rs,canvas.width,canvas.height)
  function draw(now){g.uniform1f(t,(now-start)/1000);g.drawArrays(g.TRIANGLES,0,3);seaFrame=requestAnimationFrame(draw)}
  draw(start)
 }
 clearTimeout(seaTimer);seaTimer=setTimeout(skipIntro,4730)
}
function skipIntro(){
 const root=document.querySelector('#intro');clearTimeout(seaTimer);cancelAnimationFrame(seaFrame);root.classList.add('hide')
 setTimeout(()=>{if(root.classList.contains('hide')){root.hidden=true;if(view==='home'&&!state.pref.low&&$('.heroart'))Lab.show($('.heroart'),'flora_forsythia','',true,false)}},620)
}
function landscape(){
 const el=document.querySelector('.land');if(!el)return
 let W=el.width=1920,H=el.height=556,g=el.getContext('2d')
 let seed=381,r=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let x=0;x<340;x++){
  g.fillStyle='rgba(233,231,207,'+r()*.62+')';g.beginPath();g.arc(r()*W,r()*H,r()*1.7,0,Math.PI*2);g.fill()
 }
 for(let layer=0;layer<5;layer++){
  let h=305+layer*42,v=0,z=r()*12
  const fill=g.createLinearGradient(0,h-100,0,H);fill.addColorStop(0,['#48617459','#36536aa1','#294457d4','#1d364c','#122739'][layer]);fill.addColorStop(1,'#0e1e2c');g.fillStyle=fill
  g.beginPath();g.moveTo(0,H)
  for(let i=0;i<=W;i+=2){
   v=v*.96+(r()-.5)*7
   let y=h-48*Math.sin(i/121+z)-20*Math.sin(i/52+z)-11*Math.cos(i/25+z)+v+Math.sin(i/339+z)*50
   g.lineTo(i,y)
  }
  g.lineTo(W,H);g.fill()
 }
 for(let i=0;i<790;i++){g.fillStyle='rgba(240,219,176,'+r()*.15+')';g.fillRect(r()*W,H-54*r()**1.55,3+r()*90,.65)}
}
function petals(host,streak){
 if(document.body.classList.contains('low')||!host)return
 const layer=document.createElement('div');layer.className='reward';host.append(layer)
 for(let j=0;j<(streak>0&&streak%5===0?78:35);j++){
  let i=document.createElement('i');i.style.cssText='--p:'+['#ffdb83','#ffeabf','#fcbd47','#e5ebe8'][j%4]+';--d:'+Math.random()*.22+'s;--x:'+(Math.random()-.5)*480+'px;--y:'+(-80-Math.random()*245)+'px';layer.append(i)
 }
 setTimeout(()=>layer.remove(),2000)
}
