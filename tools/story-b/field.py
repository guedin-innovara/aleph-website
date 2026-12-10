"""The blue's field for scene B, from the scene itself: him first, then up the bars from the floor and along
their shadows, then the lit floor, then the paper; ranked so the blue covers the page at an even pace."""
import numpy as np, json
from PIL import Image, ImageFilter
OUT='/home/user/aleph-website/public/img/story-b/'
W,H=1536,1024
man=np.asarray(Image.open('man-full.png'))[...,3]/255.
bar=np.asarray(Image.open('barsl.png'))[...,3]/255.
barsh=np.load('barsh.npy'); mansh=np.load('mansh.npy')
yy,xx=np.mgrid[0:H,0:W].astype(float)
B=json.load(open('bars.json'))['bars']
climb=np.zeros((H,W))
for xc,yb,w in B:
    hw=max(w,6)
    near=np.clip(1-np.abs(xx-xc)/(hw*1.6),0,1)
    up=np.clip((yb-yy)/yb,0,1)                      # 0 at its foot, 1 at the top of the frame
    climb=np.maximum(climb,near*(yy<yb+4)*(0.93-0.55*up))
ys,xs=np.nonzero(man>0.5); cx,cy=xs.mean(),ys.max()
d=np.sqrt((xx-cx)**2+((yy-cy)*1.3)**2)
paper=0.62*np.exp(-d/520.)
shade=0.5+0.38*np.maximum(barsh,mansh*0.8)
v=np.maximum(paper,np.where(np.maximum(barsh,mansh)>0.08,shade*np.clip(np.maximum(barsh,mansh)*3,0,1),0))
v=np.maximum(v,climb)
def blur(a,r):
    k=np.exp(-0.5*(np.arange(-3*r,3*r+1)/r)**2); k/=k.sum()
    a=np.apply_along_axis(lambda x: np.convolve(np.pad(x,3*r,mode='edge'),k,'valid'),1,a)
    return np.apply_along_axis(lambda x: np.convolve(np.pad(x,3*r,mode='edge'),k,'valid'),0,a)
v=blur(v[::2,::2],2)
# rank: an even pace
small=v
r=small.ravel().argsort().argsort().reshape(small.shape)/small.size
r=r*0.96
mm=np.asarray(Image.fromarray((man*255).astype(np.uint8)).filter(ImageFilter.MaxFilter(25)).filter(ImageFilter.MinFilter(25)).resize((W//2,H//2),Image.BOX))/255.
mm=np.asarray(Image.fromarray((mm*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.0)))/255.
f=r*(1-mm)+0.996*mm
o=np.rint(f*65535).clip(0,65535).astype(int)
out=np.zeros((H//2,W//2,3),np.uint8); out[...,0]=o>>8; out[...,1]=o&255
Image.fromarray(out).save(OUT+'prison-field.webp',lossless=True,method=6)
print('ok')
