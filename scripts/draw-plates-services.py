from pathlib import Path
import math
import random

OUT = Path(__file__).resolve().parents[1] / "public/story-first/plates"
CREAM, MOSS = "#fff0d6", "#a9ed9e"

def path(d, color, width=1, opacity=1):
    return f'<path d="{d}" stroke="{color}" stroke-width="{width}" opacity="{opacity}" fill="none"/>'

def texture(seed, lo, hi, count):
    rng = random.Random(seed)
    return "".join(f'<rect x="{rng.randint(lo,hi)}" y="{rng.randint(55,674)}" width="{w}" height="{w}" fill="{rng.choice([CREAM,CREAM,MOSS])}" opacity="{rng.uniform(.09,.54):.2f}"/>' for w in rng.choices([2,4,7,10], [4,4,2,1], k=count))

def edition():
    art = []
    for i,(x,y) in enumerate([(988,358),(1061,233),(1144,106)]):
        ink = [CREAM,MOSS,CREAM][i]
        d = f'M{x},{y} l231,-77 146,126 -229,86 Z'
        art.append(f'<clipPath id="edition-{i}"><path d="{d}"/></clipPath>')
        art.append(path(d,ink,1.8,.82))
        art.append(path(f'M{x},{y} v32 l148,141 229,-85 v-32',ink,1.5,.63))
        art.append(f'<g clip-path="url(#edition-{i})">')
        for k in range(50):
            z=k*7; t=y-147+z
            art.append(path(f'M{x-9},{t} q105,-94 191,-10 t224,1',ink,1 if k%4 else 2,.48))
        art.append('</g>')
        for k in range(17):
            t=k*12
            art.append(path(f'M{x+149+t},{y+140-t*.37} l0,18',ink,1,.46))
    return texture(4,778,1512,131)+"".join(art)

def joinery():
    art=[]
    bands=[
        ('M1175 82 H1500 Q1518 82 1518 100 V267 H1398 V211 H1254 V302 H1133 V228 H1175 Z', CREAM),
        ('M1102 248 H1244 V327 H1378 V222 H1485 V412 H1432 V507 H1299 V402 H1102 Z', MOSS),
        ('M965 384 H1106 V424 H1267 V520 H1394 V604 H1302 V674 H1058 V552 H965 Z',CREAM),
    ]
    for i,(d,ink) in enumerate(bands):
        art.append(f'<clipPath id="joint-{i}"><path d="{d}"/></clipPath>')
        art.append(path(d,ink,2,.81))
        art.append(f'<g clip-path="url(#joint-{i})">')
        for k in range(83):
            x=870+k*9
            art.append(path(f'M{x} 51 V702 m-4 -524 h235 v70 h-163 v85 h213 v113 h-176',ink,1.1,.38))
        art.append('</g>')
        art.append(path(d,ink,.65,.38))
    for x,y in [(969,384),(1133,229),(1499,82),(1394,604)]:
        art.append(path(f'M{x-21} {y} h42 M{x} {y-21} v42',CREAM,1,.64))
    return texture(23,810,1522,118)+"".join(art)

def impressions():
    art=[]
    def point(cx,cy,index,r):
        angle=math.radians(index*60-90)
        return cx+math.cos(angle)*r,cy+math.sin(angle)*r
    for i,(cx,cy,r,ink) in enumerate([(1245,161,123,CREAM),(1057,337,133,CREAM),(1364,414,153,MOSS)]):
        for k in range(1,21):
            rx=r-(k-1)*r/22
            pts=[point(cx,cy,j,rx) for j in range(6)]
            a=f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
            for j in range(1,7):
                x,y=pts[j%6]
                px,py=pts[(j-1)%6]
                sx,sy=(px+x)/2,(py+y)/2
                factor=.90+math.sin(k*.7+j)*.11
                a+=f' Q{cx+(sx-cx)*factor:.1f} {cy+(sy-cy)*factor:.1f} {x:.1f} {y:.1f}'
            art.append(path(a,ink,1.7 if k%4==1 else 1,.48 if k>1 else .79))
        for j in range(6):
            x,y=point(cx,cy,j,r)
            art.append(path(f'M{x:.1f} {y:.1f} l-8 12',ink,1.5,.65))
    for k in range(23):
        w=k*4
        art.append(path(f'M{988+w} {600+w*.29} Q{1186+w} {544+w*.64} {1249+w/2} {605+w*.46} Q{1307+w} {648+w*.54} {1430+w/3} {555+w*.32}',CREAM,1,.42))
    return texture(88,777,1540,152)+"".join(art)

if __name__ == "__main__":
    for key, draw in [('a',edition),('b',joinery),('c',impressions)]:
        (OUT / f"services-{key}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="760" viewBox="0 0 1600 760">{draw()}</svg>\n', encoding="utf-8")
