/* Η διαδρομή Άρτα - Σκαρπάρι: παίζει στην αρχή της αρχικής σελίδας. */
(()=>{'use strict';
const root=document.getElementById('flight');if(!root)return;
const $=q=>root.querySelector(q),F=window.SkFilm,D=59.8,V='?v=2',base='flight/';
const view=$('.fl-view'),canvas=$('canvas'),endPic=$('.fl-end'),arrival=$('.fl-arrival'),bPlay=$('#fl-play'),bGo=$('#fl-go'),lineBox=$('#fl-line'),ball=$('#fl-ball');
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const interp=(T,x,a=0,b=1)=>{if(x<=T[0][a])return T[0][b];for(let i=1;i<T.length;i++)if(x<=T[i][a]){const u=(x-T[i-1][a])/((T[i][a]-T[i-1][a])||1);return T[i-1][b]+(T[i][b]-T[i-1][b])*u}return T[T.length-1][b]};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection||{},thrifty=!!net.saveData||/(^|-)2g|3g/.test(net.effectiveType||'');
const able=(()=>{try{return !!window.WebGL2RenderingContext&&typeof DecompressionStream==='function'&&typeof createImageBitmap==='function'&&!!canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false})}catch{return false}})();
let detailReady,played=false,E=null,t=0,mode='idle',raf=0,last=0,seen=true,loading=null,scale=1,wantPlay=false;       // idle, load, play, pause, end, still
const rate=t=>t>=30&&t<50 ? .30 : 1+.32*ss(22,24,t)*(1-ss(45,47.5,t));

/* ---------- προφίλ διαδρομής ---------- */
const NS='http://www.w3.org/2000/svg',svg=lineBox.querySelector('svg');let segs=[],prog=0;
const el=(n,a,p=svg)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.append(e);return e};
function drawLine(){
 const W=lineBox.clientWidth,H=lineBox.clientHeight,narrow=W<620;if(!W)return;svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const foot=H-18,top=11,X=x=>6+x*(W-12),Y=h=>foot-3-(h/1500)*(foot-top-3),pts=a=>a.map(([x,h])=>X(x).toFixed(1)+','+Y(h).toFixed(1));
 const road=pts(F.road),mt=pts(F.mount),tail=[X(1).toFixed(1)+','+Y(645).toFixed(1)];
 el('path',{class:'ground',d:`M${X(0)},${foot}L${road.join('L')}L${X(F.xr)},${foot}Z`});
 const back=el('g',{});
 el('path',{class:'peak',d:`M${X(F.xr)},${foot}L${mt.join('L')}L${tail}L${X(1)},${foot}Z`});
 const ink=el('path',{class:'ink',d:`M${road.join('L')}L${mt.join('L')}L${tail}`});ink.dataset.ink=1;
 const flank=(h,side)=>{const m=F.mount;let k=0;for(let i=1;i<m.length;i++)if(m[i][1]>m[k][1])k=i;if(side<0){for(let i=k;i>0;i--)if(m[i][1]<=h)return m[i][0];return m[0][0]}for(let i=k;i<m.length;i++)if(m[i][1]<=h)return m[i][0];return m[m.length-1][0]};
 const a1=930,a2=1190,o=4,l1=X(flank(a1,-1))-o,r1=X(flank(a1,1))+o,l2=X(flank(a2,-1))-o,r2=X(flank(a2,1))+o,y1=Y(a1),y2=Y(a2),sag=Math.max(5,H*.085),ks=[X(F.xr),Y(F.mount[0][1])],vx=X(F.xv),vy=Y(645);
 const arc=(x0,y0,x1,y1,b)=>`M${x0},${y0}C${x0+(x1-x0)*.12},${y0+b*1.35} ${x0+(x1-x0)*.88},${y1+b*1.35} ${x1},${y1}`;
 const S=[[`M${road.join('L')}`,null,null,svg],[`M${ks}Q${(ks[0]+l1)/2-2},${(ks[1]+y1)/2-3} ${l1},${y1}`,28.4,30.6,svg],[arc(l1,y1,r1,y1-1,sag),30.6,34.6,svg],[arc(r1,y1-1,l2,y2,-sag*.5),34.6,38,back],[arc(l2,y2,r2,y2-1,sag*.8),38,41.8,svg],[arc(r2,y2-1,l2+(r2-l2)*.2,y2-9,-sag*.3),41.8,45.4,back],[`M${l2+(r2-l2)*.2},${y2-9}C${l2+(r2-l2)*.62},${y2-3} ${r1-6},${vy-14} ${vx},${vy}`,45.4,54.6,svg],[`M${vx},${vy}L${X(.985)},${vy}`,54.6,D,svg]];
 segs=S.map(([d,a,b,p])=>{const e=el('path',{class:'red',d},p),L=e.getTotalLength();e.style.strokeDasharray=L+' '+(L+9);e.style.strokeDashoffset=L;return {e,L,a,b,back:p===back}});
 const kept=[],put=(n,x,anchor,cls)=>{const e=el('text',{x,y:H-3,'text-anchor':anchor,class:cls||''});e.textContent=n;const b=e.getBBox();if(kept.some(k=>b.x<k[1]+9&&b.x+b.width>k[0]-9)){e.remove();return}kept.push([b.x,b.x+b.width])};
 put('Άρτα',2,'start');put('Σκαρπάρι',W-2,'end','last');for(const i of [4,2,1,5,3])put(F.towns[i][0],X(F.towns[i][1]),'middle');
 ink.style.strokeDasharray=ink.getTotalLength();ink.style.strokeDashoffset=(1-prog)*ink.getTotalLength();ink.style.transition='stroke-dashoffset .5s';place()}
function setProg(p){prog=Math.max(prog,p);const i=svg.querySelector('[data-ink]');if(i)i.style.strokeDashoffset=(1-prog)*i.getTotalLength()}
function place(){if(!segs.length)return;let pos=null,hid=false;const x0=interp(F.head,t)/F.xr;
 segs.forEach((s,i)=>{let u;if(!i){const W=lineBox.clientWidth;u=0;if(t>=28.4)u=1;else{let a=0,b=s.L;const X=6+interp(F.head,t)*(W-12);for(let k=0;k<14;k++){const m=(a+b)/2;s.e.getPointAtLength(m).x<X?a=m:b=m}u=a/s.L}}else u=clamp((t-s.a)/(s.b-s.a),0,1);
  s.e.style.strokeDashoffset=s.L*(1-u);s.e.style.visibility=u>0?'':'hidden';if(u>0||!i){pos=s.e.getPointAtLength(s.L*u);hid=s.back}});
 const k=1-.62*t/D;ball.style.transform=`translate(${pos.x.toFixed(1)}px,${pos.y.toFixed(1)}px) scale(${k.toFixed(3)}) rotate(${(t*70).toFixed(0)}deg)`;
 ball.style.opacity=hid?.38:1;lineBox.setAttribute('aria-valuenow',Math.round(t/D*100));lineBox.setAttribute('aria-valuetext',place_name(t))}
const stopAt=t=>t>=31.4&&t<47?Math.min(12,Math.floor((t-31.4)/1.2)):-1;
const overlay=document.createElementNS(NS,'svg');
overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;overflow:hidden';
overlay.setAttribute('aria-hidden','true');
const ring=el('polygon',{fill:'#ff0012','fill-opacity':'.14',stroke:'#ff1522','stroke-width':4,'stroke-linejoin':'round'},overlay);
ring.style.filter='drop-shadow(0 1px 2px #31000099)';
view.append(overlay);
const caption=document.createElement('div');caption.className='flight-name';caption.hidden=true;view.append(caption);
const place_name=t=>{if(stopAt(t)>=0)return window.skarpariStops[stopAt(t)][0];let n='Άρτα';for(const s of F.signs)if(t>=s.a)n=s.el;return t>=31.4&&t<48?'Προς το κέντρο του χωριού':n};
const timeAt=x=>{const W=lineBox.clientWidth,u=clamp((x-6)/(W-12),0,1);if(u<F.xr)return interp(F.head,u,1,0);return 28.4+(u-F.xr)/(F.xv-F.xr)*(D-28.4)};

/* ---------- πινακίδες ---------- */
const layer=$('.fl-signs'),posts=F.signs.map(s=>{const p=document.createElement('div');p.className='fl-post';p.innerHTML='<div class="fl-plate"><b></b><small lang="en"></small></div>';p.querySelector('b').textContent=s.el;p.querySelector('small').textContent=s.la;layer.append(p);return p});
function signs(){
 const idx=stopAt(t);
 caption.hidden=idx<0;
 overlay.style.display=idx<0?'none':'block';
 if(idx>=0){
 const s=window.skarpariStops[idx];
 const width=view.clientWidth,height=view.clientHeight;
 const outline=E.sights[idx].ring.map(point=>E.project(...point));
 ring.setAttribute('stroke-dasharray',idx<10&&idx!==3?'7 5':'none');ring.setAttribute('points',outline.every(Boolean)?outline.map(p=>(p[0]*width).toFixed(1)+','+(p[1]*height).toFixed(1)).join(' '):'');
 if(caption.dataset.stop!==String(idx)){caption.dataset.stop=idx;caption.innerHTML='<small>'+(idx<10&&idx!==3?'Πιθανή θέση':'Ενδεικτική θέση')+' · '+(idx+1)+' / 13</small>'+s[0]+(s[4]?'<small>'+s[4]+'</small>':'')}
 const phase=Math.abs(t-32-idx*1.2);overlay.style.opacity=1-ss(.26,.46,phase);caption.style.opacity=1-ss(.4,.59,phase)
 }
 const w=view.clientWidth,h=view.clientHeight;F.signs.forEach((s,i)=>{const p=posts[i];let on=idx<0&&t>=s.a&&t<s.b;if(on){const q=E.project(...s.p);on=!!q&&q[0]>.05&&q[0]<.95&&q[1]>.16&&q[1]<.97;if(q){const k=clamp(1.22-q[2]/14000,.72,1.12);p.style.transform=`translate(${(q[0]*w).toFixed(1)}px,${(q[1]*h).toFixed(1)}px) scale(${k.toFixed(3)})`}}p.classList.toggle('on',on)})}

/* ---------- καρέ ---------- */
const small=Math.min(screen.width,screen.height)<640||(navigator.deviceMemory||8)<4;
function size(){const w=view.clientWidth,h=view.clientHeight,r=Math.min(devicePixelRatio||1,small?2:1.6),cap=small?1.25e6:2.6e6;let k=r*Math.min(1,Math.sqrt(cap/(w*h*r*r)))*scale;const W=Math.max(2,Math.round(w*k)),H=Math.max(2,Math.round(h*k));if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;return true}return false}
const mouse=[0,0],par=[0,0];
function paint(){size();E.st.par=t>55?par.map(v=>v*ss(55,57,t)):null;E.render(t);signs();place()}
const full=()=>{if(!E)return;const k=scale;scale=1;paint();scale=k};        // a standing picture is always drawn at full sharpness
let slow=[],was=0,fixed=false,gate=[[19,'t2'],[30,'t3'],[52,'photo']];
function tick(now){raf=0;if(mode!=='play'||!seen){last=0;return}
 const dt=last?Math.min((now-last)/1000,.25):0;if(last){slow.push(now-last);if(slow.length>=18){const a=slow.slice().sort((x,y)=>x-y)[9];slow=[];if(!fixed){if(was&&a>was*.93){scale/=.84;fixed=true}else if(a>25&&scale>.42){was=a;scale*=.84}else was=0}if(a>330&&(fixed||scale<=.42)){stillEnd();return}}}
 last=now;let n=Math.min(t+dt*rate(t),D);for(const [g,x] of gate)if(!E.tex[x]&&n>g)n=g;t=n;
 if(t>=D){finish();return}paint();raf=requestAnimationFrame(tick)}
const go=()=>{if(!raf&&mode==='play'&&seen){last=0;raf=requestAnimationFrame(tick)}};
function sway(){if(mode!=='end'||!seen||scale<.7){raf=0;return}const a=mouse[0]*.085-par[0],b=mouse[1]*.045-par[1];if(Math.abs(a)+Math.abs(b)<.0006){raf=0;return}par[0]+=a*.07;par[1]+=b*.07;full();raf=requestAnimationFrame(sway)}
view.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||calm)return;const r=view.getBoundingClientRect();mouse[0]=((e.clientX-r.left)/r.width-.5)*2;mouse[1]=-((e.clientY-r.top)/r.height-.5)*2;if(mode==='end'&&!raf)raf=requestAnimationFrame(sway)});

/* ---------- καταστάσεις ---------- */
const ICON={pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h4v14H3zM9 1h4v14H9z"/></svg>',play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l11 7-11 7z"/></svg>',again:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2a6 6 0 1 1-5.7 4.1l1.9.6A4 4 0 1 0 8 4v2.6L3.900 3.300 8 0z"/></svg>'};
const aerial=$('#aerial'),frame=aerial.querySelector('iframe');
function satellite(mode){
 aerial.classList.toggle('photo-only',mode==='photo');
 for(const b of aerial.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.map===mode));
 if(mode!=='photo'&&frame.getAttribute('src')!==frame.dataset[mode])frame.src=frame.dataset[mode]
}
for(const b of aerial.querySelectorAll('button'))b.onclick=()=>satellite(b.dataset.map);
document.getElementById('see-village').onclick=()=>{wantPlay=false;stillEnd();satellite('village');root.scrollIntoView({block:'start'})};
function ui(){const end=mode==='end'||mode==='still';aerial.hidden=!end;if(end)satellite('village');bPlay.innerHTML=mode==='play'?ICON.pause+'<span>Παύση</span>':end?(able?ICON.again+'<span>'+(played?'Ξανά από την Άρτα':'Δες τη διαδρομή')+'</span>':''):mode==='load'?'<span>Φορτώνει</span>':ICON.play+`<span>${t>0?'Συνέχεια':'Ξεκίνα τη διαδρομή'}</span>`;bPlay.disabled=mode==='load';bPlay.hidden=mode==='still'&&!able;
 bGo.textContent=end?'Μπες στο χωριό':'Παράλειψη';bGo.classList.toggle('arrived',end);arrival.classList.toggle('on',end||t>55.6);root.dataset.mode=mode}
function finish(){t=D;mode='end';cancelAnimationFrame(raf);raf=0;full();ui()}
function stillEnd(){overlay.style.display='none';caption.hidden=true;cancelAnimationFrame(raf);raf=0;mode='still';t=D;endPic.src=endPic.src||base+'photo.webp'+V;endPic.hidden=false;requestAnimationFrame(()=>endPic.classList.add('on'));posts.forEach(p=>p.classList.remove('on'));setProg(1);place();ui()}
async function load(){if(loading)return loading;mode='load';ui();return loading=(async()=>{
 E=await SkFlight.boot(canvas,{base,v:V});setProg(.45);canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();E=null;loading=null;stillEnd()},{once:true});
 const half=small||E.gl.getParameter(E.gl.MAX_TEXTURE_SIZE)<4096,pic=(n,o={})=>E.pic(n,n+'.webp',{half:half&&!o.full,...o});
 let k=0;const first=[pic('t4'),pic('t0'),pic('t1'),pic('td',{wrap:true,full:true}),pic('sky',{wx:true,mip:false}),pic('trees',{full:true}),pic('atlas')].map(p=>p.then(()=>setProg(.45+.55*++k/7)));
 await Promise.all(first);
 const fetchDetail=async n=>{try{await pic(n)}catch{await pic(n)}};
 detailReady=fetchDetail('t2').then(()=>fetchDetail('t3'));
 detailReady.then(()=>fetchDetail('photo')).catch(()=>{gate=[]});
 size();E.render(t);canvas.classList.add('on')})().catch(e=>{console.warn('flight',e);loading=null;E=null;stillEnd();throw e})}
async function play(){if(!able){stillEnd();return}wantPlay=true;try{await load()}catch{return}if(!wantPlay)return;if(t>=D){t=0;par[0]=par[1]=0}endPic.classList.remove('on');mode='play';played=true;slow=[];ui();go()}
function pause(){wantPlay=false;if(mode==='play'){mode='pause';full();ui()}}
function seek(x){t=clamp(x,0,D);if(!E){if(mode!=='load')play();return}const was=mode;for(const [g,n] of gate)if(!E.tex[n]&&t>g)t=g;if(t>=D-.02){finish();return}if(was==='end'||was==='still'){endPic.classList.remove('on');mode='pause'}paint();ui()}
const jumpStop=document.getElementById('view-stop');
if(jumpStop){
 const earthLink=document.createElement('a');
 earthLink.target='_blank';earthLink.rel='noopener';earthLink.hidden=true;
 jumpStop.parentElement.after(earthLink);
 function earthView(j){
  earthLink.href=window.skarpariEarth(j);
  earthLink.textContent=window.skarpariStops[j][0]+' · Άνοιγμα στο Google Earth 3D ↗';
  earthLink.style.cssText='display:block;background:#e6ede7;color:#153e37;padding:12px;text-align:center;text-decoration:underline';
  earthLink.hidden=false
 }
 if(!able)jumpStop.parentElement.firstChild.textContent='Θέα 3D στο Google Earth ';

 window.skarpariStops.forEach(([name],i)=>jumpStop.add(new Option((i+1)+'. '+name,i)));
 jumpStop.parentElement.hidden=false;
 jumpStop.onchange=async()=>{
  if(jumpStop.value==='')return;
  const j=Number(jumpStop.value);
  earthView(j);
  if(!able)return;
  jumpStop.value='';jumpStop.disabled=true;
  root.scrollIntoView({block:'start',behavior:'instant'});
  pause();cancelAnimationFrame(raf);raf=0;mode='load';ui();
  try{
   await load();await detailReady;
   if(!E)return;
   endPic.classList.remove('on');mode='pause';played=true;scale=1;
   t=32+1.2*j;full();ui()
  }catch{stillEnd();earthLink.scrollIntoView({block:'center'})}finally{jumpStop.disabled=false}
 }
}
bPlay.onclick=()=>mode==='play'?pause():play();
bGo.onclick=()=>{if(mode==='end'||mode==='still'){const m=document.getElementById('mast');scrollTo({top:root.getBoundingClientRect().bottom+scrollY-(m?m.offsetHeight:0),behavior:calm?'instant':'smooth'});return}
 wantPlay=false;if(E&&E.tex.photo)finish();else stillEnd()};
let drag=false;lineBox.addEventListener('pointerdown',e=>{if(e.button)return;drag=mode==='play'?'play':'hold';lineBox.setPointerCapture(e.pointerId);if(mode==='play'){mode='pause'}seek(timeAt(e.clientX-lineBox.getBoundingClientRect().left))});
lineBox.addEventListener('pointermove',e=>{if(drag&&E)seek(timeAt(e.clientX-lineBox.getBoundingClientRect().left))});
const drop=()=>{if(drag==='play'&&mode==='pause')play();else if(drag&&E&&mode!=='still')full();drag=false};lineBox.addEventListener('pointerup',drop);lineBox.addEventListener('pointercancel',drop);
lineBox.addEventListener('keydown',e=>{const d={ArrowRight:2,ArrowUp:2,ArrowLeft:-2,ArrowDown:-2,PageUp:8,PageDown:-8}[e.key];if(d){e.preventDefault();seek(t+d)}else if(e.key==='Home'){e.preventDefault();seek(0)}else if(e.key==='End'){e.preventDefault();seek(D)}else if(e.key===' '||e.key==='Enter'){e.preventDefault();bPlay.click()}});
new IntersectionObserver(es=>{seen=es[es.length-1].intersectionRatio>.12;if(seen)go()},{threshold:[0,.12,.3]}).observe(view);
document.addEventListener('visibilitychange',()=>{if(document.hidden){seen=false}else{const r=view.getBoundingClientRect();seen=r.bottom>40&&r.height>0;go()}});
let rz=0;const rs=new ResizeObserver(()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{drawLine();if(E&&mode!=='play'&&view.clientWidth&&t<=D&&mode!=='still')full()})});rs.observe(view);rs.observe(lineBox);
drawLine();ui();
const direct=location.hash.length>1&&document.getElementById(location.hash.slice(1));
if(!able||calm||thrifty)stillEnd();else if(direct){let once=new IntersectionObserver(es=>{if(es.some(x=>x.intersectionRatio>.6)&&mode==='idle'){once.disconnect();play()}},{threshold:.6});setTimeout(()=>once.observe(view),2500)}else play();
window.SkFlightPlayer={seek,play,pause,get t(){return t},get mode(){return mode},get E(){return E}};
})();
