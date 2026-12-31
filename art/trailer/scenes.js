// The scenes of the УБ 2030 film. len = frames at 30 a second (60 = one bar of the music); step moves the game and the camera; over draws the words.
(()=>{const G=__G,UP=G.UP,T=window.T,{L,ss,cl,oE,PI}=T,S=T.S,p=G.p,wait=ms=>new Promise(r=>setTimeout(r,ms));
 /* the trains follow the film, not the clock on the wall */
 {const M=G.mtr;M.tick=function(A){this.clk=(this.clk??5000)+A}}
 const V=(k,o)=>UP.set4&&UP.set4(k,o);
 /* a train of line 2 that runs at the point x,z: sets the clock, gives the train */
 const train=(x,z,dir,from=5000)=>{const M=G.mtr;let best=1e9,bc=0;for(let c=from;c<from+900;c+=.5){M.clk=c;M.pre(0);for(const t of M.tr){if(t.L.k!==2||t.d!==dir&&dir||t.st>=0)continue;const i=t.s/10|0,d=Math.hypot(t.L.x[i]-x,t.L.z[i]-z);if(d<best){best=d;bc=c}}}M.clk=bc;M.pre(0);return[bc,best]};
 const tr=(x,z)=>{let b=1e9,r=null;for(const t of G.mtr.tr){if(t.L.k!==2)continue;const i=t.s/10|0,d=Math.hypot(t.L.x[i]-x,t.L.z[i]-z);if(d<b){b=d;r=t}}return r};
 T.train=train;T.tr=tr;
 /* 1 · first light over the city, Bogd Khan mountain behind */
 S.dawn={len:180,init(){T.sky(+(T.at||6.95));T.hide=1;G.filmR=900;if(G.fsh)G.fsh.R=900;T.load(-40,-60,1,120);T.lamps();return[p.y]},step(i,t){const k=i/180,e=ss(0,1,k*.9+.05);const P=[L(-330,-120,e),1300+L(58,96,e),L(-470,-150,e)],Q=[L(120,190,e),1300+L(26,34,e),L(260,1500,e)];T.dir=()=>T.cam(P,Q,L(48,42,k),L(-.02,.012,k));T.step(2)},over(t){T.bars(1);T.fill('#000',1-ss(0,1.1,t));T.calm('УЛААНБААТАР',t-.9,3.1);T.calm('2030',t-4.1,2.2,{sz:230,c:'#fff'})}};
 /* 2 · the metro over the street: it comes at us, then we fly beside it */
 S.metro={len:120,init(){T.sky(9.4);T.hide=1;G.filmR=500;if(G.fsh)G.fsh.R=500;T.load(-60,190,1.5,20);T.lamps();return train(-96,+(T.tz||168),-1)},step(i,t){T.step(2);const e=ss(0,1,i/120);const Y=p.y;T.dir=()=>T.cam([L(-68,-73,e),Y+L(11.5,14.5,e),L(112,92,e)],[-97,Y+L(10.5,9,e),L(172,190,e)],L(56,50,e));T.dir();const q=tr(-96,150);if(q&&!T.mk&&i>2){const j=q.s/10|0;if(Math.abs(q.L.z[j]-100)<14){T.mk=1;T.mark('pass',i)}}},over(t){T.shade(.4);T.title('МЕТРО',t-.05,3.85,{sub:'Замын дээгүүр ч, газар доогуур ч'});T.fill('#fff',.5-t*5)},done(){T.mk=0}};
 /* a point inside car k of the train t: a across, h up, b along */
 const inCar=(t,k,a,h,b)=>{const d=T.dc=T.dc||{};G.mtr.car(t,k,d);const s=Math.sin(d.yaw),c=Math.cos(d.yaw);return[d.x-a*c+b*s,d.y+h+(d.p||0)*b,d.z+a*s+b*c]};
 T.inCar=inCar;
 const ride=async(st,hour,run=14)=>{const M=G.mtr,q=M.L[2].st[st];T.sky(hour);M.jump(q,1);await wait(2600);for(let i=0;i<20;i++)G.step(1/30);let ok=0;for(let c=5000;c<6200&&!ok;c+=1){M.clk=c;M.pre(0);const t=M.open(q);if(t&&t.left>3){M.getOn(t);ok=c}}for(let i=0;i<run*30;i++)G.step(1/30);return[ok,!!p.tr,p.tr&&p.tr.c]};
 T.ride=ride;
 /* 3 · inside the train, the city goes by */
 S.mcar={len:60,async init(){T.hide=0;return ride(3,9.6,+(T.rs||24))},step(i,t){T.step(2);const q=p.tr,k=i/60;if(!q)return;const m=G.mtr.tr.find(r=>r.L===q.L&&r.k===q.k);T.dir=()=>T.cam(inCar(m,q.c,L(.55,.35,k),1.62,L(-6.4,-5.0,k)),inCar(m,q.c,-.35,1.2,4),66);T.dir()},over(t){T.fill('#fff',.45-t*5)},done(){p.tr=null;p.mt=null;p.at=null;G.acts.stop&&G.acts.stop();document.body.classList.remove('ride')}};
 /* 9 · the park at night: the wheel, then the city from its cabin */
 S.park={len:120,init(){T.sky(21.2);T.hide=1;G.filmR=330;T.load(170,985,2);T.lamps();return[p.y]},step(i,t){T.step(2);const k=i/120,Y=p.y;T.dir=()=>T.cam([L(178,186,k),Y+L(1.6,3.2,k),L(1002,1000,k)],[238,Y+L(17,20,k),985],L(58,52,k));T.dir()},over(t){T.shade(.45);T.title('ХҮҮХДИЙН ПАРК',t-.05,3.85,{vs:'ХҮҮХДИЙН\nПАРК',sub:'Том хүрд, галт тэрэг, тойруулга',ac:'#ff5fb0'});T.fill('#fff',.5-t*5)}};
})();
