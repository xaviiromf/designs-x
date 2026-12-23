# smoke and fog: colour and alpha out of the black and white shots -> img/smoke-*.webp (8 x 4 frames), img/fog.webp
import numpy as np, os, json
S={}
from PIL import Image
def rgba(n):
    b,w=[np.asarray(Image.open('raw/'+n%k).convert('RGB')).astype(float) for k in(0,1)]
    a=np.clip(255-(w-b).mean(-1)*255/(w-b).mean(-1).max(),0,255); a=np.where(a>5,a,0); c=np.clip(b*255/np.maximum(a,1)[...,None],0,255); c=np.round(c/4)*4; a=np.round(a/3)*3
    return np.dstack([np.where(a[...,None]>0,c,0),a]).clip(0,255).astype('u1')
for m,who in((0,'gale'),(9,'dusk'),(2,'fresh'),(8,'day'),(5,'calm')):
    f=np.stack([rgba('smoke-%d-%%d-%d.png'%(m,k)) for k in range(32)]); al=f[...,3]; ys,xs=np.where(al.any(0)); print(who,xs.min(),xs.max(),ys.min(),ys.max(),np.unique(al)[:12])
    W,H=xs.max()+1,ys.max()+1; W0,H0=xs.min(),ys.min(); f=f[:,H0:H,W0:W]
    sh=np.concatenate([np.concatenate(list(f[r*8:r*8+8]),1) for r in range(4)]); n='../img/smoke-%s.webp'%who; Image.fromarray(sh).save(n,'WEBP',lossless=True,quality=100,method=6); S[who]=[int(v) for v in(W-W0,H-H0,W0-8,H0-62)]; print(n,S[who],len(np.unique(sh.reshape(-1,4),axis=0)),os.path.getsize(n))
F=[]; x=y=0; rows=[]
for k in range(8):
    f=rgba('fog-%%d-%d.png'%k); ys,xs=np.where(f[...,3]>0); F.append((f[ys.min():ys.max()+1,xs.min():xs.max()+1],int(xs.min())-212,int(ys.min())-42))
H=sum(f.shape[0] for f,_,_ in F); W=max(f.shape[1] for f,_,_ in F); sh=np.zeros((H,W,4),'u1'); tab=[]
for f,ox,oy in F: sh[y:y+f.shape[0],:f.shape[1]]=f; tab.append([y,f.shape[1],f.shape[0],ox,oy]); y+=f.shape[0]
Image.fromarray(sh).save('../img/fog.webp','WEBP',lossless=True,quality=100,method=6); print('fog',sh.shape,os.path.getsize('../img/fog.webp'),tab)
json.dump({'smoke':S,'fog':tab},open('raw/air.json','w'))
