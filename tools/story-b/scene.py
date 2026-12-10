"""Scene B: one camera, one light. Everything (floor light, bars, their shadows, his shadow) is computed from
the same pinhole camera fitted on the bars the figure was drawn against, so the layers agree by construction."""
import numpy as np, json, sys
from PIL import Image, ImageFilter
G='/tmp/claude-0/s/862371324904/scratchpad/gpt/'
OUT='/home/user/aleph-website/public/img/story-b/'
W,H=1536,1024
P=json.load(open(sys.argv[1])) if len(sys.argv)>1 else {}
g=lambda k,d: P.get(k,d)
# ---- camera (zero pitch: verticals stay vertical), fitted on the figure's bars: base(s) = VP - K/(1+c s)
CX,YH,F=768.,594.5,g('f',1300.)
VPX,KX,KY,C=2003.76,1267.95,209.67,0.099
HC=0.54                                   # camera height, m: his head (seated, ~0.95 m) sits above the horizon
def base(s): q=1/(1+C*s); return VPX-KX*q, YH+KY*q
def world(x,y): Z=F*HC/(y-YH); return (x-CX)*Z/F, Z          # image point on the floor -> (X,Z)
def proj(X,Z): return CX+F*X/Z, YH+F*HC/Z
# bars: fewer, wider spaced than the figure's reference
STEP=g('step',2.0); N=int(g('n',7))
S=[i*STEP for i in range(N)]
BW=g('bw',0.055)                          # bar width, m
BH=2.6
x0,y0=base(0); X0,Z0=world(x0,y0)
x1,y1=base(1); X1,Z1=world(x1,y1)
D=np.array([X1-X0,Z1-Z0]); SP=np.linalg.norm(D); D/=SP       # along the wall
print('bar spacing (ref) m',SP,'Z0',Z0)
# ---- light: one sun, from beyond the bars, up and to the right; on the floor its shadows run toward us and left
az=np.radians(g('az',205.)); el=np.radians(g('el',33.))
L=np.array([np.sin(az),np.cos(az)])                             # floor direction the shadows run (X,Z)
yy,xx=np.mgrid[0:H,0:W].astype(float)
floor=yy>YH+2
Zf=np.where(floor,F*HC/np.maximum(yy-YH,1e-3),1e9); Xf=(xx-CX)*Zf/F
# signed distance in front of the wall line (toward the camera)
Nrm=np.array([D[1],-D[0]]);
if Nrm@np.array([0-X0,0-Z0])<0: Nrm=-Nrm
front=(Xf-X0)*Nrm[0]+(Zf-Z0)*Nrm[1]
sh=np.zeros((H,W))
bars=[]
for s in S:
    q=s*SP; bx,bz=X0+D[0]*q,Z0+D[1]*q
    Ln=BH/np.tan(el)
    rx,rz=Xf-bx,Zf-bz
    along=rx*L[0]+rz*L[1]; across=np.abs(rx*-L[1]+rz*L[0])
    pen=BW*0.5+along*g('pen',0.05)
    soft=0.004+along*g('soft',0.06)
    a=np.clip((pen-across)/soft+0.5,0,1)*(along>0)*np.clip(1-along/Ln,0,1)**g('fall',1.3)
    a*=np.clip(along/0.02,0,1)
    sh=np.maximum(sh,a)
    bars.append((s,bx,bz))
sh*=floor*(front>-0.02)
# floor light: lit paper, a soft occlusion along the wall, the far floor and the edges fading into paper
ao=np.exp(-np.maximum(front,0)/g('aow',0.35))*(front>-0.02)*floor
dist=np.sqrt((Xf-X0)**2+(Zf-Z0)**2)
reach=np.clip(1-(dist-1.0)/g('reach',3.2),0,1)               # the floor lit around him, not to the page's edge
reach=reach*reach*(3-2*reach)
edgeR=np.clip((W-xx)/(0.30*W),0,1); edgeR=edgeR*edgeR*(3-2*edgeR)
edgeL=np.clip((xx-0.30*W)/(0.22*W),0,1); edgeL=edgeL*edgeL*(3-2*edgeL)
edgeB=np.clip((H-yy)/(0.05*H),0,1)
vis=reach*edgeR*edgeL*edgeB
PAPER=np.array([251,250,247.]); NAVY=np.array([18,28,57.])
SH=g('shade',0.34)
floorTone=0.035+0.10*ao                                      # the floor a breath darker than the paper, deeper at the wall
room=PAPER-(PAPER-np.array([222,227,238.]))*(floorTone*vis*floor*(front>-0.02))[...,None]/0.135
room=np.clip(room,0,255)
Image.fromarray(room.astype(np.uint8)).save(OUT+'prison-room.webp',quality=94,method=6)
np.save('room.npy',room)
barsh=(sh*vis)
# ---- his shadow: his outline laid on the floor along the light, soft, plus a contact shadow where he touches it
man=np.asarray(Image.open(G+'man.webp')).astype(float); MA=man[...,3]/255
ZM=g('zm',3.05)
ys,xs=np.where(MA>0.5)
hgt=HC-(ys-YH)*ZM/F                                           # height above the floor, on his plane
Xm=(xs-CX)*ZM/F
dl=hgt/np.tan(el)
fx,fz=Xm+L[0]*dl,ZM+L[1]*dl
ok=fz>0.4
px,py=proj(fx[ok],fz[ok])
cast=np.zeros((H,W))
ix=np.clip(px.round().astype(int),0,W-1); iy=np.clip(py.round().astype(int),0,H-1)
wgt=np.exp(-dl[ok]/g('mfall',0.9)); np.add.at(cast,(iy,ix),wgt); cast=np.clip(cast,0,1)
c8=Image.fromarray((cast*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))
cast=np.asarray(c8.filter(ImageFilter.GaussianBlur(g('mblur',14))))/255.
low=np.zeros((H,W)); low[ys[hgt<0.07],xs[hgt<0.07]]=1
lowc=np.asarray(Image.fromarray((low*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(5)))/255.
lowb=np.asarray(Image.fromarray((low*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(18)))/255.
mansh=np.clip(cast*g('mcast',0.45)+np.clip(lowc*2.2,0,1)*0.5+np.clip(lowb*2,0,1)*0.25,0,0.85)*floor*np.clip(vis*1.5,0,1)
np.save('barsh.npy',barsh); np.save('mansh.npy',mansh)
sh8=np.dstack([barsh*255,mansh*255,np.zeros((H,W))]).clip(0,255).astype(np.uint8)
Image.fromarray(sh8).resize((W//2,H//2),Image.LANCZOS).save(OUT+'prison-shade.webp',quality=92,method=6)
# ---- bars: simple boxes, one face toward us and a lit edge; lighter as they recede; tops into the paper
svg=[];defs=[]
ytop=-40
for i,(s,bx,bz) in enumerate(bars):
    xc,yb=base(s); Z=bz
    w=F*BW/Z
    xl,xr=xc-w/2,xc+w/2
    t=i/max(1,N-1)
    depth=t**g('dpow',0.9)
    col=NAVY+(np.array(g('far',[150,168,210]))-NAVY)*depth*0.75
    hi=col+(np.array([120,140,185.])-col)*0.55
    op=1-0.82*depth
    hex_=lambda c:'#%02x%02x%02x'%tuple(int(v) for v in np.clip(c,0,255))
    # vertical: solid near the floor, into paper toward the top of the frame
    ytop=YH-F*(BH-HC)/Z                                         # its top, on the same camera: the row's tops converge too
    defs.append(f'<linearGradient id="v{i}" gradientUnits="userSpaceOnUse" x1="0" y1="{yb:.1f}" x2="0" y2="{ytop:.1f}">'
                f'<stop offset="0" stop-color="{hex_(col*0.92)}" stop-opacity="{op:.3f}"/>'
                f'<stop offset="0.08" stop-color="{hex_(col)}" stop-opacity="{op:.3f}"/>'
                f'<stop offset="0.55" stop-color="{hex_(col)}" stop-opacity="{op*0.85:.3f}"/>'
                f'<stop offset="1" stop-color="{hex_(col)}" stop-opacity="0"/></linearGradient>')
    defs.append(f'<linearGradient id="h{i}" gradientUnits="userSpaceOnUse" x1="0" y1="{yb:.1f}" x2="0" y2="{ytop:.1f}">'
                f'<stop offset="0" stop-color="{hex_(hi)}" stop-opacity="{op:.3f}"/>'
                f'<stop offset="0.55" stop-color="{hex_(hi)}" stop-opacity="{op*0.85:.3f}"/>'
                f'<stop offset="1" stop-color="{hex_(hi)}" stop-opacity="0"/></linearGradient>')
    slope=KY/KX  # base line: y rises as x goes right
    ybl=yb+(xc-xl)*slope; ybr=yb-(xr-xc)*slope
    xe=xr-w*0.28
    svg.append(f'<path d="M{xl:.2f} {ytop:.1f} L{xe:.2f} {ytop:.1f} L{xe:.2f} {yb+(xc-xe)*slope:.2f} L{xl:.2f} {ybl:.2f}Z" fill="url(#v{i})"/>')
    svg.append(f'<path d="M{xe:.2f} {ytop:.1f} L{xr:.2f} {ytop:.1f} L{xr:.2f} {ybr:.2f} L{xe:.2f} {yb+(xc-xe)*slope:.2f}Z" fill="url(#h{i})"/>')
open(OUT+'prison-bars.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><defs>{"".join(defs)}</defs>{"".join(svg)}</svg>')
json.dump({'bars':[[float(base(s)[0]),float(base(s)[1]),float(F*BW/bz)] for s,bx,bz in bars]},open('bars.json','w'))
print('bars at',[round(base(s)[0]) for s in S])
