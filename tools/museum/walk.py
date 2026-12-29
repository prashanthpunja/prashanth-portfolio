import sys,re,json,math,time,numpy as np
GROUP=sys.argv[1];SPP=int(sys.argv[2]);RES=int(sys.argv[3])
sys.argv=['x','hero','10','10','1','/tmp/x.jpg']
src=open('/home/claude/work/museum/scene.py').read();src=src[:src.index('LX,RX=(0,1,0)')]
src=src.replace("    return M\ndef obj","    KIND[M.name]=('tex',tex,alpha) if tex and not em else ('emit',tex,em) if tex else ('base','',0)\n    if tex and not em:\n        for l in list(T.links):T.links.remove(l) if l.to_node==P else 0\n        P.inputs['Base Color'].default_value=(.8,.8,.8,1);P.inputs['Alpha'].default_value=1\n    return M\ndef obj")
KIND={};exec(src)
LX,RX=(0,1,0),(0,-1,0)
def pm(k,em):M=mat('p_'+k,r=.9,tex=k+'.png');return M
steel=mat('steel2',(.45,.45,.46),.6);glossy=mat('FLOOR',(.30,.28,.26),.5,noise=.08)
G={};mark=set()
def group(n):
    global mark
    now=set(bpy.data.objects)-mark;G[n]=[o for o in now if o.type=='MESH'];mark|=now
def W(c):return mat('w%d'%len(bpy.data.materials),c,.9)
def setlook(w,r,s):
    global wall,rib,skin;wall,rib,skin=W(w),W(r),W(s)
def door(y,side=1,sign=None,wc=None):
    a,b=(2.0,3.25) if side>0 else (-3.25,-2.0);box(-4.3,a,y,y+.14,-.1,4.7,wall);box(b,4.3,y,y+.14,-.1,4.7,wall);box(a,b,y,y+.14,2.45,4.7,wall)
    if sign:quad(((a+b)/2,y-.02,2.72),(1,0,0),(0,0,1),1.5,.317,mat('s%d'%sign,tex=f'sign-{sign}.png'))
PH=[]
def lightbox(k,c,ux,h,em):
    PH.append([k,list(c),list(ux),h*imsize(k),h])
    ux=Vector(ux);n=ux.cross(Vector((0,0,1)));c=Vector(c);w=h*imsize(k)
    for s in(-1,1):
        cc=c+ux*s*(w/2+.02);box(min((cc-ux*.02).x,(cc+ux*.02+n*.06).x),max((cc-ux*.02).x,(cc+ux*.02+n*.06).x),min((cc-ux*.02).y,(cc+ux*.02+n*.06).y),max((cc-ux*.02).y,(cc+ux*.02+n*.06).y),c.z-h/2-.04,c.z+h/2+.04,black)
        lo,hi=c-ux*(w/2+.04),c+ux*(w/2+.04)+n*.06;z=c.z+s*(h/2+.02);box(min(lo.x,hi.x),max(lo.x,hi.x),min(lo.y,hi.y),max(lo.y,hi.y),z-.02,z+.02,black)
    quad(c+n*.055,ux,(0,0,1),w,h,mat('e_'+k,tex=k+'.png',em=em))
    import os
    if os.path.exists(D+f'tag-{k}.png'):t=c+ux*(w/2+.36)+n*.012;t.z=1.30;quad(t,ux,(0,0,1),.25,.38,mat('t'+k,r=.8,tex=f'tag-{k}.png'))
def wash(y0,y1,e,col=(1,.95,.88)):
    y=y0+1.6
    while y<y1:light((0,y,4.15),(0,y,0),e,.5,kind='AREA',sy=2.2,col=col);y+=3.4
_f=frame
def frame(k,c,ux,h,**a):a.setdefault('spot',150);a.setdefault('em',0);PH.append([k,list(c),list(ux),h*imsize(k),h]);_f(k,c,ux,h,**a)
floorM=glossy
# --- cabin with the hatch
DK=(.045,.13,.42)
sk=W((.80,.78,.72));arc=[(-2.75*math.cos(math.pi*i/30),5.75+1.55*math.sin(math.pi*i/30)) for i in range(31)];n=len(arc)
obj('c',[(x,y,z) for y in(-7,7) for x,z in arc],[(i,i+n,i+n+1,i+1) for i in range(n-1)],sk,True)
for s in(-1,1):box(s*2.75,s*2.85,-7,7,4.9,5.9,sk)
box(-2.8,2.8,-7.1,-7,4.9,7.4,sk);box(-2.8,2.8,7,7.1,4.9,7.4,sk)
carp=W((.09,.14,.30))
for x0,x1,y0,y1 in((-2.8,-.5,-7,7),(.5,2.8,-7,7),(-.5,.5,-7,-.6),(-.5,.5,.6,7)):box(x0,x1,y0,y1,4.82,4.9,carp)
seat=W(DK);hr=W((.82,.76,.62));arm=W((.5,.48,.44))
for i in range(-6,7):
    y=i*.98+.35
    for s in(-1,1):
        for j in(0,1,2):
            x=s*(.86+j*.58);box(x-.25,x+.25,y-.24,y+.26,5.2,5.36,seat,.05);box(x-.25,x+.25,y-.36,y-.22,5.25,6.02,seat,.05);box(x-.17,x+.17,y-.385,y-.21,5.82,6.04,hr,.04);box(x-.05,x+.05,y-.1,y+.1,4.9,5.2,arm)
        for j in range(4):x=s*(.57+j*.58);box(x-.025,x+.025,y-.22,y+.22,5.5,5.54,arm)
    for s in(-1,1):quad((s*2.735,y,6.0),(0,s,0) if s<0 else (0,-1,0),(0,0,1),.26,.38,mat('win',(.7,.85,1),em=5) if 'win' not in bpy.data.materials else bpy.data.materials['win'])
box(-.56,-.485,-.6,.6,4.80,4.915,mat('amb',(.94,.65,.27),em=1.6));box(.485,.56,-.6,.6,4.80,4.915,bpy.data.materials['amb']);
for y in(-5,-1.8,1.8,5):light((0,y,7.1),(0,y,5),34,.4,kind='AREA',sy=2.4,col=(1,.93,.84))
group('cab')
# --- the hold
def hold2(y0,y1,hole=False,**k):
    hold(y0,y1,**k)
    if hole:
        for o in list(bpy.data.objects):
            if o.name.startswith(('skin','rib')) and o not in mark:
                import bmesh;b=bmesh.new();b.from_mesh(o.data);bmesh.ops.delete(b,geom=[f for f in b.faces if f.calc_center_median().z>4 and abs(f.calc_center_median().x)<.7 and (o.name.startswith('rib') and abs(f.calc_center_median().y)<.75)],context='FACES');b.to_mesh(o.data);b.free()
setlook((.80,.77,.71),(.78,.76,.70),(.60,.61,.57))
# entrance: roof in three pieces, so the shaft from the cabin can come through
hold2(-3.15,8)
box(-4.3,-1.0,-3.29,-3.15,-.1,4.7,wall);box(1.0,4.3,-3.29,-3.15,-.1,4.7,wall);box(-1.0,1.0,-3.29,-3.15,2.75,4.7,wall);light((0,-3.6,1.9),(0,2,.4),95,1.8,kind='AREA',col=(.86,.93,1),sy=2.2);quad((-3.495,3.4,1.70),LX,(0,0,1),2.05,1.71,mat('title',tex='title.png',alpha=True));light((-1.7,3.45,3.7),(-3.5,3.4,1.9),170,.06,62)
light((1.7,3.4,3.7),(3.5,3.4,1.6),120,.06,70);bench(2.7,3.4,1.9,1);wash(-3,8,70);door(8,1,1);group('ent')
setlook((.050,.022,.016),(.16,.10,.07),(.07,.045,.035))
hold2(8.14,19);h=4.0/imsize('160.7');lightbox('160.7',(-.85,19,1.95),(1,0,0),h,4.2);door(19,1,2)
for k,c,u in(('160.4',(-3.5,12.2,1.62),LX),('202',(-3.5,15.6,1.62),LX),('207',(3.5,13.6,1.62),RX)):lightbox(k,c,u,1.35,1.5 if k!='202' else .9)
light((-.85,18.6,1.9),(-.85,12,1.0),130,3.6,kind='AREA',col=(1,.38,.09),sy=2.2);light((2.6,18.4,3.7),(2.6,19,2.6),14,.05,50);group('r1')
setlook((.045,.095,.105),(.72,.70,.65),(.52,.53,.50))
hold2(19.14,30)
frame('104.0',(-3.5,21.4,1.6),LX,1.12);frame('203',(-3.5,24.7,1.55),LX,1.75,mt=.17,spot=110);frame('193',(-3.5,28.2,1.6),LX,1.06)
frame('196.3',(3.5,22.6,1.6),RX,1.3);frame('104.1',(3.5,26.2,1.6),RX,1.3);bench(-.2,24.7,2.0,1);wash(19.14,30,75);door(30,1,3);group('r2')
setlook((.30,.36,.42),(.50,.54,.60),(.36,.40,.46))
hold2(30.14,42,floor=False);lightbox('576',(-.85,42,1.98),(1,0,0),2.5,1.5);door(42,1,4)
obj('w',[(-4.2,30.14,0),(4.2,30.14,0),(4.2,42.14,0),(-4.2,42.14,0)],[(0,1,2,3)],mat('WATER',(.010,.018,.026),.5))
y=30.14
while y<42:box(1.95,3.3,y,y+.148,.06,.10,wood);y+=.16
for k,c,u in(('282c',(-3.5,33.0,1.62),LX),('66.0',(-3.5,35.8,1.62),LX),('188.0',(-3.5,38.7,1.62),LX),('240.3',(3.5,34.2,1.62),RX),('51.7c',(3.5,37.6,1.62),RX)):frame(k,c,u,1.25,spot=210)
light((-.85,41.6,1.9),(-.85,35,1.0),60,2.8,kind='AREA',col=(.42,.47,1),sy=2);wash(30.14,42,12,(.8,.88,1));group('r3')
setlook((.72,.76,.80),(.78,.77,.73),(.60,.62,.62))
hold2(42.14,54,floor=False)
for s in(-1,1):box(s*2.6,s*4.2,42.14,54,-.12,0,floorM);box(s*2.55,s*2.62,42.14,54,-.12,.012,steel)
box(-2.6,2.6,42.14,43.0,-.12,0,floorM);box(-2.6,2.6,53.2,54.0,-.12,0,floorM)
for y in(43.0,46.4,49.8,53.2):box(-2.6,2.6,y-.03,y+.03,-.14,.008,steel)
frame('253',(-3.5,45.4,1.62),LX,1.25);frame('50.4c',(-3.5,49.4,1.62),LX,1.35);frame('73.0',(3.5,47.0,1.62),RX,1.25);frame('64',(-.6,54,1.75),(1,0,0),1.65,mt=.16,spot=120)
frame('eif',(3.5,50.75,1.66),RX,1.5);quad((3.485,52.03,1.62),RX,(0,0,1),.62,.62,mat('stmp',r=.8,tex='stamp-eif.png'))
light((0,48,-1),(0,48,4),130,5,kind='AREA',sy=10,col=(1,.93,.80));wash(42.14,54,30);door(54,1,5);group('r4')
setlook((.020,.028,.060),(.09,.11,.19),(.045,.055,.10))
hold2(54.14,65);lightbox('126.1',(-3.5,57.2,1.62),LX,1.85,4.2);lightbox('288.2',(-3.5,61.6,1.65),LX,1.45,3.4);lightbox('138',(3.5,59.6,1.58),RX,1.85,4.2);lightbox('16.2',(-.9,65,1.75),(1,0,0),2.3,3.0);door(65,1,6);group('r5')
setlook((.80,.77,.71),(.78,.76,.70),(.60,.61,.57))
hold2(65.14,70);light((0,71,2.4),(0,66,1.5),900,6,kind='AREA',col=(.85,.93,1),sy=3.8);group('bay')
json.dump(PH,open('/home/claude/work/museum/walk/photos.json','w'))
if __name__=='__main__':
    R=S.render;R.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=SPP;S.cycles.use_adaptive_sampling=False;S.cycles.max_bounces=5;S.cycles.diffuse_bounces=4;S.cycles.sample_clamp_indirect=4
    b=R.bake;b.use_pass_glossy=b.use_pass_transmission=False;b.use_pass_emit=True;b.use_pass_direct=b.use_pass_indirect=b.use_pass_diffuse=True;b.use_pass_color=True;b.margin=6
    obs=G[GROUP];bpy.ops.object.select_all(action='DESELECT')
    for o in obs:
        if not o.data.uv_layers:o.data.uv_layers.new(name='UVMap')
        o.data.uv_layers[0].name='UVMap';o.select_set(True)
    bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.convert(target='MESH');bpy.ops.object.join();o=bpy.context.object;m=o.data
    lm=m.uv_layers.new(name='LM');m.uv_layers.active=lm;lm.active_render=False
    bpy.ops.object.mode_set(mode='EDIT');bpy.ops.mesh.select_all(action='SELECT');bpy.ops.uv.smart_project(angle_limit=math.radians(60),island_margin=.0025,area_weight=0,correct_aspect=False,scale_to_bounds=False);bpy.ops.object.mode_set(mode='OBJECT')
    img=bpy.data.images.new('bk',RES,RES,float_buffer=True,alpha=False)
    for s in m.materials:
        N=s.node_tree.nodes;t=N.new('ShaderNodeTexImage');t.image=img;t.select=True;N.active=t
        for q in N:q.select=q==t
    m.uv_layers.active=m.uv_layers['LM'];t0=time.time();bpy.ops.object.bake(type='COMBINED');print('BAKED',GROUP,round(time.time()-t0),flush=True)
    a=np.empty(RES*RES*4,np.float32);img.pixels.foreach_get(a);a=a.reshape(RES,RES,4)[::-1,:,:3];np.save(f'walk/{GROUP}.npy',a.astype(np.float16))
    m.calc_loop_triangles();nT=len(m.loop_triangles);L=np.empty(nT*3,np.int32);V=np.empty(nT*3,np.int32);MI=np.empty(nT,np.int32);m.loop_triangles.foreach_get('loops',L);m.loop_triangles.foreach_get('vertices',V);m.loop_triangles.foreach_get('material_index',MI)
    co=np.empty(len(m.vertices)*3,np.float32);m.vertices.foreach_get('co',co);co=co.reshape(-1,3)
    def uv(n):u=np.empty(len(m.loops)*2,np.float32);m.uv_layers[n].uv.foreach_get('vector',u);return u.reshape(-1,2)
    u0,u1=uv('UVMap'),uv('LM');order=np.argsort(MI,kind='stable');T=(order[:,None]*3+np.arange(3)).ravel()
    P=co[V[T]];P=np.stack([P[:,0],P[:,2],-P[:,1]],1);np.concatenate([P,u0[L[T]],u1[L[T]]],1).astype(np.float32).tofile(f'walk/{GROUP}.bin')
    parts=[];s=0
    for i,c in enumerate(np.bincount(MI,minlength=len(m.materials))):
        if c:n=m.materials[i].name;parts.append([n,int(s*3),int(c*3),*KIND.get(n,('base','',0))])
        s+=c
    json.dump(parts,open(f'walk/{GROUP}.json','w'))
