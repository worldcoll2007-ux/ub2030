/* ===== UYANGA upgrade module, stage 2: light, reflections, mud, glass HUD, garage, character, key bindings ===== */
{
 const V3=B.Vector3,cl=(x,a,b)=>x<a?a:x>b?b:x,T1=new V3,T2=new V3,M3=new B.Matrix3;
 const hq=()=>(zt.q==="high"||zt.q==="ultra")&&(!M.gv||M.gv.lv<2)&&(M.pr||1)>.66;

 /* ---------- light scattering, golden grade and wet reflections ---------- */
 UP.post2=(P,r,a,o)=>{const U=P.mF.uniforms;if(!o.depthTexture)return;const S=M.sky,d=S.u.sun.value,e=he.projectionMatrix.elements,n=S.night||0,c=S.cur;
  U.tD.value=o.depthTexture;U.uPj.value.set(1/e[0],1/e[5],he.near,he.far);
  T1.copy(d).transformDirection(he.matrixWorldInverse);const low=Yt((.62-d.y)/.55)*Yt((d.y+.06)*9),clr=1-Yt(c.c*1.1-.12);
  U.uSv.value.set(T1.x,T1.y,-T1.z,low*clr);const s=gt.sc.value,h=gt.skH.value;
  U.uIc.value.set(s.r*.30+h.r*.12,s.g*.24+h.g*.12,s.b*.15+h.b*.14,tt(5.5e-4,2.6e-4,Yt(d.y*2)));
  U.uHz.value.set(h.r,h.g,h.b,(1-n)*7e-5*(1+c.c));U.uGd.value=low*clr*(1-n);
  const wet=gt.wet.value*(1-gt.snow.value)*(UP.sun5===void 0?1:UP.sun5);U.uRf.value=0;
  if(P.r0&&wet>.12&&hq()&&!M.scope){const u=P.mRf.uniforms;u.tD.value=o.depthTexture;u.tC.value=o.texture;u.uPj.value.copy(U.uPj.value);T2.set(0,1,0).transformDirection(he.matrixWorldInverse);u.uUp.value.set(T2.x,T2.y,-T2.z,wet);
   const m=he.matrixWorld.elements,k=2048,w=(v)=>((v%k)+k)%k;u.uWx.value.set(m[0],m[4],-m[8],w(m[12]));u.uWz.value.set(m[2],m[6],-m[10],w(m[14]));u.uTm.value.set(gt.time.value,gt.rain.value,1/r,1/a);u.uS.value.copy(P.uS.value);u.uM.value.copy(P.uM.value);
   P.blit(P.mRf,P.r0);U.tR.value=P.r0.texture;U.uRf.value=1}};

 /* ---------- mud ---------- */
 const tick1=UP.tick;UP.tick=s=>{tick1(s);const me=z.car,rain=gt.rain.value;for(const v of M.near){if(!v.du)continue;const d=v.du,sp=v.speed;let k=0;if(sp>1.5&&!v.air)k=v.pave?.0006*gt.wet.value*sp:(.00035+.0016*gt.wet.value)*sp*(1-gt.snow.value*.7);if(rain>.2)k-=.012*rain;vi(v.x,v.z)>v.y+.25&&(k-=.25);k&&(d.value=cl(d.value+k*s,0,1))}
  me&&gauge(me)};

 /* ---------- speedometer ---------- */
 const NS="http://www.w3.org/2000/svg",sv0=mt("spg"),A0=-130,A1=130,pt=(a,r)=>{const t=(a-90)*Math.PI/180;return[100+Math.cos(t)*r,100+Math.sin(t)*r]},arc=(r,a,b)=>{const p=pt(a,r),q=pt(b,r);return`M${p[0].toFixed(2)} ${p[1].toFixed(2)}A${r} ${r} 0 ${b-a>180?1:0} 1 ${q[0].toFixed(2)} ${q[1].toFixed(2)}`};
 {let t="";for(let i=0;i<=20;i++){const a=A0+(A1-A0)*i/20,m=i%2===0,p=pt(a,86),q=pt(a,m?76:80);t+=`<path d="M${p}L${q}" stroke="${i>16?"#ff6a55":"#fff"}" stroke-opacity="${m?.8:.35}" stroke-width="${m?2:1.2}"/>`;if(i%4===0){const n=pt(a,64);t+=`<text class="gt5" x="${n[0]}" y="${n[1]+3.5}">${i*10}</text>`}}
  sv0.innerHTML=`<circle cx="100" cy="100" r="98" class="bg"/><path d="${arc(92,A0,A1)}" class="tr"/><path id="ga" d="${arc(92,A0,A1)}" pathLength="100" class="ar"/><path d="${arc(52,A0,A1)}" class="tr t2"/><path id="gr" d="${arc(52,A0,A1)}" pathLength="100" class="rp"/>${t}<g id="gn"><path d="M98.4 58L100 17L101.6 58Z"/></g>`}
 const ga=mt("ga"),gr=mt("gr"),gn=mt("gn"),ic=[...document.querySelectorAll("#gic i")];let gs=0,gk="",gt0=0,gm=200;const GI=ss?.075:.034;
 const gauge=c=>{if(M.time-gt0<GI&&M.time>=gt0)return;gt0=M.time;const mxs=c.V.top*3.6>215?400:200;if(mxs!==gm){gm=mxs;document.querySelectorAll("#spg .gt5").forEach((e,i)=>e.textContent=i*gm/5)}const v=cl(c.speed*3.6,0,gm);gs+=(v-gs)*.6;const f=gs/gm,r=cl(c.rpm||0,0,1),k=Math.round(gs)+"|"+(r*30|0);if(k!==gk){gk=k;ga.style.strokeDashoffset=100-f*100;gr.style.strokeDashoffset=100-r*100;gn.setAttribute("transform",`rotate(${(A0+(A1-A0)*f).toFixed(1)} 100 100)`)}
  const I=c._in||{};[M.hl,I.hb,c.fuel<c.V.tank*.14,c.hp<c.V.hp*.35].forEach((x,i)=>{x=!!x;ic[i]._x!==x&&(ic[i]._x=x,ic[i].classList.toggle("on",x))})};

 /* ---------- garage: real models, real cars from the map ---------- */
 const U5=UP.ub,ORDER=["sp1","sp2","sp3","sp4","super","rear","sport","ev","hyb","hyb2","hybw","cross","saloon","suv","sedan","jeep","van","truck","bus","ebus","taxi","police","moto"],PIC={};let sel="sp1",gcol=0,G3=null,angle=0,custom=false;
 const pic=(k,col,rot=0,kit=0)=>{const x4=!!UP.C4[k],id=[k,x4?JSON.stringify(UP.opt4(k)):col,rot,kit].join(":");if(PIC[id])return PIC[id];if(!G3){const S=new B.Scene;S.add(new B.HemisphereLight(0xdfe9ff,0x3a3630,2.2));const a=new B.DirectionalLight(0xfff2dc,4.2);a.position.set(3,5,4);const b=new B.DirectionalLight(0x9fc4ff,1.6);b.position.set(-4,2,-3);S.add(a,b);G3={S,c:new B.PerspectiveCamera(26,1.7,.1,60),t:new B.WebGLRenderTarget(612,360,{samples:4})}}
  const v=new Tc({k,x:0,z:0,r:0,fix:1,c:Array.isArray(col)?col:$m[col]},7000);v.trim=kit;v.du={value:0};v.y=0;v.pitch=v.roll=0;v.wset=1;v.wear=1;v.mesh(G3.S,M.atlas);v.g.position.set(0,0,0);v.g.rotation.set(0,.77+rot*Math.PI/6,0);v.lod(1);v.bl5&&(v.bl5.visible=!1);v.ku&&v.ku.uI.value.set(0,0,1);const un4=x4&&UP.show4(v,G3.S);
  const h=v.V.h,D=Math.max(v.V.len,h*2)*1.43+1.1;G3.c.position.set(0,h*.6+.75,D);G3.c.lookAt(0,h*.47,0);G3.c.updateMatrixWorld();v.g.updateMatrixWorld(!0);
  const vis=[M.sky.sun,M.sky.hemi].map(l=>l.visible),su=dn.shadowMap.needsUpdate,cc=new B.Color;dn.getClearColor(cc);const ca=dn.getClearAlpha();dn.shadowMap.needsUpdate=!1;dn.setRenderTarget(G3.t);dn.setClearColor(0,0);dn.clear();dn.render(G3.S,G3.c);const W=612,H=360,b=new Uint8Array(W*H*4);dn.readRenderTargetPixels(G3.t,0,0,W,H,b);dn.setRenderTarget(null);dn.setClearColor(cc,ca);dn.shadowMap.needsUpdate=su;un4&&un4();v.unmesh(G3.S);
  const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),im=x.createImageData(W,H),L=new Uint8ClampedArray(256);for(let i=0;i<256;i++){const q=i/255;L[i]=255*Math.pow(q*(1.25)/(1+q*.25),1/2.2)}
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){const p=((H-1-j)*W+i)*4,q=(j*W+i)*4;im.data[q]=L[b[p]];im.data[q+1]=L[b[p+1]];im.data[q+2]=L[b[p+2]];im.data[q+3]=b[p+3]}x.putImageData(im,0,0);if(Object.keys(PIC).length>55)delete PIC[Object.keys(PIC)[0]];return PIC[id]=c.toDataURL("image/webp",.91)};
 UP.pic=pic;
 const find=k=>{let b=null,d=1e9;for(const v of M.vehs)if(v.k===k&&!v.dead&&!v.rem&&!v.ai&&!v.law&&v!==z.car&&(!M.free||!v.story)){const q=$hy(v.x-z.x,v.z-z.z);q<d&&(d=q,b=v)}return b&&{v:b,d}};
 const spot=v=>{for(let r=6;r<16;r+=1.5)for(let i=0;i<12;i++){const a=M.yaw+(i&1?1:-1)*Math.ceil(i/2)*.52,x=z.x+Math.sin(a)*r,Z=z.z+Math.cos(a)*r,y=wt(x,Z);if(Math.abs(y-z.y)>1.6||vi(x,Z)>y+.05||M.world.bld(x,Z))continue;const q={x,z:Z};const R=v.V.len/2;let ok=!0;for(const o of[-1,0,1]){q.x=x+Math.sin(M.yaw)*o*R*.7;q.z=Z+Math.cos(M.yaw)*o*R*.7;const sx=q.x,sz=q.z;if(M.world.resolve(q,v.V.hw+.25,y+.3,y+1.5)||q.x!==sx||q.z!==sz){ok=!1;break}}if(!ok)continue;for(const o of M.vehs)if(o!==v&&$hy(o.x-x,o.z-Z)<(o.V.len+v.V.len)/2+.4){ok=!1;break}if(ok)return[x,Z]}return null};
 UP.call=(k,col,kit=0,force=0)=>{if(!M.free||M.c30||M.net.on)return"no";let v=null,d=40;for(const o of M.vehs)if(o.k===k&&!o.rem&&!o.story&&o!==z.car){const q=$hy(o.x-z.x,o.z-z.z);q>d&&(d=q,v=o)}if(!v){const n=find(k);if(!n)return"none";v=n.v}const p=spot(v)||(force?[z.x,z.z]:null);if(!p)return"space";
  v.unmesh(In);v.trim=kit;v.x=p[0];v.z=p[1];v.yaw=M.yaw;v.vx=v.vz=v.vy=0;v.dead=0;v.burn=0;v.wn=0;v.bk=null;v.dhp=null;v.hp=v.V.hp;v.fuel=v.V.tank;v.y=v.settle().y;const t=v.settle();v.pitch=t.p;v.roll=t.r;v.gy=v.y;v.parked=1;v.wset=0;v.du={value:0};v.mk=null;v.dhp=null;v.ap=v.ar=v.st=v.spin=v.si=v.wr=v.tp=v.bp=0;col!=null&&(v.col=$m[col]);return v};
 /* in the city of 2030 a car is bought with the money you earn; in the free zombie mode it simply comes */
 const city=()=>!!M.c30,price=k=>city()&&U5.Zc[k]||0,mny=n=>"₮"+Math.round(n).toLocaleString("en-US"),mine=k=>city()&&M.vehs.find(v=>v.own&&v.k===k&&!v.dead&&!v.rem&&!v.gone)||null;
 const kinds=()=>ORDER.filter(k=>wr[k]&&(price(k)||M.vehs.some(v=>v.k===k&&!v.dead&&!v.ai&&!v.law)));
 const FIX={taxi:1,police:1,ebus:1,amb:1},paints=k=>FIX[k]?[U5.cg(k,0)]:price(k)?(k==="sport"||k==="rear"||k==="super"?[0,1,2,3,4,5,6]:[0,2,3,4,5,6,7,8,9,10,11]).map(i=>U5.cg(k,i)):$m,pidx=(k,i)=>k==="sport"||k==="rear"||k==="super"?i:[0,2,3,4,5,6,7,8,9,10,11][i]||0;
 const kept=v=>{zt.kit5=Object.assign({},zt.kit5);zt.kit5[v.id]=v.trim|0;const l=Object.keys(zt.kit5);l.length>40&&delete zt.kit5[l[0]];pn.set("cfg",zt)};
 const kit6=UP.kit;UP.kit=v=>{if(v.trim===void 0&&v.own&&zt.kit5&&zt.kit5[v.id]!==void 0)v.trim=zt.kit5[v.id];kit6(v)};
 const buy=(k,i,kit)=>{const c=M.c30,s=U5.ce(z.x,z.z,{},5);if(z.car){ne("Эхлээд машинаасаа буу",3);return}if(z.ug||z.cb||s.d>90||s.j===void 0){ne("Ойр зам алга. Гудамж руу гар.",3.5);return}if(!c.pay(price(k)))return;
  const n=U5.vs.indexOf(k),q=UP.C4[k]?0:pidx(k,i),v=M.trf.make(n,q,U5.xu(n,q,Math.random()*65e3|0));v.x=z.x;v.z=z.z;v.y=null;v.fuel=v.V.tank;v.hp=v.V.hp;v.parked=1;v.own=1;v.trim=kit;kept(v);v.du?v.du.value=0:v.du={value:0};v.g&&v.unmesh(In);M.vehs.push(v);M.vreg(v,1);M.ph.bring(v,0);M.mycar=v;c.h.save();ne(`${v.V.n} чинийх боллоо. Замын хажууд ирлээ.`,4);return v};
 const carTab=()=>{const s=mt("pbody"),free=M.free&&!city()&&!M.net.on,KIND=kinds();KIND.includes(sel)||(sel=KIND[0]);const bar=(t,x)=>`<div class="sbar"><small>${t}</small><u><i style="width:${(cl(x,0,1)*100).toFixed(0)}%"></i></u></div>`,P=paints(sel);gcol=Math.min(gcol,P.length-1);
  const V=wr[sel],near=find(sel),my=mine(sel),pr=price(sel),far=near&&(near.d>950?(near.d/1e3).toFixed(1)+" км":Math.round(near.d)+" м"),kit=()=>my?my.trim|0:custom?UP.kitType(sel):0;
  const act=free?"Машин дуудах":my?z.car===my?"Чи одоо үүнд сууж байна":"Машинаа дуудах · "+mny(5e3):pr?"Авах · "+mny(pr):near?"Зурагт тэмдэглэх · "+far:"Ойролцоо алга";
  s.innerHTML=`<div class="gar"><div class="gv"><img alt="${V.n}" id="gimg" draggable="false"><div id="turncar"><button id="gleft" aria-label="Зүүн эргүүлэх">‹</button><button id="gright" aria-label="Баруун эргүүлэх">›</button></div><div class="gn"><h2>${V.n}${my?' <small class="own5">миний</small>':""}</h2><p>${Math.round(V.top*3.6)} км/ц · ${Math.round(V.pow*1.36)} морины хүч · ${V.st&&V.st.length||V.seats||2} суудал</p></div>${V.x4?UP.pick4(sel):V.bike||P.length<2||my?"":`<div class="sw" id="gsw">${P.map((c,i)=>`<button aria-label="Өнгө ${i+1}" data-i="${i}" class="${i===gcol?"on":""}" style="background:#${new B.Color(...c).getHexString()}"></button>`).join("")}</div>`}</div><div class="gs">${bar("Хурд",V.top/97)}${bar("Хөдөлгүүр",Math.pow(V.pow/V.mass/.30,.6))}${bar("Бартаат зам",V.off)}${bar("Бат бөх",V.hp/460)}<button class="go${!free&&!my&&pr&&M.c30.cash<pr?" poor5":""}" id="gcall">${act}</button><div class="g2b"><button class="go2" id="trim"${sel==="ebus"||sel==="amb"?" hidden":""}>${V.x4?"LED: "+["унтраалттай","бүдэг","тод"][Math.round(UP.opt4(sel).p*2)]:kit()?(V.bike?"Ачааны хайрцаг":UP.kitType(sel)===2?"Спорт тоноглол":"Аяллын тоноглол"):"Тоноглол нэмэх"}${V.x4?"":" ⇄"}</button>${!free&&near&&(my||pr)?`<button class="go2" id="gmark">Зурагт · ${far}</button>`:""}</div><p class="nt">${free?"Дүүрэн түлштэй, засвартай ирнэ.":city()?"Мөнгө: "+mny(M.c30.cash)+". Авсан машин тань хамгийн ойрын зам дээр ирнэ.":"Түүхтэй горимд ба найзуудтай үед машинаа өөрөө олно."}</p></div></div><div class="gl" id="gl">${KIND.map(k=>`<button data-k="${k}" class="${k===sel?"on":""}"><img alt="" data-p="${k}"><span>${mine(k)?"★ ":""}${wr[k].n}</span></button>`).join("")}</div>`;
  const car=mt("gimg"),turn=d=>{angle=(angle+d+12)%12;car.src=pic(sel,my&&!V.x4?my.col:P[gcol],angle,V.x4?0:kit())};
  turn(0);mt("gleft").onclick=()=>turn(-1);mt("gright").onclick=()=>turn(1);
  let dx=null;car.onpointerdown=e=>{dx=e.clientX;car.setPointerCapture(e.pointerId)};
  car.onpointermove=e=>{if(dx!=null&&Math.abs(e.clientX-dx)>32){turn(Math.sign(e.clientX-dx));dx=e.clientX}};
  car.onpointerup=car.onpointercancel=()=>dx=null;
  const again=()=>{const l=mt("gl").scrollLeft;carTab();mt("gl").scrollLeft=l},mark=()=>{M.wp={x:near.v.x,z:near.v.z};ne("Зурагт тэмдэглэлээ",2.5);Wc()};
  V.x4&&UP.bind4(s,sel,carTab);mt("trim").onclick=()=>{Et.ui();if(V.x4)UP.set4(sel,{p:(Math.round(UP.opt4(sel).p*2)+1)%3/2});else if(my){my.trim=my.trim?0:UP.kitType(sel);kept(my);my!==z.car&&my.unmesh(In)}else custom=!custom;again()};
  for(const b of s.querySelectorAll("#gl button"))b.onclick=()=>{Et.ui();sel=b.dataset.k;again()};const sw=mt("gsw");if(sw)for(const b of sw.children)b.onclick=()=>{Et.ui();gcol=+b.dataset.i;again()};
  mt("gmark")&&(mt("gmark").onclick=mark);
  mt("gcall").onclick=()=>{if(free){const r=UP.call(sel,P===$m?gcol:null,custom?UP.kitType(sel):0);if(typeof r==="string"){ne({no:"Энэ горимд машин дуудахгүй",none:"Ийм машин олдсонгүй",space:"Энд машин багтахгүй. Задгай газар оч."}[r],3)}else ne(`${r.V.n} ирлээ`,3);Wc()}
   else if(my){if(my===z.car)return;Wc();M.ph.bring(my,5e3)}else if(pr){if(M.c30.cash<pr){Et.dry&&Et.dry();ne(`Мөнгө хүрэхгүй: ${mny(pr-M.c30.cash)} дутуу. Ажил хийж мөнгө ол.`,3.5);return}Wc();buy(sel,gcol,custom?UP.kitType(sel):0)}else if(near)mark()};
  const im=[...s.querySelectorAll("[data-p]")];let i=0;const nx=()=>{const e=im[i++];if(!e||!e.isConnected)return;const k=e.dataset.p,m=mine(k),l=paints(k);e.src=pic(k,m&&!wr[k].x4?m.col:l[Math.min(l.length-1,k==="sport"?5:k==="rear"?3:k==="super"?0:4)]);setTimeout(nx,28)};nx()};

 /* ---------- key bindings ---------- */
 const ACT=[["KeyW","Урагш, хаз"],["KeyS","Арагш, тоормос"],["KeyA","Зүүн"],["KeyD","Баруун"],["Space","Үсрэх, гар тоормос"],["ShiftLeft","Гүйх, нитро"],["KeyC","Бөхийх, баруун дохио"],["KeyE","Ашиглах, машинд суух"],["KeyX","Машинаас буух"],["KeyR","Цэнэглэх"],["KeyQ","Зэвсэг солих"],["KeyF","Гэрэл"],["KeyV","Камер"],["KeyZ","Зүүн дохио"],["KeyT","Аваарын дохио"],["KeyB","Арагш харах"],["KeyG","Дохио зангаа, ажил"],["KeyP","Утас"],["KeyN","Хөгжим"],["KeyH","Дуут дохио"],["KeyL","LED гэрэл"],["Tab","Цүнх"],["KeyM","Зураг"]];
 const nm=c=>({Space:"Space",ShiftLeft:"Shift",ShiftRight:"R Shift",ControlLeft:"Ctrl",AltLeft:"Alt",Tab:"Tab"}[c]||c.replace(/^Key|^Digit/,"").replace("Arrow","")),km=()=>zt.keys||{};let wait=null,inv={};
 const reinv=()=>{inv={};const k=km();for(const [a] of ACT){const c=k[a];c&&c!==a&&(inv[c]=a)}for(const [a] of ACT)k[a]&&k[a]!==a&&!inv[a]&&(inv[a]="None")};reinv();
 const remap=e=>{if(e._up||e.isTrusted===!1&&e.up2)return;if(wait&&e.type==="keydown"){e.preventDefault();e.stopImmediatePropagation();if(e.code!=="Escape"){const k={...km()},old=k[wait]||wait;for(const [a] of ACT)if(a!==wait&&(k[a]||a)===e.code)k[a]=old;k[wait]=e.code;zt.keys=k;pn.set("cfg",zt);reinv()}wait=null;keyRows();return}
  if(/INPUT|TEXTAREA|SELECT/.test(e.target&&e.target.tagName||""))return;const c=inv[e.code];if(!c)return;e.stopImmediatePropagation();e.preventDefault();if(c==="None")return;const n=new KeyboardEvent(e.type,{code:c,key:e.key,repeat:e.repeat,bubbles:!0,cancelable:!0});n.up2=1;(e.target||document.body).dispatchEvent(n)};
 UP.remap=remap;
 const keyRows=()=>{const b=mt("krows");if(!b)return;const k=km();b.innerHTML=ACT.map(([a,t])=>`<button class="kr" data-a="${a}"><span>${t}</span><kbd>${wait===a?"…":nm(k[a]||a)}</kbd></button>`).join("")+`<button class="kr" id="kdef"><span>Анхны тохиргоо</span><kbd>↺</kbd></button>`;for(const e of b.querySelectorAll("[data-a]"))e.onclick=()=>{wait=e.dataset.a;keyRows()};mt("kdef").onclick=()=>{zt.keys=null;pn.set("cfg",zt);reinv();keyRows()}};

 const menu1=UP.menu;UP.menu=()=>{mt("panel").classList.remove("see");wait=null;if(i0==="cars")return carTab();menu1();if(!ss&&mt("m1")&&!mt("krows")){mt("pbody").insertAdjacentHTML("beforeend",'<h3>Товчлуур <small>дараад шинэ товчоо сонго</small></h3><div id="krows"></div>');keyRows()}};
}
