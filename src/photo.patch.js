// Shader and light changes that go with the photos of src/photo.js. [old text, new text]: every old text is there exactly once (after patches.js).
module.exports=[
/* ---------- агаарын манан: алсын уул, байшин хөхөвтөр болж бүдгэрнэ ---------- */
['float fogFactor=1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth-max(vFogDepth-30.,0.)*min(fogDensity*2.1,.00017));','vec3 fogFactor=1.-exp(-(fogDensity*fogDensity*vFogDepth*vFogDepth+max(vFogDepth-30.,0.)*min(fogDensity*1.25,.00013))*mix(vec3(.74,1.,1.42),vec3(1.),smoothstep(1.2e-4,6e-4,fogDensity)));'],
['  float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);\n #endif\n vec3 fgC=fogColor;','  vec3 fogFactor=vec3(smoothstep(fogNear,fogFar,vFogDepth));\n #endif\n vec3 fgC=fogColor;'],
['if(fogFactor>.01){vec3 fgV=','if(fogFactor.g>.01){vec3 fgV='],
['clear:{c:.18,f:45e-6,','clear:{c:.26,f:34e-6,'],
/* ---------- тэнгэр ---------- */
['uSk:ki.uSk,uSkp:ki.uSkp};let n=new S.ShaderMaterial(','uSk:ki.uSk,uSkp:ki.uSkp,uK:UPX.PH.sky};let n=new S.ShaderMaterial('],
['uniform float cov,t,night,fl;uniform sampler2D uSk;uniform vec4 uSkp;','uniform float cov,t,night,fl,uK;uniform sampler2D uSk;uniform vec4 uSkp;'],
/* нар жаргахад нарны талд улбар, эсрэг талд хөхөвтөр */
['void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(hor,top,pow(smoothstep(0.,.62,y),.55));','void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 hr=hor;if(uK>.5){float lo=smoothstep(.45,.04,sun.y)*smoothstep(-.16,.0,sun.y),aw=.5-.5*dot(normalize(v.xz+1e-4),normalize(sun.xz+1e-4)),lm=dot(hor,vec3(.33));hr=mix(hor,vec3(.80,.94,1.26)*lm,lo*smoothstep(.12,.85,aw)*.80);hr=mix(hr,vec3(1.30,.86,.40)*lm,lo*smoothstep(.30,.0,aw)*.45);}vec3 c=mix(hr,top,pow(smoothstep(0.,.62,y),.55));'],
/* од жижиг, олон янз; Тэнгэрийн заадас; хотын гэрлийн туяа */
['vec2 q=vec2(atan(v.z,v.x)*210.*max(.25,sqrt(1.-v.y*v.y)),asin(clamp(v.y,-1.,1.))*230.);vec2 g=floor(q);float s=h(g);float st=smoothstep(.972,1.,s);st*=st*smoothstep(.10+.24*st,.02,length(fract(q)-.5-(vec2(h(g+3.1),h(g+7.7))-.5)*.4));c+=mix(vec3(.75,.85,1.),vec3(1.,.86,.70),h(g+11.3))*st*(night-.55)*2.6*(1.-cov)*smoothstep(0.02,.25,v.y);','vec2 q=vec2(atan(v.z,v.x)*250.*max(.25,sqrt(1.-v.y*v.y)),asin(clamp(v.y,-1.,1.))*280.),g=floor(q);float s=h(g),st=smoothstep(.966,1.,s);st*=st*st*smoothstep(.25,.02,length(fract(q)-.5-.3*vec2(h(g+7.)-.5,h(g+3.)-.5)));float sn=(night-.55)*(1.-cov)*smoothstep(.08,.55,v.y);c+=mix(vec3(.72,.84,1.),vec3(1.,.88,.72),h(g+11.))*st*sn*3.4;if(uK>.5){float mb=dot(v,vec3(.52,.40,-.755))*2.7,mw=exp(-mb*mb);if(mw>.03)c+=vec3(.090,.100,.150)*mw*pow(fb(v.xz*3.1+v.y*4.3),1.6)*sn;}'],
['   if(v.y>.004){vec2 u=vec2(atan(v.z,v.x)*.1591549+uSkp.x,',`   c+=vec3(.070,.044,.026)*night*exp(-y*8.5)*(.75+.5*cov);
   if(uK>.5&&v.y>0.){float az=atan(v.z,v.x)*.1591549+uSkp.x,el=clamp(1.-asin(clamp(v.y,0.,1.))*.63662,.002,.998),ov=smoothstep(.46,.86,cov);vec4 k=textureLod(uSk,vec2(az,el),0.);float a=k.r,ed=a*(1.-a)*4.;
    if(ed>.03){vec2 q=v.xz/(v.y+.16)*7.+t*.004;a=clamp(a+(fb(q)-.47)*ed*.95,0.,1.);}
    a*=smoothstep(.0,.16,cov);float A=mix(a,1.,ov),s=mix(k.g,k.b*.93,ov);s*=s;float lo=smoothstep(.42,.04,sun.y)*smoothstep(-.12,.02,sun.y);
    vec3 wh=mix(hor,hr,.6)*(.72-.10*ov)+sc*(.62*(1.-ov*.78)+.30*lo)+sc*pow(sd,9.)*(1.-.72*a)*.75*(1.-ov*.6),dk=mix(hor,top,.40)*(.66-.08*ov);vec3 cl=mix(dk,wh,smoothstep(.04,.72,s))+fl*vec3(.8,.85,1.);
    cl=mix(cl,cl*.50+vec3(.021,.017,.016)*(1.4-v.y),night);c=mix(c,cl,A*smoothstep(.0,.11,v.y)*mix(.97,.78,night));}
   else if(v.y>.004){vec2 u=vec2(atan(v.z,v.x)*.1591549+uSkp.x,`],
/* үдшийн өнгө: ягаан биш, шар улбар */
['p=Et(.42,.02,Math.abs(g-.08))*Et(-.16,-.02,g)','p=Et(.34,.02,Math.abs(g-.08))*Et(-.16,-.02,g)'],
['y.setRGB(1.02,.33,.30),p*(1-D*.55)*.86)','y.setRGB(1.02,.44,.25),p*(1-D*.55)*.84)'],
['this.u.top.value.lerp(y.setRGB(.40,.17,.42),p*(1-D*.6)*.62)','this.u.top.value.lerp(y.setRGB(.29,.20,.40),p*p*(1-D*.6)*.45)'],
['.lerp(y.setRGB(.1,.26,.62),M)','.lerp(y.setRGB(.078,.212,.53),M)'],
['this.u.hor.value.setRGB(.062,.066,.098)','this.u.hor.value.setRGB(.070,.066,.082)'],
/* ---------- эцсийн өнгө: гэрэл зургийн аппарат шиг зөөлөн тод хэсэг (AgX муруй) ---------- */
['void main(){vec3 e=t(v);\n    #ifdef SS',`vec3 agx(vec3 c){c=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*max(c,0.);c=clamp(((log2(max(c,1e-10))+12.47393)/16.5-.606)*1.30+.606,0.,1.);vec3 x=c*c,y=x*x;c=15.5*y*x-40.14*y*c+31.96*y-6.868*x*c+.4298*x+.1191*c-.00232;c=max(c,0.);float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(vec3(l)+(c-l)*1.14,0.),vec3(1.06));c=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*c;return pow(clamp(c,0.,1.),vec3(2.2));}
   void main(){vec3 e=t(v);\n    #ifdef SS`],
['c*=uG.x*(1.-dot(q,q)*uH.y);c=aces(c);','c*=uG.x*(1.-dot(q,q)*uH.y);c=agx(c*1.20);'],
['zi.sat=uA(1.10+.10*w.sky.cur.c,.96,i)','zi.sat=uA(1.03+.06*w.sky.cur.c,.94,i)'],
['zi.sat=uA(1.15,1.05,i),zi.con=uA(.21,.13,i)','zi.sat=uA(1.08,1.03,i),zi.con=uA(.18,.12,i)'],
/* ---------- улирлын өнгө: бодит талын ногоо ---------- */
['summer:{dry:[.212,.202,.084],lush:[.122,.166,.054],fr:[.075,.112,.038]','summer:{dry:[.196,.190,.100],lush:[.106,.142,.060],fr:[.052,.074,.036]'],
['leaf:[.118,.192,.048],need:[.066,.125,.036]','leaf:[.080,.112,.042],need:[.048,.076,.036]'],
['autumn:{dry:[.365,.262,.115],lush:[.305,.226,.082],fr:[.245,.16,.052]','autumn:{dry:[.330,.258,.148],lush:[.268,.212,.108],fr:[.205,.145,.062]'],
['leaf:[.62,.36,.04],need:[.6,.33,.036]','leaf:[.50,.29,.050],need:[.48,.28,.045]'],
['spring:{dry:[.3,.238,.132],lush:[.215,.222,.082]','spring:{dry:[.285,.236,.150],lush:[.186,.196,.092]'],
['leaf:[.3,.47,.1],need:[.24,.4,.1]','leaf:[.20,.30,.082],need:[.16,.25,.080]'],
/* ---------- шөнө холын гудамж ч гэрэлтэй харагдана (ойрынх нь чийдэнгийн зургаас) ---------- */
['a.uniforms.uPh=ki.uPh,','a.uniforms.uPh=ki.uPh,a.uniforms.uNl=UPX.PH.nn,a.uniforms.uL8=UPX.PH.l8,'],
['varying vec3 vWN;varying vec4 vM;uniform sampler2D uTown,','varying vec3 vWN;varying vec4 vM;uniform float uNl;uniform vec4 uL8[8];uniform sampler2D uTown,'],
['{vec3 V=normalize(cameraPosition-vWp);\n     float bk=','{if(uNl>.01&&asph>.02){vec2 q5=abs((vWp.xz-uLp.xy)*uLp.z);outgoingLight+=diffuseColor.rgb*vec3(1.,.62,.31)*(asph*uNl*(.20+.62*n2*n2*2.)*(uLp.w>.01?smoothstep(.33,.5,max(q5.x,q5.y)):1.));}\n     vec3 V=normalize(cameraPosition-vWp);if(uNl>.01&&uWet>.08&&asph+pav>.02&&dist<150.){vec3 n8=normalize(vec3(dn.x*.10+(n1-.5)*.02,1.,dn.y*.10+(n2-.5)*.02)),s8=vec3(0.);for(int i=0;i<8;i++){vec3 d8=uL8[i].xyz-vWp;float e8=dot(d8,d8);if(uL8[i].w<-.5||e8>12000.)continue;float h8=max(dot(n8,normalize(d8*inversesqrt(e8)+V)),0.);s8+=mix(vec3(1.,.60,.27),vec3(.80,.90,1.),uL8[i].w)*(pow(h8,420.)*2.6+pow(h8,60.)*.16)/(1.+e8*.0016);}outgoingLight+=s8*uNl*smoothstep(.08,.6,uWet)*(1.-sn)*(asph+pav*.6)*1.5;}\n     float bk='],
/* ---------- зам: хагарал алслахад цэг болж хувирахгүй ---------- */
['ac*=1.-(1.-smoothstep(.0,.0045,cr))*.34*nr*smoothstep(.42,.58,n3+(n2-.5)*.3)-(1.-smoothstep(.0,.0026,c2))*.30*nr;','{float w1=fwidth(cr)+1e-5,w2=fwidth(c2)+1e-5;ac*=1.-(1.-smoothstep(.0,.0045+w1,cr))*min(1.,.0052/w1)*.34*nr*smoothstep(.42,.58,n3+(n2-.5)*.3)-(1.-smoothstep(.0,.0026+w2,c2))*min(1.,.0032/w2)*.30*nr;}'],
['vec3 ac=vec3(.205,.204,.207)','vec3 ac=vec3(.207,.200,.192)'],
/* ---------- зогсож буй машин: будаг нь гялалзана ---------- */
['g["w_"+D]=new A(p,x(.045),n,60,0,34*c,b),g["v_"+D]=new A(p,x(.17),n,','g["w_"+D]=new A(p,x(.045),UPX.PH.car(n),60,0,34*c,b),g["v_"+D]=new A(p,x(.17),UPX.PH.car(n),'],
/* ---------- хана, навч ---------- */
['n.uniforms.uSnow=yA.snow,n.uniforms.uWet=yA.wet,t&&(n.uniforms.uTint=t)','n.uniforms.uPx=UPX.PH.on,n.uniforms.uNl=UPX.PH.nn,n.uniforms.uSnow=yA.snow,n.uniforms.uWet=yA.wet,t&&(n.uniforms.uTint=t)'],
['varying float vTi;varying vec3 vWN;uniform float uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc;${A.paint','varying float vTi;varying vec3 vWN;uniform float uPx,uNl;uniform float uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc;${A.paint'],
['{float gm=smoothstep(.012,.05,sampledDiffuseColor.b-sampledDiffuseColor.r)','{float gd5=sampledDiffuseColor.b-sampledDiffuseColor.r,gm=${i===w.atlas?"uPx>.5?smoothstep(.006,.018,gd5):":""}smoothstep(.012,.05,gd5)'],
['lc*=mix(vec3(.80,.92,1.),vec3(1.22,1.10,.86),vTr);','lc*=mix(vec3(.80,.92,1.),vec3(1.22,1.10,.86),vTr);if(uPx>.5)lc*=(.86+.28*fract(vTr*7.3))*(1.+vec3(.24,.05,-.26)*clamp((sampledDiffuseColor.r-sampledDiffuseColor.b)*62.,-1.,1.));'],
['   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"env"+JSON.stringify([','${i===w.atlas&&!A.paint&&!A.leaf&&!A.fence&&!A.gloss&&!A.nosnow&&!A.tint&&!A.transparent?`   #ifdef USE_MAP\n   if(uNl>.01){float g3=step(2.5,vTi)*step(vTi,4.5),gw=max(smoothstep(.006,.018,sampledDiffuseColor.b-sampledDiffuseColor.r)*step(vTi,.45)*step(.0004,vTi),g3)*step(.02,abs(vWN.x)+abs(vWN.z)),h5=fract(vTi*41.7),h6=fract(vTi*97.3);if(gw>.01&&h5<.46&&uPx>.5){float l5=mix(dot(sampledDiffuseColor.rgb,vec3(.333)),.11+.05*sin(vMapUv.x*310.)*h6,g3);vec3 wc=mix(vec3(1.,.62,.28),vec3(.86,.92,1.),step(.74,h6));outgoingLight=mix(outgoingLight,wc*(.22+l5*4.4)*(.55+.75*h6),gw*uNl);}}\n   #endif\n`:""}   #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"env"+JSON.stringify([i===w.atlas,'],
/* ---------- өвс: нарийн, шигүү ---------- */
['iq=(i=8,A=1)=>','iq=(i=12,A=1)=>'],
['M=(.0082+s()*.006)*A','M=(.0046+s()*.0036)*A'],
['iq(3,2.1)','iq(4,2.9)'],
['vC=mix(vC,vC*vec3(1.28,1.12,.72),smoothstep(.62,.95,br)*t*.8);','vC=mix(vC,vC*vec3(1.20,1.08,.76),smoothstep(.62,.95,br)*t*.7);'],
/* хуудас: гэрэл зураг ирсэн бол бүх нүдийг нь тавина */
['I8(t,KA,yr);let u=A||new','UPX.PH.draw(t,i)||I8(t,KA,yr);let u=A||new'],
/* ---------- хотын байшин: шөнийн цонх, шил ---------- */
['uWN:Ko.wn,uNt:Ko.nt,','uWN:Ko.wn,uNt:Ko.nt,uPx:UPX.PH.on,uLt:UPX.PH.lit,'],
['uniform float uNt,uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc,cSoil;uniform sampler2D uG;\nfloat cH(','uniform float uPx,uLt;uniform float uNt,uSnow,uWet,uT;uniform vec3 skT,skH,uSn,uSc,cSoil;uniform sampler2D uG;\nfloat cH('],
['if(gm>.3&&uNt>.35&&wr>(li==6?.93:.90)){float a=cH(vec2(wr,vFl.y)),b=cH(vec2(wr*3.1,vFl.y+.7));vec3 lc=b<.62?vec3(1.,.70,.38):b<.86?vec3(1.,.86,.66):vec3(.70,.84,1.);totalEmissiveRadiance+=lc*(.22+.55*a)*(.18+3.2*dot(fc.rgb,vec3(.33)))*gm*smoothstep(.35,.7,uNt);}',`{vec2 f5=fwidth(vFu*uWN[li]);if(uNt>.25&&gm>.02&&li!=26){bool sp=li==16||li==17,of=li==6||li==7;float k5=1.-smoothstep(.35,1.1,max(f5.x,f5.y)),fr=sp?.86:of?uLt*.52+.04:uLt*(.55+.90*cH(vec2(vFl.y*1.7,3.1)));vec2 c5=floor(vFu*uWN[li]);float wo=of?cH(vec2(floor(c5.y*(li==6?.5:1.))*1.31+vFl.y,floor(c5.x*.25+cH(vec2(c5.y,vFl.y))*2.)*3.7+vFl.y*.73)):wr,on=mix(fr,step(wo,fr),of?1.-smoothstep(.35,1.1,max(f5.x*.25,f5.y*.5)):k5);
  if(on>.004){float a=mix(.5,cH(vec2(wo*7.3,vFl.y)),k5),b=of?cH(vec2(vFl.y*.37,1.7))*.8+wo*.3:mix(.4,cH(vec2(wr*3.1,vFl.y+.7)),k5),lm=dot(fc.rgb,vec3(.333));vec3 lc=sp?mix(vec3(1.,.90,.74),vec3(.84,.93,1.),step(.6,b)):of?mix(vec3(1.,.80,.55),vec3(.90,.95,1.),step(.62,b)):b<.66?vec3(1.,.64,.31):b<.88?vec3(1.,.80,.55):vec3(.72,.85,1.);
   totalEmissiveRadiance+=lc*on*(.30+.95*a*a)*(uPx>.5?(.20+4.4*lm)*mix(.70,1.38,fract(vFu.y*uWN[li].y*(li==6?.5:1.))):.18+3.2*lm)*gm*smoothstep(.45,.92,uNt)*(sp?.60:of?.56:1.);}}}`],
['float k=(li==6?.42:.28)+.62*fr;','float k=(li==6?.40:uPx>.5?.17:.28)+.62*fr;'],
/* ---------- гудамжны гэрэл: өргөн, тод ---------- */
['Fi=128,Ma=2,','Fi=128,Ma=3,'],
['o.w=a*1.3,!a','o.w=a*1.62,!a'],
['z=Math.pow(74/(74+B),1.5)*Math.max(0,1-B/(M*M*Ma*Ma))*205','z=Math.pow(92/(92+B),1.4)*Math.max(0,1-B/(M*M*Ma*Ma))*210'],
];
