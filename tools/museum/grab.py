import glob,io
from PIL import Image,ImageCms
D=glob.glob('/tmp/claude-tool-results/*/')[0]+'mcp-remote-devices-blob-'
P={'e439a0':('160.4',709,466,1536,1010),'z6933h':('207',0,0,1410,1024),'rkf8bm':('202',0,0,1262,1024),'p6bccm':('196.3',0,0,1536,1024),'75vrxj':('193',0,0,1536,903),'ko3ygt':('104.0',0,0,1437,1024),'e7p40w':('104.1',0,0,1432,1024),'pwht0s':('188.0',0,0,1485,1024),'fzrfse':('240.3',0,0,1443,1024),'gm8qmq':('138',0,0,1536,960),'6ggk54':('66.0',0,0,1200,1600),'lc3zhd':('50.4c',0,0,1200,1600),'6zjrmf':('16.2',0,0,1200,1600),'63l0gx':('64',0,0,1200,1200),'mdgo1e':('288.2',0,0,1200,1200),'mpr3cq':('73.0',0,0,1503,1024),'nqv1k0':('253',0,0,1536,1018),'67pxuu':('126.1',0,0,1534,1024)}
box={'0686q0':('282c',(41,54,1130,803)),'iy8rts':('51.7c',(0,136,886,998)),'m84qg4':('203',(2,50,1209,857)),'nse15c':('160.7',(2,58,1209,850)),'xelgkb':('81.1',(2,103,1209,804)),'y9df0f':('576',(2,57,1209,851))}
sr=ImageCms.createProfile('sRGB');icc=None
def load(t):
    f=glob.glob(D+'*'+t+'*')[0];return Image.open(f)
icc=load('z6933h').info['icc_profile']
def fix(m,force=False):
    p=m.info.get('icc_profile') or (icc if force else None);m=m.convert('RGB');return ImageCms.profileToProfile(m,ImageCms.ImageCmsProfile(io.BytesIO(p)),sr,renderingIntent=1,outputMode='RGB') if p else m
for t,(k,_,_,w,h) in P.items():
    m=fix(load(t));s=m.width/(1536 if m.width==1280 else 1200);m.crop((1,1,min(m.width,int(w*s))-1,min(m.height,int(h*s))-1)).save(k+'.png')
for t,(k,b) in box.items():fix(load(t),t=='iy8rts').crop(b).save(k+'.png')
