import bpy,sys,math,random
from mathutils import Vector
which,W,H,SP,OUT=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
D='/home/claude/work/museum/'
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;C=bpy.context.collection
def mat(n,col=(.8,.8,.8),r=.6,m=0,tex=None,em=0,emc=None,alpha=False,noise=0,bump=0):
    M=bpy.data.materials.new(n);M.use_nodes=True;T=M.node_tree;N=T.nodes;P=N['Principled BSDF'];P.inputs['Base Color'].default_value=(*col,1);P.inputs['Roughness'].default_value=r;P.inputs['Metallic'].default_value=m
    if tex:
        I=N.new('ShaderNodeTexImage');I.image=bpy.data.images.load(D+tex,check_existing=True);I.interpolation='Cubic';T.links.new(I.outputs[0],P.inputs['Base Color'])
        if em:T.links.new(I.outputs[0],P.inputs['Emission Color']);P.inputs['Emission Strength'].default_value=em
        if alpha:T.links.new(I.outputs[1],P.inputs['Alpha'])
    elif em:P.inputs['Emission Color'].default_value=(*(emc or col),1);P.inputs['Emission Strength'].default_value=em
    if noise or bump:
        X=N.new('ShaderNodeTexNoise');X.inputs['Scale'].default_value=2.2;X.inputs['Detail'].default_value=9;G=N.new('ShaderNodeTexCoord');T.links.new(G.outputs['Object'],X.inputs['Vector'])
        if noise:
            R=N.new('ShaderNodeMapRange');R.inputs[3].default_value=max(.02,r-noise);R.inputs[4].default_value=r+noise;R.inputs[1].default_value=.3;R.inputs[2].default_value=.7;T.links.new(X.outputs[0],R.inputs[0]);T.links.new(R.outputs[0],P.inputs['Roughness'])
            K=N.new('ShaderNodeMixRGB');K.inputs[1].default_value=(*[c*.82 for c in col],1);K.inputs[2].default_value=(*[min(1,c*1.12) for c in col],1);T.links.new(X.outputs[0],K.inputs[0]);T.links.new(K.outputs[0],P.inputs['Base Color'])
        if bump:
            B=N.new('ShaderNodeBump');B.inputs['Strength'].default_value=bump;B.inputs['Distance'].default_value=.02;T.links.new(X.outputs[0],B.inputs['Height']);T.links.new(B.outputs[0],P.inputs['Normal'])
    return M
def obj(n,v,f,M,smooth=False):
    m=bpy.data.meshes.new(n);m.from_pydata(v,[],f);m.update();o=bpy.data.objects.new(n,m);C.objects.link(o);o.data.materials.append(M)
    if smooth:
        for p in m.polygons:p.use_smooth=True
    return o
def box(x0,x1,y0,y1,z0,z1,M,bev=0):
    x0,x1=min(x0,x1),max(x0,x1);y0,y1=min(y0,y1),max(y0,y1);z0,z1=min(z0,z1),max(z0,z1)
    v=[(x,y,z) for x in(x0,x1) for y in(y0,y1) for z in(z0,z1)];o=obj('b',v,[(0,1,3,2),(4,6,7,5),(0,4,5,1),(2,3,7,6),(0,2,6,4),(1,5,7,3)],M)
    if bev:b=o.modifiers.new('b','BEVEL');b.width=bev;b.segments=3
    return o
def quad(o,ux,uy,w,h,M): # centre, right, up
    o,ux,uy=Vector(o),Vector(ux),Vector(uy);v=[o-ux*w/2-uy*h/2,o+ux*w/2-uy*h/2,o+ux*w/2+uy*h/2,o-ux*w/2+uy*h/2]
    q=obj('q',[tuple(a) for a in v],[(0,1,2,3)],M);u=q.data.uv_layers.new();[setattr(u.data[i],'uv',c) for i,c in enumerate([(0,0),(1,0),(1,1),(0,1)])];return q
def light(loc,to,e,size=.05,ang=40,col=(1,.93,.84),kind='SPOT',blend=.6,sy=None):
    l=bpy.data.lights.new('l',kind);l.energy=e;l.color=col
    if kind=='SPOT':l.spot_size=math.radians(ang);l.spot_blend=blend;l.shadow_soft_size=size
    else:
        l.size=size
        if sy:l.shape='RECTANGLE';l.size_y=sy
    o=bpy.data.objects.new('l',l);C.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();o.visible_camera=False;o.visible_glossy=kind!='AREA';return o
DARK=which in('fire',)
wall=mat('wall',(.80,.77,.71) if not DARK else (.035,.02,.017),.85)
if which=='move':wall=mat('wall',(.045,.085,.095),.85)
if which=='quiet':wall=mat('wall',(.42,.47,.50),.85)
if which=='above':wall=mat('wall',(.70,.74,.78),.85)
rib=mat('rib',(.78,.76,.70) if not DARK else (.16,.12,.10),.45);skin=mat('skin',(.60,.61,.57) if not DARK else (.07,.055,.05),.5)
floorM=mat('floor',(.34,.32,.29) if not DARK else (.03,.025,.024),.20 if not DARK else .13,noise=.08)
black=mat('blk',(.012,.012,.014),.35);steel=mat('steel',(.55,.55,.56),.28,1);white=mat('mat',(.88,.87,.84),.9);wood=mat('wood',(.20,.105,.05),.4,bump=.15)
def imsize(k):
    i=bpy.data.images.load(D+k+'.png',check_existing=True);return i.size[0]/i.size[1]
def frame(k,c,ux,h,mt=.13,tagk=True,em=.10,spot=60,fw=.028,box_=False,tagside=1):
    """print with mat and thin black frame. c centre on the wall, ux right vector"""
    ux=Vector(ux);n=ux.cross(Vector((0,0,1)));c=Vector(c);a=imsize(k);w=h*a;up=(0,0,1)
    def slab(cw,ch,d0,d1,M):
        v=[]
        for d in(d0,d1):
            for sx,sz in((-1,-1),(1,-1),(1,1),(-1,1)):v.append(tuple(c+ux*sx*cw/2+Vector(up)*sz*ch/2+n*d))
        obj('f',v,[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],M)
    FW,FH=w+2*mt,h+2*mt
    slab(FW+2*fw,FH+2*fw,0,.045,black)
    # raised lip
    for sx in(-1,1):
        cc=c+ux*sx*(FW/2+fw/2);v=[]
        for d in(.045,.065):
            for a1,b1 in((-1,-1),(1,-1),(1,1),(-1,1)):v.append(tuple(cc+ux*a1*fw/2+Vector(up)*b1*(FH/2+fw)+n*d))
        obj('f',v,[(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],black)
        cc=c+Vector(up)*sx*(FH/2+fw/2);v=[]
        for d in(.045,.065):
            for a1,b1 in((-1,-1),(1,-1),(1,1),(-1,1)):v.append(tuple(cc+ux*a1*(FW/2)+Vector(up)*b1*fw/2+n*d))
        obj('f',v,[(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],black)
    quad(c+n*.047,ux,up,FW,FH,white);quad(c+n*.050,ux,up,w,h,pm(k,em))
    if spot:
        L=c+n*1.75;L.z=3.72;light(L,c+Vector((0,0,-.1)),spot*max(1,w*h/1.6),.06,2*math.degrees(math.atan(max(FW,FH)*.62/ (L-c).length)))
        box(L.x-.045,L.x+.045,L.y-.045,L.y+.045,3.70,3.92,black)
    import os
    if tagk and os.path.exists(D+f'tag-{k}.png'):
        t=c+ux*tagside*(FW/2+.34)+n*.012;t.z=1.32;quad(t,ux,up,.25,.38,mat('t'+k,r=.8,tex=f'tag-{k}.png'))
def pm(k,em):
    M=mat('p'+k,r=.9,tex=k+'.png',em=em);M.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value=.08;return M
def person(x,y,face=0,h=1.72,coat=(.05,.06,.09),leg=(.03,.03,.04),hair=(.02,.015,.012),z=0,wide=1,step=.10,blur=.085):
    k=h/1.72
    def blob(parts,M,res):
        obs=[]
        for a,b,r0,r1 in parts:
            a,b=Vector(a),Vector(b);d=b-a
            if d.length<1e-4:
                bpy.ops.mesh.primitive_uv_sphere_add(radius=1,location=a,segments=20,ring_count=12);bpy.context.object.scale=r0;obs.append(bpy.context.object);continue
            bpy.ops.mesh.primitive_cone_add(radius1=r0,radius2=r1,depth=d.length,location=(a+b)/2,vertices=20);o=bpy.context.object;o.rotation_euler=d.to_track_quat('Z','Y').to_euler();obs.append(o)
            for p,r in((a,r0),(b,r1)):bpy.ops.mesh.primitive_uv_sphere_add(radius=r,location=p,segments=16,ring_count=10);obs.append(bpy.context.object)
        bpy.ops.object.select_all(action='DESELECT')
        for o in obs:o.select_set(True)
        bpy.context.view_layer.objects.active=obs[0];bpy.ops.object.join();o=bpy.context.object;bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
        r=o.modifiers.new('r','REMESH');r.mode='VOXEL';r.voxel_size=res;r.use_smooth_shade=True;s=o.modifiers.new('s','SMOOTH');s.factor=.5;s.iterations=7;o.data.materials.clear();o.data.materials.append(M);o.rotation_euler.z=face;o.scale=(k*wide*.93,k,k);sw=blur*(1 if (x*7+y*3)%2>1 else -1)
        for fr,q in((1,-1),(3,1)):o.location=(x+math.cos(face)*sw*q,y+math.sin(face)*sw*q,z);o.keyframe_insert('location',frame=fr)
    cM=mat('coat',coat,.85,bump=.3);lM=mat('leg',leg,.8);hM=mat('hair',hair,.6);sM=mat('sk',(.32,.17,.10),.55);wM=mat('shoe',(.5,.5,.48),.5)
    blob([((-.09,0,.93),(-.105,-step*.3,.50),.092,.066),((-.105,-step*.3,.50),(-.11,-step,.09),.064,.045),((.09,0,.93),(.105,step*.4,.50),.092,.066),((.105,step*.4,.50),(.115,step*.8,.09),.064,.045),((0,0,.95),(0,0,.95),(.165,.115,.12),0)],lM,.014)
    blob([((0,.0,1.24),(0,0,1.24),(.165,.108,.25),0),((0,0,.98),(0,0,.98),(.172,.118,.20),0),((-.12,0,1.40),(.12,0,1.40),.062,.062),((-.175,0,1.38),(-.212,.03,1.11),.047,.040),((-.212,.03,1.11),(-.165,-.10,.93),.038,.031),((.175,0,1.38),(.212,.03,1.11),.047,.040),((.212,.03,1.11),(.165,-.10,.93),.038,.031),((0,0,1.47),(0,0,1.50),.06,.055)],cM,.013)
    blob([((0,-.01,1.62),(0,-.01,1.62),(.075,.092,.105),0),((0,0,1.47),(0,0,1.57),.05,.048),((-.15,-.12,.90),(-.12,-.15,.88),.026,.022),((.15,-.12,.90),(.12,-.15,.88),.026,.022)],sM,.010)
    blob([((0,.026,1.635),(0,.026,1.635),(.090,.098,.112),0),((0,.035,1.55),(0,.035,1.55),(.066,.062,.07),0)],hM,.010)
    blob([((-.112,-step+.02,.045),(-.118,-step-.14,.04),.045,.040),((.117,step*.8+.02,.045),(.125,step*.8-.14,.04),.045,.040)],wM,.010)
def hold(y0,y1,left=True,right=True,floor=True,gw=3.5,wh=3.15,yskip=()):
    R,ZC,HT=4.15,1.15,3.35;arc=[(-R*math.cos(t),ZC+HT*math.sin(t)) for t in [math.pi*i/48 for i in range(-5,54)]]
    v=[];f=[]
    for y in(y0,y1):v+=[(x*1.02,y,(z-ZC)*1.02+ZC) for x,z in arc]
    n=len(arc);f=[(i,i+n,i+n+1,i+1) for i in range(n-1)];obj('skin',v,f,skin,True)
    y=y0+.3
    while y<y1:
        v=[];f=[]
        for x,z in arc:
            for s in(1.0,.955):
                for yy in(y-.045,y+.045):v.append((x*s,yy,(z-ZC)*s+ZC))
        for i in range(n-1):
            a=i*4;b=a+4;f+=[(a+2,b+2,b+3,a+3),(a,a+2,b+2,b) ,(a+1,b+1,b+3,a+3)]
        obj('rib',v,f,rib,False);y+=.95
    for t in(.30,.37,.44,.5,.56,.63,.70): # stringers
        th=math.pi*t;x,z=-R*math.cos(th)*.988,ZC+HT*math.sin(th)*.988;box(x-.02,x+.02,y0,y1,z-.02,z+.02,rib)
    if floor:
        box(-gw-.7,gw+.7,y0,y1,-.1,0,floorM)
        for x in(-1.25,1.25):box(x-.045,x+.045,y0,y1,-.01,.004,steel)
    for sgn,on in((-1,left),(1,right)):
        if on:box(sgn*gw,sgn*(gw+.12),y0,y1,.0,wh,wall);box(sgn*(gw-.012),sgn*gw,y0,y1,0,.09,black)
    for x in(-1.9,1.9):box(x-.02,x+.02,y0,y1,3.90,3.945,black)
def end(y,M=None,x0=-4.2,x1=4.2,z1=4.6):box(x0,x1,y,y+.15,-.1,z1,M or wall)
def bench(x,y,l=1.9,rot=0):
    if rot:box(x-.22,x+.22,y-l/2,y+l/2,.38,.45,wood,.01);[box(x-.18,x+.18,yy-.02,yy+.02,0,.38,black) for yy in(y-l/2+.2,y+l/2-.2)]
    else:box(x-l/2,x+l/2,y-.22,y+.22,.38,.45,wood,.01);[box(xx-.02,xx+.02,y-.18,y+.18,0,.38,black) for xx in(x-l/2+.2,x+l/2-.2)]
def cam(loc,to,lens,dof=None):
    c=bpy.data.cameras.new('c');c.lens=lens;o=bpy.data.objects.new('c',c);C.objects.link(o);o.location=loc;o.rotation_euler=(Vector(to)-Vector(loc)).to_track_quat('-Z','Y').to_euler();S.camera=o
    if dof:c.dof.use_dof=True;c.dof.focus_distance=dof;c.dof.aperture_fstop=2.8
LX,RX=(0,1,0),(0,-1,0) # wall at -x facing +x : right = +y ; wall at +x facing -x: right = -y
wld=bpy.data.worlds.new('w');S.world=wld;wld.use_nodes=True;bg=wld.node_tree.nodes['Background'];bg.inputs[0].default_value=(.75,.85,1,1);bg.inputs[1].default_value=.0
exp=0
if which=='hero':
    hold(-1.5,20)
    quad((-3.496,5.05,1.98),LX,(0,0,1),2.05,1.71,mat('title',r=.9,tex='title.png',alpha=True));light((-1.7,5.1,3.7),(-3.5,5.05,1.9),75,.06,62)
    frame('188.0',(-3.5,8.1,1.62),LX,1.35);frame('66.0',(-3.5,10.55,1.62),LX,1.35);frame('240.3',(-3.5,14.6,1.62),LX,1.35)
    frame('193',(3.5,4.1,1.62),RX,1.30);frame('16.2',(3.5,7.2,1.62),RX,1.45);frame('104.0',(3.5,10.2,1.62),RX,1.3);frame('73.0',(3.5,14.6,1.62),RX,1.3)
    box(-3.5,.35,12.0,12.22,0,3.15,wall);box(-3.5,.36,11.988,12,0,.09,black);frame('203',(-1.6,12,1.66),(1,0,0),1.62,.16,spot=55)
    # open cargo door onto the sky
    q=quad((1.5,34,4.0),(1,0,0),(0,0,1),40,24,mat('sky',tex='sky.png',em=.62,r=1));q.visible_shadow=False
    light((.6,20.3,2.4),(.3,0,.6),230,6.0,kind='AREA',col=(.80,.90,1),sy=3.6)
    for y in(1,5,9,13,17):light((0,y,4.25),(0,y,0),26,.5,kind='AREA',sy=2.4,col=(1,.95,.88))
    person(1.35,8.4,math.pi+.2,1.70,(.05,.055,.07));person(-2.75,9.6,math.pi-.2,1.78,(.03,.045,.09));person(.0,10.2,math.pi+.35,1.64,(.45,.38,.28),(.03,.035,.05));bench(1.5,12.0,2.2,1)
    cam((.75,-1.2,1.60),(-.55,9,1.80),23)
if which=='move':
    hold(-6,6);end(6);end(-6.15)
    frame('203',(-3.5,0,1.52),LX,1.78,.17,spot=52);frame('104.0',(-3.5,-3.35,1.62),LX,1.12);frame('193',(-3.5,3.55,1.62),LX,1.06)
    for y in(-4,0,4):light((.6,y,4.2),(0,y,0),46,.5,kind='AREA',sy=2.6,col=(1,.95,.88))
    bench(-.55,.05,2.0,1);person(-1.75,-1.62,-math.pi/2+.25,1.74,(.03,.04,.08));person(-1.5,3.5,-math.pi/2+.3,1.66,(.30,.07,.05),(.03,.035,.05))
    cam((3.4,-.1,1.62),(-3.5,.1,1.93),25)
if which=='fire':
    hold(-3,9);end(9)
    quad((0,8.93,2.02),(1,0,0),(0,0,1),4.9,4.9/imsize('160.7'),mat('fire',tex='160.7.png',em=1.9))
    fw=4.9;fh=fw/imsize('160.7');[box(sx*(fw/2)-.03,sx*(fw/2)+.03,8.88,9,2.02-fh/2-.03,2.02+fh/2+.03,black) for sx in(-1,1)];[box(-fw/2,fw/2,8.88,9,2.02+s*fh/2-.03,2.02+s*fh/2+.03,black) for s in(-1,1)]
    frame('160.4',(-3.5,4.6,1.62),LX,1.35,spot=5,em=.75,mt=.0);frame('207',(3.5,4.6,1.62),RX,1.35,spot=5,em=.75,mt=.0);frame('202',(-3.5,1.7,1.62),LX,1.35,spot=12,em=.25,mt=0)
    light((0,8.7,1.7),(0,2,1.0),75,4.6,kind='AREA',col=(1,.36,.08),sy=2.6)
    pass
    cam((.25,-2.4,1.5),(0,9,1.95),27)
if which=='above':
    hold(-2,10,floor=False);end(10)
    gl=bpy.data.materials.new('gl');gl.use_nodes=True;T=gl.node_tree;N=T.nodes;N.clear();o=N.new('ShaderNodeOutputMaterial');mx=N.new('ShaderNodeMixShader');tr=N.new('ShaderNodeBsdfTransparent');gs=N.new('ShaderNodeBsdfGlossy');fr=N.new('ShaderNodeFresnel');tr.inputs[0].default_value=(.95,.985,.98,1);gs.inputs['Roughness'].default_value=.02;fr.inputs[0].default_value=1.42;T.links.new(fr.outputs[0],mx.inputs[0]);T.links.new(tr.outputs[0],mx.inputs[1]);T.links.new(gs.outputs[0],mx.inputs[2]);T.links.new(mx.outputs[0],o.inputs[0])
    obj('g',[(-2.6,-2,0),(2.6,-2,0),(2.6,10,0),(-2.6,10,0)],[(0,1,2,3)],gl)
    for s in(-1,1):box(s*2.6,s*3.6,-2,10,-.12,0,floorM);box(s*2.56,s*2.62,-2,10,-.12,.012,steel)
    for y in(-1,2.35,5.7,9.05):box(-2.6,2.6,y-.03,y+.03,-.14,.006,steel)
    pass
    quad((0,29,-9),(0,-1,0),(1,0,0),44,44/imsize('81.1'),mat('sea',tex='81.1.png',em=.52,r=1))
    # thin cloud between the glass and the coast
    cl=bpy.data.materials.new('cl');cl.use_nodes=True;T=cl.node_tree;N=T.nodes;P=N['Principled BSDF'];P.inputs['Base Color'].default_value=(1,1,1,1);P.inputs['Emission Color'].default_value=(.93,.96,1,1);P.inputs['Emission Strength'].default_value=.5;g=N.new('ShaderNodeTexCoord');x=N.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=.16;x.inputs['Detail'].default_value=10;x.inputs['Roughness'].default_value=.62;r=N.new('ShaderNodeMapRange');r.inputs[1].default_value=.50;r.inputs[2].default_value=.72;r.inputs[4].default_value=.85;T.links.new(g.outputs['Object'],x.inputs['Vector']);T.links.new(x.outputs[0],r.inputs[0]);T.links.new(r.outputs[0],P.inputs['Alpha'])
    for z in(-3.6,-4.4):quad((0,24,z),(1,0,0),(0,1,0),60,80,cl)
    frame('253',(-3.5,4.0,1.62),LX,1.25);frame('50.4',(-3.5,7.2,1.62),LX,1.35);frame('73.0',(3.5,4.6,1.62),RX,1.25);frame('64',(0,10,1.72),(1,0,0),1.7,.16,spot=50)
    for y in(0,4,8):light((0,y,4.2),(0,y,0),20,.5,kind='AREA',sy=2.4)
    light((0,4,-1),(0,4,4),60,5,kind='AREA',sy=10,col=(.85,.95,1))
    person(1.55,4.1,math.pi+.3,1.72,(.50,.22,.05),(.03,.04,.08),blur=.04);person(-1.5,6.9,math.pi-.7,1.68,(.03,.04,.08))
    cam((.25,-1.8,2.55),(0,4.3,.1),20)
if which=='quiet':
    hold(-3,9,floor=False);end(9)
    wm=mat('water',(.012,.02,.028),.025);T=wm.node_tree;N=T.nodes;P=N['Principled BSDF'];x=N.new('ShaderNodeTexNoise');x.inputs['Scale'].default_value=1.5;x.inputs['Detail'].default_value=3;g=N.new('ShaderNodeTexCoord');mp=N.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=(1,3.2,1);T.links.new(g.outputs['Object'],mp.inputs[0]);T.links.new(mp.outputs[0],x.inputs['Vector']);b=N.new('ShaderNodeBump');b.inputs['Strength'].default_value=.10;b.inputs['Distance'].default_value=.05;T.links.new(x.outputs[0],b.inputs['Height']);T.links.new(b.outputs[0],P.inputs['Normal']);P.inputs['Specular IOR Level'].default_value=1.0
    obj('w',[(-4.2,-3,0),(4.2,-3,0),(4.2,9,0),(-4.2,9,0)],[(0,1,2,3)],wm)
    for i in range(38):
        y=-3+i*.16
        if y<9:box(-.75,.75,y,y+.148,.13,.17,wood)
    frame('576',(0,9,2.02),(1,0,0),2.75,.0,spot=0,em=.75)
    light((0,8.6,1.9),(0,3,1.2),30,3.6,kind='AREA',col=(.42,.47,1),sy=2.3)
    frame('282c',(-3.5,4.2,1.62),LX,1.25,spot=48);frame('240.3',(3.5,4.2,1.62),RX,1.25,spot=48);frame('66.0',(-3.5,1.2,1.62),LX,1.35,spot=48);frame('188.0',(3.5,1.0,1.62),RX,1.25,spot=48)
    for y in(1,5):light((0,y,4.2),(0,y,0),16,.5,kind='AREA',sy=2.4,col=(.8,.88,1))
    pass
    cam((.35,-2.6,1.95),(0,9,1.35),25)
R=S.render;R.engine='CYCLES';S.cycles.device='CPU';S.cycles.samples=SP;S.cycles.use_adaptive_sampling=True;S.cycles.adaptive_threshold=.045;S.cycles.use_denoising=True;S.cycles.denoiser='OPENIMAGEDENOISE';S.cycles.max_bounces=7;S.cycles.transparent_max_bounces=12;S.cycles.caustics_reflective=False;S.cycles.caustics_refractive=False;S.cycles.sample_clamp_indirect=6
R.resolution_x,R.resolution_y=W,H;R.resolution_percentage=100;R.image_settings.file_format='JPEG';R.image_settings.quality=93
S.view_settings.view_transform='Khronos PBR Neutral';S.view_settings.exposure={'hero':1.15,'move':1.35,'fire':.15,'above':1.0,'quiet':1.25}[which];R.use_motion_blur=True;R.motion_blur_shutter=1.0;S.frame_set(2);R.filepath=OUT
bpy.ops.render.render(write_still=True)
