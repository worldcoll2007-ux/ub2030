// Runs inside the game page (УБ 2030): the film camera, the titles and the frame grabber
(()=>{const G=__G,UP=G.UP,c=document.getElementById('c'),PI=Math.PI,cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k,ss=(a,b,x)=>{const t=cl((x-a)/(b-a));return t*t*(3-2*t)};
 const oE=t=>t>=1?1:1-Math.pow(2,-10*t),oB=t=>{const c1=1.70158,q=t-1;return 1+(c1+1)*q*q*q+c1*q*q};
 const T=window.T={cl,L,ss,oE,oB,PI,ev:[],hide:0,dir:null,S:{},sh:0};const hs=(i,s=1)=>{const v=Math.sin(i*127.1+s*311.7)*43758.5453;return v-Math.floor(v)};T.hs=hs;
 T.size=(W,H)=>{T.W=W;T.H=H;T.v=H>W;T.u=T.v?W/1080:H/1080;const o=T.o=document.createElement('canvas');o.width=W;o.height=H;T.x=o.getContext('2d',{alpha:false});T.x.imageSmoothingQuality='high';T.b=document.createElement('canvas')};
 T.fonts=async F=>{for(const[u,r,n,w]of F){const f=new FontFace(n,`url(data:font/woff2;base64,${u})`,{weight:w,unicodeRange:r});await f.load();document.fonts.add(f)}};
 const tk=UP.tick;UP.tick=s=>{tk(s);T.dir&&T.dir(s)};
 /* camera: p from, t to, f vertical angle on a wide screen; on a tall one it is opened up; r tilt */
 T.cam=(p,t,f=50,r=0,C=G.cam)=>{const fv=T.v?2*Math.atan(Math.tan(f*PI/360)*(T.vk||1.62))*180/PI:f,q=T.sh;const w=T.n*1.7||0,sx=q?Math.sin(w*2.1)*q:0,sy=q?Math.sin(w*2.9+1)*q:0;C.position.set(p[0]+sx*.5,p[1]+sy*.5,p[2]);const dx=t[0]-p[0],dz=t[2]-p[2],h=Math.hypot(dx,dz)||1;C.up.set(-dz/h*Math.sin(r),Math.cos(r),dx/h*Math.sin(r));C.lookAt(t[0]+sx,t[1]+sy,t[2]);C.up.set(0,1,0);C.fov=fv;C.aspect=T.W/T.H;C.updateProjectionMatrix();C.updateMatrixWorld()};
 T.fl=(x,z,y)=>G.world.floor(x,z,y);
 T.step=(n=2,k=1)=>{for(let i=0;i<n;i++)G.step(k/60);const p=G.p,e=G.cam.position;if(!p.ug&&!p.cb){G.ter.update(e.x,e.y,e.z,20);G.city.update(e.x,e.z,20)}};
 /* go somewhere and let the town grow around */
 T.load=(x,z,s=1.2,far=0)=>{const p=G.p;p.car=null;p.mt=null;p.tr=null;p.ug=0;p.x=x;p.z=z;p.vx=p.vz=0;G.world.update(x,z,400,1);p.y=G.world.floor(x,z);G.around(x,p.y,z,400);for(let i=0;i<Math.round(s*30);i++)G.step(1/30);G.world.update(x,z,400,1);G.around(x,p.y,z,400);for(let i=0;i<14;i++)G.ter.update(x,p.y+3+far,z,60);for(let i=0;i<(far?40:4);i++)G.city.update(x,z,60)};
 T.lamps=()=>{if(G.lm){G.lm.t=0;G.lm.x=1e9}for(let i=0;i<60;i++)UP.PH.step(.1);if(G.fsh){G.fsh.t=0;G.fsh.dirty=1}};
 T.sky=(t,w='clear',sea='summer')=>{if(G.Season.k!==sea){G.Season.set(sea,1);G.U.snow.value=sea==='winter'?.72:0;for(let i=0;i<30;i++)G.step(1/30)}G.sky.set(w,1e9);Object.assign(G.sky.cur,T.WX[w]||{});G.sky.t=t;T.tm=t;UP.PH.lit.value=t>18||t<1?.55:.2};
 T.WX={clear:{c:.26,f:34e-6,p:0,w:.25,d:1,rain:0,snow:0,dust:0},rain:{c:.95,f:9e-4,p:.65,w:.6,d:.42,rain:1,snow:0,dust:0},snow:{c:.92,f:.0016,p:.8,w:.4,d:.6,rain:0,snow:1,dust:0},cloudy:{c:.72,f:7e-5,p:0,w:.45,d:.62,rain:0,snow:0,dust:0}};
 T.car=(k,x,z,yaw,c=[.6,.12,.1],o={})=>{const v=new G.Veh({k,x,z,r:yaw,fix:1,c},900+G.vehs.length);G.vehs.push(v);v.y=v.settle().y;v.fuel=v.V.tank;v.hp=v.V.hp;Object.assign(v,o);return v};
 T.key=(code,d)=>dispatchEvent(new KeyboardEvent(d?'keydown':'keyup',{code,bubbles:true}));
 T.put=(x,z,yaw)=>{const p=G.p;p.x=x;p.z=z;p.y=T.fl(x,z);p.vx=p.vz=0;if(yaw!==undefined)p.yaw=G.yaw=yaw};
 T.clr=(x,z,r)=>{for(const v of G.vehs)if(v!==T.a&&Math.hypot(v.x-x,v.z-z)<r){v.x+=5000;v.unmesh&&v.g&&v.unmesh(G.sc)}};
 /* nearest road point and its direction: k class at most */
 T.road=(x,z,k=2)=>{const R=G.RD;let b=1e9,bi=0,w=0;for(let i=0;i<R.n;i++){if(R.k[i]>k)continue;for(let j=R.o[i];j<R.o[i+1]-1;j++){const ax=R.p[j*2],az=R.p[j*2+1],bx=R.p[j*2+2]-ax,bz=R.p[j*2+3]-az,t=cl(((x-ax)*bx+(z-az)*bz)/(bx*bx+bz*bz||1)),d=Math.hypot(ax+bx*t-x,az+bz*t-z);if(d<b){b=d;bi=[ax+bx*t,az+bz*t,Math.atan2(bx,bz)];w=R.w[i]}}}return[...bi,w,b]};
 /* ---------- titles: a picture that catches a signal; slices jump, two colours part, then it stands still ---------- */
 const X=()=>T.x,CY='#19e0ff',MG='#ff2f9e';
 const spaced=(x,s,ls)=>{let w=0;for(const ch of s)w+=x.measureText(ch).width+ls;return w-ls};
 const fit=(s,mw,sz,f='UX',k=.02)=>{const x=X();x.font=`900 ${sz}px ${f}`;const w=Math.max(...s.split('\n').map(l=>spaced(x,l,sz*k)));return w>mw?sz*mw/w:sz};
 const word=(x,s,x0,y,ls)=>{for(const ch of s){x.fillText(ch,x0,y);x0+=x.measureText(ch).width+ls}};
 T.title=(s,t,d,o={})=>{if(t<0||t>d)return;const x=X(),W=T.W,H=T.H,u=T.u,v=T.v;if(v&&o.vs)s=o.vs;const lines=s.split('\n'),K=.012,ac=o.ac||CY;const sz=fit(s,(v?.86:o.mw||.62)*W,(o.sz||(v?150:118))*u,'UX',K),lh=sz*1.08,al=o.al||(v?'c':'l'),out=cl((t-(d-.13))/.13),fr=Math.floor(t*30),bw=T.b.width=T.W,bh=T.b.height=Math.ceil(lh*lines.length+sz*.6),b=T.b.getContext('2d'),y0=(v?(o.vy||.17):(o.y||.80))*H-(v?0:(lines.length-1)*lh);
  /* letters on their own sheet */const draw=col=>{b.clearRect(0,0,bw,bh);b.font=`900 ${sz}px UX`;b.textBaseline='alphabetic';b.fillStyle=col;const n=Math.ceil(s.length*cl(t/.20));let k=0;lines.forEach((l,i)=>{const w=spaced(b,l,sz*K),x0=al==='c'?(W-w)/2:W*.058;let cx=x0;for(const ch of l){if(k++<n)b.fillText(ch,cx,sz+i*lh);cx+=b.measureText(ch).width+sz*K}k++})};
  const ty=y0-sz,g=t<.34||out>0&&out<1?(t<.34?1-t/.34:out):(hs(fr>>1,9)>.985?.35:0);x.save();x.globalAlpha=1-out*out;
  draw('rgba(0,0,0,.9)');x.save();x.filter=`blur(${sz*.10}px)`;x.globalAlpha*=.75;x.drawImage(T.b,0,ty+sz*.03);x.restore();
  const put=(col,dx,a,op)=>{draw(col);x.globalCompositeOperation=op;x.globalAlpha=(1-out*out)*a;if(g>.02){const n=9;for(let i=0;i<n;i++){const h=bh/n,j=(hs(i+fr*3,2)-.5)*sz*1.5*g*(hs(i+fr,5)>.45?1:0);x.drawImage(T.b,0,i*h,bw,h+1,dx*g+j,ty+i*h,bw,h+1)}}else x.drawImage(T.b,0,ty);x.globalCompositeOperation='source-over'};
  if(g>.02){put(CY,-sz*.10,.85,'screen');put(MG,sz*.10,.85,'screen')}put(o.c||'#fff',0,1,'source-over');
  /* a thin light line and the small words */const lw=(v?.30:.16)*W*oE(cl((t-.12)/.5)),lx=al==='c'?(W-lw)/2:W*.060,ly=y0+(lines.length-1)*lh+sz*.34;x.globalAlpha=1-out;x.shadowColor=ac;x.shadowBlur=18*u;x.fillStyle=ac;x.fillRect(lx,ly,lw,5*u);x.shadowBlur=0;
  if(o.sub){const q=cl((t-.26)/.35);if(q>0){const z2=fit(o.sub,(v?.84:.62)*W,(v?46:36)*u,'UT',.05);x.font=`800 ${z2}px UT`;x.textBaseline='alphabetic';const w=spaced(x,o.sub,z2*.05),x0=al==='c'?(W-w)/2:W*.060;x.globalAlpha=(1-out)*q;x.shadowColor='rgba(0,0,0,.85)';x.shadowBlur=z2*.45;x.fillStyle='#fff';word(x,o.sub,x0+(1-oE(q))*30*u,ly+z2*1.65,z2*.05);x.shadowBlur=0}}x.restore()};
 /* quiet film words in the middle */
 T.calm=(s,t,d,o={})=>{if(t<0||t>d)return;const x=X(),W=T.W,H=T.H,u=T.u,v=T.v,a=ss(0,.6,t)*(1-ss(d-.4,d,t)),lines=(v&&o.vs||s).split('\n'),k=.10+.05*t,sz=fit(lines.join('\n'),.80*W,(o.sz||(v?118:104))*u,'UX',k);x.save();x.globalAlpha=a;x.textBaseline='alphabetic';x.font=`900 ${sz}px UX`;x.fillStyle=o.c||'#fff';x.shadowColor='rgba(0,0,0,.65)';x.shadowBlur=sz*.35;lines.forEach((l,i)=>{const w=spaced(x,l,sz*k);word(x,l,(W-w)/2,(o.y||.54)*H+(i-(lines.length-1)/2)*sz*1.15,sz*k)});x.restore()};
 T.fill=(c,a)=>{if(a<=0)return;const x=X();x.save();x.globalAlpha=cl(a);x.fillStyle=c;x.fillRect(0,0,T.W,T.H);x.restore()};
 T.bars=k=>{if(k<=0||T.v)return;const x=X(),h=T.H*.115*k;x.fillStyle='#000';x.fillRect(0,0,T.W,h);x.fillRect(0,T.H-h,T.W,h)};
 T.shade=(a=.5)=>{const x=X(),g=x.createLinearGradient(0,T.v?0:T.H,0,T.v?T.H*.42:T.H*.45);g.addColorStop(0,`rgba(3,6,14,${a})`);g.addColorStop(1,'rgba(3,6,14,0)');x.fillStyle=g;x.fillRect(0,0,T.W,T.H)};
 /* one picture: the game, then the titles */
 T.shoot=(n,i,q=.94)=>{const s=T.S[n];T.n=i;T.i=i;const t=i/30;s.step(i,t);if(T.hide){G.rig.g.visible=false;G.vm.visible=false}G.render();const x=T.x;const z=s.zoom?s.zoom(t):1;if(z!==1){const w=T.W*z,h=T.H*z;x.drawImage(c,(T.W-w)/2,(T.H-h)/2,w,h)}else x.drawImage(c,0,0,T.W,T.H);s.over&&s.over(t,s.len/30);return T.o.toDataURL('image/jpeg',q)};
 T.mark=(k,o)=>T.ev.push([T.cur,T.i/30,k,o]);
 const st=document.createElement('style');st.textContent='#hud,#msg,#big{display:none!important}';document.head.append(st);
 T.off=()=>{const p=G.p;p.w={};p.cur='fist';p.hp=100};T.off();
 /* every frame is a picture of its own: nothing may be skipped and appear late */
 if(G.UP.occ)G.UP.occ.on=0;
})();
