/* Skarpari flight: a small WebGL2 renderer for the opening of the site. All light and shadow is baked in the pictures. */
(()=>{'use strict';
const V=`#version 300 es
precision highp float;precision highp int;
uniform mat4 VP;uniform vec3 cam,sun;uniform vec2 res,mr;uniform float tm;
vec4 PJ(vec3 p){if(mr.x>0.)p.y=2.*mr.y-p.y;return VP*vec4(p-cam,1.);}
`,F=`#version 300 es
precision highp float;precision highp int;
uniform vec3 cam,sun;uniform float tm,hz;uniform vec2 res,mr;out vec4 o;
const vec3 SU=vec3(3.05,2.623,1.891),SK=vec3(.295,.426,.656),BN=vec3(.088,.092,.057);
vec3 tone(vec3 l){l*=1.12;return l*(1.+l/6.5)/(1.+l*.62);}
vec3 lit(vec3 a,vec3 n,float sh,float ao){return tone(a*(SU*max(dot(n,sun),0.)*sh+SK*(.55+.45*n.y)*ao+BN));}
#define CUT if(mr.x>0.&&w.y<mr.y)discard;
const vec3 HB=vec3(.300,.455,.690),HW=vec3(1.05,.80,.52);
vec3 hazeCol(vec3 v){float s=max(dot(v,sun),0.);float up=clamp(v.y*3.,0.,1.);return mix(HB*1.05,vec3(.44,.60,.80),(1.-up)*.75)+HW*(pow(s,5.)*.34+pow(s,40.)*.25);}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cam;float L=length(d);vec3 v=d/L;float a=exp(-max(cam.y,0.)/1500.),b=exp(-max(w.y,0.)/1500.),k=(w.y-cam.y)/1500.;
 float f=abs(k)>.01?(a-b)/k:(a+b)*.5;float t=1.-exp(-L*f*hz);t=max(t*.96,smoothstep(38000.,76000.,L));return mix(c,hazeCol(v),t);}
vec3 enc(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-4)),vec3(1./2.4))-.055,step(.0031308,c));}
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
`;
const S={
terrain:[V+`in vec3 p;out vec3 w;void main(){w=p;gl_Position=PJ(p);}`,
F+`in vec3 w;uniform sampler2D T0,T1,T2,T3,TD;uniform vec4 A0,A1,A2,A3;uniform vec2 I0,I1,I2,I3;uniform vec4 nearK;
vec2 uv(vec4 A,vec2 I){vec2 d=w.xz-A.xy;return vec2(dot(d,A.zw),dot(d,vec2(-A.w,A.z)))*I;}
float ed(vec2 t,float m){vec2 e=min(t,1.-t)/m;return clamp(min(e.x,e.y),0.,1.);}
void main(){CUT vec2 a=uv(A0,I0),b=uv(A1,I1),c=uv(A2,I2),d=uv(A3,I3);
 vec4 C=texture(T0,a);C=mix(C,texture(T1,b),ed(b,.05));vec4 m=texture(T2,c);float em=ed(c,.05)*nearK.x;C=mix(C,m,em);
 float L=length(w-cam);vec3 q=C.rgb;
 const vec3 lw=vec3(.25,.65,.10);float lb=dot(mix(textureLod(T1,b,3.).rgb,textureLod(T2,c,5.).rgb,em),lw);float lift=1.+.95*exp(-lb*26.);float hl=dot(q,lw);q*=1./(1.+max(hl-.34,0.)*1.5);
 float g=clamp((q.g-max(q.r*.86,q.b*1.1))*26.,0.,1.);                               // green ground gets the canopy grain
 vec3 t1=texture(TD,w.xz/211.).rgb,t2=texture(TD,w.zx/83.+.37).rgb,t3=texture(TD,w.xz/640.+.11).rgb;
 float f1=1.-smoothstep(1800.,7000.,L),f2=1.-smoothstep(300.,1500.,L),f3=1.-smoothstep(5000.,14000.,L);
 float k1=mix(t1.b,t1.r,g),k2=mix(t2.b,t2.g,g),k3=mix(t3.b,t3.r,g);
 q*=mix(1.,.45+1.1*k3,f3*.42)*mix(1.,.35+1.3*k1,f1*.72)*mix(1.,.4+1.2*k2,f2*.5);
 if(L<620.){vec3 t4=texture(TD,w.xz/23.+.7).rgb,t5=texture(TD,w.zx/6.1+.2).rgb;float f4=1.-smoothstep(120.,620.,L),f5=1.-smoothstep(12.,90.,L);q*=mix(1.,.35+1.3*mix(t4.b,t4.r,g*.8),f4*.75)*mix(1.,.4+1.2*t5.b,f5*.8);}
 float en=ed(d,.10)*nearK.y;if(en>0.)q=mix(q,texture(T3,d).rgb,en);
 q=mix(q,q*lift*vec3(1.05,1.02,.94),step(.5,nearK.z));
 o=vec4(enc(haze(q,w)),1.);}`],
sky:[V+`in vec2 p;out vec3 r;uniform mat3 cb;void main(){r=cb*vec3(p,-1.);if(mr.x>0.)r.y=-r.y;gl_Position=vec4(p,0.,1.);}`,
F+`in vec3 r;uniform sampler2D TS;uniform float skyOn;void main(){vec3 v=normalize(r);float e=max(v.y,0.);float s=max(dot(v,sun),0.);
 vec3 c=mix(vec3(.40,.57,.80),vec3(.075,.20,.52),1.-exp(-e*3.4));c+=HW*(pow(s,6.)*.22+pow(s,60.)*.35+pow(s,900.)*3.);
 if(skyOn>0.){vec2 t=vec2(atan(v.x,-v.z)/6.2831853+.5,1.-sqrt(clamp(v.y/.72,0.,1.)));vec4 k=textureLod(TS,t,0.);c=mix(c,k.rgb,k.a*skyOn);}
 float h=exp(-e*(9.+cam.y*.004))*clamp(hz*4200.,0.,1.);c=mix(c,hazeCol(v),h*.9);if(v.y<0.)c=hazeCol(v);
 o=vec4(enc(c)+(h21(gl_FragCoord.xy)-.5)/255.,1.);}`],
line:[V+`in vec4 a,b,c;in float side;uniform float px,head,wm;uniform float bias;out vec3 w;out vec2 q;out float hd;
void main(){vec3 P=b.xyz-cam;vec4 B=VP*vec4(P,1.),A=VP*vec4(a.xyz-cam,1.),C=VP*vec4(c.xyz-cam,1.);float n=.05;
 vec2 s0=A.w>n?A.xy/A.w:B.xy/B.w-(C.xy/max(C.w,n)-B.xy/B.w),s1=C.w>n?C.xy/C.w:B.xy/B.w+(B.xy/B.w-s0);vec2 d=(s1-s0)*res;d=length(d)>1e-5?normalize(d):vec2(1.,0.);
 float W=max(px*clamp(9000./max(B.w,1.),.34,1.),wm*res.y/max(B.w,.05));W=min(W,px*5.);vec2 nrm=vec2(-d.y,d.x);B.xy+=nrm*side*W/res*B.w;B.z-=bias*B.w;
 gl_Position=B;w=b.xyz;q=vec2(b.w,side);hd=W;}`,
F+`in vec3 w;in vec2 q;in float hd;uniform float head,px;uniform vec3 col;void main(){if(q.x>head)discard;float v=q.y,e=abs(v);float core=1.-smoothstep(.60,.74,e);
 float close=clamp((hd-px*1.6)/(px*2.),0.,1.);float tw=.5+.5*sin(q.x*9.+v*2.6);vec3 c=col*(1.18-.55*e*e+(.35*tw-.2)*close);
 c=haze(c,mix(cam,w,.42));float a=max(core,(1.-smoothstep(.66,1.,e))*.42);c=mix(vec3(.05,.01,.01),c,core);o=vec4(enc(c),a);}`],
mesh:[V+`in vec3 p;in vec2 t;in vec4 k;out vec3 w;out vec2 u;out vec4 l;void main(){w=p;u=t;l=k;gl_Position=PJ(p);}`,
F+`in vec3 w;in vec2 u;in vec4 l;uniform sampler2D TA,TP;uniform mat4 PM;uniform float phK;void main(){CUT vec4 t=texture(TA,u);if(t.a<.45)discard;vec3 c=tone(t.rgb*l.rgb*l.rgb*3.4);
 if(phK>0.&&l.a>0.){vec4 q=PM*vec4(w,1.);vec2 z=q.xy/q.w;if(q.w>0.&&z.x>0.&&z.x<1.&&z.y>0.&&z.y<1.){vec2 e=smoothstep(vec2(0.),vec2(.04),min(z,1.-z));c=mix(c,texture(TP,z).rgb,l.a*phK*e.x*e.y);}}
 o=vec4(enc(haze(c,w)),1.);}`],
box:[V+`in vec4 q;in vec3 i0;in vec4 i1;in vec2 i2;out vec3 w,lp;flat out vec4 sz;flat out vec2 id;out float kd;
void main(){float hip=i2.x,W=i1.x,H=i1.y,D=i1.z;vec3 l=vec3(q.x*W,q.y*H,q.z*D);if(q.w==1.){l.xz*=1.+.07*hip;l.y=H-.12*hip;}if(q.w==2.){l=vec3(sign(q.x)*(W-D*.92)*.5,H+hip*D*.27,0.);}
 float c=cos(i1.w),s=sin(i1.w);w=vec3(l.x*c-l.z*s,l.y,l.x*s+l.z*c)+i0;lp=l;sz=i1;id=i2;kd=q.w;gl_Position=PJ(w);}`,
F+`in vec3 w,lp;flat in vec4 sz;flat in vec2 id;in float kd;void main(){CUT vec3 n=normalize(cross(dFdx(w),dFdy(w)));if(dot(n,cam-w)<0.)n=-n;if(mr.x>0.)n=dot(n,vec3(0.,1.,0.))<-.3?-n:n;
 float r=id.y,r2=fract(r*37.7),r3=fract(r*91.3);vec3 a;float ao=.85;float L=length(w-cam);
 if((kd>.6&&kd<2.5)||n.y>.35){a=id.x>.5?mix(vec3(.40,.150,.080),vec3(.47,.235,.135),r2)*(.8+.4*r3):mix(vec3(.47,.45,.41),vec3(.36,.35,.34),r2);
  if(id.x>.5){float e=smoothstep(900.,120.,L);a*=1.-.22*e*step(.5,fract(lp.x*2.4));}else{vec2 g=lp.xz/sz.xz+.5;float ed=min(min(g.x,1.-g.x)*sz.x,min(g.y,1.-g.y)*sz.z);a*=.86+.3*step(ed,.35);}}
 else{a=r2<.34?vec3(.66,.63,.57):r2<.55?vec3(.62,.54,.41):r2<.7?vec3(.55,.42,.29):r2<.85?vec3(.50,.49,.47):vec3(.60,.47,.38);
  float u=kd<.5&&abs(abs(lp.z)-sz.z*.5)<.02?lp.x+sz.x*.5:lp.z+sz.z*.5;float bay=3.1,fl=3.05;vec2 g=vec2(u/bay,(lp.y-.6)/fl);vec2 f=fract(g);float fw=max(fwidth(g.x),fwidth(g.y));
  float win=smoothstep(.24,.29,f.x)*smoothstep(.76,.71,f.x)*smoothstep(.20,.24,f.y)*smoothstep(.80,.76,f.y);float bal=step(.12,f.x)*step(f.x,.88)*step(.96,f.y)*step(.35,r3);float k=clamp(1.-fw*1.6,0.,1.);
  a=mix(a*.80,mix(a,mix(vec3(.09,.10,.11),vec3(.20,.12,.07),step(.55,r3)),win*.9),k);a=mix(a,vec3(.70),bal*k*.8);ao*=.62+.38*clamp(lp.y/5.,0.,1.);}
 o=vec4(enc(haze(lit(a,n,1.,ao),w)),1.);}`],
tree:[V+`in vec2 q;in vec3 i0;in vec3 i1;uniform float tk[12];uniform float far0;out vec3 w;out vec2 u;out float tn;
void main(){int ty=int(i1.y+.5);float r=i1.z,sc=i1.x*(1.-smoothstep(far0*.68,far0,length(i0-cam)));if(sc<.02){gl_Position=vec4(0.,0.,3.,1.);return;}float hf=tk[ty*2]*sc,cy=tk[ty*2+1]*sc;vec3 c=i0+vec3(0.,cy,0.);vec3 e=(mr.x>0.?vec3(cam.x,2.*mr.y-cam.y,cam.z):cam)-c;float L=length(e);e/=L;float hd=length(e.xz);vec3 R=normalize(vec3(e.z,0.,-e.x));vec3 U=cross(e,R);
 float pt=degrees(atan(e.y,hd))+(r-.5)*7.;float pi=pt<19.?0.:pt<51.?1.:2.;vec2 f=-e.xz/max(hd,1e-3);float ah=atan(sun.x*R.x+sun.z*R.z,sun.x*f.x+sun.z*f.y)+(fract(r*7.3)-.5)*.5;   // 0 ahead, + right
 float A=abs(ah)>2.356?0.:ah>.785?1.:ah>-.785?2.:3.;float fl=fract(r*13.7)>.5&&(A==0.||A==2.)?-1.:1.;
 w=c+(R*q.x+U*q.y)*hf;vec2 g=vec2(q.x*fl*.5+.5,.5-q.y*.5);u=vec2((A*3.+pi+mix(.004,.996,g.x))/12.,(float(ty)+mix(.004,.996,g.y))/6.);tn=.80+.42*fract(r*29.1);gl_Position=PJ(w);}`,
F+`in vec3 w;in vec2 u;in float tn;uniform sampler2D TT;uniform vec3 tint;void main(){CUT vec4 t=texture(TT,u);float a=t.a;if(a<.35)discard;vec3 c=t.rgb*tint*mix(vec3(tn*1.05,tn,tn*.9),vec3(tn),.5);o=vec4(enc(haze(c,w)),1.);}`],
photo:[V+`in vec4 p;out vec3 w;void main(){w=p.xyz;gl_Position=VP*vec4(p.xyz-cam,1.);}`,
F+`in vec3 w;uniform sampler2D TP,TD,TL;uniform float fr;uniform vec3 at,pF;uniform vec2 pk;uniform vec4 lg;float ld(vec2 u){return texture(TL,((u+lg.xy)/(1.+2.*lg.xy)*(lg.zw-1.)+.5)/lg.zw).r;}void main(){vec3 r=w-at;float z=max(dot(r,pF),.01),d=log(z);vec2 u=vec2(.5+pk.x*dot(r,vec3(-pF.z,0.,pF.x))/z,.5-pk.y*r.y/z);vec2 m=1.-abs(1.-abs(u));float n=texture(TD,u*vec2(1.5,2.)).b+texture(TD,u.yx*5.).r*.5-.75;
 float a=smoothstep(fr-.5,fr+.5,d+n*1.1);vec2 e=smoothstep(vec2(-.07),vec2(-.010),u)*smoothstep(vec2(1.07),vec2(1.010),u);a*=e.x*e.y;float of=length(cam-at);if(of>.1){const vec2 h=vec2(.0075,.0056);float g=length(vec2(ld(u+vec2(h.x,0.))-ld(u-vec2(h.x,0.)),ld(u+vec2(0.,h.y))-ld(u-vec2(0.,h.y))));a*=1.-smoothstep(.30,1.15,g+(n-.5)*.5)*smoothstep(.12,.6,of);}if(a<.004)discard;o=vec4(enc(texture(TP,m).rgb),a);}`],
bird:[V+`in vec3 p;in vec3 nr;in vec4 k;in vec2 g;uniform mat3 BM;uniform mat4 BP;uniform vec3 bp;uniform vec4 fl;out vec3 w;out vec3 wn;out vec4 c;out vec2 uv;
void main(){vec3 q=p,n=nr;c=k;uv=g;
 if(k.w>.5&&k.w<2.5){float s=sign(q.x),x=abs(q.x),X=.055,Y=0.,th=0.,ds=(x-.055)/9.;   /* wing: bend along the span */
  for(int i=0;i<9;i++){float m=.055+(float(i)+.5)*ds;th=fl.x+fl.y*smoothstep(.22,.36,m)+fl.z*smoothstep(.48,.66,m)+fl.w*max(m-.72,0.)*3.;X+=cos(th)*ds;Y+=sin(th)*ds;}
  float fold=max(-fl.y-.12,0.);q=vec3(s*(X-sin(th)*q.y)*(1.-fold*.22),Y+cos(th)*p.y,q.z-fold*max(x-.45,0.)*.75);n=vec3(s*(-sin(th))*n.y+n.x*cos(th),cos(th)*n.y,n.z);}
 if(k.w>3.5){float z=q.z;q=vec3(.10*z*sin(6.*z-tm*5.)+q.x*.0062,-.105-.16*sin(min(z*1.4,1.)*3.1416)*(1.-z*.5)-.42*z+.085*z*sin(7.*z-tm*4.4+1.)+q.y*.0062,-.06-z*3.9);n=vec3(0.,1.,0.);}
 w=bp+BM*q;wn=BM*n;gl_Position=BP*vec4(w,1.);}`,
F+`in vec3 w;in vec3 wn;in vec4 c;in vec2 uv;uniform mat3 BM;void main(){vec3 n=normalize(wn),e=normalize(-w);float up=dot(n,e)*sign(dot(wn,wn));bool below=dot(n,e)<0.;if(c.w>.5&&c.w<3.5&&below)n=-n;vec3 a=c.rgb;
 if(c.w>.5&&c.w<1.5){float v=uv.y,u=uv.x;                       /* arm of the wing: rows of coverts, then the long feathers */
  float edge=.955-.05*abs(sin(u*31.));if(v>edge)discard;
  vec2 r=vec2(u*15.,v*8.5);r.x+=.5*mod(floor(r.y),2.);vec2 f=fract(r)-vec2(.5,0.);float sc=smoothstep(.30,.62,length(f*vec2(.9,.75)));
  float bar=smoothstep(.20,.32,v)*smoothstep(.54,.44,v);vec3 cov=mix(mix(vec3(.047,.028,.016),vec3(.110,.068,.036),bar),mix(vec3(.115,.068,.034),vec3(.270,.180,.092),bar),sc*.62);float t2=smoothstep(.50,.56,v);float ln=smoothstep(.10,.0,abs(fract(u*15.5)-.5)-.40);
  vec3 fe=mix(vec3(.098,.076,.056),vec3(.026,.018,.013),smoothstep(.56,.84,v));fe*=.62+.38*ln;fe*=1.-.22*step(.5,fract(v*9.+u*3.));
  a=mix(cov,fe,t2);a=mix(a,vec3(.20,.12,.055),smoothstep(.16,.02,v)*.5);if(below){vec3 ub=mix(vec3(.055,.034,.020),mix(vec3(.215,.180,.145),vec3(.045,.032,.024),smoothstep(.74,.93,v)),smoothstep(.36,.46,v));a=ub*(.7+.3*ln);}}
 else if(c.w>1.5&&c.w<2.5){float m=abs(uv.y-.5);a=mix(vec3(.060,.045,.033),vec3(.020,.014,.011),smoothstep(.05,.42,uv.x));if(below)a=mix(vec3(.33,.295,.25),vec3(.060,.046,.036),smoothstep(.16,.50,uv.x));a*=1.+.9*smoothstep(.06,.02,m)-.25*smoothstep(.30,.48,m);}
 else if(c.w>2.5&&c.w<3.5){float m=abs(uv.y-.5);a=mix(vec3(.125,.096,.070),vec3(.026,.018,.013),smoothstep(.62,.80,uv.x));a*=1.-.28*step(.55,fract(uv.x*7.))*step(uv.x,.62);a*=1.+.6*smoothstep(.07,.02,m)-.35*smoothstep(.34,.49,m);if(below)a*=1.35;}
 else if(c.w<.5&&c.r>.03&&c.b<.12){float q=sin(uv.x*70.)*sin(uv.y*58.);a*=.86+.30*q*q;}
 float fr=pow(1.-max(dot(n,e),0.),3.);vec3 l=lit(a,n,1.,1.)+(c.w<3.5?vec3(.10,.085,.06)*fr*.5:vec3(.06,0.,0.));o=vec4(enc(l),1.);}`],
water:[V+`in vec3 p;in float d;out vec3 w;out float dp;void main(){w=p;dp=d;gl_Position=VP*vec4(p-cam,1.);}`,
F+`in vec3 w;in float dp;uniform sampler2D TD,TR;void main(){vec3 e=cam-w;float L=length(e);e/=L;vec2 q=w.xz;vec2 fl=vec2(.62,.78)*tm*.45;float a=texture(TD,(q-fl)/31.).b-.5,b=texture(TD,(q.yx-fl.yx*1.3)/19.).b-.5,c=texture(TD,(q-fl*2.1)/5.3).b-.5,d=texture(TD,(q.yx+fl*.7)/3.1).b-.5;
 float fn=1./(1.+L*.010),f2=1./(1.+L*.05);vec2 n=vec2(a*.9+c*1.1*f2,b*.9+d*1.1*f2)*.17*fn;vec3 N=normalize(vec3(n.x,1.,n.y));float F=.02+.98*pow(1.-clamp(dot(e,N),0.,1.),5.);
 vec2 s=gl_FragCoord.xy/res;s+=vec2(n.x*.55,-abs(n.y)*1.3+n.y*.3)*vec2(.34,.42);vec3 r=vec3(0.);for(int i=0;i<4;i++){vec2 z=s+vec2(n.x*.02,(float(i)-1.5)*.0052*(1.+30./L));r+=pow(texture(TR,clamp(z,.002,.998)).rgb,vec3(2.2))*.25;}
 vec3 h=normalize(e+sun);float sp=pow(max(dot(N,h),0.),420.)*2.2;float sh=clamp(dp/1.7,0.,1.);vec3 body=mix(vec3(.105,.225,.185),vec3(.012,.120,.122),sh)*(1.+(a+b)*.6);
 vec3 k=mix(body,r*.93,clamp(F*.95+.05,0.,.9))+vec3(1.,.85,.6)*sp;float al=smoothstep(.0,.55,dp+(a+c)*.35)*.97;o=vec4(enc(haze(k,w)),al);}`],
};
const API=window.SkFlight=window.SkFlight||{};
API.boot=async function(cv,opt){
 const base=opt.base||'flight/',gl=cv.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:!!opt.keep});
 if(!gl)throw Error('webgl2');
 const aniso=gl.getExtension('EXT_texture_filter_anisotropic');
 const prog={};
 for(const n in S){const p=gl.createProgram();for(const [t,s] of [[gl.VERTEX_SHADER,S[n][0]],[gl.FRAGMENT_SHADER,S[n][1]]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))throw Error(n+': '+gl.getShaderInfoLog(h));gl.attachShader(p,h)}
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(n+': '+gl.getProgramInfoLog(p));
  const u={};for(let i=0,N=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<N;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name)}prog[n]={p,u,a:x=>gl.getAttribLocation(p,x)}}
 /* ---- data ---- */
 const z=await (await fetch(base+'flight.bin'+(opt.v||''))).arrayBuffer();
 const raw=await API.inflate(z),dv=new DataView(raw),hl=dv.getUint32(0,true),H=JSON.parse(new TextDecoder().decode(new Uint8Array(raw,4,hl)));
 const TY={f:Float32Array,H:Uint16Array,h:Int16Array,B:Uint8Array,I:Uint32Array,b:Int8Array},D=n=>{const m=H[n];return m&&new TY[m.t](raw,4+hl+m.o,m.n)};
 function pts(n,out,k){const m=H[n],b=D(n),c=m.c,N=c*3,q=new Uint16Array(N);for(let i=0;i<N;i++)q[i]=b[i]|b[i+N]<<8;
  for(let a=0;a<3;a++){let v=0;for(let i=0;i<c;i++){const d=q[a*c+i];v=(v+((d&1)?-((d+1)>>1):d>>1))&65535;out[k+i*3+[0,2,1][a]]=a==2?v*m.hs-20:(a?m.z0:m.x0)+v*m.sc}}return k+N}
 const names=Object.keys(H).filter(n=>n.startsWith('tin')),nv=names.reduce((s,n)=>s+H[n].c,0),vtx=new Float32Array(nv*3);let k=0;for(const n of names)k=pts(n,vtx,k);
 const xy=new Float64Array(nv*2);for(let i=0;i<nv;i++){xy[2*i]=vtx[3*i];xy[2*i+1]=vtx[3*i+2]}
 const tri=new API.Delaunay(xy).triangles;
 const vao=(p,list,idx)=>{const v=gl.createVertexArray();gl.bindVertexArray(v);for(const [n,buf,sz,ty,nm,st,of,dvsr] of list){const l=prog[p].a(n);if(l<0)continue;gl.bindBuffer(gl.ARRAY_BUFFER,buf);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,sz,ty,nm,st,of);if(dvsr)gl.vertexAttribDivisor(l,dvsr)}if(idx)gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,idx);gl.bindVertexArray(null);return v};
 const buf=(d,t=gl.ARRAY_BUFFER)=>{const b=gl.createBuffer();gl.bindVertexArray(null);gl.bindBuffer(t,b);gl.bufferData(t,d,gl.STATIC_DRAW);return b};
 const terr={v:vao('terrain',[['p',buf(vtx),3,gl.FLOAT,false,0,0]],buf(tri,gl.ELEMENT_ARRAY_BUFFER)),n:tri.length};
 const full=vao('sky',[['p',buf(new Float32Array([-1,-1,3,-1,-1,3])),2,gl.FLOAT,false,0,0]]);
 const th=D('thread'),tn=th.length/4,la=new Float32Array((tn+2)*2*5);for(let i=0;i<tn+2;i++)for(let s=0;s<2;s++){const j=Math.min(Math.max(i-1,0),tn-1),o=(i*2+s)*5;la.set(th.subarray(j*4,j*4+4),o);la[o+4]=s*2-1}
 const lb=buf(la),line={v:vao('line',[['a',lb,4,gl.FLOAT,false,20,0],['b',lb,4,gl.FLOAT,false,20,40],['c',lb,4,gl.FLOAT,false,20,80],['side',lb,1,gl.FLOAT,false,20,56]]),n:tn*2};
 const list=(n,f)=>{const a=D(n);return a?f(a,H[n]):null};
 const cornerB=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1]));
 const treeSet=(a)=>{const b=buf(a);return {v:vao('tree',[['q',cornerB,2,gl.FLOAT,false,0,0],['i0',b,3,gl.FLOAT,false,24,0,1],['i1',b,3,gl.FLOAT,false,24,12,1]]),n:a.length/6}};
 const trA=list('treesA',treeSet),trV=list('treesV',treeSet);
 const bx=[];{const c=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];for(let i=0;i<4;i++){const a=c[i],b=c[(i+1)%4],k=i%2?3:0,t=(p,y)=>bx.push(p[0],y,p[1],k);t(a,0);t(b,0);t(b,1);t(a,0);t(b,1);t(a,1)}
  const e=i=>bx.push(c[i][0],1,c[i][1],1),r=s=>bx.push(s*.5,1,0,2);e(0);e(1);r(1);e(0);r(1);r(-1);e(1);e(2);r(1);e(2);e(3);r(-1);e(2);r(-1);r(1);e(3);e(0);r(-1)}
 const bxB=buf(new Float32Array(bx)),boxes=list('boxes',a=>{const b=buf(a);return {v:vao('box',[['q',bxB,4,gl.FLOAT,false,0,0],['i0',b,3,gl.FLOAT,false,36,0,1],['i1',b,4,gl.FLOAT,false,36,12,1],['i2',b,2,gl.FLOAT,false,36,28,1]]),n:a.length/9}});
 const meshOf=n=>H[n+'P']&&{v:vao('mesh',[['p',buf(D(n+'P')),3,gl.FLOAT,false,0,0],['t',buf(D(n+'T')),2,gl.UNSIGNED_SHORT,true,0,0],['k',buf(D(n+'K')),4,gl.UNSIGNED_BYTE,true,0,0]],buf(D(n+'I'),gl.ELEMENT_ARRAY_BUFFER)),n:H[n+'I'].n};
 const mBridge=meshOf('br'),mVill=meshOf('vi');
 const water=H.watP&&{v:vao('water',[['p',buf(D('watP')),3,gl.FLOAT,false,16,0],['d',buf(D('watP')),1,gl.FLOAT,false,16,12]],buf(D('watI'),gl.ELEMENT_ARRAY_BUFFER)),n:H.watI.n};
 /* the photograph of the path as a relief seen from the spot where it was taken */
 const relief=H.phD&&(()=>{const m=H.phD,q=D('phD'),a=new Float32Array(m.w*m.h*6),ix=[],z0=m.az*Math.PI/180,F=[Math.sin(z0),-Math.cos(z0)],R=[-F[1],F[0]];
  for(let j=0,k=0;j<m.h;j++)for(let i=0;i<m.w;i++,k++){const u=-m.mx+i/(m.w-1)*(1+2*m.mx),v=-m.my+j/(m.h-1)*(1+2*m.my),l=q[k]/7000,d=Math.exp(l),x=(u-.5)/m.f*d,y=(.5-v)*m.asp/m.f*d;a.set([m.at[0]+F[0]*d+R[0]*x,m.at[1]+y,m.at[2]+F[1]*d+R[1]*x,l,u,v],k*6);if(i&&j)ix.push(k-m.w-1,k-m.w,k,k-m.w-1,k,k-1)}
  const f=new Float32Array(m.w*m.h);for(let i=0;i<f.length;i++)f[i]=q[i]/7000;const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.R16F,m.w,m.h,0,gl.RED,gl.FLOAT,f);for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
  const b=buf(a);return {t,v:vao('photo',[['p',b,4,gl.FLOAT,false,24,0],['t',b,2,gl.FLOAT,false,24,16]],buf(new Uint32Array(ix),gl.ELEMENT_ARRAY_BUFFER)),n:ix.length}})();
 /* the golden eagle, life size: body, hooked bill, slotted wings, fan tail, talons with the thread */
 const bird=(()=>{const a=[],put=(P,N,C,w,g)=>a.push(P[0],P[1],P[2],N[0],N[1],N[2],C[0],C[1],C[2],w,g[0],g[1]);
  const tube=(P,n,col,flat=.92)=>{const ring=(i,j)=>{const [z,r,y]=P[i],t=j/n*6.28318;return [Math.sin(t)*r,y-Math.cos(t)*r*flat,z]},nor=(i,j)=>{const A=P[Math.max(i-1,0)],B=P[Math.min(i+1,P.length-1)],t=j/n*6.28318,d=(B[0]-A[0])||1,s=-(B[1]-A[1])/d,l=Math.hypot(1,s);return [Math.sin(t)/l,-Math.cos(t)/l,s/l]};
   for(let i=0;i<P.length-1;i++)for(let j=0;j<n;j++)for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]])put(ring(i+u,j+v),nor(i+u,j+v),col(P[i+u][0],-Math.cos((j+v)/n*6.28318)),0,[(j+v)/n,P[i+u][0]])};
  const mix=(A,B,k)=>A.map((x,i)=>x+(B[i]-x)*k),st2=(x,a,b)=>{x=Math.min(Math.max((x-a)/(b-a),0),1);return x*x*(3-2*x)};
  const dark=[.046,.028,.016],belly=[.080,.049,.028],gold=[.42,.225,.070],face=[.17,.095,.040];
  tube([[-.36,.004,.012],[-.30,.034,.010],[-.22,.066,.004],[-.12,.094,-.004],[0,.110,-.008],[.09,.108,-.004],[.17,.090,.006],[.225,.070,.018],[.27,.0585,.028],[.31,.0565,.034],[.345,.0535,.036],[.375,.043,.033],[.397,.030,.028]],16,(z,y)=>mix(mix(belly,dark,st2(y,-.5,.3)),mix(face,gold,st2(y,-.35,.45)),st2(z,.13,.25)));
  tube([[.392,.0265,.026],[.415,.0215,.025],[.436,.0170,.020],[.452,.0120,.012],[.462,.0070,.001],[.466,.0012,-.014]],8,(z)=>z<.416?[.72,.47,.05]:z<.43?[.30,.24,.13]:[.045,.045,.05],1.25);
  for(const s of [-1,1]){for(const [z,y,r] of [[.347,.047,.0105]])for(let i=0;i<4;i++)for(let j=0;j<6;j++)for(const [u,v] of [[0,0],[0,1],[1,1],[0,0],[1,1],[1,0]]){const t=(i+u)/4*3.1416,f=(j+v)/6*6.2832,n=[Math.sin(t)*Math.cos(f),Math.cos(t),Math.sin(t)*Math.sin(f)];put([s*.0445+n[0]*r,y+n[1]*r,z+n[2]*r],n,n[0]*s>.72?[.01,.008,.006]:[.55,.27,.03],0,[0,0])}
   tube([[-.17,.002,-.098],[-.14,.017,-.100],[-.09,.022,-.098],[-.04,.014,-.090],[-.02,.003,-.084]].map(q=>q),7,()=>[.62,.42,.06]);const n0=a.length-4*7*6*12;for(let i=n0;i<a.length;i+=12)a[i]+=s*.042;
   /* arm */
   const X=[.045,.12,.20,.29,.38,.46,.54,.61,.68,.735],LE=[.125,.172,.204,.228,.243,.250,.244,.226,.202,.176],TE=[-.205,-.262,-.298,-.314,-.312,-.298,-.279,-.258,-.236,-.214],M=8;
   const P=(i,j)=>{const v=j/M,z=LE[i]+(TE[i]-LE[i])*v,h=.034*Math.pow(1-X[i]/.95,.6)*(v<.22?Math.sqrt(v/.22):1-Math.pow((v-.22)/.78,1.6)*.9);return [s*X[i],h,z]};
   const Q=(i,j)=>{const A=P(Math.max(i-1,0),j),B=P(Math.min(i+1,9),j),C=P(i,Math.max(j-1,0)),D3=P(i,Math.min(j+1,M)),u=[B[0]-A[0],B[1]-A[1],B[2]-A[2]],v=[D3[0]-C[0],D3[1]-C[1],D3[2]-C[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1,k=n[1]<0?-1/l:1/l;return n.map(x=>x*k)};
   for(let i=0;i<9;i++)for(let j=0;j<M;j++)for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]])put(P(i+u,j+v),Q(i+u,j+v),dark,1,[X[i+u]/.75,(j+v)/M]);
   /* seven slotted primaries */
   const tip=[[.955,.128],[1.030,.050],[1.055,-.040],[1.035,-.132],[.980,-.212],[.905,-.274],[.815,-.310]];
   tip.forEach(([tx,tz],i)=>{const f=i/6,bx=.700-.035*f*f,bz=.160-.355*f,dx=tx-bx,dz=tz-bz,l=Math.hypot(dx,dz),px=-dz/l,pz=dx/l,W=[.037,.044,.041,.034,.029,.023,.003],S=[0,.22,.42,.60,.78,.93,1];
    for(let q=0;q<6;q++){const c=(o,e)=>{const y=S[o],cv=.018*y*y*-1;return [s*(bx+dx*y+px*W[o]*e),.004+.0035*(i%2)+cv*0,bz+dz*y+pz*W[o]*e-.02*y*y]};for(const [u,v] of [[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]])put(c(q+u,v),[0,1,0],dark,2,[S[q+u],v*.5+.5])}})}
  /* fan tail */
  for(let i=0;i<9;i++){const an=(i-4)*.098,sn=Math.sin(an),cs=Math.cos(an),W=[.018,.026,.031,.034,.030,.010],S=[0,.25,.5,.75,.93,1],L=.345-.012*Math.abs(i-4);for(let q=0;q<5;q++){const c=(o,e)=>[sn*L*S[o]+cs*W[o]*e,.006-.0025*Math.abs(i-4)+(i%2?.002:0),-.265-cs*L*S[o]+sn*W[o]*e];for(const [u,v] of [[0,-1],[1,-1],[1,1],[0,-1],[1,1],[0,1]])put(c(q+u,v),[0,1,0],dark,3,[S[q+u],v*.5+.5])}}
  for(let i=0;i<40;i++){const s0=i/40,s1=(i+1)/40,r=[.62,.020,.016];for(const [x,y] of [[1,0],[0,1]])for(const q of [[-1,s0],[1,s0],[1,s1],[-1,s0],[1,s1],[-1,s1]])put([q[0]*x,q[0]*y,q[1]],[0,1,0],r,4,[0,0])}
  const b=buf(new Float32Array(a));return {v:vao('bird',[['p',b,3,gl.FLOAT,false,48,0],['nr',b,3,gl.FLOAT,false,48,12],['k',b,4,gl.FLOAT,false,48,24],['g',b,2,gl.FLOAT,false,48,40]]),n:a.length/12}})();
 let rt=null;function target(w,h){if(rt&&rt.w===w&&rt.h===h)return rt;if(rt){gl.deleteTexture(rt.t);gl.deleteFramebuffer(rt.f);gl.deleteRenderbuffer(rt.d)}const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA8,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  for(const k of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER])gl.texParameteri(gl.TEXTURE_2D,k,gl.LINEAR);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
  const f=gl.createFramebuffer(),d=gl.createRenderbuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.bindRenderbuffer(gl.RENDERBUFFER,d);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,d);gl.bindFramebuffer(gl.FRAMEBUFFER,null);return rt={t,f,d,w,h}}
 /* ---- pictures ---- */
 const tex={},one=(r,g,b,a=255)=>{const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([r,g,b,a]));return t};
 const grey=one(188,188,188),clear=one(0,0,0,0);
 async function pic(n,f,{wrap=false,wx=false,mip=true,half=false}={}){const r=await fetch(base+f+(opt.v||''));if(!r.ok)throw Error(f);const bl=await r.blob(),io={premultiplyAlpha:'none',colorSpaceConversion:'none'};let im=await createImageBitmap(bl,io);if(half){const w=im.width>>1,h=im.height>>1;im.close();im=await createImageBitmap(bl,{...io,resizeWidth:w,resizeHeight:h,resizeQuality:'high'})}
  const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texImage2D(gl.TEXTURE_2D,0,gl.SRGB8_ALPHA8,gl.RGBA,gl.UNSIGNED_BYTE,im);im.close();
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,wrap||wx?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,wrap?gl.REPEAT:gl.CLAMP_TO_EDGE);
  if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(aniso)gl.texParameterf(gl.TEXTURE_2D,aniso.TEXTURE_MAX_ANISOTROPY_EXT,8)}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  tex[n]=t;return t}
 /* ---- camera ---- */
 const K=D('cam'),nc=H.cam.cols,fps=H.cam.fps,dur=H.cam.dur,cn=K.length/nc;
 function originalSample(t){const f=Math.min(Math.max(t*fps,0),cn-1.001),i=f|0,u=f-i,r=new Float64Array(nc),g=(j,c)=>K[Math.min(Math.max(j,0),cn-1)*nc+c];
  for(let c=0;c<nc;c++){const a=g(i-1,c),b=g(i,c),d=g(i+1,c),e=g(i+2,c);r[c]=c==6?b+(d-b)*u:.5*(2*b+(d-a)*u+(2*a-5*b+4*d-e)*u*u+(3*b-a-3*d+e)*u*u*u)}return r}
 const D2=Math.PI/180,clamp=(x,a,b)=>Math.min(Math.max(x,a),b),ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
 const interp=(T,V,x)=>{if(x<=T[0])return V[0];for(let i=1;i<T.length;i++)if(x<=T[i]){const u=(x-T[i-1])/(T[i]-T[i-1]);return V[i-1]+(V[i]-V[i-1])*u}return V[V.length-1]};
 function fin(asp,t){const v=Math.min(62,2*Math.atan(Math.tan(26.4*D2)/asp)/D2),h=2*Math.atan(Math.tan(v/2*D2)*asp)/D2;const el=clamp(21.5-v/2,0,9.6),low=Math.max(0,el-(v/2-6.9))*(1-ss(57.5,59.7,t));   /* wide screens: first the path, then the eyes go up to the mountain */
  return {v,el:(el-low)*D2,az:(H.phD.az+Math.max(0,(51-h)*.34))*D2}}
 const st={VP:new Float32Array(16),cb:new Float32Array(9),cam:[0,0,0]};
 function view(c,w,h,off,t){let [x,y,z,tx,ty,tz,,roll,fov]=c;let fx=tx-x,fy=ty-y,fz=tz-z,l=Math.hypot(fx,fy,fz);fx/=l;fy/=l;fz/=l;const asp=w/h;let vf=asp<1?Math.min(fov*(1+.42*(1-asp)),78):asp>1.9?fov*Math.pow(1.9/asp,.6):fov;
  const we=H.phD?ss(52.8,56.9,t):0;if(we>0){const e=fin(asp,t);let ya=Math.atan2(fx,-fz),pi=Math.asin(fy),da=e.az-ya;da-=Math.round(da/6.2831853)*6.2831853;ya+=da*we;pi+=(e.el-pi)*we;vf+=(e.v-vf)*we;fx=Math.sin(ya)*Math.cos(pi);fz=-Math.cos(ya)*Math.cos(pi);fy=Math.sin(pi)}
  if(off){const cy=Math.cos(off[0]),sy=Math.sin(off[0]);[fx,fz]=[fx*cy-fz*sy,fx*sy+fz*cy];const p=Math.asin(fy)+off[1],q=Math.hypot(fx,fz);fx*=Math.cos(p)/q;fz*=Math.cos(p)/q;fy=Math.sin(p)}
  let rx=-fz,rz=fx,m=Math.hypot(rx,rz);rx/=m;rz/=m;let ux=-rz*fy,uy=rz*fx-rx*fz,uz=rx*fy;ux=0*fz-rz*fy;uy=rz*fx-rx*fz;uz=rx*fy-0*fx;
  const cr=Math.cos(roll),sr=-Math.sin(roll);const R=[rx*cr+ux*sr,uy*sr,rz*cr+uz*sr],U=[ux*cr-rx*sr,uy*cr,uz*cr-rz*sr];
  const f=1/Math.tan(vf*Math.PI/360);if(st.par){x+=R[0]*st.par[0]+U[0]*st.par[1];y+=R[1]*st.par[0]+U[1]*st.par[1];z+=R[2]*st.par[0]+U[2]*st.par[1]}
  const g=st.near||1,far=140000,A=-(far+g)/(far-g),B=-2*far*g/(far-g),P=st.VP;
  P[0]=R[0]*f/asp;P[4]=R[1]*f/asp;P[8]=R[2]*f/asp;P[12]=0;P[1]=U[0]*f;P[5]=U[1]*f;P[9]=U[2]*f;P[13]=0;P[2]=-fx*A;P[6]=-fy*A;P[10]=-fz*A;P[14]=B;P[3]=fx;P[7]=fy;P[11]=fz;P[15]=0;
  st.cb.set([R[0]*asp/f,R[1]*asp/f,R[2]*asp/f,U[0]/f,U[1]/f,U[2]/f,-fx,-fy,-fz]);st.cam=[x,y,z];st.roll=roll;st.R=R;st.U=U;st.F=[fx,fy,fz];st.f=f;st.asp=asp}
 const setA=(p,i,m)=>{gl.uniform4f(p.u['A'+i],m.o[0],m.o[1],m.u[0],m.u[1]);gl.uniform2f(p.u['I'+i],1/m.w,1/m.h)};
 const bind=(p,n,i,t)=>{if(p.u[n]===undefined)return;gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(p.u[n],i)};
 function use(n,W,H2,t){const p=prog[n];gl.useProgram(p.p);if(p.u.VP)gl.uniformMatrix4fv(p.u.VP,false,st.VP);if(p.u.cam)gl.uniform3fv(p.u.cam,st.cam);if(p.u.sun)gl.uniform3fv(p.u.sun,H.patch.sun);if(p.u.res)gl.uniform2f(p.u.res,W,H2);if(p.u.tm)gl.uniform1f(p.u.tm,t);if(p.u.hz)gl.uniform1f(p.u.hz,st.hz);if(p.u.mr)gl.uniform2f(p.u.mr,st.mir?1:0,H.patch.yw||0);return p}
 function scene(t,W,Hh){gl.viewport(0,0,W,Hh);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE);
  const M=H.patch,early=t<13;let p;
  if(mBridge&&t<9){p=use('mesh',W,Hh,t);bind(p,'TA',0,tex.atlas||grey);bind(p,'TP',1,clear);gl.uniform1f(p.u.phK,0);gl.bindVertexArray(mBridge.v);gl.drawElements(gl.TRIANGLES,mBridge.n,gl.UNSIGNED_INT,0)}
  if(boxes){p=use('box',W,Hh,t);gl.bindVertexArray(boxes.v);gl.drawArraysInstanced(gl.TRIANGLES,0,42,boxes.n)}
  if(mVill&&t>30){p=use('mesh',W,Hh,t);bind(p,'TA',0,tex.atlas||grey);bind(p,'TP',1,clear);gl.uniform1f(p.u.phK,0);gl.bindVertexArray(mVill.v);gl.drawElements(gl.TRIANGLES,mVill.n,gl.UNSIGNED_INT,0)}
  p=use('terrain',W,Hh,t);setA(p,0,M.t0);setA(p,1,M.t1);setA(p,2,M.t2);const nr=t<20?M.t4:M.t3,nt=t<20?tex.t4:tex.t3;if(nr)setA(p,3,nr);
  gl.uniform4f(p.u.nearK,tex.t2?1:0,nr&&nt?1:0,t>10?1:0,0);bind(p,'T0',0,tex.t0||grey);bind(p,'T1',1,tex.t1||grey);bind(p,'T2',2,tex.t2||grey);bind(p,'T3',3,nt||grey);bind(p,'TD',4,tex.td||grey);
  gl.bindVertexArray(terr.v);gl.drawElements(gl.TRIANGLES,terr.n,gl.UNSIGNED_INT,0);
  const tr=early?trA:t>30?trV:null;if(tr&&tex.trees){p=use('tree',W,Hh,t);gl.uniform1fv(p.u['tk[0]']||p.u.tk,H.patch.trees);gl.uniform1f(p.u.far0,early?9000:365);early?gl.uniform3f(p.u.tint,1,1,1):gl.uniform3f(p.u.tint,.78,.88,.80);bind(p,'TT',0,tex.trees);gl.bindVertexArray(tr.v);gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,tr.n)}
  p=use('sky',W,Hh,t);gl.uniformMatrix3fv(p.u.cb,false,st.cb);bind(p,'TS',0,tex.sky||clear);gl.uniform1f(p.u.skyOn,tex.sky?1:0);gl.depthMask(false);gl.depthRange(1,1);gl.bindVertexArray(full);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthRange(0,1)}
 /* bird: place in front of the camera, flap in bursts, bank with the turns */
 const wob=t=>[.55*Math.sin(t*.53+.4)+.45*Math.sin(t*.91+2.1),.5*Math.sin(t*.67+1.3)+.5*Math.sin(t*1.13)];
 function birdAt(t){const [a,b]=wob(t),wide=Math.min(st.asp,1.5);let d=interp([0,1.2,3,5.5,8,20,52,54.6],[4.6,7.4,8.6,8.2,8.8,9.4,9.2,9.6],t),x=interp([0,1,3,5,8],[-.80,-.38,-.12,.04,.08],t)+a*.17*ss(1,5,t),y=interp([0,1,3,5,8,50,53],[.34,-.06,-.15,-.12,-.20,-.21,-.12],t)+b*.07;
  const approach=ss(27,32,t)*(1-ss(51,55,t));x-=.32*approach;y-=.21*approach;
  let p=[0,1,2].map(i=>st.cam[i]+st.F[i]*d+st.R[i]*x*d*wide/st.f+st.U[i]*y*d/st.f);const e=ss(54.4,56.6,t);
  if(e>0){const u=clamp((t-54.4)/5.2,0,1),az=(112-13*u+4*Math.sin(u*7))*D2,el=(1.5+14.5*ss(.05,.9,u))*D2,l=12*Math.exp(4.1*u*u*(1.6-.6*u)),g=[-50+Math.sin(az)*Math.cos(el)*l,647.2+Math.sin(el)*l,-14-Math.cos(az)*Math.cos(el)*l];p=p.map((v,i)=>v+(g[i]-v)*e)}return p}
 function drawBird(t,W,Hh){if(t>59.5)return;const p0=st.bird=birdAt(t),h=.06,A=sampleCam(t-h),B=sampleCam(t+h);const p=use('bird',W,Hh,t);
  const w1=wob(t-h),w2=wob(t+h),sx=(w2[0]-w1[0])/(2*h),sy=(w2[1]-w1[1])/(2*h);let F=[0,1,2].map(i=>st.F[i]*.55+(B[i]-A[i])/Math.max(1e-3,Math.hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]))*.45+st.R[i]*sx*.22+st.U[i]*(sy*.18+.27));const g=ss(54.8,55.8,t);if(g>0){const n1=birdAt(t+.05),q=[n1[0]-p0[0],n1[1]-p0[1]+.02,n1[2]-p0[2]],l=Math.hypot(...q)||1;F=F.map((v,i)=>v*(1-g)+q[i]/l*g)}
  let l=Math.hypot(...F);F=F.map(v=>v/l);let R=[-F[2],0,F[0]];l=Math.hypot(...R);R=R.map(v=>v/l);let U=[R[1]*F[2]-R[2]*F[1],R[2]*F[0]-R[0]*F[2],R[0]*F[1]-R[1]*F[0]];const rl=clamp(sx*1.15+(st.roll||0)*2.4+.10*Math.sin(t*2.3),-1.05,1.05),cr=Math.cos(rl),sr=Math.sin(rl);const R2=R.map((v,i)=>v*cr-U[i]*sr),U2=U.map((v,i)=>v*cr+R[i]*sr);
  const burst=ss(-.1,.45,Math.sin(t*1.25+.6)+.5*Math.sin(t*.61+1)+(t<2.2||(t>6&&t<9)||t>54.6?.8:0)),ph=t*14.2,sw=Math.sin(ph),lag=Math.sin(ph-1.05),lg2=Math.sin(ph-1.75);gl.uniformMatrix3fv(p.u.BM,false,[...R2,...U2,...F].map(v=>v*1.3*(1-.58*ss(26,32,t))));gl.uniform3f(p.u.bp,p0[0]-st.cam[0],p0[1]-st.cam[1],p0[2]-st.cam[2]);{const B2=new Float32Array(st.VP),n=.25,fa=400,A2=-(fa+n)/(fa-n),B3=-2*fa*n/(fa-n);B2[2]=-st.F[0]*A2;B2[6]=-st.F[1]*A2;B2[10]=-st.F[2]*A2;B2[14]=B3;gl.uniformMatrix4fv(p.u.BP,false,B2)}gl.uniform4f(p.u.fl,.13+burst*(.50*sw+.04),-.05+burst*(.30*lag-.10),.03+burst*.26*lg2,.34-burst*.55*Math.cos(ph-1.2));
  gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);gl.bindVertexArray(bird.v);gl.drawArrays(gl.TRIANGLES,0,bird.n)}
 // Bin nearby terrain triangles once. Use the same mesh for the sightlines and outlines.
 const cells=new Map(),cell=v=>Math.floor(v/160),key=(i,j)=>i*256+j;
 for(let p=0;p<tri.length;p+=3){
  const a=3*tri[p],b=3*tri[p+1],c=3*tri[p+2];
  const l=Math.max(-32,cell(Math.min(vtx[a],vtx[b],vtx[c]))),r=Math.min(22,cell(Math.max(vtx[a],vtx[b],vtx[c])));
  if(l>r)continue;
  const n=Math.max(-23,cell(Math.min(vtx[a+2],vtx[b+2],vtx[c+2]))),s=Math.min(31,cell(Math.max(vtx[a+2],vtx[b+2],vtx[c+2])));
  for(let i=l;i<=r;i++)for(let j=n;j<=s;j++){
   const h=key(i,j);if(!cells.has(h))cells.set(h,[]);cells.get(h).push(p)
  }
 }
 function ground(x,z,def){
  const pool=cells.get(key(cell(x),cell(z)));if(!pool)return def;
  for(const p of pool){
   const a=tri[p]*3,b=tri[p+1]*3,c=tri[p+2]*3,dx=x-vtx[a],dz=z-vtx[a+2],
    bx=vtx[b]-vtx[a],bz=vtx[b+2]-vtx[a+2],cx=vtx[c]-vtx[a],cz=vtx[c+2]-vtx[a+2],det=bx*cz-bz*cx;
   if(!det)continue;
   const u=(dx*cz-dz*cx)/det,v=(dz*bx-dx*bz)/det;
   if(u>=-1e-6&&v>=-1e-6&&u+v<=1.000001)return vtx[a+1]*(1-u-v)+vtx[b+1]*u+vtx[c+1]*v
  }
  return def
 }
 const local=(lat,lng,y)=>{const x=(lng-21.2635)*86000,z=(39.41608-lat)*111000;return [x,ground(x,z,y),z]};
 const sights=(window.skarpariStops||[]).map(([,lat,lng,alt],j)=>{
  const [x,y,z]=local(lat,lng,alt),[heading,range,tilt]=window.skarpariViews[j];
  const ring=window.skarpariRings[j].map(([a,b])=>{const p=local(a,b,y);p[1]+=5;return p});
  // Search around the intended view for the lowest unobstructed angle.
  let best=null;
  for(const offset of [0,10,-10,20,-20,32,-32]){
   if(heading+offset<211||heading+offset>295)continue;
   const az=(heading+offset)*D2,dx=-Math.sin(az)*range,dz=Math.cos(az)*range;
   let rise=range/Math.tan(tilt*D2);
   for(let d=40;d<=range;d+=25){
    const u=d/range,h=ground(x+dx*u,z+dz*u,y);
    rise=Math.max(rise,(h-y+Math.min(110,d*.08))/u)
   }
   const score=rise/range+Math.abs(offset)*.0035;
   if(!best||score<best.score)best={x,y,z,az,range,rise,score,ring}
  }
  return best
 });
 function sample(t){
  const c=originalSample(t);
  if(!sights.length||t<=30||t>=54.5)return c;
  if(t>46.4){
   // Stay on the village side of the river, then approach the fountain from the SE.
   const last=sights[12],u=ss(46.4,51.8,t),h=ss(48,52.8,t),v=ss(51.8,54.5,t);
   const cx=last.x-Math.sin(last.az)*last.range,cz=last.z+Math.cos(last.az)*last.range;
   const mix=(a,b,f)=>a+(b-a)*f;
   const x=mix(cx,82,u),z=mix(cz,85,u);
   const y=Math.max(ground(x,z,650)+105,mix(last.y+last.rise,790,h));
   const [tx,ty,tz]=local(39.41588889,21.26369444,645);
   const pose=[x,y,z,mix(last.x,tx,u),mix(last.y+last.range*.035,ty+4,u),mix(last.z,tz,u),c[6],0,39+10*u];
   for(let j=0;j<pose.length;j++)c[j]=mix(pose[j],c[j],v);
   return c
  }
  const u=clamp((t-32)/1.2,0,12), k=Math.min(11,Math.floor(u)), a=sights[k], b=sights[k+1];
  const f=ss(.14,.86,u-k),mix=p=>a[p]+(b[p]-a[p])*f;
  const x=mix('x'),y=mix('y'),z=mix('z'),turn=b.az-a.az;
  const az=a.az+Math.atan2(Math.sin(turn),Math.cos(turn))*f+.06*Math.sin((t-32)*Math.PI/1.2);
  const reach=mix('range'),cx=x-Math.sin(az)*reach,cz=z+Math.cos(az)*reach;
  const arch=Math.sin(Math.PI*f),cy=Math.max(y+mix('rise')+arch*350,ground(cx,cz,0)+135);
  const w=ss(30,31.72,t);
  const pose=[cx,cy,cz,x,y+reach*.035,z,c[6],0,39+arch*6];
  for(let j=0;j<pose.length;j++)c[j]+=(pose[j]-c[j])*w;
  c[1]=Math.max(c[1],ground(c[0],c[2],0)+110*w);
  return c
 }
 const sampleCam=t=>{const c=sample(t);return [c[0],c[1],c[2]]};
 function render(t,off){const W=cv.width,Hh=cv.height,c=sample(t);const alt=c[1];st.near=t<9?.35+Math.max(0,t-6)*3:t>48?Math.max(.12,6-(t-48)*1.6):20;st.hz=t>47?3.1e-5:3.4e-5;view(c,W,Hh,off,t);let p;
  const wet=water&&t<8;if(wet){const r=target(W>>1,Hh>>1);gl.bindFramebuffer(gl.FRAMEBUFFER,r.f);st.mir=true;scene(t,r.w,r.h);st.mir=false;gl.bindFramebuffer(gl.FRAMEBUFFER,null)}
  scene(t,W,Hh);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  if(wet){p=use('water',W,Hh,t);bind(p,'TD',0,tex.td||grey);bind(p,'TR',1,rt.t);gl.bindVertexArray(water.v);gl.drawElements(gl.TRIANGLES,water.n,gl.UNSIGNED_INT,0)}
  const pt=tex.photo||null;if(relief&&t>53.6&&pt){const fr=interp([53.7,54.6,55.3,55.8,56.3,56.8,57.3],[8.9,6.9,4.3,3.2,2.2,1.1,-.7],t);gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT);p=use('photo',W,Hh,t);bind(p,'TP',0,pt);bind(p,'TD',1,tex.td||grey);bind(p,'TL',2,relief.t);gl.uniform4f(p.u.lg,H.phD.mx,H.phD.my,H.phD.w,H.phD.h);gl.uniform1f(p.u.fr,fr);{const m=H.phD,z0=m.az*D2;gl.uniform3fv(p.u.at,m.at);gl.uniform3f(p.u.pF,Math.sin(z0),0,-Math.cos(z0));gl.uniform2f(p.u.pk,m.f,m.f/m.asp)}gl.bindVertexArray(relief.v);gl.drawElements(gl.TRIANGLES,relief.n,gl.UNSIGNED_INT,0)}
  p=use('line',W,Hh,t);const u=Math.min(W,Hh*1.6)/1100;gl.uniform1f(p.u.px,Math.max((t>29&&t<52?5.6:4.4)*u,3));gl.uniform1f(p.u.wm,.055);gl.uniform1f(p.u.head,c[6]);gl.uniform1f(p.u.bias,alt>900?.00045:.0002);gl.uniform3f(p.u.col,.80,.028,.022);
  gl.bindVertexArray(line.v);gl.drawArrays(gl.TRIANGLE_STRIP,0,line.n);gl.depthMask(true);gl.disable(gl.BLEND);
  if(!opt.nobird&&t>.02)drawBird(t,W,Hh);gl.bindVertexArray(null);return c}
 return {gl,render,pic,tex,sample,sights,dur,H,D,st,prog,vao,buf,use,bind,project(x,y,z){const P=st.VP,a=x-st.cam[0],b=y-st.cam[1],c=z-st.cam[2],w=P[3]*a+P[7]*b+P[11]*c;return w<=0?null:[(P[0]*a+P[4]*b+P[8]*c)/w*.5+.5,.5-(P[1]*a+P[5]*b+P[9]*c)/w*.5,w]}}
};
API.inflate=async b=>await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
})();
