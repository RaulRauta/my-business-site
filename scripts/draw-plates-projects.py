"""Generate three transparent engraved overlays for the Projects overview."""
from pathlib import Path
from math import sin, cos, pi, exp
from random import Random

target = Path(__file__).resolve().parents[1] / "public" / "story-first" / "plates"
target.mkdir(parents=True, exist_ok=True)
CREAM, GREEN = "#f4d9af", "#afe68d"
rng = Random(8026)

def path(points, color=CREAM, alpha=.7, width=1, closed=False):
    d = "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in points)
    return f'<path d="{d}{"Z" if closed else ""}" fill="none" stroke="{color}" stroke-width="{width:.2f}" opacity="{alpha:.2f}"/>'

def save(key, parts):
    header = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 760" width="1600" height="760" fill="none" aria-hidden="true">'
    (target / f"projects-{key}.svg").write_text(header + "\n".join(parts) + "</svg>\n", encoding="utf-8")

def dot(x,y,r,alpha, square=False):
    if square:
        return f'<rect x="{x-r:.1f}" y="{y-r:.1f}" width="{2*r:.2f}" height="{2*r:.2f}" fill="{CREAM}" opacity="{alpha:.2f}"/>'
    return f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.2f}" fill="{CREAM}" opacity="{alpha:.2f}"/>'

# A: three offset paper proofs, literally drawn as etched edge fragments.
a = []
for k, (ox, oy, w, h, slope) in enumerate([(760,237,405,326,.15),(930,143,476,370,.13),(1122,93,430,395,.14)]):
    # Every plate exposes only some bands. The centre remains uninked.
    for j in range(25):
        s = 4.2*j
        alpha = (.68 - .016*j) * (.67 + .13*k)
        a.append(path([(ox+s,oy+s), (ox+w-s,oy-(w-2*s)*slope+s), (ox+w-s,oy+h-(w-2*s)*slope-s)], alpha=alpha, width=.6+1.15*(j%4==0)))
        if j<17:
            a.append(path([(ox+s,oy+h-s),(ox+w-s,oy+h-w*slope-s)], alpha=alpha*.82, width=.8))
    # Tiny pixel marks evaporate inside the near corners.
    for iy in range(1,33):
        for ix in range(1,40):
            q = exp(-((ix-36)/11)**2-((iy-25)/12)**2) + .68*exp(-((ix-6)/8)**2-((iy-4)/8)**2)
            if q < .20 or rng.random() < .15: continue
            x, y = ox+ix*w/42, oy+iy*h/35-ix*w*slope/42
            a.append(dot(x,y,q*rng.uniform(1,3.8),q*.72,ix<11))
    for cx, cy in [(ox,oy),(ox+w,oy+h-w*slope)]:
        a.extend([path([(cx-11,cy),(cx+11,cy)], GREEN,.73),path([(cx,cy-11),(cx,cy+11)],GREEN,.73)])
a.append(path([(713,580),(855,565),(948,519),(1107,499),(1223,421),(1431,397),(1569,310)],GREEN,.66,1.3))
save("a",a)

# B: maps with distinct survey islands, tight topographic spacing and waypoints.
b=[]
for k,(cx,cy,rx,ry) in enumerate([(1010,302,215,146),(1310,218,254,158),(1393,466,249,153)]):
    for j in range(31):
        f=.25+.026*j
        pts=[]
        for i in range(97):
            t=2*pi*i/96
            r=f*(1+.1*sin(3*t+k)+.079*cos(5*t+j*.042)+.035*sin(11*t-k))
            x=cx+rx*r*cos(t)+j*.66
            y=cy+ry*r*sin(t)-rx*r*cos(t)*.23
            pts.append((x,y))
        b.append(path(pts, alpha=(.44+.26*(j%6==0))*(.60+.16*k), width=1.5 if j%6==0 else .7, closed=True))
for x in range(722,1600,12):
    for y in range(124,628,13):
        halo=exp(-((x-1200)/320)**2)*exp(-((y-370)/230)**2)
        if halo>.35 and rng.random()<.30:
            b.append(dot(x,y,halo*rng.uniform(.8,2.1),halo*.44,(x+y)%3==0))
b.append('<path d="M746 530C876 548 891 323 1014 302S1186 185 1313 217 1281 470 1398 465 1533 397 1594 363" fill="none" stroke="#afe68d" stroke-width="2" opacity=".8" stroke-dasharray="2 6" stroke-linecap="round"/>')
for x,y in [(1014,302),(1313,217),(1398,465)]:
    b.append(f'<circle cx="{x}" cy="{y}" r="9" stroke="{GREEN}" opacity=".72"/><circle cx="{x}" cy="{y}" r="3" fill="{GREEN}"/>')
save("b", b)

# C: independent diagonal exposure cuts with engraved traces and offset halftone.
c=['<defs>']
windows=[[(782,432),(878,406),(1124,118),(1045,145)],[(915,557),(1095,515),(1455,64),(1260,104)],[(1202,573),(1385,530),(1615,193),(1445,220)],[(1434,600),(1594,555),(1640,435),(1583,462)]]
for k, p in enumerate(windows):
    flat=" ".join(f"{x},{y}" for x,y in p)
    c.append(f'<clipPath id="cut-{k}"><polygon points="{flat}"/></clipPath>')
c.append('</defs>')
for k,p in enumerate(windows):
    c.append(f'<g clip-path="url(#cut-{k})">')
    for j in range(28):
        t = 75 + j*16.5
        points=[(x,t+(x-880)*(.27+.075*k) + (14+9*k)*sin(x/62+j*.17)+(10+3*k)*sin(x/179+(.06*j))) for x in range(750,1643,22)]
        c.append(path(points, alpha=(.38+.44*(j%4==0))*(.7+.1*k),width=.58+1.13*(j%4==0)))
    for y in range(170,620,12):
        for x in range(765,1630,12):
            q=exp(-((y-(470-(x-880)*.20))/110)**2)*(.54+.46*sin(x/130+k)**2)
            if q<.21 or rng.random()<.29: continue
            c.append(dot(x,y,q*rng.uniform(.8,4.0),q*.59,k in (0,3)))
    c.append('</g>')
    c.append(path([p[0],p[1],p[2]], GREEN, .44+.07*k, 1.2))
    c.append(path([p[3],p[2]], CREAM, .36, 1.4))
save("c",c)
