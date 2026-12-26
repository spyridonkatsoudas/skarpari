/* Το Σκαρπάρι από ψηλά: δορυφορικός χάρτης με ανάγλυφο. Κάθε σημάδι σε κατεβάζει μέσα στο χωριό, εκεί που στεκόταν ο φωτογράφος */
const $=id=>document.getElementById(id),photos=window.SkPhotos,root=$('earth'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const HOME={center:[21.26335,39.41600],zoom:17.4,pitch:56,bearing:-28},small=innerWidth<700;
if(small)HOME.zoom=16.6;else HOME.zoom+=Math.log2(Math.min(1.25,Math.max(.5,(innerHeight-40)/600)));
let map,marks=[],current=-1,flying=false;

/* ---------- μέσα στο χωριό: στέκεσαι στο σημείο και γυρίζεις γύρω γύρω ---------- */
const box=$('photo'),shut=$('shut');let walk=null,busy=0;
function street(){return walk||(walk=new SkPano($('street'),{base:'street/',low:/[?&]low/.test(location.search)||undefined,at(id){
 const i=photos.findIndex(p=>p.id===id);if(i<0||i===current)return;current=i;mark(i);if(!box.open)return;
 history.replaceState({...history.state,photo:id},'','#'+id);if(map)map.jumpTo({center:photos[i].at})}}))}
function mark(i){marks.forEach((m,j)=>{const on=i===j;m.el.classList.toggle('on',on);m.pin.classList.toggle('on',on)})}
function spot(i){ /* από πού ανοίγει: το σημάδι στον χάρτη */
 let x=innerWidth/2,y=innerHeight/2;if(map&&photos[i]){const q=map.project(photos[i].at);if(q.x>0&&q.y>0&&q.x<innerWidth&&q.y<innerHeight){x=q.x;y=q.y-26}}return [x,y]
}
const circle=(p,r)=>'circle('+r+'px at '+p[0]+'px '+p[1]+'px)',far=()=>Math.hypot(innerWidth,innerHeight);
async function open(i,push=true){
 const p=photos[i],n=++busy;stop();
 if(box.open){if(current!==i){current=i;mark(i);await walk.enter(p.id)}return}
 const pin=marks[i]&&marks[i].pin;if(pin)pin.classList.add('wait');let w;
 try{w=street();await w.s.load(p.id)}catch(e){console.warn(e);if(pin)pin.classList.remove('wait');if(!walk)location.href='photos/'+p.id+'.webp';return}
 if(pin)pin.classList.remove('wait');if(n!==busy)return;
 current=i;mark(i);const c=spot(i);box.showModal();await w.enter(p.id);
 if(!calm)box.animate([{clipPath:circle(c,24)},{clipPath:circle(c,far())}],{duration:680,easing:'cubic-bezier(.5,0,.2,1)'});
 if(map){const m={center:p.at,zoom:Math.max(map.getZoom(),18)};calm?map.jumpTo(m):map.easeTo({...m,duration:700})}
 if(push)history.pushState({photo:p.id},'','#'+p.id)
}
function close(){
 busy++;if(!box.open||box.dataset.out)return;const end=()=>{delete box.dataset.out;walk.leave();box.close();const m=marks[current];if(m)m.pin.focus({preventScroll:true})};
 if(calm)return end();box.dataset.out=1;const c=spot(current);box.animate([{clipPath:circle(c,far())},{clipPath:circle(c,22)}],{duration:480,easing:'cubic-bezier(.6,0,.3,1)',fill:'forwards'}).finished.then(a=>{end();a.cancel()})
}
const back=()=>history.state&&history.state.photo&&!history.state.direct?history.back():(history.replaceState(null,'',location.pathname+location.search),close());
addEventListener('popstate',()=>{const i=photos.findIndex(p=>'#'+p.id===location.hash);i<0?close():open(i,false)});
shut.onclick=back;box.addEventListener('cancel',e=>{e.preventDefault();back()});

/* ---------- ο χάρτης ---------- */
const full=$('full');if(!document.fullscreenEnabled)full.hidden=true;full.onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
function stop(){if(flying){flying=false;root.classList.remove('fly')}}
function flat(){root.classList.add('flat');root.classList.remove('fly');delete root.dataset.z;$('strip').hidden=false;$('strip').replaceChildren(...photos.map((p,i)=>{const a=document.createElement('a');a.href='photos/'+p.id+'.webp';a.style.setProperty('--i',i);a.setAttribute('aria-label','Φωτογραφία '+(i+1));return a}))}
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
 window.SkEarth=map;map.setPadding({top:0,left:0,right:0,bottom:innerHeight<460?20:40});
 /* τα πλακίδια του χωριού κατεβαίνουν όσο πέφτουμε από ψηλά, για να μη φανεί κενό στην άφιξη */
 for(const [z,r] of [[8,1],[10,1],[12,1],[13,1],[14,1],[15,1],[16,2],[17,2]]){const n=2**z,la=HOME.center[1]*Math.PI/180,x=Math.floor((HOME.center[0]+180)/360*n),y=Math.floor((1-Math.asinh(Math.tan(la))/Math.PI)/2*n);
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)fetch('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/'+z+'/'+(y+j)+'/'+(x+i),{priority:'low'}).catch(()=>{})}
 map.addControl(new M.AttributionControl({compact:true}),'bottom-right');
 photos.forEach((p,i)=>{
  const el=document.createElement('div'),pin=document.createElement('button');el.className='mk';pin.className='pin';pin.type='button';pin.style.setProperty('--i',i);pin.setAttribute('aria-label','Στάσου εδώ');el.append(pin);
  pin.onclick=e=>{e.stopPropagation();open(i)};pin.onpointerenter=()=>{try{street().s.load(p.id).catch(()=>{})}catch(e){}};marks.push({el,pin,m:new M.Marker({element:el,anchor:'bottom',offset:[0,-9],opacityWhenCovered:'1'}).setLngLat(p.at).addTo(map)})
 });
 const level=()=>{const z=map.getZoom();root.dataset.z=z<14.4?'far':z<16.1?'dots':z<18.2?'mid':'big'};map.on('zoom',level);level();
 const needle=()=>{$('north').firstElementChild.style.transform='rotate('+-map.getBearing()+'deg)';$('tilt').textContent=map.getPitch()<20?'3D':'2D'};map.on('rotate',needle);map.on('pitch',needle);needle();
 const home=(o={})=>map.flyTo({...HOME,duration:calm?0:2600,...o});
 $('in').onclick=()=>map.zoomIn();$('out').onclick=()=>map.zoomOut();$('home').onclick=()=>home();$('north').onclick=()=>map.easeTo({bearing:0,duration:600});$('tilt').onclick=()=>map.easeTo({pitch:map.getPitch()<20?60:0,duration:700});
 const ground=()=>{if(!map.getTerrain())map.setTerrain({source:'dem',exaggeration:1.15})};
 map.on('load',()=>{
  setTimeout(()=>document.querySelector('.maplibregl-ctrl-attrib').classList.remove('maplibregl-compact-show'),9000);
  if(direct){ground();return}
  flying=true;root.classList.add('fly');
  const land=()=>{stop();ground()};
  for(const n of ['mousedown','touchstart','wheel'])map.once(n,()=>{if(flying){map.stop();stop();ground()}});
  setTimeout(()=>{if(!flying)return;map.once('moveend',()=>{if(flying)land()});map.flyTo({...HOME,duration:7500,curve:1.5,essential:true,easing:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2})},900);
 });
 map.on('zoom',()=>{if(map.getZoom()>11.5)ground()});
 if(start>=0)open(start,false)
}catch(e){console.warn(e);flat();if(start>=0)open(start,false)}
