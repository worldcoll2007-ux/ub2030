// Утасны зураг: ирмэгийг зөөлрүүлнэ (хэрчигдсэн шоо харагдахгүй), 4 биш 2 дээжтэй MSAA (Уянгынхтай адил). Кинонд (FILM=1) хэрэглэхгүй.
module.exports=P=>{
P('high:{px:1920,post:1,ms:4,','high:{px:1920,post:1,ms:Ms?2:4,');
P("void main(){vec3 e=t(v);\n    #ifdef SS","\n#ifdef FX\nfloat lF(vec3 c){return dot(c,vec3(.299,.587,.114));}vec3 t5(vec2 u){return en(t(u));}\nvec3 fx(vec2 p){vec2 q=uE;vec3 m=t5(p);float M=lF(m),a=lF(t5(p+q*vec2(-1.,-1.))),b=lF(t5(p+q*vec2(1.,-1.))),c=lF(t5(p+q*vec2(-1.,1.))),d=lF(t5(p+q*vec2(1.,1.)));float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.035,mx*.09))return de(m);vec2 r=vec2(-((a+b)-(c+d)),((a+c)-(b+d)));float k=1./(min(abs(r.x),abs(r.y))+max((a+b+c+d)*.03125,.0078));r=clamp(r*k,-8.,8.)*q;vec3 A=.5*(t5(p-r*.16667)+t5(p+r*.16667)),B=A*.5+.25*(t5(p-r*.5)+t5(p+r*.5));float l=lF(B);return de(l<mn||l>mx?A:B);}\n#endif\n   void main(){\n#ifdef FX\n    vec3 e=fx(v);\n#else\n    vec3 e=t(v);\n#endif\n    #ifdef SS");
P('t.ss&&(a.SS=1),o.defines=a','t.ss&&(a.SS=1),t.fx&&(a.FX=1),o.defines=a');
P('let n=[A,e,t.ms,t.ao,t.bl,t.ss].join()','let n=[A,e,t.ms,t.ao,t.bl,t.ss,t.fx].join()');
P('ss:a>o*1.15?1:0})','ss:a>o*1.15?1:0,fx:Ms&&!(a>o*1.15)?1:0})');
};
