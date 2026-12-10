"""His figure as a 2.5D plane, graded into the scene: two or three soft blues (volume, not detail), the
face kept in half shadow, the light fringe GPT left on his edge taken off, a touch of occlusion near the floor."""
import numpy as np, json, sys
from PIL import Image, ImageFilter
G='/tmp/claude-0/s/862371324904/scratchpad/gpt/'
OUT='/home/user/aleph-website/public/img/story-b/'
P=json.load(open(sys.argv[1])) if len(sys.argv)>1 else {}
g=lambda k,d: P.get(k,d)
src=Image.open(G+'man.webp').convert('RGBA'); W,H=src.size
c=np.asarray(src).astype(float); A=c[...,3]/255; rgb=c[...,:3]
sm=lambda e0,e1,x: (lambda t: t*t*(3-2*t))(np.clip((x-e0)/(e1-e0),0,1))
# 1 take the fringe off: colours within a few px of the edge come from further inside
inner=np.asarray(Image.fromarray((A*255).astype(np.uint8)).filter(ImageFilter.MinFilter(7)))/255.>0.5
fill=rgb*inner[...,None]; w=inner.astype(float)
for it in range(8):
    p=np.pad(fill,((1,1),(1,1),(0,0)),mode='edge'); q=np.pad(w,1,mode='edge')
    nf=p[:-2,1:-1]+p[2:,1:-1]+p[1:-1,:-2]+p[1:-1,2:]; nw=q[:-2,1:-1]+q[2:,1:-1]+q[1:-1,:-2]+q[1:-1,2:]
    upd=(w==0)&(nw>0); fill[upd]=nf[upd]/nw[upd][:,None]; w=np.where(upd,1.0,w)
rgb=np.where((A>0.02)&~inner&(w>0)[...,None].repeat(1,2)[...,0][...,None] if False else ((A>0.02)&~inner&(w>0))[...,None],fill,rgb)
# 2 luminance, smoothed so it describes volume rather than features
Lm=(0.3*rgb[...,0]+0.59*rgb[...,1]+0.11*rgb[...,2])/255
Li=Image.fromarray((Lm*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(g('med',7))).filter(ImageFilter.GaussianBlur(g('blur',2.2)))
Lm=np.asarray(Li)/255.
lo,hi=np.percentile(Lm[A>0.5],[8,97]); t=np.clip((Lm-lo)/(hi-lo),0,1)
# three tones, soft steps between them
T1,T2=g('t1',0.42),g('t2',0.78); sw=g('sw',0.07)
b1=sm(T1-sw,T1+sw,t); b2=sm(T2-sw,T2+sw,t)
C0=np.array([18,28,57.]); C1=np.array(g('c1',[34,49,90])); C2=np.array(g('c2',[66,86,134]))
col=C0+(C1-C0)*b1[...,None]+(C2-C1)*b2[...,None]
col=col*(1-g('keep',0.18))+np.clip(C0+(C2-C0)*t[...,None],0,255)*g('keep',0.18)   # a little of the continuous shading back
# 3 the face in half shadow: the head (top of the figure) a step darker
ys,xs=np.nonzero(A>0.5); y0,y1=ys.min(),ys.max()
yy=np.arange(H)[:,None]
head=1-sm(y0+0.16*(y1-y0),y0+0.26*(y1-y0),yy)
col=col*(1-head[...,None]*g('face',0.22))+C0*head[...,None]*g('face',0.22)
# 4 occlusion where he meets the floor
occ=sm(y1-0.16*(y1-y0),y1,yy)
col=col*(1-occ[...,None]*0.35)+C0*occ[...,None]*0.35
# 5 a slightly softer edge (the drawing's, not a cutout's)
A2=np.asarray(Image.fromarray((A*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.6)))/255.
full=np.dstack([col,A2*255]).clip(0,255).astype(np.uint8)
Image.fromarray(full,'RGBA').save(OUT+'man-full.png') if False else Image.fromarray(full,'RGBA').save('/tmp/claude-0/s/862371324904/scratchpad/sceneb/man-full.png')
# crop like the published one: the same box, so MANBOX holds
m0=12; ys2,xs2=np.nonzero(A>0.02); x0,yb0=xs2.min()-m0,ys2.min()-m0; T=1024; K=2
crop=Image.fromarray(full,'RGBA').crop((x0,yb0,x0+T//K,yb0+T//K)).resize((T,T),Image.LANCZOS)
cc=np.asarray(crop).astype(float); a=cc[...,3:]/255; r=cc[...,:3]; known=a[...,0]>0.5; f2=r*known[...,None]; ws=known.astype(float)
for it in range(40):
    p=np.pad(f2,((1,1),(1,1),(0,0)),mode='edge'); q=np.pad(ws,1,mode='edge')
    nf=p[:-2,1:-1]+p[2:,1:-1]+p[1:-1,:-2]+p[1:-1,2:]; nw=q[:-2,1:-1]+q[2:,1:-1]+q[1:-1,:-2]+q[1:-1,2:]
    upd=(ws==0)&(nw>0); f2[upd]=nf[upd]/nw[upd][:,None]; ws=np.where(upd,1.0,ws)
r=np.where(known[...,None],r,f2)
Image.fromarray(np.dstack([r,cc[...,3]]).clip(0,255).astype(np.uint8),'RGBA').save(OUT+'prison-man.webp',quality=92,method=6)
print('box',[x0/W,yb0/H,(T/K)/W,(T/K)/H])
