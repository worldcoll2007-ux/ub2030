/* ===== Жинхэнэ зураг: хотын байшингийн нүүр, хана, мод, үүл (CC0: Poly Haven, ambientCG), шөнийн гудамж, цонхны гэрэл.
   Тоглоом эхлээд зурсан дүрсээр нээгдэж, гэрэл зураг дэвсгэрт татагдаж солигдоно. Татагдахгүй бол хуучнаараа явна. ===== */
{
 const U=UP.ub,ph=matchMedia("(pointer:coarse)").matches,PH=UP.PH={on:{value:0},sky:{value:0},nn:{value:0},lit:{value:.4},l8:{value:Array.from({length:8},()=>new B.Vector4(0,0,0,-1))},ready:0},wait=t=>new Promise(r=>setTimeout(r,t));
 /* татсан зургийг хадгална: дараагийн удаа шууд нээгдэнэ */
 const Q="?v=PHV";let box=null;const open=async()=>{if(!box)try{box=await caches.open("ub2030-photo");for(const k of await box.keys())k.url.endsWith(Q)||box.delete(k)}catch(e){box=null}return box};
 const get=async n=>{const u=(UP.phUrl||"photo/")+n+".webp"+Q,c=await open();let b=null;try{const h=c&&await c.match(u);h&&(b=await h.blob())}catch(e){}if(!b){const r=await fetch(u);if(!r.ok)throw new Error(n+" "+r.status);b=await r.blob();try{c&&await c.put(u,new Response(b))}catch(e){}}return createImageBitmap(b,{colorSpaceConversion:"none",premultiplyAlpha:"none"})};
 const cv=(w,h)=>{const c=document.createElement("canvas");c.width=w;c.height=h;return[c,c.getContext("2d",{willReadFrequently:!0})]};

 /* ---------- үүл: r бүрхэц, g нарлаг үүлний гэрэл, b бүрхэг тэнгэрийн гэрэл ---------- */
 const sky=async()=>{const im=await get("sky"),W=im.width,H=im.height/3,[c,x]=cv(W,H),o=new Uint8Array(W*H*4).fill(255);for(let k=0;k<3;k++){x.drawImage(im,0,k*H,W,H,0,0,W,H);const d=x.getImageData(0,0,W,H).data;for(let i=0;i<d.length;i+=4)o[i+k]=d[i]}im.close();c.width=c.height=0;
  const t=new B.DataTexture(o,W,H);t.wrapS=B.RepeatWrapping;t.wrapT=B.ClampToEdgeWrapping;t.magFilter=B.LinearFilter;t.minFilter=B.LinearMipmapLinearFilter;t.generateMipmaps=!0;t.anisotropy=4;t.needsUpdate=!0;const s=U.ki.uSk,old=s.value;s.value=U.Vi(t);old.dispose();PH.sky.value=1};

 /* ---------- хотын байшин: 28 нүүрийг хуучин зургийнх нь байранд нэг нэгээр тавина ---------- */
 const front=async()=>{const t=U.Ko.fac.value,p=dn.properties.get(t);if(!t||!p||!p.__webglTexture)throw new Error("fac");const W=t.image.width,H=t.image.height,gl=dn.getContext(),m=await get("facm"),[c,x]=cv(W,H),[c2,y]=cv(W,H),o=new Uint8Array(W*H*4),L=new Uint32Array(o.buffer),mw=m.width/4,mh=m.height/7;
  for(let k=0;k<4;k++){const im=await get("fac"+(k+1)),w=im.width,h=im.height/7;for(let j=0;j<7;j++){x.drawImage(im,0,j*h,w,h,0,0,W,H);y.drawImage(m,k*mw,j*mh,mw,mh,0,0,W,H);const a=new Uint32Array(x.getImageData(0,0,W,H).data.buffer),b=y.getImageData(0,0,W,H).data;
    for(let r=0;r<H;r++){let s=(H-1-r)*W,q=r*W;for(let i=0;i<W;i++,s++,q++)L[q]=a[s]&0xffffff|255-b[s*4]<<24}
    dn.state.bindTexture(gl.TEXTURE_2D_ARRAY,p.__webglTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,!1);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,k*7+j,W,H,1,gl.RGBA,gl.UNSIGNED_BYTE,o);await wait(ph?24:8)}im.close()}
  dn.state.bindTexture(gl.TEXTURE_2D_ARRAY,p.__webglTexture);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);dn.state.unbindTexture();m.close();c.width=c.height=c2.width=c2.height=0};

 PH.car=n=>PH.cm||(PH.cm=ci(n.map,{paint:1,gloss:.8,dirt:{value:.10}}));

 /* ---------- мод, бутны навч ---------- */
 const leaf=async()=>{const im=await get("tree"),m=U.kd(),o=m.map,t=new B.Texture(im);for(const q of["colorSpace","minFilter","magFilter","anisotropy"])t[q]=o[q];t.generateMipmaps=!0;t.flipY=!1;t.needsUpdate=!0;dn.initTexture(t);m.map=t;U.HB().map=t;o.dispose()};

 /* ---------- ханын хуудас: 36 нүд ---------- */
 const sheet=()=>{U.od(M.atS||M.q.at,M.atlas);ph&&setTimeout(()=>{PH.tiles&&PH.tiles.close();PH.tiles=null},4000)};
 PH.draw=(x,s)=>{const im=PH.tiles;if(!im){PH.ready&&!PH.re&&(PH.re=get("tiles").then(i=>{PH.re=0;PH.tiles=i;sheet()},()=>{PH.re=0}));return 0}const n=U.yr,T=im.width/n,q=U.KA*s;x.save();x.setTransform(1,0,0,1,0,0);x.imageSmoothingQuality="high";for(let i=0;i<36;i++){if(i===R.leaf||i===R.white)continue;x.drawImage(im,i%n*T,(i/n|0)*T,T,T,i%n*q,(i/n|0)*q,q,q)}x.restore();return 1};

 PH.load=async()=>{if(PH.busy)return;PH.busy=1;const go=async(n,f)=>{try{await f();return 1}catch(e){console.warn("photo "+n,e);return 0}finally{await wait(60)}};
  await go("sky",sky);const f=await go("front",front);await go("leaf",leaf);await go("sheet",async()=>{PH.tiles=await get("tiles");PH.on.value=f?1:0;sheet()});PH.on.value=f?1:0;PH.ready=1};

 /* ---------- шөнө: гудамжны чийдэн, гэрэлтэй цонх ---------- */
 const N=ph?1400:3000,g=new B.BufferGeometry,P=new Float32Array(N*3),K=new Float32Array(N);g.setAttribute("position",new B.BufferAttribute(P,3));g.setAttribute("k",new B.BufferAttribute(K,1));g.setDrawRange(0,0);g.boundingSphere=new B.Sphere(new B.Vector3,1e9);
 const mt5=new B.ShaderMaterial({transparent:!0,depthWrite:!1,blending:B.AdditiveBlending,uniforms:{uN:PH.nn,uH:{value:600},uF:{value:0}},vertexShader:"attribute float k;uniform float uH,uF;varying vec3 vC;varying float vP;void main(){vec4 m=viewMatrix*vec4(position,1.);float d=max(-m.z,.5),s=uH*2.7/d,p=max(s,2.4);vP=p;vC=mix(vec3(1.,.60,.26),vec3(.78,.89,1.),k)*min(1.,s*s/(p*p)*4.)*exp(-d*(.00055+uF*1.6));m.z+=.35;gl_Position=projectionMatrix*m;gl_PointSize=min(p,260.);}",fragmentShader:"uniform float uN;varying vec3 vC;varying float vP;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.)discard;float f=1.-r,c=vP<9.?f*f*1.5:exp(-r*r*190.)*7.+exp(-r*r*26.)*.55+f*f*f*.11;gl_FragColor=vec4(vC*c*uN,1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"});
 const pts=new B.Points(g,mt5);pts.frustumCulled=!1;pts.renderOrder=15;pts.visible=!1;let lx=1e9,lz=0,lt=0,ln=-1;
 PH.step=s=>{const S=M.sky;if(!S||!M.world||!M.world.near)return;const n=S.night||0,h=S.t,L=Yt((n-.34)/.28),u=!!(z.ug||z.cb);PH.nn.value+=((u?0:L)-PH.nn.value)*Math.min(1,s*2+.02);
  /* айлуудын гэрэл: орой олон, шөнө дунд цөөн */
  const f=h>=16?tt(.30,.60,Yt((h-17)/2.2))*tt(1,.55,Yt((h-22.3)/1.7)):h<1.5?tt(.33,.10,Yt(h/1.5)):h<5?.08:tt(.08,.42,Yt((h-5)/1.6));PH.lit.value+=(f-PH.lit.value)*Math.min(1,s*.6+.004);
  if(!pts.parent)In.add(pts);pts.visible=L>.01&&!u;if(!pts.visible)return;mt5.uniforms.uH.value=he.projectionMatrix.elements[5]*(M.post&&M.post.on&&M.post.h||innerHeight)*.5;mt5.uniforms.uF.value=In.fog?In.fog.density:0;
  if((lt-=s)>0)return;lt=.8;const c=he.position;if($hy(c.x-lx,c.z-lz)<24&&ln>0&&(lt=.8,PH.c2=(PH.c2||0)+1)%8)return;lx=c.x;lz=c.z;let k=0;const R=ph?520:900;
  for(const e of M.world.near(c.x,c.z,R))if(e.s.lamp)for(const y of e.s.lamp){if(k>=N)break;const d=y.m.elements||y.m;P[k*3]=y.x+d[0]*2.12+d[4]*8.86;P[k*3+1]=d[13]+8.86;P[k*3+2]=y.z+d[2]*2.12+d[6]*8.86;K[k++]=xi(Math.round(y.x),Math.round(y.z),3)<.62?0:1}
  ln=k;g.setDrawRange(0,k);{/* нойтон замд тусах хамгийн ойрын 8 чийдэн */const q=[],m=he.matrixWorld.elements,fx=-m[8],fz=-m[10];for(let i=0;i<k;i++){const x=P[i*3]-c.x,Z=P[i*3+2]-c.z,D=$hy(x,Z);if(D<150)q.push([D-(x*fx+Z*fz>0?D*.45:-20),i])}q.sort((a,b)=>a[0]-b[0]);PH.l8.value.forEach((v,j)=>{const e=q[j];e?v.set(P[e[1]*3],P[e[1]*3+1],P[e[1]*3+2],K[e[1]]):v.w=-1})}g.attributes.position.needsUpdate=g.attributes.k.needsUpdate=!0};
 {const u=UP.tick;UP.tick=s=>{u(s);PH.step(s)}}
 /* эхлэл дэлгэц гармагц ард нь татаж эхэлнэ */{const v=setInterval(()=>{if(M.state==="load"||!M.city||!M.post)return;clearInterval(v);setTimeout(PH.load,ph?500:150)},250)}
}
