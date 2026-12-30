/* ---------- гүйлт, хөлийн доорх сүүдэр (Уянгаас) ---------- */
{
 /* Run cycle of one leg, as fractions of the stride: 0 = heel strike, .30 = toe-off.
    thigh: forward swing, knee: flexion, foot: toe-down pitch relative to the ground (radians). */
 const KEY=[[0,.50,.26,-.10],[.12,.14,.62,0],[.22,-.18,.42,.16],[.31,-.44,.30,.80],[.42,-.36,.98,1.15],[.54,.10,1.78,1.05],[.66,.62,1.92,.70],[.79,.94,1.36,.22],[.90,.78,.56,-.12]];
 const N=96,TB=[1,2,3].map(c=>{const n=KEY.length,at=i=>{const w=Math.floor(i/n),k=KEY[i-w*n];return[k[0]+w,k[c]]},sl=i=>{const a=at(i-1),b=at(i+1);return(b[1]-a[1])/(b[0]-a[0])};
  return Float32Array.from({length:N+1},(_,q)=>{const p=q/N%1;let i=n-1;while(i>0&&KEY[i][0]>p)i--;const a=at(i),b=at(i+1),d=b[0]-a[0],t=(p-a[0])/d,t2=t*t,t3=t2*t;return(2*t3-3*t2+1)*a[1]+(t3-2*t2+t)*d*sl(i)+(3*t2-2*t3)*b[1]+(t3-t2)*d*sl(i+1)})});
 const g={h:0,f:0,u:0,d:0,pl:0,pr:0,v:0},rd=(T,p)=>{p=(p-Math.floor(p))*N;const i=p|0;return T[i]+(T[i+1]-T[i])*(p-i)},TAU=Math.PI*2;
 UP.gait=(a,limp)=>{const p=a/TAU-.375,k=1-limp*.4;g.h=rd(TB[0],p);g.u=rd(TB[1],p);g.pl=rd(TB[2],p);g.f=rd(TB[0],p+.5)*k;g.d=rd(TB[1],p+.5)*k;g.pr=rd(TB[2],p+.5);
  g.v=.852-.030*Math.cos((p-.13)*2*TAU);return g};

 /* how high the hip must be so that this leg's shoe stands on the ground and not in it (c thigh, g knee, p extra toe-down) */
 UP.sole=(c,g,p)=>{let f=(c-g)*.92+p;f=f>.75?.75+(f-.75)*.35:f<-.45?-.45:f;const t=g-c+f,s=Math.sin(t);return .425*Math.cos(c)+.405*Math.cos(c-g)+.07*Math.cos(t)+Math.max(.175*s,-.062*s)-.004};

 /* a soft shadow right under the feet */
 const ft4=new B.Mesh(new B.PlaneGeometry(1,1).rotateX(-Math.PI/2),new B.ShaderMaterial({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-6,uniforms:{k:{value:.5}},
  vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 p=modelViewMatrix*vec4(position,1.);p.xyz*=.985;gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec2 v;uniform float k;void main(){float r=1.-smoothstep(.1,1.,length(v));gl_FragColor=vec4(0.,0.,0.,r*r*k);}"}));
 ft4.renderOrder=2;ft4.frustumCulled=!1;In.add(ft4);
 UP.pre=()=>{const on=M.state==="play"&&!z.car&&!z.dead&&!M.cl&&!M.fp&&!z.tr&&!z.wh&&!M.scope&&M.rig&&M.rig.g.visible&&!(M.c30&&M.acts&&M.acts.k&&/sit|lie|push/.test(M.acts.k));ft4.visible=!!on;
  if(on){const y=z.on?z.y:M.world.floor(z.x,z.z,z.y),h=Yt(1-(z.y-y)/1.4);ft4.position.set(z.x,y+.025,z.z);ft4.rotation.y=z.yaw;ft4.scale.set(.78,1,.78+.5*Yt(z.mv-.4));ft4.material.uniforms.k.value=.5*h}};
 const r0=M.render;M.render=()=>{UP.pre();r0()};
}
