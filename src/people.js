/* ===== Хүн: цэргийн хэрэгсэл, нэгдүгээр биеийн гар, дүрийн цэс (УБ-ын бодит дүрүүдэд) ===== */
{
 nn.fist.bare=1;
 const U=()=>UP.ub,FEM=k=>k[0]==="f"&&k.length===2;

 /* ---------- цэргийн хэрэгсэл: 1 камо, 2 малгай, 4 нүдний шил, 8 бээлий, 16 хантааз, 32 үүргэвч, 64 өвдөгний хамгаалалт, гутал ---------- */
 UP.KIT=[[1,"Камо хувцас"],[2,"Малгай"],[4,"Нүдний шил"],[8,"Бээлий"],[16,"Хантааз"],[32,"Үүргэвч"],[64,"Өвдөг, гутал"]];UP.KALL=127;
 UP.kit0=()=>zt.kit===undefined?UP.KALL:zt.kit&127;
 const BK=A("#141516"),BK2=A("#262927"),L5={t:R.cloth};
 const own={
  /* wrap-around sunglasses: a curved band with a cut for the nose, a rim and two arms */
  shade(){const t=new ft,n=26,c=[.010,.011,.014],P=(a,y,o)=>[Math.sin(a)*(.0785+o),y,.083+Math.cos(a)*(.0745+o)],top=a=>.112+.002*Math.cos(a*1.4),bot=a=>{const x=Math.abs(Math.sin(a)*.0785),u=(x-.0395)/.0335;return Math.min(top(a)-.007,.099-.030*Math.sqrt(Math.max(0,1-Math.abs(u)**2.6)))};
   for(let i=0;i<n;i++){const a=(i/n*2-1)*1.17,b=((i+1)/n*2-1)*1.17,q=[P(a,bot(a),0),P(b,bot(b),0),P(b,top(b),0),P(a,top(a),0)];t.quad(q[0],q[1],q[2],q[3],15,c);t.quad(q[3],q[2],q[1],q[0],15,c);const r=[P(a,top(a)-.0045,.0015),P(b,top(b)-.0045,.0015),P(b,top(b)+.0015,.0015),P(a,top(a)+.0015,.0015)];t.quad(r[0],r[1],r[2],r[3],15,BK2);t.quad(r[3],r[2],P(b,top(b)+.0015,-.002),P(a,top(a)+.0015,-.002),15,BK2)}
   for(const s of[-1,1]){const p=P(1.17*s,.108,0),x=(p[0]+s*.079)/2;We(t,x,.110,(p[2]+.0)/2+.004,.0035,.0075,p[2]+.004,BK,0,s*Math.atan2(.079-Math.abs(p[0]),p[2]),0)}return t.build()},
  /* knee pad and a laced boot, the trousers go into it */
  knee(){const t=new ft,k=(x,y,q,a,b,d,c,rx=0)=>We(t,x,y,q,a,b,d,c,rx);
   t.rings([[-.055,.030,.012,BK,0,.058],[-.04,.052,.030,BK2,0,.050],[.02,.056,.038,BK2,0,.046],[.06,.050,.030,BK2,0,.050],[.075,.03,.012,BK,0,.058]],14,{});t.ball(0,.006,.072,.036,.045,.018,BK,0,10,7);for(const y of[-.03,.045])t.rings([[y-.008,.066,.066,BK],[y+.008,.066,.066,BK]],14,{cap:!1});
   t.rings([[-.404,.047,.058,BK,0,-.008],[-.372,.046,.055,BK2,0,-.010],[-.330,.045,.051,BK2,0,-.012],[-.275,.049,.053,BK2,0,-.013],[-.225,.055,.058,BK2,0,-.014],[-.208,.0585,.0615,BK,0,-.014],[-.192,.0575,.0605,BK,0,-.014],[-.189,.050,.053,BK,0,-.014]],18,{...L5,cap:!1});
   for(let i=0;i<7;i++){const y=-.375+i*.0245,q=-.012+(i<1?.0555:i<3?.0525:.0525+(i-3)*.0017);k(0,y,q,.036,.0045,.007,A("#3a3d3b"));for(const s of[-1,1])k(s*.017,y,q-.001,.006,.007,.008,BK)}return t.build()}};
 let fing=0;
 const geo={},G5=n=>geo[n]||(geo[n]=own[n]?own[n]():n==="cap"?U().gv("cap"):UP.kv(n));
 /* bone, piece, bit, then where it sits on the realistic bodies: offset and scale for men, for women */
 const PC=[["torso","rig",16,[0,.004,.006,1.05,1,1.06],[0,-.004,.004,.97,.97,1.02]],["torso","pack",32,[0,0,-.006,1,1,1],[0,-.01,.004,.92,.94,.94]],["head","cap",2,[0,.013,.003,.925,.91,.965],[0,.014,-.008,.915,.91,.93]],["head","shade",4,[0,0,.004,1,1,1],[0,.001,-.012,.99,1,1]],["shL","knee",64,[0,0,0,1.05,1,1.06],[0,0,0,1,1,1.02]],["shR","knee",64,[0,0,0,1.05,1,1.06],[0,0,0,1,1,1.02]],["uaL","flag",1,[.001,0,0,1.02,1,1.1],[0,0,0,.93,1,1]],["uaR","flag",1,[-.001,0,0,1.02,1,1.1],[0,0,0,.93,1,1]]];
 UP.wear=(r,k)=>{fing||thumbs();if(!r||!r.h)return;const f=FEM(r.look),h=r.h;h.uKt.value.set(k&1,k&8?1:0,k&2?1.628:0,k&64?1:0);if(r.kb===k)return;r.kb=k;r===M.rig&&setTimeout(()=>arms(r.look));
  for(const b in r.p)for(const g of r.p[b])if(g.kt)r.g.remove(g);for(const b in r.p){r.p[b]=r.p[b].filter(g=>!g.kt);r.p[b].length||delete r.p[b]}
  for(const[b,n,bit,m,w]of PC){if(!(k&bit))continue;const g=new B.Group,q=new B.Mesh(G5(n),r.em),o=f?w:m;g.kt=1;g.matrixAutoUpdate=!1;g.pk=n==="pack";q.position.set(o[0],o[1],o[2]);q.scale.set(o[3],o[4],o[5]);q.frustumCulled=!1;q.castShadow=q.receiveShadow=!0;q.layers.enable(5);g.layers.enable(5);g.add(q);r.g.add(g);(r.p[b]||(r.p[b]=[])).push(g)}};
 {const p0=UP.pose;UP.pose=(r,s,n)=>{r.kb&16&&(s.vest=0);p0(r,s,n)}}

 /* the row of switches in the character menu */
 UP.kitRow=c=>{const k=c.kit===undefined?UP.KALL:c.kit&127;return`<h4>Цэргийн хэрэгсэл</h4><div class="kt5"><button data-a="kit:${k===127?0:127}" class="${k===127?"on":""}">${k===127?"Бүгдийг тайлах":"Бүгдийг өмсөх"}</button>${UP.KIT.map(([b,n])=>`<button data-a="kit:${k^b}" class="${k&b?"on":""}" aria-pressed="${!!(k&b)}">${n}</button>`).join("")}</div>`};

 /* loose buttons at the cuffs of two suits stuck out like thorns: small separate pieces near the wrist are left out */
 UP.loose=(k,Ls,p,x)=>k!=="f3"&&k!=="wd"?Ls:Ls.map(L=>{const par=new Map,find=a=>{let r=a;while(par.get(r)!==r)r=par.get(r);while(par.get(a)!==r){const n=par.get(a);par.set(a,r);a=n}return r},key=i=>Math.round(p[i*3]*2e3)+"_"+Math.round(p[i*3+1]*2e3)+"_"+Math.round(p[i*3+2]*2e3),V=Array.from(L,key),C=new Map;
  for(const v of V)par.has(v)||par.set(v,v);for(let i=0;i<V.length;i+=3){const a=find(V[i]);par.set(find(V[i+1]),a);par.set(find(V[i+2]),a)}
  for(let i=0;i<V.length;i+=3){const r=find(V[i]),c=C.get(r)||C.set(r,{n:0,x:9,y:9}).get(r);c.n++;for(let j=0;j<3;j++){c.x=Math.min(c.x,Math.abs(p[L[i+j]*3]));c.y=Math.min(c.y,p[L[i+j]*3+1])}}
  const o=[];for(let i=0;i<V.length;i+=3){const c=C.get(find(V[i]));if(x[L[i]*4]===3&&c.n<14&&c.x>.45&&c.y>.96)continue;o.push(L[i],L[i+1],L[i+2])}return new Uint16Array(o)});

 /* ---------- нэгдүгээр биеийн гар: дүрийн өөрийнх нь гар, ханцуй, бээлий ---------- */
 const I16=()=>{const m=new Float64Array(16);m[0]=m[5]=m[10]=m[15]=1;return m},N=["hip","torso","head","uaL","uaR","faL","faR","haL","haR","thL","thR","shL","shR","ftL","ftR"],P={root:I16()};for(const n of N)P[n]=I16();P.L=N.map(n=>P[n]);
 const arms=k=>{const m=U().L1[k];if(m.AG)return m.AG;const bi=m.at.bI.array,bw=m.at.bW.array,ok=i=>{let w=0;for(let j=0;j<4;j++){const b=bi[i*4+j];if(b>2&&b<9||b>14)w+=bw[i*4+j]}return w>225},o=[],L=m.L[0];for(let i=0;i<L.length;i+=3)ok(L[i])&&ok(L[i+1])&&ok(L[i+2])&&o.push(L[i],L[i+1],L[i+2]);
  const g=new B.BufferGeometry;for(const n in m.at)g.setAttribute(n,m.at[n]);g.setIndex(new B.BufferAttribute(new Uint16Array(o),1));g.boundingSphere=new B.Sphere(new B.Vector3,1e5);return m.AG=g};
 let fa=null,gd=0,la=0;const K=1.02,OG=I16(),OM=I16(),unit=I16();Fi(OG,unit,.014,-.072,.03,-Math.PI/2+.12,Math.PI,0);Fi(OM,unit,.012,-.075,.022,Math.PI/2-.2,0,0);
 /* where the hand is when the weapon lies at the origin: the opposite of how the hand holds it */
 const inv=(O,t)=>{const X=[O[0],O[4],O[8]],Y=[O[1],O[5],O[9]],Z=[O[2],O[6],O[10]],v=t.map(q=>q*K);return{w:[0,1,2].map(i=>-(X[i]*v[0]+Y[i]*v[1]+Z[i]*v[2])),d:Y.map(q=>-q),s:Z}},HG=inv(OG,[.014,-.072,.03]),HM=inv(OM,[.012,-.075,.022]);
 const nrm=v=>{const l=1/Math.hypot(...v);return v.map(q=>q*l)},mix3=(a,b,k)=>a.map((q,i)=>q+(b[i]-q)*k),sm=(a,b,x)=>{x=Yt((x-a)/(b-a));return x*x*(3-2*x)};
 /* a thumb across the fist, a thumb around the pistol grip */const thumbs=()=>{fing=1;const Q=U().Qo;Q.fist[0]=[.25,1.15,1.1,1.25];Q.gun[0]=[.6,1.0,.9,.2]};
 /* one arm: w wrist, d where the knuckles point, s where the thumb points, o from the wrist to the shoulder, e elbow side */
 const arm=(l,w,d,s,o,e)=>{const T=P.torso,a=l?.19:-.19;T[0]=T[5]=T[10]=K;T[12]=w[0]+o[0]-a*K;T[13]=w[1]+o[1]-.437*K;T[14]=w[2]+o[2];Wm(P,l?1:0,[...w],nrm(d),e,nrm(s),K)};
 const FA=[0,1].map(l=>{const m=l?-1:1;return{r:{w:[.185*m,-.20,.02],d:[-.20*m,.50,-.84],s:[-.35*m,.45,.80]},g:{w:[.135*m,.035,.005],d:[-.22*m,.62,-.75],s:[-.30*m,.50,.80]},p:{w:[.030*m,.110,-.335],d:[-.06*m,.05,-1],s:[-.62*m,.78,.05]},o:[.13*m,-.36,.30],e:[.9*m,-.6,.1]}});
 UP.fp5=dt=>{const rig=M.rig,h=rig&&rig.h,vm=M.vm;if(!vm)return;const on=!!(h&&vm.visible);if(fa)fa.h.m.visible=on;if(UP.old5)UP.old5(vm.visible&&!h);if(!on)return;
  if(!fa||fa.k!==h.k||fa.S!==h.tx.S){fa&&(vm.remove(fa.h.m),fa.h.free());const q=new(U().nf)(vm,h.k,{S:h.tx.S,m:0});q.g=[arms(h.k)];q.m.geometry=q.g[0];q.m.castShadow=!1;fa={k:h.k,S:h.tx.S,h:q}}
  const H=fa.h;H.uTi.value.copy(h.uTi.value);H.uKt.value.set(h.uKt.value.x,h.uKt.value.y,0,0);
  const c=z.cur,w=nn[c],Q=U().Qo;let ql=Q.grip,qr=Q.gun;const hide=[0,-3,0];
  if(c==="fist"){qr=ql=Q.fist;const f=z.at||Ct.aim||M.time-(z.lp||-9)<1.6?1:0;gd=ce(gd,f,f?14:5,dt);const R1=z.at||0,ext=!z.at||z.pk===3?0:R1<.18?-R1/.18*.25:R1<.42?-.25+1.25*sm(.18,.42,R1):Math.max(0,1-sm(.42,.92,R1));
   for(const l of[0,1]){const F=FA[l],br=Math.sin(M.time*1.7+l)*.003,x=z.at&&(z.pk===1?1:0)===l?ext:0,k=Math.max(0,x);let W=mix3(F.r.w,F.g.w,gd),d=mix3(F.r.d,F.g.d,gd),s=mix3(F.r.s,F.g.s,gd);W=mix3(W,F.p.w,k);d=mix3(d,F.p.d,k);s=mix3(s,F.p.s,k);W[1]+=br-(z.at&&z.pk===3?.10*Math.sin(R1*Math.PI):0);W[2]+=x<0?-x*.16:0;arm(l,W,d,s,mix3(F.o,[F.o[0]*.7,-.20,.44],k),F.e)}}
  else if(w.melee||w.thr){qr=Q.grip;arm(0,HM.w,HM.d,HM.s,[.12,-.24,.36],[.8,-.8,.2]);arm(1,hide,[0,0,-1],[0,1,0],[0,-.4,.2],[-1,-1,0])}
  else{const f=UP.fore[c],r=z.rl||0;arm(0,HG.w,HG.d,HG.s,[.14,-.26,.36],[.7,-.9,.1]);
   let W=f?[f[0]-.004,f[1]-.030,f[2]+.062]:[-.040,-.078,.050],d=f?[.42,.16,-.88]:[.62,.34,-.70],s=f?[-.30,.95,0]:[-.35,.9,.25];
   if(r){/* reloading: down to the magazine, away with the old one, back with the new one, then to the grip */const mg=c==="shotgun"?[.0,-.075,-.20]:f?[-.004,-.20,-.085]:[-.006,-.17,.045],a=sm(0,.14,r)-sm(.84,1,r),b=sm(.20,.34,r)-sm(.46,.66,r);W=mix3(W,mg,a);W[1]-=.30*b;W[0]-=.10*b;W[2]+=.10*b;d=mix3(d,[.45,.65,-.60],a);s=mix3(s,[-.5,.35,-.8],a)}
   arm(1,W,d,s,f?[-.27,-.24,.33]:[-.20,-.24,.37],[-.9,-.7,.1])}
  H.put(P,U().S6,0,0,0,ql,qr,dt,0);H.m.matrixWorld.multiplyMatrices(vm.matrixWorld,H.m.matrix)};

 /* the story film and the old bodies keep the gloves of src/gear.js */
 {const f0=UP.fpv,t0=UP.tick;UP.fpv=em=>{f0(em);const o=[M.vmA,M.vmL,...M.vmF];UP.old5=v=>{for(const m of o)v||(m.visible=!1)}};UP.tick=s=>{t0(s);UP.fp5(s)}}

 /* ---------- «Дүр» цэс: дүрээ шууд харж байгаад сонгоно ---------- */
 const story=()=>zt.mode==="story"&&!M.c30;
 const see=()=>{const p=mt("panel");if(z.car||z.dead||z.tr||M.net.on||M.state!=="pause"){p.classList.remove("see");return}p.classList.add("see");const fp=M.fp,mv=z.mv,sf=M.sf,cd=M.cd,a=z.yaw+.35,wide=innerWidth>innerHeight,sd=wide?-.62:0,D=wide?3.1:4.4,ps=he.position.clone(),qu=he.quaternion.clone(),fv=he.fov;M.fp=0;M.sf=0;z.mv=0;M.cd=3;M.time+=.4;
  he.position.set(z.x+Math.sin(a)*D,z.y+1.35,z.z+Math.cos(a)*D);he.lookAt(z.x+Math.cos(a)*sd,z.y+(wide?.98:.45),z.z-Math.sin(a)*sd);he.fov=42;he.updateProjectionMatrix();he.updateMatrixWorld();
  const cr=md();cr.begin(he.position);tI(.016);cr.end();M.vm.visible=!1;dn.shadowMap.needsUpdate=!0;M.render();M.fp=fp;z.mv=mv;M.sf=sf;M.cd=cd;he.position.copy(ps);he.quaternion.copy(qu);he.fov=fv;he.updateProjectionMatrix();he.updateMatrixWorld()};
 const meTab=()=>{const s=mt("pbody"),draw=()=>{s.innerHTML=`<div class="half" id="me5"><div class="kt5"><button data-a="mk" class="${zt.mk?"on":""}">Маск: ${zt.mk?"өмссөн":"тайлсан"}</button></div>${U().V6(zt)}</div>`;mt("me5").onclick=e=>{const b=e.target.closest("[data-a]");if(!b)return;const[n,v]=b.dataset.a.split(":");Et.ui();if(n==="mk")zt.mk=zt.mk?0:1;else if(n==="ch")zt.ch=v;else zt[n]=+v;n==="cc"&&(zt.kit=UP.kit0()&~1);pn.set("cfg",zt);M.dress();const y=s.scrollTop;draw();s.scrollTop=y;see();if(n==="ch"){const again=()=>i0==="me"&&!mt("panel").hidden&&see(),t=M.rig.h&&M.rig.h.tx;t&&t.p&&t.p.then(()=>setTimeout(again,80));setTimeout(again,1500)}}};draw();see()};
 {const m0=UP.menu;UP.menu=()=>{const b=document.querySelector('#panel [data-t="me"]');b&&(b.hidden=story());m0();if(i0==="me"&&!story())meTab()}}
}
