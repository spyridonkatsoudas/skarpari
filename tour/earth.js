/* Το Σκαρπάρι από ψηλά: δορυφορικός χάρτης με ανάγλυφο, κάθε σημάδι ανοίγει την πανοραμική που τραβήχτηκε εκεί */
const $=id=>document.getElementById(id),photos=window.SkPhotos,root=$('earth'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOME={center:[21.26335,39.41600],zoom:17.4,pitch:56,bearing:-28},small=innerWidth<700;
if(small)HOME.zoom=16.6;
let map,marks=[],current=-1,flying=false;

/* ---------- η φωτογραφία ---------- */
const box=$('photo'),stage=$('stage'),soft=$('soft'),sharp=$('sharp');
const view={x:0,y:0,s:1,w:1,h:1,fit:1,fill:1,max:2};
const FIT='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M2.5 7h15v6h-15z"/></svg><span>Όλη<i> η φωτογραφία</i></span>',FILL='<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3.5 7.5v-4h4m5 0h4v4m0 5v4h-4m-5 0h-4v-4"/></svg><span>Πιο κοντά</span>';
function draw(){
 const W=stage.clientWidth,H=stage.clientHeight,w=view.w*view.s,h=view.h*view.s;
 view.x=w<=W?(W-w)/2:Math.min(0,Math.max(W-w,view.x));view.y=h<=H?(H-h)/2:Math.min(0,Math.max(H-h,view.y));
 for(const i of [soft,sharp])i.style.transform='translate('+view.x+'px,'+view.y+'px) scale('+view.s+')';
 const all=view.s<=view.fit*1.02;if($('fit').dataset.all!==String(all)){$('fit').dataset.all=all;$('fit').innerHTML=all?FILL:FIT;$('fit').title=all?'Πιο κοντά':'Όλη η φωτογραφία'}
}
function measure(){const W=stage.clientWidth,H=stage.clientHeight;view.fit=Math.min(W/view.w,H/view.h);view.fill=Math.max(W/view.w,H/view.h);view.max=Math.max(view.fill*3,2/devicePixelRatio);view.start=Math.max(view.fit,Math.min(view.fill,W*1.2/view.h))}
let run=0;
function glide(to,ms=420){
 const id=++run,a={x:view.x,y:view.y,s:view.s},t0=performance.now();if(calm)ms=1;
 (function step(t){if(id!==run)return;const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);view.s=a.s*Math.pow(to.s/a.s,e);const f=to.s===a.s?e:(view.s-a.s)/(to.s-a.s);view.x=a.x+(to.x-a.x)*f;view.y=a.y+(to.y-a.y)*f;draw();if(k<1)requestAnimationFrame(step)})(t0)
}
function zoomAt(px,py,s,ms){s=Math.min(view.max,Math.max(view.fit,s));const k=s/view.s,to={s,x:px-(px-view.x)*k,y:py-(py-view.y)*k};if(ms)glide(to,ms);else{run++;Object.assign(view,to);draw()}}
function load(i){
 const p=photos[i];current=i;run++;
 view.w=p.w;view.h=p.h;measure();view.s=view.start;view.x=stage.clientWidth/2-p.w*p.c*view.s;view.y=(stage.clientHeight-p.h*view.s)/2;
 for(const m of [soft,sharp]){m.style.width=p.w+'px';m.style.height=p.h+'px'}
 sharp.classList.remove('ready');sharp.removeAttribute('src');soft.src='photos/'+p.id+'-s.webp';soft.alt=p.name;
 const big=new Image();big.src='photos/'+p.id+'.webp';big.decode().then(()=>{if(current===i){sharp.src=big.src;(sharp.decode?sharp.decode():Promise.resolve()).then(()=>{if(current===i)sharp.classList.add('ready')})}}).catch(()=>{});
 $('photo-name').textContent=p.name;document.title=p.name+' | Σκαρπάρι';draw();mark(i)
}
function mark(i){marks.forEach((m,j)=>{const on=i===j;m.el.classList.toggle('on',on);m.pin.classList.toggle('on',on)});document.querySelectorAll('#strip button').forEach((b,j)=>{const on=i===j;b.classList.toggle('on',on);if(on)b.scrollIntoView({block:'nearest',inline:'center',behavior:calm?'auto':'smooth'})})}
function spot(i){ /* από πού ανοίγει: το σημάδι στον χάρτη */
 let x=innerWidth/2,y=innerHeight/2;if(map){const q=map.project(photos[i].at);if(q.x>0&&q.y>0&&q.x<innerWidth&&q.y<innerHeight){x=q.x;y=q.y-26}}return [x,y]
}
const circle=(p,r)=>'circle('+r+'px at '+p[0]+'px '+p[1]+'px)',far=()=>Math.hypot(innerWidth,innerHeight);
function open(i,push=true){
 $('hint').hidden=true;stop();const first=!box.open,p=photos[i];
 if(first){
  box.showModal();load(i);stage.focus({preventScroll:true});
  if(!calm){const c=spot(i);box.animate([{clipPath:circle(c,24)},{clipPath:circle(c,far())}],{duration:620,easing:'cubic-bezier(.5,0,.2,1)'})}
 }else load(i);
 if(map){const m={center:p.at,zoom:Math.max(map.getZoom(),18)};calm||!first?map.jumpTo(m):map.easeTo({...m,duration:700})}
 if(push)history[first?'pushState':'replaceState']({photo:p.id,direct:!first&&!!(history.state&&history.state.direct)},'','#'+p.id)
}
function close(){
 if(!box.open||box.dataset.out)return;run++;const end=()=>{delete box.dataset.out;box.close();const m=marks[current];document.title='Το Σκαρπάρι από ψηλά';if(m)m.pin.focus({preventScroll:true})};
 if(calm)return end();box.dataset.out=1;const c=spot(current);box.animate([{clipPath:circle(c,far())},{clipPath:circle(c,22)}],{duration:480,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).finished.then(a=>{end();a.cancel()})
}
const back=()=>history.state&&history.state.photo&&history.length>1&&!history.state.direct?history.back():(history.replaceState(null,'',location.pathname+location.search),close());
addEventListener('popstate',()=>{const i=photos.findIndex(p=>'#'+p.id===location.hash);i<0?close():open(i,false)});
$('shut').onclick=back;box.addEventListener('cancel',e=>{e.preventDefault();back()});
const turn=d=>open((current+d+photos.length)%photos.length);
$('prev').onclick=()=>turn(-1);$('next').onclick=()=>turn(1);
$('fit').onclick=()=>zoomAt(stage.clientWidth/2,stage.clientHeight/2,view.s<=view.fit*1.02?view.fill:view.fit,420);
addEventListener('resize',()=>{if(box.open){const c=(stage.clientWidth/2-view.x)/view.s;measure();view.s=view.start;view.x=stage.clientWidth/2-c*view.s;view.y=0;draw()}});
const fingers=new Map;let last=0,vx=0,vy=0,pinch=0,moved=0,tapped=0;
stage.addEventListener('pointerdown',e=>{stage.setPointerCapture(e.pointerId);fingers.set(e.pointerId,[e.clientX,e.clientY]);run++;vx=vy=0;moved=0;last=e.timeStamp;pinch=0;stage.classList.add('drag')});
stage.addEventListener('pointermove',e=>{
 const f=fingers.get(e.pointerId);if(!f)return;const dx=e.clientX-f[0],dy=e.clientY-f[1];fingers.set(e.pointerId,[e.clientX,e.clientY]);
 if(fingers.size===1){const dt=Math.max(1,e.timeStamp-last);last=e.timeStamp;vx=vx*.6+dx/dt*.4;vy=vy*.6+dy/dt*.4;moved+=Math.abs(dx)+Math.abs(dy);view.x+=dx;view.y+=dy;draw()}
 else if(fingers.size===2){const [a,b]=[...fingers.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=99;view.x+=dx/2;view.y+=dy/2;if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,view.s*d/pinch);pinch=d}
});
const lift=e=>{
 if(!fingers.delete(e.pointerId))return;pinch=0;if(fingers.size)return;stage.classList.remove('drag');
 if(moved<6&&e.type==='pointerup'){if(e.timeStamp-tapped<320){tapped=0;zoomAt(e.clientX,e.clientY,view.s>view.fill*1.3?view.fill:view.fill*2.2,380)}else tapped=e.timeStamp;return}
 if(e.timeStamp-last>60||calm)return;const id=++run;let t=performance.now();
 (function slide(n){if(id!==run)return;const dt=Math.min(40,n-t);t=n;view.x+=vx*dt;view.y+=vy*dt;const k=Math.pow(.9955,dt);vx*=k;vy*=k;draw();if(Math.hypot(vx,vy)>.02)requestAnimationFrame(slide)})(t)
};
for(const n of ['pointerup','pointercancel'])stage.addEventListener(n,lift);
stage.addEventListener('wheel',e=>{e.preventDefault();if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&!e.ctrlKey){run++;view.x-=e.deltaX;draw()}else zoomAt(e.clientX,e.clientY,view.s*Math.exp(-e.deltaY*(e.deltaMode?.05:e.ctrlKey?.01:.0016)))},{passive:false});
stage.addEventListener('keydown',e=>{
 const W=stage.clientWidth,H=stage.clientHeight,go=(x,y)=>{e.preventDefault();glide({s:view.s,x:view.x+x,y:view.y+y},260)};
 if(e.key==='ArrowLeft')go(W*.3,0);else if(e.key==='ArrowRight')go(-W*.3,0);else if(e.key==='ArrowUp')go(0,H*.3);else if(e.key==='ArrowDown')go(0,-H*.3);
 else if(e.key==='+'||e.key==='=')zoomAt(W/2,H/2,view.s*1.4,200);else if(e.key==='-')zoomAt(W/2,H/2,view.s/1.4,200);else if(e.key==='PageDown')turn(1);else if(e.key==='PageUp')turn(-1)
});

/* ---------- λωρίδα ---------- */
photos.forEach((p,i)=>{const b=document.createElement('button'),s=document.createElement('span');b.type='button';b.style.setProperty('--i',i);s.textContent=p.name;b.append(s);b.onclick=()=>open(i);
 b.onpointerenter=b.onfocus=()=>marks[i]&&(marks[i].el.classList.add('on'),marks[i].pin.classList.add('on'));b.onpointerleave=b.onblur=()=>marks[i]&&i!==(box.open?current:-1)&&(marks[i].el.classList.remove('on'),marks[i].pin.classList.remove('on'));$('strip').append(b)});
$('strip').addEventListener('wheel',e=>{if(!e.deltaX){e.currentTarget.scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});

/* ---------- ο χάρτης ---------- */
const full=$('full');if(!document.fullscreenEnabled)full.hidden=true;full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
function stop(){if(flying){flying=false;root.classList.remove('fly')}}
function flat(){root.classList.add('flat');root.classList.remove('fly');delete root.dataset.z}
const start=photos.findIndex(p=>'#'+p.id===location.hash);
if(start>=0)history.replaceState({photo:photos[start].id,direct:true},'',location.hash);
try{
 const M=await import('./maplibre/maplibre-gl.mjs');
 const direct=calm||start>=0;
 map=new M.Map({container:'map',attributionControl:false,maxPitch:78,minZoom:1,maxZoom:20.4,...(direct?HOME:{center:[12,28],zoom:small?.6:1.7,pitch:0,bearing:0}),
  style:{version:8,projection:{type:'globe'},
   sources:{sat:{type:'raster',tiles:['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],tileSize:256,maxzoom:18,attribution:'Εικόνες: Esri, Maxar, Earthstar Geographics'},
    dem:{type:'raster-dem',tiles:['https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'],encoding:'terrarium',tileSize:256,maxzoom:14,attribution:'Ανάγλυφο: Mapzen'}},
   layers:[{id:'sat',type:'raster',source:'sat',paint:{'raster-fade-duration':250,'raster-saturation':.06,'raster-contrast':.05}}],
   sky:{'sky-color':'#5f9bd6','horizon-color':'#dbe9f2','fog-color':'#cfdfe8','fog-ground-blend':.72,'horizon-fog-blend':.6,'sky-horizon-blend':.75,'atmosphere-blend':['interpolate',['linear'],['zoom'],0,1,9,.9,12,0]}},
  locale:{'Map.Title':'Χάρτης','AttributionControl.ToggleAttribution':'Πηγές χάρτη'}});
 window.SkEarth=map;map.setPadding({top:0,left:0,right:0,bottom:innerHeight<460?60:100});
 /* τα πλακίδια του χωριού κατεβαίνουν όσο πέφτουμε από ψηλά, για να μη φανεί κενό στην άφιξη */
 for(const [z,r] of [[8,1],[10,1],[12,1],[13,1],[14,1],[15,1],[16,2],[17,2]]){const n=2**z,la=HOME.center[1]*Math.PI/180,x=Math.floor((HOME.center[0]+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(la))/Math.PI)/2*n);
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)fetch('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+(y+j)+'/'+(x+i),{priority:'low'}).catch(()=>{})}
 map.addControl(new M.AttributionControl({compact:true}),'bottom-right');
 photos.forEach((p,i)=>{
  const el=document.createElement('div'),pin=document.createElement('button'),b=document.createElement('b');el.className='mk';pin.className='pin';pin.type='button';pin.style.setProperty('--i',i);pin.setAttribute('aria-label',p.name);b.textContent=p.name;pin.append(b);el.append(pin);
  pin.onclick=e=>{e.stopPropagation();open(i)};marks.push({el,pin,m:new M.Marker({element:el,anchor:'bottom',offset:[0,-9],opacityWhenCovered:'1'}).setLngLat(p.at).addTo(map)})
 });
 {const el=document.createElement('button');el.className='place';el.type='button';el.textContent='Σκαρπάρι';el.onclick=()=>home();new M.Marker({element:el,anchor:'bottom',offset:[0,-16],opacityWhenCovered:'0'}).setLngLat([21.2635,39.416]).addTo(map)}
 const level=()=>{const z=map.getZoom();root.dataset.z=z<14.4?'far':z<16.1?'dots':z<18.2?'mid':'big'};map.on('zoom',level);level();
 const needle=()=>{$('north').firstElementChild.style.transform='rotate('+-map.getBearing()+'deg)';$('tilt').textContent=map.getPitch()<20?'3D':'2D'};map.on('rotate',needle);map.on('pitch',needle);needle();
 const home=(o={})=>map.flyTo({...HOME,duration:calm?0:2600,...o});
 $('in').onclick=()=>map.zoomIn();$('out').onclick=()=>map.zoomOut();$('home').onclick=()=>home();$('north').onclick=()=>map.easeTo({bearing:0,duration:600});$('tilt').onclick=()=>map.easeTo({pitch:map.getPitch()<20?60:0,duration:700});
 const ground=()=>{if(!map.getTerrain())map.setTerrain({source:'dem',exaggeration:1.15})};
 map.on('load',()=>{
  setTimeout(()=>document.querySelector('.maplibregl-ctrl-attrib').classList.remove('maplibregl-compact-show'),9000);
  if(direct){ground();$('hint').hidden=start>=0;return}
  flying=true;root.classList.add('fly');
  const land=()=>{stop();ground();if(!box.open)$('hint').hidden=false};
  for(const n of ['mousedown','touchstart','wheel'])map.once(n,()=>{if(flying){map.stop();stop();ground()}});
  setTimeout(()=>{if(!flying)return;map.once('moveend',()=>{if(flying)land()});map.flyTo({...HOME,duration:7500,curve:1.5,essential:true,easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2})},900);
 });
 map.on('zoom',()=>{if(map.getZoom()>11.5)ground()});
 if(start>=0)open(start,false)
}catch(e){console.warn(e);flat();if(start>=0)open(start,false)}
