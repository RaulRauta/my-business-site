"""Generate Process background prints; no dependencies beyond Python."""
from math import sin, cos, pi
from pathlib import Path
import random

OUT = Path(__file__).resolve().parents[1] / 'public/story-first/plates'
OUT.mkdir(parents=True, exist_ok=True)
CREAM = '#fff0d6'
GREEN = '#a9ed9e'

def path(d, color=CREAM, width=1, opacity=.6):
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="{width}" opacity="{opacity}"/>'

def points(seq):
    return 'M' + ' L'.join(f'{x:.2f},{y:.2f}' for x, y in seq)

def rect(x,y,w,h,alpha=.8,color=CREAM):
    return f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{color}" opacity="{alpha:.2f}"/>'

def cross(x,y,d=13):
    return path(f'M{x-d},{y} h{2*d} M{x},{y-d} v{2*d}', GREEN,.9,.65)

def save(name, lines):
    (OUT/f'process-{name}.svg').write_text('<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="760" viewBox="0 0 1600 760" fill="none">\n'+'\n'.join(lines)+'\n</svg>\n')

# A: physical parallel cuts make up a stepped ascent with serrated edges.
a=[]
rng=random.Random(140)
for line in range(63):
    dy=(line-31)*2.44
    seq=[]
    anchors=[(805,619),(963,619),(963,540),(1094,540),(1094,453),(1215,453),(1215,341),(1343,341),(1343,224),(1484,224),(1484,128),(1551,128)]
    for q,((x,y),(xx,yy)) in enumerate(zip(anchors, anchors[1:])):
        for j in range(13):
            t=j/12
            sx=x+(xx-x)*t; sy=y+(yy-y)*t
            if xx==x: sx+=dy*.47
            else:
                sx+=dy*.47
            sx+=1.1*sin(j*.8+q+line*.33)+.45*sin(q*2+j*1.1+line)
            sy+=dy+1.23*sin(j*.6+q+line*.15)
            seq.append((sx,sy))
    if line%6==0:
        a.append(path(points(seq[:72]),CREAM,1.25,.78))
        a.append(path(points(seq[73:]),GREEN if line in (24,30,36) else CREAM,1.25,.73))
    else: a.append(path(points(seq),CREAM,.8,.40+line%4*.10))
for i in range(245):
    x=rng.uniform(687,907); y=rng.uniform(532,704)
    if rng.random() < (x-680)/223 and rng.random()<1-abs(y-613)/100:
        q=rng.choice([2,3,4,5,8,11]); a.append(rect(4*round(x/4),4*round(y/4),q,q,rng.uniform(.25,.9),GREEN if i%10==0 else CREAM))
for x,y in [(924,673),(1176,506),(1304,395),(1443,278),(1548,66)]:
    a.append(cross(x,y))
save('a',a)

# B: engraved topographic terrain whose ridge geometry defines one surveyed route.
b=[]
cx,cy=1240,353
for r in range(17,331,5):
    seq=[]
    for j in range(241):
        t=j*pi/120
        q=r*(1+0.12*sin(3*t+r*.008)+0.085*cos(5*t-r*.01)+.047*sin(8*t+r*.025))
        seq.append((cx+q*cos(t)*1.32+20*sin(r*.01),cy+q*sin(t)*.84+17*cos(r*.012)))
    b.append(path(points(seq)+' Z',CREAM,1.25 if r%4==1 else .79,.63 if r%4==1 else .47))
for i in range(24):
    b.append(path(f'M{922+i*24},56 v{6+(i%4==0)*10}', CREAM,.8,.56))
for i in range(22):
    b.append(path(f'M892,{88+i*24} h{6+(i%4==0)*10}', CREAM,.8,.48))
route=[(876,593),(1024,593),(1081,525),(1081,470),(1182,405),(1260,427),(1311,352),(1330,245),(1425,205),(1510,160)]
b.append(path(points(route),'#10141b',7,1))
b.append(path(points(route),GREEN,1.9,.94))
for x,y in route:
    b.append(rect(x-3,y-3,6,6,.94,GREEN))
for x,y in [(891,55),(1537,55),(891,650),(1537,650)]:
    b.append(cross(x,y,15))
rng=random.Random(47)
for i in range(230):
    x=rng.uniform(760,1020); y=rng.uniform(496,695)
    if rng.random()<((x-760)/260)*max(0,1-abs(y-594)/105):
        q=rng.choice([2,2,3,5,7]); b.append(rect(x,y,q,q,rng.uniform(.18,.7),GREEN if i%12==0 else CREAM))
save('b',b)

# C: an exploded register of six physical print layers, plus exposed ink fibers.
c=[]
rng=random.Random(390)
for layer in range(6):
    shiftx=layer*45; shifty=-(layer*88)
    x=909+shiftx; y=625+shifty
    gen=lambda u,v: (x+u*1.06+v*.58,y+u*.24-v*.35)
    corners=[gen(0,0),gen(318,0),gen(318,246),gen(0,246),gen(0,0)]
    c.append(path(points(corners),GREEN if layer in (2,5) else CREAM,1.45,.82))
    c.append(path(points([(xx,yy+7) for xx,yy in corners[:3]]),CREAM,.7,.5))
    for j in range(38):
        v=12+j*5.7
        seq=[]
        for i in range(52):
            u=6+i*5.9
            ripple=(5+layer)*sin(i*.093+j*.161+layer*.6)+1.4*cos(i*.53+j*.5)
            if (i<7+layer and (i+layer*2+j*3)%11>5) or (i>35 and (i+j*2+layer)%21>17):
                if len(seq)>1: c.append(path(points(seq),CREAM,.72,.44+layer*.043))
                seq=[]
            else: seq.append(gen(u,v+ripple))
        if len(seq)>1: c.append(path(points(seq),CREAM,.72,.44+layer*.043))
    for i in range(50):
        u=rng.randrange(0,75,5); v=rng.randrange(4,224,6); xx,yy=gen(u,v); q=rng.choice([2,3,5])
        c.append(rect(xx,yy,q,q,rng.uniform(.45,.9),GREEN if i%7==0 else CREAM))
    for inset in (0,246):
        n1=gen(325,inset); n2=gen(354,inset)
        c.append(path(points([n1,n2]),GREEN,1,.75))
c.append(path('M914 663 L1146 224 M1495 712 L1579 225',GREEN,.7,.44))
for x,y in [(921,669),(1119,252),(1493,713),(1579,224)]:
    c.append(cross(x,y,11))
for i in range(20):
    c.append(path(f'M{1396+i*8},74 v{7+8*(i%5==0)}',CREAM,.7,.6))
save('c', c)
