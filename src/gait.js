/* ---------- гүйлт, сүүдэр, сургуулийн гэрлийн ойлт ---------- */
{
 /* Run cycle of one leg, as fractions of the stride: 0 = heel strike, .30 = toe-off.
    thigh: forward swing, knee: flexion, foot: toe-down pitch relative to the ground (radians). */
 const KEY=[[0,.50,.26,-.10],[.12,.14,.62,0],[.22,-.18,.42,.16],[.31,-.44,.30,.80],[.42,-.36,.98,1.15],[.54,.10,1.78,1.05],[.66,.62,1.92,.70],[.79,.94,1.36,.22],[.90,.78,.56,-.12]];
 const N=96,TB=[1,2,3].map(c=>{const n=KEY.length,at=i=>{const w=Math.floor(i/n),k=KEY[i-w*n];return[k[0]+w,k[c]]},sl=i=>{const a=at(i-1),b=at(i+1);return(b[1]-a[1])/(b[0]-a[0])};
  return Float32Array.from({length:N+1},(_,q)=>{const p=q/N%1;let i=n-1;while(i>0&&KEY[i][0]>p)i--;const a=at(i),b=at(i+1),d=b[0]-a[0],t=(p-a[0])/d,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*d*sl(i)+(3*t2-2*t3)*b[1]+(t3-t2)*d*sl(i+1)})});
 const g={h:0,f:0,u:0,d:0,pl:0,pr:0,v:0},rd=(T,p)=>{p=(p-Math.floor(p))*N;const i=p|0;return T[i]+(T[i+1]-T[i])*(p-i)},TAU=Math.PI*2;
 UP.gait=(a,limp)=>{const p=a/TAU-.375,k=1-limp*.4;g.h=rd(TB[0],p);g.u=rd(TB[1],p);g.pl=rd(TB[2],p);g.f=rd(TB[0],p+.5)*k;g.d=rd(TB[1],p+.5)*k;g.pr=rd(TB[2],p+.5);
  g.v=.852-.030*Math.cos((p-.13)*2*TAU);return g};

 /* The near shadow map now follows every frame. Stale maps made moving cars flicker and left shadows behind the feet. */
 const ft4=new B.Mesh(new B.PlaneGeometry(1,1).rotateX(-Math.PI/2),new B.ShaderMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{k:{value:.5}},
  vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.985;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;uniform float k;void main(){float r=1.-smoothstep(.1,1.,length(v));gl_FragColor=vec4(0.,0.,0.,r*r*k);}"}));
 ft4.renderOrder=2;ft4.frustumCulled=!1;In.add(ft4);
 const near=[];
 UP.pre=()=>{const on=M.state==="play"&&!z.car&&!z.dead&&!M.cl&&!M.fp&&M.rig&&M.rig.g.visible;ft4.visible=!!on;
  if(on){const y=z.on?z.y:M.world.floor(z.x,z.z,z.y),h=Yt(1-(z.y-y)/1.4);ft4.position.set(z.x,y+.025,z.z);ft4.rotation.y=z.yaw;ft4.scale.set(.78,1,.78+.5*Yt(z.mv-.4));ft4.material.uniforms.k.value=.55*h}
  const L=M.world&&M.world.lamps,o=UP.lp.value;let n=0;
  if(L){const c=he.position,e=he.matrixWorld.elements,q=$hy(e[8],e[10])||1,fx=-e[8]/q,fz=-e[10]/q;near.length=0;
   if($hy(L[0][0]-c.x,L[0][2]-c.z)<70)for(const l of L){const up=l[1]-c.y;if(up<-.6||up>4.6)continue;const dx=l[0]-c.x,dz=l[2]-c.z,f=dx*fx+dz*fz;if(f>-1&&f<26)near.push([f*.45+Math.abs(dx*fz-dz*fx)*2,l])}
   near.sort((a,b)=>a[0]-b[0]);for(;n<6&&n<near.length;n++){const l=near[n][1];o[n*4]=l[0];o[n*4+1]=l[1]+.25;o[n*4+2]=l[2];o[n*4+3]=l[3]?1:.5}}
  for(;n<6;n++)o[n*4+3]=0};
 const r0=M.render;M.render=()=>{UP.pre();r0()};
 /* Extra closed doors and door plates in the School No. 1 corridors. */
 UP.sch=(av,box,col,e,up)=>{for(const[x,s]of[[-19.7,-1],[-7.3,-1],[-11.4,1],[9.95,1]])av("z",s*1.42,x,-s,e,.98,2.08,"grey");
  const w=[.93,.93,.91],b=col("#27508c");for(const[x,s]of[[-17.3,-1],[-10.9,-1],[-4.4,-1],[7.9,-1],[14.5,-1],[-14.9,1],[-6.5,1],[8.1,1],[12.7,1]]){box(x+.95,e+1.55,s*1.405,.24,.15,.012,w);box(x+.95,e+1.645,s*1.398,.24,.03,.012,b)}};
}
