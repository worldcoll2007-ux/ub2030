/* ===== Гацалтгүй болгох хэсэг (Уянгаас) ===== */
{
 /* Утсан дээр: холын жижиг зүйлсийн зурах дуудлагыг цөөлнө */
 UP.nd=32;UP.fd=120;if(ss){UP.ph=1;UP.nd=24;UP.fd=75}UP.kd=ss?95:170;/* метроны вагон хэдэн метрээс харагдах */UP.mR=ss?900:2600;
 /* шинэ машинуудын шэйдэрийг ачаалах үед бэлдэнэ: тоглож байхад зогсохгүй */
 UP.prep=()=>{const l=M.vehs.filter(v=>v.V.x4).slice(0,4),n=M.vehs.find(v=>sc[v.k]&&!sc[v.k].old&&!sc[v.k].x4&&!v.V.bike);return n?[...l,n]:l};
 UP.warm=()=>{};

 /* ---------- хурд тохируулагч ----------
    Кадр бүрийн хугацааг хэмжинэ. Ганц нэг зогсолтыг тооцохгүй, үргэлжийн удаашралд л буулгана.
    Нягтралыг буулгаад хурдсахгүй бол (зурах зүйл нь олон гэсэн үг) нягтралыг нь буцаагаад, зурах зүйлийг цөөлнө. */
 const D=[],S5={t:0,bad:0,ok:0,tr:null,ng:0,lt:-9,hi:1,up:-9,f:60};UP.gv5=S5;UP.gd=e=>{D.push(e)};
 UP.gov=(av,js)=>{const g=M.gv,n=D.length;if(n<8){D.length=0;return}D.sort((a,b)=>a-b);const m=mn5(n-1,Math.floor(n*.93));let q=0;for(let i=0;i<m;i++)q+=D[i];D.length=0;const f=S5.f=m/q;S5.t++;
  const t=S5.t,W=Math.max(innerWidth,innerHeight),lo=mn5(1,Math.max(.56,(S5.ng?1280:980)/(M.prM*W))),set=p=>{M.pr=p;M.OD()},lv=d=>{const p=M.pr;S5.lt=t;g.lv+=d;M.st.set("gl",[zt.q,g.lv]);M.applyQ();set(p)};
  if(S5.tr){if(--S5.tr.n>0)return;const r=S5.tr;S5.tr=null;const d=S5.d0;if(d&&f<54&&M.pr<=.72*d.p&&f<d.f*1.08){S5.ng=1;S5.nt=t;S5.d0=null;set(Math.max(d.p,.80));if(g.lv<3){lv(1);S5.tr={k:"lv",f,n:3}}return}}
  if(S5.ng&&t-S5.nt>300)S5.ng=0;if(f>56.5)S5.d0=null;
  if(f<54){S5.ok=0;if(f>38&&++S5.bad<2)return;S5.bad=0;if(S5.up>0&&t-S5.up<5)S5.hi=Math.max(lo,M.pr*.95),S5.ht=t;
   const o=Math.max(lo,[.80,.70,.62,0][g.lv]);if(!(js>.70||S5.ng)&&M.pr>o+.01){S5.d0||(S5.d0={p:M.pr,f});S5.tr={k:"pr",f,n:3};set(Math.max(o,M.pr*(f<30?.78:f<44?.86:.93)))}
   else if(g.lv<3&&t-S5.lt>4){if(t-(S5.try??-99)<45)S5.no=g.lv+1;lv(1);S5.tr={k:"lv",f,n:3}}
   else if(M.pr>(S5.ng?.80:lo)+.01)set(Math.max(S5.ng?.80:lo,M.pr*.93))}
  else if(f>56.5){S5.bad=0;S5.ok++;if(S5.ht&&t-S5.ht>70)S5.hi=1,S5.ht=0;if(M.pr<S5.hi-.005){if(S5.ok>3){S5.ok=0;S5.up=t;set(mn5(S5.hi,M.pr*1.07))}}else if(g.lv&&S5.ok>16&&g.lv!==S5.no){S5.ok=0;S5.try=t;lv(-1)}}
  else S5.ok=0};
 const mn5=Math.min;

 /* ---------- газар: алсын хэсгийг дөрөв дахин цөөн гурвалжнаар ---------- */
 let ix=null,tk5=0;UP.thin=()=>{const T5=M.ter;if(!T5||!T5.index||++tk5%12)return;if(!ix){const a=T5.index.array;/* торын хэмжээг дугаараас нь олно */let n=0;while((n+1)*(n+1)*3*2<a.length*1.2&&a[n*6]===n)n++;const N=n,t=[],w=N+1;for(let z=0;z<N;z+=2)for(let x=0;x<N;x+=2){const u=z*w+x,c=u+2,l=u+2*w,h=l+2;t.push(u,l,c,c,l,h)}
    const s=[];for(let i=0;i<=N;i++)s.push(i);for(let i=1;i<=N;i++)s.push(i*w+N);for(let i=N-1;i>=0;i--)s.push(N*w+i);for(let i=N-1;i>=0;i--)s.push(i*w);for(let i=0;i+2<s.length;i+=2){const u=s[i],c=s[i+2],l=w*w+i,h=w*w+i+2;t.push(u,c,l,c,h,l)}ix=new B.BufferAttribute(new Uint16Array(t),1);UP.tn5=[N,a.length/3,t.length/3]}
  const lim=M.gv.lv>1?90:M.gv.lv?180:ss?320:900,px=he.position.x,pz=he.position.z;for(const e of T5.nodes.values()){const m=e&&(e.isMesh?e:e.m||e.mesh);if(!m||!m.isMesh)continue;const b=m.geometry.boundingSphere;if(!b)continue;const d=$hy(m.position.x+b.center.x-px,m.position.z+b.center.z-pz)-b.radius,w=d>lim?ix:T5.index;if(m.geometry.index!==w)m.geometry.setIndex(w)}};
 const r5=M.render;M.render=function(){UP.thin();return r5.apply(this,arguments)};
}
