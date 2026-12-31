// Extra changes for the page that is filmed (FILM=1): no MSAA but a cheap edge smoothing, and shadows of buildings far around.
module.exports=P=>{
P('high:{px:1920,post:1,ms:4,','high:{px:1920,post:1,ms:0,');
P('this.R=330;','this.R=w.filmR||330;');
P("void main(){vec3 e=t(v);\n    #ifdef SS","float lF(vec3 c){c=max(c,0.);return sqrt(dot(c/(c+.8),vec3(.299,.587,.114)));}vec3 fx(vec2 p){vec2 q=uE;vec3 m=t(p);float M=lF(m),a=lF(t(p+q*vec2(-1.,-1.))),b=lF(t(p+q*vec2(1.,-1.))),c=lF(t(p+q*vec2(-1.,1.))),d=lF(t(p+q*vec2(1.,1.)));float mn=min(M,min(min(a,b),min(c,d))),mx=max(M,max(max(a,b),max(c,d)));if(mx-mn<max(.045,mx*.11))return m;vec2 r=vec2(-((a+b)-(c+d)),((a+c)-(b+d)));float k=1./(min(abs(r.x),abs(r.y))+max((a+b+c+d)*.03125,.0078));r=clamp(r*k,-8.,8.)*q;vec3 A=.5*(t(p-r*.16667)+t(p+r*.16667)),B=A*.5+.25*(t(p-r*.5)+t(p+r*.5));float l=lF(B);return l<mn||l>mx?A:B;}\n   void main(){vec3 e=fx(v);\n    #ifdef SS");
};
