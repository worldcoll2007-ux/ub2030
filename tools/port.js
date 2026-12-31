// The modules in src/ are written with the short names of the Uyanga game (the two games grew from the same one).
// This gives every such name its meaning here: names.json says which name of base/code.js stands for it.
const ac=require('./node_modules/acorn');
const std=new Set('Math Object Array Map Set JSON Number String Boolean Date performance document window innerWidth innerHeight devicePixelRatio setTimeout clearTimeout setInterval clearInterval requestAnimationFrame cancelAnimationFrame addEventListener removeEventListener Promise console isFinite isNaN parseInt parseFloat Float32Array Float64Array Uint8Array Uint16Array Uint32Array Int8Array Int16Array Int32Array Uint8ClampedArray navigator location localStorage screen matchMedia getComputedStyle undefined Infinity NaN Error URL Blob Worker OffscreenCanvas ImageData createImageBitmap Image KeyboardEvent PointerEvent Event WeakMap Symbol RegExp Function eval arguments Intl structuredClone queueMicrotask history alert dispatchEvent self globalThis encodeURIComponent decodeURIComponent AudioContext Path2D fetch caches Response WebSocket TextDecoder TextEncoder'.split(' '));
const free=(src)=>{const ast=ac.parse(src,{ecmaVersion:'latest'}),out=[],decls=new Set;
 const decl=(p,sc)=>{if(!p)return;if(p.type==='Identifier'){sc.add(p.name);decls.add(p.name)}else if(p.type==='ObjectPattern')p.properties.forEach(q=>decl(q.value||q.argument,sc));else if(p.type==='ArrayPattern')p.elements.forEach(q=>decl(q,sc));else if(p.type==='AssignmentPattern')decl(p.left,sc);else if(p.type==='RestElement')decl(p.argument,sc)};
 const vars=(n,sc)=>{const w=n=>{if(!n||typeof n.type!=='string')return;if(/Function|Class/.test(n.type))return;if(n.type==='VariableDeclaration'&&n.kind==='var')n.declarations.forEach(d=>decl(d.id,sc));for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(w);else if(v&&typeof v.type==='string')w(v)}};w(n)};
 const hoist=(b,sc)=>{for(const c of b){if(c.type==='VariableDeclaration')c.declarations.forEach(d=>decl(d.id,sc));if((c.type==='FunctionDeclaration'||c.type==='ClassDeclaration')&&c.id){sc.add(c.id.name);decls.add(c.id.name)}}};
 const pat=(p,s)=>{if(!p)return;if(p.type==='AssignmentPattern'){pat(p.left,s);go(p.right,s)}else if(p.type==='ObjectPattern')p.properties.forEach(q=>{if(q.computed)go(q.key,s);pat(q.value||q.argument,s)});else if(p.type==='ArrayPattern')p.elements.forEach(q=>pat(q,s));else if(p.type==='MemberExpression')go(p,s)};
 const use=(n,s,x)=>{if(s.some(q=>q.has(n.name))||std.has(n.name))return;out.push({a:n.start,b:n.end,n:n.name,...x})};
 const go=(n,s)=>{if(!n||typeof n.type!=='string')return;const t=n.type;
  if(/Function/.test(t)){const q=new Set;if(t==='FunctionExpression'&&n.id)q.add(n.id.name);n.params.forEach(p=>decl(p,q));if(n.body.type==='BlockStatement')vars(n.body,q);const z=[...s,q];n.params.forEach(p=>pat(p,z));go(n.body,z);return}
  if(t==='BlockStatement'||t==='Program'){const q=new Set;hoist(n.body,q);if(t==='Program')vars(n,q);n.body.forEach(c=>go(c,[...s,q]));return}
  if(/^For/.test(t)){const q=new Set,d=n.init||n.left;if(d&&d.type==='VariableDeclaration')d.declarations.forEach(x=>decl(x.id,q));const z=[...s,q];for(const k of['init','left','right','test','update','body'])if(n[k])go(n[k],z);return}
  if(t==='SwitchStatement'){const q=new Set;n.cases.forEach(c=>hoist(c.consequent,q));const z=[...s,q];go(n.discriminant,s);n.cases.forEach(c=>{go(c.test,z);c.consequent.forEach(x=>go(x,z))});return}
  if(t==='CatchClause'){const q=new Set;decl(n.param,q);go(n.body,[...s,q]);return}
  if(t==='VariableDeclarator'){pat(n.id,s);go(n.init,s);return}
  if(t==='MemberExpression'){go(n.object,s);if(n.computed)go(n.property,s);return}
  if(t==='Property'){if(n.computed)go(n.key,s);if(n.shorthand&&n.value.type==='Identifier'){use(n.value,s,{sh:1});return}go(n.value,s);return}
  if(t==='MethodDefinition'||t==='PropertyDefinition'){if(n.computed)go(n.key,s);go(n.value,s);return}
  if(t==='LabeledStatement'){go(n.body,s);return}if(t==='BreakStatement'||t==='ContinueStatement')return;
  if(t==='AssignmentExpression'){if(n.left.type==='Identifier')use(n.left,s,{w:1});else go(n.left,s);go(n.right,s);return}
  if(t==='UpdateExpression'&&n.argument.type==='Identifier'){use(n.argument,s,{w:1});return}
  if(t==='Identifier'){use(n,s,{});return}
  for(const k in n){const v=n[k];if(Array.isArray(v))v.forEach(c=>go(c,s));else if(v&&typeof v.type==='string')go(v,s)}};
 go(ast,[]);return{out,decls}};
// names: {uyanga:here}; live: names that get their value later or change
exports.port=(src,names,live,label)=>{const{out,decls}=free(src),need=new Set,miss=new Map;let r='',last=0;out.sort((a,b)=>a.a-b.a);
 for(const u of out){if(u.n==='UP'){r+=src.slice(last,u.a)+(u.sh?'UP:':'')+'UPX';last=u.b;continue}const to=names[u.n];if(!to){miss.set(u.n,(miss.get(u.n)||0)+1);continue}let t;if(u.w||live.has(u.n)){if(decls.has(to))throw new Error(label+': '+u.n+' means '+to+', but the module has its own '+to);t=to}else{t=u.n+'$';need.add(u.n)}r+=src.slice(last,u.a)+(u.sh?u.n+':':'')+t;last=u.b}
 r+=src.slice(last);for(const n of need)if(decls.has(n+'$'))throw new Error(label+': '+n+'$ is taken');if(miss.size)console.log('NO NAME in',label,[...miss].map(([k,v])=>k+'×'+v).join(' '));return{code:r,need,miss:miss.size}};
exports.free=free;
