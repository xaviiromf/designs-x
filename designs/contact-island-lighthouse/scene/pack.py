# raw/ (from render.mjs) -> img/ : sea.webp, land-N.webp, mark-N.webp; prints the table of patches the player needs
# run from this folder: python3 pack.py
import json, os
from water import *
OUT='../img/'; os.makedirs(OUT,exist_ok=True)
def save(n,im):
    im.save(OUT+n,'WEBP',lossless=True,quality=100,method=6,exact=False); return os.path.getsize(OUT+n)
# --- the sea every month shares: rest level, and two waves as phase (high nibble) and height (low nibble)
def wave(A,p,top): return ((np.round(p/(2*np.pi)*16)%16)*16+np.clip(np.round(A/top*15),0,15))[:,::2]
TA=np.percentile(A1[sea],99.7),np.percentile(A2[sea],99.7); lev=np.clip(np.round((L+3)*8),0,255)[:,::2]
E=np.clip(np.round((-d+2.4*(ma+mb)+3)*12),0,255)[:,::2]; E[(d<-13)[:,::2]|(~sea)[:,::2]]=255
gray=np.concatenate([lev,wave(A1,p1,TA[0]),wave(A2,p2,TA[1]),E]); print('tops',TA,'sea',save('sea.webp',Image.fromarray(gray.astype('u1'))))
SW=[3,2.4,1.8,1.2,.5,.3,.3,.7,.9,2,2.7,1.4]; SUN=[2,3,4,5,7,8,9]
yy,xx=np.mgrid[0:H,0:W]; TR={}; edge=N(xx/14*8,yy/7*8)*26; calm=(xx>340+edge)&(yy<262-edge)
for mo in range(12):
    ns=[7,14] if mo in(0,1,10,11) else [4,3,7,10]
    if not all(os.path.exists('raw/land-%d-%d.png'%(mo,n)) for n in ns): print('skip',mo); continue
    def land(n):
        c=np.asarray(Image.open('raw/land-%d-%d.png'%(mo,n)).convert('RGB')); a=np.fromfile('raw/mask-%d-%d.u8'%(mo,n),'u1').reshape(H,W)>0; return np.dstack([np.where(a[...,None],c,0),a*255]).astype('u1')
    base=land(ns[0]); rows=[]; tab={}; y=H
    for n in ns[1:]:
        o=land(n); df=(o!=base).any(-1); cols=np.where(df.any(0))[0]; parts=[]; tab[n]=[]
        for c in np.split(cols,np.where(np.diff(cols)>12)[0]+1):
            if not len(c): continue
            r=np.where(df[:,c[0]:c[-1]+1].any(1))[0]; parts.append((c[0],r[0],c[-1]-c[0]+1,r[-1]-r[0]+1))
        u=0
        for (px,py,w,h) in parts: rows.append((u,y,o[py:py+h,px:px+w])); tab[n].append([int(v) for v in(u,y,w,h,px,py)]); u+=w
        y+=max([q[3] for q in parts],default=0)
    sh=np.zeros((y,W,4),'u1'); sh[:H]=base
    for u,yy_,p in rows: sh[yy_:yy_+p.shape[0],u:u+p.shape[1]]=p
    TR[mo]=tab; im=Image.fromarray(sh)
    nc=len(np.unique(sh.reshape(-1,4),axis=0))
    if nc>256:
        rgb=Image.fromarray(sh[...,:3]).quantize(160,Image.Quantize.MAXCOVERAGE,dither=0).convert('RGB'); im=Image.fromarray(np.dstack([np.asarray(rgb)*(sh[...,3:]>0),sh[...,3]]))
    k=save('land-%d.webp'%(mo+1),im)
    # --- where this month's white caps and sun glints can appear (threshold on the moving part), shadow and quiet water
    sw=SW[mo]; near=np.fromfile('raw/mask-%d-%d.u8'%(mo,ns[0]),'u1').reshape(H,W)>0
    cap=np.full((H,W),255.); gl=cap.copy()
    if sw>1:
        ok=(N(x*.5+30,z*.9+11)>.8-sw*.13)&(mb+A2>.1); t=.26-sw*.035-ma; cap=np.where(ok&(t<A1),np.clip(np.round((t+1)*24),0,254),255)
    if mo in SUN and mo!=6:
        g1=np.abs(x+95+(z-330)*.55); t=.55+g1*.004-ma-mb; gl=np.where((g1<90)&(t<WARM*(A1+A2)),np.clip(np.round((t+1)*24),0,254),255)
    sh=np.fromfile('raw/shade-%d.u8'%mo,'u1').reshape(H,W); mk=np.dstack([np.where(near,255,cap),np.where(near,255,gl),(sh>0)*128+calm*64]).astype('u1')
    print(mo+1,'land',k,nc,'mark',save('mark-%d.webp'%(mo+1),Image.fromarray(mk)),sh.sum(),tab)
json.dump(TR,open('raw/patches.json','w'))
