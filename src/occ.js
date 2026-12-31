/* ===== Гацалт: цаана нь нуугдсан байшин, газар, замыг зурахгүй =====
   Хөдөлдөггүй том хэсэг бүр (70 м-ээс цааш) «ядаж нэг цэг нь харагдаж байна уу?» гэж дэлгэцийн картаас асууна.
   Харагдахгүй бол дараагийн асуулт хүртэл зурахгүй. Хотын гудамжинд зурах зүйлийн талаас илүү нь ийм байдаг. */
{
 const O=UP.occ={on:1,F:0,E:0,v:0,hid:0,ask:0},P=new B.Vector3(1e9,0,0),V=new B.Vector3,pool=[],NR=70;let gl=null,TG=0,AV=0,RS=0,n0=-1,PX=0,PY=0,PZ=0;
 const before=function(r,s,c){const q=this.q5;q.b0&&q.b0.apply(this,arguments);if(!q.w||c!==he||!O.on)return;q.w=0;q.a=O.F;q.q=pool.pop()||gl.createQuery();gl.beginQuery(TG,q.q);q.o=1;O.ask++},after=function(){const q=this.q5;if(q.o){q.o=0;gl.endQuery(TG)}q.a0&&q.a0.apply(this,arguments)};
 /* энэ кадрт зурах уу: хүрээнд орсон хэсэг бүрд дуудагдана */
 const test=function(c){if(c!==he||!O.on||!gl)return!0;const q=this.q5,F=O.F,g=this.geometry;if(q.g!==g){q.g=g;g.boundingSphere||g.computeBoundingSphere();V.copy(g.boundingSphere.center).applyMatrix4(this.matrixWorld);q.x=V.x;q.y=V.y;q.z=V.z;q.r=g.boundingSphere.radius;q.v=1}
  const x=q.x-PX,y=q.y-PY,z=q.z-PZ,d=Math.sqrt(x*x+y*y+z*z)-q.r;if(q.q&&gl.getQueryParameter(q.q,AV)){q.v=gl.getQueryParameter(q.q,RS)?1:0;pool.push(q.q);q.q=null}
  /* дөнгөж хүрээнд орж ирсэн, эсвэл камер үсэрсэн: эхлээд зурна */
  const back=q.s<F-1||q.e!==O.E;q.s=F;q.e=O.E;if(d<NR){q.v=1;if(q.t)this.renderOrder=0;return!0}if(q.t)this.renderOrder=1;if(back)q.v=1;
  if(q.v){if(!q.q&&(back||F-q.a>10))q.w=1;return!0}
  if(!q.q&&F-q.a>=(d<260?2:d<700?mi(5,O.M):O.M)+q.j){q.w=1;return!0}O.hid++;return!1};
 const add=o=>{o.q5={g:null,x:0,y:0,z:0,r:0,v:1,q:null,a:-99,s:-9,e:-1,w:0,o:0,j:o.id%3,t:!o.material.transparent&&o.renderOrder===0,b0:Object.prototype.hasOwnProperty.call(o,"onBeforeRender")?o.onBeforeRender:null,a0:Object.prototype.hasOwnProperty.call(o,"onAfterRender")?o.onAfterRender:null};o.onBeforeRender=before;o.onAfterRender=after;o.oq=test};
 const mi=Math.min,scan=()=>{const l=In.children;n0=l.length;for(let i=l.length;i-->0;){const o=l[i];if(o.q5||!o.isMesh||o.matrixAutoUpdate||o.matrixWorldAutoUpdate||!o.frustumCulled||o.isInstancedMesh||o.isSkinnedMesh||!o.geometry||o.geometry.isInstancedBufferGeometry||!o.material||Array.isArray(o.material))continue;add(o)}
  /* метроны гүүр, буудал: бүлэг дотроо, гэхдээ хөдөлдөггүй */const c=M.mtr&&M.mtr.ch;if(c)for(const g of c.values?c.values():Object.values(c)){const q=g&&(g.isObject3D?g:g.o||g.g||g.m);if(!q||!q.isObject3D||q.s5)continue;q.s5=1;q.traverse(o=>{if(o.isMesh&&!o.q5&&!o.matrixAutoUpdate&&o.frustumCulled&&!o.isInstancedMesh&&!Array.isArray(o.material))add(o)})}};
 const r0=M.render;M.render=function(){if(O.on){if(!gl){const g=dn.getContext();if(!g.beginQuery){O.on=0;return r0.apply(this,arguments)}gl=g;TG=g.ANY_SAMPLES_PASSED_CONSERVATIVE;AV=g.QUERY_RESULT_AVAILABLE;RS=g.QUERY_RESULT}
   O.F++;O.hid=O.ask=0;const p=he.position;PX=p.x;PY=p.y;PZ=p.z;const m=P.distanceTo(p);P.copy(p);if(m>6)O.E++;O.v+=(mi(m,2)-O.v)*.15;O.M=O.v>.16?5:O.v>.04?8:15;if(In.children.length!==n0||O.F%30===0)scan()}return r0.apply(this,arguments)};
 /* ---------- өвс: 8 м-ийн нүд бүрд өвс, чулуу байгаа эсэх ---------- */
 const W=32,gk=new Int32Array(W*W).fill(-2147483648),gv=new Uint8Array(W*W);
 UP.gc=(g,x,z,gr,st)=>{const a=x>>3,b=z>>3,i=(b&W-1)*W+(a&W-1),k=a*73856093^b*19349663;if(gk[i]!==k){gk[i]=k;gv[i]=0}gv[i]|=(gr?1:0)|(st?2:0)};
 UP.gp=(g,s,n,x,z)=>{const q=n==="stone"?2:1,a1=x+s-.01>>3,b1=z+s-.01>>3;for(let b=z>>3;b<=b1;b++)for(let a=x>>3;a<=a1;a++){const i=(b&W-1)*W+(a&W-1);if(gk[i]===(a*73856093^b*19349663)&&gv[i]&q)return!0}return!1};
 /* газар нь хараахан зурагдаагүй нүдийг хоосон орхиод, шинэ хэсэг зурагдмагц дахин тойрч асууна */
 UP.gx=(g,t,x,z)=>{const n=g.w.nm;if(!n||n.at(x+.5,z+.5)>=0)return!1;g.mis5=1;const K=-2147483648;if(g.key[t]!==K){g.key[t]=K;const o=t*4,m=g.m;if(m[o]|m[o+1]|m[o+2]){m[o]=m[o+1]=m[o+2]=0;g.pend=(g.pend||0)+1}}return!0};
 UP.gy=g=>{const n=g.w.nm;if(!n||!n.L)return;const l=n.L[0];if(l.n5===void 0){l.n5=0;const st=l.store;l.store=function(){l.n5++;return st.apply(this,arguments)}}if(g.mis5&&g.ring>56&&g.s5!==l.n5){g.s5=l.n5;g.mis5=0;g.ring=0}};
}
