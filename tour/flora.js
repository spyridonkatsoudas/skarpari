/* Trees of the walk: a trunk with a few limbs and many small pictures of leaves, made from numbers. */
(()=>{'use strict';
const TAU=Math.PI*2,AW=1536,AH=1024;
const rnd=s=>{let a=s>>>0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const REG={plane:[0,0,512,512],oak:[512,0,512,512],broad:[1024,0,512,512],fir:[0,512,512,512],grassA:[512,512,256,512],grassB:[768,512,256,512],fern:[1024,512,256,256],flower:[1024,768,256,256],bark:[1284,516,248,504]};
const uv=(r,x,y)=>{const q=REG[r];return [(q[0]+.5+x*(q[2]-1))/AW,(q[1]+.5+y*(q[3]-1))/AH]};
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],len=a=>Math.hypot(a[0],a[1],a[2]),nrm=a=>{const l=len(a)||1;return [a[0]/l,a[1]/l,a[2]/l]},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* vertex: p3 n3 uv2 ao sway */
class Mk{constructor(){this.v=[];this.i=[];this.n=0}
 vert(p,n,t,ao,sw){this.v.push(p[0],p[1],p[2],n[0],n[1],n[2],t[0],t[1],ao,sw);return this.n++}
 tube(P,sides,ao=.8,sw=0){let prev=null;P.forEach((q,k)=>{const d=nrm(sub(P[Math.min(k+1,P.length-1)],P[Math.max(k-1,0)])),a=nrm(crs(d,Math.abs(d[1])>.9?[1,0,0]:[0,1,0])),b=crs(d,a),ring=[];for(let s=0;s<=sides;s++){const t=s/sides*TAU,n=[a[0]*Math.cos(t)+b[0]*Math.sin(t),a[1]*Math.cos(t)+b[1]*Math.sin(t),a[2]*Math.cos(t)+b[2]*Math.sin(t)];ring.push(this.vert([q[0]+n[0]*q[3],q[1]+n[1]*q[3],q[2]+n[2]*q[3]],n,uv('bark',s/sides,k%2?.98:.02),ao*(k?1:.55),sw*(k/P.length)))}
  if(prev)for(let s=0;s<sides;s++)this.i.push(prev[s],prev[s+1],ring[s+1],prev[s],ring[s+1],ring[s]);prev=ring})}
 /* leaf picture: foot at c, grows along d, half width w, height h, turned by roll */
 card(c,d,w,h,roll,reg,N,ao,sw,flip){d=nrm(d);let s=nrm(crs(d,Math.abs(d[1])>.92?[1,0,0]:[0,1,0]));const q=crs(s,d);s=[s[0]*Math.cos(roll)+q[0]*Math.sin(roll),s[1]*Math.cos(roll)+q[1]*Math.sin(roll),s[2]*Math.cos(roll)+q[2]*Math.sin(roll)];
  const t0=add(c,s,-w),t1=add(c,s,w),b0=add(t0,d,h),b1=add(t1,d,h),l=flip?1:0,r=1-l,k=[[t0,l,1],[t1,r,1],[b1,r,0],[b0,l,0]].map(([p,x,y])=>{const n=nrm(add(N(p),[0,.22,0]));return this.vert(p,n,uv(reg,x,y),ao(p),sw)});this.i.push(k[0],k[1],k[2],k[0],k[2],k[3])}}
/* size from the points themselves, so that no leaf is cut from the pictures */
const done=m=>{let R=0,H=0;for(let i=0;i<m.v.length;i+=10){R=Math.max(R,Math.hypot(m.v[i],m.v[i+2]));H=Math.max(H,m.v[i+1])}return {v:new Float32Array(m.v),i:new Uint16Array(m.i),R:R*.96,H:H+.05}};
function broad({H,R,cy,ry,trunk,fork,clumps,cards,size,reg,seed,limbs}){const r=rnd(seed),m=new Mk(),C=[0,cy,0];
 const lean=[(r()-.5)*.10*H,0,(r()-.5)*.10*H];if(trunk){const T=[];for(let k=0;k<=5;k++){const t=k/5;T.push([lean[0]*t*t,H*.86*t-.4*(1-t),lean[2]*t*t,trunk*(1-t*.86)*(k?1:1.45)])}m.tube(T,8,.75,0)}
 const Q=[];for(let k=0;k<clumps;k++){const y=1-2*(k+.5)/clumps,a=k*2.39996+r()*.7,q=Math.sqrt(1-y*y),f=.62+.24*r();Q.push([Math.cos(a)*q*R*f+lean[0]*.5,cy+(y*ry*f)*(y<0?.78:1),Math.sin(a)*q*R*f+lean[2]*.5,(.34+.16*r())*R])}
 if(trunk)Q.forEach((q,k)=>{if(k%Math.ceil(clumps/limbs))return;const t=fork+(q[1]/H)*.45,b=[lean[0]*t*t,Math.min(H*t,q[1]*.82),lean[2]*t*t],md=[(b[0]+q[0])/2*.92,(b[1]+q[1])/2+R*.05,(b[2]+q[2])/2*.92];m.tube([[...b,trunk*.42],[...md,trunk*.24],[q[0],q[1],q[2],trunk*.07]],5,.6,.1)});
 for(const q of Q){const n=Math.round(cards/clumps*(.8+.4*r()));for(let k=0;k<n;k++){const y=1-2*(k+.5)/n,a=k*2.39996+r()*1.2,s=Math.sqrt(1-y*y),dir=[Math.cos(a)*s,y*.85+.18,Math.sin(a)*s],f=.10+.55*r(),c=[q[0]+dir[0]*q[3]*f,q[1]+dir[1]*q[3]*f,q[2]+dir[2]*q[3]*f],z=size*(.78+.44*r());
   const N=p=>nrm(add(nrm(sub(p,q)),nrm(sub(p,C)),.95)),ao=p=>{const e=Math.hypot(p[0]/R,(p[1]-cy)/ry,p[2]/R),u=(p[1]-(cy-ry))/(2*ry);return Math.min(1,Math.max(.16,(.18+.82*Math.min(1,e*e*1.05))*(.50+.55*Math.min(1,Math.max(0,u)*1.25))))};
   m.card(c,[dir[0]+(r()-.5)*.8,dir[1]+.10+(r()-.5)*.6,dir[2]+(r()-.5)*.8],z*.5,z,r()*TAU,reg,N,ao,.6+.4*r(),r()<.5)}}
 return done(m)}
function fir(seed){const r=rnd(seed),m=new Mk(),H=15,R=3;m.tube([[0,-.4,0,.27],[0,4,0,.20],[0,9,0,.12],[0,14.6,0,.02]],7,.26,0);const n=168;for(let k=0;k<n;k++){const t=Math.pow((k+.5)/n,1.18),y=.95+t*13.1+(r()-.5)*.6,L=R*Math.pow(1-t,.80)*(.80+.36*r())+.28,a=k*2.39996+(r()-.5)*.6,dr=.04-.36*(1-t)+(r()-.5)*.26+t*.45,d=[Math.cos(a),dr,Math.sin(a)],b=[Math.cos(a)*.06,y,Math.sin(a)*.06],N=p=>nrm([p[0]*1.2,.5+L*.10,p[2]*1.2]),ao=p=>Math.min(1,(.16+.84*Math.min(1,Math.hypot(p[0],p[2])/(L*.95)))*(.50+.5*t+.12)),q=r()*.9;
  m.card(b,d,L*.40+.10,L*1.08,Math.PI/2+q-.45,'fir',N,ao,.3*t+.1,r()<.5);m.card(b,[d[0],d[1]-.16,d[2]],L*.27+.07,L*.98,q-.2,'fir',N,p=>ao(p)*.86,.3*t+.1,r()<.5);
  const s=.42+.3*r(),e=a+(r()-.5)*.9;m.card([Math.cos(a)*L*s,y+dr*L*s,Math.sin(a)*L*s],[Math.cos(e),dr-.55,Math.sin(e)],L*.24+.06,L*.55,r()*3,'fir',N,ao,.3*t+.1,r()<.5)}
 m.card([0,13.0,0],[0,1,0],.42,2.2,0,'fir',()=>[0,.5,.8],()=>1,.4,false);m.card([0,13.0,0],[0,1,0],.42,2.2,1.57,'fir',()=>[.8,.5,0],()=>1,.4,false);return done(m)}
function bushfir(seed){const r=rnd(seed),m=new Mk(),R=.72;m.tube([[0,-.2,0,.032],[0,.8,0,.026],[0,2.3,0,.006]],5,.22,0);const n=460;for(let k=0;k<n;k++){const t=Math.pow((k+.5)/n,1.3),y=.16+t*2.16,q=R*Math.pow(1-t,.82)+.05,a=k*2.39996+r()*.8,s=Math.pow(r(),.6),z=Math.min(.42,.20+q*.34)*(.8+.4*r()),e=a+(r()-.5)*.8,d=[Math.cos(e),-.16+t*.8+(r()-.5)*.5,Math.sin(e)],g=Math.max(.0,q*s-z*.78),c=[Math.cos(a)*g,y,Math.sin(a)*g];m.card(c,d,z*.46,z,r()*TAU,'fir',p=>nrm([p[0]*1.3,.30,p[2]*1.3]),p=>Math.min(1,.16+.90*Math.pow(Math.hypot(p[0],p[2])/(q+.03),1.3)),.2,r()<.5)}m.card([0,2.14,0],[0,1,0],.10,.40,0,'fir',()=>[0,.6,.8],()=>1,.3,false);m.card([0,2.14,0],[0,1,0],.10,.40,1.57,'fir',()=>[.8,.6,0],()=>1,.3,false);return done(m)}
function poplar(seed){const r=rnd(seed),m=new Mk(),H=17,R=1.7;m.tube([[0,-.4,0,.24],[0,5,0,.17],[0,15,0,.03]],7,.6,0);const n=230;for(let k=0;k<n;k++){const t=(k+.5)/n,y=1.6+t*13.6,p=R*Math.sin(Math.min(1,(t+.06)*1.02)*Math.PI*.93)**.6,a=k*2.39996,f=.25+.65*r(),c=[Math.cos(a)*p*f,y,Math.sin(a)*p*f],z=1.05+.4*r();m.card(c,[Math.cos(a)*.55,1,Math.sin(a)*.55],z*.42,z,r()*TAU,'broad',q=>nrm([q[0],.25,q[2]]),q=>Math.min(1,.35+.75*Math.hypot(q[0],q[2])/R),.8,r()<.5)}return done(m)}
const make=[()=>broad({H:18,R:7.2,cy:11.2,ry:6.3,trunk:.52,fork:.18,clumps:26,cards:250,size:2.9,reg:'plane',seed:11,limbs:11}),
 ()=>broad({H:11,R:4.6,cy:6.7,ry:4.3,trunk:.27,fork:.20,clumps:17,cards:165,size:2.15,reg:'oak',seed:23,limbs:8}),
 ()=>broad({H:8.6,R:3.6,cy:5.15,ry:3.45,trunk:.19,fork:.18,clumps:14,cards:128,size:1.9,reg:'broad',seed:37,limbs:7}),
 ()=>fir(41),()=>poplar(53),
 ()=>broad({H:2.1,R:1.5,cy:.95,ry:1.12,trunk:0,fork:0,clumps:9,cards:78,size:.92,reg:'oak',seed:61,limbs:0}),
 ()=>broad({H:5,R:1.8,cy:3.25,ry:1.75,trunk:.075,fork:.2,clumps:9,cards:84,size:1.06,reg:'broad',seed:71,limbs:4}),
 ()=>bushfir(83)];
const frame=(m,q)=>({w:m.R*1.03,y0:-m.R*Math.sin(q)*.92-.15,y1:m.H*Math.cos(q)+m.R*Math.sin(q)*.92});
window.SkFlora={make,REG,uv,rnd,frame,VW:8,PH:[7,34]};
})();
