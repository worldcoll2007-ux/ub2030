// Улаанбаатар 2030-ыг угсарна:  node build.js
//   base/code.js  : тоглоомын үндсэн код (өөрчлөхгүй). @@0@@ … @@86@@ нь d1.bin … d5.bin доторх зураг, загвар, дуу, газрын зураг.
//   src/          : Уянга тоглоомоос авсан хэсгүүд, УБ-ын өөрийн нэмэлт
//   гарах файл    : code.bin (тоглогч шинэ хувилбар бүрд зөвхөн үүнийг татна), index.html доторх татах хүснэгт
// Компьютер дээр: cd tools && npm install, дараа нь node build.js. Cloudflare дээр угсрах шаардлагагүй, code.bin бэлэн ирнэ.
const fs=require('fs'),path=require('path'),zlib=require('zlib'),crypto=require('crypto');process.chdir(__dirname);
const {port}=require('./tools/port.js'),names=JSON.parse(fs.readFileSync('tools/names.json','utf8')),DBG=!!process.env.DBG;
let js=fs.readFileSync('base/code.js','utf8'),bad=0;
/* the text must be found exactly once */
const P=(a,b,n)=>{const c=js.split(a).length-1;if(c!==1){bad=1;console.log('MATCH',c,(n||a).slice(0,110))}else js=js.split(a).join(b)};
/* …or exactly n times */
const PN=(n,a,b)=>{const c=js.split(a).length-1;if(c!==n){bad=1;console.log('MATCH',c,'of',n,a.slice(0,110))}else js=js.split(a).join(b)};
require('./patches.js')(P,PN);
for(const [x,y] of require('./src/photo.patch.js'))P(x,y);
{const q={W:'320.',A:'1.2',B:'3.2',C:'4.9',X:'1.6',Y:'6.',Z:'20.',H:'.62,.20,.056'};for(const [x,y] of require('./src/light.patch.js')){let t=y;for(const k in q)t=t.split('${G5'+k+'}').join(q[k]);P(x,t)}}
if(process.env.FILM)require('./art/trailer/film.js')(P);
else require('./src/phone.patch.js')(P);

/* ---------- modules ---------- */
const live=new Set(['dn','Wt','ir','i0','Wc','cy']);                      // get their value later, or are changed by a module
const files=['vehicles','perf','world-ui','gait','guns','gear','people','cars4','kits','hud','cross','share','photo','occ','fast','light','grass','play','full'].map(f=>f+'.js');
let mods='',need=new Set;for(const f of['ub-first.js',...files,'ub-last.js']){const r=port(fs.readFileSync('src/'+f,'utf8'),names,live,f);if(r.miss)bad=1;r.need.forEach(n=>need.add(n));mods+=r.code+'\n'}
const css=fs.readFileSync('src/hud.css','utf8')+fs.readFileSync('src/ub.css','utf8');
const alias='const '+[...need].map(n=>`${n}$=${names[n]}`).join(',')+';\n';
P('IP().catch(i=>{',`{${alias}UPX.ub={Zc,cg,xu,vs,ce,L1,nf,S6,Qo,vr,sr,iu,ru,ec,Lv,jl,Xv,gv,V6,Ko,ki,rd,WB,od,kd,HB,I8,Vi,KA,yr};{const st=document.createElement("style");st.textContent=${JSON.stringify(css)};document.head.append(st)}\n${mods}}${DBG?'w.UP=UPX;':''}IP().catch(i=>{`);
{const d='photo',q=crypto.createHash('sha1');for(const f of fs.readdirSync(d).sort())q.update(fs.readFileSync(path.join(d,f)));P('?v=PHV','?v='+q.digest('hex').slice(0,8))}
if(bad)process.exit(1);

/* ---------- pack ---------- */
const lens=JSON.parse(fs.readFileSync('base/data.json','utf8')),seg=[],order=[];{let last=0;for(const m of js.matchAll(/@@(\d+)@@/g)){seg.push(js.slice(last,m.index));order.push(+m[1]);last=m.index+m[0].length}seg.push(js.slice(last))}
if(order.length!==lens.length||new Set(order).size!==lens.length){console.log('DATA',order.length,'of',lens.length);process.exit(1)}
{let t='';const at=[];let o=0;for(const l of lens){at.push(o);o+=l}seg.forEach((s,i)=>{t+=s;if(i<order.length)t+='"'.slice(1)+'A'.repeat(0)});new (require('vm').Script)(js.replace(/@@(\d+)@@/g,'A'))}
const bytes=seg.map(s=>Buffer.byteLength(s)),bin=zlib.gzipSync(Buffer.from(seg.join('')),{level:9});bin[9]=3;
const h=b=>crypto.createHash('sha1').update(b).digest('hex').slice(0,10),F=[1,2,3,4,5].map(i=>`d${i}.bin`).map(f=>[f,fs.statSync(f).size,h(fs.readFileSync(f))]);F.unshift(['code.bin',bin.length,h(bin)]);
let html=fs.readFileSync('index.html','utf8');const T=`/*TABLE*/const F=${JSON.stringify(F)},SEG=${JSON.stringify(bytes)},ORD=${JSON.stringify(order)},LEN=${JSON.stringify(lens)};/*END*/`;
if(!/\/\*TABLE\*\/[^]*?\/\*END\*\//.test(html)){console.log('index.html has no table');process.exit(1)}
html=html.replace(/\/\*TABLE\*\/[^]*?\/\*END\*\//,()=>T);
const out=process.env.OUT||'.';fs.mkdirSync(out,{recursive:true});fs.writeFileSync(path.join(out,'code.bin'),bin);fs.writeFileSync(path.join(out,'index.html'),html);
if(out!=='.')for(const f of fs.readdirSync('.'))if(/^(d\d\.bin|s\d+\.webp|photo)$/.test(f)&&!fs.existsSync(path.join(out,f)))fs.symlinkSync(path.resolve(f),path.join(out,f));
if(out!=='.'&&fs.existsSync('web'))fs.cpSync('web',out,{recursive:true});
console.log('ok code',js.length,'packed',(bin.length/1048576).toFixed(2)+' MB');
