/* Πανοραμική περιήγηση: κάθε στάση είναι κύλινδρος γύρω από τον θεατή, γυρισμένος στη σωστή κατεύθυνση */
(()=>{'use strict';
const S=window.SkPanos,$=q=>document.querySelector(q),view=$('#view'),spots=$('#spots'),where=$('#where'),D=Math.PI/180,KO=24;
const gl=view.getContext('webgl',{alpha:false,antialias:true,preserveDrawingBuffer:true});
if(!gl){const p=$('#plain');S.forEach((s,i)=>{const d=document.createElement('div'),b=document.createElement('b'),m=new Image();b.textContent=s.n;m.src='pano/'+(i+1)+'.webp';m.alt=s.n;d.append(b,m);p.append(d)});p.hidden=false;return}
const prog=(v,f)=>{const p=gl.createProgram();[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]].forEach(([t,s])=>{const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)});['p','t'].forEach((n,i)=>gl.bindAttribLocation(p,i,n));gl.linkProgram(p);return {p,m:gl.getUniformLocation(p,'m'),a:gl.getUniformLocation(p,'a')}};
const VS='attribute vec3 p;attribute vec3 t;varying vec3 v;uniform mat4 m;void main(){v=t;gl_Position=m*vec4(p,1.);}';
const IMG=prog(VS,'precision mediump float;varying vec3 v;uniform sampler2D s;uniform float a;void main(){gl_FragColor=vec4(texture2D(s,v.xy).rgb,a);}');
const COL=prog(VS,'precision mediump float;varying vec3 v;void main(){gl_FragColor=vec4(v,1.);}');
gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
S.forEach((s,i)=>{s.i=i;s.span=s.full?360:s.w/KO;s.left=s.az-s.span/2;s.tiles=[]});
const at=(az,y)=>[Math.sin(az*D),y,-Math.cos(az*D)];
const mesh=data=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return {b,n:data.length/6}};
function wall(s,a0,a1,u1=1){const o=[],N=Math.ceil((a1-a0)/3);for(let k=0;k<=N;k++){const a=a0+(a1-a0)*k/N,u=k/N*u1;o.push(...at(a,s.up),u,0,0,...at(a,-s.dn),u,1,0)}return mesh(o)}
function band(s,c,y0,y1){const o=[],N=96;for(let k=0;k<=N;k++){const f=k/N*24-.5,i=Math.floor(f),g=f-i,q=j=>s.full?(j+24)%24:Math.max(0,Math.min(23,j)),v=[0,1,2].map(e=>(c[q(i)*3+e]*(1-g)+c[q(i+1)*3+e]*g)/255),a=s.left+s.span*k/N;o.push(...at(a,y0),...v,...at(a,y1),...v.map(e=>e*.96))}return mesh(o)}
function texture(img){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]].forEach(([a,b])=>gl.texParameteri(gl.TEXTURE_2D,a,b));gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);return t}
const fetchImg=src=>new Promise((ok,no)=>{const m=new Image();m.decoding='async';m.onload=()=>(m.decode?m.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(m));m.onerror=no;m.src=src});
const low=i=>S[i].low=S[i].low||fetchImg('pano/'+(i+1)+'.webp');
let cur=null,yaw=0,pit=0,zoom=1,vx=0,vy=0,dirty=true,idle=true,W=1,H=1,hf=80,vf=50,busy=false;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const wrap=a=>((a+540)%360+360)%360-180;
function lens(){ /* το πεδίο δεν βγαίνει έξω από τη φωτογραφία */
 const all=(Math.atan(cur.up)+Math.atan(cur.dn))/D,want=(W>H?78:60)/zoom;let t=Math.tan(want*D/2)*H/W;const lim=Math.tan(Math.min(all*.97,72)*D/2);if(t>lim)t=lim;vf=2*Math.atan(t)/D;hf=2*Math.atan(t*W/H)/D
}
function clamp(){
 lens();const T=Math.atan(cur.up)/D+1,B=Math.atan(cur.dn)/D+1,hi=T-vf/2,lo=vf/2-B;pit=hi<lo?(hi+lo)/2:Math.max(lo,Math.min(hi,pit));
 if(!cur.full){const m=cur.span/2-hf/2;let d=wrap(yaw-cur.az);if(Math.abs(d)>m){d=Math.sign(d)*Math.max(0,m);vx=0;if(idle)turn=-turn}yaw=cur.az+d}
}
let turn=1;
function matrix(){
 const f=1/Math.tan(vf*D/2),a=W/H,cy=Math.cos(yaw*D),sy=Math.sin(yaw*D),cp=Math.cos(pit*D),sp=Math.sin(pit*D);
 const r=[cy,0,sy],F=[sy*cp,sp,-cy*cp],u=[-sy*sp,cp,cy*sp],n=.02,q=12;
 const A=(q+n)/(n-q),B=2*q*n/(n-q);
 return new Float32Array([r[0]*f/a,u[0]*f,-F[0]*A,F[0],r[1]*f/a,u[1]*f,-F[1]*A,F[1],r[2]*f/a,u[2]*f,-F[2]*A,F[2],0,0,B,0])
}
function put(P,M,m,a){gl.useProgram(P.p);gl.uniformMatrix4fv(P.m,false,M);if(P.a)gl.uniform1f(P.a,a);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLE_STRIP,0,m.n)}
function draw(now){
 gl.viewport(0,0,view.width,view.height);const M=matrix();gl.clearColor(.17,.23,.23,1);gl.clear(gl.COLOR_BUFFER_BIT);
 put(COL,M,cur.sky,1);put(COL,M,cur.earth,1);gl.bindTexture(gl.TEXTURE_2D,cur.base);put(IMG,M,cur.all,1);
 let fading=false;cur.tiles.forEach(t=>{if(!t||!t.tex)return;const a=Math.min(1,(now-t.t0)/350);if(a<1)fading=true;gl.bindTexture(gl.TEXTURE_2D,t.tex);put(IMG,M,t.m,a)});
 [...spots.children].forEach(el=>{const az=wrap(el.az-yaw)*D,y=Math.tan(el.el*D),cp=Math.cos(pit*D),sp=Math.sin(pit*D),z=Math.cos(az)*cp+y*sp,ok=z>.12;if(!ok){el.style.visibility='hidden';return}
  const X=Math.sin(az)/z/Math.tan(hf*D/2),Y=(y*cp-Math.cos(az)*sp)/z/Math.tan(vf*D/2);el.style.visibility=Math.abs(X)<1.25&&Math.abs(Y)<1.3?'visible':'hidden';el.style.transform='translate('+((X+1)/2*W).toFixed(1)+'px,'+((1-Y)/2*H).toFixed(1)+'px) translate(-50%,-50%)'});
 $('#cone').setAttribute('transform','translate('+cur.x+' '+cur.z+') rotate('+yaw.toFixed(1)+')');return fading
}
let last=0;
function loop(now){
 const dt=Math.min(50,now-last)/1000;last=now;
 if(cur){if(idle&&!still&&!document.hidden&&!busy){yaw+=turn*dt*2.4;dirty=true}
 if(Math.abs(vx)+Math.abs(vy)>.4){yaw+=vx*dt;pit+=vy*dt;const k=Math.exp(-dt*4);vx*=k;vy*=k;dirty=true}
 if(dirty){clamp();dirty=draw(now)}}
 requestAnimationFrame(loop)
}
function size(){const r=Math.min(devicePixelRatio||1,2);W=view.clientWidth;H=view.clientHeight;view.width=Math.round(W*r);view.height=Math.round(H*r);dirty=true}
function tiles(s){
 const T=1080,list=[...Array(s.k).keys()].map(j=>({j,a0:s.left+j*T/KO*(s.span/(s.w/KO)),a1:s.left+Math.min((j+1)*T,s.w)/KO*(s.span/(s.w/KO))}));
 list.sort((p,q)=>Math.abs(wrap((p.a0+p.a1)/2-yaw))-Math.abs(wrap((q.a0+q.a1)/2-yaw)));
 let at=0;const next=()=>{if(cur!==s||at>=list.length)return;const o=list[at++];if(s.tiles[o.j]){next();return}
  fetchImg('pano/'+(s.i+1)+'_'+o.j+'.webp').then(m=>{if(cur!==s)return;const w=Math.min(T,s.w-o.j*T);s.tiles[o.j]={tex:texture(m),m:wall(s,o.a0,o.a1,w/m.naturalWidth),t0:performance.now()};dirty=true}).catch(()=>{}).then(next)};
 next();next();next()
}
function drop(s){s.tiles.forEach(t=>{if(t){gl.deleteTexture(t.tex);gl.deleteBuffer(t.m.b)}});s.tiles=[]}
function button(cls,az,el,html,text,fn){const b=document.createElement('button');b.type='button';b.className='spot '+cls;b.innerHTML=html;const t=document.createElement('b');t.textContent=text;b.append(t);b.az=az;b.el=el;b.onclick=fn;spots.append(b);return b}
async function go(i,from){
 if(busy||(cur&&cur.i===i))return;busy=true;const s=S[i];
 let img;try{img=await low(i)}catch(e){busy=false;return}
 if(cur){const g=document.createElement('canvas');g.className='ghost';g.width=view.width;g.height=view.height;g.getContext('2d').drawImage(view,0,0);view.after(g);g.getBoundingClientRect();requestAnimationFrame(()=>{g.style.opacity=0;if(from!==undefined&&!still)g.style.transform='scale(1.35)'});setTimeout(()=>g.remove(),950);drop(cur)}
 const old=cur;cur=s;if(!s.base){s.base=texture(img);s.all=wall(s,s.left,s.left+s.span);s.sky=band(s,s.top,s.up*.998,s.up+2.4);s.earth=band(s,s.bot,-s.dn*.998,-s.dn-2.4)}
 yaw=from!==undefined&&old?yaw:s.yaw;if(from===undefined)pit=2;vx=vy=0;zoom=1;
 spots.replaceChildren();
 s.go.forEach(([n,az,el])=>button('go',az,el,'<i><svg viewBox="0 0 100 100"><path d="M50 8 92 56 78 70 50 39 22 70 8 56Z"/><path d="M50 46 78 78 66 90 50 72 34 90 22 78Z" opacity=".55"/></svg></i>',S[n-1].n,()=>go(n-1,az)));
 s.see.forEach(([f,t,name,az,el])=>button('see',az,el,'<img alt="" width="60" height="60" src="pano/'+t+'">',name,()=>show('pano/'+f,name)));
 $('#where h1').textContent=s.n;document.title=s.n+' | Περπάτα στο Σκαρπάρι';
 document.querySelectorAll('.st').forEach((g,k)=>{g.classList.toggle('on',k===i);k===i?g.setAttribute('aria-current','location'):g.removeAttribute('aria-current')});
 history.replaceState(null,'','#'+(i+1));clamp();draw(performance.now());dirty=true;busy=false;tiles(s);s.go.forEach(([n])=>low(n-1).catch(()=>{}))
}
const dlg=$('#photo');
function show(src,name){const m=dlg.querySelector('img');m.src=src;m.alt=name;$('#photo-t').textContent=name;dlg.showModal()}
dlg.querySelector('button').onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const touch=()=>{idle=false;where.classList.add('used')};
const pts=new Map();let gap=0,t0=0;
view.addEventListener('pointerdown',e=>{view.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);touch();vx=vy=0;t0=e.timeStamp;view.classList.add('drag');view.focus({preventScroll:true});gap=0});
view.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;
 if(pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom=Math.max(1,Math.min(3,zoom*d/gap));gap=d;dirty=true;return}
 const k=hf/W,dt=Math.max(8,e.timeStamp-t0)/1000;t0=e.timeStamp;yaw-=dx*k;pit+=dy*k;vx=.7*vx-.3*dx*k/dt;vy=.7*vy+.3*dy*k/dt;dirty=true});
const up=e=>{pts.delete(e.pointerId);gap=0;if(!pts.size){view.classList.remove('drag');if(still||e.timeStamp-t0>70)vx=vy=0;vx=Math.max(-160,Math.min(160,vx));vy=Math.max(-90,Math.min(90,vy))}};
view.addEventListener('pointerup',up);view.addEventListener('pointercancel',up);
view.addEventListener('wheel',e=>{e.preventDefault();touch();zoom=Math.max(1,Math.min(3,zoom*Math.exp(-e.deltaY*.0012)));dirty=true},{passive:false});
addEventListener('keydown',e=>{if(dlg.open||e.target.closest('.st,button,a')&&e.key==='Enter')return;const k={ArrowLeft:[-55,0],ArrowRight:[55,0],ArrowDown:[0,-35]}[e.key];if(k){touch();vx=k[0];vy=k[1];dirty=true;e.preventDefault()}
 if(e.key==='ArrowUp'&&cur){const n=[...cur.go].sort((a,b)=>Math.abs(wrap(a[1]-yaw))-Math.abs(wrap(b[1]-yaw)))[0];if(Math.abs(wrap(n[1]-yaw))<70){touch();go(n[0]-1,n[1])}else{vy=35;dirty=true}e.preventDefault()}});
document.querySelectorAll('.st').forEach(g=>{const f=()=>{touch();go(+g.dataset.i)};g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});
const full=$('#full');if(!document.fullscreenEnabled)full.hidden=true;full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
new ResizeObserver(size).observe(view);size();requestAnimationFrame(loop);
const h=parseInt(location.hash.slice(1),10);go(h>=1&&h<=S.length?h-1:6);
window.SkPano={go,get yaw(){return yaw},set yaw(v){yaw=v;idle=false;dirty=true},set pit(v){pit=v;dirty=true},get tiles(){return cur?cur.tiles.filter(Boolean).length+'/'+cur.k:0},S}
})();
