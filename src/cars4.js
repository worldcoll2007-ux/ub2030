/* ===== Four sports cars: Street Racing, Black Phantom, Cyber Ghost, Midnight Drift.
   Every surface is generated here: one smooth sheet from bumper to bumper, a glasshouse on top, openings cut in the shader. ===== */
{
 const cl=(x,a,b)=>x<a?a:x>b?b:x,mx=(a,b,t)=>a+(b-a)*t,ss5=(a,b,x)=>{const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)},R=Math.random;
 const LED=1.36,DRL=1.30,HLP=1.42,NEO=1.46,CHR=1.22,CAR=.78,WHP=.62,PNT=1;
 const HQ=!ss;const BLK=[.012,.012,.013],DK=[.03,.031,.034],GR=[.075,.078,.084],AL=[.62,.64,.67],W1=[1,1,1];

 /* ---------- curves ---------- */
 const sp=P=>{P=P.slice().sort((a,b)=>a[0]-b[0]);const n=P.length,m=P.map((p,i)=>{const a=P[Math.max(0,i-1)],b=P[Math.min(n-1,i+1)];return(b[1]-a[1])/(b[0]-a[0]||1)});
  return x=>{if(x<=P[0][0])return P[0][1];if(x>=P[n-1][0])return P[n-1][1];let i=0;while(x>P[i+1][0])i++;const a=P[i],b=P[i+1],h=b[0]-a[0],t=(x-a[0])/h,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*h*m[i]+(3*t2-2*t3)*b[1]+(t3-t2)*h*m[i+1]}};
 const bs=(P,t)=>{const n=P.length-1,u=cl(t,0,1)*n,i=Math.min(n-1,u|0),f=u-i,g=k=>k<0?[2*P[0][0]-P[1][0],2*P[0][1]-P[1][1]]:k>n?[2*P[n][0]-P[n-1][0],2*P[n][1]-P[n-1][1]]:P[k],a=g(i-1),b=g(i),c=g(i+1),d=g(i+2),w0=(1-f)**3/6,w1=(3*f**3-6*f*f+4)/6,w2=(-3*f**3+3*f*f+3*f+1)/6,w3=f**3/6;return[a[0]*w0+b[0]*w1+c[0]*w2+d[0]*w3,a[1]*w0+b[1]*w1+c[1]*w2+d[1]*w3]};
 /* quarter of a super-ellipse from (0,1) to (1,0), evenly spaced */
 const arc=(e,asp,n)=>{const N=600,X=[],Z=[],S=[0];for(let i=0;i<=N;i++){const a=i/N*Math.PI/2;X.push(Math.pow(Math.sin(a),2/e));Z.push(i===N?0:Math.pow(Math.cos(a),2/e));i&&S.push(S[i-1]+Math.hypot(X[i]-X[i-1],(Z[i]-Z[i-1])*asp))}const o=[];let j=0;for(let k=0;k<=n;k++){const t=k/n*S[N];while(j<N-1&&S[j+1]<t)j++;const f=cl((t-S[j])/(S[j+1]-S[j]||1),0,1);o.push([mx(X[j],X[j+1],f),mx(Z[j],Z[j+1],f)])}return o};
 /* convex outlines: the same shape in script and in the shader */
 const cvx=p=>{let A5=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A5+=a[0]*b[1]-b[0]*a[1]});const q=A5<0?p.slice().reverse():p;return q.map((a,i)=>{const b=q[(i+1)%q.length],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[a[0],a[1],dy/l,-dx/l]})};
 const sxm=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0);return Math.max(a,b)+h*h*.25/k};
 const sdc=(E,x,y,k=.02)=>{let d=-9;for(const e of E)d=sxm(d,(x-e[0])*e[2]+(y-e[1])*e[3],k);return d};
 const F1=v=>{const s=(+v).toFixed(4);return v<0?`(${s})`:s};
 const gls=(E,v,k=.02)=>{let s="-9.";for(const e of E)s=`sx(${s},dot(${v}-vec2(${F1(e[0])},${F1(e[1])}),vec2(${F1(e[2])},${F1(e[3])})),${F1(k)})`;return s};
 const oct=(x,y,r,n=10,ry=r)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.2832)*r,y+Math.sin(i/n*6.2832)*ry]);

 /* ---------- the four designs ---------- */
 const base={zf:1.32,zr:-1.24,r:.335,ra:.388,zn:2.26,zt:-2.17,cf:1.08,cr:-1.0,ef:2.65,er:3.1,ff:.050,fr:.085,
  W:[[-2.2,.860],[-1.24,.900],[-.45,.882],[.3,.880],[1.32,.892],[2.2,.858]],
  yb:[[-2.17,.215],[-1.7,.195],[-1.24,.172],[0,.165],[1.32,.160],[1.8,.140],[2.26,.128]],
  yt:[[-2.17,.950],[-1.85,.940],[-1.24,.922],[-.8,.900],[-.3,.872],[.3,.856],[.9,.852],[1.32,.842],[1.7,.800],[2.0,.748],[2.26,.700]],
  yc:[[-2.10,.962],[-1.9,.968],[-1.6,.966],[-1.2,.950],[-.5,.915],[.3,.902],[.6,.914],[.85,.910],[1.1,.896],[1.4,.862],[1.7,.802],[1.96,.722]],
  side:[[.075,0],[.022,.012],[.004,.09],[.014,.27],[.026,.44],[.006,.60],[.000,.70],[.018,.82],[.070,.93],[.135,.985],[.200,1]],
  front:[[.120,0],[.012,.004],[.0,.06],[.050,.13],[.052,.30],[.006,.46],[.0,.60],[.020,.72],[.085,.84],[.180,.93],[.300,1]],
  rear:[[.140,0],[.030,.006],[.004,.09],[.0,.22],[.0,.38],[.022,.47],[.050,.56],[.052,.72],[.026,.90],[.012,.985],[.075,1]],
  /* glasshouse */
  gA:.915,gAc:.24,gD:-1.68,gDc:-.66,ge:2.35,gr:2.5,gW:[[-1.7,.560],[-1.25,.655],[-.7,.728],[0,.748],[.5,.742],[.92,.720]],
  tA:.235,tAc:-.13,tD:-.86,tDc:-.42,tW:[[-.86,.470],[-.5,.535],[0,.556],[.24,.540]],tY:[[-.86,1.168],[-.45,1.188],[0,1.190],[.24,1.172]],
  rY:[[-.86,1.196],[-.6,1.234],[-.3,1.254],[-.05,1.248],[.24,1.200]],
  hood:.018};
 const C4={
  sp1:{n:"Street Racing",pow:330,mass:1420,top_:88,off:.42,col:"#ff5a08",wh:"#d9dde2",led:"#00FF44",fr:.090,
   lamp:[[.445,.560],[.585,.512],[.775,.520],[.872,.585],[.830,.652],[.660,.672],[.515,.632]],lens:[[.600,.590,.046],[.725,.592,.050]],
   mouth:[[-.415,.205],[.415,.205],[.355,.385],[-.355,.385]],duct:[[.515,.205],[.735,.235],[.752,.368],[.555,.382]],ic:1,
   tail:[[.385,.690],[.800,.672],[.862,.745],[.800,.822],[.400,.826]],tl:0,wing:0,whl:0,skirt:1,cage:1,vent:1,over:0},
  sp2:{n:"Black Phantom",pow:390,mass:1390,top_:92,off:.40,col:"#0b0c0e",wh:"#0d0e10",led:"#00FF44",ff:.075,fr:.115,carbon:1,ef:2.95,
   front:[[.120,0],[.0,.004],[.0,.05],[.070,.12],[.060,.30],[.0,.47],[.0,.60],[.030,.71],[.095,.83],[.185,.93],[.300,1]],
   lamp:[[.400,.572],[.600,.532],[.868,.590],[.880,.652],[.700,.628],[.450,.606]],lens:[[.585,.572,.026],[.670,.582,.026],[.755,.596,.026]],
   mouth:[[-.300,.180],[.300,.180],[.450,.415],[-.450,.415]],duct:[[.560,.190],[.800,.220],[.808,.420],[.640,.315]],ic:0,
   tail:[[-.875,.722],[.875,.722],[.868,.775],[-.868,.775]],tl:1,wing:1,whl:1,skirt:2,cage:0,vent:2,over:1,scoop:1},
  sp3:{n:"Cyber Ghost",pow:430,mass:1510,top_:97,off:.40,col:"#eef1f4",wh:"#c9d2d8",led:"#00FF44",pearl:1,ff:.055,fr:.080,ef:2.45,er:2.75,
   front:[[.120,0],[.010,.004],[.0,.06],[.028,.14],[.022,.30],[.0,.46],[.004,.60],[.030,.73],[.095,.85],[.190,.94],[.310,1]],
   rear:[[.150,0],[.040,.006],[.010,.09],[.0,.22],[.0,.40],[.014,.52],[.050,.62],[.060,.76],[.030,.92],[.0,.99],[.060,1]],
   lamp:[[.440,.590],[.780,.566],[.880,.622],[.860,.656],[.780,.630],[.450,.622]],lens:[[.565,.601,.0135],[.620,.601,.0135],[.675,.601,.0135],[.730,.603,.0135]],
   mouth:[[-.540,.182],[.540,.182],[.480,.262],[-.480,.262]],duct:[[.690,.200],[.775,.212],[.800,.430],[.748,.430]],ic:0,
   tail:[[-.875,.748],[.875,.748],[.875,.778],[-.875,.778]],tl:2,wing:2,whl:2,skirt:3,cage:0,vent:0,over:0,scoop:1},
  sp4:{n:"Midnight Drift",pow:350,mass:1330,top_:84,off:.44,col:"#6a12b4",wh:"#e6e8ec",led:"#00FF44",ff:.060,fr:.090,
   front:[[.110,0],[.0,.004],[.0,.07],[.062,.14],[.066,.32],[.012,.47],[.0,.60],[.018,.72],[.080,.84],[.175,.93],[.300,1]],
   lamp:[[.455,.548],[.620,.505],[.820,.528],[.872,.596],[.790,.648],[.560,.650]],lens:[[.690,.580,.056]],
   mouth:[[-.470,.188],[.470,.188],[.415,.420],[-.415,.420]],duct:oct(.648,.292,.072,10),ic:1,
   tail:[[.400,.688],[.840,.676],[.868,.752],[.815,.826],[.400,.830]],tl:3,wing:3,whl:3,skirt:1,cage:1,vent:1,over:1,camber:.055}};
 for(const k in C4){const c=C4[k]=Object.assign({k},base,C4[k]);for(const n of["W","yb","yt","yc","gW","tW","tY","rY"])c["f"+n]=sp(c[n]);c.eL=cvx(c.lamp);c.eM=cvx(c.mouth);c.eD=cvx(c.duct);c.eT=cvx(c.tail);
  c.dif=cvx([[-.575,.180],[.575,.180],[.520,.372],[-.520,.372]]);if(c.scoop)c.eS=cvx([[-.760,.385],[-.560,.505],[-.600,.700],[-.700,.735],[-.800,.600]]);
  sc[k]={x4:1,n:c.n,L:2.24,W:.905,sill:.200,wz:[c.zf,c.zr],r:c.r,w:.275,top:[[-2.24,.86],[-1.2,.868],[-.5,.838],[.3,.815],[.8,.812],[1.4,.80],[2.24,.62]],roof:[[-1.68,.96],[-.86,1.196],[-.3,1.254],[.24,1.2],[.915,.9]],win:[[-1.05,-.52],[-.46,.60]],lamp:.42,tail:.22,trunk:1,mass:c.mass,pow:c.pow,top_:c.top_,off:c.off,hp:255,tank:70,cons:1.0,seats:2,
   lp:{x:c.lens[c.lens.length-1][0],y:.59,z:2.0,rx:.66,ry:c.tl===1?.748:c.tl===2?.763:.755,rz:-2.16}};
  const V=wr[k]=Qx(k);V.st=[[-.365,.238,-.235],[.365,.238,-.235]];V.seat=V.st[0];V.seats=2;V.snd="sport";V.h=1.254;V.hw=c.over?.965:.945;V.x4=1;V.cam=6.0;
  const hf=c.over?.840:.815,hr=c.over?.850:.825;V.pos=[[-hf,c.r,c.zf],[hf,c.r,c.zf],[-hr,c.r,c.zr],[hr,c.r,c.zr]]}
 UP.C4=C4;

 /* ---------- body sheet: columns run around the car, rows run from the sill over the shoulder to the centre line ---------- */
 const flare=(c,z,h)=>{const b=(q)=>{const t=1-q*q;return t>0?t*t*(1+.6*q*q):0},g=ss5(-.12,.22,h)*(1-ss5(.60,1.0,h));return(c.ff*b((z-c.zf)/.62)+c.fr*b((z-c.zr)/.72))*g-.020*b((z-.02)/.72)*Math.exp(-Math.pow((h-.36)/.20,2))};
 const shell=(c,q)=>{const NF=Math.round(44*q),NS=Math.round(46*q),NR=Math.round(38*q),NV=Math.round(28*q),NU=Math.round(10*q),col=[];
  const aF=arc(c.ef,(c.zn-c.cf)/.9,NF),aR=arc(c.er,(c.cr-c.zt)/.9,NR);for(const p of aF)col.push([p[0],p[1],1,c.cf+(c.zn-c.cf)*p[1]]);for(let i=1;i<NS;i++)col.push([1,0,0,mx(c.cf,c.cr,i/NS)]);for(let i=NR;i>=0;i--)col.push([aR[i][0],aR[i][1],-1,c.cr+(c.zt-c.cr)*aR[i][1]]);
  const nr=NV+NU,N=col.length,P=new Float32Array(N*(nr+1)*3),pt=(C,t)=>{const S=bs(c.side,t),F=C[2]?bs(C[2]>0?c.front:c.rear,t):null,w=C[2]>0?ss5(.22,1,C[1]):C[2]<0?ss5(.30,1,C[1]):0,h=F?mx(S[1],F[1],w):S[1],yb=c.fyb(C[3]),y=yb+(c.fyt(C[3])-yb)*h,Z=C[2]>0?c.cf+(c.zn-F[0]-c.cf)*C[1]:C[2]<0?c.cr+(c.zt+F[0]-c.cr)*C[1]:C[3];return[(c.fW(Z)+flare(c,Z,h)-S[0])*C[0],y,Z]};
  col.forEach((C,i)=>{const o=i*(nr+1)*3;for(let j=0;j<=NV;j++)P.set(pt(C,j/NV),o+j*3);const E=pt(C,1),e=pt(C,.965),k=Math.hypot(E[0]-e[0],E[2]-e[2])||1e-6,sl=cl((E[1]-e[1])/k,-.2,.65),zc=C[2]>0?c.cf+(c.zn-.300-.44-c.cf)*Math.pow(C[1],1.15):C[2]<0?c.cr+(c.zt+.075+.46-c.cr)*Math.pow(C[1],1.15):C[3],cy=c.fyc(zc),D=Math.hypot(E[0],E[2]-zc),dz=(zc-E[2]),m0=sl*D,m1=(c.fyc(zc+.01)-c.fyc(zc-.01))/.02*dz;
   for(let j=1;j<=NU;j++){const u=j/NU,u2=u*u,u3=u2*u,x=E[0]*(1-u),Z=mx(E[2],zc,u);let y=(2*u3-3*u2+1)*E[1]+(u3-2*u2+u)*m0+(3*u2-2*u3)*cy+(u3-u2)*m1;
    if(Z>.7)y+=c.hood*(1-ss5(.20,.36,Math.abs(x)))*ss5(.72,1.05,Z)*(1-ss5(1.45,1.85,Z));P.set([x,y,Z],o+(NV+j)*3)}});
  const nm=norms(P,N,nr+1);for(let i=0;i<N;i++){const e=(i*(nr+1)+nr)*3;const l=Math.hypot(nm[e+1],nm[e+2])||1;nm[e]=0;nm[e+1]/=l;nm[e+2]/=l;for(const I of i===0||i===N-1?[i]:[])for(let j=0;j<=nr;j++){const k=(I*(nr+1)+j)*3,q=Math.hypot(nm[k+1],nm[k+2])||1;nm[k]=0;nm[k+1]/=q;nm[k+2]/=q}}
  return{P,n:nm,N,M:nr+1,NV,NF,NS,NR,col}};
 const norms=(P,N,Mm)=>{const o=new Float32Array(P.length),g=(i,j,k)=>P[(i*Mm+j)*3+k];for(let i=0;i<N;i++)for(let j=0;j<Mm;j++){const a=Math.min(N-1,i+1),b=Math.max(0,i-1),e=Math.min(Mm-1,j+1),d=Math.max(0,j-1);let ux=g(a,j,0)-g(b,j,0),uy=g(a,j,1)-g(b,j,1),uz=g(a,j,2)-g(b,j,2);const vx=g(i,e,0)-g(i,d,0),vy=g(i,e,1)-g(i,d,1),vz=g(i,e,2)-g(i,d,2);if(b===i||a===i){if(Math.abs(g(i,j,0))<1e-4){ux=b===i?1:-1;uy=uz=0}}let x=uy*vz-uz*vy,y=uz*vx-ux*vz,q=ux*vy-uy*vx,l=Math.hypot(x,y,q)||1;const k=(i*Mm+j)*3;o[k]=x/l;o[k+1]=y/l;o[k+2]=q/l}return o};
 /* where is the skin at a given place: look along x (side), z (front, rear) or y (top) */
 const probe=(S,ax,a,b,part)=>{const A5=ax===0?2:0,B5=ax===1?2:1,{P,n,N,M:Mm,NV}=S;let best=null,i0=0,i1=N-1;if(part==="front")i1=S.NF+2;else if(part==="rear")i0=N-S.NR-2;else if(ax===0){const C=S.col;let k=0;while(k<N-1&&C[k][3]>a)k++;i0=Math.max(0,k-7);i1=Math.min(N-1,k+7)}
  const j1=ax===1?Mm-1:NV,j0=ax===1?NV-8:0;
  for(let i=i0;i<i1;i++)for(let j=Math.max(0,j0);j<j1;j++){const k=[i*Mm+j,(i+1)*Mm+j,(i+1)*Mm+j+1,i*Mm+j+1];let lo=1e9,hi=-1e9,lb=1e9,hb=-1e9;for(const e of k){const u=P[e*3+A5],v=P[e*3+B5];lo=Math.min(lo,u);hi=Math.max(hi,u);lb=Math.min(lb,v);hb=Math.max(hb,v)}if(a<lo-1e-4||a>hi+1e-4||b<lb-1e-4||b>hb+1e-4)continue;
   for(const T of[[k[0],k[1],k[2]],[k[0],k[2],k[3]]]){const x=T.map(e=>P[e*3+A5]),y=T.map(e=>P[e*3+B5]),d=(y[1]-y[2])*(x[0]-x[2])+(x[2]-x[1])*(y[0]-y[2]);if(Math.abs(d)<1e-10)continue;const p=((y[1]-y[2])*(a-x[2])+(x[2]-x[1])*(b-y[2]))/d,q=((y[2]-y[0])*(a-x[2])+(x[0]-x[2])*(b-y[2]))/d,r=1-p-q;if(p<-.02||q<-.02||r<-.02)continue;
    const v=p*P[T[0]*3+ax]+q*P[T[1]*3+ax]+r*P[T[2]*3+ax],s=part==="rear"?-1:1;if(!best||v*s>best.v*s)best={v,n:[0,1,2].map(m=>p*n[T[0]*3+m]+q*n[T[1]*3+m]+r*n[T[2]*3+m])}}}
  return best};

 /* ---------- mesh with an extra attribute: part, and three free numbers for the shader ---------- */
 class Bld{constructor(){this.g=new ft;this.r=[]}
  sheet(S,sd,o={}){const g=this.g,b=g.p.length/3,{P,n,N,M:Mm}=S,X=[],uv=g.uv(15,.5,.5),off=o.off||0,c=o.c||W1,a=o.a??PNT,map=new Int32Array(N*Mm).fill(-1);let cnt=0;
   const put=k=>{if(map[k]>=0)return map[k];const x=P[k*3],y=P[k*3+1],q=P[k*3+2],i=n[k*3],j=n[k*3+1],m=n[k*3+2];g.vert((x+i*off)*sd,y+j*off,q+m*off,i*sd*(o.flip?-1:1),j*(o.flip?-1:1),m*(o.flip?-1:1),uv[0],uv[1],typeof c==="function"?c(x,y,q,k):c,a);const e=S.x?[S.x[k*3],S.x[k*3+1],S.x[k*3+2]]:[0,0,0];X.push(o.part??1,...e);return map[k]=b+cnt++};
   const st=o.st||1;for(let i=0;i<N-1;i+=st)for(let j=0;j<Mm-1;j+=st){const e=Math.min(N-1,i+st),f=Math.min(Mm-1,j+st),k=[i*Mm+j,e*Mm+j,e*Mm+f,i*Mm+f];if(o.keep&&!o.keep(k[0],i,j))continue;
    for(const T of[[k[0],k[1],k[2]],[k[0],k[2],k[3]]]){const p=T.map(t=>[P[t*3],P[t*3+1],P[t*3+2]]),u=p[1].map((v,m)=>v-p[0][m]),w=p[2].map((v,m)=>v-p[0][m]),cx=u[1]*w[2]-u[2]*w[1],cy=u[2]*w[0]-u[0]*w[2],cz=u[0]*w[1]-u[1]*w[0];if(cx*cx+cy*cy+cz*cz<1e-14)continue;const t=T[0]*3,s=(cx*n[t]+cy*n[t+1]+cz*n[t+2])*sd*(o.flip?-1:1);s>0?g.i.push(put(T[0]),put(T[1]),put(T[2])):g.i.push(put(T[0]),put(T[2]),put(T[1]))}}
   this.r.push([b,X]);return this}
  mark(b,part,f){const e=this.g.p.length/3,X=[];for(let i=b;i<e;i++)X.push(part,...(f?f(this.g.p[i*3],this.g.p[i*3+1],this.g.p[i*3+2]):[0,0,0]));this.r.push([b,X])}
  build(){const o=this.g.build(),n=o.attributes.position.count,X=new Float32Array(n*4);for(const[b,a]of this.r)X.set(a,b*4);o.setAttribute("aX",new B.BufferAttribute(X,4));o.computeBoundingSphere();return o}}
 /* free-form grid: f(i,j) -> point */
 const grid=(N,Mm,f)=>{const P=new Float32Array(N*Mm*3);for(let i=0;i<N;i++)for(let j=0;j<Mm;j++)P.set(f(i,j),(i*Mm+j)*3);return{P,N,M:Mm,n:norms2(P,N,Mm)}};
 const norms2=(P,N,Mm)=>{const o=new Float32Array(P.length),g=(i,j)=>{const k=(cl(i,0,N-1)*Mm+cl(j,0,Mm-1))*3;return[P[k],P[k+1],P[k+2]]};for(let i=0;i<N;i++)for(let j=0;j<Mm;j++){const a=g(i+1,j),b=g(i-1,j),c=g(i,j+1),d=g(i,j-1),u=a.map((v,k)=>v-b[k]),v=c.map((q,k)=>q-d[k]),x=u[1]*v[2]-u[2]*v[1],y=u[2]*v[0]-u[0]*v[2],q=u[0]*v[1]-u[1]*v[0],l=Math.hypot(x,y,q)||1,k=(i*Mm+j)*3;o[k]=x/l;o[k+1]=y/l;o[k+2]=q/l}return o};
 const tube=(g,L,r,c,a=0,n=8)=>{for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],d=q.map((v,k)=>v-p[k]),l=Math.hypot(...d);if(l<1e-5)continue;g.push(...p,Math.acos(cl(d[1]/l,-1,1)),Math.atan2(d[0],d[2]),0).rings(r>.0125?[[-r*.25,r*.8,r*.8,c],[0,r,r,c],[l,r,r,c],[l+r*.25,r*.8,r*.8,c]]:[[-r*.2,r,r,c],[l+r*.2,r,r,c]],n,{a,cap:r>.0125&&(i===1||i===L.length-1)}).pop()}};

 /* ---------- glasshouse ---------- */
 const cabin=(c,S,q)=>{const NF=Math.round(30*q),NS=Math.round(22*q),NR=Math.round(28*q),NG=Math.max(4,Math.round(10*q)),NL=q>.6?4:2,NU=Math.max(3,Math.round(6*q)),aF=arc(c.ge,(c.gA-c.gAc)/.74,NF),aR=arc(c.gr,(c.gDc-c.gD)/.66,NR),col=[];
  for(const p of aF)col.push([p[0],p[1],1,0]);for(let i=1;i<NS;i++)col.push([1,0,0,i/NS]);for(let i=NR;i>=0;i--)col.push([aR[i][0],aR[i][1],-1,0]);
  const N=col.length,Mm=2+NG+NL+NU,P=new Float32Array(N*Mm*3),X=new Float32Array(N*Mm*3),zB=[],mid=[];
  col.forEach((C,i)=>{const[xn,zn,t,f]=C,bz=t>0?c.gAc+(c.gA-c.gAc)*zn:t<0?c.gDc+(c.gD-c.gDc)*zn:mx(c.gAc,c.gDc,f),tz=t>0?c.tAc+(c.tA-c.tAc)*zn:t<0?c.tDc+(c.tD-c.tDc)*zn:mx(c.tAc,c.tDc,f),bx=c.fgW(bz)*xn,tx=c.ftW(tz)*xn,h=probe(S,1,Math.min(bx,.79),bz),by=(h?h.v:c.fyt(bz))-.012,B0=[bx,by,bz],T0=[tx,c.ftY(tz),tz],D=T0.map((v,k)=>v-B0[k]);
   let hx=t?Math.pow(xn,1.4)/.74:1,hz=t?Math.pow(zn,1.4)/(t>0?.68:1.0)*t:0,l=Math.hypot(hx,hz)||1;hx/=l;hz/=l;const dd=D[0]*D[0]+D[1]*D[1]+D[2]*D[2],hd=(hx*D[0]+hz*D[2])/dd;let nx=hx-D[0]*hd,ny=-D[1]*hd,nz=hz-D[2]*hd;l=Math.hypot(nx,ny,nz)||1;nx/=l;ny/=l;nz/=l;
   const bu=t>0?mx(.030,.020,zn):t<0?mx(.030,.040,zn):.030,G=u=>{const k=bu*4*u*(1-u);return[B0[0]+D[0]*u+nx*k,B0[1]+D[1]*u+ny*k,B0[2]+D[2]*u+nz*k]};
   const zc=t>0?c.tAc+(c.tA-.21-c.tAc)*zn:t<0?c.tDc+(c.tD+.24-c.tDc)*zn:tz,cy=c.frY(zc),dz=zc-tz,m1=(c.frY(zc+.01)-c.frY(zc-.01))/.02*dz,Rf=u=>{const u2=u*u,u3=u2*u;return[tx*(1-u),(2*u3-3*u2+1)*T0[1]+(u3-2*u2+u)*(cy-T0[1])*1.9+(3*u2-2*u3)*cy+(u3-u2)*m1,mx(tz,zc,u)]};
   const rows=[[B0[0],B0[1]-.07,B0[2]]];for(let j=0;j<=NG;j++)rows.push(G(j/NG*.915));const a=G(.915),e=Rf(.17),kn=[T0[0]+nx*.004,T0[1]+ny*.004,T0[2]+nz*.004];for(let j=1;j<=NL;j++){const u=j/NL,v=1-u;rows.push([0,1,2].map(k=>v*v*a[k]+2*u*v*kn[k]+u*u*e[k]))}for(let j=1;j<NU+1&&rows.length<Mm;j++)rows.push(Rf(mx(.17,1,j/(NU))));
   while(rows.length<Mm)rows.push(Rf(1));let s=0;const L=[0,0];for(let j=2;j<=NG+1;j++){s+=Math.hypot(...rows[j].map((v,k)=>v-rows[j-1][k]));L[j]=s}
   rows.forEach((r,j)=>{P.set(r,(i*Mm+j)*3);const y=j<1?-.07:j<=NG+1?L[j]:s+.02*(j-NG-1);X[(i*Mm+j)*3+1]=y;X[(i*Mm+j)*3+2]=j<=NG+1?s-y:-.02*(j-NG-1)});zB.push(bz);mid.push(G(.45))});
  let s=0;const gx=[0];for(let i=1;i<N;i++){s+=Math.hypot(...mid[i].map((v,k)=>v-mid[i-1][k]));gx.push(s)}for(let i=0;i<N;i++)for(let j=0;j<Mm;j++)X[(i*Mm+j)*3]=gx[i];
  const n=norms(P,N,Mm);for(let i=0;i<N;i++){const e=(i*Mm+Mm-1)*3,l=Math.hypot(n[e+1],n[e+2])||1;n[e]=0;n[e+1]/=l;n[e+2]/=l;for(let j=0;j<Mm;j++){const k=(i*Mm+j)*3;if(n[k+1]<-.3&&j>NG){n[k]*=-1;n[k+1]*=-1;n[k+2]*=-1}if(i===0||i===N-1){const l=Math.hypot(n[k+1],n[k+2])||1;n[k]=0;n[k+1]/=l;n[k+2]/=l}}}
  const at=f=>{const i=col.findIndex(f);return gx[i]},zat=z=>{let i=NF;while(i<N-1&&zB[i]>z)i++;return mx(gx[i-1],gx[i],(zB[i-1]-z)/(zB[i-1]-zB[i]||1))};
  return{P,n,x:X,N,M:Mm,NG,k:{SA:at(C=>C[0]>=.885),SB:zat(-.485),SC:zat(-1.03),SD:gx[col.findIndex((C,i)=>i>NF+NS&&C[0]<=.80)],SE:s}}};
 const winD=(K,x,a,b)=>Math.min(sxm(sxm(x-(K.SA-.032),.045-a,.06),.012-b,.05),sxm(sxm(sxm(K.SA+.032-x,x-K.SC,.05),.050-a,.05),.014-b,.07),sxm(sxm(K.SD-x,.060-a,.07),.016-b,.06));

 /* ---------- wheels: outer face looks along +x ---------- */
 const wheel=(c,rear)=>{const g=new ft,r=c.r,h=(rear?.292:.262)/2,rr=.262,W=WHP,wc=W1,T=[.020,.020,.021],T2=[.030,.030,.032];g.push(0,0,0,0,0,-Math.PI/2);const y1=h-.006,Y=[];
  for(const[a,b,k]of[[-h+.014,rr+.002],[-h-.004,rr+.016],[-h-.010,rr+.036],[-h-.004,r-.026],[-h+.010,r-.009],[-h+.030,r-.002],[-.050,r],[-.044,r-.008],[-.034,r-.008],[-.028,r+.0005],[.028,r+.0005],[.034,r-.008],[.044,r-.008],[.050,r],[h-.030,r-.002],[h-.010,r-.009],[h+.004,r-.026],[h+.0085,rr+.050,1],[h+.0105,rr+.046,1],[h+.0105,rr+.030,1],[h+.0085,rr+.026,1],[h+.004,rr+.016],[h-.012,rr+.002]])Y.push([a,b,b,k?T2:T]);
  g.rings(Y,HQ?44:34,{cap:!1});
  /* barrel, lips */const dish=c.whl===3?(rear?.105:.080):c.whl===0?.034:c.whl===1?.052:.022,lc=c.whl===3?AL:wc,la=c.whl===3?CHR:W;
  g.rings([[-h+.016,rr+.004,rr+.004,DK],[-h+.010,rr-.008,rr-.008,DK],[-h+.040,rr-.020,rr-.020,DK],[y1-dish-.020,rr-.022,rr-.022,DK]],40,{cap:!1});
  g.rings([[y1-dish-.022,rr-.024,rr-.024,lc],[y1-.030,rr-.018,rr-.018,lc],[y1-.012,rr-.013,rr-.013,lc],[y1-.004,rr-.006,rr-.006,lc],[y1,rr+.002,rr+.002,lc],[y1-.006,rr+.008,rr+.008,lc]],44,{cap:!1,a:la});
  /* brake disc with bell and drilled holes */const yd=-.012;g.rings([[yd-.014,.186,.186,[.42,.42,.43]],[yd+.014,.186,.186,[.42,.42,.43]]],40,{a:CHR});g.rings([[yd+.014,.100,.100,DK],[yd+.030,.088,.088,DK],[yd+.032,.040,.040,DK]],24);
  for(let k=0;k<(HQ?24:14);k++)for(const q of HQ?[.118,.142,.166]:[.125,.158]){const a=k/(HQ?24:14)*6.2832+q*3.2;g.push(Math.sin(a)*q,yd+.0145,Math.cos(a)*q).rings([[0,.0042,.0042,BLK],[.0004,.0042,.0042,BLK]],6).pop()}
  const spoke=(an,r0,r1,ya,yb,w0,w1,th,lean=0,cv=.4,a=W,cc=wc)=>{const n=HQ?6:4,A5=[],bev=.0055;for(let k=0;k<=n;k++){const t=k/n,q=mx(r0,r1,t),y=mx(ya,yb,Math.pow(t,1+cv)),w=mx(w0,w1,t)/2,b=an+lean*t,s=Math.sin(b),o=Math.cos(b),p=(u,v)=>[s*q+o*u,v,o*q-s*u];A5.push([p(-w,y-th),p(-w,y-bev),p(-w+bev,y),p(w-bev,y),p(w,y-bev),p(w,y-th)])}
   for(let k=0;k<n;k++)for(let j=0;j<5;j++)g.quad(A5[k][j],A5[k][j+1],A5[k+1][j+1],A5[k+1][j],15,cc,a)};
  const hub=(y,q,a=W,cc=wc)=>{g.rings([[y-.05,q*1.12,q*1.12,cc],[y-.006,q*1.08,q*1.08,cc],[y,q,q,cc],[y+.0005,q*.62,q*.62,cc]],26,{a,cap:!1});g.rings([[y-.012,q*.60,q*.60,BLK],[y+.006,q*.52,q*.52,GR],[y+.012,q*.36,q*.36,GR]],18);for(let k=0;k<5;k++){const b=k*1.25664+.3;g.push(Math.sin(b)*q*.80,y-.004,Math.cos(b)*q*.80).rings([[0,.0075,.0075,GR],[.012,.0070,.0070,GR]],6,{a:CHR}).pop()}};
  const yf=y1-dish;
  if(c.whl===0){hub(yf-.022,.058);for(let k=0;k<6;k++){const b=k*Math.PI/3;for(const s of[-1,1])spoke(b+s*.085,.050,rr-.017,yf-.020,yf+.012,.026,.019,.030,s*.115,.7)}g.rings([[yf+.000,rr-.034,rr-.034,wc],[yf+.013,rr-.018,rr-.018,wc]],44,{a:W,cap:!1})}
  else if(c.whl===1){hub(yf-.034,.060);for(let k=0;k<5;k++){const b=k*1.25664;for(const s of[-1,1])spoke(b+s*.17,.055,rr-.016,yf-.032,yf+.020,.030,.034,.040,-s*.045,1.1);spoke(b,.09,.175,yf-.050,yf-.040,.052,.050,.012,0,0,CAR,W1)}g.rings([[y1+.0015,rr-.0135,rr-.0135,W1],[y1+.0025,rr-.0065,rr-.0065,W1]],48,{a:NEO,cap:!1})}
  else if(c.whl===2){hub(yf+.002,.066);for(let k=0;k<15;k++)spoke(k/15*6.2832,.060,rr-.018,yf+.000,yf+.016,.020,.074,.016,.42,.2);g.rings([[yf-.030,.12,.12,BLK],[yf-.030,rr-.02,rr-.02,BLK]],36,{cap:!1});g.rings([[y1+.001,rr-.034,rr-.034,wc],[y1+.003,rr-.012,rr-.012,wc]],48,{a:W,cap:!1});g.rings([[y1+.0035,rr-.0275,rr-.0275,W1],[y1+.0045,rr-.0225,rr-.0225,W1]],48,{a:LED,cap:!1})}
  else{const rf=rr-.052;hub(yf-.012,.062);for(let k=0;k<5;k++){const b=k*1.25664;spoke(b,.055,rf,yf-.010,yf+.008,.052,.070,.036,0,.6);for(const s of[-1,1])spoke(b+s*.30,rf*.55,rf,yf-.014,yf+.002,.012,.012,.02,s*.05,.3,CHR,AL)}g.rings([[yf-.028,rf-.012,rf-.012,wc],[yf+.006,rf-.008,rf-.008,wc],[yf+.010,rf+.004,rf+.004,wc],[yf-.004,rf+.030,rf+.030,wc]],44,{a:W,cap:!1});for(let k=0;k<30;k++){const b=k/30*6.2832;g.push(Math.sin(b)*(rf+.011),yf+.006,Math.cos(b)*(rf+.011)).rings([[0,.0052,.0052,AL],[.0075,.0046,.0046,AL]],6,{a:CHR}).pop()}}
  /* valve, tread cuts */g.push(rr*.86,y1-dish-.03,0).cyl(0,0,0,.003,.003,.024,6,{c:BLK}).pop();g.pop();
  const NT=HQ?56:36;for(let k=0;k<NT;k++){const a=k/NT*6.2832;for(const s of[-1,1])g.push(0,0,0,a,0,0).push(s*(h-.030),r-.0065,0,0,s*.45,0).box(0,0,0,.052,.0072,.0055,{c:[.006,.006,.006],f:"YXx"}).pop().pop()}
  return g.build()};
 const caliper=(c,rear)=>{const g=new ft,col=c.k==="sp3"?A("#00d060"):c.k==="sp2"?A("#0fb84a"):c.k==="sp4"?A("#c8a21a"):A("#1fae3c"),n=12,a0=.55,a1=1.95,Rr=.198,ri=.112;for(let k=0;k<n;k++){const A5=mx(a0,a1,k/n),B5=mx(a0,a1,(k+1)/n),p=(a,q,x)=>[x,Math.cos(a)*q,-Math.sin(a)*q],e=Math.min(k,n-1-k)<1?.012:0,x0=-.050,x1=.036-e,q=Rr-e;g.quad(p(A5,ri,x1),p(B5,ri,x1),p(B5,q,x1),p(A5,q,x1),15,col);g.quad(p(A5,q,x1),p(B5,q,x1),p(B5,q,x0),p(A5,q,x0),15,col);g.quad(p(B5,ri,x1),p(A5,ri,x1),p(A5,ri,x0),p(B5,ri,x0),15,col)}
  for(const a of[a0,a1]){const p=(q,x)=>[x,Math.cos(a)*q,-Math.sin(a)*q];g.quad(p(ri,-.05),p(ri,.03),p(Rr,.03),p(Rr,-.05),15,col)}
  for(const a of[.9,1.25,1.6])g.push(.036,Math.cos(a)*.157,-Math.sin(a)*.157,0,0,-Math.PI/2).rings([[0,.017,.017,col.map(v=>v*.7)],[.004,.015,.015,col.map(v=>v*.7)]],12).pop();
  g.push(-.075,0,0,0,0,-Math.PI/2).cyl(0,-.12,0,.045,.045,.13,12,{c:GR}).pop();tube(g,[[-.10,-.02,.0],[-.34,-.05,.10]],.016,GR);tube(g,[[-.10,-.02,.0],[-.34,-.05,-.12]],.016,GR);tube(g,[[-.13,.02,-.03],[-.20,.34,-.03]],.022,[.05,.30,.12]);for(let k=0;k<7;k++)g.push(-.150-k*.0085,.10+k*.034,-.03,0,0,.215).rings([[0,.043,.043,[.10,.55,.20]],[.010,.043,.043,[.10,.55,.20]]],14,{cap:!1}).pop();return g.build()};

 /* ---------- everything bolted to the shell ---------- */
 const plate5=(g,pts,x,th,c,a)=>{const n=pts.length,P=(p,s)=>[x+s*th/2,p[1],p[0]];let cx=0,cy=0;for(const p of pts){cx+=p[0]/n;cy+=p[1]/n}for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n];for(const s of[-1,1])g.quad(P(p,s),P(q,s),P([cx,cy],s),P([cx,cy],s),15,c,a);g.quad(P(p,-1),P(q,-1),P(q,1),P(p,1),15,c,a)}};
 const trims=(c,S,K,b,gl)=>{const g=b.g,fr=(x,y)=>probe(S,2,Math.max(Math.abs(x),.0006),y,"front"),rr=(x,y)=>probe(S,2,Math.max(Math.abs(x),.0006),y,"rear"),sd=(q,y)=>probe(S,0,q,y),tp=(x,q)=>probe(S,1,Math.max(Math.abs(x),.0006),q),on=(G,o={})=>{for(const s of[1,-1])b.sheet(G,s,Object.assign({part:0},o))},ct=(k,e,f)=>f(...[0,1,2].map(i=>(S.P[k*3+i]+S.P[(k+S.M+1)*3+i])/2));
  /* wheel arches */
  for(const[zw,rear]of[[c.zf,0],[c.zr,1]]){const L=[];let lx=.9;for(let a=-24;a<=204;a+=HQ?4:6){const t=a*Math.PI/180,q=zw+Math.cos(t)*c.ra,y=c.r+Math.sin(t)*c.ra;if(y<c.fyb(q)+.004)continue;const h=sd(q,y);h&&(lx=h.v);L.push([lx,t])}const n=L.length,at=(i,dx,dr)=>{const[x,t]=L[i];return[dx>.5?dx:x+dx,c.r+Math.sin(t)*(c.ra+dr),zw+Math.cos(t)*(c.ra+dr)]};
   const E=[[.0012,.001],[-.004,-.006],[-.016,-.010],[-.046,-.010]];on(grid(n,4,(i,j)=>at(i,...E[j])),{a:c.carbon?CAR:PNT});on(grid(n,3,(i,j)=>at(i,[-.046,-.046,.56][j],[-.010,.006,.008][j])),{a:0,c:DK});for(const s of[1,-1])for(let i=0;i<n-1;i++){const p=at(i,.56,.01),q=at(i+1,.56,.01);p[0]*=s;q[0]*=s;g.quad(p,q,[q[0],.15,q[2]],[p[0],.15,p[2]],15,BLK)}
   if(c.over){const pr=[[-.004,-.034],[-.008,.018],[-.002,.036],[.018,.043],[.052,.037],[.088,.023],[.116,.011],[.130,-.008]],m=n,base5=(i,dr)=>{const[x,t]=L[i],q=zw+Math.cos(t)*(c.ra+dr),y=c.r+Math.sin(t)*(c.ra+dr),h=sd(q,Math.max(y,c.fyb(q)+.012));return h?h.v:x},G=grid(m,pr.length,(i,j)=>{const t=L[i][1],k=mx(1,rear?.92:.74,Math.pow(Math.max(0,Math.sin(t)),4)),dr=pr[j][0]*(pr[j][0]>0?k:1),e=ss5(0,.10,i/(m-1))*ss5(1,.90,i/(m-1)),x=base5(i,Math.max(0,dr))+pr[j][1]*mx(.45,1,e);return[x,c.r+Math.sin(t)*(c.ra+dr),zw+Math.cos(t)*(c.ra+dr)]});on(G,{a:c.k==="sp2"?CAR:PNT});
    for(let i=3;i<m-3;i+=c.k==="sp2"?5:7){const t=L[i][1],k=mx(1,rear?.92:.74,Math.pow(Math.max(0,Math.sin(t)),4)),dr=.098*k,x=base5(i,dr)+.017;for(const s of[1,-1])g.push(x*s,c.r+Math.sin(t)*(c.ra+dr),zw+Math.cos(t)*(c.ra+dr),0,0,-s*Math.PI/2).rings([[0,.0085,.0085,AL],[.006,.0078,.0078,AL]],6,{a:CHR}).pop()}}}
  /* sills */
  {const w=[0,.034,.056,.024][c.skirt],n=22,z0=c.zf-c.ra-.012,z1=c.zr+c.ra+.012,X=i=>{const q=mx(z0,z1,i/n),h=sd(q,.215);return[h?h.v:.86,q]},T5=[[-.030,.232],[.004,.222],[.009,.196],[w,.170],[w+.004,.157],[w-.006,.146],[-.10,.142]],a=c.k==="sp4"?PNT:CAR;on(grid(n+1,7,(i,j)=>{const[x,q]=X(i),e=ss5(0,.06,i/n)*ss5(1,.94,i/n);return[x+T5[j][0]*mx(.4,1,e),T5[j][1],q]}),{a});
   for(const s of[1,-1]){tube(g,Array.from({length:n-1},(_,i)=>{const[x,q]=X(i+1);return[(x+w-.030)*s,.137,q]}),.0085,W1,LED,6);if(c.skirt!==1)tube(g,Array.from({length:n-3},(_,i)=>{const[x,q]=X(i+2);return[(x+w*.62+.004)*s,.189,q]}),.0036,W1,LED,5);
    if(c.skirt<3){const[x,q]=X(n-2);plate5(g,[[q+.16,.170],[q+.02,.170],[q-.02,.300],[q+.05,.305]],(x+w-.002)*s,.007,W1,CAR)}}}
  /* splitter */
  {const d=c.k==="sp3"?.030:c.k==="sp4"?.050:.066,I=[];for(let i=0;i<S.N&&S.col[i][3]>c.zf+c.ra+.03;i++)I.push(i);const p=(i)=>{const k=(I[i]*S.M+3)*3,nx=S.n[k],nz=S.n[k+2],l=Math.hypot(nx,nz)||1;return[S.P[k],S.P[k+2],nx/l,nz/l,c.fyb(S.col[I[i]][3])]},T5=[[-.050,.016],[d,.006],[d+.006,0],[d,-.010],[-.16,-.010]],G=grid(I.length,5,(i,j)=>{const[x,q,nx,nz,y]=p(i),k=mx(1,.35,ss5(.6,1,i/(I.length-1))),o=T5[j][0]>0?T5[j][0]*k:T5[j][0];return[Math.max(0,x+nx*o),y+T5[j][1]+.018*ss5(.7,1,i/(I.length-1)),q+nz*o]});on(G,{a:CAR});
   for(const s of[1,-1]){tube(g,I.filter((_,i)=>i%2===0).map((_,i)=>{const[x,q,nx,nz,y]=p(Math.min(i*2,I.length-1));return[(x-nx*.02)*s,y-.014,q-nz*.02]}),.0085,W1,LED,6);
    if(c.k==="sp1"||c.k==="sp2"){const h=fr(.24,.215);h&&tube(g,[[.24*s,.215,h.v-.01],[.25*s,.137,h.v+.052]],.0045,AL,CHR,6);const[x,q,nx,nz,y]=p(I.length-6|0);plate5(g,[[q+.07,y],[q-.13,y],[q-.13,y+.075],[q-.02,y+.060]],(x+nx*.050)*s,.006,W1,CAR)}}
   if(c.k!=="sp3")for(let m=0;m<(c.k==="sp4"?1:2);m++){const G2=grid(9,4,(i,j)=>{const t=i/8,q=mx(2.035,1.775,t),y=.292+m*.105+.085*t*t+.02*t,h=sd(q,y),x=h?h.v:.85,nn=h?h.n:[1,0,0],o=[-.008,.050,.050,-.008][j]*mx(.55,1,Math.sin(t*Math.PI*.75+.4));return[x+nn[0]*o,y+[.003,.012,.006,-.004][j],q+nn[2]*o]});on(G2,{a:CAR})}}
  /* openings in the nose: rims, grilles, cooler */
  const rim=(pts,pr,dp,col,a=0)=>{const n=pts.length;for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],m=Math.max(2,Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/.045)),L=[];for(let k=0;k<=m;k++){const x=mx(p[0],q[0],k/m),y=mx(p[1],q[1],k/m),h=pr(x,y);h&&L.push([[x,y],h])}for(const s of pts.some(e=>e[0]<0)?[1]:[1,-1])for(let k=1;k<L.length;k++){const f=(e,o)=>{const[P5,h]=e,sx=P5[0]<0?-1:1;return[(P5[0]-h.n[0]*o*sx)*s,P5[1]-h.n[1]*o,h.v-h.n[2]*o]};g.quad(f(L[k-1],.003),f(L[k],.003),f(L[k],dp),f(L[k-1],dp),15,col,a)}}};
  const zone=(E,m)=>(k,i)=>i<S.NF+3&&ct(k,0,(x,y,q)=>q>1.35&&sdc(E,x,y)<m),zoneR=(E,m)=>(k,i)=>i>S.N-S.NR-3&&ct(k,0,(x,y,q)=>q<-1.35&&sdc(E,x,y)<m);
  rim(c.mouth,fr,.075,BLK);rim(c.duct,fr,.070,BLK);on(S,{off:-.150,keep:zone(c.eM,.09),a:0,c:BLK});on(S,{off:-.120,keep:zone(c.eD,.06),a:0,c:BLK});on(S,{off:c.ic?-.075:-.034,keep:zone(c.eM,.05),part:c.ic?4:3,a:c.ic?CHR:0,c:c.ic?[.50,.52,.55]:GR});on(S,{off:-.034,keep:zone(c.eD,.03),part:3,a:0,c:GR});
  /* head lamps */
  rim(c.lamp,fr,.060,DK);on(S,{off:-.072,keep:zone(c.eL,.030),a:0,c:[.020,.021,.024]});for(const s of[1,-1])gl.sheet(S,s,{off:-.0035,keep:zone(c.eL,.016),part:0,a:3});
  for(const s of[1,-1])for(const[x,y,r]of c.lens){const h=fr(x,y);if(!h)continue;const q=h.v-.046-r*.55;g.push(x*s,y,q,Math.PI/2,0,0);if(c.tl===1||c.tl===2){g.box(0,-.03,0,r*2.1,.024,r*(c.tl===2?1.5:2.2),{c:GR,a:CHR});g.box(0,-.006,0,r*1.75,.008,r*(c.tl===2?1.0:1.7),{c:[.55,.60,.68],a:HLP})}else{g.rings([[-.05,r*.98,r*.98,DK],[.010,r*1.12,r*1.12,GR],[.016,r*1.06,r*1.06,AL],[.010,r*.95,r*.95,AL],[-.028,r*.62,r*.62,GR]],HQ?28:18,{a:CHR,cap:!1});g.ball(0,-.012,0,r*.74,r*.42,r*.74,[.50,.56,.64],HLP,HQ?18:14,HQ?10:6)}g.pop();if(c.k==="sp4"){const n=20;tube(g,Array.from({length:n+1},(_,i)=>{const t=i/n*6.2832,X=x+Math.cos(t)*r*1.20,Y=y+Math.sin(t)*r*1.14,e=fr(X,Y);return[X*s,Y,(e?e.v:h.v)-.034]}),.0042,W1,DRL,5)}}
  {const D={sp1:[[[.485,.564],[.592,.529],[.770,.536],[.850,.586]]],sp2:[[[.440,.588],[.600,.549],[.850,.603],[.864,.634]],[[.930,.0]]],sp3:[[[.462,.613],[.780,.619],[.845,.640]]],sp4:[[[.482,.553],[.560,.531]],[[.800,.560],[.842,.598],[.782,.632]]]}[c.k];for(const s of[1,-1])for(const L of D){if(L.length<2)continue;const o=[];for(let i=1;i<L.length;i++)for(let k=i>1?1:0;k<=5;k++){const x=mx(L[i-1][0],L[i][0],k/5),y=mx(L[i-1][1],L[i][1],k/5),h=fr(x,y);h&&o.push([(x-h.n[0]*.014)*s,y-h.n[1]*.014,h.v-h.n[2]*.014])}tube(g,o,.0052,W1,DRL,6)}
   if(c.k==="sp3")tube(g,Array.from({length:33},(_,i)=>{const x=(i/16-1)*.455,h=fr(x,.606);return[x+(x<0?-1:1)*h.n[0]*.001,.606,h.v+.001]}),.0048,W1,DRL,6);
   if(c.k==="sp2")for(const s of[1,-1])tube(g,Array.from({length:9},(_,i)=>{const y=mx(.235,.395,i/8),x=mx(.838,.850,i/8),h=fr(x,y);return h?[(x+h.n[0]*.003)*s,y,h.v+h.n[2]*.003]:null}).filter(Boolean),.0045,W1,LED,5)}
  /* side scoops */
  if(c.eS){const z5=(k,i,m)=>i>S.NF&&i<S.N-6&&ct(k,0,(x,y,q)=>x>.6&&sdc(c.eS,q,y)<m);on(S,{off:-.075,keep:(k,i)=>z5(k,i,.03),a:0,c:BLK});on(S,{off:-.030,keep:(k,i)=>z5(k,i,.02),part:3,a:0,c:GR});const P5=c.eS.map(e=>[e[0],e[1]]);for(let i=0;i<P5.length;i++){const p=P5[i],q=P5[(i+1)%P5.length];for(let k=0;k<5;k++){const A5=[mx(p[0],q[0],k/5),mx(p[1],q[1],k/5)],B5=[mx(p[0],q[0],(k+1)/5),mx(p[1],q[1],(k+1)/5)],u=sd(...A5),v=sd(...B5);if(u&&v)for(const s of[1,-1])g.quad([(u.v-.002)*s,A5[1],A5[0]],[(v.v-.002)*s,B5[1],B5[0]],[(v.v-.065)*s,B5[1],B5[0]],[(u.v-.065)*s,A5[1],A5[0]],15,BLK)}}
   const e=P5[1]&&sd(-.565,.54);if(e)for(const s of[1,-1]){const L=[];for(let k=0;k<=8;k++){const y=mx(.42,.71,k/8),q=mx(-.690,-.640,k/8)-.045*Math.sin(k/8*Math.PI),h=sd(q,y);h&&L.push([(h.v-.018)*s,y,q])}c.k==="sp3"&&tube(g,L,.004,W1,LED,5)}}
  /* tail: diffuser, pipes, plate */
  rim(c.dif.map(e=>[e[0],e[1]]),rr,.05,BLK);{const n=9;on(grid(n,2,(i,j)=>[j?mx(.62,.500,ss5(.4,1,i/(n-1))):0,mx(.145,.340,Math.pow(i/(n-1),1.3)),mx(-1.50,-2.105,i/(n-1))]),{a:CAR});g.box(0,.14,.24,1.56,.012,3.45,{c:BLK});g.quad([-.62,.145,-2.055],[.62,.145,-2.055],[.62,.46,-2.02],[-.62,.46,-2.02],15,BLK);
   for(const x of c.k==="sp2"?[-.45,-.30,-.17,.17,.30,.45]:[-.30,-.15,0,.15,.30])plate5(g,[[-1.66,.150],[-2.150,.172],[-2.165,.250],[-2.120,.345],[-1.80,.215]],x,.008,W1,CAR);
   for(const s of[1,-1])tube(g,[[-.50*s,.176,-2.05],[-.20*s,.170,-2.06],[0,.169,-2.06]],.0085,W1,LED,6)}
  c.ex={sp1:[[.435,.285,.054,.054],[-.435,.285,.054,.054]],sp2:[[.080,.292,.047,.047],[-.080,.292,.047,.047]],sp3:[[.445,.300,.074,.030],[-.445,.300,.074,.030]],sp4:[[-.330,.292,.050,.050],[-.455,.300,.050,.050]]}[c.k].map(e=>[...e,-2.182]);
  for(const[x,y,a,d,q]of c.ex){const t1=[.36,.34,.33],t2=[.30,.26,.42],t3=[.18,.26,.52];g.push(x,y,q,-Math.PI/2+(c.k==="sp4"?-.05:0),0,0).rings([[-.26,a*.82,d*.82,t1],[-.10,a*.94,d*.94,t1],[-.05,a*.97,d*.97,[.42,.36,.24]],[-.025,a*.99,d*.99,t2],[0,a,d,t3],[.006,a*.99,d*.99,t3],[.006,a*.93,d*.90,t3],[-.02,a*.90,d*.86,BLK],[-.18,a*.86,d*.80,BLK]],HQ?28:18,{a:CHR,cap:!1}).rings([[-.16,a*.86,d*.80,BLK],[-.159,a*.2,d*.2,BLK]],16).pop()}
  {const h=rr(.0,.475);if(h){const b0=g.p.length/3,z5=h.v-.012,q=[[.215,.418],[-.215,.418],[-.215,.532],[.215,.532]];g.quad([q[0][0],q[0][1],z5+.004],[q[1][0],q[1][1],z5+.004],[q[2][0],q[2][1],z5-.006],[q[3][0],q[3][1],z5-.006],15,W1,0);b.mark(b0,5,(x,y)=>[(.215-x)/.43,(y-.418)/.114,0]);tube(g,[[.12,.545,z5-.004],[-.12,.545,z5-.004]],.005,DK)}}
  /* mirrors, handles, wipers */
  for(const s of[1,-1]){const a=c.k==="sp1"||c.k==="sp4"?PNT:CAR;tube(g,[[.755*s,.872,.625],[.840*s,.922,.612],[.925*s,.945,.600]],.0135,W1,CAR,8);g.push(.965*s,.968,.590,0,s*.16,0);g.push(0,0,0,Math.PI/2,0,0).rings([[-.030,.082,.050,W1,0,0],[-.020,.094,.060,W1],[.012,.092,.058,W1],[.040,.070,.044,W1],[.056,.036,.022,W1],[.060,.004,.003,W1]],22,{a,cap:!1}).rings([[-.029,.083,.050,[.55,.60,.66]],[-.027,.001,.001,[.55,.60,.66]]],20,{a:CHR,cap:!1}).pop();c.k==="sp3"&&tube(g,[[-.07*s,.020,.046],[.075*s,.026,.030]],.003,W1,DRL,5);g.pop();
   const h=sd(-.335,.715);h&&g.push((h.v+.001)*s,.715,-.335,0,0,0).box(0,-.012,0,.018,.022,.150,{a:PNT}).pop()}
  {const N5=K.N,M5=K.M,p=(gx,j)=>{let i=0;while(i<N5-1&&K.x[i*M5*3]<gx)i++;const k=(i*M5+j)*3;return[K.P[k]+K.n[k]*.012,K.P[k+1]+K.n[k+1]*.012,K.P[k+2]+K.n[k+2]*.012]};const A5=[.05,.16,.27,.38,.49].map((x,i)=>p(x,2+(i>1?1:0)+(i>3?1:0))),B5=[.60,.48,.36,.24,.12].map((x,i)=>{const q=p(x,2+(i>1?1:0)+(i>3?1:0));return[-q[0],q[1],q[2]]});tube(g,A5,.0052,BLK,0,5);tube(g,B5,.0052,BLK,0,5)}
  /* bonnet: louvres, pins */
  if(c.vent===1)for(const s of[1,-1])for(let i=0;i<5;i++){const q=1.30+i*.052,x=.285-i*.004,h=tp(x,q);h&&g.push(x*s,h.v+.004,q,-.34,0,s*.05).box(0,-.004,0,.200-i*.012,.0075,.040,{c:W1,a:c.k==="sp4"?PNT:CAR}).pop()}
  if(c.vent===2)for(let i=0;i<4;i++){const q=1.42+i*.075;for(const s of[1,-1]){const h=tp(.17,q),e=tp(.33,q+.03);h&&e&&g.quad([.03*s,tp(.03,q).v+.012,q-.03],[.34*s,e.v+.010,q],[.34*s,e.v+.002,q+.045],[.03*s,tp(.03,q+.045).v+.002,q+.015],15,W1,CAR)}}
  if(c.k==="sp1"||c.k==="sp2")for(const s of[1,-1]){const h=tp(.44,1.72);h&&g.push(.44*s,h.v,1.72).rings([[0,.017,.017,GR],[.005,.015,.015,AL],[.012,.006,.006,AL]],14,{a:CHR}).pop()}
  if(c.k==="sp1"||c.k==="sp4"){const h=fr(.30,.165);if(h){const s=-1;g.push(.47*s,.176,(fr(.47,.176)||h).v+.01,0,0,Math.PI/2).rings([[-.006,.040,.040,A(c.k==="sp1"?"#1fae3c":"#e02020")],[.006,.040,.040,A(c.k==="sp1"?"#1fae3c":"#e02020")]],18,{cap:!1}).rings([[.006,.026,.026,A(c.k==="sp1"?"#1fae3c":"#e02020")],[-.006,.026,.026,A(c.k==="sp1"?"#1fae3c":"#e02020")]],18,{cap:!1}).pop()}}
  /* wings */
  const foil=(y,z0,sp5,ch,an,cur,a,col=W1,th=.026)=>{const N5=HQ?22:14,M5=HQ?15:11,ca=Math.cos(an),sa=Math.sin(an);on(grid(N5+1,M5,(i,j)=>{const x=i/N5*sp5/2,u=x/(sp5/2),t=j/(M5-1)*2-1,s=Math.abs(t),p=s*s*(3-2*s),T5=th*(1.48*Math.sqrt(p)-.63*p-1.758*p*p+1.4215*p*p*p-.5075*p*p*p*p)*2,cam=-.045*4*p*(1-p),v=(cam*ch+(t<0?-T5:T5)*ch/.26)*1,w=-p*ch;const[dy,dz]=cur(u);return[x,y+dy+v*ca-w*sa,z0+dz+w*ca+v*sa]}),{a,c:col})};
  if(c.wing===0){foil(1.302,-1.925,1.60,.285,.16,u=>[.0,0],CAR);foil(1.352,-2.165,1.56,.085,.42,u=>[0,0],CAR,W1,.012);for(const s of[1,-1]){plate5(g,[[-1.885,1.215],[-1.875,1.300],[-1.905,1.352],[-1.985,1.378],[-2.235,1.392],[-2.262,1.375],[-2.268,1.290],[-2.215,1.215],[-2.10,1.190]],.806*s,.007,W1,PNT);plate5(g,[[-1.900,1.226],[-1.892,1.297],[-1.918,1.338],[-1.990,1.362],[-2.225,1.376],[-2.250,1.362],[-2.254,1.292],[-2.207,1.228],[-2.10,1.206]],.8085*s,.009,W1,CAR);const h=tp(.43,-1.93),y=(h?h.v:.96)-.012;for(const o of[0,1]){const e=(i,n)=>{const t=i/n;return[mx(-1.895,-2.052,Math.pow(t,1.6)),mx(y,1.292,t)]},n=7;for(let i=0;i<n;i++){const a=e(i,n),d=e(i+1,n),w0=mx(.085,.034,Math.pow(i/n,.7)),w1=mx(.085,.034,Math.pow((i+1)/n,.7)),X=(.43+(o?.006:-.006))*s;g.quad([X,a[1],a[0]+w0],[X,a[1],a[0]-w0],[X,d[1],d[0]-w1],[X,d[1],d[0]+w1],15,AL,CHR);if(o)for(const q of[1,-1])g.quad([.424*s,a[1],a[0]+w0*q],[.436*s,a[1],a[0]+w0*q],[.436*s,d[1],d[0]+w1*q],[.424*s,d[1],d[0]+w1*q],15,AL,CHR)}}tube(g,[[.815*s,1.240,-1.93],[.815*s,1.222,-2.18]],.0032,W1,LED,5)}}
  if(c.wing===1){foil(1.128,-1.86,1.66,.290,.10,u=>[.030*(1-u*u)-.018*Math.pow(u,6),-.055*u*u],CAR);for(const s of[1,-1]){plate5(g,[[-1.905,1.030],[-1.915,1.110],[-1.965,1.158],[-2.235,1.186],[-2.262,1.170],[-2.272,1.085],[-2.205,1.015],[-2.06,1.000]],.835*s,.008,W1,CAR);const h=tp(.34,-1.92),y=(h?h.v:.96)-.012;plate5(g,[[-1.82,y],[-2.03,y],[-2.10,1.135],[-1.96,1.135]],.34*s,.014,W1,CAR);tube(g,[[.8405*s,1.040,-1.93],[.8405*s,1.024,-2.17]],.0032,W1,LED,5)}}
  if(c.wing===2){foil(1.055,-1.90,1.56,.235,.04,u=>[.012*(1-u*u),-.06*u*u],PNT,W1,.022);for(const s of[1,-1]){const h=tp(.62,-1.98),y=(h?h.v:.94)-.012;plate5(g,[[-1.90,y],[-2.06,y],[-2.10,1.052],[-1.99,1.052]],.62*s,.016,W1,CAR);plate5(g,[[-1.95,1.000],[-1.97,1.068],[-2.21,1.066],[-2.20,1.010]],.782*s,.012,W1,PNT)}tube(g,Array.from({length:25},(_,i)=>{const u=i/12-1;return[u*.765,1.0515+.012*(1-u*u),-2.140-.06*u*u]}),.0040,W1,LED,6)}
  if(c.wing===3){foil(1.262,-1.92,1.52,.235,.12,u=>[-.120*Math.pow(u,2.6),-.035*u*u],PNT);foil(1.080,-1.94,1.30,.150,.18,u=>[.0,-.02*u*u],CAR);for(const s of[1,-1]){plate5(g,[[-1.915,1.085],[-1.925,1.140],[-1.965,1.170],[-2.165,1.176],[-2.195,1.150],[-2.200,1.060],[-2.150,.985],[-2.02,.985]],.764*s,.008,W1,PNT);const h=tp(.36,-1.93),y=(h?h.v:.96)-.012;plate5(g,[[-1.84,y],[-2.02,y],[-2.09,1.085],[-2.08,1.255],[-1.99,1.255],[-1.97,1.085]],.36*s,.012,W1,PNT)}}
 };

 /* ---------- cabin: dash, screens, wheel, bucket seats, cage ---------- */
 const inner=(c,S,b)=>{const wx=q=>{const t=cl((q-c.gAc)/(c.gA-c.gAc),0,.995);return c.fgW(q)*Math.pow(1-Math.pow(t,c.ge),1/c.ge)};const g=b.g,on=(G,o={})=>b.sheet(G,1,Object.assign({part:0,a:0,c:DK},o)),ac=c.k==="sp1"?A("#1fae3c"):c.k==="sp3"?A("#0fbf5a"):c.k==="sp4"?A("#6a21c8"):A("#0a7a34"),FB=[.040,.041,.045],sd=(q,y)=>probe(S,0,q,y),dx=-.365;
  g.box(0,.150,-.10,1.44,.016,2.05,{c:[.026,.026,.028]});for(const s of[1,-1]){g.box(.700*s,.150,.02,.100,.215,1.55,{c:FB});g.box(.655*s,.355,.02,.012,.010,1.20,{c:W1,a:c.k==="sp1"||c.k==="sp4"?LED:CHR})}
  on(grid(9,11,(i,j)=>{const t=i/8,u=j/10*2-1,h=mx(.30,.24,t)+.10*ss5(.62,1,t);return[u*.125,.160+h*(1-Math.pow(Math.abs(u),5)),mx(-.95,.46,t)]}),{c:FB});
  /* dash */
  const PR=[[.905,.874],[.76,.880],[.60,.878],[.50,.866],[.452,.846],[.432,.812],[.440,.765],[.468,.715],[.480,.660],[.500,.590],[.560,.500]],Nx=36;on(grid(Nx+1,PR.length,(i,j)=>{const u=i/Nx*2-1,q=PR[j][0]-.040*u*u*(j>1&&j<9?1:0),x=u*Math.min(mx(.722,.700,j/10),j<9?wx(q)-.030:9),e=Math.exp(-Math.pow((x-dx)/.185,4)),w=[0,0,.5,1,1,.45,.1,0,0,0,0][j];return[x,PR[j][1]+.034*e*w,q-.050*e*w]}),{c:FB});
  on(grid(Nx+1,3,(i,j)=>{const u=i/Nx*2-1,x=u*.700;return[x,.772-.018*j,.428-.040*u*u+(j===1?-.010:0)]}),{a:CAR,c:W1});tube(g,Array.from({length:25},(_,i)=>{const u=i/12-1;return[u*.695,.728,.450-.040*u*u]}),.0032,W1,LED,5);
  let b0=g.p.length/3;const scr=(x,y,q,w,h,til,part)=>{b0=g.p.length/3;g.push(x,y,q,til,0,0);g.quad([w/2,-h/2,0],[-w/2,-h/2,0],[-w/2,h/2,0],[w/2,h/2,0],15,W1,0);const a5=Math.cos(til),m=g.p.length/3;g.pop();let k=0;b.mark(b0,part,()=>[[0,0,0],[1,0,0],[1,1,0],[0,1,0]][k++])};
  g.push(dx,.852,.395,-.22,0,0).box(0,-.062,.012,.330,.128,.022,{c:BLK}).pop();scr(dx,.852,.3945,.300,.105,-.22,6);g.push(0,.830,.412,-.14,0,0).box(0,-.066,.012,.250,.138,.020,{c:BLK}).pop();scr(0,.830,.4105,.228,.120,-.14,7);
  for(const x of[-.64,-.115,.115,.40,.64])g.push(x,.800,.420-.04*x*x*2,Math.PI/2,0,0).rings([[-.016,.036,.030,AL],[-.020,.032,.026,GR],[.0,.028,.022,BLK]],18,{a:CHR}).pop();
  g.box(0,.612,.462,.235,.092,.030,{c:BLK});for(let i=0;i<4;i++)g.push(-.081+i*.054,.690,.448,Math.PI/2,0,0).rings([[-.020,.013,.013,AL],[.004,.016,.016,AL]],14,{a:CHR}).pop();
  /* lever, hand brake, pedals */
  g.push(0,.425,.055,-.10,0,0).cyl(0,0,0,.010,.008,.175,10,{c:AL}).ball(0,.185,0,.025,.030,.025,c.k==="sp4"?A("#7a2fe0"):BLK,0,14,9).pop();g.push(0,.41,.055).rings([[0,.062,.075,BLK],[.030,.034,.040,GR],[.050,.018,.020,BLK]],16).pop();
  if(c.cage){g.push(-.150,.38,-.02,-.32,0,0).cyl(0,0,0,.012,.011,.33,10,{c:AL}).cyl(0,.24,0,.018,.017,.115,12,{c:ac}).pop()}else g.push(-.105,.42,-.30,-1.15,0,0).cyl(0,0,0,.014,.013,.20,10,{c:BLK}).pop();
  for(const x of[-.10,.0,.10])g.push(dx+x,.235,.545,-.45,0,0).box(0,0,0,.055,.095,.010,{c:AL,a:CHR}).pop();
  /* bucket seats */
  const pr=[[.300,.012,.235],[.270,.045,.250],[.150,.030,.255],[.020,.012,.250],[-.080,.020,.240],[-.140,.070,.232],[-.172,.160,.238],[-.200,.290,.252],[-.226,.420,.262],[-.246,.530,.250],[-.262,.610,.200],[-.272,.680,.142],[-.276,.760,.128],[-.272,.805,.105]];
  for(const s5 of V4(c)){const[x,y,q]=s5,nu=16,G=(off,o)=>grid(nu+1,pr.length,(i,j)=>{const u=i/nu*2-1,[z5,y5,w]=pr[j],a=pr[Math.max(0,j-1)],e=pr[Math.min(pr.length-1,j+1)],dz=e[0]-a[0],dy=e[1]-a[1],l=Math.hypot(dz,dy)||1,nz=dy/l,ny=-dz/l,bl=[.0,.055,.085,.080,.070,.075,.090,.105,.110,.100,.050,.022,.020,.012][j]*Math.pow(Math.abs(u),2.6),k=bl-off;return[x+u*w*(1-.05*Math.abs(u)),y+y5+.015+ny*k,q+z5+nz*k]}),h=G(0);
   b.sheet(h,1,{part:0,a:0,c:(X5,Y5,Z5,k)=>{const j=k%pr.length,i=Math.floor(k/pr.length),u=Math.abs(i/nu*2-1);return u<.36&&j>1&&j<10?(j%2?FB:[.055,.056,.060]):u>.82?ac.map(v=>v*.55):[.028,.028,.031]}});b.sheet(G(.022),1,{part:0,a:CAR,c:W1,flip:1});
   for(const s of[1,-1]){for(let j=3;j<11;j++){const o=(i,u)=>{const k=(Math.round((u*.5+.5)*nu)*pr.length+i)*3;return[h.P[k]+h.n[k]*.006*(h.n[k+1]>-.2?1:-1),h.P[k+1]+.004,h.P[k+2]+.010]};if(Math.abs(x-dx)>.1){const A5=o(j,s*.38),B5=o(j+1,s*.38);g.quad([A5[0]-.024,A5[1],A5[2]],[A5[0]+.024,A5[1],A5[2]],[B5[0]+.024,B5[1],B5[2]],[B5[0]-.024,B5[1],B5[2]],15,ac)}}g.box(x+s*.17,.160,q+.05,.030,.085,.36,{c:GR})}}
  /* cage or shelf */
  if(c.cage){const cc=c.k==="sp1"?A("#1fae3c"):[.70,.71,.73],r5=.0185;const H=[[-.655,.18],[-.655,.80],[-.60,.985],[-.50,1.120],[-.36,1.165],[0,1.178],[.36,1.165],[.50,1.120],[.60,.985],[.655,.80],[.655,.18]].map(p=>[p[0],p[1],-.62]);tube(g,H,r5,cc,0,10);for(const s of[1,-1]){tube(g,[[.50*s,1.115,-.62],[.50*s,.70,-1.38]],r5,cc,0,10);tube(g,[[.655*s,.62,-.62],[.668*s,.50,-.10],[.660*s,.42,.56]],r5*.9,cc,0,10);tube(g,[[.60*s,.985,-.62],[.530*s,1.112,-.34],[.500*s,1.122,-.04],[.578*s,.880,.575]],r5*.72,cc,0,8)}tube(g,[[-.64,.24,-.62],[.52,1.10,-.62]],r5*.9,cc,0,10);tube(g,[[-.655,.66,-.62],[.655,.66,-.62]],r5*.9,cc,0,10)}
  on(grid(15,8,(i,j)=>{const u=i/7-1,t=j/7;return[u*mx(.71,.50,t),mx(.52,.905,Math.pow(t,.8)),mx(-.70,-1.50,t)]}),{c:[.030,.030,.033]});
  if(!c.cage)for(const s of[1,-1]){g.push(.34*s,.735,-1.06,-.42,0,0).rings([[0,.115,.095,GR],[.014,.105,.086,GR],[.016,.094,.076,ac],[.006,.030,.026,GR]],24,{cap:!1}).pop()}tube(g,Array.from({length:13},(_,i)=>[(i/6-1)*.60,.590,-.80]),.0035,W1,LED,5);
  /* door cards */
  for(const s of[1,-1]){const n=12,F=(i,j)=>{const q=mx(-.475,.700,i/n);if(j===7)return[(wx(q)-.004)*s,.882,q];const y=mx(.235,.846,j/6),h=sd(q,y);return[Math.min((h?h.v:.86)-[.050,.075,.060,.090,.055,.060,.085][j],j===6?wx(q)-.014:9)*s,y,q]};b.sheet(grid(n+1,8,F),1,{part:0,a:0,c:(x,y)=>y>.50&&y<.62?ac.map(v=>v*.35):FB});tube(g,[[.752*s,.655,-.18],[.745*s,.660,.02],[.752*s,.655,.20]],.012,AL,CHR,8);tube(g,[[.757*s,.735,-.42],[.757*s,.735,.60]],.0030,W1,LED,5)}
  g.push(0,1.118,.150,.12,0,0).box(0,-.028,0,.215,.056,.020,{c:BLK}).box(0,-.024,-.0115,.200,.048,.002,{c:[.42,.46,.50],a:CHR}).box(0,.028,.010,.014,.050,.014,{c:BLK}).pop();
  /* steering wheel: cut out by the shared code so that hands follow it */
  const[X5,Y5,Q5]=V4(c)[0],i0=g.i.length;g.push(X5,Y5+.42,Q5+.49,-1.12,0,0);const n=44,rg=.176,D=a=>{const x=Math.sin(a)*rg,z5=Math.cos(a)*rg;return[x,0,Math.max(z5,-.142)]};
  for(let k=0;k<n;k++){const a=D(k/n*6.2832),e=D((k+1)/n*6.2832),d=e.map((v,i)=>v-a[i]),l=Math.hypot(...d),top=Math.abs(k-n/2)<0||k===0||k===n-1,gr=Math.abs(Math.sin(k/n*6.2832))>.72;g.push(...a,Math.PI/2,Math.atan2(d[0],d[2]),0).rings([[-.003,gr?.0165:.0145,gr?.0165:.0145,top?A("#e8e8ea"):gr?[.05,.05,.055]:[.03,.03,.033]],[l+.003,gr?.0165:.0145,gr?.0165:.0145,top?A("#e8e8ea"):gr?[.05,.05,.055]:[.03,.03,.033]]],9,{cap:!1}).pop()}
  g.rings([[-.034,.046,.046,GR],[-.006,.050,.050,BLK],[.006,.040,.040,BLK],[.012,.026,.026,ac],[.0125,.001,.001,ac]],22,{cap:!1});for(const[a,w]of[[1.5708,.036],[-1.5708,.036],[3.1416,.030]]){g.push(0,0,0,0,a,0).box(0,-.010,.100,w,.010,.130,{c:AL,a:CHR}).pop()}for(const s of[1,-1])for(const q of[-.012,.014])g.push(s*.070,.002,q).rings([[0,.0065,.0065,s>0?A("#e03030"):A("#20c060")],[.004,.0055,.0055,s>0?A("#e03030"):A("#20c060")]],10).pop();
  g.pop();UP.swCut(g,c.k,i0,X5,Y5+.42,Q5+.49)};
 const V4=c=>wr[c.k].st;

 /* ---------- graphics: own drawings (falcon and horn ornament, hex, circuit, moon and wave), plate, banner ---------- */
 const LV={};const livery=k=>{if(LV[k])return LV[k];const W=1536,H=768,cn=document.createElement("canvas");cn.width=W;cn.height=H;const g=cn.getContext("2d"),A5="#ff0000",B5="#00ff00",C5="#0000ff";g.fillStyle="#000";g.fillRect(0,0,W,H);
  const blade=(x0,y0,x1,y1,b,w,col)=>{const dx=x1-x0,dy=y1-y0,l=Math.hypot(dx,dy),nx=-dy/l,ny=dx/l,mx5=(x0+x1)/2+nx*b,my=(y0+y1)/2+ny*b;g.fillStyle=col;g.beginPath();g.moveTo(x0,y0);g.quadraticCurveTo(mx5+nx*w,my+ny*w,x1,y1);g.quadraticCurveTo(mx5-nx*w,my-ny*w,x0,y0);g.fill()};
  const curl=(x,y,r,d,rot,w,col)=>{g.strokeStyle=col;g.lineCap="round";const n=70;for(let i=0;i<n;i++){const t=i/n,t2=(i+1)/n,f=q=>{const a=rot+d*q*8.2,e=r*Math.pow(1-q,.82);return[x+Math.cos(a)*e,y+Math.sin(a)*e]},p=f(t),q=f(t2);g.lineWidth=w*(.35+1.1*Math.sin(Math.PI*Math.min(1,t*1.15+.12)));g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()}};
  const poly=(p,col)=>{g.fillStyle=col;g.beginPath();p.forEach((e,i)=>i?g.lineTo(...e):g.moveTo(...e));g.closePath();g.fill()};
  g.save();g.beginPath();g.rect(0,0,W,320);g.clip();
  if(k==="sp1"){
   for(const[x,y,x1,y1,b,w,q]of[[840,205,1530,60,40,15,B5],[830,232,1530,150,30,17,B5],[800,258,1500,250,-14,14,B5],[850,190,1480,96,34,12,A5],[840,218,1520,186,20,15,A5],[812,246,1430,222,8,11,A5],[790,268,1320,278,-10,8,A5],[900,166,1380,44,30,8,A5],[380,262,800,276,-18,9,A5],[300,284,760,292,-10,5,B5],[430,238,700,262,-14,6,B5]])blade(x,y,x1,y1,b,w,q);
   for(const[x,y,r,d,q,w]of[[1120,120,58,1,.4,9],[1236,196,46,-1,2.7,8],[1016,246,30,1,1.2,6],[1390,122,38,1,3.4,7]])curl(x,y,r,d,q,w+6,"#000"),curl(x,y,r,d,q,w,B5);
   /* a swept wing: three rows of feathers from one root behind the front wheel */
   const RX=566,RY=206,fe=(n,a0,a1,l0,l1,bn,w0,w1,ox,oy,col,dk)=>{for(let i=0;i<n;i++){const t=i/(n-1),a=mx(a0,a1,t),l=mx(l0,l1,t),x=RX+ox+i*7,y=RY+oy-i*3,X=x+Math.cos(a)*l,Y=y-Math.sin(a)*l;blade(x,y,X,Y,-bn*(1-t*.35),mx(w0,w1,t)+5,dk);blade(x+3,y,X-7,Y+1,-bn*(1-t*.35),mx(w0,w1,t),typeof col==="function"?col(i):col)}};
   fe(9,.02,.44,860,430,62,20,17,60,-6,i=>i%4===3?C5:A5,"#000");fe(7,.10,.62,560,270,44,16,13,28,-10,i=>i%3===2?B5:A5,"#000");fe(5,.20,.84,310,150,26,13,10,0,-10,A5,"#000");
   g.fillStyle="#000";g.beginPath();g.moveTo(470,214);g.bezierCurveTo(520,150,600,150,690,176);g.bezierCurveTo(620,190,560,214,520,250);g.bezierCurveTo(520,226,500,214,470,214);g.fill();g.fillStyle=A5;g.beginPath();g.moveTo(486,210);g.bezierCurveTo(530,160,600,158,668,177);g.bezierCurveTo(606,190,556,208,526,236);g.bezierCurveTo(522,220,508,211,486,210);g.fill();blade(520,196,628,176,-8,5,C5)
  }else if(k==="sp2"){
   for(let i=0;i<44;i++)for(let j=0;j<12;j++){const x=640+i*21+(j&1)*10.5,y=20+j*24,f=(x-640)/900*.9+.1-(Math.abs(y-160)/300);if(f<.12)continue;g.strokeStyle=`rgb(${Math.round(255*Math.min(1,f))},0,0)`;g.lineWidth=2.6;g.beginPath();for(let q=0;q<=6;q++){const a=q/6*6.2832+.5236;g[q?"lineTo":"moveTo"](x+Math.cos(a)*10,y+Math.sin(a)*10)}g.stroke()}
   g.strokeStyle=B5;g.lineWidth=4;g.beginPath();g.moveTo(470,262);g.lineTo(840,262);g.lineTo(884,226);g.stroke();g.lineWidth=2.5;g.beginPath();g.moveTo(520,272);g.lineTo(846,272);g.lineTo(906,222);g.stroke();curl(640,176,40,1,2.4,6,"#a00000");curl(716,176,40,-1,.74,6,"#a00000")
  }else if(k==="sp3"){
   g.strokeStyle="#c00000";g.lineWidth=3;for(const L of[[[380,150],[560,150],[610,200],[900,200],[960,140],[1180,140]],[[420,168],[552,168],[602,218],[908,218],[974,152],[1240,152],[1290,102],[1460,102]],[[640,120],[820,120],[850,90],[1080,90]]]){g.beginPath();L.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.stroke();for(const p of[L[0],L[L.length-1]]){g.fillStyle="#c00000";g.beginPath();g.arc(...p,6,0,7);g.fill()}}
   g.strokeStyle=B5;g.lineWidth=3.5;g.beginPath();g.moveTo(470,268);g.lineTo(900,268);g.lineTo(930,240);g.stroke();for(let i=0;i<26;i++)for(let j=0;j<7;j++){const s=((i*7919+j*104729)%97)/97;if(s<.30+i*.018)continue;poly([[1100+i*15,176+j*15],[1111+i*15,176+j*15],[1111+i*15,187+j*15],[1100+i*15,187+j*15]],s>.90?B5:"#8a0000")}
   g.font='700 92px "Roboto Condensed","Arial Narrow",Arial';g.textAlign="center";g.fillStyle=C5
  }else{
   for(const[x,y,x1,y1,b,w]of[[760,250,1536,120,70,34],[700,276,1536,210,50,30],[820,226,1500,60,60,22],[640,292,1400,286,-12,18],[420,276,820,292,-14,12]])blade(x,y,x1,y1,b,w,A5);
   for(let i=0;i<26;i++){const x=860+i*24,y=214-i*3.9+Math.sin(i*1.7)*10;blade(x,y,x+46,y-26-(i%5)*5,14,5,A5)}for(const[x,y,r]of[[1010,196,24],[1126,166,30],[1262,128,34],[1390,96,26]])curl(x,y,r,-1,3.4,7,C5);
   g.fillStyle=C5;g.beginPath();g.arc(1130,92,58,0,7);g.fill();g.fillStyle="#000";g.beginPath();g.arc(1156,78,52,0,7);g.fill();for(const[x,y,r]of[[1040,60,5],[1230,46,4],[960,96,4],[1290,72,3.5],[900,60,3]]){g.fillStyle=C5;g.beginPath();for(let q=0;q<8;q++){const a=q/8*6.2832,e=q&1?r*.8:r*2.6;g[q?"lineTo":"moveTo"](x+Math.cos(a)*e,y+Math.sin(a)*e)}g.fill()}
   g.strokeStyle=B5;g.lineWidth=4;g.beginPath();g.moveTo(430,302);g.quadraticCurveTo(700,300,930,262);g.stroke()}
  g.restore();
  /* plate, banner, small print */
  g.fillStyle="#f1f1ec";g.fillRect(0,330,512,128);g.strokeStyle="#16171a";g.lineWidth=7;g.strokeRect(9,339,494,110);g.fillStyle="#16171a";g.textAlign="center";g.textBaseline="middle";g.font='700 82px "Roboto Condensed","Arial Narrow",Arial';g.fillText({sp1:"0001 УБА",sp2:"0002 УБН",sp3:"0003 УБЕ",sp4:"0004 УБӨ"}[k],256,397,440);
  g.fillStyle="#fff";g.font='800 92px "Roboto Condensed","Arial Narrow",Arial';g.fillText({sp1:"У Я Н Г А",sp2:"У Я Н Г А",sp3:"У Я Н Г А",sp4:"Х А Н Г А Й"}[k],1028,388,980);g.font='800 italic 60px "Roboto Condensed","Arial Narrow",Arial';g.fillText({sp1:"STREET RACING",sp2:"BLACK PHANTOM",sp3:"CYBER GHOST",sp4:"MIDNIGHT DRIFT"}[k],384,512,740);
  /* bonnet, 318 px = 1.2 m */
  g.save();g.beginPath();g.rect(1218,450,318,318);g.clip();const ox=1377,oy=450;if(k==="sp1"){for(const s of[-1,1]){poly([[ox+s*22,oy],[ox+s*52,oy],[ox+s*44,oy+318],[ox+s*20,oy+318]],A5);poly([[ox+s*58,oy],[ox+s*64,oy],[ox+s*54,oy+318],[ox+s*49,oy+318]],B5)}}else if(k==="sp3"){g.strokeStyle="#c00000";g.lineWidth=2.6;for(const s of[-1,1]){g.beginPath();g.moveTo(ox+s*36,oy+300);g.lineTo(ox+s*36,oy+190);g.lineTo(ox+s*84,oy+130);g.lineTo(ox+s*84,oy+10);g.stroke();g.strokeStyle=B5;g.beginPath();g.moveTo(ox+s*46,oy+300);g.lineTo(ox+s*46,oy+196);g.lineTo(ox+s*96,oy+134);g.stroke();g.strokeStyle="#c00000"}}else if(k==="sp4"){for(let i=0;i<7;i++)blade(ox-150+i*12,oy+20+i*36,ox+150,oy+60+i*30,26,9,A5)}g.restore();
  const t=new B.CanvasTexture(cn);t.flipY=!1;t.anisotropy=8;t.generateMipmaps=!0;t.minFilter=B.LinearMipmapLinearFilter;return LV[k]=t};

 /* ---------- one shader per design ---------- */
 const GLA=c=>{const K=c.kk,v=(a)=>`vec3(${a.map(F1).join(",")})`,led="uLed.rgb*.7",gc={sp1:[v([.028,.62,.075]),v([.004,.070,.016]),v([.88,.90,.86])],sp2:[v([.060,.062,.066]),led,v([.3,.3,.3])],sp3:[v([.20,.235,.27]),led,v([.05,.05,.055])],sp4:[v([.012,.006,.026]),led,v([.80,.80,.86])]}[c.k];return`
varying vec4 vX;varying vec3 vN5;uniform vec4 uLed,uK4,uG4,uI4;uniform sampler2D uLv;float fM,fG,fF;vec3 fE;
float sx(float a,float b,float k){float h=max(k-abs(a-b),0.);return max(a,b)+h*h*.25/k;}
float cv(float d,float w){return 1.-smoothstep(-w*.6,w*.6,d);}float rb(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void lay(inout vec3 c,vec3 k,float a){c=mix(c,k,a);fE*=1.-a;fM=max(fM,a);fG*=1.-a;}
float hx5(vec2 p,float s){p/=s;vec2 a=mod(p,vec2(1.,1.732))-vec2(.5,.866),b=mod(p-vec2(.5,.866),vec2(1.,1.732))-vec2(.5,.866);vec2 g=dot(a,a)<dot(b,b)?a:b;g=abs(g);return .5-max(dot(g,vec2(.5,.866)),g.x);}
float sg(vec2 p,float n){float m=n<.5?119.:n<1.5?36.:n<2.5?93.:n<3.5?109.:n<4.5?46.:n<5.5?107.:n<6.5?123.:n<7.5?37.:n<8.5?127.:111.,d=9.;for(int i=0;i<7;i++){if(mod(floor(m/pow(2.,float(i))),2.)>.5){vec2 q=i==0?p-vec2(0.,1.):i==1?p-vec2(-.5,.5):i==2?p-vec2(.5,.5):i==3?p:i==4?p-vec2(-.5,-.5):i==5?p-vec2(.5,-.5):p-vec2(0.,-1.);d=min(d,(i==0||i==3||i==6)?max(abs(q.x)-.40,abs(q.y)-.11):max(abs(q.x)-.11,abs(q.y)-.40));}}return d;}
float wv(vec3 p,vec3 n,float w){vec3 a=abs(n);vec2 q=(a.y>a.x&&a.y>a.z?p.xz:a.x>a.z?p.zy:p.xy)/.0068;vec2 i=floor(q),f=fract(q);float t=step(1.5,mod(i.x-i.y,4.)),s=t>.5?sin(f.x*3.1416):sin(f.y*3.1416);return mix(.5,(t>.5?.72:.20)*(.45+.55*s)+.06,1.-smoothstep(.0016,.0060,w));}
void skin(inout vec3 c){fM=0.;fG=0.;fF=.05;fE=vec3(0.);float P=vX.x,T=vTi;vec3 p=vLp,N=normalize(vN5);float X=abs(p.x),w=max(length(vec2(length(dFdx(p)),length(dFdy(p))))*.72,.0005),dt=1.-smoothstep(.005,.016,w);bool own=!(P<.5&&vX.w>.9),ff=gl_FrontFacing;vec3 V=normalize(vViewPosition);float nv=clamp(abs(dot(normalize(vNormal),V)),0.,1.);
 if(T>.9&&T<1.1){${c.carbon?`float k=wv(p,N,w);c=c*(.55+.9*k)+vec3(.030,.031,.034)*k;fF=.065;`:c.pearl?`vec3 ir=.5+.5*cos(6.2832*(nv*1.15+vec3(.0,.33,.62)));c=mix(c,c*(.80+.34*ir),.55*pow(1.-nv,.8)+.06);`:`float s=gH(floor(p.xy*760.)+floor(p.z*760.)*.37);float nk=1.-smoothstep(.0007,.0024,w);c*=1.+.14*(gH(floor(p.zy*520.)+floor(p.x*520.)*.61)-.5)*nk;c+=c*pow(s,18.)*2.6*nk;c*=mix(vec3(1.12),vec3(.62,.60,.70),pow(1.-nv,1.35));`}}
 else if(T>.74&&T<.82){float k=wv(p,N,w);c=vec3(.016)+vec3(.058,.060,.064)*k;fF=.07;}
 else if(T>.58&&T<.66){fF=.22;c*=.62;}
 else if(T>1.18&&T<1.26){fF=.50;c*=.45;}
 else if(T>1.28&&T<1.32){float a=p.x>0.?uI4.x:uI4.y;c=vec3(.42,.44,.46);fM=1.;fE=a>.5?vec3(1.,.36,.02)*6.:vec3(.92,.97,1.)*(uI4.z*3.4+uK4.x*2.2);}
 else if(T>1.34&&T<1.38){c=vec3(.10)+uLed.rgb*.22;fM=1.;fE=uLed.rgb*uLed.a*6.5;}
 else if(T>1.40&&T<1.44){fF=.16;c*=.8;fE=vec3(1.,.965,.88)*uK4.x*7.5+vec3(.9,.96,1.)*uI4.z*.10;}
 else if(T>1.445&&T<1.48){c=uLed.rgb*.75+.02;fE=uLed.rgb*uLed.a*.22;}
 if(P>.5&&P<1.5){vec2 a=vec2(p.z-${F1(c.zf)},p.y-${F1(c.r)}),b=vec2(p.z-${F1(c.zr)},p.y-${F1(c.r)});if(X>.5&&min(dot(a,a),dot(b,b))<${F1(c.ra*c.ra)})discard;float gp=.0021;
  if(p.z>1.33){vec2 q=vec2(X,p.y);float L=${gls(c.eL,"q")},D=${gls(c.eD,"q")},O=${gls(c.eM,"p.xy")},e=min(L,min(D,O));if(e<0.)discard;lay(c,vec3(.010),cv(e-.0060,w));}
  if(p.z<-1.33){vec2 q=vec2(X,p.y);if(N.z<.45){float F=${gls(c.dif,"p.xy")};if(F<0.&&p.z<-1.6)discard;lay(c,vec3(.010),cv(F-.007,w)*step(p.z,-1.6));}}
  ${c.eS?`if(X>.6&&p.z<-.4&&p.z>-.95){float s=${gls(c.eS,"vec2(p.z,p.y)")};if(s<0.)discard;lay(c,vec3(.010),cv(s-.005,w));}`:""}
  if(!ff){c=vec3(.010);fM=1.;return;}
  /* graphics */
  if(abs(N.x)>.16&&p.y<1.03){vec3 m=texture2D(uLv,vec2((2.26-p.z)/4.52,(1.04-p.y)*340./768.)).rgb;c=mix(c,${gc[0]},m.r);c=mix(c,${gc[1]},m.g);c=mix(c,${gc[2]},m.b);
   vec2 q=vec2(p.x>0.?(1.30-p.z):(p.z-.70)+0.,p.y);q.x=p.x>0.?(.66-p.z)/.62:(p.z-.04)/.62;q.y=(.300-p.y)/.066+.5;if(q.x>0.&&q.x<1.&&q.y>0.&&q.y<1.){float t=texture2D(uLv,vec2(q.x*.5,(470.+q.y*84.)/768.)).r;c=mix(c,${c.k==="sp3"?"vec3(.05)":"vec3(.80)"},t*.9);}}
  if(N.y>.45&&p.z>.84&&p.z<2.04&&X<.59){vec3 m=texture2D(uLv,vec2((1377.+p.x*265.)/1536.,(450.+(2.04-p.z)*265.)/768.)).rgb;c=mix(c,${gc[0]},m.r);c=mix(c,${gc[1]},m.g);}
  /* shut lines */
  float g=9.;if(abs(N.x)>.30){g=abs(rb(vec2(p.z-.105,p.y-.640),vec2(.595,.420),.045));if(p.y>.905)g=9.;if(p.z>1.62&&p.z<1.92)g=min(g,abs(p.y-.590));if(p.z<-1.56&&p.z>-2.05)g=min(g,abs(p.y-.600));if(p.x>0.)g=min(g,abs(length(vec2(p.z+1.05,p.y-.800))-.068));}
  if(N.y>.42&&p.z>.80)g=min(g,abs(rb(vec2(p.x,p.z-1.375),vec2(.640,.560),.15)));if(p.z<-1.50&&(N.y>.42||N.z<-.4)&&p.y>.62)g=min(g,abs(rb(vec2(p.x,p.y>.93?p.z+1.80:.62-p.y-.0),vec2(.715,p.y>.93?.42:.30),.05)));
  c*=1.-.82*cv(g-gp,w)*dt;
  ${c.vent===1?`if(N.y>.5){float d=rb(vec2(X-.277,p.z-1.405),vec2(.112,.150),.02);lay(c,vec3(.008),cv(d,w));}`:c.vent===2?`if(N.y>.5){float d=rb(vec2(X-.185,p.z-1.53),vec2(.165-.12*(p.z-1.53),.155),.03);lay(c,vec3(.006),cv(d,w));}`:""}
  /* tail lamps */
  if(p.z<-1.4&&N.z<-.18){vec2 q=vec2(X,p.y);float d=${gls(c.eT,c.tl===1||c.tl===2?"p.xy":"q",c.tl===2?.012:.03)},k=cv(d,w);bool l5=p.x>0.;float ia=l5?uI4.x:uI4.y;if(k>.001){lay(c,vec3(.006),cv(d-.006,w));lay(c,vec3(.050,.004,.005),k);fG=k;fF=.06;vec3 rd=vec3(1.,.020,.012);
   ${[`for(int i=0;i<2;i++){vec2 e=q-vec2(i==0?.500:.720,.748);e.x-=e.y*.18;float s=rb(e,vec2(.086,.050),.026),o=cv(abs(s+.010)-.0065,w)*step(-.055,e.x*(i==0?1.:1.)),b=cv(rb(e,vec2(.050,.016),.008),w);fE+=rd*o*(.25+uK4.x*3.4+uK4.y*4.5)*k+rd*b*(.06+uK4.y*9.+uK4.x*.8)*k;}float r=cv(rb(q-vec2(.612,.700),vec2(.012,.018),.004),w);fE+=vec3(1.,.97,.92)*r*uK4.z*7.;float a5=cv(rb(q-vec2(.820,.748),vec2(.010,.040),.006),w);fE+=vec3(1.,.34,.02)*a5*ia*8.*k;`,
     `float o=cv(abs(p.y-.7485)-.0052,w)*step(X,.845),b=cv(abs(abs(p.y-.7485)-.0155)-.0045,w)*step(.42,X)*step(X,.845)*step(.25,fract(X*26.)),r=cv(abs(abs(p.y-.7485)-.0155)-.0045,w)*step(.20,X)*step(X,.36);fE+=rd*o*(.30+uK4.x*3.8+uK4.y*3.5)+rd*b*(.03+uK4.y*9.)+vec3(1.,.97,.92)*r*uK4.z*7.+vec3(1.,.34,.02)*b*ia*step(.60,X)*8.;`,
     `float o=cv(abs(p.y-.763)-.0045,w)*step(X,.86),b=cv(abs(abs(p.y-.763)-.0095)-.0028,w)*step(.30,X)*step(X,.86)*step(.30,fract(X*40.));fE+=rd*o*(.45+uK4.x*4.2+uK4.y*5.)+rd*b*(uK4.y*9.)+vec3(1.,.97,.92)*b*uK4.z*step(X,.45)*7.+vec3(1.,.34,.02)*b*ia*step(.55,X)*8.;`,
     `for(int i=0;i<3;i++){vec2 e=q-vec2(.505+float(i)*.115,.756);e.x-=e.y*.35;float s=rb(e,vec2(.026,.052),.012),o=cv(abs(s+.006)-.0045,w),b=cv(s+.014,w);fE+=(rd*o*(.25+uK4.x*3.6+uK4.y*4.)+rd*b*(.05+uK4.y*8.+uK4.x*.5))*k;if(i==0)fE+=vec3(1.,.97,.92)*b*uK4.z*6.;if(i==2)fE+=vec3(1.,.34,.02)*b*ia*7.;}`][c.tl]}}}
  /* high brake light and rear reflectors */
  if(p.z<-1.4&&N.z<-.2){float r=cv(rb(vec2(X-.700,p.y-.420),vec2(.070,.010),.004),w);lay(c,vec3(.36,.012,.012),r);}
 }else if(P>1.5&&P<2.5){float x=vX.y,a=vX.z,b=vX.w,ws=sx(sx(x-${F1(K.SA-.032)},.045-a,.06),.012-b,.05),sw=sx(sx(sx(${F1(K.SA+.032)}-x,x-${F1(K.SC)},.05),.050-a,.05),.014-b,.07),rw=sx(sx(${F1(K.SD)}-x,.060-a,.07),.016-b,.06),d=min(ws,min(sw,rw));
  if(d<0.){bool bp=abs(x-${F1(K.SB)})<.026,sp5=rw<0.&&X<.017,bn=${c.k==="sp3"?"false":"ws<0.&&b<.098"};if(bn){c=vec3(.010);fM=1.;fG=1.;float t=0.;vec2 q=vec2(p.x/.86+.5,(b-.018)/.064);if(q.y>0.&&q.y<1.&&q.x>0.&&q.x<1.)t=texture2D(uLv,vec2((520.+(ff?q.x:1.-q.x)*1016.)/1536.,(338.+q.y*100.)/768.)).r;c=mix(c,${c.k==="sp1"?"vec3(.10,.80,.16)":c.k==="sp2"?"uLed.rgb*.55":"vec3(.80,.80,.88)"},t);c=ff?c:vec3(.02);}
   else if(bp){c=vec3(.008);fM=.85;fG=1.;}else if(sp5){if(X>.012){c=vec3(.008);fM=1.;}}else discard;}
  else{float e=cv(d-.014,w);lay(c,vec3(.008),e);fG=max(fG,e*.6);}
  if(!ff){c=vec3(.040,.041,.045);fM=1.;fG=0.;fE=vec3(0.);}
 }else if(P>2.5&&P<3.5){float h=hx5(p.xy+p.zy*vec2(.7,0.),.0155);if(w<.0065&&h>.085)discard;c=vec3(.020);fM=1.;}
 else if(P>3.5&&P<4.5){float y=fract(p.y/.0185),b=smoothstep(.0,.10,y)*smoothstep(.48,.38,y);if(X<.335){float z=abs(fract(p.x/.0062+(mod(floor(p.y/.0185),2.)*.5))-.5)*2.;vec3 f=vec3(.035)+.20*smoothstep(.55,.95,z)*(1.-smoothstep(.002,.006,w));c=mix(f,vec3(.56,.58,.61)*(.6+.5*b),step(.02,b));fM=b>.02?0.:1.;}else c=vec3(.50,.52,.55);fF=.30;}
 else if(P>4.5&&P<5.5){c=texture2D(uLv,vec2(vX.y/3.,(330.+(1.-vX.z)*128.)/768.)).rgb*.85;fE=c*uK4.x*.12;fM=1.;}
 else if(P>5.5&&P<6.5){vec2 q=vX.yz;c=vec3(.004,.006,.008);fM=1.;if(uG4.x<=0.)return;vec3 k=mix(uLed.rgb,vec3(.8,1.,.9),.25);
  float r=q.x*1.08-.04,on=step(r,uG4.x)*step(.0,r)*step(r,1.),bar=step(.72,q.y)*step(q.y,.72+.10+.10*q.x)*step(.14,fract(q.x*30.));fE+=(r>.84?vec3(1.,.08,.03):k)*bar*(on*2.4+.10);
  float s=floor(uG4.y+.5),h=floor(s/100.),t=floor(mod(s,100.)/10.),u=mod(s,10.);vec2 e=(q-vec2(.5,.40))/vec2(.078,.155);if(h>.5)fE+=k*2.4*smoothstep(.06,-.06,sg(vec2(e.x+1.55,e.y),h));if(s>9.5)fE+=k*2.4*smoothstep(.06,-.06,sg(e,t));fE+=k*2.4*smoothstep(.06,-.06,sg(vec2(e.x-1.55,e.y),u));
  float bt=step(.05,q.x)*step(q.x,.25)*step(.30,q.y)*step(q.y,.40),nb=step(.75,q.x)*step(q.x,.95)*step(.30,q.y)*step(q.y,.40);fE+=bt*(step((q.x-.05)*5.,uG4.z)*vec3(.1,.55,1.)*2.2+.05)+nb*(step((q.x-.75)*5.,uG4.w)*vec3(.65,.15,1.)*2.4+.05);}
 else if(P>6.5){vec2 q=vX.yz;c=vec3(.004,.007,.010);fM=1.;if(uG4.x<=0.)return;vec2 g=abs(fract(q*vec2(9.,5.)+vec2(0.,uT*.0))-.5);fE+=vec3(.03,.10,.13)*step(.46,max(g.x,g.y))*.6;float d=abs(q.y-.5-.22*sin(q.x*5.+1.))-.018;fE+=uLed.rgb*1.4*smoothstep(.012,-.006,d);fE+=vec3(1.,.25,.1)*2.*smoothstep(.03,.015,length((q-vec2(.62,.5+.22*sin(4.1)))*vec2(1.9,1.)));fE+=vec3(.5,.7,.8)*.35*step(.90,q.y)*step(.3,fract(q.x*14.));}
 /* LED light spills over sills, floor and tyres */
 if(own){float y=max(p.y-.10,0.);fE+=(c*.95+.012)*uLed.rgb*uLed.a*exp(-y*9.)*(.30+.95*clamp(.45-N.y,0.,1.))*1.7*uK4.w;}else fE+=c*uLed.rgb*uLed.a*.16*uK4.w;
}
`};
 UP.mat4=(v,atlas)=>{const c=C4[v.k];model4(v.k);v.du||(v.du={value:0});v.dead||v.tint.value.set(ov(v).b);const m=ci(atlas,{tint:v.tint,side:B.DoubleSide,paint:1,dirt:v.du}),o=m.onBeforeCompile,q0=ov(v),u=v.k4={uLed:{value:new B.Vector4},uK4:{value:new B.Vector4},uI4:{value:new B.Vector4},uG4:{value:new B.Vector4(.12,0,0,1)},uWc:{value:new B.Color(q0.w)},uLv:{value:livery(v.k)}};
  m.onBeforeCompile=(q,r)=>{o(q,r);Object.assign(q.uniforms,u);const rp=(s,a,b)=>{if(!s.includes(a))console.warn("car4 shader",a.slice(0,60));return s.replace(a,b)};
   q.vertexShader=rp(rp(q.vertexShader,"vColor*=mix(vec3(1.),uTint,step(.5,aTint)*step(aTint,1.5));","vColor*=mix(vec3(1.),uTint,step(.9,aTint)*step(aTint,1.1));vColor*=mix(vec3(1.),uWc,step(.58,aTint)*step(aTint,.66));"),"void main() {","attribute vec4 aX;varying vec4 vX;varying vec3 vN5;uniform vec3 uWc;\nvoid main() {vX=aX;vN5=normal;");
   let f=rp(q.fragmentShader,"void main() {",GLA(c)+"void main() {");f=rp(f,"#include <alphatest_fragment>","{vec3 fc=diffuseColor.rgb;skin(fc);diffuseColor.rgb=fc;}\n#include <alphatest_fragment>");f=rp(f,"#include <lights_lambert_fragment>","totalEmissiveRadiance+=fE;\n#include <lights_lambert_fragment>");f=rp(f,"/*PM*/1.","(1.-fM)");f=rp(f,"/*RF*/1.","max(1.-fM,fG)");q.fragmentShader=rp(f,"float fr=.05+.95*pow(1.-nv,5.)","float fr=fF+(1.-fF)*pow(1.-nv,5.)")};
  m.customProgramCacheKey=()=>"car4"+v.k;return m};

 /* ---------- saved choices: body, LED, brightness, wheels ---------- */
 const opt=k=>{const c=C4[k],o=(zt.c4||{})[k]||{};return{b:o.b||c.col,l:o.l||c.led,w:o.w||c.wh,p:o.p??1}};
 const ov=v=>v.o4||opt(v.k);UP.opt4=opt;UP.set4=(k,o)=>{zt.c4=Object.assign({},zt.c4);zt.c4[k]=Object.assign({},zt.c4[k],o);pn.set("cfg",zt)};

 /* ---------- assembly ---------- */
 const M4={};const model4=k=>{if(M4[k])return M4[k];const t5=performance.now(),c=C4[k],S=shell(c,HQ?1:.80),K=cabin(c,S,HQ?1:.85);c.kk=K.k;const b=new Bld,gl=new Bld,X5=(K5,k5)=>[K5.x[k5*3],K5.x[k5*3+1],K5.x[k5*3+2]];
  const under=(k5,i,j)=>{if(j<S.NV+1)return!0;const x=S.P[k5*3],q=S.P[k5*3+2],x2=S.P[(k5+1)*3];return!(q<c.gA-.10&&q>c.gD+.12&&Math.min(x,x2)<c.fgW(q)-.075*(q>.4||q<-1?2:1))};
  for(const s of[1,-1]){b.sheet(S,s,{part:1,keep:under});b.sheet(K,s,{part:2,a:PNT});const mid=(k5,j)=>{const a=X5(K,k5),e=X5(K,k5+K.M+1);return[(a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2]};gl.sheet(K,s,{off:-.0045,part:0,a:3,keep:(k5,i,j)=>j>0&&j<=K.NG+2&&winD(K.k,...mid(k5,j))<.030})}
  const n1=b.g.i.length/3;trims(c,S,K,b,gl);const n2=b.g.i.length/3;inner(c,S,b);UP.cnt4=[n1,n2-n1,b.g.i.length/3-n2];
  /* far model: same outline, dark glass and openings baked in */
  const Sf=shell(c,.40),Kf=cabin(c,Sf,.46),f=new Bld,dk=[.016,.017,.020];const fs=(G,s,sel,col)=>{for(const on of[0,1])f.sheet(G,s,{part:0,a:on?0:PNT,c:on?col:W1,keep:(k5,i,j)=>!!sel(k5,i,j)===!!on})},cen=(G,k5)=>[0,1,2].map(i=>(G.P[k5*3+i]+G.P[(k5+G.M+1)*3+i])/2);
  for(const s of[1,-1]){fs(Sf,s,k5=>{const[x,y,q]=cen(Sf,k5);if(x>.5&&(Math.hypot(q-c.zf,y-c.r)<c.ra||Math.hypot(q-c.zr,y-c.r)<c.ra))return 1;if(q>1.33&&Math.min(sdc(c.eL,x,y),sdc(c.eM,x,y),sdc(c.eD,x,y))<0)return 1;return q<-1.6&&(sdc(c.dif,x,y)<0||sdc(c.eT,x,y)<.012)},(x,y,q)=>q>1.33&&sdc(c.eL,x,y)<.03?[.50,.53,.56]:q<-1.6&&sdc(c.eT,x,y)<.04?[.22,.008,.008]:dk);fs(Kf,s,(k5,i,j)=>{const a=X5(Kf,k5),e=X5(Kf,k5+Kf.M+1);return j<=Kf.NG+1&&winD(Kf.k,(a[0]+e[0])/2,(a[1]+e[1])/2,(a[2]+e[2])/2)<0},()=>dk);
   for(const[i,q]of[[1,c.zf],[3,c.zr]]){const x=wr[k].pos[i][0];f.g.push(x*s,c.r,q,0,0,-s*Math.PI/2).rings([[-.13,.27,.27,BLK],[-.12,c.r,c.r,BLK],[.12,c.r,c.r,BLK],[.13,.265,.265,BLK]],16).rings([[.131,.258,.258,GR],[.132,.250,.250,W1],[.132,.10,.10,W1]],16,{a:WHP}).pop()}}
  {const g=f.g,w5=c.wing;const[y,q,sp5,ch]=[[1.30,-2.06,1.60,.29],[1.12,-2.02,1.66,.28],[1.05,-2.03,1.56,.22],[1.20,-2.04,1.50,.22]][w5];g.box(0,y,q,sp5,.030,ch,{a:w5>1?PNT:CAR});for(const s of[1,-1]){g.box(s*sp5/2,y-.06,q-.02,.012,.14,ch+.06,{a:CAR});g.box(s*.40,.94,q+.03,.014,y-.93,.10,{a:CAR})}g.box(0,.125,2.20,1.30,.012,.12,{a:CAR});for(const s of[1,-1]){g.box(s*.965,.93,.59,.15,.08,.09,{a:PNT});g.box(s*.88,.15,.04,.06,.05,1.7,{a:CAR})}}
  const F=f.build(),wF=wheel(c,0),wR=wheel(c,1);UP.ms4=(UP.ms4||0)+performance.now()-t5;return M4[k]={body:b.build(),glass:gl.build(),wheel:wF,wF,wR,cF:caliper(c,0),cR:caliper(c,1),far:F,far2:F4(F,.30),x4:1}};
 UP.m4=model4;
 /* built one by one while the title screen is up, so that nothing stops the game later */
 const pre=()=>{const k=Object.keys(C4).find(k=>!M4[k]);if(!k)return;if(M.state==="title"&&!document.hidden)try{model4(k);livery(k)}catch(e){console.warn(e);return}else if(M.state!=="title")return;setTimeout(pre,500)};setTimeout(pre,2500);

/* ---------- per car: wheels, brakes, LED light on the ground ---------- */
 const GX=12,GZ=20,gGeo=()=>{const g=new B.BufferGeometry,n=(GX+1)*(GZ+1),l=new Float32Array(n*2),I=[];for(let j=0;j<=GZ;j++)for(let i=0;i<=GX;i++){const k=j*(GX+1)+i;l[k*2]=(i/GX*2-1)*2.55;l[k*2+1]=(j/GZ*2-1)*3.85;if(i<GX&&j<GZ)I.push(k,k+GX+1,k+1,k+1,k+GX+1,k+GX+2)}g.setAttribute("position",new B.BufferAttribute(new Float32Array(n*3),3));g.setAttribute("lc",new B.BufferAttribute(l,2));g.setIndex(I);return g};
 const gMat=()=>new B.ShaderMaterial({transparent:!0,depthWrite:!1,side:B.DoubleSide,blending:B.AdditiveBlending,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-24,uniforms:{c:{value:new B.Vector4},wet:gt.wet},
  vertexShader:"attribute vec2 lc;varying vec2 l;varying vec3 w;void main(){l=lc;w=(modelMatrix*vec4(position,1.)).xyz;vec4 p=viewMatrix*vec4(w,1.);p.xyz*=.982;gl_Position=projectionMatrix*p;}",
  fragmentShader:"uniform vec4 c;uniform float wet;varying vec2 l;varying vec3 w;float h(vec2 p){p=mod(p,512.);return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+1.),f.x),f.y);}void main(){vec2 q=abs(l)-vec2(.78,1.98);float o=length(max(q,0.)),d=o+min(max(q.x,q.y),0.),f=exp(-max(d,0.)*2.7)*.62+exp(-abs(d)*8.)*1.05+(1.-smoothstep(-.25,.0,d))*.30+exp(-max(d,0.)*1.15)*.13;f*=1.-smoothstep(1.05,1.72,o);f*=mix(.70+.42*n(w.xz*7.)+.22*(n(w.xz*31.)-.5),1.15,wet*.6);gl_FragColor=vec4(c.rgb*c.a*f,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
 const lay4=(v,flat)=>{const m=v.gl4,P=m.geometry.attributes.position,L=m.geometry.attributes.lc.array,s=Math.sin(v.yaw),c=Math.cos(v.yaw),p=P.array;for(let k=0;k<P.count;k++){const x=L[k*2],q=L[k*2+1],X=x*c+q*s,Z=-x*s+q*c;p[k*3]=X;p[k*3+1]=flat?.012:Math.max(wt(v.x+X,v.z+Z)-v.y,-.8)+(v.pave?.165:.05);p[k*3+2]=Z}P.needsUpdate=!0};
 const flG=new B.CylinderGeometry(.10,1,.85,18,10,!0).translate(0,.425,0).rotateX(-Math.PI/2),flM=()=>new B.ShaderMaterial({transparent:!0,depthWrite:!1,side:B.DoubleSide,blending:B.AdditiveBlending,uniforms:{k:{value:new B.Vector3}},vertexShader:"uniform vec3 k;varying float a;varying vec3 n,e;void main(){a=-position.z/.85;vec3 q=position;q.xy*=1.+.55*sin(a*3.1416)*k.x-.35*a;q.z*=k.y;q.xy+=vec2(sin(a*9.+k.z*61.),cos(a*8.+k.z*53.))*.16*a;vec4 p=modelViewMatrix*vec4(q,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform vec3 k;varying float a;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.3),t=1.-a;vec3 c=mix(mix(vec3(2.6,.85,.18),vec3(.55,.30,2.6),smoothstep(.0,.75,t)),vec3(1.6,2.3,3.6),smoothstep(.72,1.,t));if(k.x<.5)c=mix(vec3(2.4,.55,.08),vec3(3.,1.8,.7),t);gl_FragColor=vec4(c*f*pow(t,1.25)*1.7,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
 const kit0=UP.kit;UP.kit=v=>{kit0(v);if(!v.g||!v.V.x4)return;const G=v.G,c=C4[v.k];v.w.forEach((w,i)=>{const m=w.children[0],s=v.V.pos[i][0]<0?-1:1;m.geometry=i<2?G.wF:G.wR;m.scale.x=s;w.position.x=v.V.pos[i][0];w.rotation.z=s*(c.camber||.018);const q=new B.Mesh(i<2?G.cF:G.cR,v.mat);q.scale.x=s;w.add(q)});
  const F5=v.fl4=new B.Group;F5.visible=!1;for(const[x,y,a,d,q]of c.ex){const m=new B.Mesh(flG,flM());m.position.set(x,y,q-.01);m.scale.set(a*1.15,Math.max(d,.04)*1.15,1);m.frustumCulled=!1;m.renderOrder=15;F5.add(m)}v.b.add(F5);
  const g=v.gl4=new B.Mesh(gGeo(),gMat());g.frustumCulled=!1;g.renderOrder=3;g.visible=!1;v.gx=null};
 const un0=UP.un;UP.un=v=>{un0(v);if(v.fl4){for(const m of v.fl4.children)m.material.dispose();v.fl4=null}if(v.gl4){v.gl4.removeFromParent();v.gl4.geometry.dispose();v.gl4.material.dispose();v.gl4=null}v.k4=null};
 const pl0=UP.place;UP.place=v=>{pl0(v);if(v.V.x4&&v.spR)for(const i of[2,3])v.w[i].children[0].rotation.x=v.spin+v.spR};
 const LVN=[0,.38,1],cc4=new B.Color;UP.led4=v=>{const o=ov(v),u=v.k4;u&&(cc4.set(o.l),u.uLed.value.set(cc4.r,cc4.g,cc4.b,LVN[Math.round((o.p??1)*2)]??1),u.uWc.value.set(o.w));return o};
 UP.look4=()=>{for(const v of M.vehs)if(v.k4&&!v.dead){const o=ov(v);v.tint.value.set(o.b);v.k4.uWc.value.set(o.w)}};

 /* ---------- engine, turbo, nitro, sliding ---------- */
 const own4=v=>v===z.car&&!z.seat,press=()=>Ct.nos||Ct.k.ShiftLeft;
 const drive=(v,t,e)=>{const thr=e.on?e.thr||0:0,sp=v.speed,ast=Math.abs(e.st||0);if(v.bo===void 0){v.bo=0;v.no=1;v.nx=0;v.df=0;v.spR=0}
  const rp=v.rpm||.12,want=thr>.25&&rp>.24?Math.min(1,(rp-.14)*2)*thr:0,b0=v.bo;v.bo+=(want-v.bo)*Math.min(1,t*(want>v.bo?2.2:6));if(own4(v)&&thr<.2&&(v.pt4||0)>.5&&b0>.38)UP.blow4(v,b0);v.pt4=thr;
  const P5=own4(v)&&press(),ok=P5&&thr>.1&&!v.air&&v.hp>0&&v.fuel>0;if(ok&&!v.nl&&v.no>0){v.nx=1;v.no=Math.max(0,v.no-t/4.6);v.no<=0&&(v.nl=1)}else{v.nx=0;v.no=Math.min(1,v.no+t/14);if(v.nl&&(!P5||v.no>.3))v.nl=0}
  v.pm=.72+.46*v.bo+(v.nx?.95:0);v.tm=1.36+.16*v.bo+(v.nx?.42:0);
  const s=Math.sin(v.yaw),c=Math.cos(v.yaw),a=v.vx*s+v.vz*c,l=-v.vx*c+v.vz*s,an=Math.atan2(Math.abs(l),Math.max(Math.abs(a),3)),go=(e.hb&&sp>4)||(v.k==="sp4"&&thr>.8&&ast>.8&&sp>8&&sp<23)?1:0;
  v.df=ce(v.df,go?1:an>.13&&thr>.3&&ast>.15&&sp>5?.95:0,go?6:2.6,t);v.rw=.25+.12*thr*(ast>.25?1:.2);v.fg=1.06+.14*v.df;v.rg=an>.95?1.5:1.06-v.df*(.34+.14*thr);
  const spin=(v.df*thr*16+(thr>.85&&sp<7?26*(1-sp/7):0))*(v.air?0:1);v.ws=ce(v.ws||0,spin,8,t);v.spR+=v.ws*t};
 {const st0=Tc.prototype.step;Tc.prototype.step=function(t,e,n){if(this.V.x4)drive(this,t,e);return st0.call(this,t,e,n)}}

 /* ---------- sound: turbo whistle, blow-off, nitro ---------- */
 gd.sport=60;jm.sport=34;Gz.sport=318;let au=null;const aud=()=>{if(au||!Wt)return au;const n=Wt.createBuffer(1,32e3,32e3),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=R()*2-1;const mk=(f,q)=>{const s=Wt.createBufferSource(),b=Wt.createBiquadFilter(),g=Wt.createGain();s.buffer=n;s.loop=!0;b.type="bandpass";b.frequency.value=f;b.Q.value=q;g.gain.value=0;s.connect(b);b.connect(g);g.connect(ir);s.start();return{b,g}},o=Wt.createOscillator(),og=Wt.createGain();o.type="sine";o.frequency.value=2400;og.gain.value=0;o.connect(og);og.connect(ir);o.start();return au={o,og,w:mk(3200,1.4),n:mk(1500,.8)}};
 const hum=(v,on)=>{const a=on?aud():au;if(!a)return;const b=on?v.bo||0:0,q=on&&v.nx?1:0;nr(a.o.frequency,2300+5200*b,.08);nr(a.og.gain,.010*b*b,.08);nr(a.w.b.frequency,1500+2600*b,.1);nr(a.w.g.gain,.030*b*b,.08);nr(a.n.g.gain,q*.16,.05)};
 let bt4=0;UP.blow4=(v,b)=>{if(M.time-bt4<.35)return;bt4=M.time;zs(.20*b,.30,"bandpass",4600,1100,0,1.1,.008);setTimeout(()=>zs(.10*b,.16,"bandpass",2600,1300,0,2,.01),120);v.pop=.16};

 /* ---------- per frame: lights, light on the ground, smoke, flames ---------- */
 let sm=0;const w5=(v,x,y,q)=>{const s=Math.sin(v.yaw),c=Math.cos(v.yaw);return[v.x+x*c+q*s,v.y+y-Math.sin(v.pitch)*q,v.z-x*s+q*c]};
 const tick0=UP.tick;UP.tick=s=>{tick0(s);const me=z.car,nt=M.sky.night||0,bl=UP.bt%.78<.42?1:0,dusk=.30+.70*Yt(nt*1.6);sm+=s;const puff=sm>.032;puff&&(sm=0);let hm=0;
  for(const v of M.vehs){if(!v.V.x4||!v.g)continue;const u=v.k4;if(!u)continue;const d=$hy(v.x-he.position.x,v.z-he.position.z);if(d>150){v.gl4&&(v.gl4.visible=!1);continue}const my=v===me,ok=!v.dead&&(v.hp>0||v.rem),o=UP.led4(v),lv=ok?u.uLed.value.w:0;u.uLed.value.w=lv;
   const sg=!ok?0:my&&!z.seat?UP.sig:v.rem?v.rs|0:0,hz=ok&&v.hp<v.V.hp*.12&&(my||v.rem)?3:sg;u.uK4.value.set(v.lh5||0,v.lb||0,v.lr||0,dusk);u.uI4.value.set(bl*(hz===1||hz===3),bl*(hz===2||hz===3),ok?my||v.rem?1:.42:0,0);u.uG4.value.set(my?v.rpm||.1:0,my?v.speed*3.6:0,my?v.bo||0:0,my?v.no??1:0);
   const g=v.gl4;if(g){const on=lv>0&&d<95&&v.near.visible;g.visible=on;if(on){g.parent||In.add(g);g.position.set(v.x,v.y,v.z);g.material.uniforms.c.value.set(u.uLed.value.x,u.uLed.value.y,u.uLed.value.z,lv*mx(.12,.62,Yt(nt*1.5))*(1-Yt((d-60)/35)));const k=v.x*7+v.z*13+v.yaw*31+(v.pave?.5:0);if(v.gx===null||Math.abs(v.gx-k)>.02){v.gx=k;lay4(v)}}}
   if(d>70)continue;if(my&&!z.seat&&ok)hm=1;
   const slip=v.rem&&!(my&&!z.seat)?v.rsl||0:v.air?0:Math.max(v.skid>.22?Math.min(1,v.skid*1.15):0,(v.ws||0)>9?Math.min(1,v.ws/26):0);
   if(puff&&slip>.05&&(v.speed>1.5||(v.ws||0)>8))for(const x of slip>.45?[-1,1,-1,1]:[-1,1]){const p=w5(v,x*.80,.10,v.V.pos[2][2]-.12),pv=v.pave,q=slip*(pv?1:.75);M.fx.emit(p[0]+(R()-.5)*.25,p[1]+R()*.1,p[2]+(R()-.5)*.25,v.vx*.18+(R()-.5)*1.5,.5+R()*.9,v.vz*.18+(R()-.5)*1.5,.9+R()*1.2,.5,2.7+R()*1.3,pv?.86:.46,pv?.87:.39,pv?.89:.29,.46*q,-.35,1.1)}
   const hot=v.nx||v.pop>0;if(v.fl4){v.fl4.visible=!!hot;if(hot)for(const m of v.fl4.children)m.material.uniforms.k.value.set(v.nx?1:0,(v.nx?.85+R()*.45:.35+R()*.3),R())}if(hot){v.pop=(v.pop||0)-s;if(puff)for(const[x,y,,,q]of C4[v.k].ex){const p=w5(v,x,y,q-.35),b=Math.sin(v.yaw),e=Math.cos(v.yaw),k=3+R()*3;M.fx.emit(p[0],p[1],p[2],v.vx*.94-b*k+(R()-.5),R()*.9,v.vz*.94-e*k+(R()-.5),.12+R()*.2,.05,.02,3,1.6,.6,1,3,.4,1)}}
  }
  UP.fov4=ce(UP.fov4||0,me&&me.nx?11:0,me&&me.nx?6:3,s);hum(me,hm&&M.state==="play");me&&me.nx&&(M.shake=Math.max(M.shake||0,.06));btn(me)};


 /* ---------- buttons ---------- */
 {const st=document.createElement("style");st.textContent=`#dnos{right:calc(290px + var(--sr));bottom:calc(26px + var(--sb));width:68px;height:68px;border-radius:50%!important;padding:0;font-weight:800;font-size:13px;letter-spacing:.02em;background:conic-gradient(from 0deg,rgba(60,160,255,.85) var(--q,100%),rgba(12,18,28,.62) 0)}#dnos i{position:absolute;inset:6px;border-radius:50%;background:rgba(10,16,26,.80);display:grid;place-items:center;font-style:normal}#dnos.on i{background:rgba(40,120,255,.75)}#dled{left:calc(338px + var(--sl));top:auto;bottom:calc(172px + var(--sb));width:66px;height:46px;padding:0;font-weight:800;font-size:13px;border-radius:12px}#dled b{display:inline-block;width:9px;height:9px;border-radius:50%;margin-right:6px;background:var(--l,#0f4);box-shadow:0 0 8px var(--l,#0f4)}body:not(.x4) #dnos,body:not(.x4) #dled{display:none!important}
body.pc #dnos,body.pc #dled{display:none!important}#n4{position:absolute;left:50%;bottom:-3px;transform:translateX(-50%);display:none;gap:4px;width:118px}body.x4 #n4{display:flex}#n4 u{flex:1;height:5px;border-radius:3px;background:rgba(255,255,255,.18);overflow:hidden;text-decoration:none}#n4 i{display:block;height:100%;width:100%;transform-origin:0 50%;background:#46a6ff}#n4 u:first-child i{background:#ffb03a}`;document.head.append(st);
  mt("dhb").insertAdjacentHTML("afterend",'<button class="ab dt" id="dnos" aria-label="Нитро"><i>N₂O</i></button><button class="ab dt" id="dled" aria-label="LED гэрэл"><b></b>LED</button>');mt("speed").insertAdjacentHTML("beforeend",'<div id="n4"><u><i></i></u><u><i></i></u></div>')}
 la("dnos",()=>Ct.nos=1,()=>Ct.nos=0);const cyc=()=>{const v=z.car;if(!v||!v.V.x4)return;const o=opt(v.k),p=(Math.round((o.p??1)*2)+1)%3;UP.set4(v.k,{p:p/2});Et.ui();ne(["LED унтарлаа","LED бүдэг","LED тод"][p],1.4)};la("dled",cyc);
 addEventListener("keydown",e=>{if(e.code==="KeyL"&&!e.repeat&&M.state==="play"&&!/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||""))cyc()});
 const[bB,bN]=mt("n4").querySelectorAll("i"),nB=mt("dnos");let bk="";const btn=v=>{const on=!!(v&&v.V.x4&&!z.seat),k=on?[Math.round((v.no??1)*50),Math.round((v.bo||0)*30),opt(v.k).l,opt(v.k).p].join():"";if(k===bk)return;bk=k;document.body.classList.toggle("x4",on);if(!on){Ct.nos=0;return}bB.style.transform=`scaleX(${(v.bo||0).toFixed(2)})`;bN.style.transform=`scaleX(${(v.no??1).toFixed(2)})`;nB.style.setProperty("--q",Math.round((v.no??1)*100)+"%");mt("dled").style.setProperty("--l",opt(v.k).p?opt(v.k).l:"#555")};

 /* ---------- garage: studio light for the picture, colour pickers ---------- */
 UP.show4=(v,S)=>{UP.led4(v);const u=v.k4;u.uK4.value.set(.35,0,0,.55);u.uI4.value.set(0,0,1,0);u.uG4.value.set(.35,0,.3,1);v.gl4&&(v.gl4.visible=!1);const l=u.uLed.value,m=new B.Mesh(gGeo(),new B.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{c:{value:l}},vertexShader:"attribute vec2 lc;varying vec2 l;void main(){l=lc;gl_Position=projectionMatrix*modelViewMatrix*vec4(lc.x,.004,lc.y,1.);}",fragmentShader:"uniform vec4 c;varying vec2 l;void main(){vec2 q=abs(l)-vec2(.78,1.98);float o=length(max(q,0.)),d=o+min(max(q.x,q.y),0.),f=exp(-max(d,0.)*2.8)*.8+exp(-abs(d)*7.)*.5;f*=1.-smoothstep(.55,1.15,o);gl_FragColor=vec4(c.rgb*(.55+.9*f),clamp(sqrt(f)*1.05,0.,1.)*c.a);}"}));m.rotation.copy(v.g.rotation);m.frustumCulled=!1;m.renderOrder=-1;S.add(m);return()=>{S.remove(m);m.geometry.dispose();m.material.dispose()}};
 const PAL={b:["#ff5a08","#0b0c0e","#eef1f4","#6a12b4","#c8102e","#0a3fd0","#0f8a3c","#f2b600","#ff3f98","#00a7b5","#8b9096"],l:["#00FF44","#00C8FF","#2A48FF","#A020FF","#FF20C0","#FF1010","#FF7A00","#FFE000","#FFFFFF"],w:["#d9dde2","#0d0e10","#b98a2e","#8a1c1c","#2f6fe0","#1f8a3a","#c9d2d8","#ff5a08"]};let tab5="b";
 UP.pick4=k=>{const o=opt(k);return`<div class="sw s4" id="gsw4"><span>${[["b","Бие"],["l","LED"],["w","Обуд"]].map(([a,t])=>`<button data-t="${a}" class="${a===tab5?"on":""}">${t}</button>`).join("")}</span><p>${PAL[tab5].map(h=>`<button aria-label="${h}" data-h="${h}" class="${h.toLowerCase()===o[tab5].toLowerCase()?"on":""}" style="background:${h}"></button>`).join("")}<label aria-label="Өөр өнгө"><input type="color" id="gany" value="${o[tab5].toLowerCase()}"></label></p></div>`};
 UP.bind4=(s,k,redo)=>{const w=mt("gsw4");if(!w)return;const keep=()=>{const l=mt("gl").scrollLeft;redo();mt("gl").scrollLeft=l},put=h=>{UP.set4(k,{[tab5]:h});UP.look4();keep()};for(const b of w.querySelectorAll("[data-t]"))b.onclick=()=>{Et.ui();tab5=b.dataset.t;keep()};for(const b of w.querySelectorAll("[data-h]"))b.onclick=()=>{Et.ui();put(b.dataset.h)};mt("gany").onchange=e=>put(e.target.value)};
 {const st=document.createElement("style");st.textContent=`.sw.s4{display:flex;flex-direction:column;align-items:flex-start;gap:6px;max-width:calc(100% - 16px)}.sw.s4 span{display:flex;gap:4px}.sw.s4 span button{all:unset;cursor:pointer;padding:5px 11px;border-radius:9px;background:rgba(7,19,22,.68);font-weight:700;font-size:13px}.sw.s4 span button.on{background:var(--ochre);color:#1a1206}.sw.s4 p{display:flex;flex-wrap:wrap;gap:5px;margin:0}.sw.s4 label{width:26px;height:26px;border-radius:50%;overflow:hidden;position:relative;background:conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red);border:2px solid rgba(255,255,255,.7)}.gv:has(.s4) #gimg{transform:translate(17%,-3%) scale(1.16)}.sw.s4 input{position:absolute;inset:-8px;width:60px;height:60px;opacity:0;cursor:pointer}`;document.head.append(st)}

 /* ---------- a whole car for the turning stand of a showroom ---------- */
 UP.showCar=(k,c,id,at)=>{const v=new Tc({k,x:0,z:0,r:0,c,fix:1},id),g=new B.Group;v.y=0;if(C4[k])v.o4={b:C4[k].col,l:C4[k].led,w:C4[k].wh,p:1};v.du={value:0};v.mesh(g,at);v.lod(1);if(v.ku){v.ku.uL.value.set(.35,0,0,.5);v.ku.uI.value.set(0,0,1)}if(v.k4){UP.led4(v);v.k4.uK4.value.set(.35,0,0,.55);v.k4.uI4.value.set(0,0,1,0);v.k4.uG4.value.set(.35,0,.3,1)}return g};

 /* ---------- parked on the main square, facing whoever walks out ---------- */
 UP.spots4=L=>{if(L.some(t=>C4[t.k]))return;[["sp1",1.5,27.5,-.50],["sp2",6.4,26.2,-.56],["sp3",11.3,25.6,-.62],["sp4",16.2,25.8,-.68]].forEach(([k,x,q,r])=>L.push({x,z:q,r,k,fix:1}))};
}
