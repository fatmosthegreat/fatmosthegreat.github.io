"""Draws the horse race: python3 race/draw.py. Every horse shares these drawings: race.js fills in the colours, white markings and number.
Distances are in centimetres of horse, with the ground at 0 and the girth at x = 0."""
import math,random
from pathlib import Path
OUT=Path(__file__).parent
HOOF,WHITE='#8A7566','#F4F0EA'
W,H,OX,OY=400,310,210,306   # frame size, origin (ground under the girth)
f=lambda v:str(int(round(v)))
def P(p):return f(p[0]+OX)+' '+f(OY-p[1])
def rot(p,a):c,s=math.cos(a),math.sin(a);return(p[0]*c-p[1]*s,p[0]*s+p[1]*c)
def add(a,b):return(a[0]+b[0],a[1]+b[1])
def smooth(pts,closed=True,t=.5):
    n=len(pts);d='M'+P(pts[0])
    for i in range(n if closed else n-1):
        g=(lambda k:pts[k%n]) if closed else (lambda k:pts[max(0,min(n-1,k))])
        a,b,c,e=g(i-1),g(i),g(i+1),g(i+2);k=t/3*2
        c1=(b[0]+(c[0]-a[0])*k/2,b[1]+(c[1]-a[1])*k/2);c2=(c[0]-(e[0]-b[0])*k/2,c[1]-(e[1]-b[1])*k/2)
        d+='C'+P(c1)+' '+P(c2)+' '+P(c)
    return d+('Z' if closed else '')
def cap(a,ra,b,rb):
    """tapered capsule, always wound the same way"""
    L=math.dist(a,b)
    if L<1e-3:return''
    th=math.atan2(b[1]-a[1],b[0]-a[0]);g=math.acos(max(-1,min(1,(ra-rb)/L)))
    q=lambda c,r,x:(c[0]+r*math.cos(x),c[1]+r*math.sin(x))
    R=lambda r:f'{r:.1f}'.rstrip('0').rstrip('.')
    return 'M'+P(q(a,ra,th+g))+f'A{R(ra)} {R(ra)} 0 {int(g<math.pi/2)} 0 '+P(q(a,ra,th-g))+'L'+P(q(b,rb,th-g))+f'A{R(rb)} {R(rb)} 0 {int(g>math.pi/2)} 0 '+P(q(b,rb,th+g))+'Z'
def chain(pts):return''.join(cap(a,ra,b,rb) for (a,ra),(b,rb) in zip(pts,pts[1:]))
def ik(a,t,l1,l2,side):
    dx,dy=t[0]-a[0],t[1]-a[1];D=math.hypot(dx,dy);m=(l1+l2)*.998
    if D>m:k=D/m;l1*=k;l2*=k            # allow the leg to lengthen a touch at full reach
    D=max(D,abs(l1-l2)+1)
    g=math.acos(max(-1,min(1,(l1*l1+D*D-l2*l2)/(2*l1*D))));th=math.atan2(dy,dx)+side*g
    return(a[0]+l1*math.cos(th),a[1]+l1*math.sin(th))
ss=lambda x:x*x*(3-2*x)
def foot(ph,duty,front,back,lift,fold):
    """hoof path under the body: flat on the ground, then lifted, folded and swung forward. returns x,y,pastern angle"""
    ph%=1
    if ph<duty:
        u=ph/duty;return front+(back-front)*u,0,math.radians(52-22*math.sin(math.pi*u)+ (30*max(0,u-.8)/.2))
    u=(ph-duty)/(1-duty);x=back+(front-back)*ss(u)**.9
    y=lift*math.sin(math.pi*u**.75)
    a=82-fold*math.sin(math.pi*min(1,u*1.15))**1 if u<.87 else 82
    a=math.radians(82+ -30*ss(u)) + math.radians(fold)*math.sin(math.pi*u**.7)
    return x,y,a
def mix(a,b,k):return tuple(x+(y-x)*k if isinstance(x,(int,float)) else mix(x,y,k) for x,y in zip(a,b))
def leg(hind,ph,g,body,far):
    if hind and far:g=dict(g,**g.get('halt',{}))
    piv=body((-60,130) if hind else (44,122))
    fr,bk=(g['hf'],g['hb']) if hind else (g['ff'],g['fb'])
    x,y,a=foot(ph,g['duty'],fr,bk,g['hl'] if hind else g['fl'],g['fold'])
    if g.get('hang'):y=min(g['hang'],y);x+=g['reach']*y/g['hang'];a+=.5*y/g['hang']
    base=-68 if hind else 42
    hoof=(base+x,y+5)
    # a: angle of the pastern, from the hoof back up to the fetlock (90 = upright, above 90 = behind)
    fet=(hoof[0]-15*math.cos(a),hoof[1]+15*math.sin(a))
    if hind:
        s=x/60;st=add(piv,rot((0,-36),.42+.33*s+(.45 if g.get('hang') else .10)*y/40))
        hk=ik(st,fet,45,39,-1);pts=[(piv,27),(st,15),(hk,7.5),(fet,5)]
        thigh=cap(body((-66,128)),24,st,15)
    else:
        el=add(piv,rot((0,-30),-.30+.42*x/60+.12*y/40))
        hk=ik(el,fet,43,31,1);pts=[(piv,21),(el,14),(hk,6.8),(fet,5)]
        thigh=''
    c='far' if far else 'coat'
    R0=pts[2][1];up=mix(pts[1][0],hk,.86 if hind else .8)
    o=f'<path class="points" d="{cap(up,R0+(.6 if hind else 1),hk,R0)}{chain(pts[2:])}{cap(fet,5,hoof,4.5)}"/>'
    o+=f'<path class="{c}" d="{thigh}{chain(pts[:2]+[(up,R0+1.6)])}"/>'
    m,low=mix(hk,fet,.5),mix(hk,fet,.85);sock=f'{"far" if far else "near"}-{"hind" if hind else "fore"}'
    o+=f'<g class="{sock}" fill="{"#CBC4BB" if far else WHITE}"><path class="tall" d="{cap(m,6,fet,6)}"/><path d="{cap(low,6,fet,6)}{cap(fet,6,hoof,5.4)}"/></g>'
    dr=(math.cos(a),-math.sin(a));pr=(-dr[1],dr[0])      # hoof wedge
    q=lambda u,v:(hoof[0]+dr[0]*u+pr[0]*v,hoof[1]+dr[1]*u+pr[1]*v)
    if y<1:poly=[(hoof[0]-6,7),(hoof[0]+5,8),(hoof[0]+10,0),(hoof[0]-7,0)]
    else:poly=[q(-1,-6),q(-1,6),q(6,9),q(9,-5)] 
    return o+f'<path fill="{HOOF}" d="M'+'L'.join(map(P,poly))+'Z"/>'
def horse(t,g,ride=None):
    bob=g['bob']*math.cos(2*math.pi*(g['bn']*t-g['bp']));pit=g['pit']*math.sin(2*math.pi*(t-g['pp']))
    body=lambda p:add(rot((p[0],p[1]-120),pit),(0,120+bob))
    lg=[leg(h,t-o,g,body,far) for h,o,far in g['legs']]
    na=g['neck']+g['nod']*math.sin(2*math.pi*(g['bn']*t-g['np']));ha=g['head']+.5*(na-g['neck'])
    N=lambda p:body(add((40,136),rot(p,na)))           # neck space: x runs toward the poll
    poll=N((84,9));HD=lambda p:add(poll,rot(p,ha+pit))
    torso=smooth([body(p) for p in[(-85,128),(-78,147),(-58,158),(-30,154),(0,150),(26,157),(44,150),(62,128),(67,110),(56,90),(34,76),(4,76),(-26,82),(-52,90),(-76,108)]])
    neck=smooth([N(p) for p in[(-22,20),(10,27),(45,24),(74,18),(90,10),(86,-6),(70,-11),(40,-18),(4,-35),(-18,-26)]])
    head=smooth([HD(p) for p in[(-5,6),(8,10),(24,8),(44,4),(60,3),(66,-4),(62,-11),(52,-13),(36,-12),(20,-19),(4,-19),(-7,-8)]])
    ear=lambda dx:'M'+P(HD((-3+dx,6)))+'Q'+P(HD((-7+dx,17)))+' '+P(HD((g['ear']+dx,25)))+'Q'+P(HD((8+dx,16)))+' '+P(HD((7+dx,7)))+'Z'
    w=lambda k:g['sway']*math.sin(2*math.pi*(g['bn']*t-k))
    fl=g['flow']
    mane=smooth([N((88,13)),N((66,26+2*fl)),N((40,31+4*fl+w(.1))),N((14,32+5*fl+w(.3))),N((-8,27+3*fl+w(.5))),N((-2,22)),N((16,20-w(.4)/2)),N((38,18)),N((62,13))])
    fore=smooth([HD((-4,8)),HD((8,13)),HD((21,8)),HD((12,5)),HD((0,4))])
    T=body((-84,146));a=g['tail']
    tp=lambda r,o,k:add(T,rot((-r,o+w(k)*r/50),a+ (1-r/95)*g['tc']))
    tail=smooth([add(T,(8,4)),tp(22,9,0),tp(52,13,.15),tp(78,9,.3),tp(98,-2,.4),tp(74,-9,.3),tp(48,-9,.15),tp(20,-6,0),add(T,(2,-10))])
    e=HD((16,-1));n=HD((59,-2))
    bl=smooth([HD((15,7)),HD((32,4.8)),HD((48,2.4)),HD((58,1)),HD((57,-1.2)),HD((46,-.2)),HD((32,1.8)),HD((17,4))])
    muz=smooth([HD(p) for p in[(54,3),(60,3),(66,-4),(62,-11),(52,-13),(49,-10),(52,-4)]])
    eart='M'+P(HD((g['ear']-3,18)))+'L'+P(HD((g['ear'],25)))+'L'+P(HD((g['ear']+4,18)))+'Z'
    sheen=smooth([body(p) for p in[(-76,138),(-66,149),(-50,151),(-36,147),(-50,145),(-64,141)]])+smooth([N(p) for p in[(4,2),(26,7),(52,7),(70,3),(52,1),(26,-1)]])
    if g.get('only'):return rider(ride,t,g,body,HD)
    cloth=smooth([body(p) for p in[(-46,155),(-16,153),(14,154),(16,136),(12,118),(-14,114),(-46,117)]],t=.25)
    cx,cy=body((-24,136))
    number=f'<use href="#number" transform="translate({f(cx+OX)} {f(OY-cy)})rotate({-math.degrees(pit):.1f})"/>'
    jk=rider(ride,t,g,body,HD) if ride is not None else ''
    return(lg[0]+lg[1]+f'<path class="far" d="{ear(5)}"/><path class="points" d="{tail}"/>'
      f'<path class="coat" d="{torso}{neck}{head}"/>'+lg[2]+lg[3]+
      f'<path class="coat" d="{ear(0)}"/><path class="shine" d="{sheen}"/><path class="tips" d="{muz}{eart}"/><path class="points" d="{mane}{fore}"/><path class="blaze" d="{bl}"/><path class="star" stroke-width="6" stroke-linecap="round" d="M{P(HD((24,4)))}h0"/>'
      f'<path class="cloth" d="{cloth}"/>{number}'
      f'<path stroke="#140D0B" stroke-width="5" stroke-linecap="round" d="M{P(e)}h0"/><path class="nostril" stroke-width="3.500" stroke-linecap="round" d="M{P(n)}h0"/>'.replace('3.500','3.5')+jk)
PANT,PANT2,BOOT,SKIN='#F4F2EE','#B9BABD','#1D1D20','#E9B58C'
# poses, in the horse's space: hip, shoulder, hand, head, foot, how hard he pushes
POSE=dict(
 sit=((-10,164),(2,212),(44,164),(10,236),(20,112),.1,0,0,0),
 ready=((-16,170),(22,203),(56,166),(40,220),(8,112),.1,0,0,0.1),
 crouch=((-20,176),(28,194),(62,166),(48,208),(4,113),.5,0,0,0.18),
 cruise=((-5,190),(43,197),(68,172),(63,211),(-1,112),.04,0,0,.42),   # umanari: up off her back, hands still
 drive=((-24,170),(28,185),(66,166),(49,198),(4,113),1.25,0,0,0.2),
 up=((-6,186),(10,233),(46,178),(20,257),(4,112),.1,0,0,0),
 cheer=((-6,186),(1,232),(42,180),(2,258),(4,112),.1,1,1,0))
def rider(p,t,g,body,HD):
    hip,sh,ha,hd,ft,am,turn,lift,tilt=p
    push=-math.sin(2*math.pi*(g['bn']*t-g['np']))*am       # out with the horse's neck, back as it gathers
    half=lambda q:mix(q,body(q),.5)
    hip=half(add(hip,(-5*push,-3*push)));sh=half(add(sh,(7*push,-4*push)));hd=half(add(hd,(8*push,-3*push)))
    ha=body(add(ha,(17*push,5*push)));ft=body(ft)
    kn=ik(hip,ft,40,38,1);el=ik(sh,ha,28,27,-1)
    fa=add(ha,(5,3));fs=add(sh,(4+9*turn,0));fe=ik(fs,fa,28,27,-1)
    bit=HD((54,-6))
    mid=add(mix(hip,sh,.5),rot((0,5),math.atan2(sh[1]-hip[1],sh[0]-hip[0])))   # a rounded back
    wa=mix(hip,sh,.16)
    h=lambda x,y:add(hd,rot((x,y),tilt))
    pa=lambda c,d,x='':f'<path {"fill" if c[0]=="#" else "class"}="{c}"{x} d="{d}"/>'
    dark=lambda c,d:pa(c,d)+pa('#000',d,' opacity=".16"')   # the same colour in shadow
    edge=f' stroke="{PANT2}" stroke-width="3.5" paint-order="stroke"'
    toe=add(ft,(9,-3))
    band=pa('tops',cap(kn,7.4,mix(kn,ft,.2),7))
    spots=pa('spots',''.join(cap(q,5.6,add(q,(.1,0)),5.6) for q in(mix(wa,sh,k) for k in(.06,.5,.94))))
    lean=math.atan2(sh[1]-wa[1],sh[0]-wa[0]);edge_of=lambda k,out:P(add(mix(wa,sh,k),rot((0,out),lean)))
    pattern=spots+f'<path class="belt" d="M{edge_of(.75,13.5)}Q{edge_of(.12,0)} {edge_of(.75,-13.5)}"/><path class="sash" d="M{edge_of(.9,8)}L{edge_of(.1,-7)}"/>'
    if turn:                                   # facing us: two shoulders, a face, one fist in the air
        beat=5*math.sin(2*math.pi*2*t)
        ns=add(sh,(-13*turn,0));e1=mix(el,add(ns,(-21,9+beat*.5)),lift);f1=mix(ha,add(ns,(-15,37+beat)),lift)
        q=(1-turn)*9;hh=lambda x,y:P(h(x,y))
        dot=lambda x,y,w,c:f'<path stroke="{c}" stroke-width="{w}" stroke-linecap="round" d="M{hh(x,y)}h0"/>'
        return (f'<path fill="none" stroke="{BOOT}" stroke-width="2.5" d="M{P(fa)}L{P(bit)}"/>'
          +pa(SKIN,cap(sh,6,hd,6))
          +pa(PANT,cap(hip,13.5,wa,12)+cap(hip,13,kn,7.5),edge)+pa(BOOT,cap(kn,7,ft,5)+cap(ft,5,toe,3.5))+band
          +pa(SKIN,cap(fa,4.8,add(fa,(2,0)),4.8))+dark('sleeves',chain([(fs,8.5),(fe,7),(mix(fe,fa,.88),5)]))
          +pa('silk',chain([(wa,12.5),(mix(wa,sh,.55),14),(sh,11)])+cap(ns,8.5,fs,8.5))+pattern
          +pa(SKIN,cap(h(0,-2),11,h(0,-5),9.5))
          +dot(-4+q,-3,3,BOOT)+dot(4.5+q,-3,3,BOOT)+f'<path fill="#fff" d="M{hh(-5+q,-7.5)}Q{hh(q,-8.5)} {hh(5+q,-7.5)}Q{hh(4+q,-13.5)} {hh(q,-13.5)}Q{hh(-4+q,-13.5)} {hh(-5+q,-7.5)}Z"/>'
          +pa('cap','M'+hh(-13,0)+'C'+hh(-14,18)+' '+hh(14,18)+' '+hh(13,0)+'Z')
          +dark('cap','M'+hh(-9+q,1)+'Q'+hh(q,6)+' '+hh(9+q,1)+'Q'+hh(q,-4)+' '+hh(-9+q,1)+'Z')
          +pa(SKIN,cap(f1,6.6,add(f1,(1,3)),6.6))
          +dark('sleeves',cap(ns,9.7,e1,8.2)+cap(e1,8.2,mix(e1,f1,.8),6))+pa('sleeves',cap(ns,9,e1,7.2)+cap(e1,7.2,mix(e1,f1,.78),5)))
    return (dark('sleeves',chain([(fs,8),(fe,6.5),(fa,4.5)]))
      +f'<path fill="none" stroke="{BOOT}" stroke-width="2.5" d="M{P(ha)}L{P(bit)}"/>'
      +pa(SKIN,cap(sh,6,hd,6)+cap(h(2,-3),9.5,h(5,-5),8.5))
      +pa(PANT,cap(hip,13.5,wa,12)+cap(hip,13,kn,7.5),edge)
      +pa('silk',chain([(wa,12.5),(mid,13.5),(sh,11.5)]))+pattern
      +pa(BOOT,cap(kn,7,ft,5)+cap(ft,5,toe,3.5))+band
      +pa('cap','M'+P(h(-14,-4))+'C'+P(h(-15,9))+' '+P(h(-7,14))+' '+P(h(1,14))+'C'+P(h(9,14))+' '+P(h(14,8))+' '+P(h(14,1))+'L'+P(h(21,-1))+'L'+P(h(20,-3))+'L'+P(h(4,-2))+'L'+P(h(-4,-6))+'Z')
      +pa(SKIN,cap(ha,4.5,add(ha,(2,0)),4.5))
      +dark('sleeves',cap(sh,9.7,el,8.2)+cap(el,8.2,ha,5.9))+pa('sleeves',cap(sh,9,el,7)+cap(el,7,mix(el,ha,.85),4.8)))
r=math.radians
# legs: (hind?, phase, far?) drawn far first
walk=dict(duty=.62,hf=30,hb=-34,ff=32,fb=-32,hl=11,fl=13,fold=45,bob=1.5,bn=2,bp=.1,pit=r(.8),pp=0,nod=r(4),np=.2,neck=r(38),head=r(-42),ear=3,sway=2.5,flow=0,tail=r(74),tc=r(-28),
  legs=[(1,.5,1),(0,.75,1),(1,0,0),(0,.25,0)])
gal=dict(duty=.25,hf=52,hb=-50,ff=56,fb=-46,hl=34,fl=36,fold=88,bob=5,bn=1,bp=.62,pit=r(4),pp=.05,nod=r(5),np=.55,neck=r(22),head=r(-28),ear=-9,sway=5,flow=1,tail=r(8),tc=r(-16),
  legs=[(1,0,1),(0,.34,1),(1,.12,0),(0,.48,0)])
still=dict(walk,hf=0,hb=0,ff=0,fb=0,hl=0,fl=0,fold=0,bob=0,pit=0,nod=0,duty=1,sway=0,neck=r(42),head=r(-46))
# stringhalt: the far hind, his left, snaps up under the belly at the walk, hangs there and is set down hard. It is gone at a gallop
halt=dict(walk,halt=dict(duty=.5,hl=110,hang=36,reach=46,fold=35,hf=30,hb=-30))
def svg(w,h,b):return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}">{b}</svg>\n'
def grid(rows):return svg(W*12,H*len(rows),''.join(f'<g transform="translate({x*W} {y*H})">{c}</g>' for y,row in enumerate(rows) for x,c in enumerate(row)))
N=12
def put(n,s):
    p=OUT/f'{n}.svg';p.parent.mkdir(parents=True,exist_ok=True);p.write_text(s)
st=dict(still,legs=[(1,.35,1),(0,.55,1),(1,.5,0),(0,.5,0)],hf=8,hb=-8,ff=5,fb=-5)
Q=POSE;c,d,u=Q['cruise'],Q['drive'],Q['up']
# the jockey at a gallop, one row each: 0 breaking, 1 rising, 2 cruising in hand, 3-5 pushing harder, 6-8 standing up, 9 turning to us, 10 celebrating
LV=[Q['crouch'],mix(Q['crouch'],c,.5),c,mix(c,d,.35),mix(c,d,.7),d,mix(d,u,.35),mix(d,u,.75),u,mix(u,Q['cheer'],.55),Q['cheer']]
STYLE=('<style>.coat{fill:var(--coat)}.far{fill:var(--far,color-mix(in srgb,var(--coat) 69%,#000))}.shine{fill:var(--shine,color-mix(in srgb,var(--coat) 80%,#FFB58A))}'
  '.silk{fill:var(--silk)}.sleeves{fill:var(--sleeves,var(--silk))}.cap{fill:var(--cap,var(--silk))}.cloth{fill:var(--cloth,color-mix(in srgb,var(--silk) 70%,#000))}'
  '.points,.tips{fill:var(--points,#2A2120)}.points{stroke:#6B534B;stroke-width:2.4;paint-order:stroke}.nostril{stroke:#6B534B}'   # the edge keeps black points visible on a dark page
  '.star{stroke:var(--star,none)}.blaze{fill:var(--blaze,none)}.sash{fill:none;stroke:var(--sash,none);stroke-width:10;stroke-linecap:round}.belt{fill:none;stroke:var(--belt,none);stroke-width:8}.spots{fill:var(--spots,none)}.tops{fill:var(--tops,none)}#number{font:bold var(--size) Arial,sans-serif;text-anchor:middle;fill:#fff}'
  +''.join(f'.{k}{{opacity:var(--{k},0)}}' for k in('near-hind','far-hind','near-fore','far-fore','tall'))+'</style>')
def sheet(n,rows,extra=''):put(n,grid(rows).replace('">','">'+STYLE+extra,1))
# the horse, one row each: walking in, settling in the gate (6), galloping without the jockey, walking in with stringhalt
sheet('horse',[[horse(i/N,walk,Q['sit']) for i in range(N)],[horse(.5,st,mix(Q['sit'],Q['ready'],ss(i/5))) for i in range(6)],[horse(i/N,gal) for i in range(N)],[horse(i/N,halt,Q['sit']) for i in range(N)]],
  '<defs><text id="number" dy=".36em">NUMBER</text></defs>')
sheet('jockey',[[horse(i/N,dict(gal,only=1),p) for i in range(N)] for p in LV])
# The course, which every horse shares. Not upside down like the horses: y runs down the page.
S,SD,G,GD,GL='#9A9EA3','#6E7277','#5FA86B','#3F7A4B','#82C98C'
R=lambda x,y,w,h,c,rx=0:f'<rect x="{x}" y="{y}" width="{w}" height="{h}"'+(f' rx="{rx}"' if rx else '')+f' fill="{c}"/>'
put('course/gate-back',svg(340,294,R(34,26,9,264,SD)+R(166,26,8,264,SD)+R(297,26,9,264,SD)+R(34,20,272,10,SD)+R(38,158,264,34,GD,8)+R(38,234,264,7,SD)))
put('course/gate-front',svg(340,294,
  R(22,20,12,266,S)+R(306,20,12,266,S)+R(14,280,28,10,SD,4)+R(298,280,28,10,SD,4)
  +R(14,8,312,20,G,6)+R(14,8,312,7,GL,3.5)
  +R(28,172,284,30,G,9)+R(28,172,284,9,GL,4.5)+''.join(R(x,172,4,30,GD) for x in(97,168,239))+R(28,240,284,8,S)))
put('course/gate-door',svg(110,200,R(0,18,7,182-14,S)+R(0,30,104,116,G,10)+R(0,30,104,10,GL,5)+R(12,54,80,10,GD,5)+R(12,78,80,10,GD,5)+R(12,102,80,10,GD,5)+R(97,24,7,128,S,3.5)))
# winning post: a red and white lollipop on a plain white pole
put('course/post',svg(100,330,R(44,84,12,242,'#E9EAE6')+R(51,84,5,242,'#B4B7BA')+R(34,318,32,8,'#9A9EA3',3)
 +'<circle cx="50" cy="48" r="44" fill="#D8453B"/><circle cx="50" cy="48" r="27" fill="#F7F6F2"/>'))
# turf: one strip as long as the line can get, as Safari shows the joins between tiles
TURF=2900
random.seed(3)
def blades(n,lo,hi,c):
    d=''
    for i in range(n):
        x=round((i+.5)*TURF/n+random.uniform(-2,2));h=random.randint(lo,hi);l=random.randint(-4,4)
        d+=f'M{x-3} 22l{3+l}-{h} {3-l} {h}z'
    return f'<path fill="{c}" d="{d}"/>'
put('course/turf',svg(TURF,28,blades(420,9,19,GD)+blades(380,6,15,G)+blades(130,5,12,GL)+R(0,19,TURF,9,GD)).replace('<svg','<svg preserveAspectRatio="none"',1))   # or its height is rounded and it is centred in what is left, short of the line
