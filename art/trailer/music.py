# The score of the УБ 2030 film: a night-city beat (120 a minute, E minor) with the horse-head fiddle and overtone singing over it.
# Recordings of strings, brass and drums: VSCO 2 CE and VCSL (CC0); everything else is made here.
#   python3 music.py <out.wav> [folder with the marks of the scenes]
exec(open('/home/claude/music/song.py').read())
import os
OUT=sys.argv[1];MK=sys.argv[2] if len(sys.argv)>2 else ''
ORD=[('dawn',180),('metro',120),('mcar',60),('sport',60),('drive',120),('cops',180),('club',60),('casino',60),('park',120),('job',120),('season',120),('zombie',120),('net',120),('dev',120),('logo',240)];AT={};q=0
for n,l in ORD:AT[n]=q/30;q+=l
S=.125;hz=lambda m:440*2**((m-69)/12)
for b in('arp','pad'):bus[b]=np.zeros((NS,2),np.float32)
send.update(arp=.24,pad=.20)
# ---------- synthetic voices of the city ----------
def saws(f,n,det=(-.12,-.05,0,.06,.13)):
    t=np.arange(n)/SR;return sum(2*((f*2**(d/12)*t+R.random())%1)-1 for d in det)/len(det)
def pluck(m,d=.16,g=1.,br=1.):
    n=int((d+.16)*SR);t=np.arange(n)/SR;x=saws(hz(m),n,(-.07,.0,.08));lo=fl(x,'low',500);mid=fl(x,'low',3200*br);k=np.exp(-t*15);y=(mid*k+lo*(1-k))*np.exp(-t/(d*1.3));return np.tanh(y*1.7)*env(n,.002,.05)*g
def pad(ms,d,g=1.,a=.35,cut=1500,op=0.):
    n=int((d+.5)*SR);o=np.zeros((n,2))
    for i,m in enumerate(ms):
        for c in(0,1):o[:,c]+=saws(hz(m)*(1+.0009*(c*2-1)),n,(-.14,-.05,.04,.15))
    y=fl(o/len(ms),'low',cut)
    if op:w=np.clip(np.arange(n)/SR/d,0,1)[:,None]**1.6;y=y*(1-w)+fl(o/len(ms),'low',cut*op)*w
    e=np.interp(np.arange(n)/SR,[0,a,d,d+.5],[0,1,1,0]);return y*e[:,None]*g
def stab(ms,d=.22,g=1.,cut=5200):
    n=int((d+.12)*SR);o=np.zeros((n,2));t=np.arange(n)/SR
    for m in ms:
        for c in(0,1):o[:,c]+=saws(hz(m)*(1+.0012*(c*2-1)),n)
    y=fl(o/len(ms),'low',cut);return np.tanh(y*1.9)*(np.exp(-t/(d*.9))*env(n,.002,.09))[:,None]*g
def bell(m,g=1.,d=1.6):
    t=T(d);f=hz(m);return (np.sin(2*np.pi*f*t+1.7*np.exp(-t*6)*np.sin(2*np.pi*f*3.5*t))*np.exp(-t*3.2)+.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*7))*env(len(t),.002,.1)*g
def ep(m,d,g=1.):
    t=T(d+.25);f=hz(m);return (np.sin(2*np.pi*f*t+1.1*np.exp(-t*5)*np.sin(2*np.pi*f*t))+.22*np.sin(2*np.pi*f*14*t)*np.exp(-t*30))*np.exp(-t*1.6)*env(len(t),.003,.2)*g
def gsn(g=1.):
    """a snare with a cut-off hall, the sound of neon"""
    n=int(.42*SR);t=np.arange(n)/SR;x=np.stack([fl(noise(.42)[:n],'band',[260,7800])*(np.exp(-t*24)*1.5+.42*(t<.24)*np.exp(-t*2.5)) for _ in(0,1)],1);x+=(np.sin(sweep(178+120*np.exp(-t*60)))*np.exp(-t*20))[:,None]*1.1;return np.tanh(x*1.3)*env(n,.001,.16)[:,None]*g
GS=[gsn() for _ in range(4)]
def snare(t,g=1.):add('dr',GS[R.integers(4)],t,.55*g);dr('sn',t,.42*g);dr('cp',t+.004,.26*g,R.uniform(-.2,.2))
def tom(t,m,g=1.,pan=0.):
    x=T(.45);add('dr',np.tanh((np.sin(sweep(hz(m)*(1+.9*np.exp(-x*26))))*np.exp(-x*7.5)+fl(noise(.45),'band',[300,3000])*np.exp(-x*40)*.3)*1.6),t,.55*g,pan)
def hats(t,n=16,g=1.,op=(2,6,10,14)):
    for i in range(n):
        if i in op:add('dr',D['ho'][0][:int(.17*SR)]*env(int(.17*SR),.001,.05)[:,None],t+i*S,.17*g,.22)
        else:dr('hh' if i%2==0 else 'h2',t+i*S,(.17 if i%4==0 else .10)*g,-.18 if i%2 else .2)
def beat(t,n=16,g=1.,k=(0,4,8,12),s=(4,12),h=1.):
    for i in k:
        if i<n:add('dr',kick(1,.30,47),t+i*S,.62*g)
    for i in s:
        if i<n:snare(t+i*S,g)
    if h:hats(t,n,h)
def roll(t,r,n=16,g=1.,P=(0,0,12,0,0,12,0,12,0,0,12,0,0,12,7,12)):
    """the running bass"""
    for i in range(n):
        m=r+P[i%16];x=T(.14);y=np.tanh((fl(saws(hz(m),len(x),(-.06,.07)),'low',900+700*(i%4==0))+.8*np.sin(2*np.pi*hz(m)*x))*1.8)*np.exp(-x*9)*env(len(x),.002,.03);add('bass',y,t+i*S,.62*g*(1 if i%4==0 else .82))
def arp(t,ms,n=16,g=1.,br=1.,o=0):
    for i in range(n):m=ms[(i*5+o)%len(ms)]+12*((i//4)%2);add('arp',pluck(m,.13,1.,br),t+i*S,.20*g*(1.2 if i%4==0 else .85),.65*np.sin(i*2.1))
CH=dict(Em=(40,[52,55,59,64]),C=(36,[52,55,60,64]),G=(43,[55,59,62,67]),D=(38,[54,57,62,66]),Am=(45,[52,57,60,64]),B7=(35,[51,57,59,63]),Bm=(35,[54,59,62,66]))
def strs(t,ms,d,g=1.):
    for m in ms:play('str','vl' if m>60 else 'cl',m,t,d,.30*g,R.uniform(-.5,.5),.25)
HK=[(0,71,3),(3,74,3),(6,76,4,2),(10,74,2),(12,71,2),(14,69,2),(16,67,3),(19,69,3),(22,71,6,2),(28,69,2),(30,67,2),(32,74,3),(35,76,3),(38,79,4,3),(42,76,2),(44,74,2),(46,71,2),(48,69,3),(51,71,3),(54,74,4,2),(58,71,2),(60,69,2),(62,66,2)]
def hook(t,a=0,b=64,kh=.55,sy=.13,tr=0,st=S):
    q=[(t+(x[0]-a)*st,x[1]-12+tr,x[2]*st*.96)+tuple(x[3:]) for x in HK if a<=x[0]<b]
    if kh:t0,x=khuur(q,kh);add('lead',x,t0,1.,-.12)
    if sy:
        for x in HK:
            if a<=x[0]<b:
                y=lead(x[1]+tr,x[2]*st*.86,sy);add('lead',y,t+(x[0]-a)*st,1.,.22);add('lead',y*.32,t+(x[0]-a)*st+3*S,1.,-.5)
# ================= first light: 0 – 6 =================
add('amb',np.stack([fl(noise(7),'band',[90,520])*(.6+.4*np.interp(T(7)%5,[0,2,5],[.4,1,.4])) for _ in(0,1)],1)*env(7*SR,1.5,1.)[:,None],0,.13)
add('pad',pad([40,52,59,64],2.9,.30,1.4,700,2.),0);add('pad',pad([36,52,55,64],1.9,.32,.5,1000,1.8),3.);add('pad',pad([38,54,57,62],.9,.34,.2,1600,2.6),5.)
add('khm',khoomei(82.41,[(0,8),(.7,9),(1.3,12),(2.2,10),(2.6,9),(3.1,8),(3.9,9),(4.5,12)],5.4,.17),.30)
t0,x=khuur([(.9,71,.55),(1.45,74,.55),(2.0,76,1.05,2),(3.05,74,.4),(3.45,71,.4),(3.85,69,.35),(4.2,67,.55),(4.75,69,.35),(5.1,71,.75)],.55);add('lead',x,t0)
for i,m in enumerate((64,71,67,76,71,79,76,83)*3):
    if 1.5+i*.25<5.9:add('arp',pluck(m,.18,1.,.5+i*.03),1.5+i*.25,.05+.006*i,.7*np.sin(i*1.7))
add('sfx',boom(.55,2.4,36),.02);add('sfx',boom(.85,2.2,38),4.1);dr('cc',4.1,.22);add('sfx',whoosh(.7,200,3500,.35),3.45)
add('sfx',riser(1.85,.52),4.13);add('dr',D['sc'][0],5.97-len(D['sc'][0])/SR*.72,.5)
for i in range(8):tom(5.0+i*S,52-i*2,.35+.06*i,-.5+.14*i)
# ================= the metro: 6 – 12 =================
hit(6.,.85,.2);dr('cc',6.,.35)
for t,c in((6.,'Em'),(8.,'C')):
    r,ms=CH[c];beat(t,16,1.,(0,6,8,14) if t<8 else (0,3,6,8,14));roll(t,r);arp(t,[m+12 for m in ms]);add('pad',pad(ms,1.95,.16,.02,2600),t);add('arp',stab([m+12 for m in ms],.3,.26),t);add('arp',stab([m+12 for m in ms],.2,.20),t+6*S)
n=int(3.9*SR);t=np.arange(n)/SR;L=np.interp(t,[0,.5,1.2,3.,3.9],[.15,.55,1.,.7,.25]);x=np.stack([fl(R.standard_normal(n),'band',[220,2400]) for _ in(0,1)],1)*L[:,None]*.5
w=sum(a*np.sin(sweep(np.interp(t,[0,1.3,3.9],[1.05,1.,.93])*f)) for f,a in((410,.5),(820,.35),(1235,.22)))*L*.10;add('sfx',x+w[:,None],6.05,.34)
for k in np.arange(.1,3.7,.32):
    for o in(0,.085):add('sfx',smack(.30*np.interp(k,[0,1.2,3.7],[.4,1,.4]),.42),6.05+k+o,1,.2)
t=10.;r,ms=CH['G'];beat(t,16,.9,(0,6,8,14));roll(t,r-12+12);arp(t,[m+12 for m in ms],16,.9);add('pad',pad(ms,1.95,.18,.02,1800),t)
for k in np.arange(.05,1.9,.34):
    for o in(0,.09):add('sfx',smack(.34,.36),10.+k+o)
add('sfx',np.stack([fl(noise(2.),'low',380) for _ in(0,1)],1)*env(2*SR,.05,.1)[:,None],10.,.55);add('sfx',whoosh(.5,300,3000,.4),11.72)
# ================= four cars, a beat each: 12 – 14 =================
for i,(c,p) in enumerate((('D',-.4),('D',.4),('Bm',-.3),('B7',.3))):
    t=12+i*.5;r,ms=CH[c];add('dr',kick(1,.4,44),t,.8);dr('bd',t,.6);snare(t+.25,.55+.1*i);add('arp',stab([m+12 for m in ms],.34,.42),t);add('arp',stab([m for m in ms],.34,.30),t);add('bass',reese(r-12+12*(r<38),.42,.62,1500),t);dr('cc' if i in(0,) else 'hh',t,.28)
    d=.48;a=T(d);b=(3000,3400,2600,3800)[i];add('sfx',engine(np.interp(a,[0,.06,.22,.34,d],[b*.45,b*.8,b*2.15,b*1.7,b*1.2]),.66,(6,8,6,8)[i]),t+.01,1,p*.7);add('sfx',whoosh(.3,500,6000,.35),t-.13,1,p)
for i in range(4):tom(13.5+i*S,55-i*4,.8,-.4+.25*i);dr('sx',13.5+i*S,.35+.06*i)
# ================= the night street: 14 – 18 =================
hit(14.,1.,.25,[('tk',40),('uk',40),('hk',52)])
for t,c in((14.,'Em'),(16.,'C')):
    r,ms=CH[c];beat(t,16,1.05,(0,4,8,12));roll(t,r,16,1.05);arp(t,[m+12 for m in ms],16,1.,1.2,3);add('pad',pad([m+12 for m in ms],1.95,.13,.02,3400),t)
    for i in(0,3,6,11):add('arp',stab([m+12 for m in ms],.16,.17),t+i*S)
    strs(t,[m+12 for m in ms[1:]],1.9,.55)
hook(14.,0,32,.62,.15)
rn=np.stack([fl(noise(10.2),'high',2600) for _ in(0,1)],1)*env(int(10.2*SR),.4,.6)[:,None];add('amb',rn[:int(4.4*SR)]*env(int(4.4*SR),.3,.4)[:,None],13.9,.11)
a=T(4.);add('sfx',engine(np.interp(a,[0,.9,.91,1.95,1.96,3.1,3.11,4.],[4100,6600,4800,6900,5100,7100,5400,7000]),.26),14.)
for k,p0 in((14.95,-.8),(16.1,-.8),(17.2,.8)):add('sfx',whoosh(.55,260,2600,.45),k,1,p0)
for i in range(6):tom(17.25+i*S,54-i*2,.6+.05*i,-.4+.15*i)
# ================= the chase: 18 – 24 =================
hit(18.,1.05,.35,[('tk',40),('tk',52),('uk',40),('hk',53)])
def chase(t,r,g=1.,hi=0):
    P=[0,0,1,0,0,3,1,0,0,0,1,0,5,3,1,0]
    for i in range(16):
        play('str','cs',r+P[i],t+i*S,.1,(.66 if i%4==0 else .44)*g,-.3,.05);play('str','cs',r+12+P[i],t+i*S,.1,.36*g,.3,.05)
        if hi:play('str','vs',r+24+P[i],t+i*S,.1,(.34 if i%4==0 else .22)*g,.1,.05)
        add('bass',reese(r+P[i]-12*(r>43),.115,.50*g,1500),t+i*S)
    for i in(0,4,8,12):add('dr',kick(1,.26,48),t+i*S,.66*g);dr('bm',t+i*S,.28*g)
    for i in(4,12):snare(t+i*S,g)
    for i in(2,6,7,10,14,15):dr('sx',t+i*S,.20*g,.15)
    hats(t,16,1.15*g)
    for i in(0,3,6,11):play('br','tk',r+12,t+i*S,.18,.38*g,-.25,.08);play('br','uk',r,t+i*S,.18,.36*g,.2,.08)
chase(18.,40);chase(20.,40,1.,1);chase(22.,41,1.05,1);add('pad',pad([52,53,59],1.9,.12,.05,1500),18.);add('pad',pad([52,58,64],1.9,.13,.05,1900),20.);add('pad',pad([53,59,65],1.9,.15,.05,2400),22.)
for t in(20.,22.):hit(t,.62,.0);dr('cc',t,.30)
add('sfx',siren(6.,.24),18.,1,-.35);add('sfx',siren(5.2,.15),18.7,1,.5);add('sfx',siren(3.9,.10),20.,1,0)
n=int(6*SR);t=np.arange(n)/SR;f=13.2;ch=(np.maximum(0,np.sin(2*np.pi*f*t))**5);x=fl(R.standard_normal(n),'low',420)*ch*2.2+np.sin(2*np.pi*f*2*t)*ch*.5;x*=np.interp(t,[0,.6,1.9,2.05,3.9,4.1,5.2,6],[.5,1.,.8,1.25,1.25,.7,1.,.5]);add('sfx',fl(x,'low',900),18.,.40)
a=T(6.);rp=5300+1300*np.abs(((a*.62)%1)*2-1)+300*np.sin(9*a);add('sfx',engine(rp,.22),18.);add('sfx',screech(1.1,.34),19.35,1,-.2);add('sfx',screech(.9,.30),21.3,1,.3);add('sfx',screech(1.0,.30),23.0,1,-.2)
for i in range(16):dr('sx',23.+i*S/2,.14+.022*i)
add('sfx',riser(1.4,.40),22.58)
# ================= club and casino: 24 – 28 =================
hit(24.,.8,.0)
def house(t,r,g=1.):
    for i in(0,4,8,12):add('dr',kick(1,.34,46),t+i*S,.82*g)
    for i in(4,12):dr('cp',t+i*S,.66*g,-.15);dr('cp',t+i*S+.011,.4*g,.3)
    for i in(2,6,10,14):add('dr',D['ho'][0][:int(.19*SR)]*env(int(.19*SR),.001,.06)[:,None],t+i*S,.30*g,.2)
    for i in range(16):dr('h2',t+i*S,.10*g,-.25)
    for i,o in((2,0),(3,0),(6,12),(7,0),(10,0),(11,3),(14,7),(15,10)):add('bass',np.tanh(sub(r+o-12*(r+o>47),.12,1.)*1.6),t+i*S,.66*g)
house(24.,45)
for i in(0,3,6,8,11,14):add('arp',stab([69,72,76,79],.13,.30,2200+240*i),24.+i*S)
add('amb',crowd(2.3,[(0,.5),(.6,.9),(1.4,.8),(2.3,.3)],.7),24.);add('khm',khoomei(110.,[(0,8),(.5,9),(.75,10),(1.,12),(1.5,10),(1.75,9)],1.95,.13,1),24.)
t=26.
for i in(0,6,8,14):add('dr',kick(1,.30,47),t+i*S,.62)
for i in(4,12):dr('cp',t+i*S,.34);dr('sn',t+i*S,.34)
for i in range(16):dr('hh' if i%2==0 else 'h2',t+i*S+(.028 if i%2 else 0),.20 if i%4==2 else .12,.3)
for i,m in enumerate((38,42,45,48,43,47,50,47)):add('bass',sub(m,.20,.72),t+i*2*S)
for i,ms in((0,[60,64,66,69]),(3,[60,64,66,69]),(8,[59,65,69,74]),(11,[59,65,69,74]),(14,[59,62,65,71])):
    for m in ms:add('arp',ep(m,.30,.20),t+i*S,1,R.uniform(-.5,.5))
for i,m in((0,74),(3,76),(5,78),(6,81),(8,79),(11,77),(13,74),(14,71)):play('br','hk',m-12,t+i*S,.16,.34,.2,.08)
for k in np.cumsum(np.linspace(.045,.17,17)):add('sfx',smack(.16,3.2),26.05+k,1,.5*np.sin(k*7))
for i in range(12):add('sfx',bell((76,79,83,88)[i%4]+12*(i>7),.12,.4),27.15+i*.055,1,.4)
add('amb',crowd(2.,[(0,.22),(2.,.22)],.35),26.)
# ================= the park at night: 28 – 32 =================
add('sfx',boom(.5,1.8,40),28.);dr('cc',28.,.20);add('sfx',whoosh(.6,250,2600,.3),27.7)
for t,ms,b in((28.,[67,71,74,78,83,78,74,71],43),(30.,[64,67,71,76,79,76,71,67],36)):
    for i in range(16):add('arp',bell(ms[i%8]+12,.24 if i%4==0 else .16,1.5),t+i*S,1,.6*np.sin(i*1.3))
    for i,m in((0,b),(6,b+7),(8,b+12),(14,b+7)):add('bass',sub(m,.5,.42),t+i*S)
    add('pad',pad([m for m in ms[:4]],1.95,.20,.25,1700,1.6),t);strs(t,[ms[0],ms[1],ms[2]+12],1.95,.75)
    for i in(0,8):add('dr',kick(1,.3,46),t+i*S,.42)
    for i in(4,12):dr('cp',t+i*S,.26);dr('sn',t+i*S,.18)
    for i in range(0,16,2):dr('hh',t+i*S,.12,.25)
t0,x=khuur([(28.,71,.72),(28.75,74,.35),(29.125,78,.82,2),(30.,79,.70),(30.75,76,.35),(31.125,74,.40),(31.55,71,.42)],.50);add('lead',x,t0)
add('amb',crowd(4.1,[(0,.20),(1.8,.30),(2.4,.24),(4.1,.15)],.5),28.)
# ================= work and money: 32 – 36 =================
def funk(t,r,g=1.):
    for i in(0,3,6,10):add('dr',kick(1,.24,49),t+i*S,.70*g)
    for i in(4,12):snare(t+i*S,.8*g);dr('cp',t+i*S,.34*g)
    for i in range(16):dr('hh' if i%2==0 else 'h2',t+i*S,(.22 if i%4==2 else .12)*g,.25)
    for i,o in((0,0),(2,12),(3,0),(6,10),(7,12),(8,0),(10,12),(11,10),(13,7),(14,5),(15,3)):
        x=T(.13);m=r+o;add('bass',np.tanh((fl(saws(hz(m),len(x),(-.04,.05)),'low',1500)*np.exp(-x*16)*1.4+np.sin(2*np.pi*hz(m)*x))*1.7)*np.exp(-x*7)*env(len(x),.001,.03),t+i*S,.66*g)
    for i in(2,5,10,13):add('arp',stab([r+24,r+27,r+31,r+34],.09,.24*g,4200),t+i*S)
    for i,m in((0,r+24),(3,r+27),(4,r+29),(6,r+31),(14,r+34),(15,r+31)):play('br','hk',m,t+i*S,.16,.40*g,.25,.08);play('br','tk',m-12,t+i*S,.16,.34*g,-.25,.08)
dr('cc',32.,.32);funk(32.,40);funk(34.,45-12+12)
for t in(32.,33.,34.,35.):
    for o,a in((0,1.),(.07,1.2)):add('sfx',bell(91+5*(o>0),.20*a,.7),t+.10+o,1,.4)
    add('sfx',smack(.30,2.6),t+.08,1,.4);add('sfx',shutter(.25),t+.20,1,.4)
x=horn5(.30,.30);add('sfx',x,32.62,1,-.3);n=int(.7*SR);add('sfx',fl(R.standard_normal(n),'band',[1500,9000])*np.exp(-np.arange(n)/SR*4.5)*env(n,.02,.2),33.72,.16,.4);add('sfx',siren(1.05,.20),34.,1,.1);add('sfx',smack(.8,.35),35.05)
# ================= four seasons: 36 – 40 =================
SE=((36.,'C',[72,76,79,84]),(37.,'G',[71,74,79,83]),(38.,'Am',[72,76,81,84]),(39.,'Em',[71,76,79,83]))
for k,(t,c,ms) in enumerate(SE):
    r,_=CH[c];add('sfx',whoosh(.4,300,5200,.35),t-.22);add('pad',pad([m-12 for m in ms],.95,.20,.03,2200),t);strs(t,[m for m in ms[:3]],.95,.8);dr('cc',t,.18)
    for i in range(8):add('arp',bell(ms[i%4]+(12 if i>3 else 0),.17,1.),t+i*S,1,.6*np.sin(i*1.9+k));play('str','vs',ms[(i*3)%4],t+i*S,.1,.24,-.3,.06)
    add('bass',sub(r if r<44 else r-12,.44,.55),t);add('bass',sub(r if r<44 else r-12,.30,.48),t+4*S)
    for i in(0,4):add('dr',kick(1,.28,47),t+i*S,.55)
    dr('cp',t+4*S,.34);dr('sn',t+4*S,.28)
    for i in range(0,8,2):dr('hh',t+i*S,.15,.25)
for t in(36.15,36.3,36.62,37.2,37.35,37.7):
    a=T(.12);add('sfx',np.sin(sweep(3300+900*np.sin(2*np.pi*22*a)+1500*a/.12))*env(len(a),.01,.04),t,.07,R.uniform(-.7,.7))
n=int(1.1*SR);add('sfx',np.stack([fl(R.standard_normal(n),'band',[500,1500]) for _ in(0,1)],1)*env(n,.3,.3)[:,None],38.95,.20)
for i in range(16):dr('sx',39.+i*S/2,.10+.024*i)
add('sfx',riser(.98,.42),39.0)
# ================= the dead: 40 – 44 =================
hit(40.,1.1,.75,[('ts',40),('ts',41),('us',28),('hs',52),('hs',53)])
for m,g in((64,.20),(65,.20),(70,.17),(71,.15)):play('str','vt',m,40.,3.9,g,R.uniform(-.6,.6),.3)
for t,r in((40.,28),(42.,29)):
    add('bass',reese(r+12,1.6,.62,1100),t);add('bass',sub(r+12,1.5,.60),t)
    for i,g in((0,1.),(3,.6),(10,.8),(11,.5)):add('dr',kick(1,.5,42),t+i*S,.85*g);dr('bd',t+i*S,.55*g)
    snare(t+8*S,1.25);dr('b2',t+8*S,.5)
    for i in range(0,16,2):dr('hh',t+i*S,.14,.2)
    for i in range(16):play('str','cs',r+12+[0,1,0,0,6,0,1,0][i%8],t+i*S,.1,.42,-.25,.05)
hit(42.,.8,.3)
for t,d,f,g,p in((40.25,1.3,92,.34,-.6),(41.1,1.5,74,.32,.5),(42.3,1.0,110,.28,-.2),(43.,1.1,84,.30,.4)):add('sfx',groan(d,f,g),t,1,p)
for t in np.concatenate([40.17+np.arange(3)*.10,40.57+np.arange(3)*.10,40.97+np.arange(3)*.10,41.37+np.arange(3)*.10,41.77+np.arange(3)*.10,42.17+np.arange(3)*.10,42.57+np.arange(3)*.10,42.97+np.arange(3)*.10,43.37+np.arange(3)*.10]):add('sfx',shot(.30,1.),t+R.normal(0,.004),1,.1)
for i in range(16):dr('sx',43.+i*S/2,.12+.024*i)
for i in range(4):tom(43.5+i*S,50-i*3,.9,-.4+.25*i)
# ================= friends: 44 – 48, phone and computer: 48 – 52 =================
hit(44.,.9,.2);dr('cc',44.,.4)
for t,c in((44.,'C'),(46.,'D'),(48.,'Em'),(50.,'D')):
    r,ms=CH[c];n=16;beat(t,n,1.05,(0,4,8,12),(4,12),1.2);roll(t,r,n,1.);arp(t,[m+12 for m in ms],n,1.,1.35,t>46 and 2 or 0);add('pad',pad([m+12 for m in ms],1.95,.16,.02,3600),t);strs(t,[ms[0]+12,ms[1]+12,ms[2]+12],1.92,.8)
    for i in(0,3,6,8,11,14):add('arp',stab([m+12 for m in ms],.15,.20),t+i*S)
    for m in(r,r+12):play('br','hs' if m>45 else 'us',m,t,1.8,.24,R.uniform(-.3,.3),.3)
hook(44.,32,64,.58,.15);hook(48.,0,28,.40,.11,0)
add('amb',crowd(4.2,[(0,.55),(1.9,.5),(2.1,1.2),(3.4,.8),(4.2,.2)],.85),44.);add('sfx',whoosh(.42,250,4200,.40),48.02);add('sfx',whoosh(.42,250,4200,.40),48.37)
add('sfx',riser(1.9,.50),50.05);add('dr',D['sc'][1],52-len(D['sc'][1])/SR*.72,.5)
for i in range(16):dr('sx',51.+i*S/2,.12+.030*i)
for i in range(4):tom(51.5+i*S,55-i*4,.9,-.4+.25*i)
# ================= the name: 52 – 60 =================
hit(52.,1.1,.8,[('tk',43),('uk',31),('hk',55),('ts',43),('hs',50)])
for t,c in((52.,'G'),(54.,'D')):
    r,ms=CH[c];r=r-12 if r>42 else r;beat(t,16,1.05,(0,4,8,12),(4,12),1.2);roll(t,r if r>34 else r+12,16,1.);arp(t,[m+12 for m in ms],16,.95,1.4,1);add('pad',pad([m+12 for m in ms],1.95,.18,.02,4200),t);strs(t,[ms[0]+12,ms[1]+12,ms[2]+12,ms[3]+12],1.92,.9)
    for m in(r,r+12):play('br','us' if m<44 else 'ts',m,t,1.8,.34,R.uniform(-.3,.3),.3)
    for m in(ms[0],ms[2]):play('br','hs',m,t,1.8,.28,R.uniform(-.4,.4),.3)
dr('cc',54.,.3);hook(52.,32,60,.64,.15)
for i in range(8):tom(55.+i*S,56-i*2,.55+.06*i,-.5+.14*i)
hit(56.,1.15,.8,[('tk',40),('uk',28),('hk',52),('ts',40)]);add('pad',pad([52,59,64,67,71,76],2.6,.26,.01,3000,.35),56.);strs(56.,[52,59,64,67,71,76],2.9,1.)
for m in(28,40):play('br','us' if m<38 else 'ts',m,56.,2.8,.40,0,.5)
for m in(52,59):play('br','hs',m,56.,2.8,.30,R.uniform(-.4,.4),.5)
add('bass',sub(28,2.6,.62),56.);t0,x=khuur([(56.,76,2.6,3)],.60);add('lead',x,t0);add('khm',khoomei(82.41,[(0,6),(.6,8),(1.0,9),(1.4,10),(1.9,12),(2.5,10),(2.9,8)],3.4,.17),56.05)
for i,m in enumerate((88,83,79,76,71,76,79,83,88,95)):add('arp',bell(m,.20*(1-i*.06),1.8),56.5+i*S*2,1,.6*np.sin(i*1.7))
hit(58.,.5,.6)
for n in('metro','drive','cops','club','casino','job','zombie','net','logo'):add('sfx',whoosh(.42,300,5200,.34),AT[n]-.24)
# ================= mix =================
def duck(b,pts):
    g=np.interp(np.arange(NS)/SR,[p[0] for p in pts],[p[1] for p in pts]);bus[b]*=g[:,None].astype(np.float32)
for h in(6.,14.,24.,40.,52.):
    for b in('dr','bass','str','br','lead','khm','arp','pad'):duck(b,[(0,1),(h-.11,1),(h-.09,.0),(h-.004,.0),(h,1),(LEN,1)])
# the kick makes room (the breathing of dance music)
kt=[t+i*.5 for t in(14.,16.,24.,44.,46.,48.,50.,52.,54.) for i in range(4)];sc=np.ones(NS)
for t in kt:i=int(t*SR);n=int(.26*SR);sc[i:i+n]=np.minimum(sc[i:i+n],.38+.62*(np.arange(n)/n)**.8)
for b in('pad','arp','bass','str'):bus[b]*=(1-(1-sc)*(.9 if b!='str' else .5))[:,None].astype(np.float32)
# inside the train and at the door of the club the music is behind a wall
tt=np.arange(NS)/SR;wl=np.maximum(np.interp(tt,[9.98,10.02,11.7,11.95],[0,1,1,0]),0)
for b in('dr','bass','str','br','lead','arp','pad'):bus[b]=(bus[b]*(1-wl[:,None])+fl(bus[b],'low',620)*wl[:,None]*1.15).astype(np.float32)
n=int(2.4*SR);t=np.arange(n)/SR;ir=np.zeros((n,2))
for c in(0,1):
    x=R.standard_normal(n);ir[:,c]=(fl(x,'low',2800)*np.exp(-t*2.9)+fl(x,'high',2800)*np.exp(-t*5.)*.7)*np.clip(t/.012,0,1)
    for d,g in((.011,.5),(.019,.42),(.027,.36),(.041,.3)):ir[int((d+.003*c)*SR),c]+=g*6
ir/=np.sqrt((ir**2).sum(0)).mean();rv=sum(bus[b]*send[b] for b in bus);rv=np.stack([fftconvolve(rv[:,c],ir[:,c])[:NS] for c in(0,1)],1);rv=fl(rv,'high',180)
GN=dict(dr=.90,bass=.60,str=1.0,br=.80,lead=1.30,khm=1.12,sfx=.72,amb=.80,arp=1.05,pad=1.10);GN.update(json.loads(os.environ.get('GN','{}')))
mix=sum(bus[b]*GN[b] for b in bus)+rv*.60
gz=np.interp(tt,[0,5.85,5.98,6.,13.98,14.,27.98,28.,31.98,32.,39.95,40.,43.98,44.,60],[.80,.86,.80,1.,1.05,1.05,1.05,1.2,1.2,1.05,1.12,1.02,1.02,1.05,1.05]);mix=mix*gz[:,None]
mix=fl(mix,'high',30);mix=mix-.42*fl(mix,'low',62,1)+.60*fl(mix,'high',2800,1)+.50*fl(mix,'high',8000,1);mix/=np.percentile(np.abs(mix),99.7);mix=np.tanh(mix*1.05)*.93
f=int(1.7*SR);e=int(60.0*SR);mix=mix[:e];mix[-f:]*=np.linspace(1,0,f)[:,None]**1.3;mix[:int(.3*SR)]*=np.linspace(0,1,int(.3*SR))[:,None]
import pyloudnorm as P
m=P.Meter(SR);l=m.integrated_loudness(mix);g=10**((-13.0-l)/20);y=mix*g
k=int(.004*SR);from scipy.ndimage import maximum_filter1d,uniform_filter1d
pk=maximum_filter1d(np.abs(y).max(1),2*k+1);gr=np.minimum(1,.89/np.maximum(pk,1e-6));gr=uniform_filter1d(gr,2*k+1);y=y*gr[:,None];y=np.clip(y,-.94,.94)
sf.write(OUT,y.astype(np.float32),SR,subtype='PCM_16');print('loudness before',round(l,1),'after',round(m.integrated_loudness(y),1),'peak',round(float(np.abs(y).max()),2))
if os.environ.get('STEM'):
    for b in bus:print(b,'rms',[round(20*np.log10(np.sqrt((bus[b][int(a*SR):int(c*SR)]**2).mean()*GN[b]**2)+1e-9),1) for a,c in((0,6),(6,10),(10,12),(12,14),(14,18),(18,24),(24,26),(26,28),(28,32),(32,36),(36,40),(40,44),(44,48),(48,52),(52,56),(56,59))])
