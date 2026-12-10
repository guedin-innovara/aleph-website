import numpy as np, sys
from PIL import Image
D='/tmp/claude-0/s/862371324904/scratchpad/sceneb/'
OUT='/home/user/aleph-website/public/img/story-b/'
room=np.load(D+'room.npy')
sh=np.asarray(Image.open(OUT+'prison-shade.webp').resize((1536,1024),Image.BILINEAR)).astype(float)/255
TB=np.array([0.50,0.62,0.86]); TM=np.array([0.42,0.48,0.62])
SB,SM=0.62,0.75
img=room*(1-sh[...,0:1]*SB*(1-TB))
img=img*(1-sh[...,1:2]*SM*(1-TM))
b=np.asarray(Image.open(D+'barsl.png')).astype(float); ba=b[...,3:]/255
yy=np.arange(1024)[:,None,None]; top=np.clip(yy/(0.34*1024),0,1); top=top*top*(3-2*top)
img=img*(1-ba*top)+b[...,:3]*ba*top
m=np.asarray(Image.open(sys.argv[1] if len(sys.argv)>1 else OUT+'man-full.png')).astype(float); ma=m[...,3:]/255
img=img*(1-ma)+m[...,:3]*ma
Image.fromarray(img.clip(0,255).astype(np.uint8)).save(D+'poster.png')
Image.fromarray(img.clip(0,255).astype(np.uint8)).save(OUT+'prison.webp',quality=90,method=6)
