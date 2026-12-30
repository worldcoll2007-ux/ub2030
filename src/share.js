/* ===== What friends see of a car: its colours and kit belong to whoever drove it last; lamps, signals, nitro and smoke go with the driver ===== */
{
 const N=()=>M.net;
 /* how a car looks, as four numbers: body, LED, wheels, LED level; an ordinary car sends -1, paint number, kit */
 const num=h=>parseInt(String(h).slice(1),16)||0,hx=n=>"#"+(n&0xffffff).toString(16).padStart(6,"0");
 const code=v=>{if(v.V.x4){const o=v.o4||UP.opt4(v.k);return[num(o.b),num(o.l),num(o.w),Math.round((o.p??1)*2)]}const i=$m.indexOf(v.col);return[-1,i,v.trim??-1,0]};
 const paint=v=>{if(v.V.x4){UP.look4();return}v.dead||v.tint&&v.tint.value.setRGB(...v.col)};
 const wear=(v,c)=>{v.lk=c.join();if(v.V.x4){if(c[0]<0)return;v.o4={b:hx(c[0]),l:hx(c[1]),w:hx(c[2]),p:It(c[3]|0,0,2)/2};paint(v);return}
  if(c[0]!==-1)return;const col=$m[c[1]|0],t=c[2]<0?void 0:c[2]|0;if(col&&c[1]>=0&&col!==v.col){v.col=col;paint(v)}if(t!==v.trim){v.trim=t;v!==z.car&&v.unmesh(In)}};
 /* sent with the car ten times a second */
 UP.lkOut=code;
 UP.fxOut=v=>{const s=v.V.x4&&!v.air?Math.max(v.skid>.22?Math.min(1,v.skid*1.15):0,(v.ws||0)>9?Math.min(1,v.ws/26):0):0;return(v.nx?1:0)|(v.pop>0?2:0)|(UP.sig&3)<<2|((v.lb||0)>.5?16:0)|((v.lr||0)>.5?32:0)|Math.round(s*15)<<6};
 UP.lkIn=(v,u,p)=>{v.ow=p.i;if(u.length<24)return;const c=[19,20,21,22].map(i=>te(u[i],-1,16777215)|0);c.join()!==v.lk&&wear(v,c);const f=te(u[23],0,1023)|0;v.nx=f&1;if(f&2&&!(v.pop>0))v.pop=.16;v.rs=f>>2&3;v.rb=f&16?1:0;v.rr=f&32?1:0;v.rsl=(f>>6&15)/15;v.rt5=M.time};
 /* the looks of the cars I drove last, for friends who come later or stand beside a parked one */
 let tm=2,due=0;const people=()=>[...N().P.values()].some(p=>!p.bot);
 const tell=()=>{const l=[],me=N().me,lead=N().lead&&N().lead();for(const v of M.vehs)if(v.ow&&(v.ow===me||lead&&!N().P.has(v.ow))){l.push([v.id,...code(v)])}/* at most two cars in one event: the server takes 14 values */for(let i=Math.max(0,l.length-8);i<l.length;i+=2)N().emit("*","lk",...l.slice(i,i+2).flat())};
 const e0=UP.mEv;UP.mEv=(p,e,n)=>{if(e!=="lk")return e0?e0(p,e,n):0;for(let i=0;i+4<n.length;i+=5){const v=M.byId?M.byId(n[i],0):M.vehs[n[i]|0],c=[1,2,3,4].map(k=>te(n[i+k],-1,16777215)|0);if(!v||v===z.car&&!z.seat||v.rem&&v.rem!==p.i)continue;v.ow=p.i;c.join()!==v.lk&&wear(v,c)}return 1};
 const s0=UP.set4;UP.set4=(k,o)=>{s0(k,o);due=.25};
 const t0=UP.tick;UP.tick=s=>{t0(s);const n=N(),c=z.car;if(c&&!z.seat){if(c.ow!==n.me){c.ow=n.me;c.lk=null;if(c.o4){c.o4=null;UP.look4()}}c.rs=c.rsl=c.rb=c.rr=0}
  if(!n.on)return;for(const v of M.vehs)if(v.rt5!==void 0&&v!==c&&M.time-v.rt5>.7){v.rt5=void 0;v.nx=v.rs=v.rb=v.rr=v.rsl=0}
  if(due>0&&(due-=s)<=0)tm=0;if((tm-=s)<0){tm=6;people()&&tell()}};
}
