# The 28 building fronts of the town (1024x512 each), made of real photos (Poly Haven, CC0) with modelled windows, balconies and doors.
# Same layout, same average wall colour and same glass places as the drawn ones in base/code.js, so every building keeps its look and its lit windows.
#   python3 facades.py <src photos> <folder with old_00.png ... old_27.png> <out folder> [numbers of the fronts to make again] [pack]
#   -> fac1.webp ... fac4.webp (7 fronts each, one under the other) and facm.webp (glass, 4 columns x 7 rows, half size)
import sys,os,numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter,map_coordinates
S,OLD,OUT=sys.argv[1:4];ONLY=set(map(int,sys.argv[4].split(','))) if len(sys.argv)>4 else None
W,H=2048,1024;R=np.random.default_rng(11)
lin=lambda a:np.where(a<=.04045,a/12.92,((a+.055)/1.055)**2.4);srgb=lambda a:np.where(a<=.0031308,a*12.92,1.055*np.maximum(a,1e-9)**(1/2.4)-.055)
N="panel five brick stucco newA newB glass ribbon school works metal garage hPlaster hLog hSide hFront shopA shopB bitumen tin concrete wood plain blank sheet site green ground".split()
LW=np.array([.2126,.7152,.0722]);hx=lambda c:lin(np.array([int(c[i:i+2],16) for i in(1,3,5)])/255.)
Y,X=np.mgrid[0:H,0:W].astype(np.float32)
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
_c={}
def tex(f,px=1024,rot=0,flat=0):
    k=(f,px,rot,flat)
    if k not in _c:
        a=Image.open(f'{S}/{f}.jpg').convert('RGB');a=a.rotate(90*rot,expand=True) if rot else a;a=lin(np.asarray(a.resize((px,px),Image.LANCZOS)).astype(np.float32)/255)
        if flat:b=gaussian_filter(a,(px*flat,px*flat,0),mode='wrap');a=a/b*a.mean((0,1))
        _c[k]=a
    return _c[k]
def ph(f,to,sat=1.,con=1.,rot=0,px=1024,flat=0,off=(0,0)):
    """photo laid over the whole front, average colour `to` (0..255)"""
    a=tex(f,px,rot,flat);a=np.tile(np.roll(a,off,(0,1)),(-(-H//px),-(-W//px),1))[:H,:W];a=a/a.mean((0,1));l=(a@LW)[...,None];a=l+(a-l)*sat;a=np.maximum(a,.004)**con;a=a/a.mean((0,1));return (a*lin(np.array(to,float)/255)).astype(np.float32)
def nz(sx,sy,k=1.):
    n=gaussian_filter(R.standard_normal((H,W)).astype(np.float32),(sy,sx),mode='wrap');return n/n.std()*k
def box(x0,y0,x1,y1,s=1.2):return ss(x0-s,x0+s,X)*(1-ss(x1-s,x1+s,X))*ss(y0-s,y0+s,Y)*(1-ss(y1-s,y1+s,Y))
mul=lambda a,m:a*np.asarray(m)[...,None];over=lambda a,c,m:a*(1-m[...,None])+np.asarray(c)*m[...,None]
def soft(m,b,dx=0,dy=0):return gaussian_filter(np.roll(m,(round(dy),round(dx)),(0,1)),b)
def streaks(a,k=.10):
    s=np.clip(nz(9,300)*.5+nz(34,190)*.5,-1.2,2.4)*k;return mul(a,np.clip(1-np.maximum(s,0)*1.1+np.minimum(s,0)*-.25,.3,1.2))
def groove(a,xs,ys,w=5,k=.6,hi=.14):
    """joints between panels: a dark line with a lit lower edge and the stains that run out of it"""
    m=np.zeros((H,W),np.float32)
    for x in xs:m=np.maximum(m,1-ss(w*.45,w,np.abs((X-x+W/2)%W-W/2)))
    for y in ys:m=np.maximum(m,1-ss(w*.45,w,np.abs((Y-y+H/2)%H-H/2)))
    n=.75+.35*np.clip(nz(30,30)*.5+.5,0,1);h=np.roll(m,(round(w*1.2),)*2,(0,1));a=mul(a,1-.16*soft(m,w*3.2));return mul(a,(1-k*m*n)*(1+hi*h*(1-m)))
def edge(a,x0,y0,x1,y1,up=.5,le=.25,d=16):
    """shadow that the wall throws on something set into it"""
    m=box(x0,y0,x1,y1,.8);return mul(a,1-m*(1-(1-up*(1-ss(0,d,Y-y0)))*(1-le*(1-ss(0,d*.7,X-x0)))))
GL=None
def room(q,x,y,w,h,kind):
    """what is seen through the glass, linear, for the box x,y,w,h (whole pixels)"""
    v,u=np.mgrid[0:h,0:w].astype(np.float32);u/=w;v/=h;r=np.stack([.012+.010*v,.017+.012*v,.024+.013*v],-1)
    # far wall, a lamp, a wardrobe: vague shapes
    for _ in range(3):
        cx,cw,cy,ch=q.random(),.10+.25*q.random(),.25+.5*q.random(),.2+.5*q.random();b=ss(cx-cw,cx-cw+.05,u)*(1-ss(cx+cw-.05,cx+cw,u))*ss(cy,cy+.05,v);r=r+b[...,None]*np.array([.012,.010,.008])*(q.random()*1.6-.3)
    fold=lambda f,p:.5+.5*np.sin(u*w/f+2.2*np.sin(u*w/f/3.7+p)+.6*np.sin(v*2+p*3))
    tint=[(.50,.47,.42),(.44,.40,.33),(.38,.26,.19),(.30,.35,.38),(.46,.42,.30),(.52,.50,.48),(.34,.22,.20)][q.integers(7)]
    if kind>=1:   # tulle over the whole window
        f=fold(3.4,q.random()*9);t=(.30+.30*q.random())*(1-.35*v);r=r*(1-t[...,None])+np.array([.36,.37,.37])*(.55+.45*f)[...,None]*t[...,None]
    if kind==2:   # heavy curtains, half drawn
        for s in(0,1):
            wd=.12+.30*q.random();d=u if s==0 else 1-u;c=1-ss(wd-.02,wd+.012,d+.02*np.sin(v*3+s));f=fold(5.2,q.random()*9);r=r*(1-c[...,None])+np.array(tint)*(.30+.62*f)[...,None]*c[...,None]*(1-.25*v)[...,None]
    if kind==3:   # closed
        f=fold(5.6,q.random()*9);r=np.array(tint)*(.34+.58*f)[...,None]*(1-.22*v)[...,None]
    if kind==4:   # blinds
        d=.35+.6*q.random();b=(v*h/5.2)%1;c=(v<d)*1.;r=r*(1-c[...,None])+np.array([.50,.50,.48])*(.42+.5*ss(.1,.5,b)*(1-ss(.8,1,b)))[...,None]*c[...,None]
    if q.random()<.22 and kind!=3:  # flowers on the sill
        for _ in range(q.integers(1,4)):
            cx=.12+.76*q.random();rr=.045+.05*q.random();rh=.09+.08*q.random();lf=gaussian_filter(q.standard_normal((h,w)),2.2);lf/=lf.std()+1e-6;g=np.exp(-(((u-cx)/rr)**2+((v-.90)/rh)**2)*1.1);g=ss(.22,.75,g+.16*lf*g)*.85;r=r*(1-g[...,None])+np.array([.030,.052,.020])*(.6+.7*q.random())*(1+.35*lf)[...,None].clip(.3)*g[...,None]
    # the street mirrored in the glass: light above, dark roofs below, one slanting streak
    sky=(1-ss(.10,.75,v+(u-.5)*.35))*.055+.016;sl=((u*.9+v*.55+q.random())%1.1);st=(ss(.30,.33,sl)-ss(.46,.50,sl))*.020;return np.maximum(r*.92+np.stack([sky*.72+st*.8,sky*.92+st*.95,sky*1.12+st*1.1],-1),.004)
def win(a,x,y,w,h,panes,f=13,col="#e9e9e4",kind=None,sill=1,rev=9,seed=0,flap=0):
    """a plastic window in its opening. panes: list of (x,y,w,h) in 0..1 of the opening"""
    global GL
    q=np.random.default_rng(seed*7919+int(x)*31+int(y));kind=q.choice([0,1,1,2,2,2,3,4]) if kind is None else kind;x1,y1=x+w,y+h
    m=box(x,y,x1,y1);a=mul(a,1-.34*soft(m,9,2,5)*(1-m));a=over(a,hx("#a9a69e")*.55,m)          # opening
    F=box(x+rev*.5,y+rev,x1-rev*.5,y1-2,.8);c=hx(col);fr=np.ones((H,W,3),np.float32)*c*(1+.02*nz(2,2))[...,None];g=np.zeros((H,W),np.float32);ix,iy,iw,ih=x+rev*.5+f,y+rev+f,w-rev-2*f,h-rev-2-2*f
    P=[]
    for px,py,pw,ph_ in panes:P.append((ix+px*iw+(f*.55 if px>.01 else 0),iy+py*ih+(f*.55 if py>.01 else 0),ix+(px+pw)*iw-(f*.55 if px+pw<.99 else 0),iy+(py+ph_)*ih-(f*.55 if py+ph_<.99 else 0)))
    e=np.zeros((H,W),np.float32)
    for p in P:g=np.maximum(g,box(*p,.7));e=np.maximum(e,box(p[0]-3.4,p[1]-3.4,p[2]+3.4,p[3]+3.4,.7))
    gy,gx=np.gradient(gaussian_filter(e+.6*F,1.0));fr=mul(fr,np.clip(1+.95*(gy*1.2+gx*.7),.35,1.35));fr=mul(fr,1-.55*np.clip(e-g,0,1));a=a*(1-F[...,None])+fr*F[...,None]
    X0,Y0,X1,Y1=int(ix),int(iy),int(ix+iw)+1,int(iy+ih)+1;r=np.zeros((H,W,3),np.float32);r[Y0:Y1,X0:X1]=room(q,X0,Y0,X1-X0,Y1-Y0,kind)
    sh=np.zeros((H,W),np.float32)
    for p in P:sh=np.maximum(sh,box(*p,.7)*np.maximum(.62*(1-ss(0,15,Y-p[1])),.40*(1-ss(0,9,X-p[0]))))
    a=a*(1-g[...,None])+mul(r,1-sh)*g[...,None];GL=np.maximum(GL,g)
    a=edge(a,x,y,x1,y1,.55,.26,rev*2.2)
    if sill:
        s=box(x-12,y1-2,x1+12,y1+11,.8);a=mul(a,1-.55*soft(s,7,2,12)*(1-s));a=over(a,hx("#c4c2bb")*(1+.03*nz(6,1))[...,None],s);a=mul(a,1+s*(.20*(1-ss(0,4,Y-y1+1))-.5*ss(6,11,Y-y1)));d=np.zeros((H,W),np.float32)
        for ex in(x-6,x1+6):d+=np.exp(-((X-ex)/9)**2)*(Y>y1+9)*np.exp(-(Y-y1-9)/90)
        a=mul(a,1-.30*np.clip(d*(.8+.4*nz(3,60)),0,1))
    return a
def ac(a,x,y,w=138,h=92):
    """air conditioner on its brackets"""
    m=box(x,y,x+w,y+h);a=mul(a,1-.62*soft(m,12,7,18)*(1-m));c=np.ones((H,W,3),np.float32)*hx("#dcdcd6")*(1+.03*nz(3,30))[...,None];gy,gx=np.gradient(gaussian_filter(m,1.6));c=mul(c,np.clip(1+1.5*(gy+gx*.4),.4,1.3))
    cx,cy,r=x+w*.40,y+h*.5,h*.40;d=np.hypot(X-cx,Y-cy);k=1-ss(r-1.5,r+1.5,d);an=np.arctan2(Y-cy,X-cx);gr=.35+.65*ss(.25,.6,np.abs((d/6.2)%1-.5)*2)*1.;c=over(c,hx("#4a4d4f")*(gr*(.7+.3*np.cos(an*3+d*.05)))[...,None],k);c=mul(c,1-.55*(1-ss(0,2.2,np.abs(d-r))));c=mul(c,1-.45*(1-ss(0,1.6,np.abs(X-x-w*.80)))*(Y>y+8)*(Y<y+h-8));a=a*(1-m[...,None])+c*m[...,None]
    for bx in(x+16,x+w-22):b=box(bx,y+h-2,bx+6,y+h+16);a=over(a,hx("#55575a"),b)
    return a
def ribs(a,x0,y0,x1,y1,p,k=.35,ph0=0):
    m=box(x0,y0,x1,y1,.8);t=((X-x0)/p+ph0)%1;return mul(a,1+m*(k*(ss(.0,.12,t)-ss(.40,.62,t))-k*.55))
def slab(a,x0,y0,x1,y1,c,d=14,s=.45):
    """something that sticks out of the wall: lit top edge, shadow under it"""
    m=box(x0,y0,x1,y1,.9);a=mul(a,1-s*soft(m,d*.8,d*.25,d*1.1)*(1-m));a=a*(1-m[...,None])+c*m[...,None] if isinstance(c,np.ndarray) and c.ndim==3 else over(a,c,m);return mul(a,1+m*(.20*(1-ss(0,4,Y-y0))-.40*ss(-6,0,Y-y1)))
def door(a,x,y,w,h,c,two=0,glass=0):
    global GL
    m=box(x-12,y-12,x+w+12,y+h+40);a=mul(a,1-.4*soft(m,8,2,4)*(1-m));a=over(a,hx("#6d6a64"),m);d=box(x,y,x+w,y+h+40);t=ph('coated_pine_diff',(188,188,188),0,.9,rot=1)/lin(.737);a=a*(1-d[...,None])+t*c*d[...,None];n=2 if two else 1
    for i in range(n):
        px=x+i*w/n
        for(u0,v0,u1,v1)in((.14,.07,.86,.42),(.14,.50,.86,.93)):
            p=box(px+u0*w/n,y+v0*h,px+u1*w/n,y+v1*h,1);gy,gx=np.gradient(gaussian_filter(p,2.2));a=mul(a,np.clip(1-2.6*(gy+gx*.6)*d,.4,1.5))
        if two and i:a=mul(a,1-.7*(1-ss(0,2.5,np.abs(X-px)))*d)
    hxp=x+w*(.88 if not two else .55);k=box(hxp,y+h*.46,hxp+7,y+h*.56);a=mul(a,1-.5*soft(k,4,3,4)*(1-k)*d);a=over(a,hx("#c9b98a"),k);return edge(a,x,y,x+w,y+h,.55,.3,22)
def foot(a,y0,c,f='concrete_wall_006_diff'):
    m=ss(y0-1.5,y0+1.5,Y);t=ph(f,(188,188,188),.3,.9)/lin(.737);a=a*(1-m[...,None])+t*c*m[...,None];return mul(a,(1+.35*(1-ss(0,5,np.abs(Y-y0-4))))*(1-.35*(1-ss(0,16,Y-y0))*(Y>y0)*0-.30*(1-ss(0,12,y0-Y))*(Y<y0)))
two=[(0,0,.5,1),(.5,0,.5,1)];three=[(0,0,.34,1),(.34,0,.32,1),(.66,0,.34,1)];sash=[(0,0,.62,1),(.62,0,.38,1)];sashT=[(0,0,.62,1),(.62,0,.38,.33),(.62,.33,.38,.67)];tee=[(0,0,.5,.32),(.5,0,.5,.32),(0,.32,.5,.68),(.5,.32,.5,.68)];bigT=[(0,0,.33,.32),(.33,0,.34,.32),(.67,0,.33,.32),(0,.32,.33,.68),(.33,.32,.34,.68),(.67,.32,.33,.68)]
def plaster(to,f='white_plaster_02_diff',k=.09,sat=.35,con=.9,off=(0,0)):return streaks(ph(f,to,sat,con,flat=.14,off=off),k)
def balcony(a,x,y,w,h,top,c,glazed=1,seed=0,panes=4,col="#e8e7e1"):
    """a closed balcony that stands out of the wall"""
    m=box(x,y,x+w,y+h);a=mul(a,1-.55*soft(m,20,10,24)*(1-m));a=over(a,hx("#d8d5cc")*.9,m)
    if glazed:a=win(a,x+6,y+6,w-12,top-6,[(i/panes,0,1/panes,1) for i in range(panes)],f=8,col=col,sill=0,rev=3,seed=seed)
    b=box(x+4,y+top,x+w-4,y+h-14);t=ph('box_profile_metal_sheet_diff',(188,188,188),0,.8,px=512)/lin(.737);a=a*(1-b[...,None])+t*c*b[...,None];a=ribs(a,x+4,y+top,x+w-4,y+h-14,23,.30);a=mul(a,1-b*.35*(1-ss(0,12,Y-y-top)));a=slab(a,x-6,y+h-16,x+w+6,y+h,hx("#9b968c"),16,.5);a=slab(a,x-3,y+top-6,x+w+3,y+top+4,hx("#cfccc4"),5,.3);return a
F={}
def L(n):
    def d(f):F[n]=f;return f
    return d
@L('panel')
def _():
    a=plaster((206,200,186),'concrete_wall_008_diff',.13,.35,.75);b=ph('white_plaster_rough_01_diff',(206,200,186),.3,.8,flat=.14);k=.45;a=a*(1-k)+b*k
    for i in range(4):
        for j in range(2):a=mul(a,1+(R.random()-.5)*.13*box(i*512,j*512,i*512+512,j*512+512,1))
    a=groove(a,[0,512,1024,1536],[0,512],7,.62,.16);C=["#7f9cb0","#c2ae78","#a4654c","#cfc9ba"]
    for j in range(2):
        for i in range(4):
            x,y=i*512,j*512
            if i==2:a=balcony(a,x+26,y+46,460,452,232,hx([C[1],C[3]][j]),1,j+3)
            else:a=win(a,x+122,y+114,268,262,sash if(i+j)%2 else two,seed=i+j*4)
    return a
@L('five')
def _():
    a=plaster((220,212,195),'plastered_wall_04_diff',.15,.5,.8);p=np.zeros((H,W),np.float32)
    for _ in range(4):x,y=R.random()*W,R.random()*H;p=np.maximum(p,box(x,y,x+90+160*R.random(),y+60+90*R.random(),14)*.5)
    a=mul(a,1+.16*p);a=groove(a,[0,1024],[0,512],4,.35,.08)
    for j in range(2):
        for i in range(4):
            x,y=i*512,j*512
            if i==1:
                a=win(a,x+68,y+116,212,258,two,seed=i+j*4);m=box(x+322,y+88,x+464,y+506);a=mul(a,1-.4*soft(m,9,2,5)*(1-m));a=win(a,x+326,y+92,134,404,[(0,0,1,.60),(0,.60,1,.40)],f=14,sill=0,seed=i+j*4);b=box(x+348,y+332,x+438,y+480,1);a=over(a,hx("#d9d6cc")*(1+.03*nz(3,3))[...,None],b);GL[:]=GL*(1-b)
                r=slab(a,x+300,y+500,x+486,y+512,hx("#8f8a80"),10,.4);a=r
                for k in range(15):b=box(x+304+k*12.8,y+372,x+307.5+k*12.8,y+502,.8);a=mul(a,1-.35*soft(b,2,4,3)*(1-b));a=over(a,hx("#4d5053"),b)
                b=box(x+298,y+366,x+488,y+373,.8);a=over(a,hx("#5b5e61"),b)
            else:a=win(a,x+120,y+118,272,256,three if i==2 else sashT if i==0 else two,seed=i+j*4)
    return a
@L('brick')
def _():
    a=ph('yellow_brick_diff',(186,172,158),.42,.85,px=256);a=mul(a,1+.05*nz(60,60)+.03*nz(14,8));a=streaks(a,.13)
    for y in(500,1012):a=slab(a,-20,y,W+20,y+13,hx("#a09587"),10,.35)
    for j in range(2):
        for i in range(4):
            x,y=i*512,j*512;m=box(x+100,y+80,x+412,y+112,1.4);a=mul(a,1-.35*soft(m,6,0,6)*(1-m));a=a*(1-m[...,None])+ph('concrete_wall_006_diff',(158,148,136),.4,.9)*m[...,None];a=win(a,x+114,y+112,284,272,two if i%2 else three,f=14,seed=i+j*4)
    return a
@L('stucco')
def _():
    a=plaster((229,221,204),'white_stucco_diff',.07,.4,.8);wh=lin(np.array([.97,.955,.92]));tr=(ph('white_plaster_rough_01_diff',(247,243,233),.2,.5))
    def st(x0,y0,x1,y1,d=9,s=.45):
        nonlocal a;a=slab(a,x0,y0,x1,y1,tr,d,s)
    for j in range(2):
        for i in range(5):st(i*512-28,j*512+18,i*512+28,j*512+492,10,.42);st(i*512-36,j*512+10,i*512+36,j*512+34,7,.35);st(i*512-36,j*512+470,i*512+36,j*512+494,7,.35)
        for i in range(4):
            x,y=i*512,j*512;st(x+126,y+80,x+386,y+418,8,.40);a=win(a,x+158,y+116,196,268,tee,f=12,sill=0,seed=i+j*4);st(x+110,y+62,x+402,y+92,12,.55);st(x+124,y+92,x+388,y+100,5,.3);st(x+116,y+392,x+396,y+418,12,.5)
            for q in(x+140,x+356):st(q,y+418,q+20,y+444,6,.4)
        st(-40,j*512+478,W+40,j*512+500,12,.5);st(-40,j*512+500,W+40,j*512+512,8,.4)
    return a
@L('newA')
def _():
    a=plaster((226,216,197),'white_stucco_diff',.05,.4,.7);t=ph('painted_plaster_wall_diff',(182,165,141),.5,.8,flat=.14)
    for i in(1,3):m=box(i*512,-9,i*512+512,H+9,1);a=mul(a,1-.3*soft(m,7,0,0)*(1-m));a=a*(1-m[...,None])+t*m[...,None]
    a=groove(a,[0,512,1024,1536],[0,512],4,.45,.1)
    for j in range(2):
        for i in range(4):
            x,y=i*512,j*512
            if i%2:
                a=win(a,x+76,y+52,360,392,[(0,0,.33,1),(.33,0,.34,1),(.67,0,.33,1)],f=11,col="#4b4e52",sill=0,rev=22,seed=i+j*4);b=box(x+48,y+292,x+464,y+464,1);a=mul(a,1-.42*soft(b,10,5,14)*(1-b));g0=np.stack([.20+.05*(1-ss(0,170,Y-y-292)),.27+.06*(1-ss(0,170,Y-y-292)),.30+.07*(1-ss(0,170,Y-y-292))],-1)
                a=a*(1-b[...,None])+(a*.42+g0*.55)*b[...,None];GL[:]=np.maximum(GL*(1-b),b*.75)
                for k in range(5):q=box(x+46+k*103,y+286,x+52+k*103,y+466,.8);a=over(a,hx("#3c3f43"),q);GL[:]=GL*(1-q)
                q=box(x+44,y+284,x+468,y+293,.8);a=over(a,hx("#54575b"),q);GL[:]=GL*(1-q);a=slab(a,x+40,y+462,x+472,y+482,hx("#8f8a82"),18,.55);q=box(x+40,y+462,x+472,y+482);GL[:]=GL*(1-q)
            else:a=win(a,x+148,y+88,216,330,[(0,0,.5,.72),(.5,0,.5,.72),(0,.72,.5,.28),(.5,.72,.5,.28)],f=11,col="#4b4e52",sill=0,rev=14,seed=i+j*4);a=ac(a,x+186,y+428,128,74) if (i,j)==(2,0) else a
    return a
@L('newB')
def _():
    a=plaster((240,238,231),'white_stucco_diff',.05,.25,.6)
    for i,c in((1,(199,128,66)),(2,(146,151,157))):m=box(i*512,-9,i*512+512,H+9,1);t=ph('painted_plaster_wall_diff',c,.75 if i==1 else .1,.7,flat=.14);a=a*(1-m[...,None])+t*m[...,None]
    a=groove(a,[512,1024,1536],[0,512],4,.42,.1)
    for j in range(2):
        for i in range(4):
            x,y=i*512,j*512
            if i==1:a=balcony(a,x+34,y+44,444,428,270,hx("#b4c0c6"),1,j+7,5,"#f0f0ec")
            elif i==2:a=win(a,x+138,y+98,236,284,sash,f=13,seed=i+j*4,col="#f0f0ec")
            else:a=win(a,x+78,y+98,356,276,[(0,0,.27,1),(.27,0,.46,1),(.73,0,.27,1)],f=13,seed=i+j*4,col="#f0f0ec")
    return ac(a,1536+350,512+402,126,76)
@L('glass')
def _():
    a=np.zeros((H,W,3),np.float32);q=np.random.default_rng(5)
    for j in range(4):
        for i in range(8):
            x,y=i*256,j*256;h=202 if j%2==0 else 256;r=room(q,x,y,256,256,q.choice([0,0,0,4,1]))*np.array([.8,1.,1.25])+np.array([.020,.034,.048])*(.7+.8*q.random());a[y:y+256,x:x+256]=r
            if j%2==0:a[y+h:y+256,x:x+256]=np.array([.020,.034,.046])*(1+.1*q.random())
            GL[y:y+256,x:x+256]=1
    c=hx("#7d868c")
    for i in range(9):b=box(i*256-5,-9,i*256+5,H+9,.8);a=mul(a,1-.35*soft(b,5,5,0)*(1-b));a=over(a,c*(1+.35*(1-ss(0,3,np.abs(X-i*256+2))))[...,None],b);GL[:]=GL*(1-b)
    for y in[0,202,256,512,714,768]:b=box(-9,y-4,W+9,y+4,.8);a=mul(a,1-.35*soft(b,5,0,5)*(1-b));a=over(a,c*(1+.35*(1-ss(0,3,np.abs(Y-y+2))))[...,None],b);GL[:]=GL*(1-b)
    b=box(-9,H-4,W+9,H+9,.8);a=over(a,c,b);GL[:]=GL*(1-b);return a
@L('ribbon')
def _():
    a=plaster((221,221,216),'concrete_wall_006_diff',.09,.12,.55);a=groove(a,[0,512,1024,1536],[0,512],4,.45,.12)
    for j in range(2):
        y=j*512
        for i in range(8):a=win(a,i*256+3,y+130,250,252,[(0,0,1,1)] if i%3 else [(0,0,1,.3),(0,.3,1,.7)],f=9,col="#50575d",sill=0,rev=20,seed=i+j*8,kind=[0,4,1,4,0,2,4,0][(i+j*3)%8])
        a=slab(a,-30,y+382,W+30,y+402,hx("#b9bab5"),14,.55);a=slab(a,-30,y+116,W+30,y+130,hx("#c9cac5"),6,.3)
    return a
@L('school')
def _():
    a=plaster((232,225,207),'white_plaster_02_diff',.12,.5,.9);a=groove(a,[0,512,1024,1536],[],4,.35,.1)
    for j in range(2):
        for i in range(4):a=win(a,i*512+54,j*512+102,404,288,bigT,f=14,seed=i+j*4+3,kind=[1,0,2,0,1,4,1,3][i+j*4])
        a=slab(a,-30,j*512+486,W+30,j*512+504,ph('white_plaster_rough_01_diff',(240,236,226),.2,.5),10,.4)
    return a
@L('works')
def _():
    global GL
    a=streaks(ph('concrete_wall_008_diff',(182,176,164),.35,.85,flat=.2),.24);a=groove(a,[0,512,1024,1536],[0,512],8,.65,.16);rs=np.clip(nz(16,150)*.6+nz(5,60)*.4-1.05,0,1);a=a*(1-rs[...,None]*.5)+a*np.array([1.05,.72,.50])*rs[...,None]*.5;q=np.random.default_rng(2)
    for i in range(4):
        x=i*512+40;m=box(x,128,x+432,392);a=mul(a,1-.4*soft(m,9,2,5)*(1-m));a=over(a,hx("#5a5a55"),m)
        for u in range(6):
            for v in range(4):
                p=(x+8+u*70,136+v*62,x+72+u*70,192+v*62);b=box(*p,.8);k=q.random()
                if k<.10:a=over(a,(.010,.010,.009),b)
                else:c=np.array([.17,.21,.20])*(.55+.8*q.random())*(1+.18*nz(7,7))[...,None];a=a*(1-b[...,None])+c*b[...,None];GL=np.maximum(GL,b)
        a=edge(a,x,128,x+432,392,.55,.3,24);a=slab(a,x-10,392,x+442,404,hx("#99958b"),9,.45)
    return a
@L('metal')
def _():
    a=ph('box_profile_metal_sheet_diff',(198,197,195),.12,.9,px=1024);r=ph('worn_corrugated_iron_diff',(150,120,98),1,1);k=ss(1.0,2.0,nz(24,120)*.7+nz(6,40)*.4)[...,None];a=a*(1-k*.5)+r*k*.5;return groove(streaks(a,.13),[],[0],6,.5,.2)
@L('garage')
def _():
    a=streaks(ph('concrete_wall_008_diff',(172,165,153),.35,.9),.24)
    for i,c in enumerate(["#5f7f98","#7d8a5c","#8c5648","#6d7478"]):
        x=i*512+44;m=box(x,148,x+424,H+40);a=mul(a,1-.45*soft(m,10,3,6)*(1-m));a=over(a,hx("#45423c"),m);t=ph('blue_metal_plate_diff',(188,188,188),.0,1.05,px=1024)/lin(.737);r=ph('green_metal_rust_diff',(188,188,188),0,1.3)/lin(.737)
        for s in(0,1):
            x0=x+12+s*202;d=box(x0,160,x0+196,H+40);a=a*(1-d[...,None])+(t*.6+r*.4)*hx(c)*d[...,None]
            for(y0,y1)in((190,560),(600,970)):
                p=box(x0+16,y0,x0+180,y1,1.2);gy,gx=np.gradient(gaussian_filter(p,2.4));a=mul(a,np.clip(1-3*(gy+gx*.6),.35,1.6));tt=(X-x0-16)/164-(Y-y0)/(y1-y0) if s else (X-x0-16)/164-1+(Y-y0)/(y1-y0);b=(1-ss(.035,.05,np.abs(tt)))*p;gy,gx=np.gradient(gaussian_filter(b,1.8));a=mul(a,np.clip(1+2.6*(-gy-gx*.6),.4,1.6))
            for hy in(230,520,650,930):b=box(x0-6 if s==0 else x0+186,hy,x0+18 if s==0 else x0+204,hy+16);a=over(a,hx("#2e2f30"),b)
        b=box(x+196,600,x+232,640);a=mul(a,1-.5*soft(b,6,4,7)*(1-b));a=over(a,hx("#3a3a3a"),b);a=edge(a,x,148,x+424,H,.6,.3,30);rs=(np.exp(-(H-Y)/70)*(.6+.5*np.clip(nz(20,20),-1,1)))*m;a=a*(1-rs[...,None]*.55)+np.array([.10,.055,.030])*rs[...,None]*.55
    return a
def house(a,seed,x0=300,x1=1380,shut=None,panes=None,w=368,y=258,h=376):
    for k,x in enumerate((x0,x1)):
        if shut is not None:
            for sx in(x-66,x+w+6):
                a=slab(a,sx,y-8,sx+60,y+h+8,(ph('painted_metal_shutter_diff',(188,188,188),0,.8)/lin(.737)*shut),10,.5)
                for b in range(9):a=mul(a,1+box(sx+7,y+4,sx+53,y+h-4)*(-.45*(1-ss(0,7,np.abs(Y-y-20-b*42)))+.16*(1-ss(0,5,np.abs(Y-y-28-b*42)))))
            fr=box(x-14,y-14,x+w+14,y+h+14);a=over(a,hx("#e9e7df"),fr);a=slab(a,x-30,y-34,x+w+30,y-14,hx("#e9e7df"),9,.5)
        a=win(a,x,y,w,h,panes or two,f=20,seed=seed+k,rev=12)
    return a
@L('hPlaster')
def _():
    a=plaster((233,225,208),'white_plaster_02_diff',.13,.5,1.0);return foot(house(a,3),932,hx("#8d857a"))
@L('hLog')
def _():
    p=H/15.;q=(Y/p)%1;rb=np.sqrt(np.clip(1-((q-.46)/.55)**2,0,1));a=ph('weathered_plank_siding_diff',(158,122,86),.9,.95,flat=.06)*.5+ph('brown_planks_09_diff',(158,122,86),.9,1.05,flat=.1)*.5;a=mul(a,.16+1.02*rb*(1.10-.38*q));row=np.floor(Y/p);a=mul(a,.88+.24*((np.sin(row*12.9898)*43758.5)%1));a=a/a.mean((0,1))*lin(np.array([146,114,80])/255.)*1.08
    for x in(2,W-52):
        for r in range(15):
            if r%2:
                c=(x+25,(r+.5)*p);d=np.hypot((X-c[0])/27,(Y-c[1])/(p*.46));m=1-ss(.94,1.02,d);t=hx("#c0935c")*(.72+.30*np.cos(d*17)*.5+.1)[...,None];a=mul(a,1-.45*soft(m,5,3,5)*(1-m));a=a*(1-m[...,None])+t*m[...,None]
    return foot(house(a,8,shut=hx("#3f78b4"),panes=tee,y=262,h=340),958,hx("#8d857a"))
@L('hSide')
def _():
    p=H/18.;q=(Y/p)%1;a=ph('white_planks_clean_diff',(219,217,210),.12,.8,rot=1);a=mul(a,(1-.60*(1-ss(0,.08,q)))*(1-.16*ss(.80,1,q))*(1+.03*nz(90,3)));a=streaks(a,.10);return foot(house(a,12,shut=hx("#3f78b4"),panes=tee,y=262,h=340),958,hx("#8d857a"))
@L('hFront')
def _():
    a=plaster((230,221,204),'white_plaster_02_diff',.13,.5,1.0,(90,300));a=win(a,220,258,368,376,two,f=20,seed=21,rev=12);a=win(a,1520,258,368,376,sash,f=20,seed=25,rev=12);a=door(a,934,214,240,770,hx("#7a4a2a"));a=slab(a,860,118,1252,172,ph('corrugated_iron_02_diff',(112,118,124),.1,.9),26,.6);return foot(a,932,hx("#8d857a"))
def shop(v,seed,sign):
    global GL
    a=plaster((213,209,200),'white_stucco_diff',.05,.25,.7);t=ph('box_profile_metal_sheet_diff',sign,.05,.35,px=512);a=slab(a,-30,40,W+30,264,t,18,.6);a=mul(a,1+box(-30,40,W+30,264)*(.10*(1-ss(0,14,Y-40))-.25*ss(250,264,Y)));I=W/v;q=np.random.default_rng(seed)
    for z in range(v):
        x=z*I;b=(x+28,300,x+I-28,936);m=box(*b);a=mul(a,1-.45*soft(m,10,3,6)*(1-m));a=over(a,hx("#3b4044"),m)
        def pane(x0,y0,x1,y1,goods=1):
            nonlocal a;global GL
            p=box(x0,y0,x1,y1,.8);X0,Y0,X1,Y1=int(x0),int(y0),min(W,int(x1)+1),min(H,int(y1)+1);w,h=X1-X0,Y1-Y0;vv,uu=np.mgrid[0:h,0:w].astype(np.float32);uu/=w;vv/=h;r=np.stack([.030+.05*(1-vv),.030+.048*(1-vv),.028+.042*(1-vv)],-1)
            for _ in range(3):cx=q.random();r+=np.exp(-(((uu-cx)/.10)**2+((vv-.06)/.018)**2))[...,None]*np.array([.75,.70,.58])   # lamps inside
            if goods:
                for s in range(4):
                    y_=.40+s*.155;r=r*(1-((vv>y_)&(vv<y_+.012))[...,None]*.6);xx=.03
                    while xx<.95:
                        ww=(.012+.05*q.random());hh=.05+.075*q.random();c=np.array([[.30,.05,.04],[.32,.24,.06],[.05,.13,.28],[.06,.20,.08],[.34,.32,.28],[.24,.11,.05],[.10,.09,.09]][q.integers(7)])*(.35+.7*q.random());b_=(uu>xx)&(uu<xx+ww)&(vv>y_-hh)&(vv<y_);r[b_]=c*.55;xx+=ww+.004
            sky=(1-ss(.05,.7,vv+(uu-.5)*.3))*.05;r=r+np.stack([sky*.7,sky*.92,sky*1.1],-1);f=np.zeros((H,W,3),np.float32);f[Y0:Y1,X0:X1]=r;f=mul(f,1-.5*(1-ss(0,26,Y-y0)));a=a*(1-p[...,None])+f*p[...,None];GL=np.maximum(GL,p)
        if z==v//2:
            c=I*.5-120;pane(x+46,318,x+28+c,918);pane(x+I-28-c,318,x+I-46,918);m=box(x+I/2-120,306,x+I/2+120,H+40);a=over(a,hx("#dfe1df")*(1+.02*nz(2,2))[...,None],m);GL=GL*(1-m);pane(x+I/2-102,330,x+I/2-8,H+2,0);pane(x+I/2+8,330,x+I/2+102,H+2,0)
            for s in(-1,1):b=box(x+I/2+s*16-3,600,x+I/2+s*16+3,770);a=over(a,hx("#b9bcbd"),b)
        else:
            pane(x+46,318,x+I/2-6,820);pane(x+I/2+6,318,x+I-46,820);b=box(x+44,834,x+I-44,926);a=a*(1-b[...,None])+ph('brushed_concrete_diff',(120,122,122),.1,.7)*b[...,None]
        a=edge(a,x+28,300,x+I-28,936,.40,.2,26)
    return foot(a,948,hx("#6f6a64"))
@L('shopA')
def _():return shop(4,4,(232,230,224))
@L('shopB')
def _():return shop(3,9,(241,239,233))
@L('bitumen')
def _():
    a=ph('asphalt_02_diff',(122,119,112),.25,.75,flat=.2)*.6+ph('concrete_floor_worn_001_diff',(118,116,110),.2,.9)*.4;a=mul(a,1+.10*nz(50,50)*.6)
    for i in range(13):x=i*W/12;a=mul(a,1-.40*(1-ss(1.5,5,np.abs(X-x-3*np.sin(Y/90+i)))));a=mul(a,1+.12*(1-ss(0,12,np.abs(X-x-12))))
    for _ in range(7):
        x,y,w,h=R.random()*W,R.random()*H,70+150*R.random(),60+90*R.random();m=box(x,y,x+w,y+h,3);a=mul(a,1-m*(.22+.18*R.random()))
    pud=ss(.9,1.5,nz(70,46));return mul(a,1-.20*pud)
@L('tin')
def _():
    a=ph('corrugated_iron_02_diff',(207,206,204),.12,.95,px=512);r=ph('worn_corrugated_iron_diff',(160,128,104),1,1);k=ss(1.1,2.1,nz(20,130)*.7+nz(6,40)*.4)[...,None];a=a*(1-k*.45)+r*k*.45;return groove(streaks(a,.10),[],[0,340,682],5,.5,.2)
@L('concrete')
def _():return streaks(ph('concrete_wall_006_diff',(172,166,155),.4,.9)*.55+ph('concrete_wall_008_diff',(172,166,155),.4,.9)*.45,.17)
@L('wood')
def _():
    n=40;p=W/n;a=ph('weathered_brown_planks_diff',(120,103,85),.7,1.0,rot=1)*.5+ph('wood_planks_grey_diff',(120,103,85),.7,1.0,rot=0)*.5;i=np.floor(X/p);r=(np.sin(i*12.9898+4)*43758.5)%1;q=(X/p)%1;a=mul(a,(.72+.62*r)*(1-.80*(1-ss(.0,.07,np.minimum(q,1-q)))));a=mul(a,1+.10*(ss(.05,.2,q)-ss(.8,.95,q)))
    for y in(256,790):a=mul(a,1-.35*np.exp(-((Y-y)/16)**2)*ss(.1,.3,q));d=np.hypot((q-.5)*p,Y-y);a=mul(a,1-.75*(1-ss(2.5,5,d)))
    return mul(a,1-.42*ss(.62,1.,Y/H)*(.8+.3*nz(30,20)*.5))
@L('plain')
def _():return streaks(ph('white_plaster_rough_01_diff',(243,242,238),.15,.55),.05)
@L('blank')
def _():
    a=plaster((214,207,193),'concrete_wall_008_diff',.15,.35,.8);b=ph('white_plaster_rough_01_diff',(214,207,193),.3,.8,flat=.14);a=a*.55+b*.45
    for i in range(4):
        for j in range(2):a=mul(a,1+(R.random()-.5)*.12*box(i*512,j*512,i*512+512,j*512+512,1))
    return groove(a,[0,512,1024,1536],[0,512],7,.62,.16)
@L('sheet')
def _():
    p=W/30.;q=(X/p)%1;t=ss(0,.10,q)-ss(.42,.52,q);d=(1-ss(.0,.05,np.abs(q-.05)))*.55-(1-ss(.0,.05,np.abs(q-.47)))*.62;a=ph('blue_metal_plate_diff',(205,204,202),.03,.8)*.65+ph('box_profile_metal_sheet_diff',(205,204,202),0,.4)*.35;a=mul(a,(.80+.26*t)*(1+d*.45));a=streaks(a,.12)
    for i in range(5):a=mul(a,1-.45*(1-ss(2,6,np.abs(X-i*512))))
    for y in(230,760):
        s=np.hypot((q-.72)*p,Y-y);a=mul(a,1-.6*(1-ss(2.5,4.5,s)))
    rs=np.clip(ss(.70,1.02,Y/H)*(.75+.35*nz(16,40)),0,1)*.72;rt=ph('green_metal_rust_diff',(128,86,58),1.1,1.1);return a*(1-rs[...,None])+(a*.35+rt*.65)*rs[...,None]
@L('site')
def _():
    a=np.ones((H,W,3),np.float32)*np.array([.017,.015,.013]);cn=streaks(ph('brushed_concrete_diff',(176,170,158),.35,.95),.2);br=ph('red_bricks_04_diff',(150,100,80),.55,.9,px=256);q=np.random.default_rng(7)
    for j in range(2):
        y=j*512;f=ss(0,460,Y-y)*(Y>=y)*(Y<y+512);a=a+f[...,None]*np.array([.030,.026,.022])
        for i in range(3):
            x=i*W/3
            if (i,j) in((0,0),(1,1),(2,1)):m=box(x+58,y+118,x+58+560,y+452);a=a*(1-m[...,None])+mul(br,1-.55*(1-ss(0,70,X-x-58)))*m[...,None]
            for b in range(3):p=box(x+150+b*190,y+20,x+162+b*190,y+452);a=over(a,hx("#8a6d45")*.55,p) if (i,j)==(1,0) else a
            m=box(x,y,x+60,y+512);a=mul(a,1-.6*soft(m,22,26,0)*(1-m));a=a*(1-m[...,None])+cn*m[...,None];a=mul(a,1-m*.35*ss(44,60,X-x))
        a=slab(a,-30,y+450,W+30,y+512,cn,20,.6)
    return a
@L('green')
def _():
    global GL
    a=np.ones((H,W,3),np.float32)*hx("#cbd6d0");a=mul(a,1+.05*nz(60,60)+.03*nz(6,90));GL[:]=1
    for i in range(9):b=box(i*256-9,-9,i*256+9,H+9);a=mul(a,1-.28*soft(b,6,5,0)*(1-b));a=over(a,hx("#e6e9e5")*(1+.10*(1-ss(0,5,np.abs(X-i*256+4))))[...,None],b);GL[:]=GL*(1-b)
    for y in(0,346,686,1022):b=box(-9,y-8,W+9,y+8);a=mul(a,1-.28*soft(b,6,0,6)*(1-b));a=over(a,hx("#e6e9e5"),b);GL[:]=GL*(1-b)
    return a
@L('ground')
def _():
    a=plaster((206,198,182),'plastered_wall_04_diff',.16,.45,.85)
    for i in(0,2,3):
        a=win(a,i*512+118,260,276,388,two if i!=2 else sash,f=16,seed=40+i,rev=12)
        for k in range(9):b=box(i*512+126+k*32,266,i*512+130+k*32,644,.8);a=mul(a,1-.25*soft(b,2,4,3)*(1-b));a=over(a,hx("#d9d8d2"),b) if i!=2 else a
    a=door(a,642,168,264,816,hx("#5b3a2c"));a=slab(a,552,68,992,118,ph('concrete_wall_006_diff',(150,145,134),.3,.9),26,.6);return foot(a,918,hx("#8a8478"))
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True);col=[];msk=[]
    for i,n in enumerate(N):
        if ONLY and i not in ONLY:continue
        GL=np.zeros((H,W),np.float32);R=np.random.default_rng(100+i);a=np.clip(F[n](),0,1);old=np.asarray(Image.open(f'{OLD}/old_{i:02d}.png').convert('RGB')).astype(np.float64);wm=old[512:,:,0]<128
        sm=np.asarray(Image.fromarray((np.clip(srgb(a),0,1)*255+.5).astype(np.uint8)).resize((1024,512),Image.LANCZOS));gm=np.asarray(Image.fromarray((np.clip(GL,0,1)*255+.5).astype(np.uint8)).resize((1024,512),Image.LANCZOS));nw=gm<128
        print(i,n,'old',old[:512][wm].mean(0).round().astype(int) if wm.any() else '-','new',sm[nw].mean(0).round().astype(int) if nw.any() else '-','glass %.2f -> %.2f'%(1-wm.mean(),1-nw.mean()),flush=True)
        Image.fromarray(sm).save(f'{OUT}/f_{i:02d}.png');Image.fromarray(gm).save(f'{OUT}/m_{i:02d}.png')
    if not ONLY or 'pack' in sys.argv:
        for k in range(4):
            s=Image.new('RGB',(1024,512*7))
            for j in range(7):
                l=k*7+j;a=lin(np.asarray(Image.open(f'{OUT}/f_{l:02d}.png')).astype(np.float32)/255);m=np.asarray(Image.open(f'{OUT}/m_{l:02d}.png')).astype(np.float32)/255
                if l not in(16,17,26):a=a*(1-.26*m[...,None])      # by day a room is darker than the street
                s.paste(Image.fromarray((np.clip(srgb(a),0,1)*255+.5).astype(np.uint8)),(0,j*512))
            s.save(f'{OUT}/fac{k+1}.webp',quality=78,method=6);print(f'fac{k+1}',os.path.getsize(f'{OUT}/fac{k+1}.webp')//1024,'KB')
        s=Image.new('L',(4*512,7*256))
        for i in range(28):s.paste(Image.open(f'{OUT}/m_{i:02d}.png').resize((512,256),Image.BOX),(i//7*512,i%7*256))
        s.save(f'{OUT}/facm.webp',quality=70,method=6);print('facm',os.path.getsize(f'{OUT}/facm.webp')//1024,'KB')
