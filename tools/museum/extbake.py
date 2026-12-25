import sys;sys.argv=['x','hero','10','10','1','/tmp/x.jpg']
s=open('walk.py').read()
head=s[s.index("src=open("):s.index("G={};mark=set()")]
import json,math,time,numpy as np
exec(head)
SPP,RES=16,2048
W1=mat('w1',(.84,.82,.77),.9);W2=mat('w2',(.70,.70,.68),.9);G1=mat('gl',(.16,.27,.40),.9);DK=mat('dk',(.05,.07,.12),.9)
glow={'e':(1,.80,.52),'r1':(1,.34,.10),'r2':(.25,.80,.78),'r3':(.40,.46,1),'r4':(.95,.95,.9),'r5':(.15,.9,.45)}
H,SP=5.35,1.55
def prof(R,h,rise,n=44):
    A=[math.pi*i/n for i in range(n+1)];return [(-R,0)]+[(-R*math.cos(a),h+rise*math.sin(a)) for a in A]+[(R,0)]
def shell(y0,y1,R,h,rise,M,inner=None):
    p=prof(R,h,rise);m=len(p);obj('v',[(x,y,z) for y in(y0,y1) for x,z in p],[(i,i+1,i+m+1,i+m) for i in range(m-1)],M,True)
    q=inner or prof(R-.32,h,rise-.30)
    for y,f in((y0,1),(y1,0)):
        v=[(x,y,z) for x,z in p]+[(x,y,z) for x,z in q];F=[(i,i+1,i+m+1,i+m) if f else (i+m,i+m+1,i+1,i) for i in range(m-1)];obj('c',v,F,M)
def panel(y,R,h,rise,M,door=0,dz=2.75,face=-1):
    n=60;v=[];F=[]
    for i in range(n+1):
        x=-R+2*R*i/n;zt=h+rise*math.sqrt(max(0,1-(x/R)**2));v+=[(x,y,0),(x,y,zt)]
    for i in range(n):
        xm=-R+2*R*(i+.5)/n
        if abs(xm)<door:v+=[(v[2*i][0],y,dz),(v[2*i+2][0],y,dz)];k=len(v);q=(k-2,k-1,2*i+3,2*i+1)
        else:q=(2*i,2*i+2,2*i+3,2*i+1)
        F.append(q if face<0 else q[::-1])
    obj('p',v,F,M)
rooms=[('e',-3.3,7.9),('r1',8.35,18.8),('r2',19.25,29.8),('r3',30.25,41.8),('r4',42.25,53.8),('r5',54.25,64.8),('e',65.25,70.2)]
for i,(k,a,b) in enumerate(rooms):
    shell(a-(2.1 if i==0 else 0),b,4.95,SP,3.62,W1)
    if i<6:shell(b,b+.45,4.60,SP,3.42,G1)
    if i<6:
        e=mat('gw_'+k,glow[k],em=1,emc=glow[k]);n=3
        for s in(-1,1):
            for j in range(n):
                y=a+(b-a)*(j+.5)/n;box(s*4.93,s*4.985,y-.42,y+.42,.75,2.05,W2);box(s*4.985,s*5.0,y-.34,y+.34,.83,1.97,e)
panel(-3.31,4.945,SP,3.615,W1,1.0);
# a deep frame around the lit door
for x0,x1,z0,z1 in((-1.16,-1.0,0,2.92),(1.0,1.16,0,2.92),(-1.16,1.16,2.75,2.92)):box(x0,x1,-3.62,-3.3,z0,z1,DK)
box(-6.6,6.6,-9.5,71.4,-.42,-.02,W1,.05);box(-5.9,5.9,-8.8,70.8,-.9,-.42,W2)
for i in range(4):box(-3.4+.2*i*0,3.4,-10.3-.75*i,-9.5-.75*i+.02,-.42-.15*(i+1),-.02-.15*(i+1),W1)
wl=bpy.data.worlds.new('w');S.world=wl;wl.use_nodes=True;b=wl.node_tree.nodes['Background'];b.inputs[0].default_value=(.50,.70,1,1);b.inputs[1].default_value=.42
l=bpy.data.lights.new('s','SUN');l.energy=2.3;l.angle=.035;l.color=(1,.90,.76);o=bpy.data.objects.new('s',l);C.objects.link(o);o.rotation_euler=(math.radians(54),0,math.radians(-60))
light((0,-3.2,1.5),(0,-9,.2),70,1.8,kind='AREA',col=(1,.80,.55),sy=2.4)
G={'ext':[o for o in bpy.data.objects if o.type=='MESH']};GROUP='ext'
s=open("walk.py").read();main=s[s.index("    R=S.render;R.engine"):];exec("if 1:\n"+main)
