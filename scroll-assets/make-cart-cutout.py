import numpy as np
from PIL import Image
from scipy import ndimage as ndi
S='/private/tmp/claude-501/s/877768332598/scratchpad'
im=np.asarray(Image.open('scroll-assets/source/cart-scene-centered.jpg').convert('RGB'),dtype=np.float32); H,W,_=im.shape
yy,xx=np.mgrid[0:H,0:W].astype(np.float32)
def fit(mask):
    f=lambda x,y:np.stack([np.ones_like(x),x/W,y/H,(x/W)**2,(y/H)**2,x*y/W/H],-1)
    X=f(xx[mask],yy[mask]); A=f(xx,yy).reshape(-1,6); out=np.zeros_like(im)
    for c in range(3):
        coef,*_=np.linalg.lstsq(X,im[...,c][mask],rcond=None); out[...,c]=(A@coef).reshape(H,W)
    return out
BOARD=803; BODY=833; BOT=1335; WB=1394
wall=np.zeros((H,W),bool); wall[250:BOARD-30,450:690]=True; wall[250:BOARD-30,2030:2300]=True; wall[200:355,726:1994]=True
B=fit(wall)
d=np.sqrt(((im-B)**2).sum(2))
ratio=im/np.maximum(B,1); rm=ratio.mean(2)
shadow=(np.abs(ratio-rm[...,None]).max(2)<0.045)&(rm>0.55)&(rm<1.08)
# --- top items (above the board): colour distance from the wall, minus plain shadow on the wall
top=(d>34)&~shadow; top[BOARD:]=False; top[:, :715]=False; top[:, 2005:]=False
top=ndi.binary_opening(top,iterations=1)
# Counter ends just above the board (beside the syrups): only wood counts there, not shadowed wall.
wood=(im[...,0]-im[...,2]>55)&(im[...,0]>100)
for xa,xb in [(715,845),(1930,2005)]:
    z=top[BOARD-45:BOARD,xa:xb]; top[BOARD-45:BOARD,xa:xb]=z&wood[BOARD-45:BOARD,xa:xb]
# Right end: the board's top face is a wedge from the bottles' base (1935, 787) down to the corner (1996, 803).
above=(yy<787+(xx-1935)*(16/61))&(xx>1935)&(yy<BOARD); top&=~above
# --- board and body: exact rectangles; wheels: colour mask in two small boxes
geo=np.zeros((H,W),bool); geo[BOARD:BODY,725:1997]=True; geo[BODY:BOT,747:1976]=True
floorm=np.zeros((H,W),bool); floorm[BOT+60:BOT+120,600:2100]=True; Bf=fit(floorm|np.pad(np.ones((1,1),bool),0)[0:0].any() if False else floorm)
df=np.sqrt(((im-Bf)**2).sum(2))
wheels=np.zeros((H,W),bool)
from scipy.spatial import ConvexHull
from PIL import ImageDraw
for x0,x1 in [(770,860),(1860,1950)]:
    blk=im[BOT:WB,x0:x1]; red=(blk[...,0]-blk[...,1]>50)
    red=ndi.binary_opening(red,iterations=1)
    ys,xs=np.nonzero(red); cx=xs.mean(); half=(xs.max()-xs.min())*0.42
    pts=np.c_[xs+x0,ys+BOT].astype(float); pts=np.vstack([pts,[[x0+cx-half,BOT],[x0+cx+half,BOT]]])
    hull=pts[ConvexHull(pts).vertices]
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon([tuple(p) for p in hull],fill=255)
    wheels|=np.asarray(m)>0
fg=top|geo|wheels
lab,n=ndi.label(fg); sizes=ndi.sum(fg,lab,range(1,n+1)); fg=np.isin(lab,np.where(sizes>120)[0]+1); fg=ndi.binary_fill_holes(fg)
np.save(S+'/fg2.npy',fg)
# --- soft matte on the top items only; the board/body edges stay crisp (1px antialias)
region=ndi.binary_dilation(fg,iterations=4); region[BOARD:]=False
for xa,xb in [(715,845),(1930,2005)]: region[BOARD-45:BOARD,xa:xb]&=fg[BOARD-45:BOARD,xa:xb]
soft=np.clip((d-20)/(50-20),0,1)*region*(~shadow)
alpha=np.maximum(soft,ndi.binary_erosion(fg,iterations=2).astype(np.float32))
alpha=np.maximum(alpha,(geo|wheels).astype(np.float32))
alpha=ndi.gaussian_filter(alpha,0.6); alpha[alpha<0.05]=0
a3=np.maximum(alpha,1e-3)[...,None]
F=np.where(alpha[...,None]>0.97,im,np.clip(B+(im-B)/a3,0,255))
ys,xs=np.where(alpha>0); y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1
print('bbox',x0,y0,x1,y1)
rgba=np.dstack([F,alpha*255]).astype(np.uint8)[y0:y1,x0:x1]
Image.fromarray(rgba,'RGBA').save(S+'/cart-cutout.png'); open(S+'/bbox.txt','w').write(f'{x0} {y0} {x1} {y1}')
for name,col in [('teal',(20,60,70)),('cream',(246,236,223))]:
    a=rgba[...,3:4]/255.0; comp=(rgba[...,:3]*a+np.array(col)*(1-a)).astype(np.uint8); Image.fromarray(comp).save(S+f'/cut-{name}.png')
