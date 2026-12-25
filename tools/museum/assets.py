import numpy as np,json,os,re,cv2,sys;from PIL import Image
import keys,texts,ctypes
for l in __import__('glob').glob('/usr/local/lib/libtbb.so.12')[:1]:ctypes.CDLL(l,ctypes.RTLD_GLOBAL)
def clean(a):
    import oidn;a=np.ascontiguousarray(a,np.float32);o=np.zeros_like(a);d=oidn.NewDevice();oidn.CommitDevice(d);f=oidn.NewFilter(d,'RTLightmap');oidn.SetSharedFilterImage(f,'color',a,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.SetSharedFilterImage(f,'output',o,oidn.FORMAT_FLOAT3,a.shape[1],a.shape[0]);oidn.CommitFilter(f);oidn.ExecuteFilter(f);return o
if len(sys.argv)>1:
    g=sys.argv[1];a=np.load(f'walk/{g}.npy').astype(np.float32);h=(a.max(2)<(4e-5 if g in('r1','r5') else 3e-4)).astype(np.uint8);h=cv2.dilate(h,np.ones((5,5),np.uint8)) if g[0]=='r' and g not in('r1','r5') else h;o=a.copy();ds,L=cv2.distanceTransformWithLabels(h,cv2.DIST_L2,5,labelType=cv2.DIST_LABEL_PIXEL);ys,xs=np.nonzero(h==0);m=np.zeros(L.max()+1,np.int64);m[L[ys,xs]]=np.arange(len(ys));a=a[ys[m[L]],xs[m[L]]];a[ds>14]=o[ds>14];np.save(f'walk/{g}.c.npy',clean(a).astype(np.float16));sys.exit()
O='/home/claude/work/museum/site/';W='walk/'
for d in('lm/2048','lm/1024','geo','ph','tx'):os.makedirs(O+d,exist_ok=True)
def webp(im,p,q):Image.fromarray(im).save(p,quality=q,method=6)
tx=set()
for g in 'ext ent r1 r2 r3 r4 r5 bay'.split():
    if not os.path.exists(W+g+'.npy'):print('missing',g);continue
    c=W+g+'.c.npy'
    if not os.path.exists(c) or os.path.getmtime(c)<os.path.getmtime(W+g+'.npy'):__import__('subprocess').run([sys.executable,'assets.py',g],check=True)
    a=np.load(c).astype(np.float32);MX=float(min(4,max(.02,np.percentile(a.max(2),99.7)*1.12)));x=np.sqrt(np.clip(a/MX,0,1))
    webp((x*255+.5).astype('uint8'),O+f'lm/2048/{g}.webp',93);webp((cv2.resize(x,(1024,1024),interpolation=cv2.INTER_AREA)*255+.5).astype('uint8'),O+f'lm/1024/{g}.webp',93)
    b=np.fromfile(W+g+'.bin',np.float32).reshape(-1,7)
    if g=='ent':q=b.reshape(-1,3,7);q[(q[:,:,2]>3.1).all(1)]=0*q[0,0]+np.r_[0,1,0,0,0,0,0]
    lo,hi=b[:,:3].min(0),b[:,:3].max(0);mid=(lo+hi)/2;half=np.maximum((hi-lo)/2,1e-3)
    o=np.zeros((len(b),8),np.int16);o[:,:3]=np.round((b[:,:3]-mid)/half*32767);o[:,4:]=np.round(np.clip(b[:,3:],0,1)*65535).astype(np.uint16).view(np.int16);o.tofile(O+f'geo/{g}.bin')
    parts=[]
    for n,s,c,kind,file,v in json.load(open(W+g+'.json')):
        k=kind
        if kind=='tex' and v:k='title'
        if n.startswith('FLOOR'):k='floor'
        if n.startswith('WATER'):k='water'
        if n.startswith('gw_'):k='base'
        f=''
        if file:
            r=file[:-4];f=('ph/' if os.path.exists(r+'.png') and any(p[0]==r for p in texts.P) else 'tx/')+r+'.webp'
            if f[:2]=='tx':tx.add(r)
        parts.append([k,s,c,f,round(min(v*.55,1.75),3) if kind=='emit' else 1])
    # neighbours of the same kind and picture become one draw
    m=[]
    for p in parts:
        if m and m[-1][0]==p[0]=='base' and m[-1][1]+m[-1][2]==p[1]:m[-1][2]+=p[2]
        else:m.append(p)
    json.dump({'max':round(MX,5),'mid':[round(float(q),5) for q in mid],'half':[round(float(q),5) for q in half],'parts':m},open(O+f'geo/{g}.json','w'));print(g,round(MX,3),len(parts),'->',len(m),len(b))
tx.add('sign-7')
for r in tx:
    im=Image.open(r+'.png');im.save(O+f'tx/{r}.webp',quality=90,method=6)
for q in('intro','front'):Image.open(W+q+'.png').save(O+f'tx/{q}.webp',quality=90,method=6)
for i in(1,2,3):Image.open(W+f'cl{i}.png').save(O+f'tx/cl{i}.webp',quality=88,method=6)
R={}
for p in texts.P:im=Image.open(p[0]+'.png').convert('RGB');im.save(O+f'ph/{p[0]}.webp',quality=91,method=6);R[p[0]]=im.width/im.height
G={k:(c,u,w,h) for k,c,u,w,h in json.load(open(W+'photos.json'))}
# from the entrance on, the walk; the part before it (flying in) runs by itself
K=[k for k in keys.K if k[2]>=.6 and k[3]<1.8 and k[0]>5.5];t0=K[0][0];K=[[round(k[0]-t0,3)]+k[1:] for k in K]
OUT=[[0,-19,-31,8.2,1.5,8,2.4,46,1.0],[1.2,-15.5,-28,6.9,1.2,6,2.3,50,1.0],[2.9,-3.2,-17.5,3.2,.2,2,2.0,54,1.02],[3.9,0,-9.2,1.95,0,3,1.9,58,1.08],[4.8,.05,-3.6,1.72,-.5,4.4,1.85,60,1.2],[5.7]+K[0][1:]]
# the walk for upright screens: it stops square in front of the photos, because a narrow picture cannot show a whole wall
def tall():
    k=[];t=[0.]
    def go(d,x,y,lx,ly,lz,f,e,z=1.62):t[0]+=d;k.append([round(t[0],3),x,y,z,lx,ly,lz,f,e])
    def stop(d,x,y,lx,ly,lz,f,e,hold=1.0):go(d,x,y,lx,ly,lz,f,e);go(hold,x,y+.12,lx,ly,lz,f,e)
    def ahead(d,x,y,e,f=68,lx=0,dy=5.5):go(d,x,y,lx,y+dy,1.6,f,e)
    def door(d,y,e,e2):go(d,2.62,y-1.1,2.55,y+3,1.6,68,e);go(.9,2.62,y+.35,2.2,y+4,1.6,68,e2)
    go(0,-.9,1.5,-1.35,8,1.85,68,1.25);go(1.2,-.7,2.1,-1.35,8,1.85,68,1.25)
    stop(1.7,1.2,3.3,-3.5,3.4,1.7,60,1.25);door(1.9,8,1.2,1.05)
    ahead(1.2,1.6,10.4,1.0,68,-.6);stop(1.5,.6,12.1,-3.5,12.2,1.62,62,1.05);ahead(1.3,0,12.7,1.0,68,0);stop(1.3,-.6,13.5,3.5,13.6,1.62,62,1.1)
    ahead(1.3,0,13.9,1.0,68,-.4);stop(1.3,.6,14.4,-3.5,15.5,1.62,60,1.1);stop(1.7,-.6,13.6+1.0,-.85,19,1.9,70,1.0,1.2);door(1.9,19,1.1,1.4)
    ahead(1.0,1.6,20.6,1.45,68,-.8);stop(1.4,.4,21.3,-3.5,21.4,1.6,60,1.5);ahead(1.2,0,21.9,1.5);stop(1.3,-.8,22.5,3.5,22.6,1.6,62,1.5)
    ahead(1.3,0,23.3,1.5);stop(1.4,1.75,24.6,-3.5,24.7,1.55,64,1.5);ahead(1.2,.2,25.4,1.5);stop(1.3,-.9,26.1,3.5,26.2,1.6,62,1.5);ahead(1.2,0,27,1.5);stop(1.3,.7,28,-3.5,28.2,1.6,62,1.5);door(1.6,30,1.4,1.3)
    go(1.1,2.45,31.3,3.3,34.3,1.6,66,1.3);stop(1.6,2.5,32.9,-3.5,33,1.62,48,1.35);go(1.2,2.5,34,.5,40,1.5,60,1.3);stop(1.2,2.5,35.6,-3.5,35.8,1.62,42,1.35);go(1.1,2.45,36.0,.2,42,1.5,60,1.3);stop(1.3,2.55,35.9+.5,-.85,42,1.85,68,1.3,1.2)
    stop(1.6,2.6,38.5,-3.5,38.7,1.62,48,1.35);door(1.5,42,1.25,1.12)
    go(1.1,1.2,43.0,.1,47,-.2,68,1.1,1.7);go(1.4,.1,44.6,0,47,-2.2,66,1.1,1.75);go(1.4,0,46.1,0,48.6,-2,66,1.1,1.75)
    ahead(1.2,-.1,46.4,1.1);stop(1.2,-.6,46.9,3.5,47,1.62,62,1.1);ahead(1.2,0,47.8,1.1);stop(1.3,-.2,49.3,-3.5,49.4,1.62,56,1.1);stop(1.7,-.5,49.8,-.6,54,1.72,62,1.1);door(1.9,54,1.1,1.1)
    ahead(1.0,1.8,55.9,1.1,68,-.8);stop(1.4,1.4,57.1,-3.5,57.2,1.62,64,1.1);ahead(1.3,0,58.3,1.1);stop(1.4,-1.6,59.5,3.5,59.6,1.58,66,1.1);ahead(1.2,-.4,60.6,1.1);stop(1.3,0,61.5,-3.5,61.6,1.65,54,1.1);stop(1.6,-.8,60.9+.9,-.9,65,1.75,72,1.1);door(1.8,65,1.05,.9)
    go(1.6,.6,66.4,0,80,3.2,66,.85);go(1.8,0,66.9,0,80,3.4,64,.85);return k
KP=tall();OP=[k[:7]+[f,k[8]] for k,f in zip(OUT[:-1],(65,70,74,76,72))]+[[5.7]+KP[0][1:]];OP[-2]=[4.8,-.1,-3.2,1.72,-.6,6,1.85,72,1.2]
ROOMS=[('Fire and faith','Theyyam and Bhoota Kola.',8,19,12.4),('Movement','Things that last less than a second.',19,30,22.4),('Quiet','One subject, and a lot of space.',30,42,33),('From above','Seen from the air.',42,54,44.4),('Light','Where the light itself is the subject.',54,65,56.6)]
ph=[]
for k,m,t,p,c in texts.P:
    o={'k':k,'m':m,'t':t,'p':p,'r':round(R[k],4)}
    if k in G:c_,u,w,h=G[k];o.update(c=[round(v,3) for v in c_],u=u,w=round(w,3),h=round(h,3))
    ph.append(o)
open(O+'data.js','w').write('/* the 24 photos, the five rooms and the path through them. p is empty where the place still has to come from Prashanth */\nexport const PH = '+json.dumps(ph,ensure_ascii=False).replace('}, {','},\n {')+';\nexport const ROOMS = '+json.dumps([dict(n=a,d=b,**{'from':c,'to':d,'see':e,'seeT':q}) for (a,b,c,d,e),q in zip(ROOMS,(10.3,20.5,31.2,42.9,55.8))])+';\nexport const PLACE = 0;\nexport const KEYS = '+json.dumps(K)+';\nexport const OUT = '+json.dumps(OUT)+';\nexport const KEYS_TALL = '+json.dumps(KP)+';\nexport const OUT_TALL = '+json.dumps(OP)+';\nexport const FLOOR = '+json.dumps(dict(k='81.1',w=5.1,h=10.2,y=48.1))+';\n')
