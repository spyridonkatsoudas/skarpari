/* Skarpari on foot: ground, trees, houses and river, drawn with WebGL2. No outside libraries. */
(()=>{'use strict';
const API=window.SkTour=window.SkTour||{},TAU=Math.PI*2;
const HEAD=`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;precision highp sampler2DArray;precision highp sampler2DShadow;
uniform vec3 cam,sun;uniform float tm,hz;uniform vec2 res;uniform mat4 VP;
uniform sampler2D HT,LT,CV,RA,RB,SP,RO;uniform vec4 GR;uniform vec2 HN;
vec4 bs(float t){float s=1.-t,t2=t*t,t3=t2*t;return vec4(s*s*s,3.*t3-6.*t2+4.,-3.*t3+3.*t2+3.*t+1.,t3)/6.;}
float hB(vec2 p){vec2 u=(p-GR.xy)*.5,i=floor(u);vec4 a=bs(u.x-i.x),b=bs(u.y-i.y);ivec2 c=ivec2(i),m=ivec2(HN)-1;float s=0.;for(int j=0;j<4;j++){float r=0.;for(int k=0;k<4;k++)r+=a[k]*texelFetch(HT,clamp(c+ivec2(k-1,j-1),ivec2(0),m),0).r;s+=b[j]*r;}return s;}
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
vec2 h22(vec2 p){vec3 a=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yzx+33.33);return fract((a.xx+a.yz)*a.zy);}
`,FS=HEAD+`out vec4 o;
uniform sampler2DShadow SM;uniform mat4 SV;uniform vec4 SQ;uniform float ss;
const vec3 SU=vec3(.92,.86,.76),SK=vec3(.78,.84,.94),BN=vec3(.105,.10,.085);
vec3 bare(vec3 c){float g=clamp((c.g-max(c.r*.90,c.b*1.05))*22.,0.,1.);float l=dot(c,vec3(.3,.6,.1));return mix(c,l*vec3(1.20,1.0,.86),g*.80);}
vec3 tone(vec3 l){l*=1.12;return l*(1.+l/6.5)/(1.+l*.62);}
const vec3 HB=vec3(.345,.405,.480),HW=vec3(.16,.14,.11);
vec3 hazeCol(vec3 v){float s=max(dot(v,sun),0.);float up=clamp(v.y*3.,0.,1.);return mix(HB*1.05,vec3(.50,.555,.62),(1.-up)*.75)+HW*(pow(s,5.)*.34+pow(s,40.)*.25);}
vec3 haze(vec3 c,vec3 w){vec3 d=w-cam;float L=length(d);vec3 v=d/L;float a=exp(-max(cam.y,0.)/1500.),b=exp(-max(w.y,0.)/1500.),k=(w.y-cam.y)/1500.;
 float f=abs(k)>.01?(a-b)/k:(a+b)*.5;float t=1.-exp(-L*f*hz);t=max(t*.96,smoothstep(38000.,76000.,L));return mix(c,hazeCol(v),t);}
vec3 enc(vec3 c){return mix(c*12.92,1.055*pow(max(c,vec3(1e-4)),vec3(1./2.4))-.055,step(.0031308,c));}
float smap(vec3 w,vec3 n,float bias){vec3 q=(SV*vec4(w+n*bias+sun*bias*.6,1.)).xyz;vec2 e=1./vec2(textureSize(SM,0));float s=texture(SM,q)*2.;s+=texture(SM,q+vec3(e.x*1.1,e.y*.45,0.));s+=texture(SM,q+vec3(-e.x*1.1,-e.y*.45,0.));s+=texture(SM,q+vec3(-e.x*.45,e.y*1.1,0.));s+=texture(SM,q+vec3(e.x*.45,-e.y*1.1,0.));return s/6.;}
float sunAt(vec3 w,vec3 n,float bias){vec2 t=(w.xz-GR.xy)*GR.zw;float f=texture(LT,t).r;f*=f;vec3 q=abs((SV*vec4(w,1.)).xyz*2.-1.);float k=max(smoothstep(.80,.97,max(q.x,q.y)),1.-ss);if(k<1.){float s=smap(w,n,bias)*texture(CV,t).g;f=mix(s,f,k);}return f;}
vec3 bump(vec3 n,vec3 d,float h,float k){vec3 a=dFdx(d),b=dFdy(d);vec3 r1=cross(b,n),r2=cross(n,a);float e=dot(a,r1);vec3 g=sign(e)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(e)*n-g*k);}
`;
const S={
/* ---------------------------------------------------------------- ground */
ground:[HEAD+`in vec2 q;uniform vec3 R;uniform vec4 B;out vec3 w;
void main(){float s=R.z;vec2 p=R.xy+q*s,d=abs(p-cam.xz)/(48.*s);float a=smoothstep(.70,.95,max(d.x,d.y));p-=fract(q*.5)*2.*s*a;vec2 e=clamp(p,B.xy,B.zw),v=abs(p-e);w=vec3(e.x,hB(e)-min(max(v.x,v.y)*.5,10.),e.y);gl_Position=VP*vec4(w-cam,1.);}`,
FS+`in vec3 w;uniform sampler2D NT;uniform sampler2DArray MT;uniform vec4 cur;uniform vec4 T0,T1;uniform sampler2D FT;uniform vec4 FTq;
vec2 GX,GY;vec3 A;float W,H;
vec3 mt(float l,vec2 p,float k){return textureGrad(MT,vec3(p*k,l),GX*k,GY*k).rgb;}
void put(vec3 c,float w,float mean){float l=dot(c,vec3(.3,.6,.1))/mean,k=w*clamp(.2+l*.8,.05,1.9);k*=k;A+=c*k;H+=l*k;W+=k;}
void over(vec3 c,float mean,float m){float l=dot(c,vec3(.3,.6,.1))/mean;A=mix(A,c,m);H=mix(H,l,m);}
void main(){
#ifdef HOLE
 {vec2 e=w.xz-T0.xy;float a=dot(e,-T0.zw),b=dot(e,vec2(-T0.w,T0.z));if(a>-.1&&a<72.&&abs(b)<4.6&&w.y<T1.x+9.)discard;}
#endif
 vec3 d=w-cam;float L=length(d);vec2 t=(w.xz-GR.xy)*GR.zw;vec2 p=w.xz;GX=dFdx(p);GY=dFdy(p);
 vec2 g=texture(NT,((p-GR.xy)*.5+.5)/HN).rg;vec3 n=normalize(vec3(-g.x,1.,-g.y));vec3 s=texture(SP,t).rgb,lt=texture(LT,t).rgb;vec4 a=texture(RA,t),b=texture(RB,t);
 float gr=max(1.-s.r-s.g-s.b,0.);A=vec3(0.);W=1e-5;H=0.;vec3 mac=vec3(1.);float m=lt.b-.5;
 float v2=texture(MT,vec3(p.yx/37.+.31,1.)).g;
 if(gr>.02){vec3 c=mt(0.,p,1./2.4);if(L>7.)c=mix(c,mt(0.,p.yx+3.1,1./8.7),smoothstep(7.,34.,L)*.6);c*=vec3(.90,.74,.62);c=mix(c,c*vec3(1.42,1.04,.72),clamp(m*1.9+.22,0.,.8));put(c,gr,.075);}
 if(s.r>.02){vec3 c=mt(1.,p,1./3.);if(L>7.)c=mix(c,mt(1.,p.yx+1.7,1./10.3),smoothstep(7.,34.,L)*.5);put(c*vec3(.95,.98,.9),s.r,.075);}
 if(s.g>.02){vec3 c=mt(2.,p,1./3.);if(L>5.)c=mix(c,mt(2.,p.yx+.7,1./8.9),smoothstep(5.,30.,L)*.55);put(c*.92,s.g,.36);}
 if(s.b>.02){vec2 z=n.y>.72?p:abs(n.x)>abs(n.z)?w.zy:w.xy;vec2 gx=GX,gy=GY;GX=dFdx(z);GY=dFdy(z);float la=texture(MT,vec3(vec2((w.x+w.z)*.013,w.y*.21+m*.6),3.)).g/.2,lb=texture(MT,vec3(vec2((w.x-w.z)*.05,w.y*.9),3.)).g/.2;vec3 c=mt(3.,z,1./6.)*(.40+.7*mt(3.,z.yx+.4,1./1.7).g/.2)*(.35+.75*la)*(.7+.35*lb)*vec3(1.42,1.30,1.12);GX=gx;GY=gy;put(min(c,.6),s.b,.18);}
 A/=W;H/=W;A*=1.+m*.55;float nz=(H-1.)*.16+(v2-.12)*.5;float nk=1.-smoothstep(18.,70.,L);
 /* paths, lanes, squares, roads: distance to their edges */
 float e;
 e=(b.b-.5)*8.;if(e>-.7){float k=smoothstep(-.34,.30,e+nz*1.3);over(mt(5.,p,1./3.),.21,k*.88);}
 e=(b.g-.5)*8.;if(e>-1.2){float k=smoothstep(-.55,.55,e+nz*2.4);vec3 c=mix(mt(5.,p,1./3.),mt(2.,p+.3,1./1.15)*.9,.55);over(c,.27,k*.94);}
 e=(a.a-.5)*8.;if(e>-.9){float k=smoothstep(-.42,.28,e+nz*1.5)*(1.-.72*smoothstep(1.0,1.28,e+nz*.9));over(mt(5.,p,1./3.),.21,k*.95);}
 e=(a.b-.5)*8.;if(e>-.9){over(mt(5.,p,1./3.),.21,smoothstep(-.6,.1,e+nz)*.7);over(mt(13.,p,1./4.)*(.80+.5*v2),.40,smoothstep(-.05,.07,e+nz*.5));}
 float o1=texture(RO,t).r,ea=(a.g-.5)*8.,er=3.3-abs(o1);e=max(er,ea);
 if(e>-2.4){vec3 c=mix(mt(5.,p,1./3.),mt(2.,p+.3,1./1.3)*.8,.4);over(c,.27,smoothstep(-1.7,-.25,e+nz*1.8)*.86);
  vec3 r=mt(4.,p,1./4.);r=mix(r,mt(4.,p.yx+.6,1./23.),.45)*1.12;float q=er>ea?abs(abs(o1)-1.65):9.;r*=1.-.16*(1.-smoothstep(.15,.95,abs(q-.75)))*step(q,5.);float k=smoothstep(-.05,.06,e+nz*.45);over(r,.13,k);
  if(er>-.2){float wr=smoothstep(.02,.16,mt(4.,p,1./.9).g+v2*.35-.03);float ln=(1.-smoothstep(.055,.055+max(.02,L*.0011),abs(o1)))+(1.-smoothstep(.05,.05+max(.02,L*.0011),abs(abs(o1)-3.0)))*.85*(1.-smoothstep(-1.6,-.6,max((a.b-.5)*8.,max((a.g-.5)*8.,(a.a-.5)*8.))));A=mix(A,vec3(.62,.62,.58),clamp(ln,0.,1.)*wr*.82*(1.-smoothstep(120.,330.,L)));}}
 e=(b.r-.5)*8.;if(e>-.6){vec3 f=mt(6.,p,1./4.);float j=dot(f,vec3(.33));float k=smoothstep(-.12,.10,e+nz*.7);over(mix(mix(vec3(dot(f,vec3(.33))),f,.62)*vec3(1.10,1.02,.92),A*.8,smoothstep(.16,.09,j)*.35),.27,k);}
 A*=1.-.10*nk*(1.-clamp(H,0.,1.));
 n=bump(n,d,H,(.0075+.004*s.r)*nk);float sh=sunAt(w,n,.05);
 /* far forest takes the colour of the aerial picture so that near and far hills match */
 vec3 c=tone(A*(SU*max(dot(n,sun),0.)*sh+SK*(.55+.45*n.y)*lt.g+BN));
 float ff=smoothstep(330.,640.,L);if(ff>0.)c=mix(c,bare(texture(FT,(p-FTq.xy)*FTq.zw).rgb)*.78,ff*.85);
 if(cur.w>0.){float r=length(p-cur.xy)/cur.z;float k=(1.-smoothstep(.0,.05,abs(r-1.)-.05))+.30*(1.-smoothstep(.9,1.,r));c=mix(c,vec3(1.,.98,.9),clamp(k,0.,1.)*cur.w);}
 o=vec4(enc(haze(c,w)),1.);}`],
/* ---------------------------------------------------------------- mountains around */
far:[HEAD+`in vec3 p;out vec3 w;void main(){w=p;gl_Position=VP*vec4(p-cam,1.);}`,
FS+`in vec3 w;uniform sampler2D FT,F0,TD;uniform vec4 FTq,F0q;
void main(){vec2 a=(w.xz-F0q.xy)*F0q.zw,c=(w.xz-FTq.xy)*FTq.zw;vec2 e2=min(c,1.-c)/.05;float em=clamp(min(e2.x,e2.y),0.,1.);vec3 q=mix(texture(F0,a).rgb,texture(FT,c).rgb,em);q=bare(q)*.80;float L=length(w-cam);
 const vec3 lw=vec3(.25,.65,.10);float lb=dot(mix(textureLod(F0,a,3.).rgb,textureLod(FT,c,5.).rgb,em),lw);float lift=1.+.95*exp(-lb*26.);float hl=dot(q,lw);q*=1./(1.+max(hl-.34,0.)*1.5);
 float g=clamp((q.g-max(q.r*.86,q.b*1.1))*26.,0.,1.);vec3 t1=texture(TD,w.xz/211.).rgb,t2=texture(TD,w.zx/83.+.37).rgb,t3=texture(TD,w.xz/640.+.11).rgb;
 float f1=1.-smoothstep(1800.,7000.,L),f2=1.-smoothstep(300.,1500.,L),f3=1.-smoothstep(5000.,14000.,L);float k1=mix(t1.b,t1.r,g),k2=mix(t2.b,t2.g,g),k3=mix(t3.b,t3.r,g);
 q*=mix(1.,.45+1.1*k3,f3*.42)*mix(1.,.35+1.3*k1,f1*.72)*mix(1.,.4+1.2*k2,f2*.5);
 if(L<620.){vec3 t4=texture(TD,w.xz/23.+.7).rgb,t5=texture(TD,w.zx/6.1+.2).rgb;q*=mix(1.,.35+1.3*mix(t4.b,t4.r,g*.8),(1.-smoothstep(120.,620.,L))*.75)*mix(1.,.4+1.2*t5.b,(1.-smoothstep(12.,90.,L))*.8);}
 q=mix(q,q*lift*vec3(1.05,1.02,.94),1.);o=vec4(enc(haze(q,w)),1.);}`],
sky:[HEAD+`in vec2 p;out vec3 r;uniform mat3 cb;void main(){r=cb*vec3(p,-1.);gl_Position=vec4(p,1.,1.);}`,
FS+`in vec3 r;uniform sampler2D TS;void main(){vec3 v=normalize(r);float e=max(v.y,0.);float s=max(dot(v,sun),0.);
 vec3 c=vec3(.45,.49,.55)+HW*pow(s,8.)*.3;vec2 t=vec2(atan(v.x,-v.z)/6.2831853+.5,1.-sqrt(clamp(v.y/.72,0.,1.)));vec4 k=textureLod(TS,t,0.);c=mix(c,k.rgb,k.a);
 float h=exp(-e*(16.+cam.y*.004))*clamp(hz*4200.,0.,1.);c=mix(c,hazeCol(v),h*.55);if(v.y<0.)c=hazeCol(v);o=vec4(enc(c)+(h21(gl_FragCoord.xy)-.5)/255.,1.);}`],
/* ---------------------------------------------------------------- houses, walls, bridges, tunnel */
mesh:[HEAD+`in vec3 p;in vec2 t;in vec4 a;out vec3 w;out vec2 u;flat out ivec2 l;out vec2 k;uniform mat4 SV;uniform float shp;void main(){w=p;u=t;l=ivec2(a.xw*255.+.5);k=a.yz;gl_Position=shp>.5?vec4((SV*vec4(p,1.)).xyz*2.-1.,1.):VP*vec4(p-cam,1.);}`,
FS+`in vec3 w;in vec2 u;flat in ivec2 l;in vec2 k;uniform sampler2DArray MT;uniform sampler2D OP;uniform vec3 TN[16];uniform float shp;
void main(){vec3 d=w-cam;float L=length(d);vec3 a;float h=1.;vec2 gx=dFdx(u),gy=dFdy(u);
 if(l.x==14){vec4 c=textureGrad(OP,u,gx,gy);if(c.a<.5)discard;a=c.rgb*(l.y==0?vec3(1.):TN[l.y]);h=dot(a,vec3(3.));}
 else if(l.x==15)a=vec3(1.);else{a=textureGrad(MT,vec3(u,float(l.x)),gx,gy).rgb;h=dot(L<40.?textureGrad(MT,vec3(u,float(l.x)),gx*3.4,gy*3.4).rgb:a,vec3(1.6));if(L>14.&&l.x>=7&&l.x<9)a=mix(a,textureLod(MT,vec3(u,float(l.x)),7.).rgb*1.05,smoothstep(14.,90.,L)*.35);a*=TN[l.y];}
 if(shp>.5){o=vec4(1.);return;}
 if(l.x==15){o=vec4(enc(haze(l.y==1?vec3(1.3,1.02,.62):vec3(1.35,1.0,.55),w)),1.);return;}
 vec3 n=normalize(cross(dFdx(d),dFdy(d)));if(dot(n,d)>0.)n=-n;vec3 n0=n;if(L<40.&&l.x!=14)n=bump(n,d,h,(l.x==10?.034:.030)*(1.-smoothstep(12.,40.,L))*smoothstep(.15,1.2,L)*smoothstep(.10,.55,abs(dot(n,d))/max(L,.01)));
 float nl=max(dot(n,sun),0.);float sh=k.x>.01&&nl>0.?smap(w,n0,.05)*k.x:0.;vec2 t=(w.xz-GR.xy)*GR.zw;vec3 q=abs((SV*vec4(w,1.)).xyz*2.-1.);float f=max(smoothstep(.80,.97,max(q.x,q.y)),1.-ss);if(f>0.){float far=texture(CV,t).g*k.x*mix(1.,.75,step(.9,n0.y)*0.);sh=mix(sh,far,f);}
 float g=smoothstep(-.2,.6,-n0.y)*.10;vec3 li=SU*nl*sh+SK*(.55+.45*n.y)*k.y*(1.-.35*step(n0.y,.3)*(1.-k.y))+BN*(1.3+g*6.)*k.y+vec3(.10,.085,.060)*max(dot(n,-sun*vec3(1.,0.,1.)),0.)*k.y;
 if(l.x==13&&l.y==4){float m=dot(w.xz,vec2(1.));li+=vec3(.62,.36,.12)*k.y*1.9;}
 vec3 c=tone(a*li);if(l.x==14&&l.y==0){vec3 rf=reflect(normalize(d),n0);float gl=step(a.b,.16)*step(max(a.r,a.g),.15);c+=gl*mix(vec3(.05,.07,.05),hazeCol(rf)*.8,smoothstep(.0,.35,rf.y))*(.05+.5*pow(1.-abs(dot(normalize(d),n0)),3.));}
 o=vec4(enc(haze(c,w)),1.);}`],
/* ---------------------------------------------------------------- trees close by */
leaf:[HEAD+`in vec3 p;in vec3 n;in vec2 t;in vec2 a;in vec4 i0;in vec4 i1;out vec3 w,N;out vec2 u;out vec3 k;flat out vec3 tn;uniform mat4 SV;uniform float shp;
void main(){float c=cos(i1.x),s=sin(i1.x);vec3 q=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)*i0.w;N=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);w=i0.xyz+q;float sw=a.y*(.018+.012*q.y);if(shp<.5)w+=vec3(sin(tm*1.1+w.x*.35+w.z*.21),.4*sin(tm*1.9+w.z*.7),cos(tm*.93+w.z*.3))*sw*.55;
 u=t;k=vec3(a.x,i1.z,a.y);float r=i1.y;tn=mix(vec3(.86,.84,.84),vec3(1.22,1.10,.98),r)*(a.y>0.||t.x<.82?1.:1.);gl_Position=shp>.5?vec4((SV*vec4(w,1.)).xyz*2.-1.,1.):VP*vec4(w-cam,1.);}`,
FS+`in vec3 w,N;in vec2 u;in vec3 k;flat in vec3 tn;uniform sampler2D LV;uniform float shp,ms;
void main(){vec4 c=texture(LV,u);if(shp>.5){if(c.a<.42)discard;o=vec4(1.);return;}
 float al=clamp((c.a-.45)/max(fwidth(c.a),.02)+.5,0.,1.);float dz=h21(floor(gl_FragCoord.xy)+.5);if(ms>.5)al*=k.y>=1.?1.:clamp(k.y*1.4+dz*.4-.4,0.,1.);else if(k.y<dz)discard;if(al<(ms>.5?.03:.5))discard;
 vec3 d=w-cam,v=normalize(d),n=normalize(N);bool lf=u.y<.5||u.x<.834||u.x>.997;if(lf){vec3 fn=normalize(cross(dFdx(d),dFdy(d)));float eg=smoothstep(.06,.34,abs(dot(fn,v)));if(ms>.5)al*=eg;else if(eg<.5)discard;if(al<.03)discard;}float nl=dot(n,sun);float sh=sunAt(w,n,.16);vec3 a=c.rgb*(lf?tn*vec3(.80,.78,.80):vec3(1.));
 float ao=k.x;vec3 li;if(lf){float wr=clamp(nl*.72+.28,0.,1.);float bk=pow(max(dot(v,sun),0.),3.)*.50+.13;li=SU*(wr*.84+bk*clamp(.55-nl,0.,1.)*.9)*sh*mix(.45,1.,ao)+SK*(.6+.4*n.y)*ao*ao*1.05+BN*ao*1.5;}else li=SU*max(nl,0.)*sh*min(ao*1.5,1.)+SK*(.55+.45*n.y)*ao*.85+BN*ao;
 o=vec4(enc(haze(tone(a*li),w)),al);}`],
/* ---------------------------------------------------------------- trees farther away: pictures with their own light */
imp:[HEAD+`in vec2 q;in vec3 i0;in vec4 i1;uniform vec3 FR[16];uniform vec4 nf;out vec3 w;out vec2 u0,u1;out vec2 mx;flat out vec2 cs;flat out vec4 tn;out float hh;
void main(){int ty=int(i1.y*255.+.5);float s=i1.x*2.55;vec3 e=cam-i0;float D=length(e);if(D<nf.x||D>nf.w){gl_Position=vec4(0.,0.,3.,1.);return;}
 float rt=i1.z*6.2831853,az=atan(e.x,e.z),k=mod((az-rt)/6.2831853*8.,8.),k0=floor(k);float mid=(FR[ty*2].z)*.5*s;float el=atan(e.y-mid,length(e.xz));float pv=el>mix(.24,.44,i1.w)?1.:0.;vec3 f=FR[ty*2+int(pv)];float qa=pv>.5?.5934:.1222;
 vec3 X=vec3(cos(az),0.,-sin(az)),Y=vec3(-sin(az)*sin(qa),cos(qa),-cos(az)*sin(qa));hh=q.y;w=i0+(X*(q.x*2.-1.)*f.x+Y*mix(f.y,f.z,q.y))*s;
 vec2 c=vec2(mix(.004,.996,q.x),mix(.997,.003,q.y));u0=vec2((pv*8.+k0+c.x)/16.,(float(ty)+c.y)/8.);u1=vec2((pv*8.+mod(k0+1.,8.)+c.x)/16.,u0.y);mx=vec2(k-k0,smoothstep(nf.x,nf.y,D)*(1.-smoothstep(nf.z,nf.w,D)));cs=vec2(cos(rt),sin(rt));
 vec2 t=(i0.xz-GR.xy)*GR.zw;float sv=textureLod(CV,clamp(t,.001,.999),0.).g;tn=vec4(mix(vec3(.86,.84,.84),vec3(1.22,1.10,.98),i1.w),sv);gl_Position=VP*vec4(w-cam,1.);}`,
FS+`in vec3 w;in vec2 u0,u1;in vec2 mx;flat in vec2 cs;flat in vec4 tn;in float hh;uniform sampler2D FA,FN;uniform float ms;
void main(){float m=smoothstep(.28,.72,mx.x);vec4 c=mix(texture(FA,u0),texture(FA,u1),m);float al=mix(clamp((c.a-.44)/max(fwidth(c.a),.02)+.5,0.,1.),smoothstep(.04,.95,c.a),step(c.g,c.r*1.12));float dz=h21(floor(gl_FragCoord.xy)+.5);if(ms>.5)al*=mx.y>=1.?1.:clamp(mx.y*1.4+dz*.4-.4,0.,1.);else if(mx.y<dz)discard;if(al<(ms>.5?.04:.5))discard;
 vec3 n=mix(texture(FN,u0).xyz,texture(FN,u1).xyz,m)*2.-1.;n=normalize(vec3(n.x*cs.x+n.z*cs.y,n.y,-n.x*cs.y+n.z*cs.x));vec3 v=normalize(w-cam);float nl=dot(n,sun);float lo=mix(.62,1.,smoothstep(.05,.75,hh));
 vec3 li=SU*(clamp(nl*.76+.24,0.,1.)*.88+(pow(max(dot(v,sun),0.),3.)*.5+.13)*clamp(.5-nl,0.,1.)*.8)*tn.w*lo+SK*(.6+.4*n.y)*.82*lo+BN*lo*1.2;o=vec4(enc(haze(tone(c.rgb*tn.rgb*vec3(.80,.78,.80)*li),w)),al);}`],
/* ---------------------------------------------------------------- grass and flowers at your feet */
grass:[HEAD+`in vec3 q;in vec2 id;uniform vec2 gc;uniform vec2 gs;out vec2 u;out vec3 w;out float hh;flat out vec3 tn;
void main(){vec2 c=gc+id,h=h22(c),h2=h22(c+71.7);vec2 p=(c+h)*gs.x,t=(p-GR.xy)*GR.zw;float R=length(p-cam.xz);vec4 cv=textureLod(CV,t,0.),a=textureLod(RA,t,0.),b=textureLod(RB,t,0.),sp=textureLod(SP,t,0.);
 float e=max(max(max(3.3-abs(textureLod(RO,t,0.).r),(a.g-.5)*8.)+.45,(a.b-.5)*8.+.12),max((b.r-.5)*8.+.10,max((b.g-.5)*8.*.7,(b.b-.5)*8.+.02)));float tr=(a.a-.5)*8.;e=max(e,tr>1.12?-1.:tr+.05);float k=cv.r*smoothstep(.10,-.45,e)*(1.-smoothstep(gs.y*.62,gs.y,R+h.x*2.));
 float sz=k*(.55+.9*h2.x);if(sz<.10||R<.5){gl_Position=vec4(0.,0.,3.,1.);return;}
 float ty=h2.y;bool fern=sp.r>.45&&ty<.30,fl=!fern&&ty>.955;vec4 r=fern?vec4(1024.,512.,256.,256.):fl?vec4(1024.,768.,256.,256.):ty<.55?vec4(512.,512.,256.,512.):vec4(768.,512.,256.,512.);
 float an=h.x*6.28+q.z*1.7,H=fern?.62*(.6+sz*.8):fl?.40*(.6+sz):.13+.62*sz,Wd=fern?1.05*(.5+sz*.8):fl?.42:.36+.30*sz;vec2 dr=vec2(cos(an),sin(an));vec2 gp=p+dr*q.x*Wd;vec3 bp=vec3(p.x,hB(gp),p.y);float wn=sin(tm*1.6+p.x*.55+p.y*.38)*.05+sin(tm*3.1+p.x*2.1)*.015;
 w=bp+vec3(dr.x*q.x*Wd,(q.y*1.05-.07)*H,dr.y*q.x*Wd)+vec3(wn+.10*(h.y-.5),0.,wn*.6+.10*(h2.x-.5))*q.y*q.y*H*2.2;hh=q.y;u=(r.xy+vec2(q.x+.5,1.-q.y)*(r.zw-2.)+1.)/vec2(1536.,1024.);tn=mix(vec3(.78,.82,.70),vec3(1.12,1.0,.74),clamp(h2.x*.6+(texture(LT,t).b-.3)*.9,0.,1.));if(fern)tn*=.72;gl_Position=VP*vec4(w-cam,1.);}`,
FS+`in vec2 u;in vec3 w;in float hh;flat in vec3 tn;uniform sampler2D LV;uniform float ms;
void main(){vec4 c=texture(LV,u);float al=clamp((c.a-.38)/max(fwidth(c.a),.02)+.5,0.,1.);if(al<(ms>.5?.05:.5))discard;vec3 v=normalize(w-cam);float sh=sunAt(w,vec3(0.,1.,0.),.05);float ao=texture(LT,(w.xz-GR.xy)*GR.zw).g*mix(.52,1.,hh);al*=smoothstep(.02,.13,hh);
 vec3 li=SU*(.50+.30*pow(max(dot(v,sun),0.),3.))*sh*mix(.66,1.,hh)+SK*ao+BN*ao;o=vec4(enc(haze(tone(c.rgb*tn*vec3(.86,.78,.72)*li),w)),al);}`],
/* ---------------------------------------------------------------- the river */
water:[HEAD+`in vec4 p;in vec4 f;out vec3 w;out vec4 fl;void main(){w=p.xyz;fl=f;gl_Position=VP*vec4(p.xyz-cam,1.);}`,
FS+`in vec3 w;in vec4 fl;uniform sampler2D TD,TS,HZ;
vec2 nn(vec2 p,vec2 f){vec2 q=vec2(dot(p,f),dot(p,vec2(-f.y,f.x)));float a=texture(TD,q*vec2(1./34.,1./17.),1.6).b-.5,b=texture(TD,q.yx*vec2(1./15.,1./27.)+.3,1.6).b-.5,c=texture(TD,q*vec2(1./7.4,1./4.7)+.1,3.2).b-.5,d=texture(TD,q.yx*vec2(1./3.9,1./6.1)+.6,3.2).b-.5;vec2 r=vec2(a*.8+c,b*.8+d);return f*r.x+vec2(-f.y,f.x)*r.y;}
void main(){float dep=w.y-hB(w.xz);if(dep<.004)discard;vec3 e=cam-w;float L=length(e);e/=L;vec2 f=normalize(fl.xy);float sp=1.1+fl.z*1.6;float T=tm*.42,p0=fract(T),p1=fract(T+.5);vec2 a=nn(w.xz-f*p0*sp*2.4+floor(T)*3.7,f),b=nn(w.xz-f*p1*sp*2.4+floor(T+.5)*5.3+9.,f);vec2 r=mix(a,b,abs(p0*2.-1.));
 float fn=1./(1.+L*.012);vec3 N=normalize(vec3(r.x*.34*fn,1.,r.y*.34*fn));float c0=clamp(dot(e,N),0.,1.);float F=.02+.98*pow(1.-c0,5.);F=min(F,.86);vec3 R=reflect(-e,N);R.y=abs(R.y);
 float az=atan(R.x,-R.z)/6.2831853+.5,hr=texture(HZ,vec2(az,.5)).r,tg=R.y/max(length(R.xz),.001);vec2 ts=vec2(az,1.-sqrt(clamp(R.y/.72,0.,1.)));float el=R.y;vec3 sk=vec3(.45,.49,.55);vec4 k=textureLod(TS,ts,2.);sk=mix(sk,k.rgb,k.a*.9);
 float sd=.5-.5*dot(normalize(R.xz),normalize(sun.xz));vec3 hl=mix(vec3(.040,.040,.032),vec3(.105,.098,.068),sd)*(.75+.8*texture(TD,vec2(az*9.,tg*3.)).r);vec3 rf=mix(hl,sk,smoothstep(hr-.03,hr+.05,tg));
 float sh=sunAt(w,vec3(0.,1.,0.),.05);float ab=1.-exp(-dep*1.15);vec3 body=mix(vec3(.150,.240,.165),vec3(.018,.108,.098),smoothstep(.1,1.7,dep));body*=(SU*.62*sh+SK*1.1+BN)*.36;
 float st=texture(TD,vec2(dot(w.xz,f)*.10-tm*.11*sp,dot(w.xz,vec2(-f.y,f.x))*.42)).b*.6+texture(TD,vec2(dot(w.xz,f)*.31-tm*.31*sp,dot(w.xz,vec2(-f.y,f.x))*1.1+.3)).b*.4;float fo=smoothstep(.60,.80,st+fl.z*.30-.10)*fl.z*.9*(1.-smoothstep(60.,260.,L)*.4);fo+=(1.-smoothstep(.0,.07,dep))*.30*smoothstep(.45,.65,st);
 vec3 h=normalize(e+sun);float gs=pow(max(dot(N,h),0.),420.)*1.3*sh*smoothstep(3.,14.,L)*(1.-smoothstep(120.,420.,L));float al=F+(1.-F)*ab;vec3 c=(rf*F+(1.-F)*ab*body)/max(al,.001);c=tone(c)*1.04;c=mix(c,vec3(.78,.84,.86)*(sh*.75+.35),clamp(fo,0.,.85));al=max(al,fo);c+=vec3(1.,.88,.66)*gs;al=clamp(al+gs,0.,1.)*smoothstep(.0,.05,dep);
 o=vec4(enc(haze(c,w)),al);}`],
/* ---------------------------------------------------------------- photographs on their stands, wires, tree lights */
photo:[HEAD+`in vec3 p;in vec2 t;out vec3 w;out vec2 u;void main(){w=p;u=t;gl_Position=VP*vec4(p-cam,1.);}`,
FS+`in vec3 w;in vec2 u;uniform sampler2D PH;uniform vec3 pn;uniform float hv;void main(){vec3 c=texture(PH,u).rgb;float sh=sunAt(w,pn,.05);vec3 li=SU*max(dot(pn,sun),0.)*sh*.30+vec3(.62,.62,.60);o=vec4(enc(haze(c*li*(1.+hv*.35),w)),1.);}`],
wire:[HEAD+`in vec3 p;out vec3 w;void main(){w=p;gl_Position=VP*vec4(p-cam,1.);}`,FS+`in vec3 w;void main(){float L=length(w-cam);o=vec4(vec3(.05,.055,.06),.62*(1.-smoothstep(60.,240.,L)));}`],
lamp:[HEAD+`in vec2 q;in vec4 i0;in vec4 i1;out vec2 u;flat out vec4 c;out vec3 w;void main(){vec3 e=normalize(cam-i0.xyz),X=normalize(vec3(e.z,0.,-e.x)),Y=cross(e,X);float r=i0.w;w=i0.xyz+(X*(q.x*2.-1.)+Y*(q.y*2.-1.))*r+e*.03;u=q*2.-1.;c=i1;gl_Position=VP*vec4(w-cam,1.);}`,
FS+`in vec2 u;flat in vec4 c;in vec3 w;void main(){float r=length(u);if(r>1.)discard;if(c.a>.2&&c.a<.3){float a=atan(u.x,u.y),k=abs(fract(a/6.2831853*5.+.5)-.5)*2.,e=r*(.52+.95*(1.-pow(1.-k,1.2))),q=.98-smoothstep(0.,1.,k)*0.;float edge=mix(.96,.40,pow(k,.72));if(r>edge)discard;vec3 g=mix(vec3(1.,.80,.36),vec3(1.,.95,.78),(1.-r)*.6+.4*step(.5,fract(a/6.2831853*5.)));o=vec4(enc(g*1.05),1.);return;}if(c.a>.5){vec3 a=c.rgb*c.rgb;float tw=.62+.38*sin(tm*(1.2+fract(c.a*37.)*1.6)+c.a*81.);float k=smoothstep(.30,.16,r),g=pow(1.-r,2.6)*.75;o=vec4(enc(mix(a,vec3(1.,.95,.85),k*.75)*tw*1.25),max(k,g*tw));}else{if(r>.96)discard;vec3 e=normalize(cam-w),X=normalize(vec3(e.z,0.,-e.x)),Y=cross(e,X);vec3 n=normalize(X*u.x+Y*u.y+e*sqrt(max(1.-r*r,0.)));vec3 a=c.rgb*c.rgb;float sh=sunAt(w,n,.05);vec3 h=normalize(e+sun);o=vec4(enc(tone(a*(SU*max(dot(n,sun),0.)*sh+SK*.9+BN))+vec3(1.,.9,.7)*pow(max(dot(n,h),0.),60.)*sh+hazeCol(reflect(-e,n))*.12),1.);}}`]
};
API.shaders=S;API.HEAD=HEAD;
API.inflate=async b=>await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
})();
