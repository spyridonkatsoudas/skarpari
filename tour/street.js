/* Μέσα στις πανοραμικές: στέκεσαι σε ένα σημείο, γυρίζεις 360 μοίρες και προχωράς στο επόμενο.
   Κάθε φωτογραφία είναι τυλιγμένη πάνω στο δικό της βάθος, γι' αυτό τα σπίτια και οι τοίχοι κινούνται σωστά όταν περπατάς. */
(()=>{'use strict';
const TAU=Math.PI*2,D=Math.PI/180,clamp=(x,a,b)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)},wrap=a=>a-Math.round(a/TAU)*TAU;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VS=`#version 300 es
in vec3 p;uniform mat4 m;uniform float still;centroid out vec3 v;void main(){vec3 q=still>.5?normalize(p)*9.:p;v=q;gl_Position=m*vec4(q,1.);}`;
const FS=`#version 300 es
precision highp float;centroid in vec3 v;uniform sampler2D pic,cap;uniform vec2 uv,lim;uniform float mid;out vec4 o;
/* η κατεύθυνση από το σημείο της λήψης δίνει το σωστό σημείο της φωτογραφίας */
void main(){float c0=cos(mid),s0=sin(mid),d=atan(v.x*c0+v.z*s0,v.x*s0-v.z*c0),u=(mid+d)/6.28318531,h=length(v.xz),t=v.y/max(h,1e-5),e=atan(v.y,h),y=(lim.x-t)/(lim.x-lim.y);
vec3 c=texture(cap,vec2(u,.5-e/3.14159265)).rgb;float k=smoothstep(0.,.022,y)*smoothstep(0.,.022,1.-y);
if(k>0.)c=mix(c,texture(pic,vec2(u*uv.x+uv.y,clamp(y,.0006,.9994))).rgb,k);o=vec4(c,1.);}`;
const VM=`#version 300 es
out vec2 v;void main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FM=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D a,b;uniform float w;out vec4 o;void main(){o=vec4(mix(texture(a,v).rgb,texture(b,v).rgb,w),1.);}`;
const VA=`#version 300 es
in vec2 p;uniform mat4 m;uniform vec4 at;out vec2 v;void main(){v=p*.5+.5;float c=cos(at.w),s=sin(at.w);vec2 q=p*at.z;gl_Position=m*vec4(at.x+q.x*c+q.y*s,-1.46,at.y+q.x*s-q.y*c,1.);}`;
const FA=`#version 300 es
precision highp float;in vec2 v;uniform sampler2D t;uniform vec2 k;out vec4 o;void main(){vec4 c=texture(t,v);o=vec4(mix(c.rgb,vec3(.91,.74,.45)*c.a,k.y*step(.6,c.r/max(c.a,.01))),c.a)*k.x;}`;
class Street{
 constructor(cv,o={}){this.cv=cv;this.base=o.base||'street/';this.N=new Map(window.SkStreetData.map(n=>[n.id,n]));this.has=new Map;
  const gl=this.gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'});if(!gl)throw Error('webgl2');
  this.low=o.low;this.C=o.low?512:1024;this.R=o.low?96:168;this.an=gl.getExtension('EXT_texture_filter_anisotropic');
  const pr=(v,f)=>{const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.bindAttribLocation(p,0,'p');gl.linkProgram(p);const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return {p,u}};
  this.P=pr(VS,FS);this.X=pr(VM,FM);this.A=pr(VA,FA);this.idx();this.arrow();this.fb=[null,null];gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL)}
 idx(){const gl=this.gl,C=this.C,R=this.R+16,I=new Uint32Array(C*R*6),W=C+1;let k=0;this.sec=[];for(let s=0;s<8;s++){this.sec.push(k*4);for(let i=s*C/8;i<(s+1)*C/8;i++)for(let j=0;j<R;j++){const a=j*W+i;I[k++]=a;I[k++]=a+1;I[k++]=a+W;I[k++]=a+1;I[k++]=a+W+1;I[k++]=a+W}}this.cnt=C/8*R*6;this.ib=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW)}
 arrow(){const gl=this.gl,c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.lineJoin=x.lineCap='round';const pa=()=>{x.beginPath();x.moveTo(52,168);x.lineTo(128,84);x.lineTo(204,168)};x.filter='blur(7px)';x.strokeStyle='rgba(0,0,0,.62)';x.lineWidth=58;pa();x.stroke();x.filter='none';x.strokeStyle='#fff';x.lineWidth=36;pa();x.stroke();this.at=this.tex(c,true);
  const v=this.av=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null)}
 tex(img,pre,rep){const gl=this.gl,t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!!pre);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,!!pre);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,rep?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);if(this.an)gl.texParameterf(gl.TEXTURE_2D,this.an.TEXTURE_MAX_ANISOTROPY_EXT,4);return t}
 pic(u){return new Promise((ok,no)=>{const i=new Image;i.crossOrigin='anonymous';i.onload=()=>(i.decode?i.decode().catch(()=>{}):Promise.resolve()).then(()=>ok(i));i.onerror=()=>no(Error(u));i.src=this.base+u})}
 /* μικρή φωτογραφία, ουρανός, βάθος: αρκούν για να σταθείς εκεί */
 load(id){let h=this.has.get(id);if(h)return h.ready;h={id,n:this.N.get(id),tile:Array(8).fill(null),used:performance.now()};this.has.set(id,h);
  h.ready=Promise.all([this.pic(id+'_s.webp'),this.pic(id+'_c.webp'),this.pic(id+'_d.webp')]).then(([s,c,d])=>{h.small=this.tex(s);h.cap=this.tex(c,false,true);this.mesh(h,d);h.ok=true;return h});h.ready.catch(()=>this.has.delete(id));return h.ready}
 mesh(h,img){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(img,0,0);const d=x.getImageData(0,0,1024,256).data,n=h.n,C=this.C,R=this.R,W=C+1,P=new Float32Array(W*(R+17)*3);
  const rho=(i,v)=>{i=((i%1024)+1024)%1024;const y=clamp(v*256-.5,0,255),a=y|0,b=Math.min(255,a+1),f=y-a,g=d[(a*1024+i)*4]*(1-f)+d[(b*1024+i)*4]*f,s=g/255;return Math.max(1.12*s*s,1/400)};h.rho=rho;let k=0;const st=1024/C;
  const ft=Math.atan(n.tt),fb=Math.atan(n.tb);
  for(let j=0;j<=R+16;j++)for(let i=0;i<=C;i++){const u=i/C,th=u*TAU,s=Math.sin(th),co=-Math.cos(th),ii=Math.round(i*st);let r,e,y;
   if(j<8){e=1.553+(ft-1.553)*Math.pow(j/8,.8);r=1/rho(ii,0);y=Math.tan(e)*r}
   else if(j<=R+8){const v=(j-8)/R,t=n.tt+(n.tb-n.tt)*v;r=1/rho(ii,v);e=Math.atan(t);y=t*r}
   else{e=fb+(-1.553-fb)*Math.pow((j-R-8)/8,.8);const r0=1/rho(ii,1);y=n.tb*r0;r=y/Math.tan(e)}
   P[k++]=s*r;P[k++]=y;P[k++]=co*r}
  const gl=this.gl;h.va=gl.createVertexArray();h.vb=gl.createBuffer();gl.bindVertexArray(h.va);gl.bindBuffer(gl.ARRAY_BUFFER,h.vb);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,12,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ib);gl.bindVertexArray(null)}
 /* πόσο μακριά είναι ελεύθερα προς μια κατεύθυνση */
 free(id,a){const h=this.has.get(id),n=h.n,i=Math.round(a/TAU*1024);let m=0;for(let q=-14;q<=14;q+=2)for(let t=-.16;t<=.12;t+=.04){const v=(n.tt-t)/(n.tt-n.tb);if(v>0&&v<1)m=Math.max(m,h.rho(i+q,v))}return 1/Math.max(m,1/60)}
 /* η καθαρή φωτογραφία σε οκτώ κομμάτια, πρώτα αυτά που βλέπεις */
 sharp(id,yaw=0){const h=this.has.get(id);if(!h||h.sharp)return;h.sharp=true;h.ready.then(async()=>{const o=[...Array(8).keys()].sort((a,b)=>Math.abs(wrap((a+.5)/8*TAU-yaw))-Math.abs(wrap((b+.5)/8*TAU-yaw)));for(let k=0;k<8;k+=2)await Promise.all(o.slice(k,k+2).map(async s=>{try{const i=await this.pic(id+'_'+s+'.webp');if(this.has.get(id)!==h)return;h.tile[s]=this.tex(i);this.dirty=true}catch(e){}}))})}
 trim(keep){const max=this.low?5:9;if(this.has.size<=max)return;const L=[...this.has.values()].filter(h=>h.ok&&!keep.has(h.id)).sort((a,b)=>a.used-b.used);while(this.has.size>max&&L.length){const h=L.shift(),gl=this.gl;for(const t of [h.small,h.cap,...h.tile])t&&gl.deleteTexture(t);gl.deleteBuffer(h.vb);gl.deleteVertexArray(h.va);this.has.delete(h.id)}}
 view(yaw,pitch,fov,x,z,y=0){const W=this.cv.width,H=this.cv.height,f=1/Math.tan(fov/2),a=W/H,n=.05,F=3e4,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
  const r=[cy,0,sy],u=[-sy*sp,cp,cy*sp],b=[-sy*cp,-sp,cy*cp],e=[x,y,z],dt=q=>-(q[0]*e[0]+q[1]*e[1]+q[2]*e[2]),A=(F+n)/(n-F),B=2*F*n/(n-F);
  return new Float32Array([r[0]*f/a,u[0]*f,b[0]*A,-b[0],r[1]*f/a,u[1]*f,b[1]*A,-b[1],r[2]*f/a,u[2]*f,b[2]*A,-b[2],dt(r)*f/a,dt(u)*f,dt(b)*A+B,-dt(b)])}
 one(h,m,still){const gl=this.gl,{p,u}=this.P;h.used=performance.now();gl.useProgram(p);gl.uniformMatrix4fv(u.m,false,m);gl.uniform1f(u.still,still?1:0);gl.uniform1i(u.pic,0);gl.uniform1i(u.cap,1);gl.uniform2f(u.lim,h.n.tt,h.n.tb);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,h.cap);gl.activeTexture(gl.TEXTURE0);gl.bindVertexArray(h.va);const w=h.n.tw,g=w/(w+2);for(let s=0;s<8;s++){const t=h.tile[s];gl.bindTexture(gl.TEXTURE_2D,t||h.small);gl.uniform1f(u.mid,(s+.5)/8*TAU);if(t)gl.uniform2f(u.uv,8*g,-s*g+1/(w+2));else gl.uniform2f(u.uv,1,0);gl.drawElements(gl.TRIANGLES,this.cnt,gl.UNSIGNED_INT,this.sec[s])}gl.bindVertexArray(null)}
 target(i){const gl=this.gl,W=this.cv.width,H=this.cv.height;let f=this.fb[i];if(f&&f.W===W&&f.H===H)return f;if(f){gl.deleteFramebuffer(f.f);gl.deleteTexture(f.t);gl.deleteRenderbuffer(f.d)}f={W,H,f:gl.createFramebuffer(),t:gl.createTexture(),d:gl.createRenderbuffer()};gl.bindTexture(gl.TEXTURE_2D,f.t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.bindRenderbuffer(gl.RENDERBUFFER,f.d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,W,H);gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,f.t,0);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,f.d);return this.fb[i]=f}
 /* a, b: {id,yaw,x,z}. w: πόσο έχει περάσει η δεύτερη */
 draw(a,b,w,pitch,fov,arrows){const gl=this.gl,cv=this.cv,A=this.has.get(a.id),B=b&&this.has.get(b.id);if(!A||!A.ok)return false;this.dirty=false;gl.viewport(0,0,cv.width,cv.height);const clear=()=>{gl.clearColor(.62,.65,.68,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)};
  const only=!B||!B.ok||w<=0?[A,a]:w>=1?[B,b]:null;let M;if(only){gl.bindFramebuffer(gl.FRAMEBUFFER,null);clear();M=this.view(only[1].yaw,pitch,fov,only[1].x,only[1].z);this.one(only[0],M,!only[1].x&&!only[1].z)}
  else{for(const [k,h,q] of [[0,A,a],[1,B,b]]){const f=this.target(k);gl.bindFramebuffer(gl.FRAMEBUFFER,f.f);gl.viewport(0,0,f.W,f.H);clear();this.one(h,this.view(q.yaw,pitch,fov,q.x,q.z))}gl.bindFramebuffer(gl.FRAMEBUFFER,null);clear();const {p,u}=this.X;gl.useProgram(p);gl.uniform1i(u.a,0);gl.uniform1i(u.b,1);gl.uniform1f(u.w,w);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,this.fb[1].t);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.fb[0].t);gl.disable(gl.DEPTH_TEST);gl.drawArrays(gl.TRIANGLES,0,3);gl.enable(gl.DEPTH_TEST)}
  if(arrows&&arrows.length&&M){const {p,u}=this.A;gl.useProgram(p);gl.uniformMatrix4fv(u.m,false,M);gl.uniform1i(u.t,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.at);gl.bindVertexArray(this.av);gl.disable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);for(const q of arrows){gl.uniform4f(u.at,Math.sin(q.a)*q.r,-Math.cos(q.a)*q.r,q.s,q.a);gl.uniform2f(u.k,q.k,q.hot?1:0);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.BLEND);gl.enable(gl.DEPTH_TEST);gl.bindVertexArray(null)}return true}
}
/* ---------- αυτός που περπατά ---------- */
class Walk{
 constructor(root,o={}){this.o=o;this.root=root;root.classList.add('sk-street');this.cv=document.createElement('canvas');this.cv.tabIndex=0;this.cv.setAttribute('role','application');this.cv.setAttribute('aria-label',"Πανοραμική εικόνα. Σύρε για να γυρίσεις, πάτα ένα βέλος για να προχωρήσεις.");this.go_=document.createElement('div');this.go_.className='sk-go';root.append(this.cv,this.go_);
  const touch=matchMedia('(pointer:coarse)').matches;this.s=new Street(this.cv,{base:o.base,low:o.low??(touch||(navigator.deviceMemory||8)<4)});this.dpr=touch?1.75:1.5;this.yaw=0;this.pitch=-.03;this.zoom=1;this.keys=new Set;this.vy=this.vp=0;this.on=false;this.pts=new Map;this.hands();new ResizeObserver(()=>this.size()).observe(root)}
 size(){const w=this.root.clientWidth,h=this.root.clientHeight;if(!w)return;let k=Math.min(devicePixelRatio||1,this.dpr);k=Math.min(k,Math.sqrt((this.s.low?1.5e6:3.4e6)/(w*h)));this.cv.width=Math.max(2,Math.round(w*k));this.cv.height=Math.max(2,Math.round(h*k));this.wake()}
 fov(){const a=this.root.clientWidth/Math.max(1,this.root.clientHeight),v=a<.8?74:a<1.3?66:a>2.2?50:58;return 2*Math.atan(Math.tan(v*D/2)/this.zoom)}
 async enter(id,yaw){this.on=true;this.id=null;this.trip=null;this.size();await this.s.load(id);if(!this.on)return;this.id=id;const n=this.n=this.s.N.get(id);this.yaw=yaw??n.y*D;this.zoom=1;this.pitch=this.level(n);this.vy=this.vp=0;this.ready();this.wake();this.cv.focus({preventScroll:true})}
 /* από τη γωνία της εικόνας στον ορίζοντα και πίσω, με οδηγό τους δρόμους που ξέρουμε πού βγάζουν */
 pair(n,f,v){let m=9,o=[0,0];for(const [b,a] of n.go){const q=this.s.N.get(b).p,h=Math.atan2(q[0]-n.p[0],n.p[1]-q[1]),d=Math.abs(wrap((f?h:a*D)-v));if(d<m){m=d;o=[h,a*D]}}return o}
 heading(id,a){const [h,g]=this.pair(this.s.N.get(id),0,a);return wrap(h+a-g)}
 shown(id,h){const [t,g]=this.pair(this.s.N.get(id),1,h);return wrap(g+h-t)}
 /* πού βρίσκεσαι τώρα στο χωριό, σε μέτρα */
 where(){const r=this.trip,n=this.n;if(!n)return null;if(!r)return {x:n.p[0],z:n.p[1],h:this.heading(n.id,this.yaw)};const u=clamp(r.t/r.T,0,1),e=u*u*(3-2*u),b=this.s.N.get(r.b),h=this.heading(r.a,this.yaw),k=this.heading(r.b,r.tb+this.yaw-r.ta+r.turn*ss(.22,1,u));return {x:n.p[0]+(b.p[0]-n.p[0])*e,z:n.p[1]+(b.p[1]-n.p[1])*e,h:h+wrap(k-h)*e}}
 level(n){return Math.max(-.03,Math.min(.16,Math.atan(n.tb)+this.fov()/2-.015))}
 leave(){this.on=false;this.trip=null;this.keys.clear();cancelAnimationFrame(this.raf);this.raf=0}
 ready(){const n=this.n;this.s.sharp(n.id,this.yaw);for(const [b] of n.go)this.s.load(b).catch(()=>{});this.s.trim(new Set([n.id,...n.go.map(g=>g[0])]));clearTimeout(this.tm);this.tm=setTimeout(()=>{for(const [b,a] of n.go)if(this.on&&this.id===n.id)this.s.sharp(b,a*D)},900);
  this.ar=[...n.go.map(([b,a])=>({to:b,a:a*D}))];if(n.out!=null&&this.o.out)this.ar.push({to:null,a:n.out*D});this.go_.replaceChildren(...this.ar.map(q=>{const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','Προχώρα');b.onclick=()=>this.move(q);b.onpointerenter=b.onfocus=()=>{q.hot=true;this.wake()};b.onpointerleave=b.onblur=()=>{q.hot=false;this.wake()};q.b=b;return b}));this.t0=performance.now();this.o.at&&this.o.at(n.id)}
 /* προχωράμε: η μία φωτογραφία φεύγει προς τα πίσω, η άλλη έρχεται, με το βάθος τους */
 async move(q,chain){if(!q||this.trip||!this.id)return;if(q.to==null){this.o.out(this.id,this.yaw-q.a);return}const a=this.id,b=q.to;this.wait=true;try{await this.s.load(b)}catch(e){this.wait=false;return}this.wait=false;if(!this.on||this.id!==a)return;this.s.sharp(b,q.a);const A=this.n,B=this.s.N.get(b),back=B.go.find(g=>g[0]===a)[1]*D,L=clamp(Math.hypot(A.p[0]-B.p[0],A.p[1]-B.p[1]),6,34);
  const da=Math.min(L*.5,this.s.free(a,q.a)*.52,10),db=Math.min(L*.5,this.s.free(b,back)*.52,10),tb=back+Math.PI;
  /* αν κοιτάς μπροστά, στην άφιξη κοιτάς εκεί που συνεχίζει ο δρόμος */
  let turn=0;const be=wrap(this.yaw-q.a);if(Math.abs(be)<.9){let m=2.1;for(const g of B.go)if(g[0]!==a){const d=wrap(g[1]*D-tb);if(Math.abs(d)<m){m=Math.abs(d);turn=d-be*.6}}if(m>2)turn=0}this.trip={a,b,ta:q.a,tb,turn,p0:this.pitch,p1:Math.abs(be)<.9?this.level(B):this.pitch,da,db,t:0,T:calm?.01:clamp(.95+L*.042,1.15,2.1),beta:0,chain};for(const x of this.ar)x.hot=false;this.go_.replaceChildren();this.wake()}
 ahead(back){const y=this.yaw+(back?Math.PI:0);let b=null,m=1.25;for(const q of this.ar||[]){const d=Math.abs(wrap(q.a-y));if(d<m){m=d;b=q}}return b}
 wake(){if(this.on&&!this.raf){this.last=performance.now();this.raf=requestAnimationFrame(t=>this.frame(t))}}
 frame(t){this.raf=0;if(!this.on)return;const dt=clamp((t-this.last)/1000,0,.06);this.last=t;let busy=false;const K=this.keys,f=this.fov();
  const tn=(K.has('ArrowRight')||K.has('KeyD')?1:0)-(K.has('ArrowLeft')||K.has('KeyA')?1:0);if(tn){this.vy+=(tn*1.5-this.vy)*(1-Math.exp(-dt*8))}
  if(!this.drag){if(!tn){this.vy*=Math.exp(-dt*(4.2));this.vp*=Math.exp(-dt*6)}this.yaw+=this.vy*dt;this.pitch+=this.vp*dt;if(Math.abs(this.vy)+Math.abs(this.vp)>.002)busy=true;else this.vy=this.vp=0}
  this.pitch=clamp(this.pitch,-1.15,1.2);
  if(this.trip){busy=true;const r=this.trip;r.t+=dt;const u=clamp(r.t/r.T,0,1),e=u*u*(3-2*u),w=ss(.32,.70,u),be=this.yaw-r.ta+r.turn*ss(.22,1,u),ea=r.da*e,eb=-r.db*(1-e);this.s.draw({id:r.a,yaw:this.yaw,x:Math.sin(r.ta)*ea,z:-Math.cos(r.ta)*ea},{id:r.b,yaw:r.tb+be,x:Math.sin(r.tb)*eb,z:-Math.cos(r.tb)*eb},w,this.pitch,f);this.pitch+=(r.p1-r.p0)*(ss(0,1,u)-(r.pe||0));r.pe=ss(0,1,u);if(u>=1){this.yaw=wrap(r.tb+be);this.trip=null;this.id=r.b;this.n=this.s.N.get(r.b);this.ready();if(this.fwd)this.move(this.ahead(this.fwd<0))}}
  else if(this.id){const k=ss(0,.35,(t-this.t0)/1000);if(k<1)busy=true;for(const q of this.ar){q.r=3.5;q.s=.62;q.k=k*.94;}this.s.draw({id:this.id,yaw:this.yaw,x:0,z:0},null,0,this.pitch,f,this.ar);this.place(f)}
  if(busy||this.s.dirty||this.drag)this.wake();else this.idle||(this.idle=setTimeout(()=>{this.idle=0;if(this.s.dirty)this.wake()},160))}
 place(f){const W=this.root.clientWidth,H=this.root.clientHeight,M=this.s.view(this.yaw,this.pitch,f,0,0);for(const q of this.ar){const X=Math.sin(q.a)*q.r,Y=-1.46,Z=-Math.cos(q.a)*q.r,w=M[3]*X+M[7]*Y+M[11]*Z+M[15],x=(M[0]*X+M[4]*Y+M[8]*Z+M[12])/w,y=(M[1]*X+M[5]*Y+M[9]*Z+M[13])/w,ok=w>.2&&Math.abs(x)<1.15&&y>-1.25;q.b.style.visibility=ok?'':'hidden';if(ok)q.b.style.transform='translate('+((x*.5+.5)*W).toFixed(1)+'px,'+((.5-y*.5)*H).toFixed(1)+'px)'}}
 hands(){const c=this.cv;let lx,ly,lt,far,pin=0;
  c.addEventListener('pointerdown',e=>{if(e.button>0)return;c.setPointerCapture(e.pointerId);this.pts.set(e.pointerId,[e.clientX,e.clientY]);this.vy=this.vp=0;lx=e.clientX;ly=e.clientY;lt=e.timeStamp;far=0;pin=0;this.drag=true;this.o.touch&&this.o.touch();c.classList.add('drag');this.wake()});
  c.addEventListener('pointermove',e=>{if(!this.pts.has(e.pointerId))return;this.pts.set(e.pointerId,[e.clientX,e.clientY]);if(this.pts.size===2){const [a,b]=[...this.pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin)this.zoom=clamp(this.zoom*d/pin,.8,3);pin=d;far=99;lx=e.clientX;ly=e.clientY;return}const dx=e.clientX-lx,dy=e.clientY-ly,dt=Math.max(4,e.timeStamp-lt)/1000,k=this.fov()/this.root.clientHeight;lx=e.clientX;ly=e.clientY;lt=e.timeStamp;far+=Math.abs(dx)+Math.abs(dy);this.yaw-=dx*k;this.pitch=clamp(this.pitch+dy*k,-1.15,1.2);this.vy=this.vy*.5-dx*k/dt*.5;this.vp=this.vp*.5+dy*k/dt*.5});
  const up=e=>{if(!this.pts.delete(e.pointerId)||this.pts.size)return;this.drag=false;c.classList.remove('drag');if(e.timeStamp-lt>70)this.vy=this.vp=0;this.vy=clamp(this.vy,-6,6);this.vp=clamp(this.vp,-4,4);if(far<7&&e.type==='pointerup'&&!this.trip&&this.id){const W=this.root.clientWidth,H=this.root.clientHeight,f=this.fov(),x=(e.clientX-c.getBoundingClientRect().left)/W*2-1,a=this.yaw+Math.atan(x*Math.tan(f/2)*W/H),y0=this.yaw;this.yaw=a;const q=this.ahead();this.yaw=y0;if(q)this.move(q)}this.wake()};
  c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
  c.addEventListener('wheel',e=>{e.preventDefault();this.zoom=clamp(this.zoom*Math.exp(-e.deltaY*(e.deltaMode?.04:.0012)),.8,3);this.wake()},{passive:false});
  addEventListener('keydown',e=>{if(!this.on||e.ctrlKey||e.metaKey||e.altKey)return;const k=e.code;if(/^Arrow|^Key[WASD]$/.test(k)){e.preventDefault();this.o.touch&&this.o.touch();this.keys.add(k);if(k==='ArrowUp'||k==='KeyW'){this.fwd=1;this.move(this.ahead())}else if(k==='ArrowDown'||k==='KeyS'){this.fwd=-1;this.move(this.ahead(true))}this.wake()}});
  const off=e=>{this.keys.delete(e.code);if(/^(ArrowUp|ArrowDown|KeyW|KeyS)$/.test(e.code||''))this.fwd=0};addEventListener('keyup',off);addEventListener('blur',()=>{this.keys.clear();this.fwd=0})}
}
window.SkStreet=Street;window.SkPano=Walk;
})();
