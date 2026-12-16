"""Reproduce the three transparent ink plates for the studio's About page."""
from pathlib import Path
from math import sin, cos, pi, exp, hypot
from random import Random

OUT = Path(__file__).resolve().parents[1] / "public" / "story-first" / "plates"
CREAM = "#f4ddba"
MINT = "#a9ed9e"
random = Random(2317)

def color(c):
    return MINT if c else CREAM

def start():
    return ['<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="760" viewBox="0 0 1600 760" fill="none">']

def finish(name, svg):
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f"about-{name}.svg").write_text("\n".join(svg + ["</svg>"]) + "\n")

def path(points, c=CREAM, width=1, opacity=1):
    if len(points)<2: return ""
    return f'<path d="M{" ".join(f"{x:.1f},{y:.1f}" for x,y in points)}" stroke="{c}" stroke-width="{width:.2f}" opacity="{opacity:.2f}" stroke-linecap="round" stroke-linejoin="round"/>'

def line(x,y,xx,yy,c=CREAM,w=1,o=1):
    return path([(x,y),(xx,yy)],c,w,o)

def dot(x,y,a,o=.7,c=CREAM,square=False):
    if square: return f'<rect x="{x-a/2:.1f}" y="{y-a/2:.1f}" width="{a:.1f}" height="{a:.1f}" fill="{c}" opacity="{o:.2f}"/>'
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{a/2:.1f}" fill="{c}" opacity="{o:.2f}"/>'

def marks(svg,x,y):
    for a,b in [(0,0),(x,0),(0,y),(x,y)]:
        dx=1 if a==0 else -1
        dy=1 if b==0 else -1
        xx=746+a
        yy=57+b
        svg.extend([line(xx,yy,xx+dx*21,yy,o=.35),line(xx,yy,xx,yy+dy*21,o=.35)])

# A. Amprenta: a deliberately imperfect fingertip ring, not an icon or smooth spiral.
svg=start()
marks(svg,766,630)
angle=-.29
co,si=cos(angle),sin(angle)
def fingerprint(r, theta):
    rx = 30 + 8.7*r
    ry = 45 + 11.6*r
    x = cos(theta)*rx * (1+.075*sin(3*theta+.2)) + 15*sin(theta*2+r*.053)
    y = sin(theta)*ry * (1+.049*sin(4*theta+.6)) + 7*cos(theta*3)
    x += 2.8*sin(9*theta+r*.19)
    y += 3.0*cos(7*theta+r*.11)
    return 1130+x*co-y*si, 374+x*si+y*co

for r in range(29):
    run=[]
    for j in range(158):
        t=pi*.05 + .15*sin(r*.29) + (pi*1.95)*j/157
        x,y=fingerprint(r,t)
        slit=((t+.19*r)%1.83 < .045 and r % 4 != 0) or (r>12 and 4.55<t<4.64 and r%3==0)
        opacity = .57 + .25*sin(r*.29)**2
        # Left side is a raster impression; strokes emerge towards the whorl.
        if x < 955 + (32*cos(y*.015)) or slit or y>720:
            svg.append(path(run,width=1.1 + .88*sin(r*.41)**2,opacity=opacity))
            run=[]
            if x>710 and not slit and y<720 and j%2==r%2:
                svg.append(dot(x,y,2.1+sin(r)**2,.35+random.random()*.38,square=x<925))
        else:
            run.append((x,y))
    svg.append(path(run,width=1.1+.88*sin(r*.41)**2,opacity=.56+.25*sin(r*.29)**2))

for x in range(690,1000,11):
    for y in range(102,661,11):
        rise=366+(x-880)*.16
        cap=exp(-((y-rise)/125)**2)
        strength=cap*(x-680)/310
        if strength>random.random()*.99:
            svg.append(dot(x+random.uniform(-1,1),y,1.2+strength*3.1,.10+.34*strength,square=True))
svg.append('<path d="M719 465c95 53 187-80 250-102 75-24 110 33 175 18 42-10 62-55 34-82-33-32-82-4-69 27 15 38 79 30 130-5 75-51 108-125 245-106" stroke="#a9ed9e" stroke-width="2.1" opacity=".8" stroke-linecap="round"/>')
finish("a",svg)

# B. Pliul: ink gathers and turns at the angular folds of three overlapping paper planes.
svg=start()
marks(svg,766,630)
p0=(752,540); p1=(972,148); p2=(1435,86); p3=(1492,431); p4=(1274,668)
hinge=(1201,317)
def mix(a,b,t): return (a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t)
def fold(a,b,c,d,steps,base):
    for i in range(steps):
        t=i/(steps-1)
        p=mix(a,b,t); q=mix(c,d,t)
        k=hypot(q[0]-p[0],q[1]-p[1])
        if k<5: continue
        jitter=random.uniform(-1.3,1.3)
        p=(p[0]+jitter,p[1])
        q=(q[0],q[1]+jitter)
        qseg=.57 + .43*(1+sin(i*.18))/2
        if i%6 in (0,1):
            svg.append(path([p,mix(p,q,qseg)],width=random.uniform(.7,1.65),opacity=base*random.uniform(.32,.89)))
        elif i%9==3:
            for j in range(2,round(k/10),2):
                at=mix(p,q,j/(k/10))
                svg.append(dot(*at,1.5+random.random()*1.5,base*.64,square=True))
        else:
            bend=mix(p,q,.72)
            bend=(bend[0]+jitter*1.8,bend[1]-1)
            svg.append(path([p,bend,q],width=random.uniform(.7,1.7),opacity=base*random.uniform(.48,1)))
fold(p0,p1,hinge,p2,68,.65)
fold(p1,p2,hinge,p3,74,.77)
fold(hinge,p2,p4,p3,60,.55)
fold(p0,hinge,hinge,p4,55,.52)
svg.append(path([p0,p1,p2,p3,p4,p0],width=1.5,opacity=.65))
svg.append(path([p0,hinge,p2],width=2.15,opacity=.89))
svg.append(path([p1,hinge,p4],width=1,opacity=.69))
svg.append(path([hinge,p3],width=1,opacity=.5))
for k in range(4):
    x=704+k*13
    for j in range(12):
        y=487+j*13-k*3
        if random.random()>.29:
            svg.append(dot(x,y,1+random.random()*2.2,.26,square=True))
for i,(a,b) in enumerate([(p0,hinge),(hinge,p2),(p2,(1545,112))]):
    svg.append(line(*a,*b,c=MINT,w=2 if i!=1 else 1.6,o=.76))
svg.append(dot(*hinge,7,.9,MINT))
finish("b",svg)

# C. Pulsul: a strip of physical groove lines traces the rise and drop in a signal.
svg=start()
marks(svg,766,630)
def signal(t):
    return (77*exp(-((t-.37)/.12)**2)*sin(31*t-.8)
            +119*exp(-((t-.68)/.19)**2)*sin(23*t+.33)
            +37*exp(-((t-.88)/.17)**2)*cos(34*t))
def groove(t,r):
    cx=689+833*t
    drift=(12 + 19*sin(t*4.4))*sin(r*.14+t*7.5)**2
    cy=373+sin(t*3)*-66+signal(t)*(1+.012*r)+(r-21)*(3+6.9*exp(-((t-.65)/.3)**2))
    cy+=drift*sin(r*.43+t*4)
    return cx,cy
for r in range(46):
    run=[]
    for j in range(150):
        t = j/149
        xx,yy=groove(t,r)
        threshold=.12+.08*sin(r*.4)
        skip=(j+(r*7))%57==0 or (r%5==1 and j>124 and (j+r)%15<3)
        if t < threshold or skip:
            svg.append(path(run,width=1.02,opacity=.27+.5*sin(r*.11)**2));run=[]
            if t<threshold and (j%3==r%3):
                svg.append(dot(xx,yy,1.35+(j/149)*3.9,.2+(j*.014),square=j<13))
        else:
            run.append((xx,yy))
    svg.append(path(run,width=.74+.92*sin(r*.172)**2,opacity=.27+.54*sin(r*.11)**2))
for k in range(9):
    x=867+k*77
    svg.append(line(x,114,x,639,c=CREAM,w=.6,o=.14))
for k in range(15):
    x=752+k*51
    svg.append(line(x,637,x,649 if k%4==0 else 643,o=.31 if k%4==0 else .19))
svg.append(path([groove(j/170,22) for j in range(170)],MINT,width=2.2,opacity=.85))
for t in [.18,.47,.77,.94]:
    svg.append(dot(*groove(t,22),4.5,.9,MINT))
finish("c",svg)
