"""Sculpting kit: soft shapes blended like clay (distance fields), turned into meshes, rendered in Cycles.
x = right, y = depth (front is -y), z = up. A character is about 2 units tall and stands on z = 0."""
import numpy as np, bpy, math, sys, time
from skimage.measure import marching_cubes
def V(*a): return np.array(a, float)
def rgb(h):
    h=h.lstrip('#'); c=np.array([int(h[i:i+2],16)/255 for i in (0,2,4)]); return np.where(c<=.04045,c/12.92,((c+.055)/1.055)**2.4)
def rotm(ax=0,ay=0,az=0):
    ax,ay,az=[math.radians(v) for v in (ax,ay,az)]; X=np.array([[1,0,0],[0,math.cos(ax),-math.sin(ax)],[0,math.sin(ax),math.cos(ax)]]); Y=np.array([[math.cos(ay),0,math.sin(ay)],[0,1,0],[-math.sin(ay),0,math.cos(ay)]]); Z=np.array([[math.cos(az),-math.sin(az),0],[math.sin(az),math.cos(az),0],[0,0,1]]); return Z@Y@X
class S:
    """A shape: distance function plus a box that holds it."""
    def __init__(s,f,lo,hi): s.f=f; s.lo=np.array(lo,float); s.hi=np.array(hi,float)
    def __call__(s,p): return s.f(p)
def smin(a,b,k):
    if k<=0: return np.minimum(a,b)
    h=np.clip(.5+.5*(b-a)/k,0,1); return b*(1-h)+a*h-k*h*(1-h)
def ell(c,r,rot=None):
    c,r=np.array(c,float),np.array(r,float); M=None if rot is None else rotm(*rot)
    def f(p):
        q=p-c
        if M is not None: q=q@M
        k0=np.linalg.norm(q/r,axis=-1); k1=np.linalg.norm(q/(r*r),axis=-1); return np.where(k1<1e-9,-r.min(),k0*(k0-1)/np.maximum(k1,1e-9))
    m=r.max() if M is not None else r; return S(f,c-m,c+m)
def box(c,h,r=.03,rot=None):
    c,h=np.array(c,float),np.array(h,float); M=None if rot is None else rotm(*rot)
    def f(p):
        q=p-c
        if M is not None: q=q@M
        d=np.abs(q)-(h-r); return np.linalg.norm(np.maximum(d,0),axis=-1)+np.minimum(d.max(-1),0)-r
    m=np.linalg.norm(h) if M is not None else h; return S(f,c-m,c+m)
def disc(c,rad,half,r=.02,rot=(90,0,0)):
    c=np.array(c,float); M=rotm(*rot)
    def f(p):
        q=(p-c)@M; d=np.stack([np.hypot(q[...,0],q[...,1])-(rad-r),np.abs(q[...,2])-(half-r)],-1); return np.linalg.norm(np.maximum(d,0),axis=-1)+np.minimum(d.max(-1),0)-r
    return S(f,c-rad-half,c+rad+half)
def ring(c,R,r,rot=(90,0,0),sq=(1,1)):
    c=np.array(c,float); M=rotm(*rot)
    def f(p):
        q=(p-c)@M; return np.hypot(np.hypot(q[...,0]/sq[0],q[...,1]/sq[1])-R,q[...,2])-r
    return S(f,c-R*max(sq)-r,c+R*max(sq)+r)
def spline(P,n=26):
    P=np.array(P,float)
    if len(P)==2: return P[0]+(P[1]-P[0])*np.linspace(0,1,n)[:,None]
    from scipy.interpolate import CubicSpline
    t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(P[:,:3],axis=0),axis=1))]; return CubicSpline(t,P)(np.linspace(0,t[-1],n))
def tube(P,n=22,flat=None):
    """Points are (x, y, z, radius)."""
    Q=spline(P,n); a,b=Q[:-1],Q[1:]
    def f(p):
        d=np.full(p.shape[:-1],1e9)
        for A,B in zip(a,b):
            ab=B[:3]-A[:3]; t=np.clip(((p-A[:3])@ab)/max(ab@ab,1e-9),0,1); d=np.minimum(d,np.linalg.norm(p-A[:3]-t[...,None]*ab,axis=-1)-(A[3]+t*(B[3]-A[3])))
        return d
    m=Q[:,3].max(); return S(f,Q[:,:3].min(0)-m,Q[:,:3].max(0)+m)
def U(k,*s): 
    def f(p):
        d=s[0](p)
        for x in s[1:]: d=smin(d,x(p),k)
        return d
    return S(f,np.min([x.lo for x in s],0)-k*.3,np.max([x.hi for x in s],0)+k*.3)
def cut(a,b,k=.02): return S(lambda p:-smin(-a(p),b(p),k),a.lo,a.hi)
def both(a,b,k=.01): return S(lambda p:-smin(-a(p),-b(p),k),np.maximum(a.lo,b.lo),np.minimum(a.hi,b.hi))
def grow(a,d): return S(lambda p:a(p)-d,a.lo-d,a.hi+d)
def half(n,o): n=np.array(n,float); n/=np.linalg.norm(n); o=np.array(o,float); return S(lambda p:(p-o)@n,[-9]*3,[9]*3)
def band(a,n,o,h,t):
    """A strip of cloth lying on shape a."""
    n=np.array(n,float); n/=np.linalg.norm(n); o=np.array(o,float)
    def f(p):
        d=np.stack([np.abs(a(p)-t*.4)-t*.6+.012,np.abs((p-o)@n)-h+.012],-1); return np.linalg.norm(np.maximum(d,0),axis=-1)+np.minimum(d.max(-1),0)-.012
    return S(f,a.lo-t,a.hi+t)
def hit(a,x,z,y0=-3.):
    """Where a straight line from the front meets the shape."""
    p=V(x,y0,z)
    for _ in range(120):
        d=float(a(p[None])[0]); p[1]+=d*.8
        if d<1e-4 or p[1]>2: break
    e=1e-3; g=np.array([float(a((p+e*np.eye(3)[i])[None])[0]-a((p-e*np.eye(3)[i])[None])[0]) for i in range(3)]); return p,g/np.linalg.norm(g)
def smooth(e0,e1,x): t=np.clip((x-e0)/(e1-e0),0,1); return t*t*(3-2*t)
# ---------- blender ----------
SC=None
def reset():
    global SC
    bpy.ops.wm.read_factory_settings(use_empty=True); SC=bpy.context.scene
def material(name,rough=.55,sss=.12,coat=0,metal=0,bump=0,bscale=60,flat=None,sheen=0,scales=False):
    m=bpy.data.materials.new(name); 
    try: m.use_nodes=True
    except Exception: pass
    n,l=m.node_tree.nodes,m.node_tree.links; b=next(x for x in n if x.type=='BSDF_PRINCIPLED')
    if flat is not None: b.inputs['Base Color'].default_value=(*rgb(flat),1)
    else: a=n.new('ShaderNodeAttribute'); a.attribute_name='Col'; l.new(a.outputs['Color'],b.inputs['Base Color'])
    b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal; b.inputs['Subsurface Weight'].default_value=sss; b.inputs['Subsurface Radius'].default_value=(.12,.07,.05); b.inputs['Subsurface Scale'].default_value=.35
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.12; b.inputs['Sheen Weight'].default_value=sheen
    if bump:
        t=n.new('ShaderNodeTexVoronoi' if scales else 'ShaderNodeTexNoise'); t.inputs['Scale'].default_value=bscale; c=n.new('ShaderNodeTexCoord'); l.new(c.outputs['Object'],t.inputs['Vector']); u=n.new('ShaderNodeBump'); u.inputs['Strength'].default_value=bump; u.inputs['Distance'].default_value=.012; l.new(t.outputs[0],u.inputs['Height']); l.new(u.outputs['Normal'],b.inputs['Normal'])
    return m
def mesh(name,s,mat,color,step=.016):
    """color: '#hex' or a function of points giving linear rgb."""
    lo,hi=s.lo-step*2.5,s.hi+step*2.5; g=[np.arange(lo[i],hi[i]+step,step) for i in range(3)]; vol=np.empty([len(x) for x in g],np.float32); yz=np.stack(np.meshgrid(g[1],g[2],indexing='ij'),-1)
    for i in range(0,len(g[0]),12):
        xs=g[0][i:i+12]; P=np.empty((len(xs),*yz.shape[:2],3)); P[...,0]=xs[:,None,None]; P[...,1:]=yz; vol[i:i+12]=s(P)
    if vol.min()>0: print('EMPTY',name); return None
    v,f,_,_=marching_cubes(vol,0,spacing=(step,)*3); v=v+lo; me=bpy.data.meshes.new(name); me.from_pydata(v.tolist(),[],f[:,::-1].tolist()); me.polygons.foreach_set('use_smooth',np.ones(len(f),bool))
    c=np.tile(rgb(color),(len(v),1)) if isinstance(color,str) else color(v); a=me.color_attributes.new('Col','FLOAT_COLOR','POINT'); a.data.foreach_set('color',np.c_[c,np.ones(len(v))].astype(np.float32).ravel())
    me.materials.append(mat); o=bpy.data.objects.new(name,me); SC.collection.objects.link(o); DATA[name]=(v,f,c); return o
DATA={}
def fuzz(name,src,n=60000,length=.035,mask=None,droop=.5,color=None,seed=1,width=.0032):
    """Short soft fur combed downwards, taking its colour from the skin."""
    v,f,c=DATA[src]; r=np.random.default_rng(seed); A,B,C=v[f[:,0]],v[f[:,1]],v[f[:,2]]; N=np.cross(B-A,C-A); ar=np.linalg.norm(N,axis=1); t=r.choice(len(f),n,p=ar/ar.sum()); u=np.sqrt(r.random(n)); w=r.random(n); b=np.c_[1-u,u*(1-w),u*w]
    P=b[:,:1]*A[t]+b[:,1:2]*B[t]+b[:,2:]*C[t]; K=b[:,:1]*c[f[t,0]]+b[:,1:2]*c[f[t,1]]+b[:,2:]*c[f[t,2]]; vn=np.zeros_like(v); [np.add.at(vn,f[:,i],N) for i in range(3)]; vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-9); Q=b[:,:1]*vn[f[t,0]]+b[:,1:2]*vn[f[t,1]]+b[:,2:]*vn[f[t,2]]
    if mask is not None: ok=mask(P); P,K,Q=P[ok],K[ok],Q[ok]
    if Q.shape[0] and (np.sum(Q*(P-v.mean(0)),1).mean()<0): Q=-Q
    m=len(P); L=(length*(.6+.6*r.random(m)))[:,None]; g=V(0,-.1,-1)[None]; T=g-np.sum(g*Q,1,keepdims=True)*Q; T/=np.maximum(np.linalg.norm(T,axis=1,keepdims=True),1e-6); T=T*droop+r.normal(0,.22,(m,3))
    p1=P+L*.5*(Q+T*.5); p2=P+L*(Q*.8+T); h=bpy.data.hair_curves.new(name); h.add_curves([3]*m); h.points.foreach_set('position',np.stack([P-.004*Q,p1,p2],1).astype(np.float32).ravel()); h.points.foreach_set('radius',np.tile([width,width*.75,width*.15],m).astype(np.float32))
    K=np.clip(K*(1+r.normal(0,.09,(m,1))),0,1); a=h.attributes.new('Col','FLOAT_COLOR','CURVE'); a.data.foreach_set('color',np.c_[K,np.ones(m)].astype(np.float32).ravel()); h.materials.append(material(name,rough=.7,sss=0,sheen=.3)); o=bpy.data.objects.new(name,h); SC.collection.objects.link(o); return o
def ball(name,c,r,mat,seg=48,rot=None):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,location=c); o=bpy.context.object; o.scale=r if hasattr(r,'__len__') else (r,)*3; o.name=name
    if rot: o.rotation_euler=[math.radians(x) for x in rot]
    o.data.polygons.foreach_set('use_smooth',np.ones(len(o.data.polygons),bool)); o.data.materials.append(mat); return o
def studio(cx=0,cz=1.,width=2.7,res=640,samples=48,bg=None,turn=0):
    w=bpy.data.worlds.new('w'); SC.world=w
    try: w.use_nodes=True
    except Exception: pass
    b=next(x for x in w.node_tree.nodes if x.type=='BACKGROUND'); b.inputs[0].default_value=(*rgb('#FFF4E6'),1); b.inputs[1].default_value=.55
    def area(loc,size,power,col,tgt=(0,0,1)):
        L=bpy.data.lights.new('a','AREA'); L.size=size; L.energy=power; L.color=rgb(col); o=bpy.data.objects.new('a',L); SC.collection.objects.link(o); o.location=loc; from mathutils import Vector; o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    area((-2.6,-3.4,4.2),2.2,190,'#FFF1DC'); area((3.4,-2.2,2.),2.6,55,'#E8DEFF'); area((1.6,2.8,3.4),1.6,190,'#FFFFFF')
    cam=bpy.data.cameras.new('c'); cam.lens=85; o=bpy.data.objects.new('c',cam); SC.collection.objects.link(o); d=width*85/36; t=math.radians(turn); o.location=(cx+math.sin(t)*d,-math.cos(t)*d,cz+d*.09); from mathutils import Vector; o.rotation_euler=(Vector((cx,0,cz))-Vector(o.location)).to_track_quat('-Z','Y').to_euler(); SC.camera=o
    bpy.ops.mesh.primitive_plane_add(size=30); g=bpy.context.object; g.is_shadow_catcher=True; g.hide_render=True
    r=SC.render; r.engine='CYCLES'; c=SC.cycles; c.device='CPU'; c.samples=samples; c.use_denoising=True; c.max_bounces=6; c.transparent_max_bounces=6; r.film_transparent=True; r.resolution_x=r.resolution_y=res; r.image_settings.file_format='PNG'; r.image_settings.color_mode='RGBA'; SC.view_settings.view_transform='Standard'; SC.view_settings.look='None'; r.threads_mode='FIXED'; r.threads=int(__import__('os').environ.get('TH','4'))
def shoot(path): SC.render.filepath=path; bpy.ops.render.render(write_still=True)
# ---------- shared face parts ----------
class Kit:
    def __init__(s):
        s.black=material('black',rough=.08,sss=0,coat=1,flat='#1B1026'); s.white=material('white',rough=.12,sss=0,coat=1,flat='#FFFFFF'); s.shine=material('shine',rough=.4,sss=0,flat='#FFFFFF'); n=next(x for x in s.shine.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); n.inputs['Emission Color'].default_value=(1,1,1,1); n.inputs['Emission Strength'].default_value=.9
    def button(s,a,x,z,r=(.085,.1),depth=.05,look=(0,0)):
        """Boo's eye: a dark glossy oval with two catchlights."""
        p,n=hit(a,x,z); from mathutils import Vector; R=Vector(-n).to_track_quat('Y','Z').to_euler(); rot=[math.degrees(v) for v in R]; ball('eye',p-n*.012,(r[0],depth,r[1]),s.black,rot=rot)
        for dx,dz,k in ((.30,.36,.30),(-.30,-.34,.15)): q=p+V((dx+look[0])*r[0],0,(dz+look[1])*r[1]); m,_=hit(ell(p-n*.012,(r[0],depth,r[1]),rot),q[0],q[2]); ball('shine',m,(r[0]*k,.012,r[0]*k*1.05),s.shine,20,rot)
def patch(p,c,r,soft=.12):
    """1 inside an oval seen from the front, 0 outside."""
    d=np.hypot((p[:,0]-c[0])/r[0],(p[:,2]-c[1])/r[1]); return (1-smooth(1-soft,1+soft,d))*(p[:,1]<c[2] if len(c)>2 else 1)
def mix(a,b,t): return a*(1-t[:,None])+b*t[:,None]
def on(a,pts,r,name=None,lift=.0):
    """A soft line drawn on the surface through front-view points."""
    Q=[]
    for x,z in pts: p,n=hit(a,x,z); Q.append((*(p+n*lift),r))
    return tube(Q,16)
def clear(*spots):
    """Keep fur away from eyes and other bare spots: (x, z, rx, rz)."""
    return lambda p: np.all([np.hypot((p[:,0]-x)/a,(p[:,2]-z)/b)>1 for x,z,a,b in spots],0)|(p[:,1]>0)
def whiteye(k,a,x,z,r,look=(0,0),iris=None,lid=None,lidmat=None,lidcol='#ffffff',cut_z=.25,tilt=0,pop=.35):
    """Eyeball with painted iris and pupil, and an eyelid that covers the top part."""
    p,n=hit(a,x,z); c=p+n*r*(pop-.75); L=V(look[0],-1,look[1]); L/=np.linalg.norm(L)
    def col(q):
        d=(q-c); d=d/np.linalg.norm(d,axis=1,keepdims=True); an=np.degrees(np.arccos(np.clip(d@L,-1,1))); o=np.tile(rgb('#FFFFFF'),(len(q),1))
        if iris: o=mix(o,rgb(iris),1-smooth(37,39,an)); o=mix(o,rgb('#1B1026'),1-smooth(21,23,an))
        else: o=mix(o,rgb('#1B1026'),1-smooth(33,35,an))
        return o
    m=bpy.data.materials.get('eyeball') or material('eyeball',rough=.08,sss=0,coat=1); s='LR'[x>0]; mesh('eye'+s,ell(c,(r,r,r)),m,col,.007)
    q=c+L*r*.93+V(-.24*r,-.05*r,.3*r); ball('shine',q,(r*.15,r*.08,r*.16),k.shine,20)
    if lid: mesh('lid'+s,both(ell(c,(r*1.1,)*3),half((tilt*(1 if x>0 else -1),0,-1),c+V(0,0,r*cut_z)),.012),lidmat,lidcol,.008)
    return c
def run(name,build,cx=0,cz=.98,width=2.75,turn=0):
    res=int(sys.argv[1]) if len(sys.argv)>1 else 460; smp=int(sys.argv[2]) if len(sys.argv)>2 else 20
    t=time.time(); reset(); build(); a=time.time(); studio(cx=cx,cz=cz,width=width,res=res,samples=smp,turn=turn); shoot(f'{name}.png'); print(name,'built',round(a-t,1),'total',round(time.time()-t,1))
