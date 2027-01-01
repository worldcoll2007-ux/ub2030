/* ===== Бүтэн дэлгэц: Android, iPhone, iPad-д ижил ажилладаг нэг товч (Уянга, УБ 2030 хоёрт нэг файл) =====
   Android, iPad: хөтчийн өөрийнх нь бүтэн дэлгэц, хөндлөн түгжинэ.
   iPhone: Safari веб хуудсанд тийм боломж өгдөггүй. Хөндлөн барьж нэг дээш шудрахад мөр нь алга болдог; дэлгэцэнд нэмсэн дүрсээр нээвэл огт гарахгүй.
   Бүтэн дэлгэцтэй үед товч харагдахгүй, гарсан даруйд буцаад гарч ирнэ. Компьютерт хэвээрээ. ===== */
if(ss){
 const D=document,R=D.documentElement,ua=navigator.userAgent,iph=/iPhone|iPod/.test(ua),ios=iph||/iPad/.test(ua)||/Macintosh/.test(ua);
 /* Messenger, Instagram, TikTok-ийн доторх цонх: бүтэн дэлгэц огт байхгүй */
 const inb=/FBAN|FBAV|FB_IAB|Instagram|MicroMessenger|Line\/|TikTok|musical_ly|BytedanceWebview|Snapchat|; wv\)/.test(ua);
 const inst=navigator.standalone===!0||["fullscreen","standalone"].some(m=>matchMedia(`(display-mode: ${m})`).matches);
 const rq=R.requestFullscreen||R.webkitRequestFullscreen,real=()=>!!(D.fullscreenElement||D.webkitFullscreenElement);
 const rl=D.createElement("i");rl.style.cssText="position:fixed;left:0;top:0;width:0;height:100vh;visibility:hidden;pointer-events:none";D.body.append(rl);
 /* gap: Safari-гийн мөр одоо хэдэн цэг эзэлж байна; rest: дэлгэцийн нарийн талаас хэд дутуу */
 const F=UP.fs={gap:()=>rl.offsetHeight-innerHeight,rest:()=>Math.min(screen.width,screen.height)-innerHeight,wide:()=>innerWidth>innerHeight};
 /* hi: нэг удаа амжилттай болсон үеийн өндөр */
 let hi=0;const full=F.full=()=>real()||inst||iph&&!inb&&F.wide()&&F.gap()<14&&(F.rest()<30||hi>0&&innerHeight>=hi-8);

 const IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5V4h5.5M20 9.5V4h-5.5M4 14.5V20h5.5M20 14.5V20h-5.5"/></svg>',
  SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Хуваалцах"><path d="M12 15V3.5M8 7l4-4 4 4M7 10.5H5.5v10h13v-10H17"/></svg>';
 const st=D.createElement("style");st.textContent=`
#title #fs5{position:absolute;right:calc(18px + var(--sr));top:calc(12px + var(--st));display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;font-size:15px;white-space:nowrap;background:rgba(16,13,10,.5);z-index:2}
#title #fs5.v{padding:0 12px}#title #fs5.v span{display:none}
#fs5 svg{width:20px;height:20px;flex:none}#hud #fs5{pointer-events:auto}#hud #fs5 svg{width:100%;height:100%}#hud #fs5 span,#ar #fs5 span{display:none}
@media (orientation:portrait){#title #fs5{top:calc(34px + var(--st))}}
html.fs6,html.fs7{overflow:visible;height:auto}html.fs6 body,html.fs7 body{overflow:visible;height:calc(100vh + 220px)}html.fs6,html.fs6 body{touch-action:pan-y;overscroll-behavior:auto}
#fs6{position:absolute;left:0;right:0;top:0;height:calc(100vh + 220px);z-index:99;background:rgba(9,8,10,.86);color:#fff;touch-action:pan-y}#fs6 *{touch-action:pan-y}
#fs6>div{position:sticky;top:0;height:100vh;height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;padding:10px 20px;box-sizing:border-box}
#fs6 svg{width:72px;height:72px;animation:fs6 1.25s ease-in-out infinite}#fs6 svg.t{display:none;animation-name:fs6t;animation-duration:2s}@media (orientation:portrait){#fs6 svg{display:none}#fs6 svg.t{display:block}}#fs6 b{font-size:30px;line-height:1.1}#fs6 span{font-size:16px;color:rgba(255,255,255,.82);max-width:40ch}#fs6 p{display:flex;gap:10px;margin:10px 0 0}#fs6 p button{min-height:44px;padding:0 16px;font-size:15px}
@keyframes fs6{0%{transform:translateY(20px);opacity:.25}55%{opacity:1}100%{transform:translateY(-16px);opacity:.15}}@keyframes fs6t{0%,20%{transform:rotate(-90deg)}60%,100%{transform:none}}@media (prefers-reduced-motion:reduce){#fs6 svg{animation:none}}
#fs8{position:fixed;inset:0;z-index:100;background:rgba(9,8,10,.8);color:var(--bone);display:flex;overflow:auto;-webkit-overflow-scrolling:touch;touch-action:pan-y;padding:calc(10px + var(--st)) calc(14px + var(--sr)) calc(10px + var(--sb)) calc(14px + var(--sl))}#fs8[hidden],#fs6[hidden]{display:none}
#fs8>div{margin:auto;width:min(560px,100%);background:#1b1713;border:1px solid var(--line);border-radius:14px;padding:16px 18px;touch-action:pan-y}#fs8 b{display:block;font-size:20px;line-height:1.2;margin:0 0 8px}#fs8 ol{margin:0;padding:0;list-style:none;counter-reset:a}
#fs8 li{counter-increment:a;display:grid;grid-template-columns:28px 1fr;gap:2px 8px;padding:7px 0;font-size:16px;line-height:1.35}#fs8 li::before{content:counter(a);font-weight:800;color:var(--ochre);font-size:18px;grid-row:span 2}#fs8 li svg{display:inline-block;width:20px;height:20px;vertical-align:-4px}#fs8 li small{grid-column:2;color:var(--dust);font-size:14px;line-height:1.35}
#fs8 p{margin:8px 0 0;color:var(--dust);font-size:14px;line-height:1.4}#fs8 .r{display:flex;flex-wrap:wrap;gap:10px;margin-top:12px}#fs8 .r>*{min-height:44px;display:inline-flex;align-items:center;padding:0 16px;font-size:15px;text-decoration:none;color:inherit}#fs8 .r .go{color:#14110d}
@media (max-height:370px){#fs8>div{padding:9px 16px 11px}#fs8 b{font-size:18px;margin-bottom:3px}#fs8 li{padding:4px 0;font-size:15px}#fs8 li small{font-size:13px}#fs8 p{margin-top:4px;font-size:13px}#fs8 .r{margin-top:8px}#fs8 .r>*{min-height:40px}}
#fs9{position:fixed;left:50%;bottom:calc(16px + var(--sb));transform:translateX(-50%);z-index:98;background:rgba(16,13,10,.9);color:#fff;border-radius:12px;padding:10px 16px;font-size:15px;max-width:90vw;text-align:center;pointer-events:none}`;D.head.append(st);
 const mk=(i,h)=>{const e=D.createElement("div");e.id=i;e.hidden=!0;e.innerHTML=h;D.body.append(e);return e};

 /* ---------- Товч: нүүрэнд, тоглоом дотор, заалны тоглолтод ---------- */
 const b=D.createElement("button");b.id="fs5";b.setAttribute("aria-label","Бүтэн дэлгэц");b.innerHTML=IC+"<span>Бүтэн дэлгэц</span>";
 const see=e=>!!e&&!e.hidden&&e.getClientRects().length>0;
 /* тоглоом дотор сул газраа өөрөө олно: бусад товч, даалгаврын бичиг, хурдны заалттай давхцахгүй */
 const spot=h=>{const z=b.offsetWidth,W=innerWidth,R=e=>e.getBoundingClientRect(),q=s=>[...h.querySelectorAll(s)].filter(e=>e!==b&&e.getClientRects().length).map(R).filter(r=>r.width>4);
  const tx=e=>{const g=D.createRange();g.selectNodeContents(e);return g.getBoundingClientRect()};const all=q(".ib,.ab,#mini,.bars,#quest,#boss,#wpn,#speed,#stars,#cash,#rally,#bearing,#m5h,#m5m,#gmh,#joy,#act30,#use").concat([...h.querySelectorAll("#clock,#loc")].map(tx).filter(r=>r.width>4));const free=(x,y)=>x>4&&x+z<W-4&&!all.some(r=>x<r.right+5&&x+z>r.left-5&&y<r.bottom+4&&y+z>r.top-4);
  const ic=q(".tr .ib"),y0=Math.min(...ic.map(r=>r.top)),x1=Math.min(...ic.map(r=>r.left)),[bar]=q(".bars"),[wp]=q("#wpn"),[qu]=q("#quest"),[mi]=q("#mini");if(!ic.length)return;
  const c=[bar&&[bar.right+10,y0],qu&&[qu.right+10,y0],[x1-8-z,y0],wp&&[wp.left-8-z,wp.top],wp&&[wp.left-8-z,wp.top+52],mi&&[mi.left,mi.bottom+8],qu&&[qu.left,qu.bottom+8],mi&&[mi.left,mi.bottom+60]].filter(Boolean).find(c=>free(...c));
  const css=c?`left: ${Math.round(c[0])}px; top: ${Math.round(c[1])}px;`:"display: none;";css===b.style.cssText||(b.style.cssText=css)};
 /* УБ-ын нүүрний дээд мөр дүүрэн тул доод товчнуудын баруун талд; багтахгүй бол бичиггүй, дүрсээрээ */
 let sg="";const side=t=>{const k=[...t.querySelectorAll(".btns button")].filter(e=>e!==b&&e.getClientRects().length);if(!k.length)return;const q=k.map(e=>e.getBoundingClientRect()),rt=innerWidth-Math.min(...q.map(r=>r.left)),now=[innerWidth,innerHeight,rt,...q.map(r=>r.top+r.right)].join();if(sg===now)return;sg=now;
  for(const v of["","v"]){b.className="go2 "+v;const w=b.offsetWidth,hh=b.offsetHeight;for(const r of q){const row=Math.max(...q.filter(o=>Math.abs(o.top-r.top)<10).map(o=>o.right));if(row+8<=rt-w){b.style.cssText=`left:${Math.round(rt-w)}px;top:${Math.round(r.top+(r.height-hh)/2)}px;right:auto`;return}}}
  b.style.cssText=`top:${Math.round(mt("tver").getBoundingClientRect().bottom+6)}px`};
 const put=F.put=()=>{const t=mt("title"),a=mt("ar"),h=mt("hud"),v=mt("tver"),w=full()?0:see(t)?t:see(a)?a.querySelector(".tl"):M.state==="play"&&see(h)?h:0;if(!w){b.parentNode&&b.remove();return}
  if(b.parentNode!==w){b.className=w===h?"ib":w===t?"go2":"";b.style.cssText=sg="";w.append(b)}w===h?spot(h):w===t&&v&&side(t)};
 setInterval(put,400);addEventListener("resize",put);D.addEventListener("fullscreenchange",put);D.addEventListener("webkitfullscreenchange",put);

 /* ---------- iPhone: нэг дээш шудрах ---------- */
 const sw=mk("fs6",'<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21V4M5 11l7-7 7 7"/></svg><svg class="t" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6.5" width="20" height="11" rx="2.2"/><path d="M19 10.5v3"/></svg><b></b><span></span><p><button class="go2" data-f="t">Апп шиг нээх</button><button class="go2" data-f="x">Болих</button></p></div>');
 let on=0,tm=0,ls=0,h0=0;const say=()=>{const w=F.wide();sw.querySelector("b").textContent=w?"Дэлгэцийг дээш шудар":"Утсаа хөндлөн болго";sw.querySelector("span").textContent=w?"Safari-гийн мөр алга болж, тоглоом бүтэн дэлгэцээр гарна.":"Дараа нь дэлгэцийг нэг дээш шудрахад Safari-гийн мөр алга болно."};
 const end=ok=>{if(!on)return;on=0;clearInterval(tm);sw.hidden=!0;R.classList.remove("fs6");R.classList.toggle("fs7",!!ok);ok||window.scrollTo(0,0);dispatchEvent(new Event("resize"));put()};
 const swipe=()=>{if(on)return;on=1;ls=0;h0=F.wide()?innerHeight:0;R.classList.remove("fs7");R.classList.add("fs6");window.scrollTo(0,0);say();sw.hidden=!1;
  /* мөр алга болмогц өөрөө хаагдана; шудраад болохгүй бол нөгөө аргыг нь харуулна */
  tm=setInterval(()=>{say();if(!F.wide()){h0=ls=0;return}if(!h0)h0=innerHeight;if(F.gap()<14&&innerHeight-h0>15)hi=innerHeight;if(full()){end(1);return}if(ls&&performance.now()-ls>1800){end(0);tell()}},120)};
 addEventListener("scroll",()=>{if(on&&window.scrollY>60)ls=performance.now()},{passive:!0});
 sw.addEventListener("click",e=>{const q=e.target.closest("[data-f]");if(!q)return;end(0);q.dataset.f==="t"&&tell()});

 /* мөр алга болсон үед жагсаалт гүйлгэж дуусахад хуудас хөдөлж, мөр буцаж ирэхээс хамгаална */
 if(iph){let tx=0,ty=0;addEventListener("touchstart",e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:!0});addEventListener("touchmove",e=>{if(!R.classList.contains("fs7")||!e.cancelable||e.touches.length>1||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;const dx=e.touches[0].clientX-tx,dy=e.touches[0].clientY-ty;if(Math.abs(dx)>Math.abs(dy))return;
  for(let n=e.target;n&&n!==D.body&&n.nodeType===1;n=n.parentNode){const o=getComputedStyle(n).overflowY;if((o==="auto"||o==="scroll")&&(dy>0?n.scrollTop>0:n.scrollTop+n.clientHeight<n.scrollHeight-1))return}e.preventDefault()},{passive:!1})}

 /* ---------- Заавар: дэлгэцэнд нэмэх, эсвэл Safari, Chrome-оор нээх ---------- */
 const box=mk("fs8","<div></div>"),NM=/^Улаан/.test(D.title)?"УБ 2030":"УЯНГА";
 const li=(t,s)=>`<li><span>${t}</span>${s?`<small>${s}</small>`:""}</li>`,shut='<button class="go2" data-f="x">Хаах</button>';
 const tell=F.tell=()=>{const u=location.href;box.firstChild.innerHTML=inb||!iph?`<b>${ios?"Safari":"Chrome"}-оор нээх хэрэгтэй</b><ol>${li("Энэ цонхны буланд байгаа ⋯ эсвэл ⋮ товчийг дар")}${li(ios?"«Open in Safari» эсвэл «Open in browser» сонго":"«Open in Chrome» эсвэл «Open in browser» сонго")}</ol><p>Messenger, Instagram зэрэг аппын доторх цонх бүтэн дэлгэц дэмждэггүй.</p><div class="r">${ios?"":`<a class="go" href="intent://${esc5(u.replace(/^https?:\/\//,"").split("#")[0])}#Intent;scheme=https;package=com.android.chrome;end">Chrome-оор нээх</a>`}<button class="go2" data-f="c">Хаяг хуулах</button>${shut}</div>`
   :`<b>Огт мөргүй, апп шиг нээх</b><ol>${li(`${SH} «Share» товчийг дар`,"Харагдахгүй бол хаягийн мөрний хажуугийн цэсийн товч дотор бий.")}${li("«Add to Home Screen» сонгоод «Add» дар","«Open as Web App» асаалттай байна.")}${li(`Утасныхаа дэлгэц дээрх ${NM} дүрсээр нээ`)}</ol><p>Safari дээр хадгалсан тоглоом чинь тэнд очихгүй, шинээр эхэлнэ.</p><p>Дүрс нэмэхгүй бол: хаягийн мөрний цэс → «Hide Toolbar».</p><div class="r">${shut}</div>`;box.hidden=!1};
 const esc5=s=>s.replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
 box.addEventListener("click",async e=>{const q=e.target.closest("[data-f]");if(!q){e.target===box&&(box.hidden=!0);return}if(q.dataset.f==="c"){try{await navigator.clipboard.writeText(location.href);q.textContent="Хуулсан"}catch{q.textContent=location.host}return}box.hidden=!0});

 /* ---------- Дарахад ---------- */
 const turn=()=>{try{const o=screen.orientation;o&&o.lock&&o.lock("landscape").catch(()=>{})}catch{}};
 F.go=()=>{if(real()){(D.exitFullscreen||D.webkitExitFullscreen).call(D);return}
  if(rq&&(D.fullscreenEnabled||D.webkitFullscreenEnabled||D.fullscreenEnabled===void 0)){let p;try{p=R.requestFullscreen?R.requestFullscreen({navigationUI:"hide"}):rq.call(R)}catch{tell();return}p&&p.then?p.then(turn,()=>tell()):setTimeout(turn,300);inb&&setTimeout(()=>{real()||tell()},1200);return}
  iph&&!inb?swipe():tell()};
 b.addEventListener("click",e=>{e.stopPropagation();F.go()});

 /* Дүрсээр нээсэн iPhone: хөндлөн нээхэд iOS заримдаа дээд талд хоосон зурвас үлдээдэг, нэг эргүүлэхэд засарна */
 if(inst&&iph){let k=0;const pill=mk("fs9","Дэлгэц дутуу байвал утсаа нэг босгоод буцааж хөндлөн болго.");setInterval(()=>{const bad=F.wide()&&F.rest()>30;if(!bad||k>1){pill.hidden=!0;return}if(pill.hidden){k++;pill.hidden=!1;setTimeout(()=>pill.hidden=!0,6e3)}},2500)}
 put();
}
