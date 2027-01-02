/* ===== Гэрэл: эргэн тойрны тусгал, тэнгэрийн сүүдэр =====
   Эргэн тойрны газар, байшинг дээрээс нь жижиг зураг болгож авна (өнгө + өндөр). Түүгээр нь:
   - хоёр байшингийн хооронд, ханын ёроол, модны доор зөөлөн харанхуйлна (тэнгэр бага харагддаг газар)
   - нартай зүлэг, зам, ханын өнгө хажуугийнхаа хананд, хүнд, машинд тусна
   Зураг нь хэдэн секунд тутам, нэг кадрт хэдхэн хэсгээр шинэчлэгддэг тул гацаахгүй. */
{
 const L5=UP.li={on:1,k:0,amb:1,busy:0,n:0},WD=UP.liW||192,N=ss?384:512,HC=UP.liH||90,V5=new B.Vector3;let gl=null,F=null,K=null,cam=null,S2=null,jobs=null,at=null,next=null,t0=-99,cl=new B.Color,drew=0;
 const P5={fs:`uniform sampler2D tC,tD;uniform vec4 uQ;out vec4 o;void main(){vec2 u=vec2(v.x,1.-v.y);vec3 c=texture(tC,u).rgb;if(!(c.r+c.g+c.b>=0.))c=vec3(0.);float d=texture(tD,u).x;o=vec4(min(c,vec3(3.)),d>.9999?uQ.z:uQ.x-d*uQ.y);}`,uniforms:{tC:{value:null},tD:{value:null},uQ:{value:new B.Vector4}},defines:{},p:new Map};
 const mk=()=>{const o={depthBuffer:!1,type:B.HalfFloatType,format:B.RGBAFormat,minFilter:B.LinearMipmapLinearFilter,magFilter:B.LinearFilter,generateMipmaps:!0},m=()=>{const r=new B.WebGLRenderTarget(N,N,o);r.texture.colorSpace=B.NoColorSpace;return r};
  const d=new B.DepthTexture(N,N,B.UnsignedIntType);d.minFilter=d.magFilter=B.NearestFilter;const r=new B.WebGLRenderTarget(N,N,{type:B.HalfFloatType,format:B.RGBAFormat,minFilter:B.NearestFilter,magFilter:B.NearestFilter,depthBuffer:!0,depthTexture:d});r.texture.colorSpace=B.NoColorSpace;r.texture.generateMipmaps=!1;
  F={r,a:m(),b:m()};cam=new B.OrthographicCamera(-WD/2,WD/2,WD/2,-WD/2,.5,HC*2+60);cam.up.set(0,0,-1);S2=new B.Scene;S2.matrixAutoUpdate=S2.matrixWorldAutoUpdate=!1};
 /* аль зүйлс орох вэ: хөдөлдөггүй, тунгалаг биш, хүрээнд байгаа нь */
 const pick=(x,z)=>{const o=[],R=WD*.5;for(const m of In.children){if(!m.isMesh||!m.visible||m.isSkinnedMesh||m.name==="grass5"||!m.material||Array.isArray(m.material)||m.material.transparent||m.material.isShaderMaterial||m.matrixAutoUpdate&&!m.isInstancedMesh)continue;const g=m.geometry;if(!g||g.isInstancedBufferGeometry)continue;if(m.isInstancedMesh){if(!m.count||!m.castShadow&&!m.receiveShadow)continue;o.push(m);continue}
   g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;V5.copy(s.center).applyMatrix4(m.matrixWorld);if(Math.abs(V5.x-x)<R+s.radius&&Math.abs(V5.z-z)<R+s.radius)o.push(m)}return o};
 const plan=()=>{const q=WD/N*16,x=Math.round(z.x/q)*q,w=Math.round(z.z/q)*q,y=Math.round(wt(z.x,z.z));next={x:x-WD/2,z:w-WD/2,y};cam.position.set(x,y+HC,w);cam.lookAt(x,y-100,w);cam.updateMatrixWorld();cam.updateProjectionMatrix();lights.length=0;In.traverse(o=>{o.isLight&&lights.push(o)});jobs=pick(x,w);jobs.sort((a,b)=>a.id-b.id);drew=0};
 const tris=m=>{const g=m.geometry;return(g.index?g.index.count:g.attributes.position.count)/3*(m.isInstancedMesh?m.count:1)};
 /* гэрлүүд яг үндсэн зургийнхтай ижил: шэйдэрийг дахин бэлдүүлэхгүй */const lights=[],lit=o=>{for(;o&&o!==In;o=o.parent)if(!o.visible)return!1;return!!o};
 const draw=()=>{const set=lights.filter(lit);let n=0;const lim=ss?60e3:160e3;while(jobs.length&&n<lim&&set.length<60){const m=jobs.pop();if(!m.parent||!m.visible)continue;n+=tris(m);set.push(m)}
  const ac=dn.autoClear,ca=dn.getClearAlpha(),bg=S2.background;dn.getClearColor(cl);S2.children=set;S2.fog=In.fog;const nu=dn.shadowMap.needsUpdate;dn.shadowMap.needsUpdate=!1;dn.setRenderTarget(F.r);dn.autoClear=!1;if(!drew){dn.setClearColor(0,0);dn.clear(!0,!0,!1)}drew=1;
  const oq=[];for(const m of set)if(m.isMesh){oq.push(m,m.frustumCulled,m.renderOrder);m.frustumCulled=!1}
  try{dn.render(S2,cam)}finally{for(let i=0;i<oq.length;i+=3){oq[i].frustumCulled=oq[i+1];oq[i].renderOrder=oq[i+2]}S2.children=[];dn.autoClear=ac;dn.setClearColor(cl,ca);dn.shadowMap.needsUpdate=nu;dn.setRenderTarget(null)}};
 const done=()=>{const P=M.post,u=P5.uniforms,b=F.b;P.vao||(P.vao=gl.createVertexArray());dn.setRenderTarget(b);dn.setRenderTarget(null);gl.bindVertexArray(P.vao);for(const f of[gl.DEPTH_TEST,gl.BLEND,gl.CULL_FACE,gl.SCISSOR_TEST,gl.STENCIL_TEST,gl.SAMPLE_ALPHA_TO_COVERAGE,gl.POLYGON_OFFSET_FILL])gl.disable(f);gl.depthMask(!1);gl.colorMask(!0,!0,!0,!0);u.tC.value=F.r.texture;u.tD.value=F.r.depthTexture;const rg=cam.far-cam.near;/* өндөр: y-ийн суурь цэгээс */u.uQ.value.set(HC-cam.near,rg,0,0);P.blit(P5,b);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,dn.properties.get(b.texture).__webglTexture);gl.generateMipmap(gl.TEXTURE_2D);gl.bindVertexArray(null);dn.resetState();F.b=F.a;F.a=b;at=next;next=null;jobs=null;L5.n++;t0=M.time||0};
 /* хэзээ шинэчлэх вэ: 14 м холдоход, нар хөдлөхөд, эсвэл хэдэн секунд тутам */
 let sx=0,sy=0,sl=0,sh=-1;const need=()=>{if(!at)return!0;const c=at,d=Math.max(Math.abs(c.x+WD/2-z.x),Math.abs(c.z+WD/2-z.z));if(d>(z.car?20:12))return!0;const s=gt.sun.value,l=M.sky.sun.intensity;if(M.time-t0>2&&(Math.abs(s.x-sx)+Math.abs(s.y-sy)>.05||Math.abs(l-sl)>.35||Math.abs((gt.snow.value||0)-sh)>.12))return!0;return M.time-t0>24};
 const r0=M.render;M.render=function(){const P=M.post;M.sky&&!M.sky.l5&&look(M.sky);P&&!P.l5&&grade(P);const ok=L5.on&&P&&P.on&&P.ok&&M.state!=="title"&&M.gv.lv<3;
  if(ok){gl||(gl=dn.getContext());F||mk();if(!jobs&&need()){plan();const s=gt.sun.value;sx=s.x;sy=s.y;sl=M.sky.sun.intensity;sh=gt.snow.value||0}if(jobs){if(jobs.length)draw();else done()}}
  /* дотор байхад (байшин, заал) дээвэр нь дээрээс халхалдаг тул унтраана */
  const inn=M.world.bld(z.x,z.z,z.y)||z.ug||z.cb||z.mt||z.tr||UP.court&&Math.abs(z.x-UP.court.x)<UP.court.hu&&Math.abs(z.z-UP.court.z)<UP.court.hw||UP.AR&&UP.AR.on,to=ok&&at&&!inn?1:0;L5.k+=(to-L5.k)*(at&&L5.n<2?1:.08);if(L5.k<.004)L5.k=0;
  if(gl&&F){gl.activeTexture(gl.TEXTURE15);gl.bindTexture(gl.TEXTURE_2D,at?dn.properties.get(F.a.texture).__webglTexture:null);gl.activeTexture(gl.TEXTURE0);dn.state.activeTexture(gl.TEXTURE0)}return r0.apply(this,arguments)};
 /* зураг бүрийн өмнө биш, шэйдэр солигдох бүрд тоонуудаа өгнө */
 const a4=new Float32Array(4);L5.set=(os,g,c)=>{const m=os.map;if(!m.uG5)return;if(!os.g5){os.g5=1;m.tG5&&g.uniform1i(m.tG5.addr,15)}m.uVi5&&m.uVi5.setValue(g,c.matrixWorld);if(at){a4[0]=at.x;a4[1]=at.z;a4[2]=at.y;a4[3]=L5.k}else a4[3]=0;g.uniform4f(m.uG5.addr,a4[0],a4[1],a4[2],a4[3])};
 /* ---------- нар, тэнгэр, өнгө: нартай үед сүүдэр тод, өнгө баялаг; нар жаргахад ягаан биш, алтлаг ---------- */
 const sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)},mix=(c,r,g,b,k)=>{c.r+=(r-c.r)*k;c.g+=(g-c.g)*k;c.b+=(b-c.b)*k};
 const C5=L5.c=Object.assign({sun:1.42,hemi:.62,low:1.55,sat:1.24,con:.11,ex:.98,glow:2.5,vig:.50,sh:.52},UP.liC);
 const look=sk=>{sk.l5=1;const u0=sk.update;sk.update=function(t,e,n,i,o,r){const q=u0.apply(this,arguments),y=this.u.sun.value.y,v=Math.min(1,Math.max(0,this.cur.c)),cl=(1-sm(.30,.75,v))*(1-(this.cur.dust||0)),d=sm(.02,.34,y),x=sm(.42,.06,y)*sm(-.14,.0,y),H=this.u.hor.value,T=this.u.top.value;
   L5.in=(L5.in||0)+((r?1:0)-(L5.in||0))*.12;const out=1-L5.in;
   if(x>.01){const k=x*(1-v*.6),l=sm(-.16,.02,y);mix(H,1.06*l+.05,.68*l+.06,.34*l+.10,k*.74);mix(T,.095*l+.02,.215*l+.03,.49*l+.07,k*.88);gt.skT.value.copy(T);gt.skH.value.copy(H);this.sc.fog.color.copy(H);if(y>-.04){mix(this.sun.color,1,.66,.38,x*.75);this.sun.intensity*=1+(C5.low-1)*x*cl;const s=this.u.sc.value,a=Math.max(s.r,.001);mix(s,a,a*.66,a*.36,x*.7);mix(gt.sc.value,gt.sc.value.r,gt.sc.value.r*.66,gt.sc.value.r*.36,x*.7)}}
   /* шөнө: тэнгэрийн хаяа хүрэн ягаан биш, гүн хөх */if(C5.nh&&this.night>.2){const k=sm(.2,1,this.night)*(1-v*.5)*.8;mix(H,C5.nh[0],C5.nh[1],C5.nh[2],k);gt.skH.value.copy(H);this.sc.fog.color.copy(H)}
   this.sun.intensity*=1+(C5.sun-1)*d*cl;this.hemi.intensity*=1+(C5.hemi-1)*Math.max(d,x*.6)*cl*out;mix(this.hemi.color,.44,.60,1,.45*d*cl);L5.g={d,x,cl,v,y};return q}};
 const grade=P=>{P.l5=1;const r1=P.render;P.render=function(a,b,n){const g=L5.g;if(g&&n&&a===In&&!(UP.AR&&UP.AR.on)){n.sh=C5.sh;const o=1-(L5.in||0),q=Math.max(g.d,g.x)*(.3+.7*o);n.sat*=1+(C5.sat-1)*(.35+.65*q)*(1-.45*g.v);n.con+=C5.con*(.35+.65*g.cl)*(.3+.7*q);n.glow*=1+(C5.glow-1)*q*(1-.5*g.v);n.th*=1-.10*q;n.vig=C5.vig;n.ex*=C5.ex*(1+.22*g.x*g.cl)*(1-.16*Math.min(1,gt.snow.value||0)*g.d)*(1-.13*g.cl*sm(.35,.85,g.y)*o)*(1+.10*(1-o)*g.d)}return r1.apply(this,arguments)}};
 L5.at=()=>at;L5.rt=()=>F;L5.redo=()=>{at=null;jobs=null};
}
