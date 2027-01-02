/* ===== Өвс: өтгөн, зөөлөн, салхинд давалгаална =====
   Нэг бутлуурт 9 иш (өмнө нь 7), нэг иш 3 гурвалжин (өмнө нь 5). Өвстэй газарт бараг бүх бут харагдана: өмнө нь талыг нь тооцоод зурдаггүй байсан.
   Тиймээс дөрөв дахин өтгөн мөртлөө картад өмнөхөөс хөнгөн. Өнгө нь доорх газартайгаа ижил. */
{
 const rn=s=>()=>{s|=0;s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const tuft=(n,w,far)=>{const p=[],a=[],ix=[],r=rn(far?19:7);for(let i=0;i<n;i++){const g=r()*6.283,c=Math.sqrt(r())*(far?.17:.14),x=Math.cos(g)*c,y=Math.sin(g)*c,f=g+(r()-.5)*2.2,u=.18+r()*.62,d=.50+r()*.62,q=(.0066+r()*.0046)*w,k=p.length/3,m=far?[[0,1]]:[[0,1],[.52,.80]];
   for(const[b,v]of m)for(const s of[-1,1]){p.push(s*q*v,b*d,u*b*b);a.push(x,y,f)}p.push(0,d,u);a.push(x,y,f);if(far)ix.push(k,k+1,k+2);else ix.push(k,k+1,k+2,k+1,k+3,k+2,k+2,k+3,k+4)}return[p,a,ix]};
 const re=(g,D,geo)=>{const n=Math.ceil(g.B*g.B*D),R=rn(g.B*31+n);g.n=n;g.G.forEach((G,i)=>{const s=geo&&geo[i>3?1:0];if(s){G.setAttribute("position",new B.Float32BufferAttribute(s[0],3));G.setAttribute("normal",new B.Float32BufferAttribute(new Float32Array(s[0].length).fill(1),3));G.setAttribute("aC",new B.Float32BufferAttribute(s[1],3));G.setIndex(s[2])}
   const U=new Float32Array(n*4);for(let k=0;k<n;k++){U[k*4]=R()*g.B;U[k*4+1]=R()*g.B;U[k*4+2]=R();U[k*4+3]=R()}G.setAttribute("aI",new B.InstancedBufferAttribute(U,4));G.instanceCount=n})};
 const GU="float gu=textureLod(uG,(w-vec2(uT*5.2,uT*2.1))/71.,1.).g;gu=smoothstep(.44,.72,gu)*(.30+uWd);wd+=vec2(.50,.20)*gu;",MC="{float mc=textureLod(uG,w/97.,0.).g*.5+textureLod(uG,w.yx/410.,0.).g*.5;vC*=.80+.42*smoothstep(.32,.68,mc);vC=mix(vC,vC*vec3(1.16,1.02,.78),smoothstep(.40,.66,n4)*.55);}";
 const sw=(m,key,L)=>{const o=m.onBeforeCompile;m.onBeforeCompile=(h,r)=>{o(h,r);for(const[f,q,b]of L){const s=h[f],a=Array.isArray(q)?q.find(x=>s.includes(x))||q[0]:q;if(s.split(a).length!==2)throw Error("grass "+key+": "+a.slice(0,60));h[f]=s.replace(a,()=>b)}};m.customProgramCacheKey=()=>"g9"+key;m.needsUpdate=!0};
 const wind=["vertexShader","*(.05+uWd*.20);","*(.05+uWd*.20);"+GU],out=["vertexShader","vec3 objectNormal=","if(vis<.5){gl_Position=vec4(2.,2.,2.,1.);return;}vec3 objectNormal="];
 const tr=k=>["fragmentShader","*1.5+.10)*vY",k+"*vY"];
 UP.grs=G5=>{if(!G5||G5.g9)return;G5.g9=1;const b=G5.o.blade,c=G5.o.card;
  re(b,ss?15:18,[tuft(9,1,0),tuft(6,2.15,1)]);
  sw(b.mat,"a",[wind,out,tr("*2.1+.20)"),
   ["vertexShader","dn=mk.r*(.60+.55*gn.y)*uGs.y*(1.-gn.w)","pt=textureLod(uG,w/19.,0.).g,dn=min(1.,mk.r*(1.45+.9*gn.y))*uGs.y*(1.-gn.w)"],
   ["vertexShader",["float ht=(.115+.15*hh)*(.62+.85*gn.y)","float ht=(.15+.21*hh)*(.62+.85*gn.y)"],"float ht=(.070+.095*hh+.15*smoothstep(.50,.80,pt)*hh)*(.72+.75*gn.y)"],
   ["vertexShader","vC*=vec3(1.12,1.07,1.)*mix(.48,1.34,smoothstep(0.,.95,t))*(.82+.40*br);",MC+"vC*=mix(vec3(.56,.62,.52),vec3(1.66,1.56,1.10),smoothstep(0.,1.,t))*(.82+.36*br)*(1.+.22*gu*t);"]]);
  re(c,ss?3.3:4.4);
  sw(c.mat,"b",[wind,out,tr("*2.0+.18)"),
   ["vertexShader","dn=mk.r*(.50+.6*gn.y)*uGs.y*(1.-gn.w)","pt=textureLod(uG,w/19.,0.).g,dn=min(1.,mk.r*(1.15+.8*gn.y))*uGs.y*(1.-gn.w)"],
   ["vertexShader",["float ht=(.20+.17*hh)*(.62+.75*gn.y)","float ht=(.24+.20*hh)*(.62+.75*gn.y)"],"float ht=(.13+.12*hh+.16*smoothstep(.50,.80,pt))*(.72+.65*gn.y)"],
   ["vertexShader","vC*=vec3(1.16,1.10,1.)*mix(.80,1.26,t)*(.88+.28*h1(w*3.1));",MC+"vC*=mix(vec3(.74,.78,.68),vec3(1.52,1.44,1.08),t)*(.86+.30*h1(w*3.1))*(1.+.22*gu*t);"]]);
  G5.quality(G5.k===void 0?M.q.grass:G5.k)};
 const r0=M.render;M.render=function(){UP.grs(M.gra);return r0.apply(this,arguments)};
}
