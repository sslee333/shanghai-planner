"""Build the hand-composed Shanghai travel print. No remote image assets."""
from pathlib import Path
import random,math
S=Path(__file__).resolve().parents[1]/'src';S.mkdir(exist_ok=True)
r=random.Random(12131)
b=[]
def e(s): b.append(s)
def path(d,fill='none',extra=''): e(f'<path d="{d}" fill="{fill}" {extra}/>')
def rect(x,y,w,h,c,extra=''):e(f'<rect x="{x:g}" y="{y:g}" width="{w:g}" height="{h:g}" fill="{c}" {extra}/>')
def line(x1,y1,x2,y2,c,w=1,op=1):path(f'M{x1:g} {y1:g}L{x2:g} {y2:g}','none',f'stroke="{c}" stroke-width="{w}" opacity="{op}"')
def ellipse(x,y,rx,ry,c,ex=''):e(f'<ellipse cx="{x:g}" cy="{y:g}" rx="{rx:g}" ry="{ry:g}" fill="{c}" {ex}/>')
def grid(x,y,w,h,dx,dy,color,opacity=.45):
    e(f'<g fill="{color}" opacity="{opacity}">')
    for i in range(int(w/dx)):
        for j in range(int(h/dy)):
            if r.random()<.19: continue
            e(f'<rect x="{x+i*dx:g}" y="{y+j*dy:g}" width="{max(1,dx*.32):g}" height="{max(1,dy*.26):g}"/>')
    e('</g>')
e('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 480" preserveAspectRatio="xMidYMid slice" role="img" aria-label="황푸강 건너 동방명주와 상하이 타워가 보이는 해질녘 상하이의 일러스트"><defs>
<linearGradient id="sh-sky" x1=".27" y1="0" x2=".7" y2="1" gradientUnits="objectBoundingBox" gradientTransform="scale(1)"><stop stop-color="#efaf88"/><stop offset=".48" stop-color="#f6c59a"/><stop offset="1" stop-color="#d98881"/></linearGradient>
<linearGradient id="sh-water" x1="0" y1="0" x2=".05" y2="1"><stop stop-color="#718b94"/><stop offset=".50" stop-color="#557588"/><stop offset="1" stop-color="#334f64"/></linearGradient>
<linearGradient id="sh-glass" x1="0" x2="1" y1=".1" y2=".8"><stop stop-color="#5d7884"/><stop offset=".4" stop-color="#a7a0a1"/><stop offset=".55" stop-color="#d8aaa0"/><stop offset=".68" stop-color="#657888"/><stop offset="1" stop-color="#40596f"/></linearGradient>
<linearGradient id="sh-sphere" x1=".05" x2=".9" y1=".16" y2=".8"><stop stop-color="#c78278"/><stop offset=".26" stop-color="#edb28e"/><stop offset=".42" stop-color="#ac7776"/><stop offset="1" stop-color="#525c70"/></linearGradient>
<pattern id="sh-grain" width="43" height="37" patternUnits="userSpaceOnUse"><circle cx="4" cy="3" r=".65" fill="#483e47" opacity=".15"/><circle cx="29" cy="19" r=".5" fill="#fdf4d1" opacity=".6"/><path d="m8 30 1.8-.3m11-22 1 .1" stroke="#443846" opacity=".15" stroke-width=".6"/><circle cx="42" cy="31" r=".6" fill="#fff5cd" opacity=".55"/></pattern>
<pattern id="sh-deck-window" width="7" height="5" patternUnits="userSpaceOnUse"><path d="M1 1H4" stroke="#dda58b" stroke-width="1.2" opacity=".7"/></pattern>
<clipPath id="sh-tower-clip"><path d="M578 314q7-59 11-133 3-83 17-129l11-5q13 44 17 104 9 72 15 163z"/></clipPath></defs>''')
rect(0,0,900,480,'url(#sh-sky)')
# Soft screenprinted rays, the sunset and thin horizontal cloud wisps.
ellipse(622,151,113,113,'#f9d29f','opacity=".5"');ellipse(622,151,100,100,'#ffe7b5')
for y,x,w in [(35,8,155),(72,62,110),(78,0,78),(108,138,94),(99,733,93),(132,774,127),(116,19,90),(159,20,142),(190,170,60),(45,405,54)]:
    path(f'M{x} {y}q{w*.22:g} -5 {w*.45:g} -2t{w*.55:g} 2q{-w*.34:g} .5 {-w*.44:g} 2t{-w*.56:g} -2z','#ffe0af','opacity=".62"')
for x,y in [(121,104),(151,94),(783,84),(797,76),(241,70)]:
    path(f'M{x-5} {y-1}q3 -1 5 2q2.5 -3 6 -2','none','stroke="#735f65" stroke-width="1.3" opacity=".73" stroke-linecap="round"')
# Distant planes of urban fabric.
for baseline,yr,wr,palette in [(294,(206,280),(8,37),['#cf9693','#c48e90','#d39b96','#ce9794']),(309,(217,292),(8,31),['#ad8590','#b98c92','#b38993','#ac8893'])]:
    x=-13
    while x<914:
        w=r.randint(*wr);y=r.randint(*yr)
        rect(x,y,w,baseline-y,r.choice(palette))
        if r.random()<.43: rect(x+w*.15,y-r.randint(3,8),w*.64,9,r.choice(palette))
        x+=w-1
# Mid-rise skyline, with an individual roof profile and sunlit face on each.
for x,w,h,col in [(0,23,64,'#647983'),(20,21,72,'#687c86'),(39,28,56,'#647989'),(63,19,77,'#647483'),(86,38,60,'#6b7b86'),(109,23,98,'#6f7d89'),(138,24,75,'#687784'),(158,39,55,'#6b7787'),(193,27,66,'#6c7784'),(221,32,83,'#617482'),(255,34,59,'#657887'),(291,24,73,'#627585'),(372,22,92,'#617784'),(395,18,70,'#596d7d'),(423,34,99,'#657586'),(459,18,86,'#6e7a89'),(479,21,63,'#607083'),(644,22,112,'#797d8a'),(677,39,86,'#747e88'),(720,22,97,'#78828e'),(748,26,75,'#667b88'),(786,45,84,'#657b88'),(835,24,103,'#78818a'),(861,29,78,'#687a87'),(889,28,58,'#657785')]:
    y=313-h
    path(f'M{x} 314V{y+5}l{w*.73:.1f} -5 {w*.27:.1f} 3V314z',col);path(f'M{x+w*.73:.1f} {y}l{w*.27:.1f} 3V314h{-w*.27:.1f}z','#a09398')
    if h>75: grid(x+3,y+9,w*.62,h-15,4,6,'#d3a69b',.47)
# Pearl Tower, west side of Lujiazui; tapered mast, twin anchor legs and geodesic globes.
path('M297 316l33-80h12l-22 80zm34 0 16-78h9l-1 78zm53 0-32-82-9 3 19 79z','#465c70')
path('M306 315l30-78 5 1-23 77zm62 0-22-75 4 1 29 74z','#b78c88')
rect(331,115,7,151,'#687681');rect(339.5,114,5.5,154,'#be9a90');rect(346,115,6,151,'#55687b')
line(340.7,135,340.7,220,'#e3b59d',2.3);line(337,147,335,220,'#899197',1.2)
# The two concrete legs behind the upper sphere.
path('M333 145l5-50h5l9 52z','#7d7885');path('M340 95h3l5 47-3-3z','#c89a8b')
for yy,rr in [(229,24.2),(134,13.8),(95,6.9)]:
    ellipse(342,yy,rr,rr*.87,'url(#sh-sphere)')
    e(f'<g fill="none" stroke="#665f70" stroke-width="{.92 if rr>10 else .6}" opacity=".86">')
    for t in [-.62,-.27,.22,.60]:
        ww=rr*math.sqrt(1-t*t)
        path(f'M{342-ww:.1f} {yy+t*rr*.85:.1f}q{ww:.1f} {rr*.29:.1f} {ww*2:.1f} 0')
    for t in [-.64,-.25,.22,.60]:
        path(f'M342 {yy-rr*.85:.1f}q{rr*t*2:.1f} {rr*.84:.1f} 0 {rr*1.69:.1f}')
    e('</g>')
    path(f'M{342-rr*.95:.1f} {yy+rr*.18:.1f}q{rr*.94:.1f} {rr*.23:.1f} {rr*1.89:.1f} 0','none',f'stroke="#d6a38d" stroke-width="{rr*.105:g}"')
rect(339.7,74,4.4,17,'#756b78');rect(340,70,3.8,6,'#c28d7e');line(342,50,342,71,'#676b73',1.6)
for yy in (78,85,156,166,204):rect(331 if yy>100 else 339,yy,20 if yy>100 else 6,2,'#8e7b85')
# Gold-trimmed crowned Jin Mao Tower.
p='M472 313v-74h5v-39h5v-18h5v-22h4v-17h4v-15h4v-15h3V93h3v20h3v15h4v15h4v17h4v22h5v18h5v39h5v74z'
path(p,'#627486');path('M503 95v218h28v-72h-5v-41h-5v-17h-5v-23h-4v-17h-4v-15h-4z','#928c95')
for yy,ww in [(131,11),(147,18),(163,27),(185,35),(203,45),(242,53)]:
    for d in (0,3,6): line(503-ww/2,yy+d,503+ww/2,yy+d,'#d2a99c',1.1)
for xx in (485,490,494,499,504,509,515,520): line(xx,216 if xx<489 or xx>517 else 179,xx,295,'#465f73',1,.6)
# Shanghai World Financial Center, carved trapezoid aperture.
path('M537 314l-4-221 28-12 21 233z M541 99l17-6-2 21-13 3z','#4e667a','fill-rule="evenodd"')
path('M533 93l5 4 23-10v-6z','#cba89a');path('M558 116l3-29 21 227h-14z','#a39aa1')
line(539,119,568,311,'#9ca1a8',1.9);line(550,119,530+22,297,'#a19aa5',1.1)
for yy in range(130,307,11):line(538,yy,558+(yy-130)*.05,yy-3,'#c1a4a1',.8,.54)
# Twisting Shanghai Tower, with an asymmetric crown and bending facades.
p='M578 314q7-59 11-133 3-83 17-129l11-5q13 44 17 104 9 72 15 163z'
path(p,'url(#sh-glass)')
e('<g clip-path="url(#sh-tower-clip)" fill="none">')
for k in range(-9,13):
    x=594+k*5.1
    path(f'M{x+19:.2f} 43C{x-7:.2f} 115 {x+22:.2f} 192 {x-18:.2f} 317','none',f'stroke="{("#566d7e" if k%2 else "#d0aca0")}" stroke-width="{1 if k%2 else 1.25}" opacity=".72"')
for y in range(62,312,8):
    path(f'M571 {y}q27 -1 49 -7t37 -11','none','stroke="#a5a3a5" stroke-width=".75" opacity=".74"')
e('</g>');path('M605 54q4-9 12-7l4 9q-6-3-16-2z','#a99597')
# A pair of characteristic Pudong waterfront towers.
for x,y,w in [(699,161,30),(749,179,22)]:
    path(f'M{x} 313V{y+12}l{w*.45:g}-12 {w*.55:g} 7V313z','#597080')
    path(f'M{x+w*.45:g} {y}l{w*.55:g} 7V313h{-w*.41:g}z','#7e8b95')
    for j in range(4):line(x+4+j*w*.2,y+19,x+4+j*w*.2,308,'#c3a7a1',1.15,.75)
# Lower riverfront silhouettes, louvered windows and tree line.
for x in range(-12,914,22):
    w=r.randint(16,31);y=r.randint(265,298);col=r.choice(['#516a78','#445f70','#566f7a','#4e6474'])
    rect(x,y,w,319-y,col)
    if r.random()>.36: grid(x+2,y+5,w-3,315-y,5,6,'#d3a48f',.65)
path('M0 315q96-7 176 0t150-1q116-5 191-2t163-2q114 3 220-1v22H0z','#334e60')
for x in range(-7,912,12):
    yy=r.uniform(307,313);ellipse(x,yy,r.uniform(5,12),r.uniform(3,8),r.choice(['#415a64','#47606a','#52666c']))
path('M0 320q196 1 369-2t319-2l212-1v7L0 330z','#d3a78e')
# River and broken reflections, with short strokes near the horizon and longer strokes ahead.
path('M0 328q172-2 344-5t336-3l220-2v162H0z','url(#sh-water)')
for i in range(390):
    y=r.uniform(324,479);x=r.uniform(-15,911);w=r.uniform(3,13)*(1+(y-325)/88)
    col=r.choice(['#92a0a2','#a6a5a1','#b6a8a0','#587c8b','#345e74','#c4a99a'])
    if 516<x<716 and r.random()>.37:col=r.choice(['#e8b891','#e0a987','#dca78b'])
    path(f'M{x:.1f} {y:.1f}q{w*.3:.1f} -.8 {w:.1f} -1','none',f'stroke="{col}" opacity="{r.uniform(.42,.91):.2f}" stroke-width="{r.uniform(.65,1.7):.2f}" stroke-linecap="round"')
# Small single river ferry, repeated windows, pilothouse, diagonal wake.
path('M568 376q-47 9-90 8 38 2 98-4l58-5z','#d0b49f','opacity=".9"')
path('M562 372l64-4-8 8-44 3z','#263f52')
path('M569 370l4-8 36-2 6 8z','#ecceab')
path('M576 363l30-2 1 3-32 2z','#637889')
path('M588 358l10-.8 4 2.5-16 1z','#405c70')
for x in (577,583,589,595,601,607):rect(x,366-(x-577)*.048,3,2,'#586f7e')
# Close riverboat, sheltered cabin and faint wake.
path('M161 431q-39 8-91 6 62 7 109-2l52-8z','#93a0a2','opacity=".8"')
path('M147 424q32 0 81-7l14-4-10 11-68 10z','#2b465a')
path('M156 423l5-7 46-5 9 7z','#dcaa8b')
path('M168 416l4-6 25-2 5 5z','#556a77')
for x in range(166,205,6):rect(x,417-(x-166)*.085,3.5,2.5,'#506978')
# Foreground curving Bund promenade, with rain trees, railposts and promenade lamps.
path('M0 427q51 9 104 24 59 19 116 29H0z','#263f51')
path('M0 424q73 13 124 31t106 25h-20q-47-7-95-23T0 429z','#e3b092')
for i,(x,y) in enumerate([(6,424),(25,428),(46,432),(67,438),(90,444),(116,454),(145,462),(176,471)]):
    line(x,y-12,x,y+1,'#334b58',2.2)
    if i<5:ellipse(x,y-13,2.6,2.6,'#d9a592')
path('M0 413q63 12 117 29t77 20','none','stroke="#51646b" stroke-width="1.5"')
# Side branches frame the composition without obscuring the skyline.
path('M0 393q23 3 31 28l8 16-5-1-10-20q-11-10-24-14z','#293e4c')
for x,y,rx,ry in [(0,393,26,8),(12,400,20,8),(0,407,28,8),(25,405,15,5),(12,387,10,5)]:
    ellipse(x,y,rx,ry,'#3e535c')
# Heavily reduced print grain is fully vector and works when opened offline.
rect(0,0,900,480,'url(#sh-grain)')
e('</svg>')
(S/'skyline.svg').write_text(''.join(b))
