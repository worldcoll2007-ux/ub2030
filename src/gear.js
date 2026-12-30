/* ===== Дүрийн хэрэгсэл, FPS гар, жолоо барих, машины хаалга, жолооны хүрд ===== */
{
 /* ---------- солдат: хантааз, үүргэвч, нүдний шил, бээлий, өвдөгний хамгаалалт, гутал, туг ---------- */
 const O=A("#6d774f"),O2=A("#59623f"),O3=A("#7f895e"),BK=A("#141516"),BK2=A("#2b2e2c"),MT=A("#8d8a7c"),L={t:R.cloth};
 Xv.me=[["torso","rig"],["torso","pack"],["head","cap"],["head","shade"],["haL","glove"],["haR","glove"],["shL","knee"],["shR","knee"],["ftL","boot"],["ftR","boot"],["uaL","flag"],["uaR","flag"]];
 UP.kv=s=>{const t=new ft,w=(x,y,q,a,b,d,c,rx=0,ry=0,rz=0)=>We(t,x,y,q,a,b,d,c,rx,ry,rz,R.cloth),k=(x,y,q,a,b,d,c,rx=0,ry=0,rz=0)=>We(t,x,y,q,a,b,d,c,rx,ry,rz);
  if(s==="rig"){w(0,.30,.146,.31,.25,.045,O,-.05);w(0,.415,.128,.24,.07,.05,O,-.16);w(0,.28,-.135,.30,.30,.035,O,.06);
   for(let i=0;i<4;i++){const y=.215+i*.045;k(0,y,.171-i*.003,.30,.010,.006,O2,-.05)}
   for(const a of[-.108,-.036,.036,.108]){w(a,.165,.182,.066,.125,.046,O2);w(a,.222,.190,.070,.038,.050,O3);k(a,.207,.216,.012,.030,.005,BK)}
   w(-.075,.335,.176,.095,.075,.026,O2);w(-.075,.366,.179,.099,.022,.030,O3);w(.085,.345,.172,.075,.055,.018,O2);k(.085,.352,.183,.05,.018,.004,MT);
   k(.135,.40,.15,.03,.085,.03,BK);t.push(.135,.44,.15).cyl(0,0,0,.004,.003,.13,6,{c:BK}).pop();
   for(const a of[-1,1]){w(a*.112,.468,.075,.062,.03,.13,O,.5);w(a*.116,.505,-.025,.082,.062,.15,O3,-.06);w(a*.114,.478,-.108,.07,.05,.09,O3,-.85);w(a*.118,.507,.062,.082,.07,.10,O3,.42);w(a*.112,.455,-.105,.06,.03,.10,O,-.9);w(a*.172,.24,.0,.028,.15,.24,O2);k(a*.186,.25,.0,.006,.03,.20,BK)}
   k(0,.075,.128,.13,.045,.022,BK);k(0,.075,.140,.05,.034,.006,MT);for(const a of[-1,1])k(a*.13,.075,.075,.13,.045,.10,BK,0,a*.55);k(0,.075,-.12,.26,.045,.02,BK)}
  else if(s==="pack"){t.rings([[.035,.135,.07,O2,0,-.235,0],[.05,.155,.088,O,0,-.24,0],[.36,.157,.09,O,0,-.24,0],[.43,.148,.078,O3,0,-.235,0],[.455,.11,.05,O3,0,-.225,0],[.462,.04,.02,O3,0,-.22,0]],4+12,L);
   w(0,.155,-.335,.235,.17,.07,O2);w(0,.232,-.337,.24,.03,.074,O3);w(0,.33,-.322,.21,.11,.045,O);w(0,.378,-.324,.215,.022,.05,O3);for(const a of[-1,1]){w(a*.165,.17,-.235,.05,.20,.12,O2);w(a*.165,.262,-.235,.053,.024,.124,O3);k(a*.07,.235,-.372,.018,.24,.006,BK);k(a*.07,.18,-.376,.026,.026,.006,MT);w(a*.112,.40,-.14,.05,.12,.02,O2,.25)}
   for(let i=0;i<3;i++)k(0,.115+i*.04,-.373,.225,.009,.004,O3);k(0,.462,-.21,.07,.016,.02,BK);
   t.push(0,.012,-.245,0,0,Math.PI/2).rings([[-.15,.02,.02,O2],[-.148,.042,.042,O2],[.148,.042,.042,O3],[.15,.02,.02,O2]],12,L).pop()}
  else if(s==="shade"){const y=.098,z0=.153;for(const a of[-1,1]){const pr=[[-.030,.016],[.024,.019],[.031,.004],[.020,-.020],[-.012,-.021],[-.030,-.004]].map(([x,h])=>[a*(.034+x),y+h,z0-Math.abs(.034+x)*.42+.012]);for(let i=1;i<5;i++){const q=[pr[0],pr[i],pr[i+1],pr[i+1]];t.quad(...(a>0?[q[0],q[2],q[1],q[1]]:q),15,[.012,.013,.016]);t.quad(...(a>0?q:[q[0],q[2],q[1],q[1]]),15,[.012,.013,.016])}k(a*.074,y+.010,.060,.004,.010,.095,BK,0,a*.10);k(a*.036,y+.019,z0+.0,.066,.005,.006,BK,0,a*.40)}k(0,y+.010,z0+.012,.016,.005,.006,BK)}
  else if(s==="glove"){t.rings([[.030,.034,.029,BK2],[.022,.036,.031,BK],[-.004,.035,.028,BK],[-.030,.041,.024,BK2],[-.062,.045,.0225,BK2],[-.082,.043,.0205,BK]],12,{...L,cap:!1});k(0,.012,.0,.074,.018,.064,BK)}
  else if(s==="knee"){t.rings([[-.055,.030,.012,BK,0,.058],[-.04,.052,.030,BK2,0,.050],[.02,.056,.038,BK2,0,.046],[.06,.050,.030,BK2,0,.050],[.075,.03,.012,BK,0,.058]],14,{});t.ball(0,.006,.072,.036,.045,.018,BK,0,10,7);for(const y of[-.03,.045])t.rings([[y-.008,.066,.066,BK],[y+.008,.066,.066,BK]],14,{cap:!1});
   t.rings([[-.40,.062,.066,BK,0,-.004],[-.36,.060,.064,BK2,0,-.004],[-.26,.066,.068,BK2,0,-.008],[-.215,.069,.072,BK,0,-.008]],14,{...L,cap:!1});for(let i=0;i<5;i++)k(0,-.245-i*.028,.062,.05,.006,.012,BK)}
  else if(s==="boot"){t.rings([[-.072,.050,.125,BK,0,.052],[-.052,.053,.130,BK,0,.053]],16,{});t.rings([[-.052,.049,.122,BK2,0,.052],[-.02,.047,.105,BK2,0,.040],[.01,.046,.070,BK2,0,.012],[.03,.052,.058,BK,0,-.002]],16,{cap:!1});t.ball(0,-.036,.128,.045,.030,.045,BK2,0,10,6);for(let i=0;i<4;i++)k(0,-.004-i*.010,.055+i*.018,.05,.005,.010,BK,-.5)}
  else if(s==="flag"){for(const a of[-1,1]){const x=a*.0585;for(const[i,c]of["#c4272f","#1560a8","#c4272f"].entries()){const z0=-.027+i*.018,z1=z0+.018,p=[[x,-.115,z0],[x,-.115,z1],[x*1.02,-.075,z1],[x*1.02,-.075,z0]];a>0?t.quad(p[1],p[0],p[3],p[2],15,A(c)):t.quad(p[0],p[1],p[2],p[3],15,A(c))}const g=A("#f2c230"),bx=(y,h,d)=>t.box(x,y,-.018,.004,h,d,{c:g});bx(-.108,.012,.002);bx(-.092,.010,.008);t.ball(x,-.078,-.018,.002,.003,.003,g,0,6,4)}}
  else return null;return t.build()};
 const base=UP.gun;

 /* ---------- FPS гар: бээлийтэй, ханцуйтай ---------- */
 const SL=A("#4b5236"),SL2=A("#363d28"),SK=A("#c08f6a");
 const arm=(t,side,el)=>{/* бугуй 0,0,0; тохой el */const d=Math.hypot(...el),rx=Math.acos(el[1]/d),ry=Math.atan2(el[0],el[2]);t.push(0,0,0,rx,ry,0).rings([[.0,.027,.024,BK],[.035,.031,.028,BK2],[.040,.035,.032,BK],[.062,.035,.032,BK],[.066,.030,.028,SK],[.095,.032,.030,SK],[.098,.043,.041,SL2],[.13,.047,.045,SL],[.24,.055,.052,SL],[d,.064,.060,SL2]],14,L).pop()};
 const fing=(t,x,y,q,r,c,tip)=>{t.push(x,y,q,...r);t.rings([[0,.0098,.0098,BK2],[.026,.0098,.0098,c],[.029,.0092,.0092,tip],[.034,.0088,.0088,tip]],8,{});t.pop()};
 UP.fpR=()=>{const t=new ft;/* барилын эргэн тойрон */arm(t,1,[0,0,0].map((_,i)=>[.13,-.17,.36][i]));const h=new ft;t.push(-.0,.0,.0);t.box(.012,-.010,-.035,.040,.075,.052,{c:BK2});t.box(.030,-.004,-.030,.012,.060,.050,{c:BK});
  for(let i=0;i<3;i++){const y=.022-i*.0195;t.push(.030,y,-.060,0,0,Math.PI/2).cyl(0,0,0,.0105,.0100,.036,8,{c:BK2}).pop();t.push(-.006,y,-.063,-Math.PI/2+.35,-.55,0).cyl(0,0,0,.0095,.0088,-.0,8,{c:BK2}).pop();t.push(-.010,y,-.040,0,0,0).box(0,-.009,0,.014,.018,.040,{c:i<3?SK:BK2}).pop()}
  t.push(.024,.048,-.045,-Math.PI/2,-.16,0).cyl(0,0,0,.0100,.0088,.058,8,{c:BK2}).pop();t.push(.020,.048,-.100,-Math.PI/2,.1,0).cyl(0,0,0,.0088,.0078,.018,8,{c:SK}).pop();t.push(-.012,.045,-.018,-Math.PI/2+.12,.10,0).cyl(0,0,0,.0115,.0095,.050,8,{c:BK2}).pop();t.pop();return t.build()};
 UP.fpL=()=>{const t=new ft;arm(t,-1,[-.20,-.20,.33]);t.push(.012,.020,-.055);t.box(0,-.026,0,.062,.026,.085,{c:BK2});t.box(0,-.030,0,.050,.008,.075,{c:BK});for(let i=0;i<4;i++){const q=-.032+i*.0205;t.push(.030,-.008,q,0,0,-.35).box(.004,0,0,.013,.032,.0175,{c:BK2}).pop();t.push(.040,.020,q,0,0,.30).box(0,0,0,.0125,.024,.0165,{c:SK}).pop()}t.push(-.034,-.004,.012,0,0,.30).box(0,0,0,.015,.036,.022,{c:BK2}).pop();t.push(-.040,.028,.008,-.3,0,-.08).box(0,0,0,.0125,.022,.018,{c:SK}).pop();t.pop();return t.build()};
 /* хоосон гарын нударга: босоо, эрхий нь дээр. sd: 1 баруун, -1 зүүн */
 const cap5=(t,a,b,r0,r1,c)=>{const d=b.map((v,i)=>v-a[i]),l=Math.hypot(...d);t.push(...a,Math.acos(d[1]/l),Math.atan2(d[0],d[2]),0).rings([[-r0*.86,r0*.5,r0*.5,c],[-r0*.5,r0*.87,r0*.87,c],[0,r0,r0,c],[l,r1,r1,c],[l+r1*.5,r1*.87,r1*.87,c],[l+r1*.86,r1*.5,r1*.5,c]],10,{}).pop()};
 UP.fpF=sd=>{const t=new ft,p=(x,y,q)=>[x*sd,y,q];t.push(0,0,.050);arm(t,sd,[sd*.19,-.36,.66]);t.pop();t.ball(0,-.001,.004,.021,.040,.046,BK,0,14,10);
  for(let i=0;i<4;i++){const y=.0305-i*.0203,k=p(.013-(i===3?.003:0),y,-.040+(i===3?.004:i===0?.002:0));cap5(t,p(.003,.015-.010*i,.038),k,.0150,.0132,BK2);cap5(t,k,p(-.022,y+.001,-.054+(i===3?.005:0)),.0122,.0112,BK2);cap5(t,p(-.0225,y+.001,-.0535+(i===3?.005:0)),p(-.031,y,-.020),.0106,.0096,SK);cap5(t,p(-.031,y,-.020),p(-.016,y,-.010),.0096,.0090,SK);t.ball(k[0]+sd*.0035,k[1],k[2]-.002,.0118,.0098,.0118,BK,0,10,7)}
  cap5(t,p(-.004,.024,.036),p(-.012,.049,.004),.0145,.0128,BK2);cap5(t,p(-.012,.049,.004),p(-.029,.047,-.029),.0120,.0110,BK2);cap5(t,p(-.030,.0465,-.031),p(-.041,.029,-.043),.0104,.0088,SK);t.ball(sd*-.043,.026,-.0475,.0055,.0070,.0035,[.80,.62,.50],0,8,6);
  return t.build()};
 UP.fpv=(em)=>{const r=M.vmA=new B.Mesh(UP.fpR(),em),l=M.vmL=new B.Mesh(UP.fpL(),em),f=M.vmF=[1,-1].map(d=>new B.Mesh(UP.fpF(d),em));M.vm.add(r,l,...f);r.position.set(.004,-.058,.055);for(const m of f)m.visible=!1};
 const LF={ak:[-.012,-.030,-.27],m4:[-.012,.0,-.27],smg:[-.012,-.035,-.15],shotgun:[-.012,-.038,-.38],rifle:[-.012,-.040,-.32],lmg:[-.012,-.035,-.30]};
 const t0=UP.tick;UP.tick=s=>{t0(s);const l=M.vmL;if(!l||!M.vm.visible)return;const k=z.cur,p=LF[k],w=nn[k],r=z.rl?Math.sin(z.rl*Math.PI):0;const [f1,f2]=M.vmF;f1.visible=f2.visible=M.vmA.visible=!1;if(w.bare){const j=z.at?Math.sin(Math.min(1,z.at*1.5)*Math.PI):0,R1=z.pn&1?0:j,L1=z.pn&1?j:0,br=Math.sin(M.time*1.7)*.003;l.visible=!1;M.vmA.position.set(0,-9,0);f1.visible=f2.visible=!0;f1.position.set(.150-R1*.125,.020+br+R1*.060-L1*.015,.005-R1*.30+L1*.03);f1.rotation.set(.10,.16-R1*.16,.28+R1*1.05);f2.position.set(-.135+L1*.115,.030-br+L1*.050-R1*.015,-.035-L1*.28+R1*.03);f2.rotation.set(.10,-.18+L1*.18,-.30-L1*1.05);return}M.vmA.visible=!0;l.visible=!w.melee&&!w.thr;if(p)l.position.set(p[0]-r*.05,p[1]-r*.13,p[2]+r*.16);else l.position.set(-.028,-.082,.048);l.rotation.set(0,0,0);const m=M.vmA;w.melee||w.thr?(m.position.set(.004,-.03,.03),m.rotation.set(.55,0,0)):(m.position.set(.004,-.052,.055),m.rotation.set(0,0,0))};

 /* ---------- жолооны хүрдийг тусад нь салгаж, гартай хамт эргүүлнэ ---------- */
 const SW={};UP.swCut=(e,s,i0,x,y,q)=>{const g=new ft,I=e.i.splice(i0),lo=Math.min(...I),n=e.p.length/3-lo,m=new B.Matrix4().compose(new B.Vector3(x,y,q),new B.Quaternion().setFromEuler(new B.Euler(-1.12,0,0)),new B.Vector3(1,1,1)).invert(),v=new B.Vector3;for(let k=0;k<n;k++){const j=lo+k;v.set(e.p[j*3],e.p[j*3+1],e.p[j*3+2]).applyMatrix4(m);g.p.push(v.x,v.y,v.z);v.set(e.n[j*3],e.n[j*3+1],e.n[j*3+2]).transformDirection(m);g.n.push(v.x,v.y,v.z);g.u.push(e.u[j*2],e.u[j*2+1]);{const r=$hy(g.p[g.p.length-3],g.p[g.p.length-2]),b=r<.135?.17:.045;g.c.push(Math.max(e.c[j*3],b),Math.max(e.c[j*3+1],b),Math.max(e.c[j*3+2],b*1.05))};g.a.push(e.a[j])}g.i=I.map(k=>k-lo);e.p.length=lo*3;e.n.length=lo*3;e.u.length=lo*2;e.c.length=lo*3;e.a.length=lo;SW[s]={f:g,x,y,q,g:null}};
 const WA=v=>It((v.st||0)*-3.1,-1.9,1.9);/* v.st>0 turns right; the wheel axis looks at the driver, so right is a negative angle */
 const kit=UP.kit;UP.kit=v=>{kit(v);if(!v.g)return;const w=SW[v.k]||(v.k==="amb"?SW.van:null);if(w&&!v.V.bike){w.g||(w.g=w.f.build());const m=v.sw=new B.Mesh(w.g,v.mat);m.position.set(w.x,w.y,w.q);m.rotation.order="XYZ";m.rotation.x=-1.12;m.frustumCulled=!1;v.b.add(m)}
};
 const un=UP.un;UP.un=v=>{un(v);v.sw=null;v.dr5&&(v.dr5=null)};
 const pl=UP.place;UP.place=v=>{pl(v);if(v.sw)v.sw.rotation.y=WA(v)};
 UP.swAt=(v,o)=>[o[0],o[1]+.42,o[2]+.49,WA(v)];
 {const P=[0,0,0],D=[0,0,0],Q=[0,0,0],U=[0,0,0],c0=Math.cos(1.12),s0=Math.sin(1.12);
  UP.hold5=(t,s,e,gun)=>{const b=s.base,w=s.sw,i=1/e,R0=t.root;for(let k=0;k<3;k++)U[k]=R0[4+k]*i;for(const f of[1,0]){if(!f&&gun)continue;const a=1.05*Math.tanh(w[3]/1.05),q=(f?1.30:-1.30)+a,r=.185,lx=Math.sin(q)*r,lz=Math.cos(q)*r,x=w[0]+lx,y=w[1]+lz*s0,Z=w[2]+lz*c0;
   /* гарын чиглэл: жолооч талаас хүрд рүү, бага зэрэг дотогш */const dx=(f?-1:1)*.42,dy=-.10+Math.cos(q)*.25,dz=.86,l=1/Math.hypot(dx,dy,dz),hx=x-dx*l*.082+(f?.012:-.012),hy=y-dy*l*.082-.012,hz=Z-dz*l*.082-.018;
   for(let k=0;k<3;k++){P[k]=b[k]*hx+b[4+k]*hy+b[8+k]*hz+b[12+k];D[k]=(b[k]*dx+b[4+k]*dy+b[8+k]*dz)*l;Q[k]=b[k]*(f?.7:-.7)-b[4+k]*.9-b[8+k]*.1}
   Wm(t,f,P,D,Q,U,e)}}}

 /* ---------- хаалга: ойрын загвараас хаалганы хэсгийг салгаж нээнэ, хаана ---------- */
 const spec=k=>sc[k==="amb"?"van":k];
 /* хаалганы хэсгийг хавтгайгаар яг таслаж авна: ирмэг нь шулуун, зузаан нь хаалттай */
 const cuts=new WeakMap,belt=(s,q)=>Zx(s.top,q,.07)+.075;
 const cut5=(g,sd,s,b,glass)=>{const id=sd+(glass?"g":"b");let c=cuts.get(g);c||cuts.set(g,c={});if(c[id])return c[id];
  const N=["position","normal","uv","color","aTint","aX"].filter(k=>g.attributes[k]),A=N.map(k=>g.attributes[k]),sz=A.map(a=>a.itemSize),off=[];let st=0;for(const n of sz){off.push(st);st+=n}
  const get=i=>{const v=new Float32Array(st);A.forEach((a,j)=>{for(let k=0;k<sz[j];k++)v[off[j]+k]=a.array[i*sz[j]+k]});return v},mix=(a,q,t)=>{const v=new Float32Array(st);for(let i=0;i<st;i++)v[i]=a[i]+(q[i]-a[i])*t;return v};
  const I=g.index.array,out=[[],[]],put=(k,p)=>{for(let i=1;i<p.length-1;i++)out[k].push(p[0],p[i],p[i+1])},nz=off[1],ti=off[N.indexOf("aTint")],ci5=off[N.indexOf("color")];
  const pl=[v=>v[2]-b.z0,v=>b.z1-v[2],...glass?[]:[v=>v[1]-b.y0,v=>belt(s,v[2])-v[1]]],xm=glass?s.W*.45:s.W-.19;
  const wall=(p,q,j)=>{const n=[[0,0,-1],[0,0,1],[0,-1,0]][j];if(!n)return;for(const k of[1,0]){const d=k?.085:.20,m=k?1:-1,f=(v,s5)=>{const w=v.slice();w[0]-=sd*s5;for(let i=0;i<3;i++)w[nz+i]=n[i]*m;if(!k||j){for(let i=0;i<3;i++)w[ci5+i]=.016;w[ti]=0}return w},a=f(p,0),e=f(q,0),h=f(q,d),o=f(p,d);out[k].push(a,e,h,a,h,o)}};
  for(let i=0;i<I.length;i+=3){const a=get(I[i]),e=get(I[i+1]),d=get(I[i+2]),T=[a,e,d],x=(a[0]+e[0]+d[0])/3*sd,q=(a[2]+e[2]+d[2])/3,y=(a[1]+e[1]+d[1])/3;
   if(glass?!(x>xm&&Math.abs(a[nz]+e[nz]+d[nz])>1.5):x<xm){put(0,T);continue}
   if(!glass&&Math.min(a[0]*sd,e[0]*sd,d[0]*sd)>s.W-.02&&y>belt(s,q)-.09){put(q>b.z0&&q<b.z1+.16?1:0,T);continue}
   let P=T;const skin=!glass&&T.every(v=>v[ti]>.9&&v[ti]<1.1)&&x>s.W*.88;
   for(let j=0;j<pl.length&&P.length>2;j++){const F=P.map(pl[j]);if(F.every(f=>f>=0))continue;if(F.every(f=>f<=0)){put(0,P);P=[];break}const U=[],O=[],E=[];for(let k=0;k<P.length;k++){const n=(k+1)%P.length,f=F[k],h=F[n];(f>=0?U:O).push(P[k]);if(f>=0!==h>=0){const m=mix(P[k],P[n],f/(f-h));U.push(m);O.push(m);E.push(m)}}put(0,O);skin&&E.length===2&&wall(E[0],E[1],j);P=U}
   P.length>2&&put(1,P)}
  const mk=L=>{const n=new B.BufferGeometry,m=L.length;N.forEach((k,j)=>{const r=new Float32Array(m*sz[j]);for(let i=0;i<m;i++)for(let h=0;h<sz[j];h++)r[i*sz[j]+h]=L[i][off[j]+h];n.setAttribute(k,new B.BufferAttribute(r,sz[j]))});const ix=new Uint32Array(m);for(let i=0;i<m;i++)ix[i]=i;n.setIndex(new B.BufferAttribute(ix,1));n.boundingSphere=g.boundingSphere;return n};
  return c[id]=[mk(out[0]),mk(out[1])]};
 const act=[];
 UP.door=(v,sd,open)=>{if(!v||!v.g||v.V.bike)return;let d=v.dr5;if(!d||d.sd!==sd){if(d)close(d);const s=spec(v.k);if(!s||!v.b)return;const w=s.win[s.win.length-1],rf=Math.max(...s.roof.map(q=>q[1])),b={x:s.W*.70,y0:s.sill+.02,y1:s.sill+.75,y2:Zx(s.top,(w[0]+w[1])/2,.05)-.004,gl:1,z0:w[0]-.03,z1:w[1]+.10},ms=[v.b.children[0],v.gl].filter(Boolean),h=[sd*(s.W-.06),0,b.z1];b.x=Math.min(b.x,s.W-.30);
   d=v.dr5={v,sd,o:0,to:0,g:new B.Group,full:[],tmp:[]};d.g.position.set(...h);for(const m of ms){m.geometry.boundingSphere||m.geometry.computeBoundingSphere();const[a,c]=cut5(m.geometry,sd,s,b,m===v.gl);d.full.push([m,m.geometry]);m.geometry=a;const q=new B.Mesh(c,m.material);q.position.set(-h[0],0,-h[2]);q.renderOrder=m.renderOrder;q.castShadow=m.castShadow;q.receiveShadow=!0;q.frustumCulled=!1;d.g.add(q);d.tmp.push(a,c)}v.b.add(d.g);act.push(d)}
  d.to=open?1:0;d.h=open?4:0};
 const close=d=>{for(const[m,g]of d.full)if(d.v.g)m.geometry=g;d.v.b&&d.v.b.remove(d.g);if(d.v.dr5===d)d.v.dr5=null;const i=act.indexOf(d);i>=0&&act.splice(i,1)};
 const seen=new Map;const t1=UP.tick;UP.tick=s=>{t1(s);for(const d of[...act]){if(!d.v.g||!d.v.dr5){const i=act.indexOf(d);act.splice(i,1);continue}if(d.h>0&&(d.h-=s)<=0)d.to=0;d.o=It(d.o+(d.to?1:-1)*s*(d.to?3.4:2.9),0,1);const e=d.o*d.o*(3-2*d.o);d.g.rotation.y=-d.sd*e*1.12;if(!d.to&&d.o<=0){close(d);Et.door(1,.45*M.vol(d.v.x,d.v.z))}}
  /* найзуудын суух, буух */if(M.net&&M.net.on)for(const p of M.net.P.values()){const c=p.car||null,o=seen.get(p.i);if(o!==c){const v=c||o;seen.set(p.i,c);if(v&&v.g&&o!==void 0&&$hy(v.x-z.x,v.z-z.z)<60&&v.speed<3){const S=v.V.st&&v.V.st[p.seat||0],sd=S&&S[0]<0?-1:1;UP.door(v,sd,1);v.dr5&&(v.dr5.h=.65)}}}};
 const we=UP.wantEnter;UP.wantEnter=v=>{const had=UP.tr,r=we(v);if(r&&!had&&UP.tr&&!v.V.bike){UP.tr.d1=Math.max(.42,UP.tr.d1);UP.tr.d2=.62;UP.tr.dk=1}return r};
 const tr=UP.trans;UP.trans=s=>{const q=UP.tr,v=q&&q.v;if(q&&!q.out&&!v.V.bike){if(q.dk===1&&q.t>q.d1-.36){q.dk=2;UP.door(v,q.n.sd,1);Et.door(0,.5)}}const r=tr(s);if(q&&!UP.tr&&v&&v.dr5)v.dr5.h=.16;return r};
 const lf=UP.left;UP.left=(v,f)=>{lf(v,f);const q=UP.tr;if(q&&q.out&&!v.V.bike){const s=Math.sin(v.yaw),c=Math.cos(v.yaw),sd=((q.b[0]-v.x)*c-(q.b[1]-v.z)*s)<0?-1:1;q.d=.72;UP.door(v,sd,1);v.dr5&&(v.dr5.o=.45);v.dr5&&(v.dr5.h=.76)}};
}
