#!/usr/bin/env python3
"""Generate the three transparent, deterministic Contact printing plates."""
from pathlib import Path
import math as m
import random as r

base = Path(__file__).resolve().parents[1]/"public/story-first/plates"
base.mkdir(parents=True, exist_ok=True)
CREAM = "#ead7b3"
GOLD = "#c1a47d"
GREEN = "#9cbe80"

def path(d,c=CREAM,w=1,o=.65):
    return f'<path d="{d}" fill="none" stroke="{c}" stroke-width="{w:.2f}" opacity="{o:.2f}" stroke-linecap="round"/>'

def line(a,b,c=CREAM,w=1,o=.65):
    return path(f"M{a[0]:.1f} {a[1]:.1f}L{b[0]:.1f} {b[1]:.1f}",c,w,o)

def sq(x,y,s,c=CREAM,o=.65,open_=False):
    return f'<rect x="{x:.1f}" y="{y:.1f}" width="{s:.1f}" height="{s:.1f}" '+(f'fill="none" stroke="{c}" stroke-width=".85"' if open_ else f'fill="{c}"')+f' opacity="{o:.2f}"/>'

def dot(x,y,s,c=CREAM,o=.65):
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{s:.1f}" fill="{c}" opacity="{o:.2f}"/>'

def lerp(a,b,t):
    return ((1-t)*a[0]+t*b[0],(1-t)*a[1]+t*b[1])

def write(name,items):
    source='<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="760" viewBox="0 0 1600 760">\n'+'\n'.join(items)+'\n</svg>\n'
    (base/f"contact-{name}.svg").write_text(source)

def trail(items,x0,y0,x1,y1,spread,seed):
    rng=r.Random(seed)
    for i in range(38):
        progress=i/37
        for j in range(-10,11):
            distance=abs(j)/11
            if rng.random()>.15+.77*progress-.67*distance: continue
            x=x0+(x1-x0)*progress+2*rng.uniform(-1,1)
            y=y0+(y1-y0)*progress+j*spread/11+7*m.sin(progress*5)
            s=(1.1+4*progress)*(1-.67*distance)*rng.uniform(.58,1.4)
            items.append(sq(x,y,s,GREEN if rng.random()<.12 else CREAM,(.15+.56*progress)*(1-.4*distance),rng.random()<.23))

def fold():
    rng=r.Random(907)
    f=[]
    trail(f,697,536,1130,422,56,4837)
    plates=[
        ([(917,253),(1382,121),(1539,444),(1134,593)],(941,171),(1524,646),93),
        ([(918,252),(1382,120),(1218,397)],(888,205),(1477,413),86),
        ([(917,253),(1218,397),(1134,593)],(873,205),(1246,595),65),
        ([(1218,397),(1382,120),(1539,444)],(1361,99),(1514,531),100),
    ]
    for idx,(pts,a,b,n) in enumerate(plates):
        clip=f"fold-{idx}"
        f.append(f'<clipPath id="{clip}"><polygon points="'+' '.join(f"{x},{y}" for x,y in pts)+'"/></clipPath>')
        f.append(f'<g clip-path="url(#{clip})">')
        for i in range(n):
            t=i/(n-1)
            cx=a[0]+(b[0]-a[0])*t
            cy=a[1]+(b[1]-a[1])*t
            skew=[152,96,46,-85][idx]
            sx=cx-290+skew*t; sy=cy-210
            ex=cx+292; ey=cy+254-skew
            w=rng.uniform(.36,2.1)*(1+.37*m.sin(t*m.pi))
            o=rng.uniform(.29,.83)*(1-.32*idx*(idx==0))
            c=GREEN if (idx==3 and 11<i<20) else (GOLD if i%7==0 else CREAM)
            f.append(path(f"M{sx:.1f} {sy:.1f}Q{cx+skew:.1f} {cy-31:.1f} {ex:.1f} {ey:.1f}",c,w,o))
        for _ in range(26):
            x=rng.uniform(915,1530);y=rng.uniform(130,603)
            f.append(line((x,y),(x+rng.uniform(4,23),y+rng.uniform(2,12)),CREAM,.7,.32))
        f.append("</g>")
    for a,b in [((917,253),(1382,120)),((1382,120),(1539,444)),((1539,444),(1134,593)),((1134,593),(917,253)),((917,253),(1218,397)),((1218,397),(1382,120)),((1218,397),(1539,444))]:
        for _ in range(4):
            dx=rng.uniform(-3,3);dy=rng.uniform(-3,3)
            f.append(line((a[0]+dx,a[1]+dy),(b[0]+dx,b[1]+dy),CREAM,rng.uniform(.6,2.2),rng.uniform(.48,.91)))
    for i in range(27):
        t=i/27
        x,y=lerp((1121,604),(1532,461),t)
        f.append(line((x,y),(x+18,y+13+9*m.sin(t*m.pi)),GOLD,rng.uniform(.6,1.4),rng.uniform(.18,.65)))
    write("a",f)

def echo():
    rng=r.Random(416)
    f=[]
    trail(f,695,509,962,420,48,4612)
    # Opposite halves of the same hand-pulled proof, separated by the gap in the middle.
    for side in (-1,1):
        for i in range(116):
            t=i/115
            for pass_ in range(1+(i%11==0)):
                cx=1216+side*(42+123*t)
                y=335+(t-.5)*410
                s=m.sin(t*m.pi)**.75
                sx=cx+side*(207*s+87+rng.uniform(-7,7))
                sy=y-side*156*s+rng.uniform(-6,6)
                ex=cx-side*(59*s+7)+rng.uniform(-7,7)
                ey=y+side*25*s+rng.uniform(-3,3)
                c1x=cx+side*(180*s+77)
                c1y=y+side*(160*s-49)
                c2x=ex+side*(52+61*s)
                c2y=ey+side*(121*s)
                c=GREEN if side==1 and i in range(41,49) else (GOLD if pass_ or i%12==0 else CREAM)
                w=(.38+2.6*s)*rng.uniform(.45,1.26)
                o=(.23+.6*s)*rng.uniform(.5,1.04)
                f.append(path(f"M{sx:.1f} {sy:.1f}C{c1x:.1f} {c1y:.1f} {c2x:.1f} {c2y:.1f} {ex:.1f} {ey:.1f}",c,w,o))
    for k in range(550):
        x=rng.uniform(920,1545);y=rng.uniform(111,587)
        if abs(x-1218)<55 and rng.random()<.9: continue
        if rng.random()>.48*m.exp(-((x-1218)/271)**2-((y-354)/207)**2):continue
        d=rng.uniform(1,7)
        f.append(line((x,y),(x+d,y-rng.uniform(.6,5)),GOLD,rng.uniform(.38,.96),rng.uniform(.25,.55)))
    for i in range(13):
        t=i/12
        if i in (0,12): f.append(sq(1183+67*t,336-19*t,3,GREEN,.88,True))
        else:f.append(dot(1183+67*t,336-19*t,1,CREAM,.38))
    write("b",f)

def seal():
    rng=r.Random(1232)
    f=[];cx=1250;cy=330
    trail(f,704,450,1081,392,43,713)
    f.append('<g transform="translate(1250 330) rotate(-17) translate(-1250 -330)">')
    for radius in (118,131,157,191,219,232,248):
        for band in range(2 if radius in (157,219,232) else 1):
            count=68 if radius>200 else 52
            for i in range(count):
                u=2*m.pi*i/count+band*.011
                length=(2*m.pi/count)*rng.uniform(.28,1.12)
                if rng.random()<.084: continue
                ra=radius+band*2+rng.uniform(-1,1)
                a=(cx+ra*m.cos(u),cy+ra*m.sin(u)*.86)
                b=(cx+ra*m.cos(u+length),cy+ra*m.sin(u+length)*.86)
                c=GREEN if (radius==191 and .62<u<1.38) else CREAM
                f.append(path(f"M{a[0]:.1f} {a[1]:.1f}A{ra:.1f} {ra*.86:.1f} 0 0 1 {b[0]:.1f} {b[1]:.1f}",c, .58+2.6*rng.random()*(radius in (157,219,232)),rng.uniform(.38,.84)))
    for i in range(164):
        u=m.tau*i/164
        if rng.random()<.13:continue
        radius=203+rng.uniform(-2,2)
        f.append(dot(cx+radius*m.cos(u),cy+radius*m.sin(u)*.86,rng.uniform(.65,2.0),GOLD,rng.uniform(.32,.68)))
    for x in range(1070,1430,8):
        for y in range(179,488,8):
            dx=x-cx;dy=(y-cy)/.86
            rr=m.hypot(dx,dy)
            if rr>112 or rng.random()<.093:continue
            u=m.atan2(dy,dx)
            ridge=m.sin(.092*rr+u*2.7+.66*m.sin(u*3.1))*.5+.5
            size=(.26+ridge**1.5*2.6)*rng.uniform(.83,1.17)
            if dx<0:
                f.append(sq(x,y,size*1.6,CREAM,.25+.54*ridge,rr>80 and rng.random()<.22))
            else:
                f.append(dot(x,y,size,CREAM,.22+.56*ridge))
    for i in range(15):
        t=i/14
        points=[(cx-267,cy+53),(cx+267,cy-53),(cx-55,cy-233),(cx+55,cy+233)]
        for j,(x,y) in enumerate(points):
            width=2 if i in (0,14) else 1
            if j<2:
                f.append(line((x-10,y+t*65),(x+10,y+t*65),GREEN if i in (0,14) else GOLD,width,.65))
            else:
                f.append(line((x+t*65,y-10),(x+t*65,y+10),GREEN if i in (0,14) else GOLD,width,.6))
    f.append("</g>")
    write("c",f)

fold();echo();seal()
