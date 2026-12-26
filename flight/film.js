/* Η διαδρομή Άρτα - Σκαρπάρι: βίντεο σε κομμάτια, με τη γραμμή του δρόμου και τις πινακίδες επάνω του. */
(()=>{'use strict';
const root=document.getElementById('flight');if(!root)return;
const $=q=>root.querySelector(q),F=window.SkFilm,D=F.D,base='flight/',V='?v=6';
const view=$('.fl-view'),film=$('video'),endPic=$('.fl-end'),arrival=$('.fl-arrival'),bPlay=$('#fl-play'),bGo=$('#fl-go'),lineBox=$('#fl-line'),ball=$('#fl-ball');
const clamp=(x,a,b)=>Math.min(Math.max(x,a),b),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const interp=(T,x,a=0,b=1)=>{if(x<=T[0][a])return T[0][b];for(let i=1;i<T.length;i++)if(x<=T[i][a]){const u=(x-T[i-1][a])/((T[i][a]-T[i-1][a])||1);return T[i-1][b]+(T[i][b]-T[i-1][b])*u}return T[T.length-1][b]};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,net=navigator.connection||{},thrifty=!!net.saveData||/2g/.test(net.effectiveType||'');
let played=false,t=0,mode='idle',raf=0,seen=false,wantPlay=false,source=null,waiting=false;       // idle, load, play, pause, end, still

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
 const S=[[`M${road.join('L')}`,null,null,svg],[`M${ks}Q${(ks[0]+l1)/2-2},${(ks[1]+y1)/2-3} ${l1},${y1}`,24.8,26.8,svg],[arc(l1,y1,r1,y1-1,sag),26.8,30.6,svg],[arc(r1,y1-1,l2,y2,-sag*.5),30.6,34.2,back],[arc(l2,y2,r2,y2-1,sag*.8),34.2,38,svg],[arc(r2,y2-1,l2+(r2-l2)*.2,y2-9,-sag*.3),38,41.4,back],[`M${l2+(r2-l2)*.2},${y2-9}C${l2+(r2-l2)*.62},${y2-3} ${r1-6},${vy-14} ${vx},${vy}`,41.4,65.9,svg],[`M${vx},${vy}L${X(.985)},${vy}`,65.9,D,svg]];
 segs=S.map(([d,a,b,p])=>{const e=el('path',{class:'red',d},p),L=e.getTotalLength();e.style.strokeDasharray=L+' '+(L+9);e.style.strokeDashoffset=L;return {e,L,a,b,back:p===back}});
 const kept=[],put=(n,x,anchor,cls)=>{const e=el('text',{x,y:H-3,'text-anchor':anchor,class:cls||''});e.textContent=n;const b=e.getBBox();if(kept.some(k=>b.x<k[1]+9&&b.x+b.width>k[0]-9)){e.remove();return}kept.push([b.x,b.x+b.width])};
 put('Άρτα',2,'start');put('Σκαρπάρι',W-2,'end','last');for(const i of [4,2,1,5,3])put(F.towns[i][0],X(F.towns[i][1]),'middle');
 ink.style.strokeDasharray=ink.getTotalLength();ink.style.strokeDashoffset=(1-prog)*ink.getTotalLength();ink.style.transition='stroke-dashoffset .5s';place()}
function setProg(p){prog=Math.max(prog,p);const i=svg.querySelector('[data-ink]');if(i)i.style.strokeDashoffset=(1-prog)*i.getTotalLength()}
function place(){if(!segs.length)return;let pos=null,hid=false;const x0=interp(F.head,t)/F.xr;
 segs.forEach((s,i)=>{let u;if(!i){const W=lineBox.clientWidth;u=0;if(t>=24.8)u=1;else{let a=0,b=s.L;const X=6+interp(F.head,t)*(W-12);for(let k=0;k<14;k++){const m=(a+b)/2;s.e.getPointAtLength(m).x<X?a=m:b=m}u=a/s.L}}else u=clamp((t-s.a)/(s.b-s.a),0,1);
  s.e.style.strokeDashoffset=s.L*(1-u);s.e.style.visibility=u>0?'':'hidden';if(u>0||!i){pos=s.e.getPointAtLength(s.L*u);hid=s.back}});
 const k=1-.62*t/D;ball.style.transform=`translate(${pos.x.toFixed(1)}px,${pos.y.toFixed(1)}px) scale(${k.toFixed(3)}) rotate(${(t*70).toFixed(0)}deg)`;
 ball.style.opacity=hid?.38:1;lineBox.setAttribute('aria-valuenow',Math.round(t/D*100));lineBox.setAttribute('aria-valuetext',place_name(t))}
const place_name=t=>{let n='Άρτα';for(const s of F.signs)if(t>=s.a)n=s.el;return t>=27.8&&t<46.5?'Γύρω από το βουνό':t>=46.5&&t<51.2?'Το τούνελ':t>=51.2?'Σκαρπάρι':n};
const timeAt=x=>{const W=lineBox.clientWidth,u=clamp((x-6)/(W-12),0,1);if(u<F.xr)return interp(F.head,u,1,0);return Math.min(D,24.8+(u-F.xr)/(F.xv-F.xr)*(D-24.8))};

/* ---------- πινακίδες ---------- */
const layer=$('.fl-signs'),posts=F.signs.map(s=>{const p=document.createElement('div');p.className='fl-post';p.innerHTML='<div class="fl-plate"><b></b><small lang="en"></small></div>';p.querySelector('b').textContent=s.el;p.querySelector('small').textContent=s.la;layer.append(p);return p});
const TE=74.4;let shift=.5,rise=.5;
function frame(){ /* σε στενή οθόνη το κάδρο γέρνει προς τη βρύση στο τέλος, σε χαμηλή ακολουθεί τον αετό */
 const w=view.clientWidth,h=view.clientHeight,k=Math.max(w/1440,h/720),x=w<h?.5-.2*ss(TE-2.5,TE+1.5,t):.5,q=Math.min(1,h/(720*k)),y=q>.985?.5:clamp((interp(F.cy,t)-.5*q)/(1-q),0,1)*(1-ss(TE-3.5,TE,t))+.55*ss(TE-3.5,TE,t);if(x!==shift||Math.abs(y-rise)>.0004){shift=x;rise=y;film.style.objectPosition=(x*100).toFixed(2)+'% '+(y*100).toFixed(2)+'%'}
 return {w,h,W:1440*k,H:720*k,x:(w-1440*k)*shift,y:(h-720*k)*rise}}
function signs(){const f=frame();F.signs.forEach((s,i)=>{const p=posts[i];let on=t>=s.a&&t<s.b&&mode!=='still';if(on){const q=(t-s.a)*10,n=s.k.length/3,j=Math.min(Math.floor(q),n-1),g=q-j,m=Math.min(j+1,n-1),v=[0,1,2].map(e=>s.k[j*3+e]*(1-g)+s.k[m*3+e]*g),X=f.x+v[0]*f.W,Y=f.y+v[1]*f.H;on=s.k[j*3]>=0&&s.k[m*3]>=0&&X>f.w*.05&&X<f.w*.95&&Y>f.h*.16&&Y<f.h*.98;p.style.transform=`translate(${X.toFixed(1)}px,${Y.toFixed(1)}px) scale(${v[2].toFixed(3)})`}p.classList.toggle('on',on)})}

/* ---------- το βίντεο ---------- */
const MS=window.ManagedMediaSource||window.MediaSource,small=Math.min(screen.width,screen.height)<640,mime=c=>'video/mp4; codecs="'+c+'"';
async function choose(){
 const A=F.video.a,H=F.video.h;
 if(!small&&!(net.downlink<7)&&window.MediaSource&&MediaSource.isTypeSupported(mime(A.c))){let ok=true;try{const i=await navigator.mediaCapabilities.decodingInfo({type:'media-source',video:{contentType:mime(A.c),width:1440,height:720,bitrate:A.b,framerate:30}});ok=i.supported&&i.smooth}catch{}if(ok)return ['ms',A]}
 if(!window.MediaSource&&film.canPlayType('application/vnd.apple.mpegurl'))return ['hls',H];
 if(MS&&MS.isTypeSupported(mime(H.c)))return ['ms',H];
 if(film.canPlayType('application/vnd.apple.mpegurl'))return ['hls',H];
 return ['blob',H]
}
const url=(S,n)=>base+'film/'+S.p+n+V,grab=async u=>{for(let k=0;;k++)try{const r=await fetch(u);if(!r.ok)throw Error(r.status);return await r.arrayBuffer()}catch(e){if(k>2)throw e;await new Promise(f=>setTimeout(f,700*(k+1)))}};
async function open(){
 const [how,S]=await choose(),names=S.t.map((_,i)=>String(i).padStart(2,'0')+'.m4s');
 if(how==='hls'){film.src=url(S,'.m3u8');return {S,how}}
 if(how==='blob'){const parts=[await grab(url(S,'init.mp4'))];for(const n of names){parts.push(await grab(url(S,n)));setProg(parts.length/names.length)}film.src=URL.createObjectURL(new Blob(parts,{type:'video/mp4'}));return {S,how}}
 const ms=new MS(),have=new Set();film.disableRemotePlayback=true;film.src=URL.createObjectURL(ms);await new Promise(f=>ms.addEventListener('sourceopen',f,{once:true}));
 const sb=ms.addSourceBuffer(mime(S.c)),put=b=>new Promise((ok,no)=>{const a=()=>{sb.removeEventListener('error',e);ok()},e=()=>{sb.removeEventListener('updateend',a);no(Error('append'))};sb.addEventListener('updateend',a,{once:true});sb.addEventListener('error',e,{once:true});try{sb.appendBuffer(b)}catch(x){sb.removeEventListener('updateend',a);sb.removeEventListener('error',e);no(x)}});
 ms.duration=D;await put(await grab(url(S,'init.mp4')));
 const at=x=>{let i=0;while(i<S.t.length-1&&S.t[i+1]<=x+.001)i++;return i};let busy=false,failed=false;
 const feed=async()=>{if(busy||failed)return;busy=true;try{for(;;){const c=at(film.currentTime);let n=-1;for(let i=c;i<S.t.length&&S.t[i]<film.currentTime+(mode==='play'?32:9);i++)if(!have.has(i)){n=i;break}if(n<0)break;
   const b=await grab(url(S,names[n]));for(let k=0;;k++)try{await put(b);break}catch(e){if(k||e.name!=='QuotaExceededError')throw e;const lo=S.t[Math.max(0,at(film.currentTime)-1)];if(lo>1){for(let i=0;i<S.t.length;i++)if((S.t[i+1]||D)<=lo+.01)have.delete(i);await new Promise(f=>{sb.addEventListener('updateend',f,{once:true});sb.remove(0,lo)})}}
   have.add(n);setProg(have.size/S.t.length);if(have.size===S.t.length&&ms.readyState==='open'&&!sb.updating)ms.endOfStream()}}catch(e){console.warn('film',e);failed=true;if(!have.has(at(film.currentTime)))stillEnd()}busy=false};
 return {S,how,feed}
}

/* ---------- καταστάσεις ---------- */
const ICON={pause:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1h4v14H3zM9 1h4v14H9z"/></svg>',play:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 1l11 7-11 7z"/></svg>',again:'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2a6 6 0 1 1-5.7 4.1l1.9.6A4 4 0 1 0 8 4v2.6L3.900 3.300 8 0z"/></svg>'};
function ui(){const end=mode==='end'||mode==='still',wait=mode==='load'||(mode==='play'&&waiting);bPlay.innerHTML=wait?'<span>Φορτώνει</span>':mode==='play'?ICON.pause+'<span>Παύση</span>':end?ICON.again+'<span>'+(played?'Ξανά από την Άρτα':'Δες τη διαδρομή')+'</span>':ICON.play+`<span>${t>.2?'Συνέχεια':'Ξεκίνα τη διαδρομή'}</span>`;
 bGo.textContent=end?'Μπες στο χωριό':'Παράλειψη';bGo.classList.toggle('arrived',end);arrival.classList.toggle('on',end||t>TE+2.6);root.dataset.mode=mode}
function show(){signs();place()}
function tick(){raf=0;if(mode!=='play')return;t=clamp(film.currentTime,0,D);if(source&&source.feed)source.feed();if(film.ended||t>=D-.14){finish();return}if(t>TE+2.6&&!arrival.classList.contains('on'))ui();show();raf=requestAnimationFrame(tick)}
const run=()=>{if(!raf&&mode==='play')raf=requestAnimationFrame(tick)};
function picture(on){if(on){endPic.src=endPic.src||base+'square.webp?v=5';endPic.hidden=false}requestAnimationFrame(()=>endPic.classList.toggle('on',on))}
function finish(){film.pause();t=D;mode='end';cancelAnimationFrame(raf);raf=0;show();ui()}
function stillEnd(){film.pause();cancelAnimationFrame(raf);raf=0;mode='still';t=D;picture(true);setProg(1);show();ui()}
async function load(){if(!source){mode='load';ui();try{source=await open()}catch(e){console.warn('film',e);source=null;stillEnd();throw e}}return source}
async function play(){wantPlay=true;try{await load()}catch{return}if(!wantPlay)return;
 if(t>=D-.06||mode==='end'||mode==='still'){t=0;film.currentTime=0}picture(false);mode='play';played=true;ui();if(source.feed)source.feed();
 if(!seen){run();return}try{await film.play();film.classList.add('on')}catch(e){if(mode==='play'&&e.name!=='AbortError'){mode='pause';ui()}}run()}
function pause(){wantPlay=false;if(mode==='play'){film.pause();mode='pause';ui()}}
async function seek(x){t=clamp(x,0,D);if(t>=D-.06){skip();return}try{await load()}catch{return}if(mode!=='play'){picture(false);mode='pause'}film.classList.add('on');film.currentTime=t;if(source.feed)source.feed();show();ui()}
function skip(){wantPlay=false;film.pause();cancelAnimationFrame(raf);raf=0;t=D;mode='end';picture(true);show();ui()}
film.addEventListener('waiting',()=>{if(mode==='play'&&film.currentTime>D-.4){finish();return}waiting=true;setTimeout(()=>{if(waiting)ui()},350)});for(const e of ['playing','seeked','canplay'])film.addEventListener(e,()=>{if(waiting){waiting=false;ui()}if(film.readyState>1)film.classList.add('on')});
film.addEventListener('ended',()=>{if(mode==='play')finish()});film.addEventListener('error',()=>{if(source&&mode!=='still'){source=null;stillEnd()}});
bPlay.onclick=()=>mode==='play'?pause():play();
bGo.onclick=()=>{if(mode==='end'||mode==='still'){const m=document.getElementById('mast');scrollTo({top:root.getBoundingClientRect().bottom+scrollY-(m?m.offsetHeight:0),behavior:calm?'instant':'smooth'});return}skip()};
let drag=false,due=0;const point=e=>timeAt(e.clientX-lineBox.getBoundingClientRect().left);
lineBox.addEventListener('pointerdown',e=>{if(e.button)return;drag=mode==='play'?'play':'hold';lineBox.setPointerCapture(e.pointerId);if(mode==='play'){film.pause();mode='pause'}seek(point(e))});
lineBox.addEventListener('pointermove',e=>{if(!drag||mode==='end')return;t=clamp(point(e),0,D-.1);place();clearTimeout(due);due=setTimeout(()=>drag&&seek(t),70)});
const drop=()=>{clearTimeout(due);const d=drag;drag=false;if(d&&mode==='pause'){film.currentTime=t;if(d==='play')play();else seek(t)}};lineBox.addEventListener('pointerup',drop);lineBox.addEventListener('pointercancel',drop);
lineBox.addEventListener('keydown',e=>{const d={ArrowRight:2,ArrowUp:2,ArrowLeft:-2,ArrowDown:-2,PageUp:8,PageDown:-8}[e.key];if(d){e.preventDefault();seek(t+d)}else if(e.key==='Home'){e.preventDefault();seek(0)}else if(e.key==='End'){e.preventDefault();skip()}else if(e.key===' '||e.key==='Enter'){e.preventDefault();bPlay.click()}});
let auto=!(calm||thrifty);if(!auto)stillEnd();
const sight=on=>{seen=on;if(on&&auto&&mode==='idle'){auto=false;play()}else if(mode==='play'){on?film.play().then(run).catch(()=>{}):film.pause()}};
new IntersectionObserver(es=>{const r=es[es.length-1].intersectionRatio;if(r>.35!==seen&&(r>.35||r<.12))sight(r>.35)},{threshold:[0,.12,.36,.6]}).observe(view);
document.addEventListener('visibilitychange',()=>{if(mode==='play'&&seen)document.hidden?film.pause():film.play().then(run).catch(()=>{})});
let rz=0;const rs=new ResizeObserver(()=>{cancelAnimationFrame(rz);rz=requestAnimationFrame(()=>{drawLine();signs()})});rs.observe(view);rs.observe(lineBox);
drawLine();ui();
window.SkFlightPlayer={seek,play,pause,skip,get t(){return t},get mode(){return mode},get source(){return source&&[source.how,source.S.p]}};
})();
