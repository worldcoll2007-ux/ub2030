/* ===== Апп ба онлайны дүрэм (хоёр тоглоомд ижил файл) =====
   UP.play: Google Play-ийн аппаас нээсэн үед 1. Сайтаас нээхэд 0: энэ файл юу ч хийхгүй, сайтын тоглоом яг хэвээрээ.
   Аппад, онлайнд: нэг удаа дүрэм зөвшөөрнө. Тоглогч бүрийн хажууд «⋯»: чат, дууг нь блоклох, мэдээлэх. Хараалын үг ил гарахгүй. ===== */
Object.assign(UP,{rul:f=>f(),pft(){},prow(){},plog(){},psh(){},blk:()=>!1,chin:()=>!0,bev:()=>0,cw:t=>t});
if(UP.play){
 const N=()=>M.net,on=()=>!!(N()&&N().on),G5=UP.ub?"ub":"uy",now=()=>Date.now();
 const SRV=()=>window.__srv||(G5==="ub"&&/^https?:$/.test(location.protocol)?location.origin:"https://ub2030.ub2030.workers.dev");
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==void 0)e.textContent=x;return e};
 {const s=el("style");s.textContent='#rs5{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;padding:calc(10px + var(--st)) calc(12px + var(--sr)) calc(10px + var(--sb)) calc(12px + var(--sl));background:rgba(8,10,14,.74);touch-action:pan-y}#rs5 .c{width:min(580px,100%);max-height:100%;display:flex;flex-direction:column;overflow:hidden;background:#17140f;border:1px solid var(--line);border-radius:14px}#rs5 .sc{overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:15px 18px 12px}#rs5 h3{margin:0 0 8px;font-size:19px;color:var(--bone)}#rs5 p{margin:6px 0;color:var(--dust);line-height:1.4}#rs5 li{margin:0 0 6px;line-height:1.32}#rs5 li b{color:var(--bone)}#rs5 ul{margin:8px 0 4px;padding:0 0 0 18px;color:var(--dust)}#rs5 .bt{display:flex;flex-wrap:wrap;gap:10px;flex:none;padding:11px 18px 13px;border-top:1px solid var(--line)}#rs5 .bt button{padding:11px 16px;font-size:16px;min-height:44px}#rs5 .rz{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-top:10px}#rs5 .rz button{border:1px solid var(--line);border-radius:10px;padding:11px 12px;min-height:44px;text-align:left;color:var(--bone)}#rs5 .rz button:active{background:var(--ochre);color:var(--ink)}.pl .pm5{margin-left:auto;min-width:44px;min-height:36px;border:1px solid var(--line);border-radius:9px;font-size:18px;line-height:1;color:var(--bone)}.pl.bl5 b,.pl.bl5 span{opacity:.45;text-decoration:line-through}.pl .tx5{color:var(--dust);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0;flex:1}.pf5{display:flex;gap:18px;flex-wrap:wrap;margin-top:16px!important}.pf5 button,.pf5 a{color:var(--dust);text-decoration:underline;text-underline-offset:3px;font-size:14px;padding:8px 0;min-height:36px}';document.head.append(s)}

 /* ---------- цонх ---------- */
 const box=el("div");box.id="rs5";box.hidden=!0;document.body.append(box);for(const k of["pointerdown","pointermove","pointerup","touchstart","wheel","keydown"])box.addEventListener(k,e=>e.stopPropagation(),{passive:!0});
 const shut=()=>{box.hidden=!0;box.replaceChildren()},sheet=(t,f)=>{const c=el("div","c"),s=el("div","sc");c.setAttribute("role","dialog");s.append(el("h3","",t));f(s);c.append(s,...s.querySelectorAll(".bt"));box.replaceChildren(c);box.hidden=!1},btn=(t,c,f)=>{const b=el("button",c,t);b.onclick=()=>{Et.ui();f()};return b},row=(...b)=>{const d=el("div","bt");d.append(...b);return d};

 /* ---------- дүрэм ---------- */
 const RU=[["Бие биеэ хүндэл.","Доромжлол, заналхийлэл, ялгаварлал, хараал хориотой."],["Зохисгүй зүйл ярихгүй, илгээхгүй.","Бэлгийн шинжтэй, бодит хүчирхийллийн яриа, зураг хориотой."],["Хувийн мэдээллээ нууцал.","Дугаар, хаяг, нууц үгээ танихгүй хүнд бүү хэл."],["Луйвар, сурталчилгаа хориотой.",""]];
 const rules=(ok,f)=>sheet("Онлайны дүрэм",c=>{const u=el("ul");for(const[a,b]of RU){const l=el("li");l.append(el("b","",a)," "+b);u.append(l)}c.append(u,el("p","","Чат, мессеж, зураг, дуугаар ярихад бүгдэд хамаарна. Дүрэм зөрчсөн хүнийг нэрийнх нь хажуугийн ⋯ товчоор блоклож, мэдээлээрэй."),ok?row(btn("18 нас хүрсэн, зөвшөөрч байна","go",()=>{pn.set("rul",1);shut();f()}),btn("Буцах","go2",shut)):row(btn("Хаах","go",shut)))});
 UP.rul=f=>pn.get("rul")===1?f():rules(1,f);
 UP.pft=K=>{const p=el("p","pf5"),a=el("a","","Нууцлал");a.href="privacy.html";a.target="_blank";a.rel="noopener";p.append(btn("Онлайны дүрэм","",()=>rules(0)),a);K.append(p)};

 /* ---------- хараалын үг ---------- */
 const BAD=(()=>{try{return new RegExp("(^|[^\\p{L}])((?:новш|гичий|янхан|шодой|үтрээ|пизд|нахуй|хуйло|хуйня|бляд|пидар|пидор|ебат|ёбан|novsh|gichii|yanhan|shodoi|utree|pizd|nahui|blyad|pidar|fuck|bitch|cunt|nigg|fagg|asshole|whore|slut|(?:сука|suka|shit)(?!\\p{L}))\\p{L}*)","giu")}catch{return null}})();
 UP.cw=t=>{t=String(t==null?"":t);return BAD?t.replace(BAD,(m,a,b)=>a+b[0]+"***"):t};

 /* ---------- хаах ---------- */
 const S=new Set,Z=new Map(Object.entries(pn.get("blk")||{}).filter(a=>now()-a[1]<2592e6)),nk=n=>n&&n!=="Тоглогч"?String(n).toLowerCase():"",find=p=>typeof p==="string"?(on()&&N().P.get(p)||{i:p,name:""}):p;
 UP.blk=p=>{if(!p||!S.size&&!Z.size)return!1;p=find(p);return S.has(p.i)||Z.has(nk(p.name))};
 const block=(p,v)=>{const k=nk(p.name);if(v){p.i&&S.add(p.i);k&&Z.set(k,now())}else{S.delete(p.i);Z.delete(k)}pn.set("blk",Object.fromEntries([...Z].slice(-60)));ears()};
 const ears=()=>{if(!on()||!N().voice)return;for(const[t,a]of N().voice.au||[]){const b=UP.blk(N().tid.get(t)||"");if(b)a.muted=a.b5=!0;else if(a.b5){a.b5=!1;a.muted=!1}}};setInterval(ears,700);

 /* ---------- чат: сүүлийн мөрүүдийг санаж, мэдээлэхэд хамт явуулна ---------- */
 const LOG=[],put=(p,x)=>{LOG.push({i:p.i||"",name:p.name||"",tx5:String(x).slice(0,90),t:now()});LOG.length>40&&LOG.shift()};
 UP.chin=(p,x)=>{if(UP.blk(p))return!1;put(p,x);return!0};
 UP.bev=(p,e,n)=>{if(e==="c"||e==="pm"){if(UP.blk(p))return 1;put(p,n[0]);if(typeof n[0]==="string")n[0]=UP.cw(n[0]);return 0}return UP.blk(p)&&/^p[hraebiq]$/.test(e)?1:0};

 /* ---------- мэдээлэх ---------- */
 const WHY=["Доромжлол, хараал","Дарамт, заналхийлэл","Бэлгийн шинжтэй зүйл","Хүүхдэд аюултай","Луйвар, сурталчилгаа","Бусад"];
 const send=(p,w)=>{const m=LOG.filter(l=>p.i&&l.i===p.i||!p.i&&l.name===p.name).slice(-4).map(l=>l.tx5);if(p.tx5&&!m.includes(p.tx5))m.push(p.tx5);fetch(SRV()+"/rep",{method:"POST",body:JSON.stringify({g:G5,i:p.i||"",n:p.name||"",w,m})}).then(r=>ne(r.ok?"Мэдээллийг хүлээж авлаа. Баярлалаа.":r.status===429?"Олон мэдээлэл илгээлээ. Түр хүлээгээд дахин оролдоорой.":"Илгээж чадсангүй. Дараа дахин оролдоорой.",4)).catch(()=>ne("Илгээж чадсангүй. Интернэтээ шалгаарай.",4))};
 const why=(p,re)=>sheet("Юу болсон бэ?",c=>{const g=el("div","rz");for(const w of WHY)g.append(btn(w,"",()=>{send(p,w);block(p,1);shut();re&&re()}));c.append(el("p","",`«${p.name}»-ийг мэдээлж, танд блоклоно.`),g,row(btn("Буцах","go2",()=>UP.psh(p,re))))});
 UP.psh=(p,re)=>{p=find(p);const b=UP.blk(p);sheet(UP.cw(p.name)||"Тоглогч",c=>{if(p.tx5)c.append(el("p","","«"+UP.cw(p.tx5)+"»"));c.append(el("p","",b?"Блоклосон. Чат, мессеж, дуу нь танд ирэхгүй байна.":"Блоклобол чат, мессеж, залгах дуудлага, дуу нь танд ирэхгүй."),row(btn(b?"Блокоос гаргах":"Блоклох","go",()=>{block(p,!b);shut();re&&re()}),btn("Мэдээлэх","go2",()=>why(p,re)),btn("Буцах","go2",shut)))})};
 const dots=(r,p,re)=>{const b=btn("⋯","pm5",()=>UP.psh(p,re));b.setAttribute("aria-label",(p.name||"Тоглогч")+": блоклох, мэдээлэх");r.append(b);UP.blk(p)&&r.classList.add("bl5")};
 UP.prow=(r,p,re)=>{r&&dots(r,p,re)};
 UP.plog=(K,re)=>{const l=LOG.filter(m=>now()-m.t<9e5).slice(-6).reverse();if(!l.length)return;K.append(el("h3","","Сүүлийн чат"));for(const m of l){const r=el("div","pl");r.append(el("b","",UP.cw(m.name)),el("span","tx5",UP.cw(m.tx5)));dots(r,m,re);K.append(r)}};

 /* ---------- апп: интернэтгүй нээхэд цагаан хуудас биш, өөрийн хуудас гарна. Сайтаас тоглоход ажиллахгүй ---------- */
 if("serviceWorker"in navigator&&/^https?:$/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
}
