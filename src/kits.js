/* ===== Машины нэмэлт тоноглол, гараашийн харагдац ===== */
{
 const st=document.createElement("style");st.textContent=`.gv #gimg{touch-action:pan-y;cursor:grab}#turncar{position:absolute;right:10px;top:10px;display:flex;gap:5px}#turncar button{width:42px;height:38px;background:rgba(7,19,22,.68);border:1px solid var(--line);border-radius:9px;font-size:22px}
.own5{font-size:12px;color:#17130b;background:var(--ochre);border-radius:7px;padding:1px 7px;vertical-align:middle}.go.poor5{filter:grayscale(.75) brightness(.8)}.gn{pointer-events:none;max-width:calc(100% - 110px);text-shadow:0 1px 5px #000}.g2b{display:flex;gap:6px;margin-top:6px}.g2b button{flex:1;min-width:0;padding:9px 6px!important;font-size:13px!important}#trial{border-color:#73d9cd;color:#9eecdf}#trim{color:#ffc37d;border-color:rgba(255,195,125,.5)}@media(max-height:480px) and (orientation:landscape){.g2b button{padding:7px 4px!important;font-size:12px!important}.g2b{margin-top:5px}.gs .sbar{margin-bottom:3px}}`;document.head.append(st);
 const carbon=A("#232a2d"),rubber=A("#141a1c"),steel=A("#90969a"),orange=A("#ef7133"),ivory=A("#e8e2c9"),pine=A("#385055"),tan=A("#9b744b"),glass=A("#244554");
 // One draw call per visible body kit, shared between the road and garage.
 const extras=new Map;
 const hardware=(k,kit)=>{
   const id=k+kit;if(extras.has(id))return extras.get(id);
   const t=sc[k],v=wr[k],g=new ft;
   const box=(x,y,z,w,h,d,c)=>g.box(x,y-h/2,z,w,h,d,{c});
   const W=v.hw,L=v.len/2,H=v.h;
   if(k==="moto"){
    for(const s of [-1,1]){box(.262*s,.67,-.51,.19,.29,.39,pine);box(.262*s,.825,-.51,.204,.042,.41,carbon);box(.262*s,.703,-.71,.132,.038,.012,orange)}
   }else if(kit===1){
    const Z=k==="truck"?1.45:k==="van"||k==="bus"?-.33:-.53,D=k==="truck"?.72:1.46;
    const h=Math.max(...t.roof.map(p=>p[1]))+.1;
    for(const s of [-1,1]){
      const x=s*W*.645;
      box(x,h,Z,.055,.054,D+.13,carbon);box(x,h+.11,Z,.035,.03,D+.13,steel);
      for(const u of [-1,1]){box(x,h-.074,Z+D*.33*u,.065,.176,.073,rubber);box(x,h+.062,Z+D*.49*u,.028,.12,.028,carbon)}
      box(s*(W+.016),t.sill+.022,0,.14,.055,v.wb*.63,rubber);
      box(s*(W+.084),t.sill+.023,0,.01,.025,v.wb*.63,steel);
      for(let j=0;j<6;j++)box(s*(W+.032),t.sill+.054,(j-2.5)*.21,.082,.009,.04,carbon)
    }
    for(let j=0;j<7;j++)box(0,h,Z+D*(j/6-.5),W*1.25,.034,.048,carbon);
    for(let j of [-1,1]){
      const x=j*W*.303;
      box(x,h+.158,Z-.055,W*.54,.251,D*.67,j===1?pine:tan);
      box(x,h+.298,Z-.055,W*.565,.039,D*.69,carbon);
      for(const s of [-1,1])box(x+s*.132,h+.177,Z-.055,.032,.298,D*.7,rubber);
      box(x,h+.18,Z-D*.335-.061,.103,.037,.018,steel);
    }
    box(0,h+.07,Z+D*.51,1.09,.108,.071,carbon);
    for(let j=-6;j<=6;j++)box(j*.079,h+.07,Z+D*.51+.041,.065,.061,.014,ivory);
    for(let s of [-1,1]){
      box(s*.396,t.sill+.195,L+.037,.062,.39,.072,carbon);
      box(s*.28,t.sill+.01,L+.046,.05,.074,.08,orange)
    }
    box(0,t.sill+.38,L+.045,.855,.045,.067,rubber);
    box(0,t.sill+.035,L+.045,1.18,.058,.065,steel)
   }else{
    const z0=-L+.18,h=Zx(t.top,z0,.07);
    for(const s of [-1,1]){
      box(s*W*.57,h+.07,z0,.041,.235,.155,carbon);
      box(s*W*.89,h+.175,z0,.032,.143,.31,carbon);
      box(s*W*.907,h+.189,z0,.008,.022,.267,orange);
      box(s*W,t.sill+.015,.01,.096,.086,v.wb*.64,carbon);
      box(s*(W+.05),t.sill+.012,.01,.012,.021,v.wb*.64,orange);
      for(const offset of [0,.114]){
        const x=s*(W*.68-offset);
        g.cyl(x,t.sill+.103,-L+.095,.057,.061,.19,16,{rx:-Math.PI/2,c:steel});
        g.cyl(x,t.sill+.103,-L+.096,.049,.049,.197,16,{rx:-Math.PI/2,c:carbon})
      }
    }
    g.push(0,h+.173,z0,-.09,0,0).box(0,0,0,W*1.81,.039,.224,{c:carbon}).pop();
    box(0,t.sill+.006,L-.028,1.78*W,.062,.23,carbon);
    box(0,t.sill-.023,L+.084,1.69*W,.014,.017,orange);
    for(let j=-3;j<=3;j++)box(.116*j,t.sill+.009,-L+.025,.018,.108,.173,carbon)
   }
   const geom=g.build();extras.set(id,geom);return geom
 };
 UP.kitType=k=>["gt","saloon","sedan","hyb","hyb2","ev","sport","rear","super","taxi","police"].includes(k)?2:1;
 const kit=UP.kit;
 UP.kit=v=>{kit(v);const q=v.V.x4?0:v.trim??0;
  if(q&&!v.dead&&v.k!=="amb"){const m=new B.Mesh(hardware(v.k,q),v.mat);m.receiveShadow=m.castShadow=true;m.name="equipment";v.b.add(m)}
 };
 UP.hardware=hardware;
}
