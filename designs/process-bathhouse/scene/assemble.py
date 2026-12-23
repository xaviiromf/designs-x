# PNGs from the bench -> what the page loads: python3 assemble.py <folder with the PNGs> <img folder>   (needs Pillow)
from PIL import Image; import json,os,sys
O,D=sys.argv[1].rstrip('/')+'/',sys.argv[2]; os.makedirs(D,exist_ok=True)
R=['shoes','wash','soak','cool','rest']; A=json.load(open(O+'cast.json')); op=lambda f:Image.open(O+f+'.png').convert('RGBA')
def save(im,n): im.save(D+'/%s.webp'%n,lossless=True,quality=100,method=6); print(n,im.size,os.path.getsize(D+'/%s.webp'%n))
house=op('bg'); save(house.convert('RGB'),'house'); save(op('front').crop((0,130,2880,280)),'front')
for n in ['walk-street','walk-robe','walk-soak']+[r+'-cast' for r in R]: save(op(n),n)
for n in ['steam-wash','steam-pool','steam-vent']:
    if '--stills' not in sys.argv: save(op(n),n)
# the five stills are the player's own first frame (tick 15), so the swap from still to live shows nothing
T=15; ST={'wash':[('steam-wash',178,5,155,202,26)],'soak':[('steam-vent',286,0,56,23,72),('steam-pool',117,102,266,108,15)]}
b=1 if T%42<21 else 0; hand=1 if T%12<6 else 0; ring=T//5%3
F={'clerk':b*2,'a':b*2+hand,'b1':ring,'b2':ring,'fall':T%6,'fire':T//2%16,'r1':b}; ME={'shoes':b*2,'wash':b*2+(1 if (T+4)%12<6 else 0),'soak':ring,'cool':b*2,'rest':b*2}
order={'soak':['fall','b1','b2','me']}
for i,r in enumerate(R):
    im=house.crop((240+480*i,0,720+480*i,280))
    for s,x,y,w,h,c in ST.get(r,[]): sh=op(s); q=sh.crop((T%c*w,T//c*h,T%c*w+w,T//c*h+h)); im.paste(q,(x,y),q)
    sh=op(r+'-cast'); its={k['k']:k for k in A[r]}
    for k in order.get(r,list(its)): 
        I=its[k]; f=ME[r] if k=='me' else F[k]; q=sh.crop((f*I['w'],I['sy'],f*I['w']+I['w'],I['sy']+I['h'])); im.paste(q,(I['x'],I['y']),q)
    save(im.convert('RGB'),r)
