from kit import *
# Same drawing the user approved, given volume: drawing units -> 3D. 50 units = 1.
X=lambda x:(x-60)/50
Z=lambda y:(113-y)/50
def E(x,y,rx,ry,yy=0,d=None,rot=None): return ell((X(x),yy,Z(y)),(rx/50,d if d else min(rx,ry)/50,ry/50),rot)
def build():
    k=Kit(); fur,cream,dk=rgb('#A66A45'),rgb('#FBE6C8'),rgb('#8A5535')
    soft=material('soft',rough=.48,sss=.16,coat=.12)
    body=U(.22,E(60,88,29,25,.04,.46),E(60,66,23,26,.03,.37))
    armL=tube([(X(40),-.08,Z(63),.13),(X(26),-.14,Z(58),.125),(X(17),-.18,Z(46),.125),(X(13),-.2,Z(35),.145)])
    armR=tube([(X(80),-.08,Z(63),.13),(X(93),-.14,Z(67),.125),(X(99),-.2,Z(75),.125),(X(101),-.22,Z(83),.145)])
    tail=tube([(X(72),.24,Z(98),.22),(X(92),.34,Z(103),.20),(X(108),.26,Z(97),.15),(X(114),.18,Z(88),.075)])
    mesh('body',U(.07,body,armL,armR,tail),soft,lambda p:mix(np.tile(fur,(len(p),1)),cream,patch(p,(0,Z(80),-.05),(.37,.49),.035)),.013)
    mesh('feet',U(0,E(45,109,11,5.4,-.22,.27),E(75,109,11,5.4,-.22,.27)),soft,'#8A5535',.012)
    skull=U(.10,E(60,29,33.5,28.5,-.05,.56),E(60,41,25,15,-.16,.47)); ears=[E(x,10.5,7.2,7.2,.02,.09) for x in (30.5,89.5)]
    head0=skull; mouth=both(E(60,41,12.5,11,-.62,.26),S(lambda p:p[...,2]-Z(42.5)-1.1*p[...,0]**2,[-9]*3,[9]*3),.03); head=cut(U(.05,skull,*ears),mouth,.014)
    CH={s:hit(skull,X(60+23.5*s),Z(41))[0] for s in (1,-1)}
    def ch(p):
        c=np.tile(fur,(len(p),1)); m=np.maximum(patch(p,(X(49),Z(39),-.1),(.27,.27),.035),patch(p,(X(71),Z(39),-.1),(.27,.27),.035)); m=np.maximum(m,patch(p,(0,Z(43),-.1),(.38,.24),.035)); c=mix(c,cream,m)
        for s in (1,-1): c=mix(c,rgb('#8A5535'),patch(p,(X(60+30.5*s),Z(9.5),.02),(.075,.075),.08)*(np.abs(p[:,0])>X(86))); q=CH[s]; c=mix(c,rgb('#FF9A88'),(1-smooth(.6,1.15,np.linalg.norm((p-q)/V(.115,.115,.075),axis=1)))*.85)
        return mix(c,rgb('#7A2038'),1-smooth(.000,.008,mouth(p)))
    mesh('head',head,soft,ch,.011)
    mesh('tongue',both(E(60,51,7.5,5,-.60,.22),grow(mouth,-.002)),material('tg',rough=.35,sss=.2),'#FF7A96',.007)
    p,n=hit(head0,0,Z(32)); mesh('nose',U(.05,ell(p+V(0,.0,0),(.12,.075,.075)),ell(p+V(0,.0,-.045),(.06,.06,.05))),material('nz',rough=.2,sss=0,coat=.7),'#2B1D3F',.007)
    for x in (44,76): k.button(head0,X(x),Z(29.5),(.118,.145),.05)
    W=[]
    for s in (1,-1):
        for a,b in ((36,33.5),(41,43)): q,_=hit(skull,X(60+27*s),Z(a)); W.append(tube([(*(q+V(0,.02,0)),.012),(X(60+39*s),q[1]-.06,Z(b),.008)],8))
    mesh('whisk',U(0,*W),material('wk',rough=.5,sss=0),'#5E3620',.006)
    cl=material('cl',rough=.75,sss=.05,sheen=.3)
    mesh('band',band(skull,(0,.20,1),(0,-.05,Z(17)),.075,.042),cl,'#EB5A4E',.010)
    m,_=hit(body,0,Z(79)); rib=[]
    for s in (1,-1): 
        q=[hit(U(.22,body),X(60+s*a),Z(b))[0] for a,b in ((13,59),(7,66),(0.5,72))]; rib.append(tube([(*(v+V(0,-.012,0)),.034) for v in q]))
    mesh('rib',U(0,*rib),cl,'#8C6BC4',.009)
    gold=material('gd',rough=.3,sss=0,metal=.35,coat=.6); c=V(0,m[1]-.05,Z(78)); mesh('medal',disc(c,.185,.045,.03,(90+4,0,0)),gold,'#FFC53D',.008); mesh('rim',ring(c+V(0,-.045,0),.155,.018,(94,0,0)),gold,'#FFDB70',.006)
    mesh('one',U(.004,box(c+V(.008,-.052,0),(.022,.02,.075),.01),box(c+V(-.018,-.052,.052),(.026,.02,.017),.008,(0,-38,0))),gold,'#C27A10',.005)
if __name__=='__main__':
    T=int(sys.argv[3]) if len(sys.argv)>3 else 0; run('otter2' if not T else 'otter2_t%d'%T,build,cx=.04,cz=1.12,width=2.85,turn=T)
