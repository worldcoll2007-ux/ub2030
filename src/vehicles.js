/* ===== UYANGA upgrade module: runs inside the game's own scope ===== */
{
 const V3=B.Vector3,cl=(x,a,b)=>x<a?a:x>b?b:x,R=Math.random;
 const T1=new V3,T2=new V3,Q1=new B.Quaternion;
 zt.mb===undefined&&(zt.mb=1);for(const t of["keydown","keyup"])addEventListener(t,e=>UP.remap&&UP.remap(e),!0);
 UP.sig=0;UP.bt=0;UP.dc=0;UP.tr=null;UP.cb=null;

 /* ---------- number plates ---------- */
 const plateTex=(()=>{const c=document.createElement("canvas");c.width=512;c.height=1024;const g=c.getContext("2d");
  ["2030 УБА","4628 УБН","1026 УБЕ","2013 УБӨ","7711 УБЧ","0957 УБХ","5564 УБМ","8832 УБТ"].forEach((s,i)=>{const y=i*128;g.fillStyle="#f1f1ec";g.fillRect(0,y,512,128);g.strokeStyle="#16171a";g.lineWidth=7;g.strokeRect(9,y+9,494,110);
   g.fillStyle="#b3201c";g.fillRect(34,y+36,40,56);g.fillStyle="#f1f1ec";g.fillRect(48,y+44,12,40);
   g.fillStyle="#16171a";g.textAlign="center";g.textBaseline="middle";g.font='700 82px "Roboto Condensed","Arial Narrow",Arial';g.fillText(s,286,y+68,392)});
  const t=new B.CanvasTexture(c);t.colorSpace=B.SRGBColorSpace;t.anisotropy=8;t.flipY=false;return t})();

 /* ---------- sculpted front and rear bodywork ---------- */
 const kits={};
 const spec=k=>{const t=sc[k];if(!t||t.old||t.x4||UP.own5(k))return null;
  const wE=t.W*.87-.045,y0=t.sill+.02,f=Zx(t.top,t.L,.07),r=Zx(t.top,-t.L,.07);
  return{t,wE,y0,Hf:f-y0,Hr:r-y0,L:t.L,st:t.low||k==="sport"?3:k==="ev"?4:k==="cross"||k==="suv"?1:k==="saloon"||k==="gt"?2:0,sp:t.split?1:0}};
 const kitGeo=k=>{if(k in kits)return kits[k];const s=spec(k);if(!s)return kits[k]=null;
  const g=new ft,K=[],NU=22,NV=12;
  const prof=v=>{const a=[[-.02,.1],[0,.5],[.1,.86],[.3,1],[.62,.95],[.82,.7],[.94,.34],[1,.02]];for(let i=1;i<a.length;i++)if(v<=a[i][0]){const q=(v-a[i-1][0])/(a[i][0]-a[i-1][0]);return a[i-1][1]+(a[i][1]-a[i-1][1])*q}return 0};
  for(const d of[1,-1]){const H=d>0?s.Hf:s.Hr,A=d>0?.115:.075;
   const P=(u,v)=>{const q=Math.pow(Math.abs(u),2.8);return[u*s.wE*(1+.012*prof(v)),s.y0+v*H+.085*Math.pow(Math.abs(u),5)*Math.pow(1-cl(v,0,1),2),d*(s.L+.008+A*(1-q)*prof(v))]};
   const base=g.p.length/3;
   for(let j=0;j<=NV;j++)for(let i=0;i<=NU;i++){const u=i/NU*2-1,v=j/NV,p=P(u,v),e=.012;
    const a=P(cl(u+e,-1,1),v),b=P(cl(u-e,-1,1),v),c=P(u,cl(v+e,0,1)),q=P(u,cl(v-e,0,1));
    T1.set(a[0]-b[0],a[1]-b[1],a[2]-b[2]);T2.set(c[0]-q[0],c[1]-q[1],c[2]-q[2]);T1.cross(T2).normalize();if(T1.z*d<0)T1.negate();
    const uv=g.uv(15,.5,.5);g.vert(p[0],p[1],p[2],T1.x,T1.y,T1.z,uv[0],uv[1],yt,1);K.push(p[0],v*H,d)}
   for(let j=0;j<NV;j++)for(let i=0;i<NU;i++){const a=base+j*(NU+1)+i,b=a+1,c=a+NU+1,e=c+1;d>0?g.i.push(a,b,e,a,e,c):g.i.push(a,e,b,a,c,e)}}
  const o=g.build();o.setAttribute("aK",new B.Float32BufferAttribute(K,3));o.computeBoundingSphere();return kits[k]={o,s}};

 const FACE=`
varying vec3 vK;uniform vec4 uF,uL,uBk;uniform vec3 uI;uniform vec2 uF2;uniform sampler2D uPl;float fM,fG;vec3 fE;
float rb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float cv(float d,float w){return 1.-smoothstep(-w*.6,w*.6,d);}
void lay(inout vec3 c,vec3 k,float a){c=mix(c,k,a);fE*=1.-a;fM=max(fM,a);fG*=1.-a;}
void plate(inout vec3 c,vec2 p,float w){float d=rb(p,vec2(.262,.062),.01);lay(c,vec3(.02),cv(d-.008,w));vec2 u=vec2(p.x/.524+.5,.5-p.y/.124);vec3 t=texture2D(uPl,vec2(u.x,(uF2.y+clamp(u.y,.01,.99))*.125)).rgb;lay(c,t*.85,cv(d,w));fE+=t*uL.w*.10*cv(d,w);}
float hex(vec2 p,float s){p/=s;vec2 a=mod(p,vec2(1.,1.732))-vec2(.5,.866),b=mod(p-vec2(.5,.866),vec2(1.,1.732))-vec2(.5,.866);vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return .5-max(dot(g,vec2(.5,.866)),g.x);}
void face(inout vec3 c){fM=0.;fG=0.;fE=vec3(0.);float x=vK.x,X=abs(x),y=vK.y,W=uF.x,w=max(length(vec2(dFdx(x),dFdy(x)))+length(vec2(dFdx(y),dFdy(y))),.0006),dt=1.-smoothstep(.006,.02,w);bool L=x>0.;
 if(vK.z>0.){float H=uF.y,s=uF.w,bk=L?uBk.x:uBk.y,on=1.-bk;
  c*=1.-.55*cv(abs(y-.955*H)-.0025,w)*dt;
  c*=1.-.5*cv(abs(y-.47*H-.05*(X-.6*W))-.002,w)*step(.63*W,X)*dt;
  if(s>3.5){
   float g=rb(vec2(x,y-.80*H),vec2(.56*W,.011*H),.003);lay(c,vec3(.75,.78,.82),cv(g,w));fE+=vec3(.86,.94,1.)*cv(g,w)*(uI.z*2.2+uL.x*2.+.10);
   float a=rb(vec2(x,y-.20*H),vec2(.56*W+(y-.2*H)*.35,.085*H),.022);lay(c,vec3(.012)+.05*step(.5,fract(y/.022))*dt,cv(a,w));
  }else if(s>2.5){
   float a=rb(vec2(x,y-.215*H),vec2(.48*W-(y-.2*H)*.55,.150*H),.018);lay(c,vec3(.010)+.045*smoothstep(.05,.16,.17-hex(vec2(x,y),.024))*dt,cv(a,w));
   vec2 p=vec2(X-.795*W-(y-.29*H)*.30,y-.29*H);float v=rb(p,vec2(.120*W,.205*H),.016);lay(c,vec3(.010),cv(v,w));lay(c,vec3(.085),cv(abs(p.y+.045*H)-.0055,w)*cv(v,w));
   lay(c,vec3(.022),cv(abs(y-.045*H)-.030*H,w)*cv(X-.93*W,w));
  }else if(s<.5){
   float g=rb(vec2(x,y-.765*H),vec2(.40*W-.0*y,.030*H),.010);lay(c,vec3(.012),cv(g,w));lay(c,vec3(.55,.57,.6),cv(abs(g)-.0022,w)*.8);
   float a=rb(vec2(x,y-.225*H),vec2(.60*W+(y-.2*H)*.35,.125*H),.028);lay(c,vec3(.010)+.045*smoothstep(.05,.16,.17-hex(vec2(x,y),.026))*dt,cv(a,w));
  }else{
   float hw=s>1.5?.39*W+(y-.5*H)*.30:.45*W-(y-.6*H)*.22,hh=s>1.5?.225*H:.20*H,g=rb(vec2(x,y-.615*H),vec2(hw,hh),.035);
   lay(c,vec3(.62,.64,.67)*(.55+.5*smoothstep(.3,.9,y/H)),cv(g-.012,w));lay(c,vec3(.010),cv(g,w));
   float q=s>1.5?abs(fract(x/.042)-.5)*.042:abs(fract(y/.052)-.5)*.052;lay(c,vec3(s>1.5?.16:.42),cv(q-(s>1.5?.004:.006),w)*cv(g+.008,w)*(.3+.7*dt));
   float a=rb(vec2(x,y-.17*H),vec2(.62*W,.075*H),.02);lay(c,vec3(.012)+.04*smoothstep(.05,.16,.17-hex(vec2(x,y),.026))*dt,cv(a,w));}
  if(s<2.5||s>3.5){vec2 p=vec2(X-.80*W,y-.235*H);float d=rb(p,vec2(.115*W,.10*H),.022);lay(c,vec3(.014),cv(d,w));float r=length(p)-.030;lay(c,vec3(.55),cv(r-.005,w));lay(c,vec3(.75,.78,.8)*(.5+.5*dt*sin(p.x*900.)*.3),cv(r,w));fE+=vec3(1.,.93,.78)*uL.x*1.6*on*cv(r,w);}
  if(s>2.5&&s<3.5){vec2 q=vec2(X-.715*W,y-.805*H-(X-.715*W)*.26);vec2 b=vec2(.265*W,max(.100*H,.024)*(1.-.50*smoothstep(.10*W,-.26*W,q.x)));float d=rb(q,b,.012),k=cv(d,w),bl=L?uI.x:uI.y;
   lay(c,vec3(.006),cv(d-.007,w));lay(c,vec3(.018,.020,.024),k);
   for(int i=0;i<3;i++){vec2 p=q-vec2((.150-float(i)*.120)*W,b.y*.18);vec2 h=vec2(.040*W,b.y*.42);float r=rb(p,h,.004);lay(c,vec3(.36,.42,.50)*(.45+.75*smoothstep(-h.y,h.y,p.y)),cv(r,w)*k);fE+=vec3(1.,.96,.88)*uL.x*on*k*(6.*exp(-dot(p,p)/.0011)+1.5*cv(r,w));}
   float dr=max(cv(abs(q.y+b.y-.0085)-.0042,w)*cv(abs(q.x)-b.x+.008,w),cv(abs(q.x-b.x+.0095)-.0042,w)*cv(abs(q.y)-b.y+.006,w))*k;lay(c,vec3(.8,.82,.85),dr);fE+=(vec3(.86,.94,1.)*(uI.z*2.8+.06)*(1.-bl)+vec3(1.,.34,.02)*6.*bl)*dr*on;
   fG=max(fG,k*on);if(bk>.5){float n=gN(vec2(X,y)*42.);lay(c,vec3(.012),k*smoothstep(.38,.5,n));fE*=1.-k;}
  }else{vec2 q=vec2(X-.735*W,y-.795*H-(X-.735*W)*.20);vec2 b=vec2(.235*W,.115*H*(1.-.25*smoothstep(.0,-.24*W,q.x)));float d=rb(q,b,.024),k=cv(d,w);
   lay(c,vec3(.006),cv(d-.006,w));lay(c,mix(vec3(.02,.022,.025),vec3(.16,.17,.18),smoothstep(-.10*H,.10*H,q.y)),k);
   float R=min(.066*H+.008,.040);
   for(int i=0;i<2;i++){vec2 p=q-vec2(i==0?-.055*W:.065*W,.010*H);float r=length(p);lay(c,vec3(.70,.72,.75)*(.35+.65*smoothstep(-R,R,p.y)),cv(r-R,w)*k);lay(c,vec3(.03,.035,.045),cv(r-R*.74,w)*k);lay(c,vec3(.32,.38,.46)*(.4+.9*smoothstep(R*.6,-R*.2,length(p-vec2(-.2,.25)*R))),cv(r-R*.62,w)*k);
    fE+=vec3(1.,.96,.88)*uL.x*on*k*(9.*exp(-r*r/(R*R)*2.2)+(i==0?1.:.6)*cv(r-R*.62,w)*2.);}
   float dr=cv(abs(d+.013)-.0048,w)*k*max(smoothstep(-.02*H,-.05*H,q.y),smoothstep(-.17*W,-.20*W,q.x));lay(c,vec3(.8,.82,.85),dr);fE+=vec3(.86,.94,1.)*dr*(uI.z*2.6+.05)*on;
   float am=cv(rb(q-vec2(.180*W,.0),vec2(.032*W,.055*H),.008),w)*k;lay(c,vec3(.55,.20,.03),am);fE+=vec3(1.,.36,.02)*6.*(L?uI.x:uI.y)*am*on;
   fG=max(fG,k*on);if(bk>.5){float n=gN(vec2(X,y)*42.);lay(c,vec3(.012),k*smoothstep(.38,.5,n));fE*=1.-k;}}
  plate(c,vec2(x,y-(s<.5||s>3.5?.485:s>2.5?.40:.335)*H),w);lay(c,vec3(.018),cv(y-.055*H,w));
 }else{float H=uF.z,bk=L?uBk.z:uBk.w,on=1.-bk,lo=uF2.x>.5?.60:.71;
  if(uF2.x>.5){float d=rb(vec2(x,y-.905*H),vec2(.72*W,.075*H),.02);lay(c,vec3(.008,.01,.013),cv(d,w));fG=max(fG,cv(d,w));}
  c*=1.-.55*cv(abs(y-.355*H)-.0025,w)*dt;
  if(uF.w>2.5&&uF.w<3.5){float d=rb(vec2(x,y-.745*H-(X-.5*W)*.05),vec2(.905*W,.072*H*(.62+.38*smoothstep(.45*W,.80*W,X))),.016),k=cv(d,w),yy=y-.745*H-(X-.5*W)*.05,bl=L?uI.x:uI.y;lay(c,vec3(.55,.57,.6),cv(d-.006,w)*.5);lay(c,vec3(.010,.008,.010),k);
   float b=cv(abs(yy-.020*H)-.0085,w)*cv(X-.875*W,w)*k;lay(c,vec3(.45,.012,.014),b);fE+=vec3(1.,.028,.014)*b*(uL.w*2.4+uL.y*6.)*(on+.0);
   float e=cv(rb(vec2(X-.735*W,yy+.024*H),vec2(.140*W,.014*H),.004),w)*k;lay(c,vec3(.40,.012,.014),e);fE+=vec3(1.,.028,.014)*e*(uL.w*1.2+uL.y*7.)*(1.-bl)*on+vec3(1.,.34,.02)*e*6.*bl*on;
   float r=cv(rb(vec2(X-.52*W,yy+.024*H),vec2(.055*W,.012*H),.004),w)*k;lay(c,vec3(.60,.62,.64),r);fE+=vec3(1.,.97,.92)*r*4.5*uL.z*on;
   fG=max(fG,k*on);if(bk>.5){float n=gN(vec2(X,y)*42.);lay(c,vec3(.02),k*step(.42*W,X)*smoothstep(.38,.5,n));fE*=1.-k*step(.42*W,X);}
   float f=rb(vec2(x,y-.150*H),vec2(.66*W+(.15*H-y)*.4,.135*H),.02);lay(c,vec3(.013)+.05*step(.80,fract(x/.105+.5))*step(X,.40*W)*dt,cv(f,w));
   for(int i=0;i<2;i++){float q=length(vec2(X-(i==0?.50:.62)*W,y-.170*H))-.038;lay(c,vec3(.62,.63,.65),cv(q,w));lay(c,vec3(.012),cv(q+.009,w));}
  }else{
  c*=1.-.55*cv(abs(X-.80*W)-.0025,w)*step(.355*H,y)*dt;
  {float d=rb(vec2(x,y-lo*H),vec2(.66*W,.016*H),.004);lay(c,vec3(.16,.004,.006),cv(d,w));fE+=vec3(1.,.025,.012)*uL.w*1.1*cv(d,w);}
  {vec2 q=vec2(X-.790*W,y-lo*H+(X-.79*W)*.10);float d=rb(q,vec2(.195*W,.092*H),.022),k=cv(d,w);lay(c,vec3(.01),cv(d-.005,w));lay(c,vec3(.20,.006,.008)*(.7+.5*dt*step(.5,fract(q.x*70.))),k);
   float t=cv(abs(d+.016)-.0055,w)*k;lay(c,vec3(.55,.02,.02),t);fE+=vec3(1.,.03,.015)*t*(uL.w*2.4+uL.y*4.)*on;
   float b=cv(rb(q-vec2(.055*W,.022*H),vec2(.085*W,.026*H),.008),w)*k;lay(c,vec3(.42,.012,.014),b);fE+=vec3(1.,.028,.012)*b*(uL.y*7.+uL.w*.5)*on;
   float a=cv(rb(q-vec2(.055*W,-.036*H),vec2(.085*W,.017*H),.006),w)*k;lay(c,vec3(.55,.21,.04),a);fE+=vec3(1.,.34,.02)*a*6.*(L?uI.x:uI.y)*on;
   float r=cv(rb(q-vec2(-.100*W,-.006*H),vec2(.036*W,.044*H),.008),w)*k;lay(c,vec3(.62,.64,.66),r);fE+=vec3(1.,.97,.92)*r*4.5*uL.z*on;
   fG=max(fG,k*on);if(bk>.5){float n=gN(vec2(X,y)*42.);lay(c,vec3(.02),k*smoothstep(.38,.5,n));fE*=1.-k;}}
  }
  {float d=rb(vec2(x,y-.475*H),vec2(.31,.082),.02);c*=1.-.35*cv(d,w);plate(c,vec2(-x,y-.47*H),w);}
  {float d=rb(vec2(X-.76*W,y-.215*H),vec2(.085*W,.013*H),.004);lay(c,vec3(.45,.02,.02),cv(d,w));}
  if(uF.w<2.5||uF.w>3.5)lay(c,vec3(.016)+.02*dt*step(.86,fract(x/.13)),cv(y-.135*H-.02*step(.62*W,X),w));}
}
`;
 const faceMat=v=>{const m=ci(M.atlas,{tint:v.tint,side:B.FrontSide,paint:1,dirt:v.du}),o=m.onBeforeCompile,s=kitGeo(v.k).s,
   u=v.ku={uF:{value:new B.Vector4(s.wE,s.Hf,s.Hr,s.st)},uF2:{value:new B.Vector2(s.sp,v.id%8)},uL:{value:new B.Vector4},uI:{value:new V3},uBk:{value:new B.Vector4(...(v.bk||[0,0,0,0]))},uPl:{value:plateTex}};
  m.onBeforeCompile=(q,r)=>{o(q,r);Object.assign(q.uniforms,u);
   q.vertexShader=q.vertexShader.replace("void main() {","attribute vec3 aK;varying vec3 vK;\nvoid main() {vK=aK;");
   q.fragmentShader=q.fragmentShader.replace("void main() {",FACE+"void main() {").replace("#include <alphatest_fragment>","{vec3 fc=diffuseColor.rgb;face(fc);diffuseColor.rgb=fc;}\n#include <alphatest_fragment>")
    .replace("#include <lights_lambert_fragment>","totalEmissiveRadiance+=fE;\n#include <lights_lambert_fragment>").replace("/*PM*/1.","(1.-fM)").replace("/*RF*/1.","max(1.-fM,fG)")};
  m.customProgramCacheKey=()=>"upface";return m};

 /* wheel arch liner (upper arc only) and detailed alloy wheel */
 /* Rear window: one bar down the middle, from the roof to the boot. Paint-coloured on the GT, two door frames on the van, slim black on the others. */
 UP.own5=k=>k==="ebus";
 /* old cars: a real number plate from the picture sheet instead of black bars */
 UP.plt=(q,e,k,d,y,z)=>{const u=k%2/2,v=1-((k>>1)+1)/5,s=d<0?[u+.5,v,u,v+.2]:[u,v,u+.5,v+.2],O=[-1,1].map(i=>[[i*.24,y-.051,z],[i*.24,y+.051,z]]);q(e,O,[1,0],{s,flip:d<0})};
 UP.spine=(e,L,O,I,t,s)=>{if(t.bed||t.canvas||t.noback||UP.own5(s))return;const g=s==="gt",w=g?.060:s==="van"?.075:s==="suv"?.050:.026,h=g?.013:.008,m=(O[0].length-1)/2,bk=[.018,.018,.020];
  for(let i=0;i<L.length-1&&(L[i]+L[i+1])/2<I;i++){const a=O[i][m],b=O[i+1][m],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dy,dz);if(l<.004)continue;e.push(0,(a[1]+b[1])/2,(a[2]+b[2])/2,-Math.atan2(dy,dz),0,0);
   if(g){e.box(0,-.016,0,w+.030,.022,l+.010,{c:bk});e.box(0,-.002,0,w,h+.002,l+.012,{c:yt,a:1})}else{e.box(0,-.014,0,w,.014+h,l+.010,{c:bk});if(s==="van")e.box(0,h-.002,0,.008,.004,l+.01,{c:[.10,.10,.10]})}e.pop()}};
 UP.liner=(e,Z,o,t,X,h)=>{const y0=t.sill+.01,a0=Math.asin(cl((y0-t.r)/h,-.9,.9)),N=16,xo=Z*(o-.06),xi=Z*(o-.38),pt=k=>{const a=a0+(Math.PI-2*a0)*k/N;return[t.r+Math.sin(a)*h*.985,X+Math.cos(a)*h*.985]};
  for(let k=0;k<N;k++){const a=pt(k),b=pt(k+1);e.quad([xo,a[0],a[1]],[xo,b[0],b[1]],[xi,b[0],b[1]],[xi,a[0],a[1]],15,bi);e.quad([xi,a[0],a[1]],[xi,b[0],b[1]],[xi,y0,b[1]],[xi,y0,a[1]],15,bi)}};
 UP.wheel=(r,w)=>{const e=new ft,T=A("#18191b"),T2=A("#222326"),al=A("#b9bec4"),al2=A("#7d8288"),dk=A("#1b1c1f"),st=A("#8b8783");e.push(0,0,0,0,0,Math.PI/2);const h=w/2,a=[];
  for(const q of[[-h+.012,.665],[-h-.004,.72],[-h-.010,.80],[-h-.004,.885],[-h+.012,.945],[-h+.034,.985],[-h*.45,1],[h*.45,1],[h-.034,.985],[h-.012,.945],[h+.004,.885],[h+.010,.80],[h+.004,.72],[h-.012,.665]])a.push([q[0],r*q[1],r*q[1],Math.abs(q[1]-.8)<.05?T2:T]);
  e.rings(a,36,{cap:!1});e.rings([[-h+.01,r*.655,r*.655,dk],[h-.01,r*.655,r*.655,dk]],30,{cap:!1});
  e.rings([[-.012,r*.47,r*.47,st],[.012,r*.47,r*.47,st]],28);e.rings([[-h+.02,r*.13,r*.13,al2],[h-.02,r*.13,r*.13,al2]],14);
  for(const s of[-1,1]){const y=s*(h-.002),q=s>0?[[y-.045,.60,al2],[y-.010,.625,al],[y+.004,.655,al],[y+.002,.685,al2]]:[[y-.002,.685,al2],[y-.004,.655,al],[y+.010,.625,al],[y+.045,.60,al2]];e.rings(q.map(k=>[k[0],r*k[1],r*k[1],k[2]]),34,{cap:!1});e.rings([[y-.016-(s<0?-.03:0),r*.10,r*.10,dk],[y+.0-(s<0?-.0:0),r*.085,r*.085,al2]].sort((m,n)=>m[0]-n[0]),16)}
  e.pop();
  for(const s of[-1,1])for(let k=0;k<5;k++)for(const f of[-1,1]){e.push(0,0,0,k*1.25664,0,0);const X=j=>s*(h-j),a0=f*.020*r/.33,b0=f*.085*r/.33,wi=.017*r/.33,wo=.019*r/.33,y0=r*.12,y1=r*.635,
    A0=[X(.012),y0,a0-wi],B0=[X(.012),y0,a0+wi],C0=[X(.006),y1,b0+wo],D0=[X(.006),y1,b0-wo],A1=[X(.05),y0,a0-wi*1.5],B1=[X(.05),y0,a0+wi*1.5],C1=[X(.05),y1,b0+wo*1.6],D1=[X(.05),y1,b0-wo*1.6];
    s>0?(e.quad(B0,A0,D0,C0,15,al),e.quad(A0,A1,D1,D0,15,al2),e.quad(B1,B0,C0,C1,15,al2)):(e.quad(A0,B0,C0,D0,15,al),e.quad(A1,A0,D0,D1,15,al2),e.quad(B0,B1,C1,C0,15,al2));e.pop()}
  for(const s of[-1,1])for(let k=0;k<5;k++){const q=k*1.25664+.63;e.box(s*(h-.018),Math.cos(q)*r*.165-.006,Math.sin(q)*r*.165,.014,.012,.012,{c:dk})}
  for(let k=0;k<44;k++)e.push(0,0,0,k/44*6.2832,0,0).box((k&1?1:-1)*w*.22,r-.0085,0,w*.40,.009,r*.045,{c:T2}).pop();
  return e};

 /* soft contact shadow under each car */
 /* q: машины төвөөс хэдэн метр, h: их биеийн хагас хэмжээ. Их биеийн доор хар, ирмэгээс гадагш 40 см-т арилна */
 const blobF="varying vec2 v;varying vec2 h;void main(){vec2 q=abs(v)-h+.35;float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.35;gl_FragColor=vec4(0.,0.,0.,.86*(1.-smoothstep(-.32,.44,d)));}",
  blobO={transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,fragmentShader:blobF},
  blobG=new B.PlaneGeometry(1,1).rotateX(-Math.PI/2),blobM=new B.ShaderMaterial({...blobO,vertexShader:"varying vec2 v;varying vec2 h;void main(){vec2 s=vec2(length(modelMatrix[0].xyz),length(modelMatrix[2].xyz));v=position.xz*s;h=s*.5-.45;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.985;gl_Position=projectionMatrix*p;}"});
 UP.blobI=new B.ShaderMaterial({...blobO,vertexShader:"attribute vec2 hs;varying vec2 v;varying vec2 h;void main(){v=position.xz;h=hs;vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.);p.xyz*=.982;gl_Position=projectionMatrix*p;}"});
 UP.blobG=k=>{const V=wr[k],a=V.hw,b=V.len/2,g=new B.PlaneGeometry(a*2+.9,b*2+.9).rotateX(-Math.PI/2).translate(0,.07,0);g.setAttribute("hs",new B.Float32BufferAttribute([a,b,a,b,a,b,a,b],2));return g};

 /* сүүдрийн хэлбэр: машины хажуугийн дүрсээр битүү их бие (цонхоор гэрэл цоорохгүй), 1000 биш ~150 гурвалжин */
 const hulls={};UP.hull=(k,g)=>{if(hulls[k])return hulls[k];const p=g.attributes.position.array,ix=g.index&&g.index.array,m=ix?ix.length:p.length/3,I=i=>(ix?ix[i]:i)*3,N=16;let a=1e9,b=-1e9;for(let i=2;i<p.length;i+=3){a=Math.min(a,p[i]);b=Math.max(b,p[i])}
  const Z=[],T=[],W=[],X=[],P=[];for(let i=0;i<=N;i++){Z.push(a+(b-a)*(.012+.976*i/N));T.push(.3);W.push(.3);X.push(.2);P.push([])}
  for(let i=0;i<m;i+=3){const q=[I(i),I(i+1),I(i+2)];for(let e=0;e<3;e++){const u=q[e],v=q[(e+1)%3],z0=p[u+2],z1=p[v+2];if(z0===z1)continue;for(let n=0;n<=N;n++){const t=(Z[n]-z0)/(z1-z0);if(t<0||t>1)continue;P[n].push(Math.abs(p[u]+(p[v]-p[u])*t),p[u+1]+(p[v+1]-p[u+1])*t)}}}
  for(let n=0;n<=N;n++){const l=P[n];for(let i=0;i<l.length;i+=2){T[n]=Math.max(T[n],l[i+1]);W[n]=Math.max(W[n],l[i])}for(let i=0;i<l.length;i+=2)if(l[i+1]>T[n]-.16)X[n]=Math.max(X[n],l[i]);X[n]=Math.max(X[n],W[n]*.55)}
  const v=[],d=[];for(let n=0;n<=N;n++){const y=T[n]*.58,w=W[n]*.97,x=X[n]*.97;for(const[c,h]of[[-w,.10],[-w,y],[-x,T[n]],[x,T[n]],[w,y],[w,.10]])v.push(c,h,Z[n])}for(let n=0;n<N;n++)for(let e=0;e<5;e++){const u=n*6+e,c=u+1,l=u+6,h=u+7;d.push(u,l,c,c,l,h,u,c,l,c,h,l)}for(const n of[0,N])for(let e=1;e<5;e++)d.push(n*6,n*6+e,n*6+e+1,n*6,n*6+e+1,n*6+e);
  const r=new B.BufferGeometry;r.setAttribute("position",new B.Float32BufferAttribute(v,3));r.setIndex(d);r.computeBoundingSphere();return hulls[k]=r};

 UP.kit=v=>{v.ku=null;if(v.V.bike||!v.g)return;{const y=v.b&&v.b.children[0];if(y&&y.shadowGeo&&!v.V.x4)y.shadowGeo=UP.hull(v.k,y.shadowGeo)}const b=v.bl5=new B.Mesh(blobG,blobM);b.scale.set(v.V.hw*2+.9,1,v.V.len+.9);b.position.y=.03;b.renderOrder=2;v.near.add(b);
  const k=kitGeo(v.k);if(!k)return;const m=v.km=new B.Mesh(k.o,faceMat(v));m.receiveShadow=!0;m.rotation.order=v.b.rotation.order;v.g.add(m)};
 UP.un=v=>{if(!v.g)return;if(v.km){v.km.material.dispose();v.km=null}if(v.own5){for(const g of v.own5)g.dispose();v.own5=null}v.wear=0;v.dn=0};
 UP.place=v=>{v.km&&v.km.rotation.copy(v.b.rotation)};

 /* ---------- body damage ---------- */
 const hs=(x,y,z)=>{const s=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5453;return s-Math.floor(s)};
 const own=v=>{if(v.own5)return;v.own5=[];for(const m of[v.b.children[0],v.gl,v.km])if(m){m.geometry=m.geometry.clone();v.own5.push(m.geometry)}};
 const dent=(v,px,pz,dx,dz,dep)=>{if(!v.g||v.V.bike)return;v.dn=(v.dn||0)+1;if(v.dn>14)return;dep/=1+v.dn*.18;own(v);const rad=.5+dep*2.2,py=v.V.h*.42;
  for(const g of v.own5){const P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color,p=P.array,n=N.array,c=C&&C.array;
   for(let i=0;i<p.length;i+=3){const x=p[i],y=p[i+1],z=p[i+2],q=Math.sqrt((x-px)*(x-px)+(z-pz)*(z-pz)+(y-py)*(y-py)*.45);if(q>=rad)continue;
    const w=(1-q/rad)*(1-q/rad),a=Math.round(x*22),b=Math.round(y*22),e=Math.round(z*22),h=hs(a,b,e),sn=.5+.5*Math.sin(x*9.1+y*7.3+v.id)*Math.sin(y*11.7+z*8.3)+(h-.5)*.12,f=dep*w*(.6+sn*.8)*1.7;
    p[i]+=dx*f;p[i+2]+=dz*f;p[i+1]-=f*.16;
    const nx=n[i]+(h-.5)*w*1.5,ny=n[i+1]+(hs(b,e,a)-.5)*w*1.5,nz=n[i+2]+(hs(e,a,b)-.5)*w*1.5,l=Math.sqrt(nx*nx+ny*ny+nz*nz)||1;n[i]=nx/l;n[i+1]=ny/l;n[i+2]=nz/l;
    if(c){const s=1-Math.min(.55,w*(.3+h*.8));c[i]*=s;c[i+1]*=s;c[i+2]*=s}}
   P.needsUpdate=N.needsUpdate=!0;C&&(C.needsUpdate=!0)}};
 const smash=(v,wx,wz,imp,fx)=>{const l=$hy(wx,wz);if(l<.01||v.V.bike)return;wx/=l;wz/=l;const s=Math.sin(v.yaw),c=Math.cos(v.yaw),dx=wx*c-wz*s,dz=wx*s+wz*c,L=v.V.len/2,W=v.V.hw,
   t=Math.min(W/Math.max(Math.abs(dx),.001),L/Math.max(Math.abs(dz),.001));let px=-dx*t,pz=-dz*t;const j=(R()-.5)*1.1;Math.abs(pz)>L*.97?px=cl(px+j*W,-W,W):pz=cl(pz+j*L*.7,-L,L);
  dent(v,px,pz,dx,dz,cl((imp-2.5)*.03,.05,.3));v.dhp=v.hp;
  if(imp>5.5&&Math.abs(pz)>L*.8){const b=v.bk||(v.bk=[0,0,0,0]),f=pz>0?0:2;let k=0;for(const i of[0,1])(i?px<.15:px>-.15)&&(Math.abs(px)>W*.3||imp>10)&&!b[f+i]&&(b[f+i]=1,k=1);v.ku&&v.ku.uBk.value.set(...b);k&&fx&&Et.glass(Yt(imp/14)*M.vol(v.x,v.z),0)}
  if(fx){const x=v.x+c*px+s*pz,z0=v.z-s*px+c*pz,y=v.y+.55,n=Math.min(22,imp*1.6);for(let i=0;i<n;i++)M.fx.emit(x,y+(R()-.3)*.4,z0,wx*(1+R()*4)+(R()-.5)*4+v.vx*.4,1+R()*3.4,wz*(1+R()*4)+(R()-.5)*4+v.vz*.4,.25+R()*.4,.05,.015,3,1.5,.45,1,11,.4,1)}};
 UP.crash=(v,t,e)=>{smash(v,v.vx-(v._ox??0),v.vz-(v._oz??0),t,$hy(v.x-z.x,v.z-z.z)<90)};
 UP.hit=(v,nx,nz,t)=>smash(v,-nx,-nz,t*.8,0);
 const heal=v=>{v.dn=0;v.bk=null;v.wear=1;if(v.own5&&v.g){const G=v.G;v.b.children[0].geometry=G.body;v.gl&&(v.gl.geometry=G.glass);v.km&&(v.km.geometry=kitGeo(v.k).o);for(const g of v.own5)g.dispose();v.own5=null}v.ku&&v.ku.uBk.value.set(0,0,0,0);v.dhp=null};

 /* ---------- lamp glows ---------- */
 const NF=256,fp0=new Float32Array(NF*3),fc=new Float32Array(NF*3),fs1=new Float32Array(NF),fg=new B.BufferGeometry;
 fg.setAttribute("position",new B.BufferAttribute(fp0,3));fg.setAttribute("col",new B.BufferAttribute(fc,3));fg.setAttribute("sz",new B.BufferAttribute(fs1,1));fg.setDrawRange(0,0);
 const fl=new B.Points(fg,new B.ShaderMaterial({transparent:!0,depthWrite:!1,blending:B.AdditiveBlending,uniforms:{ps:{value:600}},
  vertexShader:"attribute vec3 col;attribute float sz;uniform float ps;varying vec3 c;void main(){c=col;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=1.-min(.3/max(-p.z,.5),.35);gl_Position=projectionMatrix*p;gl_PointSize=clamp(sz*ps/max(-p.z,.3),2.,ps*.8);}",
  fragmentShader:"varying vec3 c;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float a=exp(-r*r*9.)*.7+pow(1.-r,3.)*.22+exp(-abs(q.y)*34.)*pow(1.-abs(q.x),3.)*.10;gl_FragColor=vec4(c*a,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"}));
 fl.frustumCulled=!1;fl.renderOrder=16;In.add(fl);let fn=0;
 const flare=(v,lx,ly,lz,d,r,g,b,s,pw=2)=>{if(fn>=NF)return;const c=Math.cos(v.yaw),n=Math.sin(v.yaw),x=v.x+c*lx+n*lz,Z=v.z-n*lx+c*lz,y=v.y+ly-Math.sin(v.pitch)*lz;
  const ex=he.position.x-x,ez=he.position.z-Z,l=$hy(ex,ez)||1,f=(ex*n+ez*c)/l*d;if(f<.02)return;const k=Math.pow(f,pw),i=fn++;fp0[i*3]=x;fp0[i*3+1]=y;fp0[i*3+2]=Z;fc[i*3]=r*k;fc[i*3+1]=g*k;fc[i*3+2]=b*k;fs1[i]=s};
 const lampAt=k=>{if(sc[k]&&sc[k].lp)return sc[k].lp;const s=spec(k);if(s)return{x:s.wE*.74,y:s.y0+s.Hf*.8,z:s.L+.05,rx:s.wE*.82,ry:s.y0+s.Hr*(s.sp?.61:.72),rz:-s.L-.04};const t=sc[k==="amb"?"van":k];if(!t)return{x:0,y:.92,z:.85,rx:0,ry:.68,rz:-.98,one:1};
  return{x:t.W-(t.round?.21:.14),y:Zx(t.top,t.L,.07)-.15,z:t.L+.04,rx:t.W-.14,ry:t.bed?.68:Zx(t.top,-t.L,.07)-.25,rz:-t.L-.05}};
 const la0={};

 /* visible light cones at night, in fog and in dust */
 const coneG=new B.CylinderGeometry(1.9,.07,11,20,1,!0).translate(0,5.5,0).rotateX(Math.PI/2+.045),coneU={k:{value:0}},
  coneM=new B.ShaderMaterial({transparent:!0,depthWrite:!1,side:B.DoubleSide,blending:B.AdditiveBlending,uniforms:coneU,
   vertexShader:"varying float a;varying vec3 n,e;void main(){a=position.z/11.;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}",
   fragmentShader:"uniform float k;varying float a;varying vec3 n,e;void main(){float f=abs(dot(normalize(n),normalize(e)));gl_FragColor=vec4(vec3(1.,.94,.80)*k*pow(f,1.6)*pow(max(1.-a,0.),2.2)*smoothstep(0.,.04,a),1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
 const cones=new B.Group;for(const i of[-1,1]){const m=new B.Mesh(coneG,coneM);m.position.x=i;m.renderOrder=14;m.frustumCulled=!1;cones.add(m)}cones.visible=!1;In.add(cones);

 /* ---------- tyre marks ---------- */
 const NM=640,mp0=new Float32Array(NM*12),ma0=new Float32Array(NM*4),mg0=new B.BufferGeometry,mi0=[];for(let i=0;i<NM;i++){const a=i*4;mi0.push(a,a+1,a+2,a+2,a+1,a+3)}
 mg0.setAttribute("position",new B.BufferAttribute(mp0,3));mg0.setAttribute("al",new B.BufferAttribute(ma0,1));mg0.setIndex(mi0);
 const marks=new B.Mesh(mg0,new B.ShaderMaterial({transparent:!0,depthWrite:!1,side:B.DoubleSide,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10,
  vertexShader:"attribute float al;varying float a;void main(){a=al;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.982;gl_Position=projectionMatrix*p;}",fragmentShader:"varying float a;void main(){if(a<.01)discard;gl_FragColor=vec4(.012,.011,.010,a);}"}));
 marks.frustumCulled=!1;marks.renderOrder=2;In.add(marks);UP.mk=marks;let mh=0,md0=0;
 const track=v=>{const on=!v.air&&!v.V.bike&&v.speed>1.5?v.skid>.3?Math.min(.62,v.skid*.75):!v.pave&&gt.wet.value+gt.snow.value>.25&&v.speed>2?.22:0:0;if(!on||vi(v.x,v.z)>v.y+.04){v.mk=null;return}
  const c=Math.cos(v.yaw),n=Math.sin(v.yaw),w=v.V.w*.42,h=v.V.hw-v.V.w/2,zz=-v.V.wb/2,cur=[-1,1].map(i=>{const e=[];for(const j of[-1,1]){const lx=i*h+j*w,x=v.x+c*lx+n*zz,Z=v.z-n*lx+c*zz;e.push(x,Math.max(wt(x,Z),v.y-.3)+.035,Z)}return e});
  if(v.mk){if($hy(v.mk.x-v.x,v.mk.z-v.z)<.32)return;for(let i=0;i<2;i++){mp0.set(v.mk.e[i],mh*12);mp0.set(cur[i],mh*12+6);ma0[mh*4]=ma0[mh*4+1]=v.mk.a;ma0[mh*4+2]=ma0[mh*4+3]=on;mh=(mh+1)%NM}md0=1}
  v.mk={x:v.x,z:v.z,e:cur,a:v.mk?on:0}};

 /* ---------- per-frame vehicle state ---------- */
 let sgT=0,wear=0;
 UP.tick=s=>{UP.bt+=s;const play=M.state!=="cine",me=z.car,blink=UP.bt%.78<.42?1:0,nt=M.sky.night||0;fn=0;
  if(z.dead||UP.tr&&!UP.tr.out&&M.vehs.indexOf(UP.tr.v)<0)UP.tr=null;
  if(me!==UP.lm){UP.lm=me;UP.sig=0;sgT=0;if(me&&!z.seat&&nt>.45&&!M.hl)M.hl=1}
  if(me&&UP.sig&&UP.sig<3){const a=Math.abs(me.st)>.16;a?sgT=1:sgT&&Math.abs(me.st)<.05&&me.speed>2&&(UP.sig=0,sgT=0)}else sgT=0;
  let bw=0;
  for(const v of M.vehs){if(!v.g){continue}const d=$hy(v.x-he.position.x,v.z-he.position.z);v.km&&(v.km.visible=d<UP.kd);if(d>260)continue;
   const mine=v===me,aid=!mine&&!!(v.ai||v.law||v.frn),net=!aid&&v.rem&&!(mine&&!z.seat),dr=mine||aid||v.rem||!play&&v===M.sv,ok=!v.dead&&(v.hp>0||v.rem),I=mine?v._in:null,f=v.vf;
   /* city traffic: brake lamps when slowing or standing, indicators through a bend */
   if(aid){const k=1/Math.max(s,.004),a=Ze(v.oy5??v.yaw,v.yaw)*k,q=(v.speed-(v.os5??v.speed))*k;v.oy5=v.yaw;v.os5=v.speed;v.yr5=ce(v.yr5||0,v.speed>1&&Math.abs(a)<3?a:0,5,s);v.bk5=q<-1.3||v.speed<.3?.22:Math.max(0,(v.bk5||0)-s)}
   const hd=ok&&(net?!!v.hlr:mine?!!M.hl:dr&&nt>.35)?1:0,brk=ok&&(aid?v.bk5>0||v.brk:net?v.rb:I&&!z.seat&&(I.brk>.05&&f>.25||I.hb))?1:0,rev=ok&&!aid&&(net?v.rr:I&&!z.seat&&I.brk>.05&&f<=.25)?1:0,sg=!ok?0:aid?v.yr5>.26?1:v.yr5<-.26?2:0:net?v.rs|0:mine?UP.sig:0,hz=ok&&v.hp<v.V.hp*.12&&dr?3:sg;
   v.lh5=ce(v.lh5||0,hd,16,s);v.lb=ce(v.lb||0,brk,brk?30:14,s);v.lr=ce(v.lr||0,rev,20,s);const il=blink*(hz===1||hz===3),ir=blink*(hz===2||hz===3);
   if(v.ku){v.ku.uL.value.set(v.lh5,v.lb,v.lr,v.lh5);v.ku.uI.value.set(il,ir,dr&&ok?1:0)}
   if(v.V.bike&&(il||ir))for(const a of[1,-1])(a>0?il:ir)&&(flare(v,a*.205,.86,.58,1,1.9,.75,.05,.44,.5),flare(v,a*.17,.665,-1.03,-1,1.9,.75,.05,.44,.5));
   if(v.lh5+v.lb+v.lr>.02||il||ir){const p=la0[v.k]||(la0[v.k]=lampAt(v.k)),b=v.bk||[0,0,0,0],g=.35+nt*.9;for(const i of p.one?[0]:[1,-1]){const F=i<0?1:0,x=p.x*i,X=p.rx*i;
     if(!b[F]){v.lh5>.02&&flare(v,x,p.y,p.z,1,1.15*g*v.lh5,1.07*g*v.lh5,.94*g*v.lh5,.55+nt*.2,6);!p.one&&(i>0?il:ir)&&flare(v,x*1.12,p.y,p.z,1,1.3*g,.5*g,.03,.42,1)}
     if(!b[2+F]){const r=v.lh5*.55+v.lb*1.7;r>.02&&flare(v,X,p.ry,p.rz,-1,1.25*g*r,.05*g*r,.03*g*r,.42+v.lb*.35,1);v.lr>.02&&flare(v,X*.8,p.ry,p.rz,-1,1.1*g*v.lr,1.05*g*v.lr,g*v.lr,.45,1);!p.one&&(i>0?il:ir)&&flare(v,X,p.ry-.06,p.rz,-1,1.3*g,.5*g,.03,.42,1)}}}
   if(d<70){v.speed>.3&&track(v);if(d<34&&!v.wear&&!v.V.bike&&!wear&&!bw){v.wear=1;if(!v.own5&&!v.story&&v.hp<v.V.hp*.62){bw=1;const n=1+(hs(v.id,1,2)>.45);for(let i=0;i<n;i++){const a=hs(v.id,i,5)*6.283,dx=-Math.sin(a),dz=-Math.cos(a),L=v.V.len/2,W=v.V.hw,t=Math.min(W/Math.max(Math.abs(dx),.01),L/Math.max(Math.abs(dz),.01));dent(v,-dx*t,-dz*t,dx,dz,.07+hs(v.id,i,9)*.13)}v.dhp=v.hp}}}
   if(v.dhp!=null&&v.hp>v.dhp+v.V.hp*.2)heal(v);else if(v.dhp!=null&&v.hp<v.dhp)v.dhp=v.hp}
  wear=bw;
  const cu=me&&!z.seat&&!me.dead?(me.lh5||0)*(Yt((nt-.35)*2)*.05+(M.sky.cur.f>1.5?.03:0)+gt.dust.value*.05):0;cones.visible=cu>.002;if(cones.visible){const p=la0[me.k]||(la0[me.k]=lampAt(me.k));coneU.k.value=cu;cones.position.set(me.x,me.y,me.z);cones.rotation.set(me.pitch,me.yaw,me.roll,"YXZ");cones.children.forEach((m,i)=>{m.position.set((i?1:-1)*p.x,p.y,p.z);m.visible=!(i&&p.one)&&!(me.bk&&me.bk[i?0:1])})}
  if(md0){md0=0;mg0.attributes.position.needsUpdate=mg0.attributes.al.needsUpdate=!0}
  if((UP.ft=(UP.ft||0)-s)<0){UP.ft=.5;let q=0;for(let i=0;i<ma0.length;i++)ma0[i]>0&&(ma0[i]=Math.max(0,ma0[i]-.004),q=1);marks.visible=!!q;q&&(mg0.attributes.al.needsUpdate=!0)}
  fg.setDrawRange(0,fn);fl.visible=fn>0;fn&&(fg.attributes.position.needsUpdate=fg.attributes.col.needsUpdate=fg.attributes.sz.needsUpdate=!0);fl.material.uniforms.ps.value=M.fx.ps.value;
  hud(blink)};

 /* ---------- walking to the door, getting in, getting out ---------- */
 const near=v=>{const s=Math.sin(v.yaw),c=Math.cos(v.yaw),lx=(z.x-v.x)*c-(z.z-v.z)*s,sd=lx<0?-1:1,st=v.V.bike?v.V.seat:v.V.st[0],w=(X,Z)=>[v.x+c*X+s*Z,v.z-s*X+c*Z];return{sd,door:w(sd*(v.V.hw+.42),st[2]+.1),seat:w(v.V.bike?0:sd*Math.abs(st[0]),st[2]),fl:v.y+(v.V.bike?.05:.12)}};
 UP.wantEnter=v=>{if(UP.go||M.cineSeat||M.state!=="play"||v.speed>1.2||z.dead||!v.g){UP.go||(UP.tr=null);return!1}if(UP.tr)return!0;const n=near(v),d=$hy(n.door[0]-z.x,n.door[1]-z.z);
  UP.tr={v,n,a:[z.x,z.z,z.y],t:0,d1:cl(d/3.4,.12,.85),d2:v.V.bike?.3:.46,snd:0};Ct.fire=Ct.aim=0;mt("baim").classList.remove("on");z.rl=0;return!0};
 UP.trans=s=>{const q=UP.tr;if(!q)return!1;q.t+=s;z.vx=z.vz=z.vy=0;z.on=1;const v=q.v;
  if(q.out){const k=cl(q.t/q.d,0,1),e=k*k*(3-2*k);z.x=tt(q.a[0],q.b[0],e);z.z=tt(q.a[1],q.b[1],e);z.y=tt(q.a[2],q.b[2],e);z.cr=.85*(1-e);z.mv=.45*Math.sin(k*Math.PI);z.ph+=s*5;k>=1&&(UP.tr=null,z.cr=Ct.cr?1:0);return!0}
  if(v.speed>2.5||v.dead){UP.tr=null;return!1}
  if(q.t<q.d1){const k=q.t/q.d1,a=q.a,b=q.n.door;z.x=tt(a[0],b[0],k);z.z=tt(a[1],b[1],k);z.y=M.world.floor(z.x,z.z,z.y);z.mv=ce(z.mv,.9,14,s);z.ph+=s*9;$hy(b[0]-a[0],b[1]-a[1])>.25&&(z.yaw+=Ze(z.yaw,Math.atan2(b[0]-a[0],b[1]-a[1]))*Math.min(1,s*14))}
  else{const k=cl((q.t-q.d1)/q.d2,0,1),e=k*k*(3-2*k),b=q.n.door,c=q.n.seat;q.snd||(q.snd=1,v.V.bike||Et.door(0,.4));z.x=tt(b[0],c[0],e);z.z=tt(b[1],c[1],e);z.y=tt(M.world.floor(b[0],b[1],z.y),q.n.fl,e);z.cr=v.V.bike?0:.8*e;z.mv=ce(z.mv,.25,10,s);z.ph+=s*4;z.yaw+=Ze(z.yaw,v.yaw)*Math.min(1,s*11);
   if(k>=1){UP.tr=null;UP.blendCam(.55);UP.go=1;try{ap(v)}finally{UP.go=0}}}
  return!0};
 UP.left=(v,f)=>{UP.sig=0;if(f||z.dead||M.state!=="play")return;UP.blendCam(.5);if(v.speed>2.5)return;const s=Math.sin(v.yaw),c=Math.cos(v.yaw),sd=((z.x-v.x)*c-(z.z-v.z)*s)<0?-1:1,st=v.V.bike?v.V.seat:v.V.st[0],X=v.V.bike?0:sd*Math.abs(st[0]);
  const a=[v.x+c*X+s*st[2],v.z-s*X+c*st[2],v.y+.12],b=[z.x,z.z,z.y];z.yaw=v.yaw+sd*.9;UP.tr={v,out:1,a,b,t:0,d:v.V.bike?.32:.5};z.x=a[0];z.z=a[1];z.y=a[2];z.cr=.85};
 UP.blendCam=d=>{UP.cb={p:he.position.clone(),q:he.quaternion.clone(),t:0,d}};

 /* ---------- cameras ---------- */
 cy=()=>{Et.ui();if(!z.car){M.fp=M.fp?0:1;return}const n=((M.fp?3:UP.dc)+1)%4;UP.dc=n===3?0:n;M.fp=n===3?1:0;UP.blendCam(.28);ne(["Ердийн камер","Холын камер","Капотын камер","Жолоочийн камер"][n],1.3)};
 UP.cam=(s,i)=>{const back=UP.back&&i;
  if(i&&!M.fp&&!z.dead){
   if(UP.dc===2){const V=i.V,f=V.bike?.35:Math.min(V.wb/2-.25,V.len/2-.75);he.position.set(0,V.h*(V.bike?.86:.74)+.12,f*(back?-1:1));if(i.b){i.b.updateWorldMatrix(!0,!1);he.position.applyMatrix4(i.b.matrixWorld)}
    const y=i.yaw+cl(Ze(i.yaw,M.yaw),-.9,.9)*(M.look>M.time?1:.25)+(back?Math.PI:0);he.rotation.set(-i.pitch*(back?-1:1)-.05,y+Math.PI,(back?1:-1)*i.roll*.6,"YXZ")}
   else if(UP.dc===1||back){const e=i.yaw,y=back?e+Math.PI:M.yaw,u=i.V.cam*(UP.dc===1?1.65:1)+i.speed*.03,p=back?-.16:Math.min(M.pt,.1)-.05,x=Math.cos(p),h=i.V.h*.82+.7,ox=i.x,oy=(M.cy??i.y)+h,oz=i.z,dx=-Math.sin(y)*x,dy=-Math.sin(p),dz=-Math.cos(y)*x,r=cl(M.world.ray(ox,oy,oz,dx,dy,dz,u+.3,1)-.3,.6,u);
    he.position.set(ox+dx*r,oy+dy*r,oz+dz*r);he.position.y=Math.max(he.position.y,M.world.gy(he.position.x,he.position.z,z.y)+.3);he.rotation.set(p,y+Math.PI,0,"YXZ")}}
  else if(back&&M.fp){Q1.setFromAxisAngle(T1.set(0,1,0),Math.PI);he.quaternion.premultiply(Q1)}
  const b=UP.cb;if(b){b.t+=s;const k=cl(b.t/b.d,0,1),e=k*k*(3-2*k);if(k>=1||b.p.distanceTo(he.position)>25)UP.cb=null;else{he.position.lerpVectors(b.p,he.position,e);he.quaternion.slerpQuaternions(b.q,Q1.copy(he.quaternion),e)}}};

 /* ---------- characters: weight, lean and pose blending ---------- */
 const bd={ly:0,vy:0,roll:0,lean:0,dip:0,on:1,v:0};
 UP.body=s=>{const v=$hy(z.vx,z.vz),yr=Ze(bd.ly,z.yaw)/Math.max(s,.004),ac=(v-bd.v)/Math.max(s,.004);bd.ly=z.yaw;bd.v=v;
  bd.roll=ce(bd.roll,z.on?cl(-yr*Math.max(0,v-3)*.004,-.07,.07):0,5,s);bd.lean=ce(bd.lean,z.on?cl(ac*.011,-.12,.16):.08,7,s);z.on&&!bd.on&&(bd.dip=cl(-bd.vy*.07,.12,.5));bd.on=z.on;z.on||(bd.vy=z.vy);bd.dip=ce(bd.dip,0,7,s);
  const F=UP.fore&&UP.fore[z.cur],am=F&&(Ct.aim||M.sf>0)&&!z.at;bd.tw=ce(bd.tw||0,am?1:0,12,s);return{fo:F,tw:-.42*bd.tw,look:.4*bd.tw,roll:bd.roll,lean:bd.lean,cr:cl(z.cr+bd.dip*.8+(z.on?0:.22*Yt(1-Math.abs(z.vy)/6)),0,1)}};
 const mI4=new B.Matrix4,mA4=new B.Matrix4,mB4=new B.Matrix4;
 UP.pose=(rig,t,n)=>{const L=dd.L,b=rig.bx||(rig.bx={p:L.map(()=>new Float32Array(16)),f:null,t:0,k:"",at:-9}),root=n.root,now=M.time;
  const k=(t.sit?"s":"")+(t.arm||"")+(t.crawl?"c":""),dt=now-b.at,jump=$hy(root[12]-b.rx,root[14]-b.rz)>1.2||dt>.25||dt<0||t.base||b.base;
  if(jump||b.at<0){b.f=null}else if(k!==b.k){mI4.fromArray(b.root).invert();b.f=b.p.map(a=>mA4.fromArray(a).premultiply(mI4).toArray());b.t=0}
  b.k=k;b.at=now;b.base=!!t.base;b.rx=root[12];b.rz=root[14];(b.root||(b.root=new Float32Array(16))).set(root);
  if(b.f){b.t+=dt/(k.startsWith("punch")?.06:.2);if(b.t>=1)b.f=null;else{const e=b.t*b.t*(3-2*b.t);mB4.fromArray(b.root);for(let i=0;i<L.length;i++){if(L[i]===root)continue;const m=mA4.fromArray(b.f[i]).premultiply(mB4).elements,o=L[i];for(let j=0;j<16;j++)o[j]=m[j]+(o[j]-m[j])*e}}}
  for(let i=0;i<L.length;i++)b.p[i].set(L[i])};

 /* ---------- sun shafts and speed blur ---------- */
 const sv4=new B.Vector4;let shS=0;
 UP.shafts=(P,r,a,o)=>{const U=P.mF.uniforms;if(!P.s0||!o.depthTexture)return;const d=M.sky.u.sun.value;T1.copy(d).multiplyScalar(1e4).add(he.position);T2.copy(d);he.getWorldDirection(T1);const f=T1.dot(d);
  let k=0;if(f>.12&&d.y>-.03){T1.copy(d).multiplyScalar(1e4).add(he.position).project(he);const e=Math.max(Math.abs(T1.x),Math.abs(T1.y));k=Yt((1.7-e)/.7)*Yt(f*2)*Yt((d.y+.03)*14)*(1-Math.min(1,M.sky.cur.c*1.05))*(.30+.70*Yt((.55-d.y)*2.2))}
  if(k<.01){U.uSf.value.set(0,0,0,0);return}
  const u=P.mSh.uniforms;u.tD.value=o.depthTexture;u.uSu.value.set(T1.x*.5+.5,T1.y*.5+.5,he.aspect,1);P.blit(P.mSh,P.s0);const c=gt.sc.value;U.tS.value=P.s0.texture;U.uSf.value.set(c.r*k*.55,c.g*k*.52,c.b*k*.46,0)};
 UP.mb=0;{const r0=M.render;M.render=()=>{const c=z.car,U=M.post&&M.post.mF&&M.post.mF.uniforms;if(M.state==="title"){fl.visible=cones.visible=!1}
   if(U&&U.uMb){const w=(ss?zt.mb===2:zt.mb)&&c&&M.state==="play"&&(zt.q==="high"||zt.q==="ultra")?!M.fp*Yt((c.speed-17)/28)*.02:0;U.uMb.value=w}r0()}}

 /* ---------- HUD, keys, touch, menu ---------- */
 const hudE=document.createElement("div");hudE.id="tel";hudE.innerHTML='<i>◀</i><b>N</b><i>▶</i>';mt("speed").append(hudE);const [hl,hg,hr]=hudE.children;let hk="";
 const hud=b=>{const c=z.car;if(!c)return;const f=c.vf,g=c.hp<=0||c.fuel<=0?"–":z.seat?"":c.lr>.4||f<-.4?"R":c.speed<.4&&!(c._in&&c._in.thr)?"P":c.V.hyb?"D":String((c.gr||0)+1),l=b&&(UP.sig===1||UP.sig===3),r=b&&(UP.sig===2||UP.sig===3),k=g+(l?1:0)+(r?1:0)+UP.sig;
  if(k===hk)return;if(UP.sig&&b!==UP.ob)Et.ui&&UP.click&&UP.click();UP.ob=b;hk=k;hg.textContent=g;hl.className=l?"on":"";hr.className=r?"on":"";const sL=mt("dsl"),sR=mt("dsr");sL&&(sL.classList.toggle("sg",!!l),sR.classList.toggle("sg",!!r))};
 const sig=n=>{if(z.car&&!z.seat&&!z.car.V.off0){UP.sig=UP.sig===n?0:n;UP.bt=0;Et.ui()}};
 const typing=e=>/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||"");
 addEventListener("keydown",e=>{if(e.repeat||typing(e)||M.state!=="play"||!z.car)return;const c=e.code;c==="KeyZ"?sig(1):c==="KeyC"?(sig(2),e.stopImmediatePropagation()):c==="KeyT"?sig(3):c==="KeyB"&&(UP.back=1)},!0);
 addEventListener("keyup",e=>{e.code==="KeyB"&&(UP.back=0)});addEventListener("blur",()=>UP.back=0);
 for(const [id,n] of[["dsl",1],["dsr",2]]){let t=0;const b=mt(id);b.addEventListener("pointerdown",e=>{e.preventDefault();e.stopPropagation();sig(n);clearTimeout(t);t=setTimeout(()=>{UP.sig=0;sig(3)},550)});for(const k of["pointerup","pointercancel","pointerleave"])b.addEventListener(k,()=>clearTimeout(t))}
 UP.menu=()=>{const p=mt("pbody");if(!mt("m1")||mt("mblr"))return;p.insertAdjacentHTML("beforeend",'<div class="row">Хурдны бүдгэрэл <span class="seg" id="mblr"><button data-v="0">Унтраах</button><button data-v="1">Асаах</button></span></div>');Ys("mblr",(ss?zt.mb===2:zt.mb)?"1":"0",n=>{zt.mb=+n?(ss?2:1):0;pn.set("cfg",zt)})};
}
